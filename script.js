// داتایێ مینیویێ ب هەرسێ زمانان دگەل ئایکۆنان
const menuData = [
  {
    icon: "🍽️",
    title: { ku: "خواردنی نیوەڕۆ", ar: "غداء", en: "Lunch" },
    items: [
      {
        name: { ku: "برنج و مریشک", ar: "رز ودجاج", en: "Rice and Chicken" },
        price: 7000,
        image: "brnj_mrishk.jpg",
      },
      {
        name: {
          ku: "برنج و قەلیە گۆشت",
          ar: "رز وقاورمة لحم",
          en: "Rice and Meat Qalya",
        },
        price: 8000,
        image: "brnj_qalya.jpg",
      },
      {
        name: { ku: "بریانی", ar: "برياني", en: "Biryani" },
        price: 6000,
        image: "biryani.jpg",
      },
      {
        name: { ku: "مەقلوبە", ar: "مقلوبة", en: "Maqluba" },
        price: 6000,
        image: "maqluba.jpg",
      },
      {
        name: { ku: "کفتە", ar: "كفتة", en: "Kofta" },
        price: 4000,
        image: "kofta.jpg",
      },
      {
        name: { ku: "برنج ساده", ar: "رز سادة", en: "Plain Rice" },
        price: 4000,
        image: "brnj_sada.jpg",
      },
      {
        name: { ku: "ماکە ڕۆنی", ar: "معكرونة", en: "Macaroni" },
        price: 3000,
        image: "makaroni.jpg",
      },
      {
        name: {
          ku: "ساوەر و مریشک",
          ar: "برغل ودجاج",
          en: "Bulgur and Chicken",
        },
        price: 7000,
        image: "sawar_mrishk.jpg",
      },
      {
        name: { ku: "ساوەر ساده", ar: "برغل سادة", en: "Plain Bulgur" },
        price: 4000,
        image: "sawar_sada.jpg",
      },
      {
        name: {
          ku: "شفتە",
          ar: "شفتة (كباب عروك)",
          en: "Meat Patties (Shifta)",
        },
        price: 3000,
        image: "shifta.jpg",
      },
      {
        name: { ku: "قەلیە گۆشت", ar: "قاورمة لحم", en: "Meat Qalya" },
        price: 4000,
        image: "qalya_gosht.jpg",
      },
      {
        name: { ku: "قەلیە مریشک", ar: "قاورمة دجاج", en: "Chicken Qalya" },
        price: 3000,
        image: "qalya_mrishk.jpg",
      },
      {
        name: {
          ku: "پارچە مریشک",
          ar: "قطعة دجاج",
          en: "Roasted Chicken Piece",
        },
        price: 3000,
        image: "parcha_mrishk.jpg",
      },
    ],
  },
  {
    icon: "🍔",
    title: { ku: "فاست فوود", ar: "وجبات سريعة", en: "Fast Food" },
    items: [
      {
        name: { ku: "فلافل", ar: "فلافل", en: "Falafel" },
        price: 750,
        image: "falafel.jpg",
      },
      {
        name: {
          ku: "لەفەی فنگر",
          ar: "لفة فنكر (بطاطا)",
          en: "Fries Sandwich",
        },
        price: 1000,
        image: "lafay_finger.jpg",
      },
      {
        name: {
          ku: "لەفەی باینجان",
          ar: "لفة باذنجان",
          en: "Eggplant Sandwich",
        },
        price: 1000,
        image: "lafay_bainjan.jpg",
      },
      {
        name: { ku: "لەفەی مریشک", ar: "لفة دجاج", en: "Chicken Sandwich" },
        price: 2000,
        image: "lafay_mrishk.jpg",
      },
      {
        name: { ku: "لەفەی گۆشت", ar: "لفة لحم", en: "Meat Sandwich" },
        price: 3000,
        image: "lafay_gosht.jpg",
      },
      {
        name: { ku: "لەفەی جگەر", ar: "لفة معلاك", en: "Liver Sandwich" },
        price: 2000,
        image: "lafay_jgar.jpg",
      },
      {
        name: { ku: "ماعون فنگر", ar: "ماعون فنكر", en: "French Fries Plate" },
        price: 3000,
        image: "mawn_finger.jpg",
      },
      {
        name: { ku: "پیتزا", ar: "بيتزا", en: "Pizza" },
        price: 8000,
        image: "pizza.jpg",
      },
      {
        name: { ku: "لەفەی مشکەل", ar: "لفة مشكل", en: "Mixed Sandwich" },
        price: 2000,
        image: "lafay_mishkal.jpg",
      },
      {
        name: { ku: "برگر", ar: "برگر", en: "Burger" },
        price: 5000,
        image: "burger.jpg",
      },
    ],
  },
  {
    icon: "🍳",
    title: { ku: "خواردنی بەیانیان", ar: "فطور", en: "Breakfast" },
    items: [
      {
        name: { ku: "نیسک", ar: "شوربة عدس", en: "Lentil Soup" },
        price: 2000,
        image: "nisk.jpg",
      },
      {
        name: { ku: "نۆک", ar: "لبلبي", en: "Boiled Chickpeas" },
        price: 2000,
        image: "nok.jpg",
      },
      {
        name: { ku: "هێلکەی کوڵاو", ar: "بيض مسلوق", en: "Boiled Egg" },
        price: 1000,
        image: "helkay_kolaw.jpg",
      },
      {
        name: { ku: "هێلکە و ڕۆن", ar: "بيض مقلي", en: "Fried Egg" },
        price: 1000,
        image: "helka_w_ron.jpg",
      },
      {
        name: { ku: "ماست", ar: "لبن (زبادي)", en: "Yogurt" },
        price: 1500,
        image: "mast.jpg",
      },
      {
        name: { ku: "پەنیر ١ پارچە", ar: "قطعة جبن", en: "Cheese (1 Piece)" },
        price: 500,
        image: "panir_parcha.jpg",
      },
      {
        name: { ku: "تەحین", ar: "راشي (طحينية)", en: "Tahini" },
        price: 1500,
        image: "tahin.jpg",
      },
      {
        name: { ku: "دۆشاو", ar: "دبس", en: "Date Syrup" },
        price: 1500,
        image: "doshaw.jpg",
      },
      {
        name: { ku: "سوپ بۆنەخۆش", ar: "شوربة", en: "Soup" },
        price: 2000,
        image: "soup.jpg",
      },
      {
        name: { ku: "مخلەمە", ar: "مخلمة", en: "Makhlama" },
        price: 1500,
        image: "makhlama.jpg",
      },
    ],
  },
  {
    icon: "☕",
    title: { ku: "خواردنەوەی گەرم", ar: "مشروبات ساخنة", en: "Hot Drinks" },
    items: [
      {
        name: { ku: "چا", ar: "شاي", en: "Tea" },
        price: 500,
        image: "cha.jpg",
      },
      {
        name: { ku: "نسکافە", ar: "نسكافيه", en: "Nescafe" },
        price: 1000,
        image: "nescafe.jpg",
      },
      {
        name: { ku: "کاپوچینۆ", ar: "كابوتشينو", en: "Cappuccino" },
        price: 1000,
        image: "cappuccino.jpg",
      },
      {
        name: { ku: "شیر", ar: "حليب", en: "Milk" },
        price: 1000,
        image: "shir.jpg",
      },
      {
        name: { ku: "قاوەی تورکی", ar: "قهوة تركية", en: "Turkish Coffee" },
        price: 2000,
        image: "qaway_turki.jpg",
      },
      {
        name: { ku: "قاوەی گۆڵد", ar: "قهوة جولد", en: "Gold Coffee" },
        price: 1000,
        image: "qaway_gold.jpg",
      },
      {
        name: {
          ku: "ئێسپریسۆ سینگل",
          ar: "اسبريسو سنجل",
          en: "Espresso Single",
        },
        price: 3000,
        image: "espresso_single.jpg",
      },
      {
        name: { ku: "ئێسپریسۆ دەبڵ", ar: "اسبريسو دبل", en: "Espresso Double" },
        price: 4000,
        image: "espresso_double.jpg",
      },
      {
        name: { ku: "قاوەی چۆکلێت", ar: "قهوة شوكولاتة", en: "Hot Chocolate" },
        price: 2000,
        image: "qaway_chocolat.jpg",
      },
      {
        name: { ku: "قاوەی کەپسول", ar: "قهوة كبسول", en: "Capsule Coffee" },
        price: 3000,
        image: "qaway_kapsul.jpg",
      },
      {
        name: {
          ku: "قاوەی قەزوان",
          ar: "قهوة قزوان (بطم)",
          en: "Kurdish Coffee (Qazwan)",
        },
        price: 3000,
        image: "qaway_qazwan.jpg",
      },
      {
        name: { ku: "قاوەی عەرەبی", ar: "قهوة عربية", en: "Arabic Coffee" },
        price: 2000,
        image: "qaway_arabi.jpg",
      },
      {
        name: { ku: "ئەمریکانۆ", ar: "أمريكانو", en: "Americano" },
        price: 3000,
        image: "americano.jpg",
      },
    ],
  },
  {
    icon: "🍹",
    title: { ku: "خواردنەوەی سارد", ar: "مشروبات باردة", en: "Cold Drinks" },
    items: [
      {
        name: { ku: "شەربەتی پرتەقاڵ", ar: "عصير برتقال", en: "Orange Juice" },
        price: 3000,
        image: "sharbat_prtaqal.jpg",
      },
      {
        name: { ku: "شەربەتی گندۆرە", ar: "عصير بطيخ", en: "Melon Juice" },
        price: 3000,
        image: "sharbat_gndora.jpg",
      },
      {
        name: {
          ku: "شەربەتی فراولە",
          ar: "عصير فراولة",
          en: "Strawberry Juice",
        },
        price: 4000,
        image: "sharbat_frawla.jpg",
      },
      {
        name: {
          ku: "شەربەتی ئەنەناس",
          ar: "عصير أناناس",
          en: "Pineapple Juice",
        },
        price: 4000,
        image: "sharbat_ananas.jpg",
      },
      {
        name: { ku: "شەربەتی مۆز", ar: "عصير موز", en: "Banana Milkshake" },
        price: 3000,
        image: "sharbat_moz.jpg",
      },
      {
        name: { ku: "شەربەتی لیمۆ", ar: "عصير ليمون", en: "Lemonade" },
        price: 4000,
        image: "sharbat_limo.jpg",
      },
      {
        name: { ku: "شەربەتی هەنار", ar: "عصير رمان", en: "Pomegranate Juice" },
        price: 4000,
        image: "sharbat_hanar.jpg",
      },
    ],
  },
];

