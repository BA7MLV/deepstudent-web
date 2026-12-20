function e(e,t,d){let n=new Set(e);if(t?.scopeId!==d)return n;let r=t?.ownerId?.trim();return r&&(t?.enabled?n.add(r):n.delete(r)),n}export{e as u};
