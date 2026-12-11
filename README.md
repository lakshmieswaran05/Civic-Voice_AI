# CivicVoice AI – GitHub Pages version

**EY Techathon 7.0 | Problem Statement 1: AI for Every Citizen**

A browser-only voice-first prototype for one narrow citizen service journey: preparation for a Tamil Nadu Income Certificate (REV-103).

## Files
- `index.html` – application page
- `style.css` – responsive design
- `app.js` – voice handling, service intent, checklist and report
- `data/service.js` – demo service information

## Run locally
You can open `index.html` directly in a browser. For best voice-input support, use Chrome and serve the folder with VS Code Live Server or run:
`python -m http.server 8000`
Then open `http://localhost:8000`.

## GitHub Pages deployment
1. Create a **public** GitHub repository, for example `civicvoice-ai`.
2. Upload all files and folders from this project. `index.html` must be in the repository root.
3. Open repository **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for the published URL to appear in the Pages section.

## Demo flow
1. Choose Tamil or English.
2. Click Start voice input and say “Enakku income certificate venum” or type “I need an income certificate”.
3. Show the identified pathway.
4. Tick some documents and leave others unticked.
5. Enter demo name and district; generate the mock readiness report.
6. Test an unsupported/unclear request and a request asking for guaranteed approval. The assistant must not invent an answer or claim authority.
7. Use Print / Save as PDF to create the report.

## Important source limitation
The three uploaded EY problem-statement PDFs describe the challenge but do not include the organizer-approved information pack. This prototype uses provisional public e-Sevai research for demonstration; it must not be represented as organizer-approved material. Replace `data/service.js` with the organizer-provided pack when available and verify every requirement against it.

## Limitations
- Browser Speech Recognition availability varies by browser/device and may require internet access. Text input is provided as fallback.
- This is a static GitHub Pages app. It has no private server, user accounts, permanent database or server-side AI model.
- Tamil voice recognition must be tested on the actual demo device before recording.
- No official eligibility decision or government submission is made.

## Authority boundary
CivicVoice AI is a navigator and facilitator only. It does not decide official eligibility, submit applications, issue certificates or guarantee approval. Unclear, unsupported or out-of-authority requests must be referred to the relevant authority.

## Public reference for prototype research
Tamil Nadu e-Sevai FAQ: https://www.tnesevai.tn.gov.in/Citizen/Pages/FAQ.aspx
