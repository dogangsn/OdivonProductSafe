import { SupportedLang } from '../../core/i18n/i18n';

export const LANDING_LANGS = ['tr', 'en', 'de', 'fr', 'es', 'it', 'ar'] as const;
export type LandingLang = (typeof LANDING_LANGS)[number];
export type PlanKey = 'starter' | 'pro' | 'enterprise';

export const LANDING_NUMBER_LOCALE: Record<LandingLang, string> = {
  tr: 'tr-TR',
  en: 'en-GB',
  de: 'de-DE',
  fr: 'fr-FR',
  es: 'es-ES',
  it: 'it-IT',
  ar: 'ar-AE',
};

export interface LandingCopy {
  readonly seo: { readonly title: string; readonly description: string };
  readonly skip: string;
  readonly platform: string;
  readonly language: string;
  readonly themeLight: string;
  readonly themeDark: string;
  readonly login: string;
  readonly register: string;
  readonly goPanel: string;
  readonly nav: {
    readonly label: string;
    readonly modules: string;
    readonly matrix: string;
    readonly pricing: string;
    readonly how: string;
    readonly faq: string;
  };
  readonly hero: {
    readonly badge: string;
    readonly titleA: string;
    readonly titleB: string;
    readonly lead: string;
    readonly ctaTrial: string;
    readonly ctaPanel: string;
    readonly ctaPlans: string;
    readonly bullets: readonly string[];
    readonly stats: readonly { readonly value: string; readonly label: string }[];
  };
  readonly mock: {
    readonly aria: string;
    readonly live: string;
    readonly ready: string;
    readonly fullChain: string;
    readonly products: string;
    readonly allCurrent: string;
    readonly dossiers: string;
    readonly verifiedCount: string;
    readonly riskTitle: string;
    readonly verified: string;
    readonly rows: readonly [string, string, string];
    readonly audit: string;
    readonly version: string;
  };
  readonly highlights: readonly { readonly title: string; readonly text: string }[];
  readonly modules: {
    readonly eyebrow: string;
    readonly title: string;
    readonly lead: string;
    readonly items: readonly {
      readonly title: string;
      readonly text: string;
      readonly points: readonly string[];
    }[];
  };
  readonly pricing: {
    readonly eyebrow: string;
    readonly title: string;
    readonly lead: string;
    readonly monthly: string;
    readonly yearly: string;
    readonly save: string;
    readonly popular: string;
    readonly vat: string;
    readonly perMonth: string;
    readonly perYear: string;
    readonly monthlyEquivalent: string;
    readonly onRequest: string;
    readonly start: string;
    readonly choose: string;
    readonly trust: readonly [string, string, string];
    readonly plans: Record<
      PlanKey,
      { readonly name: string; readonly text: string; readonly features: readonly string[] }
    >;
  };
  readonly steps: {
    readonly eyebrow: string;
    readonly title: string;
    readonly items: readonly { readonly title: string; readonly text: string }[];
  };
  readonly faq: {
    readonly eyebrow: string;
    readonly title: string;
    readonly items: readonly { readonly q: string; readonly a: string }[];
  };
  readonly cta: {
    readonly title: string;
    readonly lead: string;
    readonly register: string;
    readonly login: string;
  };
  readonly footer: {
    readonly version: string;
    readonly tagline: string;
  };
}

export function isLandingLang(value: string | null | undefined): value is LandingLang {
  return Boolean(value && (LANDING_LANGS as readonly string[]).includes(value));
}

export function landingLangFor(lang: SupportedLang): LandingLang {
  return isLandingLang(lang) ? lang : 'en';
}

export function landingLangFromLocale(locale: string | undefined): LandingLang | null {
  if (!locale) return null;
  const base = locale.toLowerCase().split(/[-_]/)[0];
  return isLandingLang(base) ? base : null;
}

