import { useEffect, useState } from 'react';
import './App.css'
import ContainerLivro from './components/containerLivro'
import ContainerLivroReverso from './components/containerLivroReverso'
import Topo from './components/topo'
import HeroCircular from './components/HeroCircular'
import Sobre from './components/Sobre'
import Creditos from './components/Creditos'
import imgLivro1 from './assets/imgLivro1.png'
import imgLivro2 from './assets/imgLivro2.png'
import imgLivro3 from './assets/imgLivro3.png'

const URL_LIVROS = "https://github.com/TK-DZ/LivrariaAPI/livros.json";

function App() {
  const [livro, setLivros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  useEffect(() => {
    const buscarLivros = async () => {
      try {
        const resposta = await fetch(URL_LIVROS);
        if (!resposta.ok) {
          throw Error("Não foi possível carregar a API.");
        }
        const dados = resposta.json;
        setLivros(dados);

      } catch (erro) {
        setErro(erro.message);
      } finally {
        setCarregando(false)
      }
    }

    buscarLivros();
  }, [])

  // const livros = [
  //   {
  //     titulo: "O Sussurro",
  //     subTexto: "A história segue três jovens, que enquanto exploravam uma floresta durante a noite, descobrem as ruinas de um templo, onde encontram um ídolo, há muito tempo dedicado à uma deidade esquecida, e que acorda novamente com os visitantes a seu templo, quais suas intenções? Apenas o tempo vai os ajudar, e não há muito para desperdiçar.",
  //     img: imgLivro1,
  //     alt: "Capa do livro O Sussurro"
  //   },
  //   {
  //     titulo: "Migurdia",
  //     subTexto: "Um continente arido, onde a terra foi queimada pelo sol e a piedade dos céus se mostra raramente, é cemiterio de criaturas colossais de tempos antigos, mas que ainda serve de lar para aqueles que foram abandonados pelos seus próprios.",
  //     img: imgLivro2,
  //     alt: "Capa do livro Migurdia"
  //   },
  //   {
  //     titulo: "Katharos",
  //     subTexto: "Após ter a sua cidade queimada por uma organização misteriosa, o protagonista explora o seu continente, procurando por quaisquers resquicios daqueles que destruiram aquilo que tinha com um punho de ferro, marcado pelo fogo que queimou suas lembranças.",
  //     img: imgLivro3,
  //     alt: "Capa do livro Katharos"
  //   },
  //   {
  //     titulo: "Constelações de Nyxem",
  //     subTexto: "Uma história que segue o dia a dia dos habitantes de Luxior, uma árvore colossal no centro da floresta dos elfos e mostra os funcionamentos de sua civilização, que moram dentro de uma árvore colosal, onde fizeram diversas modificações, como um teto que replica as estrelas e constelaações de seu mundo, e utilizam sua luz para cultivar seus alimentos e se criar mapas estelares.",
  //     img: imgLivro1,
  //     alt: "Capa do livro Constelações de Nyxem"
  //   },
  //   {
  //     titulo: "Chamado dos ventos",
  //     subTexto: "Conta sobre uma cidade próxima a floresta de Nilfheim, contando o dia a dia de seus habitantes e as suas interações com as Sílfas, as emissarias dos ventos, que contam as histórias dos viajantes que passaram por sua floresta, até um dos jovens da cidade ser atraido para dentro da floresta, atraido pelas Sílfas.",
  //     img: imgLivro2,
  //     alt: "Capa do livro Chamado dos ventos"
  //   },
  //   {
  //     titulo: "Até o último suspiro",
  //     subTexto: "Três jovens se perdem dentro de uma ruína após se separarem de seu grupo, e enfrentam os inimigos com recursos escassos, sem nenhuma luz à dias e com a única esperança sendo que pelo menos um deles veja de novo a luz do dia.",
  //     img: imgLivro3,
  //     alt: "Capa do livro Até o último suspiro"
  //   },
  //   {
  //     titulo: "A Torre dos Esquecidos",
  //     subTexto: "No topo de uma colina sempre coberta de névoa, existe uma torre que ninguém lembra de ter visto ser construída. Quando uma jovem cartógrafa tenta mapeá-la, descobre que cada andar guarda as memórias de alguém que o mundo inteiro deixou de recordar.",
  //     img: imgLivro1,
  //     alt: "Capa do livro A Torre dos Esquecidos"
  //   },
  //   {
  //     titulo: "Cinzas de Valdrem",
  //     subTexto: "Valdrem foi uma cidade-fortaleza que ardeu em uma única noite, e agora seus sobreviventes vagam pelas planícies cinzentas em busca de um novo lar. Mas as cinzas ainda sussurram, e algo nelas parece querer que a cidade seja reconstruída.",
  //     img: imgLivro2,
  //     alt: "Capa do livro Cinzas de Valdrem"
  //   },
  //   {
  //     titulo: "O Último Farol de Orlath",
  //     subTexto: "Em uma costa onde o mar devora navios inteiros, um velho guardião mantém acesa a última luz que ainda guia os viajantes. Quando uma tempestade traz um estranho à sua porta, ele percebe que nem tudo que o farol afasta é feito de água e vento.",
  //     img: imgLivro3,
  //     alt: "Capa do livro O Último Farol de Orlath"
  //   },
  //   {
  //     titulo: "Raízes do Abismo",
  //     subTexto: "Abaixo das florestas mais antigas do continente, raízes gigantescas se estendem por cavernas que nunca viram o sol. Um grupo de exploradores desce em busca de um tesouro lendário, sem saber que a árvore também os está observando.",
  //     img: imgLivro1,
  //     alt: "Capa do livro Raízes do Abismo"
  //   },
  //   {
  //     titulo: "Os Filhos da Maré Negra",
  //     subTexto: "Uma vila de pescadores vive sob a regra de nunca olhar para o mar durante a lua nova. Quando uma criança quebra essa regra, a maré começa a trazer de volta aqueles que a vila jurava ter enterrado há muito tempo.",
  //     img: imgLivro2,
  //     alt: "Capa do livro Os Filhos da Maré Negra"
  //   },
  //   {
  //     titulo: "Canção das Ruínas",
  //     subTexto: "Uma bardo errante descobre que as ruínas de antigos reinos ainda guardam melodias presas nas pedras. Ao tocá-las, ela desperta lembranças de povos esquecidos, e também a atenção de quem os fez desaparecer.",
  //     img: imgLivro3,
  //     alt: "Capa do livro Canção das Ruínas"
  //   },
  //   {
  //     titulo: "O Vale dos Sinos Mudos",
  //     subTexto: "Em um vale cercado por montanhas, mil sinos pendem das árvores, mas nenhum deles faz som algum há séculos. Quando um deles toca sozinho no meio da madrugada, os habitantes da aldeia percebem que algo antigo acabou de despertar.",
  //     img: imgLivro1,
  //     alt: "Capa do livro O Vale dos Sinos Mudos"
  //   },
  //   {
  //     titulo: "Lâmina de Sal",
  //     subTexto: "Em um deserto de sal onde antes existia um oceano, uma mercenária carrega uma espada forjada com as lágrimas de uma deusa afogada. Cada batalha a deixa mais perto de descobrir quem drenou o mar, e por quê.",
  //     img: imgLivro2,
  //     alt: "Capa do livro Lâmina de Sal"
  //   },
  //   {
  //     titulo: "A Biblioteca de Ossos",
  //     subTexto: "Sob o deserto de Migrath existe uma biblioteca onde cada livro é escrito nos ossos de quem o leu. Um jovem escriba entra para recuperar uma única página, mas quanto mais lê, mais difícil se torna lembrar de sair.",
  //     img: imgLivro3,
  //     alt: "Capa do livro A Biblioteca de Ossos"
  //   },
  //   {
  //     titulo: "Sob o Olho de Hvaral",
  //     subTexto: "Todos os habitantes de Hvaral crescem sabendo que o grande olho de pedra no centro da cidade nunca dorme. Mas quando ele pisca pela primeira vez em mil anos, ninguém sabe se deve ter medo ou esperança.",
  //     img: imgLivro1,
  //     alt: "Capa do livro Sob o Olho de Hvaral"
  //   },
  //   {
  //     titulo: "Crônicas de Eldrimar",
  //     subTexto: "Uma coletânea de relatos de viajantes que atravessaram o reino de Eldrimar, cada um contando uma versão diferente da mesma guerra. Aos poucos, o leitor percebe que apenas um deles está dizendo a verdade, e ele não sobreviveu para contá-la.",
  //     img: imgLivro2,
  //     alt: "Capa do livro Crônicas de Eldrimar"
  //   },
  //   {
  //     titulo: "O Pacto das Sombras Longas",
  //     subTexto: "Cada sombra de Dunmere vive sob um acordo antigo: servir seu dono de dia e descansar à noite. Quando uma delas se recusa a voltar, a cidade inteira precisa descobrir o que acontece quando o pacto é quebrado.",
  //     img: imgLivro3,
  //     alt: "Capa do livro O Pacto das Sombras Longas"
  //   },
  //   {
  //     titulo: "Lanternas de Tharsis",
  //     subTexto: "Na cidade flutuante de Tharsis, cada morador carrega uma lanterna que guarda um pedaço de sua alma. Uma ladra especializada em apagar luzes alheias descobre que a sua própria nunca se acendeu.",
  //     img: imgLivro1,
  //     alt: "Capa do livro Lanternas de Tharsis"
  //   },
  //   {
  //     titulo: "O Rei Sem Nome",
  //     subTexto: "Um trono vazio, uma coroa enferrujada e um reino que nunca soube quem o governava. Três herdeiros disputam a sucessão sem perceber que o rei nunca morreu, apenas esqueceu quem era.",
  //     img: imgLivro2,
  //     alt: "Capa do livro O Rei Sem Nome"
  //   },
  //   {
  //     titulo: "Ecos de Dun-Karath",
  //     subTexto: "As minas de Dun-Karath foram seladas depois que os mineiros começaram a ouvir suas próprias vozes vindas das profundezas. Anos depois, uma equipe de resgate desce ao escuro e descobre que os ecos têm respondido a perguntas que ninguém fez.",
  //     img: imgLivro3,
  //     alt: "Capa do livro Ecos de Dun-Karath"
  //   },
  //   {
  //     titulo: "A Estrada dos Mil Corvos",
  //     subTexto: "Quem percorre a estrada de Karrow é seguido por corvos, e cada corvo carrega a lembrança de um viajante que não chegou ao destino. Uma peregrina decide caminhar até o fim, mesmo sabendo que o último corvo ainda não escolheu quem seguir.",
  //     img: imgLivro1,
  //     alt: "Capa do livro A Estrada dos Mil Corvos"
  //   },
  //   {
  //     titulo: "Jardim de Vidro",
  //     subTexto: "Em uma terra onde as flores são feitas de vidro e cortam quem se aproxima demais, uma jardineira cuida das últimas pétalas vivas. Ela sabe que a beleza do jardim tem um preço, e que alguém, em algum lugar, vem cobrando-o em segredo.",
  //     img: imgLivro2,
  //     alt: "Capa do livro Jardim de Vidro"
  //   },
  //   {
  //     titulo: "O Cartógrafo de Marés",
  //     subTexto: "Um cartógrafo é contratado para mapear um oceano que muda de lugar a cada maré. Sua jornada o leva a ilhas que só existem por uma noite e a um mapa que parece se desenhar sozinho.",
  //     img: imgLivro3,
  //     alt: "Capa do livro O Cartógrafo de Marés"
  //   },
  //   {
  //     titulo: "Brasas de Kaldrun",
  //     subTexto: "O vulcão de Kaldrun não entra em erupção há trezentos anos, mas as brasas em seu interior nunca se apagaram. Quando uma ferreira descobre que o fogo responde ao seu martelo, ela percebe que alguém dormindo lá embaixo acaba de ouvir.",
  //     img: imgLivro1,
  //     alt: "Capa do livro Brasas de Kaldrun"
  //   },
  //   {
  //     titulo: "O Menino e o Leviatã",
  //     subTexto: "Um garoto de uma vila costeira faz amizade com uma criatura que os adultos juram ser apenas uma lenda. Conforme a amizade cresce, também crescem os boatos de que o mar está prestes a cobrar o que lhe é devido.",
  //     img: imgLivro2,
  //     alt: "Capa do livro O Menino e o Leviatã"
  //   },
  //   {
  //     titulo: "Terra de Ninguém",
  //     subTexto: "Entre dois reinos em guerra existe uma faixa de terra que nenhum exército ousa pisar. É lá que um grupo de desertores se refugia, descobrindo que o silêncio daquele lugar esconde algo pior que qualquer batalha.",
  //     img: imgLivro3,
  //     alt: "Capa do livro Terra de Ninguém"
  //   },
  //   {
  //     titulo: "A Forja Adormecida",
  //     subTexto: "Sob uma montanha de gelo repousa a forja de um deus esquecido, ainda quente depois de milênios. Um aprendiz de ferreiro tropeça em sua entrada e acaba herdando uma ferramenta que molda mais que metal.",
  //     img: imgLivro1,
  //     alt: "Capa do livro A Forja Adormecida"
  //   },
  //   {
  //     titulo: "Pétalas de Ferrugem",
  //     subTexto: "Em um mundo onde as máquinas antigas começaram a florescer, a ferrugem se espalha como um jardim sobre as cidades abandonadas. Uma sucateira segue as flores até o coração de um autômato que ainda sonha.",
  //     img: imgLivro2,
  //     alt: "Capa do livro Pétalas de Ferrugem"
  //   },
  //   {
  //     titulo: "O Segredo do Poço Seco",
  //     subTexto: "O poço no centro da vila secou na mesma noite em que a velha curandeira desapareceu. Três crianças decidem descer por ele e descobrem que a água nunca foi embora, apenas mudou de lugar.",
  //     img: imgLivro3,
  //     alt: "Capa do livro O Segredo do Poço Seco"
  //   },
  //   {
  //     titulo: "Vigília no Pântano Cinzento",
  //     subTexto: "Os guardas do posto avançado de Morrow vigiam um pântano onde a névoa nunca se dissipa. Cada noite, um deles não volta do turno, e os que sobram começam a duvidar de quem realmente está montando guarda.",
  //     img: imgLivro1,
  //     alt: "Capa do livro Vigília no Pântano Cinzento"
  //   },
  //   {
  //     titulo: "Rios de Obsidiana",
  //     subTexto: "Depois da última erupção, os rios de Ashenreach correm em pedra negra e brilhante. Uma tribo de nômades segue o curso congelado em busca da nascente, onde dizem que a terra ainda se lembra de como era antes do fogo.",
  //     img: imgLivro2,
  //     alt: "Capa do livro Rios de Obsidiana"
  //   },
  //   {
  //     titulo: "A Dança dos Sem Rosto",
  //     subTexto: "Uma vez por ano, a cidade de Veyra celebra um festival em que todos usam máscaras e ninguém pode perguntar quem está por trás delas. Neste ano, uma das máscaras não cobre nenhum rosto.",
  //     img: imgLivro3,
  //     alt: "Capa do livro A Dança dos Sem Rosto"
  //   },
  //   {
  //     titulo: "Herdeiros da Aurora Pálida",
  //     subTexto: "Os últimos descendentes de um povo que adorava o primeiro amanhecer descobrem que o sol anda demorando cada vez mais para nascer. Cabe a eles refazer um antigo ritual antes que a noite se torne permanente.",
  //     img: imgLivro1,
  //     alt: "Capa do livro Herdeiros da Aurora Pálida"
  //   },
  //   {
  //     titulo: "O Grito da Montanha Oca",
  //     subTexto: "A montanha de Gharn é oca por dentro, e quem passa por perto à noite jura ouvir um grito vindo das profundezas. Uma expedição de estudiosos sobe para investigar, mas apenas o eco retorna.",
  //     img: imgLivro2,
  //     alt: "Capa do livro O Grito da Montanha Oca"
  //   },
  //   {
  //     titulo: "Ninho de Cinzas",
  //     subTexto: "Uma fênix ferida se refugia em um vilarejo remoto, e a criança que a encontra decide escondê-la dos caçadores. Mas cada dia que a ave passa ali, o vilarejo inteiro começa a esquecer como é sentir frio.",
  //     img: imgLivro3,
  //     alt: "Capa do livro Ninho de Cinzas"
  //   },
  //   {
  //     titulo: "A Cidade que Dormia de Pé",
  //     subTexto: "Quando um viajante chega a Somnar, encontra todos os habitantes parados no meio de suas tarefas, de olhos abertos e respirando devagar. Para descobrir o que os prendeu, ele precisa adormecer também.",
  //     img: imgLivro1,
  //     alt: "Capa do livro A Cidade que Dormia de Pé"
  //   },
  //   {
  //     titulo: "Mercadores de Sonhos",
  //     subTexto: "Uma caravana atravessa os reinos vendendo sonhos em frascos de vidro, cada um com um preço que não se paga em moedas. Uma jovem aprendiz percebe que o estoque está acabando, e que alguém vem roubando os sonhos de volta.",
  //     img: imgLivro2,
  //     alt: "Capa do livro Mercadores de Sonhos"
  //   },
  //   {
  //     titulo: "Entre Dois Crepúsculos",
  //     subTexto: "Em uma terra onde o dia dura apenas o espaço entre dois crepúsculos, os habitantes aprenderam a viver em um eterno entardecer. Uma estranha chega afirmando ter visto o meio-dia, e ninguém sabe se ela é louca ou profeta.",
  //     img: imgLivro3,
  //     alt: "Capa do livro Entre Dois Crepúsculos"
  //   },
  //   {
  //     titulo: "O Último Bardo de Sylvarin",
  //     subTexto: "Quando o último bardo de Sylvarin morre, suas canções começam a desaparecer da memória de todos. Seu aprendiz tem uma única estação para reunir os versos perdidos, antes que a história do reino seja esquecida.",
  //     img: imgLivro1,
  //     alt: "Capa do livro O Último Bardo de Sylvarin"
  //   },
  //   {
  //     titulo: "Presas de Gelo",
  //     subTexto: "Nas terras geladas do norte, uma matilha de lobos gigantes caça apenas os que carregam sangue de reis. Uma princesa fugitiva precisa atravessar o inverno mais longo da história com eles em seu encalço.",
  //     img: imgLivro2,
  //     alt: "Capa do livro Presas de Gelo"
  //   },
  //   {
  //     titulo: "A Dívida dos Deuses Menores",
  //     subTexto: "Os deuses menores, esquecidos por todos, decidem cobrar de um mortal aquilo que lhes foi prometido séculos atrás. Ele tem uma única noite para descobrir o que prometeram em seu nome, e a quem.",
  //     img: imgLivro3,
  //     alt: "Capa do livro A Dívida dos Deuses Menores"
  //   },
  //   {
  //     titulo: "Sal e Estrelas",
  //     subTexto: "Em uma ilha onde o sal é a única moeda e as estrelas guiam todas as decisões, uma astrônoma percebe que o céu está mudando. Ninguém acredita nela até a primeira constelação desaparecer.",
  //     img: imgLivro1,
  //     alt: "Capa do livro Sal e Estrelas"
  //   },
  //   {
  //     titulo: "Névoa sobre Brannoch",
  //     subTexto: "A névoa que cobre a cidade de Brannoch chegou numa manhã e nunca foi embora. Os moradores aprenderam a andar guiados por cordas e sinos, até que uma das cordas começa a levar para um lugar que não existia no mapa.",
  //     img: imgLivro2,
  //     alt: "Capa do livro Névoa sobre Brannoch"
  //   },
  //   {
  //     titulo: "O Guardião do Limiar",
  //     subTexto: "Há séculos, um guardião impede que algo atravesse uma porta no meio da floresta, e nunca soube o que há do outro lado. Quando uma viajante bate à porta pedindo abrigo, ele precisa decidir em quem confiar.",
  //     img: imgLivro3,
  //     alt: "Capa do livro O Guardião do Limiar"
  //   },
  //   {
  //     titulo: "Cantigas do Deserto Vermelho",
  //     subTexto: "Os nômades do Deserto Vermelho contam que as dunas cantam quando alguém está prestes a morrer. Uma caravana inteira decide ignorar o aviso, até a música ficar alta demais para ser abafada.",
  //     img: imgLivro1,
  //     alt: "Capa do livro Cantigas do Deserto Vermelho"
  //   },
  //   {
  //     titulo: "A Chama que Não Aquece",
  //     subTexto: "Uma chama azul surge no meio de uma vila assolada pelo inverno, mas nenhum calor vem dela. Enquanto o povo se divide entre adorá-la e apagá-la, um órfão descobre que ela só brilha quando alguém está prestes a partir.",
  //     img: imgLivro2,
  //     alt: "Capa do livro A Chama que Não Aquece"
  //   },
  //   {
  //     titulo: "Marcados pelo Eclipse",
  //     subTexto: "Todas as crianças nascidas durante o último eclipse carregam uma marca no pulso que ninguém sabe explicar. Agora adultas, elas começam a ter o mesmo sonho, e um lugar para onde precisam ir.",
  //     img: imgLivro3,
  //     alt: "Capa do livro Marcados pelo Eclipse"
  //   },
  //   {
  //     titulo: "O Peso da Coroa Quebrada",
  //     subTexto: "Depois da queda do império, cada fragmento da coroa real foi espalhado pelos quatro cantos do continente. Uma ex-guarda real decide reuni-los, sem saber se pretende restaurar o reino ou enterrá-lo de vez.",
  //     img: imgLivro1,
  //     alt: "Capa do livro O Peso da Coroa Quebrada"
  //   },
  //   {
  //     titulo: "Onde Nascem as Tempestades",
  //     subTexto: "Os marinheiros dizem que existe um lugar no oceano onde as tempestades são geradas, guardado por algo que não deseja ser encontrado. Uma capitã sem nada a perder decide navegar até lá, levando a tripulação que ainda lhe resta.",
  //     img: imgLivro2,
  //     alt: "Capa do livro Onde Nascem as Tempestades"
  //   }
  // ]


  const livrosPrincipais = [
    {
      titulo: "Elfenheim",
      subTexto: "Um livro que segue as desventuras de um jovem elfo que foi tirado cedo demais de sua casa, tendo sido atacado enquanto explorava a floresta que cercava seu vilarejo, levado para um calabouço após ter sido capturado durante o ataque, planejado por escravistas que planejavam vende-lo para os nobres.",
      img: imgLivro1,
      alt: "Capa do livro Elfenheim"
    },
    {
      titulo: "Rotalström",
      subTexto: "A história segue um jovem menino, que há muito tempo se encontrou perdido entre os mundos após uma falha em um dos seus feitiços, passando seu tempo explorando este lugar, fraturado entre o tempo e o espaço, onde cima e baixo se distorcem e o próprio tempo se confunde.",
      img: imgLivro2,
      alt: "Capa do livro Rotalström"
    },
    {
      titulo: "Azafure",
      subTexto: "Uma cidade enterrada sob o enxofre de um vulcão, onde se segue o cotidiano de seus habitantes, os quais foram tingidos de cinzas e forjados nas chamas azuis de suas próprias forjas.",
      img: imgLivro3,
      alt: "Capa do livro Azafure"
    }
  ]

  return (
    <div>
      <Topo />
      <div className="Corpo-Hero">
        <HeroCircular />
      </div>
      <Sobre
        titulo={["Bem vindo à", "Forte Saber"]}
        texto="Aqui na forte saber, nossos livros apresentnam as histórias de mundos há muito esquecidos, e onde nosso mérito não vem através de quão grande nosso catalogo é, mas sim de quão bem conseguimos preservar as histórias e tradições."
      />

      {livro.map((livroAtual, index) => (
        <div className="Corpo-Hero" key={index}>
          {index % 2 === 0 ? (
            <ContainerLivro
              text={livroAtual.titulo}
              subText={livroAtual.subTexto}
              img={livroAtual.img}
              alt={livroAtual.alt}
            />
          ) : (
            <ContainerLivroReverso
              text={livroAtual.titulo}
              subText={livroAtual.subTexto}
              img={livroAtual.img}
              alt={livroAtual.alt}
            />
          )}
        </div>
      ))}

      <Sobre
        titulo={["Sobre nós"]}
        texto="Na forte saber, uma das coisas que mais valorizamos é a preservação das histórias e tradições de mundos que não são mais lembrados por muitos, esquecidos pelo tempo ou apagados por outras civilizações, por isso, nos esforçamos para que possamos manter os registros de como as coisas aconteceram e como as coisas eram feitas nesses mundos, cada detalhe sendo essencial, por isso, desenvolvemos especialmente o sistema o Sistema Onírico de Narrativas e Herança Encantada, conhecido como S.O.N.H.E.."
      />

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