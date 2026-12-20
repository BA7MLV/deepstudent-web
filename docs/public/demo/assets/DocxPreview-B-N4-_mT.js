import{f as e,j as r}from"./vendor-react-BQh05DPd.js";import{tj as t,cf as o,r4 as n,$ as a,gt as i,oD as c}from"./ui-boot-Cj9pRLBM.js";import{r as l}from"./vendor-docx-pB4rdTlz.js";import{n as s,w as d,f as u}from"./previewUtils-CFbfqIh3.js";import{ld as p}from"./chat-core-BVhSNd9O.js";import{s as x}from"./sanitizeRenderedDom-CaS08esA.js";import{u as m}from"./vendor-i18n-CZ93X8Ce.js";function f(e,r,t){let o=[];for(let n of Array.from(e)){let a=n.toLowerCase(),i=e.getPropertyValue(n).trim();if(!i||"behavior"===a||"-moz-binding"===a||/expression\s*\(|javascript\s*:/i.test(i)||/url\s*\(/i.test(i)&&(!r||!/url\(\s*["']?(?:data:(?:font\/|application\/(?:x-)?font|application\/octet-stream)|blob:)/i.test(i)))continue;t&&"font-size"===a&&!i.includes(t)&&(i=`calc(${i} * var(${t}, 1))`);let c=e.getPropertyPriority(n);o.push(`${n}: ${i}${c?` !${c}`:""};`)}return o.join(" ")}let w=/end of central directory|corrupted zip|corrupt|invalid signature|bad compressed|unexpected eof|invalid stored block|invalid distance|invalid literal|unknown compression/i,h="--docx-font-scale",v=["w-3/5","w-full","w-full","w-11/12","w-full","w-4/5","w-full","w-2/3","w-full","w-full","w-5/6","w-1/2"],b=({base64Content:b,fileName:g,className:y="",zoomScale:$,fontScale:k})=>{let{t:S}=m(["learningHub"]),j=t(),H=j?12:32,N=j?16:28,P=j?16:32,z=j?20:28,R=e.useRef(H);R.current=H;let T=e.useRef(null),A=e.useRef(null),E=e.useRef(null),F=e.useRef(0),[L,M]=e.useState(!0),[C,D]=e.useState(null),[O,q]=e.useState(1),[I,W]=e.useState({current:1,total:0}),[B,U]=e.useState(!1),K=e.useRef(void 0),_=e.useId(),V=e.useMemo(()=>`docx-${_.replace(/[^a-zA-Z0-9_-]/g,"")}`,[_]),X=`[data-docx-instance="${V}"]`,Q=$??1,Y=k??1,Z=e.useMemo(()=>Number((O*Q).toFixed(3)),[O,Q]),G=e.useMemo(()=>!j||O>=.7?1:Math.min(1.6,Number(Math.sqrt(.7/O).toFixed(3))),[j,O]),J=e.useMemo(()=>Number((Y*G).toFixed(3)),[Y,G]);return e.useEffect(()=>{if(!T.current)return;let e=!0,r=++F.current,t=T.current,o=A.current;return(async()=>{M(!0),D(null),W({current:1,total:0});try{q(1);let n=s(b);if(!n){e&&r===F.current&&(D(S("learningHub:docPreview.emptyContent")),M(!1));return}if(await d(),!e||r!==F.current)return;let a=u(n),{issue:i,normalizedBuffer:c}=p(a);if(i){e&&r===F.current&&(D(S("encrypted-or-legacy"===i?"learningHub:officePreview.encryptedOrLegacy":"truncated"===i?"learningHub:officePreview.corruptedOrTruncated":"learningHub:officePreview.invalidFormat")),M(!1));return}if(!e||r!==F.current)return;t.innerHTML="",o&&(o.innerHTML="");let m=document.createElement("div"),w=document.createElement("div");if(await l(c,m,w,{className:"docx-preview",inWrapper:!0,ignoreWidth:!1,ignoreHeight:!0,ignoreFonts:!1,breakPages:!0,ignoreLastRenderedPageBreak:!0,experimental:!1,trimXmlDeclaration:!0,useBase64URL:!0,renderHeaders:!0,renderFooters:!0,renderFootnotes:!0,renderEndnotes:!0,renderComments:!0,debug:!1}),e&&r===F.current){x(m);for(let e of Array.from(m.querySelectorAll('[style*="font-size"]'))){let r=e.style.fontSize;!r||r.includes(h)||(e.style.fontSize=`calc(${r} * var(${h}, 1))`)}t.replaceChildren(...Array.from(m.childNodes)),o&&o.replaceChildren(...function(e,r={}){let t=r.scope??".docx-content-wrapper",o=[];for(let n of Array.from(e.querySelectorAll("style"))){let e=function(e){try{let r=new CSSStyleSheet;if(r.replaceSync(e),r.cssRules.length)return Array.from(r.cssRules)}catch{}try{let r=document.implementation.createHTMLDocument(""),t=r.createElement("style");t.textContent=e,r.head.append(t);let o=t.sheet?.cssRules;if(o?.length)return Array.from(o)}catch{}let r=document.createElement("style");r.media="not all",r.textContent=e,document.head.append(r);let t=r.sheet?.cssRules?Array.from(r.sheet.cssRules):[];return r.remove(),t}(n.textContent??"");if(!e.length)continue;let a=[];for(let o of e)if(o.type===CSSRule.STYLE_RULE){let e=f(o.style,!1,r.fontScaleVar);if(!e)continue;let n=o.selectorText.split(",").map(e=>e.trim()).filter(Boolean).map(e=>`${t} ${e}`);n.length&&a.push(`${n.join(", ")} { ${e} }`)}else if(o.type===CSSRule.FONT_FACE_RULE){let e=f(o.style,!0);e&&a.push(`@font-face { ${e} }`)}if(a.length){let e=document.createElement("style");e.textContent=a.join("\n"),o.push(e)}}return o}(w,{scope:X,fontScaleVar:h})),M(!1)}}catch(n){let o=n instanceof Error?n.message:"";w.test(o)?i.warn("DOCX container unreadable:",o):console.error("Failed to render DOCX:",n),e&&r===F.current&&(t.innerHTML="",D(w.test(o)?S("learningHub:officePreview.corruptedOrTruncated"):o||S("learningHub:docPreview.renderDocxFailed")),M(!1))}})(),()=>{e=!1,F.current+=1,t.innerHTML="",o&&(o.innerHTML="")}},[b]),e.useEffect(()=>{let e=T.current;if(!e)return;let r=0,t=0,o=null,n=null,a=null,i=()=>{let r=E.current,t=e.querySelector(".docx-preview-wrapper")??e.querySelector(".docx-wrapper");if(!r||!t)return;n&&t!==o&&(o&&n.unobserve(o),n.observe(t),o=t);let a=r.clientWidth-2*R.current,i=t.scrollWidth||t.clientWidth;if(a<=0||!i)return;let c=Math.min(1,a/i);q(e=>.01>Math.abs(e-c)?e:Number(c.toFixed(3)))},c=()=>{r&&cancelAnimationFrame(r),r=requestAnimationFrame(i)};return(a=new MutationObserver(()=>{window.clearTimeout(t),t=window.setTimeout(c,150)})).observe(e,{childList:!0,subtree:!0}),n=new ResizeObserver(c),E.current&&n.observe(E.current),c(),()=>{r&&cancelAnimationFrame(r),window.clearTimeout(t),n?.disconnect(),a?.disconnect()}},[b,H]),e.useEffect(()=>{if(L||C)return;let e=T.current,r=E.current;if(!e||!r)return;let t=Array.from(e.querySelectorAll("section.docx-preview, section.docx"));if(W({current:1,total:t.length}),t.length<2)return;let o=new IntersectionObserver(e=>{for(let r of e){if(!r.isIntersecting)continue;let e=t.indexOf(r.target);e<0||W(r=>r.current===e+1?r:{...r,current:e+1})}},{root:r,rootMargin:"-45% 0px -45% 0px",threshold:0});return t.forEach(e=>o.observe(e)),()=>o.disconnect()},[L,C,b]),e.useEffect(()=>{if(!L&&!C&&!(I.total<=1))return U(!0),window.clearTimeout(K.current),K.current=window.setTimeout(()=>U(!1),1600),()=>window.clearTimeout(K.current)},[I,L,C]),r.jsxs("div",{className:`relative min-h-0 overflow-hidden ${y}`,"data-docx-instance":V,"aria-busy":L&&!C,tabIndex:0,onKeyDown:e=>{let r=E.current;if(!r||e.ctrlKey||e.metaKey||e.altKey)return;let t=.9*r.clientHeight;switch(e.key){case"PageDown":r.scrollBy({top:t,behavior:c()});break;case"PageUp":r.scrollBy({top:-t,behavior:c()});break;case"Home":r.scrollTo({top:0,behavior:c()});break;case"End":r.scrollTo({top:r.scrollHeight,behavior:c()});break;default:return}e.preventDefault()},children:[L&&!C&&r.jsx("div",{className:"absolute inset-0 z-10 flex justify-center overflow-hidden",style:{background:"var(--docx-desk)",padding:`${N}px ${H}px 0`},role:"status","aria-label":S("learningHub:docPreview.loadingDocument"),children:r.jsx("div",{className:"flex aspect-[210/297] w-full max-w-[794px] flex-col gap-3 rounded-[2px] px-10 py-12",style:{background:"var(--docx-paper)",boxShadow:"var(--docx-page-shadow)"},"aria-hidden":"true",children:v.map((e,t)=>r.jsx(o,{className:`${0===t?"mb-3 h-5":"h-3"} ${e}`},t))})}),C&&r.jsx("div",{className:"absolute inset-0 z-10 flex items-center justify-center p-8",style:{background:"var(--docx-desk)"},role:"alert",children:r.jsxs("div",{className:"flex max-w-sm flex-col items-center gap-2 text-center",children:[r.jsx(n,{size:40,weight:"thin",className:"mb-1 text-muted-foreground","aria-hidden":"true"}),r.jsx("p",{className:"text-sm font-medium text-foreground",children:S("learningHub:docPreview.cannotPreviewDoc")}),r.jsx("p",{className:"text-xs text-muted-foreground",children:C})]})}),r.jsx("div",{ref:A,"aria-hidden":"true"}),r.jsx(a,{className:"docx-container h-full min-h-0",orientation:"both",viewportRef:E,children:r.jsx("div",{ref:T,className:`docx-content-wrapper${!L&&!C?" ui-rise-in":""}`,"aria-label":g?S("learningHub:docPreview.docxPreviewLabel",{name:g}):S("learningHub:docPreview.docxPreviewDefault"),style:{"--docx-scale":Z.toString(),[h]:J.toString()}})}),!L&&!C&&I.total>1&&r.jsx("div",{"data-wb-blur-surface":!0,className:`pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full border border-border bg-background/90 px-3 py-1 text-xs tabular-nums text-muted-foreground shadow-sm backdrop-blur-sm transition-opacity duration-150 ${B?"opacity-100":"opacity-0"}`,"aria-hidden":!B,children:S("learningHub:docPreview.pageIndicator",{current:I.current,total:I.total})}),r.jsx("style",{children:`
        /* ============ 台面 / 纸面 / 墨色（语义变量组合，无硬编码色值） ============
           暗色模式沿用 Word 网页版与 macOS Quick Look 的策略：纸面保持浅色，
           文档原有的彩色文字、品牌色、高亮不做任何重写，保真且天然可读 */
        ${X} {
          --docx-desk: hsl(var(--muted));
          --docx-paper: hsl(var(--background));
          --docx-ink: hsl(var(--foreground));
          --docx-page-shadow:
            0 1px 2px hsl(var(--foreground) / 0.08),
            0 8px 24px hsl(var(--foreground) / 0.08);
          background: var(--docx-desk);
        }
        :root.dark ${X} {
          --docx-desk: hsl(var(--card));
          --docx-paper: hsl(var(--foreground));
          --docx-ink: hsl(var(--background));
          --docx-page-shadow:
            0 1px 3px hsl(var(--background) / 0.7),
            0 10px 28px hsl(var(--background) / 0.55);
        }

        /* 内容容器：台面留白 + 水平居中 */
        ${X} .docx-content-wrapper {
          min-height: 200px;
          overflow: visible;
          width: max-content;
          margin: 0 auto;
          padding: ${N}px ${H}px;
        }

        /* docx-preview 外层包装（可能带内联 padding）
           注意：docx-preview 库根据 className 配置生成 .{className}-wrapper，
           当前配置 className='docx-preview' → 生成 .docx-preview-wrapper
           同时兼容默认的 .docx-wrapper 以防配置变化

           缩放使用 zoom 而非 transform:scale——zoom 参与布局，
           垂直/水平滚动范围随缩放同步变化，不会出现
           缩小后残留空白滚动区域、放大后底部内容无法滚动到的问题 */
        ${X} .docx-preview-wrapper,
        ${X} .docx-wrapper {
          padding: 0 !important;
          margin: 0;
          background: transparent !important;
          box-shadow: none !important;
          width: max-content;
          max-width: none;
          box-sizing: border-box;
          overflow: visible;
          zoom: var(--docx-scale, 1);
        }

        /* 页面分节 = 一张白纸：柔和投影 + 页间距 + 渐进渲染
           （content-visibility 让离屏页面跳过排版渲染，大文档滚动丝滑；
           选择器特异度需压过库注入的默认 section 样式，保证暗色纸面生效） */
        ${X} .docx-preview-wrapper > section.docx-preview,
        ${X} .docx-wrapper > section.docx {
          background: var(--docx-paper);
          box-shadow: var(--docx-page-shadow);
          border: none;
          border-radius: 2px;
          padding: ${z}px ${P}px;
          margin-bottom: 28px;
          box-sizing: border-box;
          overflow-wrap: break-word;
          content-visibility: auto;
          contain-intrinsic-size: auto 794px auto 1123px;
        }

        /* 文档同时省略 w:pgSz 时避免 max-content 无限撑宽，默认收敛到 A4 纸宽（794px@96dpi） */
        ${X} .docx-preview-wrapper > section.docx-preview:not([style*="width"]),
        ${X} .docx-wrapper > section.docx:not([style*="width"]) {
          width: min(794px, 100vw);
          max-width: 794px;
        }

        /* 默认墨色与基准字号：:where() 保持零特异度，
           任何文档自带的颜色/字号规则（生成样式、内联样式）都优先生效——
           这是"亮色保留原色、字号不抹平层级"的关键 */
        ${X} :where(section.docx-preview, section.docx) {
          color: var(--docx-ink);
          font-size: calc(12pt * var(${h}, 1));
        }

        /* 图片安全约束：不超出纸面（文档内显式尺寸仍然生效） */
        ${X} :where(section.docx-preview, section.docx) img {
          max-width: 100%;
          height: auto;
        }

        /* 被安全策略拦截的链接：明确的禁用观感 */
        ${X} a[data-blocked] {
          text-decoration: line-through;
        }
      `})]})};export{b as DocxPreview,b as default};
