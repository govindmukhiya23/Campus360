import React from "react";
import Navbar from "./Navbar";

const DashboardShell = ({ menuItems, selectedId, onSelect, children }) => {
  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <Navbar />
      <div className="max-w-[1440px] w-full mx-auto flex-1 flex flex-col md:flex-row gap-6 px-4 sm:px-6 py-6">
        {/* Sidebar on desktop, horizontal strip on mobile */}
        <aside className="w-full md:w-60 shrink-0">
          <nav
            aria-label="Portal navigation"
            className="bg-card border border-[rgba(31,27,22,0.08)] rounded-xl p-2 flex md:flex-col gap-1 overflow-x-auto md:sticky md:top-20"
          >
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isSelected = selectedId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(item.id)}
                  className={`relative flex items-center gap-2.5 h-9 px-3 rounded-lg text-sm font-medium whitespace-nowrap transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt ${
                    isSelected
                      ? "bg-raised text-ink"
                      : "text-ink-secondary hover:bg-raised/60 hover:text-ink"
                  }`}
                >
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="hidden md:block absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-full bg-cobalt"
                    />
                  )}
                  {Icon && (
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? "text-cobalt" : "text-ink-muted"
                      }`}
                    />
                  )}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 min-w-0 animate-enter">{children}</main>
      </div>
    </div>
  );
};

export default DashboardShell;
