/**
 * MIDO EMAD // CORE CYBER MATRIX APPLICATION CONTROLLER (js/app.js)
 * Master engine managing themes, telemetry HUD, code inspector, matrix canvas, and communication.
 */

// ==========================================
// 1. THEME SWITCHER ENGINE
// ==========================================
const ThemeManager = {
  themes: {
    'cyber-night': 'Cyber Night',
    'crimson-code': 'Crimson Code',
    'elite-noir': 'Elite Noir',
    'matrix': 'Matrix Green',
    'royal-tech': 'Royal Tech'
  },

  init() {
    this.dropdownTrigger = document.getElementById('themeDropdownTrigger');
    this.dropdownMenu = document.getElementById('themeDropdownMenu');
    this.currentLabel = document.getElementById('currentThemeLabel');
    this.themeOptions = document.querySelectorAll('.theme-opt');

    // Load saved theme or default to cyber-night
    const savedTheme = localStorage.getItem('mido_cyber_theme') || 'cyber-night';
    this.setTheme(savedTheme, false);

    // Toggle Dropdown Menu
    if (this.dropdownTrigger) {
      this.dropdownTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        this.dropdownMenu.classList.toggle('show');
        if (window.cyberAudio) window.cyberAudio.playKeyClick();
      });
    }

    // Handle Option Selection
    this.themeOptions.forEach(opt => {
      opt.addEventListener('click', (e) => {
        const themeKey = opt.getAttribute('data-set-theme');
        this.setTheme(themeKey, true);
        this.dropdownMenu.classList.remove('show');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (this.dropdownMenu && !this.dropdownMenu.contains(e.target) && e.target !== this.dropdownTrigger) {
        this.dropdownMenu.classList.remove('show');
      }
    });
  },

  setTheme(themeKey, playSound = true) {
    if (!this.themes[themeKey]) themeKey = 'cyber-night';
    
    document.documentElement.setAttribute('data-theme', themeKey);
    localStorage.setItem('mido_cyber_theme', themeKey);

    if (this.currentLabel) {
      this.currentLabel.innerText = this.themes[themeKey];
    }

    // Update active highlight in menu
    this.themeOptions.forEach(opt => {
      if (opt.getAttribute('data-set-theme') === themeKey) {
        opt.classList.add('active');
      } else {
        opt.classList.remove('active');
      }
    });

    if (playSound && window.cyberAudio) {
      window.cyberAudio.playPowerSurge();
    }
  }
};

window.cyberSetTheme = function(themeKey) {
  ThemeManager.setTheme(themeKey, true);
};

// ==========================================
// 2. TYPEWRITER EFFECT
// ==========================================
const Typewriter = {
  phrases: [
    "Full-Stack Web Architect & Cloud Engineer",
    "Cross-Platform Mobile App Developer (Flutter/React Native)",
    "Cyber Security Specialist & Ethical Hacker",
    "UI/UX Futuristic Designer & Cyber Visual Artist",
    "High-Performance System Engineer & Problem Solver"
  ],
  phraseIndex: 0,
  charIndex: 0,
  isDeleting: false,
  targetEl: null,

  init() {
    this.targetEl = document.getElementById('typewriterTarget');
    if (!this.targetEl) return;
    this.tick();
  },

  tick() {
    const currentPhrase = this.phrases[this.phraseIndex];
    
    if (this.isDeleting) {
      this.charIndex--;
      this.targetEl.innerText = currentPhrase.substring(0, this.charIndex);
    } else {
      this.charIndex++;
      this.targetEl.innerText = currentPhrase.substring(0, this.charIndex);
    }

    let speed = this.isDeleting ? 30 : 60;

    if (!this.isDeleting && this.charIndex === currentPhrase.length) {
      speed = 2200; // Pause at end of phrase
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.phraseIndex = (this.phraseIndex + 1) % this.phrases.length;
      speed = 400;
    }

    setTimeout(() => this.tick(), speed);
  }
};

