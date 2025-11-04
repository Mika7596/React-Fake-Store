import { useEffect } from "react";
import { Link } from "react-router-dom";

function ProductListPage({products, setProducts}) {
  // The state variable `products` is currently an empty array [],
  // but you should use it to store the response from the Fake Store API (the list of products).

  // To fetch the list of products, set up an effect with the `useEffect` hook:
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((res) => {
        setProducts(res);
        console.log(res);
      })
      .catch((err) => console.log(err));
  }, []);
  if (!products) return <h2>Loading data...</h2>;

  return (
    <div className="ProductListPage">
      {products.map((elem) => (
        <Link to={`/product/details/${elem.id}`} key={elem.id}>
          <div className="product-card">
            <div className="img-container">
              <img src={elem.image} alt="Image not loaded" />
            </div>
            <div>
              <h3>{elem.title}</h3>
            </div>
            <div>{elem.category}</div>
            <div>{elem.price}</div>
            <div>{elem.description}</div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default ProductListPage;
