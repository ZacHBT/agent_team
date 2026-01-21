'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Code, Figma, Rocket, Search, Trello, Server, Layout, RefreshCw, Play, Pause, Square } from 'lucide-react';
import { teamMembers } from '@/data/team';

// Define Node Types
type WorkflowNode = {
    id: string;
    label: string;
    icon: React.ElementType;
    description: string;
    details: string[];
    color: string;
    // Coordinates for the Circuit Board Grid (0-100 scale ideally, or absolute cols)
    x: number;
    y: number; // 0 = top (frontend), 1 = center (main), 2 = bottom (backend)
    assignedAgentIds: string[]; // Agents responsible for this step
};

const nodes: WorkflowNode[] = [
    {
        id: 'planning',
        label: '計畫籌備',
        icon: Trello,
        description: '需求分析與策略',
        details: ['PM Agent 任務分派', '定義範疇與里程碑', '實作計畫核准'],
        color: '#3b82f6',
        x: 0,
        y: 1,
        assignedAgentIds: ['pm']
    },
    {
        id: 'design',
        label: '設計製作',
        icon: Figma,
        description: '視覺與體驗設計',
        details: ['Visual Agent 生成素材', 'UI/UX Agent 設計流程', 'Design Freeze 定案'],
        color: '#d946ef',
        x: 1,
        y: 1,
        assignedAgentIds: ['visual', 'uiux']
    },
    // Branching: Frontend
    {
        id: 'frontend',
        label: '前端開發',
        icon: Layout,
        description: '介面實作',
        details: ['Frontend Agent', 'React/Next.js 建置', '互動特效實作'],
        color: '#22c55e',
        x: 2,
        y: 0,
        assignedAgentIds: ['frontend']
    },
    // Branching: Backend
    {
        id: 'backend',
        label: '後端開發',
        icon: Server,
        description: 'API 與資料',
        details: ['Backend Agent', 'DB Schema 設計', 'API 邏輯實作'],
        color: '#f97316',
        x: 2,
        y: 2,
        assignedAgentIds: ['backend']
    },
    {
        id: 'qa',
        label: '整合驗收',
        icon: Search,
        description: '品質保證測試',
        details: ['QA Agent 執行測試', '自動化腳本驗證', 'Bug 回報與修復'],
        color: '#ef4444',
        x: 3,
        y: 1,
        assignedAgentIds: ['qa']
    },
    {
        id: 'launch',
        label: '正式發布',
        icon: Rocket,
        description: '部署與上線',
        details: ['Production Build', '部署策略執行', '線上監控'],
        color: '#8b5cf6', // Violet
        x: 4,
        y: 1,
        assignedAgentIds: ['pm', 'backend'] // PM & Backend typically monitor launch
    }
];

