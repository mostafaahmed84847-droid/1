

let currentImages = [];
let currentIndex = 0;
const toggle = document.getElementById("modeToggle");
toggle.onclick = () => {
  document.body.classList.toggle("dark");
  toggle.innerText = document.body.classList.contains("dark")
    ? "Light Mode"
    : "Dark Mode";
};

const projects = [
{
  id: 1,
  title: `Gawfolk 24" inch Gaming Monitor 180Hz FHD Curved`,
  images: [
    "screen1.png",
    "screen11.png",
    "screen12.png"
  ],
  price: 330,
  discount: 9,
  desc: `24-inch curved gaming monitor with 180Hz refresh rate.`
},
  {
    id: 2,
    title: `24.5-inch AOC gaming monitor`,
    images: ["screen2.png" , "screen21.png" , "screen22.png" , "screen23.png"], 
    price: 550,
    desc: "AOC Gaming 25G3ZM/BK - 24.5 240Hz FHD Monitor, 0.5ms MPRT, FreeSync Premium (1920x1080, HDMI 2.0 x 2, DisplayPort 1.2 x 1, Headphone out (3.5mm)) black/red"
  },
  {
    id: 3,
    title: `24-inch GAMEON gaming monitor.`,
    images: ["screen3.png" , "screen31.png" , "screen32.png" , "screen33.png"], 
    price: 420,
    desc: "GAMEON 24” IPS Gaming Monitor – QHD 2K Resolution, 180Hz, 0.5ms Response Time, HDMI 2.1, FreeSync G-Sync, Built-in Speakers, HDR Ready, Console Compatible, GOAE24QHD180IPS - Black"
  },
  {
    id: 4,
    title: `23.8-inch Asus tuf gaming monitor.`,
    images: ["screen4.png" , "screen41.png" , "screen42.png" , "screen43.png"], 
    price: 500,
    desc: "ASUS TUF Gaming VG279Q1R Gaming Monitor – 27 inch Full HD (1920 x 1080), IPS, 144Hz, 1ms MPRT, Extreme Low Motion Blur™, FreeSync™ Premium, Shadow Boost"
  },
  {
    id: 5,
    title: "Geometric and abstract logo",
    images: ["screen5.png" , "screen51.png" , "screen52.png" , "screen53.png"],
    price: 250,
    discount: 20, 
    desc: "22-Inch 75Hz PC Monitor Full HD 1080P Borderless Computer Screen With HDMI & VGA for Home Office & Business Use"
  },
  
];

const grid = document.getElementById("projectsGrid");


projects.forEach(p => {

  const finalPrice = p.discount 
    ? Math.round(p.price - (p.price * p.discount / 100))
    : p.price;

  const div = document.createElement("div");
  div.className = "project fade-in";

  div.innerHTML = `
    <img src="${p.images[0]}" alt="${p.title}">
    <h3>${p.title}</h3>

    <div class="price-box">
      ${p.discount ? `<span class="old-price">$${p.price}</span>` : ""}
      <span class="price">﷼${finalPrice}</span>
      ${p.discount ? `<span class="discount">-${p.discount}%</span>` : ""}
    </div>

    <p>${p.desc}</p>
  `;

  div.onclick = () => openModal(p);

  grid.appendChild(div);
});

function openModal(p) {
  currentImages = p.images;
  currentIndex = 0;

  const phone = "966564889763";
  const email = "Vortexscreen96@gmail.com";
  const message = encodeURIComponent(`Hello! I'm interested to buy the product "${p.title}".`);

  document.getElementById("modalTitle").innerText = p.title;
  document.getElementById("modalImg").src = currentImages[currentIndex];
  document.getElementById("modalDesc").innerText = p.desc;

  document.getElementById("modalWhatsApp").href = `https://wa.me/${phone}?text=${message}`;
  document.getElementById("modalEmail").href = `mailto:${email}?subject=Logo Order: ${p.title}&body=${message}`;

  document.getElementById("modal").classList.remove("hidden");
}
function nextImg(){
  currentIndex++;
  if(currentIndex >= currentImages.length){
    currentIndex = 0;
  }
  document.getElementById("modalImg").src = currentImages[currentIndex];
}

function prevImg(){
  currentIndex--;
  if(currentIndex < 0){
    currentIndex = currentImages.length - 1;
  }
  document.getElementById("modalImg").src = currentImages[currentIndex];
}
function closeModal() {
  document.getElementById("modal").classList.add("hidden");
}


/* ===== LANGUAGE SYSTEM ===== */

let lang = "en";

let userLang = navigator.language || navigator.userLanguage;

if(userLang.startsWith("ar")){
  lang = "ar";
}else{
  lang = "en";
}

const translations = {

  en:{
    title:"Vortex Screen",
    subtitle:"Experience clarity like never before",
    order:"Order a screen",

    about:"About us",
    aboutText:"We provide high-quality screens designed for gaming, work, and everyday use. Our goal is to offer reliable products that combine performance, durability, and modern design. We carefully choose the screens we display to make sure our customers get the best viewing experience. We focus on quality, fair prices, and customer satisfaction. Whether you are upgrading your setup or looking for the right screen for your workspace, we aim to help you find the perfect option.",

    features:"Features",
    fastDelivery:"✔ Fast delivery",
    allRegions:"✔ Delivery to all regions of the KSA",
    cheapDelivery:"✔ Cheap delivery",
    highQuality:"✔ High quality",

    products:"Our product",

    orderTitle:"Order Your screen",
    orderDesc:"Ready to have quality and clarity and low price? Order now."
  },

  ar:{
    title:"فورتكس سكرين",
    subtitle:"استمتع بوضوح لم تجربه من قبل",
    order:"اطلب شاشة",

    about:"من نحن",
    aboutText:"نحن نوفر شاشات عالية الجودة مصممة للألعاب والعمل والاستخدام اليومي. هدفنا تقديم منتجات موثوقة تجمع بين الأداء والمتانة والتصميم الحديث. نختار الشاشات بعناية لضمان حصول عملائنا على أفضل تجربة مشاهدة. نركز على الجودة والأسعار المناسبة ورضا العملاء. سواء كنت تطور إعدادك أو تبحث عن شاشة مناسبة لعملك فنحن نساعدك في العثور على الخيار المثالي.",

    features:"المميزات",
    fastDelivery:"✔ توصيل سريع",
    allRegions:"✔ توصيل لجميع مناطق السعودية",
    cheapDelivery:"✔ توصيل بسعر منخفض",
    highQuality:"✔ جودة عالية",

    products:"منتجاتنا",

    orderTitle:"اطلب شاشتك",
    orderDesc:"هل تريد جودة ووضوح وسعر منخفض؟ اطلب الآن."
  }

};

function applyLanguage(){

  document.querySelectorAll("[data-key]").forEach(el=>{
    const key = el.getAttribute("data-key");

    if(translations[lang][key]){
      el.innerText = translations[lang][key];
    }

  });

  document.body.dir = lang === "ar" ? "rtl" : "ltr";
}

document.getElementById("langToggle").onclick = () => {

  lang = lang === "en" ? "ar" : "en";

  applyLanguage();

};

applyLanguage();