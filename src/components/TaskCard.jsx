import { Trash2, ArrowRight } from "lucide-react";
export default function TaskCard({task,onStatus,onDelete}) {
  const next=task.status==="Новая"?"В работе":task.status==="В работе"?"Готово":"Новая";
  return <article className="task-card">
    <div className="task-card-top"><span className={`priority priority-${task.priority}`}>{task.priority} приоритет</span><button className="icon-button danger-hover" title="Удалить задачу" onClick={()=>onDelete(task.id)}><Trash2 size={16}/></button></div>
    <h3>{task.title}</h3>{task.description&&<p>{task.description}</p>}
    <div className="task-card-bottom"><span className={`status status-${task.status==="Готово"?"done":task.status==="В работе"?"progress":"new"}`}>{task.status}</span><button className="next-button" onClick={()=>onStatus(task.id,next)}>{task.status==="Готово"?"Вернуть":"Далее"} <ArrowRight size={14}/></button></div>
  </article>;
}
