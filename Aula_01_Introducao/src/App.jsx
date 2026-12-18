import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function Cabecalho() {
  const tituloCurso = "Curso de React - Aula 01";
  const dataAtual = new Date().toLocaleDateString("pt-BR");

  return (
    <header style={{ borderBottom: "2px solid #61dafb", paddingBottom: "10px", marginBottom: "20px" }}>
      {/* Usamos chaves {} para inserir variáveis ou expressões JavaScript dentro do HTML */}
      <h1>⚛️ {tituloCurso}</h1>
      <p>Data da aula: <strong>{dataAtual}</strong></p>
    </header>
  );
}

// 2. Este é o componente principal da aplicação, exportado para o arquivo main.jsx
function App() {
  const nomeProfessor = "Seu Nome";
  const topicosAula = [
    "O que é React e SPA (Single Page Application)",
    "Estrutura de pastas de um projeto Vite",
    "Como funciona a sintaxe JSX",
    "Regras básicas: className, tags fechadas e elemento pai único"
  ];

  // Regra do JSX: Todo componente deve retornar apenas UM elemento pai (aqui usamos a <div>)
  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: "600px", margin: "40px auto", padding: "20px" }}>
      
      {/* Chamando o componente criado acima como se fosse uma tag HTML */}
      <Cabecalho />

      <main>
        <h2>Bem-vindos à turma!</h2>
        <p>Instrutor(a): {nomeProfessor}</p>

        <h3>O que vamos aprender hoje:</h3>
        <ul>
          {/* Exemplo prático de como renderizar uma lista simples */}
          {topicosAula.map((topico, index) => (
            <li key={index} style={{ marginBottom: "8px" }}>
              {topico}
            </li>
          ))}
        </ul>
      </main>

      <footer style={{ marginTop: "30px", fontSize: "0.9rem", color: "#666" }}>
        <p>💡 Desafio rápido: Tente alterar o nome do professor no código e veja a tela atualizar sozinha!</p>
      </footer>

    </div>
  );
}

export default App;