const TR: LandingCopy = {
  seo: {
    title: 'Odivon ProductSafe | Genel Ürün Güvenliği ve GPSR Uyumluluk Platformu',
    description:
      'AB GPSR 2023/988 ve 7223 sayılı Ürün Güvenliği Kanunu kapsamında ürün envanteri, risk kayıtları, tedarikçi test raporları, olay yönetimi ve geri çağırma süreçlerini tek merkezde yönetin.',
  },
  skip: 'Ana içeriğe geç',
  platform: 'Genel Ürün Güvenliği Platformu',
  language: 'Dil seçimi',
  themeLight: 'Açık temaya geç',
  themeDark: 'Koyu temaya geç',
  login: 'Giriş Yap',
  register: 'Ücretsiz Başla',
  goPanel: 'Panele Git',
  nav: {
    label: 'Sayfa içi gezinme',
    modules: 'Modüller',
    matrix: 'Uyum Radarı',
    pricing: 'Paketler',
    how: 'Nasıl Çalışır?',
    faq: 'SSS',
  },
  hero: {
    badge: 'AB GPSR 2023/988 · 7223 Sayılı Kanun Uyumlu',
    titleA: 'Ürün güvenliğini kanıtlayan dosya, ',
    titleB: 'tek merkezde ve denetime hazır.',
    lead:
      'Tüketici ürünleri envanterinden risk analizine, tedarikçi test raporlarından geri çağırma aksiyonlarına kadar tüm ürün güvenliği ve piyasa gözetimi kayıtlarını eksiksiz izleyin.',
    ctaTrial: '14 Gün Ücretsiz Dene',
    ctaPanel: 'Çalışma Alanına Git',
    ctaPlans: 'Paketleri incele',
    bullets: ['Kredi kartı gerekmez', 'AB GPSR & 7223 hazır şablonlar', 'Anında denetim izi'],
    stats: [
      { value: '2023/988', label: 'AB GPSR uyumlu' },
      { value: '5', label: 'Entegre güvenlik modülü' },
      { value: '7/24', label: 'İzlenebilir kanıt zinciri' },
    ],
  },
  mock: {
    aria: 'Odivon ProductSafe ürün güvenliği ve GPSR uyum radarı önizlemesi',
    live: 'Canlı',
    ready: 'GPSR Hazır',
    fullChain: 'Tam kanıt zinciri',
    products: 'Ürünler',
    allCurrent: 'Tümü güncel',
    dossiers: 'Kanıt Dosyası',
    verifiedCount: 'Doğrulandı',
    riskTitle: 'Ürün Güvenliği Uyum Matrisi',
    verified: 'Denetime Hazır',
    rows: [
      'Teknik dosya & GTIN izlenebilirliği',
      'Tedarikçi LVD / EMC / REACH raporları',
      'Olay, şikâyet & geri çağırma hazırlığı',
    ],
    audit: 'Tüm partiler ve tedarikçi belgeleri güncel',
    version: 'GPSR 2023/988',
  },
  highlights: [
    { title: 'GPSR 2023/988 & 7223', text: 'AB ve Türkiye genel ürün güvenliği gereksinimleriyle tam uyum' },
    { title: 'Tehlike & Risk Kaydı', text: 'Tüketici risklerini puanlayın, azaltıcı aksiyonları izleyin' },
    { title: 'Tedarikçi Kanıt Arşivi', text: 'Test raporu, sertifika ve son geçerlilik tarihi takibi' },
    { title: 'Hızlı Geri Çağırma', text: 'Parti bazlı blokaj, dağıtıcı ve tüketici bildirim akışı' },
  ],
  modules: {
    eyebrow: 'Uçtan Uca Ürün Güvenliği',
    title: 'Denetimden geri çağırmaya eksiksiz kontrol',
    lead: 'İmalatçı, ithalatçı, yetkili temsilci ve dağıtıcılar için tek çalışma alanı.',
    items: [
      {
        title: 'Ürün Envanteri & İzlenebilirlik',
        text: 'GTIN, model kodu, parti numarası, hedef pazar ve yaş grubu bilgileriyle tüm ürün ailesini tek listede tutun.',
        points: ['Model ve seri izlenebilirliği', 'AB sorumlu kişi / ithalatçı kaydı', 'Çoklu pazar etiket takibi'],
      },
      {
        title: 'Ürün Risk Kayıtları',
        text: 'Mekanik, termal, elektriksel ve kimyasal tehlikeleri derecelendirin; risk azaltma aksiyonlarını sorumlu kişilere atayın.',
        points: ['Tehlike ve risk skoru matrisi', 'Önleyici aksiyon ve son tarih', 'Revizyon ve onay geçmişi'],
      },
      {
        title: 'Tedarikçi Kanıtları',
        text: 'LVD, EMC, RoHS, REACH ve laboratuvar test raporlarını ürünlerle eşleştirin; süresi dolan belgeler için erken uyarı alın.',
        points: ['Belge geçerlilik takibi', 'Tedarikçi uygunluk beyanları', 'Denetime hazır kanıt paketi'],
      },
      {
        title: 'Olay ve Şikâyet Yönetimi',
        text: 'Tüketici şikâyetlerini, saha gözlemlerini ve ciddi güvenlik sinyallerini kök neden analiziyle kayıt altına alın.',
        points: ['Ciddiyet sınıflandırması', 'Etkilenen seri / adet tespiti', 'Safety Gate bildirim hazırlığı'],
      },
      {
        title: 'Geri Çağırma Yönetimi',
        text: 'Etkilenen partileri anında izole edin; dağıtıcı bildirimlerini, satış durdurma ve tüketici telafi adımlarını yönetin.',
        points: ['Parti (LOT) kapsam belirleme', 'Düzeltici faaliyet planı', 'Kapanış ve etkinlik doğrulaması'],
      },
      {
        title: 'Denetim İzi & Raporlama',
        text: 'Piyasa gözetimi denetimlerinde her ürün için zaman damgalı teknik dosya ve değişiklik geçmişini saniyeler içinde sunun.',
        points: ['Değişmez işlem geçmişi', 'Rol bazlı ekip yetkilendirme', 'Hızlı dışa aktarım'],
      },
    ],
  },
  pricing: {
    eyebrow: 'Şeffaf Fiyatlandırma',
    title: 'İşletmenizin ölçeğine uygun paket',
    lead: '14 gün ücretsiz deneyin. İstediğiniz zaman plan değiştirin veya iptal edin.',
    monthly: 'Aylık',
    yearly: 'Yıllık',
    save: '{pct} tasarruf',
    popular: 'En Popüler',
    vat: '+ KDV',
    perMonth: '/ ay',
    perYear: '/ yıl',
    monthlyEquivalent: 'Aylık {price} karşılığı',
    onRequest: 'Teklif Alın',
    start: 'Ücretsiz Başla',
    choose: 'Planı Seç',
    trust: ['14 gün kredi kartı gerekmez', 'İstediğiniz zaman iptal', 'KVKK & güvenli bulut altyapısı'],
    plans: {
      starter: {
        name: 'Başlangıç',
        text: 'Küçük üretici ve e-ticaret markaları için temel ürün güvenliği takibi.',
        features: ['50 aktif ürün dosyası', 'Risk kayıtları & temel kanıt arşivi', '2 kullanıcı', 'E-posta desteği'],
      },
      pro: {
        name: 'Profesyonel',
        text: 'AB ihracatı yapan imalatçı ve ithalatçılar için tam GPSR iş akışı.',
        features: [
          'Sınırsız ürün & tedarikçi kanıtı',
          'Olay, şikâyet & geri çağırma modülü',
          '10 kullanıcı & rol bazlı yetki',
          'Öncelikli destek & denetim raporu',
        ],
      },
      enterprise: {
        name: 'Kurumsal',
        text: 'Çoklu marka, tesis ve uluslararası dağıtım ağları için özel ölçek.',
        features: [
          'Sınırsız ürün, tesis ve kullanıcı',
          'Özel entegrasyon & API erişimi',
          'SLA ve özel müşteri temsilcisi',
          'Çoklu ülke mevzuat danışmanlığı',
        ],
      },
    },
  },
  steps: {
    eyebrow: '3 Adımda Başlayın',
    title: 'Dakikalar içinde denetime hazır olun',
    items: [
      {
        title: 'Ürünlerinizi Ekleyin',
        text: 'GTIN, model, hedef pazar ve sorumlu kişi bilgileriyle ürün envanterinizi oluşturun.',
      },
      {
        title: 'Risk ve Kanıtları Bağlayın',
        text: 'Tehlike analizlerini yapın, tedarikçi test raporlarını ve sertifikaları dosyalara ekleyin.',
      },
      {
        title: 'Piyasa Gözetimine Hazır Olun',
        text: 'Olayları anlık izleyin, gerekirse geri çağırma aksiyonunu başlatın ve denetim dosyanızı tek tıkla sunun.',
      },
    ],
  },
  faq: {
    eyebrow: 'Sıkça Sorulan Sorular',
    title: 'ProductSafe hakkında merak edilenler',
    items: [
      {
        q: 'Odivon ProductSafe hangi mevzuatlara uygundur?',
        a: 'Avrupa Birliği Genel Ürün Güvenliği Tüzüğü (GPSR – AB 2023/988) ve Türkiye 7223 sayılı Ürün Güvenliği ve Teknik Düzenlemeler Kanunu gereksinimlerini karşılayacak şekilde tasarlanmıştır.',
      },
      {
        q: 'Kimler Odivon ProductSafe kullanmalıdır?',
        a: 'AB veya Türkiye pazarına tüketici ürünü sunan imalatçılar, ithalatçılar, yetkili temsilciler, e-ticaret satıcıları ve kalite/uyumluluk ekipleri için uygundur.',
      },
      {
        q: 'Tedarikçi test raporlarının geçerlilik sürelerini takip edebilir miyim?',
        a: 'Evet. Her ürün ve tedarikçi için LVD, EMC, REACH, RoHS ve laboratuvar raporlarını son geçerlilik tarihleriyle kaydedip süresi yaklaşan belgeler için aksiyon planlayabilirsiniz.',
      },
      {
        q: 'Geri çağırma sürecinde neleri yönetebilirim?',
        a: 'Etkilenen parti (LOT) aralığını, satış durdurma kararlarını, dağıtıcı/tüketici bildirimlerini ve düzeltici faaliyet adımlarını tek denetim izinde kayıt altına alabilirsiniz.',
      },
      {
        q: '14 günlük deneme için kredi kartı gerekiyor mu?',
        a: 'Hayır. Kredi kartı bilgisi girmeden hesabınızı oluşturabilir, tüm modülleri 14 gün boyunca ücretsiz deneyebilirsiniz.',
      },
    ],
  },
  cta: {
    title: 'Ürün güvenliği dosyalarınızı bugün dijitalleştirin',
    lead: 'GPSR 2023/988 ve piyasa gözetimi denetimlerinde ekibiniz her zaman bir adım önde olsun.',
    register: '14 Gün Ücretsiz Başla',
    login: 'Giriş Yap',
  },
  footer: {
    version: 'Sürüm',
    tagline: 'Odivon Genel Ürün Güvenliği (GPSR) ve Piyasa Gözetimi Platformu.',
  },
};

