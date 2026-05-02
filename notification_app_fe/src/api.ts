export type NotificationType = "Event" | "Result" | "Placement";

export interface NotificationItem {
  id: string;
  Type: NotificationType;
  Message: string;
  TimeStamp: string;
}

export const fetchNotifications = async (): Promise<NotificationItem[]> => {
  const token = import.meta.env.VITE_ACCESS_TOKEN || "";

  const res = await window.fetch("/evaluation-service/notifications", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  if (!res.ok) {
    return [];
  }

  const data = await res.json();
  return data.notifications || [];
};

export const getTop10Priority = (list: NotificationItem[]): NotificationItem[] => {
  const copied = [...list];

  copied.sort((a, b) => {
    const wA = a.Type === "Placement" ? 3 : a.Type === "Result" ? 2 : 1;
    const wB = b.Type === "Placement" ? 3 : b.Type === "Result" ? 2 : 1;

    if (wA !== wB) return wB - wA;

    return new Date(b.TimeStamp).getTime() - new Date(a.TimeStamp).getTime();
  });

  return copied.slice(0, 10);
};
