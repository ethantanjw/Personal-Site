import Image from 'next/image'

export type Drawing = 'greenhouse' | 'debate' | 'miner'

// The source is one sheet of three 1024 × 512 scenes.
export default function ProjectArt({ drawing }: { drawing: Drawing }) {
  return (
    <div className={'project-art ' + drawing}>
      <Image src="/art/projects.png" width={1024} height={1536} alt="" sizes="(max-width: 640px) 90vw, 570px" quality={90} />
    </div>
  )
}
