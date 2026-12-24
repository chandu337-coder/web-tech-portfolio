import { MemoryRouter, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import Registration from './Registration';
import StudentCard from './StudentCard.jsx';
export default function Dashboard() {
  const [students,setStudents] = useState([{id:1,name:'Asha',dept:'CSE'}]);
  const [query,setQuery] = useState('');
  const visible = students.filter(s => s.name.toLowerCase().includes(query.toLowerCase()));
  return <MemoryRouter><h2>Student Management Dashboard</h2>
    <nav><Link to="/">Home</Link> | <Link to="/students">Students</Link> | <Link to="/register">Register</Link> | <Link to="/about">About</Link></nav>
    <Routes><Route path="/" element={<p>Total students: {students.length}</p>}/>
    <Route path="/register" element={<Registration onAdd={s => setStudents(a => [...a,s])}/>}/>
    <Route path="/about" element={<p>Third semester engineering student portal</p>}/>
    <Route path="/students" element={<>
    <p>Total students: {students.length}</p>
    <input aria-label="Search students" placeholder="Search" value={query} onChange={e => setQuery(e.target.value)}/>
    {visible.map(s => <div className="record" key={s.id}><StudentCard {...s}/><button onClick={() => setStudents(a => a.filter(x => x.id !== s.id))}>Remove</button></div>)}
    {!visible.length && <p>No matches</p>}</>}/>
    <Route path="*" element={<p>Page not found</p>}/></Routes></MemoryRouter>;
}