// کۆمکرنا هەمی خارنان د یەک بەش دا
let allItems = [];
menuData.forEach((category) => {
  allItems = allItems.concat(category.items);
});

// زێدەکرنا بەشێ "هەمووی" بۆ دەستپێکا لیستێ
menuData.unshift({
  icon: "🍽️",
  title: { ku: "هەمووی", ar: "الكل", en: "All" },
  items: allItems,
});

let currentLang = "ku";
let currentCategoryIndex = 0;

function startApp(lang) {
  document.getElementById("language-modal").style.display = "none";
  document.getElementById("main-content").style.display = "block";
  changeLanguage(lang);
}

function changeLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("balsam_lang", lang);

  document.documentElement.lang = lang;
  if (lang === "en") {
    document.documentElement.dir = "ltr";
  } else {
    document.documentElement.dir = "rtl";
  }

  const uiTranslations = {
    ku: {
      restaurantTitle: "چێشتخانەی بەلسەم",
      contactTitle: "پەیوەندی",
      workHours: "🕒 کاتەکانی کارکردن: ٢٤ کاتژمێر کراوەیە",
      openStatus: "🟢 لە ئێستادا چێشتخانەکە کراوەیە",
      addressTitle: "ناونیشان",
      addressText: "📍 هەولێر - شەقامی ٤٠ مەتری (گوڵان) - پشت ژووری بازرگانی",
      searchPlaceholder: "گەڕان بۆ خارنێ...",
    },
    ar: {
      restaurantTitle: "مطعم بلسم",
      contactTitle: "اتصل بنا",
      workHours: "🕒 ساعات العمل: مفتوح ٢٤ ساعة",
      openStatus: "🟢 المطعم مفتوح حالياً",
      addressTitle: "العنوان",
      addressText: "📍 أربيل - شارع ٤٠ متري (كولان) - خلف غرفة التجارة",
      searchPlaceholder: "البحث عن طعام...",
    },
    en: {
      restaurantTitle: "Balsam Restaurant",
      contactTitle: "Contact Us",
      workHours: "🕒 Working Hours: Open 24/7",
      openStatus: "🟢 Currently Open",
      addressTitle: "Address",
      addressText: "📍 Erbil - 40m Street (Gulan) - Behind Chamber of Commerce",
      searchPlaceholder: "Search for food...",
    },
  };

  const t = uiTranslations[lang];

  const titleElement = document.getElementById("restaurant-title");
  if (titleElement) titleElement.textContent = t.restaurantTitle;

  const contactTitle = document.getElementById("contact-title");
  if (contactTitle) contactTitle.textContent = t.contactTitle;

  const workHours = document.getElementById("work-hours");
  if (workHours) workHours.textContent = t.workHours;

  const openStatus = document.getElementById("open-status");
  if (openStatus) openStatus.textContent = t.openStatus;

  const addressTitle = document.getElementById("address-title");
  if (addressTitle) addressTitle.textContent = t.addressTitle;

  const addressText = document.getElementById("address-text");
  if (addressText) addressText.textContent = t.addressText;

  const searchInput = document.getElementById("search-input");
  if (searchInput) searchInput.placeholder = t.searchPlaceholder;

  renderMenu();
}