const EN: LandingCopy = {
  seo: {
    title: 'Odivon ProductSafe | General Product Safety & GPSR Compliance Platform',
    description:
      'Manage consumer product inventory, EU GPSR 2023/988 risk registers, supplier test reports, incident tracking and product recalls in one audit-ready platform.',
  },
  skip: 'Skip to main content',
  platform: 'General Product Safety Platform',
  language: 'Select language',
  themeLight: 'Switch to light theme',
  themeDark: 'Switch to dark theme',
  login: 'Sign In',
  register: 'Start Free',
  goPanel: 'Open Workspace',
  nav: {
    label: 'Page navigation',
    modules: 'Modules',
    matrix: 'Compliance Radar',
    pricing: 'Pricing',
    how: 'How It Works',
    faq: 'FAQ',
  },
  hero: {
    badge: 'EU GPSR 2023/988 · Market Surveillance Ready',
    titleA: 'Every proof of product safety, ',
    titleB: 'in one audit-ready workspace.',
    lead:
      'Track consumer product inventories, hazard risk assessments, supplier lab certificates, consumer incidents and recall workflows with a complete audit trail.',
    ctaTrial: 'Start 14-Day Free Trial',
    ctaPanel: 'Open Workspace',
    ctaPlans: 'View pricing',
    bullets: ['No credit card required', 'EU GPSR 2023/988 templates', 'Full audit trail'],
    stats: [
      { value: '2023/988', label: 'EU GPSR aligned' },
      { value: '5', label: 'Integrated safety modules' },
      { value: '24/7', label: 'Traceable evidence chain' },
    ],
  },
  mock: {
    aria: 'Odivon ProductSafe compliance radar preview',
    live: 'Live',
    ready: 'GPSR Ready',
    fullChain: 'Complete evidence chain',
    products: 'Products',
    allCurrent: 'All up to date',
    dossiers: 'Evidence Files',
    verifiedCount: 'Verified',
    riskTitle: 'Product Safety Compliance Matrix',
    verified: 'Audit Ready',
    rows: [
      'Technical dossier & GTIN traceability',
      'Supplier LVD / EMC / REACH reports',
      'Incidents, complaints & recall readiness',
    ],
    audit: 'All batches and supplier certificates are current',
    version: 'GPSR 2023/988',
  },
  highlights: [
    { title: 'EU GPSR 2023/988', text: 'Built for European and national general product safety rules' },
    { title: 'Risk Register', text: 'Score consumer hazards and track mitigation actions' },
    { title: 'Supplier Evidence', text: 'Store lab reports, declarations and expiry reminders' },
    { title: 'Rapid Recalls', text: 'Isolate affected lots and coordinate corrective actions' },
  ],
  modules: {
    eyebrow: 'End-to-End Product Safety',
    title: 'Complete control from risk analysis to recall',
    lead: 'One workspace for manufacturers, importers, responsible persons and distributors.',
    items: [
      {
        title: 'Product Inventory & Traceability',
        text: 'Maintain GTIN, model codes, batch numbers, target markets and age ratings in one structured catalog.',
        points: ['Model & lot traceability', 'EU Responsible Person records', 'Multi-market labeling'],
      },
      {
        title: 'Product Risk Register',
        text: 'Evaluate mechanical, thermal, electrical and chemical hazards and assign mitigation owners.',
        points: ['Hazard & severity scoring', 'Mitigation due dates', 'Revision & approval history'],
      },
      {
        title: 'Supplier Evidence',
        text: 'Link LVD, EMC, RoHS, REACH and lab test reports to products and get ahead of expiring documents.',
        points: ['Certificate validity tracking', 'Supplier declarations', 'Audit-ready evidence packs'],
      },
      {
        title: 'Incidents & Complaints',
        text: 'Log consumer complaints, field observations and safety signals with root-cause tracking.',
        points: ['Severity classification', 'Affected batch & unit counts', 'Safety Gate notification prep'],
      },
      {
        title: 'Recall Management',
        text: 'Quarantine affected lots fast and orchestrate distributor notices, stop-sale and consumer remedies.',
        points: ['Lot scope definition', 'Corrective action plans', 'Closure verification'],
      },
      {
        title: 'Audit Trail & Reporting',
        text: 'Present timestamped technical files and change logs to market surveillance authorities in seconds.',
        points: ['Immutable activity log', 'Role-based access control', 'Fast exports'],
      },
    ],
  },
  pricing: {
    eyebrow: 'Transparent Pricing',
    title: 'Plans that scale with your catalog',
    lead: 'Try free for 14 days. Upgrade, downgrade or cancel anytime.',
    monthly: 'Monthly',
    yearly: 'Yearly',
    save: 'Save {pct}',
    popular: 'Most Popular',
    vat: '+ VAT',
    perMonth: '/ mo',
    perYear: '/ yr',
    monthlyEquivalent: 'Equivalent to {price}/mo',
    onRequest: 'Contact Sales',
    start: 'Start Free',
    choose: 'Choose Plan',
    trust: ['No card needed for 14 days', 'Cancel anytime', 'Secure cloud infrastructure'],
    plans: {
      starter: {
        name: 'Starter',
        text: 'Essential product safety tracking for growing brands and sellers.',
        features: ['50 active product dossiers', 'Risk register & evidence archive', '2 team members', 'Email support'],
      },
      pro: {
        name: 'Professional',
        text: 'Full EU GPSR workflow for manufacturers and importers.',
        features: [
          'Unlimited products & supplier evidence',
          'Incidents, complaints & recall module',
          '10 users & role-based permissions',
          'Priority support & audit exports',
        ],
      },
      enterprise: {
        name: 'Enterprise',
        text: 'Custom scale for multi-brand manufacturers and global distributors.',
        features: [
          'Unlimited products, sites & users',
          'Custom integrations & API access',
          'Dedicated SLA & account manager',
          'Multi-jurisdiction compliance support',
        ],
      },
    },
  },
  steps: {
    eyebrow: 'Get Started in 3 Steps',
    title: 'Audit-ready in minutes',
    items: [
      { title: 'Add Your Products', text: 'Register GTIN, model codes, target markets and responsible person details.' },
      { title: 'Link Risks & Evidence', text: 'Document hazard assessments and attach supplier test reports and certificates.' },
      { title: 'Stay Surveillance Ready', text: 'Monitor incidents in real time, execute recalls fast and export audit dossiers.' },
    ],
  },
  faq: {
    eyebrow: 'Frequently Asked Questions',
    title: 'Everything about Odivon ProductSafe',
    items: [
      {
        q: 'Which regulations does Odivon ProductSafe cover?',
        a: 'It is designed around the EU General Product Safety Regulation (GPSR – EU 2023/988) and national market surveillance frameworks including Turkey Law No. 7223.',
      },
      {
        q: 'Who should use Odivon ProductSafe?',
        a: 'Manufacturers, importers, EU responsible persons, e-commerce brands and quality/compliance teams placing consumer products on the market.',
      },
      {
        q: 'Can I track expiry dates for supplier lab reports?',
        a: 'Yes. Link LVD, EMC, REACH, RoHS and lab reports with validity dates so your team renews evidence before expiration.',
      },
      {
        q: 'How does recall management work?',
        a: 'Define affected lot ranges, track internal blocks, distributor notifications, consumer warnings and corrective action closure in one audit trail.',
      },
      {
        q: 'Is a credit card required for the 14-day trial?',
        a: 'No. Create your workspace without a credit card and explore every module free for 14 days.',
      },
    ],
  },
  cta: {
    title: 'Digitize your product safety dossiers today',
    lead: 'Keep your compliance team ahead of EU GPSR 2023/988 and market surveillance inspections.',
    register: 'Start 14-Day Free Trial',
    login: 'Sign In',
  },
  footer: {
    version: 'Version',
    tagline: 'Odivon General Product Safety (GPSR) & Market Surveillance Platform.',
  },
};

