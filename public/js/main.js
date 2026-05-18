(function () {
  "use strict";

  // Clean catalog-style product card SVG (matches LuLu Bahrain reference)
  const PRODUCT_EMOJI = {
    "fries": "🍟", "french fries": "🍟", "milk": "🥛",
    "fresh milk": "🥛", "dates": "🌴", "coffee": "☕",
    "shampoo": "🧴", "pure ghee": "🫙", "atta flour": "🌾",
    "butter": "🧈", "brown bread": "🍞", "greek yogurt": "🥣",
    "pampers diapers": "👶", "dove soap": "🧼",
    "ariel detergent": "🧺", "pantene": "💆", "hand wash": "🧴",
    "basmati rice": "🍚", "chicken": "🍗", "olive oil": "🫒",
    "yoghurt": "🥣", "tomatoes": "🍅", "brown eggs": "🥚",
    "smart tv": "📺", "earbuds": "🎧", "air fryer": "🍳",
    "lulu": "🛒"
  };

  function emojiFor(label) {
    const k = (label || "").toLowerCase().trim();
    return PRODUCT_EMOJI[k] || "🛒";
  }

  function productSVG(label) {
    const e = emojiFor(label);
    const svg =
      `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'>` +
      `<defs>` +
      `<linearGradient id='b' x1='0' y1='0' x2='0' y2='1'>` +
      `<stop offset='0' stop-color='%23ffffff'/>` +
      `<stop offset='1' stop-color='%23fef2f3'/>` +
      `</linearGradient>` +
      `<radialGradient id='g' cx='50%' cy='42%' r='55%'>` +
      `<stop offset='0' stop-color='%23c8121c' stop-opacity='0.14'/>` +
      `<stop offset='1' stop-color='%23c8121c' stop-opacity='0'/>` +
      `</radialGradient>` +
      `</defs>` +
      `<rect width='400' height='300' fill='url(%23b)'/>` +
      `<circle cx='200' cy='130' r='100' fill='url(%23g)'/>` +
      `<text x='200' y='185' text-anchor='middle' font-size='150'>${e}</text>` +
      `</svg>`;
    return "data:image/svg+xml;charset=utf-8," + svg;
  }

  document.querySelectorAll("img[data-label]").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        img.src = productSVG(img.dataset.label);
      },
      { once: true }
    );
  });

  // Countdown — ends at next Sunday 23:59 Oman time (UTC+4)
  function getEndTime() {
    const now = new Date();
    const end = new Date(now);
    end.setDate(end.getDate() + ((7 - end.getDay()) % 7 || 7));
    end.setHours(23, 59, 59, 0);
    return end;
  }

  const endTime = getEndTime();
  const els = {
    days: document.getElementById("cd-days"),
    hrs: document.getElementById("cd-hrs"),
    min: document.getElementById("cd-min"),
    sec: document.getElementById("cd-sec"),
  };

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function tick() {
    const diff = Math.max(0, endTime - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    if (els.days) els.days.textContent = pad(d);
    if (els.hrs) els.hrs.textContent = pad(h);
    if (els.min) els.min.textContent = pad(m);
    if (els.sec) els.sec.textContent = pad(s);
  }
  tick();
  setInterval(tick, 1000);

  // Scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  reveals.forEach((el) => io.observe(el));

  // Header scroll + sticky bar
  const header = document.getElementById("header");
  const stickyBar = document.getElementById("stickyBar");
  let lastY = 0;

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("scrolled", y > 20);
      if (stickyBar) {
        stickyBar.classList.toggle("visible", y > 400 && y > lastY);
        if (y < 200) stickyBar.classList.remove("visible");
      }
      lastY = y;
    },
    { passive: true }
  );

  // Modal
  const modal = document.getElementById("appModal");
  const modalClose = document.getElementById("modalClose");
  const continueWeb = document.getElementById("continueWeb");

  function openModal() {
    if (modal && typeof modal.showModal === "function") modal.showModal();
  }

  function closeModal() {
    if (modal) modal.close();
  }

  const APP_URL = "/downloads/lulu-app.bin";

  function triggerDownload() {
    const a = document.createElement("a");
    a.href = APP_URL;
    a.download = "LuLu-Hypermarket.apk";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  document.querySelectorAll(".product-card, .cat-item, .cat-card, .pill, .locked-card, .saver-card").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      triggerDownload();
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (continueWeb) continueWeb.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // Download CTA (placeholder — replace with real store links)
  const downloadBtn = document.getElementById("downloadBtn");
  if (downloadBtn) {
    downloadBtn.setAttribute("href", APP_URL);
    downloadBtn.setAttribute("download", "LuLu-Hypermarket.apk");
  }

  // SMS forms
  function handleSms(form) {
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      const num = input?.value?.trim();
      if (!num) return;
      alert("Download link sent to " + num + " (demo)");
      if (input) input.value = "";
      closeModal();
    });
  }
  handleSms(document.getElementById("smsForm"));
  handleSms(document.getElementById("modalSmsForm"));

  // ========== i18n — EN / Arabic translations ==========
  const I18N = {
    en: {
      welcome_title: "Welcome to LuLu Oman",
      welcome_sub: "Prices in OMR · Free delivery in Muscat",
      promo_strong: "On Demand",
      promo_text: " · Muscat & Oman · Get in 45–60 mins",
      order_in_app: "Order in App →",
      deliver_to_label: "Deliver to ",
      deliver_to_strong: "Oman",
      get_app: "Get App",
      cat_groceries: "Groceries", cat_fresh: "Fresh Food", cat_cooking: "Cooking",
      cat_beverages: "Beverages", cat_health: "Health", cat_electronics: "Electronics",
      cat_baby: "Baby Care", cat_home: "Home & Living",
      flash_tag: "⚡ Flash Deal · Up to 70% off",
      flash_text: 'App-only prices on <strong>2,500+</strong> items across Oman — ends soon!',
      cd_days: "Days", cd_hrs: "Hrs", cd_min: "Min", cd_sec: "Sec",
      shop_in_app: "Shop in App",
      hero_badge: "🇴🇲 Android Exclusive · Oman · Play Store",
      hero_h1: 'Save up to <em>70% off</em><br />on this week\'s groceries',
      hero_sub: 'Get <strong>extra 12% off</strong> on cards + <strong>free delivery</strong> on your first 3 orders. App-only OMR prices — <strong>Android exclusive</strong>.',
      cta_play: "Get it on Google Play",
      stat1_b: "2M+", stat1_s: "Android installs",
      stat2_b: "4.6 ★", stat2_s: "Play Store rating",
      stat3_b: "45 min", stat3_s: "On Demand",
      stat4_b: "2,500+", stat4_s: "Daily deals",
      stat5_b: "OMR 0", stat5_s: "Free 1st delivery",
      pill_oils: "Oils", pill_beverages: "Beverages", pill_electronics: "Electronics",
      pill_snacks: "Snacks", pill_care: "Personal Care", pill_dairy: "Dairy",
      pill_baby: "Baby Care", pill_home: "Home Care",
      cat_grid_label: "★ Shop by Category",
      cat_grid_h2: "Find what you need, faster",
      cat_top_offers: "Refreshes Everyday",
      cat_fruits: "Fruits & Vegetables",
      cat_cupboard: "Food Cupboard",
      cat_dairy_eggs: "Dairy, Eggs & Cheese",
      cat_water: "Water & Beverages",
      cat_rice: "Rice & Pulses",
      cat_oils_ghee: "Oils, Ghee & More",
      cat_audio: "Audio",
      cat_cleaning_laundry: "Cleaning & Laundry",
      cat_ice_cream: "Ice cream",
      cat_frozen_foods: "Frozen foods",
      cat_ready_to_eat: "Ready to eat",
      cat_cooking_baking: "Cooking and Baking",
      cat_coffee_tea: "Coffee and Tea",
      saver_label: "Save big every day", saver_h2: "LuLu Saver",
      view_all: "View all →", shop_now: "Shop now →",
      saver_off_70: "Up to 70% off", saver_off_60: "Up to 60% off", saver_off_80: "Up to 80% off",
      saver_laundry: "Laundry Essential", saver_beauty: "Beauty & Care",
      saver_kitchen: "Kitchen Appliances", saver_luggage: "Luggage & Travel",
      app_only: "App Only",
      app_banner_h2: 'Unlock <em>extra 12% off</em> with major credit cards',
      app_banner_p: "Exclusive flash deals every hour, free first delivery across Oman, and 1-tap reorder of your favourites.",
      download_app: "Download App",
      products_label: "★ App Exclusive",
      products_h2: "Today's hottest deals",
      open_in_app: "Open in app →",
      locked_label: "🔒 App Exclusive · Locked Deals",
      locked_h2: 'Unlock these <em>grocery deals</em> in the app',
      locked_sub: "5 secret prices · App-only · Available across Muscat, Salalah, Sohar & Nizwa",
      unlock_in_app: "Unlock in App",
      unlock_all: "Install App to Unlock All 5 Deals",
      reviews_label: "Loved by shoppers",
      reviews_h2: "What Oman shoppers say",
      review1_text: '"Saved <strong>OMR 8.450</strong> on my first order. Delivery to Qurum was here in under 45 minutes."',
      review1_author: '<strong>Fatima A.</strong> · Muscat',
      review2_text: '"The 1-tap reorder is a game-changer. My weekly grocery run takes 30 seconds now."',
      review2_author: '<strong>Rahul P.</strong> · Salalah',
      review3_text: '"App-only flash deals are insane. Got 55% off on milk just by checking once a day."',
      review3_author: '<strong>Layla K.</strong> · Nizwa',
      review4_text: '"Better than going to the store. Free delivery on the first three orders is perfect for Sohar."',
      review4_author: '<strong>Omar S.</strong> · Sohar',
      final_tag: "Save more, every order",
      final_h2: 'Your groceries now <em>70% cheaper</em><br />in the LuLu Oman app',
      final_li_1: "Extra 12% off on major credit cards",
      final_li_2: "Free delivery on your first 3 orders",
      final_li_3: "Hourly flash deals up to 70% off",
      final_li_4: "1-tap reorder & live order tracking",
      final_li_5: "Android Pay & cash on delivery in Oman",
      phone_placeholder: "+968 mobile number",
      send_link: "Send link",
      f_about: "About LuLu", f_about_1: "About Us", f_about_2: "News & Events", f_about_3: "LuLu Happiness",
      f_cs: "Customer Service", f_cs_1: "FAQs", f_cs_2: "Feedback", f_cs_3: "Contact Us",
      f_pol: "Policies", f_pol_1: "Terms & Conditions", f_pol_2: "Return Policy", f_pol_3: "Privacy Policy",
      f_get: "Get the Android app",
      f_get_p: "Save 12% extra on every order in Oman.",
      f_play_small: "GET IT ON",
      f_get_btn: "Google Play",
      f_copy: '© LuLu Oman · Prices in <strong>OMR</strong>',
      f_terms: "Terms", f_privacy: "Privacy", f_delivery: "Delivery Locations",
      sticky_strong: "Get 12% extra off in Android app",
      sticky_sub: "Free delivery · Muscat & Oman",
      install: "Install",
      modal_badge: "App Exclusive",
      modal_h3: "Continue in the LuLu Android app",
      modal_p: 'Get <strong>extra 12% off</strong>, free delivery on first 3 orders, and 1-tap reorder — exclusive to Android.',
      modal_li_1: "App-only OMR prices, locked in your cart",
      modal_li_2: "Live tracking from store to door · Muscat",
      modal_li_3: "Hourly flash deals up to 70% off",
      continue_web: "Continue on web instead",
    },
    ar: {
      welcome_title: "أهلاً بك في لولو عُمان",
      welcome_sub: "الأسعار بالريال العُماني · توصيل مجاني في مسقط",
      promo_strong: "خدمة فورية",
      promo_text: " · مسقط وعُمان · استلم خلال 45–60 دقيقة",
      order_in_app: "اطلب من التطبيق ←",
      deliver_to_label: "التوصيل إلى ",
      deliver_to_strong: "عُمان",
      get_app: "حمّل التطبيق",
      cat_groceries: "البقالة", cat_fresh: "الطازج", cat_cooking: "الطبخ",
      cat_beverages: "المشروبات", cat_health: "الصحة", cat_electronics: "الإلكترونيات",
      cat_baby: "العناية بالطفل", cat_home: "المنزل والمعيشة",
      flash_tag: "⚡ عرض خاطف · حتى 70٪ خصم",
      flash_text: 'أسعار حصرية للتطبيق على <strong>+2,500</strong> منتج في عُمان — ينتهي قريباً!',
      cd_days: "أيام", cd_hrs: "ساعة", cd_min: "دقيقة", cd_sec: "ثانية",
      shop_in_app: "تسوّق في التطبيق",
      hero_badge: "🇴🇲 حصري لأندرويد · عُمان · بلاي ستور",
      hero_h1: 'وفّر حتى <em>70٪</em><br />على بقالة هذا الأسبوع',
      hero_sub: 'احصل على <strong>خصم إضافي 12٪</strong> بالبطاقات + <strong>توصيل مجاني</strong> لأول 3 طلبات. أسعار حصرية بالريال العُماني — <strong>حصري لأندرويد</strong>.',
      cta_play: "حمّل من جوجل بلاي",
      stat1_b: "+2م", stat1_s: "تنزيلات أندرويد",
      stat2_b: "4.6 ★", stat2_s: "تقييم بلاي ستور",
      stat3_b: "45 دقيقة", stat3_s: "خدمة فورية",
      stat4_b: "+2,500", stat4_s: "عروض يومية",
      stat5_b: "0 ر.ع", stat5_s: "توصيل مجاني أول مرة",
      pill_oils: "الزيوت", pill_beverages: "المشروبات", pill_electronics: "إلكترونيات",
      pill_snacks: "وجبات خفيفة", pill_care: "العناية الشخصية", pill_dairy: "ألبان",
      pill_baby: "العناية بالطفل", pill_home: "العناية بالمنزل",
      cat_grid_label: "★ تسوّق حسب الفئة",
      cat_grid_h2: "اعثر على ما تحتاج، أسرع",
      cat_top_offers: "العروض اليومية",
      cat_fruits: "الفواكه والخضروات",
      cat_cupboard: "خزانة الطعام",
      cat_dairy_eggs: "الألبان والبيض والجبن",
      cat_water: "المياه والمشروبات",
      cat_rice: "الأرز والبقوليات",
      cat_oils_ghee: "الزيوت والسمن والمزيد",
      cat_audio: "الصوتيات",
      cat_cleaning_laundry: "التنظيف والغسيل",
      cat_ice_cream: "آيس كريم",
      cat_frozen_foods: "مأكولات مجمدة",
      cat_ready_to_eat: "جاهز للأكل",
      cat_cooking_baking: "الطبخ والخبز",
      cat_coffee_tea: "القهوة والشاي",
      saver_label: "وفّر كثيراً كل يوم", saver_h2: "لولو سيفر",
      view_all: "عرض الكل ←", shop_now: "تسوّق الآن ←",
      saver_off_70: "حتى 70٪ خصم", saver_off_60: "حتى 60٪ خصم", saver_off_80: "حتى 80٪ خصم",
      saver_laundry: "أساسيات الغسيل", saver_beauty: "الجمال والعناية",
      saver_kitchen: "أجهزة المطبخ", saver_luggage: "الحقائب والسفر",
      app_only: "حصري للتطبيق",
      app_banner_h2: 'احصل على <em>خصم 12٪ إضافي</em> ببطاقات الائتمان الرئيسية',
      app_banner_p: "عروض خاطفة كل ساعة، توصيل مجاني أول طلب في عُمان، وإعادة طلب بنقرة واحدة.",
      download_app: "حمّل التطبيق",
      products_label: "★ حصري للتطبيق",
      products_h2: "أهم عروض اليوم",
      open_in_app: "افتح في التطبيق ←",
      locked_label: "🔒 حصري للتطبيق · عروض مقفلة",
      locked_h2: 'افتح <em>عروض البقالة</em> هذه في التطبيق',
      locked_sub: "5 أسعار سرية · حصري للتطبيق · متوفر في مسقط، صلالة، صحار، نزوى",
      unlock_in_app: "افتح في التطبيق",
      unlock_all: "ثبّت التطبيق لفتح كل العروض الـ5",
      reviews_label: "محبوب لدى المتسوقين",
      reviews_h2: "ماذا يقول متسوقو عُمان",
      review1_text: '"وفّرت <strong>8.450 ر.ع</strong> في أول طلب. وصل التوصيل لقرم في أقل من 45 دقيقة."',
      review1_author: '<strong>فاطمة أ.</strong> · مسقط',
      review2_text: '"إعادة الطلب بنقرة واحدة شيء يغيّر اللعبة. تسوّق الأسبوع صار 30 ثانية."',
      review2_author: '<strong>راهول ب.</strong> · صلالة',
      review3_text: '"العروض الخاطفة بالتطبيق جنونية. حصلت على خصم 55٪ على الحليب بمتابعة يومية."',
      review3_author: '<strong>ليلى ك.</strong> · نزوى',
      review4_text: '"أفضل من زيارة المتجر. التوصيل المجاني لأول 3 طلبات مثالي لصحار."',
      review4_author: '<strong>عمر س.</strong> · صحار',
      final_tag: "وفّر أكثر، كل طلب",
      final_h2: 'بقالتك الآن <em>أرخص 70٪</em><br />في تطبيق لولو عُمان',
      final_li_1: "خصم إضافي 12٪ ببطاقات الائتمان الرئيسية",
      final_li_2: "توصيل مجاني لأول 3 طلبات",
      final_li_3: "عروض خاطفة كل ساعة حتى 70٪ خصم",
      final_li_4: "إعادة طلب بنقرة وتتبع مباشر للطلب",
      final_li_5: "دفع أندرويد والدفع عند الاستلام في عُمان",
      phone_placeholder: "رقم الجوال +968",
      send_link: "أرسل الرابط",
      f_about: "عن لولو", f_about_1: "من نحن", f_about_2: "الأخبار والفعاليات", f_about_3: "سعادة لولو",
      f_cs: "خدمة العملاء", f_cs_1: "الأسئلة الشائعة", f_cs_2: "اقتراحاتك", f_cs_3: "اتصل بنا",
      f_pol: "السياسات", f_pol_1: "الشروط والأحكام", f_pol_2: "سياسة الإرجاع", f_pol_3: "سياسة الخصوصية",
      f_get: "حمّل تطبيق أندرويد",
      f_get_p: "وفّر 12٪ إضافي على كل طلب في عُمان.",
      f_play_small: "حمّل من",
      f_get_btn: "Google Play",
      f_copy: '© لولو عُمان · الأسعار بـ <strong>الريال العُماني</strong>',
      f_terms: "الشروط", f_privacy: "الخصوصية", f_delivery: "مناطق التوصيل",
      sticky_strong: "خصم 12٪ إضافي في تطبيق أندرويد",
      sticky_sub: "توصيل مجاني · مسقط وعُمان",
      install: "ثبّت",
      modal_badge: "حصري للتطبيق",
      modal_h3: "تابع في تطبيق لولو لأندرويد",
      modal_p: 'احصل على <strong>خصم 12٪ إضافي</strong>، توصيل مجاني لأول 3 طلبات، وإعادة طلب بنقرة واحدة — حصري لأندرويد.',
      modal_li_1: "أسعار حصرية للتطبيق محفوظة في سلتك",
      modal_li_2: "تتبع مباشر من المتجر إلى الباب · مسقط",
      modal_li_3: "عروض خاطفة كل ساعة حتى 70٪ خصم",
      continue_web: "تابع على الويب بدلاً من ذلك",
    },
  };

  function applyLang(lang) {
    const dict = I18N[lang] || I18N.en;
    const rtl = lang === "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    document.body.classList.toggle("rtl", rtl);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) el.placeholder = dict[key];
    });

    document.querySelectorAll(".lang-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.lang === lang);
    });
    try { localStorage.setItem("lulu_lang", lang); } catch (e) {}
  }

  document.querySelectorAll(".lang-pill").forEach((pill) => {
    pill.addEventListener("click", () => applyLang(pill.dataset.lang));
  });

  const savedLang = (() => { try { return localStorage.getItem("lulu_lang"); } catch { return null; } })();
  applyLang(savedLang === "ar" ? "ar" : "en");

  // Auto-show modal after 8s (once)
  const MODAL_KEY = "lulu_oman_modal_shown";
  if (!sessionStorage.getItem(MODAL_KEY)) {
    setTimeout(() => {
      openModal();
      sessionStorage.setItem(MODAL_KEY, "1");
    }, 8000);
  }
})();
