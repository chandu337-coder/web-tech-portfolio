import { Assignment, SourceFile } from '../types/assignment';

const htmlRaw = import.meta.glob(
  '../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/HTML Programs/*.html',
  { query: '?raw', import: 'default', eager: true }
) as Record<string, string>;

const cssHtmlRaw = import.meta.glob(
  '../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/*.html',
  { query: '?raw', import: 'default', eager: true }
) as Record<string, string>;

const cssStylesRaw = import.meta.glob(
  '../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/CSS Programs/*.css',
  { query: '?raw', import: 'default', eager: true }
) as Record<string, string>;

const jsRaw = import.meta.glob(
  '../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/JS_lab_executed_programs/program_*/*',
  { query: '?raw', import: 'default', eager: true }
) as Record<string, string>;

const nodeRaw = import.meta.glob(
  '../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/NODEJS/nodejs/*.js',
  { query: '?raw', import: 'default', eager: true }
) as Record<string, string>;

const reactRaw = import.meta.glob(
  [
    '../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/FirstReactProject-2026/FirstReactProject/vite-project/src/*.{jsx,css}',
    '../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/Reactf1/reactf1/src/**/*.{jsx,css}',
    '../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/ReactProject/Project1/src/*.{jsx,css}',
    '../../Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/REACT/ReactProject/Project1_React_8_Components/src/**/*.{jsx,css}',
  ],
  { query: '?raw', import: 'default', eager: true }
) as Record<string, string>;

function basename(path: string): string {
  return path.split('/').pop() ?? path;
}

function buildHtmlAssignments(): Assignment[] {
  const entries = Object.entries(htmlRaw).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));
  return entries.map(([path, content], idx) => {
    const file = basename(path);
    const isPortal = file.toLowerCase().includes('student_portal');
    const num = isPortal ? 'Portal' : file.replace('.html', '');
    return {
      id: `html-${idx + 1}`,
      slug: `html-${file.replace('.html', '').toLowerCase()}`,
      title: isPortal ? 'HTML Student Portal' : `HTML Lab Program ${num}`,
      category: 'HTML',
      programNumber: num,
      objective: `Demonstrate ${isPortal ? 'a multi-section HTML student portal' : `HTML5 structure and elements in ${file}`}.`,
      explanation: `Original HTML5 coursework file (${file}) from the HTML Programs lab folder. Can be previewed directly in the browser.`,
      sourceFiles: [{ filename: file, language: 'html', content }],
      previewType: 'iframe',
      relatedAssets: file === 'P2.html' ? ['P2.docx'] : undefined,
    };
  });
}

function buildCssAssignments(): Assignment[] {
  const styleFiles: SourceFile[] = Object.entries(cssStylesRaw).map(([path, content]) => ({
    filename: basename(path),
    language: 'css',
    content,
  }));

  const entries = Object.entries(cssHtmlRaw).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));
  return entries.map(([path, content], idx) => {
    const file = basename(path);
    const isBs = file.startsWith('bs_');
    const num = file.replace('.html', '').toUpperCase();
    const files: SourceFile[] = [{ filename: file, language: 'html', content }];
    if (content.includes('style.css')) {
      const s = styleFiles.find((f) => f.filename === 'style.css');
      if (s) files.push(s);
    }
    if (content.includes('style1.css')) {
      const s = styleFiles.find((f) => f.filename === 'style1.css');
      if (s) files.push(s);
    }
    return {
      id: `css-${idx + 1}`,
      slug: `css-${file.replace('.html', '').toLowerCase()}`,
      title: isBs ? `Bootstrap Program ${num}` : `CSS Lab Program ${num}`,
      category: 'CSS & Bootstrap',
      programNumber: num,
      objective: isBs
        ? `Apply Bootstrap layout and components in ${file}.`
        : `Apply CSS3 styling, selectors, and layout properties in ${file}.`,
      explanation: `Original ${isBs ? 'Bootstrap' : 'CSS3'} coursework file (${file}) from the CSS Programs lab folder.`,
      sourceFiles: files,
      previewType: 'iframe',
      relatedAssets: file === 'c_p8.html' ? ['c_p8.docx'] : undefined,
    };
  });
}

