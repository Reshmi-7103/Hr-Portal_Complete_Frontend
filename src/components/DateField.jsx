import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { CalendarDays, ChevronLeft, ChevronRight, X } from "lucide-react";
const iso = date => [date.getFullYear(), String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");
export default function DateField({value="", onChange, name, min, max, disabled, ...rest}) {
  const [open,setOpen]=useState(false);
  const [month,setMonth]=useState(()=>new Date());
  const button=useRef(null);
  const panel=useRef(null);
  const input=useRef(null);
  const [position,setPosition]=useState({top:0,left:0});
  const selected=String(value||"").slice(0,10);
  const toggle=()=>{
    if(open){setOpen(false);return;}
    const d=selected ? new Date(selected+"T00:00:00") : new Date();
    setMonth(Number.isNaN(d.getTime()) ? new Date() : d);
    const rect=button.current.getBoundingClientRect();
    setPosition({top:Math.max(8, Math.min(rect.bottom+6,window.innerHeight-385)),left:Math.max(8, Math.min(rect.right-300,window.innerWidth-308))});
    setOpen(true);
  };
  useEffect(()=>{
    if(!open)return;
    const close=e=>{if(!panel.current?.contains(e.target)&&!button.current?.contains(e.target))setOpen(false)};
    const key=e=>{if(e.key==="Escape"){setOpen(false);button.current?.focus();}};
    document.addEventListener("pointerdown",close);
    document.addEventListener("keydown",key);
    return()=>{document.removeEventListener("pointerdown",close);document.removeEventListener("keydown",key);};
  },[open]);
  const first=new Date(month.getFullYear(),month.getMonth(),1);
  const count=new Date(month.getFullYear(),month.getMonth()+1,0).getDate();
  const changeMonth=n=>setMonth(new Date(month.getFullYear(),month.getMonth()+n,1));
  const pick=v=>{
    // Preserve existing onChange handlers (value, name and type).
    onChange?.({target:{name,value:v,type:"date"},currentTarget:{name,value:v,type:"date"}});
    setOpen(false); input.current?.focus();
  };
  return <div className="portal-date-field">
    <input ref={input} type="date" value={value??""} onChange={onChange} name={name} min={min} max={max} disabled={disabled} {...rest}/>
    <button ref={button} type="button" onClick={toggle} disabled={disabled||rest.readOnly} aria-label="Open calendar" aria-expanded={open}><CalendarDays size={18}/></button>
    {open && createPortal(<div ref={panel} role="dialog" aria-label="Choose date" className="portal-date-popover" style={position}>
      <div className="portal-calendar-header">
        <button type="button" aria-label="Previous month" onClick={()=>changeMonth(-1)}><ChevronLeft size={18}/></button>
        <select aria-label="Month" value={month.getMonth()} onChange={e=>setMonth(new Date(month.getFullYear(),Number(e.target.value),1))}>
          {Array.from({length:12},(_,i)=><option key={i} value={i}>{new Date(2025,i,1).toLocaleDateString("en-IN",{month:"short"})}</option>)}
        </select>
        <select aria-label="Year" value={month.getFullYear()} onChange={e=>setMonth(new Date(Number(e.target.value),month.getMonth(),1))}>
          {Array.from({length:151},(_,i)=>new Date().getFullYear()-125+i).map(year=><option key={year} value={year}>{year}</option>)}
        </select>
        <button type="button" aria-label="Next month" onClick={()=>changeMonth(1)}><ChevronRight size={18}/></button>
        <button type="button" aria-label="Close calendar" onClick={()=>setOpen(false)}><X size={16}/></button>
      </div>
      <div className="portal-calendar-grid">
        {["Su","Mo","Tu","We","Th","Fr","Sa"].map(day=><span key={day}>{day}</span>)}
        {Array.from({length:first.getDay()},(_,i)=><span key={"blank"+i}/>)}
        {Array.from({length:count},(_,i)=>{const day=i+1;const date=iso(new Date(month.getFullYear(),month.getMonth(),day));return <button type="button" key={date} disabled={Boolean((min&&date<min)||(max&&date>max))} aria-label={date} aria-pressed={date===selected} className={date===selected?"selected":""} onClick={()=>pick(date)}>{day}</button>})}
      </div>
      <button className="portal-calendar-today" type="button" onClick={()=>setMonth(new Date())}>Current month</button>
    </div>,document.body)}
  </div>;
}
