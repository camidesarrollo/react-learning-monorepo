import './ImagenProducto.css'
export function ImagenProducto(props){
    return (
        <article className="product-card">
            <div className="product-image">
                <span className="product-badge">-58% OFF</span>

                <button className="favorite-button" aria-label="Agregar a favoritos">
                ♥
                </button>

                <img
                src={props.producto.imagen.src}
                alt={props.producto.imagen.alt}
                title={props.producto.imagen.title}
                />
            </div>

            <div className="product-details">
               <span className="product-category">
                    {props.producto.categorias.map((item, index) => (
                        <span key={index}>
                            {item.toUpperCase()}
                            {index < props.producto.categorias.length - 1 && " · "}
                        </span>
                    ))}
                </span>

                <h3 className="product-title">
                {props.producto.title}
                </h3>

                <p className="product-description">
                    {props.producto.description}
                </p>

                <div className="product-rating">
                <span>★★★★★</span>
                <small>({props.producto.cantidadReseña} reseñas)</small>
                </div>

                <div className="product-footer">
                <div className="product-pricing">
                    <span className="old-price">${props.producto.precioNormal}</span>
                    <strong className="current-price">${props.producto.precioOferta}</strong>
                </div>

                <button className="cart-button">
                    <span>＋</span>
                    Agregar
                </button>
                </div>
            </div>
            </article>
    )
}