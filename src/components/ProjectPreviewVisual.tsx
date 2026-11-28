import React from 'react';
import type { PortfolioProject } from '../data/projectsData';

interface ProjectPreviewVisualProps {
  project: PortfolioProject;
  className?: string;
  isPlaying?: boolean;
}

const TONE_GRADIENTS: Record<PortfolioProject['studioTone'], string> = {
  silver:
    'radial-gradient(circle at 25% 20%, rgba(187, 204, 215, 0.22) 0%, rgba(100, 105, 115, 0.08) 45%, #111214 100%)',
  slate:
    'radial-gradient(circle at 75% 25%, rgba(148, 163, 184, 0.20) 0%, rgba(51, 65, 85, 0.12) 48%, #101114 100%)',
  plum:
    'radial-gradient(circle at 28% 25%, rgba(182, 0, 168, 0.22) 0%, rgba(118, 33, 176, 0.14) 45%, #110E14 100%)',
  amber:
    'radial-gradient(circle at 72% 22%, rgba(190, 76, 0, 0.24) 0%, rgba(118, 33, 176, 0.10) 50%, #13100E 100%)',
  cobalt:
    'radial-gradient(circle at 30% 75%, rgba(100, 140, 210, 0.22) 0%, rgba(30, 41, 59, 0.16) 50%, #0E1015 100%)',
  obsidian:
    'radial-gradient(circle at 50% 30%, rgba(215, 226, 234, 0.16) 0%, rgba(40, 44, 52, 0.14) 48%, #0E0E10 100%)',
};

export const ProjectPreviewVisual: React.FC<ProjectPreviewVisualProps> = ({
  project,
  className = '',
  isPlaying = false,
}) => {
  const imageSrc = project.thumbnailUrl || (project.mediaType === 'image' ? project.mediaUrl : '');

  if (imageSrc) {
    return (
      <img
        src={imageSrc}
        alt={project.title}
        loading="lazy"
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover block ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
      style={{ background: TONE_GRADIENTS[project.studioTone] }}
    >
      {/* Subtle architectural perspective grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.14]"
        aria-hidden="true"
        preserveAspectRatio="none"
        viewBox="0 0 400 300"
      >
        <defs>
          <pattern
            id={`grid-${project.id}`}
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="#D7E2EA"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="400" height="300" fill={`url(#grid-${project.id})`} />
      </svg>

      {/* Abstract sculptural studio motif */}
      <svg
        className={`absolute inset-0 w-full h-full transition-transform duration-700 ${
          isPlaying ? 'scale-105' : 'scale-100'
        }`}
        aria-hidden="true"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`ring-${project.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D7E2EA" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#646973" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        {project.mediaType === 'image' ? (
          <>
            <rect
              x="72"
              y="46"
              width="256"
              height="208"
              rx="28"
              fill="none"
              stroke={`url(#ring-${project.id})`}
              strokeWidth="1.5"
            />
            <circle
              cx="200"
              cy="150"
              r="64"
              fill="none"
              stroke={`url(#ring-${project.id})`}
              strokeWidth="1.2"
            />
            <line
              x1="112"
              y1="214"
              x2="288"
              y2="86"
              stroke="#D7E2EA"
              strokeOpacity="0.12"
              strokeWidth="1"
            />
          </>
        ) : project.aspectRatio === 'vertical' ? (
          <>
            <rect
              x="120"
              y="22"
              width="160"
              height="256"
              rx="28"
              fill="none"
              stroke={`url(#ring-${project.id})`}
              strokeWidth="1.4"
            />
            <circle
              cx="200"
              cy="150"
              r="54"
              fill="none"
              stroke={`url(#ring-${project.id})`}
              strokeWidth="1.2"
            />
          </>
        ) : (
          <>
            <ellipse
              cx="200"
              cy="150"
              rx="128"
              ry="74"
              fill="none"
              stroke={`url(#ring-${project.id})`}
              strokeWidth="1.5"
            />
            <ellipse
              cx="200"
              cy="150"
              rx="74"
              ry="128"
              transform="rotate(-24 200 150)"
              fill="none"
              stroke={`url(#ring-${project.id})`}
              strokeWidth="1"
            />
          </>
        )}
      </svg>

      {/* Gentle bottom legibility scrim */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/90 via-[#0C0C0C]/20 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
};
