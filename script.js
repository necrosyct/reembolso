// Define as variáveis globais para a manipulação de passos
const stepElements = ['step-1', 'step-2', 'step-3', 'step-admin'];

// Função para avançar para a próxima etapa (ou tela de admin)
function nextStep(stepName) {
    // Esconde todas as etapas
    stepElements.forEach(id => {
        // Verifica se o elemento existe antes de tentar manipular as classes
        const element = document.getElementById(id);
        if (element) {
            element.classList.add('hidden');
        }
    });

    // Exibe a etapa desejada
    const targetElement = document.getElementById(`step-${stepName}`);
    if (targetElement) {
        targetElement.classList.remove('hidden');
    }
}

// Função para atualizar a visualização do perfil e verificar o modo admin
function updateProfile() {
    const nickInput = document.getElementById('roblox-nick');
    const profileArea = document.getElementById('profile-area');
    const displayedNick = document.getElementById('displayed-nick');
    const submitButton = document.getElementById('submit-reembolso');
    const adminButton = document.getElementById('access-admin');
    const profileAvatar = document.getElementById('profile-avatar');

    // Validação de segurança dos elementos
    if (!nickInput || !profileArea || !displayedNick || !submitButton || !adminButton || !profileAvatar) return;

    const nickname = nickInput.value.trim();

    // Sempre esconde o botão admin e exibe o botão de reembolso por padrão
    adminButton.classList.add('hidden');
    submitButton.classList.remove('hidden');
    submitButton.disabled = true;

    if (nickname.length > 2) {
        
        // ** VERIFICAÇÃO DE ADMIN **
        if (nickname.toLowerCase() === 'secret123321') {
            // MODO ADMIN
            displayedNick.textContent = nickname;
            
            // Placeholder dourado para admin
            profileAvatar.src = `https://placehold.co/80x80/d97706/1e293b?text=A`; 
            
            profileArea.classList.remove('hidden');
            submitButton.classList.add('hidden'); // Esconde reembolso
            adminButton.classList.remove('hidden'); // Mostra botão admin

        } else {
            // MODO NORMAL (Solicitação de Reembolso)
            displayedNick.textContent = nickname;
            
            // 1. Pega a primeira letra do nickname para o placeholder (simulação de headshot)
            const firstLetter = nickname.charAt(0).toUpperCase();
            
            // 2. Placeholder normal (Gold/Amber)
            const placeholderUrl = `https://placehold.co/80x80/f59e0b/1e293b?text=${firstLetter}`; 

            // 3. Atualiza a imagem do avatar
            profileAvatar.src = placeholderUrl; 
            profileArea.classList.remove('hidden');
            submitButton.disabled = false;
        }
    } else {
        // Esconde a área do perfil se o input estiver vazio ou muito curto
        profileArea.classList.add('hidden');
    }
}

// Função para navegar para o painel de administrador
function accessAdminPanel() {
    const nicknameInput = document.getElementById('roblox-nick');
    if (!nicknameInput) return;
    
    const nickname = nicknameInput.value.trim();
    
    // Captura a data e hora atual
    const now = new Date();
    // Opções de formatação para data e hora em português
    const dateOptions = { day: '2-digit', month: '2-digit', year: 'numeric' };
    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
    
    const formattedDate = now.toLocaleDateString('pt-BR', dateOptions);
    const formattedTime = now.toLocaleTimeString('pt-BR', timeOptions);
    
    // Atualiza os elementos na tela de Admin
    const adminNickDisplay = document.getElementById('admin-nick-display');
    const adminTimeDisplay = document.getElementById('admin-time-display');

    if (adminNickDisplay) {
        adminNickDisplay.textContent = nickname;
    }
    if (adminTimeDisplay) {
        adminTimeDisplay.textContent = `${formattedDate} às ${formattedTime}`;
    }
    
    // Navega para a tela 'admin'
    nextStep('admin');
}

// Função para reiniciar o aplicativo para o passo 1
function resetApp() {
    const nickInput = document.getElementById('roblox-nick');
    const profileArea = document.getElementById('profile-area');
    const submitButton = document.getElementById('submit-reembolso');
    const adminButton = document.getElementById('access-admin');

    if (nickInput) nickInput.value = '';
    if (profileArea) profileArea.classList.add('hidden');
    if (submitButton) {
        submitButton.disabled = true;
        submitButton.classList.remove('hidden'); // Assegura que o botão de reembolso volte
    }
    if (adminButton) adminButton.classList.add('hidden'); // Esconde o botão admin

    nextStep(1);
}

// Garante que a tela inicial esteja correta ao carregar
document.addEventListener('DOMContentLoaded', () => {
     // Garante que apenas o passo 1 esteja visível inicialmente
     nextStep(1);
});