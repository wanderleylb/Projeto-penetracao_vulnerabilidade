function testarVulnerabilidade(){

 let entrada = document.getElementById("campoEntrada").ariaValueMax;

 let resultado = document.getElementById("resultado");

 if (entrada === ""){
     resultado.innerHTML = "<p>Digite algo para testar</p>";

 }

 let texto = entrada.toLocaleLowerCase();

  if (texto.includes("'") || texto.includes("--") || texto.includes("union select")){
       resultado.innerHTML =
       "<h3> SQL Injection (SQLi)</h3>" +
       "<p>Detectamos caracteres usados para tentar manipular um banco de dados</p>" +
       "<p><b>Como evitar:</b> Usar consultas parametrizadas.</p>";
     return;

  }

  if (texto.includes("<script>") || texto.includes("onerror=") || texto.includes("javascript")){
     resultado.innerHTML = 
     "<h3>Cross-Site Scripting (XSS)</h3>" +
     "<p>Detectamos tentativa de injetar código na página.</p>"
     "<p><b>Como evitar:</b>Validar o caminho dos arquivos no servidor.</p>";
     return;

  }

  if (texto.includes("../")){
    resultado.innerHTML =
        "<h3>Path Traversal</h3>" + 
        "<p>Detectamos tentativa de acessar pastas fora do caminho permitido.</p>" +
        "<p><b>Como evitar:</b> Validar o caminho dos arquivos no servidor/<p>";
        return;

  }

  resultado.innerHTML = 
  "<h3> Sem padrão de ataque detectado</h3>" + 
   "<p>A entrada não apresentou os sinais básico testados aqui.</p>";
}