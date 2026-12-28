# Sohely Das — portfolio

An original interactive React + Vite portfolio. The resume is included at public/resume.pdf.

## Windows setup

1. Install Node.js (20.19+ or 22+ recommended).
2. Extract this ZIP to Downloads. Open the **portfolio** folder in VS Code (the folder containing package.json).
3. Open Terminal > New Terminal and run:
   ```cmd
   npm install
   npm run dev
   ```
4. Open the Local URL printed by Vite, usually http://localhost:5173.
5. To stop the development server, press Ctrl+C and answer Y if prompted.

If you have an existing incomplete portfolio folder, rename it as a backup before extracting this one. Do not copy old node_modules into the new folder.

## Production build

```cmd
npm run build
npm run preview
```

Deploy on a static host such as Vercel: build command npm run build; output directory dist. No API keys or database required.

## Customization

- src/App.jsx: project information, links, skills and community roles.
- src/style.css: both themes and responsive design.
- public/resume.pdf: replace with your latest resume.
- Project graphic panels are illustrative concepts, not actual app screenshots. Replace with verified screenshots if desired.
- PulseWatch is labeled in development. Confirm its repository URL before public deployment.
- Theme is stored locally. Terminal is a command-based portfolio explorer, not a shell.

## Features

Light/dark toggle, animated hero typography, interactive workspace, selectable project gallery and modal, categorized skills, terminal, expandable leadership entries, draggable hobby notes, resume download and social links.
