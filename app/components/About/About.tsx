import React from 'react';
import './About.css';

type Props = {
  title?: string;
  content: {
    introduction: string;
    background: string;
    interests: string[];
    skills: string[];
    personalNote: string;
  };
};

export default function About({ 
  title = "About Me", 
  content 
}: Props) {
  return (
    <div className="about">
      <h3 className="about-title">{title}</h3>
      <div className="about-content">
        <div className="about-section">
          <p className="about-introduction">
            {content.introduction}
          </p>
        </div>
        
        <div className="about-section">
          <h4 className="about-section-title">Background</h4>
          <p className="about-text">
            {content.background}
          </p>
        </div>
        
        <div className="about-section">
          <h4 className="about-section-title">Interests</h4>
          <div className="about-tags">
            {content.interests.map((interest, index) => (
              <span key={index} className="about-tag interest-tag">
                {interest}
              </span>
            ))}
          </div>
        </div>
        
        <div className="about-section">
          <h4 className="about-section-title">Skills</h4>
          <div className="about-tags">
            {content.skills.map((skill, index) => (
              <span key={index} className="about-tag skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>
        
        <div className="about-section">
          <p className="about-personal-note">
            {content.personalNote}
          </p>
        </div>
      </div>
    </div>
  );
}
