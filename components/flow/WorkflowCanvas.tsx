"use client";

import React, { useCallback, useState } from 'react';
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  Connection,
  Edge,
  Node,
  useNodesState,
  useEdgesState,
  ReactFlowProvider,
} from 'reactflow';
import 'reactflow/dist/style.css';

// --------------------------------------------------------------------
// ✅ CORRECTED PATHS START HERE
// --------------------------------------------------------------------

// 1. Sidebar Components (Siblings in "components/flow/")
import Sidebar from './Sidebar'; 
import HistorySidebar from './HistorySidebar';
import PropertiesPanel from './PropertiesPanel';

// 2. Node Components (Go up one folder "..", then into "nodes/")
import TextInputNode from '../nodes/TextInputNode';
import LLMNode from '../nodes/LLMNode';
import UploadVideoNode from '../nodes/UploadVideoNode';

// ⚠️ Check your file explorer: Ensure this file exists as "UploadImageNode.tsx"
import UploadImageNode from '../nodes/UploadImageNode.tsx'; 

// ⚠️ Check your file explorer: You have "EXtractFrameNode.tsx" (Capital X) in your screenshot.
// We must import it exactly as it is named, or rename the file to "ExtractFrameNode.tsx".
// I will assume you renamed it to standard format:
import ExtractFrameNode from '../nodes/ExtractFrameNode'; 

import CropImageNode from '../nodes/CropImageNode';

// --------------------------------------------------------------------
// END OF IMPORTS
// --------------------------------------------------------------------

const nodeTypes = {
  'text-input': TextInputNode,
  'upload-image': UploadImageNode,
  'upload-video': UploadVideoNode,
  'llm': LLMNode,
  'crop-image': CropImageNode,
  'extract-frame': ExtractFrameNode,
};

// ... (The rest of your component code stays the same)
// ... rest of the code ...
const initialNodes: Node[] = [];

export default function WorkflowCanvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  // Connection Logic
  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  // Node Selection Logic
  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
  }, []);

  // 4. Drag & Drop Logic
  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');

      // Check if the dropped element is valid
      if (typeof type === 'undefined' || !type) {
        return;
      }

      // Calculate position
      // (We subtract offsets to center the node under the mouse roughly)
      const position = {
        x: event.clientX - 300, 
        y: event.clientY - 100,
      };

      const newNode: Node = {
        id: `${type}-${nodes.length + 1}`,
        type,
        position,
        data: { label: `${type.replace('-', ' ')}` }, // Temporary label
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [nodes, setNodes]
  );

  const updateNodeData = (nodeId: string, newData: any) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          return { ...node, data: { ...node.data, ...newData } };
        }
        return node;
      })
    );
    setSelectedNode((prev) => (prev ? { ...prev, data: { ...prev.data, ...newData } } : null));
  };

  const runWorkflow = async () => {
    if (nodes.length === 0) {
      alert("Please add some nodes first!");
      return;
    }

    setIsRunning(true);
    console.log("Run Started...");

    try {
      const startResponse = await fetch('/api/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });
      
      const startData = await startResponse.json();
      
      if (!startData.success) {
        throw new Error("Failed to start workflow");
      }

      const runId = startData.runId;
      console.log(`Task started: ${runId}. Polling...`);

      const pollInterval = setInterval(async () => {
        try {
          const checkResponse = await fetch('/api/check', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ runId }),
          });
          
          const checkData = await checkResponse.json();

          if (checkData.status === "COMPLETED") {
            clearInterval(pollInterval);
            setIsRunning(false);
            alert(`✅ AI Result:\n\n${checkData.output.result}`);
          } 
          else if (checkData.status === "FAILED" || checkData.status === "ERROR") {
            clearInterval(pollInterval);
            setIsRunning(false);
            alert("❌ Workflow Failed.");
          }
        } catch (err) {
          console.error("Polling error", err);
          clearInterval(pollInterval);
          setIsRunning(false);
        }
      }, 1000);

    } catch (error) {
      console.error("Run Failed:", error);
      alert("Failed to connect to server.");
      setIsRunning(false);
    }
  };

  return (
    <div className="w-full h-screen flex flex-col">
      {/* Header */}
      <header className="h-16 bg-white border-b flex items-center justify-between px-6 shadow-sm z-10 relative">
        <div className="flex items-center gap-2">
           <span className="text-2xl">🤖</span>
           <h1 className="font-bold text-slate-800 text-xl">Weavy Clone</h1>
        </div>
        
        <button 
          onClick={runWorkflow}
          disabled={isRunning}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            isRunning 
              ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
              : "bg-black hover:bg-slate-800 text-white"
          }`}
        >
          {isRunning ? "Running..." : "Run Workflow"}
        </button>
      </header>

      {/* Main 3-Column Layout */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* 1. Left Sidebar (Tools) */}
        <Sidebar />

        {/* 2. Center Canvas */}
        <div className="flex-1 h-full bg-slate-50 relative">
          <ReactFlowProvider>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onNodeClick={onNodeClick}
              onDragOver={onDragOver} // 👈 Added Drag Handler
              onDrop={onDrop}         // 👈 Added Drop Handler
              nodeTypes={nodeTypes}
              fitView
            >
              <Background color="#f1f5f9" gap={20} />
              <Controls />
            </ReactFlow>
          </ReactFlowProvider>
        </div>

        {/* 3. Right Sidebar (History / Properties) */}
        {/* We switch between History and Properties based on selection, 
            or just show History for now as per requirements */}
        <div className="flex h-full">
            {selectedNode ? (
                <PropertiesPanel selectedNode={selectedNode} updateNodeData={updateNodeData} />
            ) : (
                <HistorySidebar />
            )}
        </div>

      </div>
    </div>
  );
}