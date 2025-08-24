"use client"

import Image from "next/image"
import { useState } from "react";

export default function Hero() {
    const [isFull, setIsFull] = useState(true);
    return (
        <div 
        className={`hero-container ${
          isFull
            ? " "
            : "shadow-lg mt-0 rounded-none fixed top-0 left-0 w-screen h-screen p-4 bg-gray-500/80 border-none z-[3]"
        }`}>
        <button
          type="button"
          aria-label={isFull ? "Zoom out" : "Zoom in"}
          className="img-action"
          onClick={() => setIsFull((v) => !v)}
        >
            <Image
              src="/icons/circle.svg"
              alt="circle"
              width={24}
              height={24}
              priority
              
            />
        </button>
          {isFull ? (
            <Image
              src="/images/hero.jpg"
              alt="Main photo"
              fill
              priority
              className="hero-img"
            />
          ) : (
            <Image
              src="/images/hero.jpg"
              alt="Main photo"
              width={1200}
              height={600}
              priority
              className="hero-img w-full h-auto "
            />
          )}
          <div className="hero-desc">
            <h1 className="heto-title font-geometria font-medium text-2xl">Лето в каждом лепестке</h1>
            <p className="hero-txt font-geometria font-light text-base">Доставка в серебряной коробке — в любой уголок Москвы</p>
          </div>
      </div>
    )    
}