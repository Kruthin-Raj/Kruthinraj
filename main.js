/* Kruthin Raj — portfolio interactions */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── current year ───────────────────────────────────── */
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ── full-screen menu ───────────────────────────────── */
  var toggle = document.getElementById('navtoggle');
  var menu = document.getElementById('menu');
  var label = toggle && toggle.querySelector('.navtoggle-txt');

  function setMenu(open) {
    document.documentElement.classList.toggle('nav-open', open);
    document.body.classList.toggle('locked', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = open ? label.dataset.open : label.dataset.closed;
    if (open) {
      menu.hidden = false;
    } else {
      // keep it in the DOM until the clip-path transition finishes
      setTimeout(function () {
        if (!document.documentElement.classList.contains('nav-open')) menu.hidden = true;
      }, 620);
    }
  }

  if (toggle && menu) {
    menu.hidden = false; // CSS handles visibility; this keeps anchors focusable-after-open
    menu.hidden = true;
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  /* ── scroll progress ────────────────────────────────── */
  var bar = document.getElementById('progress-bar');
  if (bar) {
    var ticking = false;
    var paint = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(paint); }
    }, { passive: true });
    paint();
  }

  /* ── reveal on scroll ───────────────────────────────── */
  var targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reduced) {
    targets.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ── invert the top bar over the dark contact band ──── */
  // #contact and .foot are both dark and run to the end of the document,
  // so one threshold covers them: is the bar's centre line past the band's top?
  var topbar = document.querySelector('.topbar');
  var darkStart = document.getElementById('contact');
  if (topbar && darkStart) {
    var barTicking = false;
    var syncBar = function () {
      barTicking = false;
      var top = darkStart.getBoundingClientRect().top;
      topbar.classList.toggle('on-dark', top <= topbar.offsetHeight / 2);
    };
    window.addEventListener('scroll', function () {
      if (!barTicking) { barTicking = true; requestAnimationFrame(syncBar); }
    }, { passive: true });
    window.addEventListener('resize', syncBar, { passive: true });
    syncBar();
  }

  /* ── portrait fades out as you leave the hero ───────── */
  var portrait = document.querySelector('.hero-art picture');
  if (portrait) {
    var pTicking = false;
    var fadePortrait = function () {
      pTicking = false;
      // fully gone by the time two thirds of a screen has scrolled past
      var t = Math.min(1, window.scrollY / (window.innerHeight * 0.66));
      portrait.style.opacity = (1 - t).toFixed(3);
    };
    window.addEventListener('scroll', function () {
      if (!pTicking) { pTicking = true; requestAnimationFrame(fadePortrait); }
    }, { passive: true });
    fadePortrait();
  }

  /* ── portfolio chatbot ──────────────────────────────── */
  var chatFab = document.getElementById('chat-fab');
  var chatPanel = document.getElementById('chat-panel');
  var chatClose = document.getElementById('chat-close');
  var chatMessages = document.getElementById('chat-messages');
  var chatPrompts = document.getElementById('chat-prompts');
  var chatForm = document.getElementById('chat-form');
  var chatInput = document.getElementById('chat-input');
  var chatSend = document.getElementById('chat-send');

  if (chatFab && chatPanel && chatForm && chatInput && chatMessages) {
    var COOLDOWN_KEY = 'kruthin_chat_cooldown_until';
    var SEND_GAP_MS = 2000;
    var defaultPlaceholder = chatInput.getAttribute('placeholder') || '';
    var history = [];
    var busy = false;
    var lastSentAt = 0;
    var cooldownTimer = null;

    function formatTimer(seconds) {
      var mins = Math.floor(seconds / 60);
      var secs = seconds % 60;
      return mins + ':' + (secs < 10 ? '0' : '') + secs;
    }

    function syncCooldown() {
      var until = Number(sessionStorage.getItem(COOLDOWN_KEY) || 0);
      var remaining = Math.ceil((until - Date.now()) / 1000);
      if (remaining > 0) {
        chatInput.disabled = true;
        chatSend.disabled = true;
        chatSend.textContent = formatTimer(remaining);
        chatInput.placeholder = 'Cooldown active (' + formatTimer(remaining) + ')...';
        return true;
      }
      sessionStorage.removeItem(COOLDOWN_KEY);
      if (cooldownTimer) {
        clearInterval(cooldownTimer);
        cooldownTimer = null;
      }
      chatInput.disabled = false;
      chatSend.disabled = busy;
      chatSend.textContent = 'Send';
      chatInput.placeholder = defaultPlaceholder;
      return false;
    }

    function startCooldown(seconds) {
      var until = Date.now() + seconds * 1000;
      sessionStorage.setItem(COOLDOWN_KEY, String(until));
      syncCooldown();
      if (!cooldownTimer) {
        cooldownTimer = setInterval(syncCooldown, 1000);
      }
    }

    if (syncCooldown()) {
      cooldownTimer = setInterval(syncCooldown, 1000);
    }

    function setChatOpen(open) {
      chatPanel.hidden = !open;
      chatFab.setAttribute('aria-expanded', String(open));
      if (open) {
        if (!chatInput.disabled) chatInput.focus();
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }
    }

    function appendInline(el, text) {
      var tokenRe = /(\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s)]+|mailto:[^\s)]+)/g;
      var lastIndex = 0;
      var match;
      while ((match = tokenRe.exec(text)) !== null) {
        if (match.index > lastIndex) {
          el.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
        }
        var token = match[0];
        if (token.startsWith('**') && token.endsWith('**')) {
          var strong = document.createElement('strong');
          strong.textContent = token.slice(2, -2);
          el.appendChild(strong);
        } else if (token.startsWith('`') && token.endsWith('`')) {
          var code = document.createElement('code');
          code.textContent = token.slice(1, -1);
          el.appendChild(code);
        } else {
          var cleanUrl = token.replace(/[.,;!?]+$/, '');
          var trailing = token.slice(cleanUrl.length);
          var link = document.createElement('a');
          link.href = cleanUrl;
          if (cleanUrl.startsWith('http')) {
            link.target = '_blank';
            link.rel = 'noopener';
          }
          link.textContent = cleanUrl;
          el.appendChild(link);
          if (trailing) el.appendChild(document.createTextNode(trailing));
        }
        lastIndex = tokenRe.lastIndex;
      }
      if (lastIndex < text.length) {
        el.appendChild(document.createTextNode(text.slice(lastIndex)));
      }
    }

    function addMessage(role, text, extraClass) {
      var box = document.createElement('div');
      box.className = 'chat-msg ' + (role === 'user' ? 'user' : 'bot') + (extraClass ? ' ' + extraClass : '');
      var lines = String(text).split(/\n{2,}/);
      lines.forEach(function (para) {
        var p = document.createElement('p');
        var subLines = para.split('\n');
        subLines.forEach(function (line, idx) {
          if (idx > 0) p.appendChild(document.createElement('br'));
          appendInline(p, line);
        });
        box.appendChild(p);
      });
      chatMessages.appendChild(box);
      chatMessages.scrollTop = chatMessages.scrollHeight;
      return box;
    }

    async function sendQuestion(rawText) {
      var text = rawText.trim();
      if (!text || busy || syncCooldown()) return;
      if (Date.now() - lastSentAt < SEND_GAP_MS) return;
      lastSentAt = Date.now();

      if (window.location.protocol === 'file:') {
        addMessage('user', text);
        addMessage('bot', 'The chatbot API runs on Vercel (`/api/chat`). Open your live Vercel URL or run `npx vercel dev` locally to test live responses.', 'error');
        return;
      }

      if (chatPrompts) chatPrompts.hidden = true;
      addMessage('user', text);
      history.push({ role: 'user', text: text });
      chatInput.value = '';
      busy = true;
      chatSend.disabled = true;

      var typingEl = addMessage('bot', 'Thinking...', 'typing');

      try {
        var res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: history.slice(-8) })
        });
        var data = await res.json().catch(function () { return {}; });
        typingEl.remove();

        if (!res.ok || !data.reply) {
          history.pop();
          addMessage('bot', data.error || 'Sorry, something went wrong. Please try again.', 'error');
          if (data.cooldownSeconds && data.cooldownSeconds > 0) {
            startCooldown(data.cooldownSeconds);
          }
        } else {
          if (data.offTopic) {
            history.pop();
          } else {
            history.push({ role: 'model', text: data.reply });
          }
          addMessage('bot', data.reply);
        }
      } catch (err) {
        typingEl.remove();
        history.pop();
        addMessage('bot', 'Network error reaching `/api/chat`. Please try again.', 'error');
      } finally {
        busy = false;
        if (!syncCooldown()) {
          chatSend.disabled = false;
          chatInput.focus();
        }
      }
    }

    chatFab.addEventListener('click', function () {
      setChatOpen(chatPanel.hidden);
    });

    if (chatClose) {
      chatClose.addEventListener('click', function () {
        setChatOpen(false);
        chatFab.focus();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !chatPanel.hidden) {
        setChatOpen(false);
        chatFab.focus();
      }
    });

    chatForm.addEventListener('submit', function (e) {
      e.preventDefault();
      sendQuestion(chatInput.value);
    });

    if (chatPrompts) {
      chatPrompts.addEventListener('click', function (e) {
        var chip = e.target.closest('.chat-chip');
        if (chip && chip.dataset.q) {
          sendQuestion(chip.dataset.q);
        }
      });
    }
  }

})();
