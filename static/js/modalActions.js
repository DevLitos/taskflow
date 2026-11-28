import { newTask, editName } from './tasksController.js'

const createModal = document.getElementById('create-modal')
const createForm = document.getElementById('create-form')
const taskNameInput = document.getElementById('task-name')

const editModal = document.getElementById('edit-modal')
const editForm = document.getElementById('edit-form')
const editNameInput = document.getElementById('edit-task-name')

// Tarea que se está modificando en el modal
let editingTaskId = null

// Crear tarea con los datos del modal
async function submitCreateForm(event) {
  // Evita que method="dialog" cierre el modal antes de saber si la API respondió bien
  event.preventDefault()
  const taskName = taskNameInput.value.trim()

  try {
    await newTask(taskName)
    createModal.close()
    createForm.reset()
  } catch (error) {
    console.error('Error al crear tarea:', error)
  }
}

// Abrir el modal de modificar con el nombre actual de la tarea
export function openEditModal(task) {
  editingTaskId = task.id
  editNameInput.value = task.name
  editModal.showModal()
}

// Modificar el nombre de la tarea con los datos del modal
async function submitEditForm(event) {
  // Evita que method="dialog" cierre el modal antes de saber si la API respondió bien
  event.preventDefault()
  const taskName = editNameInput.value.trim()

  try {
    await editName(editingTaskId, taskName)
    editModal.close()
  } catch (error) {
    console.error('Error al modificar tarea:', error)
  }
}

// Eventos de los modales
export function setupModals() {
  document
    .getElementById('open-create-modal')
    .addEventListener('click', () => createModal.showModal())

  createForm.addEventListener('submit', submitCreateForm)

  document
    .querySelector('#create-modal [data-close-modal]')
    .addEventListener('click', () => createModal.close())

  editForm.addEventListener('submit', submitEditForm)

  document
    .querySelector('#edit-modal [data-close-modal]')
    .addEventListener('click', () => editModal.close())
}
