export default function ActionButtons({
  onAnalyze,
  onRewrite,
  onTeach,
  onPredict,
}) {
  return (
    <div style={{ marginTop: 15 }}>
      <button className="action-btn" onClick={handleAnalyze}>
        Analyze
      </button>
      <button className="action-btn" onClick={handleRewrite}>
        Rewrite
      </button>
      <button className="action-btn" onClick={handleTeach}>
        Teach
      </button>
      <button className="action-btn" onClick={handlePredict}>
        Predict
      </button>
    </div>
  );
}
