/* Noor Al Majaz — small progressive-enhancement script. No dependencies. */
(() => {
  const root = document.documentElement;
  root.classList.add('js');

  /* ------------------------------------------------------------- mobile nav */
  const body = document.body;
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav');

  if (toggle && nav) {
    const header = document.querySelector('.site-header');
    const setOpen = (open) => {
      body.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? toggle.dataset.closeLabel : toggle.dataset.openLabel);
      if (open) nav.querySelector('a')?.focus({ preventScroll: true });
    };

    toggle.addEventListener('click', () => setOpen(!body.classList.contains('nav-open')));

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && body.classList.contains('nav-open')) {
        setOpen(false);
        toggle.focus();
        return;
      }

      if (event.key === 'Tab' && body.classList.contains('nav-open')) {
        const focusable = Array.from(
          header.querySelectorAll('a[href], button:not([disabled])'),
        ).filter((element) => element.getClientRects().length > 0);
        const first = focusable[0];
        const last = focusable.at(-1);

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1080) setOpen(false);
    });

    document.addEventListener('click', (event) => {
      if (!body.classList.contains('nav-open')) return;
      if (event.target.closest('.site-header')) return;
      setOpen(false);
    });
  }

  /* --------------------------------------------------------- header shadow */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* -------------------------------------------------------------- page fade */
  const veil = document.querySelector('.page-veil');

  if (veil) {
    let leaveTimer = 0;

    // Safety net: never let the veil outlive its animation (throttled tabs, etc.).
    const dropEntering = () => root.classList.remove('is-entering');
    veil.addEventListener('animationend', dropEntering);
    window.setTimeout(dropEntering, 600);

    document.addEventListener('click', (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const link = event.target.closest('a');
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
      if (link.origin !== location.origin) return;

      const url = new URL(link.href);
      const samePage = url.pathname === location.pathname && url.search === location.search;

      // In-page anchors keep their instant scroll behaviour.
      if (samePage && url.hash) return;

      root.classList.remove('is-entering');
      root.classList.add('is-leaving');
      window.clearTimeout(leaveTimer);
      event.preventDefault();
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.setTimeout(() => {
          location.href = url.href;
        }, 140);
      } else {
        location.href = url.href;
      }
      // If the navigation never happens, bring the page back.
      leaveTimer = window.setTimeout(() => root.classList.remove('is-leaving'), 1800);
    });

    // Back/forward restore: drop any veil state left behind.
    window.addEventListener('pageshow', (event) => {
      if (!event.persisted) return;
      window.clearTimeout(leaveTimer);
      root.classList.remove('is-leaving');
      root.classList.remove('is-entering');
    });

    /* Prefetch internal pages on hover/focus so the click feels instant. */
    const connection = navigator.connection || {};
    const cheap = !connection.saveData && !/2g/.test(connection.effectiveType || '');
    const prefetched = new Set();

    const prefetch = (link) => {
      if (!cheap || !link || link.origin !== location.origin) return;
      if (link.target === '_blank' || link.hasAttribute('download')) return;

      const url = new URL(link.href);
      if (url.pathname === location.pathname && url.search === location.search) return;

      if (prefetched.has(url.href)) return;
      prefetched.add(url.href);

      const tag = document.createElement('link');
      tag.rel = 'prefetch';
      tag.as = 'document';
      tag.href = url.href;
      document.head.appendChild(tag);
    };

    document.addEventListener('mouseover', (event) => prefetch(event.target.closest('a')), {
      passive: true,
    });
    document.addEventListener('focusin', (event) => prefetch(event.target.closest('a')));
  }

  /* ---------------------------------------------------------- service finder */
  const serviceSearch = document.getElementById('service-search');

  if (serviceSearch) {
    const cards = Array.from(document.querySelectorAll('[data-service-card]'));
    const count = document.querySelector('[data-service-count]');
    const empty = document.querySelector('[data-service-empty]');
    const normalise = (text) =>
      text
        .normalize('NFD')
        .replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g, '')
        .toLocaleLowerCase(root.lang || 'en');

    serviceSearch.addEventListener('input', () => {
      const query = normalise(serviceSearch.value.trim());
      let visible = 0;

      cards.forEach((card) => {
        const searchableText = `${card.textContent} ${card.dataset.serviceTerms || ''}`;
        const matches = !query || normalise(searchableText).includes(query);
        card.hidden = !matches;
        if (matches) visible += 1;
      });

      count.textContent = `${visible} ${serviceSearch.dataset.countLabel}`;
      empty.hidden = !query || visible > 0;
    });
  }

  /* ----------------------------------------------------------- Noor Al Majaz assistant */
  const assistantRoot = document.querySelector('[data-assistant]');

  if (assistantRoot) {
    const copy = JSON.parse(assistantRoot.dataset.assistantCopy);
    const panel = assistantRoot.querySelector('.assistant-panel');
    const launcher = assistantRoot.querySelector('.assistant-launcher');
    const closeButton = assistantRoot.querySelector('.assistant-close');
    const log = assistantRoot.querySelector('.assistant-log');
    const starters = assistantRoot.querySelector('.assistant-starters');
    const composer = assistantRoot.querySelector('[data-assistant-form]');
    const input = composer.elements.question;
    const sendButton = composer.querySelector('button[type="submit"]');
    const status = assistantRoot.querySelector('[data-assistant-status]');
    const messages = [];
    let busy = false;
    let declinedHandoffContext = '';

    const sensitiveHandoffText = (text) =>
      /(?:passport|emirates\s*id|national\s*id|otp|one[- ]time\s*password|cvv|card\s*(?:number|details))/i.test(text || '') ||
      /(?:جواز\s*السفر|الهوية\s*(?:الإماراتية|الوطنية)|رقم\s*الهوية|رمز\s*(?:التحقق|لمرة واحدة)|بيانات\s*الدفع|رقم\s*البطاقة)/i.test(text || '') ||
      /\b(?:784[- ]?[\d٠-٩]{4}[- ]?[\d٠-٩]{7}[- ]?[\d٠-٩]|[\d٠-٩]{12,19}|[A-Z]{1,2}\d{6,9})\b/i.test(text || '');

    const normalizedWhatsAppNumber = () => {
      const digits = String(assistantRoot.dataset.whatsapp || '').replace(/\D/g, '');
      return /^971\d{8,12}$/.test(digits) ? digits : null;
    };

    const buildHandoffUrl = (context) => {
      const number = normalizedWhatsAppNumber();
      if (!number) return null;
      const language = assistantRoot.dataset.language;
      const safeContext =
        context && !sensitiveHandoffText(context) ? String(context).slice(0, 500) : '';
      const message =
        language === 'ar'
          ? safeContext
            ? `مرحباً مركز نور المجاز للطباعة. أود الاستفسار عن خدماتكم. سؤالي هو: ${safeContext}`
            : 'مرحباً مركز نور المجاز للطباعة. أود الاستفسار عن خدماتكم.'
          : safeContext
            ? `Hello Noor Al Majaz Typing Center. I would like to enquire about your services. My question is: ${safeContext}`
            : 'Hello Noor Al Majaz Typing Center. I would like to enquire about your services.';
      return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    };

    const addHandoffAction = (messageElement, action, question) => {
      if (!action || action.type !== 'whatsapp_handoff') return;
      if (declinedHandoffContext === question) return;

      const context =
        typeof action.context === 'string' &&
        action.context !== question &&
        !sensitiveHandoffText(action.context)
          ? action.context
          : question;

      const area = document.createElement('div');
      area.className = 'assistant-handoff';

      const explanation = document.createElement('p');
      explanation.textContent = copy.handoffText;
      area.append(explanation);

      const actions = document.createElement('div');
      actions.className = 'assistant-handoff-actions';

      const whatsappUrl = buildHandoffUrl(context);
      if (whatsappUrl) {
        const whatsappLink = document.createElement('a');
        whatsappLink.className = 'assistant-handoff-primary';
        whatsappLink.href = whatsappUrl;
        whatsappLink.target = '_blank';
        whatsappLink.rel = 'noopener noreferrer';
        const whatsappIcon = document.createElement('span');
        whatsappIcon.className = 'assistant-whatsapp-icon';
        whatsappIcon.setAttribute('aria-hidden', 'true');
        whatsappIcon.textContent = '◉';
        whatsappLink.append(whatsappIcon);
        whatsappLink.append(document.createTextNode(copy.whatsappAction));
        actions.append(whatsappLink);
      } else {
        const unavailable = document.createElement('button');
        unavailable.type = 'button';
        unavailable.className = 'assistant-handoff-primary is-unavailable';
        unavailable.disabled = true;
        unavailable.textContent = copy.whatsappUnavailable;
        unavailable.title = copy.whatsappUnavailableText;
        actions.append(unavailable);
      }

      const continueButton = document.createElement('button');
      continueButton.type = 'button';
      continueButton.className = 'assistant-handoff-secondary';
      continueButton.textContent = copy.continueAction;
      continueButton.addEventListener('click', () => {
        declinedHandoffContext = question;
        area.remove();
        input.focus({ preventScroll: true });
      });
      actions.append(continueButton);

      if (!whatsappUrl) {
        const unavailableText = document.createElement('p');
        unavailableText.className = 'assistant-handoff-unavailable';
        unavailableText.textContent = copy.whatsappUnavailableText;
        area.append(unavailableText);
      }
      area.append(actions);
      messageElement.append(area);
    };

    const addMessage = (role, text) => {
      const message = document.createElement('article');
      message.className = `assistant-message assistant-message-${role}`;

      const label = document.createElement('span');
      label.className = 'assistant-message-label';
      label.textContent = role === 'user' ? copy.you : copy.assistantName;

      const content = document.createElement('p');
      content.textContent = text;
      message.append(label, content);
      log.append(message);
      log.scrollTop = log.scrollHeight;
      return message;
    };

    const setOpen = (open) => {
      panel.hidden = !open;
      launcher.setAttribute('aria-expanded', String(open));
      document.querySelectorAll('[data-open-assistant]').forEach((button) => {
        button.setAttribute('aria-expanded', String(open));
      });
      launcher.setAttribute('aria-label', open ? copy.close : copy.launcher);
      launcher.title = open ? copy.close : copy.launcher;
      if (open) {
        if (!window.matchMedia('(max-width: 960px), (pointer: coarse)').matches) {
          input.focus({ preventScroll: true });
        }
      } else {
        const returnFocusTarget = launcher.getClientRects().length
          ? launcher
          : document.querySelector('[data-open-assistant]');
        returnFocusTarget?.focus({ preventScroll: true });
      }
    };

    const showError = () => {
      addMessage('assistant', copy.error);
      log.scrollTop = log.scrollHeight;
    };

    const sendQuestion = async (value) => {
      const question = value.trim().slice(0, 2_000);
      if (!question || busy) return;

      starters.hidden = true;
      input.value = '';
      messages.push({ role: 'user', content: question });
      while (messages.length > 19) messages.splice(0, 2);
      addMessage('user', question);
      busy = true;
      input.disabled = true;
      sendButton.disabled = true;
      status.textContent = copy.thinking;
      status.hidden = false;

      try {
        const language = assistantRoot.dataset.language;
        const makePayload = () => JSON.stringify({ messages, language });
        let requestBody = makePayload();
        while (messages.length > 1 && new TextEncoder().encode(requestBody).length > 15 * 1024) {
          messages.splice(0, 2);
          requestBody = makePayload();
        }

        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: requestBody,
        });
        let payload;
        try {
          payload = await response.json();
        } catch {
          throw new Error('invalid_assistant_response');
        }

        if (!response.ok || typeof payload.reply !== 'string') {
          throw new Error(payload.error || 'assistant_request_failed');
        }

        messages.push({ role: 'assistant', content: payload.reply });
        const assistantMessage = addMessage('assistant', payload.reply);
        addHandoffAction(
          assistantMessage,
          payload.action &&
            typeof payload.action === 'object'
            ? payload.action
            : null,
          question,
        );
      } catch (error) {
        if (messages.at(-1)?.role === 'user') messages.pop();
        showError();
      } finally {
        busy = false;
        input.disabled = false;
        sendButton.disabled = false;
        status.hidden = true;
        if (!panel.hidden) input.focus();
      }
    };

    launcher.addEventListener('click', () => setOpen(panel.hidden));
    closeButton.addEventListener('click', () => setOpen(false));
    document.addEventListener('click', (event) => {
      if (event.target.closest('[data-open-assistant]')) setOpen(true);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !panel.hidden) setOpen(false);
    });

    assistantRoot.addEventListener('click', (event) => {
      const prompt = event.target.closest('[data-assistant-prompt]');
      if (prompt) sendQuestion(prompt.dataset.assistantPrompt);
    });

    composer.addEventListener('submit', (event) => {
      event.preventDefault();
      sendQuestion(input.value);
    });
  }

  /* -------------------------------------------------------------- smooth scroll reveal */
  if (
    'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    const revealSelectors = [
      '.section-head',
      '.service-card',
      '.step',
      '.why-list li',
      '.review-card',
      '.ticket',
      '.stat',
      '.authority',
      '.faq-item',
      '.detail-block',
      '.aside-card',
      '.point',
      '.value-card',
      '.story-block',
    ];

    const elements = document.querySelectorAll(revealSelectors.join(', '));

    if (elements.length) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          // Items that arrive in the same batch are staggered so a grid
          // resolves like a wave instead of appearing all at once.
          const batch = new Map();

          entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
            .forEach((entry) => {
              const parent = entry.target.parentElement;
              const n = batch.get(parent) || 0;
              batch.set(parent, n + 1);

              if (n > 0) {
                entry.target.style.setProperty('--reveal-delay', `${Math.min(n, 3) * 40}ms`);
              }

              entry.target.classList.add('is-revealed');
              obs.unobserve(entry.target);
            });
        },
        {
          rootMargin: '0px 0px -40px 0px',
          threshold: 0.08,
        }
      );

      elements.forEach((el) => {
        el.classList.add('reveal-on-scroll');
        observer.observe(el);
      });
    }
  }
})();
