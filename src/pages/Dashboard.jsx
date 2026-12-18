import { CheckCircle2, Clock3, ListTodo, Activity } from "lucide-react";
export default function Dashboard({tasks,events,connected}) {
  const stats=[
    {label:"Всего задач",value:tasks.length,icon:ListTodo,tone:"purple"},
    {label:"Новые",value:tasks.filter(t=>t.status==="Новая").length,icon:Clock3,tone:"blue"},
    {label:"В работе",value:tasks.filter(t=>t.status==="В работе").length,icon:Activity,tone:"orange"},
    {label:"Выполнено",value:tasks.filter(t=>t.status==="Готово").length,icon:CheckCircle2,tone:"green"}
  ];
  return <>
    <div className="page-heading"><div><p className="eyebrow">ОБЗОР ПРОЕКТА</p><h1>Главная панель</h1><p className="muted">Следите за ходом работы в реальном времени.</p></div><span className={`connection-pill ${connected?"is-connected":"is-offline"}`}><i/>{connected?"Live-подключение активно":"Переподключение..."}</span></div>
    <div className="stats-grid">{stats.map(({label,value,icon:Icon,tone})=><div className="stat-card" key={label}><div className={`stat-icon ${tone}`}><Icon size={20}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div></div>)}</div>
    <section className="content-panel"><div className="section-title"><div><h2>Последняя активность</h2><p className="muted">События, полученные от сервера</p></div><span className="live-tag">LIVE</span></div>
    {events.length===0?<div className="empty-state">Пока нет событий. Создайте задачу, чтобы начать.</div>:<div className="activity-list">{events.slice(0,6).map((event,i)=><div className="activity-row" key={`${event.time}-${i}`}><span className="activity-dot"/><div><strong>{event.text}</strong><small>{event.time}</small></div></div>)}</div>}</section>
  </>;
}