// ==========================================
// 3. LIVE SYSTEM TELEMETRY HUD & CLOCKS
// ==========================================
const TelemetryHUD = {
  birthDate: new Date('2009-10-27T00:00:00'),

  init() {
    this.uptimeEl = document.getElementById('uptimeLiveCounter');
    this.clockEl = document.getElementById('liveClockEgypt');
    this.memEl = document.getElementById('memUsageValue');

    this.updateClock();
    this.updateUptime();
    
    setInterval(() => {
      this.updateClock();
      this.updateUptime();
    }, 1000);

    setInterval(() => {
      this.updateMemUsage();
    }, 4000);
  },

  updateClock() {
    if (!this.clockEl) return;
    const now = new Date();
    // Egyptian Local Time representation
    this.clockEl.innerText = now.toLocaleTimeString('en-US', { hour12: false, timeZone: 'Africa/Cairo' }) + ' EET';
  },

  updateUptime() {
    if (!this.uptimeEl) return;
    const now = new Date();
    const diffMs = now - this.birthDate;

    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const years = Math.floor(totalDays / 365.25);
    const days = Math.floor(totalDays % 365.25);
    const hours = now.getHours();
    const mins = now.getMinutes();
    const secs = now.getSeconds();

    this.uptimeEl.innerText = `${years}y ${days}d ${hours}h ${mins}m ${secs}s`;
  },

  updateMemUsage() {
    if (!this.memEl) return;
    const base = 24.5;
    const variance = (Math.random() * 3.5).toFixed(1);
    this.memEl.innerText = `${(base + parseFloat(variance)).toFixed(1)}%`;
  }
};