const DE: LandingCopy = {
  ...EN,
  seo: {
    title: 'Odivon ProductSafe | Produktsicherheit & EU-GPSR-Plattform',
    description:
      'Verwalten Sie Produktbestand, EU-GPSR 2023/988 Risikoanalysen, Lieferantennachweise, Vorfälle und Rückrufe auf einer prüfsicheren Plattform.',
  },
  skip: 'Zum Hauptinhalt springen',
  platform: 'Plattform für Produktsicherheit (GPSR)',
  language: 'Sprache wählen',
  login: 'Anmelden',
  register: 'Kostenlos starten',
  goPanel: 'Zum Arbeitsbereich',
  nav: { label: 'Seitennavigation', modules: 'Module', matrix: 'Compliance-Radar', pricing: 'Preise', how: 'So funktioniert es', faq: 'FAQ' },
  hero: {
    ...EN.hero,
    badge: 'EU-GPSR 2023/988 · Marktüberwachungsbereit',
    titleA: 'Alle Nachweise zur Produktsicherheit, ',
    titleB: 'zentral und prüfbereit.',
    lead: 'Verwalten Sie Produktinventar, Gefahrenanalysen, Prüfberichte von Lieferanten, Verbraucherbeschwerden und Rückrufaktionen in einem lückenlosen Prüfpfad.',
    ctaTrial: '14 Tage kostenlos testen',
    ctaPanel: 'Arbeitsbereich öffnen',
    ctaPlans: 'Preise ansehen',
  },
  cta: {
    title: 'Digitalisieren Sie Ihre Produktsicherheitsakten noch heute',
    lead: 'Bleiben Sie bei EU-GPSR 2023/988 und Marktüberwachungsprüfungen immer einen Schritt voraus.',
    register: '14 Tage kostenlos testen',
    login: 'Anmelden',
  },
};

