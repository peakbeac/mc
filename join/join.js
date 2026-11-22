const steps = [
  {
    id: "intro",
    title: "Welcome",
    content: `
      <h2>How to Join peakbeac.1b2t.xyz</h2>
      <p>Follow these steps to join the private server. Your device is detected as <strong id="detected-os">…</strong>.</p>
      <div class="ip-box" style="background:#111;border:1px solid #333;padding:16px;margin:16px 0;text-align:center;">
        <p><strong>Server Join Link / Addresses</strong></p>
        <p>Java: <code>peakbeac.1b2t.xyz</code></p>
        <p>Bedrock: <code>peakbeac.1b2t.xyz:19132</code></p>
        <p style="margin-top:8px;"><a href="minecraft://?addExternalServer=PeakBeach|peakbeac.1b2t.xyz:19132" style="color:#55ff55;">Click here to add on Bedrock (if supported)</a></p>
      </div>
      <p>Need help? Contact the owner:</p>
      <ul>
        <li>Java username: <strong>PeaksterJr</strong></li>
        <li>Bedrock username: <strong>peak22221960</strong></li>
        <li>Discord: <strong>peacom.</strong> — <a href="https://discord.gg/TaAYkCfNPh" target="_blank" style="color:#55ff55;">Join Discord</a></li>
      </ul>
    `
  },
  {
    id: "java",
    title: "Java Edition",
    content: `
      <h2>Joining on Java Edition</h2>
      <ol>
        <li>Open Minecraft Java Edition.</li>
        <li>Click <strong>Multiplayer</strong>.</li>
        <li>Click <strong>Add Server</strong>.</li>
        <li>Server Name: <code>Peak Beach</code> (or anything you want).</li>
        <li>Server Address: <code>peakbeac.1b2t.xyz</code></li>
        <li>Click <strong>Done</strong>, then double-click the server to join.</li>
      </ol>
      <p>Use your normal Minecraft account (online-mode server).</p>
    `
  },
  {
    id: "bedrock",
    title: "Bedrock (PC / Mobile)",
    content: `
      <h2>Joining on Bedrock Edition (Windows, Android, iOS)</h2>
      <ol>
        <li>Open Minecraft Bedrock.</li>
        <li>Go to the <strong>Servers</strong> tab.</li>
        <li>Scroll down and tap/click <strong>Add Server</strong>.</li>
        <li>Server Name: <code>Peak Beach</code></li>
        <li>Server Address: <code>peakbeac.1b2t.xyz</code></li>
        <li>Port: <code>19132</code></li>
        <li>Save and join.</li>
      </ol>
      <p>You must be signed into a Microsoft/Xbox account.</p>
    `
  },
  {
    id: "consoles",
    title: "Consoles",
    content: `
      <h2>Joining on Consoles (Xbox, PlayStation, Switch)</h2>
      <p>Consoles join through the Friends tab. Ask the owner to confirm the linked Xbox account, then:</p>
      <ol>
        <li>Add the server’s linked Xbox/Microsoft account as a friend.</li>
        <li>Open Minecraft on your console.</li>
        <li>Go to the <strong>Friends</strong> tab.</li>
        <li>Look for the server under that friend’s name and join.</li>
      </ol>
      <p>You need an active Game Pass / PS Plus / Switch Online subscription, the same as joining any friend’s world.</p>
      <p>Owner contact info is on the first step if you need the exact account name.</p>
    `
  },
  {
    id: "help",
    title: "Help & Contact",
    content: `
      <h2>Need Help?</h2>
      <p>If you can’t connect, double-check the address and port, then message the owner:</p>
      <ul>
        <li>Java: <strong>PeaksterJr</strong></li>
        <li>Bedrock: <strong>peak22221960</strong></li>
        <li>Discord: <strong>peacom.</strong> — <a href="https://discord.gg/TaAYkCfNPh" target="_blank" style="color:#55ff55;">Join Discord</a></li>
      </ul>
      <p><strong>Server addresses again:</strong></p>
      <p>Java: <code>peakbeac.1b2t.xyz</code><br>Bedrock: <code>peakbeac.1b2t.xyz:19132</code></p>
    `
  }
];

let currentStep = 0;
let os = "Unknown";

function detectOS() {
  const ua = navigator.userAgent || navigator.platform || "";
  if (/Win/i.test(ua)) os = "Windows";
  else if (/Mac/i.test(ua)) os = "macOS";
  else if (/Linux/i.test(ua)) os = "Linux";
  else if (/Android/i.test(ua)) os = "Android";
  else if (/iPhone|iPad|iPod/i.test(ua)) os = "iOS";
  else if (/Xbox/i.test(ua)) os = "Xbox";
  else if (/PlayStation|PS/i.test(ua)) os = "PlayStation";
  else os = "Unknown / Other";

  const badge = document.getElementById("device-badge");
  if (badge) badge.textContent = `Detected: ${os}`;
  const el = document.getElementById("detected-os");
  if (el) el.textContent = os;
}

function buildNav() {
  const nav = document.getElementById("steps-nav");
  if (!nav) return;
  nav.innerHTML = "";
  steps.forEach((step, i) => {
    const btn = document.createElement("button");
    btn.textContent = step.title;
    btn.onclick = () => goToStep(i);
    nav.appendChild(btn);
  });
}

function renderStep() {
  const content = document.getElementById("content");
  if (!content) return;
  content.innerHTML = steps[currentStep].content;

  const progress = document.getElementById("progress");
  if (progress) progress.style.width = `${((currentStep + 1) / steps.length) * 100}%`;

  document.querySelectorAll("#steps-nav button").forEach((btn, i) => {
    btn.classList.toggle("active", i === currentStep);
  });

  const prev = document.getElementById("prev-btn");
  const next = document.getElementById("next-btn");
  if (prev) prev.disabled = currentStep === 0;
  if (next) next.textContent = currentStep === steps.length - 1 ? "Done" : "Next →";
}

function goToStep(i) {
  if (i < 0 || i >= steps.length) return;
  currentStep = i;
  renderStep();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", () => {
  detectOS();
  buildNav();
  renderStep();

  const prev = document.getElementById("prev-btn");
  const next = document.getElementById("next-btn");
  if (prev) prev.onclick = () => goToStep(currentStep - 1);
  if (next) next.onclick = () => {
    if (currentStep < steps.length - 1) goToStep(currentStep + 1);
  };
});
