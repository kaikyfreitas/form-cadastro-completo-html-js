const form = document.getElementById('form');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const passwordConfirmation = document.getElementById('password-confirmation');

// Adiciona um evento 'submit' ao formulário
form.addEventListener('submit', (e) => {
    // Previne o comportamento padrão de submissão do formulário
    e.preventDefault();

    // Executa a validação
    checkInputs();
});

function checkInputs() {
    const usernameValue = username.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();
    const passwordConfirmationValue = passwordConfirmation.value.trim();

    // Validação do nome de usuário
    if (usernameValue === '') {
        setErrorFor(username, 'Nome de usuário não pode estar em branco');
    } else {
        setSuccessFor(username);
    }

    // Validação do email
    if (emailValue === '') {
        setErrorFor(email, 'Email não pode estar em branco');
    } else if (!isEmail(emailValue)) {
        setErrorFor(email, 'Email não é válido');
    } else {
        setSuccessFor(email);
    }

    // Validação da senha
    if (passwordValue === '') {
        setErrorFor(password, 'Senha não pode estar em branco');
    } else if (passwordValue.length < 6) {
        setErrorFor(password, 'Senha precisa ter no mínimo 6 caracteres');
    } else {
        setSuccessFor(password);
    }

    // Validação da confirmação de senha
    if (passwordConfirmationValue === '') {
        setErrorFor(passwordConfirmation, 'Confirmação de senha não pode estar em branco');
    } else if (passwordValue !== passwordConfirmationValue) {
        setErrorFor(passwordConfirmation, 'As senhas não coincidem');
    } else {
        setSuccessFor(passwordConfirmation);
    }
}

function setErrorFor(input, message) {
    const formControl = input.parentElement; // .form-control
    const small = formControl.querySelector('small');

    // Adiciona a mensagem de erro
    small.innerText = message;

    // Adiciona a classe de erro
    formControl.className = 'form-control error';
}

function setSuccessFor(input) {
    const formControl = input.parentElement; // .form-control

    // Adiciona a classe de sucesso
    formControl.className = 'form-control success';
}

function isEmail(email) {
    // Regex para validação de email
    return /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(email);
}