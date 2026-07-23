import { useEffect, useState } from "react";
import { products } from "../data/product";
import { useParams } from "react-router-dom";
function Product() {
    const [product, setProduct] = useState({});
    const { id } = useParams();

    useEffect(() => {
        const foundProduct = products.find((p) => p.id === parseInt(id));
        if (foundProduct) {
            setProduct(foundProduct);
        }
    }, [id]);

    return (
        <div>
            <h1>Product</h1>
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <img src={product.image} alt={product.title} />
        </div>
    );
}

export default Product;