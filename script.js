const input = document.getElementById('taskInput')
const addBtn = document.getElementById('addTask')
const list = document.getElementById('taskList')

function showTasks() {
  list.innerHTML = ''
  const tasks = JSON.parse(localStorage.getItem('tasks')) || []
  tasks.forEach((t, i) => {
    const li = document.createElement('li')
    if (t.done) li.classList.add('completed')
    const span = document.createElement('span')
    span.textContent = t.text
    const complete = document.createElement('button')
    complete.textContent = 'Complete'
    complete.className = 'complete-btn'
    complete.onclick = () => {
      tasks[i].done = !tasks[i].done
      localStorage.setItem('tasks', JSON.stringify(tasks))
      showTasks()
    }
    const del = document.createElement('button')
    del.textContent = 'Delete'
    del.className = 'delete-btn'
    del.onclick = () => {
      tasks.splice(i, 1)
      localStorage.setItem('tasks', JSON.stringify(tasks))
      showTasks()
    }
    const actions = document.createElement('div')
    actions.className = 'task-actions'
    actions.appendChild(complete)
    actions.appendChild(del)
    li.appendChild(span)
    li.appendChild(actions)
    list.appendChild(li)
  })
}

addBtn.onclick = () => {
  const text = input.value.trim()
  if (text) {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || []
    tasks.push({ text, done: false })
    localStorage.setItem('tasks', JSON.stringify(tasks))
    input.value = ''
    showTasks()
  }
}

window.onload = showTasks
