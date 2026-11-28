import { Link } from 'react-router-dom';
import Brand from '@/components/Brand';
import { authLink } from './returnTo';
import './authentication.css';

export default function AuthLayout({
  title,
  subtitle = '',
  footer = null,
  mode = '',
  children,
}) {
  return (
    <main className="auth-page">
      <div className="auth-photo" aria-hidden="true">
        <img src="/images/track-training.jpg" alt="" />
      </div>
      <section className="auth-pane">
        <Brand to={authLink('/')} />
        <div className="auth-form-wrap">
          <h1>{title}</h1>
          {subtitle && <p className="auth-subtitle">{subtitle}</p>}
          {children}
          {mode === 'register' && (
            <Link className="auth-switch" to={authLink('/login')}>
              Already have an account? <strong>Log in</strong>
            </Link>
          )}
          {mode === 'login' && (
            <Link className="auth-switch" to={authLink('/register')}>
              New to Forge? <strong>Create an account</strong>
            </Link>
          )}
          {footer && <div className="auth-footer">{footer}</div>}
        </div>
      </section>
    </main>
  );
}
