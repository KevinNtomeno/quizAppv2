
function tocarAudio(){

}


function mostrarPopup(){
    const telaInicial = document.querySelector("#telaInicial");
    telaInicial.textContent = "";

    telaInicial.innerHTML = `<h1>Quiz App V2</h1>
                             <p>Seja o top 1 </p>
                            <input type="text" id="Username" placeholder="Digite o seu Nome">
                            <br>
                            <button onclick="guardarDados()">Começar!</button>`;


}


function mostrarMensagem(mensagem){

}

function guardarDados(){
    const Username = document.querySelector("#Username").value;

    if(Username == ""){
        alert("Insira Bem os dados")
    }else{
    localStorage.setItem("username", Username)
    console.log(Username);
    window.location.href = "../quizApp.html"        
    }

}