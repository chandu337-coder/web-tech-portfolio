import { Link } from 'react-router-dom';

const SECTIONS = [
  { to: '/learnings', title: 'Learnings', desc: 'HTML, CSS, JavaScript, Node.js, and React.js concepts & programs.' },
  { to: '/assignments', title: 'Assignments', desc: 'Complete Web Technology lab programs with source code and previews.' },
  { to: '/projects', title: 'Projects', desc: 'PILLPOINT, CivicFix, MLFQ Simulator, and Hospital Management System.' },
  { to: '/devops', title: 'DevOps', desc: 'Git, GitHub workflow, Vite build pipeline, and deployment notes.' },
  { to: '/certificates', title: 'Certificates', desc: 'Verified academic certificates and achievements.' },
  { to: '/about', title: 'About Me', desc: 'Academic background, technical interests, and career goals.' },
];

export function HomePage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
      <section className="card" style={{ padding: 'clamp(1.75rem, 4vw, 3rem)' }}>
        <span className="badge">KLE Technological University · 3rd Semester, CSE</span>
        <h1 style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)', lineHeight: 1.15, margin: '1rem 0 0.75rem' }}>
          T. Thirta Chandra
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--accent-bright)', fontWeight: 600, margin: '0 0 1rem' }}>
          Aspiring Full Stack Developer
        </p>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '68ch', margin: '0 0 1.75rem' }}>
          Welcome to my Web Technology academic portfolio (Division F, Roll No. 629). This platform documents my
          coursework across HTML5, CSS3, JavaScript, Node.js, Express, and React, alongside full-stack projects.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <Link to="/assignments" className="btn btn-primary">
            Explore Assignments
          </Link>
          <Link to="/projects" className="btn btn-secondary">
            View Projects
          </Link>
          <a href="https://github.com/Chandu337coder" target="_blank" rel="noreferrer" className="btn btn-secondary">
            GitHub Profile
          </a>
          <a href="mailto:teluguthirta@gmail.com" className="btn btn-secondary">
            Email Me
          </a>
        </div>
      </section>

      <section>
        <h2 style={{ fontSize: '1.4rem', marginBottom: 'var(--space-md)' }}>Portfolio Sections</h2>
        <div className="grid-cards">
          {SECTIONS.map((sec) => (
            <Link key={sec.to} to={sec.to} className="card">
              <h3 style={{ margin: '0 0 0.5rem', color: 'var(--accent-bright)', fontSize: '1.1rem' }}>
                {sec.title}
              </h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{sec.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
