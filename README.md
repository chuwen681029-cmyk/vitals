# 健康紀錄表

一個純前端的生理數據記錄工具，無需伺服器，直接在瀏覽器執行。  
資料以 JSON 格式存於 LocalStorage，支援查詢、刪除與匯出。

---

## 功能說明

| 功能 | 說明 |
|---|---|
| 新增紀錄 | 輸入心跳、血壓、體溫、呼吸頻率，按「新增紀錄」儲存 |
| 本地儲存 | 資料以 JSON 格式存入 LocalStorage，重整後不遺失 |
| 關鍵字查詢 | 即時搜尋任意欄位數值（如輸入 `120/80`） |
| 日期篩選 | 設定起始／結束日期，過濾特定區間的紀錄 |
| 刪除紀錄 | 每筆紀錄附帶刪除按鈕，操作前有確認提示 |
| 匯出 JSON | 點擊「下載 JSON」將所有紀錄下載為 `vitals.json` |

---

## 使用方式

### 本地開啟

直接以瀏覽器開啟 `index.html` 即可使用，無需安裝任何套件。

```
index.html   ← 主頁面
script.js    ← 資料邏輯（LocalStorage 讀寫、查詢、刪除、匯出）
style.css    ← 卡片式 UI 樣式
```

### 輸入規則

| 欄位 | 格式 | 範圍 |
|---|---|---|
| 心跳 | 整數 | 30 – 200 bpm |
| 血壓 | `收縮壓/舒張壓`，例如 `120/80` | 各 2–3 位數 |
| 體溫 | 小數點一位，例如 `36.5` | 35.0 – 42.0 °C |
| 呼吸頻率 | 整數 | 5 – 40 次/分 |

### 匯出資料格式

```json
[
  {
    "id": 1715999999999,
    "timestamp": "2026/5/15 下午3:00:00",
    "heartRate": "72",
    "bloodPressure": "120/80",
    "bodyTemp": "36.5",
    "respRate": "16"
  }
]
```

---

## GitHub Pages 設定流程

### 前置條件

- 已有 GitHub 帳號
- 專案三個檔案（`index.html`、`script.js`、`style.css`）皆在同一資料夾

### 步驟

**1. 建立 Repository**

1. 前往 [github.com](https://github.com) 並登入
2. 點擊右上角 **＋ → New repository**
3. Repository name 填入任意名稱（例如 `health-record`）
4. 選擇 **Public**
5. 點擊 **Create repository**

**2. 上傳檔案**

```bash
# 初始化 git（在專案資料夾內執行）
git init
git add index.html script.js style.css README.md
git commit -m "init: 健康紀錄表"

# 替換為你的 GitHub 帳號與 repo 名稱
git remote add origin https://github.com/你的帳號/health-record.git
git branch -M main
git push -u origin main
```

**3. 啟用 GitHub Pages**

1. 進入 Repository 頁面，點擊上方 **Settings**
2. 左側選單點選 **Pages**
3. **Branch** 選擇 `main`，資料夾選 `/ (root)`
4. 點擊 **Save**

**4. 取得網址**

約等待 1–2 分鐘後，頁面會顯示：

```
Your site is live at https://你的帳號.github.io/health-record/
```

複製該網址即可在任何裝置開啟使用。

---

## 注意事項

- LocalStorage 資料儲存於**使用者的瀏覽器本機**，換裝置或清除瀏覽器資料後將遺失
- 建議定期點擊「下載 JSON」備份資料
- 不同瀏覽器的 LocalStorage 互相獨立，同一台電腦用不同瀏覽器開啟，資料不會共用
