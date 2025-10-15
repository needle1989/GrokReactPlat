import { predefinedWorkflows } from './workflows';

// Define all workflows with their metadata
const allWorkflows = [
  {
    id: "digital-human",
    title: "AI-Powered Digital Human",
    description: "Virtual assistants and digital humans providing interactive customer service experiences",
    color: "#e8f5e9"
  },
  {
    id: "meeting-minutes",
    title: "Meeting Minutes & Summaries",
    description: "AI tools that transcribe, summarize, and extract action items from meetings",
    color: "#e3f2fd"
  },
  {
    id: "document-management",
    title: "Document Management",
    description: "Intelligent systems for organizing, processing, and extracting information from documents",
    color: "#fff8e1"
  },
  {
    id: "content-creation",
    title: "Writing & Content Creation",
    description: "AI assistance for drafting, editing, and optimizing various types of content",
    color: "#e8eaf6"
  },
  {
    id: "research-retrieval",
    title: "Research & Information",
    description: "Tools that help find, analyze, and synthesize information from large data sources",
    color: "#f3e5f5"
  },
  {
    id: "workflow-automation",
    title: "Workflow Automation",
    description: "Solutions that streamline and automate complex business processes and workflows",
    color: "#fff3e0"
  },
  {
    id: "collaboration",
    title: "Communication & Collaboration",
    description: "AI-enhanced tools that improve team communication and collaborative work",
    color: "#e0f2f1"
  }
];

// Export the workflows with their metadata
export const workflows = allWorkflows;

// Export the full workflow data for use in the workflow editor
export { predefinedWorkflows }; 