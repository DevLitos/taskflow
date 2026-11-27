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

export async function updateCompleted(taskId, completed) {
  const response = await fetch(`/tasks/${taskId}/completed`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(completed),
  })
  if (!response.ok) {
    throw new Error(`Error al actualizar completado: ${response.status}`)
  }
  return response.json()
}

export async function updateName(taskId, name) {
  const response = await fetch(`/tasks/${taskId}/name`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(name),
  })
  if (!response.ok) {
    throw new Error(`Error al actualizar nombre: ${response.status}`)
  }
  return response.json()
}

export async function deleteTask(taskId) {
  const response = await fetch(`/tasks/${taskId}`, {
    method: 'DELETE',
  })
  if (!response.ok) {
    throw new Error(`Error al borrar tarea: ${response.status}`)
  }
}
