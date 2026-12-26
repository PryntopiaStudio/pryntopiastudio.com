/* Ad placeholder — Pedro rule: never on app open; after game over (or halfway).
   Real AdMob interstitial slot goes here once AdMob app/unit IDs exist.
   Until then shows a self-closing Pryntopia house card, max once / 3 min,
   skipped entirely if Remove Ads is owned. */
(function(){'use strict'; var last=0;
function removed(){try{return localStorage.getItem('blocks.removeAds')==='1'}catch(e){return false}}
async function refresh(){ if(window.BlocksPurchases){var r=await window.BlocksPurchases.getEntitlement(); return r.entitled} return removed()}
window.BlocksAds={maybeShowAfterGameOver:async function(){
  if(Date.now()-last<180000) return; if(await refresh()) return; last=Date.now();
  var d=document.createElement('div'); d.id='adPlaceholder';
  d.style.cssText='position:fixed;inset:0;z-index:50;background:rgba(5,7,20,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#f4f6ff;font-family:inherit;text-align:center;padding:24px';
  d.innerHTML='<div style="letter-spacing:.3em;font-size:11px;color:#9aa6d8">AD</div><div style="font-size:28px;font-weight:900">PRYNTOPIA STUDIO</div><p style="color:#cfd7ff;max-width:300px">More games and apps from Pryntopia Studio.</p><button id="adClose" style="min-height:48px;padding:0 28px;border-radius:999px;border:0;background:linear-gradient(90deg,#00d4ff,#ff2e9a);color:#fff;font-weight:900">CLOSE</button><p style="font-size:12px;color:#9aa6d8">Remove Ads in Settings — $2.99, one time.</p>';
  document.body.appendChild(d);
  d.querySelector('#adClose').onclick=function(){d.remove()};
  setTimeout(function(){if(d.parentNode)d.remove()},15000);
}};
// Settings wiring
document.addEventListener('DOMContentLoaded',function(){
  var msg=document.getElementById('adsMsg'), buy=document.getElementById('removeAdsBtn'), res=document.getElementById('restoreAdsBtn');
  if(!buy) return;
  refresh().then(function(e){ if(e){buy.textContent='ADS REMOVED ✓'; buy.disabled=true;} });
  buy.onclick=async function(){msg.textContent='Opening App Store…'; var r=await window.BlocksPurchases.purchaseRemoveAds();
    msg.textContent=r.entitled?'Ads removed. Thank you!':(r.reason==='cancelled'?'Purchase cancelled.':r.reason==='unavailable'?'Purchases work in the iPhone app.':'Could not complete purchase.');
    if(r.entitled){buy.textContent='ADS REMOVED ✓';buy.disabled=true;}};
  res.onclick=async function(){var r=await window.BlocksPurchases.restorePurchases();
    msg.textContent=r.entitled?'Purchase restored — ads removed.':'No purchase found to restore.';
    if(r.entitled){buy.textContent='ADS REMOVED ✓';buy.disabled=true;}};
});
})();
