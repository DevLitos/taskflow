export async function getTasks() {
  const response = await fetch('/tasks')
  if (!response.ok) {
    throw new Error(`Error al cargar tareas: ${response.status}`)
  }
  return response.json()
}

export async function createTask(taskData) {
  const response = await fetch('/tasks', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(taskData),
  })
  if (!response.ok) {
    throw new Error(`Error al crear tarea: ${response.status}`)
  }
  return response.json()
}

export async function updateTask(taskId, completed) {
  const response = await fetch('/tasks', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ id: taskId, completed: completed }),
  })
  return response.json()
}

export async function deleteTask(taskId) {
  await fetch(`/tasks/${taskId}`, {
    method: 'DELETE',
  })
}
