import { LayoutDashboard, ListTodo, Bell, Zap } from "lucide-react";
const items = [
  { id: "dashboard", label: "Главная", icon: LayoutDashboard },
  { id: "tasks", label: "Мои задачи", icon: ListTodo },
  { id: "notifications", label: "Активность", icon: Bell }
];
export default function Sidebar({ page, setPage, unread }) {
  return <aside className="sidebar">
    <div className="brand"><span className="brand-mark"><Zap size={19}/></span> taskflow</div>
    <div className="workspace-label">РАБОЧЕЕ ПРОСТРАНСТВО</div>
    <nav>{items.map(({id,label,icon:Icon}) => <button key={id} className={`nav-item ${page===id?"active":""}`} onClick={()=>setPage(id)}><Icon size={18}/><span>{label}</span>{id==="notifications"&&unread>0&&<span className="nav-count">{unread}</span>}</button>)}</nav>
    <div className="sidebar-bottom"><span className="online-dot"/> Синхронизация включена</div>
  </aside>;
}
