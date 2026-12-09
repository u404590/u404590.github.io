# 我的影片評論與筆記站（Hexo + Fluid + Pages CMS）

這份壓縮檔已經幫你把網站外框（與 PowerMan 同款的 Hexo Fluid 主題）、自動部署腳本與網頁後台設定全部配好。只要照下面 **4 個步驟** 做一次，之後就能像一般部落格一樣打開網頁打字發文。

---

## 第 1 步：建立 GitHub 倉庫並上傳檔案

1. 登入 [GitHub](https://github.com/)，點右上角 `+` → **New repository**。
2. **Repository name** 務必填成：`<你的GitHub帳號>.github.io`（例如帳號是 `ming123`，就填 `ming123.github.io`）。
3. 權限選 **Public**，按 **Create repository**。
4. 在新倉庫頁面點 **uploading an existing file**（或用 Git 推送），把這個資料夾裡面的**所有檔案與資料夾**（包含 `.github` 與 `.pages.yml`）整個上傳上去，按 **Commit changes**。
   > 小提醒：若用網頁拖拉上傳看不到 `.github` 和 `.pages.yml`（因為開頭是點 `.` 的隱藏檔），在 Windows 檔案總管請先勾選「檢視 → 顯示 → 隱藏的項目」，Mac 請按 `Cmd + Shift + .` 顯示隱藏檔再一起上傳。

---

## 第 2 步：開啟 GitHub Pages 自動部署

1. 進入倉庫上方的 **Settings** → 左側選單 **Pages**。
2. 在 **Build and deployment → Source** 下拉選單，改成 **GitHub Actions**。
3. 到倉庫上方的 **Actions** 分頁，點選 `Deploy Hexo to GitHub Pages` → 按 **Run workflow**（或之後每次修改檔案都會自動跑）。
4. 等大約 1～2 分鐘出現綠色勾勾後，打開 `https://<你的GitHub帳號>.github.io` 就能看到你的網站上線了！

---

## 第 3 步：接上免費網頁後台（Pages CMS）

1. 打開 [https://app.pagescms.org/](https://app.pagescms.org/)，點 **Sign in with GitHub** 並授權你的 `<帳號>.github.io` 倉庫。
2. 進去後左側就會自動出現中文選單：
   - **影片評論與文章**：按「Add an entry」就能像一般部落格一樣填標題、分類、貼 YouTube 影片、寫評論，按 **Save** 就自動發布！
   - **網站基本設定**：進去把 `網站名稱`、`作者名稱`、`網站網址` 改成你自己的。
   - **關於本站／互動工具清單頁**：隨時可改。

---

## 第 4 步：放進你的互動 HTML 工具（選用）

如果你之前在 Claude 做過互動網頁（例如開關操作模擬器），只要把匯出的 `.html` 檔丟進 `source/tools/` 資料夾（例如 `source/tools/switch-sim.html`），網站就會自動幫你上架到 `https://<你的帳號>.github.io/tools/switch-sim.html`，免登入、也能被 Google 搜到。
