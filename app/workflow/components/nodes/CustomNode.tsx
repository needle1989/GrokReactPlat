import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';

// Define node data type
interface NodeData {
  label: string;
  nodeType: string;
  onDelete: (id: string) => void;
  background: string;
}

// Node styles
const nodeStyles = {
  container: {
    padding: '10px', 
    borderRadius: '4px',
    border: '1px solid #ddd',
    color: 'black',
    position: 'relative' as const,
    minWidth: '150px',
    textAlign: 'center' as const,
  },
  handle: {
    background: '#888',
  },
};

// Delete button styles
const deleteButtonStyles = {
  button: {
    position: 'absolute' as const,
    top: '0px',
    right: '0px',
    background: 'rgba(255, 255, 255, 0.5)',
    color: 'black',
    border: 'none',
    borderRadius: '50%',
    width: '15px',
    height: '15px',
    cursor: 'pointer',
    display: 'flex' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    fontSize: '14px',
    padding: 0,
    lineHeight: 1,
    transition: 'background-color 0.2s',
  },
  defaultColor: 'rgba(255, 255, 255, 0.5)',
  hoverColor: '#888',
};

export const CustomNode = ({ data, id }: NodeProps) => {
  const nodeData = data as unknown as NodeData;
  const { label, onDelete, background } = nodeData;
  
  const handleDelete = () => {
    onDelete(id);
  };

  return (
    <div style={{ 
      ...nodeStyles.container,
      background,
    }}>
      <Handle 
        type="target" 
        position={Position.Left} 
        style={nodeStyles.handle} 
      />
      <div style={{ marginBottom: '8px' }}>{label}</div>
      <button
        onClick={handleDelete}
        style={deleteButtonStyles.button}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = deleteButtonStyles.hoverColor)}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = deleteButtonStyles.defaultColor)}
      >
        ×
      </button>
      <Handle 
        type="source" 
        position={Position.Right}
        style={nodeStyles.handle}
      />
    </div>
  );
};

export default CustomNode; 