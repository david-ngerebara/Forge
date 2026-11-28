import { Link } from 'react-router-dom';
import Brand from '@/components/Brand';

export default function NotFound() {
  return (
    <main className="not-found">
      <Brand />
      <p className="section-label">404</p>
      <h1>Page not found</h1>
      <Link className="solid-action" to="/">
        Return to Forge
      </Link>
    </main>
  );
}
