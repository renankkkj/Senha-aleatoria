# 🔐 Gerador de Senhas Aleatórias

Um site moderno e intuitivo para gerar senhas aleatórias seguras com opções personalizáveis.

## ✨ Recursos

- 🔢 **Customização de Comprimento**: Escolha quantos caracteres deseja (4-128)
- 🔤 **Tipos de Caracteres**:
  - Letras minúsculas (a-z)
  - Letras maiúsculas (A-Z)
  - Números (0-9)
  - Caracteres especiais (!@#$%^&*)
- 💪 **Indicador de Força**: Visualize a força da senha gerada
- 📋 **Copiar com Um Clique**: Copie a senha para a área de transferência facilmente
- 📱 **Responsivo**: Funciona perfeitamente em desktop e dispositivos móveis
- ⚡ **Rápido e Seguro**: Sem dependências externas

## 🚀 Como Usar

1. Abra o arquivo `index.html` em seu navegador
2. Digite o número de caracteres desejado (padrão: 12)
3. Selecione os tipos de caracteres que deseja incluir
4. Clique em "Gerar Senha"
5. Clique em "Copiar" para copiar a senha para a área de transferência

## 📁 Estrutura do Projeto

```
├── index.html      # Estrutura HTML
├── style.css       # Estilos CSS
├── script.js       # Lógica JavaScript
└── README.md       # Este arquivo
```

## 🎨 Design

- Interface moderna com gradiente roxo
- Cards com sombras e transições suaves
- Indicador visual de força da senha
- Paleta de cores intuitiva
- Totalmente responsivo

## 🔒 Segurança

- Geração aleatória usando `Math.random()`
- Processamento 100% local (sem envio de dados)
- Sem armazenamento de senhas
- Sem dependências externas

## 💻 Tecnologias

- HTML5
- CSS3
- JavaScript (ES6+)

## 📋 Validações

- Comprimento de senha entre 4 e 128 caracteres
- Verificação de seleção mínima de tipos de caracteres
- Tratamento de erros de entrada

## 🎯 Indicador de Força

O indicador de força da senha considera:
- **Fraca** (< 25%): Menos de 8 caracteres ou poucos tipos
- **Média** (25-50%): 8-12 caracteres com alguns tipos
- **Forte** (50-75%): 12-16 caracteres com vários tipos
- **Muito Forte** (75-100%): 16+ caracteres com todos os tipos

## 🌐 Compatibilidade

- Chrome/Edge
- Firefox
- Safari
- Opera
- Navegadores móveis modernos

## 📝 Licença

Livre para usar e modificar.

---

**Desenvolvido com ❤️ para gerar senhas seguras!**