import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useApp } from '../../context/AppContext';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Menu,
  Sparkles,
  Command,
  CheckCircle,
  TrendingUp,
  Award,
  Zap,
  Mic,
  Briefcase,
  FileText,
  LogOut,
  User as UserIcon,
  Settings
} from 'lucide-react';

export default function Topbar({ onMenuClick }) {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const {
    user,
    notifications,
    unreadCount,
    markAllNotificationsAsRead,
    markNotificationAsRead,
    setIsCommandPaletteOpen,
    logout
  } = useApp();
  
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const getNotifIcon = (type) => {
    switch (type) {
      case 'match': return <Briefcase className="h-4 w-4 text-indigo-400" />;
      case 'insight': return <Sparkles className="h-4 w-4 text-cyan-400" />;
      case 'reminder': return <Mic className="h-4 w-4 text-amber-400" />;
      case 'achievement': return <Award className="h-4 w-4 text-emerald-400" />;
      default: return <Zap className="h-4 w-4 text-purple-400" />;
    }
  };

  const handleNotificationClick = (n) => {
    markNotificationAsRead(n.id);
    setShowNotifications(false);
    if (n.type === 'match' || n.text.toLowerCase().includes('job')) {
      navigate('/jobs');
    } else if (n.type === 'insight' || n.type === 'tip') {
      navigate('/resume');
    } else if (n.type === 'reminder') {
      navigate('/interview');
    } else if (n.type === 'achievement') {
      navigate('/tracker');
    }
  };

  const handleLogoutClick = () => {
    logout();
    setShowProfileMenu(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-subtle bg-secondary/80 px-6 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-subtle text-secondary hover:bg-card-hover hover:text-primary xl:hidden transition-colors"
        >
          <Menu className="h-5 w-5 text-primary" />
        </button>

        {/* Global Search Button */}
        <button
          onClick={() => setIsCommandPaletteOpen(true)}
          className="hidden md:flex items-center gap-3 w-72 rounded-xl border border-subtle bg-primary/50 px-3 py-2 text-sm text-secondary hover:border-indigo-500/50 hover:bg-primary transition-all text-left"
        >
          <Search className="h-4 w-4 text-muted" />
          <span className="flex-1 text-muted">Search features, jobs...</span>
          <div className="flex items-center gap-1 rounded bg-secondary px-1.5 py-0.5 text-[10px] font-mono text-muted border border-subtle">
            <Command className="h-3 w-3" />
            <span>K</span>
          </div>
        </button>
      </div>

      <div className="flex items-center gap-4">
        {/* Quick Stats Summary */}
        <div className="hidden lg:flex items-center gap-4 rounded-xl border border-subtle bg-primary/40 px-3 py-1 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-secondary">Level {Math.floor(user.xp / 1000) + 1}</span>
          </div>
          <div className="h-3 w-px bg-border"></div>
          <div className="flex items-center gap-1">
            <span className="text-amber-500">🔥</span>
            <span className="font-semibold text-primary">{user.streak} Day Streak</span>
          </div>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-subtle text-secondary hover:bg-card-hover hover:text-primary transition-all"
        >
          {theme === 'dark' ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-indigo-500" />}
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-subtle text-secondary hover:bg-card-hover hover:text-primary transition-all relative"
          >
            <Bell className="h-5 w-5 text-primary" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white ring-4 ring-bg-secondary">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowNotifications(false)}
              ></div>
              <div className="absolute right-0 mt-2 z-20 w-80 rounded-2xl border border-subtle bg-card p-4 shadow-2xl">
                <div className="flex items-center justify-between pb-3 border-b border-subtle">
                  <h3 className="font-bold text-sm text-primary">Notifications</h3>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllNotificationsAsRead}
                      className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="mt-3 flex flex-col gap-2 max-h-64 overflow-y-auto scrollbar-thin">
                  {notifications.length === 0 ? (
                    <p className="text-center text-xs text-muted py-6">No new notifications</p>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => handleNotificationClick(n)}
                        className={`flex gap-3 p-2 rounded-xl transition-colors hover:bg-card-hover cursor-pointer ${
                          !n.read ? 'bg-indigo-500/5' : ''
                        }`}
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary">
                          {getNotifIcon(n.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-primary leading-tight break-words">
                            {n.text}
                          </p>
                          <span className="text-[10px] text-muted block mt-1">{n.time}</span>
                        </div>
                        {!n.read && (
                          <div className="h-2 w-2 rounded-full bg-indigo-500 mt-2 shrink-0"></div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* User Profile Summary with Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-3 hover:bg-card-hover p-1 rounded-xl transition-all text-left"
          >
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-primary">{user.name}</p>
              <p className="text-xs text-muted">{user.title}</p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white text-sm shadow-md">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
          </button>

          {showProfileMenu && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowProfileMenu(false)}
              ></div>
              <div className="absolute right-0 mt-2 z-20 w-52 rounded-2xl border border-subtle bg-card p-2.5 shadow-2xl">
                <div className="px-3 py-2 border-b border-subtle mb-1.5">
                  <p className="text-xs font-bold text-primary">{user.name}</p>
                  <p className="text-[10px] text-muted truncate">{user.title}</p>
                </div>
                <button
                  onClick={() => { navigate('/settings'); setShowProfileMenu(false); }}
                  className="flex w-full items-center gap-2 px-3 py-2 rounded-xl text-xs text-secondary hover:bg-card-hover hover:text-primary transition-all text-left"
                >
                  <UserIcon className="h-4 w-4" />
                  <span>Profile Settings</span>
                </button>
                <button
                  onClick={handleLogoutClick}
                  className="flex w-full items-center gap-2 px-3 py-2 rounded-xl text-xs text-rose-400 hover:bg-rose-500/10 transition-all text-left font-semibold"
                >
                  <LogOut className="h-4 w-4 text-rose-500" />
                  <span>Log Out</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
