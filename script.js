/* ==========================================================================
   India Helping Hands — site script
   GSAP animations · bilingual copy · music · DEMO payment gateway
   ========================================================================== */
"use strict";

/* ------------------------------------------------------------------
   Settings
------------------------------------------------------------------- */
const SETTINGS = {
  song: "assets/DDG_Aadesh_feat__Aditya_Gadhvi.mp3",   // local copy (not uploaded to GitHub)
  youtubeId: "KnKAT44jSLU",                            // same song, used when the mp3 is missing
  goal: 500000,                     // demo fundraising goal (₹)
  storageKey: "ihh-demo-donations",
};

/* ------------------------------------------------------------------
   Copy (English / Hindi)
------------------------------------------------------------------- */
const copy = {
en: {
preSub:"Seva · Shelter · Dignity",preEnter:"Enter with music",
navAbout:"About",navPrograms:"Our seva",navMoments:"Moments",navSadhus:"Sadhus of Girnar",navImpact:"Impact",navVolunteer:"Volunteer",navDonate:"Donate",navCta:"Donate",
heroEyebrow:"A seva initiative from Gujarat, India",heroTitle:"Care for every life, <em>with dignity.</em>",heroText:"Gau seva in a gaushala, a loving home for elders, warm meals for people in need, and humble seva for the sadhus of Girnar — one heart, four paths.",heroPrimary:"Donate now",heroSecondary:"Explore our seva",heroStat1:"paths of seva",heroStat2:"transparent reporting",heroStat3:"days of care, planned",
introEyebrow:"01 — Who we are",introTitle:"Small acts of seva can change a day, and a life. We stand beside those most often overlooked — animals without shelter, elders without family, and people without enough to eat.",introText:"Every programme begins with a plan, a budget and a promise to report honestly. Seva is not charity from above — it is standing shoulder to shoulder.",introLink:"Be part of the seva",quote:"Seva is not only what we give. It is how we choose to stand beside one another.",
focusEyebrow:"02 — Our seva",focusTitle:"Four paths of seva, <em>one shared heart.</em>",focusText:"Each path begins with a plan, a budget and a clear way to show results.",
card1Title:"Gau Seva",card1Text:"A safe shelter for cows and calves: fodder, clean water, shade and regular veterinary care.",card2Title:"Vrudhashram",card2Text:"A dignified home for elders: shelter, nutritious meals, company, medicine and everyday support.",card3Title:"Anna Seva",card3Text:"Hot meals, winter clothing and essentials for people in need — given with respect and without discrimination.",card4Title:"Sadhu Seva",card4Text:"Food, warm blankets in winter and medical help for the sadhus of Girnar — always with consent.",cardGive:"Give to this seva",
momentsEyebrow:"03 — Moments of seva",momentsTitle:"Where seva <em>comes alive.</em>",momentsText:"A glimpse of the places and people our seva is meant for — from the gaushala to the steps of Girnar.",momentsHint:"Scroll to explore",
m1Title:"The gaushala gate",m1Text:"Where every cow is welcomed home.",m2Title:"Bond of care",m2Text:"Gentle hands, fresh fodder, clean water.",m3Title:"Wisdom of years",m3Text:"Every elder deserves company and respect.",m4Title:"One row, one meal",m4Text:"No one is above, no one is below.",m5Title:"Silence of Girnar",m5Text:"Humble seva for those who chose the path of tapasya.",m6Title:"10,000 steps",m6Text:"The sacred climb of Girnar, near Junagadh.",m7Title:"Walking together",m7Text:"No elder should walk alone.",
sadhuEyebrow:"04 — Sadhus of Girnar",sadhuTitle:"Honouring the sadhus of <em>Girnar.</em>",sadhuText:"Girnar, near Junagadh in Gujarat, is a sacred mountain where sadhus have lived and practised for generations. We offer food, warm clothing in winter and help with medical needs — always with consent and respect.",
impactEyebrow:"05 — Your impact",impactTitle:"See what your gift <em>can do.</em>",impactText:"Move the slider to see how a gift could be used across our four paths of seva. These are planning estimates, shown to help you give with clarity.",impactYouGive:"You give",impactCta:"Give this amount",impCow:"days of fodder for a cow",impMeal:"hot meals served",impBlanket:"winter blankets for sadhus",impMed:"days of medicine for an elder",impactNote:"Estimates: ₹60 per cow-day of fodder, ₹40 per meal, ₹350 per blanket, ₹80 per elder-day of medicine.",
goal1:"cows to shelter — year-one goal",goal2:"elders to care for — year-one goal",goal3:"meals to serve — year-one goal",goal4:"sadhus to reach each winter",
beliefEyebrow:"06 — What guides us",beliefTitle:"Trust should be <em>visible.</em>",beliefText:"Trust is built by showing what was done, what it cost and what was learned. Every rupee will be accounted for and every report published.",trustBadge:"of every report, published",principle1Title:"Dignity first",principle1Text:"Respect, safety and consent for every person and animal in our care.",principle2Title:"Clear reporting",principle2Text:"Verified activities and financial information, published regularly.",principle3Title:"Responsible use",principle3Text:"Funds used only for approved charitable purposes.",
volEyebrow:"07 — Join the seva",volTitle:"Give your time, <em>change a life.</em>",volText:"Money helps, but hands help too. Here is the road ahead — and a place for you on it.",
rm1When:"Phase 1",rm1Title:"Trust registration",rm1Text:"Legal setup, bank account and compliance completed first.",rm2When:"Phase 2",rm2Title:"Anna Seva begins",rm2Text:"Weekly meal drives and a winter blanket drive on Girnar.",rm3When:"Phase 3",rm3Title:"Gaushala opens",rm3Text:"Shelter, fodder and a visiting veterinarian for rescued cows.",rm4When:"Phase 4",rm4Title:"Vrudhashram home",rm4Text:"A warm, dignified home for elders without family support.",
volFormTitle:"Become a sevak",volFormSub:"Tell us how you'd like to help. We'll reach out when seva begins.",fName:"Full name",fPhone:"Mobile number",fCity:"City",fEmail:"Email (for receipt)",volSubmit:"Join as volunteer",
volOk:"🙏 Thank you, {name}! You're on the sevak list.",volErrName:"Please enter your name.",volErrPhone:"Please enter a valid 10-digit mobile number.",
supportEyebrow:"08 — Support the seva",supportTitle:"Every gift is <em>a blessing.</em>",supportText:"Choose an amount and a cause. Pay by UPI, card or net banking — it takes less than a minute.",raisedLabel:"Raised in demo mode",raisedDonors:"donations",raisedGoal:"Goal ₹5,00,000",
demoTag:"Demo mode · no real money is charged",panelTitle:"Choose your gift",quickDonate:"Donate ₹{a}",netbanking:"Net banking",
contactTitle:"Let's build something <em>meaningful.</em>",contactButton:"Contact us",
footerText:"Seva for cows, elders, people in need and the sadhus of Girnar.",footerExplore:"Explore",footerInvolved:"Get involved",footerContact:"Contact",footerLocation:"Junagadh, Gujarat, India",footerLegal:"Demo website · Payments are simulated · Photos: supplied &amp; Wikimedia Commons (demo use)",
coTitle:"Make a donation",coStep1:"Details",coStep2:"Payment",coStep3:"Done",coAmount:"Amount",coCustom:"Or enter any amount",coCause:"Cause",causeAny:"Where it's needed most",coNext:"Continue to pay ₹{a}",coEdit:"Edit",tabCard:"Card",
qrNote:"Demo QR · scanning pays nothing",upiEnter:"Enter your UPI ID",cardNum:"Card number",cardExp:"Expiry (MM/YY)",cardName:"Name on card",cardHint:"Test cards: 4111 1111 1111 1111 (success) · 4000 0000 0000 0002 (declined)",
coPay:"Pay ₹{a}",secureNote:"256-bit secure · simulated gateway · nothing is charged",otpTitle:"Enter the 6-digit OTP sent to your mobile",otpHint:"Demo OTP: 123456",otpVerify:"Verify & pay",printReceipt:"Download receipt",coDone:"Done",
errAmount:"Please choose an amount between ₹1 and ₹10,00,000.",errName:"Please enter your full name.",errPhone:"Please enter a valid 10-digit mobile number.",errEmail:"Please enter a valid email address.",errUpi:"Please enter a valid UPI ID, e.g. name@okaxis.",errCard:"Please check your card number.",errExp:"Please enter a valid future expiry date.",errCvv:"Please enter a valid CVV.",errCardName:"Please enter the name on the card.",errBank:"Please choose your bank.",errOtp:"Incorrect OTP. Use 123456 in demo mode.",
pConnect:"Connecting to secure gateway…",pBank:"Contacting your bank…",pUpi:"Approve the request in your UPI app…",pUpiAuto:"Waiting for approval (demo auto-approves)…",pRedirect:"Redirecting to {bank} net banking…",pAuth:"Authorising payment…",pConfirm:"Confirming your donation…",
okTitle:"Thank you, {name}!",okText:"Your demo donation of ₹{a} ({cause}) was successful.",failTitle:"Payment failed",failText:"The demo bank declined this payment. No money was charged — please try another method.",tryAgain:"Try again",
rTxn:"Transaction ID",rDate:"Date",rAmount:"Amount",rCause:"Cause",rMethod:"Method",rDonor:"Donor",rStatus:"Status",rStatusVal:"Success (demo)",
toastThanks:"🙏 Dhanyavaad! Demo donation recorded.",justNow:"just now",minAgo:"{n} min ago",hrAgo:"{n} hr ago",dayAgo:"{n} d ago",
musicPlaying:"Playing",musicPaused:"Paused",musicTap:"Tap to play",musicFail:"Song unavailable",musicPlay:"Play devotional song",musicPause:"Pause devotional song"
},
hi: {
preSub:"सेवा · आश्रय · गरिमा",preEnter:"संगीत के साथ प्रवेश करें",
navAbout:"हमारे बारे में",navPrograms:"हमारी सेवा",navMoments:"झलकियाँ",navSadhus:"गिरनार के साधु",navImpact:"प्रभाव",navVolunteer:"स्वयंसेवक",navDonate:"दान करें",navCta:"दान करें",
heroEyebrow:"गुजरात, भारत से एक सेवा पहल",heroTitle:"हर जीवन की सेवा, <em>गरिमा के साथ।</em>",heroText:"गौशाला में गौ-सेवा, बुजुर्गों के लिए स्नेह भरा घर, ज़रूरतमंदों के लिए गरम भोजन और गिरनार के साधुओं की विनम्र सेवा — एक हृदय, चार मार्ग।",heroPrimary:"अभी दान करें",heroSecondary:"हमारी सेवा देखें",heroStat1:"सेवा के मार्ग",heroStat2:"पारदर्शी रिपोर्टिंग",heroStat3:"दिन की सेवा, योजनाबद्ध",
introEyebrow:"01 — हम कौन हैं",introTitle:"सेवा के छोटे कार्य एक दिन और एक जीवन बदल सकते हैं। हम उनके साथ खड़े हैं जिन्हें अक्सर अनदेखा किया जाता है — बेसहारा गौवंश, परिवार से वंचित बुजुर्ग और भूखे लोग।",introText:"हर कार्यक्रम योजना, बजट और ईमानदार रिपोर्टिंग के वादे से शुरू होता है। सेवा ऊपर से दी गई दया नहीं — कंधे से कंधा मिलाकर खड़े होना है।",introLink:"सेवा में जुड़ें",quote:"सेवा सिर्फ़ देना नहीं है। यह तय करना है कि हम एक-दूसरे के साथ कैसे खड़े होते हैं।",
focusEyebrow:"02 — हमारी सेवा",focusTitle:"सेवा के चार मार्ग, <em>एक ही भावना।</em>",focusText:"हर मार्ग योजना, बजट और परिणाम दिखाने के स्पष्ट तरीके से शुरू होता है।",
card1Title:"गौ सेवा",card1Text:"गायों और बछड़ों के लिए सुरक्षित आश्रय: चारा, स्वच्छ पानी, छाया और नियमित पशु-चिकित्सा।",card2Title:"वृद्धाश्रम",card2Text:"बुजुर्गों के लिए सम्मानजनक घर: आश्रय, पौष्टिक भोजन, साथ, दवाइयाँ और रोज़ की सहायता।",card3Title:"अन्न सेवा",card3Text:"ज़रूरतमंदों के लिए गरम भोजन, सर्दियों के कपड़े और आवश्यक सामग्री — सम्मान के साथ, बिना भेदभाव।",card4Title:"साधु सेवा",card4Text:"गिरनार के साधुओं के लिए भोजन, सर्दियों में कंबल और चिकित्सा सहायता — हमेशा सहमति से।",cardGive:"इस सेवा में दें",
momentsEyebrow:"03 — सेवा की झलकियाँ",momentsTitle:"जहाँ सेवा <em>जीवंत होती है।</em>",momentsText:"उन स्थानों और लोगों की एक झलक जिनके लिए हमारी सेवा है — गौशाला से गिरनार की सीढ़ियों तक।",momentsHint:"देखने के लिए स्क्रॉल करें",
m1Title:"गौशाला का द्वार",m1Text:"जहाँ हर गाय का घर में स्वागत है।",m2Title:"स्नेह का बंधन",m2Text:"कोमल हाथ, ताज़ा चारा, स्वच्छ पानी।",m3Title:"वर्षों का ज्ञान",m3Text:"हर बुजुर्ग साथ और सम्मान का हकदार है।",m4Title:"एक पंक्ति, एक भोजन",m4Text:"न कोई ऊपर, न कोई नीचे।",m5Title:"गिरनार की शांति",m5Text:"तपस्या का मार्ग चुनने वालों की विनम्र सेवा।",m6Title:"10,000 सीढ़ियाँ",m6Text:"जूनागढ़ के पास गिरनार की पवित्र चढ़ाई।",m7Title:"साथ-साथ चलें",m7Text:"कोई बुजुर्ग अकेला न चले।",
sadhuEyebrow:"04 — गिरनार के साधु",sadhuTitle:"गिरनार के <em>साधुओं का सम्मान।</em>",sadhuText:"गुजरात के जूनागढ़ के पास गिरनार एक पवित्र पर्वत है, जहाँ पीढ़ियों से साधु रहते और साधना करते आए हैं। हम भोजन, सर्दियों में गरम कपड़े और चिकित्सा सहायता देते हैं — हमेशा सहमति और सम्मान के साथ।",
impactEyebrow:"05 — आपका प्रभाव",impactTitle:"देखिए आपका दान <em>क्या कर सकता है।</em>",impactText:"स्लाइडर खिसकाकर देखें कि आपका दान हमारे चार सेवा मार्गों में कैसे काम आ सकता है। ये योजना के अनुमान हैं।",impactYouGive:"आपका दान",impactCta:"यह राशि दान करें",impCow:"दिन एक गाय का चारा",impMeal:"गरम भोजन",impBlanket:"साधुओं के लिए कंबल",impMed:"दिन एक बुजुर्ग की दवा",impactNote:"अनुमान: ₹60 प्रति गाय-दिन चारा, ₹40 प्रति भोजन, ₹350 प्रति कंबल, ₹80 प्रति बुजुर्ग-दिन दवा।",
goal1:"गायों को आश्रय — पहले वर्ष का लक्ष्य",goal2:"बुजुर्गों की देखभाल — पहले वर्ष का लक्ष्य",goal3:"भोजन परोसना — पहले वर्ष का लक्ष्य",goal4:"हर सर्दी में साधुओं तक पहुँच",
beliefEyebrow:"06 — हमारी प्रेरणा",beliefTitle:"भरोसा <em>दिखाई देना चाहिए।</em>",beliefText:"भरोसा तब बनता है जब बताया जाए कि क्या किया गया, कितना खर्च हुआ और क्या सीखा। हर रुपये का हिसाब और हर रिपोर्ट प्रकाशित होगी।",trustBadge:"हर रिपोर्ट प्रकाशित",principle1Title:"गरिमा सबसे पहले",principle1Text:"हमारी देखभाल में हर व्यक्ति और पशु के लिए सम्मान, सुरक्षा और सहमति।",principle2Title:"स्पष्ट रिपोर्टिंग",principle2Text:"सत्यापित गतिविधियाँ और वित्तीय जानकारी, नियमित रूप से प्रकाशित।",principle3Title:"जिम्मेदार उपयोग",principle3Text:"धन का उपयोग केवल स्वीकृत परोपकारी उद्देश्यों के लिए।",
volEyebrow:"07 — सेवा में जुड़ें",volTitle:"अपना समय दें, <em>जीवन बदलें।</em>",volText:"धन मदद करता है, पर हाथ भी। यह रहा आगे का रास्ता — और उसमें आपकी जगह।",
rm1When:"चरण 1",rm1Title:"ट्रस्ट पंजीकरण",rm1Text:"पहले कानूनी व्यवस्था, बैंक खाता और अनुपालन पूरा होगा।",rm2When:"चरण 2",rm2Title:"अन्न सेवा की शुरुआत",rm2Text:"साप्ताहिक भोजन वितरण और गिरनार पर सर्दियों में कंबल वितरण।",rm3When:"चरण 3",rm3Title:"गौशाला का शुभारंभ",rm3Text:"बचाई गई गायों के लिए आश्रय, चारा और पशु-चिकित्सक।",rm4When:"चरण 4",rm4Title:"वृद्धाश्रम",rm4Text:"परिवार के सहारे से वंचित बुजुर्गों के लिए एक स्नेह भरा घर।",
volFormTitle:"सेवक बनें",volFormSub:"बताइए आप कैसे मदद करना चाहेंगे। सेवा शुरू होने पर हम संपर्क करेंगे।",fName:"पूरा नाम",fPhone:"मोबाइल नंबर",fCity:"शहर",fEmail:"ईमेल (रसीद के लिए)",volSubmit:"स्वयंसेवक बनें",
volOk:"🙏 धन्यवाद, {name}! आप सेवक सूची में जुड़ गए हैं।",volErrName:"कृपया अपना नाम लिखें।",volErrPhone:"कृपया सही 10 अंकों का मोबाइल नंबर लिखें।",
supportEyebrow:"08 — सेवा में सहयोग",supportTitle:"हर दान <em>एक आशीर्वाद है।</em>",supportText:"राशि और सेवा चुनें। UPI, कार्ड या नेट बैंकिंग से भुगतान करें — एक मिनट से भी कम समय में।",raisedLabel:"डेमो में एकत्रित",raisedDonors:"दान",raisedGoal:"लक्ष्य ₹5,00,000",
demoTag:"डेमो मोड · कोई असली राशि नहीं कटती",panelTitle:"अपना दान चुनें",quickDonate:"₹{a} दान करें",netbanking:"नेट बैंकिंग",
contactTitle:"आइए, कुछ <em>सार्थक बनाएँ।</em>",contactButton:"संपर्क करें",
footerText:"गौ, बुजुर्ग, ज़रूरतमंद लोग और गिरनार के साधुओं की सेवा।",footerExplore:"देखें",footerInvolved:"जुड़ें",footerContact:"संपर्क",footerLocation:"जूनागढ़, गुजरात, भारत",footerLegal:"डेमो वेबसाइट · भुगतान सिमुलेटेड हैं · फोटो: प्रदत्त व विकिमीडिया कॉमन्स (डेमो उपयोग)",
coTitle:"दान करें",coStep1:"विवरण",coStep2:"भुगतान",coStep3:"पूर्ण",coAmount:"राशि",coCustom:"या कोई भी राशि लिखें",coCause:"सेवा",causeAny:"जहाँ सबसे ज़्यादा ज़रूरत हो",coNext:"₹{a} भुगतान के लिए आगे बढ़ें",coEdit:"बदलें",tabCard:"कार्ड",
qrNote:"डेमो QR · स्कैन करने से भुगतान नहीं होता",upiEnter:"अपनी UPI ID लिखें",cardNum:"कार्ड नंबर",cardExp:"समाप्ति (MM/YY)",cardName:"कार्ड पर नाम",cardHint:"टेस्ट कार्ड: 4111 1111 1111 1111 (सफल) · 4000 0000 0000 0002 (अस्वीकृत)",
coPay:"₹{a} भुगतान करें",secureNote:"256-बिट सुरक्षित · सिमुलेटेड गेटवे · कोई राशि नहीं कटती",otpTitle:"अपने मोबाइल पर भेजा गया 6 अंकों का OTP लिखें",otpHint:"डेमो OTP: 123456",otpVerify:"सत्यापित करें और भुगतान करें",printReceipt:"रसीद डाउनलोड करें",coDone:"पूर्ण",
errAmount:"कृपया ₹1 से ₹10,00,000 के बीच राशि चुनें।",errName:"कृपया अपना पूरा नाम लिखें।",errPhone:"कृपया सही 10 अंकों का मोबाइल नंबर लिखें।",errEmail:"कृपया सही ईमेल लिखें।",errUpi:"कृपया सही UPI ID लिखें, जैसे name@okaxis।",errCard:"कृपया कार्ड नंबर जाँचें।",errExp:"कृपया भविष्य की सही समाप्ति तिथि लिखें।",errCvv:"कृपया सही CVV लिखें।",errCardName:"कृपया कार्ड पर लिखा नाम लिखें।",errBank:"कृपया अपना बैंक चुनें।",errOtp:"गलत OTP। डेमो में 123456 लिखें।",
pConnect:"सुरक्षित गेटवे से जुड़ रहे हैं…",pBank:"आपके बैंक से संपर्क हो रहा है…",pUpi:"अपने UPI ऐप में अनुरोध स्वीकार करें…",pUpiAuto:"स्वीकृति की प्रतीक्षा (डेमो में स्वतः स्वीकृत)…",pRedirect:"{bank} नेट बैंकिंग पर ले जा रहे हैं…",pAuth:"भुगतान अधिकृत हो रहा है…",pConfirm:"आपका दान पुष्टि हो रहा है…",
okTitle:"धन्यवाद, {name}!",okText:"आपका ₹{a} का डेमो दान ({cause}) सफल रहा।",failTitle:"भुगतान असफल",failText:"डेमो बैंक ने यह भुगतान अस्वीकार कर दिया। कोई राशि नहीं कटी — कृपया दूसरा तरीका आज़माएँ।",tryAgain:"फिर से कोशिश करें",
rTxn:"ट्रांज़ैक्शन ID",rDate:"तारीख",rAmount:"राशि",rCause:"सेवा",rMethod:"तरीका",rDonor:"दाता",rStatus:"स्थिति",rStatusVal:"सफल (डेमो)",
toastThanks:"🙏 धन्यवाद! डेमो दान दर्ज हुआ।",justNow:"अभी",minAgo:"{n} मिनट पहले",hrAgo:"{n} घंटे पहले",dayAgo:"{n} दिन पहले",
musicPlaying:"चल रहा है",musicPaused:"रुका हुआ",musicTap:"चलाने के लिए टैप करें",musicFail:"गीत उपलब्ध नहीं",musicPlay:"भक्ति गीत चलाएँ",musicPause:"भक्ति गीत रोकें"
}
};

