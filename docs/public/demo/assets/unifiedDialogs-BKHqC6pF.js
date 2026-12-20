import{sM as e,s2 as t}from"./chat-core-BVhSNd9O.js";let n=new Map;function i(o,r={}){let s=r.windowMs??8e3,a=Date.now(),l=r.key??o;if((n.get(l)??0)>a)return n.delete(l),!0;n.set(l,a+s);let f=r.hint??e("utils.dialogs.confirm_hint",{seconds:Math.max(1,Math.floor(s/1e3))});return t(r.level??"warning",`${o}
${f}`),!1}export{i as u};
