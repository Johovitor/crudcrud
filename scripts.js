const API_BASE = 'https://crudcrud.com/api/77077cd36d6f4b70a341d61eac1bcaec/clientes';

const form = document.getElementById('cliente-form');
const lista = document.getElementById('lista-clientes');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!nome || !email) {
    alert("Preencha todos os campos!");
    return;
  }

  try {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, email })
    });

    if (!res.ok) throw new Error(`Erro HTTP: ${res.status}`);

    form.reset();
    carregarClientes();
  } catch (error) {
    console.error('Erro ao cadastrar cliente:', error);
    alert("Não foi possível cadastrar. Verifique o endpoint e sua conexão.");
  }
});

async function carregarClientes() {
  lista.innerHTML = '<li>Carregando...</li>';
  try {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error(`Erro HTTP: ${res.status}`);

    const clientes = await res.json();
    lista.innerHTML = '';

    if (clientes.length === 0) {
      lista.innerHTML = '<li>Nenhum cliente cadastrado</li>';
      return;
    }

    clientes.forEach(cliente => {
      const li = document.createElement('li');
      li.textContent = `${cliente.nome} - ${cliente.email}`;

      const btn = document.createElement('button');
      btn.textContent = 'Excluir';
      btn.onclick = () => excluirCliente(cliente._id);

      li.appendChild(btn);
      lista.appendChild(li);
    });
  } catch (error) {
    console.error('Erro ao buscar clientes:', error);
    lista.innerHTML = '<li>Erro ao carregar clientes</li>';
  }
}


async function excluirCliente(id) {
  try {
    const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error(`Erro HTTP: ${res.status}`);

    carregarClientes();
  } catch (error) {
    console.error('Erro ao excluir cliente:', error);
    alert("Erro ao excluir cliente.");
  }
}

// Inicializar
carregarClientes();
