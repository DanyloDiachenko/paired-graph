import { GraphState, Vertex, Edge, AdjacencyList } from '../types/types';


export function generateRandomGraph(
    numServers: number = 5,
    numTasks: number = 5,
    edgeProbability: number = 0.3
): GraphState {
    const servers: Vertex[] = [];
    const tasks: Vertex[] = [];
    const edges: Edge[] = [];


    for (let i = 0; i < numServers; i++) {
        servers.push({
            id: `server-${i}`,
            type: 'server',
            label: `S${i + 1}`,
            x: 150,
            y: 100 + i * 80,
        });
    }


    for (let i = 0; i < numTasks; i++) {
        tasks.push({
            id: `task-${i}`,
            type: 'task',
            label: `T${i + 1}`,
            x: 450,
            y: 100 + i * 80,
        });
    }


    servers.forEach(server => {
        tasks.forEach(task => {
            if (Math.random() < edgeProbability) {
                edges.push({
                    from: server.id,
                    to: task.id,
                });
            }
        });
    });


    servers.forEach(server => {
        const hasEdge = edges.some(e => e.from === server.id);
        if (!hasEdge && tasks.length > 0) {
            const randomTask = tasks[Math.floor(Math.random() * tasks.length)];
            edges.push({
                from: server.id,
                to: randomTask.id,
            });
        }
    });

    tasks.forEach(task => {
        const hasEdge = edges.some(e => e.to === task.id);
        if (!hasEdge && servers.length > 0) {
            const randomServer = servers[Math.floor(Math.random() * servers.length)];
            edges.push({
                from: randomServer.id,
                to: task.id,
            });
        }
    });

    return { servers, tasks, edges };
}


export function validateGraph(graph: GraphState): string | null {

    const allIds = [...graph.servers.map(s => s.id), ...graph.tasks.map(t => t.id)];
    const uniqueIds = new Set(allIds);
    if (uniqueIds.size !== allIds.length) {
        return 'Duplicate vertex IDs found';
    }


    const serverIds = new Set(graph.servers.map(s => s.id));
    const taskIds = new Set(graph.tasks.map(t => t.id));

    for (const edge of graph.edges) {
        if (!serverIds.has(edge.from)) {
            return `Invalid edge: server ${edge.from} not found`;
        }
        if (!taskIds.has(edge.to)) {
            return `Invalid edge: task ${edge.to} not found`;
        }
    }

    return null;
}


export function graphStateToAdjacencyList(graph: GraphState): AdjacencyList {
    const adjacencyList: AdjacencyList = {};


    graph.servers.forEach(server => {
        adjacencyList[server.id] = [];
    });


    graph.edges.forEach(edge => {
        if (!adjacencyList[edge.from]) {
            adjacencyList[edge.from] = [];
        }
        adjacencyList[edge.from].push(edge.to);
    });

    return adjacencyList;
}


export function exportGraph(graph: GraphState): string {
    return JSON.stringify(graph, null, 2);
}


export function importGraph(json: string): GraphState | null {
    try {
        const graph = JSON.parse(json) as GraphState;
        const error = validateGraph(graph);
        if (error) {
            console.error('Invalid graph:', error);
            return null;
        }
        return graph;
    } catch (e) {
        console.error('Failed to parse graph JSON:', e);
        return null;
    }
}


export function createEmptyGraph(): GraphState {
    return {
        servers: [],
        tasks: [],
        edges: [],
    };
}


export function generateVertexId(type: 'server' | 'task', existing: Vertex[]): string {
    let id = 0;
    let newId = `${type}-${id}`;

    while (existing.some(v => v.id === newId)) {
        id++;
        newId = `${type}-${id}`;
    }

    return newId;
}
