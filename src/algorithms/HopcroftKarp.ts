import { AdjacencyList, AlgorithmStep, MatchingResult } from '../types/types';

const NIL = 'NIL';
const INF = Number.MAX_SAFE_INTEGER;


export class HopcroftKarpAlgorithm {
    private graph: AdjacencyList;
    private servers: string[];
    private tasks: string[];
    private pairU: Map<string, string>;
    private pairV: Map<string, string>;
    private dist: Map<string, number>;
    private steps: AlgorithmStep[];

    constructor(graph: AdjacencyList, servers: string[], tasks: string[]) {
        this.graph = graph;
        this.servers = servers;
        this.tasks = tasks;
        this.pairU = new Map();
        this.pairV = new Map();
        this.dist = new Map();
        this.steps = [];


        this.servers.forEach(u => this.pairU.set(u, NIL));
        this.tasks.forEach(v => this.pairV.set(v, NIL));
    }


    public findMaxMatching(): MatchingResult {
        const startTime = performance.now();

        this.steps.push({
            type: 'init',
            message: 'Starting Hopcroft-Karp algorithm',
            highlightedVertices: [],
            highlightedEdges: [],
        });

        let matching = 0;

        while (this.bfs()) {
            for (const u of this.servers) {
                if (this.pairU.get(u) === NIL && this.dfs(u)) {
                    matching++;
                }
            }
        }

        const endTime = performance.now();


        const finalMatching: [string, string][] = [];
        for (const u of this.servers) {
            const v = this.pairU.get(u);
            if (v && v !== NIL) {
                finalMatching.push([u, v]);
            }
        }

        this.steps.push({
            type: 'complete',
            message: `Algorithm completed. Found maximum matching of size ${matching}`,
            highlightedVertices: [],
            highlightedEdges: [],
            matching: finalMatching,
        });

        return {
            matching: finalMatching,
            size: matching,
            steps: this.steps,
            executionTime: endTime - startTime,
        };
    }


    private bfs(): boolean {
        const queue: string[] = [];


        this.servers.forEach(u => {
            if (this.pairU.get(u) === NIL) {
                this.dist.set(u, 0);
                queue.push(u);
            } else {
                this.dist.set(u, INF);
            }
        });

        this.dist.set(NIL, INF);

        const highlightedVertices: string[] = [];
        const highlightedEdges: string[] = [];


        while (queue.length > 0) {
            const u = queue.shift()!;
            highlightedVertices.push(u);

            if (this.dist.get(u)! < this.dist.get(NIL)!) {
                const neighbors = this.graph[u] || [];

                for (const v of neighbors) {
                    const pairOfV = this.pairV.get(v) || NIL;

                    if (this.dist.get(pairOfV)! === INF) {
                        this.dist.set(pairOfV, this.dist.get(u)! + 1);

                        if (pairOfV !== NIL) {
                            queue.push(pairOfV);
                            highlightedEdges.push(`${u}-${v}`);
                        }
                    }
                }
            }
        }

        const foundPath = this.dist.get(NIL)! !== INF;

        this.steps.push({
            type: 'bfs',
            message: foundPath
                ? `BFS: Found augmenting path from servers to tasks`
                : `BFS: No augmenting paths found, algorithm will stop`,
            highlightedVertices,
            highlightedEdges,
            level: new Map(this.dist),
        });

        return foundPath;
    }


    private dfs(u: string): boolean {
        if (u === NIL) {
            return true;
        }

        const neighbors = this.graph[u] || [];
        const highlightedEdges: string[] = [];

        for (const v of neighbors) {
            const pairOfV = this.pairV.get(v) || NIL;

            if (this.dist.get(pairOfV)! === this.dist.get(u)! + 1) {
                highlightedEdges.push(`${u}-${v}`);

                if (this.dfs(pairOfV)) {

                    this.pairV.set(v, u);
                    this.pairU.set(u, v);

                    this.steps.push({
                        type: 'dfs',
                        message: `DFS: Found augmenting path, added edge ${u} -> ${v}`,
                        highlightedEdges: [`${u}-${v}`],
                        highlightedVertices: [u, v],
                    });

                    return true;
                }
            }
        }

        this.dist.set(u, INF);
        return false;
    }


    public getSteps(): AlgorithmStep[] {
        return this.steps;
    }
}


export function findMaxMatching(
    graph: AdjacencyList,
    servers: string[],
    tasks: string[]
): MatchingResult {
    const algorithm = new HopcroftKarpAlgorithm(graph, servers, tasks);
    return algorithm.findMaxMatching();
}
