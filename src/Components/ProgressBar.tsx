import { useEffect, useRef, useState } from "react";

import usePlayer from "../hooks/usePlayer";
import { convertMsToMinutesAndSeconds } from "../lib/func";

export const ProgressBar = ({ mini = false }: { mini?: boolean }) => {
  const { status, progress, seek } = usePlayer();

  const [isDragging, setIsDragging] = useState(false);
  const [localProgress, setLocalProgress] = useState(progress);

  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number>(null);

  useEffect(() => {
    const update = () => {
      if (!isDragging && progressFillRef.current) {
        setLocalProgress(progress);
        const percentage = (progress / (status?.duration ?? 1)) * 100;
        progressFillRef.current.style.transform = `translateX(-${
          100 - percentage
        }%)`;
      }
    };

    animationFrameRef.current = requestAnimationFrame(update);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [progress, isDragging, status?.duration]);

  const handleInteraction = (clientX: number, shouldSeek = false) => {
    if (
      !progressBarRef.current ||
      !status?.duration ||
      !seek ||
      !progressFillRef.current
    )
      return;

    const rect = progressBarRef.current.getBoundingClientRect();
    const clickX = clientX - rect.left;
    const width = rect.width;
    const percentage = Math.max(0, Math.min(1, clickX / width));
    const newProgress = percentage * status.duration;

    setLocalProgress(newProgress);
    progressFillRef.current.style.transform = `translateX(-${
      100 - percentage * 100
    }%)`;

    if (shouldSeek) {
      seek(newProgress);
    }
    return newProgress;
  };
  const handleInteractionStart = (clientX: number) => {
    setIsDragging(true);
    handleInteraction(clientX);
  };
  const handleInteractionEnd = () => {
    if (isDragging) {
      setIsDragging(false);
      seek(localProgress);
    }
  };

  const handleInteractionMove = (clientX: number) => {
    if (isDragging) {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      animationFrameRef.current = requestAnimationFrame(() => {
        handleInteraction(clientX);
      });
    }
  };

  return (
    <div className="flex items-center w-full gap-2">
      <div
        className={`font-bold opacity-80 w-[3.65rem] ${
          mini ? "text-xs" : "text-sm lg:text-base"
        }`}
      >
        {convertMsToMinutesAndSeconds(isDragging ? localProgress : progress)}
      </div>
      <div
        className="w-full h-full flex items-center"
        ref={progressBarRef}
        onClick={(e) => handleInteraction(e.clientX)}
        onMouseDown={(e) => handleInteractionStart(e.clientX)}
        onMouseMove={(e) => handleInteractionMove(e.clientX)}
        onMouseUp={handleInteractionEnd}
        onMouseLeave={handleInteractionEnd}
        onTouchStart={(e) => handleInteractionStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleInteractionMove(e.touches[0].clientX)}
        onTouchEnd={handleInteractionEnd}
      >
        <div
          className={`bg-white/20 w-full rounded-full relative overflow-hidden cursor-pointer ${
            mini ? "h-1" : "h-1 lg:h-1.5"
          }`}
        >
          <div
            ref={progressFillRef}
            className={`bg-white/80 rounded-full w-full ${
              mini ? "h-1" : "h-1 lg:h-1.5"
            }`}
            style={{
              transform: `translateX(-${
                100 -
                ((isDragging ? localProgress : progress) /
                  (status?.duration ?? 1)) *
                  100
              }%)`,
            }}
          />
        </div>
      </div>
      <div
        className={`font-bold opacity-80 w-[3.65rem] ${
          mini ? "text-xs" : "text-sm lg:text-base"
        }`}
      >
        {convertMsToMinutesAndSeconds(status?.duration ?? 0)}
      </div>
    </div>
  );
};
