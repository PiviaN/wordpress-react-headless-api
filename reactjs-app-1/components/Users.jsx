import { useState, useEffect } from "react";

function Users() {
  const [products, setProducts] = useState([]);

  const handleLoadProducts = async () => {
    await fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  };

  useEffect(() => {
    handleLoadProducts();
  }, []);

  return (
    <>
      <h1 className="underline font-semibold text-amber-300">Hello world!</h1>
      <button onClick={handleLoadProducts}>Load Products</button>

      {products.length > 0
        ? products.map((product, index) => (
            <li key={index}>{product.title} </li>
          ))
        : "No products found"}
    </>
  );
}

export default Users;
