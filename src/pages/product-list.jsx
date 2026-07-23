import { useEffect, useState } from "react";
import { products } from "../data/product";

function ProductList() {
    const [items, setItems] = useState([]);

    function GetProducts() {
        setItems(products);
    }

    useEffect(() => {
        GetProducts();
    }, []);
  return (
    <div>
      <h1>ProductList</h1>
      {items.length > 0 && 
        <div className="row">
            {items.map((i) => (
                <div className="col-4" key={i.id}>
                    <div className="card">
                        <img src={i.image} className="card-img-top" alt="..." />
                        <div className="card-body">
                            <h5 className="card-title">{i.title}</h5>
                            <p className="card-text">{i.description}</p>
                            <a href={'/product/' + i.id} className="btn btn-primary">Go somewhere</a>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        }
    </div>
  );
}

export default ProductList;