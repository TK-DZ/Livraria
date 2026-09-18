//import './App.css'

function containerLivro({img, alt}) {
    return (
        <div className='containerLivro'>
            <div className='innerContLivro'>
                <img className='livroImg' src={img} alt={alt} />
            </div>
        </div>
    )
}

export default containerLivro