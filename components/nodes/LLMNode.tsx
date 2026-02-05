import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';

export default memo(({ data, isConnectable }: any) => {
  return (
    <div className="bg-white rounded-xl border border-blue-200 shadow-sm w-80 overflow-hidden">
      {/* Header */}
      <div className="bg-blue-50 px-4 py-3 border-b border-blue-100 flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-lg shadow-sm">
          🤖
        </div>
        <div>
          <div className="font-bold text-slate-800 text-sm">Gemini 1.5 Pro</div>
          <div className="text-[10px] text-blue-600 font-medium uppercase tracking-wide">AI Processor</div>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col gap-4">
        
        {/* Input 1: System Prompt */}
        <div className="relative">
          <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">System Prompt</label>
          <div className="text-xs text-slate-600 bg-slate-50 p-2 rounded border border-slate-100">
             You are a helpful assistant...
          </div>
          {/* Handle for connecting Text Node */}
          <Handle
            type="target"
            position={Position.Left}
            id="system-prompt"
            isConnectable={isConnectable}
            className="w-3 h-3 bg-blue-500 border-2 border-white top-8 -left-1.5"
          />
        </div>

        {/* Input 2: User Message */}
        <div className="relative">
          <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">User Message</label>
          <div className="text-xs text-slate-500 italic bg-slate-50 p-2 rounded border border-slate-100">
             (Connect a Text Node here)
          </div>
          {/* Handle for connecting Text Node */}
          <Handle
            type="target"
            position={Position.Left}
            id="user-message"
            isConnectable={isConnectable}
            className="w-3 h-3 bg-blue-500 border-2 border-white top-8 -left-1.5"
          />
        </div>

      </div>

      {/* Output Handle */}
      <div className="bg-slate-50 px-4 py-2 border-t border-slate-100 flex justify-end items-center">
        <span className="text-[10px] font-bold text-slate-400 uppercase mr-2">Output</span>
        <Handle
          type="source"
          position={Position.Right}
          id="output"
          isConnectable={isConnectable}
          className="w-3 h-3 bg-blue-500 border-2 border-white"
        />
      </div>
    </div>
  );
});