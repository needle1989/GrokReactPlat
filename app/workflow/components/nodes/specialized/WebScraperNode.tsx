import React, { useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import { CustomNodeProps } from '../../../types';

export interface WebScraperConfig {
  browserType: 'chromium' | 'firefox' | 'webkit';
  headless: boolean;
  waitForSelector?: string;
  extractionMethod: 'css' | 'xpath' | 'text';
  selectorPath?: string;
  timeout: number;
  userAgent?: string;
}

interface WebScraperNodeData extends CustomNodeProps {
  data: {
    label: string;
    nodeType: string;
    onDelete: (id: string) => void;
    background: string;
    config?: WebScraperConfig;
  }
}

const defaultConfig: WebScraperConfig = {
  browserType: 'chromium',
  headless: true,
  extractionMethod: 'css',
  timeout: 30000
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

export default function WebScraperNode({ id, data }: WebScraperNodeData) {
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [config, setConfig] = useState<WebScraperConfig>(data.config || defaultConfig);
  
  const handleConfigChange = (key: keyof WebScraperConfig, value: any) => {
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
            <label style={nodeStyles.label}>Browser Type</label>
            <select
              style={nodeStyles.select}
              value={config.browserType}
              onChange={(e) => handleConfigChange('browserType', e.target.value)}
            >
              <option value="chromium">Chromium</option>
              <option value="firefox">Firefox</option>
              <option value="webkit">WebKit</option>
            </select>
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>
              <input
                type="checkbox"
                style={nodeStyles.checkbox}
                checked={config.headless}
                onChange={(e) => handleConfigChange('headless', e.target.checked)}
              />
              Headless Mode
            </label>
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Wait for Selector</label>
            <input
              type="text"
              style={nodeStyles.input}
              value={config.waitForSelector || ''}
              placeholder=".main-content"
              onChange={(e) => handleConfigChange('waitForSelector', e.target.value)}
            />
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Extraction Method</label>
            <select
              style={nodeStyles.select}
              value={config.extractionMethod}
              onChange={(e) => handleConfigChange('extractionMethod', e.target.value)}
            >
              <option value="css">CSS Selector</option>
              <option value="xpath">XPath</option>
              <option value="text">Text Content</option>
            </select>
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Selector/Path</label>
            <input
              type="text"
              style={nodeStyles.input}
              value={config.selectorPath || ''}
              placeholder={config.extractionMethod === 'xpath' ? '//div[@class="content"]' : '.article-content'}
              onChange={(e) => handleConfigChange('selectorPath', e.target.value)}
            />
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>Timeout (ms)</label>
            <input
              type="number"
              style={nodeStyles.input}
              value={config.timeout}
              min={1000}
              max={120000}
              step={1000}
              onChange={(e) => handleConfigChange('timeout', parseInt(e.target.value))}
            />
          </div>

          <div style={nodeStyles.configItem}>
            <label style={nodeStyles.label}>User Agent</label>
            <input
              type="text"
              style={nodeStyles.input}
              value={config.userAgent || ''}
              placeholder="Mozilla/5.0 ..."
              onChange={(e) => handleConfigChange('userAgent', e.target.value)}
            />
          </div>
        </div>
      )}

      <Handle type="source" position={Position.Right} />
    </div>
  );
} 