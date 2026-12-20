/* =====================================================================
 * content.js  —  Week-by-week general information (OFFLINE, no network)
 * ---------------------------------------------------------------------
 * IMPORTANT / ZAROORI:
 *  - Yeh GENERAL, publicly-known information hai (size comparisons aur
 *    typical milestones). Yeh MEDICAL ADVICE NAHI hai.
 *  - Production mein launch karne se pehle ek qualified doctor (OB-GYN)
 *    se poora content REVIEW karwana zaroori hai. Review ke baad hi
 *    "doctor-verified" label lagayein.
 * ===================================================================== */

window.WEEK_CONTENT = {
  4:  { size: "khas-khas ka beej (poppy seed)",  note: "Implantation ho chuka hai. Bhari petna test ab positive aa sakta hai." },
  5:  { size: "til (sesame seed)",              note: "Heart aur neural tube ban-na shuru. Folic acid zaroori." },
  6:  { size: "masoor dal (lentil)",            note: "Dil dhadakna shuru. Morning sickness shuru ho sakti hai." },
  7:  { size: "blueberry",                      note: "Chehra, aankh aur kaan ban rahe hain. Thakan common hai." },
  8:  { size: "rajma (kidney bean)",            note: "Haath-pair ke chhote ankur. Kaafi thakan aur nausea." },
  9:  { size: "angoor (grape)",                 note: "Ungliyan ban rahi hain. Pehla ultrasound ka waqt." },
  10: { size: "kumquat / chhoti nimbu",         note: "Sab bade organs ban chuke. Fetus kehlaata hai ab." },
  11: { size: "anjeer (fig)",                   note: "Sarir ka size badh raha hai. Khushkhabri ka time (NT scan)." },
  12: { size: "lime (nimbu)",                   note: "Reflexes shuru. First trimester ka ant aas-paas." },
  13: { size: "matar ka phali (pea pod)",       note: "Second trimester shuru. Nausea aksar kam hoti hai." },
  14: { size: "nimbu (lemon)",                  note: "Chehre ke expressions ban rahe hain. Energy laut sakti hai." },
  15: { size: "seb (apple)",                    note: "Haddi aur muscles strong ho rahi hain. Halka movement." },
  16: { size: "avocado",                        note: "Kuch maaein pehli halki kicks feel kar sakti hain." },
  17: { size: "nashpati (pear)",                note: "Fat jama ho raha hai — warmth ke liye." },
  18: { size: "shimla mirch (bell pepper)",     note: "Awaaz sun-na shuru. Anomaly scan ka waqt." },
  19: { size: "aam (mango)",                    note: "Vernix (protective coating) ban raha hai." },
  20: { size: "kela (banana)",                  note: "Aadha safar! Movements clear mehsoos hote hain." },
  21: { size: "gajar (carrot)",                 note: "Kicks aur rolling feel karna common." },
  22: { size: "papaya (small)",                 note: "Aankhein ban chuki, abhi band rehti hain." },
  23: { size: "anannas (pineapple)",            note: "Sunn sakta hai; aapki awaaz pehchan sakta hai." },
  24: { size: "makka (corn cob)",               note: "Lungs develop ho rahe. Glucose test ka waqt." },
  25: { size: "shalgam (turnip)",               note: "Baal aur rang ban rahe hain." },
  26: { size: "hari mirch (spring onion)",      note: "Aankhein khul sakti hain. Kick count shuru karein." },
  27: { size: "phool gobi (cauliflower)",       note: "Third trimester ke kareeb. Nind bhaari ho sakti hai." },
  28: { size: "baingan (aubergine)",            note: "Third trimester shuru. Doctor visits badhengi." },
  29: { size: "kaddu (butternut squash)",       note: "Muscles aur lungs mature ho rahe." },
  30: { size: "patta gobi (cabbage)",           note: "Brain tezi se badh raha hai. Amniotic fluid kam." },
  31: { size: "naariyal (coconut)",             note: "Sab senses kaam kar rahe. Weight badh raha." },
  32: { size: "jicama / kacchu",                note: "Nails aur skin mature. Practice breathing." },
  33: { size: "anannas (pineapple)",            note: "Haddiyan mazboot ho rahi. Immune system ban raha." },
  34: { size: "kharbooja (cantaloupe)",         note: "Lungs lagbhag taiyaar. Central nervous system maturing." },
  35: { size: "honeydew melon",                 note: "Kidneys poori tarah developed. Weight tezi se badh." },
  36: { size: "romaine lettuce",                note: "Baby 'engaged' ho sakta hai (position neeche)." },
  37: { size: "swiss chard / palak",            note: "Early term. Baby ab near-term hai." },
  38: { size: "leek (hari pyaaz)",              note: "Poora term. Apni grip ban rahi hai." },
  39: { size: "tarbooz (watermelon, small)",    note: "Full term. Kisi bhi din delivery ho sakti hai." },
  40: { size: "kaddu (pumpkin, small)",         note: "Due date! 40 hafte poore." },
  41: { size: "tarbooz (watermelon)",           note: "Due date ke baad — doctor se consult karein." },
  42: { size: "—",                              note: "Late term — doctor monitoring zaroori." }
};

/* Common symptoms that a user can log (free-text bhi allowed) */
window.SYMPTOM_LIST = [
  "Nausea / ulti", "Thakan", "Chakkar", "Sir dard", "Kamar dard",
  "Pet dard / cramps", "Saans phoolna", "Heartburn", "Kabz",
  "Pairon mein sujan", "Mood swings", "Neend na aana",
  "Bhookh kam", "Bhookh zyada", "Discharge", "Spotting / bleeding"
];

/* Hospital-bag checklist (editable by user) */
window.DEFAULT_CHECKLIST = [
  { group: "Maa ke liye", items: ["ID aur papers (Aadhaar, hospital card)", "Nighties (2-3)", "Maternity pads", "Toiletries", "Slippers", "Phone + charger", "Water bottle", "Snacks"] },
  { group: "Baby ke liye", items: ["Baby clothes (2-3 sets)", "Swaddle / wrapper", "Diapers", "Baby wipes", "Baby blanket", "Mittens aur socks"] },
  { group: "Zaroori documents", items: ["All scan reports", "Blood test reports", "Doctor's prescriptions", "Insurance card"] }
];
