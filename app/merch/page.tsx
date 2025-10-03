"use client";
import React from 'react'
import { useState } from "react";
import MerchCards from '../components/MerchCard';

const Page = () => {
  const [price, SetPrice] = useState(0);

  const merchItems = [
    {
      title: "F1 Racing Cap",
      price: 29.99,
      imageUrl: "/cap.jpeg",
      description: "Official Formula 1 Racing Cap",
      Rating : 4.5
    },
    {
      title: "Premium Racing Cap",
      price: 34.99,
      imageUrl: "/cap.jpeg",
      description: "Premium Edition F1 Cap",
      Rating : 4.5
    },
    {
      title: "Limited Edition Cap",
      price: 39.99,
      imageUrl: "/cap.jpeg",
      description: "Limited Collection Racing Cap",
      Rating: 4.5,
    },
    {
      title: "Team Cap",
      price: 32.99,
      imageUrl: "/cap.jpeg",
      description: "Official Team Racing Cap",
      Rating: 4.6,
    },
    {
      title: "Vintage Racing Cap",
      price: 29.99,
      imageUrl: "/cap.jpeg",
      description: "Classic F1 Cap Design",
      Rating: 4.6,
    },
    {
      title: "Special Edition Cap",
      price: 36.99,
      imageUrl: "/cap.jpeg",
      description: "Special Edition Racing Cap",
      Rating: 4.6,
    }
  ];

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6'>
      {merchItems.map((item, index) => (
        <MerchCards
          key={index}
          ProdName={item.title}
          price={item.price}
          ImageUrl={item.imageUrl}
          Description={item.description}
          Rating={item.Rating}
        />
      ))}
    </div>
  )
}

export default Page