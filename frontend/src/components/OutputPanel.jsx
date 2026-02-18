export default function OutputPanel({ data }) {
  if (!data) {
    return <div style={box}>No output yet</div>;
  }

  // If backend returns predictions
  if (data.predictions) {
    return (
      <div style={box}>
        {data.predictions.map((item, i) => (
          <div key={i} style={card(item.severity)}>
            <h3>{item.type} ({item.severity})</h3>
            <p><b>Line:</b> {item.line}</p>
            <p><b>Message:</b> {item.message}</p>
            <p><b>Suggestion:</b> {item.suggestion}</p>
          </div>
        ))}
      </div>
    );
  }

  // For analyze / teach / rewrite text
  return <div style={box}>{data}</div>;
}

const box = {
  width: "100%",
  height: "100%",
  background: "#020617",
  color: "#e5e7eb",
  padding: 15,
  overflowY: "auto",
};

const card = (severity) => ({
  background:
    severity === "Critical"
      ? "#7f1d1d"
      : severity === "High"
      ? "#78350f"
      : "#064e3b",
  padding: 12,
  borderRadius: 8,
  marginBottom: 12,
});
