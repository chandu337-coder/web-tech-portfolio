import { AssignmentCategory } from '../types/assignment';

export interface LearningTopic {
  slug: string;
  title: string;
  category: AssignmentCategory;
  summary: string;
  keyConcepts: string[];
}

export const LEARNING_TOPICS: LearningTopic[] = [
  {
    slug: 'html',
    title: 'HTML5',
    category: 'HTML',
    summary: 'Semantic document structure, forms, tables, lists, links, media embedding, and student portal layouts.',
    keyConcepts: [
      'Document structure & semantic elements',
      'Forms, input types, and attributes',
      'Lists, tables, links, and media',
      'Multi-section portal pages',
    ],
  },
  {
    slug: 'css',
    title: 'CSS3 & Bootstrap',
    category: 'CSS & Bootstrap',
    summary: 'Selectors, box model, display properties, styled forms, external stylesheets, and Bootstrap grid/components.',
    keyConcepts: [
      'Element, class, ID, and attribute selectors',
      'Box model, margins, borders, and display properties',
      'Styled forms and external CSS',
      'Bootstrap responsive layouts',
    ],
  },
  {
    slug: 'javascript',
    title: 'JavaScript',
    category: 'JavaScript',
    summary: '28 executed laboratory programs covering variables, control flow, functions, arrays, DOM manipulation, and events.',
    keyConcepts: [
      'Variables, data types, and operators',
      'Conditionals, loops, and functions',
      'DOM selection and event handling',
      'Interactive browser-based lab exercises',
    ],
  },
  {
    slug: 'nodejs',
    title: 'Node.js & Express',
    category: 'Node.js & Express',
    summary: 'Core Node.js modules, custom modules, database connectivity scripts, and Express.js server routing.',
    keyConcepts: [
      'Node.js runtime and custom modules (mymodule.js)',
      'Database connectivity scripts (4db.js – 6db.js)',
      'Express.js routing and middleware (express1.js – express3.js)',
      'Package management with package.json',
    ],
  },
  {
    slug: 'react',
    title: 'React.js',
    category: 'React',
    summary: 'Component-based UI architecture, props, state, hooks, list rendering, forms, and React Router.',
    keyConcepts: [
      'JSX and functional components',
      'State management and event handling',
      'Rendering arrays and student/user cards',
      'Client-side routing with React Router',
    ],
  },
];
