let todos = []

let editTodoId = null

const todoForm = document.querySelector("#Todo-form")
const todoInput = document.querySelector("#Todo-input")
const todoList = document.querySelector("#Todo-list")
const formBtn = document.querySelector("#form-btn")
const taskCount = document.querySelector("#task-count")
const completeCount = document.querySelector("#complete-count")

// Create Cancel Edit Button
const cancelEditBtn = document.createElement("button")

cancelEditBtn.textContent = "Cancel Editing"
cancelEditBtn.type = "button"
cancelEditBtn.className = "hidden text-[10px] text-gray-600 underline p-0 m-0 cursor-pointer"

const buttonWrapper = document.createElement("div")

buttonWrapper.className = "flex flex-col items-center"

formBtn.parentNode.insertBefore(buttonWrapper, formBtn)

buttonWrapper.append(formBtn, cancelEditBtn)

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const todoValue = todoInput.value.trim()

    if (todoValue === "") return

    if (editTodoId !== null) {
    todos = todos.map((todo) => {
        if(todo.id === Number(editTodoId)){
            return{
                ...todo,
                text: todoValue
            }
        }
        return todo
    })

    editTodoId = null
    formBtn.textContent = "Add Task"
    formBtn.style.backgroundColor = ""

    cancelEditBtn.classList.add("hidden") 

    } else {
        let newTodo = {
            id: Date.now(),
            text: todoValue,
            isCompleted: false
        }

        todos.push(newTodo)
    }

    todoInput.value = ""
    renderTodo()

})

function renderTodo() {
    todoList.innerHTML = ""
    todos.forEach(function (todo) {
        addTodo(todo);
    })

    taskCount.textContent = `Tasks (${todos.length})`
    completeCount.textContent = `Completed :  ${todos.filter((todo) => todo.isCompleted).length}`
}

renderTodo()

function addTodo(todo) {

    const li = document.createElement("li")

    li.dataset.id = todo.id
    li.className = `flex gap-2 border border-slate-300 p-4 rounded-xl mb-3`
    li.innerHTML = `
                    <input data-action='toggle' ${todo.isCompleted === true ? "checked" : ''} type="checkbox">
                    <p class="flex-1 font-serif ${todo.isCompleted ? "line-through text-red-500" : ''} ">${todo.text}</p>
                    <div class="flex gap-2 ">
                        <button data-action='edit' data-id=${todo.id} class="text-yellow-600 text-sm font-semibold bg-yellow-500/15 px-2 py-0.5 rounded-sm">Edit</button>
                        <button data-action='delete' data-id=${todo.id} class="text-red-600 text-sm font-semibold bg-red-600/15 px-2 py-0.5 rounded-sm">Delete</button>
                    </div>
                `
    todoList.append(li)
}

todoList.addEventListener("click", (e) => {
    let li = e.target.closest('li')
    let action = e.target.dataset.action
    let id = li?.dataset?.id

    if (action === "edit") {
        startEdit(id)
    }
    if (action === "delete") {
        deleteTodo(e, id)
        return
    }
    if (action === "toggle") {
        todos = todos.map((todo) => {
            if (todo.id === Number(id)) {
                return {
                    ...todo,
                    isCompleted: !todo.isCompleted
                }
            }
            return todo
        })
        renderTodo()
    }
})

function deleteTodo(e, id) {

    todos = todos.filter(todo => todo.id !== Number(id))

    // Check if deleted task is currently being edited
    if (editTodoId !== null && Number(editTodoId) === Number(id)) {

        editTodoId = null
        todoInput.value = ""

        formBtn.textContent = "Add Task"
        formBtn.style.backgroundColor = ""

        cancelEditBtn.classList.add("hidden")
    }

    renderTodo()
}

function startEdit(id) {
    editTodoId = id;

    let currentTodo = todos.find((todo) => {
        if (todo.id === Number(id)) {
            return todo
        }
    })

    todoInput.value = currentTodo.text
    formBtn.textContent = "Update"
    formBtn.style.backgroundColor = "#f97316"

    cancelEditBtn.classList.remove("hidden")
}
cancelEditBtn.addEventListener("click", () => {

    editTodoId = null
    todoInput.value = ""

    formBtn.textContent = "Add Task"
    formBtn.style.backgroundColor = ""

    cancelEditBtn.classList.add("hidden")

})