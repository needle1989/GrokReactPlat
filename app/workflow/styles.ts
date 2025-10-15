import { CSSProperties } from 'react';

export const nodeStyles = {
  container: {
    padding: '10px',
    borderRadius: '4px',
    border: '1px solid #ddd',
    color: 'black',
    position: 'relative',
    minWidth: '150px',
  } as CSSProperties,
  
  handle: {
    background: '#888',
  } as CSSProperties,
};

export const deleteButtonStyles = {
  button: {
    position: 'absolute',
    top: '0px',
    right: '0px',
    background: 'rgba(255, 255, 255, 0.5)',
    color: 'black',
    border: 'none',
    borderRadius: '50%',
    width: '15px',
    height: '15px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    padding: 0,
    lineHeight: 1,
    transition: 'background-color 0.2s',
  } as CSSProperties,
  defaultColor: 'rgba(255, 255, 255, 0.5)',
  hoverColor: '#888',
};

export const sidebarStyles = {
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

export const nodeItemStyles = {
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

export const workflowContainerStyles = {
  container: {
    width: '100vw', 
    height: '100vh', 
    display: 'flex', 
    background: 'white',
  },
  
  flowContainer: {
    flex: 1, 
    height: '100%', 
    background: 'white',
  },
};

export const panelStyles = {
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

export const defaultEdgeOptions = {
  type: 'smoothstep',
  animated: false,
  style: { stroke: '#555' },
  markerEnd: {
    type: 'arrowclosed' as const,
    color: '#555',
  },
}; 