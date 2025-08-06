import { useState } from 'react';
import { SpinnerCircular } from 'spinners-react';
import Details from './components/Details';
import Scene from './components/Scene';
export default function App() {
  const [loading, setLoading] = useState(false)
  const handleCreateRoom = () => {
    setLoading(true)
    window.location.href = 'http://sunpoker.zero88.com.br/room'
  }
  const Loading = () => {
    return (
      <SpinnerCircular size={30} thickness={180} speed={180} color="rgba(0, 0, 0, 1)" secondaryColor="rgba(0, 0, 0, 0.1)" style={{margin: '-10px -10px'}}/>
    )
  }
  return (
    <>
      <Scene />
      <div className="main">
        <div className="code">
          <div className="code-container">
             <div className="container-room">
                <h1>Scrum Poker para equipes ágeis</h1>
                <p>
                  Uma maneira fácil e divertida de estimar o esforço necessário para concluir uma tarefa.
                </p>
                <button className="btn-new-room" onClick={handleCreateRoom}>{loading ? <Loading /> : 'Criar uma nova sala de jogo'}</button>
             </div>
          </div>
        </div>
        <Details />
      </div>
    </>
  )
}
