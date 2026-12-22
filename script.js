const ageMemories = [
    {
        age: 1,
        title: "1 Year Old · မျက်လုံးပြူးပြူးလေးနဲ့ စူးစမ်းနေသူ",
        note: "သူ့ဘဘရဲ့ အိပ်ရာပေါ်မှာ ခေါင်းထောင်ပြီး အရာရာကို စူးစမ်းကြည့်နေတဲ့ ချစ်စရာ ၁ နှစ်သားလေးရဲ့ ပထမဆုံး အမှတ်တရပါ။"
    },
    {
        age: 2,
        title: "2 Years Old · ပုဆိုးလေးနဲ့ ",
        note: "ပုဆိုးကြီးနဲ့ ဟန်ပါပါ ရပ်နေတဲ့ ညီလေးရဲ့ အချစ်တော် ၂ နှစ်သားပုံ။"
    },
    {
        age: 3,
        title: "3 Years Old · ဂစ်တာလေးလွယ်ထားတဲ့ Rock Star",
        note: "Studio နောက်ခံလှလှနဲ့ ဖိနပ်လေးပါ ဟန်ပါပါ ဝတ်ပြီး ရှိုးလျှောက်နေတဲ့ ပိစိလေး။"
    },
    {
        age: 4,
        title: "4 Years Old ·  ဂျီကျတာ လျော့လာတဲ့ ခရီးသွားဖော်",
    note: "ဟိုးအရင်က ခရီးသွားရင် တစ်အိမ်လုံး အလုပ်ရှုပ်အောင် ဂျီကျခဲ့တဲ့ ကိုယ်တော်ချောလေး၊ ၄ နှစ်လောက်ကျမှ လမ်းပေါ်မှာ ဒီလို ငြိမ်ငြိမ်လေး ထိုင်ပြီး ခရီးသွားရတာ အဆင်ပြေလာတာ။"
    },
    {
        age: 5,
        title: "5 Years Old · လွတ်လပ်ရေးပြိုင်ပွဲ ချန်ပီယံလေး",
    note: "ရပ်ကွက်ထဲက လွတ်လပ်ရေးနေ့ အိတ်စွပ်ပြေးပြိုင်ပွဲမှာ ခုန်ပေါက်ပြီး အနိုင်ရသွားတဲ့ ၅ နှစ်သား ချန်ပီယံလေး။"
    },
    {
        age: 6,
        title: "6 Years Old · ဘွဲ့ဝတ်စုံလေးနဲ့ ညီလေး",
        note: "အနီရောင် ဝတ်စုံလေးနဲ့ ခန့်ခန့်ညားညား ရပ်နေတဲ့ ၆ နှစ်သားလေး၊ အဲ့တုန်းက သူ့အကို ၂၁ နှစ်က အိမ်မှာ လမ်းပျောက်ကောင်းနေတာ :)"
    },
    {
        age: 7,
        title: "7 Years Old · ဦးထုပ်လေးနဲ့ ချစ်စရာ",
        note: "ဦးထုပ်ပြားလေးဆောင်းပြီး ထိုင်နေတဲ့ ၇ နှစ်သားလေးရဲ့ ချစ်စရာကောင်းလွန်းတဲ့ ဟန်ပန်။ အကိုတေ၊အမတေနဲ့ ပေါတောတောတေစလုပ်တတ်နေပြီ။"
    },
    {
        age: 8,
        title: "8 Years Old · အစ်ကိုနဲ့ အတူတူ",
        note: "အစ်ကို့ကို ဖက်ပြီး Peace ပြနေတဲ့ ၈ နှစ်သားလေး၊ အတူတူ ရှိနေရတဲ့ အချိန်တိုင်းက အဖိုးတန်ပါတယ်။"
    },
    {
        age: 9,
        title: "9 Years Old · ဒီနေ့ ကိုးနှစ်ပြည့် မွေးနေ့ရှင်",
        note: "ဘုရားထဲမှာ အမှတ်တရ ရိုက်ထားတဲ့ပုံလေးနဲ့အတူ အခု ၉ နှစ်ပြည့်သွားပြီဖြစ်တဲ့ ညီလေး ကျန်းမာပျော်ရွှင်ပါစေ။"
    }
];

