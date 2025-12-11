// FIXME: Fix the line height problem

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

export const Ticker = ({
  children,
  textStylingClass,
  containerStylingClass,
}: {
  children: ReactNode;
  textStylingClass?: string;
  containerStylingClass?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [scrollDistance, setScrollDistance] = useState(0);
  const [duration, setDuration] = useState(0);

  const [animate, setAnimate] = useState(true);

  const handleInteraction = useCallback(() => {
    if (isOverflowing) {
      setAnimate(true);
    }
  }, [isOverflowing]);

  useEffect(() => {
    const checkOverflow = () => {
      const speed = 40;

      const container = containerRef.current;
      const content = textRef.current;

      if (container && content) {
        const contentWidth = content.scrollWidth;
        const containerWidth = container.clientWidth;

        if (contentWidth > containerWidth) {
          const distance = contentWidth - containerWidth;

          setIsOverflowing(true);
          setScrollDistance(distance);

          const calculatedDuration = ((distance / speed) * 1000) / 0.375;
          setDuration(calculatedDuration);
        } else {
          setIsOverflowing(false);
          setScrollDistance(0);
          setDuration(0);
        }
      }
    };

    const containerElement = containerRef.current;
    if (!containerElement) return;

    const resizeObserver = new ResizeObserver(checkOverflow);
    resizeObserver.observe(containerElement);

    checkOverflow();

    return () => resizeObserver.disconnect();
  }, [children]);

  useEffect(() => {
    if (!isOverflowing || !animate) return;

    const update = () => {
      setAnimate(true);

      return setTimeout(() => {
        setAnimate(false);
      }, duration + 1000);
    };

    const timeout = update();

    return () => clearTimeout(timeout);
  }, [animate, duration, isOverflowing]);

  useEffect(() => {
    if (!isOverflowing) return;

    const interval = setInterval(() => {
      handleInteraction();
    }, 45000);

    return () => clearInterval(interval);
  }, [handleInteraction, isOverflowing]);

  return (
    <div
      className={`w-full ${
        isOverflowing
          ? "mask-[linear-gradient(to_right,transparent,black_3rem)] mask-no-repeat mask-position-[-3rem] mask-size-[calc(100%+3rem)]"
          : ""
      }`}
      style={{
        animation:
          isOverflowing && animate
            ? `animate-text-mask-left ${duration}ms linear`
            : "none",
      }}
    >
      <div
        className={`w-full ${
          isOverflowing
            ? "mask-[linear-gradient(to_right,black_calc(100%-3rem),transparent)] mask-no-repeat"
            : ""
        }`}
        style={{
          animation:
            isOverflowing && animate
              ? `animate-text-mask-right ${duration}ms linear`
              : "none",
        }}
      >
        <div
          ref={containerRef}
          className={`relative overflow-hidden whitespace-nowrap w-full ${textStylingClass} ${
            containerStylingClass || ""
          }`}
          onMouseEnter={() => {
            handleInteraction();
          }}
          onTouchStart={() => {
            handleInteraction();
          }}
          onClick={() => {
            handleInteraction();
          }}
        >
          &nbsp;
          <div
            ref={textRef}
            className={`absolute inset-0 w-full h-full pr-1 ${
              textStylingClass || ""
            }`}
            style={
              {
                "--scroll-distance": `-${scrollDistance}px`,
                animation:
                  isOverflowing && animate
                    ? `scroll-text ${duration}ms linear`
                    : "none",
              } as CSSProperties
            }
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
