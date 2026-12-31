import { useEffect, useState } from "react";
import api from "../services/api";
import { notify } from "./Feedback";
export default function OfficeSetup() {
  const [form, setForm] = useState({ officeName: "Neptune Paradise, Kamothe", latitude: 19.0226948, longitude: 73.0873109, allowedRadiusInMeters: 200 });
  const [busy, setBusy] = useState(true);
  useEffect(() => {
    let cancelled = false;
    api.get("/admin/office-location").then(({data}) => {
      if (!cancelled) setForm({ officeName: data.officeName, latitude: data.latitude, longitude: data.longitude, allowedRadiusInMeters: data.allowedRadiusInMeters });
    }).catch(err => { if (!cancelled && ![400,404].includes(err.response?.status)) notify(err.response?.data?.message || "Could not load existing office location.", "error"); })
    .finally(() => { if (!cancelled) setBusy(false); });
    return () => { cancelled = true; };
  }, []);
  const save = async event => {
    event.preventDefault(); setBusy(true);
    try {
      await api.post("/admin/office-location", { ...form, latitude: Number(form.latitude), longitude: Number(form.longitude), allowedRadiusInMeters: Number(form.allowedRadiusInMeters) });
      notify("Office attendance location saved.", "success");
    } catch(err) { notify(err.response?.data?.message || "Unable to save office location.", "error"); }
    finally { setBusy(false); }
  };
  return <section className="portal-office"><h2>Office attendance location</h2>
    <p>Configure the location and permitted radius for attendance checks.</p>
    <form onSubmit={save} className="portal-office-grid">
    {[["officeName","Office name","text"],["latitude","Latitude","number"],["longitude","Longitude","number"],["allowedRadiusInMeters","Radius (metres)","number"]].map(([key,label,type]) =>
      <label key={key}>{label}<input type={type} step={type === "number" ? "any" : undefined} min={key === "latitude" ? -90 : key === "longitude" ? -180 : key === "allowedRadiusInMeters" ? 1 : undefined} max={key === "latitude" ? 90 : key === "longitude" ? 180 : undefined}
        value={form[key]} required disabled={busy} onChange={e => setForm(old => ({...old, [key]: e.target.value}))}/></label>)}
     <button type="submit" disabled={busy}>{busy ? "Working…" : "Save office location"}</button>
    </form></section>;
}
