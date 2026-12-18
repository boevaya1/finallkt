import { useCallback,useEffect,useState } from "react";
import { getTasks,createTask,updateTask,deleteTask,WS_URL } from "./services/api";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Notifications from "./pages/Notifications";

function describe(message){
  const title=message.task?.title||`#${message.task_id}`;
  if(message.type==="task_created")return `Создана задача «${title}»`;
  if(message.type==="task_updated")return `Обновлена задача «${title}»`;
  if(message.type==="task_deleted")return `Удалена задача ${title}`;
  return "Получено новое событие";
}

export default function App(){
  const [page,setPage]=useState("dashboard");
  const [tasks,setTasks]=useState([]);
  const [events,setEvents]=useState([]);
  const [connected,setConnected]=useState(false);
  const [unread,setUnread]=useState(0);
  const [error,setError]=useState("");

  const loadTasks=useCallback(async()=>{
    try{setTasks(await getTasks());setError("");}
    catch{setError("Не удалось подключиться к Backend. Проверьте, запущен ли FastAPI.");}
  },[]);
  useEffect(()=>{loadTasks();},[loadTasks]);

  useEffect(()=>{
    let socket;let retryTimer;let cancelled=false;
    function connect(){
      if(cancelled)return;
      socket=new WebSocket(WS_URL);
      socket.onopen=()=>setConnected(true);
      socket.onmessage=(event)=>{
        const message=JSON.parse(event.data);
        setTasks(current=>{
          if(message.type==="task_created")return [message.task,...current.filter(t=>t.id!==message.task.id)];
          if(message.type==="task_updated")return current.map(t=>t.id===message.task.id?message.task:t);
          if(message.type==="task_deleted")return current.filter(t=>t.id!==message.task_id);
          return current;
        });
        setEvents(current=>[{text:describe(message),time:new Date().toLocaleTimeString("ru-RU")},...current].slice(0,50));
        setUnread(value=>value+1);
      };
      socket.onclose=()=>{setConnected(false);if(!cancelled)retryTimer=setTimeout(connect,2000);};
      socket.onerror=()=>socket.close();
    }
    connect();
    return ()=>{cancelled=true;clearTimeout(retryTimer);socket?.close();};
  },[]);

  async function handleCreate(payload){try{await createTask(payload);setError("");}catch(e){setError(e.message);}}
  async function handleStatus(id,status){try{await updateTask(id,{status});setError("");}catch(e){setError(e.message);}}
  async function handleDelete(id){try{await deleteTask(id);setError("");}catch(e){setError(e.message);}}
  function navigate(next){setPage(next);if(next==="notifications")setUnread(0);}

  return <div className="app-shell">
    <Sidebar page={page} setPage={navigate} unread={unread}/>
    <main className="main-area">
      <header className="topbar"><span>Рабочее пространство <b>/</b> {page==="dashboard"?"Главная":page==="tasks"?"Мои задачи":"Активность"}</span><div className="profile"><span className="avatar">TM</span><span>Мой проект</span></div></header>
      <div className="page-content">
        {error&&<div className="error-banner">{error}</div>}
        {page==="dashboard"&&<Dashboard tasks={tasks} events={events} connected={connected}/>}
        {page==="tasks"&&<Tasks tasks={tasks} onCreate={handleCreate} onStatus={handleStatus} onDelete={handleDelete}/>}
        {page==="notifications"&&<Notifications events={events} connected={connected}/>}
      </div>
      <footer className="footer">TaskFlow <span>•</span> Учебный проект React + FastAPI + WebSocket</footer>
    </main>
  </div>;
}
