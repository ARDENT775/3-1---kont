const input = document.querySelector("#todoInp");
const list = document.querySelector("#todoList");

let todos = [];

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && input.value.trim() !== "") {
    todos.push({
      title: input.value.trim(),
      done: false
    });
    input.value = "";
    render();
  }
});

function render() {
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = todo.done ? "done" : "";

    li.addEventListener("dblclick", () => editTask(index, li, todo));

    li.textContent = todo.title;

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "✔";
    doneBtn.addEventListener("click", () => {
      todo.done = !todo.done;
      render();
    });

    // Кнопка delete
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "✖";
    deleteBtn.addEventListener("click", () => {
      todos.splice(index, 1);
      render();
    });

    li.appendChild(doneBtn);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

function editTask(index, li, todo) {
  const inputEdit = document.createElement("input");
  inputEdit.type = "text";
  inputEdit.value = todo.title;

  li.innerHTML = "";
  li.appendChild(inputEdit);
  inputEdit.focus();

  inputEdit.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      todo.title = inputEdit.value.trim();
      render();
    }

    if (e.key === "Escape") {
      render();
    }
  });
}