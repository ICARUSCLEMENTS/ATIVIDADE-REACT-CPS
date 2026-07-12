import { useState } from 'react'
import Saudacao from './components/Saudacao'
import Perfil from './components/Perfil'
import Contador from './components/Contador'
import Interruptor from './components/Interruptor'
import './App.css'

function App() {
  const [questaoAtual, setQuestaoAtual] = useState('Quest 1');

  return (
    <div>
      <nav>
        <button onClick={() => setQuestaoAtual('Quest 1')}>Quest 1</button>
        <button onClick={() => setQuestaoAtual('Quest 2')}>Quest 2</button>
        <button onClick={() => setQuestaoAtual('Quest 3')}>Quest 3</button>
        <button onClick={() => setQuestaoAtual('Quest 4')}>Quest 4</button>
      </nav>

      <main>
        {questaoAtual === 'Quest 1' &&
          <>
            <h1>Questão 1</h1>
            <Saudacao />
          </>
        }
        {questaoAtual === 'Quest 2' &&
          <>
            <h1>Questão 2</h1>
            <Perfil nome="João" />
            <Perfil nome="Maria" />
          </>
        }
        {questaoAtual === 'Quest 3' &&
          <>
            <h1>Questão 3</h1>
            <Contador />
          </>
        }
        {questaoAtual === 'Quest 4' &&
          <>
            <h1>Questão 4</h1>
            <Interruptor />
          </>
        }
      </main>
    </div>
  );
}

export default App
