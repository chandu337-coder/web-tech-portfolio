import { BrowserRouter, MemoryRouter, Routes, Route, Link } from 'react-router-dom';
export default function RouterDemo({ standalone = false }) {
  const Router = standalone ? BrowserRouter : MemoryRouter;
  return <Router {...(standalone ? {basename: "/router"} : {})}><nav><Link to="/">Home</Link> | <Link to="/students">Students</Link> | <Link to="/about">About</Link></nav>
    <Routes>
      <Route path="/" element={<h2>Welcome to the student portal</h2>}/>
      <Route path="/students" element={<h2>Student directory</h2>}/>
      <Route path="/about" element={<h2>About our department</h2>}/>
      <Route path="*" element={<p>Page not found</p>}/>
    </Routes></Router>;
}
