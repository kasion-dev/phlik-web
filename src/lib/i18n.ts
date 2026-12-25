/// Lightweight i18n — TH default, EN/ES/ZH supported.
/// Mirrors apps/phlik_career/lib/l10n/app_*.arb keys (subset that the web
/// surface actually uses; full ARB parity is overkill for an MVP companion).

export type Lang = 'th' | 'en' | 'es' | 'zh';

const KEY_LANG = 'phlik_web:lang';

export function detectLang(): Lang {
  if (typeof localStorage !== 'undefined') {
    const saved = localStorage.getItem(KEY_LANG);
    if (saved === 'th' || saved === 'en' || saved === 'es' || saved === 'zh') {
      return saved;
    }
  }
  if (typeof navigator !== 'undefined') {
    const code = navigator.language.slice(0, 2).toLowerCase();
    if (code === 'th') return 'th';
    if (code === 'es') return 'es';
    if (code === 'zh') return 'zh';
  }
  return 'en';
}

export function setLang(l: Lang): void {
  if (typeof localStorage !== 'undefined') localStorage.setItem(KEY_LANG, l);
}

export interface Strings {
  appTitle: string;
  tagline: string;
  hero: string;
  heroSub: string;
  freeBetaPill: string;
  multiLangPill: string;
  cardResumeTitle: string;
  cardResumeDesc: string;
  cardInterviewTitle: string;
  cardInterviewDesc: string;
  cardJournalTitle: string;
  cardJournalDesc: string;
  ctaOpen: string;
  navResume: string;
  navInterview: string;
  navJournal: string;
  footerStudio: string;
  ctaResume: string;
  ctaInterview: string;
  ctaJournal: string;
  resumeHeadline: string;
  resumeSub: string;
  resumeCurrentRole: string;
  resumeTargetRole: string;
  resumeBullets: string;
  resumeBulletsHint: string;
  resumeTone: string;
  toneProfessional: string;
  toneCasual: string;
  polish: string;
  polishing: string;
  interviewHeadline: string;
  interviewSub: string;
  interviewRole: string;
  interviewIndustry: string;
  interviewSalaryMin: string;
  interviewSalaryMax: string;
  generate: string;
  generating: string;
  journalHeadline: string;
  journalSub: string;
  journalMood: string;
  journalEvent: string;
  journalEventHint: string;
  reflect: string;
  reflecting: string;
  result: string;
  copy: string;
  copied: string;
  langLabel: string;
  betaPill: string;
  freeBeta: string;
  historyTitle: string;
  historyEmpty: string;
  historyLoad: string;
  historyDelete: string;
  historyClear: string;
  questionLabel: string;
  sampleAnswerLabel: string;
  showSample: string;
  hideSample: string;
  resumeChanges: string;
  resumeMissing: string;
  resumeAts: string;
  journalPattern: string;
  journalAffirmations: string;
  journalQuestions: string;
  journalSupport: string;
  errLimitAddress: string;
  errLimitDay: string;
  errOffTopic: string;
  errInput: string;
  errBullets: string;
  errUnavailable: string;
  needBullets: string;
  needRole: string;
  needEvent: string;
  privacy: string;
}

