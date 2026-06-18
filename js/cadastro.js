const form =
document.getElementById("formCadastro");

form.addEventListener("submit",(e)=>{

e.preventDefault();

const nome =
document.getElementById("nome").value;

localStorage.setItem(
"usuario",
nome
);

document.getElementById("resultado")
.innerHTML =
"✅ Cadastro realizado com sucesso";

});