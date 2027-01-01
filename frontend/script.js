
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
const paperSubjectsByYear = {
    2026: [
        "Engineering Mathematics I-BAS103",
        "Engineering Physics-BAS101",
        "Engineering Chemistry-BAS202",
        "Engineering Chemistry-BAS102",
        "Soft Skills-BAS205",
        "Engineering Physics-BAS201",
        "Environment And Ecology-BAS104",
        "Environment And Ecology-BAS204",
        "Fundamentals Of Electrical Engineering-BEE101",
        "Fundamentals Of Electrical Engineering-BEE201",
        "Fundamentals Of Electronics Engineering-BEC101",
        "Fundamentals Of Electronics Engineering-BEC201",
        "Fundamentals Of Mechanical Engineering-BME101",
        "Fundamentals Of Mechanical Engineering-BME201",
        "Programming For Problem Solving-BCS101",
        "Programming For Problem Solving-BCS201",
        "Soft Skills-BAS105",
        "Engineering Mathematics II-BAS203"
    ],

    2025: [
        "Engineering Chemistry-BAS102",
        "Emerging Domain In Electronics Engineering-KEC101T",
        "Engineering Chemistry-KAS102T",
        "Engineering Mathematics 1-BAS103",
        "Engineering Mathematics 1-KAS103T",
        "Engineering Physics-BAS101",
        "Environment And Ecology-BAS104",
        "Fundamentals Of Electrical Engineering-BEE101",
        "Fundamentals Of Mechanical Engineering-BME101",
        "Physics-KAS101",
        "Programming For Problem Solving-BCS101",
        "Soft Skill 1-KNC101",
        "Soft Skills-BAS105"
    ],

    2024: [
        "Engineering Mathematics-BAS103",
        "Environment And Ecology-BAS104",
        "Fundamentals Of Mechanical Engineering-BME201",
        "Environment And Ecology-BAS204",
        "Engineering Mathematics 2",
        "Engineering Mathematics 2-KAS203T",
        "Engineering Mathematics 2-BAS203",
        "Engineering Chemistry-KAS202T",
        "Engineering Chemistry-BAS202",
        "Programming For Problem Solving-BCS101",
        "Fundamentals Of Electrical Engineering-BEE101",
        "Engineering Physics-BAS101"
    ],

    2023: [
        "Fundamentals of Electrical Engineering-BEE101",
        "Environment and Ecology-BAS104",
        "Engineering Physics-BAS201",
        "Engineering Physics-BAS101",
        "Engineering Mathematics 2-BAS203",
        "Engineering Mathematics 1-BAS103",
        "Engineering Chemistry-BAS102",
        "Fundamentals of Electrical Engineering-BEE201",
        "Fundamentals of Electronics Engineering-BEC101",
        "Fundamentals of Electronics Engineering-BEC201",
        "Fundamentals of Mechanical Engineering-BME101",
        "Engineering Chemistry-KAS202T",
        "Programming for Problem Solving-BCS101",
        "Engineering Chemistry-BAS202",
        "Programming for Problem Solving-BCS201",
        "Human Values Professional Ethics-AUC001",
        "Soft Skills-BAS105",
        "Fundamentals Of Mechanical Engineering-BME201",
        "Environment And Ecology-BAS204",
        "Engineering Mathematics 2-KAS203T",
        "Soft Skills-BAS205"
    ],

    2022: [
        "Emerging Technology for Engineering-KMC102",
        "Emerging Domain in Electronics Engineering-KEC101T",
        "Chemistry-KAS102",
        "Basic Electrical Engineering-KEE101T",
        "Engineering Mathematics-I-KAS103T",
        "Engineering Physics-KAS101T",
        "Fundamentals of Mechanical Engineering Mechatronics-KME101T",
        "Mathematics-I-KAS103",
        "Physics-KAS101",
        "Programming for Problem Solving-KCS101T",
        "Soft Skill-I-KNC101",
        "Engineering Chemistry-KAS102T",
        "Programming for Problem Solving-KCS101",
        "Basic Electrical Engineering-KEE101",
        "AI for Engineering-KMC101"
    ],

    2021: [
        "Soft Skills-I-KNC101",
        "Emerging Domain in Electronics Engineering-KEC101T",
        "Engineering Mathematics-I-KAS103T",
        "Engineering Physics-KAS101T",
        "Fundamentals of Mechanical Engineering Mechatronics-KME101T",
        "Programming for Problem Solving-KCS101T",
        "Basic of Electrical Engineering-KEE101T",
        "Artificial Intelligence for Engineers-KMC101",
        "Emerging Technology for Engineering-KMC102",
        "Engineering Chemistry-KAS102T"
    ],

    2020: [
        "Professional Communication-NAS104",
        "Physics-KAS101",
        "Mathematics I-NBC101",
        "Mathematics I-KAS103",
        "Environment and Ecology-NAS105",
        "Professional Communication-NAS204",
        "Professional Communication-RAS104",
        "Programming for Problem Solving-KCS101",
        "Remedial Biology-EBT102",
        "Remedial Biology I-KBT102",
        "Remedial Biology I-NBT101",
        "Remedial Biology I-RBT102",
        "Engineering Physics I-RAS101",
        "Engineering Physics I-NAS101",
        "Basic Mathematics I-KAG101",
        "Chemistry-KAS102",
        "Computer Programming-CS101",
        "Computer System and Programming in C-ECS101",
        "Computer System and Programming in C-NCS101",
        "Electronics Engineering-REC101",
        "Electronics Engineering-EEC101",
        "Electronics Engineering-NEC101",
        "Elementary Agriculture-RAG104",
        "Elementary Mathematics I-EBT101",
        "Elementary Mathematics I-KBT101",
        "Elementary Mathematics I-RBT103",
        "Computer System and Programming in C-RCS101",
        "Elements of Mechanical Engineering-RME101",
        "Basic Manufacturing Process-EME101",
        "Basic Electrical Engineering-REE101",
        "Engineering Physics I-EAS101",
        "Engineering Physics I-AS102",
        "Engineering Mechanics-EME102",
        "Engineering Maths I-EAG101",
        "Engineering Mathematics I-RAS103",
        "Engineering Mathematics I-RAG101",
        "Engineering Mathematics I-NAS103",
        "Engineering Mathematics I-NAG101",
        "Engineering Mathematics I-EAS103",
        "Engineering Mathematics I-AG101",
        "Engineering Chemistry-RAS102",
        "Engineering Chemistry-NAS102",
        "Basic Electrical Engineering-KEE101",
        "Basic Electrical Engineering-NEE101"
    ],

    2019: [
        "Mathematics 1-KAS103",
        "Physics-KAS101",
        "Professional Communication-RAS104",
        "Programming For Problem Solving-KCS101",
        "Engineering Physics 1-EAS101",
        "Environment And Ecology-EAS105",
        "Engineering Physics 1-RAS101",
        "Computer System And Programming In C-RCS101",
        "Basics Electronics-REC101",
        "Electrical Engineering-EEE101",
        "Engineering Chemistry-EAS102",
        "Electronics Engineering-EEC101",
        "Electronics Engineering-NEC101",
        "Engineering Mathematics 1-EAS103",
        "Elementary Mathematics 1-NBT101A",
        "Elements Of Mechanical Engineering-RME101",
        "Engineering Chemistry-RAS102",
        "Computer System And Programming In C-NCS101",
        "Computer Concepts And Programming In C-ECS101",
        "Chemistry-KAS102",
        "Engineering Physics 1-NAS101",
        "Engineering Mechanics-EME102",
        "Engineering Maths 1-RAS103",
        "Engineering Mathematics 1-NAS103",
        "Engineering Chemistry-NAS102",
        "Basic Electrical Engineering-KEE101",
        "Basic Electrical Engineering-NEE101",
        "Basic Electrical Engineering-REE101",
        "Basic Manufacturing Processes-NME101"
    ],

    2018: [
        "Professional Communication-RAS204",
        "Engineering Mathematics-RAG201",
        "Fundamentals of Computer Programming-RAG204",
        "Surveying And Levelling-RAG205",
        "Basic Electronics-REC101",
        "Basic Electronics-REC201",
        "Computer System and Programming In C-RCS101",
        "Database Management System And Data Mining And Warehousing-ECS019",
        "Elementary Mathematics II-RBT203",
        "Elements Of Mechanical Engineering-RME101",
        "Engineering Chemistry-RAS102",
        "Engineering Chemistry-RAG202",
        "Engineering Chemistry-RAS202",
        "Engineering Mathematics II-RAS203",
        "Engineering Mathematics-EAS103",
        "Engineering Physics I-RAS101",
        "Engineering Physics II-RAS201",
        "Mobile Computing-CSIT212",
        "Professional Communication-RAS104",
        "Remedial Biology II-RBT202",
        "Basic Electrical Engineering-REE101"
    ]
};

