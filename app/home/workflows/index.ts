import { digitalHumanWorkflow } from './digital-human';
import { meetingMinutesWorkflow } from './meeting-minutes';
import { textToSpeechAudioWorkflow } from './text-to-speech';

// Export all predefined workflows
export const predefinedWorkflows = [
  digitalHumanWorkflow,
  meetingMinutesWorkflow,
  textToSpeechAudioWorkflow
  // Add more workflows as they are created
];

// Helper function to get a workflow by ID
export function getWorkflowById(id: string) {
  return predefinedWorkflows.find(workflow => workflow.id === id);
} 