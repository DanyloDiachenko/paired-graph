
export type VertexType = 'server' | 'task';


export interface Vertex {
  id: string;
  type: VertexType;
  label: string;
  x?: number;
  y?: number;
}


export interface Edge {
  from: string;
  to: string;
}


export interface GraphState {
  servers: Vertex[];
  tasks: Vertex[];
  edges: Edge[];
}


export type StepType = 'bfs' | 'dfs' | 'update' | 'complete' | 'init';


export interface AlgorithmStep {
  type: StepType;
  message: string;
  highlightedEdges?: string[];
  highlightedVertices?: string[];
  matching?: [string, string][];
  level?: Map<string, number>;
}


export interface MatchingResult {
  matching: [string, string][];
  steps: AlgorithmStep[];
  size: number;
  executionTime: number;
}


export interface AdjacencyList {
  [key: string]: string[];
}
