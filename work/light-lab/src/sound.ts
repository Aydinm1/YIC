export function createClickSound() {
  let context: AudioContext | undefined;
  return {
    play(volume: number) {
      try {
        context ??= new AudioContext(); if (context.state === 'suspended') void context.resume();
        const time = context.currentTime;
        const noise = context.createBuffer(1, Math.ceil(context.sampleRate * .027), context.sampleRate);
        const data = noise.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (data.length * .13));
        const source = context.createBufferSource(); source.buffer = noise;
        const filter = context.createBiquadFilter(); filter.type = 'bandpass'; filter.frequency.value = 2100; filter.Q.value = .6;
        const gain = context.createGain(); gain.gain.setValueAtTime(volume * .4, time); gain.gain.exponentialRampToValueAtTime(.001, time + .03);
        source.connect(filter).connect(gain).connect(context.destination); source.start(time);
        source.onended = () => { source.disconnect(); filter.disconnect(); gain.disconnect(); };
        const body = context.createOscillator(); body.type = 'triangle'; body.frequency.setValueAtTime(260, time); body.frequency.exponentialRampToValueAtTime(115, time + .022);
        const bodyGain = context.createGain(); bodyGain.gain.setValueAtTime(volume * .12, time); bodyGain.gain.exponentialRampToValueAtTime(.001, time + .035);
        body.connect(bodyGain).connect(context.destination); body.start(time); body.stop(time + .04);
        body.onended = () => { body.disconnect(); bodyGain.disconnect(); };
      } catch { /* Visual feedback remains complete without audio support. */ }
    },
    dispose() { if (context && context.state !== 'closed') void context.close(); context = undefined; },
  };
}