const FR: LandingCopy = {
  ...EN,
  seo: {
    title: 'Odivon ProductSafe | Sécurité Générale des Produits & GPSR',
    description:
      'Gérez votre inventaire produits, registre des risques GPSR 2023/988, preuves fournisseurs, incidents et rappels sur une plateforme prête pour audit.',
  },
  skip: 'Aller au contenu principal',
  platform: 'Plateforme Sécurité Produits (GPSR)',
  language: 'Choisir la langue',
  login: 'Connexion',
  register: 'Essai gratuit',
  goPanel: 'Ouvrir l’espace',
  nav: { label: 'Navigation', modules: 'Modules', matrix: 'Radar conformité', pricing: 'Tarifs', how: 'Fonctionnement', faq: 'FAQ' },
  hero: {
    ...EN.hero,
    badge: 'UE GPSR 2023/988 · Prêt pour la surveillance du marché',
    titleA: 'Toutes les preuves de sécurité produit, ',
    titleB: 'au même endroit, prêtes pour l’audit.',
    lead: 'Centralisez inventaire produits, analyses de risques, rapports d’essais fournisseurs, incidents consommateurs et procédures de rappel.',
    ctaTrial: 'Essai gratuit 14 jours',
    ctaPanel: 'Ouvrir l’espace',
    ctaPlans: 'Voir les tarifs',
  },
  cta: {
    title: 'Digitalisez vos dossiers de sécurité produit dès aujourd’hui',
    lead: 'Gardez une longueur d’avance sur le règlement UE GPSR 2023/988.',
    register: 'Essai gratuit 14 jours',
    login: 'Connexion',
  },
};

