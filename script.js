// 1. Sediakan data dummy (Array of Objects, minimal 10 data)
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

// Menangkap elemen HTML
const tableBody = document.getElementById("studentTableBody");
const searchInput = document.getElementById("searchInput");
const averageScoreDisplay = document.getElementById("averageScore");

// Fungsi untuk me-render data ke dalam tabel dan menghitung rata-rata
function renderTable(data) {
    // 2. Gunakan .map() untuk merender data siswa ke format baris tabel (<tr>)
    const tableRows = data.map((student, index) => {
        return `
            <tr>
                <td>${index + 1}</td>
                <td>${student.name}</td>
                <td>${student.class}</td>
                <td>${student.score}</td>
            </tr>
        `;
    }).join(''); // .join('') digunakan untuk menggabungkan array menjadi satu string HTML

    // Masukkan hasil mapping ke dalam tbody
    tableBody.innerHTML = tableRows;

    // Panggil fungsi untuk memperbarui rata-rata nilai
    updateAverage(data);
}

// Fungsi untuk menghitung dan menampilkan rata-rata nilai
function updateAverage(data) {
    // Jika data kosong (tidak ada hasil pencarian), set rata-rata ke 0
    if (data.length === 0) {
        averageScoreDisplay.textContent = "0.00";
        return;
    }

    // 3. Gunakan .reduce() untuk menghitung total nilai siswa yang sedang tampil
    const totalScore = data.reduce((accumulator, student) => {
        return accumulator + student.score;
    }, 0);

    // Hitung rata-rata
    const average = totalScore / data.length;

    // Tampilkan dengan format 2 angka di belakang koma
    averageScoreDisplay.textContent = average.toFixed(2);
}

// 4. Implementasikan event listener pada input pencarian menggunakan .filter()
searchInput.addEventListener("input", function(event) {
    const keyword = event.target.value.toLowerCase();

    // Filter data siswa berdasarkan nama yang mengandung kata kunci
    const filteredStudents = students.filter(student => {
        return student.name.toLowerCase().includes(keyword);
    });

    // Render ulang tabel dengan data yang sudah difilter
    renderTable(filteredStudents);
});

// Render tabel saat halaman pertama kali dimuat menggunakan seluruh data dummy
renderTable(students);