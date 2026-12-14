// 網站內容：zh 是中文版，en 是英文版；修改內容時請同步更新兩份。
// 區塊與專案編號依順序自動產生。id 為中英文共用的固定網址識別碼；summary 用於首頁，details 用於詳細頁。repo 可省略。

const SITE = {
  zh: {
    lang: "zh-Hant",
    pageTitle: "盧威宇",
    description: "盧威宇，國立中山大學資訊工程碩士生，累積嵌入式系統與低階軟體實作經驗。",
    labels: {
      viewProject: "查看專案", backToProjects: "返回專案列表", technical: "技術細項", diagram: "架構與流程", viewSource: "在 GitHub 查看原始碼", sourceUnavailable: "此專案尚未提供公開原始碼連結。", notFound: "找不到此專案", notFoundHint: "請返回列表選擇專案。",
      about: "簡介", projects: "專案", experience: "學歷與經歷",
      language: "網站語言", resumes: "履歷 PDF",
      resumeHint: "完整履歷 · 在新分頁開啟",
      courses: "修習課程", navigation: "頁面導覽", contact: "聯絡方式", achievement: "競賽成果", competitionOverview: "參賽紀錄", competitionTopics: "競賽題目", backToExperience: "返回學歷與經歷",
    },
    profile: {
      handle: "grandpawarr",                      // 開頭提示字元 ~/grandpawarr $ whoami
      name: "盧威宇",
      alternateName: "Wei-Yu Lu",
      intro: "目前就讀國立中山大學資訊工程學系碩士班，於多媒體資訊科技實驗室研究聲音事件偵測（SED），探討擴散模型的生成式表徵於判別式任務中的應用。研究之外，對計算機架構、底層系統軟體及軟硬體整合具有興趣，並透過相關課程與自主學習累積實作經驗。",
      email: "twtnssh@gmail.com",
      resumes: [
        { label: "中文履歷 PDF", file: "pdf/resume_zh.pdf?v=20261214-1" },
        { label: "English Resume PDF", file: "pdf/resume_en.pdf?v=20261214-1" },
      ],
    },

    // 新增專案：複製一個 { … } 區塊，改內容就好。repo 填「帳號/專案名」。
    projects: [
      {
        "id": "k-os",
        "summary": "以 C 與 x86 組合語言實作 32 位元小型作業系統 K_OS，串接開機、記憶體管理、執行緒排程與磁碟存取。目前已加入檔案系統的格式化、掛載與卸載，持續開發檔案讀寫 API。",
        "details": [
          {
            "title": "核心架構總覽",
            "body": "從啟動程式到核心服務，涵蓋以下六個子系統。",
            "image": "assets/images/k-os/kos-architecture.svg",
            "imageAlt": "核心子系統：記憶體、中斷與系統呼叫、排程、同步、IDE 與檔案系統基礎。",
            "caption": "實作涵蓋記憶體、中斷、排程、同步與磁碟驅動；檔案系統仍在開發。點圖可放大。"
          },
          {
            "title": "記憶體管理：從頁面到小區塊配置",
            "body": "以 bitmap 追蹤實體頁與虛擬頁，提供整頁配置與釋放；再以 arena 管理小區塊，支援核心不同大小的配置需求。透過遞迴頁表映射維護分頁，並以鎖協調多執行緒配置。"
          },
          {
            "title": "中斷介面：串接組語與 C",
            "body": "建立 IDT 與 8259A PIC，將硬體中斷接到 C handler，作為時鐘與磁碟驅動的入口。另實作 int 0x80 分派表與 wrapper，使用測試 handler 檢查參數及回傳值傳遞。"
          },
          {
            "title": "排程與同步：讓執行緒輪流執行、等待資源",
            "body": "實作時鐘驅動的 Round Robin 搶佔式排程，使用組合語言保存與恢復上下文。執行緒可阻塞與喚醒，並透過自旋鎖、mutex 與 semaphore 協調共用資源。"
          },
          {
            "title": "磁碟 I/O：結合驅動、中斷與同步",
            "body": "以 ATA PIO 讀寫磁區，使用 mutex 序列化同一通道的操作，並以 semaphore 等待磁碟 IRQ。其上建立分割區格式化、掛載及卸載；檔案讀寫 API 尚在開發。"
          },
          {
            "title": "測試方式與開發範圍",
            "body": "各子系統有對應測試，可切換執行。現行設定啟用檔案系統測試，檢查根目錄及分割區卸載、格式化與重新掛載流程；以 VGA 輸出、printk 與 panic 資訊觀察核心狀態。目前聚焦核心執行緒與基礎儲存服務。",
            "collapsed": true
          }
        ],
        "name": "K_OS",
        "subtitle": "32 位元 x86 小型作業系統核心",
        "period": "2025.12 – 現在",
        "langs": "C / x86 ASM",
        "description": "重點在於讓各模組協同運作：執行緒需要記憶體與排程，磁碟 I/O 則結合中斷與同步機制。",
        "tags": [
          "C / x86 ASM",
          "Paging",
          "Interrupts",
          "Round Robin",
          "Synchronization",
          "ATA PIO"
        ],
        "repo": "Grandpawarr/K_OS",
        "technicalTitle": "我實作的核心能力",
        "flow": {
          "title": "系統如何運作",
          "description": "以 Bochs 模擬器作為開發環境，從自製啟動程式進入核心，再由中斷、排程與驅動程式共同提供核心服務。",
          "image": "assets/images/k-os/kos-boot.svg",
          "imageAlt": "BIOS 與 MBR → Loader 及保護模式 → 分頁與 ELF 載入 → 核心初始化 → IDE、檔案系統與測試。",
          "caption": "從載入核心到啟動磁碟與檔案系統服務。點圖可放大。",
          "steps": [
            {
              "title": "01　啟動核心",
              "body": "MBR 載入 Bootloader，切換至 32-bit 保護模式、建立分頁，再解析 ELF 載入核心。"
            },
            {
              "title": "02　管理執行",
              "body": "初始化記憶體、中斷與核心執行緒；時鐘中斷驅動排程，在執行緒間切換。"
            },
            {
              "title": "03　連接儲存",
              "body": "IDE 驅動處理磁碟讀寫與 IRQ，檔案系統建立分割區格式與掛載管理。"
            }
          ]
        }
      },
      {
        id: "stm32",
        summary: "以 C 直接操作 STM32F446RE 暫存器，實作周邊驅動，並以 SPI2 loopback 與序列埠輸出驗證資料收發。",
        details: [
          { title: "暫存器與周邊初始化", body: "參照 STM32F446RE 參考手冊實作 GPIO、RCC、SPI 與 I²C 驅動，完成周邊時鐘與腳位初始化設定。" },
          { title: "SPI2 資料收發", body: "以輪詢方式確認 SPI 傳輸狀態，進行資料傳送與接收；透過 loopback 接線將送出的資料接回接收端，逐筆比對內容。" },
          { title: "測試結果與除錯", body: "透過 USART2 與 ST-LINK 虛擬序列埠輸出 PASS／FAIL 結果，檢查收發資料是否一致，作為功能驗證與除錯依據。" },
        ],
        name: "STM32F446RE",
        subtitle: "裸機韌體與周邊驅動實作",
        period: "2026.01 – 現在",
        langs: "C",
        description: "以 C 直接操作 STM32F446RE 暫存器，實作 GPIO、RCC、SPI 與 I²C 驅動。以 SPI2 輪詢式收發搭配 loopback 測試，比對送出與接收的資料，並透過 USART2／ST-LINK 虛擬序列埠輸出結果。",
        tags: ["GPIO / RCC", "SPI / I²C", "Loopback", "USART2", "GNU Arm", "ST-LINK"],
        repo: "Grandpawarr/STM32",
        diagram: "assets/images/stm32/stm32-communication.svg?v=20261214-1",
        diagramAlt: "STM32F446RE 驗證流程：SPI2 傳送端接回接收端，比對資料，再透過 USART2、ST-LINK 虛擬序列埠顯示 PASS 或 FAIL。",
      },
      {
        id: "file-server",
        summary: "以 C、TCP Socket 與 pthread 實作多用戶端檔案伺服器，提供遠端文字檔案操作、權限檢查與基本讀寫衝突判斷。",
        details: [
          { title: "連線與執行緒", body: "使用 TCP Socket 建立 Client–Server 通訊，以獨立 pthread 處理各用戶端連線與操作請求。" },
          { title: "檔案指令與權限", body: "實作 create、read、write、changemode 指令，支援檔案建立、內容下載、覆寫、附加及權限變更。依 owner、group、others 讀寫權限檢查存取，並限制只有擁有者可以修改權限。" },
          { title: "讀寫衝突判斷", body: "以 idle/read/write 狀態旗標追蹤檔案使用情況，判斷讀寫操作是否衝突。" },
        ],
        name: "多用戶端檔案伺服器",
        subtitle: "TCP Socket 與多執行緒",
        period: "2024.11 – 2024.12",
        langs: "C / TCP Socket / pthread",
        description: "以 C、TCP Socket 與 pthread 實作多用戶端檔案伺服器，支援遠端文字檔案操作。以 owner、group、others 讀寫權限檢查各項請求，並透過 idle/read/write 狀態旗標判斷基本讀寫衝突。",
        tags: ["TCP Socket", "pthread", "Permissions", "Concurrency"],
      },
      {
        "id": "vgg-16",
        "summary": "以 Verilog 實作 VGG-16 前兩層卷積的硬體資料路徑，並以 Testbench 驅動完整兩層模擬，將 RGB 影像轉為兩層各 64 張特徵圖。",
        "details": [
          {
            "title": "卷積硬體資料路徑",
            "body": "依課程架構串接 Line Buffer、PE、Adder Tree、Bias 與 ReLU。採 ICP=4、OCP=4，同時處理四個輸入通道，計算四個輸出通道的目前像素；共使用 16 個 PE、144 個乘法器。Testbench 負責提供影像、權重與批次排程。",
            "image": "assets/images/vgg-16/vgg-architecture.png",
            "imageAlt": "四個 Line Buffer 將 3×3 視窗送入四組 PE，每組含四個 PE；後接 partial sum、Bias 與 ReLU。",
            "caption": "卷積資料路徑：輸入 → Line Buffer → PE → 累加與 Bias → ReLU → 輸出。每組 PE 均接收四個輸入通道，圖中連線為簡化示意。來源：HW5 課程說明簡報。"
          },
          {
            "title": "Line Buffer 資料重用",
            "body": "每個輸入通道透過 Line Buffer 保存相鄰列的像素，每個 clock 移入一個樣本並形成 3×3 視窗，重用相鄰卷積位置共用的資料。Testbench 將影像補零至 226×226，硬體排除無效視窗，使輸出維持 224×224。",
            "image": "assets/images/vgg-16/vgg-line-buffer.png",
            "imageAlt": "Line Buffer 以兩列加三個樣本形成 3×3 視窗；跨列時排除無效位置。",
            "caption": "滑動視窗中的九個樣本提供一次 3×3 運算，跨列時需排除無效視窗。來源：HW5 作業文件 Fig. 4。"
          },
          {
            "title": "跨通道累加與 ReLU",
            "body": "第二層每個輸出通道需累加 64 個輸入通道的結果。每次處理四路，分 16 批保留 36-bit signed partial sum；全部累加完成後才採用加入 Bias 與 ReLU 的輸出，避免中間負值過早被截斷。"
          },
          {
            "title": "權重檔案如何對應輸入通道",
            "body": "權重依輸出通道分組，每組內再依輸入通道排列，每個輸入通道的 3×3 權重以由左至右、由上至下的順序儲存。第一層的第 1～9 筆對應第 0 個輸出通道的 R 通道，第 10～18 筆對應 G，第 19～27 筆對應 B；接著才是下一個輸出通道。Bias 另存一個檔案，每個輸出通道對應一筆。",
            "image": "assets/images/vgg-16/vgg-weight-order.png",
            "imageAlt": "Fig. 6(a)：三個 3×3 權重平面依序編號 1～9、10～18、19～27，表示同一輸出通道下的三個輸入通道。",
            "caption": "Fig. 6(a)：權重文字檔的資料排列，圖中數字為儲存順序，不是實際權重值；Bias 按輸出通道順序另行載入。來源：HW5 作業文件。",
            "collapsed": true
          },
          {
            "title": "批次排程與位元截取",
            "body": "第一層採 ICP=4、OCP=4，未使用的第四路輸入與權重補零，分 16 批計算 64 個輸出通道。第二層每組輸出分 16 個輸入批次累積 36-bit signed partial sum，由 Testbench 保存並送回 RTL。第一層結果取 [11:4] 作為第二層 8-bit 輸入，第二層取 [14:7] 輸出圖片；兩者皆採位元截取，不做飽和處理。",
            "collapsed": true
          }
        ],
        "name": "VGG-16",
        "subtitle": "前兩層卷積資料路徑與 RTL 模擬",
        "period": "2024",
        "langs": "Verilog",
        "description": "實作重點是將卷積拆成資料重用、平行乘加與跨通道累加，再整合成能由 Testbench 驅動的資料路徑。以下對應 RTL 設計、定點運算及模組整合的實作。",
        "tags": [
          "Verilog RTL",
          "Datapath",
          "Line Buffer",
          "Fixed-point",
          "Testbench"
        ],
        "results": {
          "title": "專案介紹與成果",
          "description": "將影像卷積運算拆解成可平行執行的硬體模組，完成 RTL、資料銜接與模擬輸出。下方為 224×224 輸入影像，以及兩層各第 0 通道的實際輸出；每層共產生 64 張特徵圖。",
          "images": [
            {
              "src": "assets/images/vgg-16/vgg-input.png",
              "caption": "(a) 輸入影像 · 224×224 RGB",
              "alt": "VGG-16 輸入影像：草地前的橘色小貓"
            },
            {
              "src": "assets/images/vgg-16/vgg-layer1.png",
              "caption": "(b) 第一層 · 第 0 通道",
              "alt": "第一層卷積第 0 通道的灰階特徵圖"
            },
            {
              "src": "assets/images/vgg-16/vgg-layer2.png",
              "caption": "(c) 第二層 · 第 0 通道",
              "alt": "第二層卷積第 0 通道的灰階特徵圖"
            }
          ],
          "note": "原始 RGB 影像，以及兩層卷積各自第 0 通道的輸出；其他通道使用不同權重，呈現不同的影像特徵。"
        },
        "technicalTitle": "硬體架構與實作重點",
        "flow": {
          "title": "系統流程",
          "description": "先看完整資料流：RGB 影像經過兩層 3×3 卷積，通道數依序為 3 → 64 → 64，特徵圖尺寸維持 224×224。",
          "steps": [
            {
              "title": "1. 輸入準備",
              "body": "Testbench 讀取 224×224 RGB 影像、兩層權重與 Bias，將輸入補零至 226×226，並安排通道批次送入 RTL。"
            },
            {
              "title": "2. 第一層：3 → 64",
              "body": "每組濾鏡對 R、G、B 三個通道分別做 3×3 卷積，再加總、加入 Bias 並經過 ReLU。64 組濾鏡產生 64 張特徵圖，由 Testbench 保存並準備成第二層輸入。"
            },
            {
              "title": "3. 第二層：64 → 64",
              "body": "每組濾鏡對前一層的 64 個輸入通道做卷積並分批累加。Testbench 保存並回送 partial sum，RTL 在累加完成後提供加入 Bias 與 ReLU 的結果；64 組濾鏡再產生 64 張特徵圖。"
            },
            {
              "title": "4. 輸出與檢查",
              "body": "Testbench 將兩層結果分別寫成各 64 張特徵圖，並檢查有效輸出位置與每批像素數，完成從影像輸入到兩層輸出的功能模擬。"
            }
          ],
          "image": "assets/images/vgg-16/vgg-flow-zh.svg",
          "imageAlt": "RGB 三通道經第一層卷積產生 64 張特徵圖；這份中間結果直接接入第二層，再產生 64 張輸出特徵圖。",
          "caption": "兩層共用中間的 64 張特徵圖：第一層輸出即為第二層輸入。依本專案兩層卷積流程繪製，點圖可放大。"
        }
      }
    ],

    // 由新到舊排列
    experience: [
      {
        when: "2024.09 – 2026.12",
        title: "國立中山大學 資訊工程學系",
        detail: "碩士（預計 2026 年 12 月畢業）",
        courses: ["計算機結構", "高等作業系統", "UNIX 系統程式設計", "深度學習", "資料庫系統", "硬體描述語言"],
        // 這段經歷期間的成果；沒有成果時可省略 highlights。
        highlights: [
          { id: "imbd-2025", when: "2025", title: "IMBD 智慧製造與大數據分析競賽", detail: "晉級全國決賽", overview: "參與 2025 IMBD 智慧製造與大數據分析競賽，晉級全國決賽。", topics: ["熱位移預測", "晶體生長斷線偵測", "少樣本學習情境下的 CNC 伺服系統分類"] },
        ],
      },
      { when: "2019.08 – 2021.04", title: "玉山商業銀行", detail: "機房維運人員" },
      { when: "2015.08 – 2019.06", title: "世新大學 數位多媒體設計學系", detail: "學士（遊戲設計組）" },
    ],
  },
  en: {
    lang: "en",
    pageTitle: "Wei-Yu Lu",
    description: "Wei-Yu Lu, a computer science master's student at National Sun Yat-sen University, with hands-on experience in embedded systems and low-level software.",
    labels: {
      viewProject: "View project", backToProjects: "Back to projects", technical: "Technical details", diagram: "Architecture and flow", viewSource: "View source on GitHub", sourceUnavailable: "A public source code link is not available for this project.", notFound: "Project not found", notFoundHint: "Return to the list to choose a project.",
      about: "About", projects: "Projects", experience: "Education & Experience",
      language: "Website language", resumes: "Resume PDF",
      resumeHint: "Full resume · Opens in a new tab",
      courses: "Coursework", navigation: "Page navigation", contact: "Contact", achievement: "Achievement", competitionOverview: "Competition entry", competitionTopics: "Competition tasks", backToExperience: "Back to education & experience",
    },
    profile: {
      handle: "grandpawarr",
      name: "Wei-Yu Lu",
      alternateName: "盧威宇",
      intro: "I am pursuing a master's degree in computer science at National Sun Yat-sen University. At the Multimedia Information Technology Lab, I research sound event detection (SED), exploring how generative representations from diffusion models can be used for discriminative tasks. Beyond my research, I am interested in computer architecture, low-level systems software, and hardware–software integration. I have gained hands-on experience in these areas through coursework and independent study.",
      email: "twtnssh@gmail.com",
      resumes: [
        { label: "中文履歷 PDF", file: "pdf/resume_zh.pdf?v=20261214-1" },
        { label: "English Resume PDF", file: "pdf/resume_en.pdf?v=20261214-1" },
      ],
    },
    projects: [
      {
        "id": "k-os",
        "summary": "Implemented K_OS, a small 32-bit x86 operating system in C and assembly, connecting boot, memory management, thread scheduling, and disk access. File-system formatting, mounting, and unmounting are implemented; file read/write APIs are in development.",
        "details": [
          {
            "title": "Kernel architecture",
            "body": "The implementation spans six subsystems, from memory and execution management to storage.",
            "image": "assets/images/k-os/kos-architecture.svg",
            "imageAlt": "Kernel subsystems: memory, interrupts and system calls, scheduling, synchronization, IDE, and file-system foundations.",
            "caption": "Memory, interrupts, scheduling, synchronization, and disk drivers are implemented; the file system is still in development. Select to enlarge."
          },
          {
            "title": "Memory: pages and small-block allocation",
            "body": "Tracked physical and virtual pages with bitmaps and implemented page allocation/free. Arena-based allocation handles smaller requests, recursive page-table mapping supports paging updates, and locks coordinate allocation across threads."
          },
          {
            "title": "Interrupts: connecting assembly and C",
            "body": "Built the IDT and configured the 8259A PIC to route hardware interrupts into C handlers for timer and disk services. Added an int 0x80 dispatch table and wrappers, with test handlers exercising argument and return-value transfer."
          },
          {
            "title": "Scheduling: sharing CPU time and waiting for resources",
            "body": "Implemented timer-driven preemptive round-robin scheduling with assembly context save/restore. Threads can block and wake, while spinlocks, mutexes, and semaphores coordinate shared resources."
          },
          {
            "title": "Disk I/O: combining drivers, interrupts, and synchronization",
            "body": "Implemented ATA PIO sector transfers, serialized operations on each channel with a mutex, and waited for disk IRQs using semaphores. Added partition formatting, mounting, and unmounting; file read/write APIs remain in development."
          },
          {
            "title": "Testing approach and development scope",
            "body": "Subsystem tests can be enabled individually. The current configuration runs file-system tests covering the root directory and partition unmount/format/remount operations. VGA output, printk, and panic diagnostics expose kernel state. Current development focuses on kernel threads and basic storage services.",
            "collapsed": true
          }
        ],
        "name": "K_OS",
        "subtitle": "A small 32-bit x86 operating system kernel",
        "period": "2025.12 – Present",
        "langs": "C / x86 ASM",
        "description": "The focus is on making subsystems work together: threads rely on memory and scheduling, while disk I/O combines interrupts with synchronization.",
        "tags": [
          "C / x86 ASM",
          "Paging",
          "Interrupts",
          "Round Robin",
          "Synchronization",
          "ATA PIO"
        ],
        "repo": "Grandpawarr/K_OS",
        "technicalTitle": "What I implemented",
        "flow": {
          "title": "How the system works",
          "description": "Developed with the Bochs emulator, the system starts through a custom boot sequence, then combines interrupts, scheduling, and drivers to provide kernel services.",
          "image": "assets/images/k-os/kos-boot.svg",
          "imageAlt": "BIOS and MBR → loader and protected mode → paging and ELF loading → kernel initialization → IDE, file system, and tests.",
          "caption": "From loading the kernel to starting storage and file-system services. Select to enlarge.",
          "steps": [
            {
              "title": "01  Boot the kernel",
              "body": "The MBR loads the bootloader, which enters 32-bit protected mode, sets up paging, and loads the ELF kernel."
            },
            {
              "title": "02  Manage execution",
              "body": "Initialize memory, interrupts, and kernel threads. Timer interrupts drive scheduling and thread switching."
            },
            {
              "title": "03  Connect storage",
              "body": "The IDE driver handles disk transfers and IRQs; the file-system layer provides partition formatting and mounting."
            }
          ]
        }
      },
      {
        id: "stm32",
        summary: "Implemented register-level STM32F446RE peripheral drivers in C, using SPI2 loopback and serial output to verify data transfers.",
        details: [
          { title: "Registers and peripheral initialization", body: "Implemented GPIO, RCC, SPI, and I²C drivers from the STM32F446RE reference manual, including peripheral clocks and pin initialization." },
          { title: "SPI2 data transfers", body: "Polled SPI status to transmit and receive data. A loopback connection routes transmitted data back to the receiver for comparison." },
          { title: "Test output and debugging", body: "Reported PASS/FAIL results over USART2 through the ST-LINK virtual COM port to check data integrity and support debugging." },
        ],
        name: "STM32F446RE",
        subtitle: "Bare-metal firmware and peripheral drivers",
        period: "2026.01 – Present",
        langs: "C",
        description: "Implemented GPIO, RCC, SPI, and I²C drivers in C through direct register access. Used polling-based SPI2 transfers and loopback tests to compare transmitted and received data, reporting results over USART2 through the ST-LINK virtual COM port.",
        tags: ["GPIO / RCC", "SPI / I²C", "Loopback", "USART2", "GNU Arm", "ST-LINK"],
        repo: "Grandpawarr/STM32",
        diagram: "assets/images/stm32/stm32-communication.svg?v=20261214-1",
        diagramAlt: "STM32F446RE validation: SPI2 transmit loops back to receive, data is compared, and USART2 sends PASS/FAIL results through the ST-LINK virtual COM port.",
      },
      {
        id: "file-server",
        summary: "A multi-client file server in C using TCP sockets and pthreads, with remote text-file operations, permission checks, and basic read/write conflict detection.",
        details: [
          { title: "Connections and threads", body: "Used TCP sockets for client-server communication, with a separate pthread handling each client connection and its requests." },
          { title: "File commands and permissions", body: "Implemented create, read, write, and changemode commands for file creation, content downloads, overwriting, appending, and permission changes. Checked owner/group/others read-write permissions and restricted permission changes to the file owner." },
          { title: "Read/write conflict detection", body: "Used idle/read/write state flags to track file usage and detect conflicting operations." },
        ],
        name: "Multi-client File Server",
        subtitle: "TCP sockets and multithreading",
        period: "2024.11 – 2024.12",
        langs: "C / TCP Socket / pthread",
        description: "Implemented a multi-client text-file server in C using TCP sockets and pthreads. Checked owner/group/others read-write permissions for requests and used idle/read/write state flags for basic conflict detection.",
        tags: ["TCP Socket", "pthread", "Permissions", "Concurrency"],
      },
      {
        "id": "vgg-16",
        "summary": "Implemented the hardware datapath for the first two VGG-16 convolutional layers in Verilog, with a testbench driving both layers to turn an RGB image into 64 feature maps per layer.",
        "details": [
          {
            "title": "Convolution datapath",
            "body": "Connected line buffers, PEs, adder trees, bias, and ReLU following the course architecture. With ICP=4 and OCP=4, the datapath processes four input channels and computes the current pixel for four output channels in parallel. It contains 16 PEs and 144 multipliers; the testbench supplies images and weights and schedules channel batches.",
            "image": "assets/images/vgg-16/vgg-architecture.png",
            "imageAlt": "Four line buffers feed four PE groups, each containing four PEs, followed by partial-sum accumulation, bias, and ReLU.",
            "caption": "Datapath: input → line buffers → PEs → accumulation and bias → ReLU → output. Each PE group receives all four input channels; wiring is simplified. Source: HW5 course slides."
          },
          {
            "title": "Input reuse with line buffers",
            "body": "Each input channel retains neighboring image rows in a line buffer, accepting one sample per clock and forming a 3×3 window to reuse pixels across adjacent convolution positions. The testbench pads the image to 226×226, while hardware excludes invalid windows to preserve a 224×224 output.",
            "image": "assets/images/vgg-16/vgg-line-buffer.png",
            "imageAlt": "Two rows plus three samples form a 3×3 window; invalid windows are excluded at row boundaries.",
            "caption": "The nine selected samples supply one 3×3 operation; invalid windows are skipped at row boundaries. Source: HW5 handout, Fig. 4."
          },
          {
            "title": "Channel accumulation and ReLU",
            "body": "Each layer-2 output channel sums contributions from 64 input channels. Four are processed at a time over 16 batches, retaining 36-bit signed partial sums. The output with bias and ReLU is used only after all channels have accumulated, preserving negative intermediate values."
          },
          {
            "title": "Mapping weight files to input channels",
            "body": "Weights are grouped by output channel, then by input channel within each group. Each 3×3 plane is stored in row-major order. In layer 1, entries 1–9 belong to the R channel of output channel 0, entries 10–18 to G, and entries 19–27 to B, followed by the next output channel. Biases are stored separately, one entry per output channel.",
            "image": "assets/images/vgg-16/vgg-weight-order.png",
            "imageAlt": "Fig. 6(a): three 3×3 weight planes numbered 1–9, 10–18, and 19–27, representing three input channels for one output channel.",
            "caption": "Fig. 6(a): weight-file order. Numbers indicate storage positions, not coefficient values; biases are loaded separately in output-channel order. Source: HW5 handout.",
            "collapsed": true
          },
          {
            "title": "Batch scheduling and bit extraction",
            "body": "Layer 1 uses ICP=4 and OCP=4, zeroing the unused fourth input and its weights and computing 64 output channels in 16 batches. Layer 2 accumulates 36-bit signed partial sums over 16 input batches per output group, stored and returned by the testbench. Layer 1 takes bits [11:4] for the 8-bit layer-2 input; layer 2 takes [14:7] for image output. Both use bit extraction without saturation.",
            "collapsed": true
          }
        ],
        "name": "VGG-16",
        "subtitle": "First two convolutional layers: datapath and RTL simulation",
        "period": "2024",
        "langs": "Verilog",
        "description": "The implementation combines data reuse, parallel multiply-add operations, and channel accumulation into a testbench-driven datapath, covering RTL design, fixed-point arithmetic, and module integration.",
        "tags": [
          "Verilog RTL",
          "Datapath",
          "Line Buffer",
          "Fixed-point",
          "Testbench"
        ],
        "results": {
          "title": "Project overview and results",
          "description": "Mapped image convolution onto parallel hardware modules and integrated the RTL, data transfers, and simulation output. Below are the 224×224 input image and actual channel-0 outputs from both layers, each of which produces 64 feature maps.",
          "images": [
            {
              "src": "assets/images/vgg-16/vgg-input.png",
              "caption": "(a) Input · 224×224 RGB",
              "alt": "VGG-16 input image: an orange kitten in front of grass"
            },
            {
              "src": "assets/images/vgg-16/vgg-layer1.png",
              "caption": "(b) Layer 1 · Channel 0",
              "alt": "Grayscale feature map for channel 0 of the first convolutional layer"
            },
            {
              "src": "assets/images/vgg-16/vgg-layer2.png",
              "caption": "(c) Layer 2 · Channel 0",
              "alt": "Grayscale feature map for channel 0 of the second convolutional layer"
            }
          ],
          "note": "The original RGB image and output channel 0 from each convolutional layer. Other channels use different weights and show different image features."
        },
        "technicalTitle": "Hardware architecture and implementation",
        "flow": {
          "title": "System flow",
          "description": "The complete path takes an RGB image through two 3×3 convolutional layers. Channel counts progress from 3 → 64 → 64, while feature maps remain 224×224.",
          "steps": [
            {
              "title": "1. Prepare the inputs",
              "body": "The testbench reads the 224×224 RGB image, weights, and biases, pads input to 226×226, and schedules channel batches for the RTL."
            },
            {
              "title": "2. Layer 1: 3 → 64",
              "body": "Each filter convolves the R, G, and B channels with 3×3 weights, sums their contributions, then applies bias and ReLU. The 64 filters produce 64 feature maps, which the testbench stores and prepares as layer-2 input."
            },
            {
              "title": "3. Layer 2: 64 → 64",
              "body": "Each filter convolves all 64 preceding channels and accumulates them in batches. The testbench stores and returns partial sums; RTL supplies the final result with bias and ReLU. The 64 filters produce 64 output feature maps."
            },
            {
              "title": "4. Write and check outputs",
              "body": "The testbench writes 64 feature maps for each layer and checks valid output positions and pixel counts per batch, completing functional simulation from image input through both layers."
            }
          ],
          "image": "assets/images/vgg-16/vgg-flow-en.svg",
          "imageAlt": "Three RGB channels pass through layer 1 to form 64 feature maps. These same maps feed layer 2, producing 64 output maps.",
          "caption": "The shared set of 64 feature maps is both the layer-1 output and the layer-2 input. Drawn from this project’s convolution flow; select the diagram to enlarge."
        }
      }
    ],
    experience: [
      {
        when: "2024.09 – 2026.12",
        title: "National Sun Yat-sen University",
        detail: "M.S. in Computer Science and Engineering · Expected December 2026",
        courses: ["Computer Architecture", "Advanced Operating Systems", "UNIX System Programming", "Deep Learning", "Database Systems", "Hardware Description Languages"],
        highlights: [
          { id: "imbd-2025", when: "2025", title: "IMBD Intelligent Manufacturing & Big Data Analytics Competition", detail: "National finalist", overview: "Participated in the 2025 IMBD Intelligent Manufacturing & Big Data Analytics Competition and advanced to the national finals.", topics: ["Thermal displacement prediction", "Disconnection detection during crystal growth", "CNC servo system classification with few-shot learning"] },
        ],
      },
      { when: "2019.08 – 2021.04", title: "E.SUN Bank", detail: "Data Center Operations Staff" },
      { when: "2015.08 – 2019.06", title: "Shih Hsin University", detail: "Bachelor's degree in Digital Multimedia Design · Game Design Track" },
    ],
  },
};