function buildJsAssignments(): Assignment[] {
  const grouped = new Map<string, SourceFile[]>();
  for (const [path, content] of Object.entries(jsRaw)) {
    const match = path.match(/program_(\d+)\/([^/]+)$/);
    if (!match) continue;
    const prog = `program_${match[1]}`;
    const filename = match[2];
    const lang = filename.endsWith('.js') ? 'javascript' : 'html';
    const list = grouped.get(prog) ?? [];
    list.push({ filename, language: lang, content });
    grouped.set(prog, list);
  }

  return Array.from(grouped.entries())
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([prog, files], idx) => {
      const num = prog.replace('program_', '');
      const sortedFiles = files.sort((a, b) => a.filename.localeCompare(b.filename));
      return {
        id: `js-${idx + 1}`,
        slug: `js-${prog.replace('_', '-')}`,
        title: `JavaScript Lab Program ${num}`,
        category: 'JavaScript',
        programNumber: `JS-${num}`,
        objective: `Execute JavaScript laboratory exercise ${num} with separated HTML and script.js.`,
        explanation: `Original JavaScript lab program (${prog}) from JS_lab_executed_programs, with index.html and script.js.`,
        sourceFiles: sortedFiles,
        previewType: 'iframe',
      };
    });
}

function buildNodeAssignments(): Assignment[] {
  const entries = Object.entries(nodeRaw).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));
  return entries.map(([path, content], idx) => {
    const file = basename(path);
    const num = file.replace('.js', '');
    const isExpress = file.startsWith('express');
    const isDb = file.includes('db');
    return {
      id: `node-${idx + 1}`,
      slug: `node-${num.toLowerCase()}`,
      title: isExpress ? `Express.js Server (${file})` : isDb ? `Node.js Database Script (${file})` : `Node.js Program (${file})`,
      category: 'Node.js & Express',
      programNumber: num,
      objective: `Demonstrate server-side JavaScript using ${file}.`,
      explanation: `Original Node.js/Express script (${file}) from NODEJS/nodejs. Requires a local Node.js runtime${isDb ? ' and database connection' : ''}.`,
      sourceFiles: [{ filename: file, language: 'javascript', content }],
      previewType: 'backend-instructions',
      setupInstructions: `Run locally inside NODEJS/nodejs:\n1. npm install\n2. node ${file}`,
    };
  });
}

function buildReactAssignments(): Assignment[] {
  const projects = [
    {
      slug: 'react-first-project',
      title: 'First React Project (Vite)',
      programNumber: 'React-1',
      marker: 'FirstReactProject-2026/',
      objective: 'Introduction to React components, JSX, and array rendering in Vite.',
      explanation: 'Vite React starter project with App.jsx and App_array.jsx.',
    },
    {
      slug: 'react-f1-components',
      title: 'Reactf1 — Components & Forms',
      programNumber: 'React-2',
      marker: 'Reactf1/reactf1/',
      objective: 'Practice state, props, arrays, and controlled forms across multiple components.',
      explanation: 'Includes Counter.jsx, Display.jsx, Student.jsx, StudentArray.jsx, and StudentForm.jsx.',
    },
    {
      slug: 'react-project-1',
      title: 'ReactProject — Project1',
      programNumber: 'React-3',
      marker: 'ReactProject/Project1/',
      objective: 'Core Vite + React application structure and styling.',
      explanation: 'Foundational ReactProject/Project1 Vite application.',
    },
    {
      slug: 'react-8-components',
      title: 'ReactProject — 8 Components & Router',
      programNumber: 'React-4',
      marker: 'Project1_React_8_Components/',
      objective: 'Build a multi-component React app with Cards, Counter, Dashboard, Students, Users, and RouterDemo.',
      explanation: '8-component React project demonstrating component composition, JSON data fetching, and routing.',
    },
  ];

  return projects.map((proj, idx) => {
    const files: SourceFile[] = Object.entries(reactRaw)
      .filter(([path]) => path.includes(proj.marker))
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([path, content]) => {
        const filename = basename(path);
        return {
          filename,
          language: filename.endsWith('.css') ? 'css' : 'jsx',
          content,
        };
      });

    return {
      id: `react-${idx + 1}`,
      slug: proj.slug,
      title: proj.title,
      category: 'React',
      programNumber: proj.programNumber,
      objective: proj.objective,
      explanation: proj.explanation,
      sourceFiles: files,
      previewType: 'react-instructions',
      setupInstructions: `Run locally inside the project folder:\n1. npm install\n2. npm run dev`,
    };
  });
}

export const ASSIGNMENTS: Assignment[] = [
  ...buildHtmlAssignments(),
  ...buildCssAssignments(),
  ...buildJsAssignments(),
  ...buildNodeAssignments(),
  ...buildReactAssignments(),
];
