import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import {
  ChevronLeft,
  ChevronRight,
  CirclePause,
  CirclePlay,
  Clipboard,
  Copy,
  Eye,
  EyeOff,
  Move,
  Plus,
  Redo2,
  RotateCcw,
  Settings2,
  Trash2,
  Undo2,
  X,
} from "lucide-react";
import robotArm from "../../docs/robotArm.png";
import {
  ARM_DURATION_FRAMES,
  ARM_FPS,
  cloneKeyframes,
  DEFAULT_ARM_KEYFRAMES,
  sampleArmAnimation,
  type AnimationKeyframe,
  type ArmRigPose,
  type EditablePart,
  type JointName,
} from "./armAnimationModel";
import useReducedMotion from "./useReducedMotion";

const STORAGE_KEY = "yic-arm-animation-v1";
const PART_LABELS: Record<EditablePart, string> = {
  root: "Whole arm",
  shoulder: "Shoulder",
  elbow: "Elbow",
  wrist: "Wrist",
};

interface DragState {
  part: EditablePart;
  startX: number;
  startY: number;
  startAngle: number;
  startRootX: number;
  startRootY: number;
  startRotateZ: number;
}

interface ArmRigProps {
  pose: ArmRigPose;
  editorActive?: boolean;
  ghost?: boolean;
  selectedPart?: EditablePart;
  onSelectPart?: (part: EditablePart) => void;
  onDragStart?: (part: EditablePart, event: React.PointerEvent<HTMLButtonElement>) => void;
}

function transformJoint(pose: ArmRigPose, part: JointName) {
  const value = pose[part];
  return `rotateX(${value.rotateX}deg) rotateY(${value.rotateY}deg) rotateZ(${value.rotateZ}deg)`;
}

function Book({ pose, attached }: { pose: ArmRigPose; attached: boolean }) {
  if (pose.book.attached !== attached) return null;

  return (
    <div
      className={`caught-book ${attached ? "caught-book-attached" : "caught-book-flight"}`}
      style={{
        opacity: pose.book.visible,
        transform: `translate3d(${pose.book.x}px, ${pose.book.y}px, 0) rotate(${pose.book.rotateZ}deg) scale(${pose.book.scale})`,
      }}
      data-book
    >
      <span className="caught-book-cover" />
      <span className="caught-book-spine" />
      <span className="caught-book-pages" />
    </div>
  );
}

function JointHandle({
  part,
  selected,
  onSelect,
  onDragStart,
}: {
  part: EditablePart;
  selected: boolean;
  onSelect?: (part: EditablePart) => void;
  onDragStart?: (part: EditablePart, event: React.PointerEvent<HTMLButtonElement>) => void;
}) {
  return (
    <button
      type="button"
      className={`rig-joint-handle rig-joint-handle-${part}${selected ? " is-selected" : ""}`}
      aria-label={`Edit ${PART_LABELS[part]}`}
      title={`Drag ${PART_LABELS[part]}`}
      onPointerDown={(event) => {
        event.stopPropagation();
        onSelect?.(part);
        onDragStart?.(part, event);
      }}
    >
      {part === "root" ? <Move size={13} /> : null}
    </button>
  );
}

