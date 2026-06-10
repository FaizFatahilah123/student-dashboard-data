// 1. Definisikan Interface untuk struktur data siswa
interface StudentType {
    name: string;
    class: string;
    score: number;
}

// 2. Terapkan typing pada mock data
const students: StudentType[] = [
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
const tableBody = document.getElementById("studentTableBody") as HTMLTableSectionElement;
const searchInput = document.getElementById("searchInput") as HTMLInputElement;
const averageScoreDisplay = document.getElementById("averageScore") as HTMLSpanElement;

// 4. Typing pada parameter dan return function
function renderTable(data: StudentType[]): void {
    const tableRows: string = data.map((student: StudentType, index: number) => {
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

function updateAverage(data: StudentType[]): void {
    if (data.length === 0) {
        averageScoreDisplay.textContent = "0.00";
        return;
    }

    const totalScore: number = data.reduce((acc: number, curr: StudentType) => {
        return acc + curr.score;
    }, 0);

    const average: number = totalScore / data.length;
    averageScoreDisplay.textContent = average.toFixed(2);
}

// 5. Event Listener dengan typing
searchInput.addEventListener("input", (event: Event) => {
    const target = event.target as HTMLInputElement;
    const keyword: string = target.value.toLowerCase();

    const filteredStudents: StudentType[] = students.filter((student: StudentType) => {
        return student.name.toLowerCase().includes(keyword);
    });

    renderTable(filteredStudents);
});

// Jalankan awal
renderTable(students);