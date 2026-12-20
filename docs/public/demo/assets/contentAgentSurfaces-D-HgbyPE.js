let e=new Map;function t(t,n,r){let u=`${t}:${n}`;return e.set(u,r),()=>{e.get(u)===r&&e.delete(u)}}function n(t,n){return n?e.get(`${t}:${n}`)??null:null}export{n as g,t as r};