/* ------------------------------------------------------------------
   Helpers
------------------------------------------------------------------- */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const fmt = n => new Intl.NumberFormat("en-IN").format(Math.round(n));
const t = (key, vars = {}) => {
  let s = (copy[lang] && copy[lang][key]) ?? copy.en[key] ?? key;
  Object.entries(vars).forEach(([k, v]) => { s = s.replaceAll("{" + k + "}", v); });
  return s;
};
const hasGSAP = typeof window.gsap !== "undefined";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
// Search-engine crawlers never click "Enter", so show them the content without the intro.
const isBot = /bot|crawl|spider|slurp|lighthouse|bingpreview|facebookexternalhit|whatsapp|telegram|linkedin|embedly/i.test(navigator.userAgent);
const animate = hasGSAP && !reduceMotion && !isBot;
if (hasGSAP) gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

let lang = "hi";   // default language: Hindi (a visitor's own choice is remembered)
try { if (localStorage.getItem("ihh-lang") === "en") lang = "en"; } catch (e) {}

/* ------------------------------------------------------------------
   Text splitting (for GSAP reveals)
------------------------------------------------------------------- */
function wrapWords(el, maskClass, wordClass) {
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(" "); return; }
          const w = document.createElement("span");
          w.className = wordClass;
          w.textContent = part;
          if (maskClass) {
            const m = document.createElement("span");
            m.className = maskClass;
            m.append(w);
            frag.append(m);
          } else frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(el);
}
function splitHeadings() {
  $$("[data-split]").forEach(el => {
    wrapWords(el, "sw-mask", "sw");
    if (animate && el.dataset.revealed !== "1") gsap.set($$(".sw", el), { yPercent: 115 });
  });
  $$("[data-words]").forEach(el => wrapWords(el, null, "w"));
}