const ES: LandingCopy = {
  ...EN,
  seo: {
    title: 'Odivon ProductSafe | Seguridad General de Productos y GPSR',
    description:
      'Gestiona inventario de productos, registro de riesgos UE GPSR 2023/988, evidencias de proveedores, incidentes y retiradas en una sola plataforma.',
  },
  skip: 'Ir al contenido principal',
  platform: 'Plataforma de Seguridad de Productos (GPSR)',
  language: 'Seleccionar idioma',
  login: 'Iniciar sesión',
  register: 'Empezar gratis',
  goPanel: 'Ir al panel',
  nav: { label: 'Navegación', modules: 'Módulos', matrix: 'Radar de cumplimiento', pricing: 'Planes', how: 'Cómo funciona', faq: 'Preguntas' },
  hero: {
    ...EN.hero,
    badge: 'UE GPSR 2023/988 · Listo para vigilancia del mercado',
    titleA: 'Toda la evidencia de seguridad del producto, ',
    titleB: 'en un solo centro listo para auditoría.',
    lead: 'Controla inventario, evaluaciones de riesgo, informes de laboratorio de proveedores, incidencias y retiradas de mercado con trazabilidad total.',
    ctaTrial: 'Prueba gratis 14 días',
    ctaPanel: 'Ir al panel',
    ctaPlans: 'Ver planes',
  },
  cta: {
    title: 'Digitaliza hoy tus expedientes de seguridad de producto',
    lead: 'Mantén a tu equipo siempre preparado para el reglamento UE GPSR 2023/988.',
    register: 'Prueba gratis 14 días',
    login: 'Iniciar sesión',
  },
};

