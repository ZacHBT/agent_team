# 如何手動上傳至 GitHub (How to Upload)

這個資料夾 (`github_upload_ready`) 包含了啟動 CI/CD 自動部署所需的所有原始碼。

## 步驟指南

1.  **開啟 GitHub Repo**: 在瀏覽器開啟您的 GitHub Repository 頁面。
2.  **上傳檔案**: 點擊 `Add file` > `Upload files`。
3.  **拖曳上傳**: **全選 (Ctrl+A)** 這個資料夾內的所有檔案與資料夾，直接拖曳到 GitHub 網頁的上傳區域。
    *   *注意：請確認有包含 `.github` 資料夾 (這很重要，因為它包含自動部署腳本)。*
4.  **提交變更**: 等待上傳進度條完成後，在下方 "Commit changes" 欄位輸入 `feat: manual upload for deployment`，然後點擊 `Commit changes` 按鈕。

## 接下來會發生什麼事？

1.  GitHub 會收到這些檔案。
2.  `.github/workflows/deploy.yml` 腳本會被觸發。
3.  GitHub Actions (自動化機器人) 會開始打包程式碼、編譯網站 (`npm run build`)，並將結果部署到 GitHub Pages。
4.  約 **2-3 分鐘** 後，您的網站就會上線！

(請至 Repo 的 `Settings` > `Pages` 確認網址)
