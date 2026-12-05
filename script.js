const formulario = document.getElementById('formulario');

function validarNascimento(campo) {
    if (campo.validity.badInput) {
        return 'Informe uma data de nascimento válida.';
    }

    if (!campo.value) {
        return 'Informe sua data de nascimento.';
    }

    const hoje = new Date();
    const limite = Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());

    if (campo.valueAsNumber > limite) {
        return 'A data de nascimento não pode estar no futuro.';
    }

    return '';
}

function calcularDigitoCPF(digitos) {
    const soma = digitos.reduce((total, digito, indice) => {
        return total + digito * (digitos.length + 1 - indice);
    }, 0);
    const resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
}

function validarCPF(campo) {
    const cpf = campo.value.trim();

    if (!cpf) {
        return 'Informe seu CPF.';
    }

    if (!/^(?:\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/.test(cpf)) {
        return 'Informe um CPF com 11 dígitos, com ou sem pontuação.';
    }

    const numeros = cpf.replace(/[.-]/g, '');
    const digitos = Array.from(numeros, Number);
    const repetido = /^(\d)\1{10}$/.test(numeros);
    const primeiro = calcularDigitoCPF(digitos.slice(0, 9));
    const segundo = calcularDigitoCPF(digitos.slice(0, 10));

    if (repetido || primeiro !== digitos[9] || segundo !== digitos[10]) {
        return 'Informe um CPF com dígitos verificadores válidos.';
    }

    return '';
}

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
    nascimento: validarNascimento,
    cpf: validarCPF,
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
