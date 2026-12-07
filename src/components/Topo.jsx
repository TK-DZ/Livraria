function Topo({busca, setBusca}) {
  return (
    <div className="Header">
      <div className="LogoArea"></div>
      <div className="HeaderLinks">
        <input
          id="campo-busca"
          type="search"
          placeholder="Digite um título, palavra-chave ou autor..."
          value={busca}
          onChange={(evento) => setBusca(evento.target.value)}
        />
        <p className="Texto-Sobre"> Livros </p>
        <p className="Texto-Sobre"> Sobre nós </p>
      </div>
    </div>
  )
}

export default Topo