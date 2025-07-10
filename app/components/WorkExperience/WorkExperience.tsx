import React from 'react';
import './WorkExperience.css';

type WorkExperienceItem = {
  id: number;
  title: string;
  company: string;
  start: string;
  end: string;
  link: string;
};

type Props = {
  title?: string;
  experiences: WorkExperienceItem[];
};

export default function WorkExperience({ 
  title = "Work Experience", 
  experiences 
}: Props) {
  return (
    <div className="work-experience">
      <h3 className="work-experience-title">{title}</h3>
      <div className="work-experience-list">
        {experiences.map((job) => (
          <a
            className="work-experience-item"
            href={job.link}
            target="_blank"
            rel="noopener noreferrer"
            key={job.id}
          >
            <div className="work-experience-content">
              <div className="work-experience-info">
                <h4 className="work-experience-job-title">
                  {job.title}
                </h4>
                <p className="work-experience-company">
                  {job.company}
                </p>
              </div>
              <p className="work-experience-dates">
                {job.start} - {job.end}
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
