const inputElement = document.querySelector("#input-task");
const submitTask = document.querySelector("#submit-task");
const listContainer = document.querySelector(".list-container");

function addTask() {
  if (inputElement.value === "") {
    inputElement.parentElement.classList.add("error");
  } else {
    inputElement.parentElement.classList.remove("error");
    const li = document.createElement("li");
    li.innerHTML = inputElement.value;
    listContainer.appendChild(li);
    const i = document.createElement("i");
    i.classList.add("fa-solid");
    i.classList.add("fa-trash-can");
    li.appendChild(i);
  }

  inputElement.value = "";
  saveTask();
}

submitTask.addEventListener("click", addTask);
inputElement.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

listContainer.addEventListener(
  "click",
  function (e) {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("checked");
      saveTask();
    } else if (e.target.tagName === "I") {
      e.target.parentElement.remove();
      saveTask();
    }
  },
  false
);

function saveTask() {
  localStorage.setItem("task", listContainer.innerHTML);
}

function loadTask() {
  listContainer.innerHTML = localStorage.getItem("task");
}

loadTask();
