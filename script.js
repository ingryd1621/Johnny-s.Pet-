const formElemento = document.querySelector("form");
const inputsElementos = document.querySelectorAll("input");
const textAreaElemento = document.querySelector("textarea");

formElemento.addEventListener("submit", function (event) {
  event.preventDefault();

  let valores = [];
  let camposVazios = false;

  inputsElementos.forEach(function (input) {
    if (input.value.trim() === "") {
      camposVazios = true;
    }
    valores.push(input.value);
  });

  if (textAreaElemento.value.trim() === "") {
    camposVazios = true;
  }

  valores.push(textAreaElemento.value);

  if (camposVazios) {
    alert("Por favor, preencha todos os campos!");
    return;
  }

  console.log("dados do formulário", valores);

  alert("Mensagem enviada com sucesso!");

  formElemento.reset();
});

document.getElementById("ano").textContent = new Date().getFullYear();

