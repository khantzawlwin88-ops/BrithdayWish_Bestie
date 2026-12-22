const STORAGE_KEY = "tasm_friend_captions_v2";
const WISH_STORAGE_KEY = "tasm_friend_wish_card_v3";

const DEFAULT_WISH_CARD = {
    heading: "Happy Birthday, Brother",
    message:
        "ပျော်ရွှင်ဖွယ် မွေးနေ့လေးဖြစ်ပါစေကွာ။\n\n" +
        "မင်းက ငါ့အတွက်တော့ အကောင်းဆုံးသူငယ်ချင်းထက် အများကြီးပိုတယ်။ ညီအစ်ကိုလိုလည်း မဟုတ်ပေမဲ့ မင်းရဲ့အရာရာကို ငါသိထားသလို၊ ဘယ်သူမှမသိတဲ့ ငါ့ရဲ့လျှို့ဝှက်ချက်ကအစ အိမ်တွင်းရေးအဆုံး၊ အချစ်ရေးပါမကျန် အကုန်သိထားတဲ့ တစ်ဦးတည်းသောသူပဲ။ ၁၁ နှစ်တာ ပေါင်းလာတဲ့အချိန်မှာ ရန်ဖြစ်ဖူးတာ တစ်ခါပဲရှိသေးတာကိုက ငါတို့နှစ်ယောက် ဘယ်လောက်နားလည်မှုရှိလဲဆိုတာ သက်သေပဲ။ ငါတစ်ခုခုပြောတိုင်းလည်း အကုန်လိုက်လျောပေးတတ်တဲ့ မင်းက ငါ့ရဲ့ မရှိမဖြစ် သူစိမ်းနှစ်ယောက်ထဲက တစ်ယောက်ပါ။\n\n" +
        "မွေးနေ့မှာ ဦးလေးအတွက်လည်း အားကိုးရတဲ့ သားတစ်ယောက် အမြဲဖြစ်ပါစေ။ အရင်တုန်းကလို toxic relationship မျိုးတွေနဲ့လည်း နောက်ထပ်ဘယ်တော့မှ မကြုံရပါစေနဲ့တော့။ ကိုယ့်ကိုယ်ကိုယ် တန်ဖိုးထားပြီး၊ ကိုယ်ကလည်း တန်ဖိုးထားရတဲ့ healthy relationship မျိုး မကြာခင် ပိုင်ဆိုင်နိုင်ပါစေ။ ကိုယ့်ကိုယ်ကိုယ် ယုံကြည်ချက်တွေလည်း ခဏခဏ ပျောက်ဆုံးမနေဘဲ၊ သွားချင်တဲ့ပန်းတိုင်ကို တစ်စိုက်မတ်မတ် ဆက်လျှောက်နိုင်ပါစေ။\n\n" +
        "နောက်နှစ်တွေမှာလည်း အတူတူ ရယ်မောပြီး ဖြတ်သန်းကြဦးမယ်။ Happy Birthday, brother!\n\n" +
        "────────────────────\n\n" +
        "Happy birthday, man.\n\n" +
        "To me, you’re more than a best friend. Not quite a brother either—just the one person who knows everything about me, from the secrets nobody else hears to family stuff and love life, just like I know every side of you. Eleven years in and we’ve only fought once, and you still indulge me almost every time I ask. Out of the two irreplaceable strangers in my life, you’re one of them.\n\n" +
        "Wishing you strength to keep being a son Uncle can always lean on. May you never run into toxic relationships like before again—I hope you find a healthy one soon where you value yourself and feel genuinely valued in return. Stop losing faith in yourself so easily, and keep chasing the goals you want with everything you’ve got.\n\n" +
        "Here’s to more years of stories together. Have a good one."
};

