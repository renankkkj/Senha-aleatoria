// Elementos do DOM
const passwordLengthInput = document.getElementById('passwordLength');
const useNumbersCheckbox = document.getElementById('useNumbers');
const useSpecialCharsCheckbox = document.getElementById('useSpecialChars');
const useLowercaseCheckbox = document.getElementById('useLowercase');
const useUppercaseCheckbox = document.getElementById('useUppercase');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const refreshBtn = document.getElementById('refreshBtn');
const passwordDisplay = document.getElementById('passwordDisplay');
const copyMessage = document.getElementById('copyMessage');
const passwordStrength = document.getElementById('passwordStrength');
const strengthIndicator = document.getElementById('strengthIndicator');
const lengthValue = document.getElementById('lengthValue');
const lengthIndicator = document.getElementById('lengthIndicator');
const strengthPercentage = document.getElementById('strengthPercentage');

// Caracteres disponíveis
const lowercase = 'abcdefghijklmnopqrstuvwxyz';
const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const numbers = '0123456789';
const specialChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';

// Event listeners
generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyPassword);
refreshBtn.addEventListener('click', generatePassword);
passwordLengthInput.addEventListener('input', updateLengthValue);
passwordLengthInput.addEventListener('change', generatePassword);

// Atualizar valor do comprimento em tempo real
function updateLengthValue() {
    const value = passwordLengthInput.value;
    lengthValue.textContent = value;
}

// Gerar senha
function generatePassword() {
    const length = parseInt(passwordLengthInput.value);

    // Validar entrada
    if (isNaN(length) || length < 4 || length > 128) {
        alert('Por favor, digite um número entre 4 e 128');
        passwordLengthInput.focus();
        return;
    }

    // Verificar se pelo menos uma opção está marcada
    if (!useNumbersCheckbox.checked && 
        !useSpecialCharsCheckbox.checked && 
        !useLowercaseCheckbox.checked && 
        !useUppercaseCheckbox.checked) {
        alert('Por favor, selecione pelo menos uma opção de caracteres');
        return;
    }

    // Construir conjunto de caracteres
    let characters = '';
    if (useLowercaseCheckbox.checked) characters += lowercase;
    if (useUppercaseCheckbox.checked) characters += uppercase;
    if (useNumbersCheckbox.checked) characters += numbers;
    if (useSpecialCharsCheckbox.checked) characters += specialChars;

    // Gerar senha
    let password = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }

    // Exibir senha com animação
    passwordDisplay.style.animation = 'none';
    setTimeout(() => {
        passwordDisplay.value = password;
        passwordDisplay.style.animation = 'slideIn 0.3s ease';
        lengthIndicator.textContent = `(${length})`;
        
        // Limpar mensagem de cópia
        copyMessage.textContent = '';

        // Calcular força da senha
        calculatePasswordStrength(password);
    }, 50);
}

// Calcular força da senha
function calculatePasswordStrength(password) {
    let strength = 0;
    const length = password.length;

    // Aumentar força com base no comprimento
    if (length >= 8) strength += 20;
    if (length >= 12) strength += 20;
    if (length >= 16) strength += 20;

    // Verificar tipos de caracteres
    if (/[a-z]/.test(password)) strength += 10;
    if (/[A-Z]/.test(password)) strength += 10;
    if (/[0-9]/.test(password)) strength += 15;
    if (/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password)) strength += 15;

    // Verificar caracteres repetidos (penalizar)
    const charCount = new Set(password).size;
    if (charCount < length * 0.5) strength -= 10;

    // Limitar força a 100
    strength = Math.min(strength, 100);
    strength = Math.max(strength, 0);

    // Atualizar indicador visual
    updateStrengthIndicator(strength);
}

// Atualizar indicador visual de força
function updateStrengthIndicator(strength) {
    let strengthText = '';
    let strengthClass = '';

    if (strength < 25) {
        strengthText = 'Fraca';
        strengthClass = 'weak';
    } else if (strength < 50) {
        strengthText = 'Média';
        strengthClass = 'medium';
    } else if (strength < 75) {
        strengthText = 'Forte';
        strengthClass = 'strong';
    } else {
        strengthText = 'Muito Forte';
        strengthClass = 'very-strong';
    }

    // Remover classes anteriores
    passwordStrength.className = 'strength-text';
    strengthIndicator.className = 'strength-indicator';

    // Adicionar novas classes
    passwordStrength.classList.add(strengthClass);
    passwordStrength.textContent = strengthText;
    strengthIndicator.classList.add(strengthClass);
    
    // Atualizar a largura do indicador com animação
    strengthIndicator.style.width = strength + '%';
    
    // Atualizar percentual
    strengthPercentage.textContent = strength + '%';
}

// Copiar senha para a área de transferência
function copyPassword() {
    const password = passwordDisplay.value;

    if (!password) {
        alert('Por favor, gere uma senha primeiro');
        return;
    }

    navigator.clipboard.writeText(password).then(() => {
        copyMessage.textContent = '✓ Copiado com sucesso!';
        
        // Animação do botão
        copyBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            copyBtn.style.transform = 'translateY(-3px)';
        }, 100);
        
        // Limpar mensagem após 3 segundos
        setTimeout(() => {
            copyMessage.textContent = '';
        }, 3000);
    }).catch(err => {
        console.error('Erro ao copiar:', err);
        copyMessage.textContent = '✗ Erro ao copiar';
        setTimeout(() => {
            copyMessage.textContent = '';
        }, 3000);
    });
}

// Gerar senha ao pressionar Enter no campo de entrada
passwordLengthInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        generatePassword();
    }
});

// Adicionar transição suave ao trocar checkboxes
document.querySelectorAll('.checkbox-label input[type="checkbox"]').forEach(checkbox => {
    checkbox.addEventListener('change', () => {
        generatePassword();
    });
});

// Gerar uma senha inicial quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    generatePassword();
    createStarEffect();
});

// Efeito de estrelas aleatórias no fundo
function createStarEffect() {
    const starsContainer = document.querySelector('.stars');
    if (!starsContainer) return;

    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.style.position = 'fixed';
        star.style.width = Math.random() * 3 + 'px';
        star.style.height = star.style.width;
        star.style.background = 'white';
        star.style.borderRadius = '50%';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.opacity = Math.random() * 0.7 + 0.3;
        star.style.pointerEvents = 'none';
        star.style.zIndex = 0;
        star.style.animation = `twinkle ${Math.random() * 3 + 2}s infinite`;
        starsContainer.appendChild(star);
    }
}

// Adicionar estilos de animação no head
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes twinkle {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 1; }
    }
`;
document.head.appendChild(style);
