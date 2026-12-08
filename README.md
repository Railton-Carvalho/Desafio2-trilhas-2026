# Desafio 2 - Trilhas

Esse é o meu projeto do desafio 2 do Trilhas. A ideia era fazer o formulário de inscrição igual ao que tava no Figma, usando só HTML, CSS e JavaScript (sem framework nenhum).

## Como abrir

É só baixar ou clonar o repositório e abrir o arquivo `index.html` no navegador. Também dá pra usar o Live Server do VS Code.

## O que eu fiz

- Montei o formulário com os campos: nome, data de nascimento, CPF, sexo, e-mail e telefone
- Coloquei a parte azul do lado com a ilustração e as logos
- Fiz máscaras pra data, CPF e telefone (vai colocando os pontos, barras e parênteses sozinho enquanto digita)
- Fiz as validações dos campos, quando tem algo errado a borda fica vermelha e aparece uma mensagem embaixo
- O CPF é validado de verdade pelos dígitos verificadores (pesquisei como funcionava a conta)
- O telefone confere se o DDD existe
- A data não pode ser no futuro
- Tem que marcar o checkbox dos termos pra conseguir enviar
- O botão cancelar limpa tudo
- Tentei deixar responsivo, no celular a parte azul vai pra cima

## O que eu aprendi

Aprendi bastante sobre validação de formulário com JavaScript e sobre usar grid e flexbox no CSS. A parte que mais deu trabalho foi a máscara do telefone, porque tem número com 8 e com 9 dígitos.

## Pastas

```
index.html      -> página
css/style.css   -> estilos
js/script.js    -> máscaras e validações
assets/         -> imagens
```

Feito por Railton Carvalho
