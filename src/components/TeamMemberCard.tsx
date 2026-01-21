'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TeamMember } from '@/data/team';
import Image from 'next/image';

interface TeamMemberCardProps {
    member: TeamMember;
    onClick?: () => void;
}

export const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member, onClick }) => {
    return (
        <motion.div
            layoutId={`card-${member.id}`}
            onClick={onClick}
            className="group relative w-full aspect-[3/4] cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-gray-900/50 backdrop-blur-sm transition-all hover:border-white/30 hover:shadow-[0_0_30px_rgba(var(--glow-color),0.3)]"
            style={{
                '--glow-color': hexToRgb(member.color)
            } as React.CSSProperties}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
        >
            {/* Background Image Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80" />

            {/* Character Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
            </div>

            {/* Overlay Info */}
            <div className="absolute inset-0 z-10 flex flex-col justify-end p-6">
                <div className="transform transition-transform duration-300 group-hover:translate-y-[-10px]">
                    <p className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: member.color }}>
                        {member.role}
                    </p>
                    <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
                    <p className="text-sm text-gray-300 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                        {member.description}
                    </p>
                </div>

                {/* Tech Deco Lines */}
                <div className="absolute bottom-0 left-0 w-full h-1" style={{ backgroundColor: member.color }} />
                <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-white/20 rounded-tr-xl" />
            </div>

        </motion.div>
    );
};

// Helper for glow color
function hexToRgb(hex: string) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '255, 255, 255';
}
