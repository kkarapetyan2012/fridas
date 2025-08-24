"use client";

import { useState } from "react";
import { useCheckPath } from "@/hooks/useCheckPath";
import { products } from "@/data/products";
import ProductItemPage from "../components/ProductItem";

export default function ProductListPage() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [fullScreenId, setFullScreenId] = useState<number | null>(null);
  const isProductList = useCheckPath("/product-list");

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleFull = (id: number) => {
    setFullScreenId((prev) => (prev === id ? null : id));
  };

  return (
    <div>
      {isProductList && <div>Categories block here</div>}
      <ul className="home-page-product-list">
        {products.map((prod) => {
          const isFavorite = favorites.includes(prod.id);
          const isFull = fullScreenId === prod.id;
          return (
            <ProductItemPage 
              prod={prod} 
              key={prod.id} 
              isFull={isFull}
              isFavorite={isFavorite} 
              isProductList={isProductList} 
              toggleFavorite={toggleFavorite} 
              toggleFull={() => toggleFull(prod.id)}
            />
          );
        })}
      </ul>
    </div>
  );
}
