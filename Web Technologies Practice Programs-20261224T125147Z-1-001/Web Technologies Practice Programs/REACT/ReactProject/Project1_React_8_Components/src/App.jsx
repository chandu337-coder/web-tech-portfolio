import { useState } from 'react';
import Hello from './components/Hello.jsx';
import Cards from './components/Cards.jsx';
import Counter from './components/Counter.jsx';
import Students from './components/Students.jsx';
import Registration from './components/Registration.jsx';
import Users from './components/Users.jsx';
import RouterDemo from './components/RouterDemo.jsx';
import Dashboard from './components/Dashboard.jsx';

const programs = [
  { title: '01 JSX', Component: Hello },
  { title: '02 Components and props', Component: Cards },
  { title: '03 State, events and conditions', Component: Counter },
  { title: '04 Lists and array updates', Component: Students },
  { title: '05 Controlled form and object state', Component: Registration },
  { title: '06 Effect and API fetch', Component: Users },
  { title: '07 React Router', Component: RouterDemo },
  { title: '08 Integrated student dashboard', Component: Dashboard },
];

export default function App() {
  const [selected, setSelected] = useState(0);
  const Demo = programs[selected].Component;
  return <main>
    <header><p className="eyebrow">III SEMESTER • REACT WORKSHOP</p><h1>React workshop</h1><p>Eight programs, one project</p></header>
    <label>Choose program <select value={selected} onChange={e => setSelected(Number(e.target.value))}>
      {programs.map((p, i) => <option key={p.title} value={i}>{p.title}</option>)}
    </select></label>
    <section className="demo"><h2>{programs[selected].title}</h2><Demo key={selected}/></section>
    {selected === 6 && <p><a href="/router/">Open BrowserRouter demonstration</a> to observe actual URL changes.</p>}
  </main>;
}
