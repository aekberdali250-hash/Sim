
/* BOR SHOP - Arabic / French / English */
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
      "تسوّق المنتجات، اكتشف العقارات والسيارات، وابحث عن الخدمات والفرص. منصة واحدة تجمع البائعين والباحثين بسهولة.":"Achetez des produits, découvrez des biens immobiliers et des voitures, et trouvez des services et des opportunités. Une seule plateforme pour tous.",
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
      "اكتشف المنتجات المعروضة من البائعين على BOR SHOP.":"Découvrez les produits proposés par les vendeurs sur BOR SHOP.",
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
      "تصفح إعلانات العقارات والسيارات والخدمات والوظائف والسياحة، أو أضف طلبك ليشاهده المهتمون.":"Consultez les annonces immobilières, automobiles, de services, d'emploi et de tourisme, ou publiez votre demande.",
      "اكتشف سوق الإعلانات":"Découvrir les annonces",
      "للبائعين وأصحاب المشاريع":"Pour les vendeurs et entrepreneurs",
      "حوّل منتجاتك إلى فرص جديدة":"Transformez vos produits en nouvelles opportunités",
      "أنشئ حساب بائع مجاناً، أرسل منتجاتك، وتابع حالة مراجعتها من لوحة حسابك. لا يظهر الإعلان قبل موافقة الإدارة.":"Créez gratuitement un compte vendeur, soumettez vos produits et suivez leur validation depuis votre tableau de bord. Les annonces sont publiées après approbation.",
      "ابدأ البيع مجاناً":"Commencer à vendre gratuitement",
      "تواصل واضح":"Communication claire",
      "اتفق مع البائع على التسليم والتفاصيل.":"Convenez avec le vendeur des détails et de la livraison.",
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
      "إعلاناتي":"Mes annonces",
      "إضافة منتج":"Ajouter un produit",
      "إضافة إعلان":"Ajouter une annonce",
      "السعر":"Prix",
      "الوصف":"Description",
      "التصنيف":"Catégorie",
      "المدينة":"Ville",
      "التفاصيل":"Détails",
      "إرسال للمراجعة":"Soumettre pour validation",
      "بانتظار المراجعة":"En attente de validation",
      "مرفوض":"Refusé",
      "موافقة":"Approuver",
      "رفض":"Refuser",
      "المستخدمون":"Utilisateurs",
      "الطلبات":"Commandes",
      "حذف":"Supprimer",
      "تأكيد الطلب":"Confirmer la commande",
      "السلة فارغة":"Le panier est vide",
      "المجموع:":"Total :",
      "لا توجد إعلانات.":"Aucune annonce.",
      "لا توجد طلبات":"Aucune commande"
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
      "تسوّق المنتجات، اكتشف العقارات والسيارات، وابحث عن الخدمات والفرص. منصة واحدة تجمع البائعين والباحثين بسهولة.":"Shop for products, explore real estate and cars, and find services and opportunities. One platform connecting sellers and buyers.",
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
      "اكتشف المنتجات المعروضة من البائعين على BOR SHOP.":"Discover products listed by sellers on BOR SHOP.",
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
      "تصفح إعلانات العقارات والسيارات والخدمات والوظائف والسياحة، أو أضف طلبك ليشاهده المهتمون.":"Browse real estate, car, service, job and travel listings, or post your request.",
      "اكتشف سوق الإعلانات":"Explore Listings",
      "للبائعين وأصحاب المشاريع":"For Sellers & Businesses",
      "حوّل منتجاتك إلى فرص جديدة":"Turn Your Products into New Opportunities",
      "أنشئ حساب بائع مجاناً، أرسل منتجاتك، وتابع حالة مراجعتها من لوحة حسابك. لا يظهر الإعلان قبل موافقة الإدارة.":"Create a free seller account, submit your products and track their review in your dashboard. Listings appear after admin approval.",
      "ابدأ البيع مجاناً":"Start Selling for Free",
      "تواصل واضح":"Clear Communication",
      "اتفق مع البائع على التسليم والتفاصيل.":"Agree on delivery and details directly with the seller.",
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
      "إعلاناتي":"My Listings",
      "إضافة منتج":"Add Product",
      "إضافة إعلان":"Add Listing",
      "السعر":"Price",
      "الوصف":"Description",
      "التصنيف":"Category",
      "المدينة":"City",
      "التفاصيل":"Details",
      "إرسال للمراجعة":"Submit for Review",
      "بانتظار المراجعة":"Pending Review",
      "مرفوض":"Rejected",
      "موافقة":"Approve",
      "رفض":"Reject",
      "المستخدمون":"Users",
      "الطلبات":"Orders",
      "حذف":"Delete",
      "تأكيد الطلب":"Confirm Order",
      "السلة فارغة":"Your cart is empty",
      "المجموع:":"Total:",
      "لا توجد إعلانات.":"No listings.",
      "لا توجد طلبات":"No orders"
    }
  };

  let lang = localStorage.getItem(KEY) || "ar";
  const originalText = new WeakMap();
  const originalAttrs = new WeakMap();

  function t(value) {
    if (!value || lang === "ar") return value;
    const dict = translations[lang] || {};
    if (dict[value]) return dict[value];

    let result = value;
    Object.keys(dict).sort((a,b) => b.length-a.length).forEach(key => {
      result = result.split(key).join(dict[key]);
    });
    return result;
  }

  function walk(node) {
    if (!node) return;

    if (node.nodeType === Node.TEXT_NODE) {
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      const source = originalText.get(node);
      if (source && source.trim()) node.nodeValue = t(source);
      return;
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (["SCRIPT","STYLE"].includes(node.tagName)) return;

    if (!originalAttrs.has(node)) originalAttrs.set(node, {});
    const attrs = originalAttrs.get(node);

    ["placeholder","title","aria-label"].forEach(name => {
      const value = node.getAttribute(name);
      if (value !== null) {
        if (!(name in attrs)) attrs[name] = value;
        node.setAttribute(name, t(attrs[name]));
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
    if (!["ar","fr","en"].includes(value)) return;
    localStorage.setItem(KEY, value);
    lang = value;
    apply();
  }

  function init() {
    // Remove the extra selector created by the old translation script.
    const oldPicker = document.getElementById("borLanguagePicker");
    if (oldPicker) oldPicker.remove();

    document.querySelectorAll("#language").forEach(select => {
      select.value = lang;
      select.addEventListener("change", () => setLanguage(select.value));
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
    t
  };
})();
