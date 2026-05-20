// prisma/seed-services.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding service categories...');

  // 1. Home Services
  const homeServices = await prisma.categories.create({
    data: {
      slug: 'home-services',
      name: { en: 'Home Services', ar: 'خدمات المنزل' },
    },
  });

  // Subcategories of Home Services
  const cleaning = await prisma.categories.create({
    data: {
      slug: 'cleaning',
      name: { en: 'Cleaning', ar: 'التنظيف' },
      parent_id: homeServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'house-cleaning', name: { en: 'House Cleaning', ar: 'تنظيف المنزل' }, parent_id: cleaning.id },
      { slug: 'deep-cleaning', name: { en: 'Deep Cleaning', ar: 'تنظيف عميق' }, parent_id: cleaning.id },
      { slug: 'move-in-out-cleaning', name: { en: 'Move-in / Move-out Cleaning', ar: 'تنظيف الانتقال' }, parent_id: cleaning.id },
      { slug: 'carpet-cleaning', name: { en: 'Carpet Cleaning', ar: 'تنظيف السجاد' }, parent_id: cleaning.id },
      { slug: 'sofa-cleaning', name: { en: 'Sofa Cleaning', ar: 'تنظيف الكنب' }, parent_id: cleaning.id },
      { slug: 'window-cleaning', name: { en: 'Window Cleaning', ar: 'تنظيف النوافذ' }, parent_id: cleaning.id },
      { slug: 'office-cleaning', name: { en: 'Office Cleaning', ar: 'تنظيف المكاتب' }, parent_id: cleaning.id },
      { slug: 'post-construction-cleaning', name: { en: 'Post-Construction Cleaning', ar: 'تنظيف ما بعد البناء' }, parent_id: cleaning.id },
    ],
  });

  const repairsMaintenance = await prisma.categories.create({
    data: {
      slug: 'repairs-maintenance',
      name: { en: 'Repairs & Maintenance', ar: 'الإصلاحات والصيانة' },
      parent_id: homeServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'handyman', name: { en: 'Handyman', ar: 'عمال الصيانة' }, parent_id: repairsMaintenance.id },
      { slug: 'appliance-repair', name: { en: 'Appliance Repair', ar: 'إصلاح الأجهزة' }, parent_id: repairsMaintenance.id },
      { slug: 'furniture-assembly', name: { en: 'Furniture Assembly', ar: 'تجميع الأثاث' }, parent_id: repairsMaintenance.id },
      { slug: 'tv-mounting', name: { en: 'TV Mounting', ar: 'تركيب التلفزيون' }, parent_id: repairsMaintenance.id },
      { slug: 'locksmith', name: { en: 'Locksmith', ar: 'خدمات الأقفال ' }, parent_id: repairsMaintenance.id },
      { slug: 'glass-repair', name: { en: 'Glass Repair', ar: 'إصلاح الزجاج' }, parent_id: repairsMaintenance.id },
      { slug: 'door-repair', name: { en: 'Door Repair', ar: 'إصلاح الأبواب' }, parent_id: repairsMaintenance.id },
      { slug: 'garage-repair', name: { en: 'Garage Repair', ar: ' إصلاح أبواب الجراج' }, parent_id: repairsMaintenance.id },
    ],
  });

  const plumbing = await prisma.categories.create({
    data: {
      slug: 'plumbing',
      name: { en: 'Plumbing', ar: 'السباكة' },
      parent_id: homeServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'leak-repair', name: { en: 'Leak Repair', ar: 'إصلاح التسريبات' }, parent_id: plumbing.id },
      { slug: 'drain-cleaning', name: { en: 'Drain Cleaning', ar: 'تنظيف المجاري' }, parent_id: plumbing.id },
      { slug: 'pipe-installation', name: { en: 'Pipe Installation', ar: 'تركيب الأنابيب' }, parent_id: plumbing.id },
      { slug: 'water-heater-repair', name: { en: 'Water Heater Repair', ar: 'إصلاح سخان الماء' }, parent_id: plumbing.id },
      { slug: 'bathroom-installation', name: { en: 'Bathroom Installation', ar: 'تركيب تجهيزات الحمام ' }, parent_id: plumbing.id },
    ],
  });

  const electrical = await prisma.categories.create({
    data: {
      slug: 'electrical',
      name: { en: 'Electrical', ar: 'الكهرباء' },
      parent_id: homeServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'wiring-installation', name: { en: 'Wiring Installation', ar: 'تركيب الأسلاك' }, parent_id: electrical.id },
      { slug: 'light-installation', name: { en: 'Light Installation', ar: 'تركيب الإضاءة' }, parent_id: electrical.id },
      { slug: 'ac-electrical-work', name: { en: 'AC Electrical Work', ar: 'أعمال كهرباء التكييف' }, parent_id: electrical.id },
      { slug: 'generator-setup', name: { en: 'Generator Setup', ar: 'تركيب المولدات' }, parent_id: electrical.id },
      { slug: 'appliance-installation', name: { en: 'Appliance Installation', ar: 'تركيب الأجهزة' }, parent_id: electrical.id },
    ],
  });

  const paintingRenovation = await prisma.categories.create({
    data: {
      slug: 'painting-renovation',
      name: { en: 'Painting & Renovation', ar: 'الدهان والتجديد' },
      parent_id: homeServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'interior-painting', name: { en: 'Interior Painting', ar: 'دهان داخلي' }, parent_id: paintingRenovation.id },
      { slug: 'exterior-painting', name: { en: 'Exterior Painting', ar: 'دهان خارجي' }, parent_id: paintingRenovation.id },
      { slug: 'wallpaper-installation', name: { en: 'Wallpaper Installation', ar: 'تركيب ورق الحائط' }, parent_id: paintingRenovation.id },
      { slug: 'tiling', name: { en: 'Tiling', ar: 'التبليط' }, parent_id: paintingRenovation.id },
      { slug: 'flooring', name: { en: 'Flooring', ar: 'الأرضيات' }, parent_id: paintingRenovation.id },
      { slug: 'carpentry', name: { en: 'Carpentry', ar: 'النجارة' }, parent_id: paintingRenovation.id },
      { slug: 'masonry', name: { en: 'Masonry', ar: 'البناء' }, parent_id: paintingRenovation.id },
      { slug: 'renovation-contractors', name: { en: 'Renovation Contractors', ar: 'مقاولي التجديد' }, parent_id: paintingRenovation.id },
    ],
  });

  const outdoorServices = await prisma.categories.create({
    data: {
      slug: 'outdoor-services',
      name: { en: 'Outdoor Services', ar: 'الخدمات الخارجية' },
      parent_id: homeServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'gardening', name: { en: 'Gardening', ar: 'البستنة' }, parent_id: outdoorServices.id },
      { slug: 'landscaping', name: { en: 'Landscaping', ar: 'تنسيق الحدائق' }, parent_id: outdoorServices.id },
      { slug: 'tree-trimming', name: { en: 'Tree Trimming', ar: 'تقليم الأشجار' }, parent_id: outdoorServices.id },
      { slug: 'pest-control', name: { en: 'Pest Control', ar: 'مكافحة الآفات' }, parent_id: outdoorServices.id },
      { slug: 'pool-cleaning', name: { en: 'Pool Cleaning', ar: 'تنظيف المسابح' }, parent_id: outdoorServices.id },
      { slug: 'pressure-washing', name: { en: 'Pressure Washing', ar: 'التنظيف بالضغط ' }, parent_id: outdoorServices.id },
    ],
  });

  const movingStorage = await prisma.categories.create({
    data: {
      slug: 'moving-storage',
      name: { en: 'Moving & Storage', ar: 'النقل والتخزين' },
      parent_id: homeServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'movers', name: { en: 'Movers', ar: 'خدمات نقل' }, parent_id: movingStorage.id },
      { slug: 'packers', name: { en: 'Packers', ar: 'خدمات التغليف' }, parent_id: movingStorage.id },
      { slug: 'furniture-movers', name: { en: 'Furniture Movers', ar: 'نقل الأثاث' }, parent_id: movingStorage.id },
      { slug: 'storage-assistance', name: { en: 'Storage Assistance', ar: 'مساعدة التخزين' }, parent_id: movingStorage.id },
      { slug: 'junk-removal', name: { en: 'Junk Removal', ar: 'إزالة القمامة' }, parent_id: movingStorage.id },
    ],
  });

  // 2. Event Services
  const eventServices = await prisma.categories.create({
    data: {
      slug: 'event-services',
      name: { en: 'Event Services', ar: 'خدمات الفعاليات' },
    },
  });

  const photographyVideo = await prisma.categories.create({
    data: {
      slug: 'photography-video',
      name: { en: 'Photography & Video', ar: 'التصوير والفيديو' },
      parent_id: eventServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'photographers', name: { en: 'Photographers', ar: 'مصورين' }, parent_id: photographyVideo.id },
      { slug: 'videographers', name: { en: 'Videographers', ar: 'مصوري فيديو' }, parent_id: photographyVideo.id },
      { slug: 'drone-operators', name: { en: 'Drone Operators', ar: 'مشغلي الدرون' }, parent_id: photographyVideo.id },
      { slug: 'photo-booth-operators', name: { en: 'Photo Booth Operators', ar: 'مشغلي كشك التصوير' }, parent_id: photographyVideo.id },
      { slug: 'video-editors', name: { en: 'Video Editors', ar: 'محرري الفيديو' }, parent_id: photographyVideo.id },
    ],
  });

  const entertainment = await prisma.categories.create({
    data: {
      slug: 'entertainment-services',
      name: { en: 'Entertainment', ar: 'الترفيه' },
      parent_id: eventServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'djs', name: { en: 'DJs', ar: 'دي جي' }, parent_id: entertainment.id },
      { slug: 'live-bands', name: { en: 'Live Bands', ar: 'فرق موسيقية حية' }, parent_id: entertainment.id },
      { slug: 'singers', name: { en: 'Singers', ar: 'مطربين' }, parent_id: entertainment.id },
      { slug: 'mcs-hosts', name: { en: 'MCs / Hosts', ar: 'مقدمين' }, parent_id: entertainment.id },
      { slug: 'comedians', name: { en: 'Comedians', ar: 'كوميديين' }, parent_id: entertainment.id },
      { slug: 'dancers', name: { en: 'Dancers', ar: 'راقصين' }, parent_id: entertainment.id },
      { slug: 'magicians', name: { en: 'Magicians', ar: 'سحرة' }, parent_id: entertainment.id },
    ],
  });

  const beautyServices = await prisma.categories.create({
    data: {
      slug: 'beauty-services',
      name: { en: 'Beauty Services', ar: 'خدمات التجميل' },
      parent_id: eventServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'makeup-artists', name: { en: 'Makeup Artists', ar: 'فنانين مكياج' }, parent_id: beautyServices.id },
      { slug: 'hair-stylists', name: { en: 'Hair Stylists', ar: 'مصففي شعر' }, parent_id: beautyServices.id },
      { slug: 'nail-artists', name: { en: 'Nail Artists', ar: 'فنانين أظافر' }, parent_id: beautyServices.id },
    ],
  });

  const planningCoordination = await prisma.categories.create({
    data: {
      slug: 'planning-coordination',
      name: { en: 'Planning & Coordination', ar: 'التخطيط والتنسيق' },
      parent_id: eventServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'event-planners', name: { en: 'Event Planners', ar: 'منظمي فعاليات' }, parent_id: planningCoordination.id },
      { slug: 'wedding-coordinators', name: { en: 'Wedding Coordinators', ar: 'منسقي أفراح' }, parent_id: planningCoordination.id },
      { slug: 'corporate-event-managers', name: { en: 'Corporate Event Managers', ar: 'مديري فعاليات الشركات' }, parent_id: planningCoordination.id },
      { slug: 'birthday-planners', name: { en: 'Birthday Planners', ar: 'منظمي أعياد ميلاد' }, parent_id: planningCoordination.id },
    ],
  });

  const catering = await prisma.categories.create({
    data: {
      slug: 'catering-services',
      name: { en: 'Catering', ar: 'تقديم الطعام' },
      parent_id: eventServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'caterers', name: { en: 'Caterers', ar: 'متعهدي الطعام' }, parent_id: catering.id },
      { slug: 'bartenders', name: { en: 'Bartenders', ar: 'ساقيين' }, parent_id: catering.id },
      { slug: 'barista-services', name: { en: 'Barista Services', ar: 'خدمات الباريستا' }, parent_id: catering.id },
      { slug: 'cake-designers', name: { en: 'Cake Designers', ar: 'مصممي الكيك' }, parent_id: catering.id },
      { slug: 'private-chefs', name: { en: 'Private Chefs', ar: 'طهاة خصوصيين' }, parent_id: catering.id },
    ],
  });

  const eventStaffing = await prisma.categories.create({
    data: {
      slug: 'event-staffing',
      name: { en: 'Event Staffing', ar: 'ت staffing الفعاليات' },
      parent_id: eventServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'waiters', name: { en: 'Waiters', ar: 'نادلين' }, parent_id: eventStaffing.id },
      { slug: 'ushers', name: { en: 'Ushers', ar: 'مرشدين' }, parent_id: eventStaffing.id },
      { slug: 'hosts-hostesses', name: { en: 'Hosts / Hostesses', ar: 'مضيفين' }, parent_id: eventStaffing.id },
      { slug: 'valet-services', name: { en: 'Valet Services', ar: 'خدمات انتظار السيارات' }, parent_id: eventStaffing.id },
    ],
  });

  const decorSetup = await prisma.categories.create({
    data: {
      slug: 'decor-setup',
      name: { en: 'Decor & Setup', ar: 'الديكور والتجهيز' },
      parent_id: eventServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'decorators', name: { en: 'Decorators', ar: 'ديكور' }, parent_id: decorSetup.id },
      { slug: 'florists', name: { en: 'Florists', ar: 'بائعي الزهور' }, parent_id: decorSetup.id },
      { slug: 'balloon-artists', name: { en: 'Balloon Artists', ar: 'فنانين البالونات' }, parent_id: decorSetup.id },
      { slug: 'stage-setup', name: { en: 'Stage Setup', ar: 'تجهيز المسرح' }, parent_id: decorSetup.id },
      { slug: 'lighting-technicians', name: { en: 'Lighting Technicians', ar: 'فنيين الإضاءة' }, parent_id: decorSetup.id },
    ],
  });

  // 3. Professional Services
  const professionalServices = await prisma.categories.create({
    data: {
      slug: 'professional-services',
      name: { en: 'Professional Services', ar: 'الخدمات المهنية' },
    },
  });

  const education = await prisma.categories.create({
    data: {
      slug: 'education-services',
      name: { en: 'Education', ar: 'التعليم' },
      parent_id: professionalServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'tutors', name: { en: 'Tutors', ar: 'دروس خصوصية' }, parent_id: education.id },
      { slug: 'language-tutors', name: { en: 'Language Tutors', ar: 'مدرسي لغات' }, parent_id: education.id },
      { slug: 'test-prep-tutors', name: { en: 'Test Prep Tutors', ar: 'تحضير اختبارات' }, parent_id: education.id },
      { slug: 'music-teachers', name: { en: 'Music Teachers', ar: 'مدرسي موسيقى' }, parent_id: education.id },
      { slug: 'coding-instructors', name: { en: 'Coding Instructors', ar: 'مدرسي برمجة' }, parent_id: education.id },
    ],
  });

  const businessConsulting = await prisma.categories.create({
    data: {
      slug: 'business-consulting',
      name: { en: 'Business & Consulting', ar: 'الأعمال والاستشارات' },
      parent_id: professionalServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'business-consultants', name: { en: 'Business Consultants', ar: 'استشاريين أعمال' }, parent_id: businessConsulting.id },
      { slug: 'business-strategy', name: { en: 'Business Strategy', ar: 'استراتيجية أعمال' }, parent_id: businessConsulting.id },
      { slug: 'startup-advisors', name: { en: 'Startup Advisors', ar: 'مستشارين شركات ناشئة' }, parent_id: businessConsulting.id },
      { slug: 'financial-advisors', name: { en: 'Financial Advisors', ar: 'مستشارين ماليين' }, parent_id: businessConsulting.id },
      { slug: 'tax-consultants', name: { en: 'Tax Consultants', ar: 'استشاريين ضرائب' }, parent_id: businessConsulting.id },
      { slug: 'accountants', name: { en: 'Accountants', ar: 'محاسبين' }, parent_id: businessConsulting.id },
      { slug: 'bookkeepers', name: { en: 'Bookkeepers', ar: 'مسك الدفاتر' }, parent_id: businessConsulting.id },
    ],
  });

  const legal = await prisma.categories.create({
    data: {
      slug: 'legal-services',
      name: { en: 'Legal', ar: 'قانوني' },
      parent_id: professionalServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'lawyers', name: { en: 'Lawyers', ar: 'محاميين' }, parent_id: legal.id },
      { slug: 'contract-review', name: { en: 'Contract Review', ar: 'مراجعة العقود' }, parent_id: legal.id },
      { slug: 'legal-consultation', name: { en: 'Legal Consultation', ar: 'استشارة قانونية' }, parent_id: legal.id },
      { slug: 'notary-services', name: { en: 'Notary Services', ar: 'خدمات التوثيق' }, parent_id: legal.id },
    ],
  });

  const marketing = await prisma.categories.create({
    data: {
      slug: 'marketing-services',
      name: { en: 'Marketing', ar: 'التسويق' },
      parent_id: professionalServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'social-media-managers', name: { en: 'Social Media Managers', ar: 'مديري وسائل التواصل' }, parent_id: marketing.id },
      { slug: 'seo-specialists', name: { en: 'SEO Specialists', ar: 'متخصصي SEO' }, parent_id: marketing.id },
      { slug: 'content-writers', name: { en: 'Content Writers', ar: 'كتاب محتوى' }, parent_id: marketing.id },
      { slug: 'brand-consultants', name: { en: 'Brand Consultants', ar: 'استشاريين علامات تجارية' }, parent_id: marketing.id },
      { slug: 'ppc-specialists', name: { en: 'PPC Specialists', ar: 'متخصصي PPC' }, parent_id: marketing.id },
      { slug: 'email-marketing', name: { en: 'Email Marketing', ar: 'تسويق بالبريد' }, parent_id: marketing.id },
    ],
  });

  const design = await prisma.categories.create({
    data: {
      slug: 'design-services',
      name: { en: 'Design', ar: 'التصميم' },
      parent_id: professionalServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'graphic-designers', name: { en: 'Graphic Designers', ar: 'مصممي جرافيك' }, parent_id: design.id },
      { slug: 'ui-ux-designers', name: { en: 'UI/UX Designers', ar: 'مصممي تجربة مستخدم' }, parent_id: design.id },
      { slug: 'interior-designers', name: { en: 'Interior Designers', ar: 'مصممي داخلي' }, parent_id: design.id },
      { slug: 'architects', name: { en: 'Architects', ar: 'مهندسين معماريين' }, parent_id: design.id },
      { slug: '3d-designers', name: { en: '3D Designers', ar: 'مصممي ثلاثي الأبعاد' }, parent_id: design.id },
      { slug: 'animators', name: { en: 'Animators', ar: 'محرفين' }, parent_id: design.id },
    ],
  });

  const tech = await prisma.categories.create({
    data: {
      slug: 'tech-services',
      name: { en: 'Tech', ar: 'التقنية' },
      parent_id: professionalServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'developers', name: { en: 'Developers', ar: 'مطورين' }, parent_id: tech.id },
      { slug: 'web-developers', name: { en: 'Web Developers', ar: 'مطوري ويب' }, parent_id: tech.id },
      { slug: 'mobile-app-developers', name: { en: 'Mobile App Developers', ar: 'مطوري تطبيقات جوال' }, parent_id: tech.id },
      { slug: 'it-support', name: { en: 'IT Support', ar: 'دعم تقني' }, parent_id: tech.id },
      { slug: 'cybersecurity-consultants', name: { en: 'Cybersecurity Consultants', ar: 'استشاريين أمن سيبراني' }, parent_id: tech.id },
      { slug: 'data-analysts', name: { en: 'Data Analysts', ar: 'محللين بيانات' }, parent_id: tech.id },
      { slug: 'ai-ml-consultants', name: { en: 'AI/ML Consultants', ar: 'استشاريين ذكاء اصطناعي' }, parent_id: tech.id },
    ],
  });

  const hrRecruitment = await prisma.categories.create({
    data: {
      slug: 'hr-recruitment',
      name: { en: 'HR & Recruitment', ar: 'الموارد البشرية والتوظيف' },
      parent_id: professionalServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'recruiters', name: { en: 'Recruiters', ar: 'مسؤولي توظيف' }, parent_id: hrRecruitment.id },
      { slug: 'cv-writers', name: { en: 'CV Writers', ar: 'كتاب سيرة ذاتية' }, parent_id: hrRecruitment.id },
      { slug: 'interview-coaches', name: { en: 'Interview Coaches', ar: 'مدربين مقابلات' }, parent_id: hrRecruitment.id },
      { slug: 'career-coaches', name: { en: 'Career Coaches', ar: 'مدربين مهنيين' }, parent_id: hrRecruitment.id },
    ],
  });

  // 4. Health & Beauty Services
  const healthBeautyServices = await prisma.categories.create({
    data: {
      slug: 'health-beauty-services',
      name: { en: 'Health & Beauty Services', ar: 'خدمات الصحة والتجميل' },
    },
  });

  const fitness = await prisma.categories.create({
    data: {
      slug: 'fitness-services',
      name: { en: 'Fitness', ar: 'اللياقة البدنية' },
      parent_id: healthBeautyServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'personal-trainers', name: { en: 'Personal Trainers', ar: 'مدربين شخصيين' }, parent_id: fitness.id },
      { slug: 'yoga-instructors', name: { en: 'Yoga Instructors', ar: 'مدربي يوجا' }, parent_id: fitness.id },
      { slug: 'pilates-coaches', name: { en: 'Pilates Coaches', ar: 'مدربي بيلاتيس' }, parent_id: fitness.id },
      { slug: 'swimming-coaches', name: { en: 'Swimming Coaches', ar: 'مدربي سباحة' }, parent_id: fitness.id },
    ],
  });

  const wellness = await prisma.categories.create({
    data: {
      slug: 'wellness-services',
      name: { en: 'Wellness', ar: 'العافية' },
      parent_id: healthBeautyServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'massage-therapists', name: { en: 'Massage Therapists', ar: 'معالجين تدليك' }, parent_id: wellness.id },
      { slug: 'nutritionists', name: { en: 'Nutritionists', ar: 'اخصائيين تغذية' }, parent_id: wellness.id },
      { slug: 'meditation-coaches', name: { en: 'Meditation Coaches', ar: 'مدربي تأمل' }, parent_id: wellness.id },
    ],
  });

  const medicalSupport = await prisma.categories.create({
    data: {
      slug: 'medical-support',
      name: { en: 'Medical Support', ar: 'الدعم الطبي' },
      parent_id: healthBeautyServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'home-nurses', name: { en: 'Home Nurses', ar: 'ممرضين منزليين' }, parent_id: medicalSupport.id },
      { slug: 'elderly-care', name: { en: 'Elderly Care', ar: 'رعاية المسنين' }, parent_id: medicalSupport.id },
      { slug: 'physiotherapists', name: { en: 'Physiotherapists', ar: 'اخصائيين علاج طبيعي' }, parent_id: medicalSupport.id },
      { slug: 'medical-equipment-setup', name: { en: 'Medical Equipment Setup', ar: 'تركيب معدات طبية' }, parent_id: medicalSupport.id },
    ],
  });

  const beautyGrooming = await prisma.categories.create({
    data: {
      slug: 'beauty-grooming',
      name: { en: 'Beauty & Grooming', ar: 'التجميل والعناية' },
      parent_id: healthBeautyServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'hairstylists', name: { en: 'Hairstylists', ar: 'مصففي شعر' }, parent_id: beautyGrooming.id },
      { slug: 'barbers', name: { en: 'Barbers', ar: 'حلاقين' }, parent_id: beautyGrooming.id },
      { slug: 'skincare-specialists', name: { en: 'Skincare Specialists', ar: 'اخصائيين بشرة' }, parent_id: beautyGrooming.id },
      { slug: 'nail-technicians', name: { en: 'Nail Technicians', ar: 'فنيين أظافر' }, parent_id: beautyGrooming.id },
    ],
  });

  // 5. Transport & Driver Services
  const transportServices = await prisma.categories.create({
    data: {
      slug: 'transport-services',
      name: { en: 'Transport & Driver Services', ar: 'خدمات النقل والسائقين' },
    },
  });

  const driverServices = await prisma.categories.create({
    data: {
      slug: 'driver-services',
      name: { en: 'Driver Services', ar: 'خدمات السائقين' },
      parent_id: transportServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'personal-drivers', name: { en: 'Personal Drivers', ar: 'سائقين شخصيين' }, parent_id: driverServices.id },
      { slug: 'chauffeurs', name: { en: 'Chauffeurs', ar: 'سائقين فاخرين' }, parent_id: driverServices.id },
      { slug: 'delivery-drivers', name: { en: 'Delivery Drivers', ar: 'سائقين توصيل' }, parent_id: driverServices.id },
      { slug: 'corporate-drivers', name: { en: 'Corporate Drivers', ar: 'سائقين شركات' }, parent_id: driverServices.id },
    ],
  });

  const logistics = await prisma.categories.create({
    data: {
      slug: 'logistics-services',
      name: { en: 'Logistics', ar: 'اللوجستيات' },
      parent_id: transportServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'courier-services', name: { en: 'Courier Services', ar: 'خدمات البريد السريع' }, parent_id: logistics.id },
      { slug: 'package-delivery', name: { en: 'Package Delivery', ar: 'توصيل الطرود' }, parent_id: logistics.id },
      { slug: 'food-delivery-support', name: { en: 'Food Delivery Support', ar: 'دعم توصيل الطعام' }, parent_id: logistics.id },
    ],
  });

  const travelAssistance = await prisma.categories.create({
    data: {
      slug: 'travel-assistance',
      name: { en: 'Travel Assistance', ar: 'المساعدة في السفر' },
      parent_id: transportServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'tour-guides', name: { en: 'Tour Guides', ar: 'مرشدين سياحيين' }, parent_id: travelAssistance.id },
      { slug: 'travel-planners', name: { en: 'Travel Planners', ar: 'منظمي رحلات' }, parent_id: travelAssistance.id },
      { slug: 'airport-assistance', name: { en: 'Airport Assistance', ar: 'المساعدة في المطار' }, parent_id: travelAssistance.id },
    ],
  });

  // 6. Pet Services
  const petServices = await prisma.categories.create({
    data: {
      slug: 'pet-services',
      name: { en: 'Pet Services', ar: 'خدمات الحيوانات الأليفة' },
    },
  });

  const petCare = await prisma.categories.create({
    data: {
      slug: 'pet-care',
      name: { en: 'Pet Care', ar: 'رعاية الحيوانات' },
      parent_id: petServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'pet-sitting', name: { en: 'Pet Sitting', ar: 'جلوس الحيوانات' }, parent_id: petCare.id },
      { slug: 'dog-walking', name: { en: 'Dog Walking', ar: 'تمشية الكلاب' }, parent_id: petCare.id },
      { slug: 'pet-grooming', name: { en: 'Pet Grooming', ar: 'استحمام الحيوانات' }, parent_id: petCare.id },
    ],
  });

  const training = await prisma.categories.create({
    data: {
      slug: 'pet-training',
      name: { en: 'Training', ar: 'التدريب' },
      parent_id: petServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'dog-trainers', name: { en: 'Dog Trainers', ar: 'مدربي كلاب' }, parent_id: training.id },
      { slug: 'behavior-specialists', name: { en: 'Behavior Specialists', ar: 'اخصائيين سلوك' }, parent_id: training.id },
    ],
  });

  const petHealth = await prisma.categories.create({
    data: {
      slug: 'pet-health',
      name: { en: 'Health', ar: 'الصحة' },
      parent_id: petServices.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'mobile-vet-services', name: { en: 'Mobile Vet Services', ar: 'خدمات بيطرية متنقلة' }, parent_id: petHealth.id },
      { slug: 'pet-transportation', name: { en: 'Pet Transportation', ar: 'نقل الحيوانات' }, parent_id: petHealth.id },
    ],
  });

  // 7. Creative & Media Services
  const creativeMedia = await prisma.categories.create({
    data: {
      slug: 'creative-media',
      name: { en: 'Creative & Media Services', ar: 'الخدمات الإبداعية والإعلامية' },
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'copywriters', name: { en: 'Copywriters', ar: 'كتاب إعلانات' }, parent_id: creativeMedia.id },
      { slug: 'translators', name: { en: 'Translators', ar: 'مترجمين' }, parent_id: creativeMedia.id },
      { slug: 'voice-actors', name: { en: 'Voice Actors', ar: 'ممثلين صوتيين' }, parent_id: creativeMedia.id },
      { slug: 'podcasters', name: { en: 'Podcasters', ar: 'بودكاستر' }, parent_id: creativeMedia.id },
      { slug: 'editors', name: { en: 'Editors', ar: 'محررين' }, parent_id: creativeMedia.id },
      { slug: 'video-producers', name: { en: 'Video Producers', ar: 'منتجي فيديو' }, parent_id: creativeMedia.id },
      { slug: 'illustrators', name: { en: 'Illustrators', ar: 'رسامين' }, parent_id: creativeMedia.id },
      { slug: 'tattoo-artists', name: { en: 'Tattoo Artists', ar: 'فنانين وشم' }, parent_id: creativeMedia.id },
    ],
  });

  // 8. Lifestyle & Personal Services
  const lifestyleServices = await prisma.categories.create({
    data: {
      slug: 'lifestyle-services',
      name: { en: 'Lifestyle & Personal Services', ar: 'خدمات نمط الحياة والشخصية' },
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'personal-assistants', name: { en: 'Personal Assistants', ar: 'مساعدين شخصيين' }, parent_id: lifestyleServices.id },
      { slug: 'virtual-assistants', name: { en: 'Virtual Assistants', ar: 'مساعدين افتراضيين' }, parent_id: lifestyleServices.id },
      { slug: 'errand-running', name: { en: 'Errand Running', ar: 'تنفيذ المهمات' }, parent_id: lifestyleServices.id },
      { slug: 'concierge-services', name: { en: 'Concierge Services', ar: 'خدمات الكونسيرج' }, parent_id: lifestyleServices.id },
      { slug: 'home-organizers', name: { en: 'Home Organizers', ar: 'منظمين منازل' }, parent_id: lifestyleServices.id },
      { slug: 'meal-prep-services', name: { en: 'Meal Prep Services', ar: 'خدمات تحضير الوجبات' }, parent_id: lifestyleServices.id },
      { slug: 'laundry-ironing', name: { en: 'Laundry / Ironing', ar: 'غسيل وكي' }, parent_id: lifestyleServices.id },
    ],
  });

  // 9. Security Services
  const securityServices = await prisma.categories.create({
    data: {
      slug: 'security-services',
      name: { en: 'Security Services', ar: 'خدمات الأمن' },
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'security-guards', name: { en: 'Security Guards', ar: 'حراس أمن' }, parent_id: securityServices.id },
      { slug: 'cctv-installation', name: { en: 'CCTV Installation', ar: 'تركيب كاميرات مراقبة' }, parent_id: securityServices.id },
      { slug: 'event-security', name: { en: 'Event Security', ar: 'أمن الفعاليات' }, parent_id: securityServices.id },
      { slug: 'bodyguards', name: { en: 'Bodyguards', ar: 'حراس شخصيين' }, parent_id: securityServices.id },
    ],
  });

  // 10. Religious & Cultural Services
  const religiousServices = await prisma.categories.create({
    data: {
      slug: 'religious-cultural',
      name: { en: 'Religious & Cultural Services', ar: 'الخدمات الدينية والثقافية' },
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'quran-tutors', name: { en: 'Quran Tutors', ar: 'معلمين قرآن' }, parent_id: religiousServices.id },
      { slug: 'religious-event-services', name: { en: 'Religious Event Services', ar: 'خدمات المناسبات الدينية' }, parent_id: religiousServices.id },
      { slug: 'marriage-services', name: { en: 'Marriage Services', ar: 'خدمات الزواج' }, parent_id: religiousServices.id },
      { slug: 'funeral-services', name: { en: 'Funeral Services', ar: 'خدمات الجنائز' }, parent_id: religiousServices.id },
    ],
  });

  // 11. Specialty Services
  const specialtyServices = await prisma.categories.create({
    data: {
      slug: 'specialty-services',
      name: { en: 'Specialty Services', ar: 'الخدمات المتخصصة' },
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'drone-pilots', name: { en: 'Drone Pilots', ar: 'طيارين درون' }, parent_id: specialtyServices.id },
      { slug: '3d-printing-services', name: { en: '3D Printing Services', ar: 'خدمات الطباعة ثلاثية الأبعاد' }, parent_id: specialtyServices.id },
      { slug: 'printing-services', name: { en: 'Printing Services', ar: 'خدمات الطباعة' }, parent_id: specialtyServices.id },
      { slug: 'custom-gift-makers', name: { en: 'Custom Gift Makers', ar: 'صانعي هدايا مخصصة' }, parent_id: specialtyServices.id },
      { slug: 'repair-specialists', name: { en: 'Repair Specialists', ar: 'اخصائيين إصلاح' }, parent_id: specialtyServices.id },
    ],
  });

  console.log('✅ Service categories seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Service categories seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });