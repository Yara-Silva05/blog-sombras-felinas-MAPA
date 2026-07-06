/**
 * ARQUIVO JAVASCRIPT - SOMBRAS FELINAS
 * Contém validação de formulário e dois efeitos interativos.
 */

// =====================================================================
// EFEITO INTERATIVO 1: MODO ESCURO (Com LocalStorage)
// =====================================================================

const btnTheme = document.createElement('button');

// Estilização do botão flutuante
btnTheme.style.position = 'fixed';
btnTheme.style.bottom = '20px';
btnTheme.style.right = '20px';
btnTheme.style.padding = '12px 18px';
btnTheme.style.border = 'none';
btnTheme.style.borderRadius = '30px';
btnTheme.style.cursor = 'pointer';
btnTheme.style.boxShadow = '0 4px 8px rgba(0,0,0,0.3)';
btnTheme.style.fontWeight = 'bold';
btnTheme.style.zIndex = '1000';
btnTheme.style.transition = 'all 0.3s ease';
btnTheme.style.opacity = '0.6'; // Deixa o botão 60% visível (meio apagado)

// Adiciona o botão na tela
document.body.appendChild(btnTheme);

// Efeito para acender o botão quando o mouse passa por cima
btnTheme.addEventListener('mouseenter', () => {
    btnTheme.style.opacity = '1'; // Fica 100% visível
});

// Volta a ficar apagado quando o mouse sai de cima
btnTheme.addEventListener('mouseleave', () => {
    btnTheme.style.opacity = '0.6';
});

// Função auxiliar para arrumar as cores e o texto do botão
function atualizarVisualDoBotao() {
    if(document.body.classList.contains('dark-mode')) {
        btnTheme.innerText = '☀️ Modo Claro';
        btnTheme.style.backgroundColor = '#f4f4f9';
        btnTheme.style.color = '#1a1a24';
    } else {
        btnTheme.innerText = '🌙 Modo Escuro';
        btnTheme.style.backgroundColor = '#1a1a24';
        btnTheme.style.color = '#fff';
    }
}

// 1. AO CARREGAR A PÁGINA: Verifica se já existe uma preferência salva no navegador
if (localStorage.getItem('tema-sombras-felinas') === 'escuro') {
    document.body.classList.add('dark-mode');
}

// Arruma o botão logo que a página abre
atualizarVisualDoBotao();

// 2. AO CLICAR NO BOTÃO: Alterna a classe e salva a nova preferência
btnTheme.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    // Salva a escolha do usuário no LocalStorage
    if(document.body.classList.contains('dark-mode')) {
        localStorage.setItem('tema-sombras-felinas', 'escuro');
    } else {
        localStorage.setItem('tema-sombras-felinas', 'claro');
    }
    
    atualizarVisualDoBotao();
});

// =====================================================================
// EFEITO INTERATIVO 2: ZOOM NAS IMAGENS (Hover Effect)
// =====================================================================

// Seleciona todas as imagens que possuem a classe 'imagem-conteudo'
const imagens = document.querySelectorAll('.imagem-conteudo');

// Adiciona os eventos de passar e tirar o mouse para cada imagem
imagens.forEach(img => {
    // Quando o mouse entra, aumenta a imagem em 5%
    img.addEventListener('mouseenter', () => {
        img.style.transform = 'scale(1.05)';
        img.style.transition = 'transform 0.4s ease'; // Transição suave
    });
    
    // Quando o mouse sai, volta ao tamanho original
    img.addEventListener('mouseleave', () => {
        img.style.transform = 'scale(1)';
    });
});

// =====================================================================
// VALIDAÇÃO DO FORMULÁRIO DE CONTATO
// =====================================================================

// Seleciona o formulário pelo ID definido no HTML
const formContato = document.getElementById('form-contato');

// A validação só vai rodar se o formulário existir na página atual (evita erros no console nas outras páginas)
if (formContato) {
    formContato.addEventListener('submit', function(event) {
        // Previne o comportamento padrão de recarregar a página ao enviar
        event.preventDefault(); 
        
        // Captura os valores dos campos removendo espaços em branco nas pontas (trim)
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();
        
        let formularioValido = true;

        // Limpa todas as mensagens de erro antes de iniciar uma nova validação
        document.querySelectorAll('.erro-msg').forEach(msg => {
            msg.style.display = 'none';
            msg.innerText = '';
        });

        // 1. Validação do Nome (Não pode estar vazio)
        if (nome === '') {
            const erroNome = document.getElementById('erro-nome');
            erroNome.innerText = 'Por favor, preencha o seu nome.';
            erroNome.style.display = 'block';
            formularioValido = false;
        }

        // 2. Validação do E-mail (Não pode estar vazio e deve conter '@' e '.')
        if (email === '' || !email.includes('@') || !email.includes('.')) {
            const erroEmail = document.getElementById('erro-email');
            erroEmail.innerText = 'Por favor, insira um e-mail válido contendo @ e um domínio.';
            erroEmail.style.display = 'block';
            formularioValido = false;
        }

        // 3. Validação da Mensagem (Não pode estar vazia e deve ter um mínimo de caracteres)
        if (mensagem === '' || mensagem.length < 10) {
            const erroMensagem = document.getElementById('erro-mensagem');
            erroMensagem.innerText = 'A mensagem deve conter pelo menos 10 caracteres.';
            erroMensagem.style.display = 'block';
            formularioValido = false;
        }

        // Se passar por todas as verificações, simula o envio com sucesso
        if (formularioValido) {
            alert(`Obrigado, ${nome}! Sua mensagem sobre as sombras felinas foi recebida com sucesso.`);
            formContato.reset(); // Limpa os campos do formulário para um novo envio
        }
    });
}