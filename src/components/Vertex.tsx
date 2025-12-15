import React from "react";
import { Vertex as VertexType } from "../types/types";
import "./Vertex.css";

interface VertexProps {
  vertex: VertexType;
  isHighlighted?: boolean;
  isInMatching?: boolean;
  onRemove: () => void;
  onSelect?: () => void;
}

const Vertex: React.FC<VertexProps> = ({
  vertex,
  isHighlighted,
  isInMatching,
  onRemove,
  onSelect,
}) => {
  const isServer = vertex.type === "server";
  const radius = 30;

  const classList = [
    "vertex",
    isServer ? "vertex-server" : "vertex-task",
    isHighlighted ? "vertex-highlighted" : "",
    isInMatching ? "vertex-matching" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <g
      className={classList}
      onClick={onSelect}
      style={{ cursor: onSelect ? "pointer" : "default" }}
    >
      <circle cx={vertex.x} cy={vertex.y} r={radius} />
      <text
        x={vertex.x}
        y={vertex.y}
        textAnchor="middle"
        dominantBaseline="middle"
        className="vertex-label"
      >
        {vertex.label}
      </text>
      <foreignObject
        x={vertex.x! + radius - 8}
        y={vertex.y! - radius - 8}
        width="20"
        height="20"
      >
        <button
          className="vertex-remove-btn"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          title="Delete vertex"
        >
          ✕
        </button>
      </foreignObject>
    </g>
  );
};

export default Vertex;
