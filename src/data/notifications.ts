export type NotificationType = 'order' | 'payment' | 'invoice' | 'shipping' | 'delivery' | 'refund' | 'warranty' | 'offer' | 'support';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  date: string;
  isRead: boolean;
  actionText?: string;
  actionUrl?: string;
}

export const initialNotifications: AppNotification[] = [
  {
    id: "1",
    type: "order",
    title: "Order Confirmed",
    message: "Your order #NS-8849 for Arduino Starter Kit has been confirmed.",
    date: "2 mins ago",
    isRead: false,
    actionText: "View Order",
  },
  {
    id: "2",
    type: "shipping",
    title: "Order Shipped",
    message: "Your package is on the way! Track your shipment for real-time updates.",
    date: "1 hour ago",
    isRead: false,
    actionText: "Track Package",
  },
  {
    id: "3",
    type: "invoice",
    title: "Invoice Available",
    message: "The invoice for your recent purchase is now available for download.",
    date: "2 hours ago",
    isRead: false,
    actionText: "Download PDF",
  },
  {
    id: "4",
    type: "offer",
    title: "Flash Sale Alert! ⚡",
    message: "Get 20% off on all Robotics Kits this weekend. Use code ROBO20.",
    date: "1 day ago",
    isRead: true,
    actionText: "Shop Now",
  },
  {
    id: "5",
    type: "support",
    title: "Support Reply",
    message: "NanoBot Agent has replied to your query regarding the Drone Kit assembly.",
    date: "2 days ago",
    isRead: true,
    actionText: "View Reply",
  },
  {
    id: "6",
    type: "warranty",
    title: "Warranty Registered",
    message: "Your 1-year warranty for the IoT Smart Home Kit is now active.",
    date: "3 days ago",
    isRead: true,
  },
  {
    id: "7",
    type: "refund",
    title: "Refund Processed",
    message: "A refund of $45.00 has been credited to your original payment method.",
    date: "1 week ago",
    isRead: true,
  }
];

export const getStoredNotifications = (): AppNotification[] => {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("nanospark_notifications");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse", e);
      }
    }
  }
  return initialNotifications;
};

export const saveStoredNotifications = (notifs: AppNotification[]) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("nanospark_notifications", JSON.stringify(notifs));
    window.dispatchEvent(new Event("notifications_updated"));
  }
};

export const addNotification = (notif: Omit<AppNotification, "id" | "isRead" | "date">) => {
    const current = getStoredNotifications();
    const newNotif: AppNotification = {
        ...notif,
        id: Date.now().toString(),
        isRead: false,
        date: "Just now"
    };
    saveStoredNotifications([newNotif, ...current]);
}
