const form = document.getElementById('form');
const list = document.getElementById('list');
const api = document.getElementById('api');
const filter = document.getElementById('filter');
const sortBtn = document.getElementById('sort');

const nameInput = document.getElementById('name');
const subjectInput = document.getElementById('subject');
const dateInput = document.getElementById('date');

let tasks = [];


const show = (items) => {
  if (!items.length) {
    list.innerHTML = `<tr><td colspan="3">No tasks yet</td></tr>`;
    return;
  }

  list.innerHTML = items.map(({ name, subject, date }) => `
    <tr>
      <td>${name}</td>
      <td>${subject}</td>
      <td>${date}</td>
    </tr>
  `).join('');
};


const visibleTasks = () => {
  return filter.value === "all"
    ? tasks
    : tasks.filter(t => t.subject === filter.value);
};


form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const subject = subjectInput.value;
  const date = dateInput.value;

  if (!name || !subject || !date) {
    alert("Fill all fields");
    return;
  }

  tasks.push({ name, subject, date });
  show(visibleTasks());
  form.reset();
});


filter.addEventListener('change', () => {
  show(visibleTasks());
});


sortBtn.addEventListener('click', () => {
  tasks.sort((a, b) => new Date(a.date) - new Date(b.date));
  show(visibleTasks());
});


fetch('https://jsonplaceholder.typicode.com/todos?_limit=4')
  .then(res => res.json())
  .then(data => {
    api.innerHTML = data.map(item => `<li>${item.title}</li>`).join('');
  })
  .catch(() => {
    api.innerHTML = `<li>API failed</li>`;
  });


show(tasks);