async function apiRequest(endpoint) {
    let response;

    try {
        response = await fetch(`${API_BASE_URL}${endpoint}`);
    } catch {
        throw new Error(
            "Unable to reach the server. Please check your internet connection."
        );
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
            "1st Semester",
            "2nd Semester",
            "3rd Semester",
            "4th Semester",
            "5th Semester",
            "6th Semester",
            "7th Semester",
            "8th Semester"
        ]);
    } else {
        showItems("Select Exam Year", [
            "2026",
            "2025",
            "2024",
            "2023",
            "2022",
            "2021",
            "2020",
            "2019",
            "2018"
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

        if (currentSection === "papers") {
            await loadSubjects();
        } else {
            await loadBranches();
        }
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
            ...new Set(
                data
                    .map(resource => resource.branch)
                    .filter(Boolean)
            )
        ];

        showItems("Select Branch", branches);
    } catch (error) {
        showMessage(error.message);
    }
}

async function loadSubjects() {
    try {
        // Previous Year Papers use predefined year-wise subjects.
        if (currentSection === "papers") {
            const subjects = paperSubjectsByYear[selectedYear] || [];
            showItems("Select Subject", subjects);
            return;
        }

        const data = await getFilteredResources();

        const subjects = [
            ...new Set(
                data
                    .map(resource => resource.subject)
                    .filter(Boolean)
            )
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
            ...new Set(
                data
                    .map(resource => resource.unit)
                    .filter(unit => unit !== null && unit !== undefined)
            )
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

        if (selectedYear !== null) {
            params.set("year", selectedYear);
        }
    }

    else if (currentSection === "notes") {
        basePath = "/notes/";

        if (selectedSemester !== null) {
            params.set("semester", selectedSemester);
        }

        if (selectedBranch) {
            params.set("branch", selectedBranch);
        }
    }

    else {
        basePath = "/expected-papers/";

        if (selectedYear !== null) {
            params.set("year", selectedYear);
        }

        if (selectedBranch) {
            params.set("branch", selectedBranch);
        }
    }

    const queryString = params.toString();

    const endpoint = queryString
        ? `${basePath}?${queryString}`
        : basePath;

    const data = await apiRequest(endpoint);

    return data.filter(resource => {
        if (!selectedSubject) return true;

        const subjectMatches =
            (resource.subject || "").toLowerCase() ===
            selectedSubject.toLowerCase();

        if (unit !== null) {
            return subjectMatches && resource.unit === unit;
        }

        return subjectMatches;
    });
}

async function loadResources(unit = null) {
    try {
        const data = await getFilteredResources(unit);
        currentResources = data;
        showPDFList(data);
    } catch (error) {
        showMessage(error.message);
    }
}

function normalizeSubject(value) {
    return (value || "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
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
        }

        else if (previous.heading === "Select Semester") {
            selectedSemester = null;
            selectedBranch = "";
            selectedSubject = "";
        }

        else if (previous.heading === "Select Branch") {
            selectedBranch = "";
            selectedSubject = "";
        }

        else if (previous.heading === "Select Subject") {
            selectedSubject = "";
        }

        showItems(previous.heading, previous.items);
    }

    else {
        content.classList.add("hidden");
        document.querySelector(".hero").classList.remove("hidden");
        document.querySelector(".sections").classList.remove("hidden");

        resetSelection();
    }
}

