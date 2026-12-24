import { useEffect,useState } from 'react';
export default function Users() {
  const [users,setUsers] = useState([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState('');
  const [local,setLocal] = useState(true);
  useEffect(() => {
    const controller = new AbortController();
    fetch(local ? `${import.meta.env.BASE_URL}users.json` : 'https://jsonplaceholder.typicode.com/users', {signal:controller.signal})
      .then(r => {if(!r.ok) throw Error('Request failed'); return r.json();})
      .then(data => {if (!controller.signal.aborted) setUsers(data);}).catch(e => {if(!controller.signal.aborted && e.name !== 'AbortError') setError(e.message);})
      .finally(() => {if(!controller.signal.aborted) setLoading(false);});
    return () => controller.abort();
  },[local]);
  return <><button onClick={() => {setLoading(true); setError(''); setLocal(v => !v);}}>{local ? 'Try live API' : 'Use local JSON'}</button>
    {loading ? <p>Loading...</p> : error ? <p role="alert">{error}</p> : <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>}</>;
}
