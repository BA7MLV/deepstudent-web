import{p as t}from"./chunk-JWPE2WC7-D6Pasw4N.js";import{ag as e,A as a,E as n,aj as r,B as i,ah as o,a as l,a1 as s,af as c,p as d,k as f,j as p,C as y,w as m,M as x}from"./vendor-mermaid-BG0R6r7o.js";import{p as h}from"./cynefin-OW5HDTMX-uJhU7TDE.js";var $=l(()=>({domains:new Map,transitions:[]}),"createDefaultData"),g=$(),u=l(()=>g.domains,"getDomains"),b={getDomains:u,getTransitions:l(()=>g.transitions,"getTransitions"),setDomains:l(t=>{if(t)for(let e of t){let t=e.domain,a=(e.items??[]).map(t=>({label:t.label}));g.domains.set(t,{name:t,items:a})}},"setDomains"),setTransitions:l(t=>{t&&(g.transitions=t.filter(t=>t.from!==t.to||(s.warn(`Cynefin: self-loop transition on domain "${t.from}" is not meaningful and will be skipped.`),!1)).map(t=>({from:t.from,to:t.to,label:t.label||void 0})))},"setTransitions"),getConfig:l(()=>p({...m.cynefin,...y().cynefin}),"getConfig"),clear:l(()=>{f(),g=$()},"clear"),setAccTitle:o,getAccTitle:i,setDiagramTitle:r,getDiagramTitle:n,getAccDescription:a,setAccDescription:e},w=l(e=>{t(e,b),b.setDomains(e.domains),b.setTransitions(e.transitions)},"populate"),C={parse:l(async t=>{let e=await h("cynefin",t);s.debug(e),w(e)},"parse")};function k(t){let e=t+0x6d2b79f5|0;return e=Math.imul(e^e>>>15,1|e),(((e^=e+Math.imul(e^e>>>7,61|e))^e>>>14)>>>0)/0x100000000}function B(t){let e=0;for(let a=0;a<t.length;a++)e=(e<<5)-e+t.charCodeAt(a)|0;return e}function D(t,e){return"number"==typeof t&&Number.isFinite(t)&&0!==t?t:B(e)}function A(t,e,a,n){let r=t/2,i=n??.015*t,o=e/7,l=[];for(let t=0;t<=7;t++){let e=k(a+17*t)*i*2-i;l.push({x:r+e,y:t*o})}let s=`M${l[0].x},${l[0].y}`;for(let t=0;t<l.length-1;t++){let e=l[t],n=l[t+1],r=(e.y+n.y)/2,o=1.5*i*(t%2==0?1:-1)*k(a+31*t+7),c=e.x+o,d=n.x-o;s+=` C${c},${r} ${d},${r} ${n.x},${n.y}`}return s}function S(t,e,a,n){let r=e/2,i=n??.015*e,o=t/7,l=[];for(let t=0;t<=7;t++){let e=k(a+23*t)*i*2-i;l.push({x:t*o,y:r+e})}let s=`M${l[0].x},${l[0].y}`;for(let t=0;t<l.length-1;t++){let e=l[t],n=l[t+1],r=(e.x+n.x)/2,o=1.5*i*(t%2==0?1:-1)*k(a+37*t+11),c=e.y+o,d=n.y-o;s+=` C${r},${c} ${r},${d} ${n.x},${n.y}`}return s}function T(t,e){let a=t/2,n=.5*e,r=.03*t;return`M${a},${n} C${a+r},${n+(e-n)*.2} ${a-1.5*r},${n+(e-n)*.55} ${a+.5*r},${n+(e-n)*.75} C${a-r},${n+(e-n)*.85} ${a+.3*r},${n+(e-n)*.95} ${a},${e}`}function v(t,e,a,n){return`M${t-a},${e} A${a},${n} 0 1,1 ${t+a},${e} A${a},${n} 0 1,1 ${t-a},${e} Z`}l(k,"seededRandom"),l(B,"hashString"),l(D,"resolveSeed"),l(A,"generateFoldPath"),l(S,"generateHorizontalBoundary"),l(T,"generateCliffPath"),l(v,"generateConfusionPath");var M={complex:{model:"Probe → Sense → Respond",practice:"Emergent Practices"},complicated:{model:"Sense → Analyse → Respond",practice:"Good Practices"},clear:{model:"Sense → Categorise → Respond",practice:"Best Practices"},chaotic:{model:"Act → Sense → Respond",practice:"Novel Practices"},confusion:{model:"",practice:"Disorder"}},z=l((t,e)=>{let a=t/2,n=e/2;return{complex:{cx:a/2,cy:n/2,x:0,y:0,w:a,h:n},complicated:{cx:a+a/2,cy:n/2,x:a,y:0,w:a,h:n},chaotic:{cx:a/2,cy:n+n/2,x:0,y:n,w:a,h:n},clear:{cx:a+a/2,cy:n+n/2,x:a,y:n,w:a,h:n},confusion:{cx:a,cy:n,x:.7*a,y:.7*n,w:.6*a,h:.6*n}}},"getDomainLayouts"),L=l(()=>p(x(),y().themeVariables).cynefin,"getCynefinDomainColors"),P=l((t,e,a,n)=>{let r=n.db,i=r.getDomains(),o=r.getTransitions(),l=r.getDiagramTitle(),f=r.getAccTitle(),p=r.getAccDescription(),y=r.getConfig(),m=L();s.debug("Rendering Cynefin diagram");let x=y.width,h=y.height,$=y.padding,g=y.showDomainDescriptions,u=y.boundaryAmplitude,b=x+2*$,w=h+2*$,C={complex:m.complexBg,complicated:m.complicatedBg,clear:m.clearBg,chaotic:m.chaoticBg,confusion:m.confusionBg},k=c(e);d(k,w,b,y.useMaxWidth??!0),k.attr("viewBox",`0 0 ${b} ${w}`),f&&k.append("title").text(f),p&&k.append("desc").text(p);let B=k.append("g").attr("transform",`translate(${$}, ${$})`),P=z(x,h),W=D(y.seed,e),F=B.append("g").attr("class","cynefin-backgrounds"),I=["complex","complicated","chaotic","clear"];for(let t of I){let e=P[t];F.append("rect").attr("class","cynefinDomain").attr("x",e.x).attr("y",e.y).attr("width",e.w).attr("height",e.h).attr("fill",C[t]).attr("fill-opacity",.4).attr("stroke","none")}let R=B.append("g").attr("class","cynefin-boundaries");R.append("path").attr("class","cynefinBoundary").attr("d",A(x,h,W,u)).attr("fill","none"),R.append("path").attr("class","cynefinBoundary").attr("d",S(x,h,W+100,u)).attr("fill","none"),R.append("path").attr("class","cynefinCliff").attr("d",T(x,h)).attr("fill","none");let j=.15*x,E=.15*h;B.append("path").attr("class","cynefinConfusion").attr("d",v(x/2,h/2,j,E)).attr("fill",C.confusion).attr("fill-opacity",.5);let H=B.append("g").attr("class","cynefin-labels");for(let t of I){let e=P[t];H.append("text").attr("class","cynefinDomainLabel").attr("x",e.cx).attr("y",g?e.cy-30:e.cy).attr("text-anchor","middle").attr("dominant-baseline","middle").text(t.charAt(0).toUpperCase()+t.slice(1))}if(H.append("text").attr("class","cynefinDomainLabel").attr("x",x/2).attr("y",g?h/2-10:h/2).attr("text-anchor","middle").attr("dominant-baseline","middle").text("Confusion"),g){let t=B.append("g").attr("class","cynefin-subtitles");for(let e of I){let a=P[e],n=M[e];t.append("text").attr("class","cynefinSubtitle").attr("x",a.cx).attr("y",a.cy-10).attr("text-anchor","middle").attr("dominant-baseline","middle").text(n.model),t.append("text").attr("class","cynefinSubtitle").attr("x",a.cx).attr("y",a.cy+5).attr("text-anchor","middle").attr("dominant-baseline","middle").text(n.practice)}t.append("text").attr("class","cynefinSubtitle").attr("x",x/2).attr("y",h/2+8).attr("text-anchor","middle").attr("dominant-baseline","middle").text(M.confusion.practice)}let O=B.append("g").attr("class","cynefin-items");for(let t of["complex","complicated","chaotic","clear","confusion"]){let e,a=i.get(t);if(!a||0===a.items.length)continue;let n=P[t],r="confusion"===t,o=a.items,l=0;if(r&&a.items.length>3&&(l=a.items.length-3,o=a.items.slice(0,3)),r){let t=g?22:14;e=n.cy+t}else e=n.cy+(g?25:15);if([...o].forEach((a,r)=>{let i=e+30*r,o=O.append("g"),l=o.append("text").attr("class","cynefinItemText").attr("x",0).attr("y",13).attr("text-anchor","middle").attr("dominant-baseline","central").text(a.label),s=7*a.label.length,c=l.node();if(c&&"function"==typeof c.getBBox){let t=c.getBBox();t.width>0&&(s=t.width)}let d=s+20,f=n.cx-d/2;o.attr("transform",`translate(${f}, ${i})`),o.insert("rect","text").attr("class","cynefinItem").attr("x",0).attr("y",0).attr("width",d).attr("height",26).attr("rx",4).attr("ry",4).attr("fill",C[t]).attr("fill-opacity",.95),l.attr("x",d/2).attr("y",13)}),l>0){let a=e+30*o.length,r=`+${l} more`,i=O.append("g"),s=i.append("text").attr("class","cynefinItemText").attr("x",0).attr("y",13).attr("text-anchor","middle").attr("dominant-baseline","central").text(r),c=7*r.length,d=s.node();if(d&&"function"==typeof d.getBBox){let t=d.getBBox();t.width>0&&(c=t.width)}let f=c+20,p=n.cx-f/2;i.attr("transform",`translate(${p}, ${a})`),i.insert("rect","text").attr("class","cynefinItemOverflow").attr("x",0).attr("y",0).attr("width",f).attr("height",26).attr("rx",4).attr("ry",4).attr("fill",C[t]).attr("fill-opacity",.6),s.attr("x",f/2).attr("y",13)}}if(o.length>0){let t=k.select("defs").empty()?k.append("defs"):k.select("defs"),a=`cynefin-arrow-${e}`;t.append("marker").attr("id",a).attr("viewBox","0 0 10 10").attr("refX",9).attr("refY",5).attr("markerWidth",6).attr("markerHeight",6).attr("orient","auto-start-reverse").append("path").attr("d","M 0 0 L 10 5 L 0 10 z").attr("class","cynefinArrowHead");let n=B.append("g").attr("class","cynefin-arrows");o.forEach(t=>{let e=P[t.from],r=P[t.to];if(!e||!r)return;if(t.from===t.to)return void s.warn(`Cynefin renderer: skipping self-loop on domain "${t.from}"`);let i=e.cx,o=e.cy,l=r.cx,c=r.cy,d=l-i,f=c-o,p=Math.sqrt(d*d+f*f),y=.15*p,m=(i+l)/2+-f/p*y,x=(o+c)/2+d/p*y;n.append("path").attr("class","cynefinArrowLine").attr("d",`M${i},${o} Q${m},${x} ${l},${c}`).attr("fill","none").attr("marker-end",`url(#${a})`),t.label&&n.append("text").attr("class","cynefinArrowLabel").attr("x",m).attr("y",x-6).attr("text-anchor","middle").attr("dominant-baseline","auto").text(t.label)})}l&&B.append("text").attr("class","cynefinTitle").attr("x",x/2).attr("y",-$/2).attr("text-anchor","middle").attr("dominant-baseline","middle").text(l)},"draw"),W=l(()=>p(x(),y().themeVariables).cynefin,"getCynefinTheme"),F={parser:C,db:b,renderer:{draw:P},styles:l(()=>{let t=W();return`
	.cynefinDomain {
		stroke: none;
	}
	.cynefinDomainLabel {
		font-size: ${t.domainFontSize}px;
		font-weight: bold;
		fill: ${t.labelColor};
	}
	.cynefinSubtitle {
		font-size: ${t.itemFontSize-1}px;
		fill: ${t.textColor};
		font-style: italic;
	}
	.cynefinItem {
		fill-opacity: 0.95;
		stroke: ${t.boundaryColor};
		stroke-width: 1;
	}
	.cynefinItemText {
		font-size: ${t.itemFontSize}px;
		fill: ${t.textColor};
	}
	.cynefinItemOverflow {
		fill-opacity: 0.6;
		stroke: ${t.boundaryColor};
		stroke-width: 1;
		stroke-dasharray: 3 2;
	}
	.cynefinBoundary {
		stroke: ${t.boundaryColor};
		stroke-width: ${t.boundaryWidth};
		stroke-dasharray: 6 3;
	}
	.cynefinCliff {
		stroke: ${t.cliffColor};
		stroke-width: ${t.cliffWidth};
	}
	.cynefinConfusion {
		stroke: ${t.boundaryColor};
		stroke-width: 1.5;
		stroke-dasharray: 4 2;
	}
	.cynefinArrowLine {
		stroke: ${t.arrowColor};
		stroke-width: ${t.arrowWidth};
		fill: none;
	}
	.cynefinArrowHead {
		fill: ${t.arrowColor};
		stroke: none;
	}
	.cynefinArrowLabel {
		font-size: ${t.itemFontSize-1}px;
		fill: ${t.textColor};
	}
	.cynefinTitle {
		font-size: ${t.domainFontSize+2}px;
		font-weight: bold;
		fill: ${t.labelColor};
	}
	`},"styles")};export{F as diagram};