function ArmRig({ pose, editorActive = false, ghost = false, selectedPart, onSelectPart, onDragStart }: ArmRigProps) {
  const rootStyle = {
    transform: `translate3d(${pose.root.x}px, ${pose.root.y}px, 0) rotateZ(${pose.root.rotateZ}deg) scale(${pose.root.scale})`,
  };
  const gripAngle = 18 - pose.grip * 0.25;
  return (
    <div className={`arm-rig-root${ghost ? " arm-rig-ghost" : ""}`} style={rootStyle}>
      <div className="arm-segment-stage arm-stage-shoulder" style={{ transform: transformJoint(pose, "shoulder") }}>
        <img className="arm-part-art arm-art-upper" src={robotArm} alt="" draggable="false" />
        <span className="arm-joint-cap arm-joint-cap-shoulder" />
        <div className="arm-segment-stage arm-stage-elbow" style={{ transform: transformJoint(pose, "elbow") }}>
          <img className="arm-part-art arm-art-forearm" src={robotArm} alt="" draggable="false" />
          <span className="arm-joint-cap arm-joint-cap-elbow" />
          <div className="arm-segment-stage arm-stage-wrist" style={{ transform: transformJoint(pose, "wrist") }}>
            <img
              className="arm-part-art arm-art-hand"
              src={robotArm}
              alt=""
              draggable="false"
              style={{ transform: `scaleY(${1 - pose.grip * 0.0008})` }}
            />
            <span className="arm-joint-cap arm-joint-cap-wrist" />
            <span className="arm-hand-bridge" />
            <span className="arm-hand-palm" />
            <span className="arm-hand-finger arm-hand-finger-top" style={{ transform: `rotate(${gripAngle}deg)` }} />
            <span className="arm-hand-finger arm-hand-finger-bottom" style={{ transform: `rotate(${-gripAngle}deg)` }} />
            <Book pose={pose} attached />
            {editorActive ? (
              <JointHandle
                part="wrist"
                selected={selectedPart === "wrist"}
                onSelect={onSelectPart}
                onDragStart={onDragStart}
              />
            ) : null}
          </div>
          {editorActive ? (
            <JointHandle
              part="elbow"
              selected={selectedPart === "elbow"}
              onSelect={onSelectPart}
              onDragStart={onDragStart}
            />
          ) : null}
        </div>
        {editorActive ? (
          <JointHandle
            part="shoulder"
            selected={selectedPart === "shoulder"}
            onSelect={onSelectPart}
            onDragStart={onDragStart}
          />
        ) : null}
      </div>
      <Book pose={pose} attached={false} />
      {editorActive ? (
        <JointHandle part="root" selected={selectedPart === "root"} onSelect={onSelectPart} onDragStart={onDragStart} />
      ) : null}
    </div>
  );
}

function loadKeyframes() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return cloneKeyframes(DEFAULT_ARM_KEYFRAMES);
    const parsed = JSON.parse(saved) as { version: number; keyframes: AnimationKeyframe[] };
    return parsed.version === 1 && parsed.keyframes.length >= 2 ? parsed.keyframes : cloneKeyframes(DEFAULT_ARM_KEYFRAMES);
  } catch {
    return cloneKeyframes(DEFAULT_ARM_KEYFRAMES);
  }
}

function NumberControl({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="editor-number-control">
      <span>{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(+event.target.value)} />
      <input type="number" min={min} max={max} step={step} value={Math.round(value * 10) / 10} onChange={(event) => onChange(+event.target.value)} />
    </label>
  );
}

