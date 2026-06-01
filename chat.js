const ouremailforsupprt = "saudi2034.contact@gmail.com";

const pages = {
  shop: "Shop Page.html",
  visitorGuide: "VisitorGuide1.html",
  support: "conact.html",
  fixtures: "hero1.html#matches-section"
};

const CB = {
  en: {
    title: "Visitor Assistant",
    reset: "Reset",
    send: "Send",
    placeholder: "Ask a question...",
    typing: "Assistant is typing...",

    welcome: "Welcome to your Saudi 2034 Visitor Assistant",
    intro: "I can help you explore stadiums, host cities, visitor guide information, shop options, and support.",
    choose: "Choose one of the frequently asked questions below or ask your own question.",

    faqStadiums: "How can I explore the stadiums?",
    faqCities: "What are the host cities?",
    faqAttractions: "Where can I find nearby attractions?",
    faqMatchday: "How can I prepare for matchday?",
    faqSupport: "How can I contact support?",
    faqShop: "Where can I buy merchandise?",

    riyadh: "Riyadh",
    jeddah: "Jeddah",
    khobar: "Al Khobar",
    abha: "Abha",
    neom: "NEOM",

    chooseCity: "Choose a city.",
    chooseStadium: "Choose a stadium.",
    hostCitiesText: "The host cities featured on the website are:",
    hiReply: "Hi!",
    visitorGuideReply: "The Visitor Guide provides helpful information for first-time visitors, including general guidance and useful details to support their overall World Cup experience.",
    shopReply: "You can explore Saudi 2034 merchandise and purchasing information through the Shop section.",
    supportReply: "You can contact support at:",
    fixturesReply: "You can check match schedules through the Fixtures section.",
    fallback: "Sorry, I do not have enough information about that yet.",
    pleaseContact: "Please contact support at:",

    openVisitorGuide: "Open Visitor Guide",
    openShop: "Open Shop",
    openSupport: "Open Support",
    openFixtures: "Open Fixtures",

    kingSalman: "King Salman Stadium",
    kingFahd: "King Fahd Sports City",
    southRiyadh: "South Riyadh Stadium",
    princeMohammed: "Prince Mohammed Stadium",
    princeFaisal: "Prince Faisal Stadium",
    newMurabba: "New Murabba Stadium",
    roshn: "ROSHN Stadium",
    alAwwal: "Al Awwal Park",
    kingAbdullah: "King Abdullah Sports City",
    qiddiyaCoast: "Qiddiya Coast Stadium",
    jeddahCentral: "Jeddah Central Stadium",
    kaec: "KAEC Stadium",
    aramco: "Aramco Stadium",
    kingKhalid: "King Khalid University Stadium",
    neomStadium: "NEOM Stadium"
  },

  ar: {
    title: "مساعد الزوار",
    reset: "إعادة تعيين",
    send: "إرسال",
    placeholder: "اطرح سؤالاً...",
    typing: "المساعد يكتب...",

    welcome: "مرحبًا بك في مساعد زوار السعودية 2034",
    intro: "يمكنني مساعدتك في استكشاف الملاعب، المدن المستضيفة، دليل الزائر، المتجر، والدعم.",
    choose: "اختر أحد الأسئلة الشائعة أدناه أو اكتب سؤالك.",

    faqStadiums: "كيف أستكشف الملاعب؟",
    faqCities: "ما هي المدن المستضيفة؟",
    faqAttractions: "أين أجد المعالم السياحية القريبة؟",
    faqMatchday: "كيف أستعد ليوم المباراة؟",
    faqSupport: "كيف أتواصل مع الدعم؟",
    faqShop: "كيف أصل للمتجر؟",

    riyadh: "الرياض",
    jeddah: "جدة",
    khobar: "الخبر",
    abha: "أبها",
    neom: "نيوم",

    chooseCity: "اختر مدينة.",
    chooseStadium: "اختر ملعبًا.",
    hostCitiesText: "المدن المستضيفة الموجودة في الموقع هي:",
    hiReply: "مرحبًا!",
    visitorGuideReply: "يوفر دليل الزائر معلومات مفيدة للزوار لأول مرة، تشمل إرشادات عامة وتفاصيل تساعدهم في تجربة كأس العالم.",
    shopReply: "يمكنك استكشاف منتجات السعودية 2034 ومعلومات الشراء من خلال قسم المتجر.",
    supportReply: "يمكنك التواصل مع الدعم عبر:",
    fixturesReply: "يمكنك الاطلاع على جدول المباريات من خلال قسم المباريات.",
    fallback: "عذرًا، لا أملك معلومات كافية عن هذا السؤال حاليًا.",
    pleaseContact: "يرجى التواصل مع الدعم عبر:",

    openVisitorGuide: "فتح دليل الزوار",
    openShop: "فتح المتجر",
    openSupport: "فتح الدعم",
    openFixtures: "فتح جدول المباريات",

    kingSalman: "ملعب الملك سلمان",
    kingFahd: "مدينة الملك فهد الرياضية",
    southRiyadh: "ملعب جنوب الرياض",
    princeMohammed: "ملعب الأمير محمد بن سلمان",
    princeFaisal: "ملعب الأمير فيصل بن فهد",
    newMurabba: "ملعب المربع الجديد",
    roshn: "ملعب روشن",
    alAwwal: "الأول بارك",
    kingAbdullah: "مدينة الملك عبدالله الرياضية",
    qiddiyaCoast: "ملعب القدية الساحلي",
    jeddahCentral: "ملعب جدة المركزي",
    kaec: "ملعب مدينة الملك عبدالله الاقتصادية",
    aramco: "ملعب أرامكو",
    kingKhalid: "ملعب جامعة الملك خالد",
    neomStadium: "ملعب نيوم"
  }
};

