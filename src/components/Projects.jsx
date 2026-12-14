import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiBox, FiExternalLink, FiImage } from "react-icons/fi";
import projects from "../data/projects";
import ShowcaseModal from "./ShowcaseModal";

export default function Projects() {
  const [showcaseProject, setShowcaseProject] = useState(null);
  const scrollContainerRef = useRef(null);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);

  useEffect(() => {
    if (!scrollContainerRef.current) return;

    const container = scrollContainerRef.current;
    let animationId;

    const autoScroll = () => {
      if (isAutoScrolling && container) {
        container.scrollLeft += 1;
        // Reset scroll position when reaching the end
        if (container.scrollLeft >= container.scrollWidth - container.clientWidth) {
          container.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(autoScroll);
    };

    animationId = requestAnimationFrame(autoScroll);

    // Pause on hover
    const handleMouseEnter = () => setIsAutoScrolling(false);
    const handleMouseLeave = () => setIsAutoScrolling(true);

    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isAutoScrolling]);

  return (
    <>
      <section id="projects" className="py-24 bg-[#f3f4f6] dark:bg-[var(--bg)] transition-colors duration-300">
        <div className="section-container">

          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-normal mb-3 text-blue-500">
              My Projects
            </h2>
            <p className="text-gray-600 dark:text-[var(--text-muted)] max-w-2xl mx-auto text-sm">
              My work that shows my technical proficiency and problem-solving abilities in a variety of domains
            </p>
          </div>

          {/* Horizontal Scrolling Marquee Container */}
          <div className="relative w-full overflow-hidden">
            {/* Gradient overlays */}
            <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-[#f3f4f6] dark:from-[var(--bg)] to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-[#f3f4f6] dark:from-[var(--bg)] to-transparent z-10 pointer-events-none"></div>

            {/* Scrollable container */}
            <div className="overflow-x-auto scrollbar-hide" ref={scrollContainerRef} style={{ scrollBehavior: 'smooth' }}>
              <div className="flex gap-6 pb-4 px-4 w-max">
            {projects.filter(p => p.featured).map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-[var(--card-bg)] rounded-[20px] p-6 shadow-sm flex flex-col group h-full border border-gray-100 dark:border-white/5 hover:shadow-md transition-shadow flex-shrink-0 w-80"
              >
                {/* Card Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center shrink-0">
                    <FiBox size={20} />
                  </div>
                  <h3 className="font-bold text-sm text-black dark:text-white leading-tight">
                    {project.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-gray-500 dark:text-[var(--text-muted)] text-xs mb-4 flex-grow leading-relaxed line-clamp-4">
                  {project.description}
                </p>

                {/* Tech Stack Badges — show first 5 tags to keep card tidy */}
                {project.tags && project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.slice(0, 5).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800/30"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 5 && (
                      <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-gray-400">
                        +{project.tags.length - 5} more
                      </span>
                    )}
                  </div>
                )}

                {/* Image Area */}
                <div className="w-full h-[180px] bg-gray-100 rounded-lg mb-5 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between mt-auto">
                  <a
                    href={project.githubUrl || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View GitHub Repository"
                    className="w-8 h-8 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
                  >
                    <FiGithub size={16} />
                  </a>

                  <div className="flex gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-blue-600 text-white text-[11px] px-3 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-md flex items-center gap-1"
                      >
                        Live Demo <FiExternalLink size={12} />
                      </a>
                    )}
                    {project.hasVideo && (
                      <button className="bg-black dark:bg-white text-white dark:text-black text-[11px] px-4 py-2 rounded-lg font-bold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors shadow-md">
                        View in Video
                      </button>
                    )}

                    {/* Gallery button — opens ShowcaseModal when gallery images exist */}
                    {project.gallery && project.gallery.length > 0 ? (
                      <button
                        onClick={() => setShowcaseProject(project)}
                        className="flex items-center gap-1 bg-black dark:bg-white text-white dark:text-black text-[11px] px-4 py-2 rounded-lg font-bold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors shadow-md"
                      >
                        <FiImage size={12} /> Gallery
                      </button>
                    ) : (
                      <button
                        disabled
                        className="flex items-center gap-1 bg-gray-200 dark:bg-white/10 text-gray-400 dark:text-gray-500 text-[11px] px-4 py-2 rounded-lg font-bold cursor-not-allowed shadow-md"
                        title="No gallery available"
                      >
                        <FiImage size={12} /> Gallery
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
              </div>
            </div>
          </div>

          {/* Global Action Button */}
          <div className="flex justify-center mt-12">
            <button 
              onClick={() => {
                const viewAllSection = document.getElementById('all-projects');
                if (viewAllSection) {
                  viewAllSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-[#475569] hover:bg-[#334155] dark:bg-white dark:text-black dark:hover:bg-gray-200 text-white font-bold text-sm px-6 py-3 rounded-lg shadow-md transition-colors">
              View All Projects
            </button>
          </div>

        </div>
      </section>

      {/* FEATURED PROJECTS SECTION WITH GALLERY MARQUEES */}
      <section id="all-projects" className="py-24 bg-white dark:bg-[var(--card-bg)] transition-colors duration-300">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-normal mb-3 text-blue-500">
              Featured Projects
            </h2>
            <p className="text-gray-600 dark:text-[var(--text-muted)] max-w-2xl mx-auto text-sm">
              My most significant projects showcasing technical expertise with detailed galleries
            </p>
          </div>

          {/* Projects Grid with Gallery Marquees */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.filter(p => p.featured).map((project) => (
              <div
                key={project.id}
                className="bg-[#f3f4f6] dark:bg-[var(--bg)] rounded-[20px] p-6 shadow-sm border border-gray-100 dark:border-white/5 hover:shadow-md transition-shadow flex flex-col h-full"
              >
                {/* Card Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center shrink-0">
                    <FiBox size={20} />
                  </div>
                  <h3 className="font-bold text-sm text-black dark:text-white leading-tight">
                    {project.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-gray-500 dark:text-[var(--text-muted)] text-xs mb-4 flex-grow leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack Badges */}
                {project.tags && project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.slice(0, 5).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800/30"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 5 && (
                      <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-gray-400">
                        +{project.tags.length - 5} more
                      </span>
                    )}
                  </div>
                )}

                {/* Gallery Marquee */}
                {project.gallery && project.gallery.length > 0 ? (
                  <div className="relative w-full h-[200px] bg-gray-200 dark:bg-gray-800 rounded-lg mb-5 overflow-hidden group">
                    {/* Gradient overlays for marquee */}
                    <div className="absolute left-0 top-0 h-full w-8 bg-gradient-to-r from-[#f3f4f6] dark:from-[var(--bg)] to-transparent z-10 pointer-events-none"></div>
                    <div className="absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-[#f3f4f6] dark:from-[var(--bg)] to-transparent z-10 pointer-events-none"></div>

                    {/* Marquee container */}
                    <div className="flex h-full overflow-hidden relative">
                      <div className="flex gap-2 animate-scroll-horizontal">
                        {/* Original gallery images */}
                        {project.gallery.map((img, idx) => (
                          <img
                            key={`original-${idx}`}
                            src={img}
                            alt={`${project.title} ${idx + 1}`}
                            className="h-full w-auto object-cover flex-shrink-0 min-w-max"
                          />
                        ))}
                        {/* Duplicate gallery images for seamless loop */}
                        {project.gallery.map((img, idx) => (
                          <img
                            key={`duplicate-${idx}`}
                            src={img}
                            alt={`${project.title} ${idx + 1}`}
                            className="h-full w-auto object-cover flex-shrink-0 min-w-max"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Hover hint */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center bg-black/40">
                      <span className="text-white text-xs font-semibold">Gallery Scrolling</span>
                    </div>
                  </div>
                ) : (
                  <div className="relative w-full h-[200px] bg-gray-200 dark:bg-gray-800 rounded-lg mb-5 overflow-hidden flex items-center justify-center">
                    <span className="text-gray-500 dark:text-gray-400 text-sm">No gallery available</span>
                  </div>
                )}

                {/* Card Footer */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200 dark:border-white/10">
                  <a
                    href={project.githubUrl || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View GitHub Repository"
                    className="w-8 h-8 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
                  >
                    <FiGithub size={16} />
                  </a>

                  <div className="flex gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-blue-600 text-white text-[11px] px-3 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-md flex items-center gap-1"
                      >
                        Live Demo <FiExternalLink size={12} />
                      </a>
                    )}
                    {project.gallery && project.gallery.length > 0 ? (
                      <button
                        onClick={() => setShowcaseProject(project)}
                        className="flex items-center gap-1 bg-black dark:bg-white text-white dark:text-black text-[11px] px-4 py-2 rounded-lg font-bold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors shadow-md"
                      >
                        <FiImage size={12} /> Full Gallery
                      </button>
                    ) : (
                      <button
                        disabled
                        className="flex items-center gap-1 bg-gray-200 dark:bg-white/10 text-gray-400 dark:text-gray-500 text-[11px] px-4 py-2 rounded-lg font-bold cursor-not-allowed shadow-md"
                      >
                        <FiImage size={12} /> Gallery
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase Modal — rendered outside the section so it can overlay the full page */}
      {showcaseProject && (
        <ShowcaseModal
          project={showcaseProject}
          onClose={() => setShowcaseProject(null)}
        />
      )}
    </>
  );
}
