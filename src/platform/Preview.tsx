import { useState } from "react";
import { Link, Routes, Route, useParams, Navigate } from "react-router-dom";
import { AccessPreviewProvider } from "./Auth";
import { previewSession, previewRoster, resetPreview } from "./preview-data";
import Team from "./Team";
import Advisor from "./Advisor";
import Judge from "./Judge";
import Organizer from "./Organizer";
import type { Role } from "./types";
export default function Preview() {
  const { previewRole } = useParams(),
    [revision, revise] = useState(0);
  const role: Role = previewRole === "team" ? "student" : (previewRole as Role);
  if (!["student", "advisor", "judge", "organizer"].includes(role))
    return <Navigate to="/preview/team" replace />;
  return (
    <AccessPreviewProvider
      value={{
        session: previewSession(role),
        roster: previewRoster(role),
        loading: false,
        error: "",
        reload: () => revise((v) => v + 1),
      }}
    >
      <details className="preview-toolbar">
        <summary>
          Preview ·{" "}
          {previewRole === "team"
            ? "Team"
            : previewRole === "advisor"
              ? "Advisor"
              : previewRole === "organizer"
                ? "Organizer"
                : "Judge"}{" "}
          <span aria-hidden="true">⌃</span>
        </summary>
        <p>
          {role === "organizer"
            ? "Sample data · view only"
            : "Sample data · saved on this device"}
        </p>
        <nav aria-label="Preview workspaces">
          {["team", "advisor", "judge", "organizer"].map((name) => (
            <Link
              key={name}
              to={"/preview/" + name}
              aria-current={previewRole === name ? "page" : undefined}
            >
              {name === "team"
                ? "Team"
                : name === "advisor"
                  ? "Advisor"
                  : name === "organizer"
                    ? "Organizer"
                    : "Judge"}
            </Link>
          ))}
          <button
            onClick={() => {
              if (
                confirm("Reset all sample drafts and scores on this device?")
              ) {
                resetPreview();
                revise((v) => v + 1);
              }
            }}
          >
            Reset
          </button>
        </nav>
      </details>
      <div key={role + revision}>
        <Routes>
          <Route
            path="/"
            element={
              role === "student" ? (
                <Team />
              ) : role === "advisor" ? (
                <Advisor />
              ) : role === "organizer" ? (
                <Organizer />
              ) : (
                <Judge />
              )
            }
          />
          <Route
            path="projects/:projectId"
            element={
              role === "judge" ? (
                <Judge />
              ) : (
                <Navigate to={"/preview/" + previewRole} replace />
              )
            }
          />
        </Routes>
      </div>
    </AccessPreviewProvider>
  );
}