function renderMenu() {
  const container = document.getElementById("menu-container");

  // دەمێ بەشەک دهێتە گۆهڕین، با سندوقا گەڕیانێ ڤالا ببیتەڤە
  const searchInput = document.getElementById("search-input");
  if (searchInput) searchInput.value = "";

  let savedScrollPosition = 0;
  const existingTabs = document.querySelector(".tabs-container");
  if (existingTabs) {
    savedScrollPosition = existingTabs.scrollLeft;
  }

  container.innerHTML = "";

  const tabsDiv = document.createElement("div");
  tabsDiv.className = "tabs-container";

  const categoriesDiv = document.createElement("div");
  categoriesDiv.className = "categories-container";

  menuData.forEach((category, index) => {
    const tabBtn = document.createElement("button");
    tabBtn.className = `tab-btn ${index === currentCategoryIndex ? "active" : ""}`;
    tabBtn.innerHTML = `${category.icon} ${category.title[currentLang]}`;

    tabBtn.onclick = () => {
      currentCategoryIndex = index;
      renderMenu();
    };
    tabsDiv.appendChild(tabBtn);

    if (index === currentCategoryIndex) {
      const categoryDiv = document.createElement("div");
      categoryDiv.className = "category active";

      const grid = document.createElement("div");
      grid.className = "menu-grid";

      // مە وشەیا itemIndex زێدە کر دا بزانین کارتا چەندێ یە و ئەنیمەیشنێ دروست کەین
      category.items.forEach((item, itemIndex) => {
        const itemDiv = document.createElement("div");
        itemDiv.className = "menu-item";

        // زێدەکرنا درەنگکەفتنا ئەنیمەیشنێ دا کو شەپۆل دروست ببیت
        itemDiv.style.animationDelay = `${itemIndex * 0.05}s`;

        itemDiv.onclick = () => openFoodModal(item);

        if (item.image) {
          const img = document.createElement("img");
          img.src = item.image;
          img.className = "item-image";
          img.alt = item.name[currentLang];
          img.loading = "lazy";
          itemDiv.appendChild(img);
        }

        const infoDiv = document.createElement("div");
        infoDiv.className = "item-info";

        const nameSpan = document.createElement("span");
        nameSpan.className = "item-name";
        nameSpan.textContent = item.name[currentLang];

        const priceSpan = document.createElement("span");
        priceSpan.className = "item-price";
        priceSpan.innerHTML = `${item.price} <span class="iqd">IQD</span>`;

        infoDiv.appendChild(nameSpan);
        infoDiv.appendChild(priceSpan);
        itemDiv.appendChild(infoDiv);

        grid.appendChild(itemDiv);
      });

      categoryDiv.appendChild(grid);
      categoriesDiv.appendChild(categoryDiv);
    }
  });

  container.appendChild(tabsDiv);
  container.appendChild(categoriesDiv);

  tabsDiv.scrollLeft = savedScrollPosition;
}

