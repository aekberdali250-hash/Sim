
/* BOR SHOP - Arabic / French / English
   Exact text translation. Does not modify products, prices or database. */
(() => {
  "use strict";

  const KEY = "bor_shop_language";
  const LANGS = ["ar", "fr", "en"];

  const translations = {
    fr: {
      "الرئيسية":"Accueil",
      "المنتجات":"Produits",
      "العقارات والسيارات":"Immobilier et voitures",
      "حسابي":"Mon compte",
      "السلة":"Panier",
      "الإدارة":"Administration",
      "سوقك في مكان واحد":"Votre marché au même endroit",
      "مرحباً بك في BOR SHOP":"Bienvenue sur BOR SHOP",
      "كل ما تبحث عنه،":"Tout ce que vous cherchez,",
      "في مكان واحد.":"au même endroit.",
      "اكتشف المنتجات":"Découvrir les produits",
      "تصفح كل الإعلانات":"Voir toutes les annonces",
      "التسجيل مجاني":"Inscription gratuite",
      "تسجيل مجاني":"Inscription gratuite",
      "إعلانات بمراجعة الإدارة":"Annonces vérifiées par l’administration",
      "تواصل مباشر":"Contact direct",
      "أقسام السوق":"Catégories du marché",
      "التسوق":"Shopping",
      "منتجات ومتاجر":"Produits et boutiques",
      "العقارات":"Immobilier",
      "بيع وكراء":"Vente et location",
      "السيارات":"Voitures",
      "الخدمات":"Services",
      "اعثر على خدمة":"Trouver un service",
      "الوظائف":"Emplois",
      "فرص وعروض":"Offres et opportunités",
      "كل الإعلانات":"Toutes les annonces",
      "اكتشف المزيد":"Découvrir davantage",
      "تسوّق بثقة":"Achetez en confiance",
      "منتجات مختارة":"Produits sélectionnés",
      "ابحث عن منتج أو تصنيف...":"Rechercher un produit ou une catégorie...",
      "جارٍ تحميل المنتجات...":"Chargement des produits...",
      "سوق مفتوح للجميع":"Un marché ouvert à tous",
      "هل تبحث عن شيء آخر؟":"Vous cherchez autre chose ?",
      "اكتشف سوق الإعلانات":"Découvrir les annonces",
      "سوق الإعلانات":"Marché des annonces",
      "للبائعين وأصحاب المشاريع":"Pour les vendeurs et entrepreneurs",
      "حوّل منتجاتك إلى فرص جديدة":"Transformez vos produits en nouvelles opportunités",
      "ابدأ البيع مجاناً":"Commencer à vendre gratuitement",
      "تواصل واضح":"Communication claire",
      "مراجعة الإعلانات":"Vérification des annonces",
      "تتم مراجعة الإعلانات قبل نشرها.":"Les annonces sont vérifiées avant publication.",
      "سوق قابل للتوسع":"Un marché évolutif",
      "أقسام متعددة ولغات مختلفة.":"Plusieurs catégories et langues.",
      "جميع الحقوق محفوظة.":"Tous droits réservés.",
      "من نحن":"À propos",
      "الخصوصية":"Confidentialité",
      "الشروط":"Conditions",
      "اتصل بنا":"Contact",
      "العروض والمكافآت":"Offres et récompenses",
      "أضف إعلاناً مجاناً":"Publier une annonce gratuitement",
      "إعلانات المجتمع":"Annonces de la communauté",
      "تصفح السوق":"Explorer le marché",
      "ابحث عن إعلان أو مدينة...":"Rechercher une annonce ou une ville...",
      "كل التصنيفات":"Toutes les catégories",
      "عرض":"Offre",
      "طلب":"Demande",
      "طلب أبحث عنه":"Demande recherchée",
      "جارٍ تحميل الإعلانات...":"Chargement des annonces...",
      "تسجيل الدخول":"Connexion",
      "إنشاء حساب":"Créer un compte",
      "البريد الإلكتروني":"Adresse e-mail",
      "كلمة المرور":"Mot de passe",
      "دخول":"Se connecter",
      "الاسم":"Nom",
      "نوع الحساب":"Type de compte",
      "مشتري":"Acheteur",
      "بائع":"Vendeur",
      "الهاتف":"Téléphone",
      "واتساب":"WhatsApp",
      "ليس لديك حساب؟":"Vous n’avez pas de compte ?",
      "لديك حساب؟":"Vous avez déjà un compte ?",
      "سلة المشتريات":"Panier",
      "السلة فارغة":"Le panier est vide",
      "حذف":"Supprimer",
      "المجموع:":"Total :",
      "متابعة الطلب":"Continuer la commande",
      "بيانات التوصيل":"Informations de livraison",
      "الاسم الكامل":"Nom complet",
      "رقم الهاتف":"Numéro de téléphone",
      "العنوان بالتفصيل":"Adresse détaillée",
      "الدولة":"Pays",
      "الدفع":"Paiement",
      "الدفع عند الاستلام":"Paiement à la livraison",
      "تأكيد الطلب":"Confirmer la commande",
      "حسناً":"OK",
      "اسم المنتج":"Nom du produit",
      "الوصف":"Description",
      "التصنيف":"Catégorie",
      "السعر":"Prix",
      "العملة":"Devise",
      "رابط الصورة":"URL de l’image",
      "المخزون":"Stock",
      "إضافة منتج":"Ajouter un produit",
      "إعلاناتي":"Mes annonces",
      "منتجاتي":"Mes produits",
      "الطلبات":"Commandes",
      "إضافة إعلان":"Ajouter une annonce",
      "لوحة البائع":"Tableau de bord vendeur",
      "زيارة المتجر":"Voir la boutique",
      "تسجيل الخروج":"Déconnexion",
      "منتجاتك":"Vos produits",
      "إعلاناتك":"Vos annonces",
      "عناصر بانتظار المراجعة":"Éléments en attente de validation",
      "إضافة منتج جديد":"Ajouter un nouveau produit",
      "إضافة إعلان جديد":"Ajouter une nouvelle annonce",
      "نوع الإعلان":"Type d’annonce",
      "عنوان الإعلان":"Titre de l’annonce",
      "التفاصيل":"Détails",
      "المدينة":"Ville",
      "إرسال الإعلان للمراجعة":"Soumettre l’annonce pour validation",
      "بانتظار المراجعة":"En attente de validation",
      "مقبول / منشور":"Approuvé / publié",
      "مرفوض":"Refusé",
      "جديد":"Nouveau",
      "مؤكد":"Confirmé",
      "تم الشحن":"Expédié",
      "تم التسليم":"Livré",
      "ملغى":"Annulé",
      "لوحة إدارة BOR SHOP":"Administration de BOR SHOP",
      "دخول المدير":"Connexion administrateur",
      "طلبات المنتجات":"Produits à valider",
      "إعلانات السوق":"Annonces du marché",
      "كل المنتجات":"Tous les produits",
      "المستخدمون":"Utilisateurs",
      "موافقة":"Approuver",
      "رفض":"Refuser",
      "حفظ ونشر المنتج":"Enregistrer et publier le produit",
      "المنتجات النشطة":"Produits actifs",
      "بانتظار الموافقة":"En attente d’approbation",
      "السعر عند التواصل":"Prix à convenir",
      "السعر عند الاتصال":"Prix sur demande",
      "الموقع غير محدد":"Lieu non précisé",
      "لا توجد تفاصيل إضافية":"Aucun détail supplémentaire",
      "بحث":"Rechercher",
      "حفظ":"Enregistrer",
      "تعديل":"Modifier",
      "إلغاء":"Annuler",
      "الكل":"Tout",
      "أزياء":"Mode",
      "إكسسوارات":"Accessoires",
      "إلكترونيات":"Électronique",
      "عام":"Général",
      "منزل":"Maison",
      "متوفر":"Disponible",
      "غير متوفر":"Indisponible",
      "أضف للسلة +":"Ajouter au panier +",
      "أضف إلى السلة":"Ajouter au panier",
      "زيت":"Huile",
      "احمر جميل":"Belle couleur rouge",
      "سماعات لاسلكية":"Écouteurs sans fil",
      "صوت واضح وتصميم مريح":"Son clair et design confortable",
      "ساعة عصرية":"Montre moderne",
      "ساعة أنيقة للاستعمال اليومي":"Une montre élégante pour tous les jours",
      "حقيبة يومية":"Sac quotidien",
      "حقيبة عملية وخفيفة":"Sac pratique et léger",
      "مصباح مكتبي":"Lampe de bureau",
      "إضاءة مناسبة للمكتب":"Éclairage adapté au bureau"
    },

    en: {
      "الرئيسية":"Home",
      "المنتجات":"Products",
      "العقارات والسيارات":"Real Estate & Cars",
      "حسابي":"My Account",
      "السلة":"Cart",
      "الإدارة":"Admin",
      "سوقك في مكان واحد":"Your marketplace in one place",
      "مرحباً بك في BOR SHOP":"Welcome to BOR SHOP",
      "كل ما تبحث عنه،":"Everything you are looking for,",
      "في مكان واحد.":"in one place.",
      "اكتشف المنتجات":"Explore Products",
      "تصفح كل الإعلانات":"Browse All Listings",
      "التسجيل مجاني":"Free Registration",
      "تسجيل مجاني":"Free Registration",
      "إعلانات بمراجعة الإدارة":"Admin-Reviewed Listings",
      "تواصل مباشر":"Direct Contact",
      "أقسام السوق":"Marketplace Categories",
      "التسوق":"Shopping",
      "منتجات ومتاجر":"Products & Stores",
      "العقارات":"Real Estate",
      "بيع وكراء":"Sale & Rent",
      "السيارات":"Cars",
      "الخدمات":"Services",
      "اعثر على خدمة":"Find a Service",
      "الوظائف":"Jobs",
      "فرص وعروض":"Opportunities & Offers",
      "كل الإعلانات":"All Listings",
      "اكتشف المزيد":"Discover More",
      "تسوّق بثقة":"Shop with Confidence",
      "منتجات مختارة":"Featured Products",
      "ابحث عن منتج أو تصنيف...":"Search products or categories...",
      "جارٍ تحميل المنتجات...":"Loading products...",
      "سوق مفتوح للجميع":"A Marketplace Open to Everyone",
      "هل تبحث عن شيء آخر؟":"Looking for something else?",
      "اكتشف سوق الإعلانات":"Explore Classifieds",
      "سوق الإعلانات":"Classifieds",
      "للبائعين وأصحاب المشاريع":"For Sellers & Businesses",
      "حوّل منتجاتك إلى فرص جديدة":"Turn Your Products into New Opportunities",
      "ابدأ البيع مجاناً":"Start Selling for Free",
      "تواصل واضح":"Clear Communication",
      "مراجعة الإعلانات":"Listing Review",
      "تتم مراجعة الإعلانات قبل نشرها.":"Listings are reviewed before publication.",
      "سوق قابل للتوسع":"A Scalable Marketplace",
      "أقسام متعددة ولغات مختلفة.":"Multiple categories and languages.",
      "جميع الحقوق محفوظة.":"All rights reserved.",
      "من نحن":"About Us",
      "الخصوصية":"Privacy",
      "الشروط":"Terms",
      "اتصل بنا":"Contact",
      "العروض والمكافآت":"Offers & Rewards",
      "أضف إعلاناً مجاناً":"Post a Free Listing",
      "إعلانات المجتمع":"Community Listings",
      "تصفح السوق":"Browse Marketplace",
      "ابحث عن إعلان أو مدينة...":"Search listings or city...",
      "كل التصنيفات":"All Categories",
      "عرض":"Offer",
      "طلب":"Request",
      "طلب أبحث عنه":"Wanted",
      "جارٍ تحميل الإعلانات...":"Loading listings...",
      "تسجيل الدخول":"Log In",
      "إنشاء حساب":"Create Account",
      "البريد الإلكتروني":"Email",
      "كلمة المرور":"Password",
      "دخول":"Log In",
      "الاسم":"Name",
      "نوع الحساب":"Account Type",
      "مشتري":"Buyer",
      "بائع":"Seller",
      "الهاتف":"Phone",
      "واتساب":"WhatsApp",
      "ليس لديك حساب؟":"Don't have an account?",
      "لديك حساب؟":"Already have an account?",
      "سلة المشتريات":"Shopping Cart",
      "السلة فارغة":"Your cart is empty",
      "حذف":"Remove",
      "المجموع:":"Total:",
      "متابعة الطلب":"Continue to Checkout",
      "بيانات التوصيل":"Delivery Details",
      "الاسم الكامل":"Full Name",
      "رقم الهاتف":"Phone Number",
      "العنوان بالتفصيل":"Full Address",
      "الدولة":"Country",
      "الدفع":"Payment",
      "الدفع عند الاستلام":"Cash on Delivery",
      "تأكيد الطلب":"Confirm Order",
      "حسناً":"OK",
      "اسم المنتج":"Product Name",
      "الوصف":"Description",
      "التصنيف":"Category",
      "السعر":"Price",
      "العملة":"Currency",
      "رابط الصورة":"Image URL",
      "المخزون":"Stock",
      "إضافة منتج":"Add Product",
      "إعلاناتي":"My Listings",
      "منتجاتي":"My Products",
      "الطلبات":"Orders",
      "إضافة إعلان":"Add Listing",
      "لوحة البائع":"Seller Dashboard",
      "زيارة المتجر":"Visit Store",
      "تسجيل الخروج":"Log Out",
      "منتجاتك":"Your Products",
      "إعلاناتك":"Your Listings",
      "عناصر بانتظار المراجعة":"Items Awaiting Review",
      "إضافة منتج جديد":"Add New Product",
      "إضافة إعلان جديد":"Add New Listing",
      "نوع الإعلان":"Listing Type",
      "عنوان الإعلان":"Listing Title",
      "التفاصيل":"Details",
      "المدينة":"City",
      "إرسال الإعلان للمراجعة":"Submit Listing for Review",
      "بانتظار المراجعة":"Pending Review",
      "مقبول / منشور":"Approved / Published",
      "مرفوض":"Rejected",
      "جديد":"New",
      "مؤكد":"Confirmed",
      "تم الشحن":"Shipped",
      "تم التسليم":"Delivered",
      "ملغى":"Cancelled",
      "لوحة إدارة BOR SHOP":"BOR SHOP Admin Dashboard",
      "دخول المدير":"Administrator Login",
      "طلبات المنتجات":"Product Reviews",
      "إعلانات السوق":"Marketplace Listings",
      "كل المنتجات":"All Products",
      "المستخدمون":"Users",
      "موافقة":"Approve",
      "رفض":"Reject",
      "حفظ ونشر المنتج":"Save and Publish Product",
      "المنتجات النشطة":"Active Products",
      "بانتظار الموافقة":"Awaiting Approval",
      "السعر عند التواصل":"Price on Contact",
      "السعر عند الاتصال":"Price on Request",
      "الموقع غير محدد":"Location not specified",
      "لا توجد تفاصيل إضافية":"No additional details",
      "بحث":"Search",
      "حفظ":"Save",
      "تعديل":"Edit",
      "إلغاء":"Cancel",
      "الكل":"All",
      "أزياء":"Fashion",
      "إكسسوارات":"Accessories",
      "إلكترونيات":"Electronics",
      "عام":"General",
      "منزل":"Home",
      "متوفر":"Available",
      "غير متوفر":"Unavailable",
      "أضف للسلة +":"Add to Cart +",
      "أضف إلى السلة":"Add to Cart",
      "زيت":"Oil",
      "احمر جميل":"Beautiful red",
      "سماعات لاسلكية":"Wireless Headphones",
      "صوت واضح وتصميم مريح":"Clear sound and comfortable design",
      "ساعة عصرية":"Modern Watch",
      "ساعة أنيقة للاستعمال اليومي":"An elegant watch for everyday use",
      "حقيبة يومية":"Everyday Bag",
      "حقيبة عملية وخفيفة":"Practical and lightweight bag",
      "مصباح مكتبي":"Desk Lamp",
      "إضاءة مناسبة للمكتب":"Suitable lighting for the office"
    }
  };

  function getLanguage() {
    try {
      const saved = localStorage.getItem(KEY) ||
                    localStorage.getItem("bor_lang") || "ar";
      return LANGS.includes(saved) ? saved : "ar";
    } catch (_) {
      return "ar";
    }
  }

  let lang = getLanguage();
  let applying = false;
  const originals = new WeakMap();
  const initialized = new WeakSet();

  function translate(value) {
    if (typeof value !== "string" || lang === "ar") return value;
    const map = translations[lang] || {};
    const trimmed = value.trim();

    if (!Object.prototype.hasOwnProperty.call(map, trimmed)) {
      return value;
    }

    const start = value.indexOf(trimmed);
    return value.slice(0, start) +
      map[trimmed] +
      value.slice(start + trimmed.length);
  }

  function originalValue(node, key, value) {
    let data = originals.get(node);
    if (!data) {
      data = Object.create(null);
      originals.set(node, data);
    }
    if (!Object.prototype.hasOwnProperty.call(data, key)) {
      data[key] = value;
    }
    return data[key];
  }

  function walk(node) {
    if (!node) return;

    if (node.nodeType === Node.TEXT_NODE) {
      const parent = node.parentElement;
      if (parent && ["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) return;

      const original = originalValue(node, "text", node.nodeValue || "");
      if (original.trim()) {
        const result = translate(original);
        if (node.nodeValue !== result) node.nodeValue = result;
      }
      return;
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return;

    const el = node;
    if (["SCRIPT", "STYLE", "NOSCRIPT"].includes(el.tagName)) return;

    ["placeholder", "title", "aria-label"].forEach(attr => {
      if (!el.hasAttribute(attr)) return;
      const original = originalValue(el, attr, el.getAttribute(attr));
      const result = translate(original);
      if (el.getAttribute(attr) !== result) {
        el.setAttribute(attr, result);
      }
    });

    if (el.tagName === "OPTION") {
      const original = originalValue(el, "option", el.textContent || "");
      const result = translate(original);
      if (el.textContent !== result) el.textContent = result;
    }

    if (el.tagName === "INPUT" &&
        ["button", "submit", "reset"].includes((el.type || "").toLowerCase())) {
      const original = originalValue(el, "value", el.value || "");
      const result = translate(original);
      if (el.value !== result) el.value = result;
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
    } finally {
      applying = false;
    }
  }

  function setLanguage(value) {
    if (!LANGS.includes(value)) return;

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

      records.forEach(record => {
        if (record.type === "childList") {
          record.addedNodes.forEach(walk);
        } else if (record.type === "characterData") {
          const node = record.target;
          const original = originalValue(node, "text", node.nodeValue || "");
          const result = translate(original);
          if (node.nodeValue !== result) {
            applying = true;
            node.nodeValue = result;
            applying = false;
          }
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }

  window.BOR_I18N = {
    apply,
    setLanguage,
    getLanguage,
    t: translate,
    supportedLanguages: LANGS
  };
})();
