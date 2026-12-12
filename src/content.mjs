// ---------------------------------------------------------------------------
// Noor Al Majaz Typing Center — site content (English + Arabic)
// Edit text here; build.mjs regenerates every page.
// Anything marked CONFIRM in README.md should be checked with the owner.
// ---------------------------------------------------------------------------

import { business } from './business.mjs';

export const site = Object.freeze({
  name: business.name,
  nameAr: business.arabicName,
  domain: business.domain,
  googleVerification: null,
});

// ---------------------------------------------------------------------------

const en = {
  locale: 'en_AE',
  dir: 'ltr',
  htmlLang: 'en',
  switchLabel: 'العربية',
  brandLine: 'Documents Clearing & Typing · Al Qasimiah, Sharjah',

  nav: {
    home: 'Home',
    services: 'Services',
    visa: 'Visa & Emirates ID',
    business: 'Business setup',
    businessPro: 'Business PRO',
    how: 'How it works',
    attestation: 'Attestation',
    'Al Qasimiah': 'Al Qasimiah centre',
    visit: 'Contact',
    about: 'About',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Close',
  },

  ui: {
    call: 'Call',
    callNow: 'Contact details are not confirmed',
    whatsapp: 'Contact channel',
    whatsappQuote: 'Request an enquiry',
    sendWhatsApp: 'Prepare enquiry',
    directions: 'Get directions',
    openMaps: 'Open in Google Maps',
    readMore: 'Read more',
    allServices: 'All services',
    talkToUs: 'Contact information',
    backHome: 'Back to home',
    skip: 'Skip to content',
    hours: 'Opening hours',
    address: 'Address',
    phone: 'Phone',
    email: 'Email',
    licence: 'Trade licence',
    openNow: 'Open Now',
    closedNow: 'Opening hours pending confirmation',
    closesAt: 'Closes',
    copyAddress: 'Copy address',
    copied: 'Address copied',
    copyAddressError: 'Could not copy the address. Please copy it manually.',
    askAbout: 'Ask about this',
    chatOnWhatsApp: 'Contact the centre',
    checkedCount: 'selected',
    pricingLabel: 'Availability unconfirmed',
    pricingDisclaimer:
      'These are topics to verify, not a confirmed service list. Scope, fees and timing have not been confirmed.',
    serviceSearch: 'Find a service',
    serviceSearchHint: 'Search by service, authority or document',
    servicesCount: 'services',
    noServicesFound: 'No matching topic found.',
    faqLede:
      'Information here is general; verify current requirements with the relevant authority.',
    faqMessage: 'Hello Noor Al Majaz, I have a question about my documents.',
    faqEyebrow: 'Questions',
    formNote: 'This preview does not submit enquiries to the business.',
  },

  trust: {
    licensed: 'Status pending owner confirmation',
    licenceShort: 'Licence status',
    serviceCount: '6',
    servicesLabel: 'Service categories',
    bilingual: 'Arabic & English',
    languageShort: 'Languages',
    location: 'Al Nad, Al Qasimiah',
    districtShort: 'District',
    metroShort: 'Location pending confirmation',
    metroValue: 'Pending confirmation',
  },

  authorities: {
    title: 'Authorities we file with',
    note: 'Typed, submitted and followed up through the channel each body recognises.',
    items: [
      { code: 'GDRFA', name: 'Residency & entry permits', icon: 'passport' },
      { code: 'ICP', name: 'Emirates ID', icon: 'id' },
      { code: 'MOHRE', name: 'Labour & work permits', icon: 'briefcase' },
      { code: 'DET', name: 'Trade licences', icon: 'building' },
      { code: 'MOFA', name: 'Attestation', icon: 'stamp' },
      { code: 'DHA', name: 'Medical typing', icon: 'medical' },
      { code: 'EJARI', name: 'Tenancy registration', icon: 'folder' },
      { code: 'COURTS', name: 'Notary & power of attorney', icon: 'scale' },
    ],
  },

  quickQuote: {
    title: 'Get a Quick Quote',
    name: 'Your name',
    namePlaceholder: 'Enter your name',
    nameError: 'Enter at least 2 characters for your name.',
    service: 'Service needed',
    servicePlaceholder: 'Choose a service',
    serviceError: 'Choose a service.',
    services: [
      { value: 'visa', label: 'Visa / Residency' },
      { value: 'emirates-id', label: 'Emirates ID' },
      { value: 'labour', label: 'Labour / MOHRE' },
      { value: 'trade', label: 'Trade License / Ejari' },
      { value: 'attestation', label: 'Attestation / MOFA' },
      { value: 'other', label: 'Other PRO' },
    ],
    urgency: 'Urgency',
    standard: 'Standard',
    note: 'Urgent requests depend on the service and availability. We will confirm timing before starting.',
    submit: 'Prepare enquiry',
    express: 'Urgent / time-sensitive',
    messageGreeting: 'Hello Noor Al Majaz, my name is',
    messageQuote: 'I need a quote for',
    fallback: 'A direct contact channel is awaiting owner confirmation.',
    fallbackOpen: 'Use contact page',
  },

  corporate: {
    eyebrow: 'For Sharjah businesses',
    title: 'Running a Business in Sharjah? Monthly PRO & Corporate Paperwork Packages',
    body: 'Keep routine government paperwork moving with one local point of contact and predictable monthly support.',
    items: [
      'Employee visas and renewals',
      'Labour quotas and MOHRE paperwork',
      'Trade licence renewals',
      'Ejari and tenancy follow-up',
    ],
    cta: 'Inquire for Corporate Rates',
    message: 'Hello Noor Al Majaz, I would like to inquire about monthly PRO and corporate paperwork packages.',
  },

  governmentHub: {
    eyebrow: 'Official portals',
    title: 'UAE Government Status & Service Links',
    note: 'Use official portals to check your application or status:',
    items: {
      icp: { name: 'ICP Smart Services', detail: 'Emirates ID & visa validity' },
      gdrfa: { name: 'GDRFA Sharjah', detail: 'Entry permit & residency status' },
      mohre: { name: 'MOHRE', detail: 'Labour card & offer letter checks' },
    },
    help: 'Need help clearing a fine or typing an application?',
    helpCta: 'Message us on WhatsApp',
    helpMessage: 'Hello Noor Al Majaz, I need help checking a fine or typing an application.',
  },

  assistant: {
    launcher: 'Ask the Noor Al Majaz AI assistant',
    title: 'Noor Al Majaz AI assistant',
    subtitle: 'General UAE paperwork guidance · English and Arabic',
    assistantName: 'Noor Al Majaz AI',
    you: 'You',
    close: 'Close assistant',
    conversation: 'Assistant conversation',
    privacy:
      'General information only; this is not an official service and cannot contact Noor Al Majaz staff. Do not enter names, passport or Emirates ID numbers, OTPs, payment details or document contents. Messages are sent to Google Gemini to generate replies.',
    intro: 'Ask a general UAE paperwork question or start with one of these:',
    startersLabel: 'Sample questions',
    starters: [
      'What documents are commonly needed to renew a UAE residence visa?',
      'How can I check an Emirates ID application status?',
      'What should I confirm before document attestation?',
    ],
    inputLabel: 'Your question',
    placeholder: 'Ask about common UAE paperwork requirements',
    send: 'Send',
    thinking: 'Noor Al Majaz AI is preparing a reply…',
    error: 'The AI assistant is temporarily unavailable. No message was sent to the centre. Please try again later.',
    handoffText: 'Continue outside this website to contact the typing centre.',
    whatsappAction: 'Chat on WhatsApp',
    whatsappUnavailable: 'WhatsApp unavailable',
    whatsappUnavailableText:
      'A verified WhatsApp number has not been configured. The assistant cannot initiate a handoff yet.',
    continueAction: 'Continue asking AI',
    askAnotherAction: 'Ask another question',
  },

  home: {
    title: 'Noor Al Majaz Typing Center | General Paperwork Information',
    description:
      'General information about UAE paperwork and document preparation. Business services, contact channels and visitor details have not been confirmed.',
    eyebrow: 'General UAE paperwork information',
    h1: 'Understand the paperwork<br>before you proceed.',
    lede:
      'This informational preview covers common UAE paperwork topics. Current business services, approved contact channels and visitor location are not confirmed.',
    ctaPrimary: 'Ask a general question',
    ctaSecondary: 'Browse topics',
    noticeLabel: 'Before you proceed',
    noticeTitle: 'Confirm the details that matter',
    noticeBody:
      'Check current requirements with the relevant authority. The topics on this site are not a confirmed service list or a definitive document checklist.',
    noticeItems: [
      'Whether the service is currently available',
      'The official requirements for your case',
      'Fees, timing and the approved contact process',
    ],

    servicesTitle: 'Paperwork topics to confirm',
    servicesLede:
      'These are topics to verify, not a confirmed list of services. Availability and scope require direct owner confirmation.',
    servicesCta: 'Review topics and limitations',

    stepsTitle: 'How it works',
    stepsLede: 'A careful way to check requirements without assuming what the centre can provide.',
    steps: [
      {
        title: 'Describe the topic',
        body:
          'Start with a general description only. Do not share names, identity numbers, OTPs, payment details or document images on this website.',
      },
      {
        title: 'Check current requirements',
        body:
          'Requirements depend on your circumstances and the relevant authority. Treat this site as general information, not an official checklist.',
      },
      {
        title: 'Confirm before acting',
        body:
          'Before travelling or paying, confirm availability, total fees, timing and visitor details through a contact channel approved by the business owner.',
      },
    ],

    whyTitle: 'What to verify before proceeding',
    whyLede:
      'Use these checks for any document-preparation provider; no outcome or service guarantee is implied.',
    why: [
      {
        title: 'Service availability',
        body:
          'Confirm the exact task is within the provider’s current scope before sharing documents or making a visit.',
      },
      {
        title: 'Official requirements',
        body:
          'Check the latest eligibility and document requirements with the authority responsible for your application.',
      },
      {
        title: 'Fees and timing',
        body:
          'Ask for the full cost and an estimate before proceeding; approval decisions and processing times are outside a typing centre’s control.',
      },
    ],

    faqTitle: 'Common questions',
    faq: [
      {
        q: 'Are the topics on this site confirmed services?',
        a: 'No. They are general topics only. Current service availability and scope have not been confirmed by the business owner.',
      },
      {
        q: 'Can I submit an enquiry through this website?',
        a: 'No. This preview does not send enquiries to the business. The AI assistant provides general information only and cannot contact staff.',
      },
      {
        q: 'Where can I find the current document requirements?',
        a: 'Check the relevant official authority for current requirements. The information on this site is not a definitive checklist.',
      },
      {
        q: 'Can the site provide directions or opening hours?',
        a: 'No verified visitor address, map pin or opening schedule is available in this preview. Do not travel based on this site.',
      },
      {
        q: 'Is Noor Al Majaz a government authority?',
        a: 'No government affiliation is claimed. Application decisions are made by the relevant authority.',
      },
    ],
    ctaTitle: 'Looking for business contact details?',
    ctaBody:
      'No owner-approved contact channel is published in this preview. Do not enter personal information here.',
    ctaNote: '',
  },

  services: {
    title: 'Paperwork Topics | Noor Al Majaz Typing Center',
    description:
      'General paperwork topics associated with Noor Al Majaz. Current service availability, scope, contact channels and visitor details are not confirmed.',
    eyebrow: 'Topics to confirm',
    h1: 'Paperwork topics,<br>not a confirmed service list.',
    lede:
      'The public profile mentions visa-related services. Other topics below are unverified. No specific service, document checklist or submission channel is confirmed.',
    items: [
      { id: 'visa', icon: 'passport', title: 'Visa-related paperwork', tag: 'Mentioned on a public profile; current scope unconfirmed', body: 'A public profile mentions visa-related services. Current availability, eligibility, exact scope and access to government channels have not been independently confirmed.', list: ['Confirm current availability with the owner', 'Check requirements with the relevant authority', 'Confirm fees and process before proceeding'], bring: 'This website does not accept documents. Do not share passport numbers, Emirates ID numbers, OTPs or document images here.', link: { label: 'View contact status', href: 'contact' } },
      { id: 'general', icon: 'folder', title: 'General typing and document preparation', tag: 'Not confirmed', body: 'The exact document types and preparation services currently available have not been verified.', list: ['Confirm the exact task', 'Check the official requirements', 'Confirm the process before visiting'], bring: 'No document intake or enquiry submission is available through this website.', link: { label: 'View contact status', href: 'contact' } },
      { id: 'families', icon: 'chat', title: 'Other paperwork topics', tag: 'Not confirmed', body: 'No additional service categories have been independently confirmed. This topic is provided only as a prompt to check current scope.', list: ['Ask whether the task is supported', 'Confirm current requirements', 'Do not assume an outcome or timeframe'], bring: 'Use only a contact channel confirmed by the business owner; none is published in this preview.', link: { label: 'View contact status', href: 'contact' } }
    ],
    checklistTitle: 'One checklist, one trip',
    checklistBody:
      'The most common reason a Al Qasimiah application bounces is a missing page, not a wrong form. Message us before you come in and we will confirm exactly what to bring for your case.',
    checklist: {
      title: 'Check Required Documents Before You Visit',
      lede:
        'Choose a service to see a practical starting list. Requirements vary by case and authority, so we will confirm the exact documents before you visit.',
      serviceLabel: 'Select a service',
      servicePlaceholder: 'Choose a UAE typing service',
      serviceLegend: 'Common documents for this service',
      docsLabel: 'Documents I have',
      copyCta: 'Copy Checklist',
      whatsappCta: 'Prepare Checklist Enquiry',
      copied: 'Checklist copied!',
      copyError: 'Could not copy the checklist. Please select and copy it manually.',
      cta: 'Prepare Checklist Enquiry',
      clear: 'Clear all',
      chooseService: 'Choose a service first.',
      chooseDocument: 'Select at least one document you already have.',
      countLabel: 'documents selected',
      messageTitle: 'Hello Noor Al Majaz, I am preparing documents for:',
      messageTail: 'Please confirm what else is required for my case.',
      services: [
        {
          value: 'family-visa',
          name: 'New Family / Dependent Visa',
          items: [
            'Applicant passport copy',
            'Sponsor passport and residence visa copy',
            'Sponsor Emirates ID copy',
            'Attested marriage or birth certificate, as applicable',
            'Ejari or tenancy contract',
            'Salary certificate or labour contract',
            'Recent white-background photo',
          ],
        },
        {
          value: 'residence-renewal',
          name: 'Residence Visa Renewal',
          items: [
            'Applicant passport copy',
            'Current residence visa copy',
            'Emirates ID copy (front and back)',
            'Sponsor passport and visa copy',
            'Recent white-background photo',
            'Medical fitness result, if required',
          ],
        },
        {
          value: 'emirates-id',
          name: 'Emirates ID Renewal / Replacement',
          items: [
            'Passport copy',
            'Residence visa copy',
            'Current Emirates ID, if available',
            'Recent white-background photo',
            'Police report for a lost card, if applicable',
            'Parent or guardian Emirates ID for a child, if applicable',
          ],
        },
        {
          value: 'trade-license',
          name: 'New Trade License / Company Setup',
          items: [
            'Passport copies for owners and partners',
            'Emirates ID and visa copies, if available',
            'Proposed trade names and business activities',
            'Ejari or tenancy details, if already arranged',
            'MOA or shareholder details, if applicable',
          ],
        },
        {
          value: 'attestation',
          name: 'MOFA & Embassy Document Attestation',
          items: [
            'Original document',
            'Passport or Emirates ID copy',
            'Previous attestation stamps, if any',
            'Arabic or English translation, if required',
            'Destination country and intended use',
          ],
        },
        {
          value: 'mohre',
          name: 'Labour Contract / Work Permit (MOHRE)',
          items: [
            'Passport copy',
            'Emirates ID and residence visa copy',
            'Signed job offer or labour contract',
            'Employer trade licence and establishment details',
            'Recent white-background photo',
          ],
        },
      ],
    },
    faqTitle: 'About these topics',
    faq: [
      {
        q: 'Are these confirmed services?',
        a: 'No. The public profile mentions visa-related services; current availability and scope still require owner confirmation. Other categories are unverified.',
      },
      {
        q: 'Does the centre submit applications through government channels?',
        a: 'No submission capability or named government channel has been verified. This website does not submit applications.',
      },
      {
        q: 'Where should I check document requirements?',
        a: 'Use the current guidance from the authority responsible for your application. This site does not provide a definitive checklist.',
      },
      {
        q: 'Can I send a document for review?',
        a: 'No. The website has no document intake or enquiry submission workflow. Do not enter personal or sensitive information in the AI assistant.',
      },
    ],
  },

  visa: {
    title: 'Visa & Emirates ID Typing in Al Qasimiah, Sharjah | Noor Al Majaz',
    description:
      'Visa renewal, cancellation, family sponsorship and Emirates ID typing in Al Qasimiah, Sharjah. GDRFA/Amer and ICP forms prepared in Arabic and English, with biometrics guidance.',
    eyebrow: 'Visa & Emirates ID',
    h1: 'Visas and Emirates ID,<br>typed without the runaround.',
    lede:
      'Residency paperwork punishes small mistakes — a name that does not match the passport, an expired entry permit, a missing sponsor page. Noor Al Majaz prepares visa and Emirates ID applications against the authority’s own format and submits them through the right channel.',
    blocks: [
      {
        title: 'Visa typing (GDRFA / Amer)',
        body:
          'New residence visas, renewals, cancellations, status change and family sponsorship. We confirm which channel your case belongs to before typing, so you are not sent to a counter that cannot help.',
        list: [
          'New residence visa applications and entry permits',
          'Visa renewal, cancellation and status change',
          'Spouse, child and parent sponsorship',
          'Guidance on the 1-year extension for widows and divorced women',
          'Overstay and fine queries, with the current fee position',
        ],
      },
      {
        title: 'Emirates ID typing (ICP)',
        body:
          'New, renewal, replacement and lost-card applications, plus data corrections. Where biometrics are needed, we tell you what to expect at the ICP centre rather than letting you find out at the door.',
        list: [
          'New Emirates ID applications',
          'Renewal and replacement',
          'Lost, damaged or stolen card replacement — police report first',
          'Data correction and status updates',
        ],
      },
    ],
    bringTitle: 'What to bring',
    bring: [
      'Passport copy — the photo page and the visa page',
      'Current visa, entry permit or cancellation paper',
      'Sponsor’s passport, visa and Emirates ID copies',
      'Existing Emirates ID, if you are renewing',
      'Recent photograph, where the application asks for one',
      'Police report, for a lost or stolen card',
    ],
    note:
      'Send photos of the documents on WhatsApp first. We will check them and tell you if anything is missing before you travel to the office.',
    faq: [
      {
        q: 'Can you handle a visa cancellation and a new visa in the same week?',
        a: 'Usually yes, if the cancellation is completed first and the new sponsor’s documents are ready. The order matters more than the speed, and we will tell you which step blocks which.',
      },
      {
        q: 'My name is spelled differently on my passport and my Emirates ID. Can this be fixed?',
        a: 'Yes — this is a data correction rather than a new application. Bring the passport and the existing card; the spelling is corrected to match the passport exactly.',
      },
      {
        q: 'Do I have to come to Al Qasimiah in person?',
        a: 'For typing and submission, usually not — WhatsApp is enough for most cases. Originals are needed where the authority requires them, such as notarisation or biometrics.',
      },
    ],
  },

  business: {
    title: 'Trade Licence & Business Setup in Sharjah | Noor Al Majaz Clearing',
    description:
      'New trade licence, renewal, amendment and Ejari support in Sharjah. Starter licences, activity selection, bank account opening guidance — licensed DET typing centre in Al Qasimiah.',
    eyebrow: 'Business setup',
    h1: 'From a trade name<br>to an operating company.',
    lede:
      'Setting up in Sharjah is a sequence, not a single form: name, activity, legal structure, tenancy, licence, then visas and banking. Noor Al Majaz works through that sequence with you, and types each stage to DET’s format.',
    blocks: [
      {
        title: 'Starting out',
        body:
          'A starter licence with a sensible activity mix is usually the cheapest way to become legal and start invoicing. We will tell you what a licence does and does not give you — including the difference between a licence and a residence visa.',
        list: [
          'Trade name search and reservation',
          'Activity selection — up to 10 activities on starter packages',
          'Mainland or free zone guidance for your business type',
          'Initial approval and licence issuance',
          'Ejari and tenancy contract registration',
        ],
      },
      {
        title: 'Once you are running',
        body:
          'Renewals, amendments, shareholder changes and the documents banks ask for. If you are outside the UAE, most of this can be handled remotely with a power of attorney.',
        list: [
          'Trade licence renewal and amendment',
          'Activity and shareholder changes',
          'MOA amendments and notarisation',
          'Power of attorney for owners abroad',
          'Corporate bank account opening support',
        ],
      },
    ],
    note:
      'Government fees change and depend on activity and jurisdiction. We quote the typing and service fee first, and list government fees separately at cost before anything is paid.',
    faq: [
      {
        q: 'How much does a trade licence cost?',
        a: 'It depends on the activity, the jurisdiction and whether you need a physical office. Ask for a written breakdown: licence fee, typing fee and government charges should be separate lines, and you should see them before you commit.',
      },
      {
        q: 'Can I run the company without living in the UAE?',
        a: 'Often yes, with the right structure and a power of attorney for local filings. Residence visas and banking have their own requirements, which we will walk through before you choose a package.',
      },
    ],
  },

  attestation: {
    title: 'MOFA & Embassy Attestation in Sharjah | Noor Al Majaz Clearing',
    description:
      'Degree, marriage, birth and commercial document attestation in Sharjah — embassy, MOFA and certified copy support, with realistic timelines for the full chain.',
    eyebrow: 'Attestation',
    h1: 'Documents that travel<br>between countries.',
    lede:
      'Attestation is a chain, and skipping a link means starting again. Noor Al Majaz maps the chain for your document and destination, then moves it through the embassy and MOFA legs.',
    blocks: [
      {
        title: 'What we attest',
        body:
          'Educational, personal and commercial documents, for use in the UAE or abroad. The route differs by country, so the destination matters as much as the document.',
        list: [
          'Degrees, diplomas, marksheets and school certificates',
          'Marriage, birth and police clearance certificates',
          'Powers of attorney, MOA, invoices and agreements',
          'Commercial documents for company registration abroad',
          'Certified true copies',
        ],
      },
      {
        title: 'How the chain works',
        body:
          'Most documents need the issuing country’s foreign ministry, then the UAE embassy there, then MOFA in the UAE. Some countries add a translation or notary step. We tell you the sequence and which stamps you already have before quoting.',
        list: [
          'Check which stamps your document already carries',
          'Translation where the receiving body requires Arabic',
          'Embassy attestation in the issuing country',
          'MOFA attestation in the UAE',
          'Delivery of the attested original',
        ],
      },
    ],
    note:
      'Timelines depend on embassy queues, not on us. We give a realistic range and update you when the document moves, rather than repeating an optimistic date.',
    faq: [
      {
        q: 'Can you attest a document that was issued in another country?',
        a: 'Yes, but the chain starts there. The document normally needs its own foreign ministry and the UAE embassy in that country before MOFA in the UAE will stamp it. Send a photo of the document and we will confirm what is missing.',
      },
      {
        q: 'How long does attestation take?',
        a: 'A UAE-issued document can move in a few working days. A foreign degree often takes two to four weeks depending on the embassy. We quote a range after seeing the document, not before.',
      },
    ],
  },

  'Al Qasimiah': {
    title: 'Typing Centre in Al Nad, Al Qasimiah | Noor Al Majaz Clearing',
    description:
      'Typing centre near Location pending confirmation, Al Qasimiah. Visa, Emirates ID, labour, trade licence and attestation typing in Arabic and English. Walk in or send documents on WhatsApp.',
    eyebrow: 'Al Qasimiah centre',
    h1: 'A typing centre you can<br>actually walk into.',
    lede:
      'Noor Al Majaz sits on the reported Al Nad area in Al Nad, a few minutes from Location pending confirmation. If you live or work in Al Qasimiah, send the document first so we can confirm the service steps and expected timing before you visit.',
    points: [
      {
        title: 'Three minutes from Location pending confirmation',
        body:
          'The reported location is in Al Nad/Al Qasimiah near the Al Qubaisi Building. The exact shop/unit and access directions require owner confirmation.',
      },
      {
        title: 'Walk in without an appointment',
        body:
          'Opening hours are awaiting owner confirmation. Timing depends on the confirmed service and relevant authority.',
      },
      {
        title: 'Serving Al Qasimiah and the border',
        body:
          'Al Nad / Al Qasimia and nearby Sharjah areas, subject to confirmed service availability.',
      },
    ],
    areasTitle: 'Areas we regularly serve',
    areas: [
      'Al Nad / Al Qasimia, subject to confirmed service availability',
      'Other Sharjah areas, subject to confirmation',
    ],
    localTitle: 'Why people in Al Qasimiah use a typing centre',
    localBody:
      'Customers should confirm the exact service, documents and authority requirements before proceeding. This website does not claim to control application outcomes or government approval.',
    localList: [
      'English and Arabic enquiry support, subject to availability',
      'A direct route to ask the centre',
      'Fees and government charges confirmed separately before work begins',
      'The exact premises and public contact channels awaiting owner confirmation',
    ],
    faq: [
      {
        q: 'Where exactly is the office?',
        a: 'The exact address, shop/unit and map pin are pending owner confirmation. The reported area is Al Nad / Al Qasimiah, Sharjah.',
      },
      {
        q: 'Do you have parking?',
        a: 'There is street parking around the reported Al Nad area and paid parking near the building. Most clients come by metro, which is why the location matters more than the parking.',
      },
      {
        q: 'Can I send documents from Sharjah or another emirate?',
        a: 'Yes for typing and many submissions. Originals are only needed for transactions that require them, such as notarisation or biometrics, and we will say so before you travel.',
      },
    ],
  },

  about: {
    title: 'About Noor Al Majaz | Informational Preview',
    description:
      'An informational preview for Noor Al Majaz. Business history, services, legal status, visitor location and contact details have not been independently confirmed.',
    eyebrow: 'About',
    h1: 'About this<br>website preview.',
    lede:
      'This site shares general UAE paperwork information. It does not represent a government authority or confirm the business’s current services, premises or operating status.',
    storyTitle: 'What this preview can tell you',
    story: [
      'The name Noor Al Majaz Typing Center is associated with a public business profile. The profile mentions visa-related services, but that does not confirm current availability, service scope, licensing, government access or the owner’s approval of this website.',
    ],
    values: [
      {
        title: 'Check the source',
        body:
          'Use current guidance from the authority responsible for your application; this website is not an official source.',
      },
      {
        title: 'Confirm the full cost',
        body:
          'Ask the provider for all service and government charges before deciding to proceed.',
      },
      {
        title: 'Protect personal information',
        body:
          'Do not send identity numbers, OTPs, payment details or document images through this preview.',
      },
    ],
  },

  contact: {
    title: 'Contact Information | Noor Al Majaz',
    description:
      'No owner-approved phone, email, messaging channel, visitor address or opening schedule is available in this preview.',
    eyebrow: 'Contact information',
    h1: 'Check contact details<br>before you travel.',
    lede:
      'This preview does not publish an owner-approved phone number, email, messaging channel or verified visitor location. It does not accept or forward enquiries.',
    directTitle: 'Direct enquiries',
    directBody:
      'No public contact channel has been confirmed for this preview. Do not rely on third-party or unverified listings for phone numbers, email addresses, directions or opening hours.',
    locationTitle: 'Before visiting',
    locationBody:
      'No verified visitor address, map pin or opening schedule is available. Do not travel based on this website.',
    assistantTitle: 'General questions',
    assistantBody:
      'The AI assistant can provide general UAE paperwork information when available. It cannot contact Noor Al Majaz staff or confirm service availability.',
    assistantButton: 'Ask a general question',
    servicesLink: 'Review paperwork topics',
  },

  footer: {
    blurb:
      'General UAE paperwork information. Business services and visitor details are not confirmed in this preview.',
    servicesTitle: 'Services',
    companyTitle: 'Company',
    contactTitle: 'Contact',
    legal: 'Informational preview · not a government website',
    disclaimer:
      'This website is an informational preview, not a government website or application-submission service. Business details and service availability have not been confirmed. Application decisions rest with the relevant authority.',
    rights: 'All rights reserved.',
  },

  notFound: {
    title: 'Page not found | Noor Al Majaz Typing Center',
    h1: 'This page has moved.',
    body:
      'The link you followed does not exist. Return home or browse the general paperwork topics.',
  },
};