function getCBLang(){
  return sessionStorage.getItem("tra1") || "en";
}

function getCBText(){
  return CB[getCBLang()] || CB.en;
}

function faqPanel(){
  const t = getCBText();
  return `
  <div class="ft">
    <button onclick="asqq('faq_stadiums')">${t.faqStadiums}</button>
    <button onclick="asqq('faq_cities')">${t.faqCities}</button>
    <button onclick="asqq('faq_attractions')">${t.faqAttractions}</button>
    <button onclick="asqq('faq_matchday')">${t.faqMatchday}</button>
    <button onclick="asqq('faq_support')">${t.faqSupport}</button>
    <button onclick="asqq('faq_shop')">${t.faqShop}</button>
  </div>`;
}

function cityListText(){
  const t = getCBText();
  return `
  ${t.hostCitiesText}
  <br><br>
  • ${t.riyadh}<br>
  • ${t.jeddah}<br>
  • ${t.khobar}<br>
  • ${t.abha}<br>
  • ${t.neom}
  `;
}

function cityPanel(){
  const t = getCBText();
  return `
  <div class="ft">
    <button onclick="asqq('city_riyadh')">${t.riyadh}</button>
    <button onclick="asqq('city_jeddah')">${t.jeddah}</button>
    <button onclick="asqq('city_khobar')">${t.khobar}</button>
    <button onclick="asqq('city_abha')">${t.abha}</button>
    <button onclick="asqq('city_neom')">${t.neom}</button>
  </div>`;
}

function stadiumPanel(city){
  const t = getCBText();

  if(city === "riyadh"){
    return `
    <div class="ft">
      <button onclick="window.location.href='RdhP.html#king-salman-stadium'">${t.kingSalman}</button>
      <button onclick="window.location.href='RdhP.html#king-fahad-stadium'">${t.kingFahd}</button>
      <button onclick="window.location.href='RdhP.html#south-riyadh-stadium'">${t.southRiyadh}</button>
      <button onclick="window.location.href='RdhP.html#prince-mohammed-bin-salman-stadium'">${t.princeMohammed}</button>
      <button onclick="window.location.href='RdhP.html#prince-faisal-bin-fahd-stadium'">${t.princeFaisal}</button>
      <button onclick="window.location.href='RdhP.html#new-murabba-stadium'">${t.newMurabba}</button>
      <button onclick="window.location.href='RdhP.html#roshn-stadium'">${t.roshn}</button>
      <button onclick="window.location.href='RdhP.html#al-awwal-park'">${t.alAwwal}</button>
    </div>`;
  }

  if(city === "jeddah"){
    return `
    <div class="ft">
      <button onclick="window.location.href='jeddahP.html#king-abdullah-stadium'">${t.kingAbdullah}</button>
      <button onclick="window.location.href='jeddahP.html#qiddiya-coast-stadium'">${t.qiddiyaCoast}</button>
      <button onclick="window.location.href='jeddahP.html#jeddah-central-stadium'">${t.jeddahCentral}</button>
      <button onclick="window.location.href='jeddahP.html#kaec-stadium'">${t.kaec}</button>
    </div>`;
  }

  if(city === "khobar"){
    return `
    <div class="ft">
      <button onclick="window.location.href='alkhobarP.html#aramco-stadium'">${t.aramco}</button>
    </div>`;
  }

  if(city === "abha"){
    return `
    <div class="ft">
      <button onclick="window.location.href='abhaP.html#king-khalid-university-stadium'">${t.kingKhalid}</button>
    </div>`;
  }

  if(city === "neom"){
    return `
    <div class="ft">
      <button onclick="window.location.href='neomP.html#neom-stadium'">${t.neomStadium}</button>
    </div>`;
  }

  return cityPanel();
}