let selectedAge = 1;

function enterCuteSite() {
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 90,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FF8FAB', '#FFD166', '#8ECAE6', '#A8E6CF']
        });
    }

    const gate = document.getElementById('welcome-gate');
    const main = document.getElementById('cute-main');

    if (gate) {
        gate.style.display = 'none';
    }
    if (main) {
        main.classList.remove('hidden');
    }
}

function showSection(sectionName) {
    // Cover ပွင့်နေသေးရင် အရင်ဖယ်ပေးမည်
    const gate = document.getElementById('welcome-gate');
    const main = document.getElementById('cute-main');
    if (gate) gate.style.display = 'none';
    if (main) main.classList.remove('hidden');

    const homeSec = document.getElementById('section-home');
    const ageSec = document.getElementById('section-age');
    const homeBtn = document.getElementById('nav-home');
    const ageBtn = document.getElementById('nav-age');

    if (sectionName === 'home') {
        homeSec.classList.remove('hidden');
        ageSec.classList.add('hidden');
        homeBtn.classList.add('active-nav');
        ageBtn.classList.remove('active-nav');
    } else {
        homeSec.classList.add('hidden');
        ageSec.classList.remove('hidden');
        ageBtn.classList.add('active-nav');
        homeBtn.classList.remove('active-nav');
        renderAgeButtons();
        selectAge(selectedAge);
    }
}

function renderAgeButtons() {
    const container = document.getElementById('age-buttons');
    if (!container) return;
    container.innerHTML = '';

    for (let age = 1; age <= 9; age++) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = `age-btn-${age}`;
        btn.textContent = `${age} Yr`;
        btn.className = `age-pill py-3 rounded-2xl font-cute font-bold text-sm sm:text-base cursor-pointer ${age === selectedAge ? 'age-pill-active' : ''}`;
        btn.onclick = () => selectAge(age);
        container.appendChild(btn);
    }
}

function setImageWithFallback(imgEl, baseNum) {
    if (!imgEl) return;
    const extensions = ['.jpg', '.jpeg', '.png', '.webp', '.JPG', '.JPEG', '.PNG', '.WEBP'];
    let idx = 0;

    imgEl.onerror = function () {
        idx += 1;
        if (idx < extensions.length) {
            this.src = `${baseNum}${extensions[idx]}`;
        } else {
            this.onerror = null;
            this.src = 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800';
        }
    };

    imgEl.src = `${baseNum}${extensions[0]}`;
}

function selectAge(age) {
    selectedAge = age;
    const item = ageMemories.find(a => a.age === age) || ageMemories[0];

    document.getElementById('age-badge').textContent = `AGE ${item.age}`;
    document.getElementById('age-title').textContent = item.title;
    document.getElementById('age-note').textContent = item.note;
    document.getElementById('age-counter').textContent = `${item.age} / 9`;

    const imgEl = document.getElementById('age-img');
    setImageWithFallback(imgEl, item.age);

    for (let i = 1; i <= 9; i++) {
        const btn = document.getElementById(`age-btn-${i}`);
        if (btn) {
            if (i === age) {
                btn.classList.add('age-pill-active');
            } else {
                btn.classList.remove('age-pill-active');
            }
        }
    }
}

function prevAge() {
    const nextVal = selectedAge > 1 ? selectedAge - 1 : 9;
    selectAge(nextVal);
}

function nextAge() {
    const nextVal = selectedAge < 9 ? selectedAge + 1 : 1;
    selectAge(nextVal);
}

document.addEventListener('DOMContentLoaded', () => {
    renderAgeButtons();
    selectAge(1);
});
