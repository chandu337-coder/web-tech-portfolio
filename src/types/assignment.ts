export type AssignmentCategory = 'HTML' | 'CSS & Bootstrap' | 'JavaScript' | 'Node.js & Express' | 'React';

export type PreviewType = 'iframe' | 'backend-instructions' | 'react-instructions';

export interface SourceFile {
  filename: string;
  language: 'html' | 'css' | 'javascript' | 'jsx' | 'json';
  content: string;
}

export interface Assignment {
  id: string;
  slug: string;
  title: string;
  category: AssignmentCategory;
  programNumber: string;
  objective: string;
  explanation: string;
  sourceFiles: SourceFile[];
  previewType: PreviewType;
  relatedAssets?: string[];
  setupInstructions?: string;
}
