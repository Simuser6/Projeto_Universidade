// JavaScript do Frontend - Aula 3

// 1. Função para listar clientes (GET)
async function listarClientes() {
  try {
    const response = await fetch("/api/clientes");
    const clientes = await response.json();

    document.getElementById("resultado-get").textContent = JSON.stringify(
      clientes,
      null,
      2
    );
  } catch (error) {
    document.getElementById("resultado-get").textContent =
      "Erro: " + error.message;
  }
}

// 2. Função para criar cliente (POST)
async function criarCliente() {
  const nome = document.getElementById("nome-post").value;

  if (!nome) {
    alert("Digite um nome!");
    return;
  }

  try {
    const response = await fetch("/api/clientes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nome_cliente: nome }),
    });

    const resultado = await response.json();

    document.getElementById("resultado-post").textContent = JSON.stringify(
      resultado,
      null,
      2
    );

    // Limpar campo
    document.getElementById("nome-post").value = "";
  } catch (error) {
    document.getElementById("resultado-post").textContent =
      "Erro: " + error.message;
  }
}

// 3. Função para atualizar cliente (PUT)
async function atualizarCliente() {
  const id = document.getElementById("id-put").value;
  const nome = document.getElementById("nome-put").value;

  if (!id || !nome) {
    alert("Digite ID e nome!");
    return;
  }

  try {
    const response = await fetch(`/api/clientes/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nome_cliente: nome }),
    });

    const resultado = await response.json();

    document.getElementById("resultado-put").textContent = JSON.stringify(
      resultado,
      null,
      2
    );
    document.getElementById("id-put").value = "";
    document.getElementById("nome-put").value = "";
  } catch (error) {
    document.getElementById("resultado-put").textContent =
      "Erro: " + error.message;
  }
}

// 4. Função para deletar cliente (DELETE)
async function deletarCliente() {
  const id = document.getElementById("id-delete").value;

  if (!id) {
    alert("Digite um ID!");
    return;
  }

  if (!confirm(`Deletar cliente ID ${id}?`)) {
    return;
  }

  try {
    const response = await fetch(`/api/clientes/${id}`, {
      method: "DELETE",
    });

    const resultado = await response.json();

    document.getElementById("resultado-delete").textContent = JSON.stringify(
      resultado,
      null,
      2
    );

    // Limpar campo
    document.getElementById("id-delete").value = "";
  } catch (error) {
    document.getElementById("resultado-delete").textContent =
      "Erro: " + error.message;
  }
}