---
title: 第一篇示範：如何用這個網站寫 YouTube 影片評論
date: 2026-12-09 12:00:00
youtube: https://www.youtube.com/watch?v=dQw4w9WgXcQ
categories:
  - 影片評論
tags:
  - 示範文章
  - YouTube
excerpt: 這是一篇開站示範文，展示貼上 YouTube 網址就自動放大影片、時間軸跳轉連結與提示框的效果；你可以直接在 Pages CMS 後台修改或刪除。
---

歡迎來到你的新部落格！這篇文章示範了**影片評論**最常用的三種排版元素，之後你在 Pages CMS 後台發文時都可以直接套用。

## 1. 放 YouTube 影片：貼網址就好

最上面那支大影片，只是在後台「**YouTube 影片網址**」欄位貼上網址而已，不用找影片 ID、也不用嵌入碼。

如果想在文章中間再放第二支影片，只要在內文**單獨一行**貼上 YouTube 網址，例如：

```
https://youtu.be/dQw4w9WgXcQ
```

就會變成這樣：

https://youtu.be/dQw4w9WgXcQ

（一般網址、`youtu.be` 短網址、Shorts 網址都可以；網址後面帶 `?t=90` 的話，影片會從第 90 秒開始播。）

## 2. 用色塊框區分「原片摘要」與「你的觀點」

{% note info %}
**原片重點摘要**：這個藍色框適合用來整理影片原本講了什麼，讓讀者一眼就能抓到脈絡。
{% endnote %}

{% note warning %}
**我的觀點／實務補充**：這個黃色框適合寫你的評論、不同意見，或是實際現場經驗的對照。
{% endnote %}

## 3. 時間軸跳轉連結

寫評論提到特定秒數時，可以用標準 YouTube 時間連結（`?t=秒數`），讀者點一下就能直接跳到影片那一秒：

- [01:30](https://youtu.be/dQw4w9WgXcQ?t=90)：講者提出第一個論點
- [04:15](https://youtu.be/dQw4w9WgXcQ?t=255)：這裡有個值得討論的細節

---

> 試完之後，只要登入 [Pages CMS](https://app.pagescms.org/) 就能直接把這篇示範文改成你的第一篇正式評論！
