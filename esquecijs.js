function handleForgotSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    document.getElementById('sentToEmail').textContent = email;
    document.getElementById('requestState').style.display = 'none';
    document.getElementById('successState').style.display = 'block';
}

function resendEmail() {
    const note = document.querySelector('.resend-note');
    note.innerHTML = 'E-mail reenviado ✓';
    note.style.color = '#FFC93C';
}