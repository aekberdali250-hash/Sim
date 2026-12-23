/* BOR SHOP - Safe multilingual interface
   Arabic / French / English
   Translates fixed interface text only.
   Never translates product, listing or seller data.
*/
(() => {
  "use strict";

  const KEY = "bor_shop_language";
  const LANGS = ["ar", "fr", "en"];

  const dictionary = {
    fr: {
      "الرئيسية": "Accueil",
      "المنتجات": "Produits",
      "العقارات والسيارات": "Immobilier et voitures",
      "حسابي": "Mon compte",
      "السلة": "Panier",
      "الإدارة": "Administration",
      "سوقك في مكان واحد": "Votre marché au même endroit",
      "مرحباً بك في BOR SHOP": "Bienvenue sur BOR SHOP",
      "كل ما تبحث عنه،": "Tout ce que vous cherchez,",
      "في مكان واحد.": "au même endroit.",
      "اكتشف المنتجات": "Découvrir les produits",
      "تصفح كل الإعلانات": "Voir toutes les annonces",
      "التسجيل مجاني": "Inscription gratuite",
      "تسجيل مجاني": "Inscription gratuite",
      "إعلانات بمراجعة الإدارة": "Annonces vérifiées par l’administration",
      "تواصل مباشر": "Contact direct",
      "أقسام السوق": "Catégories du marché",
      "التسوق": "Shopping",
      "منتجات ومتاجر": "Produits et boutiques",
      "العقارات": "Immobilier",
      "بيع وكراء": "Vente et location",
      "السيارات": "Voitures",
      "الخدمات": "Services",
      "اعثر على خدمة": "Trouver un service",
      "الوظائف": "Emplois",
      "فرص وعروض": "Offres et opportunités",
      "كل الإعلانات": "Toutes les annonces",
      "اكتشف المزيد": "Découvrir davantage",
      "تسوّق بثقة": "Achetez en confiance",
      "منتجات مختارة": "Produits sélectionnés",
      "ابحث عن منتج أو تصنيف...": "Rechercher un produit ou une catégorie...",
      "جارٍ تحميل المنتجات...": "Chargement des produits...",
      "سوق مفتوح للجميع": "Un marché ouvert à tous",
      "هل تبحث عن شيء آخر؟": "Vous cherchez autre chose ?",
      "اكتشف سوق الإعلانات": "Découvrir les annonces",
      "سوق الإعلانات": "Marché des annonces",
      "للبائعين وأصحاب المشاريع": "Pour les vendeurs et entrepreneurs",
      "حوّل منتجاتك إلى فرص جديدة": "Transformez vos produits en nouvelles opportunités",
      "ابدأ البيع مجاناً": "Commencer à vendre gratuitement",
      "تواصل واضح": "Communication claire",
      "مراجعة الإعلانات": "Vérification des annonces",
      "تتم مراجعة الإعلانات قبل نشرها.": "Les annonces sont vérifiées avant publication.",
      "سوق قابل للتوسع": "Un marché évolutif",
      "أقسام متعددة ولغات مختلفة.": "Plusieurs catégories et langues.",
      "جميع الحقوق محفوظة.": "Tous droits réservés.",
      "من نحن": "À propos",
      "الخصوصية": "Confidentialité",
      "الشروط": "Conditions",
      "اتصل بنا": "Contactez-nous",
      "أضف إعلاناً مجاناً": "Publier une annonce gratuitement",
      "إعلانات المجتمع": "Annonces de la communauté",
      "تصفح السوق": "Explorer le marché",
      "ابحث عن إعلان أو مدينة...": "Rechercher une annonce ou une ville...",
      "كل التصنيفات": "Toutes les catégories",
      "عرض": "Offre",
      "طلب": "Demande",
      "جارٍ تحميل الإعلانات...": "Chargement des annonces...",
      "تسجيل الدخول": "Connexion",
      "إنشاء حساب": "Créer un compte",
      "البريد الإلكتروني": "Adresse e-mail",
      "كلمة المرور": "Mot de passe",
      "دخول": "Se connecter",
      "الاسم": "Nom",
      "نوع الحساب": "Type de compte",
      "مشتري": "Acheteur",
      "بائع": "Vendeur",
      "الهاتف": "Téléphone",
      "واتساب": "WhatsApp",
      "ليس لديك حساب؟": "Vous n’avez pas de compte ?",
      "لديك حساب؟": "Vous avez déjà un compte ?",
      "سلة المشتريات": "Panier",
      "السلة فارغة": "Le panier est vide",
      "حذف": "Supprimer",
      "المجموع:": "Total :",
      "متابعة الطلب": "Continuer la commande",
      "بيانات التوصيل": "Informations de livraison",
      "الاسم الكامل": "Nom complet",
      "رقم الهاتف": "Numéro de téléphone",
      "العنوان بالتفصيل": "Adresse détaillée",
      "الدولة": "Pays",
      "الدفع": "Paiement",
      "الدفع عند الاستلام": "Paiement à la livraison",
      "تأكيد الطلب": "Confirmer la commande",
      "اسم المنتج": "Nom du produit",
      "الوصف": "Description",
      "التصنيف": "Catégorie",
      "السعر": "Prix",
      "العملة": "Devise",
      "رابط الصورة": "URL de l’image",
      "المخزون": "Stock",
      "إضافة منتج": "Ajouter un produit",
      "إعلاناتي": "Mes annonces",
      "منتجاتي": "Mes produits",
      "الطلبات": "Commandes",
      "إضافة إعلان": "Ajouter une annonce",
      "لوحة البائع": "Tableau de bord vendeur",
      "زيارة المتجر": "Voir la boutique",
      "تسجيل الخروج": "Déconnexion",
      "منتجاتك": "Vos produits",
      "إعلاناتك": "Vos annonces",
      "عناصر بانتظار المراجعة": "Éléments en attente de validation",
      "إضافة منتج جديد": "Ajouter un nouveau produit",
      "إضافة إعلان جديد": "Ajouter une nouvelle annonce",
      "نوع الإعلان": "Type d’annonce",
      "عنوان الإعلان": "Titre de l’annonce",
      "التفاصيل": "Détails",
      "المدينة": "Ville",
      "إرسال الإعلان للمراجعة": "Soumettre l’annonce pour validation",
      "بانتظار المراجعة": "En attente de validation",
      "مقبول / منشور": "Approuvé / publié",
      "مرفوض": "Refusé",
      "جديد": "Nouveau",
      "مؤكد": "Confirmé",
      "تم الشحن": "Expédié",
      "تم التسليم": "Livré",
      "ملغى": "Annulé",
      "لوحة إدارة BOR SHOP": "Administration de BOR SHOP",
      "دخول المدير": "Connexion administrateur",
      "طلبات المنتجات": "Produits à valider",
      "إعلانات السوق": "Annonces du marché",
      "كل المنتجات": "Tous les produits",
      "المستخدمون": "Utilisateurs",
      "موافقة": "Approuver",
      "رفض": "Refuser",
      "حفظ ونشر المنتج": "Enregistrer et publier le produit",
      "المنتجات النشطة": "Produits actifs",
      "بانتظار الموافقة": "En attente d’approbation",
      "بحث": "Rechercher",
      "حفظ": "Enregistrer",
      "تعديل": "Modifier",
      "إلغاء": "Annuler",
      "الكل": "Tout",
      "أضف للسلة +": "Ajouter au panier +",
      "أضف إلى السلة": "Ajouter au panier",
      "العربية": "Arabe", "Français": "Français", "English": "Anglais",
      "السياحة": "Tourisme", "أخرى": "Autres", "بيع / عرض وطلبات": "Offres et demandes",
      "طلب أبحث عنه": "Demande recherchée", "سوق العقارات والسيارات والخدمات": "Marché immobilier, voitures et services",
      "اعرض ما تبيعه أو تؤجره، أو انشر طلباً تبحث من خلاله عما تحتاجه.": "Publiez ce que vous vendez ou louez, ou ce que vous recherchez.",
      "السعر (اختياري)": "Prix (facultatif)", "السعر (اتركه فارغاً عند عدم التحديد)": "Prix (laisser vide si non précisé)",
      "المدينة / الولاية": "Ville / Wilaya", "رابط صورة HTTPS (اختياري)": "Lien image HTTPS (facultatif)",
      "كل إعلان يمر بمراجعة الإدارة قبل ظهوره في السوق.": "Chaque annonce est vérifiée par l’administration avant sa publication.",
      "كل الإعلانات تخضع لمراجعة الإدارة قبل النشر.": "Toutes les annonces sont vérifiées avant publication.",
      "لا توجد إعلانات مطابقة حالياً. كن أول من ينشر إعلاناً.": "Aucune annonce correspondante. Soyez le premier à publier.",
      "إضافة إعلان مجاني": "Publier une annonce gratuitement", "إعلاناتي": "Mes annonces",
      "الطلبات المرتبطة بمنتجاتي": "Commandes liées à mes produits", "القسم": "Catégorie",
      "هاتف التواصل": "Téléphone de contact", "رابط الصورة (اختياري)": "Lien image (facultatif)",
      "إرسال المنتج للمراجعة": "Soumettre le produit pour validation", "إرسال للمراجعة": "Soumettre pour validation",
      "إضافة منتج مباشر": "Ajouter un produit directement", "إدارة المتجر": "Gestion de la boutique",
      "المنتجات التي تنتظر المراجعة": "Produits en attente de validation", "نقاط المستخدمين": "Points des utilisateurs",
      "سبب الرفض (اختياري):": "Motif du refus (facultatif) :", "دون سعر": "Prix non indiqué",
      "لا توجد إعلانات.": "Aucune annonce.", "لا توجد عناصر هنا.": "Aucun élément ici.", "فشل الطلب": "Échec de la commande",
      "تم تحديث الطلب": "Commande mise à jour", "تم نشر الإعلان": "Annonce publiée", "تم نشر المنتج": "Produit publié",
      "تمت الموافقة على المنتج": "Produit approuvé", "تم رفض الإعلان": "Annonce refusée", "تم رفض المنتج": "Produit refusé",
      "تم إرسال الإعلان للمراجعة": "Annonce soumise pour validation", "تم إرسال المنتج للمراجعة": "Produit soumis pour validation",
      "إعادة المحاولة": "Réessayer", "اتصال": "Appeler", "أنت مسجل الدخول": "Vous êtes connecté",
      "عرض: أبيع / أؤجر / أقدم خدمة": "Offre : je vends / loue / propose un service",
      "طلب: أبحث عن / أريد شراء أو كراء": "Demande : je recherche / souhaite acheter ou louer",
      "العودة إلى المتجر": "Retour à la boutique", "زيارة المتجر": "Visiter la boutique"

    },

    en: {
      "الرئيسية": "Home",
      "المنتجات": "Products",
      "العقارات والسيارات": "Real Estate & Cars",
      "حسابي": "My Account",
      "السلة": "Cart",
      "الإدارة": "Admin",
      "سوقك في مكان واحد": "Your marketplace in one place",
      "مرحباً بك في BOR SHOP": "Welcome to BOR SHOP",
      "كل ما تبحث عنه،": "Everything you are looking for,",
      "في مكان واحد.": "in one place.",
      "اكتشف المنتجات": "Explore Products",
      "تصفح كل الإعلانات": "Browse All Listings",
      "التسجيل مجاني": "Free Registration",
      "تسجيل مجاني": "Free Registration",
      "إعلانات بمراجعة الإدارة": "Admin-Reviewed Listings",
      "تواصل مباشر": "Direct Contact",
      "أقسام السوق": "Marketplace Categories",
      "التسوق": "Shopping",
      "منتجات ومتاجر": "Products & Stores",
      "العقارات": "Real Estate",
      "بيع وكراء": "Sale & Rent",
      "السيارات": "Cars",
      "الخدمات": "Services",
      "اعثر على خدمة": "Find a Service",
      "الوظائف": "Jobs",
      "فرص وعروض": "Opportunities & Offers",
      "كل الإعلانات": "All Listings",
      "اكتشف المزيد": "Discover More",
      "تسوّق بثقة": "Shop with Confidence",
      "منتجات مختارة": "Featured Products",
      "ابحث عن منتج أو تصنيف...": "Search products or categories...",
      "جارٍ تحميل المنتجات...": "Loading products...",
      "سوق مفتوح للجميع": "A Marketplace Open to Everyone",
      "هل تبحث عن شيء آخر؟": "Looking for something else?",
      "اكتشف سوق الإعلانات": "Explore Classifieds",
      "سوق الإعلانات": "Classifieds",
      "للبائعين وأصحاب المشاريع": "For Sellers & Businesses",
      "حوّل منتجاتك إلى فرص جديدة": "Turn Your Products into New Opportunities",
      "ابدأ البيع مجاناً": "Start Selling for Free",
      "تواصل واضح": "Clear Communication",
      "مراجعة الإعلانات": "Listing Review",
      "تتم مراجعة الإعلانات قبل نشرها.": "Listings are reviewed before publication.",
      "سوق قابل للتوسع": "A Scalable Marketplace",
      "أقسام متعددة ولغات مختلفة.": "Multiple categories and languages.",
      "جميع الحقوق محفوظة.": "All rights reserved.",
      "من نحن": "About Us",
      "الخصوصية": "Privacy",
      "الشروط": "Terms",
      "اتصل بنا": "Contact Us",
      "أضف إعلاناً مجاناً": "Post a Free Listing",
      "إعلانات المجتمع": "Community Listings",
      "تصفح السوق": "Browse Marketplace",
      "ابحث عن إعلان أو مدينة...": "Search listings or city...",
      "كل التصنيفات": "All Categories",
      "عرض": "Offer",
      "طلب": "Request",
      "جارٍ تحميل الإعلانات...": "Loading listings...",
      "تسجيل الدخول": "Log In",
      "إنشاء حساب": "Create Account",
      "البريد الإلكتروني": "Email",
      "كلمة المرور": "Password",
      "دخول": "Log In",
      "الاسم": "Name",
      "نوع الحساب": "Account Type",
      "مشتري": "Buyer",
      "بائع": "Seller",
      "الهاتف": "Phone",
      "واتساب": "WhatsApp",
      "ليس لديك حساب؟": "Don't have an account?",
      "لديك حساب؟": "Already have an account?",
      "سلة المشتريات": "Shopping Cart",
      "السلة فارغة": "Your cart is empty",
      "حذف": "Remove",
      "المجموع:": "Total:",
      "متابعة الطلب": "Continue to Checkout",
      "بيانات التوصيل": "Delivery Details",
      "الاسم الكامل": "Full Name",
      "رقم الهاتف": "Phone Number",
      "العنوان بالتفصيل": "Full Address",
      "الدولة": "Country",
      "الدفع": "Payment",
      "الدفع عند الاستلام": "Cash on Delivery",
      "تأكيد الطلب": "Confirm Order",
      "اسم المنتج": "Product Name",
      "الوصف": "Description",
      "التصنيف": "Category",
      "السعر": "Price",
      "العملة": "Currency",
      "رابط الصورة": "Image URL",
      "المخزون": "Stock",
      "إضافة منتج": "Add Product",
      "إعلاناتي": "My Listings",
      "منتجاتي": "My Products",
      "الطلبات": "Orders",
      "إضافة إعلان": "Add Listing",
      "لوحة البائع": "Seller Dashboard",
      "زيارة المتجر": "Visit Store",
      "تسجيل الخروج": "Log Out",
      "منتجاتك": "Your Products",
      "إعلاناتك": "Your Listings",
      "عناصر بانتظار المراجعة": "Items Awaiting Review",
      "إضافة منتج جديد": "Add New Product",
      "إضافة إعلان جديد": "Add New Listing",
      "نوع الإعلان": "Listing Type",
      "عنوان الإعلان": "Listing Title",
      "التفاصيل": "Details",
      "المدينة": "City",
      "إرسال الإعلان للمراجعة": "Submit Listing for Review",
      "بانتظار المراجعة": "Pending Review",
      "مقبول / منشور": "Approved / Published",
      "مرفوض": "Rejected",
      "جديد": "New",
      "مؤكد": "Confirmed",
      "تم الشحن": "Shipped",
      "تم التسليم": "Delivered",
      "ملغى": "Cancelled",
      "لوحة إدارة BOR SHOP": "BOR SHOP Admin Dashboard",
      "دخول المدير": "Administrator Login",
      "طلبات المنتجات": "Product Reviews",
      "إعلانات السوق": "Marketplace Listings",
      "كل المنتجات": "All Products",
      "المستخدمون": "Users",
      "موافقة": "Approve",
      "رفض": "Reject",
      "حفظ ونشر المنتج": "Save and Publish Product",
      "المنتجات النشطة": "Active Products",
      "بانتظار الموافقة": "Awaiting Approval",
      "بحث": "Search",
      "حفظ": "Save",
      "تعديل": "Edit",
      "إلغاء": "Cancel",
      "الكل": "All",
      "أضف للسلة +": "Add to Cart +",
      "أضف إلى السلة": "Add to Cart",
      "العربية": "Arabic", "Français": "French", "English": "English",
      "السياحة": "Tourism", "أخرى": "Other", "بيع / عرض وطلبات": "Offers & Requests",
      "طلب أبحث عنه": "Wanted", "سوق العقارات والسيارات والخدمات": "Real Estate, Cars & Services Marketplace",
      "اعرض ما تبيعه أو تؤجره، أو انشر طلباً تبحث من خلاله عما تحتاجه.": "List what you sell or rent, or post what you are looking for.",
      "السعر (اختياري)": "Price (optional)", "السعر (اتركه فارغاً عند عدم التحديد)": "Price (leave blank if not specified)",
      "المدينة / الولاية": "City / Wilaya", "رابط صورة HTTPS (اختياري)": "HTTPS image URL (optional)",
      "كل إعلان يمر بمراجعة الإدارة قبل ظهوره في السوق.": "Every listing is reviewed by the administration before publication.",
      "كل الإعلانات تخضع لمراجعة الإدارة قبل النشر.": "All listings are reviewed before publication.",
      "لا توجد إعلانات مطابقة حالياً. كن أول من ينشر إعلاناً.": "No matching listings yet. Be the first to post one.",
      "إضافة إعلان مجاني": "Post a Free Listing", "الطلبات المرتبطة بمنتجاتي": "Orders for My Products", "القسم": "Category",
      "هاتف التواصل": "Contact Phone", "رابط الصورة (اختياري)": "Image URL (optional)",
      "إرسال المنتج للمراجعة": "Submit Product for Review", "إرسال للمراجعة": "Submit for Review",
      "إضافة منتج مباشر": "Add Product Directly", "إدارة المتجر": "Store Management",
      "المنتجات التي تنتظر المراجعة": "Products Awaiting Review", "نقاط المستخدمين": "User Points",
      "سبب الرفض (اختياري):": "Rejection reason (optional):", "دون سعر": "No price specified",
      "لا توجد إعلانات.": "No listings.", "لا توجد عناصر هنا.": "No items here.", "فشل الطلب": "Order failed",
      "تم تحديث الطلب": "Order updated", "تم نشر الإعلان": "Listing published", "تم نشر المنتج": "Product published",
      "تمت الموافقة على المنتج": "Product approved", "تم رفض الإعلان": "Listing rejected", "تم رفض المنتج": "Product rejected",
      "تم إرسال الإعلان للمراجعة": "Listing submitted for review", "تم إرسال المنتج للمراجعة": "Product submitted for review",
      "إعادة المحاولة": "Retry", "اتصال": "Call", "أنت مسجل الدخول": "You are logged in",
      "عرض: أبيع / أؤجر / أقدم خدمة": "Offer: I sell / rent / provide a service",
      "طلب: أبحث عن / أريد شراء أو كراء": "Wanted: I am looking for / want to buy or rent",
      "العودة إلى المتجر": "Back to Store", "زيارة المتجر": "Visit Store"

    }
  };

  let currentLanguage = "ar";
  const originalTexts = new WeakMap();
  const originalAttributes = new WeakMap();
  const initializedSelects = new WeakSet();

  // Areas containing user or database content are never translated.
  const excluded = [
    "[data-no-translate]",
    '[translate="no"]',
    ".notranslate",
    ".product-card",
    ".product-item",
    ".product",
    ".listing-card",
    ".classified-card",
    ".classified-item",
    ".seller-product",
    ".seller-listing",
    ".order-item",
    ".order-row",
    ".admin-item",
    ".cart-item",
    ".user-content",
    ".dynamic-content"
  ].join(",");

  function getSavedLanguage() {
    try {
      const value =
        localStorage.getItem(KEY) ||
        localStorage.getItem("bor_lang") ||
        "ar";

      return LANGS.includes(value) ? value : "ar";
    } catch (_) {
      return "ar";
    }
  }

  function isExcluded(element) {
    return !!(element && element.closest(excluded));
  }

  function translateText(original) {
    if (currentLanguage === "ar") return original;

    const map = dictionary[currentLanguage] || {};
    const trimmed = original.trim();

    if (!Object.prototype.hasOwnProperty.call(map, trimmed)) {
      return original;
    }

    const start = original.indexOf(trimmed);

    return original.slice(0, start) +
      map[trimmed] +
      original.slice(start + trimmed.length);
  }

  function saveOriginalText(node) {
    if (!originalTexts.has(node)) {
      originalTexts.set(node, node.nodeValue || "");
    }
    return originalTexts.get(node);
  }

  function saveOriginalAttribute(element, name) {
    let values = originalAttributes.get(element);

    if (!values) {
      values = {};
      originalAttributes.set(element, values);
    }

    if (!Object.prototype.hasOwnProperty.call(values, name)) {
      values[name] = element.getAttribute(name);
    }

    return values[name];
  }

  function translateNode(node) {
    if (!node) return;

    if (node.nodeType === Node.TEXT_NODE) {
      const parent = node.parentElement;
      if (!parent || isExcluded(parent)) return;
      if (["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) return;
      const original = saveOriginalText(node);
      if (original.trim()) {
        const translated = translateText(original);
        if (node.nodeValue !== translated) node.nodeValue = translated;
      }
      return;
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const element = node;
    if (["SCRIPT", "STYLE", "NOSCRIPT"].includes(element.tagName)) return;
    if (isExcluded(element)) return;

    ["placeholder", "title", "aria-label"].forEach(attribute => {
      if (!element.hasAttribute(attribute)) return;
      const original = saveOriginalAttribute(element, attribute);
      if (original === null) return;
      const translated = translateText(original);
      if (element.getAttribute(attribute) !== translated) element.setAttribute(attribute, translated);
    });

    // Translate fixed option labels, but never change option values or user-entered data.
    if (element.tagName === "SELECT") {
      Array.from(element.options).forEach(option => {
        if (option.dataset.i18nOriginal === undefined) {
          option.dataset.i18nOriginal = option.textContent;
        }
        const translated = translateText(option.dataset.i18nOriginal);
        if (option.textContent !== translated) option.textContent = translated;
      });
      return;
    }

    if (["INPUT", "TEXTAREA"].includes(element.tagName)) return;
    Array.from(element.childNodes).forEach(translateNode);
  }

  function applyLanguage() {
    if (!document.body) return;

    currentLanguage = getSavedLanguage();

    document.documentElement.lang = currentLanguage;
    document.documentElement.dir =
      currentLanguage === "ar" ? "rtl" : "ltr";

    translateNode(document.body);

    document.querySelectorAll("#language, #borLanguagePicker")
      .forEach(select => {
        select.value = currentLanguage;
      });
  }

  function setLanguage(language) {
    if (!LANGS.includes(language)) return;

    try {
      localStorage.setItem(KEY, language);
      localStorage.setItem("bor_lang", language);
    } catch (_) {}

    currentLanguage = language;
    applyLanguage();

    window.dispatchEvent(
      new CustomEvent("bor-shop-language-changed", {
        detail: { language }
      })
    );
  }

  function initialize() {
    currentLanguage = getSavedLanguage();

    document.querySelectorAll("#language, #borLanguagePicker")
      .forEach(select => {
        if (initializedSelects.has(select)) return;

        initializedSelects.add(select);

        select.addEventListener("change", () => {
          setLanguage(select.value);
        });
      });

    applyLanguage();

    // Observe newly added interface elements only.
    // Do not observe character changes inside dynamic product data.
    const observer = new MutationObserver(records => {
      records.forEach(record => {
        record.addedNodes.forEach(node => {
          if (node.nodeType === Node.ELEMENT_NODE ||
              node.nodeType === Node.TEXT_NODE) {
            translateNode(node);
          }
        });
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: false
    });
  }

  window.BOR_I18N = {
    setLanguage,
    getLanguage: getSavedLanguage,
    apply: applyLanguage,
    supportedLanguages: LANGS
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, {
      once: true
    });
  } else {
    initialize();
  }
})();
