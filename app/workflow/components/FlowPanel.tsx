import React from 'react';
import { Panel } from '@xyflow/react';

// Panel styles
const panelStyles = {
  container: {
    background: 'white', 
    padding: '10px', 
    borderRadius: '5px', 
    border: '1px solid #ddd',
  },
  title: {
    color: 'black',
  },
  description: {
    color: 'black',
  },
};

export const FlowPanel: React.FC = () => {
  return (
    <Panel position="top-right">
      <div style={panelStyles.container}>
        <h3 style={panelStyles.title}>AI Agent Workflow Editor</h3>
        <p style={panelStyles.description}>Drag components from the sidebar to build your agent workflow</p>
      </div>
    </Panel>
  );
};

export default FlowPanel; 