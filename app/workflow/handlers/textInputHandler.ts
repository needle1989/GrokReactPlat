import { TextInputConfig } from '../components/nodes/specialized/TextInputNode';

export interface TextInputData {
  text: string;
  isValid: boolean;
  metadata: {
    inputType: 'text';
    timestamp: string;
    characterCount: number;
  };
}

export async function handleTextInput(
  inputText: string, 
  config: TextInputConfig
): Promise<TextInputData> {
  // Validate the text input based on configuration
  const isRequired = config.required;
  const maxLength = config.characterLimit;
  
  // Check if input is valid
  const isEmpty = !inputText || inputText.trim() === '';
  const isTooLong = maxLength ? inputText.length > maxLength : false;
  const isValid = !(isRequired && isEmpty) && !isTooLong;

  // Process the input
  const processedText = inputText.trim();
  
  return {
    text: processedText,
    isValid,
    metadata: {
      inputType: 'text',
      timestamp: new Date().toISOString(),
      characterCount: processedText.length
    }
  };
} 