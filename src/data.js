// 網站內容：zh 是中文版，en 是英文版；修改內容時請同步更新兩份。
// 區塊與專案編號依順序自動產生。repo 可省略，補上「帳號/專案名」後卡片就能連到 GitHub。

const SITE = {
  zh: {
    lang: "zh-Hant",
    pageTitle: "盧威宇｜嵌入式與系統軟體",
    description: "盧威宇，國立中山大學資訊工程碩士生，累積嵌入式系統與低階軟體實作經驗。",
    labels: {
      about: "簡介", projects: "專案", experience: "學歷與經歷",
      language: "網站語言", resumes: "履歷 PDF",
      resumeHint: "點選下方按鈕，在新分頁開啟完整履歷 PDF。",
      courses: "修習課程",
    },
    profile: {
      handle: "grandpawarr",                      // 開頭提示字元 ~/grandpawarr $ whoami
      name: "盧威宇",
      alternateName: "Wei-Yu Lu",
      intro: "目前就讀國立中山大學資訊工程學系碩士班，研究聲音事件偵測，探討擴散模型的生成式表徵在判別式任務上的應用。修習計算機結構、高等作業系統與 UNIX 系統程式設計等課程，並以 C 與 x86 組合語言實作小型作業系統核心，持續開發 STM32 裸機韌體與周邊驅動，累積系統軟體與嵌入式開發經驗。曾晉級 IMBD 2025 智慧製造與大數據分析競賽全國決賽。",
      email: "twtnssh@gmail.com",
      resumes: [
        { label: "中文履歷 PDF", file: "pdf/resume_zh.pdf" },
        { label: "English Resume PDF", file: "pdf/resume_en.pdf" },
      ],
    },

    // 新增專案：複製一個 { … } 區塊，改內容就好。repo 填「帳號/專案名」。
    projects: [
      {
        name: "K_OS",
        subtitle: "32 位元 x86 小型作業系統核心",
        period: "2025–現在",
        langs: "C / x86 ASM",
        description: "從 MBR 與載入器開始，完成保護模式切換、分頁與核心高位址映射，實作中斷、int 0x80 系統呼叫、搶佔式執行緒排程與同步機制。",
        tags: ["Bootloader", "Paging", "IDT / PIC", "Syscall", "Scheduler"],
        repo: "Grandpawarr/K_OS",
      },
      {
        name: "STM32F446RE",
        subtitle: "裸機韌體與周邊介面",
        period: "2026–現在",
        langs: "C",
        description: "依照資料手冊直接操作暫存器，實作 GPIO 與 SPI（輪詢與中斷式）；STM32 與 Arduino 之間的 SPI 通訊含指令格式、ACK/NACK 交握與狀態機。",
        tags: ["GPIO", "SPI", "Interrupt", "GNU Arm", "ST-Link"],
        repo: "Grandpawarr/STM32",
      },
      {
        name: "多用戶端檔案伺服器",
        subtitle: "TCP Socket 與多執行緒",
        period: "2024",
        langs: "C / TCP Socket / pthread",
        description: "以 C、TCP Socket 與 pthread 實作多用戶端檔案伺服器，支援檔案建立、讀取、覆寫、附加及權限修改。採用 owner、group、others 讀寫權限模型控管檔案存取，並以 idle/read/write 狀態旗標管理並行操作。",
        tags: ["TCP Socket", "pthread", "Permissions", "Concurrency"],
      },
      {
        name: "VGG-16",
        subtitle: "前兩層卷積加速器設計",
        period: "2024",
        langs: "Verilog",
        description: "以 Verilog 設計 VGG-16 前兩層卷積加速器，包含 Line Buffer、PE、Adder Tree 與 ReLU 模組。利用 Line Buffer 進行資料重用，並初步分析設計的週期數、面積及關鍵路徑。",
        tags: ["Verilog", "Line Buffer", "PE", "ReLU", "Data Reuse"],
      },
    ],

    // 由新到舊排列
    experience: [
      {
        when: "2025 ~ 2027",
        title: "國立中山大學 資訊工程學系",
        detail: "碩士（預計 2027 年 11 月畢業）",
        courses: ["計算機結構", "高等作業系統", "UNIX 系統程式設計", "深度學習", "資料庫系統", "硬體描述語言"],
        // 這段經歷期間的成果；沒有成果時可省略 highlights。
        highlights: [
          { when: "2025", title: "IMBD 智慧製造與大數據分析競賽", detail: "晉級全國決賽" },
        ],
      },
      { when: "2019 – 2021", title: "玉山商業銀行", detail: "資料中心營運工程師" },
      { when: "2015 – 2019", title: "世新大學 數位多媒體設計學系", detail: "學士" },
    ],
  },
  en: {
    lang: "en",
    pageTitle: "Wei-Yu Lu | Embedded Systems & Systems Software",
    description: "Wei-Yu Lu, a computer science master's student at National Sun Yat-sen University, with hands-on experience in embedded systems and low-level software.",
    labels: {
      about: "About", projects: "Projects", experience: "Education & Experience",
      language: "Website language", resumes: "Resume PDF",
      resumeHint: "Select a language below to open the full resume PDF in a new tab.",
      courses: "Coursework",
    },
    profile: {
      handle: "grandpawarr",
      name: "Wei-Yu Lu",
      alternateName: "盧威宇",
      intro: "I am a computer science master's student at National Sun Yat-sen University. My research focuses on sound event detection, exploring generative representations from diffusion models for discriminative tasks. Alongside coursework in computer architecture, advanced operating systems, and UNIX system programming, I am building a small x86 operating system kernel in C and assembly and developing STM32 bare-metal firmware and peripheral drivers. I was also a national finalist in the IMBD 2025 intelligent manufacturing and big data analytics competition.",
      email: "twtnssh@gmail.com",
      resumes: [
        { label: "中文履歷 PDF", file: "pdf/resume_zh.pdf" },
        { label: "English Resume PDF", file: "pdf/resume_en.pdf" },
      ],
    },
    projects: [
      {
        name: "K_OS",
        subtitle: "A small 32-bit x86 operating system kernel",
        period: "2025–Present",
        langs: "C / x86 ASM",
        description: "Built an MBR and bootloader, switched to protected mode, and enabled paging with higher-half kernel mapping. Implemented interrupts, an int 0x80 system call interface, preemptive thread scheduling, and synchronization primitives.",
        tags: ["Bootloader", "Paging", "IDT / PIC", "Syscall", "Scheduler"],
        repo: "Grandpawarr/K_OS",
      },
      {
        name: "STM32F446RE",
        subtitle: "Bare-metal firmware and peripheral interfaces",
        period: "2026–Present",
        langs: "C",
        description: "Implemented GPIO and SPI through direct register access, using both polling and interrupts. Built SPI communication between an STM32 and an Arduino with a command format, ACK/NACK handshaking, and a state machine.",
        tags: ["GPIO", "SPI", "Interrupt", "GNU Arm", "ST-Link"],
        repo: "Grandpawarr/STM32",
      },
      {
        name: "Multi-client File Server",
        subtitle: "TCP sockets and multithreading",
        period: "2024",
        langs: "C / TCP Socket / pthread",
        description: "Built a multi-client file server in C with TCP sockets and pthreads, supporting file creation, reading, overwriting, appending, and permission changes. Used owner/group/others read-write permissions to control access and idle/read/write state flags to manage concurrent operations.",
        tags: ["TCP Socket", "pthread", "Permissions", "Concurrency"],
      },
      {
        name: "VGG-16",
        subtitle: "Accelerator for the first two convolutional layers",
        period: "2024",
        langs: "Verilog",
        description: "Designed an accelerator for the first two convolutional layers of VGG-16 in Verilog, with Line Buffer, PE, Adder Tree, and ReLU modules. Used line buffers for data reuse and performed an initial analysis of cycle count, area, and critical paths.",
        tags: ["Verilog", "Line Buffer", "PE", "ReLU", "Data Reuse"],
      },
    ],
    experience: [
      {
        when: "2025 ~ 2027",
        title: "National Sun Yat-sen University",
        detail: "M.S. in Computer Science and Engineering · Expected November 2027",
        courses: ["Computer Architecture", "Advanced Operating Systems", "UNIX System Programming", "Deep Learning", "Database Systems", "Hardware Description Languages"],
        highlights: [
          { when: "2025", title: "IMBD Intelligent Manufacturing & Big Data Analytics Competition", detail: "National finalist" },
        ],
      },
      { when: "2019 – 2021", title: "E.SUN Bank", detail: "Data Center Operations Engineer" },
      { when: "2015 – 2019", title: "Shih Hsin University", detail: "Bachelor's degree in Digital Multimedia Design" },
    ],
  },
};