// فەنکشنییا نوی بۆ گەڕیان د ناڤ خارنان دا
function searchMenu() {
  const query = document.getElementById("search-input").value.toLowerCase();
  const container = document.getElementById("menu-container");

  // ئەگەر سندوقا گەڕیانێ ڤالا بوو، مینیویێ ئاسایی نیشان بدەڤە
  if (query.trim() === "") {
    renderMenu();
    return;
  }

  // لێگەڕیان د ناڤ هەمی خارنان دا کو مە ل ئیندێکسا 0 داناینە
  const allItemsCategory = menuData[0].items;
  const filteredItems = allItemsCategory.filter((item) => {
    return (
      item.name.ku.toLowerCase().includes(query) ||
      item.name.ar.toLowerCase().includes(query) ||
      item.name.en.toLowerCase().includes(query)
    );
  });

  // پاقژکرنا شاشەیێ
  container.innerHTML = "";

  const grid = document.createElement("div");
  grid.className = "menu-grid";

  // ئەگەر چ نەهاتە دیتن
  if (filteredItems.length === 0) {
    const noResultsText =
      currentLang === "ku"
        ? "چ ئەنجام نەهاتنە دیتن"
        : currentLang === "ar"
          ? "لا توجد نتائج"
          : "No results found";
    container.innerHTML = `<p style="text-align:center; color:#777; width:100%; margin-top:20px; font-size:1.2em;">${noResultsText}</p>`;
    return;
  }

  // نیشاندانا خارنێن دیتن
  filteredItems.forEach((item, itemIndex) => {
    const itemDiv = document.createElement("div");
    itemDiv.className = "menu-item";
    itemDiv.style.animationDelay = `${itemIndex * 0.05}s`;
    itemDiv.onclick = () => openFoodModal(item);

    if (item.image) {
      const img = document.createElement("img");
      img.src = item.image;
      img.className = "item-image";
      img.alt = item.name[currentLang];
      img.loading = "lazy";
      itemDiv.appendChild(img);
    }

    const infoDiv = document.createElement("div");
    infoDiv.className = "item-info";

    const nameSpan = document.createElement("span");
    nameSpan.className = "item-name";
    nameSpan.textContent = item.name[currentLang];

    const priceSpan = document.createElement("span");
    priceSpan.className = "item-price";
    priceSpan.innerHTML = `${item.price} <span class="iqd">IQD</span>`;

    infoDiv.appendChild(nameSpan);
    infoDiv.appendChild(priceSpan);
    itemDiv.appendChild(infoDiv);

    grid.appendChild(itemDiv);
  });

  container.appendChild(grid);
}

function openFoodModal(item) {
  const modal = document.getElementById("food-modal");
  const img = document.getElementById("modal-food-image");
  const name = document.getElementById("modal-food-name");
  const price = document.getElementById("modal-food-price");

  if (item.image) {
    img.src = item.image;
    img.style.display = "block";
  } else {
    img.style.display = "none";
  }

  name.textContent = item.name[currentLang];
  price.innerHTML = `${item.price} <span class="iqd">IQD</span>`;

  modal.style.display = "flex";
}

function closeFoodModal() {
  document.getElementById("food-modal").style.display = "none";
}

window.onload = function () {
  const savedLang = localStorage.getItem("balsam_lang");
  if (savedLang) {
    document.getElementById("language-modal").style.display = "none";
    document.getElementById("main-content").style.display = "block";
    changeLanguage(savedLang);
  }
};
