
import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';

export default memo(({ data, isConnectable }: any) => {
  // Change the label based on the file name manually for now
  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-sm w-64 p-4">
      <div className="font-bold text-sm mb-2">{data.label}</div>
      <div className="text-xs text-slate-500">Node Logic Pending...</div>
      
      {/* Inputs on Left */}
      <Handle type="target" position={Position.Left} isConnectable={isConnectable} />
      
      {/* Outputs on Right */}
      <Handle type="source" position={Position.Right} isConnectable={isConnectable} />
    </div>
  );
});