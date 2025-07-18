import React, { useState } from 'react';

function SearchBar({ tools, onSelect, visible, onClose }) {
  const [query, setQuery] = useState('');
  const filtered = tools.filter(
    (tool) =>
      tool.name?.toLowerCase().includes(query.toLowerCase()) ||
      tool.description?.toLowerCase().includes(query.toLowerCase())
  );

  if (!visible) return null;
  return (
    <div className="search-bar-modal" onClick={onClose}>
      <div className="search-bar-content" onClick={e => e.stopPropagation()}>
        <input
          autoFocus
          type="text"
          placeholder="Search tools..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <ul>
          {filtered.map(tool => (
            <li key={tool.id} onClick={() => onSelect(tool)}>
              {tool.name}
            </li>
          ))}
          {filtered.length === 0 && <li>No results</li>}
        </ul>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default SearchBar;