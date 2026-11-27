import {
  getTasks,
  createTask,
  updateCompleted,
  updateName,
  deleteTask,
} from './api.js'
import { openEditModal } from './modalActions.js'

const taskList = document.getElementById('task-list')
const taskTemplate = document.getElementById('task-item-template')

// Pintar la lista de tareas
function renderTasks(tasks) {
  taskList.innerHTML = ''

  tasks.forEach((task) => {
    const taskItem = taskTemplate.content.cloneNode(true)

    taskItem.querySelector('.task-list__select').textContent = task.name
    taskItem.querySelector('.task-list__checkbox').checked = task.completed
    taskItem.querySelector('.button--icon').addEventListener('click', () => {
      openEditModal(task)
    })
    taskItem.querySelector('.remove-button').addEventListener('click', () => {
      removeTask(task.id)
    })
    taskItem
      .querySelector('.task-list__checkbox')
      .addEventListener('change', (event) => {
        editCompleted(task.id, event.target.checked)
      })
    taskList.append(taskItem)
  })
}

// Obtener tareas
export async function loadTasks() {
  try {
    const tasks = await getTasks()
    renderTasks(tasks)
  } catch (error) {
    console.error('Error al cargar tareas:', error)
  }
}

// Crear tarea
export async function newTask(taskName) {
  await createTask({ name: taskName })
  await loadTasks()
}

// Actualizar completado
async function editCompleted(taskId, completed) {
  await updateCompleted(taskId, completed)
  await loadTasks()
}

// Actualizar nombre
export async function editName(taskId, name) {
  await updateName(taskId, name)
  await loadTasks()
}

// Borrar tarea
async function removeTask(taskId) {
  await deleteTask(taskId)
  await loadTasks()
}
