/* =====================================
   NORTEPET - ENTREGA 8
   Validacao acessivel do formulario
   ===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const formulario = document.querySelector(
        'form[action="#"]'
    );

    if (!formulario) return;

    // Permite apresentar mensagens personalizadas
    formulario.noValidate = true;

    const ids = [
        "nome",
        "email",
        "telefone",
        "servico",
        "mensagem",
        "consentimento"
    ];

    const campos = ids.map(id =>
        document.getElementById(id)
    ).filter(Boolean);

    // Zona de mensagens acessivel
    const resultado = document.createElement("p");
    resultado.id = "resultado-formulario";
    resultado.setAttribute("role", "status");
    resultado.setAttribute("aria-live", "polite");
    formulario.appendChild(resultado);

    function obterErro(campo) {

        if (campo.validity.valueMissing) {
            return "Este campo e obrigatorio.";
        }

        if (campo.id === "nome" &&
            campo.value.trim().length < 2) {
            return "Introduza pelo menos 2 caracteres.";
        }

        if (campo.validity.typeMismatch) {
            return "Introduza um email valido.";
        }

        if (campo.id === "telefone" &&
            campo.value !== "" &&
            !/^[0-9]{9}$/.test(campo.value)) {
            return "O telefone deve ter 9 digitos.";
        }

        if (campo.id === "mensagem" &&
            campo.value.trim().length < 10) {
            return "A mensagem deve ter 10 caracteres.";
        }

        if (!campo.checkValidity()) {
            return "Verifique o valor introduzido.";
        }

        return "";
    }

    function validarCampo(campo) {

        const idErro = "erro-" + campo.id;
        let erro = document.getElementById(idErro);
        const mensagem = obterErro(campo);

        if (mensagem) {

            if (!erro) {
                erro = document.createElement("small");
                erro.id = idErro;
                erro.className = "erro-formulario";
                campo.insertAdjacentElement(
                    "afterend", erro
                );
            }

            erro.textContent = mensagem;
            campo.setAttribute("aria-invalid", "true");
            campo.setAttribute("aria-describedby", idErro);

            return false;
        }

        if (erro) erro.remove();

        campo.removeAttribute("aria-invalid");
        campo.removeAttribute("aria-describedby");

        return true;
    }

    // Validacao ao enviar
    formulario.addEventListener("submit", (evento) => {

        evento.preventDefault();

        let primeiroErro = null;

        campos.forEach(campo => {
            if (!validarCampo(campo) && !primeiroErro) {
                primeiroErro = campo;
            }
        });

        if (primeiroErro) {
            resultado.textContent =
                "Existem campos por corrigir.";
            primeiroErro.focus();
        } else {
            resultado.textContent =
                "Formulario valido! Esta demonstracao " +
                "nao envia dados.";
        }
    });

    // Atualizacao dos erros
    campos.forEach(campo => {
        campo.addEventListener("input", () => {
            if (campo.hasAttribute("aria-invalid")) {
                validarCampo(campo);
            }
        });

        campo.addEventListener("change", () => {
            if (campo.hasAttribute("aria-invalid")) {
                validarCampo(campo);
            }
        });
    });

    // Limpar mensagens ao repor formulario
    formulario.addEventListener("reset", () => {
        document.querySelectorAll(
            ".erro-formulario"
        ).forEach(erro => erro.remove());

        campos.forEach(campo => {
            campo.removeAttribute("aria-invalid");
            campo.removeAttribute("aria-describedby");
        });

        resultado.textContent = "";
    });

});

/* =====================================
   E8 - Filtros interativos dos servicos
   ===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const botoes = document.querySelectorAll(
        "[data-filtro]"
    );

    const servicos = document.querySelectorAll(
        "[data-categoria]"
    );

    const resultado = document.getElementById(
        "resultado-filtro"
    );

    // Executar apenas na pagina Servicos
    if (!botoes.length || !servicos.length || !resultado) {
        return;
    }

    function filtrarServicos(categoria) {

        let total = 0;

        servicos.forEach(servico => {

            const mostrar = categoria === "todos" ||
                servico.dataset.categoria === categoria;

            servico.hidden = !mostrar;

            if (mostrar) {
                total++;
            }
        });

        // Atualizar o estado dos botoes
        botoes.forEach(botao => {

            const ativo =
                botao.dataset.filtro === categoria;

            botao.setAttribute(
                "aria-pressed",
                String(ativo)
            );

            botao.classList.toggle(
                "btn-success", ativo
            );

            botao.classList.toggle(
                "btn-outline-success", !ativo
            );
        });

        // Mensagem acessivel de resultados
        resultado.textContent =
            "A mostrar " + total +
            (total === 1 ? " serviço." : " serviços.");
    }

    // Associar eventos aos botoes
    botoes.forEach(botao => {
        botao.addEventListener("click", () => {
            filtrarServicos(botao.dataset.filtro);
        });
    });

    // Mostrar todos inicialmente
    filtrarServicos("todos");

});

/* =====================================
   E8 - Alternador de alto contraste
   ===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const botao = document.getElementById(
        "alternar-contraste"
    );

    if (!botao) return;

    let ativo = false;

    function atualizarContraste() {

        document.body.classList.toggle(
            "alto-contraste", ativo
        );

        botao.setAttribute(
            "aria-pressed", String(ativo)
        );

        botao.textContent = ativo
            ? "Desativar alto contraste"
            : "Ativar alto contraste";
    }

    botao.addEventListener("click", () => {
        ativo = !ativo;
        atualizarContraste();
    });

    atualizarContraste();

});
