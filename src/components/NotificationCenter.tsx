import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bell, X, Package, CreditCard, FileText, Truck, 
  CheckCircle, RotateCcw, Shield, Tag, MessageSquare, 
  ChevronRight, ExternalLink 
} from "lucide-react";
import { AppNotification, NotificationType, getStoredNotifications, saveStoredNotifications } from "@/data/notifications";




export default function NotificationCenter({ 
  isOpen, 
  onClose 
}: { 
  isOpen: boolean; 
  onClose: () => void 
}) {
  const [activeTab, setActiveTab] = useState<'all' | 'orders' | 'system'>('all');
  const [notifications, setNotifications] = useState<AppNotification[]>(getStoredNotifications());

  useEffect(() => {
    const handleUpdate = () => {
      setNotifications(getStoredNotifications());
    };
    window.addEventListener("notifications_updated", handleUpdate);
    return () => window.removeEventListener("notifications_updated", handleUpdate);
  }, []);

  const getIcon = (type: NotificationType) => {
    switch (type) {
      case 'order': return <Package className="text-gold" size={20} />;
      case 'payment': return <CreditCard className="text-green-400" size={20} />;
      case 'invoice': return <FileText className="text-blue-400" size={20} />;
      case 'shipping': return <Truck className="text-orange-400" size={20} />;
      case 'delivery': return <CheckCircle className="text-green-500" size={20} />;
      case 'refund': return <RotateCcw className="text-red-400" size={20} />;
      case 'warranty': return <Shield className="text-purple-400" size={20} />;
      case 'offer': return <Tag className="text-gold" size={20} />;
      case 'support': return <MessageSquare className="text-cyan-400" size={20} />;
      default: return <Bell className="text-gray-400" size={20} />;
    }
  };

  const getCategory = (type: NotificationType) => {
    if (['order', 'payment', 'invoice', 'shipping', 'delivery', 'refund', 'warranty'].includes(type)) return 'orders';
    return 'system';
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === 'all') return true;
    return getCategory(n.type) === activeTab;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAllAsRead = () => {
    const updated = notifications.map(n => ({ ...n, isRead: true }));
    setNotifications(updated);
    saveStoredNotifications(updated);
  };

  const markAsRead = (id: string) => {
    const updated = notifications.map(n => n.id === id ? { ...n, isRead: true } : n);
    setNotifications(updated);
    saveStoredNotifications(updated);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90]"
          />
          
          {/* Notification Panel */}
          <motion.div
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-[#0A0A0A] border-l border-gold/20 shadow-2xl z-[100] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-gradient-to-r from-[#111] to-[#0a0a0a]">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Bell className="text-gold" size={24} />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-[#0A0A0A]"></span>
                  )}
                </div>
                <h2 className="font-orbitron font-bold text-xl text-white tracking-wide">
                  NOTIFICATIONS
                </h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex px-6 pt-4 border-b border-white/5 gap-6 font-rajdhani font-semibold text-lg">
              {(['all', 'orders', 'system'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 relative capitalize transition-colors ${
                    activeTab === tab ? 'text-gold' : 'text-gray-400 hover:text-gray-200'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div 
                      layoutId="navTab"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Actions */}
            <div className="px-6 py-3 flex justify-between items-center bg-[#0d0d0d]">
              <span className="text-xs text-gray-500 font-rajdhani uppercase tracking-wider">
                {unreadCount} unread messages
              </span>
              {unreadCount > 0 && (
                <button 
                  onClick={markAllAsRead}
                  className="text-xs text-gold hover:text-white transition-colors font-rajdhani uppercase tracking-wider"
                >
                  Mark all as read
                </button>
              )}
            </div>

            {/* Notifications List */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3">
              <AnimatePresence>
                {filteredNotifications.length > 0 ? (
                  filteredNotifications.map((notification) => (
                    <motion.div
                      key={notification.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      onClick={() => markAsRead(notification.id)}
                      className={`relative p-4 rounded-xl border transition-all cursor-pointer group ${
                        notification.isRead 
                          ? 'bg-[#111]/50 border-white/5 hover:bg-[#111]' 
                          : 'bg-gold/5 border-gold/20 hover:bg-gold/10'
                      }`}
                    >
                      {!notification.isRead && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-8 bg-gold rounded-r-full" />
                      )}
                      
                      <div className="flex gap-4">
                        <div className={`mt-1 p-2 rounded-lg h-fit ${notification.isRead ? 'bg-white/5' : 'bg-gold/10'}`}>
                          {getIcon(notification.type)}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-1">
                            <h4 className={`font-rajdhani font-semibold text-lg leading-tight ${notification.isRead ? 'text-gray-200' : 'text-white'}`}>
                              {notification.title}
                            </h4>
                            <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                              {notification.date}
                            </span>
                          </div>
                          
                          <p className={`text-sm leading-relaxed mb-3 ${notification.isRead ? 'text-gray-500' : 'text-gray-300'}`}>
                            {notification.message}
                          </p>
                          
                          {notification.actionText && (
                            <button className="flex items-center gap-1.5 text-xs font-rajdhani font-bold uppercase tracking-wider text-gold hover:text-white transition-colors">
                              {notification.actionText}
                              <ChevronRight size={14} />
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-full text-center p-6 space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-gray-500">
                      <Bell size={28} />
                    </div>
                    <div>
                      <h3 className="text-gray-300 font-rajdhani font-semibold text-xl">All caught up!</h3>
                      <p className="text-gray-500 text-sm mt-1">No new notifications in this category.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
