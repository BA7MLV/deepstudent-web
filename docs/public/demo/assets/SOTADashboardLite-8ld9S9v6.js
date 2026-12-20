import{j as t,f as e}from"./vendor-react-BQh05DPd.js";import{R as a,V as s,W as r,ek as n,u9 as i,T as o,S as l,gp as c,q6 as d,mJ as u,e4 as m,jb as h,aH as f,go as p,t3 as x,tV as g,tU as _,tp as v,ae as b,km as y,tg as j,t7 as w,cz as N,$ as k,lp as S,kH as z,qv as M,N as C}from"./ui-boot-Cj9pRLBM.js";import{T as D}from"./TodayCommandCenter-DfxSGQHE.js";import{v as q}from"./app-main-RbDaZ6G9.js";import{u as A}from"./vendor-i18n-CZ93X8Ce.js";import{g as O,f as R}from"./useLearningHeatmap-Bhds9E29.js";import{R as T,a as F,C as I,X as B,Y as E,T as $,A as K,b as W,B as U}from"./vendor-recharts-CGJSs7xX.js";import{d$ as G,vT as L,uM as Y,iq as H,cm as J,dK as P}from"./chat-core-BVhSNd9O.js";let V="hsl(var(--primary))",X="hsl(var(--accent))",Q="hsl(var(--success))",Z="hsl(var(--danger))",tt="hsl(var(--info))",te="var(--surface-muted)",ta="var(--text-primary)",ts="var(--text-muted)",tr="var(--border-default)",tn={info:"hsl(var(--info-bg))"},ti=({title:e,value:c,subtitle:d,icon:u,trend:m,isEstimated:h=!1})=>{let{t:f}=A("data"),p="number"==typeof c?c>=1e6?`${(c/1e6).toFixed(1)}M`:c>=1e3?`${(c/1e3).toFixed(1)}K`:c.toString():c;return t.jsxs(a,{className:"overflow-hidden",children:[t.jsxs(s,{className:"pb-2",children:[t.jsxs("div",{className:"flex items-center justify-between",children:[t.jsxs("div",{className:"flex items-center gap-2",children:[t.jsx(u,{size:18,className:"shrink-0 text-muted-foreground","aria-hidden":"true"}),t.jsxs(r,{className:"text-base",children:[e,h&&t.jsx("span",{className:"ml-2 text-xs font-normal",style:{color:ts},children:f("stats_cards.estimated_label")})]})]}),void 0!==m&&0!==m&&t.jsxs("span",{className:"text-xs flex items-center gap-1",style:{color:void 0!==m&&0!==m?m>0?Q:Z:void 0},children:[m>0?t.jsx(n,{size:14}):t.jsx(i,{size:14}),Math.abs(m),"%"]})]}),t.jsx(o,{children:d})]}),t.jsx(l,{children:t.jsx("div",{className:"text-2xl font-semibold",style:{color:ta},children:p})})]})},to=null,tl=0,tc=null,td=new Set;function tu(){return to}function tm(t){return td.add(t),()=>{td.delete(t)}}let th={},tf=new WeakMap;function tp(t,e=null){if(!t)return;let a=e??th,s=tf.get(t),r=s?.get(a);if(r)return r;let n=t.basic_stats??t.basicStats,i=t.image_stats??t.imageStats,o=t.monthly_trend??t.monthlyTrend,l=t.recent_additions??t.recentAdditions,c=t.recent_growth??t.recentGrowth,d=t.quality_score??t.qualityScore,u=void 0!==n||void 0!==l||void 0!==d||void 0!==o,m=u?{total_mistakes:Number(n?.total_mistakes??n?.totalMistakes??0)||0,tag_stats:n?.tag_stats??n?.tagStats??{}}:e?.basic_stats,h={...t,...m?{basic_stats:m}:{},recent_additions:u?Number(l??0)||0:e?.recent_additions??0,recent_growth:u?"number"==typeof c?c:void 0:e?.recent_growth,quality_score:u?Number(d??0)||0:e?.quality_score??0,monthly_trend:u?o:e?.monthly_trend,image_stats:i?{total_files:Number(i.total_files??i.totalFiles??0)||0,total_size_bytes:Number(i.total_size_bytes??i.totalSizeBytes??0)||0}:t.image_stats};return s||(s=new WeakMap,tf.set(t,s)),s.set(a,h),h}async function tx(){if(to&&Date.now()-tl<6e4)return to;if(tc)return tc;let{startDate:t,endDate:e}=O(6);return tc=Promise.all([q("get_learning_heatmap",{startDate:t,endDate:e}).catch(()=>null),q("qbank_get_knowledge_stats",{request:{exam_id:null}}).catch(()=>null)]).then(([t,e])=>{let a=function(t,e,a=new Date){if(!t&&!e)return null;let s=Array.isArray(t)?t:[],r=Array.isArray(e)?e:[],n=R(new Date(a.getFullYear(),a.getMonth(),a.getDate()-6)),i=R(new Date(a.getFullYear(),a.getMonth(),a.getDate()-13)),o=R(new Date(a.getFullYear(),a.getMonth(),a.getDate()-7)),l=0,c=0,d=0,u=0,m=R(new Date(a.getFullYear(),a.getMonth(),a.getDate()-29)),h=new Map;for(let t of s){let e=Number(t?.count??0)||0,a="string"==typeof t?.date?t.date:"";if(l+=e,a>=n?c+=e:a>=i&&a<=o&&(d+=e),a>=m&&e>0&&(u+=1),/^\d{4}-\d{2}/.test(a)&&e>0){let t=a.slice(0,7);h.set(t,(h.get(t)??0)+e)}}let f={},p=0,x=0;for(let t of r){let e="string"==typeof t?.tag?t.tag.trim():"",a=Number(t?.total??0)||0,s=Number(t?.mastery_rate??0)||0;e&&a>0&&(f[e]=(f[e]??0)+a,p+=a,x+=s*a)}let g=d>0?Math.round((c-d)/d*100):c>0?100:void 0,_=p>0?Math.min(100,Math.round(x/p)):u>0?Math.min(100,Math.round(u/30*100)):0,v=[...h.entries()].sort(([t],[e])=>t<e?-1:+(t>e)).map(([t,e])=>({month:t,count:e}));return{basic_stats:{total_mistakes:Math.max(l,p),tag_stats:f},recent_additions:c,...void 0!==g?{recent_growth:g}:{},quality_score:_,monthly_trend:v}}(t,e);if(a)for(let t of(to=a,tl=Date.now(),[...td]))t();return a}).finally(()=>{tc=null})}function tg(t){let a=!!t&&void 0===t.basic_stats&&void 0===t.basicStats&&void 0===t.recent_additions&&void 0===t.recentAdditions&&void 0===t.quality_score&&void 0===t.qualityScore&&void 0===t.monthly_trend&&void 0===t.monthlyTrend,s=e.useSyncExternalStore(tm,tu,()=>null);return e.useEffect(()=>{a&&tx()},[a]),e.useMemo(()=>tp(t,a?s:null),[t,a,s])}c.announce({id:"learning-records",order:10,value:{component:({statistics:e})=>{let{t:a}=A("data"),s=tg(e);return t.jsx(ti,{title:a("stats_cards.learning_records"),value:s?.basic_stats?.total_mistakes||0,subtitle:a("stats_cards.learning_records_subtitle"),icon:d,variant:"primary",trend:s?.recent_growth})}}}),c.announce({id:"tags-count",order:20,value:{component:({statistics:e})=>{let{t:a}=A("data"),s=tg(e);return t.jsx(ti,{title:a("stats_cards.tags_count"),value:Object.keys(s?.basic_stats?.tag_stats||{}).length,subtitle:a("stats_cards.tags_count_subtitle"),icon:u,variant:"info"})}}}),c.announce({id:"recent-additions",order:30,value:{component:({statistics:e})=>{let{t:a}=A("data"),s=tg(e);return t.jsx(ti,{title:a("stats_cards.recent_additions"),value:Number(s?.recent_additions??0),subtitle:a("stats_cards.recent_additions_subtitle"),icon:m,variant:"success"})}}}),c.announce({id:"data-quality",order:40,value:{component:({statistics:e})=>{let{t:a}=A("data"),s=tg(e);return t.jsx(ti,{title:a("stats_cards.data_quality"),value:Number(s?.quality_score??0),subtitle:a("stats_cards.data_quality_subtitle"),icon:h,variant:"secondary"})}}}),c.announce({id:"resource-files",order:50,value:{component:({statistics:a})=>{let{t:s}=A("data"),r=tg(a),n=r?.image_stats?.total_size_bytes,i=e.useMemo(()=>"number"!=typeof n||Number.isNaN(n)||n<=0?null:function(t){if("number"!=typeof t||Number.isNaN(t)||t<=0)return"0 KB";let e=["B","KB","MB","GB","TB"],a=1024*t,s=0;for(;a>=1024&&s<e.length-1;)a/=1024,s+=1;let r=+(0!==s);return`${a.toFixed(r)} ${e[s]}`}(n/1024),[n]);return t.jsx(ti,{title:s("stats_cards.resource_files"),value:Number(r?.image_stats?.total_files??0),subtitle:i?s("stats_cards.resource_files_subtitle_with_size",{size:i}):s("stats_cards.resource_files_subtitle"),icon:f,variant:"info"})}}});let t_=new WeakMap,tv=new WeakMap;function tb(t){let e=tp(t,tu())??t,a=t_.get(e);if(a)return a;let s=Array.isArray(e.monthly_trend)?e.monthly_trend.map(t=>({month:"string"==typeof t?.month?t.month:"—",count:Number(t?.count??0)||0})):[];return t_.set(e,s),s}function ty(t){let e=tp(t,tu())??t,a=tv.get(e);if(a)return a;let s=Object.entries(e.basic_stats?.tag_stats||{}).map(([t,e])=>({name:t,value:Number(e)||0})).sort((t,e)=>e.value-t.value).slice(0,8);return tv.set(e,s),s}p.announce({id:"data-trend",order:10,value:{hasData:t=>tb(t).length>0,component:({statistics:a})=>{let{t:s}=A("data"),r=tg(a)??a,n=e.useMemo(()=>tb(r),[r]);return t.jsxs("div",{className:"sota-chart-card",children:[t.jsxs("h3",{children:[t.jsx(m,{size:20}),s("charts.data_trend")]}),t.jsx(T,{width:"100%",height:300,children:t.jsxs(F,{data:n,margin:{top:16,right:24,left:0,bottom:8},children:[t.jsx("defs",{children:t.jsxs("linearGradient",{id:"trendGradient",x1:"0",y1:"0",x2:"0",y2:"1",children:[t.jsx("stop",{offset:"5%",stopColor:V,stopOpacity:.45}),t.jsx("stop",{offset:"95%",stopColor:V,stopOpacity:0})]})}),t.jsx(I,{strokeDasharray:"3 3",stroke:tr}),t.jsx(B,{dataKey:"month",tick:{fontSize:12}}),t.jsx(E,{allowDecimals:!1,tick:{fontSize:12},width:40}),t.jsx($,{}),t.jsx(K,{type:"monotone",dataKey:"count",stroke:V,fill:"url(#trendGradient)",strokeWidth:2})]})})]})}}}),p.announce({id:"top-tags",order:20,value:{hasData:t=>ty(t).length>0,component:({statistics:a})=>{let{t:s}=A("data"),r=tg(a)??a,n=e.useMemo(()=>ty(r),[r]);return t.jsxs("div",{className:"sota-chart-card",children:[t.jsxs("h3",{children:[t.jsx(u,{size:20}),s("charts.top_tags")]}),t.jsx(T,{width:"100%",height:300,children:t.jsxs(W,{data:n,margin:{top:16,right:24,left:0,bottom:32},children:[t.jsx(I,{vertical:!1,stroke:tr}),t.jsx(B,{dataKey:"name",interval:0,angle:-20,textAnchor:"end",height:60,tick:{fontSize:12}}),t.jsx(E,{allowDecimals:!1,tick:{fontSize:12},width:40}),t.jsx($,{}),t.jsx(U,{dataKey:"value",fill:X,radius:[6,6,0,0]})]})})]})}}});let tj=new Map,tw=new Map;function tN(t,a,s={}){let{autoRefresh:r=!0,refreshInterval:n=6e4,onError:i}=s,[o,l]=e.useState(null),[c,d]=e.useState(!0),[u,m]=e.useState(null),[h,f]=e.useState(!1),p=e.useRef(),x=e.useRef(t);x.current=t;let g=e.useRef(i);g.current=i;let _=e.useCallback(()=>{let t=tj.get(a);return t&&Date.now()-t.timestamp<3e5?t.data:null},[a]),v=e.useCallback(t=>{tj.set(a,{data:t,timestamp:Date.now()})},[a]),b=e.useCallback(async(t=!1)=>{t?f(!0):d(!0),m(null);try{let e=_();if(e&&!t)return l(e),d(!1),e;let s=tw.get(a);s||(s=x.current(),tw.set(a,s));let r=await s;return l(r),v(r),r}catch(e){let t=e instanceof Error?e:Error("Unknown error");throw m(t),g.current?.(t),t}finally{tw.delete(a),d(!1),f(!1)}},[a,_,v]),y=e.useCallback(()=>b(!0),[b]);return e.useEffect(()=>{if(r)return p.current&&clearInterval(p.current),p.current=setInterval(()=>{b(!0).catch(()=>{})},n),()=>{p.current&&clearInterval(p.current)}},[r,n,b]),e.useEffect(()=>{let t=null,e=null,a=()=>{b().catch(()=>{})};return"function"==typeof requestIdleCallback?t=requestIdleCallback(a,{timeout:100}):e=setTimeout(a,16),()=>{null!==t&&"function"==typeof cancelIdleCallback&&cancelIdleCallback(t),null!==e&&clearTimeout(e)}},[b]),{data:o,loading:c,error:u,isRefreshing:h,refresh:y}}let tk=({onBack:a,embedded:s=!1,onNavigate:r})=>{var n;let i,o,l,c,d,u,h,{isActive:f}=L("dashboard"),{data:p,loading:q,error:O,isRefreshing:R,refresh:T}=(i=tN(()=>G.getEnhancedStatistics(),"enhanced-statistics",n={autoRefresh:!!s||f,refreshInterval:6e4}),o=tN(()=>G.getEnhancedStatistics(),"enhanced-statistics",n),l=i.loading||o.loading,c=i.error||o.error,d=i.isRefreshing||o.isRefreshing,u=e.useCallback(async()=>{await Promise.all([i.refresh(),o.refresh()])},[i,o]),{data:e.useMemo(()=>({enhanced:i.data,review:o.data}),[i.data,o.data]),loading:l,error:c,isRefreshing:d,refresh:u}),{t:F}=A("data"),{t:I}=A("common"),{isSmallScreen:B}=x(),E=Y()?.platform.kind,$=g(),K=_(),[W,U]=e.useState(!1),V=e.useRef(()=>{});v("dashboard",{title:I("navigation.dashboard","总览"),showMenu:!s,onMenuClick:()=>U(!0),rightActions:t.jsx(b,{variant:"ghost",size:"sm",iconOnly:!0,"aria-label":F("export_stats_button"),onClick:()=>V.current(),disabled:!p,children:t.jsx(y,{size:18})})},[I,F,s,a,!p],!s);let X=e.useCallback(async()=>{if(!p)return;let t=JSON.stringify({timestamp:(new Date).toISOString(),statistics:p},null,2),e=`statistics-${(new Date).toISOString().split("T")[0]}.json`;try{if((await H.saveTextFile({title:F("export_stats_title"),defaultFileName:e,filters:[{name:F("file_filter_json"),extensions:["json"]}],content:t})).canceled)return}catch(n){console.warn("[SOTADashboard] Export failed, falling back to browser download",n);let a=new Blob([t],{type:"application/json"}),s=URL.createObjectURL(a),r=document.createElement("a");r.href=s,r.download=e,r.click(),URL.revokeObjectURL(s)}},[p,F]);V.current=X;let Q=j(),ta=!s&&!B&&Q;w("dashboard",{breadcrumbs:[{id:"dashboard-root",label:I("navigation.dashboard","总览")}],meta:`${F("auto_refresh_label")} ${R?F("auto_refresh_in_progress"):F("auto_refresh_interval")}`,actions:t.jsxs(b,{variant:"ghost",size:"sm",onClick:()=>V.current(),disabled:!p,className:N,children:[t.jsx(y,{size:14}),t.jsx("span",{children:F("export_stats_button")})]})},[I,F,R,!!p],ta);let ti=p?.enhanced,to=t=>!E||!t.value.platforms||t.value.platforms.includes(E);return t.jsxs(t.Fragment,{children:[t.jsx("style",{children:`
        .sota-dashboard {
          width: 100%;
          background: var(--surface-root);
          color: var(--text-primary);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .sota-content {
          padding: 24px;
        }

        .sota-module {
          max-width: 1400px;
          margin: 0 auto;
        }

        .sota-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        /* cleaned unused stat-card styles after shadcn refactor */

        .sota-charts {
          display: grid;
          /* min(500px, 100%)：容器窄于 500px（移动端）时轨道收缩到容器宽，避免横向溢出 */
          grid-template-columns: repeat(auto-fit, minmax(min(500px, 100%), 1fr));
          gap: 20px;
        }

        .sota-chart-card {
          background: var(--surface-elevated);
          border-radius: 0.75rem;
          padding: 2rem;
          border: 1px solid var(--border-default);
          box-shadow: var(--shadow-sm);
        }

        .sota-chart-card h3 {
          margin: 0 0 1.5rem 0;
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--text-primary);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .sota-chart-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 3rem 2rem;
          gap: 0.5rem;
        }

        .sota-chart-empty__icon {
          color: var(--text-tertiary, var(--text-secondary));
          opacity: 0.6;
          margin-bottom: 0.25rem;
        }

        .sota-chart-empty__title {
          margin: 0;
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .sota-chart-empty__hint {
          margin: 0;
          font-size: 0.8rem;
          color: var(--text-tertiary, var(--text-secondary));
          opacity: 0.8;
        }

        .sota-loading,
        .sota-error {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 400px;
          gap: 16px;
          color: var(--text-muted);
        }

        .sota-error h3 {
          margin: 0;
          font-size: 20px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .sota-error p {
          margin: 0;
          font-size: 14px;
        }

        /* cleaned unused retry button styles */

        .sota-spinner {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @media (max-width: 767.98px) {

          .sota-nav {
            padding: 0 16px;
            overflow-x: auto;
          }

          .sota-content {
            /* 底部预留安全区，避免内容被系统手势条/底部指示条遮挡 */
            padding: 16px 16px calc(16px + var(--mobile-safe-area-bottom, env(safe-area-inset-bottom, 0px)));
          }

          .sota-stats-grid {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }

          .sota-charts {
            grid-template-columns: 1fr;
          }

          /* 小屏图表卡收窄内边距，给 375px 视口下的图表留出绘图宽度 */
          .sota-chart-card {
            padding: 1.25rem 0.75rem 1rem;
          }

          .sota-chart-card h3 {
            padding: 0 0.5rem;
            margin-bottom: 1rem;
            font-size: 1rem;
          }

          /* cleaned: removed .sota-stat-value override */
        }

      `}),(h=t.jsx("div",{className:"sota-dashboard",children:t.jsx("div",{className:"sota-content",style:s?{padding:"0"}:void 0,children:q&&!p?t.jsxs("div",{className:"sota-loading",children:[t.jsx(S,{size:48,className:"sota-spinner"}),t.jsx("p",{children:F("loading_stats")})]}):O&&!p?t.jsxs("div",{className:"sota-error",children:[t.jsx(z,{size:48,color:Z}),t.jsxs("p",{children:[F("load_failed"),": ",O.message]}),t.jsx(b,{onClick:T,className:"mt-2",children:I("actions.retry")})]}):t.jsxs("div",{className:"sota-unified-content",children:[!ta&&!B&&t.jsxs("div",{className:"mb-4 flex items-center gap-2",children:["function"==typeof a&&t.jsxs(b,{variant:"ghost",size:"sm",onClick:a,className:"flex items-center gap-1 text-muted-foreground",children:[t.jsx(M,{size:16})," ",I("actions.back")]}),t.jsx("div",{className:"flex-1"}),t.jsxs("div",{className:"flex items-center gap-2",children:[t.jsxs(C,{variant:"outline",className:"border",style:R?{background:tn.info,color:tt,borderColor:tt}:{background:te,color:ts,borderColor:tr},children:[F("auto_refresh_label")," ",R?F("auto_refresh_in_progress"):F("auto_refresh_interval")]}),t.jsxs(b,{variant:"ghost",size:"sm",onClick:X,disabled:!p,className:"flex items-center gap-1",children:[t.jsx(y,{size:16})," ",F("export_stats_button")]})]})]}),t.jsx(D,{onNavigate:r}),t.jsx("div",{className:"sota-stats-grid",children:t.jsx(P,{name:"dashboard.stats",entries:$,filter:to,render:e=>{let a=e.value.component;return t.jsx(a,{statistics:ti})}})}),ti?t.jsx("div",{className:"sota-charts",children:t.jsx(P,{name:"dashboard.charts",entries:K,filter:t=>to(t)&&(t.value.hasData?.(ti)??!0),render:e=>{let a=e.value.component;return t.jsx(a,{statistics:ti})},empty:t.jsxs("div",{className:"sota-chart-card sota-chart-empty",children:[t.jsx(m,{size:24,className:"sota-chart-empty__icon"}),t.jsx("p",{className:"sota-chart-empty__title",children:F("charts.empty")}),t.jsx("p",{className:"sota-chart-empty__hint",children:F("charts.empty_hint")})]})})}):null]})})}),!s&&B?t.jsx("div",{className:"absolute inset-0 overflow-hidden",children:t.jsx(J,{sidebar:t.jsx("div",{"aria-hidden":!0,className:"h-0"}),sidebarOpen:W,onSidebarOpenChange:U,sidebarWidth:"auto",showSidebarAppNavigation:!0,showContentOverlay:!0,className:"flex-1",children:t.jsx(k,{className:"h-full",viewportClassName:"h-full",children:h})})}):h)]})};export{tk as SOTADashboard};
