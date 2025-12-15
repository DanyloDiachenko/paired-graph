import React from "react";
import { AlgorithmStep, MatchingResult } from "../types/types";
import "./LogPanel.css";

interface LogPanelProps {
  steps: AlgorithmStep[];
  currentStepIndex?: number;
  result?: MatchingResult;
}

const LogPanel: React.FC<LogPanelProps> = ({
  steps,
  currentStepIndex,
  result,
}) => {
  const getStepClass = (index: number) => {
    if (currentStepIndex === undefined) return "log-step";
    if (index === currentStepIndex) return "log-step log-step-current";
    if (index < currentStepIndex) return "log-step log-step-completed";
    return "log-step log-step-pending";
  };

  return (
    <div className="log-panel">
      <div className="log-header">
        <h3 className="log-title">Execution Log</h3>
        {result && (
          <div className="log-stats">
            <div className="stat-item">
              <span className="stat-label">Matching Size:</span>
              <span className="stat-value">{result.size}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Execution Time:</span>
              <span className="stat-value">
                {result.executionTime.toFixed(2)} ms
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="log-steps">
        {steps.length === 0 ? (
          <div className="log-empty">
            <p>Run the algorithm to view execution steps</p>
          </div>
        ) : (
          steps.map((step, index) => (
            <div key={index} className={getStepClass(index)}>
              <div className="step-header">
                <span className="step-number">Step {index + 1}</span>
                <span className={`step-type step-type-${step.type}`}>
                  {step.type.toUpperCase()}
                </span>
              </div>
              <div className="step-message">{step.message}</div>

              {step.highlightedVertices &&
                step.highlightedVertices.length > 0 && (
                  <div className="step-detail">
                    <strong>Vertices:</strong>{" "}
                    {step.highlightedVertices.join(", ")}
                  </div>
                )}

              {step.highlightedEdges && step.highlightedEdges.length > 0 && (
                <div className="step-detail">
                  <strong>Edges:</strong> {step.highlightedEdges.join(", ")}
                </div>
              )}

              {step.matching && step.matching.length > 0 && (
                <div className="step-detail">
                  <strong>Matching:</strong>{" "}
                  {step.matching.map(([u, v]) => `${u}→${v}`).join(", ")}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default LogPanel;
