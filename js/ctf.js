/**
 * MIDO EMAD // CYBER SECURITY MINI-CTF CHALLENGE ENGINE (js/ctf.js)
 * 3-Stage interactive puzzle testing cryptography, network ports, and authorization.
 */

class MiniCtfEngine {
  constructor() {
    this.currentStage = 1;
    this.stageBadge = document.getElementById('ctfStageBadge');
    this.victoryScreen = document.getElementById('ctfVictoryScreen');

    this.stage1 = document.getElementById('ctfStage1');
    this.stage2 = document.getElementById('ctfStage2');
    this.stage3 = document.getElementById('ctfStage3');

    this.input1 = document.getElementById('ctfInput1');
    this.input2 = document.getElementById('ctfInput2');
    this.input3 = document.getElementById('ctfInput3');

    this.btn1 = document.getElementById('ctfSubmitBtn1');
    this.btn2 = document.getElementById('ctfSubmitBtn2');
    this.btn3 = document.getElementById('ctfSubmitBtn3');

    this.feedback1 = document.getElementById('ctfFeedback1');
    this.feedback2 = document.getElementById('ctfFeedback2');
    this.feedback3 = document.getElementById('ctfFeedback3');

    this.initEvents();
  }

  initEvents() {
    if (this.btn1) {
      this.btn1.addEventListener('click', () => this.checkStage1());
    }
    if (this.input1) {
      this.input1.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') this.checkStage1();
      });
    }

    if (this.btn2) {
      this.btn2.addEventListener('click', () => this.checkStage2());
    }
    if (this.input2) {
      this.input2.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') this.checkStage2();
      });
    }

    if (this.btn3) {
      this.btn3.addEventListener('click', () => this.checkStage3());
    }
    if (this.input3) {
      this.input3.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') this.checkStage3();
      });
    }
  }

  setFeedback(el, msg, isSuccess) {
    if (!el) return;
    el.innerHTML = msg;
    el.className = 'ctf-feedback ' + (isSuccess ? 'success' : 'error');
  }

  checkStage1() {
    const val = (this.input1.value || '').trim();
    // Expected decoded text from Base64 TWlkb0VtYWRDTEkxMzM3 -> "MidoEmadCLI1337"
    if (val.toLowerCase() === 'midoemadcli1337' || val === 'MidoEmadCLI1337') {
      this.setFeedback(this.feedback1, '✓ [ACCESS KEY ACCEPTED] تم فك الشفرة بنجاح! الانتقال إلى جدار الحماية...', true);
      if (window.cyberAudio) window.cyberAudio.playBeep();
      setTimeout(() => {
        this.goToStage(2);
      }, 1000);
    } else {
      this.setFeedback(this.feedback1, '❌ شفرة غير صحيحة! تأكد من فك تشفير Base64 بدقة.', false);
      if (window.cyberAudio) window.cyberAudio.playErrorSound();
    }
  }

  checkStage2() {
    const val = (this.input2.value || '').trim().replace(/\D/g, '');
    // Expected SSH port: 22
    if (val === '22') {
      this.setFeedback(this.feedback2, '✓ [PORT 22 UNLOCKED] تم فتح قناة الاتصال الآمن SSH بنجاح!', true);
      if (window.cyberAudio) window.cyberAudio.playBeep();
      setTimeout(() => {
        this.goToStage(3);
      }, 1000);
    } else {
      this.setFeedback(this.feedback2, '❌ المنفذ خاطئ! تذكر المنفذ الافتراضي لـ SSH.', false);
      if (window.cyberAudio) window.cyberAudio.playErrorSound();
    }
  }

  checkStage3() {
    const val = (this.input3.value || '').trim().toUpperCase();
    // Accept ROOT_ACCESS or MIDO_ROOT or FLAG{...}
    if (val.includes('ROOT_ACCESS') || val.includes('MIDO_ROOT') || val.includes('ROOT')) {
      this.setFeedback(this.feedback3, '✓ [ROOT PRIVILEGES ELEVATED] مرحباً بك في خادم الآدمن!', true);
      if (window.cyberAudio) window.cyberAudio.playAccessGranted();
      setTimeout(() => {
        this.showVictory();
      }, 1000);
    } else {
      this.setFeedback(this.feedback3, '❌ الـ Flag غير صحيح! تأكد من كتابة الأمر المطلوب.', false);
      if (window.cyberAudio) window.cyberAudio.playErrorSound();
    }
  }

  goToStage(stageNum) {
    this.currentStage = stageNum;
    if (this.stageBadge) this.stageBadge.innerText = `STAGE ${stageNum}/3`;

    if (this.stage1) this.stage1.classList.remove('active');
    if (this.stage2) this.stage2.classList.remove('active');
    if (this.stage3) this.stage3.classList.remove('active');

    if (stageNum === 1 && this.stage1) this.stage1.classList.add('active');
    if (stageNum === 2 && this.stage2) this.stage2.classList.add('active');
    if (stageNum === 3 && this.stage3) this.stage3.classList.add('active');
  }

  showVictory() {
    if (this.stageBadge) this.stageBadge.innerText = 'STATUS: ROOT ACCESS';
    if (this.stage1) this.stage1.classList.remove('active');
    if (this.stage2) this.stage2.classList.remove('active');
    if (this.stage3) this.stage3.classList.remove('active');
    if (this.victoryScreen) this.victoryScreen.classList.remove('hidden');

    if (window.cyberRobot) {
      window.cyberRobot.say('أنت عبقري حقيقي! 🏆 مبروك عليك فك تحدي الـ CTF والحصول على Root Access!');
    }
  }

  reset() {
    this.currentStage = 1;
    if (this.victoryScreen) this.victoryScreen.classList.add('hidden');
    if (this.input1) this.input1.value = '';
    if (this.input2) this.input2.value = '';
    if (this.input3) this.input3.value = '';
    if (this.feedback1) this.feedback1.innerHTML = '';
    if (this.feedback2) this.feedback2.innerHTML = '';
    if (this.feedback3) this.feedback3.innerHTML = '';
    this.goToStage(1);
  }
}

// Global reset function
window.resetCtf = function() {
  if (window.cyberCtf) window.cyberCtf.reset();
};

document.addEventListener('DOMContentLoaded', () => {
  window.cyberCtf = new MiniCtfEngine();
});