/* ------------------------------------------------------------------
   Language
------------------------------------------------------------------- */
const langToggle = $("#langToggle");
function setLanguage(next, initial = false) {
  lang = next;
  try { localStorage.setItem("ihh-lang", next); } catch (e) {}
  document.documentElement.lang = next === "hi" ? "hi" : "en";
  document.body.classList.toggle("hindi", next === "hi");
  $$("[data-i18n]").forEach(el => {
    const v = copy[next][el.dataset.i18n];
    if (v !== undefined) el.innerHTML = v;
  });
  langToggle.textContent = next === "en" ? "हिन्दी" : "English";
  splitHeadings();
  if (!initial) {
    setupWordScrub();
    refreshDynamicText();
    if (hasGSAP) ScrollTrigger.refresh();
  }
}
langToggle.addEventListener("click", () => setLanguage(lang === "en" ? "hi" : "en"));

/* ------------------------------------------------------------------
   Initial language + split
------------------------------------------------------------------- */
setLanguage(lang, true);
$("#year").textContent = new Date().getFullYear();

/* ==================================================================
   MUSIC — local mp3 if present (local copy), otherwise the same song
   from YouTube (online copy, where the mp3 is not uploaded).
   ================================================================== */
const Music = {
  mode: "file",        // "file" | "yt"
  playing: false,
  userPaused: false,
  hadGesture: false,
  failed: false,
  dock: $("#musicDock"),
  btn: $("#musicToggle"),
  status: $("#musicStatus"),

  init() {
    // Online copy (GitHub Pages etc.) has no mp3 → load YouTube straight away so the
    // player is ready by the time the visitor clicks "Enter with music".
    const online = location.protocol.startsWith("http") && !/^(localhost|127\.|192\.168\.|\[::1\])/.test(location.hostname);
    if (online) { this.useYouTube(); return; }
    const a = new Audio();
    a.loop = true;
    a.preload = "auto";
    a.volume = 0.8;
    a.addEventListener("playing", () => { this.failed = false; this.set(true); });
    a.addEventListener("pause", () => { if (this.mode === "file") this.set(false); });
    a.addEventListener("error", () => this.useYouTube(), { once: true });
    a.src = SETTINGS.song;
    this.audio = a;
    this.play();                       // try autoplay; browsers may wait for the first click
  },

  async useYouTube() {
    if (this.mode === "yt") return;
    this.mode = "yt";
    try {
      await loadYouTubeAPI();
    } catch (e) {
      this.failed = true; this.set(false); return;
    }
    const holder = document.createElement("div");
    holder.className = "yt-holder";
    holder.setAttribute("aria-hidden", "true");
    holder.innerHTML = '<div id="ytPlayer"></div>';
    document.body.append(holder);
    const vars = { autoplay: 1, loop: 1, playlist: SETTINGS.youtubeId, controls: 0, playsinline: 1, rel: 0 };
    if (location.protocol.startsWith("http")) vars.origin = location.origin;
    this.yt = new YT.Player("ytPlayer", {
      width: 200, height: 200, videoId: SETTINGS.youtubeId, playerVars: vars,
      events: {
        onReady: e => { this.ytReady = true; e.target.setVolume(80); if (!this.userPaused) this.play(); },
        onStateChange: e => {
          const S = YT.PlayerState;
          if (e.data === S.PLAYING) { this.failed = false; this.set(true); }
          else if (e.data === S.PAUSED) this.set(false);
          else if (e.data === S.ENDED) e.target.playVideo();
        },
        onAutoplayBlocked: () => this.set(false),
        onError: () => { this.failed = true; this.set(false); },
      },
    });
  },

  play() {
    this.userPaused = false;
    if (this.mode === "file" && this.audio) {
      const pr = this.audio.play();
      if (pr && pr.catch) pr.catch(() => this.set(false));
    } else if (this.ytReady) {
      try { this.yt.unMute(); this.yt.playVideo(); } catch (e) {}
    }
  },

  pause() {
    this.userPaused = true;
    if (this.mode === "file" && this.audio) this.audio.pause();
    else if (this.ytReady) { try { this.yt.pauseVideo(); } catch (e) {} }
    this.set(false);
  },

  set(p) { this.playing = p; this.sync(); },

  sync() {
    const p = this.playing;
    this.dock.dataset.playing = String(p);
    this.btn.setAttribute("aria-pressed", String(p));
    this.btn.setAttribute("aria-label", p ? t("musicPause") : t("musicPlay"));
    this.btn.title = this.btn.getAttribute("aria-label");
    $(".mi-play", this.btn).toggleAttribute("hidden", p);
    $(".mi-pause", this.btn).toggleAttribute("hidden", !p);
    this.status.textContent = p ? t("musicPlaying")
      : this.failed ? t("musicFail")
      : (this.userPaused ? t("musicPaused") : t("musicTap"));
  },

  gesture() {
    this.hadGesture = true;
    if (!this.playing && !this.userPaused) this.play();
  },
};

