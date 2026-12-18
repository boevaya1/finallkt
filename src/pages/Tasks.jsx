import { useState } from "react";
import { Plus } from "lucide-react";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
const columns=["Новая","В работе","Готово"];
export default function Tasks({tasks,onCreate,onStatus,onDelete}) {
  const [showForm,setShowForm]=useState(false);
  return <>
    <div className="page-heading"><div><p className="eyebrow">УПРАВЛЕНИЕ</p><h1>Доска задач</h1><p className="muted">Организуйте работу и отслеживайте прогресс команды.</p></div><button className="primary-button" onClick={()=>setShowForm(v=>!v)}><Plus size={17}/> Новая задача</button></div>
    {showForm&&<div className="form-panel"><TaskForm onCreate={onCreate} onClose={()=>setShowForm(false)}/></div>}
    <div className="board">{columns.map(column=>{const items=tasks.filter(t=>t.status===column);return <section className="board-column" key={column}>
      <div className="column-heading"><div><span className={`column-dot dot-${column==="Новая"?"new":column==="В работе"?"progress":"done"}`}/>{column}</div><span className="column-count">{items.length}</span></div>
      <div className="column-cards">{items.map(task=><TaskCard key={task.id} task={task} onStatus={onStatus} onDelete={onDelete}/>)}{items.length===0&&<div className="column-empty">Нет задач</div>}</div>
    </section>})}</div>
  </>;
}
