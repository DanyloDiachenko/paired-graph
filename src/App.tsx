import React, { useState } from "react";
import "./App.css";
import Toolbar from "./components/Toolbar";
import Canvas from "./components/Canvas";
import LogPanel from "./components/LogPanel";
import {
  GraphState,
  Vertex,
  Edge,
  AlgorithmStep,
  MatchingResult,
} from "./types/types";
import {
  generateRandomGraph,
  createEmptyGraph,
  generateVertexId,
  graphStateToAdjacencyList,
} from "./utils/GraphUtils";
import { findMaxMatching } from "./algorithms/HopcroftKarp";

function App() {
  const [graph, setGraph] = useState<GraphState>(createEmptyGraph());
  const [steps, setSteps] = useState<AlgorithmStep[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState<number | undefined>(
    undefined
  );
  const [result, setResult] = useState<MatchingResult | undefined>(undefined);
  const [isRunning, setIsRunning] = useState(false);

  const currentStep =
    currentStepIndex !== undefined ? steps[currentStepIndex] : undefined;
  const highlightedVertices = new Set(currentStep?.highlightedVertices || []);
  const highlightedEdges = new Set(currentStep?.highlightedEdges || []);
  const matchingEdges = new Set(
    (currentStep?.matching || result?.matching || []).map(
      ([u, v]) => `${u}-${v}`
    )
  );

  const handleAddServer = () => {
    const id = generateVertexId("server", [...graph.servers, ...graph.tasks]);
    const label = `S${graph.servers.length + 1}`;
    const y = 100 + graph.servers.length * 80;

    const newServer: Vertex = {
      id,
      type: "server",
      label,
      x: 150,
      y: y,
    };

    setGraph((prev) => ({
      ...prev,
      servers: [...prev.servers, newServer],
    }));
  };

  const handleAddTask = () => {
    const id = generateVertexId("task", [...graph.servers, ...graph.tasks]);
    const label = `T${graph.tasks.length + 1}`;
    const y = 100 + graph.tasks.length * 80;

    const newTask: Vertex = {
      id,
      type: "task",
      label,
      x: 450,
      y: y,
    };

    setGraph((prev) => ({
      ...prev,
      tasks: [...prev.tasks, newTask],
    }));
  };

  const handleGenerateRandom = () => {
    const randomGraph = generateRandomGraph(5, 5, 0.4);
    setGraph(randomGraph);
    setSteps([]);
    setCurrentStepIndex(undefined);
    setResult(undefined);
  };

  const handleClear = () => {
    setGraph(createEmptyGraph());
    setSteps([]);
    setCurrentStepIndex(undefined);
    setResult(undefined);
  };

  const handleRemoveVertex = (id: string) => {
    setGraph((prev) => ({
      servers: prev.servers.filter((s) => s.id !== id),
      tasks: prev.tasks.filter((t) => t.id !== id),
      edges: prev.edges.filter((e) => e.from !== id && e.to !== id),
    }));
  };

  const handleRemoveEdge = (edge: Edge) => {
    setGraph((prev) => ({
      ...prev,
      edges: prev.edges.filter(
        (e) => !(e.from === edge.from && e.to === edge.to)
      ),
    }));
  };

  const handleAddEdge = (from: string, to: string) => {
    setGraph((prev) => ({
      ...prev,
      edges: [...prev.edges, { from, to }],
    }));
  };

  const handleRunAlgorithm = async () => {
    if (graph.servers.length === 0 || graph.tasks.length === 0) {
      alert("Add servers and tasks before running the algorithm");
      return;
    }

    setIsRunning(true);
    setSteps([]);
    setCurrentStepIndex(undefined);
    setResult(undefined);

    await new Promise((resolve) => setTimeout(resolve, 100));

    try {
      const adjacencyList = graphStateToAdjacencyList(graph);
      const serverIds = graph.servers.map((s) => s.id);
      const taskIds = graph.tasks.map((t) => t.id);

      const matchingResult = findMaxMatching(adjacencyList, serverIds, taskIds);

      setSteps(matchingResult.steps);
      setResult(matchingResult);

      await animateSteps(matchingResult.steps);
    } catch (error) {
      console.error("Algorithm execution error:", error);
      alert("An error occurred while executing the algorithm");
    } finally {
      setIsRunning(false);
    }
  };

  const animateSteps = async (allSteps: AlgorithmStep[]) => {
    for (let i = 0; i < allSteps.length; i++) {
      setCurrentStepIndex(i);
      await new Promise((resolve) => setTimeout(resolve, 800));
    }
  };

  const handleStepForward = () => {
    if (currentStepIndex === undefined) {
      setCurrentStepIndex(0);
    } else if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handleStepBack = () => {
    if (currentStepIndex !== undefined && currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Maximum Bipartite Matching</h1>
        <p className="app-subtitle">Hopcroft-Karp Algorithm</p>
      </header>

      <div className="app-content">
        <aside className="app-sidebar">
          <Toolbar
            onAddServer={handleAddServer}
            onAddTask={handleAddTask}
            onGenerateRandom={handleGenerateRandom}
            onRunAlgorithm={handleRunAlgorithm}
            onClear={handleClear}
            onStepForward={handleStepForward}
            onStepBack={handleStepBack}
            isRunning={isRunning}
            canStepForward={
              steps.length > 0 &&
              (currentStepIndex === undefined ||
                currentStepIndex < steps.length - 1)
            }
            canStepBack={currentStepIndex !== undefined && currentStepIndex > 0}
          />
        </aside>

        <main className="app-main">
          <Canvas
            graph={graph}
            onRemoveVertex={handleRemoveVertex}
            onRemoveEdge={handleRemoveEdge}
            onAddEdge={handleAddEdge}
            highlightedVertices={highlightedVertices}
            highlightedEdges={highlightedEdges}
            matchingEdges={matchingEdges}
          />
        </main>

        <aside className="app-log">
          <LogPanel
            steps={steps}
            currentStepIndex={currentStepIndex}
            result={result}
          />
        </aside>
      </div>
    </div>
  );
}

export default App;
