# Project 1 — React workshop
Based on the uploaded React + Vite configuration. Eight programs live in src/components; App.jsx selects a component. StudentCard is shared by Cards, Students and Dashboard.

## First run
Use a Node.js version compatible with the original Vite and ESLint dependencies (Node 22.13+ or 24 LTS). Open this folder in VS Code, then run:

```bash
npm install react-router-dom@6.30.1
npm run dev
```

The install command installs the original dependencies and adds React Router to package.json and package-lock.json. Open the URL printed by Vite. Choose a program from the dropdown. Save edits to see updates. Use Ctrl+C to stop.

Program 07 uses MemoryRouter inside the workshop; open /router/ for BrowserRouter with real URL changes. Program 08 reuses Registration and StudentCard. Data is in memory and resets on reload or when leaving the demo. Program 06 starts with public/users.json and can switch to a live API.

For teaching one component alone, temporarily replace App.jsx with a default App function returning the imported component. Restore the original App afterward.

Original package versions and Vite configuration retained. No original src folder was uploaded, so src has been created from the previous workshop programs. Installation and browser execution must be verified locally.