// ==========================================
// 4. SKILLS HOVER CODE INSPECTOR
// ==========================================
const SkillCodeInspector = {
  snippets: {
    'web-frontend': {
      file: 'async_engine.ts',
      code: `// Modern TypeScript / JavaScript Engine
export async function executeCyberPayload<T>(endpoint: string, options: RequestInit): Promise<T> {
  const headers = new Headers({
    'Authorization': 'Bearer CYBER_ROOT_TOKEN_2026',
    'X-Security-Level': 'Strict'
  });
  const res = await fetch(endpoint, { ...options, headers });
  if (!res.ok) throw new Error(\`Network breached: \${res.status}\`);
  return await res.json() as T;
}`
    },
    'web-react': {
      file: 'useMatrixStream.tsx',
      code: `// React Custom Hook with Real-Time Telemetry
import { useState, useEffect, useMemo } from 'react';

export const useMatrixStream = (channelId: string) => {
  const [streamData, setStreamData] = useState<string[]>([]);
  
  const optimizedData = useMemo(() => streamData.filter(Boolean), [streamData]);

  useEffect(() => {
    const ws = new WebSocket(\`wss://mido.security/matrix/\${channelId}\`);
    ws.onmessage = (e) => setStreamData(prev => [...prev.slice(-50), e.data]);
    return () => ws.close();
  }, [channelId]);

  return { optimizedData };
};`
    },
    'web-backend': {
      file: 'auth_controller.js',
      code: `// Node.js / Express Security Controller
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.authorizeAccess = async (req, res) => {
  const { userKey, passHash } = req.body;
  const isValid = await bcrypt.compare(passHash, process.env.ROOT_HASH);
  if (!isValid) return res.status(403).json({ error: 'Access Denied' });

  const token = jwt.sign({ user: 'MidoEmad', clearance: 'Level5' }, process.env.JWT_SECRET, {
    expiresIn: '8h'
  });
  res.status(200).json({ status: 'AUTHORIZED', token });
};`
    },
    'web-css': {
      file: 'cyber_glow.css',
      code: `/* Advanced Cyberpunk Glitch & Neon Shader */
.neon-glow-reactor {
  box-shadow: 0 0 25px var(--neon-accent), 0 0 50px rgba(0, 240, 255, 0.4);
  border: 1px solid var(--neon-accent);
  backdrop-filter: blur(16px);
  animation: cyberPulse 2s infinite ease-in-out;
}

@keyframes cyberPulse {
  0%, 100% { filter: drop-shadow(0 0 5px var(--neon-accent)); }
  50% { filter: drop-shadow(0 0 20px var(--neon-accent)); }
}`
    },
    'app-flutter': {
      file: 'cyber_vault_screen.dart',
      code: `// Flutter Encrypted Vault Widget
import 'package:flutter/material.dart';
import 'package:encrypt/encrypt.dart' as encrypt;

class CyberVaultScreen extends StatelessWidget {
  final String secretPayload;
  const CyberVaultScreen({Key? key, required this.secretPayload}) : super(key: key);

  String decryptData(String encData, encrypt.Key key, encrypt.IV iv) {
    final encrypter = encrypt.Encrypter(encrypt.AES(key));
    return encrypter.decrypt64(encData, iv: iv);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF030712),
      appBar: AppBar(title: const Text('MIDO ENCRYPTED VAULT')),
      body: Center(child: Text('STATUS: UNLOCKED')),
    );
  }
}`
    },
    'app-native': {
      file: 'AppAuth.tsx',
      code: `// React Native Biometric Authorization
import ReactNativeBiometrics from 'react-native-biometrics';

export async function authenticateOperator(): Promise<boolean> {
  const rnBiometrics = new ReactNativeBiometrics();
  const { available, biometryType } = await rnBiometrics.isSensorAvailable();
  
  if (available && biometryType) {
    const { success } = await rnBiometrics.simplePrompt({ promptMessage: 'Confirm Root Identity' });
    return success;
  }
  return false;
}`
    },
    'app-firebase': {
      file: 'realtime_sync.ts',
      code: `// Firebase / Supabase Realtime Listener
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, onSnapshot } from 'firebase/firestore';

const db = getFirestore(initializeApp(firebaseConfig));

export const subscribeToTelemetry = (callback: (data: any) => void) => {
  return onSnapshot(collection(db, 'cyber_telemetry'), (snapshot) => {
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(data);
  });
};`
    },
    'app-state': {
      file: 'cyberSlice.ts',
      code: `// State Management Slice (Redux Toolkit)
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const cyberSlice = createSlice({
  name: 'cyberSystem',
  initialState: { firewall: 100, theme: 'cyber-night', userClearance: 'GUEST' },
  reducers: {
    elevateToRoot: (state) => { state.userClearance = 'ROOT_ADMIN'; },
    setFirewallLevel: (state, action: PayloadAction<number>) => { state.firewall = action.payload; }
  }
});
export const { elevateToRoot, setFirewallLevel } = cyberSlice.actions;`
    },
    'sec-pen': {
      file: 'port_scanner.py',
      code: `# Python Network Port Scanner & Banner Grabber
import socket
import sys

def audit_target_port(host, port):
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        s.settimeout(1.0)
        result = s.connect_ex((host, port))
        if result == 0:
            banner = s.recv(1024).decode().strip()
            print(f"[+] Port {port} OPEN | Banner: {banner}")
        s.close()
    except Exception as e:
        pass`
    },
    'sec-crypto': {
      file: 'crypto_pipeline.py',
      code: `# Advanced Cryptography: AES-256 + HMAC Authentication
import hashlib
import hmac
from Crypto.Cipher import AES

def generate_secure_signature(payload: str, secret_key: bytes) -> str:
    digest = hmac.new(secret_key, payload.encode('utf-8'), hashlib.sha256).hexdigest()
    return f"SIG_v1_{digest}"`
    },
    'sec-linux': {
      file: 'harden_firewall.sh',
      code: `#!/usr/bin/env bash
# Automated Linux Firewall Hardening Script
echo "[*] Initializing IPTABLES Zero-Trust Rules..."
iptables -F
iptables -P INPUT DROP
iptables -P FORWARD DROP
iptables -P OUTPUT ACCEPT

# Allow loopback & established connections
iptables -A INPUT -i lo -j ACCEPT
iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT

# Allow SSH with Rate Limiting (Anti-Bruteforce)
iptables -A INPUT -p tcp --dport 22 -m state --state NEW -m recent --set
iptables -A INPUT -p tcp --dport 22 -m state --state NEW -m recent --update --seconds 60 --hitcount 4 -j DROP
echo "[✓] Firewall Hardened Successfully."`
    },
    'sec-net': {
      file: 'packet_analyzer.py',
      code: `# Network Packet Sniffer using Scapy
from scapy.all import sniff, IP, TCP

def packet_callback(packet):
    if packet.haslayer(IP) and packet.haslayer(TCP):
        src_ip = packet[IP].src
        dst_ip = packet[IP].dst
        sport = packet[TCP].sport
        dport = packet[TCP].dport
        print(f"[PACKET] {src_ip}:{sport} -> {dst_ip}:{dport} [Flags: {packet[TCP].flags}]")

# sniff(prn=packet_callback, store=0, count=100)`
    },
    'des-figma': {
      file: 'tokens.figma.json',
      code: `{
  "global": {
    "color": {
      "cyber-cyan": { "value": "#00f0ff", "type": "color" },
      "matrix-green": { "value": "#00ff66", "type": "color" },
      "crimson-red": { "value": "#ff003c", "type": "color" }
    },
    "grid": {
      "hud-spacing": { "value": "16px", "type": "spacing" },
      "border-radius": { "value": "8px", "type": "borderRadius" }
    }
  }
}`
    },
    'des-adobe': {
      file: 'vector_cyber_asset.svg',
      code: `<!-- Cyber Hologram Vector Blueprint -->
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <polygon points="50 5, 90 25, 90 75, 50 95, 10 75, 10 25" 
           stroke="#00f0ff" stroke-width="2" fill="none" filter="url(#glow)"/>
  <circle cx="50" cy="50" r="20" stroke="#00f0ff" stroke-dasharray="4 2"/>
</svg>`
    },
    'des-cyber': {
      file: 'hologram_shader.glsl',
      code: `// Fragment Shader for Holographic Cyber Grid
precision mediump float;
uniform float u_time;
varying vec2 v_uv;

void main() {
  vec2 grid = abs(fract(v_uv * 20.0 - 0.5) - 0.5) / fwidth(v_uv * 20.0);
  float line = min(grid.x, grid.y);
  float c = 1.0 - min(line, 1.0);
  gl_FragColor = vec4(0.0, 0.94, 1.0, c * 0.8 * sin(u_time * 2.0));
}`
    },
    'des-motion': {
      file: 'gsap_cyber_timeline.js',
      code: `// GSAP Cinematic Intro Animation
const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.2 } });

tl.from('.cyber-header', { y: -80, opacity: 0 })
  .from('.glitch-name', { scale: 0.8, filter: 'blur(10px)', opacity: 0 }, '-=0.6')
  .from('.skill-card', { stagger: 0.05, y: 20, opacity: 0 }, '-=0.4');`
    }
  },

  init() {
    this.cards = document.querySelectorAll('.skill-card');
    this.codeBody = document.getElementById('codeSnippetBody');
    this.fileNameEl = document.getElementById('activeSnippetFileName');

    this.cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        const codeKey = card.getAttribute('data-code');
        this.displaySnippet(codeKey);
        this.cards.forEach(c => c.classList.remove('active-skill'));
        card.classList.add('active-skill');
        if (window.cyberAudio) window.cyberAudio.playKeyClick();
      });
    });
  },

  displaySnippet(key) {
    const data = this.snippets[key];
    if (!data) return;

    if (this.fileNameEl) this.fileNameEl.innerText = data.file;
    if (this.codeBody) {
      this.codeBody.innerText = data.code;
    }
  }
};

