import { diffLines } from "diff";

export default function DiffViewer({ original, updated }) {
  const diff = diffLines(original, updated);

  return (
    <div style={container}>
      {diff.map((part, index) => {
        let color = "#e5e7eb";

        if (part.added) color = "#22c55e"; // green
        if (part.removed) color = "#ef4444"; // red

        return (
          <pre key={index} style={{ color }}>
            {part.value}
          </pre>
        );
      })}
    </div>
  );
}

const container = {
  background: "#0f172a",
  padding: 12,
  borderRadius: 8,
  maxHeight: "450px",
  overflowY: "auto",
  fontSize: 14,
};
