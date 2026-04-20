// ============================================================
// i18n content — English (en) + Traditional Chinese (zh)
// ============================================================

export type Lang = "en" | "zh";

export const content = {
  en: {
    nav: {
      portfolio: "Portfolio",
      tagline: "CEP® · FinTech · Growth",
      items: ["About", "Experience", "Education", "Skills", "Awards", "Contact"],
      ids: ["about", "experience", "education", "skills", "awards", "contact"],
      githubPages: "GitHub Pages",
      langSwitch: "中文",
    },
    hero: {
      location: "Hong Kong · FinTech Professional",
      title1: "Chung Yiu Wing",
      title2: "Brian",
      subtitle: "Manager, Partnership & Growth · Certified ESG Planner (CEP®)",
    },
    about: {
      sectionLabel: "01 — Introduction",
      sectionTitle: "About Me",
      p1a: "A results-driven professional with a background in financial technology, frontline operations, and strategic partnership growth. Currently serving as Manager of Partnership & Growth at ",
      p1b: "Paykool",
      p1c: " — a VISA credit card product under Konew Capital International Limited — where I lead the group-level Streamline Project for parent company K Cash (HKEX: 2483.HK) and drive merchant acquisition across Hong Kong's BNPL market.",
      p2a: "I hold a Bachelor of Commerce (Hons) in Financial Technology from Hong Kong Shue Yan University (GPA 3.5/4.0) and am a ",
      p2b: "Certified ESG Planner (CEP®)",
      p2c: ", reflecting my commitment to integrating sustainable development with modern finance. My experience spans AI model development, risk control, government technology showcasing, and ESG data analytics.",
    },
    experience: {
      sectionLabel: "02 — Career",
      sectionTitle: "Work Experience",
      current: "Current",
    },
    education: {
      sectionLabel: "03 — Academic",
      sectionTitle: "Education",
      certTitle: "Professional Certifications",
      uniName: "Hong Kong Shue Yan University",
      uniDegree: "Bachelor of Commerce (Honors) in Financial Technology",
      uniPeriod: "2020 – 2024",
    },
    skills: {
      sectionLabel: "04 — Capabilities",
      sectionTitle: "Skills",
    },
    awards: {
      sectionLabel: "05 — Recognition",
      sectionTitle: "Awards & Publications",
      paperLabel: "Conference Paper",
    },
    contact: {
      sectionLabel: "06 — Connect",
      sectionTitle: "Get in Touch",
    },
    footer: "© 2025 Chung Yiu Wing Brian · All rights reserved",
  },

  zh: {
    nav: {
      portfolio: "個人履歷",
      tagline: "CEP® · 金融科技 · 業務增長",
      items: ["關於我", "工作經歷", "學歷", "技能", "獎項", "聯絡"],
      ids: ["about", "experience", "education", "skills", "awards", "contact"],
      githubPages: "GitHub 主頁",
      langSwitch: "English",
    },
    hero: {
      location: "香港 · 金融科技專業人士",
      title1: "鍾耀榮",
      title2: "Brian",
      subtitle: "合夥與增長經理 · 認可 ESG 規劃師 (CEP®)",
    },
    about: {
      sectionLabel: "01 — 個人簡介",
      sectionTitle: "關於我",
      p1a: "具備金融科技背景與前線營運經驗的專業經理人，致力於透過科技創新與流程優化推動業務增長。現任職於 ",
      p1b: "Paykool",
      p1c: " 合夥與增長經理——Paykool 為康業信貸快遞旗下的 VISA 信用卡產品——負責主導母公司 K Cash（股份代號：2483.HK）的集團級 Streamline Project，並積極拓展香港「先買後付」市場的商戶合作。",
      p2a: "持有香港樹仁大學金融科技榮譽商學士學位（GPA 3.5/4.0），並考獲 ",
      p2b: "認可 ESG 規劃師 (CEP®)",
      p2c: " 認證，體現了我對融合可持續發展與現代金融的承諾。工作經驗橫跨 AI 模型開發、風險控制、政府科技展示及 ESG 數據分析。",
    },
    experience: {
      sectionLabel: "02 — 職業生涯",
      sectionTitle: "工作經歷",
      current: "現職",
    },
    education: {
      sectionLabel: "03 — 學術背景",
      sectionTitle: "學歷",
      certTitle: "專業認證",
      uniName: "香港樹仁大學",
      uniDegree: "金融科技榮譽商學士",
      uniPeriod: "2020 – 2024",
    },
    skills: {
      sectionLabel: "04 — 專業能力",
      sectionTitle: "技能",
    },
    awards: {
      sectionLabel: "05 — 榮譽",
      sectionTitle: "獎項與學術成就",
      paperLabel: "學術論文",
    },
    contact: {
      sectionLabel: "06 — 聯絡方式",
      sectionTitle: "與我聯絡",
    },
    footer: "© 2025 鍾耀榮 Brian · 版權所有",
  },
};

