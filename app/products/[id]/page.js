"use client";
import { useEffect, useState, useContext } from "react";
import { useParams } from "next/navigation";
import { CartContext } from "@/app/context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10 text-black">
      <img src={product.image} className="h-64 mx-auto" />
      <h2 className="text-xl font-bold">{product.title}</h2>
      <p>{product.description}</p>
      <p className="font-semibold">₹ {product.price}</p>

      <button className="bg-black text-white px-4 py-2 mt-4" onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}
