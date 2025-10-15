import React, { useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import { CustomNodeProps } from '../../../types';

export interface STTConfig {
  language: string;
  modelSize: 'base' | 'small' | 'medium' | 'large';
  audioSource: 'microphone' | 'file' | 'stream';
}

interface STTNodeData extends CustomNodeProps {
  data: {
    label: string;
    nodeType: string;
    onDelete: (id: string) => void;
    background: string;
    config?: STTConfig;
  }
}

const defaultConfig: STTConfig = {
  language: 'en-US',
  modelSize: 'medium',
  audioSource: 'microphone'
};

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
  }
};

export default function SpeechToTextNode({ id, data }: STTNodeData) {
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [config, setConfig] = useState<STTConfig>(data.config || defaultConfig);
  
  const handleConfigChange = (key: keyof STTConfig, value: any) => {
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
            <label style={nodeStyles.label}>Language</label>
            <select
              style={nodeStyles.select}
              value={config.language}
              onChange={(e) => handleConfigChange('language', e.target.value)}
            >
              <option value="en-US">English (US)</option>
              <option value="en-GB">English (UK)</option>
              <option value="es-ES">Spanish</option>
              <option value="fr-FR">French</option>
              <option value="de-DE">German</option>
              <option value="ja-JP">Japanese</option>
              <option value="zh-CN">Chinese (Simplified)</option>
            </select>
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Model Size</label>
            <select
              style={nodeStyles.select}
              value={config.modelSize}
              onChange={(e) => handleConfigChange('modelSize', e.target.value)}
            >
              <option value="base">Base (Fastest)</option>
              <option value="small">Small (Fast)</option>
              <option value="medium">Medium (Balanced)</option>
              <option value="large">Large (Most Accurate)</option>
            </select>
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Audio Source</label>
            <select
              style={nodeStyles.select}
              value={config.audioSource}
              onChange={(e) => handleConfigChange('audioSource', e.target.value)}
            >
              <option value="microphone">Microphone</option>
              <option value="file">File Upload</option>
              <option value="stream">Audio Stream</option>
            </select>
          </div>
        </div>
      )}

      <Handle type="source" position={Position.Right} />
    </div>
  );
} 