function loadYouTubeAPI() {
  return new Promise((resolve, reject) => {
    if (window.YT && window.YT.Player) return resolve();
    window.onYouTubeIframeAPIReady = () => resolve();
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = () => reject(new Error("yt"));
    document.head.appendChild(s);
    setTimeout(() => reject(new Error("timeout")), 10000);
  });
}

Music.btn.addEventListener("click", e => {
  e.stopPropagation();
  Music.hadGesture = true;
  Music.playing ? Music.pause() : Music.play();
});
["pointerdown", "keydown", "touchend"].forEach(ev =>
  window.addEventListener(ev, () => Music.gesture(), { capture: true, passive: true }));
Music.sync();
Music.init();

/* ==================================================================
   PRELOADER
   ================================================================== */
const preloader = $("#preloader");
const preEnter = $("#preEnter");
let entered = false;

function runPreloader() {
  const count = $("#preCount"), bar = $("#preBar");
  if (!animate) {
    count.textContent = "100"; bar.style.width = "100%";
    preEnter.hidden = false;
    return;
  }
  $$(".pre-lotus path").forEach(p => {
    const len = p.getTotalLength();
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
  });
  const progress = { v: 0 };
  const tl = gsap.timeline();
  tl.from(".pre-brand, .pre-sub", { y: 24, opacity: 0, duration: 0.9, stagger: 0.12, ease: "expo.out" })
    .to(".pre-lotus path", { strokeDashoffset: 0, duration: 1.8, stagger: 0.12, ease: "power2.inOut" }, 0)
    .to(progress, {
      v: 100, duration: 2.4, ease: "power2.inOut",
      onUpdate: () => { count.textContent = Math.round(progress.v); bar.style.width = progress.v + "%"; },
    }, 0.1)
    .add(() => {
      // If music already started (autoplay allowed), go straight in.
      if (Music.playing) enterSite();
      else {
        preEnter.hidden = false;
        gsap.from(preEnter, { y: 20, opacity: 0, scale: 0.9, duration: 0.8, ease: "back.out(1.7)" });
      }
    });
}

function enterSite() {
  if (entered) return;
  entered = true;
  Music.gesture();
  window.scrollTo(0, 0);
  if (!animate) {
    preloader.remove();
    document.body.classList.remove("is-loading");
    heroIntro();
    return;
  }
  gsap.timeline({
    onComplete: () => {
      preloader.remove();
      document.body.classList.remove("is-loading");
      ScrollTrigger.refresh();
    },
  })
    .to(".pre-inner", { y: -40, opacity: 0, duration: 0.6, ease: "power3.in" })
    .to(".pre-curtain", { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "-=0.2")
    .to(preloader, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut" }, "-=0.35")
    .add(heroIntro, "-=0.6");
}
preEnter.addEventListener("click", enterSite);
preloader.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") enterSite(); });
preloader.addEventListener("click", e => { if (!preEnter.hidden && e.target !== preEnter) enterSite(); });

/* ==================================================================
   HERO
   ================================================================== */
if (animate) {
  gsap.set(".hero-img", { scale: 1.3 });
  gsap.set(".hero-pill, .hero-text, .hero-actions > *, .hero-stats > div", { y: 30, opacity: 0 });
  gsap.set(".site-header", { y: -30, opacity: 0 });
  gsap.set(".float-card", { y: 120, opacity: 0, scale: 0.85 });
  gsap.set(".marquee", { opacity: 0 });
}
function heroIntro() {
  countUp($$(".hero-stats [data-count]"));
  if (!animate) return;
  const title = $(".hero-title");
  title.dataset.revealed = "1";
  gsap.timeline({ defaults: { ease: "expo.out" } })
    .to(".hero-img", { scale: 1, duration: 2.4, ease: "power3.out" }, 0)
    .to(".site-header", { y: 0, opacity: 1, duration: 1 }, 0.2)
    .to(".hero-pill", { y: 0, opacity: 1, duration: 1 }, 0.3)
    .to($$(".sw", title), { yPercent: 0, duration: 1.3, stagger: 0.07 }, 0.35)
    .to(".hero-text", { y: 0, opacity: 1, duration: 1.1 }, 0.8)
    .to(".hero-actions > *", { y: 0, opacity: 1, duration: 1, stagger: 0.1 }, 0.95)
    .to(".hero-stats > div", { y: 0, opacity: 1, duration: 1, stagger: 0.1 }, 1.05)
    .to(".float-card", { y: 0, opacity: 1, scale: 1, duration: 1.6, stagger: 0.15, ease: "expo.out" }, 0.6)
    .to(".marquee", { opacity: 1, duration: 0.8 }, 1);
}

/* ==================================================================
   COUNTERS
   ================================================================== */
function countUp(els) {
  els.forEach(el => {
    const end = Number(el.dataset.count), suffix = el.dataset.suffix || "";
    if (!animate) { el.textContent = fmt(end) + suffix; return; }
    const o = { v: 0 };
    gsap.to(o, { v: end, duration: 2.2, ease: "power3.out", onUpdate: () => { el.textContent = fmt(o.v) + suffix; } });
  });
}

/* ==================================================================
   HEADER · NAV · MOBILE MENU · SMOOTH SCROLL
   ================================================================== */
const header = $("#siteHeader");
const menuToggle = $("#menuToggle");
const mobileMenu = $("#mobileMenu");
let menuOpen = false;

function setMenu(open) {
  menuOpen = open;
  document.body.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  mobileMenu.setAttribute("aria-hidden", String(!open));
  if (open) header.classList.remove("is-solid");
  else header.classList.toggle("is-solid", window.scrollY > 40);
  if (!hasGSAP) { mobileMenu.style.visibility = open ? "visible" : "hidden"; mobileMenu.style.clipPath = open ? "circle(150% at calc(100% - 50px) 50px)" : ""; return; }
  if (open) {
    gsap.set(mobileMenu, { visibility: "visible" });
    gsap.to(mobileMenu, { clipPath: "circle(150% at calc(100% - 50px) 50px)", duration: 0.8, ease: "expo.inOut" });
    gsap.fromTo($$("a", mobileMenu), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.05, delay: 0.25, ease: "expo.out" });
  } else {
    gsap.to(mobileMenu, { clipPath: "circle(0% at calc(100% - 50px) 50px)", duration: 0.6, ease: "expo.inOut", onComplete: () => gsap.set(mobileMenu, { visibility: "hidden" }) });
  }
}
menuToggle.addEventListener("click", () => setMenu(!menuOpen));
window.addEventListener("keydown", e => { if (e.key === "Escape" && menuOpen) setMenu(false); });

function scrollToTarget(target) {
  if (hasGSAP) gsap.to(window, { scrollTo: { y: target, offsetY: 84, autoKill: true }, duration: reduceMotion ? 0 : 1.3, ease: "expo.inOut" });
  else target.scrollIntoView({ behavior: "smooth" });
}
$$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
  const id = a.getAttribute("href");
  const target = id === "#home" ? document.body : $(id);
  if (!target) return;
  e.preventDefault();
  if (menuOpen) setMenu(false);
  scrollToTarget(id === "#home" ? 0 : target);
}));

