const span = document.getElementById("changing-text");
const words = ["day!", "tasks!"];
let i = 0;

// Animated changing text
setInterval(() => {
  span.style.opacity = 0;
  setTimeout(() => {
    i = (i + 1) % words.length;
    span.textContent = words[i];
    span.style.opacity = 1;
  }, 400);
}, 4000);

const todoList = [];

renderTodoList();

function renderTodoList() {
  let todoListHTML = '';

  todoList.forEach((todoObject, index) => {
    const { name, dueDate } = todoObject;
    const html = `
      <div class="todo-item">
        <div>${name}</div>
        <div>${dueDate}</div>
        <button class="delete-todo-button js-delete-todo-button" data-index="${index}">
          Delete
        </button>
      </div>
    `;
    todoListHTML += html;
  });

  document.querySelector('.js-todo-list').innerHTML = todoListHTML;

  document.querySelectorAll('.js-delete-todo-button').forEach(button => {
    button.addEventListener('click', () => {
      const index = button.dataset.index;
      todoList.splice(index, 1);
      renderTodoList();
    });
  });
}

function addToList() {
  const inputElement = document.querySelector('.js-name-input');
  const name = inputElement.value.trim();
  const dateInputElement = document.querySelector('.js-due-date-input');
  const dueDate = dateInputElement.value;

  if (name === '' || dueDate === '') {
    alert('Please enter both a task and due date!');
    return;
  }

  todoList.push({ name, dueDate });
  inputElement.value = '';
  dateInputElement.value = '';
  renderTodoList();
}
