import './App.css'

function App() {

const Creditos = () => {
  return (
    <div className="Footer">
      <p className="Desenvolvedores">Desenvolvido por: Augusto Carvalho Benites e Gabriel Nunes Ribas</p>
    </div>
  )
}

const Topo = () => {
  return (
    <div className="Header">
      <p href="#sobre" className="Texto-Sobre"> Sobre nós </p>
    </div>
  )
}

const HeroCircular = () => {
  return (
      <div className="HeroCircular">
      </div>
  )
}

const Sobre = (props) => {
  return (
    <div className="Sobre">
      <h1 className="Titulo"> {props.titulo[0]} <br/> {props.titulo[1]}</h1>
      <p className="Texto-Sobre"> {props.texto} </p>
    </div>
  )
}


  return (
    <div>
      <Topo />
      <div className="Corpo-Hero">
      <HeroCircular />
      </div>  
      <Sobre titulo={["Bem vindo à", "Forte Saber"]} texto="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." />
      <Creditos />
    </div>
  )
}

export default App
