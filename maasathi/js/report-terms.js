/* =====================================================================
 * report-terms.js — "Report ke shabd samjho"
 * ---------------------------------------------------------------------
 * A pregnancy report from an Indian clinic is printed in English, with
 * abbreviations a first-time mother has no reason to know: FH, Hb, AFI,
 * GPPD, NT. This card explains what each one measures and what to ask
 * the doctor about it.
 *
 * Deliberately NOT included: normal ranges. Ranges differ by lab, by
 * trimester and by the woman's history, and a wrong number here would
 * do real harm. The card says so at the bottom and points to the doctor.
 *
 * Everything is in this file, not in js/i18n/*.js, so the glossary can be
 * edited in one place. The UI labels live under `ui` per language.
 * ===================================================================== */

window.REPORT_TERMS = {

  hi: {
    ui: {
      title: 'Report ke shabd samjho',
      intro: 'Report par jo angrezi shabd likhe hote hain, unka matlab.',
      search: 'Shabd dhundo — jaise FH, Hb, AFI',
      empty: 'Yeh shabd nahi mila. Doosra try karein.',
      note: 'Normal range aapke doctor batayenge — lab aur hafte ke hisaab se badalti hai. Yeh sirf shabdon ka matlab hai.'
    },
    terms: [
      { t: 'FH — Fundal height', m: 'Pet ke upar se naapi gayi uterus ki oonchai, cm me. Aam taur par hafte ke barabar hoti hai.' },
      { t: 'Hb — Haemoglobin', m: 'Khoon me iron ki maatra. Kam ho to anaemia aur thakaan lagti hai.' },
      { t: 'BP — Blood pressure', m: 'Khoon ka dabav. Zyada ho to doctor turant dekhta hai.' },
      { t: 'FHR — Fetal heart rate', m: 'Baby ke dil ki dhadkan, ek minute me kitni baar.' },
      { t: 'AFI — Amniotic fluid index', m: 'Baby ke aas-paas ke paani ki maatra.' },
      { t: 'NT — Nuchal translucency', m: '11-14 hafte ke scan me gardan ki naap — baby ki jaanch ke liye.' },
      { t: 'BPD / HC / AC / FL', m: 'Ultrasound me baby ke sar, pet aur haddi ki naap.' },
      { t: 'Placenta grade', m: 'Placenta kitna mature hua hai — 0 se 3 tak.' },
      { t: 'GCT / OGTT', m: 'Sugar ka test — pregnancy me sugar hai ya nahi.' },
      { t: 'LMP / EDD', m: 'LMP aakhri period ki pehli taareekh. EDD delivery ki andaazan date.' },
      { t: 'GPPD / PAPP-A', m: 'Pehle trimester ke khoon ke test — baby me risk check karne ke liye.' },
      { t: 'Cephalic / Breech', m: 'Baby ka rukh. Cephalic matlab sar neeche, breech matlab pair neeche.' }
    ]
  },

  en: {
    ui: {
      title: 'Understand your report',
      intro: 'What the English words on your pregnancy report mean.',
      search: 'Search a term — e.g. FH, Hb, AFI',
      empty: 'No match. Try another spelling.',
      note: 'Your doctor gives the normal range — it changes with the lab and the week. This only explains the words.'
    },
    terms: [
      { t: 'FH — Fundal height', m: 'Height of the uterus measured from the belly, in cm. Usually close to the number of weeks.' },
      { t: 'Hb — Haemoglobin', m: 'Iron level in your blood. Low means anaemia and tiredness.' },
      { t: 'BP — Blood pressure', m: 'Pressure in your blood vessels. High BP is something the doctor acts on quickly.' },
      { t: 'FHR — Fetal heart rate', m: 'How many times the baby\u2019s heart beats in a minute.' },
      { t: 'AFI — Amniotic fluid index', m: 'How much fluid there is around the baby.' },
      { t: 'NT — Nuchal translucency', m: 'A measurement at the neck on the 11-14 week scan, used to check the baby.' },
      { t: 'BPD / HC / AC / FL', m: 'Ultrasound measurements of the baby\u2019s head, tummy and thigh bone.' },
      { t: 'Placenta grade', m: 'How mature the placenta is, from 0 to 3.' },
      { t: 'GCT / OGTT', m: 'Sugar tests, to check for diabetes in pregnancy.' },
      { t: 'LMP / EDD', m: 'LMP is the first day of your last period. EDD is the estimated delivery date.' },
      { t: 'GPPD / PAPP-A', m: 'First-trimester blood tests used to check the baby\u2019s risk.' },
      { t: 'Cephalic / Breech', m: 'Which way the baby lies. Cephalic means head down, breech means bottom down.' }
    ]
  },

  hiDeva: {
    ui: {
      title: "रिपोर्ट के शब्दों को समझें",
      intro: "रिपोर्ट में लिखे गए अंग्रेज़ी शब्दों का मतलब।",
      search: "शब्द खोजें — जैसे FH, Hb, AFI",
      empty: "यह शब्द नहीं मिला। कृपया एक और प्रयास करें।",
      note: "सामान्य रेंज के बारे में आपके डॉक्टर आपको बताएँगे — लैब और हफ़्ते के अनुसार यह बदलती है। यह केवल शब्दों का अर्थ है।"
    },
    terms: [
      { t: "FH — Fundal height", m: "पेट के ऊपर से मापी गई गर्भाशय की ऊँचाई, सेमी में। यह आमतौर पर हफ़्ते के बराबर होती है।" },
      { t: "Hb — Haemoglobin", m: "खून में आयरन की मात्रा। कम होने पर एनीमिया और थकान महसूस होती है।" },
      { t: "BP — Blood pressure", m: "ब्लड प्रेशर। ज़्यादा होने पर डॉक्टर तुरंत जाँच करते हैं।" },
      { t: "FHR — Fetal heart rate", m: "बच्चे के दिल की धड़कन, एक मिनट में कितनी बार।" },
      { t: "AFI — Amniotic fluid index", m: "बच्चे के चारों ओर पानी की मात्रा।" },
      { t: "NT — Nuchal translucency", m: "11-14 हफ़्ते के स्कैन में गर्दन का माप — बच्चे की जाँच के लिए।" },
      { t: "BPD / HC / AC / FL", m: "अल्ट्रासाउंड में बच्चे के सिर, पेट और हड्डियों का माप।" },
      { t: "Placenta grade", m: "प्लेसेंटा कितना मैच्योर हुआ है — 0 से 3 तक।" },
      { t: "GCT / OGTT", m: "शुगर टेस्ट — गर्भावस्था में शुगर है या नहीं।" },
      { t: "LMP / EDD", m: "LMP पिछली पीरियड की पहली तारीख। EDD डिलीवरी की अनुमानित तारीख।" },
      { t: "GPPD / PAPP-A", m: "पहले ट्राइमेस्टर के ब्लड टेस्ट — बच्चे में जोखिम जाँचने के लिए।" },
      { t: "Cephalic / Breech", m: "बच्चे की स्थिति। Cephalic का मतलब सिर नीचे, breech का मतलब पैर नीचे।" }
    ]
  },

  pa: {
    ui: {
      title: "ਰਿਪੋਰਟ ਦੇ ਸ਼ਬਦ ਸਮਝੋ",
      intro: "ਰਿਪੋਰਟ 'ਤੇ ਲਿਖੇ ਅੰਗਰੇਜ਼ੀ ਸ਼ਬਦਾਂ ਦਾ ਮਤਲਬ।",
      search: "ਸ਼ਬਦ ਲੱਭੋ — ਜਿਵੇਂ FH, Hb, AFI",
      empty: "ਇਹ ਸ਼ਬਦ ਨਹੀਂ ਮਿਲਿਆ। ਦੂਜਾ ਅਜ਼ਮਾਓ।",
      note: "ਆਮ ਰੇਂਜ ਤੁਹਾਡੇ ਡਾਕਟਰ ਦੱਸਣਗੇ — ਲੈਬ ਅਤੇ ਹਫ਼ਤੇ ਦੇ ਹਿਸਾਬ ਨਾਲ ਬਦਲਦੀ ਹੈ। ਇਹ ਸਿਰਫ਼ ਸ਼ਬਦਾਂ ਦਾ ਮਤਲਬ ਹੈ।"
    },
    terms: [
      { t: "FH — Fundal height", m: "ਢਿੱਡ ਦੇ ਉੱਪਰੋਂ ਮਾਪੀ ਗਈ ਬੱਚੇਦਾਨੀ ਦੀ ਉਚਾਈ, cm ਵਿੱਚ। ਆਮ ਤੌਰ 'ਤੇ ਹਫ਼ਤੇ ਦੇ ਬਰਾਬਰ ਹੁੰਦੀ ਹੈ।" },
      { t: "Hb — Haemoglobin", m: "ਖੂਨ ਵਿੱਚ ਆਇਰਨ ਦੀ ਮਾਤਰਾ। ਘੱਟ ਹੋਣ 'ਤੇ ਅਨੀਮੀਆ ਅਤੇ ਥਕਾਵਟ ਮਹਿਸੂਸ ਹੁੰਦੀ ਹੈ।" },
      { t: "BP — Blood pressure", m: "ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ। ਜ਼ਿਆਦਾ ਹੋਣ 'ਤੇ ਡਾਕਟਰ ਤੁਰੰਤ ਚੈੱਕ ਕਰਦਾ ਹੈ।" },
      { t: "FHR — Fetal heart rate", m: "ਬੱਚੇ ਦੇ ਦਿਲ ਦੀ ਧੜਕਣ, ਇੱਕ ਮਿੰਟ ਵਿੱਚ ਕਿੰਨੀ ਵਾਰ।" },
      { t: "AFI — Amniotic fluid index", m: "ਬੱਚੇ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਪਾਣੀ ਦੀ ਮਾਤਰਾ।" },
      { t: "NT — Nuchal translucency", m: "11-14 ਹਫ਼ਤਿਆਂ ਦੇ ਸਕੈਨ ਵਿੱਚ ਗਰਦਨ ਦਾ ਮਾਪ — ਬੱਚੇ ਦੀ ਜਾਂਚ ਲਈ।" },
      { t: "BPD / HC / AC / FL", m: "ਅਲਟਰਾਸਾਊਂਡ ਵਿੱਚ ਬੱਚੇ ਦੇ ਸਿਰ, ਢਿੱਡ ਅਤੇ ਹੱਡੀ ਦਾ ਮਾਪ।" },
      { t: "Placenta grade", m: "ਪਲੈਸੈਂਟਾ ਕਿੰਨਾ ਮੈਚਿਓਰ ਹੋਇਆ ਹੈ — 0 ਤੋਂ 3 ਤੱਕ।" },
      { t: "GCT / OGTT", m: "ਸ਼ੂਗਰ ਦਾ ਟੈਸਟ — ਪ੍ਰੈਗਨੈਂਸੀ ਵਿੱਚ ਸ਼ੂਗਰ ਹੈ ਜਾਂ ਨਹੀਂ।" },
      { t: "LMP / EDD", m: "LMP ਆਖਰੀ ਪੀਰੀਅਡ ਦੀ ਪਹਿਲੀ ਤਾਰੀਖ। EDD ਡਿਲੀਵਰੀ ਦੀ ਅੰਦਾਜ਼ਨ ਤਾਰੀਖ।" },
      { t: "GPPD / PAPP-A", m: "ਪਹਿਲੇ ਟ੍ਰਾਈਮੈਸਟਰ ਦੇ ਖੂਨ ਦੇ ਟੈਸਟ — ਬੱਚੇ ਵਿੱਚ ਰਿਸਕ ਚੈੱਕ ਕਰਨ ਲਈ।" },
      { t: "Cephalic / Breech", m: "ਬੱਚੇ ਦੀ ਸਥਿਤੀ। Cephalic ਦਾ ਮਤਲਬ ਸਿਰ ਹੇਠਾਂ, breech ਦਾ ਮਤਲਬ ਪੈਰ ਹੇਠਾਂ।" }
    ]
  },

  bn: {
    ui: {
      title: "রিপোর্টের শব্দগুলো বুঝুন",
      intro: "রিপোর্টে লেখা ইংরেজি শব্দগুলোর মানে।",
      search: "শব্দ খুঁজুন — যেমন FH, Hb, AFI",
      empty: "এই শব্দটা পাওয়া যায়নি। অন্য একটি চেষ্টা করুন।",
      note: "স্বাভাবিক রেঞ্জ আপনার ডাক্তারই বলে দেবেন — ল্যাব এবং সপ্তাহের ওপর ভিত্তি করে এটি পরিবর্তিত হয়। এটি শুধু শব্দগুলোর মানে।"
    },
    terms: [
      { t: "FH — Fundal height", m: "পেটের ওপর দিক থেকে মাপা জরায়ুর উচ্চতা, cm-এ। সাধারণত এটি সপ্তাহের সমান হয়।" },
      { t: "Hb — Haemoglobin", m: "রক্তে আয়রনের পরিমাণ। কম হলে রক্তাল্পতা এবং ক্লান্তি দেখা দেয়।" },
      { t: "BP — Blood pressure", m: "রক্তের চাপ। বেশি হলে ডাক্তার সাথে সাথে খেয়াল রাখেন।" },
      { t: "FHR — Fetal heart rate", m: "শিশুর হৃদস্পন্দন, এক মিনিটে কতবার।" },
      { t: "AFI — Amniotic fluid index", m: "শিশুর চারপাশের জলের পরিমাণ।" },
      { t: "NT — Nuchal translucency", m: "১১-১৪ সপ্তাহের স্ক্যানে ঘাড়ের মাপ — শিশুর পরীক্ষার জন্য।" },
      { t: "BPD / HC / AC / FL", m: "আল্ট্রাসাউন্ডে শিশুর মাথা, পেট এবং হাড়ের মাপ।" },
      { t: "Placenta grade", m: "প্ল্যাসেন্টা কতটা পরিণত হয়েছে — ০ থেকে ৩ পর্যন্ত।" },
      { t: "GCT / OGTT", m: "সুগারের পরীক্ষা — গর্ভাবস্থায় সুগার আছে কি না।" },
      { t: "LMP / EDD", m: "LMP শেষ পিরিয়ডের প্রথম তারিখ। EDD ডেলিভারির আনুমানিক তারিখ।" },
      { t: "GPPD / PAPP-A", m: "প্রথম ট্রাইমেস্টারের রক্ত পরীক্ষা — শিশুর ঝুঁকি পরীক্ষা করার জন্য।" },
      { t: "Cephalic / Breech", m: "শিশুর অবস্থান। Cephalic মানে মাথা নিচের দিকে, breech মানে পা নিচের দিকে।" }
    ]
  },

  mr: {
    ui: {
      title: "रिपोर्टमधील शब्द समजून घ्या",
      intro: "रिपोर्टवर लिहिलेल्या इंग्रजी शब्दांचा अर्थ.",
      search: "शब्द शोधा — जसे की FH, Hb, AFI",
      empty: "हा शब्द सापडला नाही. कृपया दुसरा प्रयत्न करा.",
      note: "सामान्य श्रेणी तुमचे डॉक्टर सांगतील — लॅब आणि आठवड्यानुसार बदलते. हे फक्त शब्दांचे अर्थ आहेत."
    },
    terms: [
      { t: "FH — Fundal height", m: "पोटाच्या वरून मोजलेली गर्भाशयाची उंची, सेमी मध्ये. साधारणपणे आठवड्याइतकी असते." },
      { t: "Hb — Haemoglobin", m: "रक्तातील लोहाचे प्रमाण. कमी असल्यास ॲनिमिया आणि थकवा जाणवतो." },
      { t: "BP — Blood pressure", m: "रक्ताचा दाब. जास्त असल्यास डॉक्टर त्वरित लक्ष देतात." },
      { t: "FHR — Fetal heart rate", m: "बाळाच्या हृदयाचे ठोके, एका मिनिटात किती वेळा." },
      { t: "AFI — Amniotic fluid index", m: "बाळाच्या आजूबाजूच्या पाण्याचे प्रमाण." },
      { t: "NT — Nuchal translucency", m: "११-१४ आठवड्यांच्या स्कॅनमध्ये मानेचे मोजमाप — बाळाच्या तपासणीसाठी." },
      { t: "BPD / HC / AC / FL", m: "अल्ट्रासाऊंडमध्ये बाळाचे डोके, पोट आणि हाडांचे मोजमाप." },
      { t: "Placenta grade", m: "प्लैसेंटा किती परिपक्व झाले आहे — ० ते ३ पर्यंत." },
      { t: "GCT / OGTT", m: "साखरेची चाचणी — गर्भधारणेदरम्यान शुगर आहे की नाही." },
      { t: "LMP / EDD", m: "LMP शेवटच्या पाळीची पहिली तारीख. EDD डिलिव्हरीची अंदाजित तारीख." },
      { t: "GPPD / PAPP-A", m: "पहिल्या तिमाहीतील रक्ताच्या चाचण्या — बाळातील धोके तपासण्यासाठी." },
      { t: "Cephalic / Breech", m: "बाळाची स्थिती. सेफॅलिक म्हणजे डोके खाली, ब्रीच म्हणजे पाय खाली." }
    ]
  },

  gu: {
    ui: {
      title: "રિપોર્ટના શબ્દો સમજો",
      intro: "રિપોર્ટમાં લખેલા અંગ્રેજી શબ્દોનો અર્થ.",
      search: "શબ્દ શોધો — જેમ કે FH, Hb, AFI",
      empty: "આ શબ્દ મળ્યો નથી. બીજું અજમાવો.",
      note: "સામાન્ય રેન્જ તમારા ડૉક્ટર જણાવશે — લેબ અને અઠવાડિયા મુજબ બદલાય છે. આ ફક્ત શબ્દોનો અર્થ છે."
    },
    terms: [
      { t: "FH — Fundal height", m: "પેટની ઉપરથી માપવામાં આવેલી ગર્ભાશયની ઊંચાઈ, સેમીમાં. સામાન્ય રીતે અઠવાડિયા જેટલી હોય છે." },
      { t: "Hb — Haemoglobin", m: "લોહીમાં આયર્નનું પ્રમાણ. ઓછું હોય તો એનીમિયા અને થાક લાગે છે." },
      { t: "BP — Blood pressure", m: "લોહીનું દબાણ. વધારે હોય તો ડૉક્ટર તરત તપાસ કરે છે." },
      { t: "FHR — Fetal heart rate", m: "બાળકના હૃદયના ધબકારા, એક મિનિટમાં કેટલી વાર." },
      { t: "AFI — Amniotic fluid index", m: "બાળકની આસપાસના પાણીનું પ્રમાણ." },
      { t: "NT — Nuchal translucency", m: "11-14 અઠવાડિયાના સ્કેનમાં ગરદનનું માપ — બાળકની તપાસ માટે." },
      { t: "BPD / HC / AC / FL", m: "અલ્ટ્રાસાઉન્ડમાં બાળકના માથા, પેટ અને હાડકાનું માપ." },
      { t: "Placenta grade", m: "પ્લેસેન્ટા કેટલું મેચ્યોર થયું છે — 0 થી 3 સુધી." },
      { t: "GCT / OGTT", m: "સુગરનો ટેસ્ટ — પ્રેગ્નન્સીમાં સુગર છે કે નહીં." },
      { t: "LMP / EDD", m: "LMP છેલ્લા પિરિયડની પહેલી તારીખ. EDD ડિલિવરીની અંદાજિત તારીખ." },
      { t: "GPPD / PAPP-A", m: "પહેલા ટ્રાઇમેસ્ટરના લોહીના ટેસ્ટ — બાળકમાં જોખમ તપાસવા માટે." },
      { t: "Cephalic / Breech", m: "બાળકની સ્થિતિ. Cephalic એટલે માથું નીચે, breech એટલે પગ નીચે." }
    ]
  },

  ta: {
    ui: {
      title: "ரிப்போர்ட்ல இருக்கிற வார்த்தைகளை புரிஞ்சுக்கோங்க",
      intro: "ரிப்போர்ட்ல இருக்கிற இங்கிலீஷ் வார்த்தைகளோட அர்த்தம்.",
      search: "வார்த்தைகளை தேடுங்க — FH, Hb, AFI மாதிரி",
      empty: "இந்த வார்த்தை கிடைக்கல. வேற ஒன்னு முயற்சி பண்ணுங்க.",
      note: "சாதாரண அளவு உங்க டாக்டர்தான் சொல்லுவாங்க — லேப் மற்றும் வாரத்தைப் பொறுத்து மாறும். இது வார்த்தைகளோட அர்த்தம் மட்டும்தான்."
    },
    terms: [
      { t: "FH — Fundal height", m: "வயித்துக்கு மேல அளக்கப்பட்ட கர்ப்பப்பையின் உயரம், cm-ல். பொதுவா வாரத்துக்கு சமமா இருக்கும்." },
      { t: "Hb — Haemoglobin", m: "ரத்தத்துல இருக்கிற இரும்புச்சத்தின் அளவு. குறைஞ்சா ரத்தசோகை மற்றும் சோர்வு ஏற்படும்." },
      { t: "BP — Blood pressure", m: "ரத்த அழுத்தம். அதிகமா இருந்தா டாக்டர் உடனே கவனிப்பாங்க." },
      { t: "FHR — Fetal heart rate", m: "குழந்தையோட இதயத் துடிப்பு, ஒரு நிமிஷத்துக்கு எத்தனை தடவை." },
      { t: "AFI — Amniotic fluid index", m: "குழந்தையை சுத்தி இருக்கிற நீரின் அளவு." },
      { t: "NT — Nuchal translucency", m: "11-14 வார ஸ்கேன்ல கழுத்தோட அளவு — குழந்தையை பரிசோதிக்க." },
      { t: "BPD / HC / AC / FL", m: "அல்ட்ராசவுண்ட்ல குழந்தையோட தலை, வயிறு மற்றும் எலும்போட அளவு." },
      { t: "Placenta grade", m: "ப்ளசென்டா எந்த அளவுக்கு வளர்ந்திருக்கு — 0 முதல் 3 வரை." },
      { t: "GCT / OGTT", m: "சர்க்கரை பரிசோதனை — கர்ப்ப காலத்துல சர்க்கரை இருக்கா இல்லையான்னு பார்க்க." },
      { t: "LMP / EDD", m: "LMP கடைசி மாதவிடாய் வந்த முதல் தேதி. EDD பிரசவிக்க எதிர்பார்க்கப்படும் தேதி." },
      { t: "GPPD / PAPP-A", m: "முதல் ட்ரைமெஸ்டர் ரத்தப் பரிசோதனைகள் — குழந்தைக்கு இருக்கிற ஆபத்துகளை சரிபார்க்க." },
      { t: "Cephalic / Breech", m: "குழந்தையோட நிலை. செஃபாலிக் (Cephalic)னா தலை கீழேயும், பிரீச் (breech)னா கால் கீழேயும் இருக்கும்னு அர்த்தம்." }
    ]
  },

  te: {
    ui: {
      title: "రిపోర్ట్ లోని పదాలను అర్థం చేసుకోండి",
      intro: "రిపోర్ట్‌లో రాసి ఉన్న ఇంగ్లీష్ పదాల అర్థం.",
      search: "పదాలను వెతకండి — ఉదాహరణకు FH, Hb, AFI",
      empty: "ఈ పదం దొరకలేదు. మరోసారి ప్రయత్నించండి.",
      note: "సాధారణ పరిధిని మీ డాక్టర్ చెబుతారు — ల్యాబ్ మరియు వారాలను బట్టి మారుతుంది. ఇది కేవలం పదాల అర్థం మాత్రమే."
    },
    terms: [
      { t: "FH — Fundal height", m: "కడుపు పైభాగం నుండి కొలిచిన గర్భాశయం ఎత్తు, సెం.మీ.లలో. సాధారణంగా వారాలకు సమానంగా ఉంటుంది." },
      { t: "Hb — Haemoglobin", m: "రక్తంలో ఇనుము పరిమాణం. తక్కువగా ఉంటే రక్తహీనత మరియు అలసట వస్తుంది." },
      { t: "BP — Blood pressure", m: "రక్తపోటు. ఎక్కువగా ఉంటే డాక్టర్ వెంటనే చూస్తారు." },
      { t: "FHR — Fetal heart rate", m: "బిడ్డ గుండె చప్పుడు, నిమిషానికి ఎన్నిసార్లు." },
      { t: "AFI — Amniotic fluid index", m: "బిడ్డ చుట్టూ ఉన్న నీటి పరిమాణం." },
      { t: "NT — Nuchal translucency", m: "11-14 వారాల స్కాన్‌లో మెడ కొలత — బిడ్డను పరీక్షించడానికి." },
      { t: "BPD / HC / AC / FL", m: "అల్ట్రాసౌండ్‌లో బిడ్డ తల, కడుపు మరియు ఎముకల కొలత." },
      { t: "Placenta grade", m: "ప్లాసెంటా ఎంత పరిపక్వత చెందింది — 0 నుండి 3 వరకు." },
      { t: "GCT / OGTT", m: "షుగర్ పరీక్ష — గర్భధారణ సమయంలో షుగర్ ఉందా లేదా అని." },
      { t: "LMP / EDD", m: "LMP చివరి పీరియడ్ మొదటి తేదీ. EDD డెలివరీ అంచనా తేదీ." },
      { t: "GPPD / PAPP-A", m: "మొదటి త్రైమాసిక రక్త పరీక్షలు — బిడ్డలో ప్రమాదాన్ని తనిఖీ చేయడానికి." },
      { t: "Cephalic / Breech", m: "బిడ్డ స్థానం. సెఫాలిక్ అంటే తల కిందకు, బ్రీచ్ అంటే పాదాలు కిందకు అని అర్థం." }
    ]
  },

  kn: {
    ui: {
      title: "ವರದಿಯ ಪದಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ",
      intro: "ವರದಿಯಲ್ಲಿರುವ ಇಂಗ್ಲಿಷ್ ಪದಗಳ ಅರ್ಥ.",
      search: "ಪದಗಳನ್ನು ಹುಡುಕಿ — ಉದಾಹರಣೆಗೆ FH, Hb, AFI",
      empty: "ಈ ಪದ ಸಿಕ್ಕಿಲ್ಲ. ಇನ್ನೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ.",
      note: "ಸಾಮಾನ್ಯ ಶ್ರೇಣಿಯನ್ನು ನಿಮ್ಮ ವೈದ್ಯರು ತಿಳಿಸುತ್ತಾರೆ — ಇದು ಲ್ಯಾಬ್ ಮತ್ತು ವಾರದ ಆಧಾರದ ಮೇಲೆ ಬದಲಾಗುತ್ತದೆ. ಇದು ಕೇವಲ ಪದಗಳ ಅರ್ಥವಾಗಿದೆ."
    },
    terms: [
      { t: "FH — Fundal height", m: "ಹೊಟ್ಟೆಯ ಮೇಲ್ಭಾಗದಿಂದ ಅಳೆದ ಗರ್ಭಾಶಯದ ಎತ್ತರ, cm ನಲ್ಲಿ. ಸಾಮಾನ್ಯವಾಗಿ ಇದು ವಾರದ ಸಂಖ್ಯೆಗೆ ಸಮನಾಗಿರುತ್ತದೆ." },
      { t: "Hb — Haemoglobin", m: "ರಕ್ತದಲ್ಲಿನ ಕಬ್ಬಿಣದ ಪ್ರಮಾಣ. ಕಡಿಮೆಯಿದ್ದರೆ ರಕ್ತಹೀನತೆ ಮತ್ತು ಆಯಾಸ ಉಂಟಾಗುತ್ತದೆ." },
      { t: "BP — Blood pressure", m: "ರಕ್ತದೊತ್ತಡ. ಹೆಚ್ಚಿದ್ದರೆ ವೈದ್ಯರು ತಕ್ಷಣ ಗಮನ ಹರಿಸುತ್ತಾರೆ." },
      { t: "FHR — Fetal heart rate", m: "ಮಗುವಿನ ಹೃದಯ ಬಡಿತ, ನಿಮಿಷಕ್ಕೆ ಎಷ್ಟು ಬಾರಿ." },
      { t: "AFI — Amniotic fluid index", m: "ಮಗುವಿನ ಸುತ್ತಲಿನ ನೀರಿನ ಪ್ರಮಾಣ." },
      { t: "NT — Nuchal translucency", m: "11-14 ವಾರಗಳ ಸ್ಕ್ಯಾನ್‌ನಲ್ಲಿ ಕುತ್ತಿಗೆಯ ಅಳತೆ — ಮಗುವಿನ ತಪಾಸಣೆಗಾಗಿ." },
      { t: "BPD / HC / AC / FL", m: "ಅಲ್ಟ್ರಾಸೌಂಡ್‌ನಲ್ಲಿ ಮಗುವಿನ ತಲೆ, ಹೊಟ್ಟೆ ಮತ್ತು ಮೂಳೆಯ ಅಳತೆ." },
      { t: "Placenta grade", m: "ಪ್ಲಾಸೆಂಟಾ ಎಷ್ಟು ಪ್ರಬುದ್ಧವಾಗಿದೆ — 0 ದಿಂದ 3 ರವರೆಗೆ." },
      { t: "GCT / OGTT", m: "ಸಕ್ಕರೆ ಪರೀಕ್ಷೆ — ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ಸಕ್ಕರೆ ಇದೆಯೇ ಅಥವಾ ಇಲ್ಲವೇ ಎಂದು." },
      { t: "LMP / EDD", m: "LMP ಕೊನೆಯ ಮುಟ್ಟಿನ ಮೊದಲ ದಿನಾಂಕ. EDD ಹೆರಿಗೆಯ ಅಂದಾಜು ದಿನಾಂಕ." },
      { t: "GPPD / PAPP-A", m: "ಮೊದಲ ತ್ರೈಮಾಸಿಕದ ರಕ್ತ ಪರೀಕ್ಷೆಗಳು — ಮಗುವಿನಲ್ಲಿರುವ ಅಪಾಯಗಳನ್ನು ಪರೀಕ್ಷಿಸಲು." },
      { t: "Cephalic / Breech", m: "ಮಗುವಿನ ಸ್ಥಾನ. Cephalic ಅಂದರೆ ತಲೆ ಕೆಳಗೆ, breech ಅಂದರೆ ಕಾಲು ಕೆಳಗೆ." }
    ]
  },

  ml: {
    ui: {
      title: "റിപ്പോർട്ടിലെ വാക്കുകൾ മനസ്സിലാക്കുക",
      intro: "റിപ്പോർട്ടിൽ എഴുതിയിരിക്കുന്ന ഇംഗ്ലീഷ് വാക്കുകളുടെ അർത്ഥം.",
      search: "വാക്ക് തിരയുക — ഉദാഹരണത്തിന് FH, Hb, AFI",
      empty: "ഈ വാക്ക് കണ്ടെത്തിയില്ല. മറ്റൊരു വാക്ക് പരീക്ഷിക്കുക.",
      note: "സാധാരണ റേഞ്ച് നിങ്ങളുടെ ഡോക്ടർ പറയും — ലാബും ആഴ്ചയും അനുസരിച്ച് ഇത് മാറും. ഇത് വാക്കുകളുടെ അർത്ഥം മാത്രമാണ്."
    },
    terms: [
      { t: "FH — Fundal height", m: "വയറിന്റെ മുകളിൽ നിന്ന് അളക്കുന്ന ഗർഭപാത്രത്തിന്റെ ഉയരം, cm-ൽ. സാധാരണയായി ആഴ്ചയ്ക്ക് തുല്യമായിരിക്കും." },
      { t: "Hb — Haemoglobin", m: "രക്തത്തിലെ ഇരുമ്പിന്റെ അളവ്. കുറവാണെങ്കിൽ വിളർച്ചയും ക്ഷീണവും ഉണ്ടാകും." },
      { t: "BP — Blood pressure", m: "രക്തസമ്മർദ്ദം. കൂടുതലാണെങ്കിൽ ഡോക്ടർ ഉടൻ പരിശോധിക്കും." },
      { t: "FHR — Fetal heart rate", m: "കുഞ്ഞിന്റെ ഹൃദയമിടിപ്പ്, ഒരു മിനിറ്റിൽ എത്ര തവണ." },
      { t: "AFI — Amniotic fluid index", m: "കുഞ്ഞിന് ചുറ്റുമുള്ള വെള്ളത്തിന്റെ അളവ്." },
      { t: "NT — Nuchal translucency", m: "11-14 ആഴ്ചയിലെ സ്കാനിൽ കഴുത്തിന്റെ അളവ് — കുഞ്ഞിന്റെ പരിശോധനയ്ക്കായി." },
      { t: "BPD / HC / AC / FL", m: "അൾട്രാസൗണ്ടിൽ കുഞ്ഞിന്റെ തല, വയറ്, എല്ലുകൾ എന്നിവയുടെ അളവ്." },
      { t: "Placenta grade", m: "പ്ലാസന്റ എത്രത്തോളം വളർച്ച പ്രാപിച്ചു — 0 മുതൽ 3 വരെ." },
      { t: "GCT / OGTT", m: "ഷുഗർ ടെസ്റ്റ് — ഗർഭകാലത്ത് ഷുഗർ ഉണ്ടോ ഇല്ലയോ എന്ന്." },
      { t: "LMP / EDD", m: "LMP അവസാന ആർത്തവത്തിന്റെ ആദ്യ തീയതി. EDD പ്രസവിക്കാൻ സാധ്യതയുള്ള തീയതി." },
      { t: "GPPD / PAPP-A", m: "ആദ്യ ട്രൈമെസ്റ്ററിലെ രക്തപരിശോധനകൾ — കുഞ്ഞിലെ അപകടസാധ്യതകൾ പരിശോധിക്കാൻ." },
      { t: "Cephalic / Breech", m: "കുഞ്ഞിന്റെ കിടപ്പ്. സെഫാലിക് എന്നാൽ തല താഴേക്ക്, ബ്രീച്ച് എന്നാൽ കാലുകൾ താഴേക്ക്." }
    ]
  },

  or: {
    ui: {
      title: "ରିପୋର୍ଟର ଶବ୍ଦଗୁଡ଼ିକୁ ବୁଝନ୍ତୁ",
      intro: "ରିପୋର୍ଟରେ ଲେଖାଥିବା ଇଂରାଜୀ ଶବ୍ଦଗୁଡ଼ିକର ଅର୍ଥ।",
      search: "ଶବ୍ଦ ଖୋଜନ୍ତୁ — ଯେପରିକି FH, Hb, AFI",
      empty: "ଏହି ଶବ୍ଦଟି ମିଳିଲା ନାହିଁ। ଅନ୍ୟ ଏକ ଚେଷ୍ଟା କରନ୍ତୁ।",
      note: "ସାଧାରଣ ରେଞ୍ଜ ଆପଣଙ୍କ ଡାକ୍ତର ଜଣାଇବେ — ଲ୍ୟାବ୍ ଏବଂ ସପ୍ତାହ ଅନୁଯାୟୀ ଏହା ବଦଳିଥାଏ। ଏଗୁଡ଼ିକ କେବଳ ଶବ୍ଦଗୁଡ଼ିକର ଅର୍ଥ।"
    },
    terms: [
      { t: "FH — Fundal height", m: "ପେଟ ଉପରୁ ମପାଯାଇଥିବା ଗର୍ଭାଶୟର ଉଚ୍ଚତା, cm ରେ। ସାଧାରଣତଃ ସପ୍ତାହ ସହିତ ସମାନ ହୋଇଥାଏ।" },
      { t: "Hb — Haemoglobin", m: "ରକ୍ତରେ ଆଇରନ୍ ର ମାତ୍ରା। କମ୍ ହେଲେ ରକ୍ତହୀନତା ଏବଂ ଥକାପଣ ଲାଗେ।" },
      { t: "BP — Blood pressure", m: "ରକ୍ତଚାପ। ଅଧିକ ହେଲେ ଡାକ୍ତର ତୁରନ୍ତ ଦେଖନ୍ତି।" },
      { t: "FHR — Fetal heart rate", m: "ଶିଶୁର ହୃଦସ୍ପନ୍ଦନ, ମିନିଟରେ କେତେ ଥର।" },
      { t: "AFI — Amniotic fluid index", m: "ଶିଶୁ ଚାରିପାଖରେ ଥିବା ପାଣିର ପରିମାଣ।" },
      { t: "NT — Nuchal translucency", m: "୧୧-୧୪ ସପ୍ତାହର ସ୍କାନରେ ବେକର ମାପ — ଶିଶୁର ଯାଞ୍ଚ ପାଇଁ।" },
      { t: "BPD / HC / AC / FL", m: "ଅଲଟ୍ରାସାଉଣ୍ଡରେ ଶିଶୁର ମୁଣ୍ଡ, ପେଟ ଏବଂ ହାଡ଼ର ମାପ।" },
      { t: "Placenta grade", m: "ପ୍ଲାସେଣ୍ଟା କେତେ ପରିପକ୍ୱ ହୋଇଛି — ୦ ରୁ ୩ ପର୍ଯ୍ୟନ୍ତ।" },
      { t: "GCT / OGTT", m: "ସୁଗାର ଟେଷ୍ଟ — ଗର୍ଭାବସ୍ଥାରେ ସୁଗାର ଅଛି କି ନାହିଁ।" },
      { t: "LMP / EDD", m: "LMP ଶେଷ ଋତୁସ୍ରାବର ପ୍ରଥମ ତାରିଖ। EDD ପ୍ରସବର ଆନୁମାନିକ ତାରିଖ।" },
      { t: "GPPD / PAPP-A", m: "ପ୍ରଥମ ଟ୍ରାଇମେଷ୍ଟରର ରକ୍ତ ପରୀକ୍ଷା — ଶିଶୁରେ ବିପଦ ଯାଞ୍ଚ କରିବା ପାଇଁ।" },
      { t: "Cephalic / Breech", m: "ଶିଶୁର ଦିଗ। Cephalic ମାନେ ମୁଣ୍ଡ ତଳକୁ, breech ମାନେ ଗୋଡ଼ ତଳକୁ।" }
    ]
  },

  ur: {
    ui: {
      title: "رپورٹ کے الفاظ کو سمجھیں",
      intro: "رپورٹ پر لکھے گئے انگریزی الفاظ کے معنی۔",
      search: "الفاظ تلاش کریں — جیسے FH, Hb, AFI",
      empty: "یہ لفظ نہیں ملا۔ دوبارہ کوشش کریں۔",
      note: "نارمل رینج آپ کا ڈاکٹر بتائے گا — لیب اور ہفتے کے حساب سے بدلتی ہے۔ یہ صرف الفاظ کے معنی ہیں۔"
    },
    terms: [
      { t: "FH — Fundal height", m: "پیٹ کے اوپر سے ناپی گئی بچہ دانی کی اونچائی، سینٹی میٹر میں۔ عام طور پر ہفتے کے برابر ہوتی ہے۔" },
      { t: "Hb — Haemoglobin", m: "خون میں آئرن کی مقدار۔ کم ہونے پر خون کی کمی اور تھکاوٹ محسوس ہوتی ہے۔" },
      { t: "BP — Blood pressure", m: "خون کا دباؤ۔ زیادہ ہونے پر ڈاکٹر فوراً چیک کرتا ہے۔" },
      { t: "FHR — Fetal heart rate", m: "بچے کے دل کی دھڑکن، ایک منٹ میں کتنی بار۔" },
      { t: "AFI — Amniotic fluid index", m: "بچے کے ارد گرد پانی کی مقدار۔" },
      { t: "NT — Nuchal translucency", m: "11-14 ہفتے کے اسکین میں گردن کی پیمائش — بچے کی جانچ کے لیے۔" },
      { t: "BPD / HC / AC / FL", m: "الٹراساؤنڈ میں بچے کے سر، پیٹ اور ہڈی کی پیمائش۔" },
      { t: "Placenta grade", m: "پلاسنٹا کتنا میچور ہوا ہے — 0 سے 3 تک۔" },
      { t: "GCT / OGTT", m: "شوگر کا ٹیسٹ — حمل کے دوران شوگر ہے یا نہیں۔" },
      { t: "LMP / EDD", m: "LMP آخری ماہواری کی پہلی تاریخ۔ EDD ڈلیوری کی متوقع تاریخ۔" },
      { t: "GPPD / PAPP-A", m: "پہلی سہ ماہی کے خون کے ٹیسٹ — بچے میں رسک چیک کرنے کے لیے۔" },
      { t: "Cephalic / Breech", m: "بچے کی پوزیشن۔ Cephalic کا مطلب سر نیچے، breech کا مطلب پیر نیچے ۔" }
    ]
  }
};

