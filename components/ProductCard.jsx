import React from 'react'

const ProductCard = ({ product: { title, image, price, description }}) => {
    return(
        <div className='product-card'>
            <img src={image ? image : '/no-image.jpg'} alt={title} />

            <div>
                <h3>{title}</h3>
                
                <div>
                    <div className='rating'>
                        <p>{price ? price.toFixed(2) : 'N/A'}</p>
                    </div>

                    <span>.</span>

                    <p>
                        {original_language}
                    </p>

                    <span>.</span>

                    <p>
                        {release_date ? release_date.split('-')[0] : 'N/A'}
                    </p>

                    <p>
                        {description ? description.substring(0, 100) + '...' : 'No description available.'}
                    </p>

                </div>


            </div>


        </div>
    )
}

export default ProductCard
