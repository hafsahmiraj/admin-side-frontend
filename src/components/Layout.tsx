import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Home,
  CreditCard,
  UserCheck,
  BarChart3,
  Settings,
  Menu,
  Bell,
  Star,
  AlertTriangle,
  X,
} from 'lucide-react';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

const Layout = ({ children, title, subtitle }: LayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const sidebarItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
    { icon: Users, label: 'Users', href: '/users' },
    { icon: Home, label: 'Listings', href: '/listings' },
    { icon: CreditCard, label: 'Transactions', href: '/transactions' },
    { icon: UserCheck, label: 'KYC Verification', href: '/kyc' },
    { icon: Star, label: 'Reviews & Ratings', href: '/reviews' },
    { icon: AlertTriangle, label: 'Disputes & Reports', href: '/reports' },
    { icon: BarChart3, label: 'Analytics', href: '/analytics' },
    { icon: Settings, label: 'Settings', href: '/settings' },
  ];

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (!mobile) {
        setSidebarOpen(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavigation = (href: string) => {
    navigate(href);
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  const handleOverlayClick = () => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="layout-container">
      {isMobile && sidebarOpen && (
        <div className="layout-overlay" onClick={handleOverlayClick} />
      )}

      {/* Sidebar */}
      <div
        className={`layout-sidebar ${
          isMobile && sidebarOpen ? 'layout-sidebar-open' : isMobile ? 'layout-sidebar-closed' : ''
        }`}
      >
        <div className="layout-sidebar-content">
          <div className="layout-logo">
            <img src="/logo.png" alt="Makin Logo" className="layout-logo-icon" />
            <span className="layout-logo-text">Makin</span>
          </div>

          <nav className="layout-nav">
            {sidebarItems.map((item, index) => (
              <button
                key={index}
                className={`layout-nav-item ${
                  location.pathname === item.href
                    ? 'layout-nav-item-active'
                    : 'layout-nav-item-inactive'
                }`}
                onClick={() => handleNavigation(item.href)}
              >
                <item.icon className="layout-nav-item-icon" />
                <span className="layout-nav-item-text">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="layout-main">
        {/* Header */}
        <header className="layout-header">
          <div className="layout-header-content">
            <div className="layout-header-left">
              {isMobile && (
                <button
                  className="layout-menu-button"
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                >
                  {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              )}
              <div>
                <h1 className="layout-header-title">{title}</h1>
                {subtitle && <p className="layout-header-subtitle">{subtitle}</p>}
              </div>
            </div>

            <div className="layout-header-right">
              <button
                className="dashboard-notification-button"
                onClick={() => navigate('/notifications')}
              >
                <Bell />
                <span className="dashboard-notification-badge"></span>
              </button>
              <div className="layout-user-section">
                <div className="layout-user-avatar">AU</div>
                <div className="layout-user-info">
                  <p className="layout-user-name">Admin User</p>
                  <p className="layout-user-email">admin@makin.com</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="layout-content">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
