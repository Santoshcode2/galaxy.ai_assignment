import React, { memo, useState, useEffect } from 'react';
import { Handle, Position, useReactFlow } from 'reactflow'; // 👈 Added useReactFlow

export default memo(({ id, data, isConnectable }: any) => {
  const [text, setText] = useState(data.text || '');
  const { setNodes } = useReactFlow(); // 👈 Access the global state

  const handleChange = (evt: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = evt.target.value;
    setText(newText);
    
    // 🏗️ FORCE UPDATE: This ensures the backend actually sees what you typed!
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === id) {
          node.data = { ...node.data, text: newText };
        }
        return node;
      })
    );
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-sm w-64 overflow-hidden">
      {/* Header */}
      <div className="bg-slate-50 px-3 py-2 border-b border-slate-100 flex items-center gap-2">
        <span className="text-lg">📝</span>
        <span className="text-xs font-bold text-slate-700 uppercase">Text Input</span>
      </div>

      {/* Body */}
      <div className="p-3">
        <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">
          Your Prompt
        </label>
        <textarea
          className="w-full text-xs p-2 border border-slate-200 rounded-md focus:outline-none focus:border-blue-500 resize-none h-20 bg-slate-50"
          placeholder="Type something here..."
          value={text}
          onChange={handleChange}
        />
      </div>

      {/* Output Handle */}
      <div className="bg-slate-50 px-3 py-1.5 border-t border-slate-100 flex justify-end">
         <span className="text-[9px] text-slate-400 mr-2 uppercase tracking-wider">Text Output</span>
         <Handle
            type="source"
            position={Position.Right}
            id="text-output"
            isConnectable={isConnectable}
            className="w-3 h-3 bg-blue-500 border-2 border-white"
            style={{ right: -6 }}
        />
      </div>
    </div>
  );
});