const memoryData = {
    snap: {
        label: "Snap",
        items: [
            { imgBase: "1", title: "Snap #1", caption: "အမှတ်တမဲ့ ရိုက်ထားတဲ့ ပုံလေးတစ်ပုံ၊ ပြန်ကြည့်တိုင်း အမှတ်တရ ဖြစ်နေတုန်းပဲ။" },
            { imgBase: "2", title: "Snap #2", caption: "ဒီပုံမြင်တိုင်း အလိုလို ပြုံးမိစေတယ်။" },
            { imgBase: "3", title: "Snap #3", caption: "ကင်မရာထောင်လိုက်တာနဲ့ အဆင်သင့် ရိုက်ဖြစ်တဲ့ ပုံလေး။" },
            { imgBase: "4", title: "Snap #4", caption: "အမြဲတမ်းလိုလို ဟိုဟာဒီဟာ ပြောရင်း ရိုက်ထားတဲ့ပုံ။" },
            { imgBase: "5", title: "Snap #5", caption: "ရိုးရှင်းပေမဲ့ ငါတို့အတွက် တန်ဖိုးရှိတဲ့ နေ့စဉ်ပုံလေး။" }
        ]
    },
    us: {
        label: "Me & You",
        items: [
            { imgBase: "6", title: "Me & You · 01", caption: "ငါ့ရဲ့ လျှို့ဝှက်ချက် အကုန်သိထားတဲ့ တစ်ဦးတည်းသော သူငယ်ချင်းနဲ့။" },
            { imgBase: "7", title: "Me & You · 02", caption: "ငါဘာပြောပြော မငြင်းဘဲ အမြဲလိုက်လျောပေးတတ်တဲ့သူ။" },
            { imgBase: "8", title: "Me & You · 03", caption: "၁၁ နှစ်တာ ကာလအတွင်း ရန်ဖြစ်ဖူးတာ တစ်ခါပဲရှိသေးတယ်။" },
            { imgBase: "9", title: "Me & You · 04", caption: "စိတ်ညစ်စရာရှိတိုင်း ပွင့်ပွင့်လင်းလင်း ရင်ဖွင့်လို့ရတဲ့သူ။" },
            { imgBase: "10", title: "Me & You · 05", caption: "၆ တန်းထဲကနေ ဒီနေ့အထိ မပြောင်းလဲဘဲ ရင်းနှီးနေတုန်း။" }
        ]
    },
    group: {
        label: "Squad",
        items: [
            { imgBase: "11", title: "Squad · 01", caption: "တစ်ဖွဲ့လုံး စုံတိုင်း အမြဲဆူညံပြီး ပျော်နေကြတယ်။" },
            { imgBase: "12", title: "Squad · 02", caption: "ကျောင်းသားဘဝတုန်းက ပျော်စရာ အချိန်လေးတွေ။" },
            { imgBase: "13", title: "Squad · 03", caption: "ဘယ်တော့မှ အဖွဲ့လိုက်ပုံ မမေ့တတ်တဲ့ ငါတို့။" },
            { imgBase: "14", title: "Squad · 04", caption: "နေရာတွေ ပြောင်းသွားပေမဲ့ ဟာသတွေက အတူတူပဲ။" },
            { imgBase: "15", title: "Squad · 05", caption: "နောက်မွေးနေ့တွေ အများကြီးမှာလည်း ဒီလိုပဲ ဆုံကြပါစေ။" }
        ]
    },
    hangout: {
        label: "Hangout",
        items: [
            { imgBase: "16", title: "Hangout · 01", caption: "ပုံမှန် လျှောက်လည်ရာကနေ အကောင်းဆုံး အမှတ်တရ ဖြစ်သွားတဲ့နေ့။" },
            { imgBase: "17", title: "Hangout · 02", caption: "ပြန်ခါနီးအထိ ပုံတွေ အများကြီး ထပ်ရိုက်ခဲ့ကြသေးတယ်။" },
            { imgBase: "18", title: "Hangout · 03", caption: "မုန့်စားလိုက် လျှောက်ကြည့်လိုက်နဲ့ အချိန်ကုန်မှန်းမသိ။" },
            { imgBase: "19", title: "Hangout · 04", caption: "မင်းနဲ့ အတူထွက်ခဲ့တဲ့ နေ့တွေထဲက အကြိုက်ဆုံးတစ်ရက်။" },
            { imgBase: "20", title: "Hangout · 05", caption: "နောက်တစ်ခေါက် Hangout ထပ်ထွက်ကြဦးမယ်။" }
        ]
    },
    firstyear: {
        label: "First Year",
        items: [
            { imgBase: "21", title: "First Year · 01", caption: "First Year စတက်ခါစ အရာရာကို လေ့လာနေတုန်း အချိန်။" },
            { imgBase: "22", title: "First Year · 02", caption: "အတန်းချိန်တွေ၊ Break တွေနဲ့ အတူဖြတ်သန်းခဲ့တဲ့နေ့။" },
            { imgBase: "23", title: "First Year · 03", caption: "ပြန်ကြည့်တော့ ငါတို့ရုပ်တွေ တကယ်နုသေးတာပဲ။" },
            { imgBase: "24", title: "First Year · 04", caption: "ကျောင်းပွဲတွေနဲ့ စကားပြောခဲ့ရတဲ့ First Year အမှတ်တရ။" },
            { imgBase: "25", title: "First Year · 05", caption: "First Year ကနေ ဒီနေ့အထိ အတော်ပြောင်းလဲလာကြပြီ။" }
        ]
    },
    funny: {
        label: "Funny",
        items: [
            { imgBase: "26", title: "တောသားဘဝ · 01", caption: "ဒီပုံမြင်တိုင်း အခုထိ ရယ်နေရတုန်း။" },
            { imgBase: "27", title: "တောသားဘဝ · 02", caption: "ဟိုးတုန်းက ရုပ်နဲ့ အခုရုပ်နဲ့ တကယ်ကွာသွားပြီ။" },
            { imgBase: "28", title: "တောသားဘဝ · 03", caption: "မင်းမွေးနေ့ကျမှ ထုတ်ပြမယ်ဆိုပြီး သိမ်းထားတဲ့ပုံ။" },
            { imgBase: "29", title: "တောသားဘဝ · 04", caption: "တောသားစတိုင်လ် ဖြစ်နေလည်း ငါ့အတွက်တော့ အချစ်ဆုံးသူငယ်ချင်းပဲ။" },
            { imgBase: "30", title: "တောသားဘဝ · 05", caption: "ဒီလိုပုံတွေ မရှိရင် သူငယ်ချင်းဘဝက ပျင်းစရာကောင်းနေမှာ။" }
        ]
    }
};

