
import React, { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { FileImage, Type, Play, Scissors, Video } from 'lucide-react';
import { clsx } from 'clsx';

// Icon mapping for the 6 required node types
const icons = {
  text: Type,
  image: FileImage,
  video: Video,
  llm: Play,
  crop: Scissors,
  extract: Video,
};

const CustomNode = ({ data, selected }: NodeProps) => {
  // Logic for the Pulsating Glow (Requirement Page 8)
  const isRunning = data.status === 'RUNNING';
  const isComplete = data.status === 'COMPLETED';
  const isFailed = data.status === 'FAILED';

  // Choose the correct icon based on the node type
  const Icon = icons[data.nodeType as keyof typeof icons] || Type;

  return (
    <div
      className={clsx(
        "w-64 rounded-lg border-2 bg-white shadow-sm transition-all",
        // Selection state
        selected ? "border-purple-500 ring-1 ring-purple-500" : "border-slate-200",
        // Pulsating Glow Effect for Running state
        isRunning && "animate-pulse border-purple-500 ring-4 ring-purple-100",
        isComplete && "border-green-500 ring-1 ring-green-100",
        isFailed && "border-red-500 ring-1 ring-red-100"
      )}
    >
      {/* Node Header */}
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-2">
        <Icon className="h-4 w-4 text-slate-500" />
        <span className="text-sm font-medium text-slate-700">{data.label}</span>
        
        {/* Status Badge */}
        {isRunning && <span className="ml-auto text-xs text-purple-600">Running...</span>}
        {isComplete && <span className="ml-auto text-xs text-green-600">Done</span>}
        {isFailed && <span className="ml-auto text-xs text-red-600">Failed</span>}
      </div>

      {/* Node Content */}
      <div className="p-4">
        <div className="text-xs text-slate-500 mb-2">
           {/* This is where dynamic inputs will eventually go */}
           {data.content || "Configure node settings..."}
        </div>
        
        {/* Output Display (Requirement Page 8: Show results inline) */}
        {data.output && (
          <div className="mt-2 rounded bg-slate-100 p-2 text-xs text-slate-700 overflow-hidden">
            <div className="font-semibold text-[10px] text-slate-400 uppercase">Result:</div>
            {typeof data.output === 'object' 
              ? JSON.stringify(data.output, null, 2) 
              : data.output}
          </div>
        )}
      </div>

      {/* Connection Handles (The dots you drag lines from) */}
      <Handle type="target" position={Position.Left} className="!bg-slate-400 !w-3 !h-3" />
      <Handle type="source" position={Position.Right} className="!bg-purple-500 !w-3 !h-3" />
    </div>
  );
};

export default memo(CustomNode);