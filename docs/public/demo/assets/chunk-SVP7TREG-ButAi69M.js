import{a as e,a1 as t,af as r,C as i,k as a,M as n,p as o,ae as l,D as s}from"./vendor-mermaid-BG0R6r7o.js";var d="",m="",c="",h=[],p=new Map,u=e(e=>l(e,s()),"sanitizeText"),g=e(e=>{switch(e.type){case"terminal":return{...e,value:u(e.value)};case"nonterminal":return{...e,name:u(e.name)};case"sequence":return{...e,elements:e.elements.map(g)};case"choice":return{...e,alternatives:e.alternatives.map(g)};case"optional":return{...e,element:g(e.element)};case"repetition":return{...e,element:g(e.element),separator:e.separator?g(e.separator):void 0};case"special":return{...e,text:u(e.text)}}},"sanitizeAstNode"),T=e(()=>{d="",m="",c="",h.length=0,p.clear(),a(),t.debug("[Railroad] Database cleared")},"clear"),f=e(e=>{d=u(e),t.debug("[Railroad] Title set:",e)},"setTitle"),x=e(()=>d,"getTitle"),w=e(e=>{let r={...e,name:u(e.name),definition:g(e.definition),comment:e.comment?u(e.comment):void 0};t.debug("[Railroad] Adding rule:",r.name),p.has(r.name)&&t.warn(`[Railroad] Rule '${r.name}' is already defined. Overwriting.`),h.push(r),p.set(r.name,r)},"addRule"),k=e(()=>h,"getRules"),C=e(e=>p.get(e),"getRule"),$=e(e=>{m=u(e).replace(/^\s+/g,""),t.debug("[Railroad] Accessibility title set:",e)},"setAccTitle"),S=e(()=>m,"getAccTitle"),F=e(e=>{c=u(e).replace(/\n\s+/g,"\n"),t.debug("[Railroad] Accessibility description set:",e)},"setAccDescription"),y={clear:T,setTitle:f,getTitle:x,addRule:w,getRules:k,getRule:C,setAccTitle:$,getAccTitle:S,setAccDescription:F,getAccDescription:e(()=>c,"getAccDescription"),setDiagramTitle:f,getDiagramTitle:x},b={compactMode:!1,padding:10,verticalSeparation:8,horizontalSeparation:10,arcRadius:10,fontSize:14,fontFamily:"monospace",terminalFill:"#FFFFC0",terminalStroke:"#000000",terminalTextColor:"#000000",nonTerminalFill:"#FFFFFF",nonTerminalStroke:"#000000",nonTerminalTextColor:"#000000",lineColor:"#000000",strokeWidth:2,markerFill:"#000000",commentFill:"#E8E8E8",commentStroke:"#888888",commentTextColor:"#666666",specialFill:"#F0E0FF",specialStroke:"#8800CC",ruleNameColor:"#000066",showMarkers:!0,markerRadius:5},R=/^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$|^(?:rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch)\([\d\s%+,./-]+\)$|^[a-z]+$/i,v=/^[\w "',.-]+$/,z=new Set(["compactMode","padding","verticalSeparation","horizontalSeparation","arcRadius","fontSize","fontFamily","terminalFill","terminalStroke","terminalTextColor","nonTerminalFill","nonTerminalStroke","nonTerminalTextColor","lineColor","strokeWidth","markerFill","commentFill","commentStroke","commentTextColor","specialFill","specialStroke","ruleNameColor","showMarkers","markerRadius"]),M=e(e=>!!e&&Object.keys(e).every(e=>"railroad"===e||z.has(e)),"isRailroadStyleOptions"),N=e(e=>e?"railroad"in e&&e.railroad?e.railroad:M(e)?e:{}:{},"extractRailroadOverrides"),A=e(e=>{if(!e||M(e))return{};let{railroad:t,svgId:r,theme:i,look:a,...n}=e;return n},"extractThemeOverrides"),B=e((e,t)=>{if("string"!=typeof e)return t;let r=e.trim();return R.test(r)?r:t},"sanitizeColorValue"),E=e((e,t)=>{if("string"!=typeof e)return t;let r=e.trim();return v.test(r)?r:t},"sanitizeFontFamilyValue"),D=e((e,t)=>{let r="number"==typeof e?e:"string"==typeof e?Number.parseFloat(e):0/0;return Number.isFinite(r)&&r>=0?r:t},"sanitizeNumberValue"),O=e(e=>{let t="number"==typeof e?e:"string"==typeof e?Number.parseFloat(e):0/0;return Number.isFinite(t)&&t>0?t:void 0},"parseThemeFontSize"),W=e(e=>{let t=E(e.fontFamily,b.fontFamily),r=O(e.fontSize)??b.fontSize;return{...b,fontFamily:t,fontSize:r,terminalFill:B(e.secondBkg??e.secondaryColor,b.terminalFill),terminalStroke:B(e.secondaryBorderColor??e.lineColor,b.terminalStroke),terminalTextColor:B(e.secondaryTextColor??e.textColor,b.terminalTextColor),nonTerminalFill:B(e.mainBkg??e.background,b.nonTerminalFill),nonTerminalStroke:B(e.primaryBorderColor??e.lineColor,b.nonTerminalStroke),nonTerminalTextColor:B(e.primaryTextColor??e.textColor,b.nonTerminalTextColor),lineColor:B(e.lineColor,b.lineColor),markerFill:B(e.lineColor,b.markerFill),commentFill:B(e.labelBackground??e.tertiaryColor,b.commentFill),commentStroke:B(e.tertiaryBorderColor??e.lineColor,b.commentStroke),commentTextColor:B(e.tertiaryTextColor??e.textColor,b.commentTextColor),specialFill:B(e.tertiaryColor??e.secondaryColor,b.specialFill),specialStroke:B(e.tertiaryBorderColor??e.secondaryBorderColor,b.specialStroke),ruleNameColor:B(e.titleColor??e.textColor,b.ruleNameColor)}},"buildThemeDefaults"),q=e(e=>{let t=i(),r=W({...n(),...t.themeVariables??{},...A(e)}),a={...t.railroad??{},...N(e)};return{compactMode:a.compactMode??r.compactMode,padding:D(a.padding,r.padding),verticalSeparation:D(a.verticalSeparation,r.verticalSeparation),horizontalSeparation:D(a.horizontalSeparation,r.horizontalSeparation),arcRadius:D(a.arcRadius,r.arcRadius),fontSize:D(a.fontSize,r.fontSize),fontFamily:E(a.fontFamily,r.fontFamily),terminalFill:B(a.terminalFill,r.terminalFill),terminalStroke:B(a.terminalStroke,r.terminalStroke),terminalTextColor:B(a.terminalTextColor,r.terminalTextColor),nonTerminalFill:B(a.nonTerminalFill,r.nonTerminalFill),nonTerminalStroke:B(a.nonTerminalStroke,r.nonTerminalStroke),nonTerminalTextColor:B(a.nonTerminalTextColor,r.nonTerminalTextColor),lineColor:B(a.lineColor,r.lineColor),strokeWidth:D(a.strokeWidth,r.strokeWidth),markerFill:B(a.markerFill,r.markerFill),commentFill:B(a.commentFill,r.commentFill),commentStroke:B(a.commentStroke,r.commentStroke),commentTextColor:B(a.commentTextColor,r.commentTextColor),specialFill:B(a.specialFill,r.specialFill),specialStroke:B(a.specialStroke,r.specialStroke),ruleNameColor:B(a.ruleNameColor,r.ruleNameColor),showMarkers:a.showMarkers??r.showMarkers,markerRadius:D(a.markerRadius,r.markerRadius)}},"buildRailroadStyleOptions"),V=e(e=>{let{fontFamily:t,fontSize:r,terminalFill:i,terminalStroke:a,terminalTextColor:n,nonTerminalFill:o,nonTerminalStroke:l,nonTerminalTextColor:s,lineColor:d,strokeWidth:m,markerFill:c,commentFill:h,commentStroke:p,commentTextColor:u,specialFill:g,specialStroke:T,ruleNameColor:f}=q(e);return`
  .railroad-diagram {
    font-family: ${t};
    font-size: ${r}px;
  }

  .railroad-terminal rect {
    fill: ${i};
    stroke: ${a};
    stroke-width: ${m}px;
  }

  .railroad-terminal text {
    fill: ${n};
    font-family: ${t};
    font-size: ${r}px;
    text-anchor: middle;
    dominant-baseline: middle;
  }

  .railroad-nonterminal rect {
    fill: ${o};
    stroke: ${l};
    stroke-width: ${m}px;
  }

  .railroad-nonterminal text {
    fill: ${s};
    font-family: ${t};
    font-size: ${r}px;
    text-anchor: middle;
    dominant-baseline: middle;
  }

  .railroad-line {
    stroke: ${d};
    stroke-width: ${m}px;
    fill: none;
  }

  .railroad-start circle,
  .railroad-end circle {
    fill: ${c};
  }

  .railroad-comment ellipse {
    fill: ${h};
    stroke: ${p};
    stroke-width: ${m}px;
  }

  .railroad-comment text {
    fill: ${u};
    font-style: italic;
    font-family: ${t};
    font-size: ${r}px;
    text-anchor: middle;
    dominant-baseline: middle;
  }

  .railroad-special rect {
    fill: ${g};
    stroke: ${T};
    stroke-width: ${m}px;
    stroke-dasharray: 5,3;
  }

  .railroad-special text {
    fill: ${s};
    font-family: ${t};
    font-size: ${r}px;
    text-anchor: middle;
    dominant-baseline: middle;
  }

  .railroad-rule-name {
    font-weight: bold;
    fill: ${f};
    font-family: ${t};
    font-size: ${r}px;
  }

  .railroad-group {
    /* Grouping container, no specific styles */
  }
`},"getStyles"),j=class{constructor(){this.d=""}static{e(this,"PathBuilder")}moveTo(e,t){return this.d+=`M ${e} ${t} `,this}lineTo(e,t){return this.d+=`L ${e} ${t} `,this}horizontalTo(e){return this.d+=`H ${e} `,this}verticalTo(e){return this.d+=`V ${e} `,this}arcTo(e,t,r,i,a,n,o){return this.d+=`A ${e} ${t} ${r} ${+!!i} ${+!!a} ${n} ${o} `,this}build(){return this.d.trim()}},G=class{constructor(e,t=q()){this.textCache=new Map,this.svg=e,this.config=t}static{e(this,"RailroadRenderer")}measureText(e){if(this.textCache.has(e))return this.textCache.get(e);let t=this.svg.append("text").attr("font-family",this.config.fontFamily).attr("font-size",this.config.fontSize).text(e),r=t.node().getBBox(),i={width:r.width,height:r.height};return t.remove(),this.textCache.set(e,i),i}renderTerminal(e,t){let r=this.measureText(t),i=r.width+2*this.config.padding,a=r.height+2*this.config.padding,n=e.append("g").attr("class","railroad-terminal");return n.append("rect").attr("x",0).attr("y",0).attr("width",i).attr("height",a).attr("rx",10).attr("ry",10),n.append("text").attr("x",i/2).attr("y",a/2).text(t),{element:n.node(),dimensions:{width:i,height:a,up:a/2,down:a/2}}}renderNonTerminal(e,t){let r=this.measureText(t),i=r.width+2*this.config.padding,a=r.height+2*this.config.padding,n=e.append("g").attr("class","railroad-nonterminal");return n.append("rect").attr("x",0).attr("y",0).attr("width",i).attr("height",a),n.append("text").attr("x",i/2).attr("y",a/2).text(t),{element:n.node(),dimensions:{width:i,height:a,up:a/2,down:a/2}}}renderSequence(e,t){let r=t.map(t=>this.renderExpression(e,t)),i=0,a=0,n=0;for(let e of r)i+=e.dimensions.width,a=Math.max(a,e.dimensions.up),n=Math.max(n,e.dimensions.down);i+=(r.length-1)*this.config.horizontalSeparation;let o=e.append("g").attr("class","railroad-sequence"),l=0;for(let e=0;e<r.length;e++){let t=r[e],i=a-t.dimensions.up;if(o.node().appendChild(t.element).setAttribute("transform",`translate(${l}, ${i})`),e<r.length-1){let e=l+t.dimensions.width,r=e+this.config.horizontalSeparation,i=a;o.append("path").attr("class","railroad-line").attr("d",new j().moveTo(e,i).lineTo(r,i).build())}l+=t.dimensions.width+this.config.horizontalSeparation}return{element:o.node(),dimensions:{width:i,height:a+n,up:a,down:n}}}renderChoice(e,t){let r=t.map(t=>this.renderExpression(e,t)),i=0,a=0;for(let e of r)i=Math.max(i,e.dimensions.width),a+=e.dimensions.height;a+=(r.length-1)*this.config.verticalSeparation;let n=this.config.arcRadius,o=i+4*n,l=e.append("g").attr("class","railroad-choice"),s=0,d=a/2;for(let e of r){let t=s,r=t+e.dimensions.up,a=2*n+(i-e.dimensions.width)/2;l.node().appendChild(e.element).setAttribute("transform",`translate(${a}, ${t})`);let m=new j,c=r>d;r===d?m.moveTo(0,d).lineTo(a,r):m.moveTo(0,d).arcTo(n,n,0,!1,c,n,d+(c?n:-n)).lineTo(n,r-(c?n:-n)).arcTo(n,n,0,!1,!c,2*n,r).lineTo(a,r),l.append("path").attr("class","railroad-line").attr("d",m.build());let h=new j,p=a+e.dimensions.width,u=o-2*n;r===d?h.moveTo(p,r).lineTo(o,d):h.moveTo(p,r).lineTo(u,r).arcTo(n,n,0,!1,!c,o-n,r+(c?-n:n)).lineTo(o-n,d+(c?n:-n)).arcTo(n,n,0,!1,c,o,d),l.append("path").attr("class","railroad-line").attr("d",h.build()),s+=e.dimensions.height+this.config.verticalSeparation}return{element:l.node(),dimensions:{width:o,height:a,up:d,down:a-d}}}renderOptional(e,t){let r=this.renderExpression(e,t),i=this.config.arcRadius,a=2*i,n=r.dimensions.width+4*i,o=r.dimensions.height+a,l=e.append("g").attr("class","railroad-optional"),s=2*i;l.node().appendChild(r.element).setAttribute("transform",`translate(${s}, ${a})`);let d=a+r.dimensions.up,m=new j().moveTo(0,d).lineTo(2*i,d);l.append("path").attr("class","railroad-line").attr("d",m.build());let c=new j().moveTo(s+r.dimensions.width,d).lineTo(n,d);l.append("path").attr("class","railroad-line").attr("d",c.build());let h=new j().moveTo(0,d).arcTo(i,i,0,!1,!1,i,d-i).lineTo(i,i).arcTo(i,i,0,!1,!0,2*i,0).lineTo(n-2*i,0).arcTo(i,i,0,!1,!0,n-i,i).lineTo(n-i,d-i).arcTo(i,i,0,!1,!1,n,d);return l.append("path").attr("class","railroad-line").attr("d",h.build()),{element:l.node(),dimensions:{width:n,height:o,up:d,down:o-d}}}renderRepetition(e,t,r){let i=this.renderExpression(e,t),a=this.config.arcRadius,n=2*a,o=i.dimensions.width+4*a,l=0===r,s=i.dimensions.height+n+(l?n:0),d=e.append("g").attr("class","railroad-repetition"),m=2*a,c=l?n:0;d.node().appendChild(i.element).setAttribute("transform",`translate(${m}, ${c})`);let h=c+i.dimensions.up;d.append("path").attr("class","railroad-line").attr("d",new j().moveTo(0,h).lineTo(2*a,h).build()),d.append("path").attr("class","railroad-line").attr("d",new j().moveTo(m+i.dimensions.width,h).lineTo(o,h).build());let p=c+i.dimensions.height+a,u=new j().moveTo(m+i.dimensions.width,h).arcTo(a,a,0,!1,!0,m+i.dimensions.width+a,h+a).lineTo(m+i.dimensions.width+a,p).arcTo(a,a,0,!1,!0,m+i.dimensions.width,p+a).lineTo(2*a,p+a).arcTo(a,a,0,!1,!0,a,p).lineTo(a,h+a).arcTo(a,a,0,!1,!0,2*a,h);if(d.append("path").attr("class","railroad-line").attr("d",u.build()),l){let e=new j().moveTo(0,h).arcTo(a,a,0,!1,!1,a,h-a).lineTo(a,a).arcTo(a,a,0,!1,!0,2*a,0).lineTo(o-2*a,0).arcTo(a,a,0,!1,!0,o-a,a).lineTo(o-a,h-a).arcTo(a,a,0,!1,!1,o,h);d.append("path").attr("class","railroad-line").attr("d",e.build())}return{element:d.node(),dimensions:{width:o,height:s,up:h,down:s-h}}}renderSpecial(e,t){let r=this.measureText("? "+t+" ?"),i=r.width+2*this.config.padding,a=r.height+2*this.config.padding,n=e.append("g").attr("class","railroad-special");return n.append("rect").attr("x",0).attr("y",0).attr("width",i).attr("height",a),n.append("text").attr("x",i/2).attr("y",a/2).text("? "+t+" ?"),{element:n.node(),dimensions:{width:i,height:a,up:a/2,down:a/2}}}renderExpression(e,t){switch(t.type){case"terminal":return this.renderTerminal(e,t.value);case"nonterminal":return this.renderNonTerminal(e,t.name);case"sequence":return this.renderSequence(e,t.elements);case"choice":return this.renderChoice(e,t.alternatives);case"optional":return this.renderOptional(e,t.element);case"repetition":return this.renderRepetition(e,t.element,t.min);case"special":return this.renderSpecial(e,t.text);default:throw Error(`Unknown node type: ${t.type}`)}}renderRule(e,t){let r=this.svg.append("g").attr("class","railroad-rule").attr("transform",`translate(0, ${t})`),i=e.name+" =",a=this.measureText(i).width+20,n=a+20,o=r.append("g"),l=this.renderExpression(o,e.definition),s=Math.max(20,l.dimensions.up),d=s-l.dimensions.up;return o.attr("transform",`translate(${n}, ${d})`),r.append("g").attr("class","railroad-rule-name-group").append("text").attr("class","railroad-rule-name").attr("x",0).attr("y",s).text(i),r.append("g").attr("class","railroad-start").append("circle").attr("cx",a).attr("cy",s).attr("r",this.config.markerRadius),r.append("g").attr("class","railroad-end").append("circle").attr("cx",n+l.dimensions.width+10).attr("cy",s).attr("r",this.config.markerRadius),r.append("path").attr("class","railroad-line").attr("d",new j().moveTo(a+this.config.markerRadius,s).lineTo(n,s).build()),r.append("path").attr("class","railroad-line").attr("d",new j().moveTo(n+l.dimensions.width,s).lineTo(n+l.dimensions.width+10-this.config.markerRadius,s).build()),{height:Math.max(40,d+l.dimensions.height+2*this.config.padding),width:n+l.dimensions.width+10+this.config.markerRadius}}renderDiagram(e){let t=this.config.padding,r=0;for(let i of e){let e=this.renderRule(i,t);t+=e.height+this.config.verticalSeparation,r=Math.max(r,e.width)}return{width:r+2*this.config.padding,height:t+this.config.padding}}},H=e((e,t,r)=>{o(e,t.height,t.width,r),e.attr("viewBox",`0 0 ${t.width} ${t.height}`)},"configureRailroadSvgSize"),I={draw:e((e,a,n)=>{t.debug("[Railroad] Rendering diagram\n"+e);try{let e=r(a);e.attr("class","railroad-diagram");let n=i().railroad,o=n?.useMaxWidth??!0,l=y.getRules();if(t.debug(`[Railroad] Rendering ${l.length} rules`),0===l.length){t.warn("[Railroad] No rules to render"),H(e,{height:100,width:200},o);return}let s=new G(e,q()).renderDiagram(l);H(e,s,o),t.debug("[Railroad] Render complete")}catch(e){throw t.error("[Railroad] Render error:",e),e}},"draw")};export{y as d,V as g,I as r};
