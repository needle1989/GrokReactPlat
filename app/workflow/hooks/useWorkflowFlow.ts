import { useState, useCallback, useEffect } from 'react';
import {
  Connection,
  useNodesState,
  useEdgesState,
  addEdge,
  ReactFlowInstance,
  MarkerType,
  Node,
  Edge,
} from '@xyflow/react';
import { NodeTypeInfo, NodeData } from '../types';
import { getWorkflowById } from '../../home/workflows';

export const useWorkflowFlow = (
  nodeTypeDefinitions: Record<string, NodeTypeInfo>,
  workflowId?: string
) => {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node<NodeData>>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);

  const deleteNode = useCallback((id: string) => {
    setNodes((nodes) => nodes.filter((node) => node.id !== id));
    setEdges((edges) => edges.filter((edge) => edge.source !== id && edge.target !== id));
  }, [setNodes, setEdges]);

  // Load predefined workflow if workflowId is provided
  useEffect(() => {
    if (workflowId) {
      const workflow = getWorkflowById(workflowId);
      if (workflow) {
        // Add onDelete function to each node
        const nodesWithDelete = workflow.nodes.map(node => ({
          ...node,
          data: {
            ...node.data,
            onDelete: deleteNode
          }
        })) as Node<NodeData>[];
        
        setNodes(nodesWithDelete);
        setEdges(workflow.edges);
      }
    }
  }, [workflowId, setNodes, setEdges, deleteNode]);

  const defaultEdgeOptions = {
    type: 'smoothstep',
    animated: false,
    style: { stroke: '#555' },
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: '#555',
    },
  };

  const onConnect = useCallback(
    (params: Connection) => {
      setEdges((eds) => addEdge({ ...params, ...defaultEdgeOptions }, eds));
    },
    [setEdges]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      if (!reactFlowInstance) return;

      const reactFlowBounds = event.currentTarget.getBoundingClientRect();
      const type = event.dataTransfer.getData('application/reactflow');
      
      if (!type || !nodeTypeDefinitions[type]) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const nodeInfo = nodeTypeDefinitions[type];
      const newNode = {
        id: `${type}_${Date.now()}`,
        type: nodeInfo.nodeComponent || 'custom',
        position,
        data: { 
          label: nodeInfo.label,
          nodeType: type,
          onDelete: deleteNode,
          background: nodeInfo.color
        }
      };

      setNodes((nds) => [...nds, newNode]);
    },
    [reactFlowInstance, setNodes, deleteNode, nodeTypeDefinitions]
  );

  const onInit = useCallback((instance: ReactFlowInstance) => {
    setReactFlowInstance(instance);
  }, []);

  const onDragStart = useCallback((event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  }, []);

  return {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onDragOver,
    onDrop,
    onInit,
    onDragStart,
    deleteNode,
    defaultEdgeOptions
  };
};

export default useWorkflowFlow; 