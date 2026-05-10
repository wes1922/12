import{B as e,C as t,F as n,I as r,L as i,O as a,T as o,Y as s,_ as c,_t as l,b as u,g as d,gt as f,h as p,ht as m,mt as h,ot as g,q as _,v,vt as y,x as b,y as x}from"../modules/shiki-BiiZU2CK.js";import{p as S}from"./utils-CmVawvVO-CInC7-4G.js";import{u as C}from"../modules/vue-Dd3WJ1A3.js";import{a as w,l as T,n as E,t as D}from"./context-CMhqCnrz.js";import{d as O,u as k}from"../index-zmcycUF7.js";import{t as A}from"./default-BhtvBp5B.js";import{a as j,i as M}from"../modules/unplugin-icons-71BsVkaQ.js";var N=t({__name:`TitleIcon`,props:{title:{}},setup(e){let t={pnpm:`i-vscode-icons:file-type-light-pnpm`,npm:`i-vscode-icons:file-type-npm`,yarn:`i-vscode-icons:file-type-yarn`,bun:`i-vscode-icons:file-type-bun`,deno:`i-vscode-icons:file-type-deno`,vue:`i-vscode-icons:file-type-vue`,svelte:`i-vscode-icons:file-type-svelte`,angular:`i-vscode-icons:file-type-angular`,react:`i-vscode-icons:file-type-reactjs`,next:`i-vscode-icons:file-type-light-next`,nuxt:`i-vscode-icons:file-type-nuxt`,solid:`logos:solidjs-icon`,astro:`i-vscode-icons:file-type-light-astro`,rollup:`i-vscode-icons:file-type-rollup`,webpack:`i-vscode-icons:file-type-webpack`,vite:`i-vscode-icons:file-type-vite`,esbuild:`i-vscode-icons:file-type-esbuild`,"package.json":`i-vscode-icons:file-type-node`,"tsconfig.json":`i-vscode-icons:file-type-tsconfig`,".npmrc":`i-vscode-icons:file-type-npm`,".editorconfig":`i-vscode-icons:file-type-editorconfig`,".eslintrc":`i-vscode-icons:file-type-eslint`,".eslintignore":`i-vscode-icons:file-type-eslint`,"eslint.config":`i-vscode-icons:file-type-eslint`,".gitignore":`i-vscode-icons:file-type-git`,".gitattributes":`i-vscode-icons:file-type-git`,".env":`i-vscode-icons:file-type-dotenv`,".env.example":`i-vscode-icons:file-type-dotenv`,".vscode":`i-vscode-icons:file-type-vscode`,"tailwind.config":`vscode-icons:file-type-tailwind`,"uno.config":`i-vscode-icons:file-type-unocss`,"unocss.config":`i-vscode-icons:file-type-unocss`,".oxlintrc":`i-vscode-icons:file-type-oxlint`,"vue.config":`i-vscode-icons:file-type-vueconfig`,".mts":`i-vscode-icons:file-type-typescript`,".cts":`i-vscode-icons:file-type-typescript`,".ts":`i-vscode-icons:file-type-typescript`,".tsx":`i-vscode-icons:file-type-typescript`,".mjs":`i-vscode-icons:file-type-js`,".cjs":`i-vscode-icons:file-type-js`,".json":`i-vscode-icons:file-type-json`,".js":`i-vscode-icons:file-type-js`,".jsx":`i-vscode-icons:file-type-js`,".md":`i-vscode-icons:file-type-markdown`,".py":`i-vscode-icons:file-type-python`,".ico":`i-vscode-icons:file-type-favicon`,".html":`i-vscode-icons:file-type-html`,".css":`i-vscode-icons:file-type-css`,".scss":`i-vscode-icons:file-type-scss`,".yml":`i-vscode-icons:file-type-light-yaml`,".yaml":`i-vscode-icons:file-type-light-yaml`,".php":`i-vscode-icons:file-type-php`,".svg":`i-vscode-icons:file-type-svg`};function n(e){let n=e.match(/~([^~]+)~/g);if(n&&n.length>0)return n[0].slice(1,-1);let r=Object.keys(t).sort((e,t)=>t.length-e.length);for(let n of r)if(e.toLowerCase().includes(n.toLowerCase()))return t[n];return``}return(t,r)=>n(e.title)?(i(),x(`div`,{key:0,class:m(`${n(e.title)} w-3.5 h-3.5 relative`)},null,2)):v(`v-if`,!0)}}),P=[`data-title`],F={key:0,class:`slidev-code-block-title`},I={class:`leading-1em`},L=[`title`],R=t({__name:`CodeBlockWrapper`,props:{ranges:{type:Array,default:()=>[]},finally:{type:[String,Number],default:`last`},startLine:{type:Number,default:1},lines:{type:Boolean,default:S.lineNumbers},at:{type:[String,Number],default:`+1`},maxHeight:{type:String,default:void 0},title:{type:String,default:``}},setup(t){let o=t,{$clicksContext:s}=E(),u=g(),f=k();r(()=>{s.unregister(f)}),_(()=>{u.value?.classList.toggle(`slidev-code-line-numbers`,o.lines)}),n(()=>{if(!s||!o.ranges?.length)return;let e=s.calculateSince(o.at,o.ranges.length-1);s.register(f,e);let t=p(()=>e?Math.max(0,s.current-e.start+1):T),n=p(()=>o.finally===`last`?o.ranges.at(-1):o.finally.toString());_(()=>{if(!u.value)return;let e=o.ranges[t.value]??n.value,r=e===`hide`;u.value.classList.toggle(w,r),r&&(e=o.ranges[t.value+1]??n.value);let i=u.value.querySelector(`.shiki`),a=Array.from(i.querySelectorAll(`code > .line`)),s=a.length;if(O(e,s,o.startLine,e=>[a[e]]),o.maxHeight){let e=Array.from(i.querySelectorAll(`.line.highlighted`));e.reduce((e,t)=>t.offsetHeight+e,0)>u.value.offsetHeight?e[0].scrollIntoView({behavior:`smooth`,block:`start`}):e.length>0&&e[Math.round((e.length-1)/2)].scrollIntoView({behavior:`smooth`,block:`center`})}})});let{copied:D,copy:A}=C();function R(){let e=u.value?.querySelector(`.slidev-code`)?.textContent;e&&A(e)}let z=a(`activeTitle`,null),B=p(()=>z===null&&o.title);return(n,r)=>{let a=M,s=j;return i(),x(`div`,{ref_key:`el`,ref:u,class:m([`slidev-code-wrapper relative group`,{"slidev-code-line-numbers":o.lines,active:h(z)===t.title}]),style:l({"max-height":o.maxHeight,"overflow-y":o.maxHeight?`scroll`:void 0,"--start":o.startLine}),"data-title":t.title},[B.value?(i(),x(`div`,F,[b(N,{title:t.title},null,8,[`title`]),d(`div`,I,y(t.title.replace(/~([^~]+)~/g,``).trim()),1)])):v(`v-if`,!0),e(n.$slots,`default`),h(S).codeCopy?(i(),x(`button`,{key:1,class:m([`slidev-code-copy absolute right-0 transition opacity-0 group-hover:opacity-20 hover:!opacity-100`,B.value?`top-10`:`top-0`]),title:h(D)?`Copied`:`Copy`,onClick:r[0]||=e=>R()},[h(D)?(i(),c(a,{key:0,class:`p-2 w-8 h-8`})):(i(),c(s,{key:1,class:`p-2 w-8 h-8`}))],10,L)):v(`v-if`,!0)],14,P)}}}),z={__name:`slides.md__slidev_3`,setup(e){let{$slidev:t,$nav:n,$clicksContext:r,$clicks:a,$page:l,$renderContext:p,$frontmatter:m}=E();return r.setup(),(e,t)=>{let n=R;return i(),c(A,f(o(h(D)(h(m),2))),{default:s(()=>[t[1]||=d(`h1`,null,`基本 v-click`,-1),b(n,{title:``,ranges:[]},{default:s(()=>[...t[0]||=[d(`pre`,{class:`shiki shiki-themes vitesse-dark vitesse-light slidev-code`,style:{"--shiki-dark":`#dbd7caee`,"--shiki-light":`#393a34`,"--shiki-dark-bg":`#121212`,"--shiki-light-bg":`#ffffff`}},[d(`code`,{class:`language-html`},[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`這段會第二步才出現`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`這段文字就是第二步才出現。`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`⸻`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`多段漸進顯示`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`第一步`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`第二步`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`第三步`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`第四步`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`⸻`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`清單漸進顯示`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-clicks`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* UAV`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* UAS`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* UAV Swarm`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* FANET`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* Attack Surface`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-clicks`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`⸻`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`程式碼逐步講解`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`# 建立一個變數`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`x = 10`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`# 建立另一個變數`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`y = 20`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`# 輸出結果`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`print(x + y)`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`這裡使用 Python 基本變數。`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`最後輸出結果為 30。`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`⸻`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`圖片漸進顯示`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`div`),d(`span`,{style:{"--shiki-dark":`#BD976A`,"--shiki-light":`#B07D48`}},` class`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`=`),d(`span`,{style:{"--shiki-dark":`#C98A7D77`,"--shiki-light":`#B5695977`}},`"`),d(`span`,{style:{"--shiki-dark":`#C98A7D`,"--shiki-light":`#B56959`}},`grid grid-cols-2 gap-4`),d(`span`,{style:{"--shiki-dark":`#C98A7D77`,"--shiki-light":`#B5695977`}},`"`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`div`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`div`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`div`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`UAV Attack Surface`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* GPS Spoofing`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* Signal Jamming`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* Routing Attack`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`div`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`div`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`⸻`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`搭配動畫`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`div`),d(`span`,{style:{"--shiki-dark":`#BD976A`,"--shiki-light":`#B07D48`}},` class`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`=`),d(`span`,{style:{"--shiki-dark":`#C98A7D77`,"--shiki-light":`#B5695977`}},`"`),d(`span`,{style:{"--shiki-dark":`#C98A7D`,"--shiki-light":`#B56959`}},`animate-pulse text-4xl text-red-500`),d(`span`,{style:{"--shiki-dark":`#C98A7D77`,"--shiki-light":`#B5695977`}},`"`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`警告！`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`div`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`div`),d(`span`,{style:{"--shiki-dark":`#BD976A`,"--shiki-light":`#B07D48`}},` class`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`=`),d(`span`,{style:{"--shiki-dark":`#C98A7D77`,"--shiki-light":`#B5695977`}},`"`),d(`span`,{style:{"--shiki-dark":`#C98A7D`,"--shiki-light":`#B56959`}},`animate-bounce text-2xl`),d(`span`,{style:{"--shiki-dark":`#C98A7D77`,"--shiki-light":`#B5695977`}},`"`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`這是動畫效果`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`div`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`⸻`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`漸進表格展示`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`技術	難度	用途`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`Markdown	低	簡報`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`LaTeX	中	數學`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`Slidev	中	技術簡報`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`重點`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`Slidev 很適合技術教學。`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`⸻`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`數學公式展示`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`Pythagorean Theorem`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`這是最經典的數學公式之一。`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`⸻`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`架構圖逐步說明`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`graph TD`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`    A[PDF] --> B[Mathpix OCR]`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`    B --> C[Markdown]`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`    C --> D[Codex]`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`    D --> E[Obsidian Wiki]`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`這是 AI-native research workflow。`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`⸻`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`雙欄漸進教學`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`div`),d(`span`,{style:{"--shiki-dark":`#BD976A`,"--shiki-light":`#B07D48`}},` class`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`=`),d(`span`,{style:{"--shiki-dark":`#C98A7D77`,"--shiki-light":`#B5695977`}},`"`),d(`span`,{style:{"--shiki-dark":`#C98A7D`,"--shiki-light":`#B56959`}},`grid grid-cols-2 gap-8`),d(`span`,{style:{"--shiki-dark":`#C98A7D77`,"--shiki-light":`#B5695977`}},`"`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`div`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`左邊`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-clicks`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* Markdown`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* YAML`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* Components`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-clicks`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`div`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`div`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`右邊`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-clicks`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* Animation`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* LaTeX`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* Mermaid`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-clicks`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`div`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`div`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`⸻`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`聚焦效果`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`第一個重點`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`第二個重點`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`第三個重點`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`⸻`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`技術研究簡報應用`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-clicks`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* Paper Reading`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* Attack Taxonomy`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* AI Workflow`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* Research Mapping`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* Knowledge Graph`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-clicks`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`⸻`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`常見問題`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`為什麼不用 PowerPoint？`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`因為：`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* Git 管理`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* Markdown 編寫`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* AI 易生成`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`* 工程化 workflow`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`⸻`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`Slidev + AI Workflow`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`Markdown`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`→ Slidev`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`→ GitHub`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`→ Vercel`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`→ 網頁簡報`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`這就是現代 AI-native presentation workflow。`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`⸻`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`layout: center`)]),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`class: text-center`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`Thanks`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`Slidev Progressive Demo`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`<`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#DBD7CAEE`,"--shiki-light":`#393A34`}},`Made with Markdown + AI`)]),u(`
`),d(`span`,{class:`line`}),u(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`</`),d(`span`,{style:{"--shiki-dark":`#4D9375`,"--shiki-light":`#1E754F`}},`v-click`),d(`span`,{style:{"--shiki-dark":`#666666`,"--shiki-light":`#999999`}},`>`)])])],-1)]]),_:1})]),_:1},16)}}};export{z as default};