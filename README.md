# 🎯 Maximum Matching Finder Application

> **A beautiful, interactive visualization tool for finding maximum matching in bipartite graphs using the Hopcroft-Karp algorithm**

[![React](https://img.shields.io/badge/React-19.2.3-61dafb?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.9.5-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Create React App](https://img.shields.io/badge/CRA-5.0.1-09D3AC?logo=create-react-app)](https://create-react-app.dev/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Components](#-components)
- [Getting Started](#-getting-started)
- [Testing](#-testing)
- [Architecture](#-architecture)
- [Known Issues](#-known-issues)
- [Demo](#-demo)

---

## 🌟 Overview

Successfully implemented **SPA application** using React + TypeScript for visualization and finding maximum matching in a bipartite graph using the **Hopcroft-Karp algorithm**.

### What is Maximum Matching?

In graph theory, a matching is a set of edges without common vertices. A **maximum matching** is a matching that contains the largest possible number of edges. The Hopcroft-Karp algorithm finds maximum matching in bipartite graphs in **O(E√V)** time complexity.

---

## ✨ Features

| Category | Features |
|----------|----------|
| **🎨 Visualization** | Gradient backgrounds, smooth animations, real-time step highlighting |
| **🔄 Interactive Editor** | Add/remove vertices and edges, drag connections, instant feedback |
| **⚡ Algorithm** | Full Hopcroft-Karp implementation with BFS and DFS phases |
| **📊 Analytics** | Live statistics, execution time tracking, detailed step logs |
| **🎲 Utilities** | Random graph generation, import/export, graph validation |
| **📱 Responsive** | Modern CSS Grid layout, works on all screen sizes |

---

## 🛠 Tech Stack

```yaml
Framework: React 19.2.3
Language: TypeScript 4.9.5
Build Tool: Create React App 5.0.1
Styling: Vanilla CSS with gradients and animations
Algorithm: Hopcroft-Karp (O(E√V))
State Management: React Hooks
```

---

## 🧩 Components

### Algorithm & Utilities

#### **`HopcroftKarp.ts`**
The core algorithm implementation with three key features:

```typescript
class HopcroftKarpAlgorithm {
  // ✅ BFS phase - builds layered graph
  // ✅ DFS phase - finds augmenting paths
  // ✅ Step collection - enables visualization
}
```

#### **`GraphUtils.ts`**
Utility functions for graph manipulation:

- ✅ **Random graph generation** - Creates test graphs with configurable size
- ✅ **Graph structure validation** - Ensures bipartite property
- ✅ **Adjacency list conversion** - Optimizes algorithm performance
- ✅ **Export/Import** - Save and load graph configurations

#### **`types.ts`**
Complete TypeScript type definitions:

```typescript
Vertex | Edge | GraphState | AlgorithmStep | MatchingResult
```

---

### UI Components

<table>
<tr>
<td width="50%">

#### **`Toolbar.tsx`**
Control panel with intuitive buttons:

- ➕ **Add Server / Task**
- 🎲 **Generate Random Graph**
- ▶️ **Run Algorithm**
- 🗑️ **Clear Graph**
- ⏮️ ⏭️ **Step Navigation**

</td>
<td width="50%">

#### **`Canvas.tsx`**
Interactive workspace:

- 🖱️ **Create Connections**  
  Click server → click task
- ❌ **Delete Elements**  
  Remove vertices and edges
- ✨ **Gradient Background**
- 🎨 **Step Highlighting**

</td>
</tr>
<tr>
<td width="50%">

#### **`Vertex.tsx`**
Smart vertex component:

- 🔵 **Servers** - Blue color
- 🟢 **Tasks** - Green color
- 🟡 **Current Step** - Highlighted
- 💖 **In Matching** - Pink accent

</td>
<td width="50%">

#### **`LogPanel.tsx`**
Comprehensive logging:

- 📝 **Algorithm Steps**
- 📊 **Live Statistics**
- 🎯 **Phase Indicators**  
  BFS, DFS, Update, Complete
- ⏱️ **Execution Time**

</td>
</tr>
</table>

#### **`App.tsx`**
Main orchestrator:

- 🎭 **Graph State Management** - Centralized state control
- 🔄 **Component Coordination** - Seamless data flow
- ⚡ **Algorithm Animation** - Smooth step transitions (800ms)
- 📐 **Responsive Layout** - CSS Grid-based design

---

## 🚀 Getting Started

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/paired-graph.git

# Navigate to project directory
cd paired-graph

# Install dependencies
npm install
```

### Running the Application

```bash
# Start development server
npm start
```

The application will open at **http://localhost:3000**

### Build for Production

```bash
# Create optimized production build
npm run build
```

---

## 🧪 Testing

### ✅ Project Status

| Metric | Status |
|--------|--------|
| **Compilation** | ✅ Compiled successfully |
| **Runtime** | ✅ Running on http://localhost:3000 |
| **Warnings** | ⚠️ 1 ESLint warning (non-critical) |

---

### 🎨 Visual Testing

<details>
<summary><b>1. Initial State</b> - Click to expand</summary>

**Verified:**
- ✅ Interface displays correctly
- ✅ Three panels: Toolbar (left), Canvas (center), LogPanel (right)
- ✅ Gradient background and modern design
- ✅ All buttons visible and accessible

</details>

<details>
<summary><b>2. Random Graph Generation</b> - Click to expand</summary>

**Verified:**
- ✅ Generation created 5 servers and 5 tasks
- ✅ Vertices arranged in two columns (bipartite graph)
- ✅ Edges correctly connect servers with tasks
- ✅ Visual distinction between servers (blue) and tasks (green)

</details>

<details>
<summary><b>3. Algorithm Execution</b> - Click to expand</summary>

**Verified:**
- ✅ Algorithm executed successfully
- ✅ Maximum matching found (size visible in statistics)
- ✅ Matching edges highlighted in pink
- ✅ Vertices in matching also highlighted
- ✅ Log panel shows all steps (BFS, DFS phases)
- ✅ Execution time displayed correctly

</details>

---

### ⚙️ Functional Testing

#### Graph Editor
| Feature | Status | Description |
|---------|--------|-------------|
| **Add Vertices** | ✅ | Works for both servers and tasks |
| **Delete Vertices** | ✅ | "✕" button removes vertex and related edges |
| **Create Connections** | ✅ | Click server → click task creates edge |
| **Delete Connections** | ✅ | Click on edge shows confirm and removes |
| **Random Generation** | ✅ | "Random graph" button creates new graph |

#### Hopcroft-Karp Algorithm
- ✅ **BFS Phase** - Correctly builds layered graph
- ✅ **DFS Phase** - Finds augmenting paths
- ✅ **Result** - Maximum matching found
- ✅ **Animation** - Steps display sequentially (800ms each)

#### Visualization
- ✅ **Vertex Highlighting** - Works on each step
- ✅ **Edge Highlighting** - Highlights needed edges
- ✅ **Matching Display** - Final matching highlighted in pink
- ✅ **Animations** - Smooth transitions and effects

#### Logging
- ✅ **Algorithm Steps** - All phases recorded
- ✅ **Statistics** - Matching size and execution time
- ✅ **Phase Icons** - Visual indicators for each step type

---

## 🏗 Architecture

### File Structure

```
src/
├── algorithms/
│   └── HopcroftKarp.ts       # Hopcroft-Karp algorithm implementation
├── components/
│   ├── Canvas.tsx            # Interactive workspace
│   ├── Canvas.css
│   ├── LogPanel.tsx          # Algorithm log panel
│   ├── LogPanel.css
│   ├── Toolbar.tsx           # Control panel
│   ├── Toolbar.css
│   ├── Vertex.tsx            # Vertex component
│   └── Vertex.css
├── types/
│   └── types.ts              # TypeScript type definitions
├── utils/
│   └── GraphUtils.ts         # Graph utility functions
├── App.tsx                   # Main application component
├── App.css
└── index.tsx                 # Application entry point
```

### Algorithm Flow

```mermaid
graph LR
    A[Start] --> B[Initialize Graph]
    B --> C[BFS Phase]
    C --> D{Found Augmenting Path?}
    D -->|Yes| E[DFS Phase]
    E --> F[Update Matching]
    F --> C
    D -->|No| G[Complete]
    G --> H[Display Result]
```

---

## ⚠️ Known Issues

### ESLint Warning (Non-Critical)

```
Line 167:26: Function declared in a loop contains unsafe references to variable(s) 'newId'
```

| Property | Value |
|----------|-------|
| **Status** | Not critical |
| **Reason** | Using variable in closure inside while loop |
| **Impact** | Does not affect functionality |
| **Priority** | Low |

---

## 🎬 Demo

### Work Demonstration

The application successfully demonstrates:

1. **Graph Generation Testing** - Random bipartite graph creation
2. **Algorithm Execution** - Step-by-step Hopcroft-Karp visualization
3. **Interactive Editing** - Real-time graph manipulation
4. **Result Visualization** - Beautiful matching display

---

## 🎉 Conclusion

### ✅ All Requirements Met

| Requirement | Status |
|-------------|--------|
| **Full Hopcroft-Karp Algorithm** | ✅ Implemented |
| **Interactive Graph Editor** | ✅ Created |
| **Visualization with Animation** | ✅ Working Correctly |
| **Modern UI Design** | ✅ Gradients & Effects |
| **Testing & Validation** | ✅ Thoroughly Tested |

---

## 🚀 Project Status

<div align="center">

### **Project Ready to Use!**

Made with ❤️ using React & TypeScript

[Report Bug](https://github.com/yourusername/paired-graph/issues) • [Request Feature](https://github.com/yourusername/paired-graph/issues)

</div>

---

<div align="center">

**⭐ Star this repository if you find it helpful!**

</div>