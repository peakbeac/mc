const steps = [
  {
    id: "intro",
    title: "Welcome",
    content: `
      <h2>Welcome to the Leaf Cross-Play Server Guide</h2>
      <p>This guide walks you through setting up a self-hosted <strong>Leaf</strong> Minecraft server for your friends (Paper-compatible, high-performance fork) with:</p>
      <ul>
        <li>Multiple worlds via Multiverse with per-world access permissions</li>
        <li>Full cross-play: Java Edition + Bedrock (PC, mobile, consoles) using Geyser + Floodgate</li>
        <li>Console joinability via MCXboxBroadcast (Friends tab)</li>
        <li>External access for friends via <strong>playit.gg</strong> and the domain <code>peakbeac.1b2t.xyz</code> (both Java and Bedrock)</li>
        <li>Essential free plugins: EssentialsX, LuckPerms, WorldEdit/WorldGuard, Multiverse-Inventories, ViaVersion/ViaBackwards, BlueMap, DiscordSRV, PlaceholderAPI</li>
      </ul>
      <p>Your device has been detected as <strong id="detected-os">…</strong>. Instructions will adapt where needed (installers, paths, scripts).</p>
      <p><strong>Recommended hardware:</strong> 16–32 GB RAM machine. Allocate 8–16 GB to the server.</p>
      <div class="warning">
        <strong>Note:</strong> Leaf 26.3 builds are currently experimental. Keep regular backups of your worlds and plugin data.
      </div>
      <p style="margin-top:16px;"><strong>Join addresses for your friends:</strong><br>
      Java: <code>peakbeac.1b2t.xyz</code> (port 25565)<br>
      Bedrock: <code>peakbeac.1b2t.xyz</code> (port 19132)</p>
    `
  },
  {
    id: "downloads",
    title: "Downloads",
    content: `
      <h2>Official Download Links</h2>
      <p>Download these before starting. Prefer Hangar or Modrinth for the latest Paper-compatible builds when available.</p>
      <table>
        <tr><th>Component</th><th>Link</th></tr>
        <tr><td>Java 25 (or 21)</td><td><a href="https://adoptium.net/" target="_blank">Adoptium</a> or <a href="https://docs.aws.amazon.com/corretto/" target="_blank">Amazon Corretto</a></td></tr>
        <tr><td>Leaf</td><td><a href="https://www.leafmc.one/download" target="_blank">leafmc.one/download</a></td></tr>
        <tr><td>Geyser + Floodgate</td><td><a href="https://geysermc.org/download" target="_blank">geysermc.org/download</a></td></tr>
        <tr><td>LuckPerms</td><td><a href="https://luckperms.net/download" target="_blank">luckperms.net/download</a></td></tr>
        <tr><td>EssentialsX</td><td><a href="https://essentialsx.net/downloads" target="_blank">essentialsx.net</a></td></tr>
        <tr><td>Multiverse-Core</td><td><a href="https://hangar.papermc.io/Multiverse/Multiverse-Core" target="_blank">Hangar</a> / <a href="https://modrinth.com/plugin/multiverse-core" target="_blank">Modrinth</a></td></tr>
        <tr><td>Multiverse-Inventories</td><td><a href="https://github.com/Multiverse/Multiverse-Inventories/releases" target="_blank">GitHub releases</a></td></tr>
        <tr><td>WorldEdit</td><td><a href="https://modrinth.com/plugin/worldedit" target="_blank">Modrinth</a></td></tr>
        <tr><td>WorldGuard</td><td><a href="https://modrinth.com/plugin/worldguard" target="_blank">Modrinth</a></td></tr>
        <tr><td>ViaVersion / ViaBackwards</td><td><a href="https://hangar.papermc.io/ViaVersion/ViaVersion" target="_blank">Hangar ViaVersion</a></td></tr>
        <tr><td>BlueMap</td><td><a href="https://github.com/BlueMap-Minecraft/BlueMap/releases" target="_blank">GitHub (paper jar)</a></td></tr>
        <tr><td>DiscordSRV</td><td><a href="https://github.com/DiscordSRV/DiscordSRV/releases/latest" target="_blank">GitHub</a></td></tr>
        <tr><td>PlaceholderAPI</td><td><a href="https://placeholderapi.com/downloads" target="_blank">placeholderapi.com</a></td></tr>
        <tr><td>MCXboxBroadcast</td><td><a href="https://github.com/MCXboxBroadcast/Broadcaster/releases" target="_blank">GitHub (Extension jar)</a></td></tr>
        <tr><td>playit.gg</td><td><a href="https://playit.gg/download" target="_blank">playit.gg/download</a></td></tr>
        <tr><td>Vault</td><td><a href="https://www.spigotmc.org/resources/vault.34315/" target="_blank">SpigotMC</a></td></tr>
      </table>
    `
  },
  {
    id: "java",
    title: "Install Java",
    content: `
      <h2>1. Install Java</h2>
      <p id="java-os-note"></p>
      <ol>
        <li>Download the installer for your OS from <a href="https://adoptium.net/" target="_blank">Adoptium</a> or Amazon Corretto (Java 25 recommended for Leaf 26.x).</li>
        <li>Run the installer and accept defaults.</li>
        <li>Open a terminal / Command Prompt and verify:
          <div class="code-block"><pre id="java-verify">java -version</pre><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        </li>
      </ol>
      <p>You should see version 25 (or 21) and “64-Bit”.</p>
    `
  },
  {
    id: "server-folder",
    title: "Create Server",
    content: `
      <h2>2. Create the Server Folder & Download Leaf</h2>
      <ol>
        <li>Create a new folder, e.g. <code id="server-path">C:\\MinecraftServer</code> (or <code>~/MinecraftServer</code> on Mac/Linux).</li>
        <li>Download the latest Leaf jar from <a href="https://www.leafmc.one/download" target="_blank">leafmc.one/download</a> and rename it to <code>leaf.jar</code>.</li>
        <li>Place <code>leaf.jar</code> in the folder.</li>
        <li>Create a startup script:</li>
      </ol>
      <div id="start-script-container"></div>
      <ol start="5">
        <li>Run the script once. It will generate files and stop.</li>
        <li>Edit <code>eula.txt</code> and set <code>eula=true</code>.</li>
        <li>Run it again. When fully started, type <code>stop</code> in the console.</li>
      </ol>
    `
  },
  {
    id: "plugins",
    title: "Install Plugins",
    content: `
      <h2>3. Install All Plugins</h2>
      <ol>
        <li>Stop the server completely.</li>
        <li>Open the <code>plugins</code> folder that was created.</li>
        <li>Drop in all the plugin .jar files you downloaded (Geyser-Spigot, Floodgate-Spigot, LuckPerms, EssentialsX, Multiverse-Core, Multiverse-Inventories, WorldEdit, WorldGuard, ViaVersion, ViaBackwards, BlueMap, DiscordSRV, PlaceholderAPI, Vault).</li>
        <li>Start the server once so every plugin generates its config folder, then stop it again.</li>
        <li>Place <code>MCXboxBroadcastExtension.jar</code> into <code>plugins/Geyser-Spigot/extensions/</code>.</li>
      </ol>
      <h3>File Structure Overview</h3>
      <div class="file-tree">MinecraftServer/
├── leaf.jar
├── start.bat   (or start.sh)
├── eula.txt
├── server.properties
├── config/
│   └── leaf-global.yml
├── plugins/
│   ├── Geyser-Spigot.jar
│   ├── Floodgate-Spigot.jar
│   ├── LuckPerms.jar
│   ├── … (other jars)
│   ├── Geyser-Spigot/
│   │   ├── config.yml
│   │   └── extensions/
│   │       └── MCXboxBroadcastExtension.jar
│   ├── Multiverse-Core/
│   │   └── config.yml
│   └── …
├── world/
├── world_nether/
└── world_the_end/</div>
    `
  },
  {
    id: "geyser",
    title: "Geyser & Floodgate",
    content: `
      <h2>4. Configure Geyser + Floodgate (Cross-Play)</h2>
      <ol>
        <li>Edit <code>plugins/Geyser-Spigot/config.yml</code>.</li>
        <li>Set:
          <div class="code-block"><pre>auth-type: floodgate</pre><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        </li>
        <li>Note the Bedrock port (default <strong>19132 UDP</strong>).</li>
        <li>Restart the server.</li>
      </ol>
      <p>Bedrock players can now join using your IP/port (or the playit.gg address later).</p>
    `
  },
  {
    id: "multiverse",
    title: "Multiverse & Permissions",
    content: `
      <h2>5. Multiverse Access Control + LuckPerms</h2>
      <ol>
        <li>Edit <code>plugins/Multiverse-Core/config.yml</code> and set:
          <div class="code-block"><pre>enforceaccess: true</pre><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        </li>
        <li>Restart or run <code>/mv reload</code>.</li>
      </ol>
      <h3>Basic LuckPerms Setup</h3>
      <div class="code-block"><pre>lp creategroup admin
lp creategroup mod
lp creategroup default

lp group admin permission set *
lp group mod permission set essentials.* true
lp group default permission set essentials.help true
lp group default permission set multiverse.access.world true

lp user YourName parent set admin</pre><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
      <h3>Create Worlds & Grant Access</h3>
      <div class="code-block"><pre>/mv create survival normal
/mv create creative creative
/mv create minigames normal

lp group default permission set multiverse.access.survival true
lp group default permission set multiverse.access.creative true
lp group default permission set multiverse.access.minigames false</pre><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
      <h3>Multiverse-Inventories Groups</h3>
      <div class="code-block"><pre>/mvinv create-group survivalgroup survival,world_nether,world_the_end
/mvinv create-group creativegroup creative</pre><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
    `
  },
  {
    id: "playit",
    title: "playit.gg Tunnel",
    content: `
      <h2>6. playit.gg + Domain (External Access for Friends)</h2>
      <p>We use <strong>playit.gg</strong> together with the custom domain <code>peakbeac.1b2t.xyz</code> so friends can join both the Java and Bedrock sides without needing your home IP or port-forwarding.</p>
      <p id="playit-os-note"></p>
      <ol>
        <li>Download and install the playit.gg agent from <a href="https://playit.gg/download" target="_blank">playit.gg/download</a>.</li>
        <li>Run the agent and claim it with your playit account (create a free account if needed).</li>
        <li>In the playit dashboard, create two tunnels pointing at your local server:
          <ul>
            <li><strong>TCP</strong> tunnel → local port <code>25565</code> (Java Edition)</li>
            <li><strong>UDP</strong> tunnel → local port <code>19132</code> (Bedrock / Geyser)</li>
          </ul>
        </li>
        <li>Configure the custom domain <code>peakbeac.1b2t.xyz</code> in playit.gg (or your DNS) so both tunnels are reachable under that domain.</li>
        <li>Share these addresses with your friends:
          <ul>
            <li>Java Edition: <code>peakbeac.1b2t.xyz</code> (default port 25565)</li>
            <li>Bedrock Edition: <code>peakbeac.1b2t.xyz</code> port <code>19132</code></li>
          </ul>
        </li>
      </ol>
      <p>Friends on Java just add the server with that hostname. Bedrock players enter the hostname and port 19132 (or use the Friends tab once MCXboxBroadcast is set up).</p>
    `
  },
  {
    id: "mcxbox",
    title: "MCXboxBroadcast",
    content: `
      <h2>7. MCXboxBroadcast (Consoles via Friends Tab)</h2>
      <ol>
        <li>Make sure the extension jar is in <code>plugins/Geyser-Spigot/extensions/</code>.</li>
        <li>Restart the server.</li>
        <li>Watch the console for a Microsoft login code.</li>
        <li>Go to <a href="https://microsoft.com/link" target="_blank">microsoft.com/link</a> and enter the code using a spare Xbox/Microsoft account (not your main one if possible).</li>
        <li>Add that account as a friend on your consoles or the Xbox app.</li>
        <li>The server should appear under the Friends tab in Bedrock Edition.</li>
      </ol>
      <p><strong>Note:</strong> Console players still need an active Xbox Game Pass / PlayStation Plus / Nintendo Switch Online subscription, the same as joining any friend’s world.</p>
    `
  },
  {
    id: "extras",
    title: "Extra Configs",
    content: `
      <h2>8. Optional Extra Configurations</h2>
      <h3>BlueMap (Web Map)</h3>
      <p>Edit <code>plugins/BlueMap/core.conf</code> and set <code>accept-download: true</code>, then restart. Access via the port it shows (or tunnel it with playit).</p>
      <h3>DiscordSRV</h3>
      <p>Create a Discord application, get the bot token, paste it into <code>plugins/DiscordSRV/config.yml</code>, invite the bot to your server, and set the channel IDs.</p>
      <h3>PlaceholderAPI</h3>
      <div class="code-block"><pre>/papi ecloud download player
/papi ecloud download luckperms
/papi ecloud download essentials</pre><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
      <h3>Leaf Tuning (optional)</h3>
      <p>Most servers run great on defaults. Advanced async options live in <code>config/leaf-global.yml</code>. See the <a href="https://www.leafmc.one/docs" target="_blank">Leaf docs</a>.</p>
    `
  },
  {
    id: "cheatsheet",
    title: "Cheat Sheet",
    content: `
      <h2>Useful Command Cheat Sheet</h2>
      <table>
        <tr><th>Task</th><th>Command</th></tr>
        <tr><td>List worlds</td><td><code>/mv list</code></td></tr>
        <tr><td>Teleport to world</td><td><code>/mv tp <player> <world></code></td></tr>
        <tr><td>Set world spawn</td><td><code>/mv setspawn</code></td></tr>
        <tr><td>Give Multiverse access</td><td><code>lp group default permission set multiverse.access.<world> true</code></td></tr>
        <tr><td>OP yourself</td><td><code>op YourName</code></td></tr>
        <tr><td>Sync LuckPerms</td><td><code>lp sync</code></td></tr>
        <tr><td>WorldEdit wand</td><td><code>//wand</code></td></tr>
        <tr><td>Define protected region</td><td><code>/rg define <name></code></td></tr>
        <tr><td>Stop server</td><td><code>stop</code></td></tr>
        <tr><td>Reload Leaf config</td><td><code>/leaf reload</code></td></tr>
      </table>
      <h3>Important Reminders</h3>
      <ul>
        <li>Always fully restart after adding or updating plugins (never rely on <code>/reload</code> for plugin changes).</li>
        <li>With 32 GB system RAM, 10–16 GB allocated to the server is comfortable.</li>
        <li>Enable the whitelist if the server is publicly reachable.</li>
        <li>Keep regular backups of the world folders and plugin data.</li>
      </ul>
    `
  },
  {
    id: "done",
    title: "You're Ready",
    content: `
      <h2>You're All Set!</h2>
      <p>Start the server with your startup script. Your friends can join using:</p>
      <ul>
        <li><strong>Java Edition:</strong> <code>peakbeac.1b2t.xyz</code></li>
        <li><strong>Bedrock Edition:</strong> <code>peakbeac.1b2t.xyz</code> port <code>19132</code> (or via the Friends tab with MCXboxBroadcast)</li>
      </ul>
      <p>If you run into errors, check <code>logs/latest.log</code> and the console output. Most issues are missing Java, wrong plugin placement, or playit.gg tunnel / domain misconfiguration.</p>
      <p>Have fun hosting for your friends!</p>
      <p style="margin-top: 30px; color: var(--muted);">Questions or stuck? Revisit the relevant step or check the official docs linked above.</p>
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
  else os = "Unknown";

  document.getElementById("device-badge").textContent = `Detected: ${os}`;
  document.getElementById("detected-os").textContent = os;
}

function buildNav() {
  const nav = document.getElementById("steps-nav");
  nav.innerHTML = "";
  steps.forEach((step, i) => {
    const btn = document.createElement("button");
    btn.textContent = step.title;
    btn.onclick = () => goToStep(i);
    nav.appendChild(btn);
  });
}

function renderStep() {
  const step = steps[currentStep];
  document.getElementById("content").innerHTML = step.content;
  document.getElementById("progress").style.width = `${((currentStep + 1) / steps.length) * 100}%`;

  // OS-specific content
  const javaNote = document.getElementById("java-os-note");
  if (javaNote) {
    if (os === "Windows") javaNote.textContent = "On Windows, download the .msi installer.";
    else if (os === "macOS") javaNote.textContent = "On macOS, download the .pkg installer or use Homebrew (brew install --cask temurin).";
    else if (os === "Linux") javaNote.textContent = "On Linux, use your package manager (e.g. apt install openjdk-25-jre-headless) or download the .tar.gz.";
    else javaNote.textContent = "Download the installer matching your operating system.";
  }

  const serverPath = document.getElementById("server-path");
  if (serverPath) {
    if (os === "Windows") serverPath.textContent = "C:\\MinecraftServer";
    else serverPath.textContent = "~/MinecraftServer";
  }

  const scriptContainer = document.getElementById("start-script-container");
  if (scriptContainer) {
    if (os === "Windows") {
      scriptContainer.innerHTML = `
        <p>Create <code>start.bat</code> with this content (adjust RAM as needed):</p>
        <div class="code-block"><pre>@echo off
title Leaf Server
java -Xms8G -Xmx12G -XX:+UseG1GC -XX:+ParallelRefProcEnabled -XX:MaxGCPauseMillis=200 -XX:+UnlockExperimentalVMOptions -XX:+DisableExplicitGC -XX:+AlwaysPreTouch -XX:G1NewSizePercent=30 -XX:G1MaxNewSizePercent=40 -XX:G1HeapRegionSize=8M -XX:G1ReservePercent=20 -XX:G1HeapWastePercent=5 -XX:G1MixedGCCountTarget=4 -XX:InitiatingHeapOccupancyPercent=15 -XX:G1MixedGCLiveThresholdPercent=90 -XX:G1RSetUpdatingPauseTimePercent=5 -XX:SurvivorRatio=32 -XX:+PerfDisableSharedMem -XX:MaxTenuringThreshold=1 -jar leaf.jar --nogui
pause</pre><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>`;
    } else {
      scriptContainer.innerHTML = `
        <p>Create <code>start.sh</code> with this content (adjust RAM as needed), then run <code>chmod +x start.sh</code>:</p>
        <div class="code-block"><pre>#!/bin/bash
java -Xms8G -Xmx12G -XX:+UseG1GC -XX:+ParallelRefProcEnabled -XX:MaxGCPauseMillis=200 -XX:+UnlockExperimentalVMOptions -XX:+DisableExplicitGC -XX:+AlwaysPreTouch -XX:G1NewSizePercent=30 -XX:G1MaxNewSizePercent=40 -XX:G1HeapRegionSize=8M -XX:G1ReservePercent=20 -XX:G1HeapWastePercent=5 -XX:G1MixedGCCountTarget=4 -XX:InitiatingHeapOccupancyPercent=15 -XX:G1MixedGCLiveThresholdPercent=90 -XX:G1RSetUpdatingPauseTimePercent=5 -XX:SurvivorRatio=32 -XX:+PerfDisableSharedMem -XX:MaxTenuringThreshold=1 -jar leaf.jar --nogui</pre><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>`;
    }
  }

  const playitNote = document.getElementById("playit-os-note");
  if (playitNote) {
    if (os === "Windows") playitNote.textContent = "On Windows the installer sets up a service and tray icon.";
    else if (os === "macOS" || os === "Linux") playitNote.textContent = "Download the binary for your OS and run it in the background.";
    else playitNote.textContent = "Download the agent matching your operating system.";
  }

  // Update nav buttons
  document.querySelectorAll("#steps-nav button").forEach((btn, i) => {
    btn.classList.toggle("active", i === currentStep);
  });
  document.getElementById("prev-btn").disabled = currentStep === 0;
  document.getElementById("next-btn").textContent = currentStep === steps.length - 1 ? "Finish" : "Next →";
  document.getElementById("next-btn").disabled = false;
}

function goToStep(i) {
  if (i < 0 || i >= steps.length) return;
  currentStep = i;
  renderStep();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function copyCode(btn) {
  const pre = btn.previousElementSibling || btn.parentElement.querySelector("pre");
  if (!pre) return;
  navigator.clipboard.writeText(pre.textContent).then(() => {
    const original = btn.textContent;
    btn.textContent = "Copied!";
    setTimeout(() => btn.textContent = original, 1500);
  });
}

document.getElementById("prev-btn").onclick = () => goToStep(currentStep - 1);
document.getElementById("next-btn").onclick = () => {
  if (currentStep < steps.length - 1) goToStep(currentStep + 1);
  else window.scrollTo({ top: 0, behavior: "smooth" });
};

// Init
detectOS();
buildNav();
renderStep();
