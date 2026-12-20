/* =====================================================================
 * postpartum.js — "Baad me" (after the baby comes)
 * ---------------------------------------------------------------------
 * Three things a mother needs that the app did not have:
 *   1. A 40-day recovery plan (rest phases) and the danger signs that mean
 *      "call the doctor now".
 *   2. A one-page hospital sheet she can print and hand over at 3 AM.
 *   3. A nursery checklist and a simple expense list.
 *
 * All of it stays in the encrypted state on the phone. Nothing is sent.
 *
 * Strings are kept short and concrete on purpose: they are translated into
 * every app language, and a long sentence about a symptom survives machine
 * translation badly. No drug names, no dosages, no normal ranges.
 *
 * Index order of STRINGS (do not reorder — translations are matched by
 * position):
 *   0  plan title          1  delivery date label   2  today is day N
 *   3  this week heading   4  danger heading        5  hospital sheet title
 *   6  name                7  blood group           8  allergy
 *   9  emergency number   10  doctor name          11  hospital name
 *  12  print button       13  nursery title        14  budget title
 *  15  amount placeholder 16  what for             17  add button
 *  18  total              19  disclaimer           20  phases heading
 *  21-25 five rest phases
 *  26-32 seven danger signs
 *  33-44 twelve nursery items
 * ===================================================================== */

