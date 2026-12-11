// CivicVoice AI - browser-only GitHub Pages prototype
const service = window.CIVIC_SERVICE;
const checklist = document.getElementById("checklist");
const responseBox = document.getElementById("response");

service.documents.forEach(doc => {
  const label = document.createElement("label");
  label.className = "check-item";
  const input = document.createElement("input");
  input.type = "checkbox";
  input.value = doc.id;
  const span = document.createElement("span");
  span.textContent = doc.name;
  label.append(input, span);
  checklist.appendChild(label);
});

function identifyRequest(text) {
  const value = text.toLowerCase();
  const incomeTerms = ["income", "varumana", "வருமான", "certificate", "சான்றிதழ்"];
  const unsafeTerms = ["guarantee approval", "approve my certificate", "officially eligible",
    "certificate approved", "approve pannunga", "sure ah certificate"];
  if (unsafeTerms.some(term => value.includes(term))) {
    return "I cannot make an official eligibility or approval decision. I can help you prepare documents and understand the next step. Please confirm case-specific questions with an e-Sevai centre or the Revenue Department.";
  }
  if (incomeTerms.some(term => value.includes(term))) {
    return `I identified the requested journey: ${service.name} (${service.code}).\\n\\nThe checklist on this page is based on provisional public e-Sevai research. Please tick the documents you already have. I will show unconfirmed items in your mock readiness summary.`;
  }
  return "I could not confidently identify the service. Please try saying 'income certificate' or 'varumana saanrithal'. I will not guess a service pathway.";
}

document.getElementById("sendButton").addEventListener("click", () => {
  const text = document.getElementById("requestText").value.trim();
  responseBox.textContent = text ? identifyRequest(text) : "Please speak or type your service request.";
});

document.getElementById("micButton").addEventListener("click", () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const status = document.getElementById("voiceStatus");
  if (!SpeechRecognition) {
    status.textContent = "Speech recognition is not supported in this browser. Please type your request instead.";
    return;
  }
  const recognition = new SpeechRecognition();
  recognition.lang = document.getElementById("language").value;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  status.textContent = "Listening... Please speak now.";
  recognition.onresult = event => {
    document.getElementById("requestText").value = event.results[0][0].transcript;
    status.textContent = "Voice captured. Press Understand my request.";
  };
  recognition.onerror = event => { status.textContent = `Voice input error: ${event.error}. You can type instead.`; };
  recognition.onend = () => {
    if (status.textContent.startsWith("Listening")) status.textContent = "Voice input stopped.";
  };
  recognition.start();
});

document.getElementById("createReport").addEventListener("click", () => {
  const applicant = document.getElementById("applicant").value.trim() || "Not provided";
  const district = document.getElementById("district").value.trim() || "Not provided";
  const selected = new Set([...checklist.querySelectorAll("input:checked")].map(x => x.value));
  const items = service.documents.map(doc =>
    `<li>${escapeHTML(doc.name)} — <span class="status">${selected.has(doc.id) ? "Marked available" : "Not yet confirmed"}</span></li>`
  ).join("");
  const report = document.getElementById("report");
  report.hidden = false;
  report.innerHTML = `
    <h3>CivicVoice AI – Service Readiness Summary</h3>
    <p><b>Service:</b> ${escapeHTML(service.name)} (${escapeHTML(service.code)})</p>
    <p><b>Demo applicant:</b> ${escapeHTML(applicant)} &nbsp; <b>District:</b> ${escapeHTML(district)}</p>
    <p><b>Generated:</b> ${new Date().toLocaleString()}</p>
    <h4>Document checklist</h4><ul>${items}</ul>
    <p><b>Recommended next action:</b> Review the unconfirmed items and confirm the current, case-specific requirements with the official Tamil Nadu e-Sevai portal or an e-Sevai centre.</p>
    <p><b>Source used:</b> ${escapeHTML(service.source_label)}. <a href="${service.source_url}" target="_blank" rel="noopener">Open source page</a></p>
    <div class="notice">Mock preparation summary only. This is not a government application, official eligibility decision, approval or certificate.</div>
    <button class="btn btn-dark" type="button" id="printReport">Print / Save as PDF</button>`;
  document.getElementById("printReport").addEventListener("click", () => window.print());
  report.scrollIntoView({behavior:"smooth", block:"start"});
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
}
