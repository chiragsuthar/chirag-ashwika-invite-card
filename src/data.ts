// All copy in three languages: [Gujarati, Hindi, English]
export type Lang = "gu" | "hi" | "en";
export type Tri = readonly [string, string, string];
export const LANGS: { code: Lang; label: string }[] = [
  { code: "gu", label: "ગુજરાતી" },
  { code: "hi", label: "हिंदी" },
  { code: "en", label: "English" },
];
export const IX: Record<Lang, 0 | 1 | 2> = { gu: 0, hi: 1, en: 2 };

const DIGITS: Record<Lang, string> = { gu: "૦૧૨૩૪૫૬૭૮૯", hi: "०१२३४५६७८९", en: "0123456789" };
export const toDigits = (v: string | number, l: Lang) =>
  String(v).replace(/[0-9]/g, (c) => DIGITS[l][+c]);

export const PHONE_DISPLAY = "92659 81003";

/* The one event on this card: dinner on Saturday 23 January 2027, 7:00 PM IST. */
export const DINNER = { h: 19, m: 0, mins: 120, start: new Date(Date.UTC(2027, 0, 23, 13, 30)) };

/* Where the dinner is. This is the only place to change the venue. */
export const PLACE: { name: Tri; addr: Tri; short: Tri; loc: string; maps: string } = {
  name: ["શિખર લેન્ડમાર્ક", "शिखर लैंडमार्क", "Shikhar Landmark"],
  addr: [
    "ભગવતી ફાર્મ નજીક, અપોલો ઈન્ટરનેશનલ સ્કૂલની બાજુમાં, ત્રાગડ, અમદાવાદ, ગુજરાત – ૩૮૨૪૭૦",
    "भगवती फार्म के पास, अपोलो इंटरनेशनल स्कूल के बगल में, त्रागड, अहमदाबाद, गुजरात – ३८२४७०",
    "Near Bhagwati Farm, beside Apollo International School, Tragad, Ahmedabad, Gujarat – 382470",
  ],
  short: ["શિખર લેન્ડમાર્ક, ત્રાગડ, અમદાવાદ", "शिखर लैंडमार्क, त्रागड, अहमदाबाद", "Shikhar Landmark, Tragad, Ahmedabad"],
  loc: "Shikhar Landmark, Tragad, Ahmedabad, Gujarat 382470",
  maps: "https://www.google.com/maps/search/?api=1&query=Shikhar+Landmark%2C+Tragad%2C+Ahmedabad%2C+Gujarat+382470",
};

