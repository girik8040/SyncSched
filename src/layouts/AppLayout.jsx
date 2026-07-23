import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  ChartNoAxesCombined,
  LayoutDashboard,
  LogOut,
  Menu,
  Scissors,
  Users,
  X,
} from "lucide-react";
import "./layout.css";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/services", label: "Services", icon: Scissors },
  { to: "/book", label: "Book", icon: CalendarDays },
  { to: "/appointments", label: "Appointments", icon: CalendarDays },
  { to: "/staff", label: "Staff", icon: Users },
  { to: "/reports", label: "Reports", icon: ChartNoAxesCombined },
];

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("demoUser");
    navigate("/login");
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">B</div>
          <div>
            <strong>Bookly</strong>
            <span>Appointment Manager</span>
          </div>
          <button
            className="mobile-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `nav-link ${isActive ? "nav-link-active" : ""}`
              }
            >
              <Icon size={19} />
              {label}
            </NavLink>
          ))}
        </nav>

        <button className="logout-button" onClick={logout}>
          <LogOut size={19} />
          Log out
        </button>
      </aside>

      <div className="app-content">
        <header className="topbar">
          <button
            className="menu-button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={22} />
          </button>
          <div>
            <strong>Welcome back</strong>
            <span>Admin User</span>
          </div>
        </header>

        <main className="main-content route-transition">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
