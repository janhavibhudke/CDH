// TRANSLATIONS
const TRANSLATIONS = {
  en: {
    home:"Home", addWorker:"Join As Worker", findWorker:"Find Worker", login:"logout",About:"About", help:"Help",appTitle: "🌟 Aapka Kaam Aapki Pehchhan",
  welcomeText: "Connecting workers & employers easily.",login1:"login",login2:"login",
  getStarted: "Get Started",
    intro:"Choose a service, fill a few details and get trusted workers nearby — easy for everyone.",
    addDesc:"Register yourself as a worker (Aadhaar photo allowed)", findDesc:"Tell us what you need and where — we show nearby workers",
    loginDesc:"Access your saved requests and profile", helpDesc:"Short videos and tips for registration",
    name:"Name", phone:"Phone", email:"Email (optional)", address:"Address", city:"City", pincode:"Pincode",
    category:"Category", gender:"Gender", experience:"Experience (years)", availability:"Availability",
    aadhaarNo:"Aadhaar Number", aadhaarPhoto:"Upload Aadhaar Photo", profilePhoto:"Profile Photo (optional)",
    submit:"Submit", back:"Back", any:"Any", male:"Male", female:"Female",
    namePl:"Enter name", phonePl:"Enter 10-digit phone", emailPl:"Enter email", addressPl:"Enter address",
    cityPl:"Enter city", pinPl:"Enter pincode", aadhaarPl:"Enter Aadhaar number", availPl:"e.g. 9am-5pm",
    locPl:"Enter city or pincode", contactPl:"Enter your contact number", needTimePl:"e.g. Tomorrow morning",
    selectCategory:"Select Category", location:"Location", search:"Search", searchResultsTitle:"Search results",
    noResults:"No workers found matching your criteria.", addedSuccess:"✅ Worker registered .", addError:"⚠️ Please fill required fields correctly.",
    searchNoContact:"⚠️ Please enter your contact number so we can share results.", loginSuccess:"✅ Login successful .", loginError:"❌ Invalid login details.",
    aboutTitle:"About the App", aboutText:"Aapka Kaam Aapki Pehchaan connects workers and employers. It removes language barriers and helps people find trusted local help.",
    helplineLabel:"Helpline", callHours:"Mon–Sun: 9:00–19:00", emailLabel:"Email", emailText:"We reply within 24 hours.",
    faqLabel:"Quick FAQs", faq1:"How do I register as worker?", faq2:"How to search and contact worker?", faq3:"Is my data safe?",
    pleaseLoginAdd: "⚠️ Please login first before adding a worker.",
    pleaseLoginSearch: "⚠️ Please login first before searching for a worker.",
    invalidPhone: "⚠️ Invalid phone number.",
    invalidEmail: "⚠️ Invalid email.",
    invalidAadhaar: "⚠️ Invalid Aadhaar.",
    serverError: "❌ Server error.",
    noWorkers: "No workers found",
    workersFound: "{count} workers found",
    signupError: "⚠️ Please enter valid details.",
    password:"password",genderPref: "Gender Preference",
   minExperience: "Minimum Experience (yrs)",
  needTime: "When needed",
  contact: "Your Contact Number",plumber: "Plumber",
  siteworker: "Site Worker",
  electrician: "Electrician",
  carpenter: "Carpenter",
  painter: "Painter",
  driver: "Driver",
  cook: "Cook",howItWorksTitle: "How It Works",
  createProfileTitle: "Create Your Profile",
  createProfileText: "Sign up and add your skills, experience, and contact information. Upload a photo and verification documents to build trust.",
  searchTitle: "Search or Get Found",
  searchText: "Workers can showcase their skills while employers can search by location, skill type, and availability.",
  connectTitle: "Connect Directly",
  connectText: "Contact workers directly through phone or message. No middleman fees or complicated booking systems.",
  skillsSupportTitle: "Skills We Support",
  cookText: "With formal training, is proficient in all aspects of food preparation.",
  driverText: "Professional drivers for personal transportation and delivery services.",
  siteworkerText: "Unloading, carrying, and organizing construction materials and supplies.",
  maidText: "Cleaning, cooking, and general household assistance services.",
  electricianText: "Wiring, lighting installation, and electrical repairs by certified professionals.",
  carpenterText: "Custom woodwork, furniture repair, and construction services.",
  maid: "Maid",
  securityguard: "Security Guard",
  gardener: "Gardener",
  other: "Other",

  },
  hi: {
    home:"होम", addWorker:"मज़दूर जोड़ें", findWorker:"मज़दूर खोजें", login:"लॉगआउट", help:"मदद",appTitle: "🌟 आपका काम आपकी पहचान",About:"जानकारी",
  welcomeText: "मज़दूर और नियोक्ताओं को आसानी से जोड़ना।",
  getStarted: "शुरू करें",
    intro:"एक सेवा चुनें, कुछ विवरण भरें और पास के भरोसेमंद मजदूर देखें — सभी के लिए आसान।",
    addDesc:"मज़दूर के रूप में रजिस्टर करें (आधार फोटो स्वीकार्य)", findDesc:"बताएं क्या चाहिए और कहाँ — हम पास के मजदूर दिखाते हैं",
    loginDesc:"अपने रिकॉर्ड और अनुरोध देखें", helpDesc:"रजिस्ट्रेशन के छोटे वीडियो और सुझाव",
    name:"नाम", phone:"फोन", email:"ईमेल (वैकल्पिक)", address:"पता", city:"शहर", pincode:"पिनकोड",
    category:"श्रेणी", gender:"लिंग", experience:"अनुभव (वर्ष)", availability:"उपलब्धता",
    aadhaarNo:"आधार नंबर", aadhaarPhoto:"आधार फोटो अपलोड करें", profilePhoto:"प्रोफ़ाइल फोटो (वैकल्पिक)",
    submit:"जमा करें", back:"वापस", any:"कोई भी", male:"पुरुष", female:"महिला",
    namePl:"पूरा नाम डालें", phonePl:"10 अंकों का फोन", emailPl:"ईमेल डालें", addressPl:"पता डालें",
    cityPl:"शहर डालें", pinPl:"पिनकोड डालें", aadhaarPl:"आधार नंबर डालें", availPl:"जैसे 9am-5pm",
    locPl:"शहर या पिनकोड डालें", contactPl:"अपना संपर्क नंबर डालें", needTimePl:"जैसे कल सुबह",
    selectCategory:"श्रेणी चुनें", location:"स्थान", search:"खोजें", searchResultsTitle:"खोज परिणाम",
    noResults:"आपकी मानदंडों से मेल खाने वाला कोई मजदूर नहीं मिला।", addedSuccess:"✅ मजदूर पंजीकृत ।", addError:"⚠️ कृपया आवश्यक फ़ील्ड सही भरें।",
    searchNoContact:"⚠️ कृपया संपर्क नंबर डालें ताकि हम परिणाम साझा कर सकें।", loginSuccess:"✅ लॉगिन सफल ।", loginError:"❌ गलत विवरण।",
    aboutTitle:"ऐप के बारे में", aboutText:"आपका काम आपकी पहचान कामगारों और रोजगारदाताओं को जोड़ता है। यह भाषा बाधा हटाता है और भरोसेमंद स्थानीय सहायता खोजने में मदद करता है।",
    helplineLabel:"हेल्पलाइन", callHours:"सोम–रवि: 9:00–19:00", emailLabel:"ईमेल", emailText:"हम 24 घंटे में जवाब देते हैं।",
    faqLabel:"त्वरित प्रश्न", faq1:"मैं कामगार के रूप में कैसे रजिस्टर करूं?", faq2:"कामगार को कैसे खोजें और संपर्क करें?", faq3:"क्या मेरा डेटा सुरक्षित है?",
    pleaseLoginAdd: "⚠️ कृपया मज़दूर जोड़ने से पहले लॉगिन करें।",
    pleaseLoginSearch: "⚠️ कृपया मज़दूर खोजने से पहले लॉगिन करें।",
    invalidPhone: "⚠️ अमान्य फ़ोन नंबर।",
    invalidEmail: "⚠️ अमान्य ईमेल।",  howItWorksTitle: "यह कैसे काम करता है",
  createProfileTitle: "अपनी प्रोफ़ाइल बनाएँ",
  createProfileText: "साइन अप करें और अपनी कौशल, अनुभव और संपर्क जानकारी जोड़ें। भरोसा बनाने के लिए फोटो और सत्यापन दस्तावेज़ अपलोड करें।",
  searchTitle: "खोजें या खोजे जाएं",
  searchText: "मज़दूर अपनी कौशल दिखा सकते हैं और नियोक्ता स्थान, कौशल प्रकार और उपलब्धता के आधार पर खोज सकते हैं।",
  connectTitle: "सीधे जुड़ें",
  connectText: "कर्मचारियों से सीधे फ़ोन या संदेश के माध्यम से संपर्क करें। कोई बिचौलिया शुल्क या जटिल बुकिंग प्रणाली नहीं।",
  skillsSupportTitle: "हम जिन कौशलों का समर्थन करते हैं",
  cookText: "औपचारिक प्रशिक्षण के साथ, भोजन तैयारी के सभी पहलुओं में दक्ष।",
  driverText: "व्यक्तिगत परिवहन और डिलीवरी सेवाओं के लिए पेशेवर चालक।",
  siteworkerText: "निर्माण सामग्री और आपूर्ति को उतारना, ले जाना और व्यवस्थित करना।",
  maidText: "सफाई, खाना पकाना और सामान्य घरेलू सहायता सेवाएँ।",
  electricianText: "प्रमाणित पेशेवरों द्वारा वायरिंग, लाइटिंग इंस्टॉलेशन और विद्युत मरम्मत।",
  carpenterText: "कस्टम बढ़ईगिरी, फर्नीचर मरम्मत और निर्माण सेवाएँ।",
    invalidAadhaar: "⚠️ अमान्य आधार।",
    serverError: "❌ सर्वर त्रुटि।",
    noWorkers: "कोई मज़दूर नहीं मिला",
    workersFound: "{count} मज़दूर मिले",
    signupError: "⚠️ कृपया सही जानकारी दर्ज करें।",   password:"पासवर्ड",genderPref: "लिंग प्राथमिकता",
  minExperience: "न्यूनतम अनुभव (वर्ष)",
  needTime: "कब ज़रूरत है",
  contact: "आपका संपर्क नंबर",plumber: "प्लंबर",
  siteworker: "साइट वर्कर",
  electrician: "बिजली मिस्त्री",
  carpenter: "बढ़ई",
  painter: "पेंटर",
  driver: "ड्राइवर",
  cook: "रसोइया",
  maid: "नौकरानी",
  securityguard: "सुरक्षा गार्ड",
  gardener: "माली",
  other: "अन्य",

  },

  // Other languages (mr, bn, ur, ta, te, kn, pa, gu) included similarly:
  mr: { /* Marathi translations (abbreviated) */
    home:"मुख्यपृष्ठ", addWorker:"कामगार जोडा", findWorker:"कामगार शोधा", login:"लॉगआउट", help:"मदत",  appTitle: "🌟 आपलं काम आपली ओळख",
  welcomeText: "कामगार आणि नियोक्ता सहजपणे जोडले जातात.",About:"माहिती",
  getStarted: "सुरू करा",
    intro:"सेवा निवडा, काही तपशील भरा आणि जवळचे कामगार पाहा.",
    addDesc:"कामगार म्हणून नोंदणी करा (आधार फोटो चालेल)", findDesc:"आपल्याला काय आणि कोठे हवे ते सांगा — आम्ही जवळचे कामगार दाखवू",
    loginDesc:"आपले रेकॉर्ड तपासा", helpDesc:"नोंदणीवर छोटे व्हिडिओ आणि टिप्स",
    name:"नाव", phone:"फोन", email:"ईमेल (ऐच्छिक)", address:"पत्ता", city:"शहर", pincode:"पिनकोड",
    category:"वर्ग", gender:"लिंग", experience:"अनुभव (वर्ष)", availability:"उपलब्धता",
    aadhaarNo:"आधार क्रमांक", aadhaarPhoto:"आधार फोटो अपलोड करा", profilePhoto:"प्रोफाइल फोटो (ऐच्छिक)",
    submit:"सबमिट करा", back:"परत", any:"कोणतेही", male:"पुरुष", female:"स्त्री",
    namePl:"पूर्ण नाव", phonePl:"10 अंकांचा फोन", emailPl:"ईमेल", addressPl:"पत्ता", cityPl:"शहर",
    pinPl:"पिनकोड", aadhaarPl:"आधार नोंद करा", availPl:"उदा. 9am-5pm", locPl:"शहर किंवा पिनकोड टाका",
    contactPl:"तुमचा संपर्क क्रमांक", needTimePl:"उदा. उद्या सकाळी", selectCategory:"वर्ग निवडा", location:"ठिकाण",
    search:"शोधा", searchResultsTitle:"शोध निकाल", noResults:"कोणतेही कामगार सापडले नाहीत.", addedSuccess:"✅ कामगार नोंदवला (डेमो).",
    addError:"⚠️ कृपया आवश्यक माहिती भरा.", searchNoContact:"⚠️ कृपया संपर्क क्रमांक द्या.", loginSuccess:"✅ लॉगिन यशस्वी (डेमो).", loginError:"❌ चुकीचे तपशील.",
    aboutTitle:"ॲप विषयी", aboutText:"आपलं काम आपली ओळख कामगारांना आणि नोकरी शोधणाऱ्यांना जोडते.", helplineLabel:"हेल्पलाइन", callHours:"सोम–रवि: 9–19", emailLabel:"ईमेल", emailText:"24 तासांत उत्तर.", faqLabel:"जलद प्रश्न", faq1:"कामगार म्हणून नोंदणी कशी कराल?", faq2:"कामगार कसा शोधाल?", faq3:"माझे डेटा सुरक्षित आहे का?",
  pleaseLoginAdd: "⚠️ कृपया मजूर जोडण्यापूर्वी लॉगिन करा.",
pleaseLoginSearch: "⚠️ कृपया मजूर शोधण्यापूर्वी लॉगिन करा.",
invalidPhone: "⚠️ अवैध फोन नंबर.",
invalidEmail: "⚠️ अवैध ईमेल.",
invalidAadhaar: "⚠️ अवैध आधार.",
serverError: "❌ सर्व्हर त्रुटी.",
noWorkers: "कोणताही मजूर सापडला नाही",
workersFound: "{count} मजूर सापडले",
signupError: "⚠️ कृपया बरोबर माहिती भरा.",
password: "पासवर्ड",
genderPref: "लिंग प्राधान्य",
minExperience: "किमान अनुभव (वर्षे)",
needTime: "कधी हवे",
contact: "तुमचा संपर्क क्रमांक",
plumber: "प्लंबर",
siteworker: "साइट वर्कर",
electrician: "वीजतज्ञ",
carpenter: "सुतार",
painter: "रंगारी",
driver: "चालक",
cook: "स्वयंपाकी",
maid: "मोलकरीण",
securityguard: "सुरक्षा रक्षक",
gardener: "माळी",
other: "इतर",
howItWorksTitle:"कसे काम करते ",
  cookText: "औपचारिक प्रशिक्षणासह, अन्न तयार करण्याच्या सर्व पैलूंमध्ये प्रवीण आहे.",

  },

  bn: {
    home:"হোম", addWorker:"কর্মী যোগ করুন", findWorker:"কর্মী খুঁজুন", login:"লগইন", help:"সাহায্য",
    intro:"একটি সার্ভিস বেছে নিন, কিছু তথ্য দিন এবং নিকটস্থ কর্মী দেখুন।",
    addDesc:"কর্মী হিসাবে রেজিস্টার করুন (আধার ছবি গ্রহণযোগ্য)", findDesc:"আপনি কি এবং কোথায় তা জানালে আমরা নিকটস্থ কর্মী দেখাবো",
    loginDesc:"আপনার রেকর্ড দেখুন", helpDesc:"রেজিস্ট্রেশন নিয়ে ছোট ভিডিও এবং টিপস",
    name:"নাম", phone:"ফোন", email:"ইমেইল (ঐচ্ছিক)", address:"ঠিকানা", city:"শহর", pincode:"পিনকোড",
    category:"বিভাগ", gender:"লিঙ্গ", experience:"অভিজ্ঞতা (বছর)", availability:"উপলব্ধ সময়",
    aadhaarNo:"আধার নম্বর", aadhaarPhoto:"আধার ছবি আপলোড করুন", profilePhoto:"প্রোফাইল ছবি (ঐচ্ছিক)",
    submit:"জমা দিন", back:"ফিরে যান", any:"যেকোনো", male:"পুরুষ", female:"মহিলা",
    namePl:"পূর্ণ নাম", phonePl:"10 সংখ্যার ফোন", emailPl:"ইমেইল", addressPl:"ঠিকানা", cityPl:"শহর",
    pinPl:"পিনকোড", aadhaarPl:"আধার নম্বর", availPl:"উদাহরণ 9am-5pm", locPl:"শহর বা পিনকোড", contactPl:"আপনার যোগাযোগ নম্বর",
    needTimePl:"উদাহরণ: আগামীকাল সকাল", selectCategory:"বিভাগ নির্বাচন করুন", location:"অবস্থান", search:"অনুসন্ধান",
    searchResultsTitle:"ফলাফল", noResults:"কোন কর্মী পাওয়া যায়নি", addedSuccess:"✅ কর্মী রেজিস্টার হয়েছে (ডেমো)।", addError:"⚠️ দয়া করে প্রয়োজনীয় তথ্যগুলো দিন।",
    searchNoContact:"⚠️ অনুগ্রহ করে যোগাযোগ নম্বর দিন।", loginSuccess:"✅ লগইন সফল (ডেমো)।", loginError:"❌ ভুল বিবরণ।",
    aboutTitle:"অ্যাপ সম্পর্কে", aboutText:"আপনার কাজ আপনার পরিচয় কাজিরা ও নিয়োগকর্তাদের সংযুক্ত করে।", helplineLabel:"হেল্পলাইন", callHours:"সোম–রবি 9–19",
    emailLabel:"ই-মেইল", emailText:"২৪ ঘণ্টার মধ্যে উত্তর দেওয়া হবে।", faqLabel:"দ্রুত প্রশ্ন", faq1:"কীভাবে কর্মী হিসেবে নিবন্ধন করবেন?", faq2:"কীভাবে কর্মী খুঁজবেন?", faq3:"আমার ডেটা নিরাপদ কি?",
  pleaseLoginAdd: "⚠️ শ্রমিক যোগ করার আগে লগইন করুন।",
pleaseLoginSearch: "⚠️ শ্রমিক খোঁজার আগে লগইন করুন।",
invalidPhone: "⚠️ অবৈধ ফোন নম্বর।",
invalidEmail: "⚠️ অবৈধ ইমেইল।",
invalidAadhaar: "⚠️ অবৈধ আধার।",
serverError: "❌ সার্ভার ত্রুটি।",
noWorkers: "কোনও শ্রমিক পাওয়া যায়নি",
workersFound: "{count} শ্রমিক পাওয়া গেছে",
signupError: "⚠️ দয়া করে সঠিক তথ্য দিন।",
password: "পাসওয়ার্ড",
genderPref: "লিঙ্গ পছন্দ",
minExperience: "ন্যূনতম অভিজ্ঞতা (বছর)",
needTime: "কখন প্রয়োজন",
contact: "আপনার যোগাযোগ নম্বর",
plumber: "প্লাম্বার",
siteworker: "সাইট কর্মী",
electrician: "ইলেকট্রিশিয়ান",
carpenter: "সুন্দর",
painter: "রঙমিস্ত্রি",
driver: "ড্রাইভার",
cook: "রান্নাবান্না",
maid: "গৃহপরিচারিকা",
securityguard: "নিরাপত্তারক্ষী",
gardener: "মালি",
other: "অন্যান্য",

  },

  ur: {
    home:"ہوم", addWorker:"مزدور شامل کریں", findWorker:"مزدور تلاش کریں", login:"لاگ ان", help:"مدد",
    intro:"ایک سروس منتخب کریں، کچھ تفصیلات دیں اور قریب کے مزدور دیکھیں۔",
    addDesc:"مزدور کے طور پر رجسٹر کریں (آدھار تصویر قبول ہے)", findDesc:"بتائیں کیا چاہیے اور کہاں — ہم قریب کے مزدور دکھائیں گے",
    loginDesc:"اپنے ریکارڈ دیکھیں", helpDesc:"رجسٹریشن کے مختصر ویڈیوز اور مشورے",
    name:"نام", phone:"فون", email:"ای میل (اختیاری)", address:"پتہ", city:"شہر", pincode:"پن کوڈ",
    category:"زمرہ", gender:"جنس", experience:"تجربہ (سال)", availability:"دستیابی",
    aadhaarNo:"آدھار نمبر", aadhaarPhoto:"آدھار تصویر اپ لوڈ کریں", profilePhoto:"پروفائل تصویر (اختیاری)",
    submit:"جمع کریں", back:"واپس", any:"کوئی بھی", male:"مرد", female:"عورت",
    namePl:"پورا نام درج کریں", phonePl:"10 ہندسوں کا فون", emailPl:"ای میل درج کریں", addressPl:"پتہ درج کریں", cityPl:"شہر درج کریں",
    pinPl:"پن کوڈ درج کریں", aadhaarPl:"آدھار نمبر درج کریں", availPl:"مثلاً 9am-5pm", locPl:"شہر یا پن کوڈ درج کریں",
    contactPl:"اپنا رابطہ نمبر درج کریں", needTimePl:"مثلاً کل صبح", selectCategory:"زمرہ منتخب کریں", location:"مقام",
    search:"تلاش", searchResultsTitle:"نتائج", noResults:"کوئی مزدور نہیں ملا", addedSuccess:"✅ مزدور رجسٹرڈ (ڈیمو)。", addError:"⚠️ براہ کرم ضروری فیلڈز بھریں۔",
    searchNoContact:"⚠️ براہ کرم رابطہ نمبر درج کریں۔", loginSuccess:"✅ لاگ ان کامیاب (ڈیمو)。", loginError:"❌ غلط تفصیلات۔",
    aboutTitle:"ایپ کے بارے میں", aboutText:"آپ کا کام آپ کی پہچان مزدوروں اور نوکری دہندگان کو جوڑتا ہے۔", helplineLabel:"ہیلپ لائن", callHours:"پن–ات 9–19", emailLabel:"ای میل", emailText:"24 گھنٹوں میں جواب دیا جاتا ہے۔", faqLabel:"سوالات", faq1:"مزدور کے طور پر رجسٹر کیسے کریں؟", faq2:"مزدور کیسے تلاش کریں؟", faq3:"کیا میرا ڈیٹا محفوظ ہے؟",
  pleaseLoginAdd: "⚠️ براہ کرم مزدور شامل کرنے سے پہلے لاگ ان کریں۔",
pleaseLoginSearch: "⚠️ براہ کرم مزدور تلاش کرنے سے پہلے لاگ ان کریں۔",
invalidPhone: "⚠️ غلط فون نمبر۔",
invalidEmail: "⚠️ غلط ای میل۔",
invalidAadhaar: "⚠️ غلط آدھار۔",
serverError: "❌ سرور کی خرابی۔",
noWorkers: "کوئی مزدور نہیں ملا",
workersFound: "{count} مزدور ملے",
signupError: "⚠️ براہ کرم درست معلومات درج کریں۔",
password: "پاس ورڈ",
genderPref: "صنف کی ترجیح",
minExperience: "کم از کم تجربہ (سال)",
needTime: "کب ضرورت ہے",
contact: "آپ کا رابطہ نمبر",
plumber: "پلمبر",
siteworker: "سائٹ ورکر",
electrician: "الیکٹریشن",
carpenter: "بڑھئی",
painter: "پینٹر",
driver: "ڈرائیور",
cook: "خانساماں",
maid: "ملازمہ",
securityguard: "سیکورٹی گارڈ",
gardener: "مالی",
other: "دیگر",

  },

  ta: {
    home:"முகப்பு", addWorker:"ஊழியரை சேர்க்கவும்", findWorker:"ஊழியரை தேடு", login:"உள்நுழைய", help:"உதவி",
    intro:"ஒரு சேவையை தேர்ந்தெடுத்து சில விவரங்களை நிரப்பி அருகிலுள்ள ஊழியரை காண்க.",
    addDesc:"ஊழியராக பதிவு செய்யவும் (ஆதார் படம் ஏற்றுக் கொள்ளப்படும்)", findDesc:"எங்கே மற்றும் என்ன வேண்டும் என்று சொல்லுங்கள் — நாங்கள் அருகிலுள்ள ஊழியர்களை காட்டு",
    loginDesc:"உங்கள் பதிவுகளைப் பார்க்கவும்", helpDesc:"பதிவு பற்றிய குறுகிய வீடியோக்கள் மற்றும் குறிப்புகள்",
    name:"பெயர்", phone:"தொலைபேசி", email:"மின்னஞ்சல் ( விருப்ப )", address:"முகவரி", city:"நகரம்", pincode:"பின்கோடு",
    category:"வகை", gender:"பாலினம்", experience:"அனுபவம் (ஆண்டுகள்)", availability:"கிடைக்கும் நேரம்",
    aadhaarNo:"ஆதார் எண்", aadhaarPhoto:"ஆதார் படம் பதிவேற்றவும்", profilePhoto:"சுயவிவர படம் (விருப்ப)",
    submit:"சமர்ப்பிக்க", back:"பின்னர்", any:"யாரும்", male:"ஆண்", female:"பெண்",
    namePl:"முழு பெயர்", phonePl:"10 இலக்க தொலைபேசி", emailPl:"மின்னஞ்சல்", addressPl:"முகவரி", cityPl:"நகரம்",
    pinPl:"பின்கோடு", aadhaarPl:"ஆதார் எண்", availPl:"உதா 9am-5pm", locPl:"நகரம் அல்லது பின்கோடு", contactPl:"உங்கள் தொடர்பு எண்",
    needTimePl:"உதா நாளை காலை", selectCategory:"வகை தேர்வு", location:"இடம்",
    search:"தேடு", searchResultsTitle:"முடிவுகள்", noResults:"ஏதாவது வேலைக்காரர் இல்லை", addedSuccess:"✅ பதிவு செய்யப்பட்டது (டெமோ).", addError:"⚠️ தேவையான அனைத்தும் சரியாக நிரப்பவும்.",
    searchNoContact:"⚠️ தயவுசெய்து தொடர்பு எண்ணை உள்ளிடவும்.", loginSuccess:"✅ உள்நுழைவு வெற்றிகரமாகம் (டெமோ).", loginError:"❌ பிழையான விவரங்கள்.",
    aboutTitle:"அப் பற்றி", aboutText:"உங்கள் வேலை உங்கள் அடையாளம் வேலைக்காரர்களை மற்றும் வரும்தோரை இணைக்கிறது.",
  pleaseLoginAdd: "⚠️ தொழிலாளரை சேர்க்கும் முன் உள்நுழையவும்.",
pleaseLoginSearch: "⚠️ தொழிலாளரை தேடும் முன் உள்நுழையவும்.",
invalidPhone: "⚠️ தவறான தொலைபேசி எண்.",
invalidEmail: "⚠️ தவறான மின்னஞ்சல்.",
invalidAadhaar: "⚠️ தவறான ஆதார்.",
serverError: "❌ சர்வர் பிழை.",
noWorkers: "ஊழியர்கள் எவரும் இல்லை",
workersFound: "{count} ஊழியர்கள் கிடைத்தனர்",
signupError: "⚠️ சரியான தகவலை உள்ளிடவும்.",
password: "கடவுச்சொல்",
genderPref: "பாலின விருப்பம்",
minExperience: "குறைந்தபட்ச அனுபவம் (ஆண்டுகள்)",
needTime: "எப்போது தேவை",
contact: "உங்கள் தொடர்பு எண்",
plumber: "குழாய்காரர்",
siteworker: "தள தொழிலாளர்",
electrician: "மின்சாரக் கலைஞர்",
carpenter: "தச்சன்",
painter: "ஓவியர்",
driver: "இயக்குனர்",
cook: "சமையல்காரர்",
maid: "வேலைக்காரி",
securityguard: "பாதுகாப்பு காவலர்",
gardener: "தோட்டக்காரர்",
other: "மற்றவை",

  },

  te: {
    home:"హోమ్", addWorker:"కార్మికుడిని జోడించండి", findWorker:"కార్మికుడు కనుగొనండి", login:"లాగిన్", help:"సహాయం",
    intro:"సర్వీస్ ను ఎంచుకొని కొన్ని వివరాలు ఇవ్వండి మరియు సమీపంలో వారిని కనుగొనండి.",
    addDesc:"కార్మికుడిగా రిజిస్టర్ అవ్వండి (ఆధార్ ఫోటో చెల్లుతుంది)", findDesc:"మీకు ఏమి మరియు ఎక్కడ కావాలో చెప్పండి — సమీప కార్మికులను చూపిస్తాము",
    loginDesc:"మీ రికార్డులను చూడండి", helpDesc:"రెజిస్ట్రేషన్ గురించి చిన్న వీడియోలు మరియు సూచనలు",
    name:"పేరు", phone:"ఫోన్", email:"ఇమెయిల్ (ఐచ్ఛిక)", address:"చిరునామా", city:"నగరం", pincode:"పిన్ కోడ్",
    category:"వర్గం", gender:"లింగం", experience:"అనుభవం (సంవత్సరాలు)", availability:"ఉపలభ్యత",
    aadhaarNo:"ఆధార్ నంబర్", aadhaarPhoto:"ఆధార్ ఫోటో అప్ లోడ్ చేయండి", profilePhoto:"ప్రొఫైల్ ఫోటో (ఐచ్ఛిక)",
    submit:"సమర్పించండి", back:"వెనుకకు", any:"ఏదైనా", male:"పురుషులు", female:"స్త్రీలు",
    namePl:"పూర్తి పేరు", phonePl:"10 అంకెల ఫోన్", emailPl:"ఇమెయిల్", addressPl:"చిరునామా", cityPl:"నగరం",
    pinPl:"పిన్ కోడ్", aadhaarPl:"ఆధార్ నంబర్", availPl:"ఉదా: 9am-5pm", locPl:"నగరం లేదా పిన్ కోడ్", contactPl:"మీ సంప్రదింపు నెంబర్",
    needTimePl:"ఉదా: రేపు ఉదయం", selectCategory:"వర్గం ఎంచుకోండి", location:"వైపు", search:"శోధించండి",
    searchResultsTitle:"ఫలితాలు", noResults:"ఏ కార్మికుడూ కనిపించలేదు", addedSuccess:"✅ నమోదు (డెమో).", addError:"⚠️ దయచేసి అవసరమైన ఫీల్డ్స్ నింపండి.", searchNoContact:"⚠️ దయచేసి మీ నంబర్ ఇవ్వండి.", loginSuccess:"✅ లాగిన్ విజయవంతం (డెమో).", loginError:"❌ తప్పు వివరాలు.",
    aboutTitle:"యాప్ గురించి", aboutText:"మీ పని మీ గుర్తింపు పనిదారులను మరియు రిక్రూటర్లను కనెక్ట్ చేస్తుంది.",
  pleaseLoginAdd: "⚠️ కార్మికుడిని జోడించే ముందు లాగిన్ అవ్వండి.",
pleaseLoginSearch: "⚠️ కార్మికుడిని వెతికే ముందు లాగిన్ అవ్వండి.",
invalidPhone: "⚠️ చెల్లని ఫోన్ నంబర్.",
invalidEmail: "⚠️ చెల్లని ఇమెయిల్.",
invalidAadhaar: "⚠️ చెల్లని ఆధార్.",
serverError: "❌ సర్వర్ లోపం.",
noWorkers: "ఏ కార్మికులు దొరకలేదు",
workersFound: "{count} కార్మికులు దొరికారు",
signupError: "⚠️ దయచేసి సరైన వివరాలు నమోదు చేయండి.",
password: "పాస్వర్డ్",
genderPref: "లింగం ప్రాధాన్యత",
minExperience: "కనీస అనుభవం (సంవత్సరాలు)",
needTime: "ఎప్పుడు కావాలి",
contact: "మీ సంప్రదింపు నంబర్",
plumber: "ప్లంబర్",
siteworker: "సైట్ వర్కర్",
electrician: "ఎలక్ట్రిషియన్",
carpenter: "వడ్రంగి",
painter: "పెయింటర్",
driver: "డ్రైవర్",
cook: "వంటకుడు",
maid: "మెయిడ్",
securityguard: "భద్రతా గార్డు",
gardener: "మాలి",
other: "ఇతర",

  },

  kn: {
    home:"ಮುಖಪುಟ", addWorker:"ಕಾರ್ಮಿಕ ಸೇರಿಸಿ", findWorker:"ಕಾರ್ಮಿಕ ಹುಡುಕಿ", login:"ಲಾಗಿನ್", help:"ಸಹಾಯ",
    intro:"ಒಂದು ಸೇವೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ, ಕೆಲವು ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ ಮತ್ತು ಹತ್ತಿರದ ಕಾರ್ಮಿಕರನ್ನು ನೋಡಿ.",
    addDesc:"ಕಾರ್ಮಿಕನಾಗಿ ನೋಂದಣಿ ಮಾಡಿ (ಆಧಾರ್ ಫೋಟೋ ಸ್ವೀಕರಿಸಲಾಗುತ್ತದೆ)", findDesc:"ನೀವು ಏನು ಮತ್ತು ಎಲ್ಲಿ ಬೇಕು ಎಂದು ಹೇಳಿ — ನಾವು ಹತ್ತಿರದ ಕಾರ್ಮಿಕರನ್ನು ತೋರಿಸುತ್ತೇವೆ",
    loginDesc:"ನಿಮ್ಮ ದಾಖಲುಗಳನ್ನು ನೋಡಿ", helpDesc:"ನೋಂದಣಿ ಕುರಿತ ಚಿಕ್ಕ ವೀಡಿಯೊಗಳು ಮತ್ತು ಸಲಹೆಗಳು",
    name:"ಹೆಸರು", phone:"ಫೋನ್", email:"ಇಮೇಲ್ (ಐಚ್ಛಿಕ)", address:"ವಿಳಾಸ", city:"ನಗರ", pincode:"ಪಿನ್ ಕೋಡ್",
    category:"ವರ್ಗ", gender:"ಲಿಂಗ", experience:"ಅನುಭವ (ವರ್ಷ)", availability:"ಲಭ್ಯತೆ",
    aadhaarNo:"ಆಧಾರ್ ಸಂಖ್ಯೆ", aadhaarPhoto:"ಆಧಾರ್ ಫೋಟೋ ಅಪ್‍ಲೋಡ್ ಮಾಡಿ", profilePhoto:"ಪ್ರೊಫೈಲ್ ಫೋಟೋ (ಐಚ್ಛಿಕ)",
    submit:"ಸಲ್ಲಿಸಿ", back:"ಹಿಂತಿರುಗಿ", any:"ಯಾವುದೇ", male:"ಪುರುಷ", female:"ಸ್ತ್ರೀ",
    namePl:"ಪೂರ್ಣ ಹೆಸರು", phonePl:"10 ಅಂಕಿಯ ಫೋನ್", emailPl:"ಇಮೇಲ್", addressPl:"ವಿಳಾಸ", cityPl:"ನಗರ",
    pinPl:"ಪಿನ್ ಕೋಡ್", aadhaarPl:"ಆಧಾರ್ ಸಂಖ್ಯೆ", availPl:"ಉದಾ: 9am-5pm", locPl:"ನಗರ ಅಥವಾ ಪಿನ್ ಕೋಡ್", contactPl:"ನಿಮ್ಮ ಸಂಪರ್ಕ",
    needTimePl:"ಉದಾ: ನಾಳೆ ಬೆಳಗ್ಗೆ", selectCategory:"ವರ್ಗ ಆಯ್ಕೆಮಾಡಿ", location:"ಸ್ಥಳ", search:"ಹುಡುಕು",
    searchResultsTitle:"ಫಲಿತಾಂಶಗಳು", noResults:"ಯಾವುದೇ ಕಾರ್ಮಿಕರು ಕಂಡುಬಂದಿಲ್ಲ", addedSuccess:"✅ ಕಾರ್ಮಿಕರನ್ನ್ನು ಸೇರಿಸಲಾಗಿದೆ (ಡೆಮೋ).", addError:"⚠️ ದಯವಿಟ್ಟು ಎಲ್ಲಾ ಅಗತ್ಯ ಮಾಹಿತಿಗಳನ್ನು ತುಂಬಿ.", searchNoContact:"⚠️ ದಯವಿಟ್ಟು ಸಂಪರ್ಕ ಸಂಖ್ಯೆಯನ್ನು ನೀಡಿ.", loginSuccess:"✅ ಲಾಗಿನ್ ಯಶಸ್ವಿ (ಡೆಮೋ).", loginError:"❌ ತಪ್ಪು ವಿವರಗಳು.",
    aboutTitle:"ಅ್ಯಪ್ ಬಗ್ಗೆ", aboutText:"ನಿಮ್ಮ ಕೆಲಸ ನಿಮ್ಮ ಪರಿಚಯ ಕಾರ್ಮಿಕರನ್ನೂ ಮತ್ತು ನೇಮಕದವರನ್ನೂ ಸಂಪರ್ಕಿಸುತ್ತದೆ.",pleaseLoginAdd: "⚠️ ಕಾರ್ಮಿಕರನ್ನು ಸೇರಿಸುವ ಮೊದಲು ಲಾಗಿನ್ ಮಾಡಿ.",
pleaseLoginSearch: "⚠️ ಕಾರ್ಮಿಕರನ್ನು ಹುಡುಕುವ ಮೊದಲು ಲಾಗಿನ್ ಮಾಡಿ.",
invalidPhone: "⚠️ ಅಮಾನ್ಯ ಫೋನ್ ಸಂಖ್ಯೆ.",
invalidEmail: "⚠️ ಅಮಾನ್ಯ ಇಮೇಲ್.",
invalidAadhaar: "⚠️ ಅಮಾನ್ಯ ಆಧಾರ್.",
serverError: "❌ ಸರ್ವರ್ ದೋಷ.",
noWorkers: "ಯಾವುದೇ ಕಾರ್ಮಿಕರು ಕಂಡುಬಂದಿಲ್ಲ",
workersFound: "{count} ಕಾರ್ಮಿಕರು ಕಂಡುಬಂದಿದ್ದಾರೆ",
signupError: "⚠️ ದಯವಿಟ್ಟು ಸರಿಯಾದ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.",
password: "ಪಾಸ್ವರ್ಡ್",
genderPref: "ಲಿಂಗ ಆದ್ಯತೆ",
minExperience: "ಕನಿಷ್ಠ ಅನುಭವ (ವರ್ಷಗಳು)",
needTime: "ಎಂದು ಬೇಕು",
contact: "ನಿಮ್ಮ ಸಂಪರ್ಕ ಸಂಖ್ಯೆ",
plumber: "ಪ್ಲಂಬರ್",
siteworker: "ಸೈಟ್ ವರ್ಕರ್",
electrician: "ವಿದ್ಯುತ್ ತಜ್ಞ",
carpenter: "ಮರಗೊಬ್ಬರ",
painter: "ಬಣ್ಣಗಾರ",
driver: "ಡ್ರೈವರ್",
cook: "ಅಡುಗೆಗಾರ",
maid: "ಮೇಡ್",
securityguard: "ಸಿಕ್ಯೂರಿಟಿ ಗಾರ್ಡ್",
gardener: "ಮಾಲಿ",
other: "ಇತರೆ",

  
  },

  pa: {
    home:"ਹੋਮ", addWorker:"ਮਜ਼ਦੂਰ ਜੋੜੋ", findWorker:"ਮਜ਼ਦੂਰ ਲੱਭੋ", login:"ਲੌਗਿਨ", help:"ਸਹਾਇਤਾ",
    intro:"ਇੱਕ ਸੇਵਾ ਚੁਣੋ, ਕੁਝ ਵੇਰਵੇ ਭਰੋ ਅਤੇ ਨੇੜੇ ਮਜ਼ਦੂਰ ਵੇਖੋ।",
    addDesc:"ਮਜ਼ਦੂਰ ਵਜੋਂ ਰਜਿਸਟਰ ਕਰੋ (ਆਧਾਰ ਫੋਟੋ ਚੱਲੂ)", findDesc:"ਦੱਸੋ ਤੁਹਾਨੂੰ ਕੀ ਅਤੇ ਕਿੱਥੇ ਚਾਹੀਦਾ ਹੈ — ਅਸੀਂ ਨੇੜੇ ਦੇ ਮਜ਼ਦੂਰ ਦਿਖਾਵਾਂਗੇ",
    loginDesc:"ਆਪਣੇ ਰਿਕਾਰਡ ਦੇਖੋ", helpDesc:"ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਲਈ ਛੋਟੇ ਵੀਡੀਓ ਅਤੇ ਸੁਝਾਅ",
    name:"ਨਾਂ", phone:"ਫ਼ੋਨ", email:"ਈਮੇਲ (ਇੱਛਿਕ)", address:"ਪਤਾ", city:"ਸ਼ਹਿਰ", pincode:"ਪਿਨਕੋਡ",
    category:"ਸ਼੍ਰੇਣੀ", gender:"ਲਿੰਗ", experience:"ਅਨੁਭਵ (ਸਾਲ)", availability:"ਉਪਲਬਧਤਾ",
    aadhaarNo:"ਆਧਾਰ ਨੰਬਰ", aadhaarPhoto:"ਆਧਾਰ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ", profilePhoto:"ਪ੍ਰੋਫਾਈਲ ਫੋਟੋ (ਵਿਕਲਪਿਕ)",
    submit:"ਜਮ੍ਹਾਂ ਕਰੋ", back:"ਵਾਪਸ", any:"ਕੋਈ ਵੀ", male:"ਮਰਦ", female:"ਔਰਤ",
    namePl:"ਪੂਰਾ ਨਾਮ", phonePl:"10 ਅੰਕ ਫ਼ੋਨ", emailPl:"ਈਮੇਲ", addressPl:"ਪਤਾ", cityPl:"ਸ਼ਹਿਰ",
    pinPl:"ਪਿਨਕੋਡ", aadhaarPl:"ਆਧਾਰ ਨੰਬਰ", availPl:"ਜਿਵੇਂ 9am-5pm", locPl:"ਸ਼ਹਿਰ ਜਾਂ ਪਿਨਕੋਡ", contactPl:"ਸੰਪਰਕ ਨੰਬਰ",
    needTimePl:"ਜਿਵੇਂ ਕੱਲ ਸਵੇਰੇ", selectCategory:"ਸ਼੍ਰੇਣੀ ਚੁਣੋ", location:"ਟਿਕਾਣਾ", search:"ਖੋਜ",
    searchResultsTitle:"ਨਤੀਜੇ", noResults:"ਕੋਈ ਮਜ਼ਦੂਰ ਨਹੀਂ ਮਿਲਿਆ", addedSuccess:"✅ ਰਜਿਸਟਰਡ (ਡੈਮੋ).", addError:"⚠️ ਕਿਰਪਾ ਕਰਕੇ ਸਾਰੇ ਫੀਲਡ ਭਰੋ.", searchNoContact:"⚠️ ਕਿਰਪਾ ਕਰਕੇ ਸੰਪਰਕ ਨੰਬਰ ਦਿਓ.", loginSuccess:"✅ ਲਾਗਇਨ ਸਫਲ (ਡੈਮੋ).", loginError:"❌ ਗਲਤ ਵੇਰਵਾ.", aboutTitle:"ਐਪ ਬਾਰੇ", aboutText:"ਤੁਹਾਡਾ ਕੰਮ ਤੁਹਾਡੀ ਪਛਾਣ ਮਜ਼ਦੂਰਾਂ ਅਤੇ ਭਰਤੀਕਾਰੀਆਂ ਨੂੰ ਜੋੜਦਾ ਹੈ.",
  pleaseLoginAdd: "⚠️ ਕਿਰਪਾ ਕਰਕੇ ਮਜ਼ਦੂਰ ਜੋੜਨ ਤੋਂ ਪਹਿਲਾਂ ਲੌਗਇਨ ਕਰੋ।",
pleaseLoginSearch: "⚠️ ਕਿਰਪਾ ਕਰਕੇ ਮਜ਼ਦੂਰ ਲੱਭਣ ਤੋਂ ਪਹਿਲਾਂ ਲੌਗਇਨ ਕਰੋ।",
invalidPhone: "⚠️ ਗਲਤ ਫ਼ੋਨ ਨੰਬਰ।",
invalidEmail: "⚠️ ਗਲਤ ਈਮੇਲ।",
invalidAadhaar: "⚠️ ਗਲਤ ਆਧਾਰ।",
serverError: "❌ ਸਰਵਰ ਗਲਤੀ।",
noWorkers: "ਕੋਈ ਮਜ਼ਦੂਰ ਨਹੀਂ ਮਿਲਿਆ",
workersFound: "{count} ਮਜ਼ਦੂਰ ਮਿਲੇ",
signupError: "⚠️ ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਵੇਰਵੇ ਦਿਓ।",
password: "ਪਾਸਵਰਡ",
genderPref: "ਲਿੰਗ ਦੀ ਪਸੰਦ",
minExperience: "ਘੱਟੋ-ਘੱਟ ਤਜਰਬਾ (ਸਾਲ)",
needTime: "ਕਦੋਂ ਚਾਹੀਦਾ ਹੈ",
contact: "ਤੁਹਾਡਾ ਸੰਪਰਕ ਨੰਬਰ",
plumber: "ਪਲੰਬਰ",
siteworker: "ਸਾਈਟ ਵਰਕਰ",
electrician: "ਬਿਜਲੀ ਮਿਸਤਰੀ",
carpenter: "ਬੱਠ",
painter: "ਰੰਗਰੇਜ਼",
driver: "ਡਰਾਈਵਰ",
cook: "ਰਸੋਈਆ",
maid: "ਨੌਕਰਾਨੀ",
securityguard: "ਸੁਰੱਖਿਆ ਗਾਰਡ",
gardener: "ਮਾਲੀ",
other: "ਹੋਰ",
},

  gu: {
    home:"હોમ", addWorker:"મજૂર ઉમેરો", findWorker:"મજૂર શોધો", login:"લૉગિન", help:"મદદ",
    intro:"એક સર્વિસ પસંદ કરો, થોડા વિગત ભરો અને નજીકની મજૂર જુઓ.",
    addDesc:"મજૂર તરીકે રજીસ્ટર કરો (આધાર ફોટો માન્ય)", findDesc:"તમારે શું અને ક્યાં જોઈએ તે કહો — અમે નજીકની મજૂરો બતાવશું",
    loginDesc:"તમારા રેકોર્ડ જુઓ", helpDesc:"રજીસ્ટ્રેશન વિશે ટૂંકા વિડિઓ અને સૂચનો",
    name:"નામ", phone:"ફોન", email:"ઇમેઇલ (વૈકલ્પિક)", address:"સરનામું", city:"શહેર", pincode:"પિનકોડ",
    category:"વર્ગ", gender:"લિંગ", experience:"અનુભવ (વર્ષ)", availability:"ઉપલબ્ધતા",
    aadhaarNo:"આધાર નંબર", aadhaarPhoto:"આધાર ફોટો અપલોડ કરો", profilePhoto:"પ્રોફાઇલ ફોટો (વૈકલ્પિક)",
    submit:"સબમિટ કરો", back:"પાછા", any:"કોઈ", male:"પુરુષ", female:"સ્ત્રી",
    namePl:"પૂર્ણ નામ દાખલ કરો", phonePl:"10 અંક ફોન", emailPl:"ઇમેઇલ", addressPl:"સરનામું", cityPl:"શહેર",
    pinPl:"પિનકોડ", aadhaarPl:"આધાર નંબર", availPl:"ઉદાહરણ 9am-5pm", locPl:"શહેર અથવા પિનકોડ", contactPl:"તમારો સંપર્ક નંબર",
    needTimePl:"ઉદાહરણ:કાલે સવારે", selectCategory:"વર્ગ પસંદ કરો", location:"સ્થળ", search:"શોધો",
    searchResultsTitle:"પરિણામ", noResults:"કોઇ મજૂર મળ્યો નહીં", addedSuccess:"✅ રજીસ્ટર્ડ (ડેમો).", addError:"⚠️ કૃપા કરી જરૂરી ફીલ્ડ ભરો.", searchNoContact:"⚠️ કૃપા કરી સંપર્ક નંબર આપો.", loginSuccess:"✅ લૉગિન સફળ (ડેમો).", loginError:"❌ ખોટા ડિટેઇલ્સ.", aboutTitle:"એપ વિશે", aboutText:"તમારી નોકરી તમારી ઓળખ કામદારો અને નોકરી આપનારને જોડે છે.",
  pleaseLoginAdd: "⚠️ કૃપા કરીને મજૂર ઉમેરતા પહેલા લૉગિન કરો.",
pleaseLoginSearch: "⚠️ કૃપા કરીને મજૂર શોધતા પહેલા લૉગિન કરો.",
invalidPhone: "⚠️ અમાન્ય ફોન નંબર.",
invalidEmail: "⚠️ અમાન્ય ઇમેઇલ.",
invalidAadhaar: "⚠️ અમાન્ય આધાર.",
serverError: "❌ સર્વર ભૂલ.",
noWorkers: "કોઈ મજૂર મળ્યો નથી",
workersFound: "{count} મજૂર મળ્યા",
signupError: "⚠️ કૃપા કરીને સાચી માહિતી આપો.",
password: "પાસવર્ડ",
genderPref: "લિંગની પસંદગી",
minExperience: "ન્યૂનતમ અનુભવ (વર્ષો)",
needTime: "ક્યારે જરૂરી છે",
contact: "તમારો સંપર્ક નંબર",
plumber: "પ્લમ્બર",
siteworker: "સાઇટ વર્કર",
electrician: "ઇલેક્ટ્રિશિયન",
carpenter: "સુતરાઉ",
painter: "પેઈન્ટર",
driver: "ડ્રાઇવર",
cook: "રસોઇયા",
maid: "નોકરાણી",
securityguard: "સિક્યુરિટી ગાર્ડ",
gardener: "માળી",
other: "અન્ય",

  }
};

