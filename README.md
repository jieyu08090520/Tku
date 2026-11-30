# 牧羊草坪生態智慧探索平台

## 開啟
解壓縮後用 VS Code 開啟整個 ecology-project 資料夾。可用 Live Server 開啟 index.html（建議），或在終端機執行 `python -m http.server 8000` 後開啟 http://localhost:8000 。直接雙擊 HTML 亦可瀏覽，但本機儲存跨頁行為依瀏覽器而異。

## Google 串接
已執行過 setup 的同學，不用再建立表單。開啟原本資料庫的「系統入口」，把四個填寫網址填入 js/config.js 的 pre、observe、post、feedback；儲存並重新整理。若尚未建立，google/Code.gs 是先前的 Apps Script 備份，貼到 Google Apps Script 執行 setup 並授權；如 Google 表單要求發布，請在表單介面完成發布及測試權限。My Maps 建立並確認站點後，將可嵌入網址填入 mapEmbed。正式前後測與觀察資料由 Forms 直接寫入 Sheets；私人試算表不要公開。

## 本機展示
地圖為示意，植物圖鑑是辨識指引，並非已確認的物種。學習頁可填本機觀察與練習測驗，成效頁可查詢及匯出 CSV。本機資料不會同步 Google，也不是正式實驗數據。

## 發布
可將前端 HTML、css、js、images 上傳至 GitHub Pages；不要上傳私人資料、帳號憑證或管理網址。正式上線前請測試四個填寫連結及手機版。

## V1.2 GPS 與手機
學習任務 → 生態觀察紀錄，按「取得目前 GPS 位置」。位置保存在暫存，只有主動儲存本機或提交正式表單才記錄。正式表單使用既有「觀察內容」欄位保存經緯度、精度、時間及地圖網址，不新增欄位。要自動帶入所有欄位：把 google/GPS-prefill.gs 貼到原本 Apps Script 的新程式檔，執行 getObservationPrefillConfig，將執行記錄中 window.ECO_CONFIG.observeFields = ...; 整段貼到 js/config.js 最下方，存檔。未設定前仍可複製文字、手動貼到正式表單；Google 表單必須由使用者按提交。手機請用 HTTPS 公開網站（例如 GitHub Pages），不是電腦的 127.0.0.1 或區網 HTTP。iPhone Safari/Android Chrome 需允許定位權限；實際精度受裝置及環境影響。請勿公開含精確位置的個人紀錄。
