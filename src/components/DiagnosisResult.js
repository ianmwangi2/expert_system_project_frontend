import React, { useEffect, useRef } from "react";

function DiagnosisResult({ diagnosis }) {
  if (!diagnosis || diagnosis.length === 0) return null;

  return (
    <div className="diagnosis-result" aria-live="polite">
      {diagnosis.map((disease, idx) => {
        const isHighRisk = disease.match_percent >= 80;
        // calculate fill percent but clamp 0-100
        const percent = Math.max(0, Math.min(100, disease.match_percent));

        return (
          <div key={idx} className={`disease-card ${isHighRisk ? "high-risk" : ""}`}>
            <div className="card-head">
              <h3>{disease.name}</h3>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                {isHighRisk ? (
                  <span className="badge high-risk">HIGH RISK</span>
                ) : (
                  <span className="badge">Possible</span>
                )}
              </div>
            </div>

            <div className="match-row" title={`Match ${percent}%`}>
              <div className="match-bar" aria-hidden="true">
                <div className="fill" style={{ width: `${percent}%` }} />
              </div>
              <div className="match-percent">{percent}%</div>
            </div>

            <div className="meta"><b>Matched Symptoms:</b> {disease.matched_symptoms.join(", ")}</div>

            <div>
              <b>Treatments:</b>
              <div className="treatment-list" aria-label="Recommended treatments">
                {disease.treatments.map((t, i) => (
                  <span key={i} className="treatment-pill">{t}</span>
                ))}
              </div>
            </div>

            <div className="explanation">
              <b>Explanation:</b> {disease.explanation}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default DiagnosisResult;