let currentCategory = "snap";
let currentSlideIndex = 0;
let isPlaying = false;
let customCaptions = loadCustomCaptions();

function loadCustomCaptions() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
        return {};
    }
}

function getItemContent(catKey, idx) {
    const base = memoryData[catKey].items[idx];
    const override = customCaptions[`${catKey}_${idx}`];
    return {
        imgBase: base.imgBase,
        title: override?.title ?? base.title,
        caption: override?.caption ?? base.caption
    };
}

function initAudioSource() {
    const audio = document.getElementById("bg-music");
    if (!audio) return;

    const candidates = ["song.mp3", "song.m4a", "song.wav", "song.ogg"];
    let idx = 0;

    audio.onerror = () => {
        idx += 1;
        if (idx < candidates.length) {
            audio.src = candidates[idx];
            audio.load();
        }
    };

    audio.src = candidates[0];
    audio.load();
}

function enterSiteWithMusic() {
    if (typeof confetti === "function") {
        confetti({
            particleCount: 90,
            spread: 70,
            origin: { y: 0.6 },
            colors: ["#E11D48", "#0EA5E9", "#F8FAFC", "#38BDF8"]
        });
    }

    const audio = document.getElementById("bg-music");
    if (audio) {
        audio.play().then(() => {
            isPlaying = true;
            updateMusicUI();
        }).catch(() => {
            isPlaying = false;
            updateMusicUI();
        });
    }

    const gate = document.getElementById("welcome-gate");
    const main = document.getElementById("main-app");
    if (gate) gate.style.display = "none";
    if (main) main.classList.remove("hidden");
}

