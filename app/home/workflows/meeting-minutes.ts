import { Node, Edge } from '@xyflow/react';

export const meetingMinutesWorkflow = {
  id: "meeting-minutes",
  title: "Meeting Minutes & Summaries",
  description: "AI tools that transcribe, summarize, and extract action items from meetings",
  color: "#e3f2fd",
  nodes: [
    {
      id: 'audio-input-1',
      type: 'audioInput',
      position: { x: 100, y: 100 },
      data: { 
        label: 'Meeting Recording',
        nodeType: 'audioInput',
        onDelete: () => {},
        background: '#e3f2fd',
        config: {
          inputType: 'file',
          autoStart: false,
          fileTypes: ['audio/mp3', 'audio/wav', 'audio/m4a'],
          outputFormat: 'blob',
          maxDuration: 7200 // 2 hours max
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
    },
    {
      id: 'llm-1',
      type: 'llm',
      position: { x: 700, y: 100 },
      data: { 
        label: 'Meeting Summarizer',
        nodeType: 'llm',
        onDelete: () => {},
        background: '#e3f2fd',
        config: {
          model: 'gpt-4',
          temperature: 0.3,
          maxTokens: 2000,
          systemPrompt: 'You are a meeting summarizer. Extract key points, decisions, and action items from the transcript.'
        }
      }
    },
    {
      id: 'text-output-1',
      type: 'textInput',
      position: { x: 1000, y: 100 },
      data: { 
        label: 'Meeting Summary',
        nodeType: 'textInput',
        onDelete: () => {},
        background: '#e3f2fd',
        config: {
          placeholder: 'Meeting summary will appear here...',
          multiline: true,
          required: false,
          defaultValue: '',
          label: 'Summary'
        }
      }
    }
  ] as Node[],
  edges: [
    {
      id: 'edge-1',
      source: 'audio-input-1',
      target: 'stt-1',
      type: 'default'
    },
    {
      id: 'edge-2',
      source: 'stt-1',
      target: 'llm-1',
      type: 'default'
    },
    {
      id: 'edge-3',
      source: 'llm-1',
      target: 'text-output-1',
      type: 'default'
    }
  ] as Edge[]
}; 