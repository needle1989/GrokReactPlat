import React from 'react';
import { NodeTypeInfo } from '../types';

interface SidebarProps {
  nodeTypes: Record<string, NodeTypeInfo>;
  onDragStart: (event: React.DragEvent, nodeType: string) => void;
}

// Sidebar styles
const sidebarStyles = {
  container: {
    width: '250px',
    height: '100%',
    padding: '15px',
    borderRight: '1px solid #ddd',
    background: '#f8f8f8',
    overflowY: 'auto' as const,
  },
  title: {
    marginBottom: '15px', 
    color: 'black',
  },
  paragraph: {
    marginBottom: '10px', 
    fontSize: '14px', 
    color: 'black',
  },
};

// Node item styles
const nodeItemStyles = {
  container: {
    padding: '10px',
    marginBottom: '10px',
    borderRadius: '5px',
    cursor: 'grab',
    display: 'flex' as const,
    flexDirection: 'column' as const,
    gap: '5px',
    border: '1px solid #ddd',
    color: 'black',
  },
};

export const Sidebar: React.FC<SidebarProps> = ({ nodeTypes, onDragStart }) => {
  return (
    <aside style={sidebarStyles.container}>
      <h3 style={sidebarStyles.title}>AI Agent Components</h3>
      <p style={sidebarStyles.paragraph}>Drag components to the canvas</p>
      
      {Object.entries(nodeTypes).map(([type, info]) => (
        <div
          key={type}
          style={{
            ...nodeItemStyles.container,
            background: info.color,
          }}
          onDragStart={(event) => onDragStart(event, type)}
          draggable
        >
          <strong>{info.label}</strong>
          <small>{info.description}</small>
        </div>
      ))}
    </aside>
  );
};

export default Sidebar; 