// ---------------------------------------------------------------------------
// Arabic
// ---------------------------------------------------------------------------

const ar = {
  locale: 'ar_AE',
  dir: 'rtl',
  htmlLang: 'ar',
  switchLabel: 'English',
  brandLine: 'الطباعة وتحضير المستندات · الشارقة',

  nav: {
    home: 'الرئيسية',
    services: 'الخدمات',
    visa: 'التأشيرات والهوية',
    business: 'تأسيس الأعمال',
    businessPro: 'خدمات الشركات PRO',
    how: 'كيف نعمل',
    attestation: 'التصديق',
    'Al Qasimiah': 'فرع الشارقة',
    visit: 'التواصل',
    about: 'من نحن',
    contact: 'اتصل بنا',
    menu: 'القائمة',
    close: 'إغلاق',
  },

  ui: {
    call: 'اتصال',
    callNow: 'تفاصيل الهاتف بانتظار التأكيد',
    whatsapp: 'قناة التواصل',
    whatsappQuote: 'جهّز الاستفسار',
    sendWhatsApp: 'جهّز الاستفسار',
    directions: 'الاتجاهات',
    openMaps: 'افتح في خرائط جوجل',
    readMore: 'اقرأ المزيد',
    allServices: 'جميع الخدمات',
    talkToUs: 'معلومات التواصل',
    backHome: 'العودة للرئيسية',
    skip: 'تجاوز إلى المحتوى',
    hours: 'ساعات العمل',
    address: 'العنوان',
    phone: 'الهاتف',
    email: 'البريد الإلكتروني',
    licence: 'الرخصة التجارية',
    openNow: 'الحالة بانتظار التأكيد',
    closedNow: 'ساعات العمل بانتظار تأكيد المالك',
    closesAt: 'يغلق',
    copyAddress: 'نسخ العنوان',
    copied: 'تم نسخ العنوان',
    copyAddressError: 'تعذر نسخ العنوان. يرجى نسخه يدوياً.',
    askAbout: 'اسأل عن هذه الخدمة',
    chatOnWhatsApp: 'تحدث مع المركز',
    checkedCount: 'محدد',
    pricingLabel: 'التوفر غير مؤكد',
    pricingDisclaimer:
      'هذه موضوعات للتحقق وليست قائمة خدمات مؤكدة. لم يتم تأكيد النطاق أو الرسوم أو المدة.',
    serviceSearch: 'ابحث عن خدمة',
    serviceSearchHint: 'ابحث بالخدمة أو الجهة أو المستند',
    servicesCount: 'خدمات',
    noServicesFound: 'لم يتم العثور على موضوع مطابق.',
    faqLede:
      'المعلومات هنا عامة؛ تحقق من المتطلبات الحالية لدى الجهة المختصة.',
    faqMessage: 'مرحباً نور المجاز، لدي سؤال عن مستنداتي.',
    faqEyebrow: 'أسئلة',
    formNote: 'لا يرسل هذا الموقع الاستفسارات إلى المركز.',
  },

  trust: {
    licensed: 'حالة الترخيص بانتظار التأكيد',
    licenceShort: 'الرخصة التجارية',
    serviceCount: '٦',
    servicesLabel: 'فئات الخدمات',
    bilingual: 'العربية والإنجليزية',
    languageShort: 'اللغات',
    location: 'النّاد، الشارقة',
    districtShort: 'المنطقة',
    metroShort: 'مترو النّاد',
    metroValue: '٣ دقائق',
  },

  authorities: {
    title: 'الجهات التي نتعامل معها',
    note: 'طباعة وتقديم ومتابعة عبر القناة التي تعتمدها كل جهة.',
    items: [
      { code: 'الإقامة', name: 'التأشيرات وتصاريح الدخول', icon: 'passport' },
      { code: 'الهوية', name: 'الهوية الإماراتية', icon: 'id' },
      { code: 'الموارد البشرية', name: 'العمل وتصاريحه', icon: 'briefcase' },
      { code: 'الاقتصاد', name: 'الرخص التجارية', icon: 'building' },
      { code: 'الخارجية', name: 'التصديق', icon: 'stamp' },
      { code: 'صحة الشارقة', name: 'الطباعة الطبية', icon: 'medical' },
      { code: 'إيجاري', name: 'تسجيل الإيجار', icon: 'folder' },
      { code: 'المحاكم', name: 'التوثيق والوكالات', icon: 'scale' },
    ],
  },

  quickQuote: {
    title: 'اطلب عرض سعر سريعاً',
    name: 'اسمك',
    namePlaceholder: 'أدخل اسمك',
    nameError: 'أدخل اسمك في حرفين على الأقل.',
    service: 'الخدمة المطلوبة',
    servicePlaceholder: 'اختر خدمة',
    serviceError: 'اختر الخدمة المطلوبة.',
    services: [
      { value: 'visa', label: 'تأشيرة / إقامة' },
      { value: 'emirates-id', label: 'الهوية الإماراتية' },
      { value: 'labour', label: 'العمل / وزارة الموارد البشرية' },
      { value: 'trade', label: 'رخصة تجارية / إيجاري' },
      { value: 'attestation', label: 'التصديق / وزارة الخارجية' },
      { value: 'other', label: 'خدمات علاقات حكومية أخرى' },
    ],
    urgency: 'مدى الاستعجال',
    standard: 'عادي',
    express: 'مستعجل / حساس للوقت',
    note: 'تعتمد الطلبات المستعجلة على نوع المعاملة والتوفر. نؤكد المدة قبل البدء.',
    submit: 'جهّز الاستفسار',
    messageGreeting: 'مرحباً مركز نور المجاز للطباعة، اسمي',
    messageQuote: 'أحتاج إلى عرض سعر لـ',
    fallback: 'قناة التواصل المباشر بانتظار تأكيد المالك.',
    fallbackOpen: 'اذهب إلى صفحة التواصل',
  },

  corporate: {
    eyebrow: 'للشركات في الشارقة',
    title: 'تدير شركة في الشارقة؟ باقات شهرية لعلاقات المتعاملين وأوراق الشركات',
    body: 'أنجز معاملات الشركة الحكومية بمتابعة شهرية واضحة ومن خلال نقطة تواصل محلية واحدة.',
    items: [
      'تأشيرات الموظفين وتجديدها',
      'حصص العمل ومعاملات وزارة الموارد البشرية',
      'تجديد الرخص التجارية',
      'متابعة إيجاري وعقود الإيجار',
    ],
    cta: 'استفسر عن أسعار الشركات',
    message: 'مرحباً نور المجاز، أود الاستفسار عن باقات العلاقات الحكومية وأوراق الشركات الشهرية.',
  },

  governmentHub: {
    eyebrow: 'بوابات رسمية',
    title: 'روابط الخدمات وحالة المعاملات الحكومية في الإمارات',
    note: 'استخدم البوابات الرسمية للتحقق من طلبك أو حالتك:',
    items: {
      icp: { name: 'الخدمات الذكية للهوية والجنسية (ICP)', detail: 'الهوية الإماراتية وصلاحية التأشيرة' },
      gdrfa: { name: 'الإدارة العامة للإقامة وشؤون الأجانب بالشارقة', detail: 'تصاريح الدخول وحالة الإقامة' },
      mohre: { name: 'وزارة الموارد البشرية والتوطين', detail: 'بطاقة العمل والتحقق من عرض العمل' },
    },
    help: 'تحتاج مساعدة في تسوية مخالفة أو طباعة طلب؟',
    helpCta: 'راسلنا على واتساب',
    helpMessage: 'مرحباً نور المجاز، أحتاج مساعدة في التحقق من مخالفة أو طباعة طلب.',
  },

  assistant: {
    launcher: 'اسأل مساعد نور المجاز الذكي',
    title: 'مساعد نور المجاز الذكي',
    subtitle: 'إرشادات عامة للمعاملات في الإمارات · العربية والإنجليزية',
    assistantName: 'مساعد نور المجاز الذكي',
    you: 'أنت',
    close: 'إغلاق المساعد',
    conversation: 'محادثة المساعد',
    privacy:
      'معلومات عامة فقط؛ هذا ليس مصدراً رسمياً ولا يتواصل مع موظفي نور المجاز. لا تُدخل أسماء أو أرقام جواز السفر أو الهوية أو رموز التحقق أو بيانات الدفع أو تفاصيل المستندات. تُرسل الرسائل إلى Google Gemini لإنشاء الردود.',
    intro: 'اسأل سؤالاً عاماً عن المعاملات في الإمارات أو اختر أحد الأسئلة:',
    startersLabel: 'أسئلة مقترحة',
    starters: [
      'ما المستندات المطلوبة عادةً لتجديد الإقامة في الإمارات؟',
      'كيف أتحقق من حالة طلب الهوية الإماراتية؟',
      'ما الذي ينبغي تأكيده قبل تصديق المستندات؟',
    ],
    inputLabel: 'سؤالك',
    placeholder: 'اسأل عن المتطلبات العامة للمعاملات في الإمارات',
    send: 'إرسال',
    thinking: 'مساعد نور المجاز يجهّز الرد…',
    error: 'مساعد الذكاء الاصطناعي غير متاح مؤقتاً. لم تُرسل أي رسالة إلى المركز. يرجى المحاولة لاحقاً.',
    handoffText: 'انتقل خارج هذا الموقع للتواصل مع مركز الطباعة.',
    whatsappAction: 'تواصل عبر واتساب',
    whatsappUnavailable: 'واتساب غير متاح',
    whatsappUnavailableText:
      'لم يتم إعداد رقم واتساب موثق. لا يستطيع المساعد بدء عملية التواصل تلقائياً.',
    continueAction: 'تابع السؤال للمساعد الذكي',
    askAnotherAction: 'اسأل سؤالاً آخر',
  },

  home: {
    title: 'مركز نور المجاز للطباعة | معلومات عامة عن المستندات',
    description:
      'معلومات عامة عن المعاملات والمستندات في الإمارات. لم يتم تأكيد خدمات المركز أو قنوات التواصل أو موقع الزيارة.',
    eyebrow: 'معلومات عامة عن المعاملات في الإمارات',
    h1: 'افهم المستندات<br>قبل اتخاذ الخطوة التالية.',
    lede:
      'تعرض هذه المعاينة معلومات عامة عن موضوعات المستندات في الإمارات. الخدمات الحالية وقنوات التواصل وموقع الزيارة غير مؤكدة.',
    ctaPrimary: 'اسأل سؤالاً عاماً',
    ctaSecondary: 'تصفح الموضوعات',
    noticeLabel: 'قبل المتابعة',
    noticeTitle: 'تحقق من التفاصيل المهمة',
    noticeBody:
      'تحقق من المتطلبات الحالية لدى الجهة المختصة. الموضوعات في هذا الموقع ليست قائمة خدمات مؤكدة أو قائمة مستندات نهائية.',
    noticeItems: [
      'توفر الخدمة حالياً',
      'المتطلبات الرسمية لحالتك',
      'الرسوم والمدة وقناة التواصل المعتمدة',
    ],

    servicesTitle: 'موضوعات للتحقق',
    servicesLede:
      'هذه موضوعات للتحقق وليست قائمة خدمات مؤكدة. يجب تأكيد التوفر والنطاق مباشرة من المالك.',
    servicesCta: 'راجع الموضوعات والقيود',

    stepsTitle: 'كيف نعمل',
    stepsLede: 'طريقة حذرة للتحقق من المتطلبات دون افتراض ما يمكن للمركز تقديمه.',
    steps: [
      {
        title: 'صف الموضوع بشكل عام',
        body:
          'ابدأ بوصف عام فقط. لا تشارك الأسماء أو أرقام الهوية أو رموز التحقق أو بيانات الدفع أو صور المستندات عبر هذا الموقع.',
      },
      {
        title: 'تحقق من المتطلبات الحالية',
        body:
          'تعتمد المتطلبات على ظروفك والجهة المختصة. استخدم هذا الموقع للمعلومات العامة فقط، وليس كقائمة رسمية.',
      },
      {
        title: 'تأكد قبل اتخاذ أي إجراء',
        body:
          'قبل السفر أو الدفع، تحقق من توفر الخدمة والتكلفة الكاملة والمدة وتفاصيل الزيارة عبر قناة يعتمدها مالك المركز.',
      },
    ],

    whyTitle: 'ما ينبغي التحقق منه قبل المتابعة',
    whyLede:
      'تحقق من هذه الأمور مع أي مقدم خدمة؛ لا يتضمن الموقع ضماناً لخدمة أو نتيجة.',
    why: [
      {
        title: 'توفر الخدمة',
        body:
          'تأكد من أن المهمة ضمن نطاق مقدم الخدمة الحالي قبل مشاركة المستندات أو الزيارة.',
      },
      {
        title: 'المتطلبات الرسمية',
        body:
          'تحقق من أحدث متطلبات الأهلية والمستندات لدى الجهة المسؤولة عن معاملتك.',
      },
      {
        title: 'الرسوم والمدة',
        body:
          'اطلب التكلفة الكاملة والمدة التقديرية قبل المتابعة؛ قرارات الموافقة وأوقات المعالجة تحددها الجهة المختصة.',
      },
    ],

    faqTitle: 'أسئلة شائعة',
    faq: [
      {
        q: 'هل الموضوعات في هذا الموقع خدمات مؤكدة؟',
        a: 'لا. إنها موضوعات عامة فقط. لم يؤكد مالك المركز توفر الخدمات الحالية أو نطاقها.',
      },
      {
        q: 'هل يمكنني إرسال استفسار عبر هذا الموقع؟',
        a: 'لا. لا يرسل هذا الموقع الاستفسارات إلى المركز. يقدم المساعد معلومات عامة ولا يتواصل مع الموظفين.',
      },
      {
        q: 'أين أجد متطلبات المستندات الحالية؟',
        a: 'تحقق من الجهة الرسمية المسؤولة عن معاملتك. المعلومات هنا ليست قائمة مستندات نهائية.',
      },
      {
        q: 'هل يقدم الموقع الاتجاهات أو ساعات العمل؟',
        a: 'لا يتوفر في هذه المعاينة عنوان زيارة أو موقع خريطة أو جدول دوام تم التحقق منه. لا تسافر اعتماداً على هذا الموقع.',
      },
      {
        q: 'هل نور المجاز جهة حكومية؟',
        a: 'لا يدّعي الموقع وجود ارتباط حكومي. تصدر قرارات الطلبات عن الجهة المختصة.',
      },
    ],
    ctaTitle: 'هل تبحث عن وسيلة تواصل مع المركز؟',
    ctaBody:
      'لا توجد في هذه المعاينة قناة تواصل معتمدة أو طريقة لإرسال استفسار إلى المركز.',
    ctaNote: '',
  },

  services: {
    title: 'موضوعات المستندات | مركز نور المجاز للطباعة',
    description:
      'معلومات عامة عن موضوعات المستندات المرتبطة بنور المجاز. لم يتم تأكيد توفر الخدمات أو نطاقها أو قنوات التواصل أو موقع الزيارة.',
    eyebrow: 'موضوعات للتحقق',
    h1: 'موضوعات المستندات،<br>وليست قائمة خدمات مؤكدة.',
    lede:
      'يذكر ملف عام خدمات مرتبطة بالتأشيرات. لم يتم التحقق من توفرها أو نطاقها الحالي. أما الموضوعات الأخرى أدناه فلم يتم تأكيدها.',
    items: [
      { id: 'visa', icon: 'passport', title: 'موضوعات متعلقة بالتأشيرات', tag: 'مذكورة في ملف عام؛ النطاق الحالي غير مؤكد', body: 'يذكر ملف عام خدمات مرتبطة بالتأشيرات. لم يتم التحقق مستقلاً من التوفر الحالي أو الأهلية أو النطاق أو الوصول إلى قنوات الجهات الحكومية.', list: ['تأكد من التوفر الحالي مع المالك', 'تحقق من المتطلبات لدى الجهة المختصة', 'أكد الرسوم والإجراءات قبل المتابعة'], bring: 'لا يقبل هذا الموقع المستندات. لا تشارك أرقام جواز السفر أو الهوية أو رموز التحقق أو صور المستندات هنا.', link: { label: 'عرض حالة التواصل', href: 'contact' } },
      { id: 'general', icon: 'folder', title: 'موضوعات الطباعة وتحضير المستندات', tag: 'غير مؤكد', body: 'لم يتم التحقق من أنواع المستندات وخدمات التحضير المتاحة حالياً.', list: ['تأكد من المهمة المطلوبة', 'تحقق من المتطلبات الرسمية', 'أكد الإجراء قبل الزيارة'], bring: 'لا تتوفر عبر الموقع خدمة لاستلام المستندات أو إرسال الاستفسارات.', link: { label: 'عرض حالة التواصل', href: 'contact' } },
      { id: 'families', icon: 'chat', title: 'موضوعات أخرى للمستندات', tag: 'غير مؤكد', body: 'لم يتم التحقق مستقلاً من فئات خدمات إضافية. هذا الموضوع مذكور فقط للمساعدة على التحقق من نطاق العمل الحالي.', list: ['اسأل عما إذا كانت المهمة مدعومة', 'تحقق من المتطلبات الحالية', 'لا تفترض نتيجة أو مدة'], bring: 'استخدم فقط قناة تواصل يعتمدها المالك؛ لا توجد قناة منشورة في هذه المعاينة.', link: { label: 'عرض حالة التواصل', href: 'contact' } }
    ],
    checklistTitle: 'قائمة واحدة، زيارة واحدة',
    checklistBody:
      'أكثر سبب لإرجاع معاملة في الشارقة هو صفحة ناقصة، لا نموذج خاطئ. راسلنا قبل الحضور ونؤكد لك ما تحتاج إحضاره لحالتك.',
    checklist: {
      title: 'تحقق من المستندات المطلوبة قبل الزيارة',
      lede:
        'اختر الخدمة لعرض قائمة مبدئية. تختلف المتطلبات حسب الحالة والجهة، وسنؤكد لك المستندات المطلوبة قبل الزيارة.',
      serviceLabel: 'اختر الخدمة',
      servicePlaceholder: 'اختر خدمة طباعة في الإمارات',
      serviceLegend: 'المستندات الشائعة لهذه الخدمة',
      docsLabel: 'المستندات المتوفرة لديّ',
      copyCta: 'نسخ قائمة المستندات',
      whatsappCta: 'جهّز قائمة الاستفسار',
      copied: 'تم نسخ القائمة!',
      copyError: 'تعذر نسخ القائمة. يرجى تحديدها ونسخها يدوياً.',
      cta: 'جهّز قائمة الاستفسار',
      clear: 'مسح الكل',
      chooseService: 'اختر الخدمة أولاً.',
      chooseDocument: 'حدّد مستنداً واحداً على الأقل من المتوفر لديك.',
      countLabel: 'مستندات محددة',
      messageTitle: 'مرحباً نور المجاز، أجهّز مستندات خدمة:',
      messageTail: 'أرجو تأكيد المستندات الإضافية المطلوبة لحالتي.',
      services: [
        {
          value: 'family-visa',
          name: 'تأشيرة عائلية / مُعال جديد',
          items: [
            'صورة جواز سفر مقدم الطلب',
            'صورة جواز سفر الكفيل وتأشيرة الإقامة',
            'صورة الهوية الإماراتية للكفيل',
            'شهادة زواج أو ميلاد مصدقة حسب الحالة',
            'إيجاري أو عقد الإيجار',
            'شهادة راتب أو عقد عمل',
            'صورة شخصية حديثة بخلفية بيضاء',
          ],
        },
        {
          value: 'residence-renewal',
          name: 'تجديد تأشيرة الإقامة',
          items: [
            'صورة جواز سفر مقدم الطلب',
            'صورة تأشيرة الإقامة الحالية',
            'صورة الهوية الإماراتية (الوجهان)',
            'صورة جواز سفر الكفيل وتأشيرته',
            'صورة شخصية حديثة بخلفية بيضاء',
            'نتيجة الفحص الطبي عند الحاجة',
          ],
        },
        {
          value: 'emirates-id',
          name: 'تجديد / بدل فاقد للهوية الإماراتية',
          items: [
            'صورة جواز السفر',
            'صورة تأشيرة الإقامة',
            'الهوية الإماراتية الحالية إن وجدت',
            'صورة شخصية حديثة بخلفية بيضاء',
            'بلاغ شرطة للبطاقة المفقودة عند انطباق الحالة',
            'هوية ولي الأمر للطفل عند انطباق الحالة',
          ],
        },
        {
          value: 'trade-license',
          name: 'رخصة تجارية جديدة / تأسيس شركة',
          items: [
            'صور جوازات سفر المالك والشركاء',
            'صور الهوية الإماراتية والإقامة إن توفرت',
            'الأسماء التجارية والأنشطة المقترحة',
            'بيانات إيجاري أو عقد الإيجار إن تم ترتيبه',
            'عقد التأسيس أو بيانات الشركاء عند الحاجة',
          ],
        },
        {
          value: 'attestation',
          name: 'تصديق وزارة الخارجية والسفارات',
          items: [
            'المستند الأصلي',
            'صورة جواز السفر أو الهوية الإماراتية',
            'أختام التصديق السابقة إن وجدت',
            'ترجمة عربية أو إنجليزية عند الحاجة',
            'الدولة المقصودة والغرض من استخدام المستند',
          ],
        },
        {
          value: 'mohre',
          name: 'عقد عمل / تصريح عمل (وزارة الموارد البشرية)',
          items: [
            'صورة جواز السفر',
            'صورة الهوية الإماراتية وتأشيرة الإقامة',
            'عرض العمل أو عقد العمل الموقّع',
            'الرخصة التجارية وبيانات المنشأة',
            'صورة شخصية حديثة بخلفية بيضاء',
          ],
        },
      ],
    },
    faqTitle: 'حول هذه الموضوعات',
    faq: [
      {
        q: 'هل هذه خدمات مؤكدة؟',
        a: 'لا. يذكر ملف عام خدمات مرتبطة بالتأشيرات، لكن التوفر والنطاق الحاليين يتطلبان تأكيد المالك. الفئات الأخرى غير مؤكدة.',
      },
      {
        q: 'هل يقدم المركز الطلبات عبر قنوات الجهات الحكومية؟',
        a: 'لم يتم التحقق من القدرة على تقديم الطلبات أو من أي قناة حكومية محددة. لا يقدم هذا الموقع الطلبات.',
      },
      {
        q: 'أين أتحقق من متطلبات المستندات؟',
        a: 'استخدم الإرشادات الحالية للجهة الرسمية المسؤولة عن معاملتك. لا يقدم هذا الموقع قائمة مستندات نهائية.',
      },
      {
        q: 'هل يمكنني إرسال مستند للمراجعة؟',
        a: 'لا. لا يستقبل الموقع المستندات أو يرسل الاستفسارات. لا تدخل معلومات شخصية أو حساسة في المساعد الذكي.',
      },
    ],
  },

  visa: {
    title: 'طباعة التأشيرات والهوية الإماراتية في الشارقة | نور المجاز',
    description:
      'تجديد وإلغاء التأشيرة، كفالة العائلة، وطباعة الهوية الإماراتية في الشارقة. نماذج الإقامة والهوية بالعربية والإنجليزية مع إرشاد البصمة.',
    eyebrow: 'التأشيرات والهوية',
    h1: 'تأشيرتك وهويّتك،<br>دون لف ودوران.',
    lede:
      'معاملات الإقامة تعاقب الأخطاء الصغيرة — اسم لا يطابق الجواز، تصريح دخول منتهٍ، صفحة كفيل ناقصة. يعدّ نور المجاز طلبات التأشيرة والهوية حسب نموذج الجهة ويقدّمها عبر القناة الصحيحة.',
    blocks: [
      {
        title: 'طباعة التأشيرات (الإقامة والأجانب / أمريكان)',
        body:
          'إقامات جديدة، تجديد، إلغاء، تغيير وضع وكفالة عائلية. نؤكد القناة التي تنتمي إليها حالتك قبل الطباعة، حتى لا تُرسل إلى شبّاك لا يخدمك.',
        list: [
          'طلبات الإقامة الجديدة وتأشيرات الدخول',
          'تجديد وإلغاء التأشيرة وتغيير الوضع',
          'كفالة الزوج/الزوجة والأبناء والوالدين',
          'إرشاد تمديد سنة للأرامل والمطلقات',
          'استفسارات التأخير والغرامات مع وضع الرسوم الحالي',
        ],
      },
      {
        title: 'طباعة الهوية الإماراتية',
        body:
          'طلبات جديدة وتجديد وبدل وتصحيح بيانات. وحيث تُطلب البصمة، نوضح لك ما يحدث في مركز الهوية بدلاً من أن تكتشفه عند الباب.',
        list: [
          'طلبات الهوية الجديدة',
          'التجديد والبدل',
          'بدل الفقدان أو التلف أو السرقة — تقرير الشرطة أولاً',
          'تصحيح البيانات وتحديث الحالة',
        ],
      },
    ],
    bringTitle: 'ما يجب إحضاره',
    bring: [
      'صورة الجواز — صفحة الصورة وصفحة التأشيرة',
      'التأشيرة أو تصريح الدخول أو ورقة الإلغاء الحالية',
      'صور جواز الكفيل وتأشيرته وهويته',
      'الهوية الإماراتية الحالية عند التجديد',
      'صورة شخصية حديثة حيث يطلبها النموذج',
      'تقرير شرطة في حالة الفقدان أو السرقة',
    ],
    note:
      'أرسل صور المستندات على واتساب أولاً. نراجعها ونخبرك بما ينقص قبل أن تتكبد عناء الحضور.',
    faq: [
      {
        q: 'هل يمكن إلغاء تأشيرة وإصدار أخرى في الأسبوع نفسه؟',
        a: 'غالباً نعم، إذا اكتمل الإلغاء أولاً وكانت مستندات الكفيل الجديد جاهزة. الترتيب أهم من السرعة، وسنوضح لك أي خطوة تعطّل الأخرى.',
      },
      {
        q: 'اسمي مكتوب بشكل مختلف في الجواز والهوية. هل يمكن تصحيحه؟',
        a: 'نعم — هذا تصحيح بيانات وليس طلباً جديداً. أحضر الجواز والهوية الحالية، ويُصحح الاسم ليطابق الجواز تماماً.',
      },
      {
        q: 'هل يجب الحضور إلى الشارقة شخصياً؟',
        a: 'للطباعة والتقديم غالباً لا — واتساب يكفي في معظم الحالات. الأصل مطلوب حيث تشترطه الجهة، مثل التوثيق أو البصمة.',
      },
    ],
  },

  business: {
    title: 'الرخصة التجارية وتأسيس الأعمال في الشارقة | نور المجاز',
    description:
      'رخصة تجارية جديدة، تجديد، تعديل ودعم إيجاري في الشارقة. رخص مبتدئة، اختيار النشاط، وإرشاد فتح الحساب البنكي — مركز طباعة مرخّص في الشارقة.',
    eyebrow: 'تأسيس الأعمال',
    h1: 'من الاسم التجاري<br>إلى شركة تعمل.',
    lede:
      'التأسيس في الشارقة سلسلة لا نموذج واحد: الاسم، النشاط، الشكل القانوني، العقد، الرخصة، ثم التأشيرات والبنك. يمشي نور المجاز معك في هذه السلسلة ويطبع كل مرحلة حسب نموذج دائرة الاقتصاد.',
    blocks: [
      {
        title: 'البداية',
        body:
          'الرخصة المبتدئة بمزيج أنشطة مناسب هي عادةً أرخص طريق للعمل بشكل قانوني وإصدار الفواتير. نوضح لك ما تمنحه الرخصة وما لا تمنحه — بما في ذلك الفرق بين الرخصة وتأشيرة الإقامة.',
        list: [
          'البحث عن الاسم التجاري وحجزه',
          'اختيار النشاط — حتى ١٠ أنشطة في باقات البداية',
          'إرشاد البر الرئيسي أو المنطقة الحرة حسب نشاطك',
          'الموافقة المبدئية وإصدار الرخصة',
          'إيجاري وتسجيل عقد الإيجار',
        ],
      },
      {
        title: 'بعد التشغيل',
        body:
          'التجديد والتعديل وتغيير الشركاء والمستندات التي تطلبها البنوك. وإن كنت خارج الدولة، يمكن إنجاز معظم ذلك عن بُعد بوكالة.',
        list: [
          'تجديد الرخصة التجارية وتعديلها',
          'تغيير النشاط والشركاء',
          'تعديل عقد التأسيس وتوثيقه',
          'وكالة للمالكين خارج الدولة',
          'دعم فتح الحساب البنكي للشركة',
        ],
      },
    ],
    note:
      'الرسوم الحكومية تتغير وتختلف حسب النشاط والجهة. نحدد رسوم الطباعة والخدمة أولاً، وندرج الرسوم الحكومية منفصلة بسعر التكلفة قبل أي دفع.',
    faq: [
      {
        q: 'كم تكلفة الرخصة التجارية؟',
        a: 'تختلف حسب النشاط والجهة والحاجة لمكتب فعلي. اطلب تفصيلاً مكتوباً: رسوم الرخصة ورسوم الطباعة والرسوم الحكومية يجب أن تكون بنوداً منفصلة تراها قبل الالتزام.',
      },
      {
        q: 'هل يمكنني إدارة الشركة دون الإقامة في الدولة؟',
        a: 'غالباً نعم، بالهيكل المناسب ووكالة للمعاملات المحلية. التأشيرات والبنوك لها متطلباتها، وسنوضحها قبل اختيار الباقة.',
      },
    ],
  },

  attestation: {
    title: 'تصديق وزارة الخارجية والسفارات في الشارقة | نور المجاز',
    description:
      'تصديق الشهادات وعقود الزواج والولادة والمستندات التجارية في الشارقة — السفارة ووزارة الخارجية والصور المصدّقة، بمدة واقعية للسلسلة الكاملة.',
    eyebrow: 'التصديق',
    h1: 'مستندات تعبر<br>بين الدول.',
    lede:
      'التصديق سلسلة، وتخطي حلقة يعني البدء من جديد. يرسم نور المجاز السلسلة لمستندك ووجهته، ثم يحرّكها عبر السفارة ووزارة الخارجية.',
    blocks: [
      {
        title: 'ما نصدّقه',
        body:
          'مستندات تعليمية وشخصية وتجارية، للاستخدام داخل الدولة أو خارجها. المسار يختلف حسب الدولة، فالوجهة لا تقل أهمية عن المستند.',
        list: [
          'الشهادات الجامعية والدبلومات وكشوف الدرجات',
          'شهادات الزواج والولادة والصحيفة الجنائية',
          'الوكالات وعقد التأسيس والفواتير والاتفاقيات',
          'المستندات التجارية لتسجيل شركة في الخارج',
          'صور طبق الأصل مصدّقة',
        ],
      },
      {
        title: 'كيف تسير السلسلة',
        body:
          'معظم المستندات تحتاج وزارة خارجية بلد الإصدار، ثم سفارة الدولة هناك، ثم وزارة الخارجية في الإمارات. بعض الدول تضيف ترجمة أو توثيقاً. نوضح الترتيب والأختام الموجودة لديك قبل تحديد السعر.',
        list: [
          'التحقق من الأختام الموجودة على المستند',
          'الترجمة حيث تشترط الجهة العربية',
          'تصديق السفارة في بلد الإصدار',
          'تصديق وزارة الخارجية في الإمارات',
          'تسليم الأصل المصدّق',
        ],
      },
    ],
    note:
      'المدة تعتمد على طوابير السفارات لا علينا. نعطيك نطاقاً واقعياً ونحدّثك عند تحرك المستند، بدلاً من تكرار موعد متفائل.',
    faq: [
      {
        q: 'هل تصدّقون مستنداً صادراً في دولة أخرى؟',
        a: 'نعم، لكن السلسلة تبدأ هناك. يحتاج المستند عادةً وزارة خارجية تلك الدولة وسفارة الإمارات فيها قبل أن تختمه وزارة الخارجية هنا. أرسل صورة المستند ونؤكد ما ينقص.',
      },
      {
        q: 'كم يستغرق التصديق؟',
        a: 'المستند الصادر في الإمارات قد ينجز في أيام عمل قليلة. الشهادة الأجنبية غالباً بين أسبوعين وأربعة حسب السفارة. نحدد النطاق بعد رؤية المستند لا قبله.',
      },
    ],
  },

  'Al Qasimiah': {
    title: 'مركز طباعة في النّاد، الشارقة | مركز نور المجاز للطباعة',
    description:
      'مركز طباعة قريب من مترو النّاد، الشارقة. طباعة التأشيرات والهوية والعمل والرخصة التجارية والتصديق بالعربية والإنجليزية. زرنا أو أرسل المستندات على واتساب.',
    eyebrow: 'فرع الشارقة',
    h1: 'مركز طباعة<br>يمكنك زيارته فعلاً.',
    lede:
      'يقع نور المجاز في شارع النّاد بالنّاد، على دقائق من مترو النّاد. وإن كنت تعمل أو تسكن في الشارقة، أرسل المستند أولاً لنؤكد خطوات الخدمة والمدة المتوقعة قبل زيارتك.',
    points: [
      {
        title: 'ثلاث دقائق من مترو النّاد',
        body:
          'محل M10، الطابق الميزانين، مبنى الحبتور، ٢٥٧–٢٦١ شارع النّاد. الخط الأخضر إلى النّاد ثم مشي قصير — دون حاجة لتاكسي من المحطة.',
      },
      {
        title: 'زيارة دون موعد',
        body:
          'الاثنين إلى السبت ٩:٠٠–١٩:٠٠. الأحد مغلق. تعتمد المدة على الخدمة وحجم العمل، ونؤكد تقديراً قبل البدء.',
      },
      {
        title: 'نخدم الشارقة والحدود',
        body:
          'النّاد، النّاد، القصيص، النهدة، الطوار، الرقة والمحيصنة — وعملاء يأتون من الشارقة لمراجعة الأوراق قبل التقديم.',
      },
    ],
    areasTitle: 'مناطق نخدمها بانتظام',
    areas: [
      'النّاد',
      'النّاد',
      'القصيص',
      'النهدة',
      'الطوار',
      'الرقة',
      'المحيصنة',
      'الممزر',
      'حدود الشارقة',
    ],
    localTitle: 'لماذا يستخدم أهل الشارقة مركز طباعة',
    localBody:
      'معظم معاملات الشارقة تُقدَّم إلكترونياً، لكن النموذج يجب أن يكون صحيحاً. مركز الطباعة هو مكان ذلك: النشاط، بيانات الكفيل، الإملاء العربي وفئة الرسوم يجب أن تطابق ما تتوقعه الجهة. الإنجاز مرة واحدة صحيحاً أرخص من مرتين.',
    localList: [
      'نماذج بالعربية والإنجليزية حسب نموذج الجهة نفسه',
      'شخص تسأله عند رفض البوابة الإلكترونية',
      'الرسوم الحكومية منفصلة ومع الإيصال',
      'مستنداتك لا تُرسل إلى رقم لا تستطيع زيارته',
    ],
    faq: [
      {
        q: 'أين المكتب بالتحديد؟',
        a: 'مبنى الحبتور، ٢٥٧–٢٦١ شارع النّاد، النّاد شرق، الشارقة — محل M10 في الطابق الميزانين. يبعد نحو ثلاث دقائق سيراً عن محطة مترو النّاد على الخط الأخضر.',
      },
      {
        q: 'هل توجد مواقف سيارات؟',
        a: 'توجد مواقف على الشارع حول النّاد ومواقف مدفوعة قرب المبنى. معظم العملاء يأتون بالمترو، ولهذا الموقع أهم من المواقف.',
      },
      {
        q: 'هل أستطيع الإرسال من الشارقة أو إمارة أخرى؟',
        a: 'نعم للطباعة وكثير من التقديمات. الأصل مطلوب فقط للمعاملات التي تشترطه، مثل التوثيق أو البصمة، وسنخبرك قبل أن تسافر.',
      },
    ],
  },

  about: {
    title: 'عن نور المجاز | معاينة معلوماتية',
    description:
      'معاينة معلوماتية لنور المجاز. لم يتم التحقق مستقلاً من تاريخ العمل أو الخدمات أو الوضع القانوني أو موقع الزيارة أو بيانات التواصل.',
    eyebrow: 'عن الموقع',
    h1: 'عن هذه<br>المعاينة.',
    lede:
      'يقدم هذا الموقع معلومات عامة عن المستندات في الإمارات. لا يمثل جهة حكومية ولا يؤكد الخدمات أو المقر أو حالة التشغيل الحالية.',
    storyTitle: 'ما الذي توضحه هذه المعاينة؟',
    story: [
      'يرتبط اسم مركز نور المجاز للطباعة بملف تجاري عام يذكر خدمات متعلقة بالتأشيرات. لا يؤكد ذلك توفرها حالياً أو نطاقها أو الترخيص أو الوصول إلى الجهات الحكومية أو موافقة المالك على هذا الموقع.',
    ],
    values: [
      {
        title: 'تحقق من المصدر',
        body:
          'استخدم الإرشادات الحالية للجهة المسؤولة عن معاملتك؛ هذا الموقع ليس مصدراً رسمياً.',
      },
      {
        title: 'أكد التكلفة كاملة',
        body:
          'اطلب من مقدم الخدمة جميع رسوم الخدمة والرسوم الحكومية قبل اتخاذ القرار.',
      },
      {
        title: 'احمِ معلوماتك الشخصية',
        body:
          'لا ترسل أرقام الهوية أو رموز التحقق أو بيانات الدفع أو صور المستندات عبر هذه المعاينة.',
      },
    ],
  },

  contact: {
    title: 'معلومات التواصل | نور المجاز',
    description:
      'لا يتوفر في هذه المعاينة رقم هاتف أو بريد إلكتروني أو قناة مراسلة أو عنوان زيارة أو جدول دوام يعتمدها المالك.',
    eyebrow: 'معلومات التواصل',
    h1: 'تحقق من بيانات التواصل<br>قبل السفر.',
    lede:
      'لا ينشر هذا الموقع رقم هاتف أو بريداً إلكترونياً أو قناة مراسلة أو موقع زيارة تم اعتمادها من المالك. ولا يستقبل الموقع الاستفسارات أو يحيلها.',
    directTitle: 'الاستفسارات المباشرة',
    directBody:
      'لم يتم تأكيد أي قناة تواصل عامة في هذه المعاينة. لا تعتمد على قوائم أو أرقام أو عناوين غير موثقة.',
    locationTitle: 'قبل الزيارة',
    locationBody:
      'لا يتوفر عنوان زيارة أو موقع خريطة أو جدول دوام تم التحقق منه. لا تسافر اعتماداً على هذا الموقع.',
    assistantTitle: 'أسئلة عامة',
    assistantBody:
      'يمكن للمساعد الذكي تقديم معلومات عامة عن المستندات في الإمارات عند توفره. لا يتواصل مع موظفي نور المجاز ولا يؤكد توفر الخدمات.',
    assistantButton: 'اسأل سؤالاً عاماً',
    servicesLink: 'راجع موضوعات المستندات',
  },

  footer: {
    blurb:
      'معلومات عامة عن المستندات في الإمارات. لم يتم تأكيد خدمات العمل أو بيانات الزيارة في هذه المعاينة.',
    servicesTitle: 'الخدمات',
    companyTitle: 'الشركة',
    contactTitle: 'التواصل',
    legal: 'معاينة معلوماتية · ليس موقعاً حكومياً',
    disclaimer:
      'هذا الموقع معاينة معلوماتية فقط، وليس موقعاً حكومياً أو خدمة لتقديم الطلبات. لم يتم تأكيد بيانات العمل أو توفر الخدمات. تصدر قرارات الطلبات عن الجهة المختصة.',
    rights: 'جميع الحقوق محفوظة.',
  },

  notFound: {
    title: 'الصفحة غير موجودة | مركز نور المجاز للطباعة',
    h1: 'هذه الصفحة غير متاحة.',
    body: 'الرابط الذي فتحته غير موجود. عد إلى الصفحة الرئيسية أو تصفح موضوعات المستندات العامة.',
  },
};

export const COPY = { en, ar };
