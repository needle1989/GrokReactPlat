import React, { useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import { CustomNodeProps } from '../../../types';

export interface TextInputConfig {
  placeholder: string;
  defaultValue?: string;
  multiline: boolean;
  characterLimit?: number;
  required: boolean;
  label?: string;
}

interface TextInputNodeData extends CustomNodeProps {
  data: {
    label: string;
    nodeType: string;
    onDelete: (id: string) => void;
    background: string;
    config?: TextInputConfig;
  }
}

const defaultConfig: TextInputConfig = {
  placeholder: 'Enter text here...',
  multiline: false,
  required: true,
  defaultValue: '',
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
  input: {
    width: '100%',
    padding: '4px',
    borderRadius: '4px',
    border: '1px solid #ddd',
  },
  textarea: {
    width: '100%',
    padding: '4px',
    borderRadius: '4px',
    border: '1px solid #ddd',
    minHeight: '80px',
    resize: 'vertical' as 'vertical'
  },
  checkbox: {
    marginRight: '8px',
  }
};

export default function TextInputNode({ id, data }: TextInputNodeData) {
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [config, setConfig] = useState<TextInputConfig>(data.config || defaultConfig);
  
  const handleConfigChange = (key: keyof TextInputConfig, value: any) => {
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

      <div style={{ padding: '4px 0' }}>
        {config.multiline ? (
          <textarea
            style={nodeStyles.textarea}
            placeholder={config.placeholder}
            defaultValue={config.defaultValue}
            maxLength={config.characterLimit}
            required={config.required}
          />
        ) : (
          <input
            type="text"
            style={nodeStyles.input}
            placeholder={config.placeholder}
            defaultValue={config.defaultValue}
            maxLength={config.characterLimit}
            required={config.required}
          />
        )}
      </div>

      {isConfigOpen && (
        <div style={nodeStyles.configPanel}>
          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Field Label</label>
            <input
              type="text"
              style={nodeStyles.input}
              value={config.label || ''}
              placeholder="Input field label"
              onChange={(e) => handleConfigChange('label', e.target.value)}
            />
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Placeholder</label>
            <input
              type="text"
              style={nodeStyles.input}
              value={config.placeholder}
              onChange={(e) => handleConfigChange('placeholder', e.target.value)}
            />
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Default Value</label>
            <input
              type="text"
              style={nodeStyles.input}
              value={config.defaultValue || ''}
              onChange={(e) => handleConfigChange('defaultValue', e.target.value)}
            />
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>
              <input
                type="checkbox"
                style={nodeStyles.checkbox}
                checked={config.multiline}
                onChange={(e) => handleConfigChange('multiline', e.target.checked)}
              />
              Multiline Text
            </label>
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Character Limit</label>
            <input
              type="number"
              style={nodeStyles.input}
              value={config.characterLimit || ''}
              min={1}
              placeholder="No limit"
              onChange={(e) => handleConfigChange('characterLimit', e.target.value ? parseInt(e.target.value) : undefined)}
            />
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>
              <input
                type="checkbox"
                style={nodeStyles.checkbox}
                checked={config.required}
                onChange={(e) => handleConfigChange('required', e.target.checked)}
              />
              Required
            </label>
          </div>
        </div>
      )}

      <Handle type="source" position={Position.Right} />
    </div>
  );
} 