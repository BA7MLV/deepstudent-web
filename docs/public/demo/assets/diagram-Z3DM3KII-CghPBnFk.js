import{p as t}from"./chunk-JWPE2WC7-D6Pasw4N.js";import{a as e,j as a,af as r,p as o,a1 as s,ah as i,B as l,aj as n,E as c,A as d,ag as p,C as h,w as k,k as b}from"./vendor-mermaid-BG0R6r7o.js";import{p as f}from"./cynefin-OW5HDTMX-uJhU7TDE.js";var g=k.packet,u=class{constructor(){this.packet=[],this.setAccTitle=i,this.getAccTitle=l,this.setDiagramTitle=n,this.getDiagramTitle=c,this.getAccDescription=d,this.setAccDescription=p}static{e(this,"PacketDB")}getConfig(){let t=a({...g,...h().packet});return t.showBits&&(t.paddingY+=10),t}getPacket(){return this.packet}pushWord(t){t.length>0&&this.packet.push(t)}clear(){b(),this.packet=[]}},m=e((e,a)=>{t(e,a);let r=-1,o=[],i=1,{bitsPerRow:l}=a.getConfig();for(let{start:t,end:n,bits:c,label:d}of e.blocks){if(void 0!==t&&void 0!==n&&n<t)throw Error(`Packet block ${t} - ${n} is invalid. End must be greater than start.`);if((t??=r+1)!==r+1)throw Error(`Packet block ${t} - ${n??t} is not contiguous. It should start from ${r+1}.`);if(0===c)throw Error(`Packet block ${t} is invalid. Cannot have a zero bit field.`);for(n??=t+(c??1)-1,c??=n-t+1,r=n,s.debug(`Packet block ${t} - ${r} with label ${d}`);o.length<=l+1&&a.getPacket().length<1e4;){let[e,r]=y({start:t,end:n,bits:c,label:d},i,l);if(o.push(e),e.end+1===i*l&&(a.pushWord(o),o=[],i++),!r)break;({start:t,end:n,bits:c,label:d}=r)}}a.pushWord(o)},"populate"),y=e((t,e,a)=>{if(void 0===t.start)throw Error("start should have been set during first phase");if(void 0===t.end)throw Error("end should have been set during first phase");if(t.start>t.end)throw Error(`Block start ${t.start} is greater than block end ${t.end}.`);if(t.end+1<=e*a)return[t,void 0];let r=e*a-1,o=e*a;return[{start:t.start,end:r,label:t.label,bits:r-t.start},{start:o,end:t.end,label:t.label,bits:t.end-o}]},"getNextFittingBlock"),x={parser:{yy:void 0},parse:e(async t=>{let e=await f("packet",t),a=x.parser?.yy;if(!(a instanceof u))throw Error("parser.parser?.yy was not a PacketDB. This is due to a bug within Mermaid, please report this issue at https://github.com/mermaid-js/mermaid/issues.");s.debug(e),m(e,a)},"parse")},$=e((t,e,a,s)=>{let i=s.db,l=i.getConfig(),{rowHeight:n,paddingY:c,bitWidth:d,bitsPerRow:p}=l,h=i.getPacket(),k=i.getDiagramTitle(),b=n+c,f=b*(h.length+1)-(k?0:n),g=d*p+2,u=r(e);for(let[t,e]of(u.attr("viewBox",`0 0 ${g} ${f}`),o(u,f,g,l.useMaxWidth),h.entries()))w(u,e,t,l);u.append("text").text(k).attr("x",g/2).attr("y",f-b/2).attr("dominant-baseline","middle").attr("text-anchor","middle").attr("class","packetTitle")},"draw"),w=e((t,e,a,{rowHeight:r,paddingX:o,paddingY:s,bitWidth:i,bitsPerRow:l,showBits:n})=>{let c=t.append("g"),d=a*(r+s)+s;for(let t of e){let e=t.start%l*i+1,a=(t.end-t.start+1)*i-o;if(c.append("rect").attr("x",e).attr("y",d).attr("width",a).attr("height",r).attr("class","packetBlock"),c.append("text").attr("x",e+a/2).attr("y",d+r/2).attr("class","packetLabel").attr("dominant-baseline","middle").attr("text-anchor","middle").text(t.label),!n)continue;let s=t.end===t.start,p=d-2;c.append("text").attr("x",e+(s?a/2:0)).attr("y",p).attr("class","packetByte start").attr("dominant-baseline","auto").attr("text-anchor",s?"middle":"start").text(t.start),s||c.append("text").attr("x",e+a).attr("y",p).attr("class","packetByte end").attr("dominant-baseline","auto").attr("text-anchor","end").text(t.end)}},"drawWord"),B={byteFontSize:"10px",startByteColor:"black",endByteColor:"black",labelColor:"black",labelFontSize:"12px",titleColor:"black",titleFontSize:"14px",blockStrokeColor:"black",blockStrokeWidth:"1",blockFillColor:"#efefef"},C={parser:x,get db(){return new u},renderer:{draw:$},styles:e(({packet:t}={})=>{let e=a(B,t);return`
	.packetByte {
		font-size: ${e.byteFontSize};
	}
	.packetByte.start {
		fill: ${e.startByteColor};
	}
	.packetByte.end {
		fill: ${e.endByteColor};
	}
	.packetLabel {
		fill: ${e.labelColor};
		font-size: ${e.labelFontSize};
	}
	.packetTitle {
		fill: ${e.titleColor};
		font-size: ${e.titleFontSize};
	}
	.packetBlock {
		stroke: ${e.blockStrokeColor};
		stroke-width: ${e.blockStrokeWidth};
		fill: ${e.blockFillColor};
	}
	`},"styles")};export{C as diagram};
