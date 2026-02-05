
import React from 'react';

export default function Sidebar() {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="w-64 bg-white border-r border-slate-200 p-4 flex flex-col gap-3 h-full shadow-sm">
      <div className="mb-2">
        <h2 className="font-bold text-slate-800">Nodes</h2>
        <p className="text-xs text-slate-500">Drag to canvas</p>
      </div>
      
      {/* Node List */}
      <div className="flex flex-col gap-2">
        <div className="p-2 border bg-slate-50 rounded cursor-grab" onDragStart={(e) => onDragStart(e, 'text-input')} draggable>📝 Text Input</div>
        <div className="p-2 border bg-slate-50 rounded cursor-grab" onDragStart={(e) => onDragStart(e, 'upload-image')} draggable>📷 Upload Image</div>
        <div className="p-2 border bg-slate-50 rounded cursor-grab" onDragStart={(e) => onDragStart(e, 'upload-video')} draggable>🎥 Upload Video</div>
        <div className="p-2 border bg-blue-50 border-blue-200 rounded cursor-grab" onDragStart={(e) => onDragStart(e, 'llm')} draggable>🤖 Gemini LLM</div>
        <div className="p-2 border bg-purple-50 border-purple-200 rounded cursor-grab" onDragStart={(e) => onDragStart(e, 'crop-image')} draggable>✂️ Crop Image</div>
        <div className="p-2 border bg-purple-50 border-purple-200 rounded cursor-grab" onDragStart={(e) => onDragStart(e, 'extract-frame')} draggable>🎞️ Extract Frame</div>
      </div>
    </aside>
  );
}