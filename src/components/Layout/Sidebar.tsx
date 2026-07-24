import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Settings, LogOut, Briefcase, AlertTriangle, Menu, Sparkles } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import styles from '../../styles/layout.module.css';
import { clsx } from 'clsx';

interface SidebarProps {
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export default function Sidebar({ isOpenMobile, onCloseMobile }: SidebarProps) {
  const { logout, user } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Employees', path: '/employees', icon: Users },
    { name: 'Departments', path: '/departments', icon: Briefcase },
    { name: 'Risk Analysis', path: '/risk', icon: AlertTriangle },
  ];

  if (user?.role === 'admin') {
    navItems.push({ name: 'Settings', path: '/settings', icon: Settings });
  }

  const initials = (user?.name ?? 'U')
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <aside className={clsx(styles.sidebar, isOpenMobile && styles.sidebarOpen)}>
      <div
        className={styles.sidebarHeader}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div className={styles.brandMark}>
          <div className={styles.brandLogo}>
            <Sparkles size={18} />
          </div>
          <div>
            <div className={styles.sidebarTitle}>Workforce</div>
            <div className={styles.sidebarSubtitle}>Analytics</div>
          </div>
        </div>
        {/* Toggle inside sidebar, only visible on mobile (handled by CSS/styles) */}
        <button
          onClick={onCloseMobile}
          className={styles.iconButton}
          aria-label="Close mobile menu"
          style={{ display: window.innerWidth <= 768 ? "flex" : "none" }}
        >
          <Menu size={20} />
        </button>
      </div>

      <nav className={styles.sidebarNav} aria-label="Main Navigation">
        <div className={styles.navSectionLabel}>Main</div>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => {
              if (window.innerWidth <= 768) onCloseMobile();
            }}
            className={({ isActive }) =>
              clsx(styles.navItem, isActive && styles.active)
            }
          >
            <item.icon size={20} />
            <span className={styles.navLabel}>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className={styles.sidebarFooter}>
        <div className={styles.userCard}>
          <div className={styles.userAvatar}>{initials}</div>
          <div className={styles.userMeta}>
            <div className={styles.userName}>{user?.name ?? "User"}</div>
            <div className={styles.userRole}>{user?.role ?? "guest"}</div>
          </div>
        </div>
        <button onClick={logout} className={styles.logoutBtn}>
          <span className={styles.logoutIcon}>
            <LogOut size={18} />
          </span>

          <span className={styles.logoutText}>Logout</span>

          <span className={styles.logoutArrow}>→</span>
        </button>
      </div>
    </aside>
  );
}
