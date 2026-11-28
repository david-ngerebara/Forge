import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Dumbbell,
  LayoutDashboard,
  MessageCircle,
  Salad,
  Settings,
  UserRound,
} from 'lucide-react';
import Brand from '@/components/Brand';

const sections = [
  { to: '/today', label: 'Today', icon: LayoutDashboard },
  { to: '/workout', label: 'Training', icon: Dumbbell },
  { to: '/nutrition', label: 'Nutrition', icon: Salad },
  { to: '/recipes', label: 'Recipes', icon: BookOpen },
  { to: '/coach', label: 'Coach', icon: MessageCircle },
];
const account = [
  { to: '/profile', label: 'Profile', icon: UserRound },
  { to: '/settings', label: 'Settings', icon: Settings },
];

function SectionLink({ item }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        isActive ? 'section-link selected' : 'section-link'
      }
    >
      <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
      <span>{item.label}</span>
    </NavLink>
  );
}

export default function AppShell() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/workout/active/'))
    return (
      <main className="active-session">
        <Outlet />
      </main>
    );
  return (
    <div className="app-frame">
      <a className="skip-link" href="#workspace">
        Skip to content
      </a>
      <aside className="workspace-sidebar">
        <Brand to="/today" />
        <nav aria-label="Workspace">
          {sections.map((item) => (
            <SectionLink key={item.to} item={item} />
          ))}
        </nav>
        <nav className="account-links" aria-label="Account">
          {account.map((item) => (
            <SectionLink key={item.to} item={item} />
          ))}
        </nav>
      </aside>
      <div className="workspace-body">
        <header className="workspace-toolbar">
          <div className="mobile-brand">
            <Brand to="/today" />
          </div>
          <time dateTime={new Date().toLocaleDateString('en-CA')}>
            {new Intl.DateTimeFormat(undefined, {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            }).format(new Date())}
          </time>
          <NavLink
            to="/profile"
            className="mobile-profile"
            aria-label="Your profile"
          >
            <UserRound size={20} />
          </NavLink>
        </header>
        <main className="workspace-main" id="workspace" tabIndex={-1}>
          <Outlet />
        </main>
      </div>
      <nav className="mobile-navigation" aria-label="Workspace">
        {sections.map((item) => (
          <SectionLink key={item.to} item={item} />
        ))}
      </nav>
    </div>
  );
}