function touristCityPanel(){
  const t = getCBText();
  return `
  <div class="ft">
    <button onclick="asqq('tourcity_riyadh')">${t.riyadh}</button>
    <button onclick="asqq('tourcity_jeddah')">${t.jeddah}</button>
    <button onclick="asqq('tourcity_khobar')">${t.khobar}</button>
    <button onclick="asqq('tourcity_abha')">${t.abha}</button>
    <button onclick="asqq('tourcity_neom')">${t.neom}</button>
  </div>`;
}

function touristStadiumPanel(city){
  const t = getCBText();

  if(city === "riyadh"){
    return `
    <div class="ft">
      <a class="faq-link-btn" href="king salman riyadh.html"><button>${t.kingSalman}</button></a>
      <a class="faq-link-btn" href="riyadh_king_fahd_sports_city_stadium_four_cards(1).html"><button>${t.kingFahd}</button></a>
      <a class="faq-link-btn" href="south_riyadh_stadium_no_red_sand.html"><button>${t.southRiyadh}</button></a>
      <a class="faq-link-btn" href="prince_mohammed_bin_salman_stadium(1).html"><button>${t.princeMohammed}</button></a>
      <a class="faq-link-btn" href="prince_faisal_bin_fahd_stadium(1).html"><button>${t.princeFaisal}</button></a>
      <a class="faq-link-btn" href="new_murabba_clean_template.html"><button>${t.newMurabba}</button></a>
      <a class="faq-link-btn" href="roshn.html"><button>${t.roshn}</button></a>
      <a class="faq-link-btn" href="ALAWWAL PARK.html"><button>${t.alAwwal}</button></a>
    </div>`;
  }

  if(city === "jeddah"){
    return `
    <div class="ft">
      <a class="faq-link-btn" href="King abfu;;ah sports city.html"><button>${t.kingAbdullah}</button></a>
      <a class="faq-link-btn" href="Use_this_for_qiddya_staduims_chatbot_email.html"><button>${t.qiddiyaCoast}</button></a>
      <a class="faq-link-btn" href="jeddah_central_development_stadium.html"><button>${t.jeddahCentral}</button></a>
      <a class="faq-link-btn" href="kaec_stadium_jeddah.html"><button>${t.kaec}</button></a>
    </div>`;
  }

  if(city === "khobar"){
    return `
    <div class="ft">
      <a class="faq-link-btn" href="llkhobar(1).html"><button>${t.aramco}</button></a>
    </div>`;
  }

  if(city === "abha"){
    return `
    <div class="ft">
      <a class="faq-link-btn" href="abha.html"><button>${t.kingKhalid}</button></a>
    </div>`;
  }

  if(city === "neom"){
    return `
    <div class="ft">
      <a class="faq-link-btn" href="NEOM.html"><button>${t.neomStadium}</button></a>
    </div>`;
  }

  return cityPanel();
}

function linkButton(label, url){
  return `<div class="ft"><button onclick="window.location.href='${url}'">${label}</button></div>`;
}

function getDefaultMsg(){
  const t = getCBText();
  return `
  <div class="bm">
    ${t.welcome}<br>
    ${t.intro}<br>
    ${t.choose}
    ${faqPanel()}
  </div>`;
}

function resetc(){
  document.getElementById("ctm").innerHTML = getDefaultMsg();
  document.getElementById("sqs").innerHTML = "";
  document.getElementById("uin").value = "";
  scrollToBottom();
}

