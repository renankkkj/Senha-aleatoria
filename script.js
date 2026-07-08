// Elementos do DOM
const passwordLengthInput = document.getElementById('passwordLength');
const useNumbersCheckbox = document.getElementById('useNumbers');
const useSpecialCharsCheckbox = document.getElementById('useSpecialChars');
const useLowercaseCheckbox = document.getElementById('useLowercase');
const useUppercaseCheckbox = document.getElementById('useUppercase');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const passwordDisplay = document.getElementById('passwordDisplay');
const copyMessage = document.getElementById('copyMessage');
const passwordStrength = document.getElementById('passwordStrength');
const strengthIndicator = document.getElementById('strengthIndicator');

// Caracteres disponíveis
const lowercase = 'abcdefghijklmnopqrstuvwxyz';
const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const numbers = '0123456789';
const specialChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';

// Event listeners
generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyPassword);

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

    // Exibir senha
    passwordDisplay.value = password;

    // Limpar mensagem de cópia
    copyMessage.textContent = '';

    // Calcular força da senha
    calculatePasswordStrength(password);
}

// Calcular força da senha
function calculatePasswordStrength(password) {
    let strength = 0;
    const length = password.length;

    // Aumentar força com base no comprimento
    if (length >= 8) strength += 25;
    if (length >= 12) strength += 25;
    if (length >= 16) strength += 25;

    // Verificar tipos de caracteres
    if (/[a-z]/.test(password)) strength += 10;
    if (/[A-Z]/.test(password)) strength += 10;
    if (/[0-9]/.test(password)) strength += 15;
    if (/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password)) strength += 15;

    // Limitar força a 100
    strength = Math.min(strength, 100);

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
    
    // Atualizar a largura do indicador
    const strengthLevels = {
        'weak': 25,
        'medium': 50,
        'strong': 75,
        'very-strong': 100
    };
    strengthIndicator.style.width = strengthLevels[strengthClass] + '%';
}

// Copiar senha para a área de transferência
function copyPassword() {
    const password = passwordDisplay.value;

    if (!password) {
        alert('Por favor, gere uma senha primeiro');
        return;
    }

    navigator.clipboard.writeText(password).then(() => {
        copyMessage.textContent = '✓ Copiado para a área de transferência!';
        
        // Limpar mensagem após 2 segundos
        setTimeout(() => {
            copyMessage.textContent = '';
        }, 2000);
    }).catch(err => {
        console.error('Erro ao copiar:', err);
        alert('Erro ao copiar a senha');
    });
}

// Gerar senha ao pressionar Enter no campo de entrada
passwordLengthInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        generatePassword();
    }
});

// Gerar uma senha inicial quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    generatePassword();
});