// ==========================================
// 5. MATRIX RAIN CANVAS ANIMATION
// ==========================================
const MatrixCanvas = {
  canvas: null,
  ctx: null,
  drops: [],
  fontSize: 14,
  chars: '01アイウエオカキクケコサシスセソタチツテトナニヌネハヒフヘホマミムメモヤユヨラリルレロワヲンABCDEFMIDOEMAD1337',

  init() {
    this.canvas = document.getElementById('cyberMatrixCanvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.animate();
  },

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    const columns = Math.floor(this.canvas.width / this.fontSize);
    this.drops = [];
    for (let i = 0; i < columns; i++) {
      this.drops[i] = Math.floor(Math.random() * -50);
    }
  },

  animate() {
    // Semi-transparent fade to give trailing effect
    this.ctx.fillStyle = 'rgba(3, 7, 18, 0.08)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Get current theme color from computed styles
    const themeColor = getComputedStyle(document.documentElement).getPropertyValue('--neon-accent').trim() || '#00f0ff';
    this.ctx.fillStyle = themeColor;
    this.ctx.font = `${this.fontSize}px monospace`;

    for (let i = 0; i < this.drops.length; i++) {
      const text = this.chars[Math.floor(Math.random() * this.chars.length)];
      const x = i * this.fontSize;
      const y = this.drops[i] * this.fontSize;

      this.ctx.fillText(text, x, y);

      if (y > this.canvas.height && Math.random() > 0.975) {
        this.drops[i] = 0;
      }
      this.drops[i]++;
    }

    requestAnimationFrame(() => this.animate());
  }
};