export const WorkflowTimeline = () => {
    const [activeNode, setActiveNode] = useState<string | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    // Auto-Play Logic
    useEffect(() => {
        if (!isPlaying) return;

        let currentIndex = 0;
        const interval = setInterval(() => {
            if (currentIndex >= nodes.length) {
                setIsPlaying(false);
                setActiveNode(null);
                clearInterval(interval);
                return;
            }
            setActiveNode(nodes[currentIndex].id);
            currentIndex++;
        }, 2000); // 2 seconds per step

        return () => clearInterval(interval);
    }, [isPlaying]);

    // Grid config
    const gridCols = 5;
    const gridRows = 3;
    const spacingX = 200; // px distance between cols
    const spacingY = 120; // px distance between rows (top/center/bottom)

    // Helper to calculate position
    const offsetX = 170; // Increased padding to prevent popup clipping
    const getPos = (n: WorkflowNode) => ({
        left: n.x * spacingX + offsetX,
        top: n.y * spacingY + 80   // +80 padding for text
    });

    return (
        <div className="w-full relative group rounded-3xl overflow-hidden border border-white/10 bg-gray-950 shadow-[0_0_80px_rgba(59,130,246,0.15)]">
            {/* Cyberpunk Grid Background */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                                    linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px'
                }}
            />
            {/* Vignette & Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-transparent to-gray-950 z-0 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)] z-0 pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center py-12">
                {/* Control Panel */}
                <div className="mb-10 flex gap-4 bg-black/40 backdrop-blur-md p-1.5 rounded-full border border-white/10 shadow-lg">
                    <button
                        onClick={() => setIsPlaying(!isPlaying)}
                        className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold transition-all duration-300 ${isPlaying
                            ? 'bg-red-500/20 text-red-400 border border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.3)]'
                            : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 hover:bg-cyan-500/30 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]'
                            }`}
                    >
                        {isPlaying ? <Square size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                        <span className="text-sm tracking-wide">{isPlaying ? '停止模擬 (STOP)' : '啟動開發專案 (START)'}</span>
                    </button>
                </div>

                <div className="w-full overflow-x-auto overflow-y-visible flex justify-center relative min-h-[500px]">
                    <div className="relative w-[1350px] h-[450px]">

                        {/* SVG Circuit Lines */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                            <defs>
                                <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                                    <stop offset="50%" stopColor="#22c55e" stopOpacity="0.5" />
                                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
                                </linearGradient>
                                <filter id="glow">
                                    <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                                    <feMerge>
                                        <feMergeNode in="coloredBlur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                            </defs>

                            {/* Main Path: Planning -> Design */}
                            <CircuitPath x1={0} y1={1} x2={1} y2={1} spacingX={spacingX} spacingY={spacingY} color="#3b82f6" delay={0} offsetX={offsetX} />

                            {/* Branching: Design -> Frontend */}
                            <CircuitPath x1={1} y1={1} x2={2} y2={0} spacingX={spacingX} spacingY={spacingY} color="#d946ef" delay={0.5} offsetX={offsetX} />

                            {/* Branching: Design -> Backend */}
                            <CircuitPath x1={1} y1={1} x2={2} y2={2} spacingX={spacingX} spacingY={spacingY} color="#d946ef" delay={0.5} offsetX={offsetX} />

                            {/* Merging: Frontend -> QA */}
                            <CircuitPath x1={2} y1={0} x2={3} y2={1} spacingX={spacingX} spacingY={spacingY} color="#22c55e" delay={1.0} offsetX={offsetX} />

                            {/* Merging: Backend -> QA */}
                            <CircuitPath x1={2} y1={2} x2={3} y2={1} spacingX={spacingX} spacingY={spacingY} color="#f97316" delay={1.0} offsetX={offsetX} />

                            {/* Final: QA -> Launch */}
                            <CircuitPath x1={3} y1={1} x2={4} y2={1} spacingX={spacingX} spacingY={spacingY} color="#ef4444" delay={1.5} offsetX={offsetX} />

                            {/* Feedback Loop: QA -> Design (Dashed) */}
                            <path
                                d={`M ${3 * spacingX + offsetX} ${1 * spacingY + 80 + 30} 
                            C ${3 * spacingX + offsetX} ${1 * spacingY + 80 + 100}, 
                              ${1 * spacingX + offsetX} ${1 * spacingY + 80 + 100}, 
                              ${1 * spacingX + offsetX} ${1 * spacingY + 80 + 30}`}
                                fill="none"
                                stroke="#ef4444"
                                strokeWidth="2"
                                strokeDasharray="5,5"
                                className="opacity-30"
                            />
                            <text x={2 * spacingX + offsetX} y={1 * spacingY + 80 + 90} fill="#ef4444" fontSize="10" textAnchor="middle" className="opacity-50 tracking-widest uppercase">
                                Feedback Loop (Fix Cycle)
                            </text>
                        </svg>

                        {/* Nodes */}
                        {nodes.map((node) => {
                            const pos = getPos(node);
                            const isActive = activeNode === node.id;
                            const Icon = node.icon;
                            // Get assigned agents
                            const assignedAgents = teamMembers.filter(m => node.assignedAgentIds.includes(m.id));

                            // Determine vertical direction
                            const isBottomRow = node.y >= 2;

                            // Determine horizontal alignment (Prevent clipping on edges)
                            const isLeftColumn = node.x === 0;
                            const isRightColumn = node.x === 4;

                            // Dynamic Popup Classes
                            let popupPositionClass = 'left-1/2 -translate-x-1/2 origin-center'; // Default Center
                            let arrowPositionClass = 'left-1/2 -translate-x-1/2'; // Default Center

                            if (isLeftColumn) {
                                popupPositionClass = 'left-[-40px] origin-top-left'; // Anchor to left, expand right
                                arrowPositionClass = 'left-[65px]';   // Arrow points to node center
                            } else if (isRightColumn) {
                                popupPositionClass = 'right-[-40px] origin-top-right'; // Anchor to right, expand left
                                arrowPositionClass = 'right-[65px]';
                            }

                            return (
                                <div
                                    key={node.id}
                                    className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group z-10"
                                    style={{ left: pos.left, top: pos.top }}
                                >
                                    {/* Floating Label (Top) */}
                                    <motion.div
                                        className={`mb-3 text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${isActive ? 'text-white' : 'text-gray-500'}`}
                                        style={{ color: isActive ? node.color : undefined }}
                                    >
                                        {node.label}
                                    </motion.div>

                                    {/* Hexagon Node Button */}
                                    <motion.button
                                        onClick={() => setActiveNode(isActive ? null : node.id)}
                                        className={`relative w-16 h-16 flex items-center justify-center transition-all duration-300
                                    ${isActive ? 'scale-110 drop-shadow-[0_0_15px_rgba(var(--glow-color),0.8)]' : 'hover:scale-105'}
                                `}
                                        style={{ '--glow-color': hexToRgb(node.color) } as React.CSSProperties}
                                    >
                                        {/* Avatars Overlay (When Active or Hover) */}
                                        <div className={`absolute -right-12 top-0 flex flex-col gap-1 transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`}>
                                            {assignedAgents.map(agent => (
                                                <img
                                                    key={agent.id}
                                                    src={agent.image}
                                                    alt={agent.name}
                                                    className="w-8 h-8 rounded-full border border-white/50 bg-black object-cover"
                                                    title={agent.name}
                                                />
                                            ))}
                                        </div>

                                        {/* Hexagon Background */}
                                        <div className={`absolute inset-0 opacity-20 ${isActive ? 'opacity-40' : 'group-hover:opacity-30'}`}
                                            style={{ backgroundColor: node.color, clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
                                        />
                                        <div className="absolute inset-[2px] bg-gray-950 z-0"
                                            style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
                                        />

                                        <Icon
                                            size={28}
                                            className={`relative z-10 transition-colors duration-300 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}
                                            style={{ color: isActive ? node.color : undefined }}
                                        />

                                        {/* Status Ring (Spinning when active?) */}
                                        {isActive && (
                                            <motion.div
                                                className="absolute inset-[-4px] rounded-full border border-dashed border-white/30 z-[-1]"
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                            />
                                        )}
                                    </motion.button>

                                    {/* Details Popup */}
                                    <AnimatePresence>
                                        {isActive && (
                                            <motion.div
                                                initial={{ opacity: 0, y: isBottomRow ? -10 : 10, scale: 0.9 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                className={`absolute w-72 bg-gray-900/95 backdrop-blur-xl border border-white/20 rounded-lg p-5 shadow-2xl z-50 text-left transition-all duration-300 ${isBottomRow ? 'bottom-24 mb-2' : 'top-24 mt-2'
                                                    } ${popupPositionClass}`}
                                                style={{ borderColor: node.color }}
                                            >
                                                {/* Arrow Triangle */}
                                                <div
                                                    className={`absolute w-4 h-4 bg-gray-900 border-l border-white/20 transform rotate-45 ${isBottomRow
                                                        ? '-bottom-2 border-b' // Pointing Down
                                                        : '-top-2 border-t'    // Pointing Up
                                                        } ${arrowPositionClass}`}
                                                    style={{
                                                        borderColor: node.color,
                                                        // Adjust borders based on direction
                                                        [isBottomRow ? 'borderTopColor' : 'borderBottomColor']: 'transparent',
                                                        [isBottomRow ? 'borderRightColor' : 'borderRightColor']: 'transparent'
                                                    }}
                                                />

                                                {/* Popup Header with Agent Info */}
                                                <div className="flex items-center gap-3 mb-3">
                                                    <div className="flex -space-x-2">
                                                        {assignedAgents.map(agent => (
                                                            <img
                                                                key={agent.id}
                                                                src={agent.image}
                                                                className="w-10 h-10 rounded-full border-2 border-black object-cover"
                                                            />
                                                        ))}
                                                    </div>
                                                    <div>
                                                        <h4 className="text-white font-bold text-sm leading-tight">{node.description}</h4>
                                                        <span className="text-[10px] text-gray-400 uppercase tracking-wider">
                                                            {assignedAgents.map(a => a.role).join(' & ')}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="w-full h-px bg-white/10 my-2" />
                                                <ul className="space-y-2">
                                                    {node.details.map((d, i) => (
                                                        <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                                                            <span className="w-1.5 h-1.5 rounded-full mt-1 shrink-0" style={{ backgroundColor: node.color }} />
                                                            {d}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

// Helper Component for Circuit Lines
const CircuitPath = ({ x1, y1, x2, y2, spacingX, spacingY, color, delay, offsetX }: any) => {
    // Calculate precise center points
    const startX = x1 * spacingX + offsetX;
    const startY = y1 * spacingY + 80;
    const endX = x2 * spacingX + offsetX;
    const endY = y2 * spacingY + 80;

    // Bezier control points for smooth S-curve
    const midX = (startX + endX) / 2;
    const pathD = `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`;

    return (
        <>
            {/* Background Line */}
            <path d={pathD} fill="none" stroke="#333" strokeWidth="2" />

            {/* Animated Light Beam */}
            <motion.path
                d={pathD}
                fill="none"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.5, delay: delay, ease: "easeInOut" }}
                filter="url(#glow)"
            />
        </>
    );
};

function hexToRgb(hex: string) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '255, 255, 255';
}
