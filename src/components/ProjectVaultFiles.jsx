import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FolderOpen, ExternalLink, Github, ChevronRight, Layers, Eye } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectDossierModal from './ProjectDossierModal';

function ProjectCard({ project, onInspect, theme = 'dark' }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const isLight = theme === 'light';

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`relative rounded-2xl bg-card border border-theme p-6 flex flex-col justify-between overflow-hidden group cursor-pointer shadow-theme-card transition-all duration-300 ${
        isLight
          ? 'hover:border-[#0E7490]'
          : 'hover:border-cyan-500/40'
      }`}
      onClick={() => onInspect(project)}
    >
      {/* Radial Cursor Spotlight Border Effect */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: isLight
              ? `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(14, 116, 144, 0.08), transparent 70%)`
              : `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(6, 182, 212, 0.12), transparent 70%)`,
          }}
        />
      )}

      {/* Reticle corner accents */}
      <span
        className={`absolute top-2 left-2 w-2 h-2 border-t border-l transition-colors duration-200 ${
          isLight ? 'border-[#B8AEA0] group-hover:border-[#0E7490]' : 'border-cyan-400/40 group-hover:border-cyan-400'
        }`}
      />
      <span
        className={`absolute top-2 right-2 w-2 h-2 border-t border-r transition-colors duration-200 ${
          isLight ? 'border-[#B8AEA0] group-hover:border-[#0E7490]' : 'border-cyan-400/40 group-hover:border-cyan-400'
        }`}
      />

      {/* Top File Header */}
      <div>
        <div className={`flex items-center justify-between pb-3 mb-4 gap-3 border-b ${
          isLight ? 'border-[#E6DFD5]' : 'border-theme'
        }`}>
          <div className="flex items-center gap-2 shrink-0">
            <span className={`w-1.5 h-1.5 rounded-full ${isLight ? 'bg-[#0E7490]' : 'bg-cyan-400'}`} />
            <span className="text-xs font-mono font-bold tracking-wider text-accent">
              {project.id} // {project.code}
            </span>
          </div>
          <span className="text-[10px] font-mono text-muted uppercase tracking-widest font-semibold text-right">
            {project.category}
          </span>
        </div>

        {/* Project Title & Role */}
        <div className="mb-3">
          <h3 className="text-xl font-bold text-primary font-sans group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <p className="text-xs font-mono text-secondary mt-1 font-medium">
            ROLE: <span className="text-primary font-semibold">{project.role}</span>
          </p>
        </div>

        {/* Summary Description */}
        <p className="text-secondary text-sm leading-relaxed font-sans line-clamp-3 mb-5">
          {project.description}
        </p>
      </div>

      {/* Bottom Stack & Action Row */}
      <div>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className={`px-2 py-0.5 rounded text-[11px] font-mono font-medium ${
                isLight
                  ? 'bg-[#F3EFE6] border border-[#DDD5C9] text-[#57534E]'
                  : 'bg-card-subtle border border-theme text-secondary'
              }`}
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className="px-1.5 py-0.5 text-[10px] font-mono text-muted">
              +{project.stack.length - 4} more
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className={`flex items-center justify-between pt-3 border-t ${
          isLight ? 'border-[#E6DFD5]' : 'border-theme'
        }`}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspect(project);
            }}
            className="flex items-center gap-1.5 text-xs font-mono text-accent hover:opacity-80 font-semibold group-hover:underline cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>INSPECT FILE</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                title="Launch Live Prototype"
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                  isLight
                    ? 'bg-[#F3EFE6] border-[#DDD5C9] text-secondary hover:text-accent hover:border-[#0E7490]'
                    : 'bg-card-subtle border-theme text-secondary hover:text-accent'
                }`}
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                title="View GitHub Repository"
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                  isLight
                    ? 'bg-[#F3EFE6] border-[#DDD5C9] text-secondary hover:text-primary hover:border-[#B8AEA0]'
                    : 'bg-card-subtle border-theme text-secondary hover:text-primary'
                }`}
              >
                <Github className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectVaultFiles({ onInspectProject, inspectedIds, theme = 'dark' }) {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenModal = (proj) => {
    setSelectedProject(proj);
    if (onInspectProject) {
      onInspectProject(proj.id);
    }
  };

  return (
    <section id="projects" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-theme pb-6 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-widest mb-2 font-semibold">
              <FolderOpen className="w-4 h-4" />
              <span>CLASSIFIED MODULES // 6 ACTIVE DOSSIERS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-sans tracking-tight">
              Featured Vault Files
            </h2>
          </div>
          <div className="text-xs font-mono text-secondary">
            CLICK ANY DOSSIER TO INSPECT TECHNICAL BLUEPRINTS
          </div>
        </div>

        {/* 6 Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={handleOpenModal}
              theme={theme}
            />
          ))}
        </div>

      </div>

      {/* Slide-over / Modal for project details */}
      <ProjectDossierModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        theme={theme}
      />
    </section>
  );
}