function toggleMusic() {
    const audio = document.getElementById("bg-music");
    if (!audio) return;

    if (audio.paused) {
        audio.play().then(() => {
            isPlaying = true;
            updateMusicUI();
        }).catch(() => {
            isPlaying = false;
            updateMusicUI();
        });
    } else {
        audio.pause();
        isPlaying = false;
        updateMusicUI();
    }
}

function updateMusicUI() {
    const icon = document.getElementById("music-icon");
    const label = document.getElementById("music-label");
    if (icon) icon.textContent = isPlaying ? "❚❚" : "♪";
    if (label) label.textContent = isPlaying ? "Playing" : "Music";
}

function showSection(sectionName) {
    const gate = document.getElementById("welcome-gate");
    const main = document.getElementById("main-app");
    if (gate && gate.style.display !== "none") {
        enterSiteWithMusic();
    }
    if (main) main.classList.remove("hidden");

    const homeSec = document.getElementById("section-home");
    const memSec = document.getElementById("section-memory");
    const cardSec = document.getElementById("section-card");
    const homeBtn = document.getElementById("nav-home");
    const memBtn = document.getElementById("nav-memory");
    const cardBtn = document.getElementById("nav-card");

    homeSec.classList.add("hidden");
    memSec.classList.add("hidden");
    cardSec.classList.add("hidden");
    homeBtn.classList.remove("active-nav");
    memBtn.classList.remove("active-nav");
    cardBtn.classList.remove("active-nav");

    if (sectionName === "home") {
        homeSec.classList.remove("hidden");
        homeBtn.classList.add("active-nav");
    } else if (sectionName === "memory") {
        memSec.classList.remove("hidden");
        memBtn.classList.add("active-nav");
        renderCategoryTabs();
        renderSlide();
    } else {
        cardSec.classList.remove("hidden");
        cardBtn.classList.add("active-nav");
        renderWishCard();
    }
}

function renderCategoryTabs() {
    const container = document.getElementById("category-tabs");
    if (!container) return;
    container.innerHTML = "";

    Object.keys(memoryData).forEach((key) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = memoryData[key].label;
        btn.className = `cat-tab py-2.5 px-3 rounded-xl font-display font-bold text-xs sm:text-sm cursor-pointer ${
            key === currentCategory ? "cat-tab-active" : ""
        }`;
        btn.onclick = () => {
            currentCategory = key;
            currentSlideIndex = 0;
            renderCategoryTabs();
            renderSlide();
        };
        container.appendChild(btn);
    });
}

function loadImageFallback(imgEl, baseName) {
    const exts = [".jpg", ".jpeg", ".png", ".webp", ".JPG", ".JPEG", ".PNG"];
    let idx = 0;

    imgEl.onerror = function () {
        idx += 1;
        if (idx < exts.length) {
            this.src = `${baseName}${exts[idx]}`;
        } else {
            this.onerror = null;
            this.src = "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800";
        }
    };

    imgEl.src = `${baseName}${exts[0]}`;
}

function renderSlide() {
    const cat = memoryData[currentCategory];
    const item = getItemContent(currentCategory, currentSlideIndex);

    document.getElementById("category-label").textContent = cat.label;
    document.getElementById("photo-title").textContent = item.title;
    document.getElementById("photo-caption").textContent = item.caption;
    document.getElementById("photo-badge").textContent = `${currentSlideIndex + 1} / ${cat.items.length}`;
    document.getElementById("slide-counter").textContent = `Photo ${currentSlideIndex + 1} of ${cat.items.length}`;

    const titleInput = document.getElementById("edit-title-input");
    const captionInput = document.getElementById("edit-caption-input");
    if (titleInput) titleInput.value = item.title;
    if (captionInput) captionInput.value = item.caption;

    const savedMsg = document.getElementById("edit-saved-msg");
    if (savedMsg) savedMsg.classList.add("hidden");

    const imgEl = document.getElementById("memory-img");
    loadImageFallback(imgEl, item.imgBase);

    const dotsContainer = document.getElementById("photo-dots");
    dotsContainer.innerHTML = "";
    cat.items.forEach((_, idx) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = `h-2.5 rounded-full transition-all cursor-pointer ${
            idx === currentSlideIndex ? "w-7 bg-[#E11D48]" : "w-2.5 bg-white/25"
        }`;
        dot.onclick = () => {
            currentSlideIndex = idx;
            renderSlide();
        };
        dotsContainer.appendChild(dot);
    });
}

