const API_URL = "http://127.0.0.1:8000";
async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers }, ...options
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || "Ошибка запроса к серверу");
  }
  return response.json();
}
export const getTasks = () => request("/api/tasks");
export const createTask = task => request("/api/tasks", { method: "POST", body: JSON.stringify(task) });
export const updateTask = (id, changes) => request(`/api/tasks/${id}`, { method: "PATCH", body: JSON.stringify(changes) });
export const deleteTask = id => request(`/api/tasks/${id}`, { method: "DELETE" });
export const WS_URL = "ws://127.0.0.1:8000/ws";
