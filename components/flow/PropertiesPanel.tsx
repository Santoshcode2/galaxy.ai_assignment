
import React from 'react';

export default function PropertiesPanel({ selectedNode, updateNodeData }: any) {
  if (!selectedNode) {
    return (
      <div className="w-80 border-l bg-white p-4 shadow-lg">
        <p className="text-gray-500 text-sm">Select a node to edit its properties.</p>
      </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    updateNodeData(selectedNode.id, { [e.target.name]: e.target.value });
  };

  return (
    <div className="w-80 border-l bg-white p-6 shadow-xl h-full flex flex-col">
      <h2 className="font-bold text-lg mb-4 text-slate-800 border-b pb-2">
        {selectedNode.data.label}
      </h2>

      <div className="space-y-4">
        {/* Text Input Node Settings */}
        {selectedNode.type === 'text-input' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Input Text
            </label>
            <textarea
              name="text"
              rows={4}
              className="w-full border rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Type your input here..."
              value={selectedNode.data.text || ''}
              onChange={handleChange}
            />
          </div>
        )}

        {/* LLM Node Settings */}
        {selectedNode.type === 'llm' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              AI Prompt
            </label>
            <textarea
              name="prompt"
              rows={6}
              className="w-full border rounded-md p-2 textnpm install -D tailwindcss postcss autoprefixer-sm focus:ring-purple-500 outline-none"
              placeholder="e.g., Summarize this text..."
              value={selectedNode.data.prompt || ''}
              onChange={handleChange}
            />
            <p className="text-xs text-gray-500 mt-2">
              Use <span className="font-mono bg-gray-100 px-1">{`{{input}}`}</span> to reference variables.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}