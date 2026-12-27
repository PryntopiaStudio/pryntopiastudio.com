/* Stackstorm Blitz StoreKit bridge — @capgo/native-purchases (StoreKit 2).
   Product: com.pryntopiastudio.pryntopiablocks.remove_ads ($2.99 non-consumable).
   Never throws. On web / no native plugin: {ok:false,reason:'unavailable'}. */
(function(){'use strict';
var PRODUCT_ID='com.pryntopiastudio.pryntopiablocks.remove_ads';
function plugin(){var c=window.Capacitor; if(!c) return null;
  if(c.Plugins&&c.Plugins.NativePurchases) return c.Plugins.NativePurchases;
  try{return c.registerPlugin?c.registerPlugin('NativePurchases'):null}catch(e){return null}}
function owned(list){return (list||[]).some(function(p){return (p.productIdentifier||p.productId)===PRODUCT_ID && !p.revocationDate})}
async function getEntitlement(){var p=plugin(); if(!p) return {ok:false,reason:'unavailable',entitled:false,productId:PRODUCT_ID};
  try{var r=await p.getPurchases(); var list=r.purchases||r.transactions||[]; var e=owned(list);
    try{localStorage.setItem('blocks.removeAds',e?'1':'0')}catch(_){}
    return {ok:true,entitled:e,productId:PRODUCT_ID};}catch(e){return {ok:false,reason:'error',message:String(e&&e.message||e),entitled:false}}}
async function purchase(){var p=plugin(); if(!p) return {ok:false,reason:'unavailable',entitled:false};
  try{await p.purchaseProduct({productIdentifier:PRODUCT_ID,productType:'inapp'}); return await getEntitlement();}
  catch(e){var m=String(e&&e.message||e); return {ok:false,reason:/cancel/i.test(m)?'cancelled':'error',message:m,entitled:false}}}
async function restore(){var p=plugin(); if(!p) return {ok:false,reason:'unavailable',entitled:false};
  try{if(p.restorePurchases) await p.restorePurchases(); var r=await getEntitlement();
    if(r.ok&&!r.entitled) r.reason='nothing_to_restore'; return r;}
  catch(e){return {ok:false,reason:'error',message:String(e&&e.message||e),entitled:false}}}
async function getProduct(){var p=plugin(); if(!p) return {ok:false,reason:'unavailable',productId:PRODUCT_ID,priceString:'$2.99'};
  try{var r=await p.getProducts({productIdentifiers:[PRODUCT_ID]}); var prod=(r.products||[])[0];
    if(!prod) return {ok:false,reason:'product_not_found',productId:PRODUCT_ID,priceString:'$2.99'};
    return {ok:true,productId:PRODUCT_ID,priceString:prod.priceString||'$2.99',title:prod.title||'Remove Ads'};}
  catch(e){return {ok:false,reason:'error',message:String(e&&e.message||e),priceString:'$2.99'}}}
window.BlocksPurchases={PRODUCT_ID:PRODUCT_ID,getEntitlement:getEntitlement,purchaseRemoveAds:purchase,restorePurchases:restore,getProduct:getProduct};
})();
