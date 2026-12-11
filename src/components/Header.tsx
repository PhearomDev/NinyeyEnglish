import React from "react";
import { SlidersHorizontal } from "lucide-react";
import { AppMode } from "../types";

interface HeaderProps {
  currentMode: AppMode;
  onSelectMode: (mode: AppMode) => void;
  savedCount: number;
  onOpenSettings?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentMode,
  onSelectMode,
  savedCount,
  onOpenSettings,
}) => {
  const navItems: { id: AppMode; label: string; count?: number }[] = [
    { id: "speech", label: "Speech" },
    { id: "text", label: "Writing" },
    { id: "soundlab", label: "Sound Lab" },
    { id: "history", label: "Notes", count: savedCount },
  ];

  return (
    <header className="w-full">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/80 shadow-[0_6px_24px_rgba(30,27,94,0.05),0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand logo only */}
        <button
          type="button"
          onClick={() => onSelectMode("speech")}
          aria-label="Home"
          className="flex items-center cursor-pointer group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4942D4]/30 rounded-lg py-1"
        >
          <img
            src="/assets/aistudio/Code_Generated_Image_e29f22eb.png"
            alt="Niyey English"
            referrerPolicy="no-referrer"
            className="h-11 sm:h-12 w-auto object-contain transition-transform duration-150 group-hover:scale-105"
          />
        </button>

        {/* Zone 2: Clean typographic navigation links */}
        <nav className="flex items-center gap-4 sm:gap-8 overflow-x-auto no-scrollbar">
          {navItems.map((item) => {
            const isActive = currentMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectMode(item.id)}
                className={`relative py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:text-[#4942D4] ${
                  isActive
                    ? "text-slate-950 font-semibold"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <span>{item.label}</span>
                {item.count !== undefined && item.count > 0 && (
                  <span className="ml-1.5 text-[11px] font-mono tabular-nums text-[#4942D4] font-semibold">
                    {item.count}
                  </span>
                )}
                {isActive && (
                  <span className="absolute inset-x-0 bottom-0 h-[2.5px] bg-gradient-to-r from-[#2EA8FF] via-[#4942D4] to-[#4942D4] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single utility action (Settings) */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={() => {
              if (onOpenSettings) onOpenSettings();
              onSelectMode("settings");
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4942D4]/30 ${
              currentMode === "settings"
                ? "bg-[#4942D4] text-white shadow-[0_2px_10px_rgba(73,66,212,0.28)]"
                : "text-slate-600 hover:text-[#4942D4] hover:bg-[#EEF0FF]/80"
            }`}
            title="Typography & Display Settings"
            aria-label="Settings"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Settings</span>
          </button>
        </div>
      </div>
    </header>
  );
};