export const T = {
  mantra: ["॥ શ્રી ગણેશાય નમઃ ॥", "॥ श्री गणेशाय नमः ॥", "॥ Shri Ganeshaya Namah ॥"],
  groom: ["ચિરાગ", "चिराग", "Chirag"],
  bride: ["આશ્વિકા", "आश्विका", "Ashwika"],
  chi: ["ચિ.", "चि.", ""],
  gateOpen: ["આમંત્રણ ખોલો", "निमंत्रण खोलें", "Open the invitation"],
  shubh: ["શુભ વિવાહ", "शुभ विवाह", "Shubh Vivah"],
  cDays: ["દિવસ", "दिन", "days"],
  cHours: ["કલાક", "घंटे", "hours"],
  cMins: ["મિનિટ", "मिनट", "min"],
  cSecs: ["સેકન્ડ", "सेकंड", "sec"],
  letterTitle: ["મંગલ પરિણયોત્સવ", "मंगल परिणयोत्सव", "Mangal Parinayotsav"],
  p1: [
    "સહર્ષ જણાવવાનું કે અમારા કુળદેવી આઈ શ્રી બ્રહ્માણી માતાજી, પીઠડ માતાજી તથા સિકોતર માતાજીની અસીમ કૃપાથી અને વડીલોના આશીર્વાદ તથા વાત્સલ્યભર્યા સાનિધ્યમાં હર્ષોલ્લાસ સાથે જણાવવાનું કે",
    "सहर्ष सूचित करते हैं कि हमारी कुलदेवी आई श्री ब्रह्माणी माताजी, पीठड माताजी एवं सिकोतर माताजी की असीम कृपा से तथा बड़ों के आशीर्वाद और स्नेहपूर्ण सान्निध्य में, हर्षोल्लास के साथ",
    "By the boundless grace of our family goddesses Aai Shri Brahmani Mataji, Pithad Mataji and Sikotar Mataji, and with the blessings and loving presence of our elders, we joyfully announce the wedding of",
  ],
  groomFrom: ["વઘાડા નિવાસી (હાલ ન્યૂ ચાંદખેડા, અમદાવાદ),", "वघाडा निवासी (वर्तमान न्यू चांदखेडा, अहमदाबाद),", "of Vaghada (now New Chandkheda, Ahmedabad),"],
  groomParents: [
    "અ. સૌ. વર્ષાબેન તથા શ્રી વિષ્ણુભાઈ લલ્લુભાઈ સુથાર (પાટડીયા) ના આત્મજ",
    "अ. सौ. वर्षाबेन एवं श्री विष्णुभाई लल्लुभाई सुथार (पाटडीया) के सुपुत्र",
    "son of Smt. Varshaben and Shri Vishnubhai Lallubhai Suthar (Patadiya)",
  ],
  weds: ["ના શુભ લગ્ન", "का शुभ विवाह", "with"],
  brideFrom: ["ઉણ નિવાસી (હાલ ચાંદલોડિયા, અમદાવાદ),", "ऊण निवासी (वर्तमान चांदलोडिया, अहमदाबाद),", "of Un (now Chandlodiya, Ahmedabad),"],
  brideParents: [
    "અ. સૌ. નીતાબેન તથા શ્રી હસમુખભાઈ જયંતિભાઈ દરજી (સોલંકી) ની આત્મજા સાથે",
    "अ. सौ. नीताबेन एवं श्री हसमुखभाई जयंतिभाई दरजी (सोलंकी) की सुपुत्री के साथ",
    "daughter of Smt. Nitaben and Shri Hasmukhbhai Jayantibhai Darji (Solanki).",
  ],
  addCal: ["કૅલેન્ડરમાં ઉમેરો", "कैलेंडर में जोड़ें", "Add to calendar"],
  openMaps: ["નકશામાં જુઓ", "नक्शे में देखें", "Open in Google Maps"],
  musicOn: ["સંગીત બંધ કરો", "संगीत बंद करें", "Turn music off"],
  musicOff: ["સંગીત ચાલુ કરો", "संगीत चालू करें", "Turn music on"],
  hostTitle: ["નિમંત્રક", "निमंत्रक", "Your hosts"],
  host1: ["શ્રી વિષ્ણુભાઈ લલ્લુભાઈ સુથાર", "श्री विष्णुभाई लल्लुभाई सुथार", "Shri Vishnubhai Lallubhai Suthar"],
  host2: ["અ.સૌ. વર્ષાબેન વિષ્ણુભાઈ સુથાર", "अ.सौ. वर्षाबेन विष्णुभाई सुथार", "Smt. Varshaben Vishnubhai Suthar"],
  host3: ["દેવ વિષ્ણુભાઈ સુથાર", "देव विष्णुभाई सुथार", "Dev Vishnubhai Suthar"],
  hostAddr: [
    "બી-૩૦૪, શિખર લેન્ડમાર્ક, નિયર ભગવતી ફાર્મ, બીસાઈડ અપોલો ઈન્ટરનેશનલ સ્કૂલની બાજુમાં, ત્રાગડ, અમદાવાદ, ગુજરાત – ૩૮૨૪૭૦",
    "बी-३०४, शिखर लैंडमार्क, भगवती फार्म के पास, अपोलो इंटरनेशनल स्कूल के बगल में, त्रागड, अहमदाबाद, गुजरात – ३८२४७०",
    "B-304, Shikhar Landmark, near Bhagwati Farm, beside Apollo International School, Tragad, Ahmedabad, Gujarat – 382470",
  ],
  mobile: ["મો.", "मो.", "Mobile"],
  tabDays: ["{n} દિવસ બાકી · ચિરાગ ♥ આશ્વિકા", "{n} दिन बाकी · चिराग ♥ आश्विका", "{n} days to go · Chirag ♥ Ashwika"],

  gateSub: ["ભોજન સમારંભમાં આપને સહપરિવાર ભાવભર્યું આમંત્રણ", "भोजन समारोह में आपको सपरिवार भावभरा आमंत्रण", "You and your family are warmly invited to dinner"],
  countDone: ["ભોજન સમારંભમાં આપનું સ્વાગત છે!", "भोजन समारोह में आपका स्वागत है!", "Dinner is served. Welcome!"],
  countLabel: ["ભોજન સમારંભને બાકી", "भोजन समारोह में बाकी", "Until we dine together"],
  dear: ["સ્નેહી સોસાયટી મિત્રો,", "प्रिय सोसाइटी के मित्रो,", "Dear society friends,"],
  p2: [
    "નિર્ધારેલ છે. આ શુભ પ્રસંગની ખુશીમાં સંવત ૨૦૮૩ ના પોષ વદ – ૧, તા. ૨૩-૦૧-૨૦૨૭, શનિવારે સાંજે ૭:૦૦ કલાકે ભોજન સમારંભ રાખેલ છે. તો આપ સહપરિવાર પધારી, નવદંપતીને શુભ આશિષ આપી, અમારી સાથે ભોજન લેશો તેવી ભાવભરી વિનંતી.",
    "होने जा रहा है। इस शुभ अवसर की खुशी में संवत २०८३ पौष वद १, दिनांक २३-०१-२०२७, शनिवार को शाम ७:०० बजे भोजन समारोह रखा गया है। आप सपरिवार पधारकर नवदंपति को शुभाशीष दें और हमारे साथ भोजन करें, यही भावभरा निवेदन है।",
    "To celebrate, we are hosting a dinner on Saturday, 23 January 2027 at 7:00 PM (Vikram Samvat 2083, Posh Vad 1). Please join us with your family, bless the couple and share a happy meal with us.",
  ],
  dinner: ["ભોજન સમારંભ", "भोजन समारोह", "Dinner"],
  dinnerNote: ["સૌ સાથે મળીને પ્રેમભર્યું ભોજન.", "सब मिलकर प्रेम भरा भोजन।", "Good food, good company and your blessings."],
  dinnerDate: ["સંવત ૨૦૮૩, પોષ વદ ૧ · શનિવાર, ૨૩-૦૧-૨૦૨૭", "संवत २०८३, पौष वद १ · शनिवार, २३-०१-२०२७", "Vikram Samvat 2083, Posh Vad 1 · Saturday, 23 January 2027"],
  welcome: ["", "स्वागत है", "Welcome"],
  galleryKicker: ["અમારી ઝલક", "हमारी झलक", "A little glimpse"],
  galleryTitle: ["સાથે સાથે", "साथ साथ", "Together"],
  galleryHint: ["ફોટા પર ટૅપ કરી મોટો જુઓ", "फ़ोटो पर टैप करके बड़ा देखिए", "Tap a photo to see it larger"],
  tapNames: ["નામ પર ટૅપ કરો", "नाम पर टैप कीजिए", "Tap the names"],
  month: ["જાન્યુઆરી ૨૦૨૭", "जनवरी २०२७", "January 2027"],
  sat: ["શનિવાર", "शनिवार", "Saturday"],
  addrKicker: ["સરનામું", "पता", "Address"],
  addrTitle: ["રસ્તો શોધો", "रास्ता खोजिए", "Find your way"],
  venueLabel: ["ભોજન સમારંભ સ્થળ", "भोजन समारोह स्थल", "Dinner venue"],
  scanHint: ["ફોનથી QR સ્કેન કરો અને રસ્તો મેળવો", "फ़ोन से QR स्कैन कीजिए और रास्ता पाइए", "Scan the QR with your phone for directions"],
} as const satisfies Record<string, Tri>;

