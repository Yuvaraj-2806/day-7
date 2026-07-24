import { Menu, ChevronRight, Sun, Moon, Bell } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';

import styles from '../../styles/layout.module.css';
import { Fragment } from 'react';

interface HeaderProps {
  onMenuToggle: () => void;
}

export default function Header({ onMenuToggle }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();

  const initials = (user?.name ?? 'U')
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const location = useLocation();

  // Simple breadcrumb logic based on pathname
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <header className={styles.header}>
      <div className={styles.headerLeft}>
        <button 
          onClick={onMenuToggle} 
          className={`${styles.iconButton} md:hidden`}
          aria-label="Open mobile menu"
          style={{ display: window.innerWidth <= 768 ? 'flex' : 'none' }}
        >
          <Menu size={20} />
        </button>
        
        <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
          <Link to="/" className={styles.breadcrumbItem}>Home</Link>
          {pathnames.map((value, index) => {
            const isLast = index === pathnames.length - 1;
            const to = `/${pathnames.slice(0, index + 1).join('/')}`;
            const title = value.charAt(0).toUpperCase() + value.slice(1);

            return (
              <Fragment key={to}>
                <ChevronRight size={14} />
                {isLast ? (
                  <span className={styles.breadcrumbActive} aria-current="page">
                    {title}
                  </span>
                ) : (
                  <Link to={to} className={styles.breadcrumbItem}>
                    {title}
                  </Link>
                )}
              </Fragment>
            );
          })}
        </nav>
      </div>

      <div className={styles.headerRight}>
        <button 
          onClick={toggleTheme} 
          className={styles.iconButton}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        <button className={styles.iconButton} aria-label="Notifications">
          <Bell size={20} />
        </button>
        <div className={styles.headerDivider} aria-hidden="true" />
        <div className={styles.headerAvatar} aria-label="User profile" title={user?.name ?? 'User'}>
          {initials}
        </div>
      </div>
    </header>
  );
}
