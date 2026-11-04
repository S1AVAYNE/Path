const supabaseURL = "https://jxwnievaeixlsgjebspq.supabase.co/rest/v1/"
const anonKey = "sb_publishable_hYwYQwt1wmfNIKAFG9I35A_KoeHGKM6"
const tableName = "TODO"

const form = document.getElementById("create-todo")
const listTodo = document.getElementById("todo-list")

form.addEventListener("submit", (ev) => {
    ev.preventDefault()

    const newTodo = {
        todo: form.todo.value,
        priority: form.priority.value
    }

    insertData(newTodo)
})

async function insertData(data) {
    const res = await fetch(`${supabaseURL}${tableName}`, {
        method: "POST",
        headers: {
            "apikey": anonKey,
            "Authorization": `Bearer ${anonKey}`,
            "Content-Type": "application/json",
            "Prefer": "return=representation"
        },
        body: JSON.stringify(data)
    })
    fetchData()
}
 
fetchData()
 
async function fetchData() {
    const res = await fetch(`${supabaseURL}${tableName}`, {
        method: "GET",
        headers: {
            "apikey": anonKey,
            "Authorization": `Bearer ${anonKey}`,
            "Content-Type": "application/json"
        }
    });
 
    const todos = await res.json()
    listTodo.innerHTML = ""
    todos.forEach((todoRow) => {
        listTodo.innerHTML += `<li>${todoRow.todo}, ${todoRow.priority}, ${todoRow.created_at}</li>`
    })
}