// ==========================================
// 6. CONTACT FORM & COMMUNICATION HANDLER
// ==========================================
const ContactManager = {
  init() {
    this.form = document.getElementById('cyberContactForm');
    this.alertBox = document.getElementById('formAlertMessage');
    this.submitBtn = document.getElementById('formSubmitBtn');

    if (!this.form) return;

    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit();
    });
  },

  handleSubmit() {
    const name = document.getElementById('senderName').value.trim();
    const contact = document.getElementById('senderContact').value.trim();
    const service = document.getElementById('serviceType').value;
    const msg = document.getElementById('senderMessage').value.trim();

    if (!name || !contact || !msg) {
      alert('يرجى ملء جميع الحقول المطلوبة!');
      return;
    }

    if (window.cyberAudio) window.cyberAudio.playAccessGranted();

    // Construct formatted payload
    const formattedMsg = `*رسالة جديدة عبر موقع البورتفوليو:*%0A👤 *الاسم:* ${encodeURIComponent(name)}%0A📱 *الاتصال:* ${encodeURIComponent(contact)}%0A⚡ *الخدمة:* ${encodeURIComponent(service)}%0A📝 *التفاصيل:*%0A${encodeURIComponent(msg)}`;

    // Prepare direct WhatsApp trigger
    const whatsappUrl = `https://wa.me/201149652403?text=${formattedMsg}`;

    // Display Alert HUD
    if (this.alertBox) {
      this.alertBox.className = 'form-alert success';
      this.alertBox.innerHTML = `
        ✓ [TRANSMISSION SUCCESSFUL] تم تجهيز الرسالة بنجاح!
        <br>جارٍ فتح نافذة المحادثة المباشرة مع ميدو عماد...
      `;
      this.alertBox.classList.remove('hidden');
    }

    // Open WhatsApp in new tab for immediate chat
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      this.form.reset();
    }, 1200);
  }
};

// ==========================================
// 7. NAVIGATION & AUDIO BUTTON WIRING
// ==========================================
function initNavigationAndControls() {
  // Audio FX Button
  const audioBtn = document.getElementById('audioToggleBtn');
  if (audioBtn && window.cyberAudio) {
    audioBtn.addEventListener('click', () => {
      window.cyberAudio.toggleMute();
    });
  }

  // Mobile Menu Drawer
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('cyberNav');
  if (mobileBtn && nav) {
    mobileBtn.addEventListener('click', () => {
      nav.classList.toggle('open');
      if (window.cyberAudio) window.cyberAudio.playKeyClick();
    });

    nav.querySelectorAll('.nav-item').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
      });
    });
  }

  // Active Nav Scroll Spy
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.cyber-section');
    const navItems = document.querySelectorAll('.nav-item');
    let current = '';

    sections.forEach(sec => {
      const top = sec.offsetTop - 150;
      if (window.scrollY >= top) {
        current = sec.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('data-nav') === current) {
        item.classList.add('active');
      }
    });
  });
}

// ==========================================
// DOM READY BOOTSTRAP
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  ThemeManager.init();
  Typewriter.init();
  TelemetryHUD.init();
  SkillCodeInspector.init();
  MatrixCanvas.init();
  ContactManager.init();
  initNavigationAndControls();
});
