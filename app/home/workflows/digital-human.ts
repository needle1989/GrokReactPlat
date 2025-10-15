import { Node, Edge } from '@xyflow/react';

export const digitalHumanWorkflow = {
  id: "digital-human",
  title: "AI-Powered Digital Human",
  description: "Virtual assistants and digital humans providing interactive customer service experiences",
  color: "#e8f5e9",
  nodes: [
    {
      id: 'text-input-1',
      type: 'textInput',
      position: { x: 100, y: 100 },
      data: { 
        label: 'User Input',
        nodeType: 'textInput',
        onDelete: () => {},
        background: '#e8f5e9',
        config: {
          placeholder: 'Type your message here...',
          multiline: true,
          required: true,
          defaultValue: '',
          label: 'User Message'
        }
      }
    },
    {
      id: 'llm-1',
      type: 'llm',
      position: { x: 400, y: 100 },
      data: { 
        label: 'AI Response Generator',
        nodeType: 'llm',
        onDelete: () => {},
        background: '#e8f5e9',
        config: {
          model: 'gpt-4',
          temperature: 0.7,
          maxTokens: 500,
          systemPrompt: 'You are a helpful and friendly digital assistant.'
        }
      }
    },
    {
      id: 'audio-output-1',
      type: 'audioInput',
      position: { x: 700, y: 100 },
      data: { 
        label: 'Speech Output',
        nodeType: 'audioInput',
        onDelete: () => {},
        background: '#e8f5e9',
        config: {
          inputType: 'microphone',
          autoStart: false,
          fileTypes: ['audio/mp3', 'audio/wav'],
          outputFormat: 'blob'
        }
      }
    }
  ] as Node[],
  edges: [
    {
      id: 'edge-1',
      source: 'text-input-1',
      target: 'llm-1',
      type: 'default'
    },
    {
      id: 'edge-2',
      source: 'llm-1',
      target: 'audio-output-1',
      type: 'default'
    }
  ] as Edge[]
}; 