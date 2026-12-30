
const subjects = [
    ["Languages", [
        "English", "English Grammar", "Urdu", "Hindi",
        "Kashmiri", "Sanskrit", "Arabic", "French",
        "Spanish", "Punjabi"
    ]],

    ["Mathematics & Science", [
        "Mathematics", "Basic Mathematics", "Advanced Mathematics",
        "Science", "Physics", "Chemistry", "Biology",
        "Environmental Science", "General Science"
    ]],

    ["Social Studies", [
        "History", "Geography", "Social Science",
        "Political Science", "Civics", "Economics",
        "Sociology", "Psychology", "Philosophy"
    ]],

    ["Education & General Studies", [
        "Education", "Educational Psychology",
        "General Knowledge (GK)", "General Studies",
        "Current Affairs", "Moral Education",
        "Value Education", "Religious Studies"
    ]],

    ["Commerce & Business", [
        "Accountancy", "Business Studies",
        "Business Mathematics", "Entrepreneurship",
        "Statistics", "Commerce"
    ]],

    ["Computer & Technology", [
        "Computer Science", "Computer Applications",
        "Information Technology", "Coding",
        "Web Development", "Artificial Intelligence"
    ]],

    ["Other Subjects", [
        "Physical Education", "Home Science",
        "Drawing & Art", "Music", "Environmental Studies",
        "Agriculture", "Health Education"
    ]]
];

const container = document.getElementById("subjectContainer");
const classSelect = document.getElementById("classSelect");
const selectedSubject = document.getElementById("selectedSubject");
const selectedClass = document.getElementById("selectedClass");
const studyTools = document.getElementById("studyTools");
const noteInput = document.getElementById("noteInput");
const noteMessage = document.getElementById("noteMessage");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskSummary = document.getElementById("taskSummary");

let currentSubject = "";
let currentClass = classSelect.value;
let tasks = [];

function createSubjectCards() {
    container.innerHTML = "";

    subjects.forEach(group => {
        const heading = document.createElement("h3");
        heading.className = "category-heading";
        heading.textContent = group[0];
        container.appendChild(heading);

        group[1].forEach(subject => {
            const card = document.createElement("div");
            card.className = "card";

            const title = document.createElement("h3");
            title.textContent = subject;

            const description = document.createElement("p");
            description.textContent = "Click to open notes and tasks";

            card.appendChild(title);
            card.appendChild(description);

            card.addEventListener("click", function() {
                openSubject(subject);
            });

            container.appendChild(card);
        });
    });
}

function getStorageKey(type) {
    return "studyPlanner_" + currentClass + "_" +
        currentSubject + "_" + type;
}

function openSubject(subject) {
    currentSubject = subject;
    currentClass = classSelect.value;

    selectedSubject.textContent = "📚 " + subject;
    selectedClass.textContent =
        "Your personal study space — " + currentClass;

    studyTools.hidden = false;

    const savedNote = localStorage.getItem(getStorageKey("notes"));
    noteInput.value = savedNote || "";
    noteMessage.textContent = "";

    const savedTasks = localStorage.getItem(getStorageKey("tasks"));
    tasks = savedTasks ? JSON.parse(savedTasks) : [];

    renderTasks();

    document.getElementById("study-area").scrollIntoView({
        behavior: "smooth"
    });
}

function saveTasks() {
    localStorage.setItem(
        getStorageKey("tasks"),
        JSON.stringify(tasks)
    );
}

function saveNote() {
    if (!currentSubject) return;

    localStorage.setItem(
        getStorageKey("notes"),
        noteInput.value
    );

    noteMessage.textContent = "Your notes have been saved! 💜";
}

function addTask() {
    const text = taskInput.value.trim();

    if (!text || !currentSubject) {
        alert("Please enter a task first.");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("done");
        }

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeButton = document.createElement("button");
        completeButton.textContent =
            task.completed ? "Completed" : "Complete";
        completeButton.disabled = task.completed;

        completeButton.addEventListener("click", function() {
            tasks[index].completed = true;
            saveTasks();
            renderTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        actions.appendChild(completeButton);
        actions.appendChild(deleteButton);

        li.appendChild(span);
        li.appendChild(actions);

        taskList.appendChild(li);
    });

    const completed = tasks.filter(task => task.completed).length;

    taskSummary.textContent =
        completed + " tasks completed out of " + tasks.length;
}

document.getElementById("saveNote").addEventListener("click", saveNote);
document.getElementById("addTask").addEventListener("click", addTask);

classSelect.addEventListener("change", function() {
    currentClass = classSelect.value;

    if (currentSubject) {
        openSubject(currentSubject);
    }
});

createSubjectCards();

console.log("Study Planner JavaScript is working!");

document.getElementById("subjects").scrollIntoView({
    behavior: "smooth"
});