// solid header + hide on scroll down
let lastY = 0;
const backToTop = $("#backToTop");
function onScroll() {
  const y = window.scrollY;
  if (!menuOpen) header.classList.toggle("is-solid", y > 40);
  if (hasGSAP && entered && !menuOpen) {
    const hide = y > lastY && y > 400;
    gsap.to(header, { yPercent: hide ? -160 : 0, duration: 0.5, ease: "power3.out", overwrite: "auto" });
  }
  backToTop.classList.toggle("is-visible", y > 600);
  lastY = y;
}
window.addEventListener("scroll", onScroll, { passive: true });
backToTop.addEventListener("click", () => scrollToTarget(0));

/* ==================================================================
   SCROLL ANIMATIONS (GSAP + ScrollTrigger)
   ================================================================== */
let wordScrub;
function setupWordScrub() {
  if (!animate) return;
  if (wordScrub) { if (wordScrub.scrollTrigger) wordScrub.scrollTrigger.kill(); wordScrub.kill(); }
  const words = $$(".about-statement .w");
  wordScrub = gsap.fromTo(words, { opacity: 0.14 }, {
    opacity: 1, stagger: 0.1, ease: "none",
    scrollTrigger: { trigger: ".about-statement", start: "top 80%", end: "bottom 45%", scrub: true },
  });
}

if (hasGSAP) {
  // scroll progress bar
  gsap.to("#scrollProgress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

}

if (animate) {
  /* Hero parallax on scroll */
  gsap.to(".hero-img", { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero-content", { y: -120, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".hero", start: "20% top", end: "bottom top", scrub: true } });
  $$(".float-card").forEach(card => {
    gsap.to(card, { y: -180 * Number(card.dataset.depth), ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  });

  /* Hero mouse parallax */
  if (finePointer) {
    const movers = $$(".float-card").map(card => ({
      d: Number(card.dataset.depth),
      x: gsap.quickTo(card, "x", { duration: 1.2, ease: "power3" }),
      r: gsap.quickTo(card, "rotationY", { duration: 1.2, ease: "power3" }),
    }));
    $(".hero").addEventListener("pointermove", e => {
      const nx = e.clientX / window.innerWidth - 0.5;
      movers.forEach(m => { m.x(nx * 60 * m.d); m.r(nx * 14 * m.d); });
    });
  }

  /* Marquee — reacts to scroll velocity */
  const marquee = gsap.to(".marquee-track", { xPercent: -50, repeat: -1, duration: 28, ease: "none" });
  ScrollTrigger.create({
    onUpdate: self => {
      const boost = Math.min(Math.abs(self.getVelocity()) / 250, 6);
      gsap.to(marquee, { timeScale: 1 + boost, duration: 0.2, overwrite: true });
      gsap.to(marquee, { timeScale: 1, duration: 1.2, delay: 0.3 });
    },
  });

  /* Heading word reveals */
  $$("[data-split]").forEach(el => {
    if (el.classList.contains("hero-title")) return;
    ScrollTrigger.create({
      trigger: el, start: "top 86%", once: true,
      onEnter: () => {
        el.dataset.revealed = "1";
        gsap.to($$(".sw", el), { yPercent: 0, duration: 1.2, stagger: 0.06, ease: "expo.out" });
      },
    });
  });

  /* Eyebrows + paragraphs */
  $$("main .eyebrow").forEach(el => {
    if (el.closest(".hero")) return;
    gsap.from(el, { x: -30, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" } });
  });
  $$(".section-head > p, .impact-copy > p, .trust-copy > p, .donate-copy > p, .moments-intro p, .about-meta").forEach(el => {
    gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" } });
  });

  /* About word scrub */
  setupWordScrub();

  /* Image clip reveals */
  $$(".reveal-img").forEach(box => {
    const img = $("img", box);
    gsap.timeline({ scrollTrigger: { trigger: box, start: "top 82%" } })
      .from(box, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" })
      .from(img, { scale: 1.5, duration: 1.8, ease: "expo.out" }, 0.2);
    gsap.to(img, { yPercent: -8, ease: "none", scrollTrigger: { trigger: box, start: "top bottom", end: "bottom top", scrub: true } });
  });
  gsap.from(".about-quote", { y: 80, opacity: 0, rotation: -3, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".about-quote", start: "top 92%" } });

  /* Programme cards */
  gsap.from(".program-card", {
    y: 120, opacity: 0, rotationX: -14, transformOrigin: "50% 100%", duration: 1.3, stagger: 0.12, ease: "expo.out",
    scrollTrigger: { trigger: ".program-grid", start: "top 82%" },
  });

  /* Moments: horizontal pinned scroll on desktop */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 1021px)", () => {
    const track = $(".moments-track");
    const dist = () => Math.max(0, track.offsetLeft + track.scrollWidth - window.innerWidth);
    const tween = gsap.to(".moments-intro, .moments-track", {
      x: () => -dist(), ease: "none",
      scrollTrigger: { trigger: ".moments", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    $$(".moment").forEach(m => {
      gsap.fromTo($("img", m), { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: m, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      gsap.from($("figcaption", m), { y: 40, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: m, containerAnimation: tween, start: "left 75%" } });
    });
    gsap.from(".moment", { y: 100, opacity: 0, rotation: 3, duration: 1.2, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: ".moments", start: "top 60%" } });
  });
  mm.add("(max-width: 1020px)", () => {
    gsap.from(".moment", { x: 80, opacity: 0, duration: 1.1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: ".moments-track", start: "top 85%" } });
  });

  /* Sadhu grid */
  gsap.from(".sadhu-card", {
    clipPath: "inset(100% 0% 0% 0%)", duration: 1.4, stagger: { each: 0.1, from: "start" }, ease: "expo.inOut",
    scrollTrigger: { trigger: ".sadhu-grid", start: "top 80%" },
  });
  $$(".sadhu-card img").forEach(img => {
    gsap.fromTo(img, { scale: 1.25, yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });

  /* Impact */
  gsap.from(".calc", { y: 60, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".calc", start: "top 88%" } });
  gsap.from(".impact-card", { y: 80, opacity: 0, scale: 0.92, duration: 1.1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: ".impact-cards", start: "top 82%" } });
  gsap.from(".goal", { y: 50, opacity: 0, duration: 1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: ".goals", start: "top 88%" } });

  /* Trust */
  gsap.from(".trust-badge", { scale: 0, rotation: -20, duration: 1, ease: "back.out(1.8)", scrollTrigger: { trigger: ".trust-photo", start: "top 60%" } });
  gsap.from(".principles li", { y: 40, opacity: 0, duration: 1, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: ".principles", start: "top 85%" } });

  /* Roadmap */
  gsap.to("#roadmapFill", { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".roadmap", start: "top 70%", end: "bottom 55%", scrub: true } });
  $$(".roadmap li").forEach(li => {
    gsap.from(li, { x: 40, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: li, start: "top 85%" } });
    gsap.from($(".rm-dot", li), { scale: 0, duration: 0.7, ease: "back.out(3)", scrollTrigger: { trigger: li, start: "top 75%" } });
  });
  gsap.from(".vol-form", { y: 80, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".vol-form", start: "top 88%" } });

  /* Donate */
  gsap.to(".donate-bg img", { yPercent: -15, ease: "none", scrollTrigger: { trigger: ".donate", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.from(".donate-card", { y: 100, opacity: 0, rotation: 2, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: ".donate-card", start: "top 88%" } });
  gsap.from(".raised", { y: 40, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".raised", start: "top 92%" } });

  /* CTA + footer */
  gsap.from(".cta-title", { y: 80, opacity: 0, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: ".cta", start: "top 80%" } });
  gsap.from(".footer-main > *", { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: ".footer", start: "top 90%" } });

  /* Counters on scroll */
  ScrollTrigger.create({ trigger: ".goals", start: "top 88%", once: true, onEnter: () => countUp($$(".goals [data-count]")) });

  /* Card tilt + magnetic buttons + custom cursor */
  if (finePointer) {
    $$(".tilt").forEach(card => {
      const rx = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3" });
      const ry = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3" });
      gsap.set(card, { transformPerspective: 900 });
      card.addEventListener("pointermove", e => {
        const r = card.getBoundingClientRect();
        rx(-((e.clientY - r.top) / r.height - 0.5) * 10);
        ry(((e.clientX - r.left) / r.width - 0.5) * 12);
      });
      card.addEventListener("pointerleave", () => { rx(0); ry(0); });
    });

    $$(".magnetic").forEach(btn => {
      const x = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3" });
      const y = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3" });
      btn.addEventListener("pointermove", e => {
        const r = btn.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.3);
        y((e.clientY - r.top - r.height / 2) * 0.35);
      });
      btn.addEventListener("pointerleave", () => { x(0); y(0); });
    });

    const cursor = $(".cursor");
    const dot = $(".cursor-dot"), ring = $(".cursor-ring");
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });
    const dx = gsap.quickTo(dot, "x", { duration: 0.1 }), dy = gsap.quickTo(dot, "y", { duration: 0.1 });
    const rx = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" }), ry = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });
    window.addEventListener("pointermove", e => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); cursor.classList.remove("is-hidden"); });
    document.addEventListener("pointerleave", () => cursor.classList.add("is-hidden"));
    document.addEventListener("pointerover", e => {
      cursor.classList.toggle("is-hover", !!e.target.closest("a, button, input, select, label, .moment, .sadhu-card"));
    });
  }
} else {
  // No motion: make sure everything is visible and counters are final.
  countUp($$(".goals [data-count]"));
}

