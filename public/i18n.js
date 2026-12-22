/* BOR SHOP multilingual UI layer - Arabic / French / English
   Safe exact-match translation. Keeps application logic and stored data unchanged. */
(() => {
  "use strict";

  const KEY = "bor_shop_language";
  const SUPPORTED = ["ar", "fr", "en"];

  const dict = {
    fr: {
      "الرئيسية":"Accueil","المنتجات":"Produits","العقارات والسيارات":"Immobilier et voitures",
      "حسابي":"Mon compte","السلة":"Panier","الإدارة":"Administration",
      "سوقك في مكان واحد":"Votre marché au même endroit",
      "مرحباً بك في BOR SHOP":"Bienvenue sur BOR SHOP",
      "كل ما تبحث عنه،":"Tout ce que vous cherchez,","في مكان واحد.":"au même endroit.",
      "تسوّق المنتجات، اكتشف العقارات والسيارات، وابحث عن الخدمات والفرص. منصة واحدة تجمع البائعين والباحثين بسهولة.":"Achetez des produits, découvrez des biens immobiliers et des voitures, et trouvez des services et des opportunités. Une seule plateforme met vendeurs et acheteurs en relation.",
      "اكتشف المنتجات":"Découvrir les produits","تصفح كل الإعلانات":"Voir toutes les annonces",
      "التسجيل مجاني":"Inscription gratuite","إعلانات بمراجعة الإدارة":"Annonces vérifiées par l’administration",
      "تواصل مباشر":"Contact direct","أقسام السوق":"Catégories du marché",
      "التسوق":"Shopping","منتجات ومتاجر":"Produits et boutiques","العقارات":"Immobilier",
      "بيع وكراء":"Vente et location","السيارات":"Voitures","الخدمات":"Services",
      "اعثر على خدمة":"Trouver un service","الوظائف":"Emplois","فرص وعروض":"Offres et opportunités",
      "كل الإعلانات":"Toutes les annonces","اكتشف المزيد":"Découvrir davantage",
      "تسوّق بثقة":"Achetez en confiance","منتجات مختارة":"Produits sélectionnés",
      "اكتشف المنتجات المعروضة من البائعين على BOR SHOP.":"Découvrez les produits proposés par les vendeurs sur BOR SHOP.",
      "ابحث عن منتج أو تصنيف...":"Rechercher un produit ou une catégorie...",
      "جارٍ تحميل المنتجات...":"Chargement des produits...",
      "سوق مفتوح للجميع":"Un marché ouvert à tous","هل تبحث عن شيء آخر؟":"Vous cherchez autre chose ?",
      "تصفح إعلانات العقارات والسيارات والخدمات والوظائف والسياحة، أو أضف طلبك ليشاهده المهتمون.":"Consultez les annonces immobilières, automobiles, de services, d’emploi et de tourisme, ou publiez votre demande.",
      "اكتشف سوق الإعلانات":"Découvrir les annonces","للبائعين وأصحاب المشاريع":"Pour les vendeurs et entrepreneurs",
      "حوّل منتجاتك إلى فرص جديدة":"Transformez vos produits en nouvelles opportunités",
      "أنشئ حساب بائع مجاناً، أرسل منتجاتك، وتابع حالة مراجعتها من لوحة حسابك. لا يظهر الإعلان قبل موافقة الإدارة.":"Créez gratuitement un compte vendeur, soumettez vos produits et suivez leur validation depuis votre tableau de bord. Rien n’est publié avant l’approbation de l’administration.",
      "ابدأ البيع مجاناً":"Commencer à vendre gratuitement","تواصل واضح":"Communication claire",
      "اتفق مع البائع على التسليم والتفاصيل.":"Convenez directement avec le vendeur des détails et de la livraison.",
      "مراجعة الإعلانات":"Vérification des annonces","تتم مراجعة الإعلانات قبل نشرها.":"Les annonces sont vérifiées avant publication.",
      "سوق قابل للتوسع":"Un marché évolutif","أقسام متعددة ولغات مختلفة.":"Plusieurs catégories et langues.",
      "جميع الحقوق محفوظة.":"Tous droits réservés.","من نحن":"À propos",
      "الخصوصية":"Confidentialité","الشروط":"Conditions","اتصل بنا":"Contact",
      "العروض والمكافآت":"Offres et récompenses","سوق الإعلانات":"Marché des annonces",
      "سوق العقارات والسيارات والخدمات":"Marché immobilier, automobile et services",
      "اعرض ما تبيعه أو تؤجره، أو انشر طلباً تبحث من خلاله عما تحتاجه.":"Publiez ce que vous vendez ou louez, ou décrivez ce que vous recherchez.",
      "أضف إعلاناً مجاناً":"Publier une annonce gratuitement","إعلانات المجتمع":"Annonces de la communauté",
      "تصفح السوق":"Explorer le marché","ابحث عن إعلان أو مدينة...":"Rechercher une annonce ou une ville...",
      "كل التصنيفات":"Toutes les catégories","بيع / عرض وطلبات":"Offres et demandes",
      "عرض":"Offre","طلب أبحث عنه":"Demande recherchée","طلب":"Demande",
      "جارٍ تحميل الإعلانات...":"Chargement des annonces...","تسجيل الدخول":"Connexion",
      "إنشاء حساب":"Créer un compte","البريد الإلكتروني":"Adresse e-mail","كلمة المرور":"Mot de passe",
      "دخول":"Se connecter","الاسم":"Nom","نوع الحساب":"Type de compte",
      "مشتري":"Acheteur","بائع":"Vendeur","الهاتف":"Téléphone","واتساب":"WhatsApp",
      "ليس لديك حساب؟":"Vous n’avez pas de compte ?","لديك حساب؟":"Vous avez déjà un compte ?",
      "سلة المشتريات":"Panier","السلة فارغة":"Le panier est vide","حذف":"Supprimer",
      "المجموع:":"Total :","متابعة الطلب":"Continuer la commande","بيانات التوصيل":"Informations de livraison",
      "الاسم الكامل":"Nom complet","رقم الهاتف":"Numéro de téléphone","العنوان بالتفصيل":"Adresse détaillée",
      "الدولة":"Pays","الدفع":"Paiement","الدفع عند الاستلام":"Paiement à la livraison",
      "تأكيد الطلب":"Confirmer la commande","تم تسجيل طلبك بنجاح ✓":"Votre commande a été enregistrée ✓",
      "سيتم التواصل معك لتأكيد تفاصيل الطلب.":"Nous vous contacterons pour confirmer les détails de la commande.",
      "حسناً":"OK","إرسال منتج للمراجعة":"Soumettre un produit pour validation",
      "لن يظهر المنتج للزوار قبل موافقة الإدارة.":"Le produit ne sera visible qu’après approbation de l’administration.",
      "اسم المنتج":"Nom du produit","الوصف":"Description","التصنيف":"Catégorie","السعر":"Prix",
      "العملة":"Devise","رابط الصورة":"URL de l’image","المخزون":"Stock",
      "هاتف التواصل":"Téléphone de contact","إرسال للمراجعة":"Soumettre pour validation",
      "إضافة منتج":"Ajouter un produit","إعلاناتي":"Mes annonces","منتجاتي":"Mes produits",
      "طلبات منتجاتي":"Commandes de mes produits","الطلبات":"Commandes","إضافة إعلان":"Ajouter une annonce",
      "لوحة البائع":"Tableau de bord vendeur","زيارة المتجر":"Voir la boutique",
      "تسجيل الخروج":"Déconnexion","منتجاتك":"Vos produits","إعلاناتك":"Vos annonces",
      "عناصر بانتظار المراجعة":"Éléments en attente de validation",
      "إضافة منتج جديد":"Ajouter un nouveau produit","إضافة إعلان جديد":"Ajouter une nouvelle annonce",
      "نوع الإعلان":"Type d’annonce","القسم":"Rubrique","عنوان الإعلان":"Titre de l’annonce",
      "التفاصيل":"Détails","المدينة":"Ville","إرسال الإعلان للمراجعة":"Soumettre l’annonce pour validation",
      "بانتظار المراجعة":"En attente de validation","مقبول / منشور":"Approuvé / publié",
      "مرفوض":"Refusé","جديد":"Nouveau","مؤكد":"Confirmé","تم الشحن":"Expédié",
      "تم التسليم":"Livré","ملغى":"Annulé","لم تضف أي منتج بعد.":"Vous n’avez encore ajouté aucun produit.",
      "لا توجد إعلانات حتى الآن.":"Aucune annonce pour le moment.",
      "لوحة إدارة BOR SHOP":"Administration de BOR SHOP","دخول المدير":"Connexion administrateur",
      "طلبات المنتجات":"Produits à valider","إعلانات السوق":"Annonces du marché",
      "كل المنتجات":"Tous les produits","المستخدمون":"Utilisateurs",
      "إضافة منتج مباشر":"Ajouter un produit directement","موافقة":"Approuver","رفض":"Refuser",
      "سبب الرفض (اختياري):":"Motif du refus (facultatif) :","لا توجد عناصر هنا.":"Aucun élément ici.",
      "لا توجد إعلانات.":"Aucune annonce.","لا توجد طلبات":"Aucune commande",
      "حفظ ونشر المنتج":"Enregistrer et publier le produit","المنتجات النشطة":"Produits actifs",
      "بانتظار الموافقة":"En attente d’approbation","نقاط المستخدمين":"Points des utilisateurs",
      "السعر عند التواصل":"Prix à convenir","السعر عند الاتصال":"Prix sur demande",
      "الموقع غير محدد":"Lieu non précisé","لا توجد تفاصيل إضافية":"Aucun détail supplémentaire",
      "لا توجد إعلانات مطابقة حالياً. كن أول من ينشر إعلاناً.":"Aucune annonce correspondante. Soyez le premier à publier.",
      "تعذر تحميل المنتجات. تحقق من اتصال قاعدة البيانات.":"Impossible de charger les produits. Vérifiez la connexion à la base de données.",
      "تعذر تحميل الإعلانات. حاول لاحقاً.":"Impossible de charger les annonces. Réessayez plus tard.",
      "تم تسجيل الدخول":"Connexion réussie","تم تسجيل الخروج":"Déconnexion réussie",
      "تمت إضافة المنتج إلى السلة":"Produit ajouté au panier",
      "تم إرسال المنتج للمراجعة":"Produit soumis pour validation",
      "تم إرسال الإعلان للمراجعة":"Annonce soumise pour validation",
      "تم تحديث الطلب":"Commande mise à jour","تمت الموافقة على المنتج":"Produit approuvé",
      "تم رفض المنتج":"Produit refusé","تم نشر الإعلان":"Annonce publiée",
      "تم رفض الإعلان":"Annonce refusée","فشل الطلب":"Échec de la requête",
      "تعذر تنفيذ العملية":"Impossible d’effectuer cette opération",
      "تعذر تنفيذ الطلب":"Impossible d’effectuer la demande","الكمية:":"Quantité :",
      "المشتري:":"Acheteur :","طلب #":"Commande n°","تسجيل مجاني":"Inscription gratuite",
      "عرض: أبيع / أؤجر / أقدم خدمة":"Offre : je vends / loue / propose un service",
      "طلب: أبحث عن / أريد شراء أو كراء":"Demande : je recherche / souhaite acheter ou louer",
      "السعر (اتركه فارغاً عند عدم التحديد)":"Prix (laisser vide si non défini)",
      "المدينة / الولاية":"Ville / Wilaya","رابط صورة HTTPS (اختياري)":"Lien image HTTPS (facultatif)",
      "واتساب (اختياري)":"WhatsApp (facultatif)","طلباتي":"Mes commandes",
      "رصيد النقاط:":"Solde de points :","عروض ومكافآت":"Offres et récompenses",
      "الكل":"Tout","أزياء":"Mode","إكسسوارات":"Accessoires","إلكترونيات":"Électronique",
      "عام":"Général","منزل":"Maison","أضف للسلة +":"Ajouter au panier +",
      "أضف إلى السلة":"Ajouter au panier","متوفر":"Disponible","غير متوفر":"Indisponible",
      "بحث":"Rechercher","حفظ":"Enregistrer","تعديل":"Modifier","إلغاء":"Annuler"
    },
    en: {
      "الرئيسية":"Home","المنتجات":"Products","العقارات والسيارات":"Real Estate & Cars",
      "حسابي":"My Account","السلة":"Cart","الإدارة":"Admin",
      "سوقك في مكان واحد":"Your marketplace in one place",
      "مرحباً بك في BOR SHOP":"Welcome to BOR SHOP",
      "كل ما تبحث عنه،":"Everything you are looking for,","في مكان واحد.":"in one place.",
      "تسوّق المنتجات، اكتشف العقارات والسيارات، وابحث عن الخدمات والفرص. منصة واحدة تجمع البائعين والباحثين بسهولة.":"Shop products, explore real estate and cars, and find services and opportunities. One platform connecting sellers and buyers.",
      "اكتشف المنتجات":"Explore Products","تصفح كل الإعلانات":"Browse All Listings",
      "التسجيل مجاني":"Free Registration","إعلانات بمراجعة الإدارة":"Admin-Reviewed Listings",
      "تواصل مباشر":"Direct Contact","أقسام السوق":"Marketplace Categories",
      "التسوق":"Shopping","منتجات ومتاجر":"Products & Stores","العقارات":"Real Estate",
      "بيع وكراء":"Sale & Rent","السيارات":"Cars","الخدمات":"Services",
      "اعثر على خدمة":"Find a Service","الوظائف":"Jobs","فرص وعروض":"Opportunities & Offers",
      "كل الإعلانات":"All Listings","اكتشف المزيد":"Discover More",
      "تسوّق بثقة":"Shop with Confidence","منتجات مختارة":"Featured Products",
      "اكتشف المنتجات المعروضة من البائعين على BOR SHOP.":"Discover products listed by sellers on BOR SHOP.",
      "ابحث عن منتج أو تصنيف...":"Search products or categories...",
      "جارٍ تحميل المنتجات...":"Loading products...","سوق مفتوح للجميع":"A Marketplace Open to Everyone",
      "هل تبحث عن شيء آخر؟":"Looking for something else?",
      "تصفح إعلانات العقارات والسيارات والخدمات والوظائف والسياحة، أو أضف طلبك ليشاهده المهتمون.":"Browse real estate, car, service, job and travel listings, or post a request.",
      "اكتشف سوق الإعلانات":"Explore Listings","للبائعين وأصحاب المشاريع":"For Sellers & Businesses",
      "حوّل منتجاتك إلى فرص جديدة":"Turn Your Products into New Opportunities",
      "أنشئ حساب بائع مجاناً، أرسل منتجاتك، وتابع حالة مراجعتها من لوحة حسابك. لا يظهر الإعلان قبل موافقة الإدارة.":"Create a free seller account, submit products and track their review in your dashboard. Listings appear only after admin approval.",
      "ابدأ البيع مجاناً":"Start Selling for Free","تواصل واضح":"Clear Communication",
      "اتفق مع البائع على التسليم والتفاصيل.":"Agree on delivery and details directly with the seller.",
      "مراجعة الإعلانات":"Listing Review","تتم مراجعة الإعلانات قبل نشرها.":"Listings are reviewed before publication.",
      "سوق قابل للتوسع":"A Scalable Marketplace","أقسام متعددة ولغات مختلفة.":"Multiple categories and languages.",
      "جميع الحقوق محفوظة.":"All rights reserved.","من نحن":"About Us","الخصوصية":"Privacy",
      "الشروط":"Terms","اتصل بنا":"Contact","العروض والمكافآت":"Offers & Rewards",
      "سوق الإعلانات":"Classifieds","سوق العقارات والسيارات والخدمات":"Real Estate, Cars & Services Marketplace",
      "اعرض ما تبيعه أو تؤجره، أو انشر طلباً تبحث من خلاله عما تحتاجه.":"List what you sell or rent, or post what you are looking for.",
      "أضف إعلاناً مجاناً":"Post a Free Listing","إعلانات المجتمع":"Community Listings",
      "تصفح السوق":"Browse Marketplace","ابحث عن إعلان أو مدينة...":"Search listings or city...",
      "كل التصنيفات":"All Categories","بيع / عرض وطلبات":"Offers & Requests",
      "عرض":"Offer","طلب أبحث عنه":"Wanted","طلب":"Request",
      "جارٍ تحميل الإعلانات...":"Loading listings...","تسجيل الدخول":"Log In",
      "إنشاء حساب":"Create Account","البريد الإلكتروني":"Email","كلمة المرور":"Password",
      "دخول":"Log In","الاسم":"Name","نوع الحساب":"Account Type","مشتري":"Buyer",
      "بائع":"Seller","الهاتف":"Phone","واتساب":"WhatsApp",
      "ليس لديك حساب؟":"Don't have an account?","لديك حساب؟":"Already have an account?",
      "سلة المشتريات":"Shopping Cart","السلة فارغة":"Your cart is empty","حذف":"Remove",
      "المجموع:":"Total:","متابعة الطلب":"Continue to Checkout","بيانات التوصيل":"Delivery Details",
      "الاسم الكامل":"Full Name","رقم الهاتف":"Phone Number","العنوان بالتفصيل":"Full Address",
      "الدولة":"Country","الدفع":"Payment","الدفع عند الاستلام":"Cash on Delivery",
      "تأكيد الطلب":"Confirm Order","تم تسجيل طلبك بنجاح ✓":"Your order was placed successfully ✓",
      "سيتم التواصل معك لتأكيد تفاصيل الطلب.":"We will contact you to confirm the order details.",
      "حسناً":"OK","إرسال منتج للمراجعة":"Submit Product for Review",
      "لن يظهر المنتج للزوار قبل موافقة الإدارة.":"The product will not be visible until approved by an administrator.",
      "اسم المنتج":"Product Name","الوصف":"Description","التصنيف":"Category","السعر":"Price",
      "العملة":"Currency","رابط الصورة":"Image URL","المخزون":"Stock",
      "هاتف التواصل":"Contact Phone","إرسال للمراجعة":"Submit for Review",
      "إضافة منتج":"Add Product","إعلاناتي":"My Listings","منتجاتي":"My Products",
      "طلبات منتجاتي":"My Product Orders","الطلبات":"Orders","إضافة إعلان":"Add Listing",
      "لوحة البائع":"Seller Dashboard","زيارة المتجر":"Visit Store","تسجيل الخروج":"Log Out",
      "منتجاتك":"Your Products","إعلاناتك":"Your Listings",
      "عناصر بانتظار المراجعة":"Items Awaiting Review","إضافة منتج جديد":"Add New Product",
      "إضافة إعلان جديد":"Add New Listing","نوع الإعلان":"Listing Type","القسم":"Category",
      "عنوان الإعلان":"Listing Title","التفاصيل":"Details","المدينة":"City",
      "إرسال الإعلان للمراجعة":"Submit Listing for Review","بانتظار المراجعة":"Pending Review",
      "مقبول / منشور":"Approved / Published","مرفوض":"Rejected","جديد":"New",
      "مؤكد":"Confirmed","تم الشحن":"Shipped","تم التسليم":"Delivered","ملغى":"Cancelled",
      "لم تضف أي منتج بعد.":"You have not added any products yet.",
      "لا توجد إعلانات حتى الآن.":"No listings yet.",
      "لوحة إدارة BOR SHOP":"BOR SHOP Admin Dashboard","دخول المدير":"Administrator Login",
      "طلبات المنتجات":"Product Reviews","إعلانات السوق":"Marketplace Listings",
      "كل المنتجات":"All Products","المستخدمون":"Users","إضافة منتج مباشر":"Add Product Directly",
      "موافقة":"Approve","رفض":"Reject","سبب الرفض (اختياري):":"Rejection reason (optional):",
      "لا توجد عناصر هنا.":"No items here.","لا توجد إعلانات.":"No listings.",
      "لا توجد طلبات":"No orders","حفظ ونشر المنتج":"Save and Publish Product",
      "المنتجات النشطة":"Active Products","بانتظار الموافقة":"Awaiting Approval",
      "نقاط المستخدمين":"User Points","السعر عند التواصل":"Price on Contact",
      "السعر عند الاتصال":"Price on Request","الموقع غير محدد":"Location not specified",
      "لا توجد تفاصيل إضافية":"No additional details",
      "لا توجد إعلانات مطابقة حالياً. كن أول من ينشر إعلاناً.":"No matching listings. Be the first to post.",
      "تعذر تحميل المنتجات. تحقق من اتصال قاعدة البيانات.":"Could not load products. Check the database connection.",
      "تعذر تحميل الإعلانات. حاول لاحقاً.":"Could not load listings. Please try again later.",
      "تم تسجيل الدخول":"Logged in","تم تسجيل الخروج":"Logged out",
      "تمت إضافة المنتج إلى السلة":"Product added to cart",
      "تم إرسال المنتج للمراجعة":"Product submitted for review",
      "تم إرسال الإعلان للمراجعة":"Listing submitted for review",
      "تم تحديث الطلب":"Order updated","تمت الموافقة على المنتج":"Product approved",
      "تم رفض المنتج":"Product rejected","تم نشر الإعلان":"Listing published",
      "تم رفض الإعلان":"Listing rejected","فشل الطلب":"Request failed",
      "تعذر تنفيذ العملية":"Could not complete the operation",
      "تعذر تنفيذ الطلب":"Could not complete the request","الكمية:":"Quantity:",
      "المشتري:":"Buyer:","طلب #":"Order #","تسجيل مجاني":"Free Registration",
      "عرض: أبيع / أؤجر / أقدم خدمة":"Offer: sell / rent / provide a service",
      "طلب: أبحث عن / أريد شراء أو كراء":"Wanted: looking for / wish to buy or rent",
      "السعر (اتركه فارغاً عند عدم التحديد)":"Price (leave blank if not specified)",
      "المدينة / الولاية":"City / Province","رابط صورة HTTPS (اختياري)":"HTTPS image URL (optional)",
      "واتساب (اختياري)":"WhatsApp (optional)","طلباتي":"My Orders","رصيد النقاط:":"Points balance:",
      "الكل":"All","أزياء":"Fashion","إكسسوارات":"Accessories","إلكترونيات":"Electronics",
      "عام":"General","منزل":"Home","أضف للسلة +":"Add to Cart +",
      "أضف إلى السلة":"Add to Cart","متوفر":"Available","غير متوفر":"Unavailable",
      "بحث":"Search","حفظ":"Save","تعديل":"Edit","إلغاء":"Cancel"
    }
  };

  function getLanguage() {
    try {
      const saved = localStorage.getItem(KEY) || localStorage.getItem("bor_lang") || "ar";
      return SUPPORTED.includes(saved) ? saved : "ar";
    } catch (_) { return "ar"; }
  }

  let lang = getLanguage();
  let applying = false;
  const originals = new WeakMap();
  const initialized = new WeakSet();

  function exactTranslate(value) {
    if (typeof value !== "string" || !value || lang === "ar") return value;
    const map = dict[lang] || {};
    const trimmed = value.trim();
    if (!Object.prototype.hasOwnProperty.call(map, trimmed)) return value;
    const start = value.indexOf(trimmed);
    return value.slice(0, start) + map[trimmed] + value.slice(start + trimmed.length);
  }

  function saveOriginal(node, key, value) {
    let saved = originals.get(node);
    if (!saved) { saved = Object.create(null); originals.set(node, saved); }
    if (!Object.prototype.hasOwnProperty.call(saved, key)) saved[key] = value;
    return saved[key];
  }

  function walk(node) {
    if (!node) return;
    if (node.nodeType === Node.TEXT_NODE) {
      const parent = node.parentElement;
      if (parent && ["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) return;
      const original = saveOriginal(node, "text", node.nodeValue || "");
      if (original.trim()) {
        const translated = exactTranslate(original);
        if (node.nodeValue !== translated) node.nodeValue = translated;
      }
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node;
    if (["SCRIPT", "STYLE", "NOSCRIPT"].includes(el.tagName)) return;

    ["placeholder", "title", "aria-label"].forEach(attr => {
      if (!el.hasAttribute(attr)) return;
      const original = saveOriginal(el, "attr_" + attr, el.getAttribute(attr));
      const translated = exactTranslate(original);
      if (el.getAttribute(attr) !== translated) el.setAttribute(attr, translated);
    });

    if (el.tagName === "OPTION") {
      const original = saveOriginal(el, "option", el.textContent || "");
      const translated = exactTranslate(original);
      if (el.textContent !== translated) el.textContent = translated;
    }

    if (el.tagName === "INPUT" && ["button", "submit", "reset"].includes((el.type || "").toLowerCase())) {
      const original = saveOriginal(el, "value", el.value || "");
      const translated = exactTranslate(original);
      if (el.value !== translated) el.value = translated;
    }

    Array.from(el.childNodes).forEach(walk);
  }

  function apply() {
    if (applying || !document.body) return;
    applying = true;
    try {
      lang = getLanguage();
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      walk(document.body);
      document.querySelectorAll("#language, #borLanguagePicker").forEach(select => {
        select.value = lang;
      });
    } finally { applying = false; }
  }

  function setLanguage(value) {
    if (!SUPPORTED.includes(value)) return;
    try {
      localStorage.setItem(KEY, value);
      localStorage.setItem("bor_lang", value);
    } catch (_) {}
    lang = value;
    apply();
    window.dispatchEvent(new CustomEvent("bor-shop-language-changed", {
      detail: { language: value }
    }));
  }

  function init() {
    document.querySelectorAll("#language, #borLanguagePicker").forEach(select => {
      if (initialized.has(select)) return;
      initialized.add(select);
      select.addEventListener("change", () => setLanguage(select.value));
    });
    apply();
    const observer = new MutationObserver(records => {
      if (applying) return;
      records.forEach(record => record.addedNodes.forEach(walk));
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else { init(); }

  window.BOR_I18N = {
    apply,
    setLanguage,
    getLanguage,
    t: exactTranslate,
    supportedLanguages: SUPPORTED
  };
})();
