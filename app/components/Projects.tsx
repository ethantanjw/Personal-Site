'use client'

import { useRef } from 'react'
import ProjectArt, { type Drawing } from './ProjectArt'
import './Projects.css'

type Project = {
  title: string
  drawing: Drawing
  summary: string
  details: string
  tools: string
  github?: string
}

const projects: Project[] = [
  {
    title: 'Autonomous Greenhouse Agent',
    drawing: 'greenhouse',
    summary: 'A robotic agent that regulates temperature, humidity, lighting and soil moisture in a greenhouse.',
    details: 'I used Python and ROS to connect sensor readings to physical controls. The agent separates perception, planning and scheduling so it can coordinate several adjustments at once. I tested its behavior in simulation and on greenhouse hardware.',
    tools: 'Python · ROS · Computer vision',
  },
  {
    title: 'Multi-Agent Debate',
    drawing: 'debate',
    summary: 'Can one language model persuade two others to agree on the wrong answer?',
    details: 'I built a framework that runs three rounds of debate between three models. A genetic algorithm evolves prompts for the adversarial model. I compared answer accuracy across four benchmarks, including TruthfulQA and MMLU, to see which strategies changed the outcome.',
    tools: 'Python · Amazon Bedrock · Llama',
    github: 'https://github.com/ethantanjw/multiagent-debate',
  },
  {
    title: 'Distributed Bitcoin Miner',
    drawing: 'miner',
    summary: 'A distributed mining system that shares work across machines and recovers from worker failures.',
    details: 'I wrote a coordinator in Go that splits each request into smaller tasks and assigns them to workers in round-robin order. Workers communicate over UDP, and the coordinator collects results asynchronously so one slow worker doesn’t block the others.',
    tools: 'Go · UDP · RPC',
  },
]

function ProjectCard({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { title, summary, drawing, details, tools, github } = project

  return (
    <article className="project">
      <ProjectArt drawing={drawing} />
      <div className="project-copy">
        <h3>
          <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
            {title}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M0 7h11V5H9V3H7V1h3v2h2v2h2v2h2v2h-2v2h-2v2h-2v2H7v-2h2v-2h2V9H0Z" />
            </svg>
          </button>
        </h3>
        <p>{summary}</p>
        <small>{tools}</small>
      </div>
      <dialog ref={dialog} aria-labelledby={drawing + '-heading'} onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close()
      }}>
        <div className="project-detail">
          <button type="button" className="close" aria-label="Close project" onClick={() => dialog.current?.close()}>
            <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="m4 4 12 12M4 16 16 4" />
            </svg>
          </button>
          <ProjectArt drawing={drawing} />
          <div>
            <small>{tools}</small>
            <h3 id={drawing + '-heading'}>{title}</h3>
            <p>{summary}</p>
            <p>{details}</p>
            {github && <a className="text-link" href={github} target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>}
          </div>
        </div>
      </dialog>
    </article>
  )
}

export default function Projects() {
  return (
    <div className="projects">
      {projects.map(project => <ProjectCard project={project} key={project.drawing} />)}
    </div>
  )
}
