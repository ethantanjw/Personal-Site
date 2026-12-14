import Image from 'next/image'
import { WORK_EXPERIENCE } from './data'
import './WorkExperience.css'

export default function WorkExperience() {
  return (
    <ol className="jobs">
      {WORK_EXPERIENCE.map(({company, icon, role, dates, team, description, link}) => (
        <li key={company}>
          <span className="logo"><Image src={icon} alt="" width={32} height={32} /></span>
          <div className="job-title">
            <h3>
              {link ? <a href={link} target="_blank" rel="noopener noreferrer">{company} <span aria-hidden="true">↗</span></a> : company}
            </h3>
            <span className="dates">{dates}</span>
          </div>
          <div className="job-info">
            <h4>{role} <span>{team}</span></h4>
            <p>{description}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
