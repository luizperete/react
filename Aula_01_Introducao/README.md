# ⚛️ Aula 01 — Introdução ao React, Vite e JSX

Nesta primeira aula, conhecemos a estrutura de um projeto React moderno criado com **Vite** e aprendemos como escrever interfaces misturando HTML e JavaScript através do **JSX**.

## 📌 Conteúdo Abordado
* Estrutura de pastas (`src/`, `public/`, `package.json`, `index.html`).
* O papel do `main.jsx` e do componente raiz `App.jsx`.
* Criação de componentes funcionais (sempre com letra inicial maiúscula).
* Interpolação de variáveis e expressões JavaScript usando `{}`.
* Regras fundamentais do JSX (elemento pai único e fechamento obrigatório de tags).

---

## 💻 Exercício Prático: Cartão de Apresentação (Crachá Dev)

Para fixar o conteúdo de hoje, modifique o arquivo `src/App.jsx` (ou crie um novo componente dentro dele) para exibir o seu próprio **Crachá de Desenvolvedor(a)**.

### 📋 Requisitos:
1. Crie um componente chamado `CartaoPerfil` (lembre-se da primeira letra maiúscula!).
2. Dentro desse componente, crie três variáveis JavaScript:
   * `nome` (seu nome completo)
   * `cargo` (ex: `"Estudante de Front-end"` ou `"Desenvolvedor(a) React"`)
   * `tecnologias` (um array com 3 tecnologias que você quer aprender, ex: `["HTML", "CSS", "React"]`)
3. O componente deve retornar um bloco HTML contendo:
   * Um título `<h2>` exibindo o seu `nome`.
   * Um parágrafo `<p>` exibindo o seu `cargo`.
   * Uma lista `<ul>` exibindo os itens do array `tecnologias` usando o método `.map()`.
4. Chame o componente `<CartaoPerfil />` dentro do componente principal `App` para que ele apareça na tela.

> 💡 **Dica:** Não se esqueça de envolver todo o retorno do componente em uma única tag `<div>` (ou `<>...</>`) e de usar o atributo `key` dentro da tag `<li>`.

---

## ✅ Gabarito

Tente resolver o exercício antes de abrir a resposta abaixo!

<details>
<summary><strong>Clique aqui para ver uma solução possível</strong></summary>

```jsx
function CartaoPerfil() {
  const nome = "Ana Silva";
  const cargo = "Desenvolvedora Front-end em Formação";
  const tecnologias = ["JavaScript", "React", "Git e GitHub"];

  return (
    <div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "16px", maxWidth: "350px" }}>
      <h2>👩‍💻 {nome}</h2>
      <p><strong>Cargo:</strong> {cargo}</p>
      
      <h3>Foco de estudos:</h3>
      <ul>
        {tecnologias.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h1>Meu Primeiro Projeto React</h1>
      <CartaoPerfil />
    </div>
  );
}

export default App;
```

</details>
