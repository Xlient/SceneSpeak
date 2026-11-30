import { coachLessonRequest, composeLessonRequest } from "@scenespeak/core/lesson/request-coach";
import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { color, outline, radius } from "../theme/tokens";
import { ToyButton } from "./toy-button";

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
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ place: "", person: "", goal: "" });
  const checks = coachLessonRequest(request);
  const missing = checks.filter((c) => !c.done);
  const composed = composeLessonRequest(draft);
  const tip =
    request.trim() === ""
      ? "Tip: the more specific your request, the better your lesson and scene."
      : missing.length === 0
        ? "Great request! Gemini has everything it needs."
        : `Tip: ${missing[0]?.tip ?? ""}`;

  return (
    <View style={styles.box}>
      <View style={styles.checks} accessibilityRole="list" accessibilityLabel="What makes a good request">
        {checks.map((check) => (
          <Text
            key={check.part}
            style={[styles.check, check.done && styles.done]}
            accessibilityLabel={`${check.label}: ${check.done ? "included" : "missing"}`}
          >
            {check.done ? "✅" : "⚪"} {check.label}
          </Text>
        ))}
      </View>
      <Text style={styles.note} accessibilityLiveRegion="polite">
        {tip}
      </Text>
      <ToyButton label={open ? "Hide the guide" : "Help me write it"} tint={color.card} disabled={disabled} onPress={() => setOpen(!open)} />
      {open && (
        <View style={styles.fields}>
          {FIELDS.map((field) => (
            <View key={field.key} style={styles.field}>
              <Text style={styles.label}>{field.label}</Text>
              <TextInput
                style={styles.input}
                value={draft[field.key]}
                placeholder={`e.g. ${field.placeholder}`}
                maxLength={60}
                editable={!disabled}
                accessibilityLabel={field.label}
                onChangeText={(text) => setDraft({ ...draft, [field.key]: text })}
              />
            </View>
          ))}
          {composed !== "" && <Text style={styles.note}>Preview: “{composed}”</Text>}
          <ToyButton label="Use this request" tint={color.butter} disabled={disabled || composed === ""} onPress={() => onUse(composed)} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  box: { gap: 8 },
  checks: { flexDirection: "row", flexWrap: "wrap", columnGap: 14, rowGap: 4 },
  check: { fontSize: 14, color: color.inkSoft },
  done: { color: color.ink, fontWeight: "700" },
  note: { fontSize: 13, color: color.inkSoft },
  fields: { gap: 10 },
  field: { gap: 4 },
  label: { fontSize: 14, fontWeight: "700", color: color.ink },
  input: {
    borderWidth: outline.width,
    borderColor: outline.color,
    borderRadius: radius.small,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    color: color.ink,
    backgroundColor: color.paper,
  },
});
