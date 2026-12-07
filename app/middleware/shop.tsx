"use client";
import { useEffect, useState } from "react";

interface ShopData {
  id: number;
  image: string;
  alt: string;
  title: string;
  description: string;
  price: number;
}

// Get all the product frome a spécifique catégorie
export function GetShops(category: string) {
  const [data, setData] = useState<ShopData[]>([]);

  useEffect(() => {
    fetch(`http://192.168.1.28:3000/api/shop/${category}`)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
      });
  }, [category]);

  return data;
}

// Get spécifique product id from the db
export function GetShopsById(category: string, id: number) {
  const [data, setData] = useState<ShopData[]>([]);
  useEffect(() => {
    fetch(`http://192.168.1.28:3000/api/shop/${category}/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
      });
  }, [category, id]);

  return data;
}