export const experiences = {
  en: [
    {
      company: "Konew Capital International Limited (康業信貸快遞)",
      role: "Manager, Partnership & Growth",
      product: "Paykool",
      period: "Jun 2025 – Present",
      type: "current",
      description:
        "Paykool is a VISA credit card product under Konew Capital International Limited, offering flexible self-managed installment plans targeting Hong Kong's young consumer market.",
      highlights: [
        {
          title: "Group Streamline Project (K Cash)",
          detail:
            "Appointed to lead the group-level Streamline Project for parent company K Cash (HKEX: 2483.HK). Conducted deep restructuring of the group's overall business operations model, driving significant structural changes that enhanced resource allocation efficiency and market responsiveness.",
        },
        {
          title: "Business Development & Merchant Acquisition",
          detail:
            "Independently secured contracts with over 6 key merchant partners, introducing a stable pipeline of new customers to the platform and expanding Paykool's footprint in the BNPL and credit installment market.",
        },
        {
          title: "Partnership Scheme Design",
          detail:
            "Designed customised installment plans and partnership models tailored to the specific needs of different merchants, significantly improving merchant willingness to partner and customer conversion rates.",
        },
        {
          title: "Merchant Relations & Growth",
          detail:
            "Maintained long-term strategic partnerships, monitored performance metrics, and successfully drove a ~15% increase in new user application rates.",
        },
      ],
    },
    {
      company: "Konew Capital International Limited (康業信貸快遞)",
      role: "Operations Officer",
      product: "Paykool",
      period: "Apr 2025 – Jun 2025",
      type: "past",
      description: "",
      highlights: [
        {
          title: "Team Leadership & Management",
          detail:
            "Managed a 15-member operations team, overseeing daily supervision and resource allocation. Optimised team workflows and successfully reduced average handling time (AHT) by ~10%.",
        },
        {
          title: "Emergency Response & Cross-functional Collaboration",
          detail:
            "Handled various urgent incidents, closely coordinating between frontline and IT departments. Responsible for App QA testing to optimise software stability and user experience.",
        },
        {
          title: "Card Loan Operations Setup",
          detail:
            "Established the initial operational framework for the Card Loan business, laying a solid foundation for subsequent business expansion.",
        },
      ],
    },
    {
      company: "Konew Capital International Limited (康業信貸快遞)",
      role: "Management Trainee — Credit Intelligence & Risk Control",
      product: null,
      period: "Jul 2024 – Apr 2025",
      type: "past",
      description:
        "Konew Capital is a leading licensed money lender in Hong Kong under Konew Fintech Corporation Limited, specialising in property mortgage loans and personal finance with over 200 employees across Hong Kong, Taiwan, and China.",
      highlights: [
        {
          title: "Credit Approval & Risk Assessment",
          detail:
            "Assessed and approved credit card and mortgage loan applications, rigorously reviewing applicants' credit status to balance business growth with risk control.",
        },
        {
          title: "AI Model Development Support",
          detail:
            "Assisted in developing an AI automated approval model, leveraging statistical data and machine learning to enhance credit scoring accuracy and effectively reduce potential non-performing loan rates.",
        },
        {
          title: "Risk Control Process Standardisation",
          detail:
            "Formulated comprehensive risk control strategies, monitored Key Risk Indicators (KRIs), and ensured all approval processes met the company's high standards and compliance requirements.",
        },
      ],
    },
    {
      company: "HKSAR Government — Digital Policy Office (前 OGCIO)",
      role: "Governance & Resources Division (G&R) Intern",
      product: null,
      period: "Jul 2023 – Aug 2023",
      type: "past",
      description:
        "The Office of the Government Chief Information Officer (now Digital Policy Office) drives Hong Kong's digital transformation, overseeing government IT infrastructure, innovation initiatives, and smart city development.",
      highlights: [
        {
          title: "Technology Showcase Management",
          detail:
            "Set up and managed 8+ advanced technology showcase zones, featuring 4D CAVE, Virtual Reality (VR), Internet of Things (IoT), and robotics.",
        },
        {
          title: "AI Video Behaviour Analytics",
          detail:
            "Implemented an AI human behaviour detection system for security monitoring, enhancing real-time alert and monitoring accuracy by 50%.",
        },
      ],
    },
    {
      company: "China Unicom (中國聯通)",
      role: "Information Management Intern",
      product: null,
      period: "Nov 2022 – Feb 2023",
      type: "past",
      description: "",
      highlights: [
        {
          title: "Sensitive Data Management",
          detail:
            "Strictly maintained confidentiality and security of 2,000+ customer sensitive records, ensuring full data privacy compliance.",
        },
        {
          title: "Information Value Analysis",
          detail:
            "Identified and classified 3,000+ pieces of information, evaluating their potential impact on company business operations.",
        },
      ],
    },
    {
      company: "Wizpresso (濃說科技)",
      role: "Summer Intern",
      product: null,
      period: "Jun 2022 – Sep 2022",
      type: "past",
      description:
        "Wizpresso is a leading Hong Kong-based RegTech and AI company, powering thousands of professionals in enterprise workflows with AI-driven compliance, ESG reporting, and market intelligence solutions.",
      highlights: [
        {
          title: "ESG AI Data Analysis",
          detail:
            "Utilised AI language models to analyse ESG reports of Hong Kong-listed companies, contributing to the development of quantitative ESG scoring models.",
        },
        {
          title: "Model Training & Quantification",
          detail:
            "Assisted in training models to quantitatively score ESG performance for various enterprises, identifying and classifying 3,000+ pieces of information and assessing their potential business impact.",
        },
      ],
    },
  ],

  zh: [
    {
      company: "康業信貸快遞 (Konew Capital International Limited)",
      role: "合夥與增長經理",
      product: "Paykool",
      period: "2025年6月 – 現在",
      type: "current",
      description:
        "Paykool 為康業信貸快遞旗下的 VISA 信用卡產品，主打靈活自主分期付款，針對香港年輕消費市場。",
      highlights: [
        {
          title: "母公司集團優化專案（K Cash Streamline Project）",
          detail:
            "受委任主導母公司 K Cash（股份代號：2483.HK）的集團級 Streamline Project。針對集團整體的業務營運模式進行深度重組與流程簡化，推動大幅度的結構性改變，顯著提升資源配置效率與市場反應速度。",
        },
        {
          title: "業務拓展與商戶獲取",
          detail:
            "獨立成功開發並簽署超過 6 間主要商戶的合作協議，為平台引入穩定的新客源，擴大 Paykool 在「先買後付」(BNPL) 及信用卡分期市場的版圖。",
        },
        {
          title: "合作方案設計",
          detail:
            "針對不同商戶的特定需求，設計客製化的分期付款方案及合作模型，顯著提升商戶合作意欲及客戶轉化率。",
        },
        {
          title: "商戶關係與業務增長",
          detail:
            "維持長期戰略合作關係，持續監控合作成效，成功帶動新用戶申請率上升約 15%。",
        },
      ],
    },
    {
      company: "康業信貸快遞 (Konew Capital International Limited)",
      role: "營運部主任",
      product: "Paykool",
      period: "2025年4月 – 2025年6月",
      type: "past",
      description: "",
      highlights: [
        {
          title: "團隊領導與管理",
          detail:
            "管理 15 人的營運團隊，負責日常監督與資源調配，透過優化工作流程，成功縮短平均處理時間 (AHT) 約 10%。",
        },
        {
          title: "緊急應變與跨部門協作",
          detail:
            "處理各類突發急件，緊密協調前線與 IT 部門，並負責 App 測試 (QA) 以優化軟件穩定性與用戶體驗。",
        },
        {
          title: "卡貸業務營運籌備",
          detail:
            "負責 Card Loan（卡貸）業務初期的運作架構建立，為後續業務擴張奠定堅實基礎。",
        },
      ],
    },
    {
      company: "康業信貸快遞 (Konew Capital International Limited)",
      role: "管理培訓生 — 信用智能與風險控制",
      product: null,
      period: "2024年7月 – 2025年4月",
      type: "past",
      description:
        "康業信貸快遞為康業金融科技集團旗下香港領先的持牌貸款機構，專注於物業按揭貸款及個人財務服務，在香港、台灣及中國擁有逾 200 名員工。",
      highlights: [
        {
          title: "信用批核與風險評估",
          detail:
            "負責信用卡及物業按揭貸款的批核工作，嚴格審核申請人信用狀況，平衡業務增長與風險控制。",
        },
        {
          title: "AI 模型開發支援",
          detail:
            "協助開發 AI 自動批核模型，利用統計數據與機器學習技術提高信用評分準確度，有效降低潛在壞帳率。",
        },
        {
          title: "風控流程標準化",
          detail:
            "制定全面的風險控制策略，監測關鍵風險指標 (KRIs)，確保所有批核流程符合公司高標準及合規要求。",
        },
      ],
    },
    {
      company: "香港特別行政區政府 — 數字政策辦公室（前政府資訊科技總監辦公室）",
      role: "管治及資源部實習生",
      product: null,
      period: "2023年7月 – 2023年8月",
      type: "past",
      description:
        "政府資訊科技總監辦公室（現數字政策辦公室）主導香港數字轉型，統籌政府 IT 基礎設施、創新項目及智慧城市發展。",
      highlights: [
        {
          title: "科技展示管理",
          detail:
            "負責設置及管理 8 個以上的先進科技展示區，涵蓋 4D CAVE、虛擬實境 (VR)、物聯網 (IoT) 及機器人技術。",
        },
        {
          title: "AI 影像行為分析",
          detail:
            "實施 AI 人體行為偵測系統用於安全監控，將即時預警與監測準確率大幅提升 50%。",
        },
      ],
    },
    {
      company: "中國聯通 (China Unicom)",
      role: "資訊管理實習生",
      product: null,
      period: "2022年11月 – 2023年2月",
      type: "past",
      description: "",
      highlights: [
        {
          title: "敏感數據管理",
          detail:
            "嚴格負責 2,000 份以上客戶敏感資料的保密與安全處理，確保數據隱私合規。",
        },
        {
          title: "資訊價值分析",
          detail:
            "識別並分類 3,000 條以上的資訊，評估其對公司業務的潛在影響。",
        },
      ],
    },
    {
      company: "Wizpresso（濃說科技）",
      role: "暑期實習生",
      product: null,
      period: "2022年6月 – 2022年9月",
      type: "past",
      description:
        "Wizpresso 是香港領先的 RegTech 與 AI 公司，為企業提供 AI 驅動的合規管理、ESG 報告及市場情報解決方案，服務數千名金融業專業人士。",
      highlights: [
        {
          title: "ESG AI 數據分析",
          detail:
            "利用 AI 語言模型分析香港上市公司的 ESG 報告，協助開發量化 ESG 評分模型。",
        },
        {
          title: "模型訓練與量化",
          detail:
            "協助訓練模型，為各企業的 ESG 表現進行量化打分，識別並分類 3,000 條以上的資訊，評估其對公司業務的潛在影響。",
        },
      ],
    },
  ],
};

