import './ImagenProducto.css'
export function ImagenProducto(props){
    
    const calcularDescuento = (precioOriginal, precioOferta) => {
    return Math.round(
        ((precioOriginal - precioOferta) / precioOriginal) * 100
    );
    };

    return (
        <article className="product-card">
            <div className="product-image">
                <span className="product-badge">-{calcularDescuento(props.producto.precioNormal, props.producto.precioOferta)}% OFF</span>

                <button className="favorite-button" aria-label="Agregar a favoritos">
                ♥
                </button>

                <img
                src={props.producto.imagen.src}
                alt={props.producto.imagen.alt}
                title={props.producto.title}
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
                <small>({props.producto.cantidadResenas} reseñas)</small>
                </div>

                <div className="product-footer">
                <div className="product-pricing">
                    <span className="old-price">${props.producto.precioNormal.toLocaleString("es-CL")}</span>
                    <strong className="current-price">${props.producto.precioOferta.toLocaleString("es-CL")}</strong>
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
