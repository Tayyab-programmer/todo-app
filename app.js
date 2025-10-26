const list = document.getElementById("list");

function addtodo() {
  const todoitem = document.getElementById("todoitem");
  if (todoitem.value.trim() === "") return alert("Enter a task!");

  const li = document.createElement("li");
  li.textContent = todoitem.value;

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.onclick = function () {
    li.style.animation = "fadeOut 0.4s forwards";
    setTimeout(() => li.remove(), 400);
  };

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "✏️";
  editBtn.onclick = function () {
    const newVal = prompt("Edit task:", li.firstChild.textContent);
    if (newVal) li.firstChild.textContent = newVal;
  };

  li.appendChild(editBtn);
  li.appendChild(delBtn);
  list.appendChild(li);

  todoitem.value = "";
}

function deleteall() {
  list.innerHTML = "";
}

// Create floating bubbles dynamically
const bubblesContainer = document.querySelector(".bubbles");

function createBubble() {
  const bubble = document.createElement("div");
  bubble.classList.add("bubble");
  bubble.style.left = Math.random() * window.innerWidth + "px";
  bubble.style.width = 10 + Math.random() * 30 + "px";
  bubble.style.height = bubble.style.width;
  bubble.style.animationDuration = 5 + Math.random() * 10 + "s";
  bubblesContainer.appendChild(bubble);

  // Remove bubble after animation
  setTimeout(() => {
    bubble.remove();
  }, 12000);
}

// Generate bubbles every 400ms
setInterval(createBubble, 400);
