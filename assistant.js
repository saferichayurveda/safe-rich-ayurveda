(() => {
  const catalogue = [
    ["SR Knotout Drop","15 ML",999,845,"Catalogue description: heart health and cholesterol-related wellness support.","Catalogue ingredients include सफेद चंदन, खस, मुलैठी, कुटकी, देवदारु, Curcumin, मजीठ और अश्वगंधा आदि।"],
    ["SR Multiberries Juice","500 ML",1599,1240,"Catalogue description: herbal tonic for general wellness, energy and vitality support.","Catalogue ingredients include अर्जुन, त्रिफला, अश्वगंधा, Noni, Apple Extract, Grapes Extract, सोंठ, शतावरी, जटामांसी और ब्राह्मी आदि।"],
    ["SR Extra Energy","30 CAP",2180,1825,"Catalogue description: strength, stamina, energy and vitality support.","इस product की स्पष्ट ingredient list उपलब्ध catalogue में नहीं मिली।"],
    ["SR Gynatone Syrup","500 ML",1580,1225,"Catalogue description: women's health concerns से संबंधित product information.","Catalogue ingredients include दारुहल्दी, चिरायता, कुटकी, बच, लौंग, तेजपात और पिप्पली आदि।"],
    ["SR Fat Loss Powder","250 G",1420,1279,"Catalogue description: weight-management और digestion से संबंधित product information.","Catalogue ingredients include आंवला, पीपल, बहेड़ा, हरड़, सौंफ, सोंठ, गिलोय और चव्य आदि।"],
    ["SR Sugercare Powder","250 G",1899,1709,"Catalogue description: blood-sugar wellness से संबंधित product information; diabetes की दवा का विकल्प नहीं।","Catalogue ingredients include मेथी, गुड़मार, जामुन गुठली, आंवला, करेला, बेल पत्र और गिलोय आदि।"],
    ["SR Livtone Syrup","500 ML",1290,1000,"Catalogue description: liver wellness support से संबंधित product information.","Catalogue ingredients include चिरायता, कुटकी, भृंगराज, भूआंवला, कसनी, पुनर्नवा, सौंफ और गिलोय आदि।"],
    ["SR Fightone Juice","500 ML",1699,1318,"Catalogue description: weakness, fatigue, strength और vitality support से संबंधित product information.","Catalogue ingredients include शतावरी, सफेद मुसली, अश्वगंधा, Ginseng, कौंच, विदारीकंद, अंगूर और त्रिफला आदि।"],
    ["SR Ladfit Syrup","500 ML",1350,1047,"Catalogue description: women's wellness और menstrual health से संबंधित product information.","Catalogue ingredients include शतावरी, जटामांसी, सफेद मुसली, ब्राह्मी, बच, जायफल, विदारा और अर्जुन आदि।"],
    ["SR Jointcare Oil & Ras","72 ML / 500 ML",899,760,"Catalogue description: joint comfort, stiffness और body-care से संबंधित product information.","Catalogue ingredients में Nirgundi, Methi, Haldi और Boswellia आदि शामिल बताए गए हैं।"],
    ["SR Gasotone Juice","500 ML",1650,1278,"Catalogue description: digestion, gas, bloating और acidity से संबंधित product information.","Catalogue ingredients include नींबू, अमलतास, अनारदाना, मुनक्का, केसर, दालचीनी, सोंठ, काली मिर्च और जीरा आदि।"],
    ["SR Pilescare Powder","50 G",1199,1080,"Catalogue description: piles-related symptoms से संबंधित product information.","इस product की स्पष्ट ingredient list उपलब्ध catalogue में नहीं मिली।"],
    ["SR Knotout Capsule","30 CAP",1080,913,"Catalogue description: heart health और cholesterol-related wellness support.","Catalogue ingredients include सफेद चंदन, खस, मुलैठी, कुटकी, देवदारु, Curcumin, मजीठ और अश्वगंधा आदि।"],
    ["SR Bodyboost Juice","500 ML",1350,1047,"Catalogue description: general wellness, weakness और fatigue support से संबंधित product information.","Catalogue ingredients include कालमेघ, गिलोय, कुटकी, सोंठ, पिप्पली, लाल चंदन और बड़ी इलायची आदि।"]
  ];
  const style = document.createElement("style");
  style.textContent = `
  #sra-guide{max-width:850px;margin:24px auto;background:#fff;border:1px solid #dcebe1;border-radius:18px;box-shadow:0 8px 28px rgba(5,58,39,.10);overflow:hidden;color:#173126}
  #sra-guide .sg-head{background:#075b35;color:#fff;padding:16px 18px;font-weight:800;font-size:19px}
  #sra-guide .sg-body{padding:18px}
  #sra-guide .sg-bubble{background:#eff8f1;border-radius:14px;padding:13px 15px;line-height:1.55;margin-bottom:14px}
  #sra-guide .sg-label{display:block;font-weight:700;margin:12px 0 6px}
  #sra-guide select,#sra-guide input,#sra-guide textarea{width:100%;padding:12px;border:1px solid #cbd8d1;border-radius:10px;font-size:15px;background:#fff;box-sizing:border-box} #sra-guide textarea{min-height:110px;resize:vertical;font-family:inherit}
  #sra-guide .sg-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  #sra-guide .sg-btn{border:0;border-radius:10px;background:#08733f;color:#fff;padding:12px 16px;font-weight:800;cursor:pointer;margin-top:12px}
  #sra-guide .sg-note{font-size:12px;color:#596861;line-height:1.55}
  #sra-guide .sg-success{color:#08733f;font-weight:800}
  #sra-guide .sg-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
  #sra-guide .sg-action-link{display:inline-block;text-decoration:none;background:#08733f;color:#fff;border-radius:10px;padding:11px 14px;font-weight:800}
  #sra-guide .sg-action-link.sg-whatsapp{background:#16834a}
  @media(max-width:600px){#sra-guide .sg-grid{grid-template-columns:1fr}}
  `;
  document.head.appendChild(style);
  const host = document.createElement("section");
  host.id = "sra-guide";
  host.innerHTML = `
    <div class="sg-head">🌿 Safe Rich Ayurveda — Product & Sales Assistant</div>
    <div class="sg-body">
      <div class="sg-bubble">नमस्ते! 🌿 Safe Rich Ayurveda में आपका स्वागत है। अपनी जरूरत या product का नाम लिखें। मैं हमारे 14 उपलब्ध products की catalogue जानकारी, ingredients, pack size और कीमत सरल भाषा में समझाऊँगा। पसंद आने पर WhatsApp पर उपलब्धता और ऑर्डर की पुष्टि भी कर सकते हैं।</div>
      <label class="sg-label" for="sg-help">आपकी जरूरत</label>
      <select id="sg-help">
        <option value="">सहायता चुनें</option>
        <option value="Product information">Product की जानकारी और कीमत</option>
        <option value="Order assistance">Order करने में सहायता</option>
        <option value="Talk to team">कंपनी की टीम से बात करनी है</option>
        <option value="Health concern">स्वास्थ्य संबंधी सवाल है</option>
      </select>
      <div id="sg-health" class="sg-bubble" style="display:none;margin-top:12px">स्वास्थ्य संबंधी सवालों पर यह assistant सामान्य जानकारी और catalogue विवरण दे सकता है, लेकिन बीमारी का निदान या इलाज नहीं। किसी product को prescribed दवा का विकल्प न मानें। गंभीर या अचानक लक्षण हों तो तुरंत चिकित्सा सहायता लें।</div>
      <div id="sg-question-wrap">
        <label class="sg-label" for="sg-question">अपना सवाल या जरूरत लिखें</label>
        <textarea id="sg-question" maxlength="1200" rows="4" placeholder="उदाहरण: वजन प्रबंधन के लिए कौन-सा product catalogue में है? उसकी कीमत और जानकारी बताइए।"></textarea>
        <p class="sg-note">आप product का नाम, अपनी जरूरत या दो products की तुलना पूछ सकते हैं। कृपया निजी medical reports यहाँ न लिखें।</p>
        <button class="sg-btn" id="sg-draft-reply" type="button">जवाब और product जानकारी देखें</button>
        <div id="sg-reply" class="sg-bubble" style="display:none;margin-top:10px" role="status" aria-live="polite"></div>
        <div id="sg-contact-actions" class="sg-actions" style="display:none">
          <a class="sg-action-link" href="tel:+919956303252">📞 9956303252 पर कॉल करें</a>
          <a class="sg-action-link sg-whatsapp" href="https://wa.me/919956303252?text=Namaste%2C%20mujhe%20Safe%20Rich%20Ayurveda%20products%20ki%20jankari%20aur%20order%20mein%20madad%20chahiye." target="_blank" rel="noopener">WhatsApp पर पूछें / ऑर्डर करें</a>
        </div>
      </div>
      <div id="sg-product-wrap">
        <label class="sg-label" for="sg-product">जिस product के बारे में जानना चाहते हैं</label>
        <select id="sg-product"><option value="">Product चुनें</option>${catalogue.map((p,i)=>`<option value="${i}">${p[0]}</option>`).join("")}</select>
        <div id="sg-detail" class="sg-bubble" style="display:none;margin-top:12px"></div>
      </div>
      <div class="sg-grid">
        <div><label class="sg-label" for="sg-name">आपका नाम</label><input id="sg-name" maxlength="120" autocomplete="name" placeholder="पूरा नाम"></div>
        <div><label class="sg-label" for="sg-mobile">मोबाइल नंबर</label><input id="sg-mobile" maxlength="10" inputmode="numeric" autocomplete="tel-national" placeholder="10 अंकों का नंबर"></div>
      </div>
      <label class="sg-label" for="sg-city">शहर</label><input id="sg-city" maxlength="80" placeholder="आपका शहर">
      <label class="sg-label" for="sg-readiness">खरीदने की तैयारी</label><select id="sg-readiness"><option value="unknown">अभी तय नहीं</option><option value="low">फिलहाल जानकारी ले रहा/रही हूँ</option><option value="medium">खरीदने पर विचार कर रहा/रही हूँ</option><option value="high">ऑर्डर करने के लिए तैयार हूँ</option></select><p class="sg-note">यह जानकारी हमारी टीम को आपकी enquiry का सही follow-up करने में मदद करेगी।</p>
      <label class="sg-label"><input id="sg-consent" type="checkbox" style="width:auto;margin-right:8px">मैं Safe Rich Ayurveda को इस enquiry के संबंध में फोन/WhatsApp से संपर्क करने की अनुमति देता/देती हूँ।</label>
      <p class="sg-note">आपकी जानकारी केवल enquiry और आपकी अनुमति के अनुसार follow-up के लिए भेजी जाएगी। कोई WhatsApp message अपने-आप नहीं भेजा जाएगा।</p>
      <button class="sg-btn" id="sg-submit" type="button">Enquiry भेजें</button>
      <div id="sg-result" class="sg-note" role="status" aria-live="polite" style="margin-top:10px"></div>
    </div>`;
  const lead = document.getElementById("lead-capture");
  if (lead) lead.insertAdjacentElement("afterend", host);
  else document.querySelector("main")?.prepend(host);
  const help = host.querySelector("#sg-help");
  const product = host.querySelector("#sg-product");
  const detail = host.querySelector("#sg-detail");
  const syncHelpFields = () => {
    const health = help.value === "Health concern";
    const needsProduct = help.value === "Product information" || help.value === "Order assistance";
    host.querySelector("#sg-health").style.display = health ? "block" : "none";
    host.querySelector("#sg-question-wrap").style.display = "block";
    host.querySelector("#sg-product-wrap").style.display = needsProduct ? "block" : "none";
    if (!needsProduct) {
      product.value = "";
      detail.style.display = "none";
    }
  };
  help.addEventListener("change", syncHelpFields);
  host.querySelector("#sg-draft-reply").addEventListener("click", () => {
    const question = host.querySelector("#sg-question").value.trim();
    const reply = host.querySelector("#sg-reply");
    if (!question) {
      reply.style.display = "block";
      reply.textContent = "कृपया पहले अपना सवाल लिखें।";
      return;
    }
    reply.style.display = "block";
    host.querySelector("#sg-contact-actions").style.display = "flex";
    const q = question.toLowerCase();
    const productTopics = [
      {i:4, keys:["fat loss","fatloss","weight loss","weight management","वजन कम","वजन घट","मोटापा","fat loss powder","vajan","wajan","kam karna","weight kam","pet ki charbi","belly fat"]},
      {i:0, keys:["knotout drop","knot out drop","knotout drops"]},
      {i:12, keys:["knotout capsule","knot out capsule"]},
      {i:1, keys:["multiberries","multi berries","मल्टीबेरीज"]},
      {i:2, keys:["extra energy","extraenergy"]},
      {i:3, keys:["gynatone","gy natone"]},
      {i:5, keys:["sugercare","sugar care","sugarcare"]},
      {i:6, keys:["livtone","liv tone"]},
      {i:7, keys:["fightone","fight one"]},
      {i:8, keys:["ladfit","lad fit"]},
      {i:9, keys:["jointcare","joint care"]},
      {i:10, keys:["gasotone","gas tone"]},
      {i:11, keys:["pilescare","piles care"]},
      {i:13, keys:["bodyboost","body boost"]}
    ];
    const needTopics = [
      {i:4, keys:["weight","vajan","wajan","वजन","मोटापा","fat","charbi","पेट कम"]},
      {i:10, keys:["gas","acidity","bloating","अपच","गैस","एसिडिटी","पेट फूल","digestion"]},
      {i:9, keys:["joint","jodo","जोड़","घुटना","कमर दर्द","stiffness","body pain"]},
      {i:5, keys:["sugar","diabetes","मधुमेह","blood glucose","blood sugar"]},
      {i:0, keys:["cholesterol","heart","कोलेस्ट्रॉल","हृदय"]},
      {i:12, keys:["cholesterol","heart","कोलेस्ट्रॉल","हृदय"]},
      {i:6, keys:["liver","लीवर","यकृत"]},
      {i:3, keys:["women","mahila","महिला","period","मासिक","सफेद पानी","white discharge"]},
      {i:8, keys:["women","mahila","महिला","period","मासिक","irregular period"]},
      {i:1, keys:["general wellness","general health","सामान्य स्वास्थ्य","daily wellness"]},
      {i:2, keys:["energy","stamina","ऊर्जा","ताकत","strength"]},
      {i:7, keys:["weakness","kamzori","कमजोरी","थकान","fatigue"]},
      {i:13, keys:["weakness","kamzori","कमजोरी","थकान","fatigue"]}
    ];
    const matched = productTopics.filter(topic => topic.keys.some(key => q.includes(key)));
    const compareIntent = /(compare|comparison|तुलना|तुलना\s*कर|tulna|tulana|tulna\s*kijiye|tulana\s*kijiye|antar|farq|fark|muqabla|difference|which\s+is\s+better|kaun\s+behtar|kaunsa\s+behtar|कौन\s+बेहतर)/i.test(question);
    const disclaimer = "नोट: यह जानकारी Safe Rich Ayurveda के seller catalogue पर आधारित है, इलाज या परिणाम की गारंटी नहीं। अपनी स्वास्थ्य स्थिति और चल रही दवाओं के अनुसार सेवन से पहले योग्य डॉक्टर/registered dietitian से सलाह लें। prescribed दवा बंद/बदलें नहीं और dosage का अनुमान न लगाएँ।";
    const describe = (p) => p[0] + " — Pack: " + p[1] + " | MRP: ₹" + p[2].toLocaleString("en-IN") + " | DP: ₹" + p[3].toLocaleString("en-IN") + ". " + p[4] + " घटक: " + p[5];
    if (compareIntent) {
      const namedProducts = catalogue.map((p,i) => ({i,p})).filter(({p}) => {
        const name = p[0].toLowerCase();
        const shortName = name.replace(/^sr\s+/,"");
        return q.includes(name) || q.includes(shortName);
      });
      const compareItems = namedProducts.length > 1 ? namedProducts.map(x => x.i) : matched.map(x => x.i);
      const uniqueCompare = [...new Set(compareItems)];
      if (uniqueCompare.length > 1) {
        reply.textContent = "आपने तुलना पूछी है। नीचे दोनों products की catalogue जानकारी है:\n\n" + uniqueCompare.map(i => describe(catalogue[i])).join("\n\n") + "\n\n" + disclaimer;
      } else {
        reply.textContent = "तुलना करने के लिए कृपया दोनों product के पूरे नाम लिखें, जैसे SR Fat Loss Powder और SR Sugercare Powder।\n\n" + disclaimer;
      }
    } else if (matched.length) {
      const p = catalogue[matched[0].i];
      const saving = Math.max(0, p[2] - p[3]);
      const orderIntent = /(order|ऑर्डर|खरीद|buy|purchase|मंगवा|मंगाना|लेना है)/i.test(question);
      const pitch = "🌿 Safe Rich Ayurveda — आपके लिए product की पूरी जानकारी\n\n" +
        "आपके सवाल से संबंधित product है: " + p[0] + "\n\n" +
        "📦 Pack size: " + p[1] + "\n" +
        "🏷️ MRP: ₹" + p[2].toLocaleString("en-IN") + "\n" +
        "✨ आज की catalogue DP: ₹" + p[3].toLocaleString("en-IN") +
        (saving > 0 ? "\n💚 MRP की तुलना में बचत: ₹" + saving.toLocaleString("en-IN") : "") +
        "\n\n🌿 Catalogue में बताई गई जानकारी: " + p[4] +
        "\n\n🧾 उपलब्ध ingredients: " + p[5] +
        "\n\nहम चाहते हैं कि आप product की जानकारी समझकर ही फैसला लें। Current stock, delivery और final order details हमारी टीम से confirm की जा सकती हैं।" +
        (orderIntent
          ? "\n\n📲 आपने order में रुचि दिखाई है। नीचे WhatsApp बटन दबाकर product का नाम और catalogue price भेजें; हमारी टीम आगे की प्रक्रिया बताएगी।"
          : "\n\nक्या आप इस product की availability और order प्रक्रिया जानना चाहेंगे, या पहले कोई सवाल पूछना चाहेंगे? नीचे WhatsApp बटन से सीधे हमारी टीम से बात कर सकते हैं।");
      reply.textContent = pitch + "\n\n" + disclaimer;
      const waMessage = "नमस्ते Safe Rich Ayurveda, मुझे " + p[0] + " (Pack: " + p[1] + ", Catalogue DP: ₹" + p[3].toLocaleString("en-IN") + ") की current availability, delivery और order प्रक्रिया की जानकारी चाहिए। कृपया सहायता करें।";
      host.querySelector("#sg-contact-actions .sg-whatsapp").href = "https://wa.me/919956303252?text=" + encodeURIComponent(waMessage);
    } else {
      const suggestions = needTopics.filter(topic => topic.keys.some(key => q.includes(key))).map(topic => topic.i);
      const unique = [...new Set(suggestions)];
      if (unique.length) {
        reply.textContent = "आपके लिखे विषय से catalogue में ये product descriptions संबंधित दिखाई देते हैं (यह चिकित्सा सलाह या व्यक्तिगत recommendation नहीं है):\n\n" + unique.map(i => describe(catalogue[i])).join("\n\n") + "\n\n" + disclaimer;
      } else {
        const abdominalPainQuestion = /(पेट.{0,12}(दर्द|दुख)|पेट दर्द|stomach pain|abdominal pain|pet mein dard|pet dard)/i.test(question);
        const bowelQuestion = /(शौच|पाखाना|मल त्याग|कब्ज|constipat|stool|motion|bowel|toilet|sauch|shauch|pet saaf|पेट साफ)/i.test(question);
        const fatigueQuestion = /(थकान|कमजोरी|कमज़ोरी|fatigue|tired|thakan|kamzori|weakness)/i.test(question);
        if (abdominalPainQuestion || bowelQuestion) {
          reply.textContent = "आपने पेट दर्द और/या शौच साफ न होने की बात बताई है। इसके कई कारण हो सकते हैं; केवल इस संदेश से कारण पता नहीं लगाया जा सकता। पर्याप्त पानी पिएँ, भोजन में फल-सब्जियाँ और रेशेदार आहार धीरे-धीरे शामिल करें तथा हल्की नियमित गतिविधि रखें। यदि कब्ज लगातार बनी रहे, बार-बार पेट दर्द हो या समस्या बढ़े तो डॉक्टर से जाँच कराएँ। तेज/अचानक पेट दर्द, पेट बहुत फूलना, उल्टी, बुखार, मल में खून, या मल/गैस बिल्कुल न निकलना हो तो तुरंत चिकित्सा सहायता लें।\n\nSafe Rich catalogue में SR Gasotone Juice का विवरण digestion, gas, bloating और acidity से संबंधित है (Pack 500 ML | MRP ₹1,650 | DP ₹1,278)। यह विवरण केवल seller catalogue की जानकारी है—यह कब्ज या पेट दर्द का प्रमाणित इलाज नहीं है और आपके लिए उपयुक्त होने की पुष्टि नहीं करता। पेट दर्द/कब्ज के लिए इसे दवा के विकल्प के रूप में न लें। उपयोग से पहले योग्य डॉक्टर/registered dietitian से सलाह लें।\n\n" + disclaimer;
        } else {
          reply.textContent = fatigueQuestion
            ? "थकान या कमजोरी के कई कारण हो सकते हैं, जैसे नींद, तनाव, खानपान या कोई स्वास्थ्य समस्या। catalogue में SR Multiberries Juice, SR Fightone Juice और SR Bodyboost Juice के सामान्य wellness/energy संबंधी विवरण हैं, लेकिन इससे यह साबित नहीं होता कि वे आपकी थकान का इलाज करेंगे। लगातार या गंभीर समस्या में डॉक्टर से जाँच कराएँ।\n\n" + disclaimer
            : "मैं Safe Rich के सभी 14 products के catalogue विवरण, pack size, MRP, DP और उपलब्ध ingredients बता सकता हूँ। कृपया product का नाम या अपनी जरूरत के बारे में थोड़ा स्पष्ट लिखें—जैसे वजन प्रबंधन, digestion, energy, joint care या product comparison। स्वास्थ्य समस्या के आधार पर किसी product को इलाज बताना सुरक्षित नहीं है।\n\n" + disclaimer;
        }
      }
    }
    reply.textContent += "\n\n📞 अधिक जानकारी: 9956303252 | ऑर्डर ग्राहक की स्पष्ट पुष्टि के बाद ही आगे बढ़ेगा।";
  });
  // Optional generative-AI layer: keep the existing catalogue assistant as a fallback.
  const conversationHistory = [];
  host.addEventListener("click", async (event) => {
    const trigger = event.target.closest("#sg-draft-reply");
    if (!trigger) return;
    const question = host.querySelector("#sg-question").value.trim();
    if (!question) return;
    const reply = host.querySelector("#sg-reply");
    const fallbackText = reply.textContent;
    const selected = product.value !== "" ? catalogue[Number(product.value)] : null;
    const message = selected ? question + "\nSelected catalogue product: " + selected[0] : question;
    trigger.disabled = true;
    reply.textContent = "आपका सवाल Cloudflare AI तक भेजा जा रहा है…";
    try {
      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history: conversationHistory.slice(-6) })
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.success && typeof data.answer === "string") {
        const cleanAnswer = data.answer
          .replaceAll(String.fromCharCode(92) + "n", "\n")
          .replace(/\*\*(.*?)\*\*/g, "$1")
          .replace(/^\s*[-*]\s+/gm, "• ");
        reply.textContent = cleanAnswer + "\n\n📞 अधिक जानकारी: 9956303252 | ऑर्डर ग्राहक की स्पष्ट पुष्टि के बाद ही आगे बढ़ेगा.";
        conversationHistory.push({ role: "user", content: message }, { role: "assistant", content: cleanAnswer });
        if (conversationHistory.length > 12) conversationHistory.splice(0, conversationHistory.length - 12);
      } else {
        reply.textContent = fallbackText + "\\n\\n⚠️ वास्तविक AI अभी जवाब नहीं दे पाया (" + (data.error || ("HTTP " + response.status)) + ")। ऊपर दिया गया जवाब catalogue assistant का है। कृपया कुछ देर बाद दोबारा प्रयास करें।";
        console.warn("Cloudflare AI chat endpoint returned", response.status);
      }
    } catch (error) {
      reply.textContent = fallbackText + "\\n\\n⚠️ वास्तविक AI सेवा से कनेक्शन नहीं हो पाया। ऊपर दिया गया जवाब catalogue assistant का है।";
      console.warn("AI assistant unavailable; using catalogue fallback.");
    } finally {
      trigger.disabled = false;
    }
  });
  syncHelpFields();
  product.addEventListener("change", () => {
    const p = catalogue[Number(product.value)];
    if (!p) { detail.style.display = "none"; return; }
    detail.style.display = "block";
    detail.textContent = p[0] + " — Pack: " + p[1] + " | Catalogue MRP: ₹" + p[2].toLocaleString("en-IN") + " | Catalogue DP: ₹" + p[3].toLocaleString("en-IN") + "\n\n" + p[4] + "\n" + p[5] + "\n\nमहत्वपूर्ण: ये विवरण केवल seller catalogue से लिए गए हैं, स्वतंत्र clinical evidence या इलाज/रोग-मुक्ति का दावा नहीं हैं। कोई dosage अनुमान से न लें; सेवन से पहले योग्य healthcare professional से सलाह लें। Diabetes, heart या अन्य prescribed treatment बंद न करें।\n\nअधिक जानकारी, product की पूरी जानकारी और order के लिए 9956303252 पर call करें।";
  });
  host.querySelector("#sg-submit").addEventListener("click", async () => {
    const result = host.querySelector("#sg-result");
    const name = host.querySelector("#sg-name").value.trim();
    const mobile = host.querySelector("#sg-mobile").value.trim();
    const city = host.querySelector("#sg-city").value.trim();
    const readiness = host.querySelector("#sg-readiness").value;
    const consent = host.querySelector("#sg-consent").checked;
    const question = host.querySelector("#sg-question").value.trim();
    const needsProduct = help.value === "Product information" || help.value === "Order assistance";
    const selected = catalogue[Number(product.value)];
    if (!help.value || (needsProduct && !selected) || (help.value === "Health concern" && !question) || !name || !/^[6-9][0-9]{9}$/.test(mobile) || !city || !consent) {
      result.textContent = "कृपया सहायता का प्रकार, जरूरी जानकारी, सही नाम, 10 अंकों का मोबाइल, शहर और संपर्क की अनुमति भरें।";
      result.className = "sg-note";
      return;
    }
    result.textContent = "Enquiry भेजी जा रही है…";
    try {
      const response = await fetch("/api/sales/leads", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({name,mobile,city,product:selected ? selected[0] : (help.value === "Health concern" ? "Health concern enquiry" : "General assistance"),consent:true,source:"guided-assistant",interest:help.value,readiness,question})
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.error || "Enquiry नहीं भेजी जा सकी।");
      result.textContent = "धन्यवाद! आपकी enquiry सुरक्षित हो गई है। हमारी टीम अनुमति के अनुसार संपर्क करेगी।";
      result.className = "sg-success";
      host.querySelector("#sg-name").value = "";
      host.querySelector("#sg-mobile").value = "";
      host.querySelector("#sg-city").value = "";
      host.querySelector("#sg-consent").checked = false;
    } catch (error) {
      result.textContent = error.message || "कृपया थोड़ी देर बाद दोबारा प्रयास करें।";
      result.className = "sg-note";
    }
  });
})();