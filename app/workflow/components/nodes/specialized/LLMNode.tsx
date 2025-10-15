import React, { useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import { CustomNodeProps } from '../../../types';

export interface LLMConfig {
  model: string;
  temperature: number;
  maxTokens: number;
  topP: number;
  frequencyPenalty: number;
  presencePenalty: number;
  systemPrompt?: string;
}

interface LLMNodeData extends CustomNodeProps {
  data: {
    label: string;
    nodeType: string;
    onDelete: (id: string) => void;
    background: string;
    config?: LLMConfig;
  }
}

const defaultConfig: LLMConfig = {
  model: 'gpt-4',
  temperature: 0.7,
  maxTokens: 1000,
  topP: 1.0,
  frequencyPenalty: 0,
  presencePenalty: 0,
  systemPrompt: ''
};

const modelOptions = [
  { value: 'gpt-4', label: 'GPT-4' },
  { value: 'gpt-4-turbo', label: 'GPT-4 Turbo' },
  { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
  { value: 'claude-3-opus', label: 'Claude 3 Opus' },
  { value: 'claude-3-sonnet', label: 'Claude 3 Sonnet' },
  { value: 'claude-3-haiku', label: 'Claude 3 Haiku' },
  { value: 'llama-3-70b', label: 'Llama 3 70B' },
  { value: 'llama-3-8b', label: 'Llama 3 8B' },
  { value: 'mistral-large', label: 'Mistral Large' },
  { value: 'mistral-medium', label: 'Mistral Medium' },
];

const nodeStyles = {
  container: {
    padding: '10px',
    borderRadius: '4px',
    border: '1px solid #ddd',
    minWidth: '200px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
  },
  title: {
    fontWeight: 'bold',
  },
  configPanel: {
    marginTop: '8px',
    padding: '8px',
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: '4px',
  },
  configItem: {
    marginBottom: '8px',
  },
  label: {
    display: 'block',
    marginBottom: '4px',
    fontSize: '0.9em',
  },
  select: {
    width: '100%',
    padding: '4px',
    borderRadius: '4px',
    border: '1px solid #ddd',
  },
  input: {
    width: '100%',
    padding: '4px',
    borderRadius: '4px',
    border: '1px solid #ddd',
  },
  rangeContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  range: {
    flex: 1
  },
  rangeValue: {
    width: '40px',
    textAlign: 'center' as 'center',
    fontSize: '0.8em',
  },
  textarea: {
    width: '100%',
    padding: '4px',
    borderRadius: '4px',
    border: '1px solid #ddd',
    minHeight: '80px',
    resize: 'vertical' as 'vertical'
  }
};

export default function LLMNode({ id, data }: LLMNodeData) {
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [config, setConfig] = useState<LLMConfig>(data.config || defaultConfig);
  
  const handleConfigChange = (key: keyof LLMConfig, value: any) => {
    const newConfig = { ...config, [key]: value };
    setConfig(newConfig);
    // Here you would typically call a function to update the workflow state
  };

  return (
    <div style={{ ...nodeStyles.container, background: data.background }}>
      <Handle type="target" position={Position.Left} />
      
      <div style={nodeStyles.header}>
        <div style={nodeStyles.title}>{data.label}</div>
        <div>
          <button 
            onClick={() => setIsConfigOpen(!isConfigOpen)}
            style={{ marginRight: '4px', cursor: 'pointer' }}
          >
            ⚙️
          </button>
          <button 
            onClick={() => data.onDelete(id)}
            style={{ cursor: 'pointer' }}
          >
            ×
          </button>
        </div>
      </div>

      {isConfigOpen && (
        <div style={nodeStyles.configPanel}>
          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Model</label>
            <select
              style={nodeStyles.select}
              value={config.model}
              onChange={(e) => handleConfigChange('model', e.target.value)}
            >
              {modelOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Temperature</label>
            <div style={nodeStyles.rangeContainer}>
              <input
                type="range"
                style={nodeStyles.range}
                min="0"
                max="2"
                step="0.1"
                value={config.temperature}
                onChange={(e) => handleConfigChange('temperature', parseFloat(e.target.value))}
              />
              <span style={nodeStyles.rangeValue}>{config.temperature}</span>
            </div>
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Max Tokens</label>
            <input
              type="number"
              style={nodeStyles.input}
              value={config.maxTokens}
              min={1}
              max={32000}
              onChange={(e) => handleConfigChange('maxTokens', parseInt(e.target.value))}
            />
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Top P</label>
            <div style={nodeStyles.rangeContainer}>
              <input
                type="range"
                style={nodeStyles.range}
                min="0"
                max="1"
                step="0.01"
                value={config.topP}
                onChange={(e) => handleConfigChange('topP', parseFloat(e.target.value))}
              />
              <span style={nodeStyles.rangeValue}>{config.topP}</span>
            </div>
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Frequency Penalty</label>
            <div style={nodeStyles.rangeContainer}>
              <input
                type="range"
                style={nodeStyles.range}
                min="0"
                max="2"
                step="0.1"
                value={config.frequencyPenalty}
                onChange={(e) => handleConfigChange('frequencyPenalty', parseFloat(e.target.value))}
              />
              <span style={nodeStyles.rangeValue}>{config.frequencyPenalty}</span>
            </div>
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Presence Penalty</label>
            <div style={nodeStyles.rangeContainer}>
              <input
                type="range"
                style={nodeStyles.range}
                min="0"
                max="2"
                step="0.1"
                value={config.presencePenalty}
                onChange={(e) => handleConfigChange('presencePenalty', parseFloat(e.target.value))}
              />
              <span style={nodeStyles.rangeValue}>{config.presencePenalty}</span>
            </div>
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>System Prompt</label>
            <textarea
              style={nodeStyles.textarea}
              value={config.systemPrompt}
              placeholder="Enter instructions for the model..."
              onChange={(e) => handleConfigChange('systemPrompt', e.target.value)}
            />
          </div>
        </div>
      )}

      <Handle type="source" position={Position.Right} />
    </div>
  );
} 