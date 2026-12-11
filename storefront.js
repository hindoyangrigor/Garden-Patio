export const available=p=>Boolean(p&&p.status==='published'&&['in_stock','low_stock'].includes(p.stockStatus)&&p.priceStatus==='fixed');
export function sanitizeCart(cart,products){const out=Object.create(null);if(!cart||typeof cart!=='object'||Array.isArray(cart))return out;for(const [id,n] of Object.entries(cart)){const p=products.find(p=>p.id===id);if(available(p)&&Number.isInteger(n)&&n>=1&&n<=99)out[id]=n;}return out;}
export function cartRows(cart,products){return Object.entries(sanitizeCart(cart,products)).map(([id,quantity])=>({p:products.find(p=>p.id===id),quantity}));}
export function calculateTotals(rows,settings){
 const subtotal=rows.reduce((sum,{p,quantity})=>sum+p.priceAmd*quantity,0);
 const delivery=rows.length&&subtotal<settings.freeDeliveryThresholdAmd?settings.standardDeliveryFeeAmd:0;
 return {subtotal,delivery,total:subtotal+delivery};
}
export function filterProducts(products,{category='',search='',sort='default',lang='hy'}={}){const suffix={hy:'Hy',en:'En',ru:'Ru'}[lang]||'Hy',needle=search.trim().toLocaleLowerCase(lang);let a=products.filter(p=>(!category||p.categoryId===category)&&(!needle||[p['title'+suffix]||p.titleHy,p.brand,p.sku,p['shortDescription'+suffix]||p.shortDescriptionHy].join(' ').toLocaleLowerCase(lang).includes(needle)));if(sort==='low')a.sort((x,y)=>x.priceAmd-y.priceAmd);if(sort==='high')a.sort((x,y)=>y.priceAmd-x.priceAmd);return a;}
