import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { CheckCircle, AlertCircle, X } from "lucide-react";

let nextId = 0;
export function notify(value, type = "info", onDismiss = null) {
  if (!value) return;
  const message = typeof value === "string" ? value : value.message || value.error || "Something went wrong.";
  window.dispatchEvent(new CustomEvent("portal:toast", { detail: { id: ++nextId, message, type, onDismiss } }));
}
export function useFeedback(type) {
  const [value, setValue] = useState("");
  const setFeedback = useCallback((next) => {
    setValue(typeof next === "object" && next ? next.message || next.error || "Something went wrong." : next);
    if (next) notify(next, type);
  }, [type]);
  return [value, setFeedback];
}
export default function Feedback() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const timers = new Set();
    const listener = ({ detail }) => {
      setItems(old => [...old.filter(item => item.message !== detail.message), detail].slice(-4));
      const timer = setTimeout(() => {
        setItems(old => old.filter(item => item.id !== detail.id));
        timers.delete(timer);
      }, detail.type === "error" ? 9000 : 5500);
      timers.add(timer);
    };
    window.addEventListener("portal:toast", listener);
    return () => { window.removeEventListener("portal:toast", listener); timers.forEach(clearTimeout); };
  }, []);
  return createPortal(<div className="portal-toast-stack" aria-live="polite">
    {items.map(item => <div key={item.id} className={`portal-toast ${item.type}`} role={item.type === "error" ? "alert" : "status"}>
      {item.type === "success" ? <CheckCircle size={21}/> : <AlertCircle size={21}/>}
      <span>{item.message}</span>
      <button aria-label="Dismiss notification" type="button" onClick={() => { item.onDismiss?.(); setItems(old => old.filter(i => i.id !== item.id)); }}><X size={18}/></button>
    </div>)}
  </div>, document.body);
}
