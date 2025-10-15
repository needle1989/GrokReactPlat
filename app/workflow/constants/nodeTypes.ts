import { NodeTypeInfo } from '../types';

export const nodeTypes: Record<string, NodeTypeInfo> = {
  textInput: {
    label: 'Text Input',
    color: '#e8f5e9',
    description: 'Accept text input from the user',
    nodeComponent: 'textInput'
  },
  audioInput: {
    label: 'Audio Input',
    color: '#e0f7fa',
    description: 'Accept audio input from the user for speech recognition',
    nodeComponent: 'audioInput'
  },
  processor: { 
    label: 'Data Processor', 
    color: '#e8eaf6', 
    description: 'Transforms input data' 
  },
  llm: { 
    label: 'Large Language Model', 
    color: '#fff3e0', 
    description: 'Large Language Model with configurable parameters',
    nodeComponent: 'llm'
  },
  condition: { 
    label: 'Condition', 
    color: '#fff8e1', 
    description: 'Conditional logic with True/False outputs',
    nodeComponent: 'conditional'
  },
  stt: {
    label: 'Speech to Text',
    color: '#e0f7fa',
    description: 'Converts audio input to text using various STT services',
    nodeComponent: 'stt'
  },
  webSearch: {
    label: 'Web Search',
    color: '#f3e5f5',
    description: 'Performs web searches to retrieve information',
    nodeComponent: 'webSearch'
  },
  webScraper: {
    label: 'Web Scraper',
    color: '#ede7f6',
    description: 'Extracts data from websites using Puppeteer',
    nodeComponent: 'webScraper'
  }
}; 