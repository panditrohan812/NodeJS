
const API_URL = "/api/students";

const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const formCard = document.getElementById("formCard");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const message = document.getElementById("message");

const searchInput = document.getElementById("searchInput");
const pagination = document.getElementById("pagination");
const recordInfo = document.getElementById("recordInfo");

let students = [];
let currentPage = 1;
let recordsPerPage = 5;
let sortField = "id";
let sortDirection = 1;

function showMessage(text, type = "success") {
    message.textContent = text;
    message.className = `alert alert-${type} mb-3`;

    setTimeout(() => {
        message.textContent = "";
        message.className = "";
    }, 3000);
}


// Load All Students - READ API
async function loadStudents() {
    try {
        studentTable.innerHTML = `
            <tr>
                <td colspan="5" class="text-center">Loading...</td>
            </tr>
        `;

        const response = await fetch(API_URL);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to load students");
        }

        students = result.data || [];
        displayStudents();

    } catch (error) {
        studentTable.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-danger"></td>
            </tr>
        `;

        studentTable.querySelector("td").textContent = error.message;
    }
}

function displayStudents() {

    const searchValue = searchInput.value.toLowerCase();

    // Search Function
    let filteredStudents = students.filter(student => {

        return (
            student.name.toLowerCase().includes(searchValue) ||
            student.email.toLowerCase().includes(searchValue) ||
            student.course.toLowerCase().includes(searchValue)
        );

    });

    // Sorting Function
    filteredStudents.sort((a, b) => {

        let valueA;
        let valueB;

        if (sortField === "id") {
            valueA = String(a._id);
            valueB = String(b._id);
        } else {
            valueA = String(a[sortField] || "").toLowerCase();
            valueB = String(b[sortField] || "").toLowerCase();
        }

        return valueA.localeCompare(valueB, undefined, {
            numeric: true
        }) * sortDirection;

    });

    // Pagination
    const totalRecords = filteredStudents.length;
    const totalPages = Math.ceil(totalRecords / recordsPerPage);

    if (totalPages > 0 && currentPage > totalPages) {
        currentPage = totalPages;
    }

    const startIndex = (currentPage - 1) * recordsPerPage;

    const pageStudents = filteredStudents.slice(
        startIndex,
        startIndex + recordsPerPage
    );

    studentTable.innerHTML = "";

    // No Data Found
    if (pageStudents.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.className = "text-center text-muted";
        cell.textContent = "No Students Found";

        row.appendChild(cell);
        studentTable.appendChild(row);

    }

    // Create Table Rows
    pageStudents.forEach((student, index) => {

        const row = document.createElement("tr");

        const values = [
            startIndex + index + 1,
            student.name,
            student.email,
            student.course
        ];

        values.forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        const editBtn = document.createElement("button");
        editBtn.className = "btn btn-sm btn-warning action-btn";
        editBtn.innerHTML = '<i class="bi bi-pencil"></i> Edit';
        editBtn.dataset.action = "edit";
        editBtn.dataset.id = student._id;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn btn-sm btn-danger action-btn";
        deleteBtn.innerHTML = '<i class="bi bi-trash"></i> Delete';
        deleteBtn.dataset.action = "delete";
        deleteBtn.dataset.id = student._id;

        actionCell.append(editBtn, deleteBtn);
        row.appendChild(actionCell);

        studentTable.appendChild(row);

    });

    recordInfo.textContent =
        totalRecords === 0
            ? "Showing 0 records"
            : `Showing ${startIndex + 1} to ${Math.min(
                startIndex + recordsPerPage,
                totalRecords
            )} of ${totalRecords} records`;

    createPagination(totalPages);
}

function createPagination(totalPages) {

    pagination.innerHTML = "";

    function addPage(label, page, disabled, active = false) {

        const li = document.createElement("li");
        li.className = `page-item ${disabled ? "disabled" : ""} ${active ? "active" : ""}`;

        const button = document.createElement("button");
        button.className = "page-link";
        button.textContent = label;
        button.disabled = disabled;

        button.addEventListener("click", () => {
            currentPage = page;
            displayStudents();
        });

        li.appendChild(button);
        pagination.appendChild(li);
    }

    if (totalPages === 0) return;

    addPage("Previous", currentPage - 1, currentPage === 1);

    for (let i = 1; i <= totalPages; i++) {
        addPage(String(i), i, false, currentPage === i);
    }

    addPage("Next", currentPage + 1, currentPage === totalPages);
}

studentForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const id = document.getElementById("studentId").value;

    const studentData = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        course: document.getElementById("course").value.trim()
    };

    if (!studentData.name || !studentData.email || !studentData.course) {
        showMessage("Please fill all fields", "warning");
        return;
    }

    const url = id
        ? `${API_URL}/${encodeURIComponent(id)}`
        : API_URL;

    const method = id ? "PUT" : "POST";

    submitBtn.disabled = true;

    try {

        const response = await fetch(url, {

            method: method,

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(studentData)

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Operation Failed");
        }

        showMessage(result.message || "Operation Successful");

        resetForm();
        formCard.style.display = "none";

        await loadStudents();

    } catch (error) {

        showMessage(error.message, "danger");

    } finally {
        submitBtn.disabled = false;
    }

});

function editStudent(id) {

    const student = students.find(
        s => s._id === id
    );

    if (!student) return;

    document.getElementById("studentId").value = student._id;
    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("course").value = student.course;

    formTitle.textContent = "Update Student";
    submitBtn.textContent = "Update Student";

    formCard.style.display = "block";

    formCard.scrollIntoView({
        behavior: "smooth"
    });

}

async function deleteStudent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {

        const response = await fetch(
            `${API_URL}/${encodeURIComponent(id)}`,
            {
                method: "DELETE"
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Delete Failed");
        }

        showMessage(result.message || "Student Deleted Successfully");

        await loadStudents();

    } catch (error) {

        showMessage(error.message, "danger");

    }

}

studentTable.addEventListener("click", (e) => {

    const button = e.target.closest("button[data-action]");

    if (!button) return;

    const id = button.dataset.id;

    if (button.dataset.action === "edit") {
        editStudent(id);
    }

    if (button.dataset.action === "delete") {
        deleteStudent(id);
    }

});

searchInput.addEventListener("input", () => {

    currentPage = 1;
    displayStudents();

});

document.querySelectorAll(".sort-btn").forEach(button => {

    button.addEventListener("click", () => {

        const field = button.dataset.sort;

        if (sortField === field) {
            sortDirection *= -1;
        } else {
            sortField = field;
            sortDirection = 1;
        }

        currentPage = 1;
        displayStudents();

    });

});


function resetForm() {

    studentForm.reset();

    document.getElementById("studentId").value = "";

    formTitle.textContent = "Add New Student";
    submitBtn.innerHTML = '<i class="bi bi-save"></i> Save Student';

}



document.getElementById("addNewBtn").addEventListener("click", () => {

    resetForm();

    formCard.style.display = "block";

    formCard.scrollIntoView({
        behavior: "smooth"
    });

});



document.getElementById("cancelBtn").addEventListener("click", () => {

    resetForm();
    formCard.style.display = "none";

});



loadStudents();
