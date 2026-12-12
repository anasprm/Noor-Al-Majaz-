const SENSITIVE_PATTERNS = [
  /\b(?:passport|emirates\s*id|national\s*id)\b/i,
  /\b[A-Z]{1,2}\d{6,9}\b/i,
  /\b784[- ]?[\d٠-٩]{4}[- ]?[\d٠-٩]{7}[- ]?[\d٠-٩]\b/i,
  /\b(?:otp|one[- ]time\s*(?:password|code)|cvv|card\s*(?:number|details))\b/i,
  /\b[\d٠-٩]{12,19}\b/,
  /(?:جواز\s*السفر|الهوية\s*(?:الإماراتية|الوطنية)|رقم\s*الهوية|رمز\s*(?:التحقق|لمرة واحدة)|بيانات\s*الدفع|رقم\s*البطاقة)/i,
];

const HANDOFF_PATTERNS = [
  /\b(?:contact|speak|talk|human|person|representative|staff)\b/i,
  /\b(?:whats[\s-]?app|whatsapp|number)\b/i,
  /\b(?:price|prices|fee|fees|cost|charge|charges)\b/i,
  /\b(?:availability|available|open|opening|hours|visit|appointment|location|directions)\b/i,
  /\b(?:enquir(?:e|y|ies)|service|services|checklist|requirements|timeline|processing\s*time)\b/i,
  /(?:تواصل|اتصل|تحدث|موظف|شخص|واتساب|رقم|سعر|أسعار|رسوم|تكلفة|متاح|التوفر|مفتوح|ساعات|دوام|زيارة|موعد|موقع|عنوان|اتجاهات|استفسار|خدمة|خدمات|قائمة\s*المستندات|متطلبات|مدة\s*المعالجة)/i,
];

export const normalizeWhatsAppNumber = (value) => {
  if (typeof value !== 'string') return null;
  const digits = value.replace(/\D/g, '');
  return /^971\d{8,12}$/.test(digits) ? digits : null;
};

export const containsSensitiveInfo = (text) =>
  typeof text === 'string' && SENSITIVE_PATTERNS.some((pattern) => pattern.test(text));

export const shouldOfferHandoff = (question) =>
  typeof question === 'string' &&
  question.trim().length > 0 &&
  !containsSensitiveInfo(question) &&
  HANDOFF_PATTERNS.some((pattern) => pattern.test(question));

export const safeHandoffQuestion = (question) =>
  typeof question === 'string' &&
  question.trim().length > 0 &&
  !containsSensitiveInfo(question)
    ? question.trim().slice(0, 500)
    : '';

export const buildWhatsAppUrl = (number, question, language = 'en') => {
  const normalized = normalizeWhatsAppNumber(number);
  if (!normalized) return null;

  const safeQuestion = safeHandoffQuestion(question);
  const message =
    language === 'ar'
      ? safeQuestion
        ? `مرحباً مركز نور المجاز للطباعة. أود الاستفسار عن خدماتكم. سؤالي هو: ${safeQuestion}`
        : 'مرحباً مركز نور المجاز للطباعة. أود الاستفسار عن خدماتكم.'
      : safeQuestion
        ? `Hello Noor Al Majaz Typing Center. I would like to enquire about your services. My question is: ${safeQuestion}`
        : 'Hello Noor Al Majaz Typing Center. I would like to enquire about your services.';

  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
};
