
form.addEventListener("submit", function(e){

e.preventDefault()

let nome = document.getElementById("nome").value
let email = document.getElementById("email").value
let senha = document.getElementById("senha").value

if(nome === "" || email === "" || senha === ""){

msg.innerHTML = "Preencha todos os campos"

} else {

msg.innerHTML = "Cadastro realizado!"

setTimeout(function(){
window.location.href = "index.html"
}, 1000)

}

})