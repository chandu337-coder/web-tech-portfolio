import { useState } from 'react';
import StudentCard from './StudentCard.jsx';
export default function Students() {
  const [students, setStudents] = useState([
    {id: 1, name: 'Sanjana', dept: 'CSE'},
    {id: 2, name: 'Sami', dept: 'ECE'}]);
  const [query, setQuery] = useState('');
  const visible = students.filter(s => s.name.toLowerCase().includes(query.toLowerCase()));
  return <><input aria-label="Search" value={query} onChange={e => setQuery(e.target.value)} />
    <button onClick={() => setStudents(a => [...a,{id: crypto.randomUUID(),name:'New student',dept:'CSE'}])}>Add sample</button>
    {visible.map(s => <div className="record" key={s.id}><StudentCard {...s}/>
      <button onClick={() => setStudents(a => a.filter(x => x.id !== s.id))}>Remove</button>
      <button onClick={() => setStudents(a => a.map(x => x.id === s.id ? {...x,dept:'CSE'} : x))}>Set CSE</button></div>)}
    {visible.length === 0 && <p>No matches</p>}</>;
}
