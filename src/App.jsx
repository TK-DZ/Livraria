import { useEffect, useState } from 'react';
import './App.css'
import ContainerLivro from './components/containerLivro'
import Topo from './components/Topo'
import HeroCircular from './components/HeroCircular'
import Sobre from './components/Sobre'
import Creditos from './components/Creditos'

const URL_LIVROS = 'https://tk-dz.github.io/LivrariaAPI/livros.json';
const URL_LIVROSPRINCIPAIS = 'https://tk-dz.github.io/LivrariaAPI/livrosPrincipais.json';

function App() {
  const [livro, setLivros] = useState([]);
  const [livrosPrincipais, setLivrosPrincipais] = useState([]);
  const [busca, setBusca] = useState('');
  const [livroSelecionado, setLivroSelecionado] = useState([]); 
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  useEffect(() => {
    const buscarLivros = async () => {
      try {
        const resposta = await fetch(URL_LIVROS);
        const resposta2 = await fetch(URL_LIVROSPRINCIPAIS);
        if (!resposta.ok || !resposta2.ok) {
          throw Error("Não foi possível carregar a API.");
        }
        const dados = await resposta.json();
        const dados2 = await resposta2.json();
        setLivros(dados);
        setLivrosPrincipais(dados2)
      } catch (erro) {
        setErro(erro.message);
      } finally {
        setCarregando(false)
      }
    }

    buscarLivros();
  }, [])

  const livrosFiltrados = livro.filter((livroAtual) =>{
    const termo = busca.toLowerCase().trim()
    return(livroAtual.titulo.toLowerCase().includes(termo))
  })
  let livrosExibir = busca.length? livrosFiltrados : livro
  return (
    <div>
      <Topo busca={busca} setBusca={setBusca}/>
      <div className="Corpo-Hero">
        <HeroCircular />
      </div>
      <Sobre
        titulo={["Bem vindo à", "Forte Saber"]}
        texto="Aqui na forte saber, nossos livros apresentam as histórias de mundos há muito esquecidos, e onde nosso mérito não vem através de quão grande nosso catalogo é, mas sim de quão bem conseguimos preservar as histórias e tradições."
      />

     
      {livrosExibir.map((livroAtual, index) => (
        <div className="Corpo-Hero" key={index}>
          <ContainerLivro
            text={livroAtual.titulo}
            subText={livroAtual.subTexto}
            img={livroAtual.img}
            alt={livroAtual.alt}
            side={index % 2}
          />
        </div>

      ))}
      <Sobre
        titulo={["Sobre nós"]}
        texto="Na forte saber, uma das coisas que mais valorizamos é a preservação das histórias e tradições de mundos que não são mais lembrados por muitos, esquecidos pelo tempo ou apagados por outras civilizações, por isso, nos esforçamos para que possamos manter os registros de como as coisas aconteceram e como as coisas eram feitas nesses mundos, cada detalhe sendo essencial, por isso, desenvolvemos especialmente o sistema o Sistema Onírico de Narrativas e Herança Encantada, conhecido como S.O.N.H.E.."
      />

      {livrosPrincipais.map((livroAtual, index) => (
        <div className="Corpo-Hero" key={index}>
          <ContainerLivro
            text={livroAtual.titulo}
            subText={livroAtual.subTexto}
            img={livroAtual.img}
            alt={livroAtual.alt}
            side={index % 2}
          />
        </div>

      ))}

      {/* {livrosPrincipais.map((livro, index) => (
        <div className="Corpo-Hero" key={index}>
          {index % 2 === 0 ? (
            <ContainerLivro
              text={livro.titulo}
              subText={livro.subTexto}
              img={livro.img}
              alt={livro.alt}
            />
          ) : (
            <ContainerLivroReverso
              text={livro.titulo}
              subText={livro.subTexto}
              img={livro.img}
              alt={livro.alt}
            />
          )}
        </div>
      ))} */}

      <Creditos />
    </div>
  )
}

export default App