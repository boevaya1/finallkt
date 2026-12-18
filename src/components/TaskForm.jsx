import { useState } from "react";
import { Plus, X } from "lucide-react";
export default function TaskForm({ onCreate, onClose }) {
  const [title,setTitle]=useState(""); const [description,setDescription]=useState(""); const [priority,setPriority]=useState("Средний");
  async function submit(e){e.preventDefault();if(!title.trim())return;await onCreate({title:title.trim(),description,priority});setTitle("");setDescription("");setPriority("Средний");onClose?.();}
  return <form className="task-form" onSubmit={submit}>
    <div className="form-heading"><strong>Новая задача</strong>{onClose&&<button type="button" className="icon-button" onClick={onClose}><X size={18}/></button>}</div>
    <label>Название задачи<input autoFocus value={title} onChange={e=>setTitle(e.target.value)} placeholder="Например, подготовить макет" maxLength={120} required/></label>
    <label>Описание<textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Краткое описание..." rows="3" maxLength={500}/></label>
    <label>Приоритет<select value={priority} onChange={e=>setPriority(e.target.value)}><option>Низкий</option><option>Средний</option><option>Высокий</option></select></label>
    <button className="primary-button" type="submit"><Plus size={17}/> Добавить задачу</button>
  </form>;
}
