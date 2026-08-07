import React from 'react';
import { useSystem } from '../../context/SystemContext';
import { Bell, Trash2, X, Cpu, Smartphone, Download, LayoutGrid, CheckCheck } from 'lucide-react';

const NOTIF_ICONS: Record<string, React.FC<{ className?: string }>> = {
  Cpu,
  Smartphone,
  Download,
  LayoutGrid,
  Bell
};

export const NotificationsDrawer: React.FC = () => {
  const { notifications, dismissNotification, clearNotifications, setNotificationsOpen, launchApp } = useSystem();

  return (
    <div className="absolute top-10 right-4 w-80 sm:w-96 bg-[#121212]/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-5 text-[#E0E0E0] z-[9500] animate-in fade-in slide-in-from-top-2 duration-200">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-white/80" />
          <span className="font-serif italic text-base text-white/90">System Notifications</span>
          <span className="text-[10px] bg-white/10 border border-white/20 text-white px-2 py-0.5 rounded-full font-mono">
            {notifications.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          {notifications.length > 0 && (
            <button
              onClick={clearNotifications}
              className="p-1.5 hover:bg-white/10 rounded-lg text-white/60 hover:text-rose-400 text-xs flex items-center gap-1 transition-colors"
              title="Clear All Notifications"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            onClick={() => setNotificationsOpen(false)}
            className="p-1.5 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="my-3 max-h-80 overflow-y-auto space-y-2.5 pr-1">
        {notifications.length === 0 ? (
          <div className="py-8 text-center text-white/40 text-xs flex flex-col items-center justify-center gap-2 font-serif italic">
            <CheckCheck className="w-8 h-8 opacity-40 stroke-[1.5]" />
            <span>No pending notification logs</span>
          </div>
        ) : (
          notifications.map(notif => {
            const IconComp = NOTIF_ICONS[notif.iconName] || Bell;
            return (
              <div
                key={notif.id}
                onClick={() => {
                  if (notif.appId) launchApp(notif.appId);
                  setNotificationsOpen(false);
                }}
                className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all group cursor-pointer relative"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-white/10 text-white shrink-0 mt-0.5 border border-white/10">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs font-semibold text-white/90 truncate">{notif.title}</div>
                      <span className="text-[10px] text-white/40 font-mono shrink-0">{notif.timestamp}</span>
                    </div>
                    <div className="text-xs text-white/70 mt-1 leading-snug">{notif.message}</div>
                  </div>
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      dismissNotification(notif.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-white/10 text-white/60 hover:text-rose-400 rounded transition-all"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
