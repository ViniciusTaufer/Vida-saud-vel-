function cadastrar(event) {
  event.preventDefault();

  const nome = document.getElementById("cadastro-nome").value.trim();
  const email = document.getElementById("cadastro-email").value.trim();
  const senha = document.getElementById("cadastro-senha").value;
  const confirmarSenha = document.getElementById("cadastro-confirmar-senha").value;
  const cpf = document.getElementById("cadastro-cpf").value.trim();
  const telefone = document.getElementById("cadastro-telefone").value.trim();

  const rua = document.getElementById("cadastro-rua").value.trim();
  const numero = document.getElementById("cadastro-numero").value.trim();
  const bairro = document.getElementById("cadastro-bairro").value.trim();
  const cidade = document.getElementById("cadastro-cidade").value.trim();

  if (senha !== confirmarSenha) {
    alert("As senhas não coincidem. Por favor, tente novamente.");
    return;
  }

  if (!numero.match(/^\d+$/)) {
    alert("O número da casa deve conter apenas números.");
    return;
  }

  const enderecoCompleto = `Rua ${rua}, nº ${numero}, Bairro ${bairro}, ${cidade}`;

  
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

 
  if (usuarios.some(user => user.email === email)) {
    alert("Já existe um usuário cadastrado com esse e-mail.");
    return;
  }

  
  usuarios.push({
    nome,
    email,
    senha,
    cpf,
    telefone,
    endereco: enderecoCompleto,
  });

  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  alert(`Cadastro realizado com sucesso, ${nome}! Agora faça login.`);
  window.location.href = "index.html"; 
}

function login(event) {
  event.preventDefault();

  const userEmail = document.getElementById("login-usuario").value.trim();
  const userSenha = document.getElementById("login-senha").value;

  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const usuarioValido = usuarios.find(
    (user) => user.email === userEmail && user.senha === userSenha
  );

  if (usuarioValido) {

    localStorage.setItem("usuarioLogado", JSON.stringify(usuarioValido));
    alert(`Bem-vindo(a), ${usuarioValido.nome}!`);
    window.location.href = "menu.html"; 
  } else {
    alert("Usuário ou senha inválidos.");
  }
}


function verificarLogin() {
  const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));
  if (!usuarioLogado) {
    window.location.href = "index.html"; 
  } else {
    
    const saudacao = document.getElementById("saudacao");
    if (saudacao) {
      saudacao.textContent = `Olá, ${usuarioLogado.nome}! Seja bem-vindo(a)!`;
      saudacao.style.fontWeight = "bold";
      saudacao.style.fontSize = "1.2em";
    }
  }
}


function logout() {
  localStorage.removeItem("usuarioLogado");
  window.location.href = "index.html"; 
}

function mostrarDadosUsuario() {
  const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));
  if (!usuarioLogado) return;

  const lista = document.getElementById("dados-usuario");
  if (!lista) return;

 
  lista.innerHTML = "";


  const dados = [
    { label: "Nome", value: usuarioLogado.nome },
    { label: "E-mail", value: usuarioLogado.email },
    { label: "CPF", value: usuarioLogado.cpf },
    { label: "Telefone", value: usuarioLogado.telefone },
    { label: "Endereço", value: usuarioLogado.endereco },
  ];

  dados.forEach(dado => {
    const li = document.createElement("li");
    li.textContent = `${dado.label}: ${dado.value}`;
    lista.appendChild(li);
  });
}
