
const API_BASE_URL = "https://aktucampusnotes.onrender.com";

const content = document.getElementById("content-section");
const container = document.getElementById("items-container");
const title = document.getElementById("section-title");

let currentSection = "";
let navigationHistory = [];

let selectedYear = null;
let selectedSemester = null;
let selectedBranch = "";
let selectedSubject = "";

let currentResources = [];

async function apiRequest(endpoint) {
    let response;

    try {
        response = await fetch(`${API_BASE_URL}${endpoint}`);
    } catch {
        throw new Error("Unable to reach the server. Please make sure the backend is running.");
    }

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    return response.json();
}

function resetSelection() {
    selectedYear = null;
    selectedSemester = null;
    selectedBranch = "";
    selectedSubject = "";
    currentResources = [];
}

function openSection(section) {
    currentSection = section;
    navigationHistory = [];
    resetSelection();

    document.querySelector(".hero").classList.add("hidden");
    document.querySelector(".sections").classList.add("hidden");
    content.classList.remove("hidden");

    if (section === "notes") {
        showItems("Select Semester", [
            "1st Semester", "2nd Semester",
            "3rd Semester", "4th Semester",
            "5th Semester", "6th Semester",
            "7th Semester", "8th Semester"
        ]);
    } else {
        showItems("Select Exam Year", [
            "2026", "2025", "2024", "2023"
        ]);
    }
}

function showItems(heading, items) {
    title.textContent = heading;
    container.innerHTML = "";

    if (!items.length) {
        showMessage("No resources available yet.");
        return;
    }

    items.forEach(item => {
        const row = document.createElement("div");
        row.className = "item-row";

        const name = document.createElement("strong");
        name.textContent = item;

        const arrow = document.createElement("span");
        arrow.textContent = "›";

        row.append(name, arrow);

        row.addEventListener("click", () => {
            navigationHistory.push({
                heading,
                items: [...items]
            });

            selectItem(item);
        });

        container.appendChild(row);
    });
}

async function selectItem(item) {
    const heading = title.textContent;

    if (heading === "Select Exam Year") {
        selectedYear = Number(item);
        await loadBranches();
    }

    else if (heading === "Select Semester") {
        selectedSemester = Number(item.match(/\d+/)[0]);
        await loadBranches();
    }

    else if (heading === "Select Branch") {
        selectedBranch = item;
        await loadSubjects();
    }

    else if (heading === "Select Subject") {
        selectedSubject = item;

        if (currentSection === "notes") {
            await loadUnits();
        } else {
            await loadResources();
        }
    }

    else if (heading === "Select Unit") {
        await loadResources(Number(item.match(/\d+/)[0]));
    }
}

async function loadBranches() {
    try {
        const data = await getFilteredResources();

        const branches = [
            ...new Set(data.map(resource => resource.branch))
        ];

        showItems("Select Branch", branches);
    } catch (error) {
        showMessage(error.message);
    }
}

async function loadSubjects() {
    try {
        const data = await getFilteredResources();

        const subjects = [
            ...new Set(data.map(resource => resource.subject))
        ];

        showItems("Select Subject", subjects);
    } catch (error) {
        showMessage(error.message);
    }
}

async function loadUnits() {
    try {
        const data = await getFilteredResources();

        const units = [
            ...new Set(data.map(resource => resource.unit))
        ].sort((a, b) => a - b);

        showItems(
            "Select Unit",
            units.map(unit => `Unit ${unit}`)
        );
    } catch (error) {
        showMessage(error.message);
    }
}

async function getFilteredResources(unit = null) {
    const params = new URLSearchParams();
    let basePath = "";

    if (currentSection === "papers") {
        basePath = "/papers/";
        if (selectedYear !== null) params.set("year", selectedYear);
        if (selectedBranch) params.set("branch", selectedBranch);
    }

    else if (currentSection === "notes") {
        basePath = "/notes/";
        if (selectedSemester !== null) params.set("semester", selectedSemester);
        if (selectedBranch) params.set("branch", selectedBranch);
    }

    else {
        basePath = "/expected-papers/";
        if (selectedYear !== null) params.set("year", selectedYear);
        if (selectedBranch) params.set("branch", selectedBranch);
    }

    const queryString = params.toString();
    const endpoint = queryString ? `${basePath}?${queryString}` : basePath;
    const data = await apiRequest(endpoint);

    return data.filter(resource => {
        if (!selectedSubject) return true;

        const subjectMatches =
            (resource.subject || "").toLowerCase() === selectedSubject.toLowerCase();

        if (unit !== null) {
            return subjectMatches && resource.unit === unit;
        }

        return subjectMatches;
    });
}

async function loadResources(unit = null) {
    try {
        const data = await getFilteredResources(unit);
        showPDFList(data);
    } catch (error) {
        showMessage(error.message);
    }
}

function showPDFList(resources) {
    container.innerHTML = "";

    if (!resources.length) {
        showMessage("No PDF uploaded yet.");
        return;
    }

    resources.forEach(resource => {
        const row = document.createElement("div");
        row.className = "item-row";

        const name = document.createElement("strong");
        name.textContent = resource.title;

        const link = document.createElement("a");

        let endpoint = "";

        if (currentSection === "papers") {
            endpoint = `/papers/${resource.id}/download`;
        } else if (currentSection === "notes") {
            endpoint = `/notes/${resource.id}/download`;
        } else {
            endpoint = `/expected-papers/${resource.id}/download`;
        }

        link.href = `${API_BASE_URL}${endpoint}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View PDF";

        row.append(name, link);
        container.appendChild(row);
    });
}

function showMessage(message) {
    container.innerHTML = "";

    const text = document.createElement("p");
    text.textContent = message;

    container.appendChild(text);
}

function goBack() {
    if (navigationHistory.length > 0) {
        const previous = navigationHistory.pop();

        if (previous.heading === "Select Exam Year") {
            selectedYear = null;
            selectedBranch = "";
            selectedSubject = "";
        } else if (previous.heading === "Select Semester") {
            selectedSemester = null;
            selectedBranch = "";
            selectedSubject = "";
        } else if (previous.heading === "Select Branch") {
            selectedBranch = "";
            selectedSubject = "";
        } else if (previous.heading === "Select Subject") {
            selectedSubject = "";
        }

        showItems(previous.heading, previous.items);
    } else {
        content.classList.add("hidden");
        document.querySelector(".hero").classList.remove("hidden");
        document.querySelector(".sections").classList.remove("hidden");
        resetSelection();
    }
}
