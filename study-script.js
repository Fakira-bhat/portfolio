
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyB8xmYfI2bQZcZ1K35hDfTMRI7VUYgdFGw",
    authDomain: "study-planner-6a25d.firebaseapp.com",
    projectId: "study-planner-6a25d",
    storageBucket: "study-planner-6a25d.firebasestorage.app",
    messagingSenderId: "1046929728533",
    appId: "1:104692972853:web:e45977a6f75a139b161a1c"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

document.addEventListener("DOMContentLoaded", function () {

    // All subjects
    const subjects = [
        ["Languages", [
            "English", "English Grammar", "Urdu", "Hindi",
            "Kashmiri", "Sanskrit", "Arabic", "French",
            "Spanish", "Punjabi"
        ]],

        ["Science", [
            "General Science", "Physics", "Chemistry",
            "Biology", "Environmental Science"
        ]],

        ["Mathematics", [
            "Mathematics", "Basic Maths", "Algebra",
            "Geometry", "Statistics"
        ]],

        ["Social Studies", [
            "History", "Geography", "Political Science",
            "Civics", "Economics"
        ]],

        ["Computer", [
            "Computer Science", "Information Technology",
            "Coding", "Web Development"
        ]],

        ["Other Subjects", [
            "General Knowledge", "Moral Education",
            "Art", "Drawing", "Physical Education"
        ]]
    ];

    const classBox = document.getElementById("classSelect");
    const subjectContainer = document.getElementById("subjectContainer");

    const selectedSubject = document.getElementById("selectedSubject");
    const selectedClass = document.getElementById("selectedClass");
    const studyTools = document.getElementById("studyTools");

    const noteInput = document.getElementById("noteInput");
    const saveNote = document.getElementById("saveNote");
    const noteMessage = document.getElementById("noteMessage");

    const taskInput = document.getElementById("taskInput");
    const addTask = document.getElementById("addTask");
    const taskList = document.getElementById("taskList");
    const taskSummary = document.getElementById("taskSummary");

    let currentSubject = "";

    // Make a storage key
    function getKey(type) {
        return classBox.value + "_" + currentSubject + "_" + type;
    }

    // Show all subjects
    function showSubjects() {
        subjectContainer.innerHTML = "";

        subjects.forEach(function (category) {

            let heading = document.createElement("h3");
            heading.className = "category-heading";
            heading.textContent = category[0];

            subjectContainer.appendChild(heading);

            category[1].forEach(function (subject) {

                let card = document.createElement("button");
                card.className = "card";
                card.textContent = subject;

                card.addEventListener("click", function () {
                    openSubject(subject);
                });

                subjectContainer.appendChild(card);
            });
        });
    }

    // Open selected subject
    function openSubject(subject) {
        currentSubject = subject;

        selectedSubject.textContent = subject + " Study Space";
        selectedClass.textContent = classBox.value;

        studyTools.hidden = false;

        noteInput.value = localStorage.getItem(getKey("notes")) || "";

        noteMessage.textContent = "";

        showTasks();
        updateDashboard();

        document.getElementById("study-area").scrollIntoView({
            behavior: "smooth"
        });
    }

    // Save notes
    saveNote.addEventListener("click", function () {

        if (currentSubject === "") {
            return;
        }

        localStorage.setItem(getKey("notes"), noteInput.value);

        noteMessage.textContent = "Notes saved successfully! 💜";
    });

    // Add a new task
    addTask.addEventListener("click", function () {

        if (currentSubject === "") {
            alert("Please select a subject first.");
            return;
        }

        let taskName = taskInput.value.trim();

        if (taskName === "") {
            alert("Please enter a task.");
            return;
        }

        let tasks = JSON.parse(localStorage.getItem(getKey("tasks"))) || [];

        let newTask = {
            name: taskName,
            completed: false,
            createdAt: new Date().toISOString(),
            completedAt: ""
        };

        tasks.push(newTask);

        localStorage.setItem(getKey("tasks"), JSON.stringify(tasks));

        taskInput.value = "";

        showTasks();
        updateDashboard();
    });

    // Save tasks
    function saveTasks(tasks) {
        localStorage.setItem(getKey("tasks"), JSON.stringify(tasks));
    }

    // Show tasks
    function showTasks() {

        taskList.innerHTML = "";

        let tasks = JSON.parse(localStorage.getItem(getKey("tasks"))) || [];

        let completed = 0;

        tasks.forEach(function (task, index) {

            let li = document.createElement("li");

            let taskText = document.createElement("span");
            taskText.textContent = task.name;

            if (task.completed) {
                taskText.style.textDecoration = "line-through";
                completed++;
            }

            let completeButton = document.createElement("button");
            completeButton.textContent = task.completed ? "Completed" : "Complete";

            completeButton.addEventListener("click", function () {

                if (!task.completed) {
                    task.completed = true;
                    task.completedAt = new Date().toISOString();
                }

                saveTasks(tasks);
                showTasks();
                updateDashboard();
            });

            let deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", function () {

                tasks.splice(index, 1);

                saveTasks(tasks);
                showTasks();
                updateDashboard();
            });

            li.appendChild(taskText);
            li.appendChild(completeButton);
            li.appendChild(deleteButton);

            taskList.appendChild(li);
        });

        taskSummary.textContent =
            completed + " tasks completed out of " + tasks.length;
    }

    // Get all tasks from storage
    function getAllTasks() {

        let allTasks = [];

        for (let i = 0; i < localStorage.length; i++) {

            let key = localStorage.key(i);

            if (key.endsWith("_tasks")) {

                let tasks = JSON.parse(localStorage.getItem(key)) || [];

                tasks.forEach(function (task) {
                    allTasks.push(task);
                });
            }
        }

        return allTasks;
    }

    // Update dashboard
    function updateDashboard() {

        let tasks = getAllTasks();

        let total = tasks.length;
        let completed = 0;

        tasks.forEach(function (task) {
            if (task.completed) {
                completed++;
            }
        });

        let pending = total - completed;

        document.getElementById("totalTasks").textContent = total;
        document.getElementById("completedTasks").textContent = completed;
        document.getElementById("pendingTasks").textContent = pending;

        showWeeklyGraph(tasks);
    }

    // Show weekly graph
    function showWeeklyGraph(tasks) {

        let graph = document.getElementById("weeklyGraph");

        graph.innerHTML = "";

        let days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
        let dailyCount = [0, 0, 0, 0, 0, 0, 0];

        let today = new Date();
        let monday = new Date(today);

        let dayNumber = today.getDay();

        if (dayNumber === 0) {
            dayNumber = 7;
        }

        monday.setDate(today.getDate() - dayNumber + 1);
        monday.setHours(0, 0, 0, 0);

        tasks.forEach(function (task) {

            if (task.completedAt) {

                let date = new Date(task.completedAt);

                let difference = Math.floor(
                    (date - monday) / (1000 * 60 * 60 * 24)
                );

                if (difference >= 0 && difference < 7) {
                    dailyCount[difference]++;
                }
            }
        });

        let highest = Math.max(...dailyCount, 1);

        days.forEach(function (day, index) {

            let dayBox = document.createElement("div");
            dayBox.className = "graph-day";

            let bar = document.createElement("div");
            bar.className = "graph-bar";

            let height = (dailyCount[index] / highest) * 100;

            bar.style.height = height + "%";

            let number = document.createElement("span");
            number.textContent = dailyCount[index];

            let dayName = document.createElement("span");
            dayName.textContent = day;

            dayBox.appendChild(number);
            dayBox.appendChild(bar);
            dayBox.appendChild(dayName);

            graph.appendChild(dayBox);
        });
    }

    // Change class
    classBox.addEventListener("change", function () {

        if (currentSubject !== "") {
            openSubject(currentSubject);
        } else {
            updateDashboard();
        }
    });

    // Start the planner
    showSubjects();
    updateDashboard();

});

