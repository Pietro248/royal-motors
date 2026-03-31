function mostrarToast(msg) {
    const toast = document.getElementById('toast');
    toast.innerText = msg;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value;

    const usuario = {
        email: email,
        nome: email.split('@')[0]
    };

    // SALVA LOGIN
    localStorage.setItem('royal_user', JSON.stringify(usuario));

    mostrarToast('Login realizado com sucesso 🚀');

    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1200);
});