function tc(){
  const thechatbox = document.getElementById("idcb");

  if(thechatbox.style.display === "block"){
    thechatbox.style.display = "none";
    resetc();
  } else {
    applyChatbotLanguage();
    resetc();
    thechatbox.style.display = "block";
  }
}

function aum(text){
  const msgs = document.getElementById("ctm");
  const div = document.createElement("div");
  div.className = "um";
  div.textContent = text;
  msgs.appendChild(div);
  scrollToBottom();
}

function abm(text){
  const msgs = document.getElementById("ctm");
  const div = document.createElement("div");
  div.className = "bm";
  div.innerHTML = text;
  msgs.appendChild(div);
  scrollToBottom();
}

function normalizeText(value){
  return value.toLowerCase().trim();
}

function showTypingThenReply(reply){
  const msgs = document.getElementById("ctm");
  const typing = document.createElement("div");
  typing.className = "bm";
  typing.textContent = getCBText().typing;
  msgs.appendChild(typing);
  scrollToBottom();

  setTimeout(function(){
    typing.remove();
    abm(reply);
  }, 250);
}

function gbr(userwords){
  const text = normalizeText(userwords);
  const t = getCBText();

  if(text.includes("tourcity_riyadh")) return `${t.chooseStadium}${touristStadiumPanel("riyadh")}`;
  if(text.includes("tourcity_jeddah")) return `${t.chooseStadium}${touristStadiumPanel("jeddah")}`;
  if(text.includes("tourcity_khobar")) return `${t.chooseStadium}${touristStadiumPanel("khobar")}`;
  if(text.includes("tourcity_abha")) return `${t.chooseStadium}${touristStadiumPanel("abha")}`;
  if(text.includes("tourcity_neom")) return `${t.chooseStadium}${touristStadiumPanel("neom")}`;

  if(text.includes("city_riyadh")) return `${t.chooseStadium}${stadiumPanel("riyadh")}`;
  if(text.includes("city_jeddah")) return `${t.chooseStadium}${stadiumPanel("jeddah")}`;
  if(text.includes("city_khobar")) return `${t.chooseStadium}${stadiumPanel("khobar")}`;
  if(text.includes("city_abha")) return `${t.chooseStadium}${stadiumPanel("abha")}`;
  if(text.includes("city_neom")) return `${t.chooseStadium}${stadiumPanel("neom")}`;

  if(text.includes("faq_stadiums")) return `${t.chooseCity}${cityPanel()}`;
  if(text.includes("faq_cities")) return cityListText();
  if(text.includes("faq_attractions")) return `${t.chooseCity}${touristCityPanel()}`;
  if(text.includes("faq_matchday")) return `${t.visitorGuideReply}${linkButton(t.openVisitorGuide, pages.visitorGuide)}`;
  if(text.includes("faq_support")) return `${t.supportReply}<br><br><strong>${ouremailforsupprt}</strong>${linkButton(t.openSupport, pages.support)}`;
  if(text.includes("faq_shop")) return `${t.shopReply}${linkButton(t.openShop, pages.shop)}`;

  if(text.includes("hi") || text.includes("hello") || text.includes("hey") || text.includes("مرحبا") || text.includes("هلا") || text.includes("السلام")){
    return `${t.hiReply}<br><br>${t.choose}${faqPanel()}`;
  }

  if(text.includes("host cities") || text === "cities" || text.includes("what are the host cities") || text.includes("مدن") || text.includes("المدن")){
    return cityListText();
  }

  if(text.includes("stadium") || text.includes("stadiums") || text.includes("explore the stadiums") || text.includes("ملعب") || text.includes("ملاعب")){
    return `${t.chooseCity}${cityPanel()}`;
  }

  if(text.includes("attraction") || text.includes("attractions") || text.includes("tourist") || text.includes("nearby") || text.includes("معالم") || text.includes("سياحية") || text.includes("قريبة")){
    return `${t.chooseCity}${touristCityPanel()}`;
  }

  if(text.includes("riyadh") || text.includes("الرياض")) return `${t.chooseStadium}${stadiumPanel("riyadh")}`;
  if(text.includes("jeddah") || text.includes("جدة")) return `${t.chooseStadium}${stadiumPanel("jeddah")}`;
  if(text.includes("khobar") || text.includes("al khobar") || text.includes("الخبر")) return `${t.chooseStadium}${stadiumPanel("khobar")}`;
  if(text.includes("abha") || text.includes("أبها") || text.includes("ابها")) return `${t.chooseStadium}${stadiumPanel("abha")}`;
  if(text.includes("neom") || text.includes("نيوم")) return `${t.chooseStadium}${stadiumPanel("neom")}`;

  if(text.includes("visitor guide") || text.includes("matchday") || text.includes("prepare") || text.includes("دليل") || text.includes("استعد") || text.includes("المباراة")){
    return `${t.visitorGuideReply}${linkButton(t.openVisitorGuide, pages.visitorGuide)}`;
  }

  if(text.includes("shop") || text.includes("merch") || text.includes("merchandise") || text.includes("jersey") || text.includes("shirt") || text.includes("buy") || text.includes("متجر") || text.includes("شراء") || text.includes("منتجات")){
    return `${t.shopReply}${linkButton(t.openShop, pages.shop)}`;
  }

  if(text.includes("support") || text.includes("contact") || text.includes("help") || text.includes("دعم") || text.includes("تواصل") || text.includes("مساعدة")){
    return `${t.supportReply}<br><br><strong>${ouremailforsupprt}</strong>${linkButton(t.openSupport, pages.support)}`;
  }

  if(text.includes("fixture") || text.includes("fixtures") || text.includes("match schedule") || text.includes("matches") || text.includes("مباريات") || text.includes("جدول")){
    return `${t.fixturesReply}${linkButton(t.openFixtures, pages.fixtures)}`;
  }

  return `${t.fallback}<br><br>${t.pleaseContact}<br><strong>${ouremailforsupprt}</strong>`;
}

