
/* BOR SHOP - Safe Arabic restoration */
(() => {
  "use strict";

  const KEY = "bor_shop_language";

  try {
    localStorage.setItem(KEY, "ar");
  } catch (e) {}

  document.documentElement.lang = "ar";
  document.documentElement.dir = "rtl";

  window.BOR_I18N = {
    apply: function () {
      document.documentElement.lang = "ar";
      document.documentElement.dir = "rtl";
    },
    setLanguage: function () {
      try {
        localStorage.setItem(KEY, "ar");
      } catch (e) {}
      document.documentElement.lang = "ar";
      document.documentElement.dir = "rtl";
    },
    getLanguage: function () {
      return "ar";
    },
    t: function (value) {
      return value;
    }
  };
})();
