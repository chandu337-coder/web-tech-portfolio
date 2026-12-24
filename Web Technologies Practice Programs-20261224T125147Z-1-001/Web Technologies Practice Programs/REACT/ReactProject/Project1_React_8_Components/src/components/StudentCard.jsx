export default function StudentCard({ name, dept }) {
  return <article className="student-card"><strong>{name}</strong><p>{dept}</p></article>;
}
