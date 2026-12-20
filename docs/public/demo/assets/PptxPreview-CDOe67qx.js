import{_ as e}from"./vite-runtime-BLAyYh1C.js";import{f as t,j as r}from"./vendor-react-BQh05DPd.js";import{x as n}from"./vendor-pptx-BoBqSINm.js";import{cf as i,$ as a,gt as l}from"./ui-boot-Cj9pRLBM.js";import{n as o,w as s,f as c}from"./previewUtils-CFbfqIh3.js";import{ld as p}from"./chat-core-BVhSNd9O.js";import{s as u}from"./sanitizeRenderedDom-CaS08esA.js";import{u as d}from"./vendor-i18n-CZ93X8Ce.js";let f=".pptx-preview-slide-wrapper",m=()=>"u">typeof window&&!!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,x=/end of central directory|corrupted zip|invalid zip|unexpected end|bad archive|invalid signature|not a valid|malformed|truncated|xml|invalid (?:block|stored|distance|code|bit|literal)|incorrect (?:header|data) check|unknown compression|uncompressed data size mismatch|data size mismatch|crc|deflate|inflate/i;async function h(t,r,n){if("u"<typeof DOMParser)return 0;let{default:i}=await e(async()=>{let{default:e}=await import("./vendor-docx-pB4rdTlz.js").then(e=>e.j);return{default:e}},true              ?[]:void 0,import.meta.url),a=await i.loadAsync(r),l=function(e,t,r){if(t&&r&&"u">typeof DOMParser){let e=new DOMParser,n=e.parseFromString(r,"application/xml"),i=new Map,a=n.getElementsByTagName("*");for(let e=0;e<a.length;e+=1){let t=a[e];if("Relationship"!==t.localName)continue;let r=t.getAttribute("Id"),n=t.getAttribute("Target");if(r&&n){let e=n.replace(/^\/+/,"");i.set(r,e.startsWith("ppt/")?e:`ppt/${e}`)}}let l=e.parseFromString(t,"application/xml"),o=[],s=new Set,c=l.getElementsByTagName("*");for(let e=0;e<c.length;e+=1){let t=c[e];if("sldId"!==t.localName)continue;let r=t.getAttribute("r:id")??t.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships","id"),n=r?i.get(r):void 0;n&&!s.has(n)&&(s.add(n),o.push(n))}if(o.length>0)return o}return e.filter(e=>/^ppt\/slides\/slide\d+\.xml$/i.test(e)).sort((e,t)=>Number(/slide(\d+)\.xml$/i.exec(e)?.[1]??0)-Number(/slide(\d+)\.xml$/i.exec(t)?.[1]??0))}(Object.keys(a.files),await a.file("ppt/presentation.xml")?.async("string")??null,await a.file("ppt/_rels/presentation.xml.rels")?.async("string")??null);if(0===l.length)return 0;let o=new DOMParser,s=[];for(let e=0;e<l.length;e+=1){let t=await a.file(l[e])?.async("string");if(!t)continue;let r=o.parseFromString(t,"application/xml"),n=[],i=r.getElementsByTagName("*");for(let e=0;e<i.length;e+=1){let t=i[e];if("p"!==t.localName)continue;let r="",a=t.getElementsByTagName("*");for(let e=0;e<a.length;e+=1)"t"===a[e].localName&&(r+=a[e].textContent??"");let l=r.trim();l&&n.push(l)}s.push({index:e+1,paragraphs:n})}if(!s.some(e=>e.paragraphs.length>0))return 0;let c=Math.max(320,Math.min(960,Math.round(n||960))),p=Math.round(9*c/16);t.innerHTML="";let u=document.createElement("div");for(let e of(u.className="pptx-preview-wrapper",s)){let t=document.createElement("div");t.className=`pptx-preview-slide-wrapper pptx-preview-slide-wrapper-${e.index-1}`,t.style.width=`${c}px`,t.style.minHeight=`${p}px`,t.style.position="relative",t.style.boxSizing="border-box",t.style.padding="40px 48px",t.style.display="flex",t.style.flexDirection="column",t.style.justifyContent="center",t.style.gap="14px",t.style.color="hsl(var(--card-foreground))",t.style.background="hsl(var(--card))";let r=document.createElement("div");r.className="slide-wrapper",r.style.display="flex",r.style.flexDirection="column",r.style.gap="12px",e.paragraphs.forEach((e,t)=>{let n=document.createElement(0===t?"h2":"p");n.textContent=e,n.style.margin="0",n.style.lineHeight=0===t?"1.35":"1.6",n.style.fontSize=0===t?"24px":"16px",n.style.fontWeight=0===t?"600":"400",n.style.color=0===t?"hsl(var(--card-foreground))":"hsl(var(--muted-foreground))",n.style.wordBreak="break-word",r.appendChild(n)}),t.appendChild(r),u.appendChild(t)}return t.appendChild(u),s.length}let w=({index:e,isActive:n,meta:i,cloneSlide:a,onSelect:l,label:o})=>{let s=t.useRef(null),c=t.useRef(null),[p,u]=t.useState(!1),d=i?.width||960,f=i?Math.max(1,Math.round(104/i.width*i.height)):Math.round(58.5);return t.useEffect(()=>{let e=s.current;if(!e)return;let t=new IntersectionObserver(e=>{for(let t of e)u(t.isIntersecting)},{rootMargin:"160px 0px"});return t.observe(e),()=>t.disconnect()},[]),t.useEffect(()=>{let t=c.current;if(!t||(t.replaceChildren(),!p||!i))return;let r=a(e);if(r)return r.style.position="absolute",r.style.top="0",r.style.left="0",r.style.transform=`scale(${104/d})`,r.style.transformOrigin="top left",t.appendChild(r),()=>{t.replaceChildren()}},[p,i,e,a,d]),t.useEffect(()=>{n&&s.current?.scrollIntoView({block:"nearest",behavior:m()?"auto":"smooth"})},[n]),r.jsxs("button",{ref:s,type:"button",onClick:()=>l(e),"aria-label":o,"aria-current":n?"true":void 0,className:`group relative shrink-0 self-center overflow-hidden rounded-md border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background [@media(pointer:coarse)]:inline-flex [@media(pointer:coarse)]:min-h-11 [@media(pointer:coarse)]:items-center [@media(pointer:coarse)]:justify-center ${n?"border-primary shadow-sm ring-1 ring-primary":"border-border/60 hover:border-border hover:shadow-sm"}`,children:[r.jsx("div",{ref:c,"aria-hidden":!0,className:"pptx-thumb-canvas relative overflow-hidden bg-white",style:{width:104,height:f}}),r.jsx("span",{"aria-hidden":!0,className:`absolute left-1 top-1 rounded px-1 text-2xs font-medium leading-4 tabular-nums shadow-sm transition-colors duration-150 ${n?"bg-primary text-primary-foreground":"bg-background/85 text-muted-foreground"}`,children:e+1})]})},g=({base64Content:e,fileName:g,className:b="",zoomScale:v,onSlideInfoChange:y})=>{let{t:N}=d(["learningHub"]),k=t.useRef(null),E=t.useRef(null),j=t.useRef(0),P=t.useRef(null),T=t.useRef([]),[M,S]=t.useState(0),[A,C]=t.useState(!1),[H,R]=t.useState(!0),[z,$]=t.useState(null),[I,O]=t.useState(0),[D,F]=t.useState(0),[L,_]=t.useState(1),[q,W]=t.useState(!1),B=t.useRef(null),K=t.useRef(!1),V=t.useRef(null),U=t.useCallback(()=>{V.current&&window.clearTimeout(V.current),V.current=window.setTimeout(()=>{K.current=!1,V.current=null},160)},[]),X=v??1,G=t.useMemo(()=>Number((L*X).toFixed(3)),[L,X]),J=t.useCallback(()=>{W(!0),B.current&&window.clearTimeout(B.current),B.current=window.setTimeout(()=>W(!1),1400)},[]);t.useEffect(()=>()=>{B.current&&window.clearTimeout(B.current),V.current&&window.clearTimeout(V.current)},[]),t.useEffect(()=>{if(!k.current)return;let t=!0,r=++j.current,i=k.current;return(async()=>{R(!0),$(null),_(1),F(0),O(0),T.current=[],S(e=>e+1);try{let a=o(e);if(!a){t&&r===j.current&&($(N("learningHub:docPreview.emptyContent")),R(!1));return}if(await s(),!t||r!==j.current)return;let l=c(a),{issue:d,normalizedBuffer:m}=p(l);if(d){t&&r===j.current&&($(N("encrypted-or-legacy"===d?"learningHub:officePreview.encryptedOrLegacy":"truncated"===d?"learningHub:officePreview.corruptedOrTruncated":"learningHub:officePreview.invalidFormat")),R(!1));return}if(!t||r!==j.current)return;i&&(i.innerHTML="");let x=E.current?.clientWidth||i.clientWidth,w=Math.max(320,Math.min(960,Math.round(x||960))),g=n(i,{width:w});P.current=g;let b=null;try{await g.preview(m)}catch(e){b=e}if(await new Promise(e=>window.setTimeout(e,0)),await s(),t&&r===j.current){b||u(i);let e=i.querySelectorAll(f);if(b||0===e.length||!function(e){for(let t=0;t<e.length;t+=1){let r=e[t];if((r.textContent??"").trim().length>0||r.querySelector("img, svg, canvas, table, video, audio"))return!0}return!1}(e)){let n=await h(i,m,w).catch(()=>0);if(!t||r!==j.current)return;if(n>0)e=i.querySelectorAll(f);else if(b)throw b}let n=[];e.forEach(e=>{let t=e.getBoundingClientRect(),r=parseFloat(e.style.width)||960,i=parseFloat(e.style.height)||(t.width>0?t.height/t.width*r:9*r/16);n.push({width:r,height:i})}),T.current=n,S(e=>e+1),F(e?.length||0),O(0),R(!1)}}catch(e){if(l.warn("[PptxPreview] Failed to render PPTX:",e),t&&r===j.current){i.innerHTML="";let t=e instanceof Error?e.message:"";$(x.test(t)?N("learningHub:officePreview.corruptedOrTruncated"):N("learningHub:docPreview.renderPptxFailed")),R(!1)}}})(),()=>{t=!1,j.current+=1;try{P.current?.destroy()}catch{}P.current=null,T.current=[],i.innerHTML=""}},[e]),t.useEffect(()=>{let e=k.current;if(!e)return;let t=0,r=0,n=null,i=null,a=()=>{let t=E.current,r=e.querySelector(".pptx-preview-wrapper");if(!t||!r)return;let n=t.clientWidth,i=r.scrollWidth||r.clientWidth;if(!n||!i)return;let a=Math.min(1,n/i);_(e=>.01>Math.abs(e-a)?e:Number(a.toFixed(3)))},l=()=>{t&&cancelAnimationFrame(t),t=requestAnimationFrame(a)};return(i=new MutationObserver(()=>{r&&window.clearTimeout(r),r=window.setTimeout(l,120)})).observe(e,{childList:!0,subtree:!0}),E.current&&(n=new ResizeObserver(l)).observe(E.current),l(),()=>{t&&cancelAnimationFrame(t),r&&window.clearTimeout(r),n?.disconnect(),i?.disconnect()}},[e]),t.useEffect(()=>{let e=k.current,t=E.current;if(!e||!t||0===D)return;let r=Array.from(e.querySelectorAll(f));if(!r.length)return;let n=new Map,i=new IntersectionObserver(e=>{for(let t of e)n.set(t.target,t.isIntersecting?t.intersectionRatio:0);if(K.current)return;let t=-1,i=0;r.forEach((e,r)=>{let a=n.get(e)??0;a>i&&(i=a,t=r)}),t>=0&&O(t)},{root:t,threshold:[0,.25,.5,.75,1]});return r.forEach(e=>i.observe(e)),()=>i.disconnect()},[D]),t.useEffect(()=>{let e=E.current;if(!e||0===D)return;let t=()=>{J(),K.current&&U()};return e.addEventListener("scroll",t,{passive:!0}),()=>e.removeEventListener("scroll",t)},[D,J,U]);let Q=t.useCallback(e=>{if(!k.current)return;let t=k.current.querySelectorAll(f);t[e]&&(K.current=!0,U(),t[e].scrollIntoView({behavior:m()?"auto":"smooth",block:"start"}),O(e),J())},[J,U]),Y=t.useCallback(e=>{let t=k.current;if(!t)return null;let r=t.querySelectorAll(f)[e];if(!r)return null;let n=r.cloneNode(!0);return n.classList.remove("pptx-preview-slide-wrapper"),n.classList.add("pptx-thumb-slide"),n},[]),Z=t.useRef(y);Z.current=y;let ee=t.useCallback(()=>{C(e=>{let t=!e;return t&&window.getSelection()?.removeAllRanges(),t})},[]);t.useEffect(()=>{y&&(D>0?y({current:I,total:D,navigateTo:Q,thumbnailsOpen:A,onToggleThumbnails:ee}):y(null))},[I,D,Q,A,ee,y]),t.useEffect(()=>()=>{Z.current?.(null)},[]);let et=!z&&D>0;return r.jsxs("div",{className:`relative flex h-full min-h-0 flex-col overflow-hidden bg-muted/30 ${b}`,"aria-busy":H&&!z,tabIndex:0,onKeyDown:e=>{if(0===D||e.ctrlKey||e.metaKey||e.altKey)return;let t=e.target;if(!t||"INPUT"!==t.tagName&&"TEXTAREA"!==t.tagName&&!t.isContentEditable){switch(e.key){case"PageDown":case"ArrowRight":Q(Math.min(D-1,I+1));break;case"PageUp":case"ArrowLeft":Q(Math.max(0,I-1));break;case"Home":Q(0);break;case"End":Q(D-1);break;default:return}e.preventDefault()}},children:[H&&!z&&r.jsx("div",{className:"absolute inset-0 z-10 flex flex-col items-center gap-6 overflow-hidden bg-background/90 px-8 py-10",role:"status","aria-label":N("learningHub:docPreview.pptxLoading"),children:[0,1,2].map(e=>r.jsx(i,{className:"aspect-video w-full max-w-xl shrink-0 rounded-lg",style:{opacity:1-.28*e}},e))}),z&&r.jsx("div",{className:"absolute inset-0 flex items-center justify-center p-8 text-destructive bg-background z-10",role:"alert",children:r.jsxs("p",{children:[N("learningHub:docPreview.cannotPreviewSlides"),": ",z]})}),r.jsxs("div",{className:"relative flex min-h-0 flex-1 flex-row",children:[et&&r.jsx("nav",{"data-open":A,"aria-hidden":!A,className:`pptx-thumb-rail absolute inset-y-0 left-0 z-20 flex min-h-0 w-[8.5rem] flex-col overflow-hidden border-r border-border/60 bg-background/95 shadow-md transition-[transform,opacity] duration-200 ease-out motion-reduce:transition-none ${A?"translate-x-0 opacity-100":"pointer-events-none -translate-x-full opacity-0"}`,"aria-label":N("learningHub:docPreview.pptxThumbnails"),children:r.jsx(a,{className:"min-h-0 flex-1",orientation:"vertical",children:r.jsx("div",{className:"flex flex-col items-center gap-2.5 px-3 py-3",children:A&&Array.from({length:D},(e,t)=>r.jsx(w,{index:t,isActive:t===I,meta:T.current[t],cloneSlide:Y,onSelect:e=>{Q(e),(E.current?.clientWidth??0)<840&&C(!1)},label:N("learningHub:docPreview.pptxThumbnailItem",{index:t+1})},`${M}-${t}`))})})}),r.jsxs("div",{className:"relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden",children:[r.jsx(a,{className:"pptx-container min-h-0 flex-1",viewportRef:E,orientation:"both",children:r.jsx("div",{ref:k,className:"pptx-content-wrapper",style:{"--pptx-scale":G},"aria-label":g?N("learningHub:docPreview.pptxPreviewLabel",{name:g}):N("learningHub:docPreview.pptxPreviewDefault")})}),et&&r.jsxs("div",{"aria-hidden":!0,"data-wb-blur-surface":!0,className:`pointer-events-none absolute bottom-3 right-4 z-10 select-none rounded-full border border-border/60 bg-background/90 px-2.5 py-1 text-xs font-medium tabular-nums text-foreground shadow-sm backdrop-blur transition-opacity duration-150 ${q?"opacity-100":"opacity-0"}`,children:[I+1," / ",D]})]})]}),r.jsx("style",{children:`
        /* 整体容器 */
        .pptx-container .pptx-content-wrapper {
          min-height: 200px;
          overflow: visible;
          width: max-content;
          margin: 0 auto;
        }
        
        /* pptx-preview 库生成的主包装器 - 覆盖其内联样式。
           缩放使用 zoom 而非 transform:scale——zoom 参与布局，
           滚动范围随缩放同步变化，且等比缩放保持幻灯片纵横比 */
        .pptx-container .pptx-preview-wrapper {
          background: transparent !important;
          height: auto !important;
          overflow: visible !important;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 32px;
          padding: 16px 0 32px 0;
          zoom: var(--pptx-scale, 1);
          width: max-content;
        }
        
        /* 每个幻灯片容器：默认白底卡片（无 !important，保留内联/主题背景）+ 柔投影 + 圆角 */
        .pptx-container .pptx-preview-wrapper > .pptx-preview-slide-wrapper,
        .pptx-container .pptx-preview-wrapper > div[class*="slide"] {
          background: #ffffff;
          border-radius: 8px;
          box-shadow: 
            0 4px 6px -1px hsl(var(--foreground) / 0.08),
            0 2px 4px -2px hsl(var(--foreground) / 0.06),
            0 0 0 1px hsl(var(--border) / 0.5);
          overflow: hidden;
          flex-shrink: 0;
          scroll-margin-top: 16px;
          transition: box-shadow 150ms ease;
        }
        .pptx-container .pptx-preview-wrapper > .pptx-preview-slide-wrapper:hover,
        .pptx-container .pptx-preview-wrapper > div[class*="slide"]:hover {
          box-shadow: 
            0 8px 18px -4px hsl(var(--foreground) / 0.12),
            0 2px 4px -2px hsl(var(--foreground) / 0.06),
            0 0 0 1px hsl(var(--ring) / 0.35);
        }
        
        /* 内容/母版/版式前景层保持透明，避免遮挡 .slide-background 主题背景（如深蓝底白字） */
        .pptx-container .slide-wrapper,
        .pptx-container .slide-master-wrapper,
        .pptx-container .slide-layout-wrapper {
          background: transparent;
        }
        
        /* 隐藏 pptx-preview 内置的翻页按钮和分页 */
        .pptx-container .pptx-preview-wrapper-next,
        .pptx-container .pptx-preview-wrapper-pagination {
          display: none !important;
        }
        
        /* 图片样式 */
        .pptx-container img {
          max-width: 100%;
          height: auto;
        }
        
        /* 表格样式 */
        .pptx-container table {
          border-collapse: collapse;
          margin: 8px 0;
        }
        .pptx-container td, .pptx-container th {
          border: 1px solid hsl(var(--border));
          padding: 8px;
        }

        /* 缩略图克隆体：纯展示，不参与交互与选区，保留幻灯片原有主题背景 */
        .pptx-thumb-canvas .pptx-thumb-slide {
          background: #ffffff;
          pointer-events: none;
          user-select: none;
        }
      `})]})};export{g as PptxPreview,g as default};
