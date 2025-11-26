import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import styles from './AppLayout.module.css';

export const AppLayout = () => {
  const { user, logout } = useAuth();

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <div className={styles.logoText}>
            <div className={styles.logoIcon}>🛡️</div>
            <span>Gestão de EPIs</span>
          </div>
        </div>
        
        <nav className={styles.nav}>
          <ul className={styles.navList}>
            <li className={styles.navItem}>
              <NavLink 
                to="/dashboard" 
                className={({ isActive }) => 
                  `${styles.navLink} ${isActive ? styles.active : ''}`
                }
              >
                <span className={styles.navIcon}>📊</span>
                <span>Dashboard</span>
              </NavLink>
            </li>
            <li className={styles.navItem}>
              <NavLink 
                to="/epis"
                className={({ isActive }) => 
                  `${styles.navLink} ${isActive ? styles.active : ''}`
                }
              >
                <span className={styles.navIcon}>🦺</span>
                <span>EPIs</span>
              </NavLink>
            </li>
            <li className={styles.navItem}>
              <NavLink 
                to="/estoque"
                className={({ isActive }) => 
                  `${styles.navLink} ${isActive ? styles.active : ''}`
                }
              >
                <span className={styles.navIcon}>📦</span>
                <span>Estoque</span>
              </NavLink>
            </li>
            <li className={styles.navItem}>
              <NavLink 
                to="/funcionarios"
                className={({ isActive }) => 
                  `${styles.navLink} ${isActive ? styles.active : ''}`
                }
              >
                <span className={styles.navIcon}>👥</span>
                <span>Funcionários</span>
              </NavLink>
            </li>
            <li className={styles.navItem}>
              <NavLink 
                to="/epis-uso"
                className={({ isActive }) => 
                  `${styles.navLink} ${isActive ? styles.active : ''}`
                }
              >
                <span className={styles.navIcon}>📋</span>
                <span>EPIs em uso</span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </aside>

      <div className={styles.main}>
        <header className={styles.header}>
          <div className={styles.headerUser}>
            Bem-vindo, <span className={styles.userName}>{user?.nome}</span> – {user?.empresa}
          </div>
          <div className={styles.headerActions}>
            <button className={styles.logoutBtn} onClick={logout}>
              Sair
            </button>
          </div>
        </header>
        
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
