[English](README.md) | **繁體中文**

# YZU Portal 自動登入

這是一個 Chrome 擴充功能，會在[元智大學 Portal](https://portalx.yzu.edu.tw/PortalSocialVB/Login.aspx) 登入頁面自動填入學號與密碼，也可以自動選擇中文或英文，並按下登入按鈕。

本專案 fork 自 [tyzesc/Portal-OCR](https://github.com/tyzesc/Portal-OCR)。原專案用來辨識登入頁面的圖形驗證碼，但 Portal 已不再使用該驗證碼，因此擴充功能現在只負責自動填入與登入。OCR 程式碼保留作為[範例](#ocr-範例)。

> 本專案並非元智大學官方專案。

## 安裝擴充功能

此擴充功能不是從 Chrome 線上應用程式商店安裝，需要從資料夾載入。

1. **下載程式碼。** 在[專案頁面](https://github.com/AkmalAgzamov1/Portal-OCR)點選 **Code**，再點選 **Download ZIP**。
2. **解壓縮 ZIP。** 請放在固定的位置，例如「文件」。Chrome 會從這個資料夾載入擴充功能，移動或刪除資料夾後就無法使用。
3. **開啟擴充功能頁面。** 在網址列輸入 `chrome://extensions` 並按下 Enter。
4. **開啟「開發人員模式」。** 開關位於右上角。
5. **點選左上角的「載入未封裝項目」。**
6. **選擇 `YZU-Portal-OCR-Extension` 資料夾。** 它位於解壓縮後的資料夾內。請選擇含有 `manifest.json` 的那一個，不要選外層資料夾。

清單中會出現 **潑頭天眼通**。若要讓按鈕固定顯示，請點選網址列旁的拼圖圖示並將它釘選。

Microsoft Edge 的步驟相同，但頁面網址為 `edge://extensions`。

## 設定

1. 點選工具列上的擴充功能按鈕，開啟設定。
2. 填寫欄位：

   | 欄位 | 說明 |
   |---|---|
   | 帳號 | 你的學號 |
   | 密碼 | 你的 Portal 密碼 |
   | 自動登入？ | 勾選後會自動按下登入按鈕 |
   | 延遲 | 按下按鈕前的等待時間，單位為毫秒，`1000` 為 1 秒 |
   | 語言 / Language | 在登入頁面選擇的語言：中文或 English |

3. 點選 **儲存**。出現「儲存成功」即表示設定已儲存。
4. 開啟 [Portal 登入頁面](https://portalx.yzu.edu.tw/PortalSocialVB/Login.aspx)，學號與密碼應該已自動填入。

**一開始請先不要開啟自動登入。** 請先手動登入一次，確認密碼正確。如果密碼錯誤，每次登入頁面重新載入時，自動登入都可能再次送出錯誤的密碼。

## 關於密碼

擴充功能會將密碼存放在 `chrome.storage.sync`，且沒有加密。如果開啟了 Chrome 同步功能，密碼也會透過 Google 帳戶同步到你的其他電腦。請勿在共用電腦上使用。如果只需要自動填入，Chrome 內建的密碼管理工具會更安全。

## 疑難排解

| 問題 | 解決方法 |
|---|---|
| 顯示資訊清單檔案遺失或無法讀取 | 選錯資料夾了，請選擇 `YZU-Portal-OCR-Extension` |
| 欄位沒有自動填入 | 重新儲存設定，再重新整理登入頁面 |
| 移動資料夾後無法使用 | 移除擴充功能，再從新位置重新載入 |
| 修改或更新了程式碼 | 在 `chrome://extensions` 點選該擴充功能的重新載入圖示 |
| 擴充功能出現「錯誤」按鈕 | 程式也會在其他沒有登入欄位的 `yzu.edu.tw` 頁面執行，這些頁面產生的錯誤不影響登入 |

若要解除安裝，請在 `chrome://extensions` 點選該擴充功能的「移除」。

## OCR 範例

`main.js` 示範如何使用 GraphicsMagick 與 Tesseract 辨識舊的圖形驗證碼。Portal 已不再提供驗證碼圖片，因此**無法再用於目前的 Portal**。

當時的執行環境為 Ubuntu 16.04、Node.js 14、GraphicsMagick 1.3.23 與 Tesseract 3.04.01。

```bash
apt install -y graphicsmagick tesseract-ocr nodejs
npm install gm tesseractocr request
```

### 1. 圖片前處理

原始圖片的文字被灰色線條分割，並且有明顯外框。

![原始驗證碼](https://i.imgur.com/1JPHVGI.png)

先套一層 20% 的閾值，可以去除大部分干擾。原作者測得此時的辨識率約為 80%。

![套用一次閾值後](https://i.imgur.com/rWitamK.png)

再套上一層模糊並取第二次閾值，就可以去除剩餘的噪點並強化線條。

```javascript
gm(image)
    .threshold(20, true)
    .blur(2, 200)
    .threshold(70, true)
    .write('gm.png')
```

![模糊並套用第二次閾值後](https://i.imgur.com/0vGRUf0.png)

### 2. 文字辨識

```javascript
const tesseractocr = require('tesseractocr')
tesseractocr.recognize(img)
    .then(console.log)

// output: 3186
```

## 致謝

原專案作者為 [tyzesc](https://github.com/tyzesc)，並有 [racterub](https://github.com/racterub) 的貢獻。
