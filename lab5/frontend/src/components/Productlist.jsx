
import Product from "./Product";
import { useState, useEffect } from "react";

const ProductList = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            const resp = await fetch("https://dummyjson.com/products");

            if (!resp.ok) {
                throw new Error("Products not able to fetch");
            }

            const data = await resp.json();

            console.log(data.products);
            setProducts(data.products);
        };

        fetchProducts();
    }, []);

    return (
        <>
            <h1>Total {products.length} products found</h1>

            {
                products.map((item) => (
                    <Product key={item.id} {...item} />
                ))
            }
        </>
    );
};

export default ProductList;
