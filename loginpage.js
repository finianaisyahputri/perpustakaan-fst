/* Logika Interaksi Form Login Perpustakaan FST */
let currentRole = "mahasiswa";
const roleConfig = {
    mahasiswa: {
        label: "NIM / Email",
        placeholder: "Nomor Induk Mahasiswa atau email"
    },
    dosen: {
        label: "NIDN / Email Institusi",
        placeholder: "Nomor Induk Dosen Nasional atau email kampus"
    },
    pustakawan: {
        label: "ID Karyawan / Username",
        placeholder: "ID Pegawai atau username"
    }
};

// Fungsi memindahkan tab pil putih dan mengganti label input peran
function switchRole(role, index) {
    currentRole = role;
    const pill = document.getElementById('active-pill');
    pill.style.left = `calc(${index * 33.33}% + 4px)`;

    const btns = document.querySelectorAll('.role-btn');
    btns.forEach((btn, i) => {
        if(i === index) {
            btn.classList.add('text-primary');
            btn.classList.remove('text-on-surface-variant');
        } else {
            btn.classList.add('text-on-surface-variant');
            btn.classList.remove('text-primary');
        }
    });

    const config = roleConfig[role];
    document.getElementById('id-label').innerText = config.label;
    document.getElementById('identity').placeholder = config.placeholder;
    document.getElementById('identity').value = "";
}

// Fungsi animasi tombol submit loading
function handleLogin(event) {
    event.preventDefault();
    const btn = document.getElementById('submit-btn');
    const btnText = document.getElementById('btn-text');
    const spinner = document.getElementById('loading-spinner');

    btn.disabled = true;
    btnText.classList.add('hidden');
    spinner.classList.remove('hidden');

    setTimeout(() => {
        spinner.classList.add('hidden');
        btnText.classList.remove('hidden');
        btnText.innerText = "Berhasil! Mengalihkan...";
        btn.classList.remove('bg-secondary');
        btn.classList.add('bg-green-600');
        
        setTimeout(() => {

    if (currentRole === "pustakawan") {
        window.location.href = "adminberanda.html";
    } else {
        window.location.href = "berandapage.html";
    }

}, 1500);
    }, 2000);
}