import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


function ProductDetailsPage() {
  const param = useParams();
  console.log(param)
  // The state variable `product` is currently an empty object {},
  // but you should use it to store the response from the Fake Store API (the product details).
  const [product, setProduct] = useState(null);
  useEffect(() =>{
    fetch(`https://fakestoreapi.com/products/${param.productId}`).then(res => res.json()).then(resp =>{
      setProduct(resp);
    })
  console.log(product)
  }, [])


  if (!product) return null
  return (
    <div className="ProductDetailsPage">
     <div><img src={product.image} alt="" width="250px"/></div>
     <div style={{backgroundColor: "lightblue", width:"400px"}}>
      {product.category}
     </div>
     <div><h2>{product.title}</h2></div>
     <div> <p>{product.description}</p> <p style={{color:"navy"}}>{product.price}</p></div>
    </div>
    
  );
}

export default ProductDetailsPage;
