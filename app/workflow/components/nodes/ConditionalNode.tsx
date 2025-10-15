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

export const ConditionalNode = ({ data, id }: NodeProps) => {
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
      
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>{label}</div>
        <div style={{ fontSize: '0.9em', marginBottom: '15px' }}>if (condition) &#123; ... &#125;</div>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          marginTop: '10px',
          borderTop: '1px dashed #ccc',
          paddingTop: '10px'
        }}>
          <div style={{ textAlign: 'center', flex: 1 }}>
            <div style={{ fontSize: '0.8em', color: '#666' }}>True</div>
            <Handle 
              id="true"
              type="source" 
              position={Position.Bottom}
              style={{ ...nodeStyles.handle, background: '#ff00aa', left: '25%' }}
            />
          </div>
          <div style={{ textAlign: 'center', flex: 1 }}>
            <div style={{ fontSize: '0.8em', color: '#666' }}>False</div>
            <Handle 
              id="false"
              type="source" 
              position={Position.Bottom}
              style={{ ...nodeStyles.handle, background: '#00ffaa', left: '75%' }}
            />
          </div>
        </div>
      </div>
      
      <button
        onClick={handleDelete}
        style={deleteButtonStyles.button}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = deleteButtonStyles.hoverColor)}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = deleteButtonStyles.defaultColor)}
      >
        ×
      </button>
    </div>
  );
};

export default ConditionalNode; 