export const MANTRAS: Tri[] = [
  ["શ્રી બ્રહ્માણી માતાય નમઃ", "श्री ब्रह्माणी माताय नमः", "Shri Brahmani Mataye Namah"],
  ["શ્રી પીઠડ માતાય નમઃ", "श्री पीठड माताय नमः", "Shri Pithad Mataye Namah"],
  ["શ્રી સિકોતર માતાય નમઃ", "श्री सिकोतर माताय नमः", "Shri Sikotar Mataye Namah"],
  ["શ્રી મેલડી માતાય નમઃ", "श्री मेलडी माताय नमः", "Shri Meldi Mataye Namah"],
  ["જય શ્રી ગોગા મહારાજ", "जय श्री गोगा महाराज", "Jai Shri Goga Maharaj"],
];

export function fmtTime(h: number, m: number, l: Lang) {
  const h12 = h % 12 || 12, mm = String(m).padStart(2, "0");
  if (l === "en") return `${h12}:${mm} ${h < 12 ? "AM" : "PM"}`;
  const per = h < 12 ? 0 : h < 16 ? 1 : h < 21 ? 2 : 3;
  const P = { gu: ["સવારે", "બપોરે", "સાંજે", "રાત્રે"], hi: ["सुबह", "दोपहर", "शाम", "रात"] }[l][per];
  return `${P} ${toDigits(h12, l)}:${toDigits(mm, l)} ${l === "gu" ? "કલાકે" : "बजे"}`;
}

export function gcalUrl(title: string, start: Date, mins: number, loc = "", details = "") {
  const f = (t: Date) => t.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const end = new Date(start.getTime() + mins * 60000);
  const p = new URLSearchParams({ action: "TEMPLATE", text: title, dates: `${f(start)}/${f(end)}`, details, location: loc, ctz: "Asia/Kolkata" });
  return "https://calendar.google.com/calendar/render?" + p.toString();
}
