import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Expand, Play } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  type PortfolioProject,
  type ProjectCategoryGroup,
  type ProjectCategoryId,
} from '../data/projectsData';
import { FadeIn } from './FadeIn';
import { ProjectPreviewVisual } from './ProjectPreviewVisual';

interface ProjectsSectionProps {
  onSelectProject: (
    project: PortfolioProject,
    categoryProjects: PortfolioProject[]
  ) => void;
  onOpenContact?: () => void;
}

const GALLERY_SPAN_CLASSES = [
  'lg:col-span-7 h-[230px] sm:h-[300px]',
  'lg:col-span-5 h-[230px] sm:h-[300px]',
  'lg:col-span-4 h-[230px] sm:h-[260px]',
  'lg:col-span-4 h-[230px] sm:h-[260px]',
  'lg:col-span-4 h-[230px] sm:h-[260px]',
  'lg:col-span-5 h-[230px] sm:h-[260px]',
  'lg:col-span-7 h-[230px] sm:h-[260px]',
];

interface CategoryCardProps {
  category: ProjectCategoryGroup;
  index: number;
  totalCategories: number;
  onSelectProject: (
    project: PortfolioProject,
    categoryProjects: PortfolioProject[]
  ) => void;
}

const CategoryStackCard: React.FC<CategoryCardProps> = ({
  category,
  index,
  totalCategories,
  onSelectProject,
}) => {
  const cardWrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardWrapperRef,
    offset: ['start end', 'end start'],
  });

  const targetExitScale = 1 - (totalCategories - 1 - index) * 0.025;
  const scale = useTransform(
    scrollYProgress,
    [0, 0.18, 0.82, 1],
    [0.97, 1, 1, targetExitScale]
  );

  return (
    <div
      id={`category-${category.id}`}
      ref={cardWrapperRef}
      className="scroll-mt-24 mb-10 sm:mb-14 md:mb-18 last:mb-0"
      style={{ zIndex: index + 1 }}
    >
      <motion.article
        style={{ scale, willChange: 'transform' }}
        className="relative w-full max-w-6xl mx-auto origin-top rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 sm:p-8 md:p-10"
      >
        {/* Category Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-7 sm:mb-9 md:mb-11 pb-6 sm:pb-8 border-b border-[#D7E2EA]/15">
          <div className="flex items-start sm:items-center gap-4 sm:gap-6 md:gap-8">
            <span
              className="font-black leading-none text-[#D7E2EA] shrink-0 tabular-nums"
              style={{ fontSize: 'clamp(2.8rem, 8vw, 110px)' }}
            >
              {category.number}
            </span>
            <div className="flex flex-col gap-1.5 sm:gap-2">
              <h3
                className="font-semibold uppercase text-[#D7E2EA] leading-tight tracking-wide"
                style={{ fontSize: 'clamp(1.25rem, 2.8vw, 2.5rem)' }}
              >
                {category.title}
              </h3>
              <p
                className="font-light text-[#D7E2EA]/70 leading-relaxed max-w-2xl"
                style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1.1rem)' }}
              >
                {category.description}
              </p>
            </div>
          </div>
        </div>

        {/* Category 01: Graphic Design — Varied Proportions Image Gallery */}
        {category.layoutType === 'gallery' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
            {category.projects.map((project, pIdx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project, category.projects)}
                className={`group relative block w-full text-left overflow-hidden rounded-[28px] sm:rounded-[36px] md:rounded-[40px] border border-[#D7E2EA]/20 bg-[#121214] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D7E2EA] ${
                  GALLERY_SPAN_CLASSES[pIdx % GALLERY_SPAN_CLASSES.length]
                }`}
                aria-label={`Preview ${project.title}`}
              >
                <ProjectPreviewVisual
                  project={project}
                  className="transition-transform duration-500 group-hover:scale-[1.03]"
                />

                <div className="absolute top-4 right-4 w-9 h-9 rounded-full border border-[#D7E2EA]/35 bg-[#0C0C0C]/65 backdrop-blur-sm flex items-center justify-center text-[#D7E2EA] opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-200">
                  <Expand className="w-4 h-4" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-[#0C0C0C]/95 via-[#0C0C0C]/60 to-transparent">
                  <span className="block text-[11px] sm:text-xs font-light uppercase tracking-widest text-[#D7E2EA]/65">
                    {project.categoryLabel}
                  </span>
                  <span className="block mt-1 text-base sm:text-lg md:text-xl font-medium uppercase tracking-wide text-[#D7E2EA] leading-snug">
                    {project.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : null}

        {/* Category 02: Video Advertisements — Large Video Preview Cards */}
        {category.layoutType === 'commercial' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {category.projects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project, category.projects)}
                className="group relative block w-full aspect-[16/10] text-left overflow-hidden rounded-[32px] sm:rounded-[40px] border border-[#D7E2EA]/25 bg-[#121214] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D7E2EA]"
                aria-label={`Play ${project.title}`}
              >
                <ProjectPreviewVisual
                  project={project}
                  className="transition-transform duration-500 group-hover:scale-[1.03]"
                />

                <div className="absolute inset-0 flex items-center justify-center pb-10">
                  <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-[#D7E2EA]/80 bg-[#0C0C0C]/65 backdrop-blur-sm flex items-center justify-center text-[#D7E2EA] transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#D7E2EA] group-hover:text-[#0C0C0C]">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-[#0C0C0C]/95 via-[#0C0C0C]/70 to-transparent flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <span className="block text-xs font-light uppercase tracking-widest text-[#D7E2EA]/65">
                      {project.categoryLabel}
                    </span>
                    <span className="block mt-1 text-base sm:text-xl font-medium uppercase tracking-wide text-[#D7E2EA] leading-snug">
                      {project.title}
                    </span>
                  </div>
                  {project.duration ? (
                    <span className="text-xs sm:text-sm font-light tabular-nums text-[#D7E2EA]/70 shrink-0">
                      {project.duration}
                    </span>
                  ) : null}
                </div>
              </button>
            ))}
          </div>
        ) : null}

        {/* Category 03: Animation & Motion Design — Video Thumbnail Grid */}
        {category.layoutType === 'motion' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {category.projects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project, category.projects)}
                className="group relative block w-full aspect-video text-left overflow-hidden rounded-[28px] sm:rounded-[34px] border border-[#D7E2EA]/20 bg-[#121214] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D7E2EA]"
                aria-label={`Play ${project.title}`}
              >
                <ProjectPreviewVisual
                  project={project}
                  className="transition-transform duration-500 group-hover:scale-[1.04]"
                />

                <div className="absolute inset-0 flex items-center justify-center pb-8">
                  <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-[#D7E2EA]/75 bg-[#0C0C0C]/60 backdrop-blur-sm flex items-center justify-center text-[#D7E2EA] transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#D7E2EA] group-hover:text-[#0C0C0C]">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#0C0C0C]/95 via-[#0C0C0C]/65 to-transparent flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block text-[11px] font-light uppercase tracking-widest text-[#D7E2EA]/60">
                      {project.categoryLabel}
                    </span>
                    <span className="block mt-0.5 text-sm sm:text-base font-medium uppercase tracking-wide text-[#D7E2EA] truncate">
                      {project.title}
                    </span>
                  </div>
                  {project.duration ? (
                    <span className="text-xs font-light tabular-nums text-[#D7E2EA]/70 shrink-0">
                      {project.duration}
                    </span>
                  ) : null}
                </div>
              </button>
            ))}
          </div>
        ) : null}

        {/* Category 04: Story Videos & Explainers — Vertical 9:16 Video Grid */}
        {category.layoutType === 'vertical' ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
            {category.projects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project, category.projects)}
                className="group relative block w-full aspect-[9/16] text-left overflow-hidden rounded-[28px] sm:rounded-[36px] border border-[#D7E2EA]/20 bg-[#121214] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D7E2EA]"
                aria-label={`Play ${project.title}`}
              >
                <ProjectPreviewVisual
                  project={project}
                  className="transition-transform duration-500 group-hover:scale-[1.04]"
                />

                <div className="absolute inset-0 flex items-center justify-center pb-12">
                  <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-[#D7E2EA]/75 bg-[#0C0C0C]/65 backdrop-blur-sm flex items-center justify-center text-[#D7E2EA] transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#D7E2EA] group-hover:text-[#0C0C0C]">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#0C0C0C]/95 via-[#0C0C0C]/70 to-transparent">
                  <div className="flex items-center justify-between gap-2 text-[10px] sm:text-xs font-light uppercase tracking-widest text-[#D7E2EA]/65">
                    <span>9:16 Vertical</span>
                    {project.duration ? (
                      <span className="tabular-nums">{project.duration}</span>
                    ) : null}
                  </div>
                  <span className="block mt-1 text-sm sm:text-base md:text-lg font-medium uppercase tracking-wide text-[#D7E2EA] leading-snug">
                    {project.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : null}
      </motion.article>
    </div>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
  onOpenContact,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategoryId>('graphic-design');

  const handleCategoryClick = (categoryId: ProjectCategoryId) => {
    setActiveCategory(categoryId);
    const el = document.getElementById(`category-${categoryId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="projects"
      className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-24 sm:pb-32"
    >
      <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-14">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            My Projects
          </h2>
        </FadeIn>

        <FadeIn delay={0.08} y={24}>
          <p
            className="mt-6 sm:mt-8 font-medium uppercase tracking-widest text-[#D7E2EA]"
            style={{ fontSize: 'clamp(1rem, 2.2vw, 1.6rem)' }}
          >
            Ideas turned into visual experiences.
          </p>
        </FadeIn>

        <FadeIn delay={0.14} y={20}>
          <p
            className="mt-4 mx-auto max-w-2xl font-light leading-relaxed text-[#D7E2EA]/70"
            style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)' }}
          >
            Welcome to my creative playground &mdash; a collection of designs,
            advertisements, animations, and visual stories I&rsquo;ve created
            using creativity, editing, animation, and AI-powered tools.
          </p>
        </FadeIn>
      </div>

      {/* Four Minimal Category Navigation Buttons */}
      <FadeIn delay={0.16} y={20}>
        <nav
          aria-label="Project categories"
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-5xl mx-auto mb-12 sm:mb-16 md:mb-20"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryClick(category.id)}
                className={`cursor-pointer rounded-full border-2 px-5 sm:px-7 py-2.5 sm:py-3 text-xs sm:text-sm font-medium uppercase tracking-widest whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA] ${
                  isActive
                    ? 'border-[#D7E2EA] bg-[#D7E2EA] text-[#0C0C0C]'
                    : 'border-[#D7E2EA]/40 bg-transparent text-[#D7E2EA] hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10'
                }`}
              >
                {category.navLabel}
              </button>
            );
          })}
        </nav>
      </FadeIn>

      {/* Four Separate Project Category Cards */}
      <div className="relative">
        {PROJECT_CATEGORIES.map((category, index) => (
          <CategoryStackCard
            key={category.id}
            category={category}
            index={index}
            totalCategories={PROJECT_CATEGORIES.length}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>

      {/* Explore My Work Closing Callout */}
      <FadeIn delay={0.15} y={24}>
        <div className="max-w-3xl mx-auto mt-16 sm:mt-24 text-center flex flex-col items-center gap-4">
          <h3 className="text-lg sm:text-xl font-semibold uppercase tracking-widest text-[#D7E2EA]">
            Explore My Work
          </h3>
          <p
            className="font-light leading-relaxed text-[#D7E2EA]/70 max-w-xl"
            style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)' }}
          >
            Every project represents an idea, a creative process, and a result.
            Explore the collection and see what I can create.
          </p>
          <button
            type="button"
            onClick={onOpenContact}
            className="mt-2 cursor-pointer bg-transparent border-0 hero-heading font-bold uppercase tracking-wide hover:opacity-80 transition-opacity"
            style={{ fontSize: 'clamp(1.05rem, 2vw, 1.5rem)' }}
          >
            Have a project in mind? Let&rsquo;s work together.
          </button>
        </div>
      </FadeIn>
    </section>
  );
};
