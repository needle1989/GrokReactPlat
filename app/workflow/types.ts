import { Node } from '@xyflow/react';

// Type for node type definitions
export interface NodeTypeInfo {
  label: string;
  color: string;
  description: string;
  nodeComponent?: string;
}

export type NodeTypes = {
  [key: string]: NodeTypeInfo;
};

export interface NodeData {
  label: string;
  nodeType: string;
  onDelete: (id: string) => void;
  background: string;
  [key: string]: unknown;
}

export type AgentNode = Node<NodeData>;

export type CustomNodeProps = {
  data: NodeData;
  id: string;
}; 