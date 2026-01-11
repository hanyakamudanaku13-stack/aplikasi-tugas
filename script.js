function addTask() {
    const input = document.getElementById('taskInput');
    const taskText = input.value;

    // Validasi agar input tidak kosong
    if (taskText === '') {
        alert("Silakan isi tugas terlebih dahulu!");
        return;
    }

    const ul = document.getElementById('taskList');
    const li = document.createElement('li');

    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn" onclick="removeTask(this)">Hapus</button>
    `;

    ul.appendChild(li);
    input.value = ''; // Kosongkan input setelah menambah
}

function removeTask(button) {
    const li = button.parentElement;
    li.remove();
}