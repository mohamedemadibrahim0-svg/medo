/**
 * MIDO EMAD // AI ROBOT COMPANION & TOUR GUIDE (js/robot.js)
 * Interactive floating guide with dynamic dialogues, reactions, and navigation triggers.
 */

class CyberRobotGuide {
  constructor() {
    this.container = document.getElementById('cyberRobotContainer');
    this.figure = document.getElementById('robotFigure');
    this.bubble = document.getElementById('robotSpeechBubble');
    this.bubbleText = document.getElementById('robotSpeechText');
    this.closeBtn = document.getElementById('closeRobotBubbleBtn');
    
    // Action Buttons inside bubble
    this.btnProjects = document.getElementById('robotBtnProjects');
    this.btnCtf = document.getElementById('robotBtnCtf');
    this.btnContact = document.getElementById('robotBtnContact');

    this.dialogueIndex = 0;
    this.dialogues = [
      "مرحباً بك في عالم ميدو عماد! 🚀 أنا الـ AI Companion، سأرشدك خلال أنظمة الموقع!",
      "هل تعلم أن ميدو بدأ شغفه بالبرمجة في سن مبكرة جداً وهو الآن يبني أنظمة متطورة في الويب والأمن السيبراني؟",
      "جرب الوقوف على أي مهارة في قسم 'الترسانة' لمشاهدة الكود البرمجي الحقيقي الذي يكتبه ميدو! 💻",
      "هل تمتلك مهارات هكر؟ 🔓 جرب تحدي الـ Mini-CTF لترى إن كنت تستطيع فك الشفرة والحصول على Root Access!",
      "يمكنك أيضاً كتابة أوامر حقيقية في التيرمينال عبر الزر بالأعلى أو بكتابة 'theme matrix' لتغيير العالم بالكامل!",
      "إذا كان لديك فكرة مشروع أو تطبيق خارق، تواصل مع ميدو عبر الواتساب أو الإيميل وسيبدأ التنفيذ فوراً!"
    ];

    this.initEvents();
    this.startPeriodicHints();
  }

  initEvents() {
    if (!this.figure) return;

    // Click Robot Figure -> cycle dialogue and show bubble
    this.figure.addEventListener('click', () => {
      this.sayNextDialogue();
      if (window.cyberAudio) window.cyberAudio.playGlitchSweep();
      this.triggerReactionAnimation();
    });

    // Close bubble
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.hideBubble();
      });
    }

    // Guide Action Buttons
    if (this.btnProjects) {
      this.btnProjects.addEventListener('click', () => {
        this.scrollToSection('projects');
        this.say("إليك بعض أقوى المشاريع التي طورها ميدو! تصفح تقاريرها التقنية 🚀");
      });
    }

    if (this.btnCtf) {
      this.btnCtf.addEventListener('click', () => {
        this.scrollToSection('ctf-section');
        this.say("دخلنا منطقة الـ CTF! فك تشفير النص الأول باستخدام Base64 لتبدأ! 🛡️");
      });
    }

    if (this.btnContact) {
      this.btnContact.addEventListener('click', () => {
        this.scrollToSection('contact');
        this.say("يمكنك مراسلة ميدو مباشرة عبر واتساب: 01149652403 أو البريد الإلكتروني! 💬");
      });
    }

    // Show initial welcome after 1.5 seconds
    setTimeout(() => {
      this.showBubble();
    }, 1500);
  }

  say(text) {
    if (!this.bubbleText) return;
    this.bubbleText.innerText = text;
    this.showBubble();
  }

  sayNextDialogue() {
    this.dialogueIndex = (this.dialogueIndex + 1) % this.dialogues.length;
    this.say(this.dialogues[this.dialogueIndex]);
  }

  showBubble() {
    if (this.bubble) {
      this.bubble.classList.add('show');
    }
  }

  hideBubble() {
    if (this.bubble) {
      this.bubble.classList.remove('show');
    }
  }

  triggerReactionAnimation() {
    if (!this.figure) return;
    this.figure.style.transform = 'scale(1.15) rotate(5deg)';
    setTimeout(() => {
      this.figure.style.transform = '';
    }, 300);
  }

  scrollToSection(sectionId) {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  startPeriodicHints() {
    // Drop subtle hint every 45s if user is browsing
    setInterval(() => {
      if (!this.bubble.classList.contains('show')) {
        this.sayNextDialogue();
      }
    }, 45000);
  }
}

// Instantiate Robot Guide on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  window.cyberRobot = new CyberRobotGuide();
});
