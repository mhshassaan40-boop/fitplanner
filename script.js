// Theme Toggle
const themeBtn = document.getElementById('themeToggle');
themeBtn.addEventListener('click', ()=>{
    document.body.classList.toggle('dark-theme');
});

// Workout Planner
const todoForm = document.getElementById('todoForm');
const todoText = document.getElementById('todoText');
const todoList = document.getElementById('todoList');
let todos = JSON.parse(localStorage.getItem('todos') || '[]');

const renderTodos = () => {
    todoList.innerHTML = '';
    todos.forEach((t, i)=>{
        const li = document.createElement('li');
        li.innerHTML = `<span style="text-decoration:${t.done?'line-through':''}">${t.text}</span>
        <span>
        <button onclick="toggleTodo(${i})" class="btn">Done</button>
        <button onclick="removeTodo(${i})" class="btn">Delete</button>
        </span>`;
        todoList.appendChild(li);
    });
}
window.toggleTodo = (i)=>{todos[i].done=!todos[i].done; syncTodos();}
window.removeTodo = (i)=>{todos.splice(i,1); syncTodos();}
const syncTodos=()=>{localStorage.setItem('todos', JSON.stringify(todos)); renderTodos();}
todoForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    if(!todoText.value.trim()) return;
    todos.push({text:todoText.value.trim(), done:false});
    todoText.value='';
    syncTodos();
});
renderTodos();

// BMI Calculator
const bmiBtn = document.getElementById('calcBmi');
bmiBtn.addEventListener('click',()=>{
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value)/100;
    if(!weight||!height){document.getElementById('bmiResult').innerText='Your BMI: —'; return;}
    const bmi = (weight/(height*height)).toFixed(2);
    document.getElementById('bmiResult').innerText=`Your BMI: ${bmi}`;
});