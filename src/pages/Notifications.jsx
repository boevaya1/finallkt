import { Bell, Radio } from "lucide-react";
export default function Notifications({events,connected}) {
  return <>
    <div className="page-heading"><div><p className="eyebrow">ЦЕНТР СОБЫТИЙ</p><h1>Активность</h1><p className="muted">История изменений, полученных через WebSocket.</p></div><span className={`connection-pill ${connected?"is-connected":"is-offline"}`}><i/>{connected?"Подключено":"Нет соединения"}</span></div>
    <section className="content-panel"><div className="section-title"><div><h2><Bell size={19}/> Уведомления</h2><p className="muted">Обновления от всех открытых клиентов</p></div><Radio size={20} className="muted-icon"/></div>
    {events.length===0?<div className="empty-state">Уведомлений пока нет.</div>:<div className="activity-list">{events.map((event,i)=><div className="activity-row" key={`${event.time}-${i}`}><span className="activity-dot"/><div><strong>{event.text}</strong><small>{event.time}</small></div></div>)}</div>}</section>
  </>;
}
