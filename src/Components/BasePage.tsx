import type { ReactNode } from "react";

export const BasePage = ({ children }: { children: ReactNode }) => {
  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center gap-10">
      {children}

      <div className="absolute bottom-0 left-0 right-0 w-full flex justify-between px-6 py-4 md:px-8 md:py-5 font-medium text-xs md:text-sm">
        <div className="opacity-60">
          v{__APP_VERSION__} | Hiruka Chansilu | 2025
        </div>
        <a
          className="opacity-60 hover:opacity-80 transition-opacity"
          href="https://github.com/HirukaChansilu/Idle"
        >
          Github
        </a>
      </div>
    </div>
  );
};
