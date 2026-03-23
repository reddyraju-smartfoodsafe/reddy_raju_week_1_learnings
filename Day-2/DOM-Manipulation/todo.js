
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');



function addTask() {

    let taskText = todoInput.value.trim();


    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }


    let listItem = document.createElement('li');


    let taskSpan = document.createElement('span');
    taskSpan.textContent = taskText;
    taskSpan.className = 'task-text';


    taskSpan.addEventListener('click', function () {
        taskSpan.classList.toggle('completed');
    });


    let deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';


    deleteBtn.addEventListener('click', function () {

        todoList.removeChild(listItem);
    });


    listItem.appendChild(taskSpan);
    listItem.appendChild(deleteBtn);


    todoList.appendChild(listItem);


    todoInput.value = "";
}



addBtn.addEventListener('click', function () {
    addTask();
});


todoInput.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        addTask();
    }
});



