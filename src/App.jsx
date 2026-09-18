import './App.css'

function App() {

const Creditos = () => {
  return (
    <div className="Footer">
      <p className="Desenvolvedores">Desenvolvido por: Augusto Carvalho Benites e Gabriel Nunes Ribas</p>
    </div>
  )
}

const Hero = () => {
  return (
    <div className="Corpo-Hero">
      <div className="Hero">
      </div>
    </div>
  )
}

const Sobre = () => {
  return (
    <div className="Sobre">
      <h1 className="Titulo"> Bem vindo à <br/> Forte Saber</h1>
      <p className="Texto-Sobre"> Lorem ipsum</p>
    </div>
  )
}


  return (
    <div>
      <Creditos />
      <Hero />
      <Sobre />
      <Creditos />
    </div>
  )
}

export default App
