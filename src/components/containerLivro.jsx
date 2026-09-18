//import './App.css'

function containerLivro({ text, subText, img, alt }) {
    return (
        <div className="MainContLivro">
            <div className="rightContText">
                <h1>{text}</h1>
                <h3>{subText}</h3>
            </div>

            <div className='containerLivro'>
                <div className='innerContLivro'>
                    <img className='livroImg' src={img} alt={alt} />
                </div>
            </div>
        </div>
    )
}

export default containerLivro