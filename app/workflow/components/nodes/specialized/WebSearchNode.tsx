import React, { useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import { CustomNodeProps } from '../../../types';

export interface WebSearchConfig {
  searchEngine: 'google' | 'bing' | 'duckduckgo';
  resultCount: number;
  includeImages: boolean;
  region: string;
  safeSearch: boolean;
}

interface WebSearchNodeData extends CustomNodeProps {
  data: {
    label: string;
    nodeType: string;
    onDelete: (id: string) => void;
    background: string;
    config?: WebSearchConfig;
  }
}

const defaultConfig: WebSearchConfig = {
  searchEngine: 'google',
  resultCount: 5,
  includeImages: false,
  region: 'us',
  safeSearch: true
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
  }
};

export default function WebSearchNode({ id, data }: WebSearchNodeData) {
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [config, setConfig] = useState<WebSearchConfig>(data.config || defaultConfig);
  
  const handleConfigChange = (key: keyof WebSearchConfig, value: any) => {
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
            <label style={nodeStyles.label}>Search Engine</label>
            <select
              style={nodeStyles.select}
              value={config.searchEngine}
              onChange={(e) => handleConfigChange('searchEngine', e.target.value)}
            >
              <option value="google">Google</option>
              <option value="bing">Bing</option>
              <option value="duckduckgo">DuckDuckGo</option>
            </select>
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Results Count</label>
            <input
              type="number"
              style={nodeStyles.input}
              value={config.resultCount}
              min={1}
              max={20}
              onChange={(e) => handleConfigChange('resultCount', parseInt(e.target.value))}
            />
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Region</label>
            <select
              style={nodeStyles.select}
              value={config.region}
              onChange={(e) => handleConfigChange('region', e.target.value)}
            >
              <option value="us">United States</option>
              <option value="uk">United Kingdom</option>
              <option value="eu">European Union</option>
              <option value="asia">Asia</option>
              <option value="global">Global</option>
            </select>
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>
              <input
                type="checkbox"
                style={nodeStyles.checkbox}
                checked={config.includeImages}
                onChange={(e) => handleConfigChange('includeImages', e.target.checked)}
              />
              Include Images
            </label>
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>
              <input
                type="checkbox"
                style={nodeStyles.checkbox}
                checked={config.safeSearch}
                onChange={(e) => handleConfigChange('safeSearch', e.target.checked)}
              />
              Safe Search
            </label>
          </div>
        </div>
      )}

      <Handle type="source" position={Position.Right} />
    </div>
  );
} 