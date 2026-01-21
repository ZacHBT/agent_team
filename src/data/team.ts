export type TeamMember = {
    id: string;
    role: string;
    name: string;
    description: string;
    skills: string[];
    image: string;
    color: string;
    quote: string;
};

export const teamMembers: TeamMember[] = [
    {
        id: 'pm',
        role: '專案經理 (PM)',
        name: 'Athena (PM Agent)',
        description: '負責統籌開發流程、需求分析、定義範疇與管理專案日誌。',
        skills: ['需求分析', '任務拆解', '範疇管理'],
        image: '/images/cyberpunk_pm_character_1768830978288.png',
        color: '#3b82f6', // blue
        quote: '效率是成功的靈魂。'
    },
    {
        id: 'visual',
        role: '視覺設計師 (Visual)',
        name: 'Iris (Visual Agent)',
        description: '設定美術風格、生成高質感素材，並確保視覺一致性。',
        skills: ['美術指導', '素材生成', '風格一致性'],
        image: '/images/cyberpunk_visual_designer_character_1768831066624.png',
        color: '#d946ef', // fuchsia
        quote: '美感即是具象化的功能。'
    },
    {
        id: 'uiux',
        role: 'UI/UX 設計師',
        name: 'Kai (UI/UX Agent)',
        description: '設計直觀的介面與使用者流程。專注於結構與體驗。',
        skills: ['版面佈局', '使用者流程', 'Figma/Mockup'],
        image: '/images/cyberpunk_ui_ux_designer_character_1768831267146.png',
        color: '#06b6d4', // cyan
        quote: '清晰至上。'
    },
    {
        id: 'frontend',
        role: '前端工程師 (Frontend)',
        name: 'Neo (Frontend Agent)',
        description: '使用 React/Next.js 與 TailwindCSS 建構現代化使用者介面。',
        skills: ['React/Next.js', 'TailwindCSS', 'Framer Motion'],
        image: '/images/cyberpunk_frontend_specialist_character_1768831148855.png',
        color: '#22c55e', // green
        quote: '程式碼是流動的詩篇。'
    },
    {
        id: 'backend',
        role: '後端架構師 (Backend)',
        name: 'Atlas (Backend Agent)',
        description: '設計穩健的 API、資料庫架構，處理伺服器端邏輯。',
        skills: ['API 設計', '資料庫管理', '伺服器邏輯'],
        image: '/images/cyberpunk_backend_architect_character_1768831337690.png',
        color: '#f97316', // orange
        quote: '穩定是萬物的基石。'
    },
    {
        id: 'qa',
        role: 'QA 工程師',
        name: 'Echo (QA Agent)',
        description: '透過自動化測試與需求驗收，確保產品品質。',
        skills: ['自動化測試', 'Bug 追蹤', '品質驗收'],
        image: '/images/cyberpunk_qa_engineer_character_1768831410308.png',
        color: '#ef4444', // red
        quote: '信任，但要驗證。'
    }
];
