const todoInput = document.getElementById("todoInput");

const addBtn = document.getElementById("addBtn");

const todoList = document.getElementById("todoList");

const taskCount = document.getElementById("taskCount");

const searchTask = document.getElementById("searchTask");

let tasks = JSON.parse(localStorage.getItem("tasks"))||[];

function updateTaskCount(){
    taskCount.textContent = todoList.children.length;
}

function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function renderTask(task){

    const li = document.createElement("li");

    li.innerHTML =`
        <span>${task.text}</span>
    <button class="complete-btn">✅</button>
    <button class="delete-btn">❌</button>
        `;

    const deleteBtn = li.querySelector(".delete-btn");

    if(task.completed){
            li.classList.add("completed");
        }

        const completeBtn = li.querySelector(".complete-btn");

    completeBtn.addEventListener("click",()=>{

        task.completed = !task.completed;

        li.classList.toggle("completed");

        saveTasks();
    });

        deleteBtn.addEventListener("click", ()=>{

        tasks = tasks.filter((item)=>{
            return item !== task;
        });

        saveTasks();

        li.remove();

        updateTaskCount();
    });


        todoList.appendChild(li);
}

addBtn.addEventListener("click", ()=>{
    const taskText = todoInput.value.trim();

        if(taskText === ""){
        return;
    }

    const newTask = {
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    renderTask(newTask);

    updateTaskCount();

    todoInput.value = "";
});

searchTask.addEventListener("input", ()=>{
    const searchText = searchTask.value.toLowerCase();

    const taskIteams = todoList.querySelectorAll("li");

    taskIteams.forEach((item)=>{

        const taskText = item.querySelector("span").textContent.toLowerCase();

        if(taskText.includes(searchText)){
            item.style.display = "";
        }else{
            item.style.display = "none";
        }
    });
});

todoInput.addEventListener("keydown", (event)=>{
    if(event.key === "Enter"){
        addBtn.click();
    }
});

function dispalyTask(){

    todoList.innerHTML = "";

    tasks.forEach((task)=>{
        renderTask(task);
    });

    updateTaskCount();
}

dispalyTask();