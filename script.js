class Task{
    constructor(text){
        this.text = text;
        this.completed = false;
    }
}

let tasks = []

const input = document.getElementById("taskInput")
const addBtn = document.getElementById("addBtn")
const list = document.getElementById("taskList")

addBtn.onclick = function(){

    const taskText = input.value

    if(taskText === "") return

    const task = new Task(taskText)

    tasks.push(task)

    renderTasks()

    input.value = ""
}

function renderTasks(){

    list.innerHTML = ""

    tasks.forEach((task,index)=>{

        let li = document.createElement("li")

        li.innerHTML = task.text + " <button style='background:red; color:white; border:none; padding:5px; cursor:pointer;' onclick='deleteTask("+index+")'>Delete</button>"

        if(task.completed){
            li.classList.add("completed")
        }

        li.onclick = function(){
            task.completed = !task.completed
            renderTasks()
        }

        list.appendChild(li)

    })

}

function deleteTask(index){

    tasks.splice(index,1)

    renderTasks()

}