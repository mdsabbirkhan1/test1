import React, { useEffect, useState } from 'react';
import htmlTools from '../tools/html';
import cssTools from '../tools/css';
import javascriptTools from '../tools/javascript';
import jsonTools from '../tools/json';

function Tools() {
  const [tools, setTools] = useState([]);

  useEffect(() => {
    // Combine all tools
    const allTools = [
      ...htmlTools,
      ...cssTools,
      ...javascriptTools,
      ...jsonTools,
    ];
    setTools(allTools);
  }, []);

  return (
    <div className="tools-page">
      <h1>All Tools</h1>
      <p>Browse and search all available tools by category.</p>
      <ul>
        {tools.length === 0 && <li>No tools yet. Add some in the tools files!</li>}
        {tools.map((tool) => (
          <li key={tool.id}>{tool.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default Tools;