// Active nav link — created after the pinned section so its spacing is measured.
if (hasGSAP) {
  $$("main section[id]").forEach(sec => {
    const spacer = sec.parentElement.classList.contains("pin-spacer") ? sec.parentElement : sec;
    ScrollTrigger.create({
      trigger: spacer, start: "top 50%", end: "bottom 50%", refreshPriority: -1,
      onToggle: self => {
        if (!self.isActive) return;
        $$(".nav a").forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + sec.id));
      },
    });
  });
}

// Refresh triggers after all images have loaded (layout may shift).
window.addEventListener("load", () => { if (hasGSAP) ScrollTrigger.refresh(); });

/* ==================================================================
   IMPACT CALCULATOR
   ================================================================== */
const calcRange = $("#calcRange");
const impactEls = { cow: $("#impCow"), meal: $("#impMeal"), blanket: $("#impBlanket"), med: $("#impMed") };
const impactVals = { amount: 1100, cow: 0, meal: 0, blanket: 0, med: 0 };
function updateCalc(instant) {
  const a = Number(calcRange.value);
  const min = Number(calcRange.min), max = Number(calcRange.max);
  calcRange.style.setProperty("--fill", ((a - min) / (max - min)) * 100 + "%");
  const target = { amount: a, cow: a / 60, meal: a / 40, blanket: a / 350, med: a / 80 };
  const render = () => {
    $("#calcAmount").textContent = "₹" + fmt(impactVals.amount);
    impactEls.cow.textContent = fmt(Math.floor(impactVals.cow));
    impactEls.meal.textContent = fmt(Math.floor(impactVals.meal));
    impactEls.blanket.textContent = fmt(Math.floor(impactVals.blanket));
    impactEls.med.textContent = fmt(Math.floor(impactVals.med));
  };
  if (!animate || instant) { Object.assign(impactVals, target); render(); return; }
  gsap.to(impactVals, { ...target, duration: 0.6, ease: "power3.out", overwrite: true, onUpdate: render });
}
calcRange.addEventListener("input", () => updateCalc());
if (animate) {
  ScrollTrigger.create({ trigger: ".impact-cards", start: "top 85%", once: true, onEnter: () => updateCalc() });
} else updateCalc(true);
$("#calcDonate").addEventListener("click", () => openCheckout({ amount: Number(calcRange.value) }));

/* ==================================================================
   VOLUNTEER FORM (demo — stored locally)
   ================================================================== */
$("#volForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#vName"), phone = $("#vPhone"), msg = $("#volMsg");
  name.classList.remove("is-invalid"); phone.classList.remove("is-invalid");
  msg.classList.remove("error");
  if (name.value.trim().length < 2) { name.classList.add("is-invalid"); msg.classList.add("error"); msg.textContent = t("volErrName"); shake(name); return; }
  if (!/^[6-9]\d{9}$/.test(phone.value.trim())) { phone.classList.add("is-invalid"); msg.classList.add("error"); msg.textContent = t("volErrPhone"); shake(phone); return; }
  const first = name.value.trim().split(" ")[0];
  try {
    const list = JSON.parse(localStorage.getItem("ihh-volunteers") || "[]");
    list.push({ name: name.value.trim(), phone: phone.value.trim(), city: $("#vCity").value.trim(), areas: $$('input[name="area"]:checked').map(i => i.value), at: Date.now() });
    localStorage.setItem("ihh-volunteers", JSON.stringify(list));
  } catch (err) {}
  msg.textContent = t("volOk", { name: first });
  toast(t("volOk", { name: first }));
  e.target.reset();
  if (animate) gsap.fromTo(msg, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "expo.out" });
});
$$('input[inputmode="numeric"]').forEach(i => i.addEventListener("input", () => {
  if (i.id === "cardNum" || i.id === "cardExp") return;
  i.value = i.value.replace(/\D/g, "");
}));

function shake(el) {
  if (!animate) return;
  gsap.fromTo(el, { x: -8 }, { x: 0, duration: 0.5, ease: "elastic.out(1.2, 0.3)" });
}

/* ==================================================================
   DONATIONS STORE (demo, localStorage)
   ================================================================== */
function getDonations() {
  try { return JSON.parse(localStorage.getItem(SETTINGS.storageKey) || "[]"); } catch (e) { return []; }
}
function saveDonation(d) {
  const list = getDonations();
  list.unshift(d);
  try { localStorage.setItem(SETTINGS.storageKey, JSON.stringify(list.slice(0, 200))); } catch (e) {}
}
const causeLabel = c => ({ any: t("causeAny"), gau: t("card1Title"), elder: t("card2Title"), food: t("card3Title"), sadhu: t("card4Title") }[c] || t("causeAny"));
function timeAgo(ts) {
  const m = Math.floor((Date.now() - ts) / 60000);
  if (m < 1) return t("justNow");
  if (m < 60) return t("minAgo", { n: m });
  if (m < 1440) return t("hrAgo", { n: Math.floor(m / 60) });
  return t("dayAgo", { n: Math.floor(m / 1440) });
}
const raisedState = { total: 0 };
function renderRaised(animateIt) {
  const list = getDonations();
  const total = list.reduce((s, d) => s + d.amount, 0);
  $("#raisedCount").textContent = list.length;
  const pct = Math.min(100, (total / SETTINGS.goal) * 100);
  const show = () => { $("#raisedTotal").textContent = "₹" + fmt(raisedState.total); };
  if (animate && animateIt) {
    gsap.to(raisedState, { total, duration: 1.6, ease: "power3.out", onUpdate: show });
    gsap.to("#raisedBar", { width: Math.max(pct, total ? 1.5 : 0) + "%", duration: 1.6, ease: "expo.out" });
  } else {
    raisedState.total = total; show();
    $("#raisedBar").style.width = Math.max(pct, total ? 1.5 : 0) + "%";
  }
  const ul = $("#recentList");
  ul.innerHTML = "";
  list.slice(0, 3).forEach(d => {
    const li = document.createElement("li");
    const left = document.createElement("span");
    const b = document.createElement("b");
    b.textContent = d.name.split(" ")[0];
    left.append(b, " · " + causeLabel(d.cause));
    const right = document.createElement("span");
    right.textContent = "₹" + fmt(d.amount) + " · " + timeAgo(d.at);
    li.append(left, right);
    ul.append(li);
  });
}
if (animate) ScrollTrigger.create({ trigger: ".raised", start: "top 90%", once: true, onEnter: () => renderRaised(true) });
else renderRaised(false);

/* ==================================================================
   CHECKOUT — DEMO PAYMENT GATEWAY
   Nothing here talks to a bank. All results are simulated locally.
   ================================================================== */
const co = {
  el: $("#checkout"),
  panel: $(".co-panel"),
  amount: 501,
  cause: "any",
  method: "upi",
  bank: null,
  lastFocus: null,
  result: null,
};
const quickAmounts = $("#quickAmounts");
let quickAmount = 501;

function setQuickAmount(a) {
  quickAmount = a;
  $$("button", quickAmounts).forEach(b => b.classList.toggle("is-active", Number(b.dataset.amount) === a));
  $("#quickDonate span").textContent = t("quickDonate", { a: fmt(a) });
}
quickAmounts.addEventListener("click", e => {
  const b = e.target.closest("button[data-amount]");
  if (!b) return;
  setQuickAmount(Number(b.dataset.amount));
  if (animate) gsap.fromTo(b, { scale: 0.9 }, { scale: 1, duration: 0.5, ease: "back.out(3)" });
});
$("#quickDonate").addEventListener("click", () => openCheckout({ amount: quickAmount }));
$$("[data-open-checkout]").forEach(b => b.addEventListener("click", () => openCheckout({ cause: b.dataset.cause })));
$$("[data-close-checkout]").forEach(b => b.addEventListener("click", closeCheckout));

