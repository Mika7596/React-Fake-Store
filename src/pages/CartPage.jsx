import { useEffect, useState } from "react";

function CartPage() {
  const randomId = Math.floor(Math.random() * 7) + 1;
  const [randomCart, setRandomCart] = useState(null);
  const [products, setProducts] = useState([])
  useEffect(() => {
    fetch(`https://fakestoreapi.com/carts/${randomId}`)
      .then((res) => res.json())
      .then((resp) => {
        if (resp && Array.isArray(resp.products)) {setRandomCart(resp.products);}
        console.log(resp);
      });
  }, []);

    useEffect(() => {
    if (!randomCart || randomCart.length == 0) return;
    const productsArr = []

    randomCart.forEach((p) => {
      fetch(`https://fakestoreapi.com/products/${p.productId}`)
        .then((res) => res.json())
        .then((resp) => {
                productsArr.push(resp)
                if (productsArr.length === randomCart.length) {
                        setProducts(productsArr);
                        console.log(productsArr);
                      }
        });
    });
  }, [randomCart]);
  if (!randomCart || !products) {
    return <div>Loading Cart</div>;
  }
 return (
    <div>
        {products.map(product => (
            <div key={product.id} className="ProductDetailsPage">
            <div><img src={product.image} alt="" width="250px"/></div>
     <div style={{backgroundColor: "lightblue", width:"400px"}}>
       {product.category}
     </div>
      <div><h2>{product.title}</h2></div> 
      <div> <p>{product.description}</p> <p style={{color:"navy"}}>{product.price}</p></div>
        </div>))}

    </div>
  );
}

export default CartPage;