export const certifications = {
  en: [
    { name: "Certified ESG Planner (CEP®)", issuer: "International Chamber of Sustainable Development", icon: "🌱" },
    { name: "PCI DSS v4.0 Awareness Training", issuer: "Evolution", icon: "🔒" },
    { name: "Data Science Professional Certificate", issuer: "Itronixsolution", icon: "📊" },
    { name: "Computer Hardware & Networking Certificate", issuer: "The Digital Adda", icon: "💻" },
  ],
  zh: [
    { name: "認可 ESG 規劃師 (CEP®)", issuer: "國際可持續發展商會", icon: "🌱" },
    { name: "PCI DSS v4.0 意識培訓", issuer: "Evolution", icon: "🔒" },
    { name: "數據科學專業證書課程", issuer: "Itronixsolution", icon: "📊" },
    { name: "電腦硬件及網絡證書課程", issuer: "The Digital Adda", icon: "💻" },
  ],
};

export const skillsData = {
  en: [
    { name: "Python", level: 75 },
    { name: "HTML / Web", level: 70 },
    { name: "Financial Analysis", level: 85 },
    { name: "Risk Control", level: 80 },
    { name: "Business Development", level: 90 },
    { name: "ESG Analysis", level: 78 },
    { name: "Project Management", level: 82 },
    { name: "Data Analytics", level: 72 },
  ],
  zh: [
    { name: "Python", level: 75 },
    { name: "HTML / 網頁", level: 70 },
    { name: "財務分析", level: 85 },
    { name: "風險控制", level: 80 },
    { name: "業務拓展", level: 90 },
    { name: "ESG 分析", level: 78 },
    { name: "專案管理", level: 82 },
    { name: "數據分析", level: 72 },
  ],
};

