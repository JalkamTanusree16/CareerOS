import { createContext, useContext, useState } from 'react';
import { user as initialUser, notifications as initialNotifications, activityFeed as initialActivity } from '../data/mockData';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser] = useState(initialUser);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activityFeed, setActivityFeed] = useState(initialActivity);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isFloatingCoachOpen, setIsFloatingCoachOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(
    initialNotifications.filter(n => !n.read).length
  );

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    setUnreadCount(0);
  };

  const addNotification = (type, text) => {
    const newNotif = {
      id: Date.now(),
      type,
      text,
      time: 'Just now',
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
    setUnreadCount(prev => prev + 1);
  };

  const addActivity = (action, detail, icon = 'zap') => {
    const newAct = {
      id: Date.now(),
      action,
      detail,
      time: 'Just now',
      icon,
    };
    setActivityFeed(prev => [newAct, ...prev]);
  };

  const updateUserProfile = (updatedFields) => {
    setUser(prev => ({ ...prev, ...updatedFields }));
  };

  return (
    <AppContext.Provider value={{
      user,
      notifications,
      activityFeed,
      isCommandPaletteOpen,
      setIsCommandPaletteOpen,
      isFloatingCoachOpen,
      setIsFloatingCoachOpen,
      unreadCount,
      markAllNotificationsAsRead,
      addNotification,
      addActivity,
      updateUserProfile
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
