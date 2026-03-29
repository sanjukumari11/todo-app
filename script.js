function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value;

  // empty check
  if (task === "") {
    alert("Enter something!");
    return;
  }

  let li = document.createElement("li");

  // task text
  let span = document.createElement("span");
  span.innerText = task;

  // complete on click
  span.onclick = function () {
    span.style.textDecoration = "line-through";
  };

  // delete button
  let btn = document.createElement("button");
  btn.innerText = "Delete";

  btn.onclick = function () {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(btn);

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}