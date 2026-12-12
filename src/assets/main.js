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

  /* ------------------------------------------------------------------ form */
  const form = document.getElementById('quote-form');

  if (form) {
    const fields = ['name', 'phone', 'service', 'visitDate'];
    const visitDate = form.elements.visitDate;
    const submitButton = form.querySelector('button[type="submit"]');
    const result = form.querySelector('[data-contact-result]');
    const fallback = form.querySelector('[data-contact-fallback]');
    const fallbackLink = form.querySelector('[data-contact-fallback-link]');
    let submitted = false;

    const resetSubmission = () => {
      if (!submitted) return;
      submitted = false;
      submitButton.disabled = false;
      result.hidden = true;
    };

    form.addEventListener('input', resetSubmission);
    form.addEventListener('change', resetSubmission);

    const setVisitDateMinimum = () => {
      if (!visitDate) return;
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Dubai',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).formatToParts(new Date());
      const part = (type) => parts.find((item) => item.type === type)?.value || '';
      visitDate.min = `${part('year')}-${part('month')}-${part('day')}`;
    };

    setVisitDateMinimum();

    const errorFor = (field) => {
      const value = field.value.trim();
      if (field.name === 'name') return value.length < 2 ? field.dataset.error : '';
      if (field.name === 'service') return value ? '' : field.dataset.error;
      if (field.name === 'visitDate') {
        return value && value < field.min ? field.dataset.error : '';
      }

      const digits = value
        .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x660))
        .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x6f0))
        .replace(/\D/g, '');
      return digits.length < 7 ? field.dataset.error : '';
    };

    const showError = (field, message) => {
      const error = form.querySelector(`#${field.getAttribute('aria-describedby')}`);
      field.setAttribute('aria-invalid', String(Boolean(message)));
      error.textContent = message;
      error.hidden = !message;
    };

    const validate = () => {
      let firstInvalid = null;
      fields.forEach((key) => {
        const field = form.elements[key];
        if (!field) return;
        const message = errorFor(field);
        showError(field, message);
        if (message && !firstInvalid) firstInvalid = field;
      });
      return firstInvalid;
    };

    fields.forEach((key) => {
      const field = form.elements[key];
      if (field) {
        const updateError = () => {
          if (field.getAttribute('aria-invalid') === 'true') {
            showError(field, errorFor(field));
          }
        };
        field.addEventListener('input', updateError);
        field.addEventListener('change', updateError);
      }
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (submitted) return;

      setVisitDateMinimum();
      const firstInvalid = validate();
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const data = new FormData(form);
      const get = (key) => String(data.get(key) || '').trim();
      const isArabic = root.lang === 'ar';

      const lines = isArabic
        ? [
            'مرحباً نور المجاز، أرغب في عرض سعر.',
            '',
            `الاسم: ${get('name')}`,
            `الهاتف: ${get('phone')}`,
            `الخدمة: ${get('service')}`,
            get('visitDate') ? `تاريخ الزيارة المفضّل: ${get('visitDate')}` : '',
            get('visitTime') ? `وقت الزيارة المفضّل: ${get('visitTime')}` : '',
            get('message') ? `التفاصيل: ${get('message')}` : '',
          ]
        : [
            'Hello Noor Al Majaz, I would like a quote.',
            '',
            `Name: ${get('name')}`,
            `Phone: ${get('phone')}`,
            `Service: ${get('service')}`,
            get('visitDate') ? `Preferred visit date: ${get('visitDate')}` : '',
            get('visitTime') ? `Preferred visit time: ${get('visitTime')}` : '',
            get('message') ? `Details: ${get('message')}` : '',
          ];

      const text = lines.filter(Boolean).join('\n');
      const number = form.dataset.wa && form.dataset.wa !== 'null' ? form.dataset.wa : '';
      if (!number) {
        fallback.textContent = root.lang === 'ar'
          ? 'قناة واتساب بانتظار تأكيد المالك. يرجى الاتصال أو استخدام البريد الإلكتروني.'
          : 'WhatsApp is awaiting owner confirmation. Please call or use the reported email.';
        fallbackLink.removeAttribute('href');
        fallbackLink.textContent = '';
        result.hidden = false;
        return;
      }
      const url = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
      fallback.textContent = form.dataset.fallbackLabel;
      fallbackLink.href = url;
      fallbackLink.textContent = form.dataset.fallbackOpen;
      result.hidden = false;
      submitted = true;
      submitButton.disabled = true;
      window.open(url, '_blank', 'noopener');
    });
  }

  /* ----------------------------------------------------------- quick quote */
  const quickQuote = document.getElementById('quick-quote');

  if (quickQuote) {
    const nameField = quickQuote.elements.name;
    const serviceField = quickQuote.elements.service;
    const nameError = quickQuote.querySelector('#quick-quote-name-error');
    const serviceError = quickQuote.querySelector('#quick-quote-service-error');
    const submitButton = quickQuote.querySelector('button[type="submit"]');
    const result = quickQuote.querySelector('[data-quote-result]');
    let submitted = false;

    const resetSubmission = () => {
      if (!submitted) return;
      submitted = false;
      submitButton.disabled = false;
      result.hidden = true;
    };

    quickQuote.addEventListener('input', resetSubmission);
    quickQuote.addEventListener('change', resetSubmission);

    const validateName = () => {
      const message =
        nameField.value.trim().length < 2 ? nameField.dataset.error : '';
      nameField.setAttribute('aria-invalid', String(Boolean(message)));
      nameError.textContent = message;
      nameError.hidden = !message;
      return Boolean(message);
    };

    nameField.addEventListener('input', () => {
      if (nameField.getAttribute('aria-invalid') === 'true') validateName();
    });

    serviceField.addEventListener('change', () => {
      serviceField.removeAttribute('aria-invalid');
      serviceError.textContent = '';
      serviceError.hidden = true;
    });

    quickQuote.addEventListener('submit', (event) => {
      event.preventDefault();
      if (submitted) return;

      const invalidName = validateName();
      const invalidService = !serviceField.value;
      serviceField.setAttribute('aria-invalid', String(invalidService));
      serviceError.textContent = invalidService ? serviceField.dataset.error : '';
      serviceError.hidden = !invalidService;

      if (invalidName || invalidService) {
        (invalidName ? nameField : serviceField).focus();
        return;
      }

      const urgency = quickQuote.elements.urgency.value;
      const service = serviceField.selectedOptions[0].textContent.trim();
      const message = `${quickQuote.dataset.messageGreeting} ${nameField.value.trim()}. ${quickQuote.dataset.messageQuote} ${service} (${urgency}).`;
      const fallback = quickQuote.querySelector('[data-quote-fallback]');
      const link = quickQuote.querySelector('[data-quote-link]');
      if (!quickQuote.dataset.wa || quickQuote.dataset.wa === 'null') {
        fallback.textContent = root.lang === 'ar'
          ? 'قناة واتساب بانتظار تأكيد المالك. يرجى الاتصال أو استخدام البريد الإلكتروني.'
          : 'WhatsApp is awaiting owner confirmation. Please call or use the reported email.';
        link.removeAttribute('href');
        link.textContent = '';
        result.hidden = false;
        return;
      }
      const url = `https://wa.me/${quickQuote.dataset.wa}?text=${encodeURIComponent(message)}`;
      fallback.textContent = quickQuote.dataset.fallbackLabel;
      link.href = url;
      link.textContent = quickQuote.dataset.fallbackOpen;
      result.hidden = false;
      submitted = true;
      submitButton.disabled = true;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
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

  /* -------------------------------------------------------------- gallery */
  const galleryToggle = document.querySelector('[data-gallery-toggle]');

  if (galleryToggle) {
    const gallery = document.getElementById(galleryToggle.getAttribute('aria-controls'));
    const hiddenPosts = [...gallery.querySelectorAll('.instagram-post[hidden]')];

    galleryToggle.addEventListener('click', () => {
      const expanded = galleryToggle.getAttribute('aria-expanded') === 'true';
      hiddenPosts.forEach((post) => {
        post.hidden = expanded;
      });
      galleryToggle.setAttribute('aria-expanded', String(!expanded));
      galleryToggle.textContent = expanded
        ? galleryToggle.dataset.moreLabel
        : galleryToggle.dataset.lessLabel;
    });
  }

  const postDialog = document.querySelector('.instagram-dialog');

  if (postDialog) {
    const image = postDialog.querySelector('.instagram-dialog-image');
    const count = postDialog.querySelector('.instagram-dialog-count');
    let returnFocus = null;

    document.addEventListener('click', (event) => {
      const post = event.target.closest('[data-post-open]');
      if (!post) return;

      returnFocus = post;
      image.src = post.dataset.src;
      image.alt = post.dataset.alt;
      count.textContent = `${post.dataset.index} / ${document.querySelectorAll('[data-post-open]').length}`;
      postDialog.showModal();
    });

    postDialog.addEventListener('click', (event) => {
      if (event.target === postDialog) postDialog.close();
    });

    postDialog.addEventListener('close', () => returnFocus?.focus());
  }

  /* ------------------------------------------------------------ open status */
  const pills = document.querySelectorAll('[data-open-status]');
  pills.forEach((pill) => {
    pill.textContent = root.lang === 'ar' ? 'ساعات العمل بانتظار التأكيد' : 'Opening hours pending confirmation';
    pill.classList.remove('is-checking');
    pill.classList.add('is-closed');
  });
  /* ------------------------------------------------------------ copy address */
  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const text = button.dataset.copy;
      const label = button.querySelector('span');
      const original = label?.textContent || '';
      let copied = false;

      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        if (typeof document.execCommand === 'function') {
          const helper = document.createElement('textarea');
          helper.value = text;
          helper.setAttribute('readonly', '');
          helper.style.position = 'fixed';
          helper.style.opacity = '0';
          try {
            document.body.appendChild(helper);
            helper.select();
            copied = document.execCommand('copy');
          } catch {
            copied = false;
          } finally {
            helper.remove();
          }
        }
      }

      if (label) {
        label.textContent = copied ? button.dataset.copied : button.dataset.copyError;
      }
      button.classList.toggle('is-copied', copied);
      button.classList.toggle('is-copy-error', !copied);
      window.setTimeout(() => {
        if (label) label.textContent = original;
        button.classList.remove('is-copied', 'is-copy-error');
      }, 3_000);
    });
  });

  /* ------------------------------------------------------- document checklist */
  const checklist = document.getElementById('checklist-form');

  if (checklist) {
    const service = checklist.elements.service;
    const groups = Array.from(checklist.querySelectorAll('[data-checklist-service]'));
    const counter = checklist.closest('.checklist-band').querySelector('[data-count]');
    const hint = checklist.querySelector('[data-hint]');
    const copyButton = checklist.querySelector('[data-checklist-copy]');
    const copyToast = checklist.querySelector('[data-copy-toast]');
    let copyToastTimer = 0;

    const activeGroup = () =>
      groups.find((group) => group.dataset.checklistService === service.value);

    const sync = () => {
      const group = activeGroup();
      const checked = group
        ? Array.from(group.querySelectorAll('input[name="doc"]:checked')).length
        : 0;
      if (counter) counter.textContent = String(checked);
    };

    const setActiveGroup = () => {
      groups.forEach((group) => {
        group.hidden = group.dataset.checklistService !== service.value;
      });
      if (hint) hint.hidden = true;
      if (copyToast) copyToast.hidden = true;
      sync();
    };

    service.addEventListener('change', () => {
      groups.forEach((group) => {
        group.querySelectorAll('input[name="doc"]').forEach((box) => {
          box.checked = false;
        });
      });
      setActiveGroup();
    });

    groups.forEach((group) => {
      group.querySelectorAll('input[name="doc"]').forEach((box) => {
        box.addEventListener('change', sync);
      });
    });

    checklist.addEventListener('reset', () => {
      if (hint) hint.hidden = true;
      if (copyToast) copyToast.hidden = true;
      window.setTimeout(setActiveGroup, 0);
    });

    const selectedDocuments = () => {
      const group = activeGroup();

      if (!group) {
        if (hint) {
          hint.textContent = checklist.dataset.hintService;
          hint.hidden = false;
        }
        service.focus();
        return null;
      }

      const picked = Array.from(
        group.querySelectorAll('input[name="doc"]:checked'),
      ).map((box) => box.value);

      if (!picked.length) {
        if (hint) {
          hint.textContent = checklist.dataset.hintDocs;
          hint.hidden = false;
        }
        group.querySelector('input[name="doc"]')?.focus();
        return null;
      }

      if (hint) hint.hidden = true;
      return {
        group,
        message: [
        `${checklist.dataset.msgTitle} ${service.selectedOptions[0].textContent.trim()}`,
        '',
        `${checklist.dataset.docsLabel}:`,
        '',
        ...picked.map((item) => `• ${item}`),
        '',
        checklist.dataset.msgTail,
        ].join('\n'),
      };
    };

    const writeClipboard = async (text) => {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch (error) {
        if (typeof document.execCommand !== 'function') throw error;
      }

      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      const copied = document.execCommand('copy');
      helper.remove();
      if (!copied) throw new Error('Clipboard copy was rejected.');
    };

    copyButton?.addEventListener('click', async () => {
      const selected = selectedDocuments();
      if (!selected || !copyToast) return;

      try {
        await writeClipboard(selected.message);
        copyToast.textContent = checklist.dataset.copySuccess;
      } catch (error) {
        copyToast.textContent = checklist.dataset.copyError;
      }
      copyToast.hidden = false;
      window.clearTimeout(copyToastTimer);
      copyToastTimer = window.setTimeout(() => {
        copyToast.hidden = true;
      }, 3_000);
    });

    checklist.addEventListener('submit', (event) => {
      event.preventDefault();
      const selected = selectedDocuments();
      if (!selected) return;
      if (!checklist.dataset.wa || checklist.dataset.wa === 'null') {
        if (copyToast) {
          copyToast.textContent = root.lang === 'ar'
            ? 'قناة التواصل بانتظار تأكيد المالك.'
            : 'Contact channel is awaiting owner confirmation.';
          copyToast.hidden = false;
        }
        return;
      }

      window.open(
        `https://wa.me/${checklist.dataset.wa}?text=${encodeURIComponent(selected.message)}`,
        '_blank',
        'noopener',
      );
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
      launcher.setAttribute('aria-label', open ? copy.close : copy.launcher);
      launcher.title = open ? copy.close : copy.launcher;
      if (open) {
        if (!window.matchMedia('(max-width: 960px), (pointer: coarse)').matches) {
          input.focus({ preventScroll: true });
        }
      } else {
        launcher.focus({ preventScroll: true });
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
        addMessage('assistant', payload.reply);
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
      '.quote-form',
      '.detail-block',
      '.aside-card',
      '.checklist-group',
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
