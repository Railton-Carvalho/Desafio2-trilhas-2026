# Desafio 2 - Trilhas

Formulário de inscrição do Programa Trilhas, feito só com HTML, CSS e JavaScript puro, seguindo o layout do Figma.

## Como rodar

Basta abrir o `index.html` no navegador. Se preferir um servidor local:

```bash
python -m http.server 5500
```

e acessar `http://localhost:5500`.

## O que o formulário faz

- Máscaras para data de nascimento, CPF e telefone
- Validação de cada campo ao sair dele, com a mensagem de erro logo abaixo
- Nome com pelo menos nome e sobrenome
- Data de nascimento real e não futura
- CPF validado pelos dígitos verificadores
- E-mail com formato válido
- Telefone com DDD existente e 10 ou 11 dígitos
- Aceite obrigatório dos termos
- Botão "Cancelar" limpa o formulário
- Layout responsivo: em telas pequenas o painel azul vai para o topo

## Estrutura

```
index.html
css/style.css
js/script.js
assets/
```
