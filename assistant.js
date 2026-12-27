(() => {
  const catalogue = [
    ["SR Knotout Drop","15 ML",999,845],
    ["SR Multiberries Juice","500 ML",1599,1240],
    ["SR Extra Energy","30 CAP",2180,1825],
    ["SR Gynatone Syrup","500 ML",1580,1225],
    ["SR Fat Loss Powder","250 G",1420,1279],
    ["SR Sugercare Powder","250 G",1899,1709],
    ["SR Livtone Syrup","500 ML",1290,1000],
    ["SR Fightone Juice","500 ML",1699,1318],
    ["SR Ladfit Syrup","500 ML",1350,1047],
    ["SR Jointcare Oil & Ras","72 ML / 500 ML",899,760],
    ["SR Gasotone Juice","500 ML",1650,1278],
    ["SR Pilescare Powder","50 G",1199,1080],
    ["SR Knotout Capsule","30 CAP",1080,913],
    ["SR Bodyboost Juice","500 ML",1350,1047]
  ];
  const style = document.createElement("style");
  style.textContent = `
  #sra-guide{max-width:850px;margin:24px auto;background:#fff;border:1px solid #dcebe1;border-radius:18px;box-shadow:0 8px 28px rgba(5,58,39,.10);overflow:hidden;color:#173126}
  #sra-guide .sg-head{background:#075b35;color:#fff;padding:16px 18px;font-weight:800;font-size:19px}
  #sra-guide .sg-body{padding:18px}
  #sra-guide .sg-bubble{background:#eff8f1;border-radius:14px;padding:13px 15px;line-height:1.55;margin-bottom:14px}
  #sra-guide .sg-label{display:block;font-weight:700;margin:12px 0 6px}
  #sra-guide select,#sra-guide input{width:100%;padding:12px;border:1px solid #cbd8d1;border-radius:10px;font-size:15px;background:#fff}
  #sra-guide .sg-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  #sra-guide .sg-btn{border:0;border-radius:10px;background:#08733f;color:#fff;padding:12px 16px;font-weight:800;cursor:pointer;margin-top:12px}
  #sra-guide .sg-note{font-size:12px;color:#596861;line-height:1.55}
  #sra-guide .sg-success{color:#08733f;font-weight:800}
  @media(max-width:600px){#sra-guide .sg-grid{grid-template-columns:1fr}}
  `;
  document.head.appendChild(style);
  const host = document.createElement("section");
  host.id = "sra-guide";
  host.innerHTML = `
    <div class="sg-head">🌿 Safe Rich Ayurveda — Guided Enquiry Assistant</div>
    <div class="sg-body">
      <div class="sg-bubble">नमस्ते! मैं आपको उपलब्ध product catalogue, pack size और कीमत समझने तथा enquiry भेजने में मदद कर सकता हूँ। पहले बताइए, आपको किस तरह की सहायता चाहिए?</div>
      <label class="sg-label" for="sg-help">आपकी जरूरत</label>
      <select id="sg-help">
        <option value="">सहायता चुनें</option>
        <option value="Product information">Product की जानकारी और कीमत</option>
        <option value="Order assistance">Order करने में सहायता</option>
        <option value="Talk to team">कंपनी की टीम से बात करनी है</option>
        <option value="Health concern">स्वास्थ्य संबंधी सवाल है</option>
      </select>
      <div id="sg-health" class="sg-bubble" style="display:none;margin-top:12px">स्वास्थ्य संबंधी समस्या का निदान या इलाज बताना इस assistant का काम नहीं है। किसी product को दवा या इलाज का विकल्प न मानें। कृपया योग्य डॉक्टर/स्वास्थ्य विशेषज्ञ से सलाह लें। गंभीर या अचानक लक्षण हों तो तुरंत चिकित्सा सहायता लें।</div>
      <label class="sg-label" for="sg-product">जिस product के बारे में जानना चाहते हैं</label>
      <select id="sg-product"><option value="">Product चुनें</option>${catalogue.map((p,i)=>`<option value="${i}">${p[0]}</option>`).join("")}</select>
      <div id="sg-detail" class="sg-bubble" style="display:none;margin-top:12px"></div>
      <div class="sg-grid">
        <div><label class="sg-label" for="sg-name">आपका नाम</label><input id="sg-name" maxlength="120" autocomplete="name" placeholder="पूरा नाम"></div>
        <div><label class="sg-label" for="sg-mobile">मोबाइल नंबर</label><input id="sg-mobile" maxlength="10" inputmode="numeric" autocomplete="tel-national" placeholder="10 अंकों का नंबर"></div>
      </div>
      <label class="sg-label" for="sg-city">शहर</label><input id="sg-city" maxlength="80" placeholder="आपका शहर">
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
  help.addEventListener("change", () => {
    host.querySelector("#sg-health").style.display = help.value === "Health concern" ? "block" : "none";
  });
  product.addEventListener("change", () => {
    const p = catalogue[Number(product.value)];
    if (!p) { detail.style.display = "none"; return; }
    detail.style.display = "block";
    detail.textContent = p[0] + " — Pack: " + p[1] + " | Catalogue MRP: ₹" + p[2].toLocaleString("en-IN") + " | Catalogue DP: ₹" + p[3].toLocaleString("en-IN") + ". ये catalogue में दी गई कीमतें हैं; order से पहले उपलब्धता और अंतिम कीमत टीम से confirm करें।";
  });
  host.querySelector("#sg-submit").addEventListener("click", async () => {
    const result = host.querySelector("#sg-result");
    const name = host.querySelector("#sg-name").value.trim();
    const mobile = host.querySelector("#sg-mobile").value.trim();
    const city = host.querySelector("#sg-city").value.trim();
    const consent = host.querySelector("#sg-consent").checked;
    const selected = catalogue[Number(product.value)];
    if (!help.value || !selected || !name || !/^[6-9][0-9]{9}$/.test(mobile) || !city || !consent) {
      result.textContent = "कृपया सहायता का प्रकार, product, सही नाम, 10 अंकों का मोबाइल, शहर और संपर्क की अनुमति भरें।";
      result.className = "sg-note";
      return;
    }
    result.textContent = "Enquiry भेजी जा रही है…";
    try {
      const response = await fetch("/api/sales/leads", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({name,mobile,city,product:selected[0],consent:true,source:"guided-assistant",interest:help.value})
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