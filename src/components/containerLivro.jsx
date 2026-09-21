//import './App.css'

function containerLivro({ text, subText, img, alt }) {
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
}

export default containerLivro