window.PP_STRINGS = {

  hi: [
    'Baad me — 40 din ka plan', 'Delivery ki taareekh', 'Aaj din', 'Is hafte kya karein',
    'Turant doctor ko batao agar', 'Hospital ki ek parchi', 'Naam', 'Blood group',
    'Allergy (agar hai)', 'Emergency number', 'Doctor ka naam', 'Hospital ka naam',
    'Print / PDF banao', 'Nursery checklist', 'Kharcha', 'Kitna (₹)', 'Kya kharcha',
    'Jodein', 'Total', 'Yeh jaankari hai — doctor ki salah nahi.', 'Aaram ke 5 hisse',
    'Din 1-5: sirf letkar aaram. Uthna sirf toilet aur khane ke liye.',
    'Din 6-10: bistar par baithkar kaam. Zyada chalna nahi.',
    'Din 11-15: bistar ke aas-paas. Halka chalna, dheere.',
    'Hafta 3-4: thoda kaam. Bhaari cheez uthana nahi.',
    'Hafta 5-6: doctor se checkup. Dheere-dheere normal zindagi.',
    'Tez khoon behna', 'Bukhar 38°C se zyada', 'Sar dard jo dawa se na jaaye',
    'Saans phoolna ya seene me dard', 'Taankhe me dard, sujan ya badbu',
    'Behoshi ya chakkar', 'Mann udaas rehna, bacche me dil na lagna',
    '6-8 jhulle (muslin)', '4-6 baby suits', '2 shawl ya razai', 'Nappies / diapers',
    'Nappy rash cream', 'Baby soap aur shampoo', 'Hooded towel', 'Cotton wool / wipes',
    'Nail cutter', 'Thermometer', 'Feeding bottle (agar zaroori)', 'Baby bag'
  ],

  en: [
    'After — the 40-day plan', 'Delivery date', 'Today is day', 'What to do this week',
    'Call the doctor now if', 'One-page hospital sheet', 'Name', 'Blood group',
    'Allergies (if any)', 'Emergency number', 'Doctor name', 'Hospital name',
    'Print / save as PDF', 'Nursery checklist', 'Expenses', 'How much (₹)',
    'What for', 'Add', 'Total', 'This is information, not a doctor\u2019s advice.',
    'The five rest phases',
    'Day 1-5: rest lying down. Get up only for the toilet and food.',
    'Day 6-10: sit up in bed for small things. No walking about.',
    'Day 11-15: stay near the bed. Short, slow walks.',
    'Week 3-4: a little work. Do not lift anything heavy.',
    'Week 5-6: your check-up. Slowly back to normal.',
    'Heavy bleeding', 'Fever above 38°C', 'Headache that medicine does not help',
    'Breathlessness or chest pain', 'Pain, swelling or smell at the stitch',
    'Fainting or dizziness', 'Feeling low, unable to feel close to the baby',
    '6-8 muslin wraps', '4-6 baby suits', '2 shawls or blankets', 'Nappies',
    'Nappy rash cream', 'Baby soap and shampoo', 'Hooded towel', 'Cotton wool / wipes',
    'Nail cutter', 'Thermometer', 'Feeding bottle (if needed)', 'Baby bag'
  ],

  hiDeva: [
    "बाद में — 40 दिन का प्लान",
    "डिलीवरी की तारीख",
    "आज का दिन",
    "इस हफ्ते क्या करें",
    "तुरंत डॉक्टर को बताएं अगर",
    "अस्पताल की एक पर्ची",
    "नाम",
    "ब्लड ग्रुप",
    "एलर्जी (अगर है)",
    "इमरजेंसी नंबर",
    "डॉक्टर का नाम",
    "अस्पताल का नाम",
    "प्रिंट / पीडीएफ बनाएं",
    "नर्सरी चेकलिस्ट",
    "खर्च",
    "कितना (₹)",
    "क्या खर्च",
    "जोड़ें",
    "कुल",
    "यह जानकारी है — डॉक्टर की सलाह नहीं।",
    "आराम के 5 हिस्से",
    "दिन 1-5: सिर्फ लेटकर आराम। उठना सिर्फ टॉयलेट और खाने के लिए।",
    "दिन 6-10: बिस्तर पर बैठकर काम। ज्यादा चलना नहीं।",
    "दिन 11-15: बिस्तर के आस-पास। हल्का चलना, धीरे।",
    "हफ्ता 3-4: थोड़ा काम। भारी चीज़ उठाना नहीं।",
    "हफ्ता 5-6: डॉक्टर से चेकअप। धीरे-धीरे नॉर्मल ज़िंदगी।",
    "तेज़ खून बहना",
    "बुखार 38°C से ज़्यादा",
    "सिरदर्द जो दवा से न जाए",
    "सांस फूलना या सीने में दर्द",
    "टांकों में दर्द, सूजन या बदबू",
    "बेहोशी या चक्कर",
    "मन उदास रहना, बच्चे में दिल न लगना",
    "6-8 झूले (मलमल)",
    "4-6 बेबी सूट",
    "2 शॉल या रजाई",
    "नैपी / डायपर",
    "नैपी रैश क्रीम",
    "बेबी सोप और शैम्पू",
    "हूडेड तौलिया",
    "कॉटन वूल / वाइप्स",
    "नाइल कटर",
    "थर्मामीटर",
    "फीडिंग बोतल (अगर ज़रूरी)",
    "बेबी बैग"
  ],

  pa: [
    "ਬਾਅਦ ਵਿੱਚ — 40 ਦਿਨਾਂ ਦਾ ਪਲਾਨ",
    "ਡਿਲੀਵਰੀ ਦੀ ਤਾਰੀਖ",
    "ਅੱਜ ਦਾ ਦਿਨ",
    "ਇਸ ਹਫ਼ਤੇ ਕੀ ਕਰਨਾ ਹੈ",
    "ਜੇਕਰ ਤੁਰੰਤ ਡਾਕਟਰ ਨੂੰ ਦੱਸੋ",
    "ਹਸਪਤਾਲ ਦੀ ਪਰਚੀ",
    "ਨਾਮ",
    "ਬਲੱਡ ਗਰੁੱਪ",
    "ਐਲਰਜੀ (ਜੇ ਕੋਈ ਹੈ)",
    "ਐਮਰਜੈਂਸੀ ਨੰਬਰ",
    "ਡਾਕਟਰ ਦਾ ਨਾਮ",
    "ਹਸਪਤਾਲ ਦਾ ਨਾਮ",
    "ਪ੍ਰਿੰਟ / PDF ਬਣਾਓ",
    "ਨਰਸਰੀ ਚੈੱਕਲਿਸਟ",
    "ਖਰਚਾ",
    "ਕਿੰਨਾ (₹)",
    "ਕੀ ਖਰਚਾ",
    "ਜੋੜੋ",
    "ਕੁੱਲ",
    "ਇਹ ਜਾਣਕਾਰੀ ਹੈ — ਡਾਕਟਰੀ ਸਲਾਹ ਨਹੀਂ।",
    "ਆਰਾਮ ਦੇ 5 ਪੜਾਅ",
    "ਦਿਨ 1-5: ਸਿਰਫ਼ ਲੇਟ ਕੇ ਆਰਾਮ। ਸਿਰਫ਼ ਟਾਇਲਟ ਅਤੇ ਖਾਣੇ ਲਈ ਉੱਠਣਾ।",
    "ਦਿਨ 6-10: ਬਿਸਤਰੇ 'ਤੇ ਬੈਠ ਕੇ ਕੰਮ। ਜ਼ਿਆਦਾ ਤੁਰਨਾ ਨਹੀਂ।",
    "ਦਿਨ 11-15: ਬਿਸਤਰੇ ਦੇ ਆਲੇ-ਦੁਆਲੇ। ਹਲਕਾ ਤੁਰਨਾ, ਹੌਲੀ-ਹੌਲੀ।",
    "ਹਫ਼ਤਾ 3-4: ਥੋੜ੍ਹਾ ਕੰਮ। ਭਾਰੀ ਚੀਜ਼ਾਂ ਚੁੱਕਣਾ ਨਹੀਂ।",
    "ਹਫ਼ਤਾ 5-6: ਡਾਕਟਰ ਤੋਂ ਚੈੱਕਅੱਪ। ਹੌਲੀ-ਹੌਲੀ ਆਮ ਜ਼ਿੰਦਗੀ।",
    "ਤੇਜ਼ ਖੂਨ ਵਗਣਾ",
    "ਬੁਖਾਰ 38°C ਤੋਂ ਵੱਧ",
    "ਸਿਰਦਰਦ ਜੋ ਦਵਾਈ ਨਾਲ ਠੀਕ ਨਾ ਹੋਵੇ",
    "ਸਾਹ ਚੜ੍ਹਨਾ ਜਾਂ ਛਾਤੀ ਵਿੱਚ ਦਰਦ",
    "ਟਾਂਕੇ ਵਿੱਚ ਦਰਦ, ਸੋਜ ਜਾਂ ਬਦਬੂ",
    "ਬੇਹੋਸ਼ੀ ਜਾਂ ਚੱਕਰ ਆਉਣਾ",
    "ਮਨ ਉਦਾਸ ਰਹਿਣਾ, ਬੱਚੇ ਵਿੱਚ ਦਿਲ ਨਾ ਲੱਗਣਾ",
    "6-8 ਝੁਲੇ (ਮਸਲਿਨ)",
    "4-6 ਬੇਬੀ ਸੂਟ",
    "2 ਸ਼ਾਲ ਜਾਂ ਰਜਾਈ",
    "ਨੈਪੀਜ਼ / ਡਾਇਪਰ",
    "ਨੈਪੀ ਰੈਸ਼ ਕਰੀਮ",
    "ਬੇਬੀ ਸਾਬਣ ਅਤੇ ਸ਼ੈਂਪੂ",
    "ਹੁੱਡਡ ਤੌਲੀਆ",
    "ਕਾਟਨ ਵੂਲ / ਵਾਈਪਸ",
    "ਨਹੁੰ ਕੱਟਣ ਵਾਲੀ ਮਸ਼ੀਨ",
    "ਥਰਮਾਮੀਟਰ",
    "ਫੀਡਿੰਗ ਬੋਤਲ (ਜੇ ਜ਼ਰੂਰੀ ਹੋਵੇ)",
    "ਬੇਬੀ ਬੈਗ"
  ],

  bn: [
    "পরে — 40 দিনের প্ল্যান",
    "ডেলিভারির তারিখ",
    "আজকের দিন",
    "এই সপ্তাহে কী করবেন",
    "অবিলম্বে ডাক্তারকে জানান যদি",
    "হাসপাতালের একটি স্লিপ",
    "নাম",
    "ব্লাড গ্রুপ",
    "অ্যালার্জি (যদি থাকে)",
    "ইমার্জেন্সি নম্বর",
    "ডাক্তারের নাম",
    "হাসপাতালের নাম",
    "প্রিন্ট / পিডিএফ তৈরি করুন",
    "নার্সারি চেকলিস্ট",
    "খরচ",
    "কত (₹)",
    "কী খরচ",
    "যোগ করুন",
    "মোট",
    "এটি শুধুমাত্র তথ্য — কোনো ডাক্তারের পরামর্শ নয়।",
    "বিশ্রামের ৫টি ধাপ",
    "দিন 1-5: শুধুমাত্র শুয়ে বিশ্রাম। শুধু টয়লেট এবং খাওয়ার জন্য ওঠা।",
    "দিন 6-10: বিছানায় বসে কাজ। বেশি হাঁটাচলা করবেন না।",
    "দিন 11-15: বিছানার আশেপাশে। হালকা হাঁটাচলা, ধীরে ধীরে।",
    "সপ্তাহ 3-4: সামান্য কাজ। ভারী জিনিস তোলা নিষেধ।",
    "সপ্তাহ 5-6: ডাক্তারের চেকআপ। ধীরে ধীরে স্বাভাবিক জীবনে ফেরা।",
    "প্রচণ্ড রক্তপাত",
    "জ্বর 38°C এর বেশি",
    "মাথাব্যথা যা ওষুধে কমে না",
    "শ্বাসকষ্ট বা বুকে ব্যথা",
    "টাঁকায় ব্যথা, ফোলা বা দুর্গন্ধ",
    "অচেতন হওয়া বা মাথা ঘোরা",
    "মন খারাপ থাকা, বাচ্চার সাথে মন না লাগানো",
    "6-8টি ঝুলে (মসলিন)",
    "4-6টি বেবি স্যুট",
    "২টি শাল বা কাঁথা",
    "ন্যাপিস / ডায়াপার",
    "ন্যাপী র‍্যাশ ক্রিম",
    "বেবি সাবান এবং শ্যাম্পু",
    "হুডেড তোয়ালে",
    "কটন উল / ওয়াইপস",
    "নখ কাটার যন্ত্র",
    "থার্মোমিটার",
    "ফিডিং বোতল (যদি প্রয়োজন হয়)",
    "বেবি ব্যাগ"
  ],

  mr: [
    "नंतर — ४० दिवसांची योजना",
    "बाळंतपणाची तारीख",
    "आजचा दिवस",
    "या आठवड्यात काय करावे",
    "खालील लक्षणे दिसल्यास त्वरित डॉक्टरांना कळवा",
    "रुग्णालयाची चिठ्ठी",
    "नाव",
    "रक्त गट",
    "ॲलर्जी (असल्यास)",
    "आणीबाणी क्रमांक",
    "डॉक्टरांचे नाव",
    "रुग्णालयाचे नाव",
    "प्रिंट / पीडीएफ बनवा",
    "नर्सरी चेकलिस्ट",
    "खर्च",
    "किती (₹)",
    "काय खर्च",
    "जोडा",
    "एकूण",
    "ही माहिती आहे — डॉक्टरांचा सल्ला नाही.",
    "आरामाचे ५ टप्पे",
    "दिवस १-५: फक्त झोपून आराम करा. उठणे फक्त टॉयलेट आणि जेवणासाठी.",
    "दिवस ६-१०: अंथरुणावर बसून काम करा. जास्त चालू नका.",
    "दिवस ११-१५: अंथरुणाच्या आसपास. थोडे चालणे, हळूवार.",
    "आठवडा ३-४: थोडे काम. जड वस्तू उचलू नका.",
    "आठवडा ५-६: डॉक्टरांकडून तपासणी. हळूहळू सामान्य जीवन.",
    "अति रक्तस्त्राव",
    "ताप 38°C पेक्षा जास्त",
    "डोकेदुखी जी औषधाने जात नाही",
    "श्वास घेण्यास त्रास किंवा छातीत दुखणे",
    "टाके दुखणे, सूज किंवा वास",
    "बेहोशी किंवा चक्कर",
    "मूड उदास राहणे, बाळामध्ये लक्ष न लागणे",
    "६-८ स्वॅडल्स (मलमलचे कपडे)",
    "४-६ बेबी सूट्स",
    "२ शाल किंवा रजई",
    "नॅपीज / डायपर्स",
    "नॅपी रॅश क्रीम",
    "बेबी साबण आणि शॅम्पू",
    "हूडेड टॉवेल",
    "कॉटन वूल / वाईप्स",
    "नखे कापण्याचे यंत्र",
    "थर्मामीटर",
    "फीडिंग बॉटल (गरज असल्यास)",
    "बेबी बॅग"
  ],

  gu: [
    "પછી — 40 દિવસનો પ્લાન",
    "ડિલિવરીની તારીખ",
    "આજનો દિવસ",
    "આ અઠવાડિયે શું કરવું",
    "જો તરત જ ડૉક્ટરને જણાવો કે",
    "હોસ્પિટલની એક ચિઠ્ઠી",
    "નામ",
    "બ્લડ ગ્રુપ",
    "એલર્જી (જો હોય તો)",
    "ઇમરજન્સી નંબર",
    "ડૉક્ટરનું નામ",
    "હોસ્પિટલનું નામ",
    "પ્રિન્ટ / PDF બનાવો",
    "નર્સરી ચેકલિસ્ટ",
    "ખર્ચ",
    "કેટલો (₹)",
    "શું ખર્ચ",
    "જોડો",
    "કુલ",
    "આ માહિતી છે — ડૉક્ટરની સલાહ નથી.",
    "આરામનાં 5 ભાગ",
    "દિવસ 1-5: ફક્ત સૂઈને આરામ. માત્ર ટોઇલેટ અને જમવા માટે જ ઊઠવું.",
    "દિવસ 6-10: પથારીમાં બેસીને કામ. વધારે ચાલવું નહીં.",
    "દિવસ 11-15: પથારીની આસપાસ. હળવું ચાલવું, ધીમેથી.",
    "અઠવાડિયું 3-4: થોડું કામ. ભારે વસ્તુઓ ઉપાડવી નહીં.",
    "અઠવાડિયું 5-6: ડૉક્ટર પાસે ચેકઅપ. ધીમે ધીમે સામાન્ય જીવન.",
    "ઝડપી લોહી વહેવું",
    "તાવ 38°C થી વધુ",
    "માથાનો દુખાવો જે દવાથી મટતો ન હોય",
    "શ્વાસ લેવામાં તકલીફ અથવા છાતીમાં દુખાવો",
    "ટાંકાનો દુખાવો, સોજો અથવા દુર્ગંધ",
    "બેભાન થવું અથવા ચક્કર આવવા",
    "મન ઉદાસ રહેવું, બાળકમાં રસ ન પડવો",
    "6-8 ઝુલા (મલમલ)",
    "4-6 બેબી સૂટ",
    "2 શાલ અથવા રજાઈ",
    "નેપી / ડાયપર",
    "નેપી રેશ ક્રીમ",
    "બેબી સાબુ અને શેમ્પૂ",
    "હૂડેડ ટુવાલ",
    "કોટન વૂલ / વાઇપ્સ",
    "નખ કાપનાર",
    "થર્મોમીટર",
    "ફીડિંગ બોટલ (જો જરૂરી હોય તો)",
    "બેબી બેગ"
  ],

  ta: [
    "பிறகு — 40 நாள் திட்டம்",
    "பிரசவ தேதி",
    "இன்றைய நாள்",
    "இந்த வாரம் என்ன செய்ய வேண்டும்",
    "உடனடியாக மருத்துவரிடம் சொல்லுங்கள், ஒருவேன்றால்",
    "மருத்துவமனை சீட்டு",
    "பெயர்",
    "ரத்த வகை",
    "ஒவ்வாமை (இருந்தால்)",
    "அவசர எண்",
    "மருத்துவர் பெயர்",
    "மருத்துவமனை பெயர்",
    "Print / PDF உருவாக்குங்கள்",
    "நர்சரி சரிபார்ப்புப் பட்டியல்",
    "செலவு",
    "எவ்வளவு (₹)",
    "எந்த செலவு",
    "கூட்டுங்கள்",
    "மொத்தம்",
    "இது தகவல் மட்டுமே — மருத்துவ ஆலோசனை அல்ல.",
    "ஓய்வின் 5 கட்டங்கள்",
    "நாள் 1-5: படுத்து ஓய்வெடுப்பது மட்டுமே. கழிப்பறை மற்றும் உணவுக்காக மட்டுமே எழுவது.",
    "நாள் 6-10: படுக்கையில் உட்கார்ந்து வேலை செய்வது. அதிகமாக நடப்பது கூடாது.",
    "நாள் 11-15: படுக்கையைச் சுற்றி நடப்பது. மெதுவாக, லேசாக நடப்பது.",
    "வாரம் 3-4: லேசான வேலைகள். கனமான பொருட்களை தூக்குவது கூடாது.",
    "வாரம் 5-6: மருத்துவரிடம் பரிசோதனை. மெதுவாக இயல்பு வாழ்க்கைக்கு திரும்புவது.",
    "அதிக ரத்தப்போக்கு",
    "38°C-க்கு மேல் காய்ச்சல்",
    "மருந்தால் குணமாகாத தலைவலி",
    "மூச்சுத் திணறல் அல்லது நெஞ்சு வலி",
    "தையல் போட்ட இடத்தில் வலி, வீக்கம் அல்லது துர்நாற்றம்",
    "மயக்கம் அல்லது தலைசுற்றல்",
    "தொடர்ந்து மனச்சோர்வு, குழந்தையிடம் ஈடுபாடு இல்லாமை",
    "6-8 மஸ்லின் துணிகள்",
    "4-6 பேபி சூட்கள்",
    "2 சால்வை அல்லது போர்வைகள்",
    "நேப்பிகள் / டயப்பர்கள்",
    "நேப்பி ரேஷ் கிரீம்",
    "பேபி சோப்பு மற்றும் ஷாம்பு",
    "ஹூடட் டவல்",
    "காட்டன் வூல் / வைப்ஸ்",
    "நக வெட்டி",
    "தெர்மாமீட்டர்",
    "உணவூட்டும் பாட்டில் (தேவைப்பட்டால்)",
    "பேபி பேக்"
  ],

  te: [
    "ఆ తర్వాత — 40 రోజుల ప్లాన్",
    "డెలివరీ తేదీ",
    "ఈ రోజు",
    "ఈ వారం ఏం చేయాలి",
    "ఈ లక్షణాలు కనిపిస్తే వెంటనే డాక్టర్‌కు చెప్పండి",
    "హాస్పిటల్ ప్రిస్క్రిప్షన్",
    "పేరు",
    "బ్లడ్ గ్రూప్",
    "అలెర్జీ (ఏమైనా ఉంటే)",
    "ఎమర్జెన్సీ నంబర్",
    "డాక్టర్ పేరు",
    "హాస్పిటల్ పేరు",
    "ప్రింట్ / PDF క్రియేట్ చేయండి",
    "నర్సరీ చెక్‌లిస్ట్",
    "ఖర్చు",
    "ఎంత (₹)",
    "ఏం ఖర్చు",
    "కలపండి",
    "మొత్తం",
    "ఈ సమాచారం కేవలం అవగాహన కోసం మాత్రమే — వైద్య సలహా కాదు.",
    "కోలుకోవడానికి 5 దశలు",
    "1-5 రోజులు: పూర్తిగా పడుకుని విశ్రాంతి. లేవడం కేవలం టాయిలెట్ మరియు భోజనం కోసం మాత్రమే.",
    "6-10 రోజులు: మంచం మీద కూర్చుని పనులు. ఎక్కువగా నడవకూడదు.",
    "11-15 రోజులు: మంచం చుట్టూ. నెమ్మదిగా కొద్దిగా నడవాలి.",
    "3-4 వారాలు: కొద్దిగా పనులు. బరువైనవి ఎత్తకూడదు.",
    "5-6 వారాలు: డాక్టర్‌తో చెకప్. నెమ్మదిగా సాధారణ జీవితానికి రావాలి.",
    "ఎక్కువ రక్తస్రావం",
    "38°C కంటే ఎక్కువ జ్వరం",
    "మందులు వాడినా తగ్గని తలనొప్పి",
    "శ్వాస తీసుకోవడంలో ఇబ్బంది లేదా ఛాతీ నొప్పి",
    "కుట్లు వేసిన చోట నొప్పి, వాపు లేదా దుర్వాసన",
    "స్పృహ కోల్పోవడం లేదా కళ్లు తిరగడం",
    "నిరంతరం బాధగా ఉండటం, బిడ్డపై ఆసక్తి లేకపోవడం",
    "6-8 ముస్లిన్ క్లాత్‌లు",
    "4-6 బేబీ సూట్స్",
    "2 శాలువాలు లేదా దుప్పట్లు",
    "నాపీలు / డైపర్లు",
    "నాపీ రాష్ క్రీమ్",
    "బేబీ సోప్ మరియు షాంపూ",
    "హుడెడ్ టవల్",
    "కాటన్ వూల్ / వైప్స్",
    "గోరు కత్తి",
    "థర్మామీటర్",
    "ఫీడింగ్ బాటిల్ (అవసరమైతే)",
    "బేబీ బ్యాగ్"
  ],

  kn: [
    "ನಂತರ — 40 ದಿನಗಳ ಯೋಜನೆ",
    "ಡೆಲಿವರಿ ದಿನಾಂಕ",
    "ಇಂದಿನ ದಿನ",
    "ಈ ವಾರ ಏನು ಮಾಡಬೇಕು",
    "ತಕ್ಷಣ ವೈದ್ಯರಿಗೆ ತಿಳಿಸಿ, ಒಂದು ವೇಳೆ",
    "ಆಸ್ಪತ್ರೆಯ ಚೀಟಿ",
    "ಹೆಸರು",
    "ಬ್ಲಡ್ ಗ್ರೂಪ್",
    "ಅಲರ್ಜಿ (ಇದ್ದರೆ)",
    "ಎಮರ್ಜೆನ್ಸಿ ನಂಬರ್",
    "ವೈದ್ಯರ ಹೆಸರು",
    "ಆಸ್ಪತ್ರೆಯ ಹೆಸರು",
    "Print / PDF ರಚಿಸಿ",
    "ನರ್ಸರಿ ಚೆಕ್‌ಲಿಸ್ಟ್",
    "ಖರ್ಚು",
    "ಎಷ್ಟು (₹)",
    "ಯಾವ ಖರ್ಚು",
    "ಸೇರಿಸಿ",
    "ಒಟ್ಟು",
    "ಈ ಮಾಹಿತಿಯು — ವೈದ್ಯಕೀಯ ಸಲಹೆಯಲ್ಲ.",
    "ವಿಶ್ರಾಂತಿಯ 5 ಹಂತಗಳು",
    "ದಿನ 1-5: ಮಲಗಿಯೇ ವಿಶ್ರಾಂತಿ. ಎದ್ದು ನಿಲ್ಲುವುದು ಕೇವಲ ಶೌಚಾಲಯ ಮತ್ತು ಊಟಕ್ಕಾಗಿ ಮಾತ್ರ.",
    "ದಿನ 6-10: ಹಾಸಿಗೆಯ ಮೇಲೆ ಕುಳಿತು ಕೆಲಸ. ಹೆಚ್ಚು ನಡೆಯಬಾರದು.",
    "ದಿನ 11-15: ಹಾಸಿಗೆಯ ಸುತ್ತಮುತ್ತ. ನಿಧಾನವಾಗಿ ಸ್ವಲ್ಪ ನಡೆಯುವುದು.",
    "ವಾರ 3-4: ಸ್ವಲ್ಪ ಕೆಲಸ. ಭಾರವಾದ ವಸ್ತುಗಳನ್ನು ಎತ್ತಬಾರದು.",
    "ವಾರ 5-6: ವೈದ್ಯರಿಂದ ತಪಾಸಣೆ. ನಿಧಾನವಾಗಿ ಸಹಜ ಜೀವನ.",
    "ರಕ್ತಸ್ರಾವ ಹೆಚ್ಚಾಗುವುದು",
    "38°C ಗಿಂತ ಹೆಚ್ಚಿನ ಜ್ವರ",
    "ಔಷಧಿಯಿಂದ ಕಡಿಮೆಯಾಗದ ತಲೆನೋವು",
    "ಉಸಿರಾಟದ ತೊಂದರೆ ಅಥವಾ ಎದೆಯಲ್ಲಿ ನೋವು",
    "ಹೊಲಿಗೆಗಳ ನೋವು, ಊತ ಅಥವಾ ವಾಸನೆ",
    "ಪ್ರಜ್ಞೆ ತಪ್ಪುವುದು ಅಥವಾ ತಲೆತಿರುಗುವಿಕೆ",
    "ಮನಸ್ಸು ವಿಚಲಿತವಾಗುವುದು, ಮಗುವಿನ ಮೇಲೆ ಆಸಕ್ತಿ ಇಲ್ಲದಿರುವುದು",
    "6-8 ಮಸ್ಲಿನ್ ಬಟ್ಟೆಗಳು",
    "4-6 ಬೇಬಿ ಸೂಟ್‌ಗಳು",
    "2 ಶಾಲು ಅಥವಾ ರಜಾಯಿ",
    "ನ್ಯಾಪಿಗಳು / ಡೈಪರ್‌ಗಳು",
    "ನ್ಯಾಪಿ ರಾಶ್ ಕ್ರೀಮ್",
    "ಬೇಬಿ ಸೋಪ್ ಮತ್ತು ಶಾಂಪೂ",
    "ಹುಡ್ ಇರುವ ಟವೆಲ್",
    "ಕಾಟನ್ ವೂಲ್ / ವೈಪ್ಸ್",
    "ಉಗುರು ಕತ್ತರಿ",
    "ಥರ್ಮಾಮೀಟರ್",
    "ಫೀಡಿಂಗ್ ಬಾಟಲ್ (ಅಗತ್ಯವಿದ್ದರೆ)",
    "ಬೇಬಿ ಬ್ಯಾಗ್"
  ],

  ml: [
    "പിന്നീട് — 40 ദിവസത്തെ പ്ലാൻ",
    "ഡെലിവറി തീയതി",
    "ഇന്ന്",
    "ഈ ആഴ്ച ചെയ്യേണ്ട കാര്യങ്ങൾ",
    "താഴെ പറയുന്നവ ഉണ്ടെങ്കിൽ ഉടൻ ഡോക്ടറെ അറിയിക്കുക",
    "ആശുപത്രിയിലെ ഒരു കുറിപ്പടി",
    "പേര്",
    "രക്തഗ്രൂപ്പ്",
    "അലർജി (ഉണ്ടെങ്കിൽ)",
    "അത്യാവശ്യ നമ്പർ",
    "ഡോക്ടറുടെ പേര്",
    "ആശുപത്രിയുടെ പേര്",
    "പ്രിന്റ് / PDF ആക്കുക",
    "നഴ്സറി ചെക്ക്‌ലിസ്റ്റ്",
    "ചെലവ്",
    "എത്ര (₹)",
    "എന്തിനൊക്കെയാണ് ചെലവ്",
    "ചേർക്കുക",
    "ആകെ",
    "ഈ വിവരങ്ങൾ ഒരു മാർഗ്ഗനിർദ്ദേശം മാത്രമാണ് — ഇതൊരു ഡോക്ടറുടെ ഉപദേശമല്ല.",
    "വിശ്രമിക്കാനുള്ള 5 ഘട്ടങ്ങൾ",
    "ദിവസം 1-5: പൂർണ്ണമായും വിശ്രമം. ബാത്ത്റൂമിലും ഭക്ഷണം കഴിക്കാനും മാത്രം എഴുന്നേൽക്കുക.",
    "ദിവസം 6-10: കിടക്കയിൽ ഇരുന്ന് ജോലി ചെയ്യുക. അധികം നടക്കരുത്.",
    "ദിവസം 11-15: കിടക്കയുടെ പരിസരത്ത് നടക്കാം. ചെറിയ നടത്തം, പതുക്കെ.",
    "ആഴ്ച 3-4: ചെറിയ ജോലികൾ. ഭാരമുള്ള സാധനങ്ങൾ ഉയർത്തരുത്.",
    "ആഴ്ച 5-6: ഡോക്ടറെ കണ്ട് പരിശോധന നടത്തുക. പതുക്കെ സാധാരണ ജീവിതത്തിലേക്ക് മടങ്ങുക.",
    "കനത്ത രക്തസ്രാവം",
    "38°C-ൽ കൂടുതൽ പനി",
    "മരുന്നുകൾ കഴിച്ചിട്ടും മാറാത്ത തലവേദന",
    "ശ്വാസതടസ്സം അല്ലെങ്കിൽ നെഞ്ചുവേദന",
    "തുന്നലുകളിൽ വേദന, നീര് അല്ലെങ്കിൽ ദുർഗന്ധം",
    "ബോധക്ഷയം അല്ലെങ്കിൽ തലകറക്കം",
    "വിഷാദം തോന്നുക, കുഞ്ഞോട് അടുപ്പം തോന്നാതിരിക്കുക",
    "6-8 മസ്ലിൻ തുണികൾ (സ്വിംഗ്)",
    "4-6 ബേബി സ്യൂട്ടുകൾ",
    "2 ഷാൾ അല്ലെങ്കിൽ പുതപ്പ്",
    "നാപ്പികൾ / ഡയപ്പറുകൾ",
    "നാപ്പി റാഷ് ക്രീം",
    "ബേബി സോപ്പും ഷാംപൂവും",
    "ഹുഡ് ഉള്ള ടവൽ",
    "കോട്ടൺ വൂൾ / വൈപ്പുകൾ",
    "നഖം വെട്ടുന്ന ഉപകരണം",
    "തെർമോമീറ്റർ",
    "ഫീഡിംഗ് ബോട്ടിൽ (ആവശ്യമെങ്കിൽ)",
    "ബേബി ബാഗ്"
  ],

  or: [
    "ପରେ — 40 ଦିନର ଯୋଜନା",
    "ଡେଲିଭରି ତାରିଖ",
    "ଆଜିର ଦିନ",
    "ଏହି ସପ୍ତାହରେ କଣ କରିବେ",
    "ଯଦି ତୁରନ୍ତ ଡାକ୍ତରଙ୍କୁ ଜଣାନ୍ତୁ",
    "ଡାକ୍ତରଖାନା ରସିଦ",
    "ନାମ",
    "ବ୍ଲଡ୍ ଗ୍ରୁପ୍",
    "ଆଲର୍ଜି (ଯଦି ଥାଏ)",
    "ଇମର୍ଜେନ୍ସି ନମ୍ବର",
    "ଡାକ୍ତରଙ୍କ ନାମ",
    "ଡାକ୍ତରଖାନାର ନାମ",
    "ପ୍ରିଣ୍ଟ / PDF ତିଆରି କରନ୍ତୁ",
    "ନର୍ସରୀ ଚେକଲିଷ୍ଟ",
    "ଖର୍ଚ୍ଚ",
    "କେତେ (₹)",
    "କଣ ଖର୍ଚ୍ଚ",
    "ଯୋଡନ୍ତୁ",
    "ମୋଟ",
    "ଏହା କେବଳ ସୂଚନା — ଡାକ୍ତରୀ ପରାମର୍ଶ ନୁହେଁ।",
    "ଆରାମର 5 ଟି ଭାଗ",
    "ଦିନ 1-5: କେବଳ ଶୋଇ ବିଶ୍ରାମ ନିଅନ୍ତୁ। କେବଳ ଟଏଲେଟ୍ ଏବଂ ଖାଇବା ପାଇଁ ଉଠନ୍ତୁ।",
    "ଦିନ 6-10: ବିଛଣାରେ ବସି କାମ କରନ୍ତୁ। ଅଧିକ ଚାଲିବା ନାହିଁ।",
    "ଦିନ 11-15: ବିଛଣା ପାଖରେ। ହାଲୁକା ଚାଲିବା, ଧୀରେ ଧୀରେ।",
    "ସପ୍ତାହ 3-4: ଟିକେ କାମ। ଭାରୀ ଜିନିଷ ଉଠାନ୍ତୁ ନାହିଁ।",
    "ସପ୍ତାହ 5-6: ଡାକ୍ତରଙ୍କ ଦ୍ୱାରା ଯାଞ୍ଚ। ଧୀରେ ଧୀରେ ସ୍ୱାଭାବିକ ଜୀବନକୁ ଫେରିବେ।",
    "ଅଧିକ ରକ୍ତସ୍ରାବ",
    "ଜ୍ୱର 38°C ରୁ ଅଧିକ",
    "ମୁଣ୍ଡବିନ୍ଧା ଯାହା ଔଷଧରେ ଭଲ ହେଉନାହିଁ",
    "ଶ୍ୱାସକ୍ରିୟାରେ କଷ୍ଟ କିମ୍ବା ଛାତିରେ ଯନ୍ତ୍ରଣା",
    "ଷ୍ଟିଚ୍ ରେ ଯନ୍ତ୍ରଣା, ଫୁଲା କିମ୍ବା ଦୁର୍ଗନ୍ଧ",
    "ଚେତନା ହରାଇବା କିମ୍ବା ମୁଣ୍ଡ ବୁଲାଇବା",
    "ମନ ଉଦାସ ରହିବା, ଛୁଆ ପ୍ରତି ଆଗ୍ରହ ନହେବା",
    "6-8 ଟି ଝୁଲା (ମସଲିନ୍)",
    "4-6 ବେବି ସୁଟ୍",
    "2 ଟି ଶାଲ୍ କିମ୍ବା ରଜାଈ",
    "ନାପି / ଡାଇପର",
    "ନାପି ରାସ୍ କ୍ରିମ୍",
    "ବେବି ସାବୁନ୍ ଏବଂ ସାମ୍ପୁ",
    "ହୁଡେଡ୍ ଟାୱେଲ",
    "କଟନ୍ ଉଲ୍ / ୱାଇପ୍ସ",
    "ନଖ କଟା ଯନ୍ତ୍ର",
    "ଥର୍ମୋମିଟର",
    "ଫିଡିଂ ବୋତଲ (ଯଦି ଆବଶ୍ୟକ)",
    "ବେବି ବ୍ୟାଗ୍"
  ],

  ur: [
    "بعد میں — 40 دن کا پلان",
    "ڈیلیوری کی تاریخ",
    "آج کا دن",
    "اس ہفتے کیا کریں",
    "فوراً ڈاکٹر کو بتائیں اگر",
    "ہسپتال کا ایک پرچی",
    "نام",
    "بلڈ گروپ",
    "الرجی (اگر ہے)",
    "ایمرجنسی نمبر",
    "ڈاکٹر کا نام",
    "ہسپتال کا نام",
    "پرنٹ / PDF بنائیں",
    "نرسری چیک لسٹ",
    "خرچہ",
    "کتنا (₹)",
    "کیا خرچہ",
    "شامل کریں",
    "کل",
    "یہ معلومات ہے — ڈاکٹر کا مشورہ نہیں۔",
    "آرام کے 5 حصے",
    "دن 1-5: صرف لیٹ کر آرام۔ اٹھنا صرف ٹوائلٹ اور کھانے کے لیے۔",
    "دن 6-10: بستر پر بیٹھ کر کام۔ زیادہ چلنا نہیں۔",
    "دن 11-15: بستر کے آس پاس۔ ہلکا چلنا، آہستہ۔",
    "ہفتہ 3-4: تھوڑا کام۔ بھاری چیز اٹھانا نہیں۔",
    "ہفتہ 5-6: ڈاکٹر سے چیک اپ۔ آہستہ آہستہ نارمل زندگی۔",
    "تیز خون بہنا",
    "بخار 38°C سے زیادہ",
    "سر درد جو دوا سے نہ جائے",
    "سانس پھولنا یا سینے میں درد",
    "ٹانکے میں درد، سوجن یا بدبو",
    "بے ہوشی یا چکر",
    "من اُداس رہنا، بچے میں دل نہ لگنا",
    "6-8 جھولے (مسلن)",
    "4-6 بیبی سوٹس",
    "2 شال یا رضائی",
    "نیپیز / ڈائپرز",
    "نیپی ریش کریم",
    "بیبی صابن اور شیمپو",
    "ہوڈیڈ تولیہ",
    "کاٹن وول / وائپس",
    "نل کٹر",
    "تھرمامیٹر",
    "فیڈنگ بوتل (اگر ضروری ہو)",
    "بیبی بیگ"
  ]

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
  function S(i) {
    var t = window.PP_STRINGS[currentLang()] || window.PP_STRINGS.hi || window.PP_STRINGS.en;
    return (t && t[i]) || (window.PP_STRINGS.hi[i]) || '';
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function daysSince(iso) {
    if (!iso) return null;
    var d = new Date(iso + 'T00:00:00');
    if (isNaN(d)) return null;
    var n = Math.floor((Date.now() - d.getTime()) / 86400000);
    return n >= 0 ? n + 1 : null;
  }

  /* ---------- the 40-day plan ---------- */
  function proUser() {
    try { return !!(window.isProUser && window.isProUser()); } catch (e) { return false; }
  }

  function renderLock(box) {
    var msg = (window.t && window.t('report_premium_only', 'Yeh Premium feature hai.')) || 'Yeh Premium feature hai.';
    var btn = (window.t && window.t('nav_premium', 'Premium')) || 'Premium';
    box.innerHTML =
      '<div style="padding:14px;border-radius:12px;background:#f4f0ff;border:1px solid #d9ccff;text-align:center">' +
        '<div style="font-size:1.5rem;line-height:1;margin-bottom:8px">\uD83D\uDD12</div>' +
        '<div style="font-size:.86rem;line-height:1.5;margin-bottom:12px">' + esc(msg) + '</div>' +
        '<button id="ppUpgradeBtn" class="btn btn-primary" style="width:auto;padding:10px 22px">' + esc(btn) + '</button>' +
      '</div>';
    var up = document.getElementById('ppUpgradeBtn');
    if (up) up.addEventListener('click', function () {
      // the Pro purchase lives in Settings, next to the licence box
      if (window.showView) window.showView('settings');
      setTimeout(function () {
        var buy = document.getElementById('buyPro');
        if (!buy) return;
        buy.scrollIntoView({ behavior: 'smooth', block: 'center' });
        buy.style.transition = 'box-shadow .25s';
        buy.style.boxShadow = '0 0 0 4px #c9b6ff';
        setTimeout(function () { buy.style.boxShadow = ''; }, 1600);
      }, 260);
    });
  }

  function renderPlan(st) {
    var box = document.getElementById('ppPlan');
    if (!box) return;
    if (!proUser()) { renderLock(box); return; }
    var date = (st.profile && st.profile.deliveryDate) || '';
    var inp = document.getElementById('ppDate');
    if (inp && inp.value !== date) inp.value = date;
    var day = daysSince(date);
    var out = '<div class="tiny muted" style="margin:8px 0 10px">' + esc(S(20)) + '</div>';
    var phases = [21, 22, 23, 24, 25];
    phases.forEach(function (k, i) {
      var active = day && (
        (i === 0 && day <= 5) || (i === 1 && day >= 6 && day <= 10) ||
        (i === 2 && day >= 11 && day <= 15) || (i === 3 && day >= 16 && day <= 28) ||
        (i === 4 && day >= 29));
      out += '<div style="padding:8px 10px;margin-bottom:6px;border-radius:10px;' +
        (active ? 'background:#efe9ff;border:1px solid #b9a7ee' : 'background:#f7f4fd') + '">' +
        '<div style="font-size:.85rem;line-height:1.5">' + esc(S(k)) + '</div></div>';
    });
    if (day) {
      out = '<div style="font-weight:700;color:#4b3f8f;margin:4px 0 8px">' +
        esc(S(2)) + ' ' + day + '</div>' + out;
    }
    box.innerHTML = out;
  }

  /* ---------- danger signs ---------- */
  function renderDanger() {
    var box = document.getElementById('ppDanger');
    if (!box) return;
    var items = [26, 27, 28, 29, 30, 31, 32].map(function (k) {
      return '<li style="margin:5px 0;font-size:.85rem;line-height:1.45">' + esc(S(k)) + '</li>';
    }).join('');
    box.innerHTML = '<div style="font-weight:700;color:#a4262c;margin:6px 0 6px">' +
      esc(S(4)) + '</div><ul style="margin:0;padding-left:20px">' + items + '</ul>';
  }

  /* ---------- labels ---------- */
  var LABELS = [
    ['pp-title', 0], ['pp-date-label', 1], ['pp-week-head', 3], ['pp-danger-head', 4],
    ['hs-title', 5], ['hs-name', 6], ['hs-blood', 7], ['hs-allergy', 8], ['hs-emerg', 9],
    ['hs-doctor', 10], ['hs-hospital', 11], ['hs-print', 12],
    ['nu-title', 13], ['bg-title', 14], ['bg-add', 17], ['bg-total', 18], ['pp-note', 19]
  ];
  function applyLabels() {
    LABELS.forEach(function (pair) {
      var el = document.querySelector('[data-pp="' + pair[0] + '"]');
      if (el) el.textContent = S(pair[1]);
    });
    var amt = document.getElementById('bgAmount');
    if (amt) amt.setAttribute('placeholder', S(15));
    var lbl = document.getElementById('bgLabel');
    if (lbl) lbl.setAttribute('placeholder', S(16));
  }

  /* ---------- nursery checklist ---------- */
  function renderNursery(st) {
    var box = document.getElementById('nuList');
    if (!box) return;
    if (!st.nursery) st.nursery = {};
    var html = '';
    for (var i = 33; i <= 44; i++) {
      var key = 'n' + i;
      html += '<label class="check-row"><input type="checkbox" data-nu="' + key + '"' +
        (st.nursery[key] ? ' checked' : '') + '/><span>' + esc(S(i)) + '</span></label>';
    }
    box.innerHTML = html;
  }

  /* ---------- budget ---------- */
  function renderBudget(st) {
    var box = document.getElementById('bgList');
    if (!box) return;
    var rows = st.budget || [];
    var total = rows.reduce(function (a, r) { return a + (Number(r.amount) || 0); }, 0);
    box.innerHTML = rows.length
      ? rows.map(function (r) {
          return '<div style="display:flex;justify-content:space-between;gap:8px;padding:7px 0;' +
            'border-bottom:1px solid #ece7f6;font-size:.85rem">' +
            '<span>' + esc(r.label) + '</span>' +
            '<span style="white-space:nowrap;font-weight:600">₹' + (Number(r.amount) || 0) +
            ' <button class="quick" data-bgdel="' + esc(r.id) + '" style="padding:2px 7px;font-size:.72rem">×</button></span>' +
            '</div>';
        }).join('')
      : '<p class="tiny muted">—</p>';
    var tot = document.getElementById('bgTotalVal');
    if (tot) tot.textContent = '₹' + total;
  }

  function fillHospital(st) {
    var h = st.hospital || {};
    ['name','blood','allergy','emerg','doctor','hospital'].forEach(function (k) {
      var el = document.querySelector('[data-hs="' + k + '"]');
      if (el && el.value !== (h[k] || '')) el.value = h[k] || '';
    });
  }

  function refresh(st) {
    applyLabels();
    fillHospital(st);
    renderPlan(st);
    renderDanger();
    renderNursery(st);
    renderBudget(st);
  }
  window.refreshPostpartum = refresh;

  function safeRefresh() {
    var s = window.getState ? window.getState() : null;
    if (s) { try { refresh(s); } catch (e) {} }
  }

  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(safeRefresh, 300);
    setTimeout(safeRefresh, 1400);   // state may still be decrypting on a locked phone

    // repaint every time the Records view is opened
    var rec = document.getElementById('view-records');
    if (rec && window.MutationObserver) {
      new MutationObserver(function () {
        if (!rec.classList.contains('hidden')) safeRefresh();
      }).observe(rec, { attributes: true, attributeFilter: ['class'] });
    }
  });
  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'langPicker') setTimeout(function () { if (window.state) refresh(window.state); }, 60);
  });

  /* ---------- wiring ---------- */
  function st() { return window.getState ? window.getState() : null; }
  function save() { return window.saveState ? window.saveState() : Promise.resolve(); }

  document.addEventListener('DOMContentLoaded', function () {
    var dateEl = document.getElementById('ppDate');
    if (dateEl) dateEl.addEventListener('change', function () {
      var s = st(); if (!s) return;
      s.profile.deliveryDate = dateEl.value || '';
      save(); renderPlan(s);
    });

    document.querySelectorAll('[data-hs]').forEach(function (el) {
      el.addEventListener('change', function () {
        var s = st(); if (!s) return;
        if (!s.hospital) s.hospital = {};
        s.hospital[el.getAttribute('data-hs')] = el.value.trim();
        save();
      });
    });

    var printBtn = document.getElementById('hsPrintBtn');
    if (printBtn) printBtn.addEventListener('click', function () {
      var s = st(); if (!s) return;
      var h = s.hospital || {};
      var rows = [[S(6), h.name], [S(7), h.blood], [S(8), h.allergy],
                  [S(9), h.emerg], [S(10), h.doctor], [S(11), h.hospital]];
      var area = document.getElementById('ppPrintArea');
      if (!area) return;
      area.innerHTML = '<h2>' + esc(S(5)) + '</h2>' + rows.map(function (r) {
        return '<div class="row"><b>' + esc(r[0]) + '</b><span>' + esc(r[1] || '—') + '</span></div>';
      }).join('') + '<p style="margin-top:18px;font-size:13px;color:#666">' + esc(S(19)) + '</p>';
      window.print();
    });

    var nu = document.getElementById('nuList');
    if (nu) nu.addEventListener('change', function (e) {
      var k = e.target && e.target.getAttribute('data-nu');
      if (!k) return;
      var s = st(); if (!s) return;
      if (!s.nursery) s.nursery = {};
      s.nursery[k] = e.target.checked;
      save();
    });

    var addBtn = document.getElementById('bgAddBtn');
    if (addBtn) addBtn.addEventListener('click', function () {
      var s = st(); if (!s) return;
      var lbl = document.getElementById('bgLabel');
      var amt = document.getElementById('bgAmount');
      var label = (lbl.value || '').trim();
      var amount = Number(amt.value);
      if (!label && !amount) return;
      if (!s.budget) s.budget = [];
      s.budget.push({ id: 'b' + Date.now(), label: label || '—', amount: amount || 0 });
      lbl.value = ''; amt.value = '';
      save(); renderBudget(s);
    });

    var list = document.getElementById('bgList');
    if (list) list.addEventListener('click', function (e) {
      var id = e.target && e.target.getAttribute('data-bgdel');
      if (!id) return;
      var s = st(); if (!s) return;
      s.budget = (s.budget || []).filter(function (r) { return r.id !== id; });
      save(); renderBudget(s);
    });
  });

})();
