"use client";

import Image from 'next/image';
import { useState } from 'react';
import './Hero.css';

type Props = {
  data: {
    name: string;
    brief: string;
    heroButtons: Array<{
      id: number;
      text: string;
      type: string;
    }>;
  };
};

export default function Hero({ data }: Props) {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);

  return (
    <div id="hero">
      <div id="hero-right">
        <div id="hero-card">
          <Image
            id="hero-image"
            src="/ethan_animated.jpeg"
            alt={`${data.name} - Profile Picture`}
            width={319}
            height={387}
            priority
          />
        </div>
      </div>
      <div id="hero-left">
        <h1>
          Hello,
          <br />
          I'm {data.name}
        </h1>
        <p className="paragraph-large">{data.brief}</p>
        <div id="hero-buttons-container">
          {data.heroButtons.map((buttonData) => (
            <button
              key={buttonData.id}
              className="hero-button"
              onClick={() => {
                if (buttonData.id === 0) {
                  setIsContactModalOpen(!isContactModalOpen);
                } else {
                  setIsAboutModalOpen(!isAboutModalOpen);
                }
              }}
            >
              <span>{buttonData.text}</span>
              <span className="button-plus">+</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
