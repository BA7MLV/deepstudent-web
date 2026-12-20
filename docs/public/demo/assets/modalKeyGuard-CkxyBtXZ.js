function t(t,e){let n=t.target;if(!(n instanceof Element))return!1;let r=n.closest('[aria-modal="true"]');return!!r&&!(e&&r.contains(e))}export{t as i};
