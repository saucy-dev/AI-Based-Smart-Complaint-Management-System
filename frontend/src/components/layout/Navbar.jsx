/**
 * Navbar Component — Top navigation bar
 * Features: Logo, theme toggle, notifications dropdown, user menu
 */
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Bell, LogOut, User, Shield, Clock, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import { useComplaints } from '../../hooks/useComplaints';
import { Button } from '../ui/Button';
import StatusBadge from '../complaints/StatusBadge';
import ThemeToggle from '../common/ThemeToggle';
import complaintService from '../../services/complaintService';

export default function Navbar({ onMenuToggle }) {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const notifRef = useRef(null);
  const userRef = useRef(null);

  // Fetch recent complaints as notifications
  useEffect(() => {
    const load = async () => {
      try {
        const res = await complaintService.getAll({ limit: 5, sortBy: '-createdAt' });
        setNotifications(res.data.data || []);
      } catch {}
    };
    load();
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifications(false);
      if (userRef.current && !userRef.current.contains(e.target)) setShowUserMenu(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const pendingCount = notifications.filter((n) => n.status === 'Pending').length;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-lg" id="navbar">
      <div className="flex h-16 items-center gap-4 px-4 md:px-6">
        {/* Mobile menu toggle */}
        <Button variant="ghost" size="icon" className="md:hidden" onClick={onMenuToggle} id="mobile-menu-btn">
          <Menu className="h-5 w-5" />
        </Button>

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-lg">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <Shield className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="hidden sm:inline gradient-text">SmartComplaint</span>
        </Link>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Right Section */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => { setShowNotifications(!showNotifications); setShowUserMenu(false); }}
              id="notifications-btn"
            >
              <Bell className="h-5 w-5" />
              {pendingCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground flex items-center justify-center">
                  {pendingCount}
                </span>
              )}
            </Button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-80 rounded-xl border bg-card shadow-lg overflow-hidden"
                >
                  <div className="px-4 py-3 border-b font-semibold text-sm flex items-center justify-between">
                    <span>Notifications</span>
                    {pendingCount > 0 && (
                      <span className="text-xs bg-destructive/10 text-destructive px-2 py-0.5 rounded-full">
                        {pendingCount} pending
                      </span>
                    )}
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {notifications.length > 0 ? notifications.map((n) => (
                      <button
                        key={n._id}
                        className="w-full text-left px-4 py-3 hover:bg-accent transition-colors border-b last:border-0"
                        onClick={() => { setShowNotifications(false); navigate(`/complaints/${n._id}`); }}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-medium truncate flex-1">{n.title}</p>
                          <StatusBadge status={n.status} />
                        </div>
                        <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{n.location}</span>
                          <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{new Date(n.createdAt).toLocaleDateString()}</span>
                        </div>
                      </button>
                    )) : (
                      <div className="px-4 py-6 text-center text-sm text-muted-foreground">No notifications</div>
                    )}
                  </div>
                  <Link
                    to="/complaints"
                    className="block px-4 py-2.5 text-center text-xs font-medium text-primary hover:bg-accent transition-colors border-t"
                    onClick={() => setShowNotifications(false)}
                  >
                    View All Complaints →
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Menu */}
          <div className="relative" ref={userRef}>
            <Button
              variant="ghost"
              className="flex items-center gap-2 px-2"
              onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifications(false); }}
              id="user-menu-btn"
            >
              <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                <User className="h-4 w-4 text-primary" />
              </div>
              <span className="hidden md:inline text-sm font-medium">{user?.name}</span>
            </Button>

            <AnimatePresence>
              {showUserMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-56 rounded-xl border bg-card p-2 shadow-lg"
                >
                  <div className="px-3 py-2 border-b mb-1">
                    <p className="text-sm font-medium">{user?.name}</p>
                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                    {isAdmin && (
                      <span className="inline-flex items-center gap-1 mt-1 text-xs text-primary font-semibold">
                        <Shield className="h-3 w-3" /> Admin
                      </span>
                    )}
                  </div>
                  <button
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors"
                    onClick={() => { setShowUserMenu(false); logout(); }}
                    id="logout-btn"
                  >
                    <LogOut className="h-4 w-4" /> Sign Out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
