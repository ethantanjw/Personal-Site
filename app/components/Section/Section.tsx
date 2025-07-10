import React from 'react';
import './Section.css';

type Props = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export default function Section({ id, className = '', children }: Props) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="section-container">
        {children}
      </div>
    </section>
  );
}
