---
# 主題選擇（擇一，把 theme: 那行改成你要的名稱）：
# theme: default               → 簡潔白底
# theme: seriph                → 深色專業風
# theme: apple-basic           → 蘋果簡約風
# theme: bricks                → 磚塊幾何風
# theme: light-icons           → 圖示輕量風
# theme: unicorn               → 粉色活潑風
# theme: academic              → 學術報告風
# theme: frankfurt             → 學術深色風
# theme: "@ktym4a/slidev-theme-ktym4a" → 日系簡約風
# theme: field-manual          → 手冊說明風
# theme: touying               → 進階動畫風
---
theme: touying
background: https://images.unsplash.com/photo-1516321318423-f06f85e504b3
title: Slidev 漸進功能教學
info: |
  Slidev Progressive Features Demo
class: text-center
drawings:
  persist: false
transition: slide-left
mdc: true
---
# Slidev 漸進功能教學
## Progressive Reveal Features
Markdown-based Presentation Framework
---
layout: center
transition: fade-out
---
# 什麼是漸進功能？
<v-click>
讓內容：
- 一步一步出現
- 控制觀眾注意力
- 避免資訊爆炸
</v-click>
<v-click>
這是 Slidev 最強大的功能之一。
</v-click>
---
# 基本 v-click
```html
<v-click>
這段會第二步才出現
</v-click>
<v-click>

這段文字就是第二步才出現。

</v-click>

⸻

多段漸進顯示

<v-click>

第一步

</v-click>
<v-click>

第二步

</v-click>
<v-click>

第三步

</v-click>
<v-click>

第四步

</v-click>

⸻

清單漸進顯示

<v-clicks>

* UAV
* UAS
* UAV Swarm
* FANET
* Attack Surface

</v-clicks>

⸻

程式碼逐步講解

# 建立一個變數
x = 10
# 建立另一個變數
y = 20
# 輸出結果
print(x + y)
<v-click>

這裡使用 Python 基本變數。

</v-click>
<v-click>

最後輸出結果為 30。

</v-click>

⸻

圖片漸進顯示

<div class="grid grid-cols-2 gap-4">
<div>
<v-click>
</v-click>
</div>
<div>
<v-click>

UAV Attack Surface

* GPS Spoofing
* Signal Jamming
* Routing Attack

</v-click>
</div>
</div>

⸻

搭配動畫

<v-click>
<div class="animate-pulse text-4xl text-red-500">

警告！

</div>
</v-click>
<v-click>
<div class="animate-bounce text-2xl">

這是動畫效果

</div>
</v-click>

⸻

漸進表格展示

技術	難度	用途
Markdown	低	簡報
LaTeX	中	數學
Slidev	中	技術簡報

<v-click>

重點

Slidev 很適合技術教學。

</v-click>

⸻

數學公式展示

Pythagorean Theorem

<v-click>

這是最經典的數學公式之一。

</v-click>

⸻

架構圖逐步說明

graph TD
    A[PDF] --> B[Mathpix OCR]
    B --> C[Markdown]
    C --> D[Codex]
    D --> E[Obsidian Wiki]
<v-click>

這是 AI-native research workflow。

</v-click>

⸻

雙欄漸進教學

<div class="grid grid-cols-2 gap-8">
<div>

左邊

<v-clicks>

* Markdown
* YAML
* Components

</v-clicks>
</div>
<div>

右邊

<v-clicks>

* Animation
* LaTeX
* Mermaid

</v-clicks>
</div>
</div>

⸻

聚焦效果

<v-click>

第一個重點

</v-click>
<v-click>

第二個重點

</v-click>
<v-click>

第三個重點

</v-click>

⸻

技術研究簡報應用

<v-clicks>

* Paper Reading
* Attack Taxonomy
* AI Workflow
* Research Mapping
* Knowledge Graph

</v-clicks>

⸻

常見問題

<v-click>

為什麼不用 PowerPoint？

因為：

* Git 管理
* Markdown 編寫
* AI 易生成
* 工程化 workflow

</v-click>

⸻

Slidev + AI Workflow

Markdown
→ Slidev
→ GitHub
→ Vercel
→ 網頁簡報
<v-click>

這就是現代 AI-native presentation workflow。

</v-click>

⸻

layout: center
class: text-center

Thanks

Slidev Progressive Demo

<v-click>

Made with Markdown + AI

</v-click>
```
