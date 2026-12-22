
/* BOR SHOP - Complete multilingual translation */
(() => {
  "use strict";

  const KEY = "bor_shop_language";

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
      "إعلانات بمراجعة الإدارة":"Annonces vérifiées",
      "تواصل مباشر":"Contact direct",
      "منتجات متنوعة":"Produits variés",
      "عقارات وسيارات":"Immobilier et voitures",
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
      "الكل":"Tout",
      "أزياء":"Mode",
      "إكسسوارات":"Accessoires",
      "إلكترونيات":"Électronique",
      "عام":"Général",
      "منزل":"Maison",
      "أضف للسلة +":"Ajouter au panier +",
      "متوفر":"Disponible",
      "سوق مفتوح للجميع":"Un marché ouvert à tous",
      "هل تبحث عن شيء آخر؟":"Vous cherchez autre chose ?",
      "اكتشف سوق الإعلانات":"Découvrir les annonces",
      "للبائعين وأصحاب المشاريع":"Pour les vendeurs et entrepreneurs",
      "حوّل منتجاتك إلى فرص جديدة":"Transformez vos produits en opportunités",
      "ابدأ البيع مجاناً":"Commencer à vendre gratuitement",
      "تواصل واضح":"Communication claire",
      "مراجعة الإعلانات":"Vérification des annonces",
      "سوق قابل للتوسع":"Un marché évolutif",
      "من نحن":"À propos",
      "الخصوصية":"Confidentialité",
      "الشروط":"Conditions",
      "اتصل بنا":"Contact",
      "العروض والمكافآت":"Offres et récompenses",
      "تسجيل الدخول":"Connexion",
      "إنشاء حساب":"Créer un compte",
      "البريد الإلكتروني":"Adresse e-mail",
      "كلمة المرور":"Mot de passe",
      "دخول":"Se connecter",
      "الاسم":"Nom",
      "الهاتف":"Téléphone",
      "بائع":"Vendeur",
      "مشتري":"Acheteur",
      "لوحة البائع":"Tableau de bord vendeur",
      "زيارة المتجر":"Visiter la boutique",
      "تسجيل الخروج":"Déconnexion",
      "منتجاتي":"Mes produits",
      "إضافة منتج":"Ajouter un produit",
      "السعر":"Prix",
      "الوصف":"Description",
      "التصنيف":"Catégorie",
      "إرسال للمراجعة":"Soumettre pour validation",
      "حذف":"Supprimer",
      "السلة فارغة":"Le panier est vide",
      "المجموع:":"Total :",

      /* Product translations */
      "زيت":"Huile",
      "احمر جميل":"Belle couleur rouge",
      "سماعات لاسلكية":"Écouteurs sans fil",
      "صوت واضح وتصميم مريح":"Son clair et design confortable",
      "ساعة عصرية":"Montre moderne",
      "ساعة أنيقة للاستعمال اليومي":"Montre élégante pour un usage quotidien",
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
      "إعلانات بمراجعة الإدارة":"Admin-Reviewed Listings",
      "تواصل مباشر":"Direct Contact",
      "منتجات متنوعة":"Various Products",
      "عقارات وسيارات":"Real Estate & Cars",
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
      "الكل":"All",
      "أزياء":"Fashion",
      "إكسسوارات":"Accessories",
      "إلكترونيات":"Electronics",
      "عام":"General",
      "منزل":"Home",
      "أضف للسلة +":"Add to Cart +",
      "متوفر":"Available",
      "سوق مفتوح للجميع":"A Marketplace Open to Everyone",
      "هل تبحث عن شيء آخر؟":"Looking for Something Else?",
      "اكتشف سوق الإعلانات":"Explore Listings",
      "للبائعين وأصحاب المشاريع":"For Sellers & Businesses",
      "حوّل منتجاتك إلى فرص جديدة":"Turn Your Products into New Opportunities",
      "ابدأ البيع مجاناً":"Start Selling for Free",
      "تواصل واضح":"Clear Communication",
      "مراجعة الإعلانات":"Listing Review",
      "سوق قابل للتوسع":"A Scalable Marketplace",
      "من نحن":"About Us",
      "الخصوصية":"Privacy",
      "الشروط":"Terms",
      "اتصل بنا":"Contact",
      "العروض والمكافآت":"Offers & Rewards",
      "تسجيل الدخول":"Log In",
      "إنشاء حساب":"Create Account",
      "البريد الإلكتروني":"Email",
      "كلمة المرور":"Password",
      "دخول":"Log In",
      "الاسم":"Name",
      "الهاتف":"Phone",
      "بائع":"Seller",
      "مشتري":"Buyer",
      "لوحة البائع":"Seller Dashboard",
      "زيارة المتجر":"Visit Store",
      "تسجيل الخروج":"Log Out",
      "منتجاتي":"My Products",
      "إضافة منتج":"Add Product",
      "السعر":"Price",
      "الوصف":"Description",
      "التصنيف":"Category",
      "إرسال للمراجعة":"Submit for Review",
      "حذف":"Delete",
      "السلة فارغة":"Your cart is empty",
      "المجموع:":"Total:",

      /* Product translations */
      "زيت":"Oil",
      "احمر جميل":"Beautiful red color",
      "سماعات لاسلكية":"Wireless Earbuds",
      "صوت واضح وتصميم مريح":"Clear sound and comfortable design",
      "ساعة عصرية":"Modern Watch",
      "ساعة أنيقة للاستعمال اليومي":"Elegant watch for everyday use",
      "حقيبة يومية":"Everyday Bag",
      "حقيبة عملية وخفيفة":"Practical and lightweight bag",
      "مصباح مكتبي":"Desk Lamp",
      "إضاءة مناسبة للمكتب":"Suitable desk lighting"
    }
  };

  let lang = localStorage.getItem(KEY) || "ar";
  const originals = new WeakMap();

  function translate(value) {
    if (!value || lang === "ar") return value;
    const dict = translations[lang] || {};
    if (dict[value]) return dict[value];

    let result = value;
    Object.keys(dict)
      .sort((a, b) => b.length - a.length)
      .forEach(key => {
        result = result.split(key).join(dict[key]);
      });
    return result;
  }

  function walk(node) {
    if (!node) return;

    if (node.nodeType === Node.TEXT_NODE) {
      if (!originals.has(node)) {
        originals.set(node, node.nodeValue);
      }
      const source = originals.get(node);
      if (source && source.trim()) {
        node.nodeValue = translate(source);
      }
      return;
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (["SCRIPT", "STYLE"].includes(node.tagName)) return;

    ["placeholder", "title", "aria-label"].forEach(attr => {
      const key = "attr_" + attr;
      if (node.hasAttribute(attr)) {
        if (!originals.has(node)) originals.set(node, {});
        const saved = originals.get(node);
        if (saved[key] === undefined) {
          saved[key] = node.getAttribute(attr);
        }
        node.setAttribute(attr, translate(saved[key]));
      }
    });

    [...node.childNodes].forEach(walk);
  }

  let applying = false;

  function apply() {
    if (applying) return;
    applying = true;

    lang = localStorage.getItem(KEY) || "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    walk(document.body);

    document.querySelectorAll("#language").forEach(select => {
      select.value = lang;
    });

    applying = false;
  }

  function setLanguage(value) {
    if (!["ar", "fr", "en"].includes(value)) return;
    localStorage.setItem(KEY, value);
    lang = value;
    apply();
  }

  function init() {
    const oldPicker = document.getElementById("borLanguagePicker");
    if (oldPicker) oldPicker.remove();

    document.querySelectorAll("#language").forEach(select => {
      select.value = lang;
      select.addEventListener("change", () => {
        setLanguage(select.value);
      });
    });

    apply();

    const observer = new MutationObserver(records => {
      if (applying) return;
      records.forEach(record => {
        record.addedNodes.forEach(walk);
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.BOR_I18N = {
    apply,
    setLanguage,
    t: translate
  };
})();
