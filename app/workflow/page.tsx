'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  ReactFlow,
  ReactFlowProvider,
  Controls,
  Background,
  NodeTypes as ReactFlowNodeTypes,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

// Import components
import CustomNode from './components/nodes/CustomNode';
import ConditionalNode from './components/nodes/ConditionalNode';
import LLMNode from './components/nodes/specialized/LLMNode';
import TextInputNode from './components/nodes/specialized/TextInputNode';
import AudioInputNode from './components/nodes/specialized/AudioInputNode';
import SpeechToTextNode from './components/nodes/specialized/SpeechToTextNode';
import WebSearchNode from './components/nodes/specialized/WebSearchNode';
import WebScraperNode from './components/nodes/specialized/WebScraperNode';
import Sidebar from './components/Sidebar';
import FlowPanel from './components/FlowPanel';
import InputResultPanel from './components/InputResultPanel'; // 新增导入

// Import hooks and constants
import useWorkflowFlow from './hooks/useWorkflowFlow';
import { nodeTypes } from './constants/nodeTypes';
import { getWorkflowById } from '../home/workflows';

// Workflow container styles
const workflowContainerStyles = {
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
  emptyState: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    color: '#666',
    textAlign: 'center' as const,
    padding: '20px',
  },
};

export default function AgentWorkflow() {
  const searchParams = useSearchParams();
  const workflowId = searchParams.get('id') || undefined;
  const [workflowExists, setWorkflowExists] = useState<boolean>(true);

  // Check if the workflow exists
  useEffect(() => {
    if (workflowId) {
      const workflow = getWorkflowById(workflowId);
      setWorkflowExists(!!workflow);
    } else {
      setWorkflowExists(true); // No ID means blank workflow
    }
  }, [workflowId]);

  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onDragOver,
    onDrop,
    onInit,
    onDragStart,
    defaultEdgeOptions,
  } = useWorkflowFlow(nodeTypes, workflowId);

  // Define node types with explicit typing
  const customNodeTypes: ReactFlowNodeTypes = {
    custom: CustomNode,
    conditional: ConditionalNode,
    llm: LLMNode,
    textInput: TextInputNode,
    audioInput: AudioInputNode,
    stt: SpeechToTextNode,
    webSearch: WebSearchNode,
    webScraper: WebScraperNode,
  };

  return (
    <div style={workflowContainerStyles.container}>
      <Sidebar nodeTypes={nodeTypes} onDragStart={onDragStart} />
      <ReactFlowProvider>
        <div style={workflowContainerStyles.flowContainer}>
          {workflowExists ? (
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onInit={onInit as any}
              onDrop={onDrop}
              onDragOver={onDragOver}
              nodeTypes={customNodeTypes as any}
              defaultEdgeOptions={defaultEdgeOptions}
              fitView
            >
              <Controls />
              <Background color="#aaa" gap={16} />
              <FlowPanel />
            </ReactFlow>
          ) : (
            <div style={workflowContainerStyles.emptyState}>
              <h2 className="text-2xl font-bold mb-4">Workflow Not Found</h2>
              <p className="mb-6">The requested workflow template does not exist yet.</p>
              <p>You can start with a blank workflow by dragging components from the sidebar.</p>
            </div>
          )}
        </div>
      </ReactFlowProvider>
      <InputResultPanel nodes={nodes} edges={edges} /> {/* 新增面板 */}
    </div>
  );
}