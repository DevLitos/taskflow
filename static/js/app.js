import { getTasks, createTask, updateTask, deleteTask } from './api.js'

const taskList = document.getElementById('task-list')
const taskTemplate = document.getElementById('task-item-template')

// Obtener tareas
async function loadTasks() {
  try {
    const tasks = await getTasks()
    function renderTasks(tasks) {
      taskList.innerHTML = ''

      tasks.forEach((task) => {
        const taskItem = taskTemplate.content.cloneNode(true)

        taskItem.querySelector('.task-list__select').textContent = task.name
        taskItem.querySelector('.task-list__checkbox').checked = task.completed
        taskItem
          .querySelector('.remove-button')
          .addEventListener('click', () => {
            removeTask(task.id)
          })
        taskItem
          .querySelector('.task-list__checkbox')
          .addEventListener('change', (event) => {
            editTask(task.id, event.target.checked)
          })
        taskList.append(taskItem)
      })
    }
    renderTasks(tasks)
  } catch (error) {
    console.error('Error al cargar tareas:', error)
  }
}

// Crear tarea
async function newTask() {
  const taskNameInput = document.getElementById('task-name')
  const taskName = taskNameInput.value.trim()

  try {
    await createTask({ name: taskName })
    document.getElementById('create-modal').close()
    document.getElementById('create-form').reset()
    await loadTasks()
  } catch (error) {
    console.error('Error al crear tarea:', error)
  }
}

//actualizar tarea
async function editTask(taskId, completed) {
  await updateTask(taskId, completed)
  await loadTasks()
}

// borrar tarea
async function removeTask(taskId) {
  await deleteTask(taskId)
  await loadTasks()
}

// Eventos
document
  .getElementById('open-create-modal')
  .addEventListener('click', () =>
    document.getElementById('create-modal').showModal(),
  )

document.getElementById('create-form').addEventListener('submit', newTask)

document
  .querySelector('#create-modal [data-close-modal]')
  .addEventListener('click', () =>
    document.getElementById('create-modal').close(),
  )

// Inicializar aplicación
loadTasks()
document.getElementById('create-modal').close()

// Inicializar aplicación
loadTasks()
