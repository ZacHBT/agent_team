import React from 'react';
import { teamMembers } from '@/data/team';
import { TeamMemberCard } from '@/components/TeamMemberCard';
import { WorkflowTimeline } from '@/components/WorkflowTimeline';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-cyan-500/30">
      {/* Hero Section */}
      <section className="relative py-20 px-6 sm:px-12 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black z-0 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 mb-6 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
            自動化開發團隊<br />(Automated Team)
          </h1>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            軟體開發的未來，現在呈現。由專職 AI Agent 協作完成開發生命週期的每個環節。
          </p>
        </div>
      </section>

      {/* Workflow Section (Now Primary - Cinema Mode) */}
      <section className="w-full px-4 sm:px-8 pb-32 max-w-[1920px] mx-auto">
        <h2 className="text-3xl font-bold mb-12 border-l-8 border-purple-500 pl-6 uppercase tracking-widest text-white drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">
          開發流水線 (Live Pipeline)
        </h2>
        <WorkflowTimeline />
      </section>

      {/* Team Grid Section (Secondary - Database View) */}
      <section className="px-6 sm:px-12 pb-24 max-w-5xl mx-auto opacity-80 hover:opacity-100 transition-opacity duration-500">
        <h2 className="text-xl font-bold mb-8 border-l-4 border-cyan-500 pl-4 uppercase tracking-wider text-gray-300">
          現役 Agent 資料庫
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-gray-600 text-sm">
        <p>DESIGNED BY AI • POWERED BY GEMINI</p>
      </footer>
    </main>
  );
}
