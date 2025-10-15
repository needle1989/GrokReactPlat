import { Node, Edge } from '@xyflow/react';

export const textToSpeechAudioWorkflow = {
  id: "text-to-speech",
  title: "Text To Speech Transformation",
  description: "AI tools that transform text to speech",
  color: "#e3f2fd",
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
      id: 'stt-1',
      type: 'stt',
      position: { x: 400, y: 100 },
      data: { 
        label: 'Speech to Text',
        nodeType: 'stt',
        onDelete: () => {},
        background: '#e3f2fd',
        config: {
          model: 'whisper-large-v3',
          language: 'auto',
          timestamp: true
        }
      }
    }
  ] as Node[],
  edges: [
    {
      id: 'edge-1',
      source: 'text-input-1',
      target: 'stt-1',
      type: 'default'
    }
  ] as Edge[]
}; 