export const awardsData = {
  en: [
    { title: "HK Undergraduate Financial Planners of the Year Award 2022", org: "HKRFP", result: "Certificate of Excellent", icon: "🏆" },
    { title: "Outstanding Interdisciplinary Research Proposal Award", org: "CIEBPR", result: "Winner", icon: "🥇" },
  ],
  zh: [
    { title: "香港大學生財務策劃師年獎 2022", org: "HKRFP", result: "優異獎", icon: "🏆" },
    { title: "傑出跨學科研究建議獎", org: "CIEBPR", result: "冠軍", icon: "🥇" },
  ],
};

export const paperData = {
  en: {
    title: "The Impacts of Social Media Influencers on Followers' Responses to Crisis across the Five Stage of Grief: A Case Study of JPEX Scandal in Hong Kong",
    conference: "International Conference on Acceptance Information Systems (ICIS) WeB 2024",
    status: "Acceptance",
  },
  zh: {
    title: "社交媒體意見領袖對追隨者在危機中悲傷五階段反應的影響：以香港 JPEX 事件為例",
    conference: "國際資訊系統接受會議 (ICIS) WeB 2024",
    status: "獲接受發表",
  },
};

export const contactData = {
  en: [
    { label: "Phone", value: "+852 9769 9995", href: "tel:+85297699995" },
    { label: "Email", value: "yiuwing16781678@gmail.com", href: "mailto:yiuwing16781678@gmail.com" },
    { label: "Location", value: "Hong Kong", href: null },
    { label: "GitHub Pages", value: "chungyiuwing.github.io/yiuwingBrian", href: "https://chungyiuwing.github.io/yiuwingBrian/" },
  ],
  zh: [
    { label: "電話", value: "+852 9769 9995", href: "tel:+85297699995" },
    { label: "電郵", value: "yiuwing16781678@gmail.com", href: "mailto:yiuwing16781678@gmail.com" },
    { label: "所在地", value: "香港", href: null },
    { label: "GitHub 主頁", value: "chungyiuwing.github.io/yiuwingBrian", href: "https://chungyiuwing.github.io/yiuwingBrian/" },
  ],
};