function openCheckout({ amount, cause } = {}) {
  co.lastFocus = document.activeElement;
  co.amount = amount || co.amount || 501;
  co.cause = cause || "any";
  $("#coCause").value = co.cause;
  $("#coCustom").value = "";
  syncCoAmounts();
  showStep("1", true);
  co.el.hidden = false;
  document.body.style.overflow = "hidden";
  if (animate) {
    gsap.fromTo(".co-backdrop", { opacity: 0 }, { opacity: 1, duration: 0.4 });
    gsap.fromTo(co.panel, { y: 80, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: "expo.out" });
  }
  setTimeout(() => $("#coName").focus({ preventScroll: true }), 300);
}
function closeCheckout() {
  const done = () => {
    co.el.hidden = true;
    document.body.style.overflow = "";
    co.lastFocus && co.lastFocus.focus && co.lastFocus.focus({ preventScroll: true });
  };
  clearTimeout(co.procTimer);
  if (!animate) return done();
  gsap.to(".co-backdrop", { opacity: 0, duration: 0.3 });
  gsap.to(co.panel, { y: 60, opacity: 0, duration: 0.35, ease: "power3.in", onComplete: done });
}
document.addEventListener("keydown", e => {
  if (co.el.hidden) return;
  if (e.key === "Escape") closeCheckout();
  if (e.key === "Tab") {           // simple focus trap
    const f = $$("button, input, select, a[href]", co.panel).filter(x => !x.disabled && x.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
});

function syncCoAmounts() {
  $$("#coAmounts button").forEach(b => b.classList.toggle("is-active", Number(b.dataset.amount) === co.amount && !$("#coCustom").value));
  $("#coNextLabel").textContent = t("coNext", { a: fmt(co.amount || 0) });
  $("#coPayLabel").textContent = t("coPay", { a: fmt(co.amount || 0) });
  $("#coSumAmount").textContent = "₹" + fmt(co.amount || 0);
  renderQr();
}
$("#coAmounts").addEventListener("click", e => {
  const b = e.target.closest("button[data-amount]");
  if (!b) return;
  $("#coCustom").value = "";
  co.amount = Number(b.dataset.amount);
  syncCoAmounts();
});
$("#coCustom").addEventListener("input", e => {
  const v = e.target.value.replace(/\D/g, "").replace(/^0+/, "");
  e.target.value = v;
  co.amount = Number(v) || 0;
  syncCoAmounts();
});
$("#coCause").addEventListener("change", e => { co.cause = e.target.value; });

function showStep(step, instant) {
  const order = { "1": 0, "2": 1, p: 1, "3": 2 };
  $$(".co-step").forEach(s => { s.hidden = s.dataset.step !== step; });
  $$(".co-progress span").forEach((s, i) => s.classList.toggle("is-on", i <= order[step]));
  const cur = $(`.co-step[data-step="${step}"]`);
  co.panel.scrollTop = 0;
  if (animate && !instant) gsap.fromTo(cur, { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55, ease: "expo.out" });
}

function fail(errEl, msg, input) {
  errEl.textContent = msg;
  if (input) { input.classList.add("is-invalid"); input.focus(); shake(input); }
  return false;
}
function clearErrors(scope) { $$(".is-invalid", scope).forEach(i => i.classList.remove("is-invalid")); }

/* Step 1 → 2 */
$("#coStep1").addEventListener("submit", e => {
  e.preventDefault();
  const err = $("#coErr1");
  err.textContent = "";
  clearErrors(e.target);
  const name = $("#coName"), phone = $("#coPhone"), email = $("#coEmail");
  if (!(co.amount >= 1 && co.amount <= 1000000)) return fail(err, t("errAmount"), $("#coCustom"));
  if (name.value.trim().length < 2) return fail(err, t("errName"), name);
  if (!/^[6-9]\d{9}$/.test(phone.value.trim())) return fail(err, t("errPhone"), phone);
  if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) return fail(err, t("errEmail"), email);
  co.cause = $("#coCause").value;
  $("#coSumCause").textContent = causeLabel(co.cause);
  syncCoAmounts();
  showStep("2");
});
$("#coBack").addEventListener("click", () => showStep("1"));

/* Tabs */
$$(".tabs button").forEach(tab => tab.addEventListener("click", () => {
  co.method = tab.dataset.tab;
  $$(".tabs button").forEach(b => { const on = b === tab; b.classList.toggle("is-active", on); b.setAttribute("aria-selected", String(on)); });
  $$(".tab-panel").forEach(p => { p.hidden = p.dataset.panel !== co.method; });
  $("#coErr2").textContent = "";
  if (animate) gsap.fromTo(`.tab-panel[data-panel="${co.method}"]`, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "expo.out" });
}));

/* UPI */
$$(".upi-apps button").forEach(b => b.addEventListener("click", () => {
  const input = $("#upiId");
  const user = (input.value.split("@")[0] || ($("#coName").value.trim().split(" ")[0] || "donor").toLowerCase()).replace(/[^\w.-]/g, "");
  input.value = user + b.dataset.upi;
  input.focus();
}));
function renderQr() {
  const box = $("#qrCode");
  if (!box || !window.QRCode) return;
  // Deliberately NOT a upi:// link — scanning this pays nothing.
  window.QRCode.toString(`INDIA HELPING HANDS - DEMO ONLY - NOT A PAYMENT - Rs ${co.amount || 0}`, { type: "svg", margin: 1, width: 150, color: { dark: "#1d140e", light: "#ffffff" } }, (err, svg) => {
    if (!err) box.innerHTML = svg;
  });
}

/* Card */
const cardNum = $("#cardNum"), cardExp = $("#cardExp"), cardCvv = $("#cardCvv"), cardName = $("#cardName");
const preview = $("#cardPreview");
function cardBrand(n) {
  if (/^4/.test(n)) return "VISA";
  if (/^(5[1-5]|2[2-7])/.test(n)) return "MASTERCARD";
  if (/^(60|65|81|82|508)/.test(n)) return "RUPAY";
  if (/^3[47]/.test(n)) return "AMEX";
  return "CARD";
}
function luhn(n) {
  let sum = 0, dbl = false;
  for (let i = n.length - 1; i >= 0; i--) {
    let d = Number(n[i]);
    if (dbl) { d *= 2; if (d > 9) d -= 9; }
    sum += d; dbl = !dbl;
  }
  return n.length >= 12 && sum % 10 === 0;
}
cardNum.addEventListener("input", () => {
  const digits = cardNum.value.replace(/\D/g, "").slice(0, 16);
  cardNum.value = digits.replace(/(.{4})/g, "$1 ").trim();
  $("#cpNum").textContent = (digits + "•".repeat(16 - digits.length)).replace(/(.{4})/g, "$1 ").trim();
  const brand = cardBrand(digits);
  if ($("#cpBrand").textContent !== brand) {
    $("#cpBrand").textContent = brand;
    if (animate) gsap.fromTo("#cpBrand", { y: -10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 });
  }
});
cardExp.addEventListener("input", e => {
  let v = cardExp.value.replace(/\D/g, "").slice(0, 4);
  if (v.length >= 3) v = v.slice(0, 2) + "/" + v.slice(2);
  else if (v.length === 2 && e.inputType !== "deleteContentBackward") v += "/";
  cardExp.value = v;
  $("#cpExp").textContent = v || "MM/YY";
});
cardCvv.addEventListener("input", () => {
  cardCvv.value = cardCvv.value.replace(/\D/g, "").slice(0, 4);
  $("#cpCvv").textContent = "•".repeat(cardCvv.value.length) || "•••";
});
cardName.addEventListener("input", () => { $("#cpName").textContent = cardName.value.toUpperCase() || "YOUR NAME"; });
cardCvv.addEventListener("focus", () => preview.classList.add("is-flipped"));
cardCvv.addEventListener("blur", () => preview.classList.remove("is-flipped"));

/* Net banking */
$("#bankGrid").addEventListener("click", e => {
  const b = e.target.closest("button[data-bank]");
  if (!b) return;
  co.bank = b.dataset.bank;
  $$("#bankGrid button").forEach(x => x.classList.toggle("is-active", x === b));
});

