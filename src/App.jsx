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
      <p></p>
      <div className="Hero">
      </div>
    </div>
  )
}


  return (
    <div>
      <Creditos />
      <Hero />
      <Creditos />
    </div>
  )
}

export default App
