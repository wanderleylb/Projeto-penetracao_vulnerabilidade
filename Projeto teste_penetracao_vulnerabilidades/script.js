// Função executada quando o aluno clica no botão "Testar"
function testarVulnerabilidade() {

    // Pega o que foi digitado dentro do campo de texto
    let entrada = document.getElementById("campoEntrada").value;

    // Pega a caixa onde o resultado vai aparecer na tela
    let resultado = document.getElementById("resultado");

    // Se o aluno clicar sem digitar nada, avisa e para a função
    if (entrada === "") {
        resultado.innerHTML = "<p>Digite algo para testar.</p>";
        return;
    }

    // Transforma tudo em letra minúscula para facilitar a comparação
    // (assim "OR" e "or" são tratados do mesmo jeito)
    let texto = entrada.toLowerCase();

    // Verifica sinais comuns de SQL Injection (tentativa de alterar consulta no banco)
    if (texto.includes("'") || texto.includes("--") || texto.includes("union select")) {
        resultado.innerHTML =
            "<h3>🔴 SQL Injection (SQLi)</h3>" +
            "<p>Detectamos caracteres usados para tentar manipular um banco de dados.</p>" +
            "<p><b>Como evitar:</b> Usar consultas parametrizadas.</p>";
        return;
    }

    // Verifica sinais comuns de XSS (tentativa de rodar código na tela do usuário)
    if (texto.includes("<script>") || texto.includes("onerror=") || texto.includes("javascript:")) {
        resultado.innerHTML =
            "<h3>🟠 Cross-Site Scripting (XSS)</h3>" +
            "<p>Detectamos tentativa de injetar código na página.</p>" +
            "<p><b>Como evitar:</b> Validar e escapar o que o usuário digita.</p>";
        return;
    }

    // Verifica tentativa de subir pastas no servidor (Path Traversal)
    if (texto.includes("../")) {
        resultado.innerHTML =
            "<h3>🟡 Path Traversal</h3>" +
            "<p>Detectamos tentativa de acessar pastas fora do caminho permitido.</p>" +
            "<p><b>Como evitar:</b> Validar o caminho dos arquivos no servidor.</p>";
        return;
    }

    // Se nenhum padrão suspeito apareceu, considera a entrada segura no teste
    resultado.innerHTML =
        "<h3>🟢 Sem padrão de ataque detectado</h3>" +
        "<p>A entrada não apresentou os sinais básicos testados aqui.</p>";
}