(function () {
  'use strict';

  function currentLang() {
    try {
      var raw = localStorage.getItem('maasathi_lang');
      if (!raw) return 'hi';
      var v = JSON.parse(raw);
      return typeof v === 'string' ? v : 'hi';
    } catch (e) { return 'hi'; }
  }

  // fall back to Hinglish, then English, so the card is never blank
  function pack() {
    var L = window.REPORT_TERMS;
    return L[currentLang()] || L.hi || L.en;
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function render() {
    var list = document.getElementById('rtList');
    if (!list) return;
    var p = pack();
    var q = (document.getElementById('rtSearch') || {}).value || '';
    q = q.trim().toLowerCase();

    var rows = p.terms.filter(function (x) {
      if (!q) return true;
      return (x.t + ' ' + x.m).toLowerCase().indexOf(q) !== -1;
    });

    if (!rows.length) {
      list.innerHTML = '<p class="tiny muted" style="padding:8px 0">' + esc(p.ui.empty) + '</p>';
      return;
    }

    list.innerHTML = rows.map(function (x) {
      return '<div style="padding:9px 0;border-bottom:1px solid #ece7f6">' +
        '<div style="font-weight:700;font-size:.86rem;color:#4b3f8f">' + esc(x.t) + '</div>' +
        '<div style="font-size:.84rem;line-height:1.5;margin-top:2px">' + esc(x.m) + '</div>' +
        '</div>';
    }).join('');
  }

  function applyLabels() {
    var p = pack();
    var set = function (sel, text) {
      var el = document.querySelector(sel);
      if (el && text) el.textContent = text;
    };
    set('[data-rt="title"]', p.ui.title);
    set('[data-rt="intro"]', p.ui.intro);
    set('[data-rt="note"]', p.ui.note);
    var inp = document.getElementById('rtSearch');
    if (inp && p.ui.search) inp.setAttribute('placeholder', p.ui.search);
  }

  function refresh() { applyLabels(); render(); }
  window.refreshReportTerms = refresh;

  document.addEventListener('DOMContentLoaded', function () {
    var inp = document.getElementById('rtSearch');
    if (inp) inp.addEventListener('input', render);
    refresh();
  });

  // the language picker lives in Settings; re-render when it changes
  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'langPicker') setTimeout(refresh, 60);
  });
})();
