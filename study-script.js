
const subjects = [
    {
        name: "Languages",
        list: ["English", "English Grammar", "Urdu", "Hindi", "Kashmiri", "Sanskrit", "Arabic", "French", "Punjabi"]
    },
    {
        name: "Maths and Science",
        list: ["Mathematics", "Basic Mathematics", "Science", "Physics", "Chemistry", "Biology", "Environmental Science"]
    },
    {
        name: "Social Studies",
        list: ["History", "Geography", "Social Science", "Political Science", "Civics", "Economics", "Sociology", "Psychology", "Philosophy"]
    },
    {
        name: "Education and General Studies",
        list: ["Education", "Educational Psychology", "General Knowledge (GK)", "General Studies", "Current Affairs", "Moral Education", "Value Education", "Religious Studies"]
    },
    {
        name: "Commerce",
        list: ["Accountancy", "Business Studies", "Statistics", "Commerce", "Entrepreneurship"]
    },
    {
        name: "Computer and Technology",
        list: ["Computer Science", "Computer Applications", "Information Technology", "Coding", "Web Development", "Artificial Intelligence"]
    },
    {
        name: "Other Subjects",
        list: ["Physical Education", "Home Science", "Drawing and Art", "Music", "Agriculture", "Health Education"]
    }
];

const subjectBox = document.getElementById("subjectContainer");
const classBox = document.getElementById("classSelect");

let selectedSubject = "";
let tasks = [];

// Show all subjects on the page
function showSubjects() {
    subjectBox.innerHTML = "";

    subjects.forEach(function(group) {
        const heading = document.createElement("h3");
        heading.className = "category-heading";
        heading.textContent = group.name;
        subjectBox.appendChild(heading);

        group.list.forEach(function(subject) {
            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <h3>${subject}</h3>
                <p>Click to open your study space</p>
            `;

            card.addEventListener("click", function() {
                openSubject(subject);
            });

            subjectBox.appendChild(card);
        });
    });
}

// Keep each subject's data separate
function getKey(type) {
    return classBox.value + "_" + selectedSubject + "_" + type;
}

// Open the selected subject
function openSubject(subject) {
    selectedSubject = subject;

    document.getElementById("selectedSubject").textContent = subject;
    document.getElementById("selectedClass").textContent =
        "Your Study Space - " + classBox.value;

    document.getElementById("studyTools").hidden = false;

    document.getElementById("noteInput").value =
        localStorage.getItem(getKey("notes")) || "";

    document.getElementById("noteMessage").textContent = "";

    try {
        tasks = JSON.parse(localStorage.getItem(getKey("tasks"))) || [];
    } catch (error) {
        tasks = [];
    }

    showTasks();

    document.getElementById("study-area").scrollIntoView({
        behavior: "smooth"
    });
}

// Save notes
document.getElementById("saveNote").addEventListener("click", function() {
    if (selectedSubject === "") return;

    const note = document.getElementById("noteInput").value;

    localStorage.setItem(getKey("notes"), note);

    document.getElementById("noteMessage").textContent =
        "Notes saved successfully!";
});

// Add a new task
document.getElementById("addTask").addEventListener("click", function() {
    const input = document.getElementById("taskInput");
    const taskName = input.value.trim();

    if (selectedSubject === "") {
        alert("Please select a subject first!");
        return;
    }

    if (taskName === "") {
        alert("Please write a task first!");
        return;
    }

    tasks.push({
        name: taskName,
        done: false
    });

    saveTasks();
    showTasks();

    input.value = "";
});

// Save tasks
function saveTasks() {
    localStorage.setItem(getKey("tasks"), JSON.stringify(tasks));
}

// Display tasks
function showTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {
        const item = document.createElement("li");

        const name = document.createElement("span");
        name.textContent = task.name;
        name.className = "task-text";

        if (task.done) {
            name.classList.add("done");
        }

        const buttons = document.createElement("div");
        buttons.className = "task-actions";

        const doneButton = document.createElement("button");
        doneButton.textContent = task.done ? "Done" : "Complete";

        doneButton.disabled = task.done;

        doneButton.addEventListener("click", function() {
            tasks[index].done = true;
            saveTasks();
            showTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
            showTasks();
        });

        buttons.appendChild(doneButton);
        buttons.appendChild(deleteButton);

        item.appendChild(name);
        item.appendChild(buttons);

        taskList.appendChild(item);
    });

    const completed = tasks.filter(function(task) {
        return task.done;
    }).length;

    document.getElementById("taskSummary").textContent =
        completed + " completed out of " + tasks.length + " tasks";
}

// Change class
classBox.addEventListener("change", function() {
    if (selectedSubject !== "") {
        openSubject(selectedSubject);
    }
});

// Start the website
showSubjects();
