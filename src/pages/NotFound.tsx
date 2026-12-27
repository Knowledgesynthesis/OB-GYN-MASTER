import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-bold">That page is not here</h1>
      <p className="mt-2 text-muted-foreground">Try the <Link to="/" className="text-primary underline">board</Link> or the <Link to="/playbooks" className="text-primary underline">playbooks</Link>.</p>
    </div>
  );
}
