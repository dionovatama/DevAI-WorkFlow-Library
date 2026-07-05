export interface Workflow {
  id: number;
  title: string;
  snippet: string;
  aiUsed: string;
  tools: string[];
  tags: string[];
  prompt: string;
  output: string;
  timestamp: string;
}
