import React from "react";
import "./Toolbar.css";

interface ToolbarProps {
  onAddServer: () => void;
  onAddTask: () => void;
  onGenerateRandom: () => void;
  onRunAlgorithm: () => void;
  onClear: () => void;
  onStepForward?: () => void;
  onStepBack?: () => void;
  isRunning?: boolean;
  canStepForward?: boolean;
  canStepBack?: boolean;
}

const Toolbar: React.FC<ToolbarProps> = ({
  onAddServer,
  onAddTask,
  onGenerateRandom,
  onRunAlgorithm,
  onClear,
  onStepForward,
  onStepBack,
  isRunning = false,
  canStepForward = false,
  canStepBack = false,
}) => {
  return (
    <div className="toolbar">
      <div className="toolbar-section">
        <h3 className="toolbar-title">Graph Editor</h3>
        <div className="toolbar-buttons">
          <button
            className="toolbar-btn btn-primary"
            onClick={onAddServer}
            disabled={isRunning}
          >
            Add Server
          </button>
          <button
            className="toolbar-btn btn-primary"
            onClick={onAddTask}
            disabled={isRunning}
          >
            Add Task
          </button>
          <button
            className="toolbar-btn btn-secondary"
            onClick={onGenerateRandom}
            disabled={isRunning}
          >
            Random Graph
          </button>
          <button
            className="toolbar-btn btn-danger"
            onClick={onClear}
            disabled={isRunning}
          >
            Clear
          </button>
        </div>
      </div>

      <div className="toolbar-divider"></div>

      <div className="toolbar-section">
        <h3 className="toolbar-title">Algorithm</h3>
        <div className="toolbar-buttons">
          <button
            className="toolbar-btn btn-success"
            onClick={onRunAlgorithm}
            disabled={isRunning}
          >
            {isRunning ? "Running..." : "Run Algorithm"}
          </button>
          {onStepBack && (
            <button
              className="toolbar-btn btn-secondary"
              onClick={onStepBack}
              disabled={!canStepBack || isRunning}
            >
              Back
            </button>
          )}
          {onStepForward && (
            <button
              className="toolbar-btn btn-secondary"
              onClick={onStepForward}
              disabled={!canStepForward || isRunning}
            >
              Forward
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Toolbar;