/* Pay */
$("#coPay").addEventListener("click", () => {
  const err = $("#coErr2");
  err.textContent = "";
  clearErrors($("#coStep2"));
  let willFail = false;
  if (co.method === "upi") {
    const id = $("#upiId").value.trim();
    if (!/^[\w.\-]{2,64}@[a-zA-Z]{2,32}$/.test(id)) return fail(err, t("errUpi"), $("#upiId"));
    co.methodLabel = "UPI · " + id;
    willFail = /^fail@/i.test(id);
  } else if (co.method === "card") {
    const n = cardNum.value.replace(/\s/g, "");
    if (!luhn(n)) return fail(err, t("errCard"), cardNum);
    const [mm, yy] = cardExp.value.split("/").map(Number);
    const now = new Date(), exp = new Date(2000 + (yy || 0), mm || 0, 1);
    if (!(mm >= 1 && mm <= 12) || !yy || exp <= now) return fail(err, t("errExp"), cardExp);
    if (!/^\d{3,4}$/.test(cardCvv.value)) return fail(err, t("errCvv"), cardCvv);
    if (cardName.value.trim().length < 2) return fail(err, t("errCardName"), cardName);
    co.methodLabel = cardBrand(n) + " •••• " + n.slice(-4);
    willFail = n === "4000000000000002";
  } else {
    if (!co.bank) return fail(err, t("errBank"));
    co.methodLabel = t("netbanking") + " · " + co.bank;
  }
  runProcessing(willFail);
});

function runProcessing(willFail) {
  showStep("p");
  $("#otpBox").hidden = true;
  $(".processing").hidden = false;
  const text = $("#procText");
  const steps = co.method === "upi" ? ["pConnect", "pUpi", "pUpiAuto", "pConfirm"]
              : co.method === "card" ? ["pConnect", "pBank"]
              : ["pConnect", "pRedirect", "pAuth", "pConfirm"];
  let i = 0;
  const next = () => {
    if (i < steps.length) {
      text.textContent = t(steps[i], { bank: co.bank || "" });
      if (animate) gsap.fromTo(text, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 });
      i++;
      co.procTimer = setTimeout(next, 1100 + Math.random() * 500);
      return;
    }
    if (co.method === "card" && !willFail) return showOtp();
    finish(!willFail);
  };
  next();
}

function showOtp() {
  $(".processing").hidden = true;
  const box = $("#otpBox");
  box.hidden = false;
  $("#otpErr").textContent = "";
  const inputs = $$("#otpInputs input");
  inputs.forEach(i => { i.value = ""; });
  if (animate) gsap.from(inputs, { y: 20, opacity: 0, stagger: 0.05, duration: 0.5, ease: "back.out(2)" });
  inputs[0].focus();
}
$$("#otpInputs input").forEach((input, idx, all) => {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(-1);
    if (input.value && all[idx + 1]) all[idx + 1].focus();
  });
  input.addEventListener("keydown", e => {
    if (e.key === "Backspace" && !input.value && all[idx - 1]) all[idx - 1].focus();
    if (e.key === "Enter") $("#otpSubmit").click();
  });
  input.addEventListener("paste", e => {
    const digits = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 6);
    if (!digits) return;
    e.preventDefault();
    all.forEach((x, i) => { x.value = digits[i] || ""; });
    (all[digits.length] || all[5]).focus();
  });
});
$("#otpSubmit").addEventListener("click", () => {
  const code = $$("#otpInputs input").map(i => i.value).join("");
  if (code !== "123456") {
    $("#otpErr").textContent = t("errOtp");
    if (animate) gsap.fromTo("#otpInputs", { x: -10 }, { x: 0, duration: 0.6, ease: "elastic.out(1.2,0.3)" });
    return;
  }
  $("#otpBox").hidden = true;
  $(".processing").hidden = false;
  $("#procText").textContent = t("pAuth");
  co.procTimer = setTimeout(() => { $("#procText").textContent = t("pConfirm"); co.procTimer = setTimeout(() => finish(true), 1000); }, 1100);
});

function finish(ok) {
  const icon = $("#resultIcon");
  const receipt = $("#receipt");
  receipt.innerHTML = "";
  if (ok) {
    const now = new Date();
    const txn = "IHH" + now.getFullYear().toString().slice(2) + String(now.getMonth() + 1).padStart(2, "0") + String(now.getDate()).padStart(2, "0") + Math.random().toString(36).slice(2, 8).toUpperCase();
    const donor = $("#coName").value.trim();
    co.result = { txn, name: donor, phone: $("#coPhone").value.trim(), email: $("#coEmail").value.trim(), amount: co.amount, cause: co.cause, method: co.methodLabel, at: now.getTime() };
    saveDonation(co.result);
    icon.className = "result-icon ok";
    icon.innerHTML = '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    $("#resultTitle").textContent = t("okTitle", { name: donor.split(" ")[0] });
    $("#resultText").textContent = t("okText", { a: fmt(co.amount), cause: causeLabel(co.cause) });
    const rows = [
      [t("rTxn"), txn],
      [t("rDate"), now.toLocaleString(lang === "hi" ? "hi-IN" : "en-IN", { dateStyle: "medium", timeStyle: "short" })],
      [t("rAmount"), "₹" + fmt(co.amount)],
      [t("rCause"), causeLabel(co.cause)],
      [t("rMethod"), co.methodLabel],
      [t("rDonor"), donor],
      [t("rStatus"), t("rStatusVal")],
    ];
    rows.forEach(([k, v]) => {
      const dt = document.createElement("dt"); dt.textContent = k;
      const dd = document.createElement("dd"); dd.textContent = v;
      receipt.append(dt, dd);
    });
    receipt.hidden = false;
    $("#printReceipt").hidden = false;
    $("#coDone").textContent = t("coDone");
    co.failed = false;
    showStep("3");
    if (animate) {
      gsap.from(icon, { scale: 0, rotation: -90, duration: 0.9, ease: "back.out(2.2)" });
      gsap.from(icon.querySelector("path"), { strokeDasharray: 30, strokeDashoffset: 30, duration: 0.7, delay: 0.35, ease: "power2.out" });
      gsap.from($$("dt, dd", receipt), { opacity: 0, y: 10, stagger: 0.03, duration: 0.4, delay: 0.3 });
    }
    confetti();
    toast(t("toastThanks"));
    renderRaised(true);
    resetPaymentFields();
  } else {
    icon.className = "result-icon fail";
    icon.innerHTML = '<svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7 7 17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
    $("#resultTitle").textContent = t("failTitle");
    $("#resultText").textContent = t("failText");
    receipt.hidden = true;
    $("#printReceipt").hidden = true;
    $("#coDone").textContent = t("tryAgain");
    co.failed = true;
    showStep("3");
    if (animate) gsap.fromTo(icon, { x: -14 }, { x: 0, duration: 0.8, ease: "elastic.out(1.2,0.25)" });
  }
}
function resetPaymentFields() {
  ["#upiId", "#cardNum", "#cardExp", "#cardCvv", "#cardName"].forEach(s => { $(s).value = ""; });
  $("#cpNum").textContent = "•••• •••• •••• ••••"; $("#cpExp").textContent = "MM/YY"; $("#cpName").textContent = "YOUR NAME"; $("#cpBrand").textContent = "CARD"; $("#cpCvv").textContent = "•••";
}
$("#coDone").addEventListener("click", () => { if (co.failed) showStep("2"); else closeCheckout(); });
$("#printReceipt").addEventListener("click", () => window.print());

/* ==================================================================
   TOAST + CONFETTI
   ================================================================== */
const toastEl = $("#toast");
function toast(msg) {
  toastEl.textContent = msg;
  if (!hasGSAP) { toastEl.style.opacity = 1; setTimeout(() => { toastEl.style.opacity = 0; }, 3000); return; }
  gsap.killTweensOf(toastEl);
  gsap.timeline()
    .to(toastEl, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(2)" })
    .to(toastEl, { y: 30, opacity: 0, duration: 0.4, ease: "power2.in" }, "+=3");
}
if (hasGSAP) gsap.set(toastEl, { y: 30, opacity: 0 });

function confetti() {
  if (reduceMotion) return;
  const canvas = $("#confetti"), ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
  ctx.scale(dpr, dpr);
  const colors = ["#f0841f", "#e8b84a", "#8a2d1c", "#ff9e3d", "#fff3d6", "#2f7a4a"];
  const parts = Array.from({ length: 160 }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 120, y: innerHeight * 0.45,
    vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 16 - 6,
    w: 6 + Math.random() * 6, h: 8 + Math.random() * 10,
    r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
    c: colors[(Math.random() * colors.length) | 0], petal: Math.random() < 0.4,
  }));
  let frame = 0;
  (function tick() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    parts.forEach(p => {
      p.vy += 0.38; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
      if (p.petal) { ctx.beginPath(); ctx.ellipse(0, 0, p.w * 0.6, p.h * 0.9, 0, 0, Math.PI * 2); ctx.fill(); }
      else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * 0.6);
      ctx.restore();
    });
    if (++frame < 220) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, innerWidth, innerHeight);
  })();
}

/* ==================================================================
   Dynamic text that depends on language
   ================================================================== */
function refreshDynamicText() {
  setQuickAmount(quickAmount);
  syncCoAmounts();
  $("#coSumCause").textContent = causeLabel(co.cause);
  Music.sync();
  renderRaised(false);
}

/* ==================================================================
   Boot
   ================================================================== */
setQuickAmount(501);
syncCoAmounts();
onScroll();
if (isBot) enterSite(); else runPreloader();
