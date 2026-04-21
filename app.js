
const app = document.querySelector('#app');



const title = document.createElement('h1');
title.textContent = 'To Do List';

app.appendChild(title);
// create input
const input = document.createElement('input');
input.placeholder = 'Add a task';

// create button
const addBtn = document.createElement('button');
addBtn.textContent = 'Add';

// create list
const list = document.createElement('ul');

// append to app
app.appendChild(input);
app.appendChild(addBtn);
app.appendChild(list);

addBtn.addEventListener('click', () => {
 const li = document.createElement('li');

const text = document.createElement('span');
text.textContent = input.value;

const dot = document.createElement('div');
dot.style.width = '10px';
dot.style.height = '10px';
dot.style.backgroundColor = '#5c4033';
dot.style.borderRadius = '50%';

text.addEventListener('click', () => {
  text.classList.toggle('done');
});

const deleteBtn = document.createElement('button');
deleteBtn.textContent = 'Delete';

deleteBtn.addEventListener('click', () => {
  li.remove();
});

li.appendChild(text);
li.appendChild(deleteBtn);

list.appendChild(li);

  input.value = '';
});

function addNumbers(a, b) {
  return a + b;
}

const result = addNumbers(2, 3);

if (result === 5) {
  console.log('Test passed ✅');
} else {
  console.log('Test failed ❌');
}