// Reviews

let reviewName = document.getElementById("reviewName");
let reviewRating = document.getElementById("reviewRating");
let submitReview = document.getElementById("submitReview");
let reviewStatus = document.getElementById("reviewStatus");
let reviewList = document.getElementById("reviewList");

// Show reviews
async function showReviews() {

    let reviews = await getDocs(collection(db, "reviews"));

    reviewList.innerHTML = "";

    reviews.forEach(function (item) {

        let data = item.data();

        let box = document.createElement("p");

        box.textContent = data.name + " - " +
    "⭐".repeat(data.rating) + " - " +
    (data.message || "");

        reviewList.appendChild(box);
    });
}

// Submit review
submitReview.addEventListener("click", async function () {

    let name = reviewName.value.trim();
    let rating = Number(reviewRating.value);

    if (name === "") {
        reviewStatus.textContent = "Please enter your name.";
        return;
    }

    try {

        let message = document.getElementById("reviewMessage").value.trim();

if (message === "") {
    reviewStatus.textContent = "Please write your review.";
    return;
}

await addDoc(collection(db, "reviews"), {
    name: name,
    rating: rating,
    message: message
});

        reviewStatus.textContent = "Thank you for your rating! 💜";

        reviewName.value = "";

        showReviews();

    } catch (error) {

        reviewStatus.textContent = "Something went wrong.";

    }
});

showReviews();



