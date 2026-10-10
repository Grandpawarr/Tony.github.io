# grandpawarr.github.io

盧威宇（Wei-Yu Lu）的中英文個人作品網站。面試官可以切換網站語言、開啟中英文履歷 PDF，或查看專案、學歷與經歷。

[開啟網站](https://grandpawarr.github.io/Tony.github.io/)

## 網站內容

- **個人資訊與履歷**：姓名、Email、中英文切換，以及簡介上方的兩份履歷 PDF 入口。PDF 按鈕在滑鼠移入或鍵盤聚焦時變色，點擊後在新分頁開啟。
- **簡介**：研究方向、系統軟體與嵌入式實作經驗。
- **專案**：四張專案卡片，桌面並排、手機單欄。有 `repo` 的卡片連到 GitHub；未提供 `repo` 時只顯示內容。
- **學歷與經歷**：依時間排列，碩士項目內列出六門修習課程與 IMBD 2025 全國決賽成果。

## 資料夾結構

此資料夾包含網站要發布的檔案。

```text
├── index.html          # 頁面入口、預設中繼資料與無 JavaScript 時的簡易內容
├── README.md           # 專案與網站架構說明
├── .gitignore          # 排除 .DS_Store
├── src/
│   ├── data.js         # 中英文內容：個人資料、專案、課程與經歷
│   ├── components.js   # 使用原生 DOM API 建立畫面元件
│   ├── app.js          # 選擇語言、組裝區塊並掛載頁面
│   └── style.css       # 排版、深淺色模式、互動與響應式樣式
└── pdf/
    ├── resume_zh.pdf   # 公開版中文履歷（不含手機號碼）
    └── resume_en.pdf   # 公開版英文履歷（不含手機號碼）
```