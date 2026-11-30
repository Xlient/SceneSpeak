import { coachLessonRequest, composeLessonRequest } from "@scenespeak/core/lesson/request-coach";
import { useState } from "react";

interface RequestHelperProps {
  request: string;
  disabled: boolean;
  onUse: (request: string) => void;
}

const FIELDS = [
  { key: "place", label: "Where are you?", placeholder: "the hotel" },
  { key: "person", label: "Who are you talking to?", placeholder: "the receptionist" },
  { key: "goal", label: "What do you need to do?", placeholder: "ask for more towels" },
] as const;

export const RequestHelper = ({ request, disabled, onUse }: RequestHelperProps) => {
  const [draft, setDraft] = useState({ place: "", person: "", goal: "" });
  const checks = coachLessonRequest(request);
  const missing = checks.filter((c) => !c.done);
  const composed = composeLessonRequest(draft);

  return (
    <div className="request-helper">
      <ul className="request-checks" aria-label="What makes a good request">
        {checks.map((check) => (
          <li key={check.part} className={check.done ? "done" : ""}>
            <span aria-hidden="true">{check.done ? "✅" : "⚪"}</span> {check.label}
            <span className="visually-hidden">{check.done ? ": included" : ": missing"}</span>
          </li>
        ))}
      </ul>
      <p className="audio-note" aria-live="polite">
        {request.trim() === ""
          ? "Tip: the more specific your request, the better your lesson and scene."
          : missing.length === 0
            ? "Great request! Gemini has everything it needs."
            : `Tip: ${missing[0]?.tip ?? ""}`}
      </p>
      <details className="type-instead">
        <summary>Help me write it</summary>
        <div className="request-fields">
          {FIELDS.map((field) => (
            <label key={field.key} className="request-field">
              <span>{field.label}</span>
              <input
                type="text"
                value={draft[field.key]}
                placeholder={`e.g. ${field.placeholder}`}
                maxLength={60}
                disabled={disabled}
                onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })}
              />
            </label>
          ))}
          <button type="button" className="secondary small" disabled={disabled || composed === ""} onClick={() => onUse(composed)}>
            Use this request
          </button>
          {composed !== "" && <p className="audio-note">Preview: “{composed}”</p>}
        </div>
      </details>
    </div>
  );
};
