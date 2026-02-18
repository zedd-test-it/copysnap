"use client";

import { Header } from "./header";
import { BottomNav } from "./bottom-nav";
import { Sidebar } from "./sidebar";

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell = ({ children }: AppShellProps) => {
  return (
    <div className="relative flex h-dvh flex-col bg-background md:flex-row">
      {/* Background Decoration */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="bg-grid-pattern absolute inset-0 opacity-50" />
        <div className="animate-blob absolute -left-32 -top-32 h-72 w-72 rounded-full bg-[var(--brand-violet)]/10 blur-3xl" />
        <div className="animate-blob absolute -bottom-32 -right-32 h-72 w-72 rounded-full bg-[var(--brand-pink)]/10 blur-3xl [animation-delay:4s]" />
        <div className="animate-blob absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--brand-violet)]/5 blur-3xl [animation-delay:2s]" />
      </div>

      <Sidebar />

      <div className="relative z-10 flex flex-1 flex-col overflow-hidden">
        <Header />

        <main id="main-content" className="flex-1 overflow-y-auto pb-20 md:pb-0">
          <div className="mx-auto w-full max-w-2xl px-4 py-4 md:px-6 md:py-6">
            {children}
          </div>
        </main>

        <BottomNav />
      </div>
    </div>
  );
};
