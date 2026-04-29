document.getElementById('vipForm').addEventListener('submit', function(event) {
    // Impede o recarregamento da página
    event.preventDefault();

    // Captura o nome inserido
    const nome = document.getElementById('nome').value;

    // Esconde o formulário
    this.classList.add('hidden');

    // Mostra a mensagem de sucesso com o nome
    const successDiv = document.getElementById('successMessage');
    const userNameSpan = document.getElementById('userName');
    
    userNameSpan.textContent = nome;
    successDiv.classList.remove('hidden');

    console.log("Formulário enviado com sucesso!");
});
