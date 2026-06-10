"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 2. Terapkan typing pada mock data
const students = [
    { name: "Andi Saputra", class: "10A", score: 85 },
    { name: "Budi Santoso", class: "10B", score: 78 },
    { name: "Citra Kirana", class: "10A", score: 92 },
    { name: "Dewi Lestari", class: "11C", score: 88 },
    { name: "Eko Prasetyo", class: "10B", score: 65 },
    { name: "Fina Amanda", class: "12A", score: 95 },
    { name: "Gilang Ramadhan", class: "11B", score: 72 },
    { name: "Hana Pertiwi", class: "12C", score: 81 },
    { name: "Indra Wijaya", class: "10A", score: 90 },
    { name: "Joko Anwar", class: "11A", score: 76 }
];
// 3. Terapkan typing pada elemen DOM (Gunakan 'as' assertion agar tidak null)
const tableBody = document.getElementById("studentTableBody");
const searchInput = document.getElementById("searchInput");
const averageScoreDisplay = document.getElementById("averageScore");
// 4. Typing pada parameter dan return function
function renderTable(data) {
    const tableRows = data.map((student, index) => {
        return `
            <tr>
                <td>${index + 1}</td>
                <td>${student.name}</td>
                <td>${student.class}</td>
                <td>${student.score}</td>
            </tr>
        `;
    }).join('');
    tableBody.innerHTML = tableRows;
    updateAverage(data);
}
function updateAverage(data) {
    if (data.length === 0) {
        averageScoreDisplay.textContent = "0.00";
        return;
    }
    const totalScore = data.reduce((acc, curr) => {
        return acc + curr.score;
    }, 0);
    const average = totalScore / data.length;
    averageScoreDisplay.textContent = average.toFixed(2);
}
// 5. Event Listener dengan typing
searchInput.addEventListener("input", (event) => {
    const target = event.target;
    const keyword = target.value.toLowerCase();
    const filteredStudents = students.filter((student) => {
        return student.name.toLowerCase().includes(keyword);
    });
    renderTable(filteredStudents);
});
// Jalankan awal
renderTable(students);
//# sourceMappingURL=script.js.map