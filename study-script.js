
let completedTasks = 0;

function updateProgress() {
    const tasks = document.querySelectorAll("#taskList li");
    const total = tasks.length;

    document.getElementById("total").textContent = total;
    document.getElementById("completed").textContent = completedTasks;

    let percentage = total === 0
        ? 0
        : Math.round((completedTasks / total) * 100);

    document.getElementById("progressFill").style.width =
        percentage + "%";

    document.getElementById("percentage").textContent =
        percentage + "% Completed";
}

function addTask() {
    const input = document.getElementById("taskInput");
    const taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = taskName;

    const completeButton = document.createElement("button");
    completeButton.textContent = "Complete";

    completeButton.onclick = function() {
        if (!li.classList.contains("done")) {
            li.classList.add("done");
            span.style.textDecoration = "line-through";
            completedTasks++;
            completeButton.disabled = true;
            updateProgress();
        }
    };

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.onclick = function() {
        if (li.classList.contains("done")) {
            completedTasks--;
        }

        li.remove();
        updateProgress();
    };

    li.appendChild(span);
    li.appendChild(completeButton);
    li.appendChild(deleteButton);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
    updateProgress();
}
