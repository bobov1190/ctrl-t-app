const addTaskBtn = document.getElementById('addTaskBtn');
const taskModal = document.getElementById('taskModal');
const closeModal = document.getElementById('closeModal');
const taskForm = document.getElementById('taskForm');
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const userBtn = document.getElementById('userBtn');
const userMenu = document.getElementById('userMenu');

addTaskBtn.onclick = () => taskModal.style.display = 'flex';
closeModal.onclick = () => taskModal.style.display = 'none';

taskForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('taskName').value;
  const priority = document.getElementById('priority').value;
  const deadline = document.getElementById('deadline').value;
  const assignee = document.getElementById('assignee').value;
  const desc = document.getElementById('description').value;

  const taskEl = document.createElement('div');
  taskEl.classList.add('task');
  taskEl.innerHTML = `
    <h4>${name}</h4>
    <p>${desc}</p>
    <small>${assignee} • ${priority} • ${deadline}</small>
  `;
  document.getElementById('plans').appendChild(taskEl);

  taskModal.style.display = 'none';
  taskForm.reset();
});

// 🔍 Search toggle
searchBtn.onclick = () => {
  document.querySelector('.search').classList.toggle('active');
  searchInput.focus();
};

// Поиск по имени
searchInput.addEventListener('input', e => {
  const term = e.target.value.toLowerCase();
  document.querySelectorAll('.task').forEach(task => {
    task.style.display = task.innerText.toLowerCase().includes(term) ? '' : 'none';
  });
});

// 👤 User menu
userBtn.onclick = () => {
  userMenu.style.display = userMenu.style.display === 'block' ? 'none' : 'block';
};

window.onclick = (e) => {
  if (!userBtn.contains(e.target) && !userMenu.contains(e.target)) {
    userMenu.style.display = 'none';
  }
};