
/* BOR SHOP - Multilingual Translation System
   Arabic / French / English
*/
(() => {
  "use strict";

  const KEY = "bor_shop_language";
  const SUPPORTED = ["ar", "fr", "en"];

  const dictionaries = {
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
      "إعلانات بمراجعة الإدارة":"Annonces vérifiées par l'administration",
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
      "أضف إلى السلة":"Ajouter au panier",
      "متوفر":"Disponible",
      "غير متوفر":"Indisponible",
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
      "تعديل":"Modifier",
      "حفظ":"Enregistrer",
      "إلغاء":"Annuler",
      "بحث":"Rechercher",
      "ابحث هنا":"Rechercher ici",
      "السلة فارغة":"Le panier est vide",
      "المجموع:":"Total :",
      "الكمية":"Quantité",
      "الطلبات":"Commandes",
      "طلباتي":"Mes commandes",
      "إعلاناتي":"Mes annonces",
      "إضافة إعلان":"Ajouter une annonce",
      "عنوان الإعلان":"Titre de l'annonce",
      "نوع الإعلان":"Type d'annonce",
      "الحالة":"Statut",
      "قيد المراجعة":"En attente de validation",
      "مقبول":"Approuvé",
      "مرفوض":"Refusé",
      "عقار":"Bien immobilier",
      "سيارة":"Voiture",
      "خدمة":"Service",
      "وظيفة":"Emploi",
      "سياحة":"Tourisme",
      "أخرى":"Autre",
      "للبيع":"À vendre",
      "للإيجار":"À louer",
      "مطلوب":"Recherché",
      "اتصل بالبائع":"Contacter le vendeur",
      "تفاصيل الإعلان":"Détails de l'annonce",
      "المدينة":"Ville",
      "العنوان":"Adresse",
      "السعر قابل للتفاوض":"Prix négociable",
      "جميع الحقوق محفوظة":"Tous droits réservés",
      "لا توجد منتجات":"Aucun produit disponible",
      "لا توجد إعلانات":"Aucune annonce disponible",
      "حدث خطأ":"Une erreur s'est produite",
      "تم بنجاح":"Effectué avec succès",
      "يرجى الانتظار":"Veuillez patienter",
      "التالي":"Suivant",
      "السابق":"Précédent",
      "تأكيد":"Confirmer",
      "نعم":"Oui",
      "لا":"Non",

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
      "الإدارة":"Administration",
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
      "أضف إلى السلة":"Add to Cart",
      "متوفر":"Available",
      "غير متوفر":"Unavailable",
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
      "اتصل بنا":"Contact Us",
      "العروض والمكافآت":"Offers & Rewards",
      "تسجيل الدخول":"Log In",
      "إنشاء حساب":"Create Account",
      "البريد الإلكتروني":"Email Address",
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
      "تعديل":"Edit",
      "حفظ":"Save",
      "إلغاء":"Cancel",
      "بحث":"Search",
      "ابحث هنا":"Search here",
      "السلة فارغة":"Your cart is empty",
      "المجموع:":"Total:",
      "الكمية":"Quantity",
      "الطلبات":"Orders",
      "طلباتي":"My Orders",
      "إعلاناتي":"My Listings",
      "إضافة إعلان":"Add Listing",
      "عنوان الإعلان":"Listing Title",
      "نوع الإعلان":"Listing Type",
      "الحالة":"Status",
      "قيد المراجعة":"Pending Review",
      "مقبول":"Approved",
      "مرفوض":"Rejected",
      "عقار":"Property",
      "سيارة":"Car",
      "خدمة":"Service",
      "وظيفة":"Job",
      "سياحة":"Tourism",
      "أخرى":"Other",
      "للبيع":"For Sale",
      "للإيجار":"For Rent",
      "مطلوب":"Wanted",
      "اتصل بالبائع":"Contact Seller",
      "تفاصيل الإعلان":"Listing Details",
      "المدينة":"City",
      "العنوان":"Address",
      "السعر قابل للتفاوض":"Price Negotiable",
      "جميع الحقوق محفوظة":"All Rights Reserved",
      "لا توجد منتجات":"No products available",
      "لا توجد إعلانات":"No listings available",
      "حدث خطأ":"An error occurred",
      "تم بنجاح":"Successfully completed",
      "يرجى الانتظار":"Please wait",
      "التالي":"Next",
      "السابق":"Previous",
      "تأكيد":"Confirm",
      "نعم":"Yes",
      "لا":"No",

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

  const originals = new WeakMap();
  let lang = "ar";
  let applying = false;
  let observer = null;

  function getLanguage() {
    try {
      const saved = localStorage.getItem(KEY);
      return SUPPORTED.includes(saved) ? saved : "ar";
    } catch (_) {
      return "ar";
    }
  }

  function translate(value) {
    if (typeof value !== "string" || !value || lang === "ar") {
      return value;
    }

    const dict = dictionaries[lang];
    if (!dict) return value;

    const clean = value.trim();
    if (dict[clean]) {
      return value.replace(clean, dict[clean]);
    }

    let result = value;
    const keys = Object.keys(dict).sort(
      (a, b) => b.length - a.length
    );

    for (const key of keys) {
      if (result.includes(key)) {
        result = result.split(key).join(dict[key]);
      }
    }

    return result;
  }

  function saveOriginal(element, key, value) {
    let saved = originals.get(element);

    if (!saved) {
      saved = {};
      originals.set(element, saved);
    }

    if (!(key in saved)) {
      saved[key] = value;
    }

    return saved[key];
  }

  function translateElement(element) {
    if (!element || element.nodeType !== Node.ELEMENT_NODE) return;

    if (["SCRIPT", "STYLE", "NOSCRIPT"].includes(element.tagName)) {
      return;
    }

    const attributes = [
      "placeholder",
      "title",
      "aria-label"
    ];

    attributes.forEach(attr => {
      if (!element.hasAttribute(attr)) return;

      const original = saveOriginal(
        element,
        "attr_" + attr,
        element.getAttribute(attr)
      );

      element.setAttribute(attr, translate(original));
    });

    if (
      element.tagName === "INPUT" &&
      ["button", "submit", "reset"].includes(
        (element.type || "").toLowerCase()
      )
    ) {
      const original = saveOriginal(
        element,
        "input_value",
        element.value
      );

      element.value = translate(original);
    }

    if (element.tagName === "OPTION") {
      const original = saveOriginal(
        element,
        "option_text",
        element.textContent
      );

      element.textContent = translate(original);
    }

    Array.from(element.childNodes).forEach(walk);
  }

  function walk(node) {
    if (!node) return;

    if (node.nodeType === Node.TEXT_NODE) {
      const parent = node.parentElement;

      if (
        parent &&
        ["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)
      ) {
        return;
      }

      const original = saveOriginal(
        node,
        "text",
        node.nodeValue
      );

      if (original && original.trim()) {
        node.nodeValue = translate(original);
      }

      return;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      translateElement(node);
    }
  }

  function apply() {
    if (applying || !document.body) return;

    applying = true;

    try {
      lang = getLanguage();

      document.documentElement.lang = lang;
      document.documentElement.dir =
        lang === "ar" ? "rtl" : "ltr";

      walk(document.body);

      document.querySelectorAll("#language").forEach(select => {
        select.value = lang;
      });

      document.querySelectorAll("[data-language]").forEach(button => {
        button.setAttribute(
          "aria-pressed",
          button.dataset.language === lang ? "true" : "false"
        );
      });
    } finally {
      applying = false;
    }
  }

  function setLanguage(value) {
    if (!SUPPORTED.includes(value)) return;

    try {
      localStorage.setItem(KEY, value);
    } catch (_) {}

    lang = value;
    apply();

    window.dispatchEvent(
      new CustomEvent("bor-shop-language-changed", {
        detail: { language: value }
      })
    );
  }

  function init() {
    lang = getLanguage();

    document.querySelectorAll("#language").forEach(select => {
      select.value = lang;

      select.addEventListener("change", () => {
        setLanguage(select.value);
      });
    });

    document.addEventListener("change", event => {
      if (event.target && event.target.id === "language") {
        setLanguage(event.target.value);
      }
    });

    document.addEventListener("click", event => {
      const button = event.target.closest("[data-language]");
      if (button) {
        setLanguage(button.dataset.language);
      }
    });

    apply();

    if (observer) observer.disconnect();

    observer = new MutationObserver(records => {
      if (applying) return;

      for (const record of records) {
        record.addedNodes.forEach(node => {
          if (node.nodeType === Node.ELEMENT_NODE ||
              node.nodeType === Node.TEXT_NODE) {
            walk(node);
          }
        });
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  window.BOR_I18N = {
    apply,
    setLanguage,
    t: translate,
    getLanguage,
    supportedLanguages: SUPPORTED
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
