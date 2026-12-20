import{p as t}from"./chunk-JWPE2WC7-D6Pasw4N.js";import{ag as e,A as a,E as r,aj as i,B as n,ah as s,a as l,af as o,k as d,j as c,C as g,w as p,a1 as x,M as u,p as h}from"./vendor-mermaid-BG0R6r7o.js";import{p as m}from"./cynefin-OW5HDTMX-uJhU7TDE.js";var f={showLegend:!0,ticks:5,max:null,min:0,graticule:"circle"},$={axes:[],curves:[],options:f},y=structuredClone($),v=p.radar,w=l(()=>c({...v,...g().radar}),"getConfig"),M=l(()=>y.axes,"getAxes"),C=l(()=>y.curves,"getCurves"),b=l(()=>y.options,"getOptions"),k=l(t=>{y.axes=t.map(t=>({name:t.name,label:t.label??t.name}))},"setAxes"),L=l(t=>{y.curves=t.map(t=>({name:t.name,label:t.label??t.name,entries:T(t.entries)}))},"setCurves"),T=l(t=>{if(void 0==t[0].axis)return t.map(t=>t.value);let e=M();if(0===e.length)throw Error("Axes must be populated before curves for reference entries");return e.map(e=>{let a=t.find(t=>t.axis?.$refText===e.name);if(void 0===a)throw Error("Missing entry for axis "+e.label);return a.value})},"computeCurveEntries"),O={getAxes:M,getCurves:C,getOptions:b,setAxes:k,setCurves:L,setOptions:l(t=>{let e=t.reduce((t,e)=>(t[e.name]=e,t),{});y.options={showLegend:e.showLegend?.value??f.showLegend,ticks:e.ticks?.value??f.ticks,max:e.max?.value??f.max,min:e.min?.value??f.min,graticule:e.graticule?.value??f.graticule},y.options.ticks>32&&(x.warn(`Radar diagram ticks (${y.options.ticks}) exceeds maximum allowed (32). Using 32 instead.`),y.options.ticks=32)},"setOptions"),getConfig:w,clear:l(()=>{d(),y=structuredClone($)},"clear"),setAccTitle:s,getAccTitle:n,setDiagramTitle:i,getDiagramTitle:r,getAccDescription:a,setAccDescription:e},A=l(e=>{t(e,O);let{axes:a,curves:r,options:i}=e;O.setAxes(a),O.setCurves(r),O.setOptions(i)},"populate"),S={parse:l(async t=>{let e=await m("radar",t);x.debug(e),A(e)},"parse")},E=l((t,e,a,r)=>{let i=r.db,n=i.getAxes(),s=i.getCurves(),l=i.getOptions(),d=i.getConfig(),c=i.getDiagramTitle(),g=I(o(e),d),p=l.max??Math.max(...s.map(t=>Math.max(...t.entries))),x=l.min,u=Math.min(d.width,d.height)/2;j(g,n,u,l.ticks,l.graticule),F(g,n,u,d),P(g,n,s,x,p,l.graticule,d),z(g,s,l.showLegend,d),g.append("text").attr("class","radarTitle").text(c).attr("x",0).attr("y",-d.height/2-d.marginTop)},"draw"),I=l((t,e)=>{let a=e.width+e.marginLeft+e.marginRight,r=e.height+e.marginTop+e.marginBottom,i={x:e.marginLeft+e.width/2,y:e.marginTop+e.height/2};return h(t,r,a,e.useMaxWidth??!0),t.attr("viewBox",`0 0 ${a} ${r}`).attr("overflow","visible"),t.append("g").attr("transform",`translate(${i.x}, ${i.y})`)},"drawFrame"),j=l((t,e,a,r,i)=>{if("circle"===i)for(let e=0;e<r;e++){let i=a*(e+1)/r;t.append("circle").attr("r",i).attr("class","radarGraticule")}else if("polygon"===i){let i=e.length;for(let n=0;n<r;n++){let s=a*(n+1)/r,l=e.map((t,e)=>{let a=2*e*Math.PI/i-Math.PI/2,r=s*Math.cos(a),n=s*Math.sin(a);return`${r},${n}`}).join(" ");t.append("polygon").attr("points",l).attr("class","radarGraticule")}}},"drawGraticule"),F=l((t,e,a,r)=>{let i=e.length;for(let n=0;n<i;n++){let s=e[n].label,l=2*n*Math.PI/i-Math.PI/2,o=Math.cos(l),d=Math.sin(l);t.append("line").attr("x1",0).attr("y1",0).attr("x2",a*r.axisScaleFactor*o).attr("y2",a*r.axisScaleFactor*d).attr("class","radarAxisLine");let c=o>.01?"start":o<-.01?"end":"middle",g=d>.01?"hanging":d<-.01?"auto":"central";t.append("text").text(s).attr("x",a*r.axisLabelFactor*o+4*o).attr("y",a*r.axisLabelFactor*d+4*d).attr("text-anchor",c).attr("dominant-baseline",g).attr("class","radarAxisLabel")}},"drawAxes");function P(t,e,a,r,i,n,s){let l=e.length,o=Math.min(s.width,s.height)/2;a.forEach((e,a)=>{if(e.entries.length!==l)return;let d=e.entries.map((t,e)=>{let a=2*Math.PI*e/l-Math.PI/2,n=R(t,r,i,o);return{x:n*Math.cos(a),y:n*Math.sin(a)}});"circle"===n?t.append("path").attr("d",W(d,s.curveTension)).attr("class",`radarCurve-${a}`):"polygon"===n&&t.append("polygon").attr("points",d.map(t=>`${t.x},${t.y}`).join(" ")).attr("class",`radarCurve-${a}`)})}function R(t,e,a,r){return r*(Math.min(Math.max(t,e),a)-e)/(a-e)}function W(t,e){let a=t.length,r=`M${t[0].x},${t[0].y}`;for(let i=0;i<a;i++){let n=t[(i-1+a)%a],s=t[i],l=t[(i+1)%a],o=t[(i+2)%a],d={x:s.x+(l.x-n.x)*e,y:s.y+(l.y-n.y)*e},c={x:l.x-(o.x-s.x)*e,y:l.y-(o.y-s.y)*e};r+=` C${d.x},${d.y} ${c.x},${c.y} ${l.x},${l.y}`}return`${r} Z`}function z(t,e,a,r){if(!a)return;let i=(r.width/2+r.marginRight)*3/4,n=-(3*(r.height/2+r.marginTop))/4;e.forEach((e,a)=>{let r=t.append("g").attr("transform",`translate(${i}, ${n+20*a})`);r.append("rect").attr("width",12).attr("height",12).attr("class",`radarLegendBox-${a}`),r.append("text").attr("x",16).attr("y",0).attr("class","radarLegendText").text(e.label)})}l(P,"drawCurves"),l(R,"relativeRadius"),l(W,"closedRoundCurve"),l(z,"drawLegend");var B=l((t,e)=>{let a="";for(let r=0;r<t.THEME_COLOR_LIMIT;r++){let i=t[`cScale${r}`];a+=`
		.radarCurve-${r} {
			color: ${i};
			fill: ${i};
			fill-opacity: ${e.curveOpacity};
			stroke: ${i};
			stroke-width: ${e.curveStrokeWidth};
		}
		.radarLegendBox-${r} {
			fill: ${i};
			fill-opacity: ${e.curveOpacity};
			stroke: ${i};
		}
		`}return a},"genIndexStyles"),G=l(t=>{let e=c(u(),g().themeVariables),a=c(e.radar,t);return{themeVariables:e,radarOptions:a}},"buildRadarStyleOptions"),D={parser:S,db:O,renderer:{draw:E},styles:l(({radar:t}={})=>{let{themeVariables:e,radarOptions:a}=G(t);return`
	.radarTitle {
		font-size: ${e.fontSize};
		color: ${e.titleColor};
		dominant-baseline: hanging;
		text-anchor: middle;
	}
	.radarAxisLine {
		stroke: ${a.axisColor};
		stroke-width: ${a.axisStrokeWidth};
	}
	.radarAxisLabel {
		font-size: ${a.axisLabelFontSize}px;
		color: ${a.axisColor};
	}
	.radarGraticule {
		fill: ${a.graticuleColor};
		fill-opacity: ${a.graticuleOpacity};
		stroke: ${a.graticuleColor};
		stroke-width: ${a.graticuleStrokeWidth};
	}
	.radarLegendText {
		text-anchor: start;
		font-size: ${a.legendFontSize}px;
		dominant-baseline: hanging;
	}
	${B(e,a)}
	`},"styles")};export{D as diagram};
