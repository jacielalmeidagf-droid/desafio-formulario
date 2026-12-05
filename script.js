const formulario = document.getElementById('formulario');

function validarEmail(campo) {
    if (!campo.value) {
        return 'Informe seu e-mail.';
    }

    if (campo.validity.typeMismatch || !/^[^@]+@[^@]+\.[^@]+$/.test(campo.value)) {
        return 'Informe um e-mail no formato nome@exemplo.com.';
    }

    return '';
}

function validarTelefone(campo) {
    const telefone = campo.value.trim();

    if (!telefone) {
        return 'Informe seu telefone com DDD.';
    }

    if (!/^(?:\(\d{2}\)|\d{2}) ?\d{4,5}-?\d{4}$/.test(telefone)) {
        return 'Informe o DDD e o número, com 10 ou 11 dígitos no total e sem letras.';
    }

    return '';
}

function exibirErro(campo, mensagem) {
    const erro = document.getElementById(`erro-${campo.id}`);
    erro.textContent = mensagem;
    campo.classList.toggle('invalido', Boolean(mensagem));

    if (mensagem) {
        campo.setAttribute('aria-invalid', 'true');
    } else {
        campo.removeAttribute('aria-invalid');
    }
}

const validacoes = {
    email: validarEmail,
    telefone: validarTelefone,
};

for (const [id, validar] of Object.entries(validacoes)) {
    const campo = document.getElementById(id);

    campo.addEventListener('blur', () => {
        exibirErro(campo, validar(campo));
    });

    campo.addEventListener('input', () => {
        if (campo.hasAttribute('aria-invalid')) {
            exibirErro(campo, validar(campo));
        }
    });
}

formulario.addEventListener('reset', () => {
    for (const id of Object.keys(validacoes)) {
        exibirErro(document.getElementById(id), '');
    }
});
