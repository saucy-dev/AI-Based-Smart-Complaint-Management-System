/**
 * Sidebar Component — Navigation sidebar
 * Responsive: overlay on mobile, fixed on desktop
 */
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, FileText, PlusCircle, List, X } from 'lucide-react';
import { Button } from '../ui/Button';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/complaints', icon: List, label: 'All Complaints' },
  { to: '/complaints/new', icon: PlusCircle, label: 'New Complaint' },
];

export default function Sidebar({ isOpen, onClose }) {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-primary/10 text-primary'
        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
    }`;

  const SidebarContent = () => (
    <nav className="flex flex-col gap-1 p-4">
      <div className="mb-4 px-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Navigation</p>
      </div>
      {navItems.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass} onClick={onClose} id={`nav-${item.label.toLowerCase().replace(/\s/g, '-')}`}>
          <item.icon className="h-4 w-4" />
          {item.label}
        </NavLink>
      ))}
    </nav>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:border-r bg-card/50" id="desktop-sidebar">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 md:hidden"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-0 top-0 z-50 h-full w-64 border-r bg-card md:hidden"
              id="mobile-sidebar"
            >
              <div className="flex items-center justify-between p-4 border-b">
                <span className="font-bold gradient-text">SmartComplaint</span>
                <Button variant="ghost" size="icon" onClick={onClose}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
