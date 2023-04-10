# Formulário de Cadastro com Validação em JavaScript Puro

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

Um projeto de front-end que implementa um formulário de cadastro completo com validação de campos em tempo real, utilizando apenas tecnologias web fundamentais: HTML, CSS e JavaScript (vanilla).

## ✨ Features

-   **Estrutura Semântica:** HTML5 bem estruturado com inputs e labels adequados.
-   **Estilização Moderna:** Um design limpo e responsivo criado com CSS3.
-   **Feedback Visual Imediato:** O usuário vê bordas verdes (sucesso) ou vermelhas (erro) nos campos conforme interage com o formulário.
-   **Mensagens de Erro Claras:** Mensagens de erro específicas aparecem abaixo de cada campo inválido.
-   **Validação Client-Side:** Toda a lógica de validação é executada no navegador com JavaScript puro, sem a necessidade de frameworks.

## 📜 Regras de Validação Implementadas

-   **Nome de Usuário:** Não pode estar em branco.
-   **Email:** Não pode estar em branco e deve ter um formato válido.
-   **Senha:** Não pode estar em branco e deve ter no mínimo 6 caracteres.
-   **Confirmação de Senha:** Não pode estar em branco и deve ser idêntica à senha.

## ▶️ Como Executar

Este é um projeto puramente de front-end. Não há servidor para iniciar ou dependências para instalar.

1.  Navegue até a pasta do projeto no seu explorador de arquivos.
2.  Dê um duplo clique no arquivo `index.html`.
3.  O formulário será aberto no seu navegador padrão.

## ⚙️ Como Testar

-   Tente submeter o formulário com todos os campos vazios.
-   Preencha o campo de email com um formato inválido (ex: `teste@dominio`).
-   Digite uma senha com menos de 6 caracteres.
-   Digite senhas diferentes nos campos de senha e confirmação.
-   Preencha todos os campos corretamente para ver o feedback de sucesso.