const IT: LandingCopy = {
  ...EN,
  seo: {
    title: 'Odivon ProductSafe | Sicurezza Generale dei Prodotti e GPSR',
    description:
      'Gestisci inventario prodotti, registro rischi UE GPSR 2023/988, certificati fornitori, segnalazioni e richiami di mercato in un’unica piattaforma.',
  },
  skip: 'Vai al contenuto principale',
  platform: 'Piattaforma Sicurezza Prodotti (GPSR)',
  language: 'Seleziona lingua',
  login: 'Accedi',
  register: 'Inizia gratis',
  goPanel: 'Apri area di lavoro',
  nav: { label: 'Navigazione', modules: 'Moduli', matrix: 'Radar conformità', pricing: 'Piani', how: 'Come funziona', faq: 'FAQ' },
  hero: {
    ...EN.hero,
    badge: 'UE GPSR 2023/988 · Pronto per vigilanza del mercato',
    titleA: 'Ogni prova di sicurezza prodotto, ',
    titleB: 'in un unico spazio pronto per l’audit.',
    lead: 'Gestisci inventario prodotti, valutazione dei rischi, report di laboratorio dei fornitori, reclami e richiami con tracciabilità completa.',
    ctaTrial: 'Prova gratis 14 giorni',
    ctaPanel: 'Apri area di lavoro',
    ctaPlans: 'Vedi i piani',
  },
  cta: {
    title: 'Digitalizza oggi i fascicoli di sicurezza prodotto',
    lead: 'Prepara il tuo team al regolamento UE GPSR 2023/988 e alle ispezioni di mercato.',
    register: 'Prova gratis 14 giorni',
    login: 'Accedi',
  },
};

