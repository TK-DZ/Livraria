function Sobre({ titulo, texto }) {
  return (
    <div className="Sobre">
      <h1 className="Titulo"> {titulo[0]} <br /> {titulo[1]}</h1>
      <p className="Texto-Sobre"> {texto} </p>
    </div>
  )
}

export default Sobre