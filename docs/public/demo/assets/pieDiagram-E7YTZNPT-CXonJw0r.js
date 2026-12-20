import{p as e}from"./chunk-JWPE2WC7-D6Pasw4N.js";import{A as t,ag as a,B as i,ah as r,E as l,aj as s,a as o,a1 as n,D as d,j as p,af as c,a5 as h,p as g,k as u,w as f}from"./vendor-mermaid-BG0R6r7o.js";import{p as m}from"./cynefin-OW5HDTMX-uJhU7TDE.js";import{P as w,b2 as x,Q as $}from"./vendor-d3-DkJ09cms.js";var S=f.pie,y={sections:new Map,showData:!1},v=y.sections,C=y.showData,b=structuredClone(S),k=o(()=>structuredClone(b),"getConfig"),D=o(()=>{v=new Map,C=y.showData,u()},"clear"),T=o(({label:e,value:t})=>{if(t<0)throw Error(`"${e}" has invalid value: ${t}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);v.has(e)||(v.set(e,t),n.debug(`added new section: ${e}, with value: ${t}`))},"addSection"),O=o(()=>v,"getSections"),A={getConfig:k,clear:D,setDiagramTitle:s,getDiagramTitle:l,setAccTitle:r,getAccTitle:i,setAccDescription:a,getAccDescription:t,addSection:T,getSections:O,setShowData:o(e=>{C=e},"setShowData"),getShowData:o(()=>C,"getShowData")},M=o((t,a)=>{e(t,a),a.setShowData(t.showData),t.sections.map(a.addSection)},"populateDb"),W={parse:o(async e=>{let t=await m("pie",e);n.debug(t),M(t,A)},"parse")},j=o(e=>`
  .pieCircle{
    stroke: ${e.pieStrokeColor};
    stroke-width : ${e.pieStrokeWidth};
    opacity : ${e.pieOpacity};
  }
  .pieCircle.highlighted{
    scale: 1.05;
    opacity: 1;
  }
  .pieCircle.highlightedOnHover:hover{
    transition-duration: 250ms;
    scale: 1.05;
    opacity: 1;
  }
  .pieOuterCircle{
    stroke: ${e.pieOuterStrokeColor};
    stroke-width: ${e.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${e.pieTitleTextSize};
    fill: ${e.pieTitleTextColor};
    font-family: ${e.fontFamily};
  }
  .slice {
    font-family: ${e.fontFamily};
    fill: ${e.pieSectionTextColor};
    font-size:${e.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${e.pieLegendTextColor};
    font-family: ${e.fontFamily};
    font-size: ${e.pieLegendTextSize};
  }
`,"getStyles"),z=o(e=>{let t=[...e.values()].reduce((e,t)=>e+t,0),a=[...e.entries()].map(([e,t])=>({label:e,value:t})).filter(e=>e.value/t*100>=1);return $().value(e=>e.value).sort(null)(a)},"createPieArcs"),H={parser:W,db:A,renderer:{draw:o((e,t,a,i)=>{n.debug("rendering pie chart\n"+e);let r=i.db,l=d(),s=p(r.getConfig(),l.pie),o=c(t),u=o.append("g");u.attr("transform","translate(225,225)");let{themeVariables:f}=l,[m]=h(f.pieOuterStrokeWidth);m??=2;let $=s.legendPosition,S=s.textPosition,y=s.donutHole>0&&s.donutHole<=.9?s.donutHole:0,v=w().innerRadius(185*y).outerRadius(185),C=w().innerRadius(185*S).outerRadius(185*S),b=u.append("g");b.append("circle").attr("cx",0).attr("cy",0).attr("r",185+m/2).attr("class","pieOuterCircle");let k=r.getSections(),D=z(k),T=[f.pie1,f.pie2,f.pie3,f.pie4,f.pie5,f.pie6,f.pie7,f.pie8,f.pie9,f.pie10,f.pie11,f.pie12],O=0;k.forEach(e=>{O+=e});let A=D.filter(e=>"0"!==(e.data.value/O*100).toFixed(0)),M=x(T).domain([...k.keys()]);b.selectAll("mySlices").data(A).enter().append("path").attr("d",v).attr("fill",e=>M(e.data.label)).attr("class",e=>{let t="pieCircle";return"hover"===s.highlightSlice?t+=" highlightedOnHover":s.highlightSlice===e.data.label&&(t+=" highlighted"),t}),b.selectAll("mySlices").data(A).enter().append("text").text(e=>(e.data.value/O*100).toFixed(0)+"%").attr("transform",e=>"translate("+C.centroid(e)+")").style("text-anchor","middle").attr("class","slice");let W=u.append("text").text(r.getDiagramTitle()).attr("x",0).attr("y",-200).attr("class","pieTitleText"),j=[...k.entries()].map(([e,t])=>({label:e,value:t})),H=u.selectAll(".legend").data(j).enter().append("g").attr("class","legend");H.append("rect").attr("width",18).attr("height",18).style("fill",e=>M(e.label)).style("stroke",e=>M(e.label)),H.append("text").attr("x",22).attr("y",14).text(e=>r.getShowData()?`${e.label} [${e.value}]`:e.label);let R=Math.max(...H.selectAll("text").nodes().map(e=>e?.getBoundingClientRect().width??0)),F=450,P=490,B=22*j.length;switch($){case"center":H.attr("transform",(e,t)=>"translate("+(-R/2-22)+","+(22*t-22*j.length/2)+")");break;case"top":F+=B,H.attr("transform",(e,t)=>`translate(${-R/2-22}, ${22*t-185})`),b.attr("transform",()=>`translate(0, ${B+22})`);break;case"bottom":F+=B,H.attr("transform",(e,t)=>"translate("+(-R/2-22)+","+(22*t- -207)+")");break;case"left":P+=22+R,H.attr("transform",(e,t)=>"translate(-207,"+(22*t-22*j.length/2)+")"),b.attr("transform",()=>`translate(${R+18+4}, 0)`);break;default:P+=22+R,H.attr("transform",(e,t)=>"translate(216,"+(22*t-22*j.length/2)+")")}let E=W.node()?.getBoundingClientRect().width??0,L=Math.min(0,225-E/2),X=Math.max(P,225+E/2)-L;o.attr("viewBox",`${L} 0 ${X} ${F}`),g(o,F,X,s.useMaxWidth)},"draw")},styles:j};export{H as diagram};
