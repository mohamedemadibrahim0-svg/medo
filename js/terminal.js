/**
 * MIDO EMAD // INTERACTIVE HACKER TERMINAL CLI (js/terminal.js)
 * Full-featured Bash/Zsh simulation with real-time site control.
 */

class CyberTerminal {
  constructor() {
    this.modal = document.getElementById('terminalModal');
    this.input = document.getElementById('terminalCliInput');
    this.historyContainer = document.getElementById('terminalOutputHistory');
    this.toggleBtn = document.getElementById('terminalToggleBtn');
    this.heroLaunchBtn = document.getElementById('heroLaunchTerminalBtn');
    this.closeBtn = document.getElementById('closeTerminalBtn');
    this.minBtn = document.getElementById('minTerminalBtn');
    this.maxBtn = document.getElementById('maxTerminalBtn');

    this.commandHistory = [];
    this.historyCursor = -1;

    this.initEvents();
  }

  initEvents() {
    // Open/Close triggers
    if (this.toggleBtn) {
      this.toggleBtn.addEventListener('click', () => this.toggleModal());
    }
    if (this.heroLaunchBtn) {
      this.heroLaunchBtn.addEventListener('click', () => this.openModal());
    }
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.closeModal());
    }
    if (this.minBtn) {
      this.minBtn.addEventListener('click', () => this.closeModal());
    }
    if (this.maxBtn) {
      this.maxBtn.addEventListener('click', () => {
        const win = this.modal.querySelector('.terminal-window');
        if (win) {
          if (win.style.maxWidth === '95vw') {
            win.style.maxWidth = '850px';
            win.style.height = '520px';
          } else {
            win.style.maxWidth = '95vw';
            win.style.height = '85vh';
          }
        }
      });
    }

    // Modal background click to close
    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) this.closeModal();
      });
    }

    // Terminal Input processing
    if (this.input) {
      this.input.addEventListener('keydown', (e) => {
        if (window.cyberAudio) window.cyberAudio.playKeyClick();

        if (e.key === 'Enter') {
          const rawCmd = this.input.value.trim();
          this.executeCommand(rawCmd);
          if (rawCmd) {
            this.commandHistory.push(rawCmd);
            this.historyCursor = this.commandHistory.length;
          }
          this.input.value = '';
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (this.historyCursor > 0) {
            this.historyCursor--;
            this.input.value = this.commandHistory[this.historyCursor] || '';
          }
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (this.historyCursor < this.commandHistory.length - 1) {
            this.historyCursor++;
            this.input.value = this.commandHistory[this.historyCursor] || '';
          } else {
            this.historyCursor = this.commandHistory.length;
            this.input.value = '';
          }
        }
      });
    }
  }

  openModal() {
    if (this.modal) {
      this.modal.classList.add('open');
      if (this.input) {
        setTimeout(() => this.input.focus(), 150);
      }
      if (window.cyberAudio) window.cyberAudio.playBeep();
    }
  }

  closeModal() {
    if (this.modal) {
      this.modal.classList.remove('open');
    }
  }

  toggleModal() {
    if (this.modal && this.modal.classList.contains('open')) {
      this.closeModal();
    } else {
      this.openModal();
    }
  }

  printOutput(cmd, outputHtml) {
    if (!this.historyContainer) return;

    const row = document.createElement('div');
    row.className = 'terminal-output-item';
    row.innerHTML = `
      <div class="cmd-echo"><span class="prompt-user">root@mido-emad</span>:<span class="prompt-path">~</span>$ <span style="color:#fff;">${this.escapeHtml(cmd)}</span></div>
      <div class="cmd-response">${outputHtml}</div>
    `;

    this.historyContainer.appendChild(row);
    const body = document.getElementById('terminalBody');
    if (body) body.scrollTop = body.scrollHeight;
  }

  executeCommand(cmdLine) {
    const trimmed = cmdLine.trim();
    if (!trimmed) {
      this.printOutput('', '');
      return;
    }

    const args = trimmed.split(/\s+/);
    const cmd = args[0].toLowerCase();
    const sub = args[1] ? args[1].toLowerCase() : '';

    if (window.cyberAudio) window.cyberAudio.playBeep();

    switch (cmd) {
      case 'help':
        this.printOutput(trimmed, `
<div style="color: #79c0ff;">
[AVAILABLE SYSTEM COMMANDS]:
  <span style="color:#00ff66;">help</span>        - Display this reference manual
  <span style="color:#00ff66;">about</span>       - Print operator bio and credentials
  <span style="color:#00ff66;">skills</span>      - List core engineering specializations
  <span style="color:#00ff66;">projects</span>    - List highlighted cyber operations
  <span style="color:#00ff66;">contact</span>     - Display all communication endpoints
  <span style="color:#00ff66;">theme &lt;name&gt;</span> - Switch UI theme: [cyber-night | crimson-code | elite-noir | matrix | royal-tech]
  <span style="color:#00ff66;">matrix</span>      - Fast trigger for Matrix Cyber Mode
  <span style="color:#00ff66;">neofetch</span>    - Print full system telemetry and ASCII badge
  <span style="color:#00ff66;">ctf</span>         - Launch security challenge station
  <span style="color:#00ff66;">scan</span>        - Run automated network security audit simulation
  <span style="color:#00ff66;">audio &lt;on|off&gt;</span>- Control Web Audio FX sound engine
  <span style="color:#00ff66;">whoami</span>      - Display current security clearance
  <span style="color:#00ff66;">clear</span>       - Wipe terminal output buffer
  <span style="color:#00ff66;">exit</span>        - Close terminal terminal interface
</div>`);
        break;

      case 'about':
      case 'bio':
        this.printOutput(trimmed, `
<div style="color: #f0f6fc;">
[OPERATOR IDENTITY]:
  Name: Mido Emad (ميدو عماد)
  Birthdate: 27/10/2009 (Egypt)
  Role: Multi-disciplinary Software Engineer & Cyber Security Specialist
  Clearance: LEVEL 5 ROOT
  Summary: Specializing in high-performance web applications, cross-platform mobile apps, UI/UX cyber aesthetics, and offensive/defensive cybersecurity operations.
</div>`);
        break;

      case 'skills':
        this.printOutput(trimmed, `
<div style="color: #58a6ff;">
[ARSENAL & TECH STACK]:
  ⚡ Web Dev:       JavaScript, TypeScript, React, Next.js, Node.js, Express, CSS3/Tailwind
  💙 Mobile Apps:   Flutter, Dart, React Native, Firebase, Supabase, State Management
  🛡️ Cybersecurity: Penetration Testing, Cryptography, Linux/Bash, Network Packet Analysis
  🎨 UI/UX Design:  Figma Systems, Photoshop, Cyberpunk Aesthetic, Motion Design
</div>`);
        break;

      case 'projects':
        this.printOutput(trimmed, `
<div style="color: #ffd700;">
[ACTIVE OPERATIONS]:
  1. Sentinel Scanner     [SecOps]  - Advanced network vulnerability assessment tool
  2. Neon Matrix Store    [Web]     - Real-time Cyberpunk e-commerce architecture
  3. Cyber Vault Mobile   [App]     - AES-256 encrypted personal storage app
  4. Neom Future UI Kit   [UI/UX]   - 200+ dark futuristic component library
</div>`);
        break;

      case 'contact':
        this.printOutput(trimmed, `
<div style="color: #a5d6ff;">
[COMMUNICATION NODES]:
  💬 WhatsApp: <a href="https://wa.me/201149652403" target="_blank" style="color:#00ff66;">01149652403</a>
  📞 Mobile:   <a href="tel:01101697562" style="color:#00f0ff;">01101697562</a>
  ✉️ Email:    <a href="mailto:mohamed.ibrahim0@gmail.com" style="color:#ff7b72;">mohamed.ibrahim0@gmail.com</a>
  📍 Location: Cairo, Egypt
</div>`);
        break;

      case 'theme':
        if (!sub) {
          this.printOutput(trimmed, `<span style="color:#ff7b72;">Usage: theme [cyber-night | crimson-code | elite-noir | matrix | royal-tech]</span>`);
        } else {
          const validThemes = {
            'cyber-night': 'Cyber Night',
            '1': 'Cyber Night',
            'crimson-code': 'Crimson Code',
            '2': 'Crimson Code',
            'elite-noir': 'Elite Noir',
            '3': 'Elite Noir',
            'matrix': 'Matrix',
            '4': 'Matrix',
            'royal-tech': 'Royal Tech',
            '5': 'Royal Tech'
          };
          
          let targetTheme = sub;
          if (sub === '1') targetTheme = 'cyber-night';
          if (sub === '2') targetTheme = 'crimson-code';
          if (sub === '3') targetTheme = 'elite-noir';
          if (sub === '4') targetTheme = 'matrix';
          if (sub === '5') targetTheme = 'royal-tech';

          if (validThemes[targetTheme]) {
            if (window.cyberSetTheme) window.cyberSetTheme(targetTheme);
            this.printOutput(trimmed, `<span style="color:#00ff66;">[✓] Switched theme to '${validThemes[targetTheme]}'.</span>`);
          } else {
            this.printOutput(trimmed, `<span style="color:#ff7b72;">[!] Unknown theme '${sub}'. Choose: cyber-night, crimson-code, elite-noir, matrix, royal-tech.</span>`);
          }
        }
        break;

      case 'matrix':
        if (window.cyberSetTheme) window.cyberSetTheme('matrix');
        this.printOutput(trimmed, `<span style="color:#00ff66;">[✓] Entering Matrix construct... Phosphor green active.</span>`);
        break;

      case 'neofetch':
        this.printOutput(trimmed, `
<pre style="color:#00f0ff; line-height:1.2; font-family:monospace; margin:0;">
        .---.            <b>mido@matrix-core</b>
       /     \\           ----------------
      | () () |          <b>OS:</b> CyberArch Linux x86_64
       \\  _  /           <b>Host:</b> Mido Emad Engine v3.0
        \`---\`            <b>Kernel:</b> 6.9.12-cyber-hardened
      /       \\          <b>Uptime:</b> Calculated live
     |  |   |  |         <b>Shell:</b> zsh 5.9 / cyber-cli
     |  |   |  |         <b>Theme:</b> ${document.documentElement.getAttribute('data-theme')}
     '--'---'--'         <b>Terminal:</b> WebAudio-HUD
                         <b>Specialties:</b> WebDev, AppDev, Design, SecOps
</pre>`);
        break;

      case 'ctf':
        this.printOutput(trimmed, `<span style="color:#ffd700;">[!] Initiating CTF Challenge module... Decrypt TWlkb0VtYWRDTEkxMzM3 in section 05.</span>`);
        const ctfSec = document.getElementById('ctf-section');
        if (ctfSec) ctfSec.scrollIntoView({ behavior: 'smooth' });
        break;

      case 'scan':
        this.printOutput(trimmed, `
<div style="color:#a5d6ff;">
Starting Nmap simulation scan at ${new Date().toLocaleTimeString()}...
[+] PORT 22/tcp   OPEN  ssh (OpenSSH 9.3p1)
[+] PORT 80/tcp   OPEN  http (NGINX Cyber-Edge)
[+] PORT 443/tcp  OPEN  https (TLS 1.3 AES-GCM-256)
[+] PORT 8080/tcp OPEN  http-proxy (Mido Dev Server)
[✓] Nmap done: 1 IP address (1 host up) scanned in 0.42 seconds.
</div>`);
        break;

      case 'whoami':
        this.printOutput(trimmed, `<span style="color:#00ff66;">root (UID=0, GID=0) - Clearance: FULL ROOT PRIVILEGES</span>`);
        break;

      case 'date':
        this.printOutput(trimmed, `<span style="color:#f0f6fc;">${new Date().toUTCString()} (Cairo Timezone: +02:00 / +03:00 DST)</span>`);
        break;

      case 'sudo':
        this.printOutput(trimmed, `<span style="color:#ff7b72;">[!] Incident will be reported to Mido Emad. (Just kidding, root access already active!)</span>`);
        break;

      case 'audio':
        if (sub === 'on') {
          if (window.cyberAudio && window.cyberAudio.isMuted) window.cyberAudio.toggleMute();
          this.printOutput(trimmed, `<span style="color:#00ff66;">[✓] Audio sound effects ENABLED.</span>`);
        } else if (sub === 'off') {
          if (window.cyberAudio && !window.cyberAudio.isMuted) window.cyberAudio.toggleMute();
          this.printOutput(trimmed, `<span style="color:#ff7b72;">[✓] Audio sound effects MUTED.</span>`);
        } else {
          this.printOutput(trimmed, `Usage: audio on | audio off`);
        }
        break;

      case 'cat':
        if (sub.includes('project')) {
          this.printOutput(trimmed, `<span style="color:#79c0ff;">[LOG REPORT] Displaying architecture log for ${sub}... All test suites passing 100%.</span>`);
        } else {
          this.printOutput(trimmed, `<span style="color:#f0f6fc;">File content: ${sub || 'empty payload'}</span>`);
        }
        break;

      case 'clear':
        if (this.historyContainer) this.historyContainer.innerHTML = '';
        break;

      case 'exit':
      case 'quit':
        this.closeModal();
        break;

      default:
        this.printOutput(trimmed, `<span style="color:#ff7b72;">bash: command not found: ${this.escapeHtml(cmd)}. Type <span style="color:#58a6ff;">'help'</span> for list of commands.</span>`);
        break;
    }
  }

  escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}

// Global Trigger function for interactive buttons in HTML
window.triggerTerminalWithCmd = function(cmd) {
  if (window.cyberTerminal) {
    window.cyberTerminal.openModal();
    window.cyberTerminal.executeCommand(cmd);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.cyberTerminal = new CyberTerminal();
});
