
const usuarios = {
  "admin": "1234",
  "joao": "abcd",
  "maria": "senha"
};

function validarLogin() {
  const usuario = document.getElementById("username").value.trim();
  const senha = document.getElementById("password").value;
  const erro = document.getElementById("erro");

  if (usuarios[usuario] && usuarios[usuario] === senha) {
    window.location.href = "index.html";
  } else {
    erro.style.display = "block";
  }
}
