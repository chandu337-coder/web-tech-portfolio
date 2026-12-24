import { useParams, Link } from 'react-router-dom';

function PageShell({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="card">
      <span className="badge">Milestone 1 Scaffold</span>
      <h1 style={{ margin: '0.75rem 0 0.5rem' }}>{title}</h1>
      <p style={{ color: 'var(--text-secondary)', margin: '0 0 1.25rem' }}>{subtitle}</p>
      <Link to="/" className="btn btn-secondary">
        Back to Home
      </Link>
    </section>
  );
}

export function AboutPage() {
  return <PageShell title="About Me" subtitle="T. Thirta Chandra — KLE Technological University, School of Computer Science and Engineering (3rd Sem, Div F, Roll 629)." />;
}

export function LearningsPage() {
  return <PageShell title="Learnings" subtitle="Web Technology topics (HTML, CSS, JavaScript, Node.js, React) will be populated in Milestone 3." />;
}

export function LearningDetailPage() {
  const { slug } = useParams();
  return <PageShell title={`Learning Topic: ${slug ?? ''}`} subtitle="Detailed topic notes and live programs will be populated in Milestone 3." />;
}

export function AssignmentsPage() {
  return <PageShell title="Assignments" subtitle="All inventoried HTML, CSS, JavaScript, Node.js, and React assignments will be populated in Milestone 3." />;
}

export function AssignmentDetailPage() {
  const { slug } = useParams();
  return <PageShell title={`Assignment: ${slug ?? ''}`} subtitle="Complete original source code, objective, and live preview will be populated in Milestone 3." />;
}

export function ProjectsPage() {
  return <PageShell title="Projects" subtitle="PILLPOINT, CivicFix, MLFQ Simulator, and Hospital Management System case studies will be populated in Milestone 4." />;
}

export function ProjectDetailPage() {
  const { slug } = useParams();
  return <PageShell title={`Project: ${slug ?? ''}`} subtitle="Project architecture, features, and live links will be populated in Milestone 4." />;
}

export function DevOpsPage() {
  return <PageShell title="DevOps" subtitle="Git, GitHub workflow, Vite build, and deployment documentation will be populated in Milestone 2." />;
}

export function CertificatesPage() {
  return <PageShell title="Certificates & Achievements" subtitle="Verified certificates will be displayed here once supplied." />;
}

export function ContactPage() {
  return <PageShell title="Contact" subtitle="Reach out at teluguthirta@gmail.com or github.com/Chandu337coder." />;
}
