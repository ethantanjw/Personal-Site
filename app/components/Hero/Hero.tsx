"use client";

import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import './Hero.css';
import { Typewriter } from 'react-simple-typewriter'

type Props = {
  data: {
    name: string;
    brief: string;
    heroButtons: Array<{
      id: number;
      text: string;
      type: string;
    }>;
    contactLinks: Array<{
      id: number;
      text: string;
      url: string;
      icon: string;
    }>;
  };
};

export default function Hero({ data }: Props) {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsContactModalOpen(false);
      }
    }

    if (isContactModalOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isContactModalOpen]);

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
            <h1> Hello! <br />
                <Typewriter
                    words={[
                        "I'm Ethan",
                    ]}
                    loop={Infinity}
                    cursor
                    cursorStyle="|"
                    typeSpeed={120}
                    deleteSpeed={60}
                    delaySpeed={1000}
                />
            </h1>
        <p className="paragraph-large">{data.brief}</p>
        <div id="hero-buttons-container">
          {data.heroButtons.map((buttonData) => (
            <div key={buttonData.id} className="hero-button-wrapper" ref={buttonData.type === "contact" ? dropdownRef : null}>
              <button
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
              </button>
              
              {/* Contact Dropdown */}
              {buttonData.type === "contact" && isContactModalOpen && (
                <div className="contact-dropdown">
                  {data.contactLinks.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link"
                      onClick={() => setIsContactModalOpen(false)}
                    >
                      <Image
                        src={link.icon}
                        alt={`${link.text} icon`}
                        width={24}
                        height={24}
                        className="contact-icon"
                      />
                      <span>{link.text}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
