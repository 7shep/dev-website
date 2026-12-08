import { useEffect, useRef, useState } from "react";
import { TbArrowUpRight, TbPlus, TbX } from "react-icons/tb";
import { useReveal } from "../hooks/useReveal";
import type { Project } from "./Projects";
import GenerativeCover from "./GenerativeCover";

function Exhibit({ project, index, onOpen }: { project: Project; index: number; onOpen: (project: Project, opener: HTMLElement) => void }) {
  const { ref, isVisible } = useReveal();
  return (
    <article ref={ref} className={`exhibit exhibit-${index + 1} reveal${isVisible ? " visible" : ""}`}>
      <button className="exhibit-button" onClick={(event) => onOpen(project, event.currentTarget)} aria-label={`Read about ${project.title}`} aria-haspopup="dialog">
        <span className="exhibit-frame">
          <span className="exhibit-art">
            <GenerativeCover seed={project.title} variant={project.cover} label={`Generative frame for ${project.title}`} />
            <img className="exhibit-photo" data-fit={project.imageFit} src={project.image} alt="" loading="lazy" width="900" height="600" />
          </span>
        </span>
        <span className="exhibit-placard">
          <span className="placard-number">No. 0{index + 1}</span>
          <strong className="placard-title">{project.title.replace("Project: ", "")}</strong>
          <span className="placard-meta">{project.category}</span>
          <span className="placard-medium">{project.stack.slice(0, 3).join(" / ")}</span>
          <span className="placard-more" aria-hidden>Read more <TbPlus className="placard-arrow" /></span>
        </span>
      </button>
      {(project.url || project.github) && (
        <div className="exhibit-links">
          {project.url && <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title} (opens in a new tab)`}>Visit project <span aria-hidden="true">↗</span></a>}
          {project.github && <a href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.title} source (opens in a new tab)`}>View source <span aria-hidden="true">↗</span></a>}
        </div>
      )}
    </article>
  );
}

function Note({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);
  return (
    <dialog ref={dialog} className="project-note" aria-labelledby="project-note-title" onClose={() => {
      if (!dialog.current?.open) onClose();
    }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.current?.close();
      }}>
      <button className="note-close" aria-label="Close project" onClick={() => dialog.current?.close()} autoFocus><TbX aria-hidden /></button>
      {project.video ? (
        <video className="note-video" src={project.video.src} poster={project.video.poster} aria-label={project.video.label}
          controls muted loop playsInline preload="metadata" width="720" height="1280"
          autoPlay={!matchMedia("(prefers-reduced-motion: reduce)").matches} />
      ) : (
        <div className="note-cover">
          <GenerativeCover seed={project.title} variant={project.cover} label={`Generative frame for ${project.title}`} />
          <img className="note-photo" data-fit={project.imageFit} src={project.image} alt={project.alt} width="900" height="600" />
        </div>
      )}
      <span className="note-kicker">{project.category}</span>
      <h2 id="project-note-title">{project.title.replace("Project: ", "")}</h2>
      <p className="note-description">{project.description}</p>
      <div className="note-detail"><h3>The idea</h3><p>{project.problem}</p></div>
      <div className="note-detail"><h3>My role</h3><p>{project.role}</p></div>
      <p className="note-stack">{project.stack.join(" / ")}</p>
      <div className="note-links">
        {project.url && <a href={project.url} target="_blank" rel="noreferrer">Visit project <TbArrowUpRight aria-hidden /></a>}
        {project.github && <a href={project.github} target="_blank" rel="noreferrer">View source <TbArrowUpRight aria-hidden /></a>}
      </div>
    </dialog>
  );
}

export default function ProjectCollage({ projects }: { projects: Project[] }) {
  const { ref, isVisible } = useReveal();
  const [selected, setSelected] = useState<Project | null>(null);
  // The card that opened the dialog. Safari doesn't focus buttons on mouse click, so the
  // native <dialog> focus restore would land on <body>; refocus the card explicitly instead.
  const opener = useRef<HTMLElement | null>(null);
  const open = (project: Project, element: HTMLElement) => {
    opener.current = element;
    setSelected(project);
  };
  const close = () => {
    setSelected(null);
    const element = opener.current;
    opener.current = null;
    if (element?.isConnected) requestAnimationFrame(() => element.focus());
  };
  return (
    <section id="projects" className="projects-section wrap">
      <div ref={ref} className={`section-heading reveal reveal-top${isVisible ? " visible" : ""}`}>
        <h2>Selected work</h2><span>Five projects, each framed by a drawing generated from its name.</span>
      </div>
      <div className="gallery">{projects.map((project, index) => <Exhibit key={project.title} project={project} index={index} onOpen={open} />)}</div>
      {selected && <Note project={selected} onClose={close} />}
    </section>
  );
}
