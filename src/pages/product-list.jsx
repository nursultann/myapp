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
            {items.map((item) => (
                <div className="col-4" key={item.id}>
                    <div className="card">
                        <img src={item.image} className="card-img-top" alt="..." />
                        <div className="card-body">
                            <h5 className="card-title">{item.title}</h5>
                            <p className="card-text">{item.description}</p>
                            <a href="#" className="btn btn-primary">Go somewhere</a>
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