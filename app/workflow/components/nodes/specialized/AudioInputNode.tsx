import React, { useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import { CustomNodeProps } from '../../../types';

export interface AudioInputConfig {
  inputType: 'microphone' | 'file' | 'url';
  maxDuration?: number; // in seconds
  autoStart: boolean;
  fileTypes: string[]; // e.g. ['audio/mp3', 'audio/wav']
  language?: string;
  outputFormat: 'blob' | 'base64' | 'stream';
}

interface AudioInputNodeData extends CustomNodeProps {
  data: {
    label: string;
    nodeType: string;
    onDelete: (id: string) => void;
    background: string;
    config?: AudioInputConfig;
  }
}

const defaultConfig: AudioInputConfig = {
  inputType: 'microphone',
  autoStart: false,
  fileTypes: ['audio/mp3', 'audio/wav', 'audio/m4a', 'audio/ogg'],
  outputFormat: 'blob'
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
  },
  input: {
    width: '100%',
    padding: '4px',
    borderRadius: '4px',
    border: '1px solid #ddd',
  },
  checkbox: {
    marginRight: '8px',
  },
  recordButton: {
    backgroundColor: '#ff4444',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    width: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    margin: '8px auto',
  },
  fileInput: {
    width: '100%',
    marginTop: '8px',
  }
};

export default function AudioInputNode({ id, data }: AudioInputNodeData) {
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [config, setConfig] = useState<AudioInputConfig>(data.config || defaultConfig);
  const [isRecording, setIsRecording] = useState(false);
  
  const handleConfigChange = (key: keyof AudioInputConfig, value: any) => {
    const newConfig = { ...config, [key]: value };
    setConfig(newConfig);
    // Here you would typically call a function to update the workflow state
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // Implement actual recording logic here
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

      <div style={{ padding: '4px 0', textAlign: 'center' as 'center' }}>
        {config.inputType === 'microphone' && (
          <button 
            style={{
              ...nodeStyles.recordButton,
              backgroundColor: isRecording ? '#ff4444' : '#4CAF50'
            }}
            onClick={toggleRecording}
            title={isRecording ? 'Stop recording' : 'Start recording'}
          >
            {isRecording ? '■' : '●'}
          </button>
        )}
        
        {config.inputType === 'file' && (
          <input
            type="file"
            accept={config.fileTypes.join(',')}
            style={nodeStyles.fileInput}
          />
        )}
        
        {config.inputType === 'url' && (
          <input
            type="url"
            style={nodeStyles.input}
            placeholder="Enter audio URL"
          />
        )}
      </div>

      {isConfigOpen && (
        <div style={nodeStyles.configPanel}>
          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Input Type</label>
            <select
              style={nodeStyles.select}
              value={config.inputType}
              onChange={(e) => handleConfigChange('inputType', e.target.value)}
            >
              <option value="microphone">Microphone</option>
              <option value="file">File Upload</option>
              <option value="url">URL</option>
            </select>
          </div>

          {(config.inputType === 'microphone' || config.inputType === 'file') && (
            <div style={nodeStyles.configItem}>
              <label style={nodeStyles.label}>Max Duration (seconds)</label>
              <input
                type="number"
                style={nodeStyles.input}
                value={config.maxDuration || ''}
                min={1}
                placeholder="No limit"
                onChange={(e) => handleConfigChange('maxDuration', e.target.value ? parseInt(e.target.value) : undefined)}
              />
            </div>
          )}

          {config.inputType === 'microphone' && (
            <div style={nodeStyles.configItem}>
              <label style={nodeStyles.label}>
                <input
                  type="checkbox"
                  style={nodeStyles.checkbox}
                  checked={config.autoStart}
                  onChange={(e) => handleConfigChange('autoStart', e.target.checked)}
                />
                Auto-start Recording
              </label>
            </div>
          )}

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Language (optional)</label>
            <select
              style={nodeStyles.select}
              value={config.language || ''}
              onChange={(e) => handleConfigChange('language', e.target.value)}
            >
              <option value="">Auto-detect</option>
              <option value="en-US">English (US)</option>
              <option value="en-GB">English (UK)</option>
              <option value="es-ES">Spanish</option>
              <option value="fr-FR">French</option>
              <option value="de-DE">German</option>
              <option value="it-IT">Italian</option>
              <option value="ja-JP">Japanese</option>
              <option value="zh-CN">Chinese (Simplified)</option>
            </select>
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Output Format</label>
            <select
              style={nodeStyles.select}
              value={config.outputFormat}
              onChange={(e) => handleConfigChange('outputFormat', e.target.value)}
            >
              <option value="blob">Blob</option>
              <option value="base64">Base64</option>
              <option value="stream">Stream</option>
            </select>
          </div>
        </div>
      )}

      <Handle type="source" position={Position.Right} />
    </div>
  );
} 