function t(key, vars = {}) {
  const lang = localStorage.getItem("ak_lang") || "en";
  let str =
    (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) ||
    TRANSLATIONS["en"][key] ||
    key;

  Object.keys(vars).forEach(k => {
    str = str.replace(`{${k}}`, vars[k]);
  });

  return str;
}




// Apply translations
function applyTranslations(lang){
  const dict = TRANSLATIONS[lang] || TRANSLATIONS['en'];
  document.querySelectorAll('[data-key]').forEach(el=>{
    const k = el.getAttribute('data-key');
    if(dict[k]) el.textContent = dict[k];
  });
  document.querySelectorAll('[data-pl]').forEach(el=>{
    const k = el.getAttribute('data-pl');
    if(dict[k]) el.placeholder = dict[k];
  });

  // translate category option text in selects
  ['aw_category','fw_category'].forEach(id=>{
    const sel = document.getElementById(id);
    if(!sel) return;
    Array.from(sel.options).forEach(opt=>{
      const cat = opt.getAttribute('data-cat') || opt.value;
      const key = cat.toLowerCase().replace(/\s+/g,'');
      if(dict[key]) opt.textContent = dict[key];
      else opt.textContent = cat;
    });
  });

  // translate about text
  if(dict.aboutTitle) document.querySelectorAll('[data-key="aboutTitle"]').forEach(e=> e.textContent = dict.aboutTitle);
  if(dict.aboutText) document.querySelectorAll('[data-key="aboutText"]').forEach(e=> e.textContent = dict.aboutText);
}

// init language selector
// ---------- Safe init language selector (replace the old block) ----------
const LANGS = {en:'English', hi:'हिन्दी', mr:'मराठी', bn:'বাংলা', ur:'اردو', ta:'தமிழ்', te:'తెలుగు', kn:'ಕನ್ನಡ', pa:'ਪੰਜਾਬੀ', gu:'ગુજરાતી'};

(function initLangsAndApply() {
  const saved = localStorage.getItem('ak_lang') || 'en';

  const langSelect = document.getElementById('langSelect');
  if (langSelect) {
    // populate selector only if present on the page
    Object.entries(LANGS).forEach(([code, label]) => {
      const o = document.createElement('option');
      o.value = code;
      o.textContent = label;
      langSelect.appendChild(o);
    });
    langSelect.value = saved;

    langSelect.addEventListener('change', (e) => {
      const lang = e.target.value;
      localStorage.setItem('ak_lang', lang);
      location.reload();
    });
  }

  // apply translations for the current page (safe, even if selector is absent)
  if (typeof applyTranslations === 'function') {
    applyTranslations(saved);
  }
})();