const STRINGS: Record<Lang, Strings> = {
  th: {
    appTitle: 'พลิกอาชีพ',
    tagline: 'AI ช่วยพลิกอาชีพ — ไม่ใช่บอกให้ลาออก',
    hero: 'AI ช่วยพลิกอาชีพ — ไม่ใช่บอกให้ลาออก',
    heroSub: 'ขัดเรซูเม่ · ฝึกสัมภาษณ์ · จดบันทึกอาชีพ — ใช้บนเว็บ ไม่ต้องติดตั้ง',
    freeBetaPill: 'ฟรีช่วงเบต้า',
    multiLangPill: '🇹🇭 TH · 🇬🇧 EN · 🇲🇽 ES · 🇨🇳 ZH',
    cardResumeTitle: 'ขัดเรซูเม่',
    cardResumeDesc: 'วาง bullet → AI เขียนใหม่ พร้อมคะแนน ATS + ปรับโทน',
    cardInterviewTitle: 'ฝึกสัมภาษณ์',
    cardInterviewDesc: 'ตำแหน่ง + อุตสาหกรรม → 8 คำถามพร้อมตัวอย่างคำตอบ',
    cardJournalTitle: 'บันทึกอาชีพ',
    cardJournalDesc: 'จดบันทึก 5 นาที — อารมณ์ + เหตุการณ์ → AI สะท้อนภาพรวม',
    ctaOpen: 'เปิด →',
    navResume: 'เรซูเม่',
    navInterview: 'สัมภาษณ์',
    navJournal: 'บันทึก',
    footerStudio: 'แอปจาก Kasion',
    ctaResume: 'ขัดเรซูเม่',
    ctaInterview: 'ฝึกสัมภาษณ์',
    ctaJournal: 'บันทึกอาชีพ',
    resumeHeadline: 'วาง bullet เรซูเม่ — AI ขัดให้',
    resumeSub: 'คะแนน ATS + เขียน bullet ใหม่ + ปรับโทน',
    resumeCurrentRole: 'ตำแหน่งปัจจุบัน',
    resumeTargetRole: 'ตำแหน่งเป้าหมาย',
    resumeBullets: 'Bullet ปัจจุบัน (1 บรรทัด/หนึ่ง)',
    resumeBulletsHint: 'แต่ละบรรทัด = 1 bullet',
    resumeTone: 'โทน',
    toneProfessional: 'ทางการ',
    toneCasual: 'สบายๆ',
    polish: 'ขัดเรซูเม่',
    polishing: 'กำลังขัด...',
    interviewHeadline: 'AI ฝึกสัมภาษณ์',
    interviewSub: 'ตำแหน่ง + อุตสาหกรรม → AI สร้างคำถาม + ตัวอย่างคำตอบ',
    interviewRole: 'ตำแหน่ง',
    interviewIndustry: 'อุตสาหกรรม / บริษัท',
    interviewSalaryMin: 'เงินเดือนเป้า ขั้นต่ำ (THB)',
    interviewSalaryMax: 'เงินเดือนเป้า สูงสุด (THB · ไม่บังคับ)',
    generate: 'สร้างคำถาม',
    generating: 'กำลังสร้าง...',
    journalHeadline: 'จดบันทึกอาชีพ 5 นาที',
    journalSub: 'อารมณ์ + เหตุการณ์ → AI สะท้อนให้',
    journalMood: 'อารมณ์วันนี้',
    journalEvent: 'เกิดอะไรขึ้น?',
    journalEventHint: 'เล่าสั้นๆ ว่าเหตุการณ์อะไรทำให้รู้สึกแบบนี้',
    reflect: 'ให้ AI สะท้อน',
    reflecting: 'กำลังสะท้อน...',
    result: 'ผลลัพธ์',
    copy: 'คัดลอก',
    copied: 'คัดลอกแล้ว',
    langLabel: 'ภาษา',
    betaPill: 'beta',
    freeBeta: 'ฟรีช่วงเบต้า · ไม่ต้องสมัครสมาชิก',
    historyTitle: 'ประวัติ',
    historyEmpty: 'ยังไม่มีประวัติ',
    historyLoad: 'เปิด',
    historyDelete: 'ลบ',
    historyClear: 'ล้างทั้งหมด',
    questionLabel: 'คำถาม',
    sampleAnswerLabel: 'ตัวอย่างคำตอบ',
    showSample: 'ดูคำตอบ',
    hideSample: 'ซ่อนคำตอบ',
    resumeChanges: 'สิ่งที่ปรับ',
    resumeMissing: 'ข้อมูลที่ควรเติม',
    resumeAts: 'คะแนน ATS (AI ประเมินคร่าวๆ)',
    journalPattern: 'รูปแบบความคิดที่เห็น',
    journalAffirmations: 'มองอีกมุม',
    journalQuestions: 'ลองถามตัวเอง',
    journalSupport: 'ถ้าตอนนี้คุณหรือใครไม่ปลอดภัย โปรดคุยกับคนที่ไว้ใจ หรือโทรเบอร์ฉุกเฉินในพื้นที่ของคุณทันที',
    errLimitAddress: 'วันนี้คุณใช้สิทธิ์ฟรีครบแล้ว พรุ่งนี้กลับมาใช้ได้อีก',
    errLimitDay: 'วันนี้มีคนใช้เต็มโควตาฟรีของทั้งเว็บแล้ว พรุ่งนี้กลับมาลองใหม่ได้เลย',
    errOffTopic: 'เครื่องมือนี้ช่วยได้เฉพาะเรื่องงานและอาชีพ ลองปรับข้อความแล้วส่งอีกครั้ง',
    errInput: 'ข้อความยาวเกินหรือยังกรอกไม่ครบ ลองแก้แล้วส่งอีกครั้ง',
    errBullets: 'ใส่ได้ไม่เกิน 10 บรรทัด บรรทัดละไม่เกิน 300 ตัวอักษร',
    errUnavailable: 'ตอนนี้ AI ยังตอบไม่ได้ รอสักครู่แล้วลองใหม่',
    needBullets: 'ใส่ bullet อย่างน้อย 1 บรรทัดก่อน',
    needRole: 'ใส่ตำแหน่งก่อน',
    needEvent: 'เล่าก่อนว่าเกิดอะไรขึ้น',
    privacy: 'ข้อความจะถูกส่งให้ AI ของ DeepSeek เพื่อสร้างคำตอบ เราไม่เก็บข้อความไว้ ประวัติอยู่ในเบราว์เซอร์ของคุณเท่านั้น อย่าใส่ข้อมูลลับ',
  },
  en: {
    appTitle: 'Phlik Career',
    tagline: 'AI to help you switch jobs — not to talk you into quitting',
    hero: 'AI to help you switch jobs — not to talk you into quitting',
    heroSub: 'Polish your resume · prep for interviews · journal your career. Runs on the web, no install needed.',
    freeBetaPill: 'free during beta',
    multiLangPill: '🇹🇭 TH · 🇬🇧 EN · 🇲🇽 ES · 🇨🇳 ZH',
    cardResumeTitle: 'Polish resume',
    cardResumeDesc: 'Drop bullets → AI rewrites with ATS scoring + tone control.',
    cardInterviewTitle: 'Interview prep',
    cardInterviewDesc: 'Role + industry → 8 likely questions with sample answers.',
    cardJournalTitle: 'Career journal',
    cardJournalDesc: '5-minute reflection. Mood + event → AI sees the pattern.',
    ctaOpen: 'open →',
    navResume: 'resume',
    navInterview: 'interview',
    navJournal: 'journal',
    footerStudio: 'a Kasion app',
    ctaResume: 'Polish resume',
    ctaInterview: 'Interview prep',
    ctaJournal: 'Career journal',
    resumeHeadline: 'Drop your resume bullets — AI polishes them',
    resumeSub: 'ATS score + bullet rewrites + tone adjust',
    resumeCurrentRole: 'Current role',
    resumeTargetRole: 'Target role',
    resumeBullets: 'Current bullets (one per line)',
    resumeBulletsHint: 'One bullet per line',
    resumeTone: 'Tone',
    toneProfessional: 'Professional',
    toneCasual: 'Casual',
    polish: 'Polish',
    polishing: 'Polishing...',
    interviewHeadline: 'AI Interview Coach',
    interviewSub: 'Role + industry → AI generates questions + sample answers',
    interviewRole: 'Role',
    interviewIndustry: 'Industry / company',
    interviewSalaryMin: 'Target salary min (THB)',
    interviewSalaryMax: 'Target salary max (THB · optional)',
    generate: 'Generate',
    generating: 'Generating...',
    journalHeadline: '5-minute career journal',
    journalSub: 'Mood + event → AI reflects',
    journalMood: 'Mood today',
    journalEvent: 'What happened?',
    journalEventHint: 'Briefly: what triggered this feeling?',
    reflect: 'Get AI reflection',
    reflecting: 'Reflecting...',
    result: 'Result',
    copy: 'Copy',
    copied: 'Copied',
    langLabel: 'Language',
    betaPill: 'beta',
    freeBeta: 'Free during beta · no signup required',
    historyTitle: 'History',
    historyEmpty: 'No history yet',
    historyLoad: 'Open',
    historyDelete: 'Delete',
    historyClear: 'Clear all',
    questionLabel: 'Question',
    sampleAnswerLabel: 'Sample answer',
    showSample: 'Show answer',
    hideSample: 'Hide answer',
    resumeChanges: 'What changed',
    resumeMissing: 'Worth adding',
    resumeAts: 'ATS score (rough AI estimate)',
    journalPattern: 'Pattern',
    journalAffirmations: 'Another way to see it',
    journalQuestions: 'Ask yourself',
    journalSupport: 'If you or somebody else is not safe right now, please talk to a person you trust or call your local emergency number.',
    errLimitAddress: 'You have used your free tries for today. Come back tomorrow for more.',
    errLimitDay: 'Today’s free tries for the whole site are used up. Please come back tomorrow.',
    errOffTopic: 'This tool only helps with jobs and careers. Change the text and try again.',
    errInput: 'Something is missing or too long. Change it and try again.',
    errBullets: 'Use up to 10 bullets with up to 300 characters each.',
    errUnavailable: 'The AI cannot answer right now. Please try again in a moment.',
    needBullets: 'Add at least one bullet first',
    needRole: 'Add a role first',
    needEvent: 'Tell what happened first',
    privacy: 'Your text is sent to the AI of DeepSeek to create the answer. We do not store it; the history stays in your browser. Leave out anything confidential.',
  },
  es: {
    appTitle: 'Phlik Career',
    tagline: 'IA que te ayuda a cambiar de trabajo — no te dice que renuncies',
    hero: 'IA que te ayuda a cambiar de trabajo — no te dice que renuncies',
    heroSub: 'Pulir CV · prep entrevistas · diario de carrera. En la web, sin instalación.',
    freeBetaPill: 'gratis en beta',
    multiLangPill: '🇹🇭 TH · 🇬🇧 EN · 🇲🇽 ES · 🇨🇳 ZH',
    cardResumeTitle: 'Pulir CV',
    cardResumeDesc: 'Pega bullets → IA reescribe con puntaje ATS + control de tono.',
    cardInterviewTitle: 'Prep entrevista',
    cardInterviewDesc: 'Rol + industria → 8 preguntas probables con respuestas modelo.',
    cardJournalTitle: 'Diario de carrera',
    cardJournalDesc: 'Reflexión de 5 min. Ánimo + evento → IA ve el patrón.',
    ctaOpen: 'abrir →',
    navResume: 'cv',
    navInterview: 'entrevista',
    navJournal: 'diario',
    footerStudio: 'una app de Kasion',
    ctaResume: 'Pulir CV',
    ctaInterview: 'Prep entrevista',
    ctaJournal: 'Diario',
    resumeHeadline: 'Pega tus bullets — la IA los pule',
    resumeSub: 'Puntaje ATS + reescritura + tono',
    resumeCurrentRole: 'Rol actual',
    resumeTargetRole: 'Rol objetivo',
    resumeBullets: 'Bullets actuales (uno por línea)',
    resumeBulletsHint: 'Un bullet por línea',
    resumeTone: 'Tono',
    toneProfessional: 'Profesional',
    toneCasual: 'Casual',
    polish: 'Pulir',
    polishing: 'Puliendo...',
    interviewHeadline: 'Coach de entrevistas IA',
    interviewSub: 'Rol + industria → IA genera preguntas + respuestas',
    interviewRole: 'Rol',
    interviewIndustry: 'Industria / empresa',
    interviewSalaryMin: 'Salario objetivo min (THB)',
    interviewSalaryMax: 'Salario objetivo max (THB · opcional)',
    generate: 'Generar',
    generating: 'Generando...',
    journalHeadline: 'Diario de carrera de 5 min',
    journalSub: 'Ánimo + evento → IA refleja',
    journalMood: 'Ánimo hoy',
    journalEvent: '¿Qué pasó?',
    journalEventHint: 'Cuenta brevemente qué provocó esta emoción',
    reflect: 'Obtener reflexión IA',
    reflecting: 'Reflexionando...',
    result: 'Resultado',
    copy: 'Copiar',
    copied: 'Copiado',
    langLabel: 'Idioma',
    betaPill: 'beta',
    freeBeta: 'Gratis en beta · sin registro',
    historyTitle: 'Historial',
    historyEmpty: 'Sin historial',
    historyLoad: 'Abrir',
    historyDelete: 'Eliminar',
    historyClear: 'Limpiar todo',
    questionLabel: 'Pregunta',
    sampleAnswerLabel: 'Respuesta modelo',
    showSample: 'Ver respuesta',
    hideSample: 'Ocultar respuesta',
    resumeChanges: 'Qué cambió',
    resumeMissing: 'Conviene agregar',
    resumeAts: 'Puntaje ATS (estimación aproximada de la IA)',
    journalPattern: 'Patrón',
    journalAffirmations: 'Otra forma de verlo',
    journalQuestions: 'Pregúntate',
    journalSupport: 'Si tú o alguien más está en peligro ahora, habla con una persona de confianza o llama al número de emergencias de tu zona.',
    errLimitAddress: 'Ya usaste tus intentos gratis de hoy. Vuelve mañana.',
    errLimitDay: 'Se agotaron los intentos gratis de hoy para todo el sitio. Vuelve mañana.',
    errOffTopic: 'Esta herramienta solo ayuda con temas de trabajo y carrera. Cambia el texto e inténtalo de nuevo.',
    errInput: 'Falta algo o es demasiado largo. Corrígelo e inténtalo de nuevo.',
    errBullets: 'Usa hasta 10 bullets de hasta 300 caracteres cada uno.',
    errUnavailable: 'La IA no puede responder ahora. Inténtalo de nuevo en un momento.',
    needBullets: 'Agrega al menos un bullet',
    needRole: 'Agrega un rol',
    needEvent: 'Cuenta primero qué pasó',
    privacy: 'Tu texto se envía a la IA de DeepSeek para crear la respuesta. No lo guardamos; el historial queda en tu navegador. No incluyas datos confidenciales.',
  },
  zh: {
    appTitle: '翻转职涯',
    tagline: 'AI 助你换工作 — 不是劝你辞职',
    hero: 'AI 助你换工作 — 不是劝你辞职',
    heroSub: '润色简历 · 面试准备 · 职涯日志。网页即用,免安装。',
    freeBetaPill: '测试期免费',
    multiLangPill: '🇹🇭 TH · 🇬🇧 EN · 🇲🇽 ES · 🇨🇳 ZH',
    cardResumeTitle: '润色简历',
    cardResumeDesc: '粘贴要点 → AI 重写,带 ATS 评分 + 语气调整。',
    cardInterviewTitle: '面试准备',
    cardInterviewDesc: '职位 + 行业 → 8 个可能的问题加范例答案。',
    cardJournalTitle: '职涯日志',
    cardJournalDesc: '5 分钟反思。心情 + 事件 → AI 看出规律。',
    ctaOpen: '打开 →',
    navResume: '简历',
    navInterview: '面试',
    navJournal: '日志',
    footerStudio: 'Kasion 的应用',
    ctaResume: '润色简历',
    ctaInterview: '面试准备',
    ctaJournal: '职涯日志',
    resumeHeadline: '粘贴简历要点 — AI 润色',
    resumeSub: 'ATS 评分 + 要点重写 + 语气调整',
    resumeCurrentRole: '当前职位',
    resumeTargetRole: '目标职位',
    resumeBullets: '当前要点 (每行一条)',
    resumeBulletsHint: '每行 = 一条要点',
    resumeTone: '语气',
    toneProfessional: '专业',
    toneCasual: '随性',
    polish: '润色',
    polishing: '正在润色...',
    interviewHeadline: 'AI 面试教练',
    interviewSub: '职位 + 行业 → AI 生成问题 + 范例答案',
    interviewRole: '职位',
    interviewIndustry: '行业 / 公司',
    interviewSalaryMin: '目标薪资 最低 (THB)',
    interviewSalaryMax: '目标薪资 最高 (THB · 可选)',
    generate: '生成',
    generating: '正在生成...',
    journalHeadline: '5 分钟职涯日志',
    journalSub: '心情 + 事件 → AI 反思',
    journalMood: '今天心情',
    journalEvent: '发生了什么?',
    journalEventHint: '简单说说是什么触发了这种感受',
    reflect: '获取 AI 反思',
    reflecting: '正在反思...',
    result: '结果',
    copy: '复制',
    copied: '已复制',
    langLabel: '语言',
    betaPill: '测试',
    freeBeta: '测试期免费 · 无需注册',
    historyTitle: '历史记录',
    historyEmpty: '暂无记录',
    historyLoad: '打开',
    historyDelete: '删除',
    historyClear: '全部清除',
    questionLabel: '问题',
    sampleAnswerLabel: '范例答案',
    showSample: '显示答案',
    hideSample: '隐藏答案',
    resumeChanges: '修改说明',
    resumeMissing: '建议补充',
    resumeAts: 'ATS 评分(AI 粗略估计)',
    journalPattern: '思维模式',
    journalAffirmations: '换个角度看',
    journalQuestions: '问问自己',
    journalSupport: '如果你或他人现在有危险,请马上联系信任的人,或拨打当地的紧急电话。',
    errLimitAddress: '你今天的免费次数已用完,明天再来吧。',
    errLimitDay: '今天全站的免费次数已用完,请明天再来。',
    errOffTopic: '这个工具只帮助处理工作和职业相关的内容,请修改后再试。',
    errInput: '内容缺失或过长,请修改后再试。',
    errBullets: '最多 10 条要点,每条最多 300 个字符。',
    errUnavailable: 'AI 暂时无法回答,请稍后再试。',
    needBullets: '请先填写至少一条要点',
    needRole: '请先填写职位',
    needEvent: '请先写下发生了什么',
    privacy: '你的文字会发送给 DeepSeek 的 AI 来生成回答。我们不保存这些内容,历史记录只存在你的浏览器里。请勿填写机密信息。',
  },
};

export function t(lang: Lang): Strings {
  return STRINGS[lang];
}