function toggleEditBox() {
    const box = document.getElementById("edit-box");
    if (!box) return;
    box.classList.toggle("hidden");
    const item = getItemContent(currentCategory, currentSlideIndex);
    document.getElementById("edit-title-input").value = item.title;
    document.getElementById("edit-caption-input").value = item.caption;
}

function saveCaption() {
    const title = document.getElementById("edit-title-input").value.trim();
    const caption = document.getElementById("edit-caption-input").value.trim();
    const key = `${currentCategory}_${currentSlideIndex}`;
    const base = memoryData[currentCategory].items[currentSlideIndex];

    customCaptions[key] = {
        title: title || base.title,
        caption: caption || base.caption
    };

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(customCaptions));
    } catch {
        // Ignore storage quota errors
    }

    renderSlide();
    const savedMsg = document.getElementById("edit-saved-msg");
    if (savedMsg) savedMsg.classList.remove("hidden");
}

function resetCaption() {
    const key = `${currentCategory}_${currentSlideIndex}`;
    delete customCaptions[key];
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(customCaptions));
    } catch {
        // Ignore storage quota errors
    }
    renderSlide();
}

function prevSlide() {
    const total = memoryData[currentCategory].items.length;
    currentSlideIndex = (currentSlideIndex - 1 + total) % total;
    renderSlide();
}

function nextSlide() {
    const total = memoryData[currentCategory].items.length;
    currentSlideIndex = (currentSlideIndex + 1) % total;
    renderSlide();
}

function loadWishCardData() {
    try {
        const saved = JSON.parse(localStorage.getItem(WISH_STORAGE_KEY) || "null");
        return {
            heading: saved?.heading ?? DEFAULT_WISH_CARD.heading,
            message: saved?.message ?? DEFAULT_WISH_CARD.message
        };
    } catch {
        return DEFAULT_WISH_CARD;
    }
}

function renderWishCard() {
    const data = loadWishCardData();
    const headingEl = document.getElementById("wish-card-heading");
    const msgEl = document.getElementById("wish-card-message");
    const bgImg = document.getElementById("wish-bg-photo");

    if (headingEl) headingEl.textContent = data.heading;
    if (msgEl) msgEl.textContent = data.message;
    if (bgImg && !bgImg.getAttribute("src")) {
        loadImageFallback(bgImg, "13");
    }
}

function openWishCard() {
    renderWishCard();
    document.getElementById("wish-card-closed").classList.add("hidden");
    document.getElementById("wish-card-open").classList.remove("hidden");
}

function closeWishCard() {
    document.getElementById("wish-card-open").classList.add("hidden");
    document.getElementById("wish-card-closed").classList.remove("hidden");
}

function toggleWishEdit() {
    const box = document.getElementById("wish-edit-box");
    if (!box) return;
    box.classList.toggle("hidden");
    const data = loadWishCardData();
    document.getElementById("wish-heading-input").value = data.heading;
    document.getElementById("wish-message-input").value = data.message;
}

function saveWishCard() {
    const heading = document.getElementById("wish-heading-input").value.trim() || DEFAULT_WISH_CARD.heading;
    const message = document.getElementById("wish-message-input").value.trim() || DEFAULT_WISH_CARD.message;

    try {
        localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify({ heading, message }));
    } catch {
        // Ignore storage quota errors
    }

    renderWishCard();
    const savedMsg = document.getElementById("wish-saved-msg");
    if (savedMsg) savedMsg.classList.remove("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
    initAudioSource();
    renderCategoryTabs();
    renderSlide();
    renderWishCard();
});
