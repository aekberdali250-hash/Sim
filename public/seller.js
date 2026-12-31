const $=s=>document.querySelector(s);
const token=localStorage.getItem("bor_token")||"";
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const lang=()=>{const v=localStorage.getItem("bor_shop_language")||localStorage.getItem("bor_lang")||"ar";return ["ar","fr","en"].includes(v)?v:"ar"};
const localized=(row,field)=>{const t=row.translations||{},v=t[lang()]&&t[lang()][field];return typeof v==="string"&&v.trim()?v:row[field]};
const money=(n,c)=>new Intl.NumberFormat("ar-DZ",{maximumFractionDigits:2}).format(Number(n||0))+" "+(c||"DZD");
let products=[],ads=[],orders=[];
function toast(msg){const t=$("#sellerToast");t.textContent=msg;t.style.display="block";setTimeout(()=>t.style.display="none",3000)}
async function api(url,opt={}){const h={...(opt.headers||{}),Authorization:"Bearer "+token};if(opt.body)h["Content-Type"]="application/json";const r=await fetch(url,{...opt,headers:h});let d={};try{d=await r.json()}catch{}if(!r.ok)throw Error(d.error||"تعذر تنفيذ الطلب");return d}
function translationPayload(data,kind){const f=kind==="product"?"name":"title";data.translations={ar:{[f]:data[f],description:data.description,category:data.category},fr:{[f]:data["tr_fr_"+f]||"",description:data.tr_fr_description||""},en:{[f]:data["tr_en_"+f]||"",description:data.tr_en_description||""}};for(const k of Object.keys(data))if(k.startsWith("tr_"))delete data[k];return data}
function status(v){const labels={pending:"بانتظار المراجعة",approved:"مقبول / منشور",rejected:"مرفوض",new:"جديد",confirmed:"مؤكد",shipped:"تم الشحن",delivered:"تم التسليم",cancelled:"ملغى"};return `<span class="seller-status ${v==="pending"?"pending":v==="rejected"?"rejected":""}">${esc(labels[v]||v||"—")}</span>`}
function empty(msg){return `<div class="seller-empty">${msg}</div>`}
async function refresh(){const [p,a,o,m]=await Promise.all([api("/api/seller/products"),api("/api/classifieds/mine"),api("/api/seller/orders"),api("/api/me")]);products=p.products||[];ads=a.listings||[];orders=o.orders||[];$("#sellerWelcome").textContent="مرحباً "+m.user.name+"، يمكنك متابعة نشاطك التجاري من هنا.";$("#statProducts").textContent=products.length;$("#statAds").textContent=ads.length;$("#statPending").textContent=products.filter(x=>x.approval_status==="pending").length+ads.filter(x=>x.status==="pending").length}
function render(view="products"){
 document.querySelectorAll("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 const box=$("#sellerContent");
 if(view==="products"){box.innerHTML=`<h2>منتجاتي</h2><p class="seller-muted">تظهر المنتجات المقبولة في المتجر. أما المنتجات الجديدة فتظل قيد المراجعة حتى موافقة الإدارة.</p><div class="seller-list">${products.map(p=>`<article class="seller-item"><div><b>${esc(localized(p,"name"))}</b><p>${money(p.price,p.currency)} · المخزون: ${p.stock}</p><small>${esc(p.category||"عام")}${p.rejection_reason?" · سبب الرفض: "+esc(p.rejection_reason):""}</small></div>${status(p.approval_status)}</article>`).join("")||empty("لم تضف أي منتج بعد.")}</div>`}
 else if(view==="ads"){box.innerHTML=`<h2>إعلاناتي</h2><p class="seller-muted">يمكنك متابعة حالة إعلانات العقارات والسيارات والخدمات وغيرها.</p><div class="seller-list">${ads.map(a=>`<article class="seller-item"><div><b>${esc(localized(a,"title"))}</b><p>${esc(a.category)} · ${esc(a.city||"")}${a.price!=null?" · "+money(a.price,a.currency):""}</p><small>${a.rejection_reason?"سبب الرفض: "+esc(a.rejection_reason):esc(a.description||"")}</small></div>${status(a.status)}</article>`).join("")||empty("لا توجد إعلانات حتى الآن.")}</div>`}
 else if(view==="orders"){box.innerHTML=`<h2>الطلبات المرتبطة بمنتجاتي</h2><p class="seller-muted">هذه الطلبات تتضمن منتجاتك فقط. تنسيق التسليم والتواصل يتم مباشرة مع المشتري.</p><div class="seller-list">${orders.map(o=>`<article class="seller-item"><div><b>طلب #${o.id} · ${esc(o.product_name)}</b><p>المشتري: ${esc(o.customer_name)} · الهاتف: ${esc(o.phone)}</p><small>الكمية: ${o.quantity} · ${money(Number(o.unit_price)*Number(o.quantity),o.currency)} · ${new Date(o.created_at).toLocaleDateString("ar-DZ")}</small></div>${status(o.order_status)}</article>`).join("")||empty("لا توجد طلبات مرتبطة بمنتجاتك حالياً.")}</div>`}
 else if(view==="addProduct"){box.innerHTML=`<h2>إضافة منتج جديد</h2><p class="seller-muted">لن يظهر المنتج للزوار قبل موافقة الإدارة.</p><form id="productForm" class="seller-form"><label>اسم المنتج<input name="name" required minlength="2" maxlength="160"></label><label>التصنيف<input name="category" value="عام" required></label><label class="full">الوصف الأصلي بالعربية<textarea name="description" maxlength="4000"></textarea></label><label>اسم المنتج بالفرنسية<input name="tr_fr_name"></label><label>اسم المنتج بالإنجليزية<input name="tr_en_name"></label><label class="full">الوصف بالفرنسية<textarea name="tr_fr_description"></textarea></label><label class="full">الوصف بالإنجليزية<textarea name="tr_en_description"></textarea></label><label>السعر<input name="price" type="number" min="0.01" step="0.01" required></label><label>العملة<select name="currency"><option>DZD</option><option>EUR</option><option>USD</option></select></label><label>رابط الصورة (اختياري)<input name="image_url" type="url" placeholder="https://..."></label><label>المخزون<input name="stock" type="number" min="0" step="1" value="1" required></label><label>هاتف التواصل<input name="seller_phone" type="tel"></label><label>واتساب<input name="seller_whatsapp" type="tel"></label><div class="full"><button>إرسال المنتج للمراجعة</button></div></form>`;$("#productForm").onsubmit=async e=>{e.preventDefault();try{const d=await api("/api/seller/products",{method:"POST",body:JSON.stringify(translationPayload(Object.fromEntries(new FormData(e.target)),"product"))});toast(d.message||"تم إرسال المنتج للمراجعة");await refresh();render("products")}catch(err){toast(err.message)}}}
 else if(view==="addAd"){box.innerHTML=`<h2>إضافة إعلان جديد</h2><p class="seller-muted">كل إعلان يمر بمراجعة الإدارة قبل ظهوره في السوق.</p><form id="adForm" class="seller-form"><label>نوع الإعلان<select name="listing_type"><option value="offer">عرض</option><option value="wanted">طلب</option></select></label><label>القسم<select name="category"><option>عقارات</option><option>سيارات</option><option>خدمات</option><option>وظائف</option><option>سياحة</option><option>أخرى</option></select></label><label class="full">عنوان الإعلان<input name="title" required minlength="4" maxlength="120"></label><label class="full">التفاصيل الأصلية بالعربية<textarea name="description" maxlength="4000"></textarea></label><label>العنوان بالفرنسية<input name="tr_fr_title"></label><label>العنوان بالإنجليزية<input name="tr_en_title"></label><label class="full">التفاصيل بالفرنسية<textarea name="tr_fr_description"></textarea></label><label class="full">التفاصيل بالإنجليزية<textarea name="tr_en_description"></textarea></label><label>السعر (اختياري)<input name="price" type="number" min="0" step="0.01"></label><label>العملة<select name="currency"><option>DZD</option><option>EUR</option><option>USD</option></select></label><label>المدينة<input name="city" maxlength="100"></label><label>رابط الصورة (اختياري)<input name="image_url" type="url" placeholder="https://..."></label><label>هاتف التواصل<input name="contact_phone" required></label><label>واتساب<input name="contact_whatsapp"></label><div class="full"><button>إرسال الإعلان للمراجعة</button></div></form>`;$("#adForm").onsubmit=async e=>{e.preventDefault();const body=Object.fromEntries(new FormData(e.target));try{const d=await api("/api/classifieds",{method:"POST",body:JSON.stringify(translationPayload(body,"ad"))});toast(d.message||"تم إرسال الإعلان للمراجعة");await refresh();render("ads")}catch(err){toast(err.message)}}}
}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>render(b.dataset.view)));
$("#sellerLogout").onclick=()=>{localStorage.removeItem("bor_token");location.href="/"};

async function initSeller(){
 const box=$("#sellerContent");
 if(!token){
  box.innerHTML=empty('يجب تسجيل الدخول أولاً. <a href="/">العودة إلى BOR SHOP لتسجيل الدخول</a>.');
  return;
 }
 try{
  const me=await api("/api/me");
  if(!["seller","admin"].includes(me.user.role)){
   box.innerHTML=empty('هذا الحساب مسجل كمشتري وليس كبائع. أنشئ حساباً جديداً واختر «بائع»، أو تواصل مع الإدارة إذا كان لديك حساب بائع بالفعل. <a href="/">العودة إلى المتجر</a>.');
   return;
  }
  try{
   await refresh();
   render("products");
  }catch(e){
   box.innerHTML=empty('تعذر تحميل بيانات لوحة البائع: '+esc(e.message)+'<br><button id="sellerRetry" type="button">إعادة المحاولة</button>');
   $("#sellerRetry").onclick=initSeller;
  }
 }catch(e){
  box.innerHTML=empty('تعذر التحقق من جلسة الدخول: '+esc(e.message)+'<br><a href="/">العودة إلى المتجر وتسجيل الدخول مجدداً</a>');
 }
}
window.addEventListener("bor-shop-language-changed",()=>render());
initSeller();
