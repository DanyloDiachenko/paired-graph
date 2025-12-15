import React, { useState } from "react";
import { GraphState, Edge, Vertex as VertexType } from "../types/types";
import Vertex from "./Vertex";
import "./Canvas.css";

interface CanvasProps {
  graph: GraphState;
  onRemoveVertex: (id: string) => void;
  onRemoveEdge: (edge: Edge) => void;
  onAddEdge: (from: string, to: string) => void;
  highlightedVertices?: Set<string>;
  highlightedEdges?: Set<string>;
  matchingEdges?: Set<string>;
}

const Canvas: React.FC<CanvasProps> = ({
  graph,
  onRemoveVertex,
  onRemoveEdge,
  onAddEdge,
  highlightedVertices = new Set(),
  highlightedEdges = new Set(),
  matchingEdges = new Set(),
}) => {
  const [selectedServer, setSelectedServer] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.1 : 0.1;
      setZoom((prev) => Math.min(Math.max(prev + delta, 0.3), 3));
    }
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.2, 3));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.2, 0.3));
  };

  const handleZoomReset = () => {
    setZoom(1);
  };

  const handleVertexClick = (vertex: VertexType) => {
    if (vertex.type === "server") {
      setSelectedServer(selectedServer === vertex.id ? null : vertex.id);
    } else if (vertex.type === "task" && selectedServer) {
      const edgeExists = graph.edges.some(
        (e) => e.from === selectedServer && e.to === vertex.id
      );

      if (!edgeExists) {
        onAddEdge(selectedServer, vertex.id);
      }
      setSelectedServer(null);
    }
  };

  const handleEdgeClick = (edge: Edge, event: React.MouseEvent) => {
    event.stopPropagation();
    if (window.confirm(`Delete connection ${edge.from} → ${edge.to}?`)) {
      onRemoveEdge(edge);
    }
  };

  const getEdgeKey = (edge: Edge) => `${edge.from}-${edge.to}`;

  const getVertexPosition = (id: string): { x: number; y: number } => {
    const vertex = [...graph.servers, ...graph.tasks].find((v) => v.id === id);
    return vertex ? { x: vertex.x || 0, y: vertex.y || 0 } : { x: 0, y: 0 };
  };

  const calculateViewBox = () => {
    const allVertices = [...graph.servers, ...graph.tasks];
    if (allVertices.length === 0) {
      return "0 0 600 500";
    }

    const maxY = Math.max(...allVertices.map((v) => v.y || 0));
    const height = Math.max(500, maxY + 150);
    return `0 0 600 ${height}`;
  };

  return (
    <div className="canvas-container" ref={containerRef} onWheel={handleWheel}>
      <div className="canvas-zoom-controls">
        <button
          className="zoom-btn"
          onClick={handleZoomOut}
          title="Zoom Out (Ctrl + scroll down)"
        >
          −
        </button>
        <span className="zoom-level">{Math.round(zoom * 100)}%</span>
        <button
          className="zoom-btn"
          onClick={handleZoomIn}
          title="Zoom In (Ctrl + scroll up)"
        >
          +
        </button>
        <button
          className="zoom-btn zoom-reset"
          onClick={handleZoomReset}
          title="Reset Zoom"
        >
          ⟲
        </button>
      </div>
      <svg
        className="canvas-svg"
        viewBox={calculateViewBox()}
        style={{ transform: `scale(${zoom})`, transformOrigin: "top left" }}
      >
        <g className="edges">
          {graph.edges.map((edge, idx) => {
            const from = getVertexPosition(edge.from);
            const to = getVertexPosition(edge.to);
            const edgeKey = getEdgeKey(edge);
            const isHighlighted = highlightedEdges.has(edgeKey);
            const isMatching = matchingEdges.has(edgeKey);

            const edgeClass = [
              "edge",
              isHighlighted ? "edge-highlighted" : "",
              isMatching ? "edge-matching" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <g key={idx}>
                <line
                  className={edgeClass}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  onClick={(e) => handleEdgeClick(edge, e)}
                  style={{ cursor: "pointer" }}
                />
              </g>
            );
          })}
        </g>

        <g className="vertices">
          {graph.servers.map((server) => (
            <Vertex
              key={server.id}
              vertex={server}
              isHighlighted={
                highlightedVertices.has(server.id) ||
                selectedServer === server.id
              }
              isInMatching={graph.edges.some(
                (e) => matchingEdges.has(getEdgeKey(e)) && e.from === server.id
              )}
              onRemove={() => onRemoveVertex(server.id)}
              onSelect={() => handleVertexClick(server)}
            />
          ))}
          {graph.tasks.map((task) => (
            <Vertex
              key={task.id}
              vertex={task}
              isHighlighted={highlightedVertices.has(task.id)}
              isInMatching={graph.edges.some(
                (e) => matchingEdges.has(getEdgeKey(e)) && e.to === task.id
              )}
              onRemove={() => onRemoveVertex(task.id)}
              onSelect={() => handleVertexClick(task)}
            />
          ))}
        </g>
      </svg>

      {selectedServer && (
        <div className="canvas-hint">Select a task to create a connection</div>
      )}
    </div>
  );
};

export default Canvas;