const AR: LandingCopy = {
  ...EN,
  seo: {
    title: 'Odivon ProductSafe | منصة سلامة المنتجات والامتثال لـ GPSR',
    description:
      'أدر مخزون المنتجات، سجل المخاطر وفق لائحة GPSR 2023/988 الأوروبية، تقارير الموردين، الحوادث وسحب المنتجات في منصة واحدة جاهزة للتدقيق.',
  },
  skip: 'الانتقال إلى المحتوى الرئيسي',
  platform: 'منصة السلامة العامة للمنتجات',
  language: 'اختر اللغة',
  themeLight: 'التبديل إلى الوضع الفاتح',
  themeDark: 'التبديل إلى الوضع الداكن',
  login: 'تسجيل الدخول',
  register: 'ابدأ مجاناً',
  goPanel: 'فتح لوحة التحكم',
  nav: { label: 'التنقل في الصفحة', modules: 'الوحدات', matrix: 'رادار الامتثال', pricing: 'الباقات', how: 'كيف يعمل', faq: 'الأسئلة الشائعة' },
  hero: {
    ...EN.hero,
    badge: 'متوافق مع لائحة GPSR 2023/988 الأوروبية',
    titleA: 'ملف إثبات سلامة المنتجات، ',
    titleB: 'في مركز واحد جاهز للتدقيق.',
    lead: 'تابع مخزون المنتجات، تقييمات المخاطر، تقارير مختبرات الموردين، شكاوى المستهلكين وإجراءات سحب المنتجات بسجل تدقيق متكامل.',
    ctaTrial: 'ابدأ تجربة مجانية 14 يوماً',
    ctaPanel: 'فتح لوحة التحكم',
    ctaPlans: 'عرض الباقات',
  },
  cta: {
    title: 'رقمن ملفات سلامة منتجاتك اليوم',
    lead: 'اجعل فريقك مستعداً دائماً لمتطلبات GPSR 2023/988 وتفتيش مراقبة السوق.',
    register: 'ابدأ تجربة مجانية 14 يوماً',
    login: 'تسجيل الدخول',
  },
};

export const LANDING_COPY: Record<LandingLang, LandingCopy> = {
  tr: TR,
  en: EN,
  de: DE,
  fr: FR,
  es: ES,
  it: IT,
  ar: AR,
};
