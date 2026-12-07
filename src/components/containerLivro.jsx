//import './App.css'

function ContainerLivro({ text, subText, img, alt, side }) {
    if (!side) {
        return (
            <div className="MainContLivro">
                <div className='containerLivro'>
                    <div className='innerContLivro'>
                        <img className='livroImg' src={img} alt={alt} />
                    </div>
                </div>
                <div className="leftContText">
                    <div className="TopTextLivro">
                        <h1>{text}</h1>
                    </div>
                    <div className="lowerTextLivro">
                        <h3>{subText}</h3>
                    </div>

                </div>
            </div>
        )
    } else {
        return (
            <div className="MainContLivro MainContLivroReverso">
                <div className="leftContText">
                    <div className="TopTextLivro">
                        <h1>{text}</h1>
                    </div>
                    <div className="lowerTextLivro">
                        <h3>{subText}</h3>
                    </div>
                </div>
                <div className='containerLivro'>
                    <div className='innerContLivro'>
                        <img className='livroImg' src={img} alt={alt} />
                    </div>
                </div>
            </div>
        )
    }
}

export default ContainerLivro