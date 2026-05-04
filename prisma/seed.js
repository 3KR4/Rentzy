// prisma/seed.js

const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding categories...');

  // 1. Tools & Equipment
  const toolsParent = await prisma.categories.create({
    data: {
      slug: 'tools-equipment',
      name: { en: 'Tools & Equipment', ar: 'الأدوات والمعدات' },
    },
  });

  // Subcategories of Tools & Equipment
  const powerTools = await prisma.categories.create({
    data: {
      slug: 'power-tools',
      name: { en: 'Power Tools', ar: 'أدوات كهربائية' },
      parent_id: toolsParent.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'power-drills', name: { en: 'Drills', ar: 'مثاقب' }, parent_id: powerTools.id },
      { slug: 'impact-drivers', name: { en: 'Impact Drivers', ar: 'مفكات صدمات' }, parent_id: powerTools.id },
      { slug: 'angle-grinders', name: { en: 'Angle Grinders', ar: 'جلاخات زاوية' }, parent_id: powerTools.id },
      { slug: 'sanders', name: { en: 'Sanders', ar: 'صنفرة' }, parent_id: powerTools.id },
      { slug: 'power-saws', name: { en: 'Saws', ar: 'مناشير' }, parent_id: powerTools.id },
      { slug: 'nail-guns', name: { en: 'Nail Guns', ar: 'مسدسات مسامير' }, parent_id: powerTools.id },
      { slug: 'heat-guns', name: { en: 'Heat Guns', ar: 'مسدسات حرارية' }, parent_id: powerTools.id },
      { slug: 'rotary-tools', name: { en: 'Rotary Tools', ar: 'أدوات دوارة' }, parent_id: powerTools.id },
    ],
  });

  const handTools = await prisma.categories.create({
    data: {
      slug: 'hand-tools',
      name: { en: 'Hand Tools', ar: 'أدوات يدوية' },
      parent_id: toolsParent.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'hammer-sets', name: { en: 'Hammer Sets', ar: 'طقم مطارق' }, parent_id: handTools.id },
      { slug: 'screwdriver-sets', name: { en: 'Screwdriver Sets', ar: 'طقم مفكات' }, parent_id: handTools.id },
      { slug: 'wrenches', name: { en: 'Wrenches', ar: 'مفاتيح ربط' }, parent_id: handTools.id },
      { slug: 'socket-sets', name: { en: 'Socket Sets', ar: 'طقم سوكيت' }, parent_id: handTools.id },
      { slug: 'pliers', name: { en: 'Pliers', ar: 'كماشات' }, parent_id: handTools.id },
      { slug: 'measuring-tools', name: { en: 'Measuring Tools', ar: 'أدوات قياس' }, parent_id: handTools.id },
      { slug: 'cutting-tools', name: { en: 'Cutting Tools', ar: 'أدوات قطع' }, parent_id: handTools.id },
      { slug: 'tool-kits', name: { en: 'Tool Kits', ar: 'طقم أدوات' }, parent_id: handTools.id },
    ],
  });

  const constructionEquipment = await prisma.categories.create({
    data: {
      slug: 'construction-equipment',
      name: { en: 'Construction Equipment', ar: 'معدات بناء' },
      parent_id: toolsParent.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'cement-mixers', name: { en: 'Cement Mixers', ar: 'خلاطات أسمنت' }, parent_id: constructionEquipment.id },
      { slug: 'jackhammers', name: { en: 'Jackhammers', ar: 'شواكيش تكسير' }, parent_id: constructionEquipment.id },
      { slug: 'scaffolding', name: { en: 'Scaffolding', ar: 'سقالات' }, parent_id: constructionEquipment.id },
      { slug: 'construction-ladders', name: { en: 'Ladders', ar: 'سلالم' }, parent_id: constructionEquipment.id },
      { slug: 'generators', name: { en: 'Generators', ar: 'مولدات كهرباء' }, parent_id: constructionEquipment.id },
      { slug: 'air-compressors', name: { en: 'Air Compressors', ar: 'ضواغط هواء' }, parent_id: constructionEquipment.id },
      { slug: 'welding-machines', name: { en: 'Welding Machines', ar: 'ماكينات لحام' }, parent_id: constructionEquipment.id },
    ],
  });

  const gardeningTools = await prisma.categories.create({
    data: {
      slug: 'gardening-tools',
      name: { en: 'Gardening Tools', ar: 'أدوات حدائق' },
      parent_id: toolsParent.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'lawn-mowers', name: { en: 'Lawn Mowers', ar: 'جزازات عشب' }, parent_id: gardeningTools.id },
      { slug: 'hedge-trimmers', name: { en: 'Hedge Trimmers', ar: 'مقصات تحوط' }, parent_id: gardeningTools.id },
      { slug: 'leaf-blowers', name: { en: 'Leaf Blowers', ar: 'منفاخات أوراق' }, parent_id: gardeningTools.id },
      { slug: 'chainsaws', name: { en: 'Chainsaws', ar: 'مناشير سلسلة' }, parent_id: gardeningTools.id },
      { slug: 'pressure-washers-garden', name: { en: 'Pressure Washers', ar: 'غسالات ضغط' }, parent_id: gardeningTools.id },
      { slug: 'garden-tillers', name: { en: 'Garden Tillers', ar: 'محراثات حدائق' }, parent_id: gardeningTools.id },
    ],
  });

  const cleaningEquipment = await prisma.categories.create({
    data: {
      slug: 'cleaning-equipment',
      name: { en: 'Cleaning Equipment', ar: 'معدات تنظيف' },
      parent_id: toolsParent.id,
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'vacuum-cleaners', name: { en: 'Vacuum Cleaners', ar: 'مكانس كهربائية' }, parent_id: cleaningEquipment.id },
      { slug: 'carpet-cleaners', name: { en: 'Carpet Cleaners', ar: 'غسالات سجاد' }, parent_id: cleaningEquipment.id },
      { slug: 'steam-cleaners', name: { en: 'Steam Cleaners', ar: 'منظفات بخار' }, parent_id: cleaningEquipment.id },
      { slug: 'floor-polishers', name: { en: 'Floor Polishers', ar: 'جلي أرضيات' }, parent_id: cleaningEquipment.id },
      { slug: 'pressure-washers', name: { en: 'Pressure Washers', ar: 'غسالات ضغط' }, parent_id: cleaningEquipment.id },
    ],
  });

  // 2. Electronics & Tech
  const electronicsParent = await prisma.categories.create({
    data: {
      slug: 'electronics-tech',
      name: { en: 'Electronics & Tech', ar: 'الإلكترونيات والتقنية' },
    },
  });

  const computers = await prisma.categories.create({
    data: { slug: 'computers', name: { en: 'Computers', ar: 'حواسيب' }, parent_id: electronicsParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'laptops', name: { en: 'Laptops', ar: 'لابتوب' }, parent_id: computers.id },
      { slug: 'monitors', name: { en: 'Monitors', ar: 'شاشات' }, parent_id: computers.id },
    ],
  });

  const officeElectronics = await prisma.categories.create({
    data: { slug: 'office-electronics', name: { en: 'Office Electronics', ar: 'إلكترونيات مكتبية' }, parent_id: electronicsParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'printers', name: { en: 'Printers', ar: 'طابعات' }, parent_id: officeElectronics.id },
      { slug: 'projectors', name: { en: 'Projectors', ar: 'بروجيكتور' }, parent_id: officeElectronics.id },
      { slug: 'scanners', name: { en: 'Scanners', ar: 'ماسحات ضوئية' }, parent_id: officeElectronics.id },
      { slug: 'conference-equipment', name: { en: 'Conference Equipment', ar: 'معدات مؤتمرات' }, parent_id: officeElectronics.id },
    ],
  });

  const gaming = await prisma.categories.create({
    data: { slug: 'gaming', name: { en: 'Gaming', ar: 'ألعاب فيديو' }, parent_id: electronicsParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'consoles', name: { en: 'Consoles', ar: 'أجهزة ألعاب' }, parent_id: gaming.id },
      { slug: 'vr-headsets', name: { en: 'VR Headsets', ar: 'نظارات واقع افتراضي' }, parent_id: gaming.id },
      { slug: 'controllers', name: { en: 'Controllers', ar: 'أيد تحكم' }, parent_id: gaming.id },
      { slug: 'gaming-accessories', name: { en: 'Gaming Accessories', ar: 'اكسسوارات ألعاب' }, parent_id: gaming.id },
      { slug: 'arcade-machines', name: { en: 'Arcade Machines', ar: 'آلات أركيد' }, parent_id: gaming.id },
      { slug: 'video-games', name: { en: 'Games', ar: 'ألعاب' }, parent_id: gaming.id },
    ],
  });

  const audioEquipment = await prisma.categories.create({
    data: { slug: 'audio-equipment', name: { en: 'Audio Equipment', ar: 'معدات صوتية' }, parent_id: electronicsParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'speakers', name: { en: 'Speakers', ar: 'سماعات' }, parent_id: audioEquipment.id },
      { slug: 'headphones', name: { en: 'Headphones', ar: 'سماعات رأس' }, parent_id: audioEquipment.id },
      { slug: 'microphones', name: { en: 'Microphones', ar: 'ميكروفونات' }, parent_id: audioEquipment.id },
      { slug: 'dj-equipment', name: { en: 'DJ Equipment', ar: 'معدات دي جي' }, parent_id: audioEquipment.id },
      { slug: 'audio-mixers', name: { en: 'Mixers', ar: 'ميكسرات' }, parent_id: audioEquipment.id },
    ],
  });

  const cameras = await prisma.categories.create({
    data: { slug: 'cameras-photography', name: { en: 'Cameras & Photography', ar: 'كاميرات وتصوير' }, parent_id: electronicsParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'dslr-cameras', name: { en: 'DSLR Cameras', ar: 'كاميرات DSLR' }, parent_id: cameras.id },
      { slug: 'mirrorless-cameras', name: { en: 'Mirrorless Cameras', ar: 'كاميرات Mirrorless' }, parent_id: cameras.id },
      { slug: 'camera-lenses', name: { en: 'Lenses', ar: 'عدسات' }, parent_id: cameras.id },
      { slug: 'tripods', name: { en: 'Tripods', ar: 'حوامل ثلاثية' }, parent_id: cameras.id },
      { slug: 'lighting-kits', name: { en: 'Lighting Kits', ar: 'طقم إضاءة' }, parent_id: cameras.id },
      { slug: 'action-cameras', name: { en: 'Action Cameras', ar: 'كاميرات أكشن' }, parent_id: cameras.id },
      { slug: 'gimbals', name: { en: 'Gimbals', ar: 'جيمبال' }, parent_id: cameras.id },
    ],
  });

  // 3. Event & Party Rentals
  const eventParent = await prisma.categories.create({
    data: {
      slug: 'event-party-rentals',
      name: { en: 'Event & Party Rentals', ar: 'تأجير فعاليات وحفلات' },
    },
  });

  const eventFurniture = await prisma.categories.create({
    data: { slug: 'event-furniture', name: { en: 'Furniture', ar: 'أثاث' }, parent_id: eventParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'event-tables', name: { en: 'Tables', ar: 'طاولات' }, parent_id: eventFurniture.id },
      { slug: 'event-chairs', name: { en: 'Chairs', ar: 'كراسي' }, parent_id: eventFurniture.id },
      { slug: 'lounge-furniture', name: { en: 'Lounge Furniture', ar: 'أثاث لونج' }, parent_id: eventFurniture.id },
      { slug: 'event-bars', name: { en: 'Bars', ar: 'بارات' }, parent_id: eventFurniture.id },
      { slug: 'event-stools', name: { en: 'Stools', ar: 'براز' }, parent_id: eventFurniture.id },
    ],
  });

  const decorations = await prisma.categories.create({
    data: { slug: 'decorations', name: { en: 'Decorations', ar: 'ديكورات' }, parent_id: eventParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'balloons', name: { en: 'Balloons', ar: 'بالونات' }, parent_id: decorations.id },
      { slug: 'floral-arrangements', name: { en: 'Floral Arrangements', ar: 'تنسيق زهور' }, parent_id: decorations.id },
      { slug: 'backdrops', name: { en: 'Backdrops', ar: 'خلفيات تصوير' }, parent_id: decorations.id },
      { slug: 'centerpieces', name: { en: 'Centerpieces', ar: 'سنتربيسات' }, parent_id: decorations.id },
      { slug: 'wedding-decor', name: { en: 'Wedding Decor', ar: 'ديكور أفراح' }, parent_id: decorations.id },
    ],
  });

  const entertainment = await prisma.categories.create({
    data: { slug: 'entertainment', name: { en: 'Entertainment', ar: 'ترفيه' }, parent_id: eventParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'bouncy-castles', name: { en: 'Bouncy Castles', ar: 'قلاليب نفخ' }, parent_id: entertainment.id },
      { slug: 'photo-booths', name: { en: 'Photo Booths', ar: 'بوت تصوير' }, parent_id: entertainment.id },
      { slug: 'karaoke-machines', name: { en: 'Karaoke Machines', ar: 'آلات كاريوكي' }, parent_id: entertainment.id },
      { slug: 'entertainment-arcade-games', name: { en: 'Arcade Games', ar: 'ألعاب أركيد' }, parent_id: entertainment.id },
      { slug: 'casino-tables', name: { en: 'Casino Tables', ar: 'طاولات كازينو' }, parent_id: entertainment.id },
      { slug: 'entertainment-board-games', name: { en: 'Board Games', ar: 'ألعاب لوحية' }, parent_id: entertainment.id },
    ],
  });

  const lightingEffects = await prisma.categories.create({
    data: { slug: 'lighting-effects', name: { en: 'Lighting & Effects', ar: 'إضاءة ومؤثرات' }, parent_id: eventParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'stage-lighting', name: { en: 'Stage Lighting', ar: 'إضاءة مسرحية' }, parent_id: lightingEffects.id },
      { slug: 'led-walls', name: { en: 'LED Walls', ar: 'جدران LED' }, parent_id: lightingEffects.id },
      { slug: 'fog-machines', name: { en: 'Fog Machines', ar: 'آلات دخان' }, parent_id: lightingEffects.id },
      { slug: 'lasers', name: { en: 'Lasers', ar: 'ليزر' }, parent_id: lightingEffects.id },
    ],
  });

  const cateringEquipment = await prisma.categories.create({
    data: { slug: 'catering-equipment', name: { en: 'Catering Equipment', ar: 'معدات كاترينج' }, parent_id: eventParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'chafing-dishes', name: { en: 'Chafing Dishes', ar: 'أطباق تسخين' }, parent_id: cateringEquipment.id },
      { slug: 'food-warmers', name: { en: 'Food Warmers', ar: 'سخانات طعام' }, parent_id: cateringEquipment.id },
      { slug: 'beverage-dispensers', name: { en: 'Beverage Dispensers', ar: 'موزع مشروبات' }, parent_id: cateringEquipment.id },
      { slug: 'catering-coffee-machines', name: { en: 'Coffee Machines', ar: 'ماكينات قهوة' }, parent_id: cateringEquipment.id },
      { slug: 'catering-barbecuing', name: { en: 'Barbecuing Equipment', ar: 'معدات شواء' }, parent_id: cateringEquipment.id },
    ],
  });

  const tentsOutdoor = await prisma.categories.create({
    data: { slug: 'tents-outdoor', name: { en: 'Tents & Outdoor', ar: 'خيم وخارجي' }, parent_id: eventParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'event-tents', name: { en: 'Tents', ar: 'خيم' }, parent_id: tentsOutdoor.id },
      { slug: 'umbrellas', name: { en: 'Umbrellas', ar: 'مظلات' }, parent_id: tentsOutdoor.id },
      { slug: 'portable-heaters', name: { en: 'Portable Heaters', ar: 'مدافئ محمولة' }, parent_id: tentsOutdoor.id },
      { slug: 'outdoor-fans', name: { en: 'Outdoor Fans', ar: 'مراوح خارجية' }, parent_id: tentsOutdoor.id },
    ],
  });

  // 4. Fashion & Accessories
  const fashionParent = await prisma.categories.create({
    data: {
      slug: 'fashion-accessories',
      name: { en: 'Fashion & Accessories', ar: 'أزياء وإكسسوارات' },
    },
  });

  const clothing = await prisma.categories.create({
    data: { slug: 'clothing', name: { en: 'Clothing', ar: 'ملابس' }, parent_id: fashionParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'suits', name: { en: 'Suits', ar: 'بزات' }, parent_id: clothing.id },
      { slug: 'dresses', name: { en: 'Dresses', ar: 'فساتين' }, parent_id: clothing.id },
      { slug: 'costumes', name: { en: 'Costumes', ar: 'أزياء تنكرية' }, parent_id: clothing.id },
    ],
  });

  const luxuryFashion = await prisma.categories.create({
    data: { slug: 'luxury-fashion', name: { en: 'Luxury Fashion', ar: 'أزياء فاخرة' }, parent_id: fashionParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'designer-bags', name: { en: 'Designer Bags', ar: 'شنط ماركات' }, parent_id: luxuryFashion.id },
      { slug: 'watches', name: { en: 'Watches', ar: 'ساعات' }, parent_id: luxuryFashion.id },
      { slug: 'jewelry', name: { en: 'Jewelry', ar: 'مجوهرات' }, parent_id: luxuryFashion.id },
      { slug: 'sunglasses', name: { en: 'Sunglasses', ar: 'نظارات شمسية' }, parent_id: luxuryFashion.id },
    ],
  });

  const footwear = await prisma.categories.create({
    data: { slug: 'footwear', name: { en: 'Footwear', ar: 'أحذية' }, parent_id: fashionParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'sneakers', name: { en: 'Sneakers', ar: 'جزمة رياضية' }, parent_id: footwear.id },
      { slug: 'heels', name: { en: 'Heels', ar: 'كعب عالي' }, parent_id: footwear.id },
      { slug: 'boots', name: { en: 'Boots', ar: 'بوتات' }, parent_id: footwear.id },
      { slug: 'formal-shoes', name: { en: 'Formal Shoes', ar: 'أحذية رسمية' }, parent_id: footwear.id },
    ],
  });

  // 5. Sports & Outdoor
  const sportsParent = await prisma.categories.create({
    data: {
      slug: 'sports-outdoor',
      name: { en: 'Sports & Outdoor', ar: 'رياضات وخارجية' },
    },
  });

  const teamSports = await prisma.categories.create({
    data: { slug: 'team-sports', name: { en: 'Team Sports', ar: 'رياضات جماعية' }, parent_id: sportsParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'football-gear', name: { en: 'Football Gear', ar: 'معدات كرة قدم' }, parent_id: teamSports.id },
      { slug: 'basketball-equipment', name: { en: 'Basketball Equipment', ar: 'معدات كرة سلة' }, parent_id: teamSports.id },
      { slug: 'tennis-gear', name: { en: 'Tennis Gear', ar: 'معدات تنس' }, parent_id: teamSports.id },
      { slug: 'volleyball-equipment', name: { en: 'Volleyball Equipment', ar: 'معدات كرة طائرة' }, parent_id: teamSports.id },
      { slug: 'paddle-gear', name: { en: 'Paddle Gear', ar: 'معدات بادل' }, parent_id: teamSports.id },
    ],
  });

  const outdoorAdventure = await prisma.categories.create({
    data: { slug: 'outdoor-adventure', name: { en: 'Outdoor Adventure', ar: 'مغامرات خارجية' }, parent_id: sportsParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'camping-gear', name: { en: 'Camping Gear', ar: 'معدات تخييم' }, parent_id: outdoorAdventure.id },
      { slug: 'hiking-equipment', name: { en: 'Hiking Equipment', ar: 'معدات تنزه' }, parent_id: outdoorAdventure.id },
      { slug: 'camping-tents', name: { en: 'Tents', ar: 'خيم' }, parent_id: outdoorAdventure.id },
      { slug: 'sleeping-bags', name: { en: 'Sleeping Bags', ar: 'أكياس نوم' }, parent_id: outdoorAdventure.id },
      { slug: 'hiking-backpacks', name: { en: 'Backpacks', ar: 'حقائب ظهر' }, parent_id: outdoorAdventure.id },
      { slug: 'beachbuggy', name: { en: 'Beachbuggy', ar: 'عربة شاطئ' }, parent_id: outdoorAdventure.id },
    ],
  });

  const waterSports = await prisma.categories.create({
    data: { slug: 'water-sports', name: { en: 'Water Sports', ar: 'رياضات مائية' }, parent_id: sportsParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'kayaks', name: { en: 'Kayaks', ar: 'كياك' }, parent_id: waterSports.id },
      { slug: 'paddle-boards', name: { en: 'Paddle Boards', ar: 'ألواح تجديف' }, parent_id: waterSports.id },
      { slug: 'surfboards', name: { en: 'Surfboards', ar: 'ألواح ركمجة' }, parent_id: waterSports.id },
      { slug: 'diving-gear', name: { en: 'Diving Gear', ar: 'معدات غوص' }, parent_id: waterSports.id },
      { slug: 'jet-ski', name: { en: 'Jet Ski', ar: 'جت سكي' }, parent_id: waterSports.id },
      { slug: 'snorkeling-gear', name: { en: 'Snorkeling Gear', ar: 'معدات سنوركلينج' }, parent_id: waterSports.id },
    ],
  });

  const cycling = await prisma.categories.create({
    data: { slug: 'cycling', name: { en: 'Cycling', ar: 'ركوب دراجات' }, parent_id: sportsParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'bicycles', name: { en: 'Bicycles', ar: 'دراجات هوائية' }, parent_id: cycling.id },
      { slug: 'mountain-bikes', name: { en: 'Mountain Bikes', ar: 'دراجات جبلية' }, parent_id: cycling.id },
      { slug: 'cycling-helmets', name: { en: 'Helmets', ar: 'خوذات' }, parent_id: cycling.id },
      { slug: 'bike-accessories', name: { en: 'Bike Accessories', ar: 'اكسسوارات دراجات' }, parent_id: cycling.id },
    ],
  });

  // 6. Baby & Kids
  const babyKidsParent = await prisma.categories.create({
    data: {
      slug: 'baby-kids',
      name: { en: 'Baby & Kids', ar: 'أطفال ورُضع' },
    },
  });

  const babyGear = await prisma.categories.create({
    data: { slug: 'baby-gear', name: { en: 'Baby Gear', ar: 'معدات أطفال رضع' }, parent_id: babyKidsParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'strollers', name: { en: 'Strollers', ar: 'عربات أطفال' }, parent_id: babyGear.id },
      { slug: 'car-seats', name: { en: 'Car Seats', ar: 'مقاعد سيارة' }, parent_id: babyGear.id },
      { slug: 'cribs', name: { en: 'Cribs', ar: 'أسرة أطفال' }, parent_id: babyGear.id },
      { slug: 'high-chairs', name: { en: 'High Chairs', ar: 'كراسي طعام' }, parent_id: babyGear.id },
      { slug: 'baby-carriers', name: { en: 'Baby Carriers', ar: 'حامل أطفال' }, parent_id: babyGear.id },
    ],
  });

  const toys = await prisma.categories.create({
    data: { slug: 'toys', name: { en: 'Toys', ar: 'ألعاب' }, parent_id: babyKidsParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'educational-toys', name: { en: 'Educational Toys', ar: 'ألعاب تعليمية' }, parent_id: toys.id },
      { slug: 'ride-ons', name: { en: 'Ride-ons', ar: 'عربات ركوب' }, parent_id: toys.id },
      { slug: 'playhouses', name: { en: 'Playhouses', ar: 'بيوت ألعاب' }, parent_id: toys.id },
      { slug: 'kids-board-games', name: { en: 'Board Games', ar: 'ألعاب لوحية' }, parent_id: toys.id },
    ],
  });

  const partyItems = await prisma.categories.create({
    data: { slug: 'kids-party-items', name: { en: 'Party Items', ar: 'مستلزمات حفلات' }, parent_id: babyKidsParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'kids-party-decor', name: { en: 'Kids Party Decor', ar: 'ديكور حفلات أطفال' }, parent_id: partyItems.id },
      { slug: 'soft-play-equipment', name: { en: 'Soft Play Equipment', ar: 'معدات لعب لينة' }, parent_id: partyItems.id },
    ],
  });

  // 7. Home & Furniture
  const homeParent = await prisma.categories.create({
    data: {
      slug: 'home-furniture',
      name: { en: 'Home & Furniture', ar: 'المنزل والأثاث' },
    },
  });

  const homeFurniture = await prisma.categories.create({
    data: { slug: 'home-furniture-sub', name: { en: 'Furniture', ar: 'أثاث' }, parent_id: homeParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'sofas', name: { en: 'Sofas', ar: 'كنب' }, parent_id: homeFurniture.id },
      { slug: 'dining-tables', name: { en: 'Dining Tables', ar: 'طاولات طعام' }, parent_id: homeFurniture.id },
      { slug: 'office-chairs', name: { en: 'Office Chairs', ar: 'كراسي مكتب' }, parent_id: homeFurniture.id },
      { slug: 'home-desks', name: { en: 'Desks', ar: 'مكاتب' }, parent_id: homeFurniture.id },
    ],
  });

  const homeAppliances = await prisma.categories.create({
    data: { slug: 'home-appliances', name: { en: 'Home Appliances', ar: 'أجهزة منزلية' }, parent_id: homeParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'refrigerators-coolers', name: { en: 'Refrigerators/Coolers', ar: 'ثلاجات/مبرّدات' }, parent_id: homeAppliances.id },
      { slug: 'washing-machines', name: { en: 'Washing Machines', ar: 'غسالات' }, parent_id: homeAppliances.id },
      { slug: 'dryers', name: { en: 'Dryers', ar: 'نشافات' }, parent_id: homeAppliances.id },
      { slug: 'microwaves', name: { en: 'Microwaves', ar: 'ميكروويف' }, parent_id: homeAppliances.id },
      { slug: 'air-fryers', name: { en: 'Air Fryers', ar: 'مقلايات هوائية' }, parent_id: homeAppliances.id },
    ],
  });

  const kitchenEquipment = await prisma.categories.create({
    data: { slug: 'kitchen-equipment', name: { en: 'Kitchen Equipment', ar: 'معدات مطبخ' }, parent_id: homeParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'kitchen-mixers', name: { en: 'Mixers', ar: 'خلاطات' }, parent_id: kitchenEquipment.id },
      { slug: 'blenders', name: { en: 'Blenders', ar: 'كبه' }, parent_id: kitchenEquipment.id },
      { slug: 'home-coffee-machines', name: { en: 'Coffee Machines', ar: 'ماكينات قهوة' }, parent_id: kitchenEquipment.id },
      { slug: 'cookware-sets', name: { en: 'Cookware Sets', ar: 'طقم طبخ' }, parent_id: kitchenEquipment.id },
      { slug: 'home-barbecuing', name: { en: 'Barbecuing Equipment', ar: 'معدات شواء' }, parent_id: kitchenEquipment.id },
    ],
  });

  const homeDecor = await prisma.categories.create({
    data: { slug: 'home-decor', name: { en: 'Décor', ar: 'ديكور' }, parent_id: homeParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'home-rugs', name: { en: 'Rugs', ar: 'سجاد' }, parent_id: homeDecor.id },
      { slug: 'home-mirrors', name: { en: 'Mirrors', ar: 'مرايات' }, parent_id: homeDecor.id },
      { slug: 'lamps', name: { en: 'Lamps', ar: 'لمبات' }, parent_id: homeDecor.id },
      { slug: 'art-pieces', name: { en: 'Art Pieces', ar: 'قطع فنية' }, parent_id: homeDecor.id },
    ],
  });

  // 8. Real Estate & Spaces
  const realEstateParent = await prisma.categories.create({
    data: {
      slug: 'real-estate-spaces',
      name: { en: 'Real Estate & Spaces', ar: 'عقارات ومساحات' },
    },
  });

  const residential = await prisma.categories.create({
    data: { slug: 'residential', name: { en: 'Residential', ar: 'سكني' }, parent_id: realEstateParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'apartments', name: { en: 'Apartments', ar: 'شقق' }, parent_id: residential.id },
      { slug: 'villas', name: { en: 'Villas', ar: 'فلل' }, parent_id: residential.id },
      { slug: 'rooms', name: { en: 'Rooms', ar: 'غرف' }, parent_id: residential.id },
      { slug: 'vacation-homes', name: { en: 'Vacation Homes', ar: 'بيوت عطلات' }, parent_id: residential.id },
    ],
  });

  const commercial = await prisma.categories.create({
    data: { slug: 'commercial', name: { en: 'Commercial', ar: 'تجاري' }, parent_id: realEstateParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'commercial-offices', name: { en: 'Offices', ar: 'مكاتب' }, parent_id: commercial.id },
      { slug: 'retail-spaces', name: { en: 'Retail Spaces', ar: 'مساحات تجزئة' }, parent_id: commercial.id },
      { slug: 'warehouses', name: { en: 'Warehouses', ar: 'مستودعات' }, parent_id: commercial.id },
      { slug: 'studios', name: { en: 'Studios', ar: 'استوديوهات' }, parent_id: commercial.id },
    ],
  });

  const eventSpaces = await prisma.categories.create({
    data: { slug: 'event-spaces', name: { en: 'Event Spaces', ar: 'مساحات مناسبات' }, parent_id: realEstateParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'wedding-venues', name: { en: 'Wedding Venues', ar: 'قاعات أفراح' }, parent_id: eventSpaces.id },
      { slug: 'meeting-rooms', name: { en: 'Meeting Rooms', ar: 'غرف اجتماعات' }, parent_id: eventSpaces.id },
      { slug: 'conference-halls', name: { en: 'Conference Halls', ar: 'قاعات مؤتمرات' }, parent_id: eventSpaces.id },
      { slug: 'rooftops', name: { en: 'Rooftops', ar: 'أسطح' }, parent_id: eventSpaces.id },
    ],
  });

  const storage = await prisma.categories.create({
    data: { slug: 'storage', name: { en: 'Storage', ar: 'تخزين' }, parent_id: realEstateParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'storage-units', name: { en: 'Storage Units', ar: 'وحدات تخزين' }, parent_id: storage.id },
      { slug: 'garage-spaces', name: { en: 'Garage Spaces', ar: 'جراجات' }, parent_id: storage.id },
    ],
  });

  // 9. Beauty & Wellness
  const beautyParent = await prisma.categories.create({
    data: {
      slug: 'beauty-wellness',
      name: { en: 'Beauty & Wellness', ar: 'جمال وعافية' },
    },
  });

  const beautyEquipment = await prisma.categories.create({
    data: { slug: 'beauty-equipment', name: { en: 'Beauty Equipment', ar: 'معدات تجميل' }, parent_id: beautyParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'makeup-stations', name: { en: 'Makeup Stations', ar: 'محطات مكياج' }, parent_id: beautyEquipment.id },
      { slug: 'salon-chairs', name: { en: 'Salon Chairs', ar: 'كراسي صالون' }, parent_id: beautyEquipment.id },
      { slug: 'ring-lights', name: { en: 'Ring Lights', ar: 'حلقات إضاءة' }, parent_id: beautyEquipment.id },
      { slug: 'beauty-mirrors', name: { en: 'Mirrors', ar: 'مرايات' }, parent_id: beautyEquipment.id },
    ],
  });

  const wellness = await prisma.categories.create({
    data: { slug: 'wellness', name: { en: 'Wellness', ar: 'عافية' }, parent_id: beautyParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'massage-tables', name: { en: 'Massage Tables', ar: 'طاولات مساج' }, parent_id: wellness.id },
      { slug: 'spa-equipment', name: { en: 'Spa Equipment', ar: 'معدات سبا' }, parent_id: wellness.id },
      { slug: 'sauna-equipment', name: { en: 'Sauna Equipment', ar: 'معدات ساونا' }, parent_id: wellness.id },
    ],
  });

  const medicalEquipment = await prisma.categories.create({
    data: { slug: 'medical-equipment', name: { en: 'Medical Equipment', ar: 'معدات طبية' }, parent_id: beautyParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'wheelchairs', name: { en: 'Wheelchairs', ar: 'كراسي متحركة' }, parent_id: medicalEquipment.id },
      { slug: 'crutches', name: { en: 'Crutches', ar: 'عكازات' }, parent_id: medicalEquipment.id },
    ],
  });

  // 10. Musical Instruments
  const musicalParent = await prisma.categories.create({
    data: {
      slug: 'musical-instruments',
      name: { en: 'Musical Instruments', ar: 'آلات موسيقية' },
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'guitars', name: { en: 'Guitars', ar: 'جيتارات' }, parent_id: musicalParent.id },
      { slug: 'keyboards', name: { en: 'Keyboards', ar: 'كيبورد' }, parent_id: musicalParent.id },
      { slug: 'drums', name: { en: 'Drums', ar: 'طبول' }, parent_id: musicalParent.id },
      { slug: 'dj-controllers', name: { en: 'DJ Controllers', ar: 'كينترولرات دي جي' }, parent_id: musicalParent.id },
      { slug: 'amplifiers', name: { en: 'Amplifiers', ar: 'مكبرات صوت' }, parent_id: musicalParent.id },
    ],
  });

  // 11. Books, Media & Education
  const booksParent = await prisma.categories.create({
    data: {
      slug: 'books-media-education',
      name: { en: 'Books, Media & Education', ar: 'كتب، ميديا، تعليم' },
    },
  });

  const books = await prisma.categories.create({
    data: { slug: 'books-category', name: { en: 'Books', ar: 'كتب' }, parent_id: booksParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'textbooks', name: { en: 'Textbooks', ar: 'كتب دراسية' }, parent_id: books.id },
      { slug: 'fiction', name: { en: 'Fiction', ar: 'روايات' }, parent_id: books.id },
      { slug: 'non-fiction', name: { en: 'Non Fiction', ar: 'كتب واقعية' }, parent_id: books.id },
      { slug: 'business-books', name: { en: 'Business Books', ar: 'كتب أعمال' }, parent_id: books.id },
    ],
  });

  const educationalEquipment = await prisma.categories.create({
    data: { slug: 'educational-equipment', name: { en: 'Educational Equipment', ar: 'معدات تعليمية' }, parent_id: booksParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'whiteboards', name: { en: 'Whiteboards', ar: 'سبورات بيضاء' }, parent_id: educationalEquipment.id },
      { slug: 'smartboards', name: { en: 'Smartboards', ar: 'سبورات ذكية' }, parent_id: educationalEquipment.id },
      { slug: 'lab-equipment', name: { en: 'Lab Equipment', ar: 'معدات معمل' }, parent_id: educationalEquipment.id },
      { slug: 'calculators', name: { en: 'Calculators', ar: 'آلات حاسبة' }, parent_id: educationalEquipment.id },
    ],
  });

  const media = await prisma.categories.create({
    data: { slug: 'media', name: { en: 'Media', ar: 'وسائط' }, parent_id: booksParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'dvds', name: { en: 'DVDs', ar: 'دي في دي' }, parent_id: media.id },
      { slug: 'blu-rays', name: { en: 'Blu-rays', ar: 'بلو راي' }, parent_id: media.id },
      { slug: 'media-board-games', name: { en: 'Board Games', ar: 'ألعاب لوحية' }, parent_id: media.id },
    ],
  });

  // 12. Business & Office
  const businessParent = await prisma.categories.create({
    data: {
      slug: 'business-office',
      name: { en: 'Business & Office', ar: 'أعمال ومكتب' },
    },
  });

  const businessOfficeFurniture = await prisma.categories.create({
    data: { slug: 'business-office-furniture', name: { en: 'Office Furniture', ar: 'أثاث مكتبي' }, parent_id: businessParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'office-desks', name: { en: 'Desks', ar: 'مكاتب' }, parent_id: businessOfficeFurniture.id },
      { slug: 'office-chairs-business', name: { en: 'Chairs', ar: 'كراسي' }, parent_id: businessOfficeFurniture.id },
      { slug: 'filing-cabinets', name: { en: 'Filing Cabinets', ar: 'خزائن ملفات' }, parent_id: businessOfficeFurniture.id },
    ],
  });

  const posSystems = await prisma.categories.create({
    data: { slug: 'pos-systems', name: { en: 'POS Systems', ar: 'أنظمة نقاط بيع' }, parent_id: businessParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'cash-registers', name: { en: 'Cash Registers', ar: 'كاشير' }, parent_id: posSystems.id },
      { slug: 'barcode-scanners', name: { en: 'Barcode Scanners', ar: 'سكانر باركود' }, parent_id: posSystems.id },
    ],
  });

  const industrial = await prisma.categories.create({
    data: { slug: 'industrial', name: { en: 'Industrial', ar: 'صناعي' }, parent_id: businessParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'forklifts', name: { en: 'Forklifts', ar: 'كلاركات' }, parent_id: industrial.id },
      { slug: 'pallet-jacks', name: { en: 'Pallet Jacks', ar: 'جاك باليت' }, parent_id: industrial.id },
      { slug: 'packaging-machines', name: { en: 'Packaging Machines', ar: 'ماكينات تغليف' }, parent_id: industrial.id },
    ],
  });

  // 13. Travel & Luggage
  const travelParent = await prisma.categories.create({
    data: {
      slug: 'travel-luggage',
      name: { en: 'Travel & Luggage', ar: 'سفر وأمتعة' },
    },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'suitcases', name: { en: 'Suitcases', ar: 'شنط سفر' }, parent_id: travelParent.id },
      { slug: 'travel-backpacks', name: { en: 'Travel Backpacks', ar: 'حقائب ظهر سفر' }, parent_id: travelParent.id },
      { slug: 'portable-wifi-devices', name: { en: 'Portable WiFi Devices', ar: 'أجهزة واي فاي محمولة' }, parent_id: travelParent.id },
      { slug: 'travel-accessories', name: { en: 'Travel Accessories', ar: 'اكسسوارات سفر' }, parent_id: travelParent.id },
      { slug: 'power-banks', name: { en: 'Power Banks', ar: 'باور بانك' }, parent_id: travelParent.id },
    ],
  });

  // 14. Pets
  const petsParent = await prisma.categories.create({
    data: {
      slug: 'pets',
      name: { en: 'Pets', ar: 'حيوانات أليفة' },
    },
  });

  const petEquipment = await prisma.categories.create({
    data: { slug: 'pet-equipment', name: { en: 'Pet Equipment', ar: 'معدات حيوانات' }, parent_id: petsParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'pet-carriers', name: { en: 'Pet Carriers', ar: 'حامل حيوان' }, parent_id: petEquipment.id },
      { slug: 'cages', name: { en: 'Cages', ar: 'أقفاص' }, parent_id: petEquipment.id },
      { slug: 'grooming-equipment', name: { en: 'Grooming Equipment', ar: 'معدات استحمام' }, parent_id: petEquipment.id },
    ],
  });

  const petAccessories = await prisma.categories.create({
    data: { slug: 'pet-accessories', name: { en: 'Pet Accessories', ar: 'اكسسوارات حيوانات' }, parent_id: petsParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'pet-beds', name: { en: 'Beds', ar: 'أسرة' }, parent_id: petAccessories.id },
      { slug: 'pet-toys', name: { en: 'Toys', ar: 'ألعاب' }, parent_id: petAccessories.id },
      { slug: 'feeding-equipment', name: { en: 'Feeding Equipment', ar: 'معدات تغذية' }, parent_id: petAccessories.id },
    ],
  });

  // 15. Art & Creative
  const artParent = await prisma.categories.create({
    data: {
      slug: 'art-creative',
      name: { en: 'Art & Creative', ar: 'فن وإبداع' },
    },
  });

  const artSupplies = await prisma.categories.create({
    data: { slug: 'art-supplies', name: { en: 'Art Supplies', ar: 'لوازم فنية' }, parent_id: artParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: 'paint-equipment', name: { en: 'Paint Equipment', ar: 'معدات طلاء' }, parent_id: artSupplies.id },
      { slug: 'pottery-wheels', name: { en: 'Pottery Wheels', ar: 'عجلات فخار' }, parent_id: artSupplies.id },
    ],
  });

  const creativeEquipment = await prisma.categories.create({
    data: { slug: 'creative-equipment', name: { en: 'Creative Equipment', ar: 'معدات إبداعية' }, parent_id: artParent.id },
  });
  await prisma.categories.createMany({
    data: [
      { slug: '3d-printers', name: { en: '3D Printers', ar: 'طابعات ثلاثية الأبعاد' }, parent_id: creativeEquipment.id },
      { slug: 'sewing-machines', name: { en: 'Sewing Machines', ar: 'ماكينات خياطة' }, parent_id: creativeEquipment.id },
      { slug: 'cricut-machines', name: { en: 'Cricut Machines', ar: 'ماكينات كريكوت' }, parent_id: creativeEquipment.id },
    ],
  });

  console.log('✅ Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });