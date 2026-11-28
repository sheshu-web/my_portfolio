import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { PortfolioProject } from '../data/projectsData';
import { ProjectPreviewVisual } from './ProjectPreviewVisual';

interface ProjectModalProps {
  project: PortfolioProject | null;
  categoryProjects: PortfolioProject[];
  onSelectProject: (project: PortfolioProject) => void;
  onClose: () => void;
}

function parseDurationSeconds(duration?: string): number {
  if (!duration) return 20;
  const parts = duration.split(':').map(Number);
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    return Math.max(5, parts[0] * 60 + parts[1]);
  }
  return 20;
}

function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  categoryProjects,
  onSelectProject,
  onClose,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const totalSeconds = parseDurationSeconds(project?.duration);
  const hasRealVideo = Boolean(project?.mediaType === 'video' && project.mediaUrl);

  const currentIndex = project
    ? categoryProjects.findIndex((p) => p.id === project.id)
    : -1;

  const handlePrev = () => {
    if (!project || categoryProjects.length <= 1) return;
    const prevIdx =
      (currentIndex - 1 + categoryProjects.length) % categoryProjects.length;
    onSelectProject(categoryProjects[prevIdx]);
  };

  const handleNext = () => {
    if (!project || categoryProjects.length <= 1) return;
    const nextIdx = (currentIndex + 1) % categoryProjects.length;
    onSelectProject(categoryProjects[nextIdx]);
  };

  useEffect(() => {
    setElapsed(0);
    setIsPlaying(true);
  }, [project?.id]);

  // Simulated playback timer when using replaceable video placeholder (no mediaUrl yet)
  useEffect(() => {
    if (!project || project.mediaType !== 'video' || hasRealVideo || !isPlaying) {
      return;
    }
    const interval = window.setInterval(() => {
      setElapsed((prev) => (prev + 0.1 >= totalSeconds ? 0 : prev + 0.1));
    }, 100);
    return () => window.clearInterval(interval);
  }, [project, hasRealVideo, isPlaying, totalSeconds]);

  // Keyboard navigation
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === ' ' && project.mediaType === 'video') {
        e.preventDefault();
        if (hasRealVideo && videoRef.current) {
          if (videoRef.current.paused) {
            videoRef.current.play();
            setIsPlaying(true);
          } else {
            videoRef.current.pause();
            setIsPlaying(false);
          }
        } else {
          setIsPlaying((p) => !p);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, currentIndex, categoryProjects, hasRealVideo, onClose]);

  const togglePlayback = () => {
    if (hasRealVideo && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const toggleMute = () => {
    if (hasRealVideo && videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
    }
    setIsMuted((prev) => !prev);
  };

  const restartPlayback = () => {
    if (hasRealVideo && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      setElapsed(0);
      setIsPlaying(true);
    }
  };

  const isVertical = project?.aspectRatio === 'vertical';
  const progressPercent = Math.min(100, (elapsed / totalSeconds) * 100);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 md:p-10"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[32px] sm:rounded-[40px] border-2 border-[#D7E2EA]/40 bg-[#0C0C0C] p-5 sm:p-8 text-[#D7E2EA]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-5 sm:mb-6">
              <div>
                <p className="text-xs sm:text-sm font-light uppercase tracking-widest text-[#D7E2EA]/60">
                  {project.categoryLabel}
                  {project.duration ? ` · ${project.duration}` : ''}
                </p>
                <h2
                  id="project-modal-title"
                  className="hero-heading text-2xl sm:text-4xl font-black uppercase tracking-tight leading-tight mt-1"
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="cursor-pointer rounded-full border border-[#D7E2EA]/30 p-2.5 text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Preview Viewport */}
            <div className="relative flex items-center justify-center mb-5 sm:mb-6">
              <div
                className={`relative overflow-hidden rounded-[28px] sm:rounded-[36px] border border-[#D7E2EA]/20 bg-[#121214] ${
                  isVertical
                    ? 'w-full max-w-[300px] sm:max-w-[330px] aspect-[9/16]'
                    : project.aspectRatio === 'portrait'
                      ? 'w-full max-w-[420px] aspect-[4/5]'
                      : project.aspectRatio === 'square'
                        ? 'w-full max-w-[480px] aspect-square'
                        : 'w-full aspect-video'
                }`}
              >
                {project.mediaType === 'video' ? (
                  hasRealVideo ? (
                    <video
                      ref={videoRef}
                      src={project.mediaUrl}
                      poster={project.thumbnailUrl || undefined}
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full object-cover bg-black"
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                    />
                  ) : (
                    <div className="relative w-full h-full">
                      <ProjectPreviewVisual
                        project={project}
                        isPlaying={isPlaying}
                      />

                      {/* Animated subtle playback scanlight when playing */}
                      {isPlaying ? (
                        <motion.div
                          className="pointer-events-none absolute inset-0 opacity-25"
                          animate={{
                            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                          }}
                          transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: 'linear',
                          }}
                          style={{
                            backgroundImage:
                              'linear-gradient(120deg, transparent 20%, rgba(215, 226, 234, 0.25) 50%, transparent 80%)',
                            backgroundSize: '200% 200%',
                          }}
                        />
                      ) : null}

                      {/* Center Play/Pause trigger */}
                      <button
                        type="button"
                        onClick={togglePlayback}
                        aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
                        className="cursor-pointer absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#D7E2EA] group"
                      >
                        <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#D7E2EA]/70 bg-[#0C0C0C]/65 backdrop-blur-sm flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                          {isPlaying ? (
                            <Pause className="w-7 h-7 fill-current" />
                          ) : (
                            <Play className="w-7 h-7 fill-current ml-1" />
                          )}
                        </span>
                        <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/75 font-light">
                          Video Preview Ready — Replace mediaUrl in projectsData.ts
                        </span>
                      </button>

                      {/* Bottom Playback Controls Bar */}
                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-black/90 via-black/65 to-transparent">
                        {/* Scrubber */}
                        <input
                          type="range"
                          min={0}
                          max={totalSeconds}
                          step={0.1}
                          value={elapsed}
                          onChange={(e) => setElapsed(Number(e.target.value))}
                          aria-label="Seek video preview"
                          className="w-full accent-[#D7E2EA] cursor-pointer h-1 mb-3"
                        />

                        <div className="flex items-center justify-between gap-3 text-xs sm:text-sm text-[#D7E2EA]">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <button
                              type="button"
                              onClick={togglePlayback}
                              aria-label={isPlaying ? 'Pause' : 'Play'}
                              className="cursor-pointer p-1.5 rounded-full hover:bg-[#D7E2EA]/15 transition-colors"
                            >
                              {isPlaying ? (
                                <Pause className="w-4 h-4" />
                              ) : (
                                <Play className="w-4 h-4" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={restartPlayback}
                              aria-label="Restart"
                              className="cursor-pointer p-1.5 rounded-full hover:bg-[#D7E2EA]/15 transition-colors"
                            >
                              <RotateCcw className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={toggleMute}
                              aria-label={isMuted ? 'Unmute' : 'Mute'}
                              className="cursor-pointer p-1.5 rounded-full hover:bg-[#D7E2EA]/15 transition-colors"
                            >
                              {isMuted ? (
                                <VolumeX className="w-4 h-4" />
                              ) : (
                                <Volume2 className="w-4 h-4" />
                              )}
                            </button>
                            <span className="tabular-nums text-xs text-[#D7E2EA]/80">
                              {formatTime(elapsed)} / {formatTime(totalSeconds)}
                            </span>
                          </div>

                          <div className="h-1 w-16 rounded-full bg-[#D7E2EA]/20 overflow-hidden hidden sm:block">
                            <div
                              className="h-full bg-[#D7E2EA] transition-all duration-100"
                              style={{ width: `${progressPercent}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                ) : (
                  <div className="relative w-full h-full">
                    <ProjectPreviewVisual project={project} />
                    {!project.thumbnailUrl && !project.mediaUrl ? (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none">
                        <span className="text-lg sm:text-2xl font-bold uppercase tracking-wide text-[#D7E2EA]">
                          {project.title}
                        </span>
                        <span className="mt-2 text-xs uppercase tracking-widest text-[#D7E2EA]/65 font-light">
                          Replace thumbnailUrl / mediaUrl in projectsData.ts
                        </span>
                      </div>
                    ) : null}
                  </div>
                )}
              </div>

              {/* Prev / Next Navigation within Category */}
              {categoryProjects.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project in category"
                    className="cursor-pointer absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 rounded-full bg-[#0C0C0C]/80 border border-[#D7E2EA]/35 p-2.5 text-[#D7E2EA] hover:bg-[#D7E2EA]/15 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project in category"
                    className="cursor-pointer absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 rounded-full bg-[#0C0C0C]/80 border border-[#D7E2EA]/35 p-2.5 text-[#D7E2EA] hover:bg-[#D7E2EA]/15 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              ) : null}
            </div>

            {/* Description & Counter */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#D7E2EA]/15">
              <p className="text-sm sm:text-base font-light text-[#D7E2EA]/80 leading-relaxed max-w-2xl">
                {project.description}
              </p>
              {categoryProjects.length > 1 ? (
                <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/55 tabular-nums whitespace-nowrap shrink-0">
                  {currentIndex + 1} / {categoryProjects.length}
                </span>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