async function saveChatbotLog(question, answered){
  if(typeof navSupabase === "undefined"){
    return;
  }

  const { error } = await navSupabase
    .from("chatbot_logs")
    .insert([
      {
        question: question,
        answered: answered
      }
    ]);

  if(error){
    console.log(error);
  } else {
    console.log("chat saved");
  }
}

async function sme(){
  const input = document.getElementById("uin");
  const text = input.value.trim();

  if(text === "") return;

  aum(text);

  const reply = gbr(text);

  showTypingThenReply(reply);

  const answered = !reply.includes(getCBText().fallback);

  await saveChatbotLog(text, answered);

  input.value = "";
}

async function asqq(qstn){
  aum(getVisibleQuestion(qstn));

  const reply = gbr(qstn);

  showTypingThenReply(reply);

  await saveChatbotLog(qstn, true);
}

function getVisibleQuestion(qstn){
  const t = getCBText();

  const labels = {
    faq_stadiums: t.faqStadiums,
    faq_cities: t.faqCities,
    faq_attractions: t.faqAttractions,
    faq_matchday: t.faqMatchday,
    faq_support: t.faqSupport,
    faq_shop: t.faqShop,
    city_riyadh: t.riyadh,
    city_jeddah: t.jeddah,
    city_khobar: t.khobar,
    city_abha: t.abha,
    city_neom: t.neom,
    tourcity_riyadh: t.riyadh,
    tourcity_jeddah: t.jeddah,
    tourcity_khobar: t.khobar,
    tourcity_abha: t.abha,
    tourcity_neom: t.neom
  };

  return labels[qstn] || qstn;
}

function scrollToBottom(){
  const msgs = document.getElementById("ctm");
  msgs.scrollTop = msgs.scrollHeight;
}

function applyChatbotLanguage(){
  const t = getCBText();

  document.getElementById("cbTitle").textContent = t.title;
  document.getElementById("cbReset").textContent = t.reset;
  document.getElementById("cbSend").textContent = t.send;
  document.getElementById("uin").placeholder = t.placeholder;

  const box = document.getElementById("idcb");
  if(getCBLang() === "ar"){
    box.setAttribute("dir", "rtl");
  } else {
    box.setAttribute("dir", "ltr");
  }
}

document.addEventListener("DOMContentLoaded", function(){
  applyChatbotLanguage();
  resetc();

  document.getElementById("uin").addEventListener("keypress", function(e){
    if(e.key === "Enter"){
      sme();
    }
  });
});