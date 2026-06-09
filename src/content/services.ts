/**
 * Services Content
 * Edit this file to add/modify/remove services.
 */

export interface Service {
  slug: string;
  icon: string;
  title: { en: string; ar: string };
  shortDescription: { en: string; ar: string };
  longDescription: { en: string; ar: string };
  features: { en: string[]; ar: string[] };
  image: string;
  category: 'digital' | 'consulting' | 'legal';
}

const services: Service[] = [
  {
    slug: 'custom-software-development',
    icon: 'monitor',
    title: {
      en: 'Custom Software Development',
      ar: 'تطوير البرمجيات المخصصة',
    },
    shortDescription: {
      en: 'Bespoke software solutions engineered around your operations, users, and growth goals, from enterprise platforms to mobile applications.',
      ar: 'حلول برمجية مخصصة تُصمم حول عملياتك ومستخدميك وأهداف النمو لديك، من منصات المؤسسات إلى تطبيقات الجوال.',
    },
    longDescription: {
      en: 'Our custom software development services deliver tailored solutions that align with your business processes, compliance needs, and long-term roadmap. We start by mapping workflows and user journeys, then design practical architectures that can scale without adding operational complexity. Using agile delivery, modern technology stacks, and rigorous quality assurance, we build secure, high-performance applications that continue to create measurable value after launch.',
      ar: 'تقدم خدمات تطوير البرمجيات المخصصة لدينا حلولاً مصممة خصيصاً لتتوافق مع عمليات عملك واحتياجات الامتثال وخارطة نموك على المدى الطويل. نبدأ بفهم سير العمل ورحلات المستخدمين، ثم نبني بنية عملية قابلة للتوسع دون إضافة تعقيد تشغيلي غير ضروري. وباعتماد منهجيات رشيقة وتقنيات حديثة وضمان جودة صارم، نطور تطبيقات آمنة وعالية الأداء تحقق قيمة قابلة للقياس بعد الإطلاق.',
    },
    features: {
      en: [
        'Full-stack web application development for internal teams and customer-facing products',
        'Native and cross-platform mobile apps with consistent user experiences',
        'API design, integrations, and microservices architecture',
        'Legacy system modernization with phased migration plans',
        'Quality assurance, automated testing, and release readiness checks',
        'DevOps and CI/CD pipeline setup for faster, safer deployments',
        'Role-based access, audit trails, and security-focused engineering',
        'Post-launch support, enhancements, and performance optimization',
      ],
      ar: [
        'تطوير تطبيقات ويب شاملة للفرق الداخلية والمنتجات الموجهة للعملاء',
        'تطبيقات جوال أصلية ومتعددة المنصات بتجربة استخدام متناسقة',
        'تصميم واجهات API والتكاملات وبنية الخدمات المصغرة',
        'تحديث الأنظمة القديمة بخطط انتقال مرحلية تقلل المخاطر',
        'ضمان الجودة والاختبار الآلي وفحص جاهزية الإطلاق',
        'إعداد DevOps وخطوط CI/CD لتسريع النشر بثقة',
        'صلاحيات مستخدمين وسجلات تدقيق وهندسة تراعي الأمان',
        'دعم ما بعد الإطلاق وتحسينات مستمرة للأداء',
      ],
    },
    image: '/images/services/software-dev.jpg',
    category: 'digital',
  },
  {
    slug: 'cloud-infrastructure',
    icon: 'cloud',
    title: {
      en: 'Cloud Infrastructure & DevOps',
      ar: 'البنية التحتية السحابية و DevOps',
    },
    shortDescription: {
      en: 'Scalable cloud solutions with automated infrastructure management, reliable deployments, stronger security, and controlled operating costs.',
      ar: 'حلول سحابية قابلة للتوسع مع إدارة آلية للبنية التحتية ونشر موثوق وأمان أقوى وتكاليف تشغيل منضبطة.',
    },
    longDescription: {
      en: 'Transform your infrastructure with a cloud-first approach that balances speed, resilience, and cost control. We design, migrate, and manage cloud environments on AWS, Azure, and GCP while applying proven practices for identity, networking, backup, scalability, and observability. Our DevOps model helps teams release faster, recover sooner, and understand system health through clear monitoring and operational dashboards.',
      ar: 'حوّل بنيتك التحتية من خلال نهج سحابي يوازن بين السرعة والمرونة وضبط التكلفة. نصمم وننقل وندير البيئات السحابية على AWS و Azure و GCP مع تطبيق ممارسات موثوقة للهوية والشبكات والنسخ الاحتياطي والتوسع والمراقبة. ويساعد نموذج DevOps فرقك على إطلاق التحديثات بسرعة أكبر، والتعافي من الأعطال بوقت أقصر، وفهم صحة الأنظمة عبر لوحات تشغيل واضحة.',
    },
    features: {
      en: [
        'Cloud migration strategy, readiness assessment, and execution planning',
        'Infrastructure as Code with Terraform, Pulumi, and repeatable environments',
        'Kubernetes, containers, and workload orchestration',
        'CI/CD automation with environment promotion and rollback practices',
        '24/7 monitoring, alerting, logging, and incident response workflows',
        'Cost optimization, budget controls, tagging, and governance policies',
        'Backup, disaster recovery, and business continuity planning',
        'Security hardening for networks, identities, secrets, and cloud services',
      ],
      ar: [
        'استراتيجية هجرة سحابية وتقييم جاهزية وخطة تنفيذ واضحة',
        'البنية التحتية كرمز باستخدام Terraform و Pulumi وبيئات قابلة للتكرار',
        'Kubernetes والحاويات وتنسيق أحمال العمل',
        'أتمتة خطوط CI/CD مع ترقية البيئات وخطط الرجوع',
        'مراقبة وتنبيهات وسجلات واستجابة للحوادث على مدار الساعة',
        'تحسين التكلفة وضبط الميزانيات والتوسيم وسياسات الحوكمة',
        'نسخ احتياطي وتعافي من الكوارث وخطط استمرارية الأعمال',
        'تقوية أمان الشبكات والهويات والأسرار والخدمات السحابية',
      ],
    },
    image: '/images/services/cloud.jpg',
    category: 'digital',
  },
  {
    slug: 'cybersecurity',
    icon: 'shield',
    title: {
      en: 'Cybersecurity Solutions',
      ar: 'حلول الأمن السيبراني',
    },
    shortDescription: {
      en: 'Comprehensive security services that protect digital assets through assessment, hardening, threat detection, compliance, and incident response.',
      ar: 'خدمات أمنية شاملة تحمي أصولك الرقمية عبر التقييم والتقوية وكشف التهديدات والامتثال والاستجابة للحوادث.',
    },
    longDescription: {
      en: 'Protect your organization with a multi-layered cybersecurity approach that covers people, processes, applications, and infrastructure. We identify exposure through assessments and penetration testing, then help reduce risk with secure architecture, monitoring, response playbooks, and compliance support. Our team works with regional and international standards so your security posture is practical, auditable, and aligned with business priorities.',
      ar: 'احمِ مؤسستك من خلال نهج أمني متعدد الطبقات يغطي الأشخاص والعمليات والتطبيقات والبنية التحتية. نحدد نقاط التعرض عبر التقييمات واختبارات الاختراق، ثم نساعد على تقليل المخاطر من خلال بنية آمنة ومراقبة مستمرة وخطط استجابة ودعم للامتثال. يعمل فريقنا وفق معايير إقليمية ودولية حتى يكون وضعك الأمني عملياً وقابلاً للتدقيق ومتوافقاً مع أولويات العمل.',
    },
    features: {
      en: [
        'Vulnerability assessments, penetration testing, and remediation guidance',
        'Security architecture design for applications, networks, and cloud systems',
        'Security Operations Center (SOC) monitoring and alert triage',
        'Compliance and regulatory consulting for industry requirements',
        'Employee security awareness training and phishing readiness',
        'Incident response, digital forensics, and recovery planning',
        'Identity, access management, and privileged account reviews',
        'Security policies, risk registers, and executive reporting',
      ],
      ar: [
        'تقييم الثغرات واختبار الاختراق مع إرشادات معالجة واضحة',
        'تصميم بنية أمان للتطبيقات والشبكات والأنظمة السحابية',
        'مراقبة مركز عمليات الأمان SOC وفرز التنبيهات',
        'استشارات الامتثال والمتطلبات التنظيمية حسب القطاع',
        'تدريب الموظفين على الوعي الأمني والاستعداد لهجمات التصيد',
        'استجابة للحوادث وتحقيق جنائي رقمي وخطط تعافٍ',
        'مراجعة الهويات وصلاحيات الوصول والحسابات الحساسة',
        'سياسات أمنية وسجل مخاطر وتقارير تنفيذية للإدارة',
      ],
    },
    image: '/images/services/cybersecurity.jpg',
    category: 'digital',
  },
  {
    slug: 'data-analytics',
    icon: 'bar-chart-2',
    title: {
      en: 'Data Analytics & AI',
      ar: 'تحليلات البيانات والذكاء الاصطناعي',
    },
    shortDescription: {
      en: 'Turn scattered data into actionable insights with analytics platforms, machine learning models, and AI-powered decision tools.',
      ar: 'حوّل البيانات المتفرقة إلى رؤى قابلة للتنفيذ عبر منصات التحليل ونماذج التعلم الآلي وأدوات القرار المدعومة بالذكاء الاصطناعي.',
    },
    longDescription: {
      en: 'Unlock the power of your data with analytics and AI services that make information easier to trust, explore, and act on. We build data pipelines, warehouses, dashboards, and models that support daily operations as well as strategic planning. From predictive analytics and natural language processing to responsible AI implementation, we help organizations make faster decisions backed by reliable evidence.',
      ar: 'أطلق قوة بياناتك من خلال خدمات التحليلات والذكاء الاصطناعي التي تجعل المعلومات أسهل في الثقة والفهم والاستخدام. نبني خطوط بيانات ومستودعات ولوحات متابعة ونماذج تدعم العمليات اليومية والتخطيط الاستراتيجي. ومن التحليلات التنبؤية ومعالجة اللغة الطبيعية إلى تطبيق الذكاء الاصطناعي بمسؤولية، نساعد المؤسسات على اتخاذ قرارات أسرع مدعومة بأدلة موثوقة.',
    },
    features: {
      en: [
        'Data warehouse, data lake, and analytics architecture',
        'Business intelligence dashboards with operational and executive views',
        'Predictive analytics, forecasting, and machine learning models',
        'Natural language processing for search, classification, and automation',
        'Computer vision solutions for inspection, detection, and workflow support',
        'AI strategy, governance, implementation, and model evaluation',
        'Data quality, cataloging, lineage, and reporting consistency',
        'Secure data access, role-based permissions, and privacy controls',
      ],
      ar: [
        'بنية مستودعات وبحيرات البيانات ومنصات التحليل',
        'لوحات ذكاء أعمال للمتابعة التشغيلية والتنفيذية',
        'تحليلات تنبؤية وتوقعات ونماذج تعلم آلي',
        'معالجة اللغة الطبيعية للبحث والتصنيف والأتمتة',
        'حلول رؤية حاسوبية للفحص والكشف ودعم سير العمل',
        'استراتيجية وحوكمة وتنفيذ وتقييم نماذج الذكاء الاصطناعي',
        'جودة بيانات وفهرسة وتتبع مصدر البيانات واتساق التقارير',
        'وصول آمن للبيانات وصلاحيات حسب الدور وضوابط خصوصية',
      ],
    },
    image: '/images/services/analytics.jpg',
    category: 'digital',
  },
  {
    slug: 'digital-transformation',
    icon: 'rocket',
    title: {
      en: 'Digital Transformation Consulting',
      ar: 'استشارات التحول الرقمي',
    },
    shortDescription: {
      en: 'Strategic consulting that guides your organization through digital transformation with practical roadmaps, governance, and measurable outcomes.',
      ar: 'استشارات استراتيجية تقود مؤسستك خلال التحول الرقمي عبر خرائط طريق عملية وحوكمة واضحة ونتائج قابلة للقياس.',
    },
    longDescription: {
      en: 'Our digital transformation consulting helps organizations modernize with focus instead of scattered technology spending. We assess current capabilities, identify bottlenecks, define a clear future state, and prioritize initiatives by business impact, risk, and readiness. The result is an actionable roadmap that connects people, processes, data, and technology to outcomes leadership can measure.',
      ar: 'تساعد استشارات التحول الرقمي لدينا المؤسسات على التحديث بتركيز بدلاً من إنفاق تقني متفرق. نقيم القدرات الحالية ونحدد الاختناقات ونرسم الحالة المستقبلية ونرتب المبادرات حسب أثرها على العمل ومخاطرها وجاهزية المؤسسة. والنتيجة خارطة طريق قابلة للتنفيذ تربط الأشخاص والعمليات والبيانات والتقنية بنتائج تستطيع الإدارة قياسها.',
    },
    features: {
      en: [
        'Digital maturity assessment across processes, systems, data, and teams',
        'Technology strategy, prioritization, and transformation roadmaps',
        'Process automation, workflow redesign, and operational optimization',
        'Change management, adoption planning, and stakeholder enablement',
        'Innovation workshops, design thinking, and service blueprinting',
        'ROI measurement, KPI tracking, and executive progress reporting',
        'Vendor, platform, and architecture recommendations',
        'Governance models for delivery, risk, ownership, and decision-making',
      ],
      ar: [
        'تقييم النضج الرقمي عبر العمليات والأنظمة والبيانات والفرق',
        'استراتيجية تقنية وترتيب أولويات وخارطة طريق للتحول',
        'أتمتة العمليات وإعادة تصميم سير العمل وتحسين التشغيل',
        'إدارة التغيير وخطط التبني وتمكين أصحاب المصلحة',
        'ورش ابتكار وتفكير تصميمي ورسم مخططات الخدمات',
        'قياس العائد على الاستثمار وتتبع مؤشرات الأداء وتقارير الإدارة',
        'توصيات للمنصات والموردين والبنية التقنية',
        'نماذج حوكمة للتنفيذ والمخاطر والملكية واتخاذ القرار',
      ],
    },
    image: '/images/services/transformation.jpg',
    category: 'consulting',
  },
  {
    slug: 'ux-ui-design',
    icon: 'palette',
    title: {
      en: 'UX/UI Design',
      ar: 'تصميم تجربة وواجهة المستخدم',
    },
    shortDescription: {
      en: 'User-centered design services that create intuitive, accessible, and conversion-focused digital experiences across platforms.',
      ar: 'خدمات تصميم تتمحور حول المستخدم لتقديم تجارب رقمية بديهية وسهلة الوصول وموجهة نحو التحويل عبر مختلف المنصات.',
    },
    longDescription: {
      en: 'Our design team creates digital experiences through research-driven processes that connect user needs with business goals. We study audiences, map journeys, structure information, and shape interfaces that feel clear, credible, and easy to use. From early wireframes to polished prototypes and scalable design systems, we combine aesthetics, accessibility, and functionality to improve engagement and completion rates.',
      ar: 'يصنع فريق التصميم لدينا تجارب رقمية عبر عمليات قائمة على البحث تربط احتياجات المستخدمين بأهداف العمل. ندرس الجمهور ونرسم رحلات الاستخدام وننظم المعلومات ونصمم واجهات واضحة وموثوقة وسهلة الاستخدام. ومن الإطارات الأولية إلى النماذج المصقولة وأنظمة التصميم القابلة للتوسع، نجمع بين الجماليات وسهولة الوصول والوظائف لتحسين التفاعل ومعدلات الإنجاز.',
    },
    features: {
      en: [
        'User research, interviews, journey mapping, and persona development',
        'Information architecture, content hierarchy, and navigation planning',
        'Wireframing, interaction flows, and clickable prototypes',
        'Visual design, brand systems, and responsive interface patterns',
        'Usability testing, accessibility reviews, and experience optimization',
        'Design system development with reusable components and guidelines',
        'Conversion-focused landing pages, dashboards, and product screens',
        'Developer handoff with specifications, assets, and implementation notes',
      ],
      ar: [
        'بحث المستخدم والمقابلات ورسم الرحلات وتطوير الشخصيات',
        'هندسة المعلومات وترتيب المحتوى وتخطيط التنقل',
        'إطارات سلكية وتدفقات تفاعل ونماذج أولية قابلة للنقر',
        'تصميم بصري وأنظمة علامة تجارية وأنماط واجهات متجاوبة',
        'اختبار قابلية الاستخدام ومراجعة سهولة الوصول وتحسين التجربة',
        'تطوير نظام تصميم بمكونات قابلة لإعادة الاستخدام وإرشادات واضحة',
        'صفحات هبوط ولوحات تحكم وشاشات منتجات موجهة نحو التحويل',
        'تسليم للمطورين مع المواصفات والأصول وملاحظات التنفيذ',
      ],
    },
    image: '/images/services/design.jpg',
    category: 'digital',
  },
];

/**
 * Get all services, optionally filtered by category.
 */
export function getServices(category?: Service['category']): Service[] {
  if (category) return services.filter((s) => s.category === category);
  return services;
}

/**
 * Get a single service by slug.
 */
export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
