const push = document.querySelector("#push");
console.log(push);

const value = document.querySelector(".value");
push.addEventListener("click", () => {
  if (value.value.trim() == "") {
    alert("please add task");
  } else {
    document.querySelector("#tasks").innerHTML += `
    <div class='task'>
    <span class='task-name'>
    ${value.value}
    </span>
    <button class='delete'><i class="fa-solid fa-trash"></i></button>
    </div>
    
    `;

    let current_task = document.querySelectorAll(".delete");
    console.log(current_task);
    for (let i = 0; i < current_task.length; i++) {
      current_task[i].onclick = function () {
        this.parentNode.remove();
      };
    }
    value.value = "";
  }
});
