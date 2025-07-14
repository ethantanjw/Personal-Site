import React from 'react';
import Image from 'next/image';
import './WorkExperience.css';

type WorkExperienceItem = {
  id: number;
  title: string;
  company: string;
  start: string;
  end: string;
  description: string;
  technologies: string;
  link: string;
  icon: string;
};

type Props = {
  title?: string;
  experiences: WorkExperienceItem[];
};

export default function WorkExperience({ 
  title = "Experience", 
  experiences 
}: Props) {
  return (
    <div className="work-experience">
      <h3 className="work-experience-title">{title}</h3>
      <div className="work-experience-list">
        {experiences.map((job) => (
          <div
            className="work-experience-item"
            key={job.id}
          >
            <div className="work-experience-content">
              <div className="work-experience-header">
                <div className="work-experience-icon">
                  <Image
                    src={job.icon}
                    alt={`${job.company} logo`}
                    width={48}
                    height={48}
                    className="company-icon"
                  />
                </div>
                <div className="work-experience-info">
                  <h4 className="work-experience-job-title">
                    {job.title}
                  </h4>
                  <p className="work-experience-company">
                    {job.company}
                  </p>
                  {job.description && (
                    <p className="work-experience-description">
                      {job.description}
                    </p>
                  )}
                  {job.technologies && (
                    <p className="work-experience-technologies">
                      <span className="technologies-label">Technologies:</span> {job.technologies}
                    </p>
                  )}
                  <div className="work-experience-learn-more">
                    <a 
                      href={job.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="learn-more-link"
                    >
                      Link
                    </a>
                  </div>
                </div>
              </div>
              <p className="work-experience-dates">
                {job.start} - {job.end}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