function RobotArmCatchMoment() {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState | null>(null);
  const historyRef = useRef<AnimationKeyframe[][]>([]);
  const futureRef = useRef<AnimationKeyframe[][]>([]);
  const playbackRef = useRef({ frame: 0, lastTime: 0 });
  const [keyframes, setKeyframes] = useState<AnimationKeyframe[]>(loadKeyframes);
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(!reduceMotion);
  const [editorOpen, setEditorOpen] = useState(false);
  const [selectedPart, setSelectedPart] = useState<EditablePart>("root");
  const [selectedKeyframeId, setSelectedKeyframeId] = useState(keyframes[0].id);
  const [onionSkin, setOnionSkin] = useState(false);
  const [snap, setSnap] = useState(true);
  const [exportOpen, setExportOpen] = useState(false);
  const [copyLabel, setCopyLabel] = useState("Copy constants");

  const orderedKeyframes = useMemo(() => [...keyframes].sort((a, b) => a.frame - b.frame), [keyframes]);
  const pose = useMemo(() => sampleArmAnimation(orderedKeyframes, frame), [orderedKeyframes, frame]);
  const selectedKeyframe = keyframes.find((item) => item.id === selectedKeyframeId) ?? keyframes[0];
  const selectedIndex = orderedKeyframes.findIndex((item) => item.id === selectedKeyframe.id);
  const previousPose = selectedIndex > 0 ? orderedKeyframes[selectedIndex - 1].pose : null;
  const nextPose = selectedIndex < orderedKeyframes.length - 1 ? orderedKeyframes[selectedIndex + 1].pose : null;

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, keyframes }));
  }, [keyframes]);

  useEffect(() => {
    const tick = (time: number) => {
      if (!playing) {
        playbackRef.current.lastTime = time;
        return;
      }
      const elapsed = playbackRef.current.lastTime ? time - playbackRef.current.lastTime : 0;
      playbackRef.current.lastTime = time;
      playbackRef.current.frame = (playbackRef.current.frame + (elapsed * ARM_FPS) / 1000) % ARM_DURATION_FRAMES;
      setFrame(playbackRef.current.frame);
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [playing]);

  useEffect(() => {
    playbackRef.current.frame = frame;
  }, [frame]);

  useEffect(() => {
    if (!editorOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        setPlaying(false);
        setFrame((current) => Math.max(0, Math.min(ARM_DURATION_FRAMES - 1, Math.round(current) + (event.key === "ArrowLeft" ? -1 : 1))));
      }
      if (event.code === "Space") {
        event.preventDefault();
        setPlaying((current) => !current);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [editorOpen]);

  const checkpoint = useCallback(() => {
    historyRef.current.push(cloneKeyframes(keyframes));
    if (historyRef.current.length > 50) historyRef.current.shift();
    futureRef.current = [];
  }, [keyframes]);

  const updateSelectedPose = useCallback(
    (updater: (pose: ArmRigPose) => ArmRigPose) => {
      setKeyframes((current) =>
        current.map((item) => (item.id === selectedKeyframeId ? { ...item, pose: updater(structuredClone(item.pose)) } : item)),
      );
    },
    [selectedKeyframeId],
  );

  const selectKeyframe = (keyframe: AnimationKeyframe) => {
    setSelectedKeyframeId(keyframe.id);
    setFrame(keyframe.frame);
    setPlaying(false);
  };

  const undo = () => {
    const previous = historyRef.current.pop();
    if (!previous) return;
    futureRef.current.push(cloneKeyframes(keyframes));
    setKeyframes(previous);
  };

  const redo = () => {
    const next = futureRef.current.pop();
    if (!next) return;
    historyRef.current.push(cloneKeyframes(keyframes));
    setKeyframes(next);
  };

  const addKeyframe = () => {
    checkpoint();
    const targetFrame = Math.round(frame);
    const id = `keyframe-${Date.now()}`;
    const keyframe: AnimationKeyframe = {
      id,
      frame: targetFrame,
      label: `Pose ${keyframes.length + 1}`,
      interpolation: "easeInOut",
      pose: structuredClone(pose),
    };
    setKeyframes((current) => [...current.filter((item) => item.frame !== targetFrame), keyframe]);
    setSelectedKeyframeId(id);
  };

  const duplicateKeyframe = () => {
    checkpoint();
    const id = `keyframe-${Date.now()}`;
    const nextFrame = Math.min(ARM_DURATION_FRAMES - 1, selectedKeyframe.frame + 1);
    setKeyframes((current) => [
      ...current.filter((item) => item.frame !== nextFrame),
      { ...structuredClone(selectedKeyframe), id, frame: nextFrame, label: `${selectedKeyframe.label} copy` },
    ]);
    setSelectedKeyframeId(id);
    setFrame(nextFrame);
  };

  const deleteKeyframe = () => {
    if (keyframes.length <= 2) return;
    checkpoint();
    const fallback = orderedKeyframes[Math.max(0, selectedIndex - 1)];
    setKeyframes((current) => current.filter((item) => item.id !== selectedKeyframeId));
    setSelectedKeyframeId(fallback.id);
    setFrame(fallback.frame);
  };

  const updateKeyframeMetadata = (updates: Partial<Pick<AnimationKeyframe, "label" | "frame" | "interpolation">>) => {
    setKeyframes((current) =>
      current.map((item) => {
        if (item.id !== selectedKeyframeId) return item;
        return {
          ...item,
          ...updates,
          frame: updates.frame === undefined ? item.frame : Math.max(0, Math.min(ARM_DURATION_FRAMES - 1, updates.frame)),
        };
      }),
    );
    if (updates.frame !== undefined) setFrame(updates.frame);
  };

  const resetAnimation = () => {
    checkpoint();
    const defaults = cloneKeyframes(DEFAULT_ARM_KEYFRAMES);
    setKeyframes(defaults);
    setSelectedKeyframeId(defaults[0].id);
    setFrame(0);
  };

  const startDrag = (part: EditablePart, event: React.PointerEvent<HTMLButtonElement>) => {
    checkpoint();
    const bounds = event.currentTarget.getBoundingClientRect();
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;
    const rotateZ = part === "root" ? selectedKeyframe.pose.root.rotateZ : selectedKeyframe.pose[part].rotateZ;
    dragRef.current = {
      part,
      startX: event.clientX,
      startY: event.clientY,
      startAngle: Math.atan2(event.clientY - centerY, event.clientX - centerX) * (180 / Math.PI),
      startRootX: selectedKeyframe.pose.root.x,
      startRootY: selectedKeyframe.pose.root.y,
      startRotateZ: rotateZ,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || !rootRef.current) return;
      if (drag.part === "root") {
        const ratio = 640 / rootRef.current.getBoundingClientRect().width;
        updateSelectedPose((next) => {
          next.root.x = drag.startRootX + (event.clientX - drag.startX) * ratio;
          next.root.y = drag.startRootY + (event.clientY - drag.startY) * ratio;
          return next;
        });
        return;
      }
      const handle = rootRef.current.querySelector<HTMLElement>(`.rig-joint-handle-${drag.part}`);
      const bounds = handle?.getBoundingClientRect();
      if (!bounds) return;
      const angle = Math.atan2(event.clientY - (bounds.top + bounds.height / 2), event.clientX - (bounds.left + bounds.width / 2)) * (180 / Math.PI);
      let value = drag.startRotateZ + angle - drag.startAngle;
      if (snap) value = Math.round(value / 5) * 5;
      updateSelectedPose((next) => {
        next[drag.part as JointName].rotateZ = Math.max(-120, Math.min(120, value));
        return next;
      });
    };
    const handleUp = () => {
      dragRef.current = null;
    };
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
    };
  }, [snap, updateSelectedPose]);

  const updateRoot = (field: keyof ArmRigPose["root"], value: number) => {
    checkpoint();
    updateSelectedPose((next) => {
      next.root[field] = value;
      return next;
    });
  };

  const updateJoint = (field: "rotateX" | "rotateY" | "rotateZ", value: number) => {
    if (selectedPart === "root") return;
    checkpoint();
    updateSelectedPose((next) => {
      next[selectedPart][field] = value;
      return next;
    });
  };

  const exportCode = `export const ARM_KEYFRAMES = ${JSON.stringify(orderedKeyframes, null, 2)} as const;`;
  const copyExport = async () => {
    await navigator.clipboard.writeText(exportCode);
    setCopyLabel("Copied");
    window.setTimeout(() => setCopyLabel("Copy constants"), 1400);
  };

  const controls = (
    <>
      <button
        type="button"
        className={`arm-editor-toggle${editorOpen ? " is-active" : ""}`}
        onClick={() => {
          setEditorOpen((current) => !current);
          setPlaying(false);
        }}
        aria-expanded={editorOpen}
        aria-controls="arm-animation-editor"
      >
        {editorOpen ? <X size={17} /> : <Settings2 size={17} />}
        <span>{editorOpen ? "Close editor" : "Edit animation"}</span>
      </button>
      {editorOpen ? (
        <aside id="arm-animation-editor" className="arm-animation-editor" aria-label="Arm animation editor">
          <div className="editor-title-row">
            <div>
              <strong>Arm motion</strong>
              <span>{ARM_FPS} fps</span>
            </div>
            <div className="editor-icon-group">
              <button type="button" onClick={undo} disabled={!historyRef.current.length} title="Undo" aria-label="Undo"><Undo2 size={16} /></button>
              <button type="button" onClick={redo} disabled={!futureRef.current.length} title="Redo" aria-label="Redo"><Redo2 size={16} /></button>
              <button type="button" onClick={resetAnimation} title="Reset animation" aria-label="Reset animation"><RotateCcw size={16} /></button>
            </div>
          </div>

          <div className="editor-transport">
            <button type="button" onClick={() => { setPlaying(false); setFrame((current) => Math.max(0, Math.round(current) - 1)); }} title="Previous frame" aria-label="Previous frame"><ChevronLeft size={18} /></button>
            <button type="button" className="editor-play-button" onClick={() => setPlaying((current) => !current)} title={playing ? "Pause" : "Play"} aria-label={playing ? "Pause" : "Play"}>
              {playing ? <CirclePause size={21} /> : <CirclePlay size={21} />}
            </button>
            <button type="button" onClick={() => { setPlaying(false); setFrame((current) => Math.min(ARM_DURATION_FRAMES - 1, Math.round(current) + 1)); }} title="Next frame" aria-label="Next frame"><ChevronRight size={18} /></button>
            <output>{String(Math.round(frame)).padStart(2, "0")} / {ARM_DURATION_FRAMES - 1}</output>
          </div>

          <div className="editor-timeline">
            <input
              type="range"
              min="0"
              max={ARM_DURATION_FRAMES - 1}
              step="1"
              value={Math.round(frame)}
              aria-label="Animation frame"
              onChange={(event) => { setPlaying(false); setFrame(+event.target.value); }}
            />
            <div className="timeline-keyframes" aria-label="Keyframes">
              {orderedKeyframes.map((keyframe) => (
                <button
                  type="button"
                  key={keyframe.id}
                  className={keyframe.id === selectedKeyframeId ? "is-selected" : ""}
                  style={{ left: `${(keyframe.frame / (ARM_DURATION_FRAMES - 1)) * 100}%` }}
                  onClick={() => selectKeyframe(keyframe)}
                  title={`${keyframe.label}, frame ${keyframe.frame}`}
                  aria-label={`${keyframe.label}, frame ${keyframe.frame}`}
                />
              ))}
            </div>
          </div>

          <div className="editor-keyframe-row">
            <select value={selectedKeyframeId} onChange={(event) => selectKeyframe(keyframes.find((item) => item.id === event.target.value) ?? keyframes[0])} aria-label="Selected keyframe">
              {orderedKeyframes.map((keyframe) => <option key={keyframe.id} value={keyframe.id}>{keyframe.frame}: {keyframe.label}</option>)}
            </select>
            <button type="button" onClick={addKeyframe} title="Add keyframe" aria-label="Add keyframe"><Plus size={16} /></button>
            <button type="button" onClick={duplicateKeyframe} title="Duplicate keyframe" aria-label="Duplicate keyframe"><Copy size={15} /></button>
            <button type="button" onClick={deleteKeyframe} disabled={keyframes.length <= 2} title="Delete keyframe" aria-label="Delete keyframe"><Trash2 size={15} /></button>
          </div>

          <div className="editor-keyframe-meta">
            <label>
              <span>Name</span>
              <input value={selectedKeyframe.label} onChange={(event) => updateKeyframeMetadata({ label: event.target.value })} />
            </label>
            <label>
              <span>Frame</span>
              <input type="number" min="0" max={ARM_DURATION_FRAMES - 1} value={selectedKeyframe.frame} onChange={(event) => updateKeyframeMetadata({ frame: +event.target.value })} />
            </label>
            <label>
              <span>Curve</span>
              <select value={selectedKeyframe.interpolation} onChange={(event) => updateKeyframeMetadata({ interpolation: event.target.value as AnimationKeyframe["interpolation"] })}>
                <option value="easeInOut">Ease</option>
                <option value="linear">Linear</option>
              </select>
            </label>
          </div>

          <div className="editor-segmented-control" aria-label="Arm part">
            {(Object.keys(PART_LABELS) as EditablePart[]).map((part) => (
              <button type="button" key={part} className={selectedPart === part ? "is-selected" : ""} onClick={() => setSelectedPart(part)}>{PART_LABELS[part]}</button>
            ))}
          </div>

          <div className="editor-values">
            {selectedPart === "root" ? (
              <>
                <NumberControl label="X" value={selectedKeyframe.pose.root.x} min={-260} max={260} onChange={(value) => updateRoot("x", value)} />
                <NumberControl label="Y" value={selectedKeyframe.pose.root.y} min={-280} max={280} onChange={(value) => updateRoot("y", value)} />
                <NumberControl label="Roll" value={selectedKeyframe.pose.root.rotateZ} min={-180} max={180} onChange={(value) => updateRoot("rotateZ", value)} />
                <NumberControl label="Scale" value={selectedKeyframe.pose.root.scale} min={0.55} max={1.45} step={0.01} onChange={(value) => updateRoot("scale", value)} />
              </>
            ) : (
              <>
                <NumberControl label="Pitch" value={selectedKeyframe.pose[selectedPart].rotateX} min={-35} max={35} onChange={(value) => updateJoint("rotateX", value)} />
                <NumberControl label="Yaw" value={selectedKeyframe.pose[selectedPart].rotateY} min={-35} max={35} onChange={(value) => updateJoint("rotateY", value)} />
                <NumberControl label="Roll" value={selectedKeyframe.pose[selectedPart].rotateZ} min={-120} max={120} onChange={(value) => updateJoint("rotateZ", value)} />
              </>
            )}
            <NumberControl label="Grip" value={selectedKeyframe.pose.grip} min={0} max={100} onChange={(value) => { checkpoint(); updateSelectedPose((next) => { next.grip = value; return next; }); }} />
          </div>

          <div className="editor-options">
            <label><input type="checkbox" checked={onionSkin} onChange={(event) => setOnionSkin(event.target.checked)} />{onionSkin ? <Eye size={15} /> : <EyeOff size={15} />} Onion skin</label>
            <label><input type="checkbox" checked={snap} onChange={(event) => setSnap(event.target.checked)} /> Snap 5°</label>
          </div>

          <button type="button" className="editor-export-button" onClick={() => setExportOpen((current) => !current)}><Clipboard size={16} /> TypeScript export</button>
          {exportOpen ? (
            <div className="editor-export-panel">
              <textarea readOnly value={exportCode} aria-label="Exported TypeScript constants" />
              <button type="button" onClick={copyExport}><Clipboard size={15} /> {copyLabel}</button>
            </div>
          ) : null}
        </aside>
      ) : null}
    </>
  );

  return (
    <>
      <div ref={rootRef} className={`robot-arm-catch-moment${editorOpen ? " is-editing" : ""}`} data-shot-layer aria-hidden={!editorOpen}>
        <div className="robot-arm-shadow" />
        {editorOpen && onionSkin && previousPose ? <ArmRig pose={previousPose} ghost /> : null}
        {editorOpen && onionSkin && nextPose ? <ArmRig pose={nextPose} ghost /> : null}
        <ArmRig pose={pose} editorActive={editorOpen} selectedPart={selectedPart} onSelectPart={setSelectedPart} onDragStart={startDrag} />
      </div>
      {createPortal(controls, document.body)}
    </>
  );
}

export default RobotArmCatchMoment;
