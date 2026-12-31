import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import api from "../services/api";
import useBackgroundRefresh from "./useBackgroundRefresh";
import { notify } from "./Feedback";

export default function ServerNotifications() {
  const { pathname } = useLocation();
  const active = pathname.endsWith("/dashboard");
  const seen = useRef(new Set());
  const inFlight = useRef(false);
  const load = async () => {
    if (inFlight.current || !localStorage.getItem("token")) return;
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");
    inFlight.current = true;
    try {
      const { data } = await api.get("/notifications/unread");
      if (token !== localStorage.getItem("token")) return;
      const items = (Array.isArray(data) ? data : []).filter(item => !seen.current.has(user + ":" + item.id)).slice(0, 4);
      items.reverse().forEach(item => {
        seen.current.add(user + ":" + item.id);
        notify(item.title + ": " + item.message, "info", () => { if (token === localStorage.getItem("token")) api.patch(`/notifications/${item.id}/read`).catch(() => {}); });
      });
    } catch { /* transient errors are silent; business actions report errors separately */ }
    finally { inFlight.current = false; }
  };
  useEffect(() => { if (active) load(); }, [pathname, active]);
  useBackgroundRefresh(load, active);
  return null;
}
