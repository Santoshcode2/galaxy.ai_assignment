import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';

export default memo(({ data, isConnectable }: any) => {
  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-sm w-64 overflow-hidden">
      {/* Header */}
      <div className="bg-slate-50 px-3 py-2 border-b border-slate-100 flex items-center gap-2">
        <span className="text-lg">🎥</span>
        <span className="text-xs font-bold text-slate-700 uppercase">Upload Video</span>
      </div>

      {/* Body - Visual Mock */}
      <div className="p-3">
        <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 flex flex-col items-center justify-center text-slate-400 bg-slate-50 hover:bg-slate-100 transition-colors">
          <span className="text-2xl mb-1">🎬</span>
          <span className="text-xs font-medium">Click to Upload</span>
          <span className="text-[10px] text-slate-300 mt-1">MP4, MOV</span>
        </div>
      </div>

      {/* Handles */}
      <Handle
        type="source"
        position={Position.Right}
        id="video-output"
        isConnectable={isConnectable}
        className="w-3 h-3 bg-blue-500 border-2 border-white"
      />
    </div>
  );
});