import { Product, AuctionLot, Review } from '../types';

const islamicDirhamPair = '/src/assets/images/islamic_dirham_pair_1782213974621.jpg';
const abbasidSilverDirham = '/src/assets/images/abbasid_silver_dirham_1782213987520.jpg';
const umayyadGoldDinar = '/src/assets/images/umayyad_gold_dinar_1782214000777.jpg';

const athenianOwlDark = '/src/assets/images/athenian_owl_dark_1782214465474.jpg';
const athenaObverseSilver = '/src/assets/images/athena_obverse_silver_1782214480028.jpg';
const athenianOwlLight = '/src/assets/images/athenian_owl_light_1782214498834.jpg';

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'p1',
    sku: 'NBJ-AC-2026-01',
    title: 'Attic Athenian silver Tetradrachm',
    category: 'Ancient Coins',
    price: 2450, // USD
    era: 'c. 454-404 BC',
    dynasty: 'Classical Greece (Athens)',
    material: 'Silver',
    availability: 'In Stock',
    images: [
      athenaObverseSilver,
      athenianOwlDark,
      athenianOwlLight
    ],
    description: 'An exceptionally preserved Athenian silver tetradrachm dating back to the height of the Athenian Empire. Featuring the iconic helmeted head of Athena on the obverse, and the owl of Athens with an olive sprig and crescent moon on the reverse. Highly lustrous with sharp strikes on both sides. A cornerstone of ancient Greek numismatics.',
    historicalBackground: 'The silver tetradrachm of Athens was the "dollar of antiquity," widely used throughout the Mediterranean basin to facilitate trade, fund civic architecture (including the Parthenon), and pay mercenary armies. The design remains one of the most recognizable cultural icons of western civilization, symbolizing wisdom, victory, and the birth of democracy.',
    provenance: 'Ex-Collection Dr. Walter Müller, Munich, acquired in the late 1980s; formerly in the collection of Jean Vinchon, Paris (Auction Nov 1978, Lot 142). Supplied with full certificate of authenticity from NBJ Art Gallery.',
    condition: 'Extremely Fine (EF), choice strike and centering',
    dimensions: '24.5mm',
    weight: '17.20g',
    certification: 'NGC Certified Ch VF, Strike 5/5, Surface 4/5',
    viewsCount: 142
  },
  {
    id: 'p2',
    sku: 'NBJ-IC-2026-02',
    title: 'Umayyad Gold Dinar - Khalili Strike',
    category: 'Islamic Coins',
    price: 4800,
    era: 'AH 95 / 713 AD',
    dynasty: 'Umayyad Caliphate',
    material: 'Gold',
    availability: 'In Stock',
    images: [
      umayyadGoldDinar,
      islamicDirhamPair,
      abbasidSilverDirham
    ],
    description: 'A stunning gold dinar struck during the reign of Caliph Al-Walid I. It contains flawless Kufic inscription containing the Kalima (the Islamic declaration of faith) on both obverse and reverse. The gold is remarkably bright post-conservation, maintaining its original mint luster with no signs of clipping.',
    historicalBackground: 'Under Al-Walid I, the Umayyad Caliphate reached its greatest territorial extent, spanning from Spain to the Indus River. The monetary reforms initiated by Caliph Abd al-Malik in AH 77 replaced previous Byzantine and Sasanian designs with an entirely epigraphic coinage, establishing the standard Islamic numismatic traditions for centuries to come.',
    provenance: 'Struck at the Damascus Mint. From a legal London-based collection established in the early 1990s; previously acquired from Spink & Son Ltd., London (1992).',
    condition: 'Superb Extremely Fine (S-EF)',
    dimensions: '20.1mm',
    weight: '4.28g',
    certification: 'NGC Certified MS 61 (Cert #48392120-02)',
    viewsCount: 238
  },
  {
    id: 'p3',
    sku: 'NBJ-AC-2026-03',
    title: 'Hadrian Aureus - Egypt Travel Commemorative',
    category: 'Ancient Coins',
    price: 9500,
    era: 'c. 134-138 AD',
    dynasty: 'Nerva-Antonine Dynasty (Roman Empire)',
    material: 'Gold',
    availability: 'In Stock',
    images: [
      'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1589149013915-d7364b73b22b?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'An exceedingly rare and beautiful gold Aureus struck in Rome to commemorate Emperor Hadrian\'s historic journeys to Egypt. Obverse presents a high-relief, masterful portrait of Hadrian, laureate, looking right. Reverse depicts the personification of Alexandria-Egypt reclining, holding a sistrum, and resting her arm on a basket of grain.',
    historicalBackground: 'Hadrian spent much of his reign traveling to inspect Rome\'s provinces. His voyage to Egypt in 130 AD was famous for both its cultural significance and the tragedy of his favorite Antinous. Coinage from this "Travel Series" is highly prized by collectors for its exquisite, naturalistic portraits and architectural/provincial reverse imagery.',
    provenance: 'Ex-Numismatic Fine Arts, Auction XII (1983), Lot 319. From the estate of a Swiss private collector, Basel.',
    condition: 'Choice Very Fine (CVF) with beautiful red-gold toning',
    dimensions: '19.5mm',
    weight: '7.21g',
    certification: 'Certified by David R. Sear (A.C.C.S. Certificate No. R-9482)',
    viewsCount: 310
  },
  {
    id: 'p4',
    sku: 'NBJ-AN-2026-04',
    title: 'Apulian Red-Figure Terracotta Amphora',
    category: 'Antiquities',
    price: 12500,
    era: 'c. 340-320 BC',
    dynasty: 'South Italian Greek (Apulia)',
    material: 'Terracotta',
    availability: 'Reserved',
    images: [
      'https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A brilliantly decorated Apulian red-figure amphora, attributed to the Circle of the Underworld Painter. Side A depicts a seated Greek warrior wearing a Chalcidian-style helmet, receiving an offering from a draped female maiden. Side B presents a highly detailed female head rising from a floral calyx surrounded by scrolled tendrils.',
    historicalBackground: 'Apulian pottery represents the peak of Greek ceramic art in southern Italy (Magna Graecia). Painted pottery from this region was used for banquets, funerary offerings, and prestige gift exchanges. This piece showcases the complex, multi-figured compositions and elaborate polychromed details characteristic of late classical Italian-Greek arts.',
    provenance: 'Ex-Sotheby’s, London, July 1989, Lot 234; acquired by private collector J. L. Olivier, Geneva; thence by descent. Comes with French Cultural Passport No. 195213 and Art Loss Register Certificate.',
    condition: 'Complete, intact save for minor cosmetic restoration on the rim and handles. Vivid slip pigments.',
    dimensions: 'Height: 45.2 cm',
    weight: '2.84 kg',
    certification: 'Oxford Authentication Thermoluminescence Test (Ref: C109k48) confirming date of manufacture',
    viewsCount: 420
  },
  {
    id: 'p5',
    sku: 'NBJ-IC-2026-05',
    title: 'Abbasid Silver Dirham of Harun al-Rashid',
    category: 'Islamic Coins',
    price: 850,
    era: 'AH 186 / 802 AD',
    dynasty: 'Abbasid Caliphate',
    material: 'Silver',
    availability: 'In Stock',
    images: [
      abbasidSilverDirham,
      islamicDirhamPair
    ],
    description: 'An elegant silver dirham minted at Madinat al-Salam (Baghdad) during the golden age of the Islamic world, explicitly under the reign of Caliph Harun al-Rashid (of Thousand and One Nights fame). It includes the names of regional governors and clean, classic Abbasid epigraphs detailing the date and mint.',
    historicalBackground: 'Caliph Harun al-Rashid established Baghdad as the global metropolis of science, trade, and philosophy. The Dirham was the primary currency of international commerce, found as far north as Scandinavia in Viking hoards, demonstrating the extensive trade routes maintained by Islamic merchants during this era.',
    provenance: 'Found in a legal hoard discovery in Iraq (pre-1970); exported via classical channels; formerly registered with the Ministry of Culture in Beirut (1974).',
    condition: 'About Extremely Fine (A-EF) with light grey patina',
    dimensions: '25.0mm',
    weight: '2.95g',
    certification: 'NGC Certified VF 30 (Harun Al-Rashid Period)',
    viewsCount: 189
  },
  {
    id: 'p6',
    sku: 'NBJ-ART-2026-06',
    title: 'Mesopotamian Haematite Cylinder Seal',
    category: 'Artifacts',
    price: 6400,
    era: 'Old Babylonian Period, c. 1800-1600 BC',
    dynasty: 'Babylonian Empire',
    material: 'Haematite',
    availability: 'In Stock',
    images: [
      'https://images.unsplash.com/photo-1599508704512-2f19efd1e35f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'An exquisitely carved Old Babylonian haematite cylinder seal. Intaglio scene depicts the storm god Adad holding a lightning fork, standing before a suppliant goddess and a king presenting an animal offering. Two lines of cuneiform inscriptions declare: "Shamash, Ayya," invoking the sun god and his consort. A supreme masterwork of early lapidary art.',
    historicalBackground: 'Cylinder seals were rolled out onto wet clay to sign tablets, contracts, and secure storerooms in ancient Mesopotamia. In addition to being legal signatures, they acted as powerful protective amulets that aligned the wearer with celestial deities. Old Babylonian haematite seals are highly prized for their metallic glaze and incredibly crisp carving.',
    provenance: 'Ex-Eshmael Gallery of Mesopotamian Art, New York (1975); Christie’s London (Ancient Near Eastern Art, July 1994, Lot 12). Full photographic roll-out impression accompanies the purchase.',
    condition: 'Superb, structurally pristine, with extremely sharp engraving detail',
    dimensions: 'Length: 26mm, Diameter: 13mm',
    weight: '11.8g',
    certification: 'Registered and certified by the Association of Ancient Antiquities Dealers (IADAA)',
    viewsCount: 295
  },
  {
    id: 'p7',
    sku: 'NBJ-MED-2026-07',
    title: 'Ottoman Empire Silver Accession Token',
    category: 'Medals & Tokens',
    price: 450,
    era: 'AH 1293 / 1876 AD',
    dynasty: 'Ottoman Dynasty',
    material: 'Silver',
    availability: 'In Stock',
    images: [
      'https://images.unsplash.com/photo-1622322422290-21a48c69beeb?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'An exceptional silver commemorative token struck at the Constantinople mint (Kostantiniyye) to celebrate the accession of Sultan Abdul Hamid II to the Ottoman throne. Beautifully displays the Sultan\'s official Tughra monogram on the obverse, surrounded by intricate floral wreaths.',
    historicalBackground: 'Sultan Abdul Hamid II was the last absolute ruler of the Ottoman Empire, reigning during a tumultuous period of modernization and conflict (the First Constitutional Era). These tokens were distributed during official accession parades to delegates and guards at the Yıldız Palace.',
    provenance: 'From the collection of an Ottoman Empire numismatics specialist based in Istanbul, acquired in the 1960s; thence by family inheritance.',
    condition: 'Very Fine (VF), light obverse scratches, dark attractive toning',
    dimensions: '22.0mm',
    weight: '5.50g',
    certification: 'Self-certified by NBJ Art Gallery, guaranteeing lifetime authenticity',
    viewsCount: 94
  },
  {
    id: 'p8',
    sku: 'NBJ-WC-2026-08',
    title: 'Venetian Gold Ducat of Doge Andrea Gritti',
    category: 'World Coins',
    price: 1850,
    era: 'c. 1523-1538 AD',
    dynasty: 'Republic of Venice',
    material: 'Gold',
    availability: 'In Stock',
    images: [
      'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A classic Venetian Gold Zecchino (Ducat). Obverse shows Saint Mark presenting a banner to the kneeling Doge, Andrea Gritti. Reverse depicts Jesus Christ standing within a mandorla of nine stars. The gold is remarkably pure, with the characteristic sharp hammering of early modern Italy.',
    historicalBackground: 'The Venetian Ducat was the dominant currency of trade throughout Eastern Europe and the Middle East during the Renaissance. Recognized for its unvarying gold content and beautiful spiritual design, it was minted virtually unchanged from 1284 until the fall of the Republic in 1797.',
    provenance: 'From a private estate in Verona, Italy, acquired in 1982.',
    condition: 'Near Extremely Fine (Near EF), perfectly centered strikes',
    dimensions: '21.0mm',
    weight: '3.49g',
    certification: 'NGC Certified MS 62 (Cert #57482910-09)',
    viewsCount: 156
  }
];

export const SEED_AUCTION_LOTS: AuctionLot[] = [
  {
    id: 'lot1',
    sku: 'NBJ-LOT-01',
    product: {
      id: 'p9',
      sku: 'NBJ-AC-2026-09',
      title: 'Alexander the Great Gold Stater',
      category: 'Ancient Coins',
      price: 6500, // starting bid representation
      era: 'c. 323-317 BC',
      dynasty: 'Kingdom of Macedon (Alexander III)',
      material: 'Gold',
      availability: 'In Stock',
      images: [
        'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1618042164219-62c820f10723?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'A magnificent gold stater minted during the lifetime or immediate posthumous period of Alexander the Great. Obverse reveals the head of Athena wearing an ornate Corinthian helmet decorated with a coiled serpent. Reverse features Nike, goddess of victory, standing left, holding a wreath and stylis.',
      historicalBackground: 'Struck in immense quantities to fund Alexander\'s campaigns across the Persian empire, these gold staters became symbols of Hellenistic authority. The representation of Nike celebrating victories served both as military propaganda and robust credit in international merchant transactions.',
      provenance: 'Struck at the Abydos mint. From the famous Propontis Hoard (acquired legally under pre-1970 UNESCO rules); previously in the collection of Heinz G., Munich.',
      condition: 'Superb Extremely Fine (S-EF), high lustre, pristine Nike feathers',
      dimensions: '18.5mm',
      weight: '8.54g',
      certification: 'NGC Certified Choice AU, Strike 5/5, Surface 5/5',
      viewsCount: 512
    },
    estimateMin: 7000,
    estimateMax: 9500,
    currentBid: 7800,
    startingBid: 6000,
    // Live countdown: set endsAt to tomorrow
    endsAt: (() => {
      const date = new Date();
      date.setDate(date.getDate() + 1); // Ends tomorrow
      date.setHours(20, 0, 0, 0); // At 8 PM
      return date.toISOString();
    })(),
    status: 'live',
    biddingHistory: [
      { id: 'b1', bidderName: 'Alexandros C.', bidderEmail: 'al***@gmail.com', amount: 6500, timestamp: '2026-06-19T14:30:00Z' },
      { id: 'b2', bidderName: 'NumisCollector', bidderEmail: 'nu***@yahoo.com', amount: 7000, timestamp: '2026-06-20T09:15:00Z' },
      { id: 'b3', bidderName: 'VCoinsVIP', bidderEmail: 'vc***@vip.net', amount: 7500, timestamp: '2026-06-20T18:42:00Z' },
      { id: 'b4', bidderName: 'Marcus Aurelius', bidderEmail: 'ma***@rome.org', amount: 7800, timestamp: '2026-06-20T22:30:00Z' }
    ],
    terms: 'Winner of this lot pays a 15% Buyer\'s Premium. Safe international Courier shipping applies via DHL/FedEx with full transit insurance. Guaranteed 100% authentic for life.'
  },
  {
    id: 'lot2',
    sku: 'NBJ-LOT-02',
    product: {
      id: 'p10',
      sku: 'NBJ-AN-2026-10',
      title: 'Byzantine Bronze Reliquary Cross',
      category: 'Antiquities',
      price: 3200,
      era: 'c. 9th-11th Century AD',
      dynasty: 'Macedonian Dynasty (Byzantine Empire)',
      material: 'Bronze',
      availability: 'In Stock',
      images: [
        'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'A genuine bronze reliquary cross (or Enkolpion) consisting of two hollow, hinged halves. The obverse depicts the crucified Christ in high relief, while the reverse depicts the Virgin Mary standing in an orant pose, flanked by busts of saints in circular medallions. Light green and brown encrusted mineral patina.',
      historicalBackground: 'Enkolpia were highly revered personal amulets worn by clergy, warriors, and noble citizens in the Byzantine Empire. They contained holy relics, such as fragments of the True Cross, bone splinters of saints, or blessed soil, which offered spiritual shield to the pilgrim during long voyages.',
      provenance: 'Acquired in Paris in 1968 from the estate of French diplomat Maurice de L’air; thence by lineage. Supplied with micro-dirt spectral analysis report.',
      condition: 'Very Fine, fully functional hinges, dark olive-bronze patina',
      dimensions: 'Height: 11.2 cm, Width: 6.8 cm',
      weight: '124g',
      certification: 'Laboratory tested and approved by S.A.T. (Sciences for Archaeological Tracing)',
      viewsCount: 388
    },
    estimateMin: 3500,
    estimateMax: 5000,
    currentBid: 3200,
    startingBid: 2800,
    // Ends in 3 days
    endsAt: (() => {
      const date = new Date();
      date.setDate(date.getDate() + 3);
      date.setHours(18, 30, 0, 0);
      return date.toISOString();
    })(),
    status: 'live',
    biddingHistory: [
      { id: 'b5', bidderName: 'PiousKnight', bidderEmail: 'pi***@clerical.fr', amount: 2800, timestamp: '2026-06-19T10:12:00Z' },
      { id: 'b6', bidderName: 'MuseumDonor', bidderEmail: 'do***@museum.org', amount: 3000, timestamp: '2026-06-20T16:05:00Z' },
      { id: 'b7', bidderName: 'ByzFan', bidderEmail: 'by***@telecom.net', amount: 3200, timestamp: '2026-06-20T23:55:00Z' }
    ],
    terms: 'Buyer\'s Premium is 15%. Fully certified provenance. Shipped in safe shock-absorbing casing.'
  },
  {
    id: 'lot3',
    sku: 'NBJ-LOT-03',
    product: {
      id: 'p11',
      sku: 'NBJ-AC-2026-11',
      title: 'Tiberius "Tribute Penny" Silver Denarius',
      category: 'Ancient Coins',
      price: 1200,
      era: 'c. 14-37 AD',
      dynasty: 'Julio-Claudian Dynasty (Roman Empire)',
      material: 'Silver',
      availability: 'In Stock',
      images: [
        'https://images.unsplash.com/photo-1608155686393-8fdd966d784d?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'A superb silver denarius of Tiberius, widely referred to as the biblical "Tribute Penny". Obverse exhibits Tiberius laureate, facing right. Reverse portrays Livia as Pax, seated on a throne, holding an olive branch and sceptre.',
      historicalBackground: 'This coin is famous for its associations in the Gospel of Matthew (22:15-22), where Jesus is asked "Is it lawful to pay taxes to Caesar or not?" and responds "Render therefore unto Caesar the things which are Caesar\'s." The Tribute Penny remains an essential coin for both ancient and biblical coin collectors.',
      provenance: 'From an established Scottish collection, Edinburgh, formed in the late 1970s; previously in the collection of Baldwin\'s, London.',
      condition: 'Near Extremely Fine (Near EF), perfectly centered, original cabinet toning',
      dimensions: '19.2mm',
      weight: '3.75g',
      certification: 'NGC Certified Choice VF (Cert #28394857-011)',
      viewsCount: 489
    },
    estimateMin: 1500,
    estimateMax: 2200,
    currentBid: 0,
    startingBid: 1200,
    // Upcoming: starts in 5 days
    endsAt: (() => {
      const date = new Date();
      date.setDate(date.getDate() + 5);
      date.setHours(12, 0, 0, 0);
      return date.toISOString();
    })(),
    status: 'upcoming',
    biddingHistory: [],
    terms: 'Bidding will open in 5 days. Guaranteed authentic.'
  },
  {
    id: 'lot4',
    sku: 'NBJ-LOT-04',
    product: {
      id: 'p12',
      sku: 'NBJ-IC-2026-12',
      title: 'Umayyad Gold Dinar AH 100 - Centenary Issue',
      category: 'Islamic Coins',
      price: 6800,
      era: 'AH 100 / 718 AD',
      dynasty: 'Umayyad Caliphate',
      material: 'Gold',
      availability: 'Sold Out',
      images: [
        umayyadGoldDinar
      ],
      description: 'A spectacular historical token: a central Kufic gold dinar bearing the symbolic AH 100 date, representing the centenary of the Hijra of Prophet Muhammad. Struck under Caliph Umar II (Umar ibn Abd al-Aziz). Struck with absolute roundness and full weight.',
      historicalBackground: 'Struck during the short reign of Caliph Umar II, known for his pious reforms and tax exemptions. Coins dated precisely AH 100 represent an extraordinary historical milestone and are heavily contested in global auction halls.',
      provenance: 'Struck at the Damascus Mint. Purchased by NBJ Art Gallery LLC via Sotheby\'s King Street Auction, April 2004, Lot 84.',
      condition: 'Brilliant Uncirculated (BU), exceptional centering and strike',
      dimensions: '20.0mm',
      weight: '4.25g',
      certification: 'NGC Certified MS 63',
      viewsCount: 650
    },
    estimateMin: 8000,
    estimateMax: 12000,
    currentBid: 9500,
    startingBid: 5000,
    // Closed lot
    endsAt: (() => {
      const date = new Date();
      date.setDate(date.getDate() - 2); // Ended 2 days ago
      return date.toISOString();
    })(),
    status: 'closed',
    biddingHistory: [
      { id: 'b8', bidderName: 'Sheikh Jassim', bidderEmail: 'ja***@doha.ae', amount: 8000, timestamp: '2026-06-18T12:00:00Z' },
      { id: 'b9', bidderName: 'NumisGulf', bidderEmail: 'nu***@dubai.com', amount: 8800, timestamp: '2026-06-18T14:40:00Z' },
      { id: 'b10', bidderName: 'CaliphateCollector', bidderEmail: 'ca***@islamic.com', amount: 9500, timestamp: '2026-06-18T17:59:45Z' }
    ],
    terms: 'This lot has closed. No further bids can be accepted. Transferred fully to winning bidder.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    userName: 'Prof. Alistair Vance',
    rating: 5,
    comment: 'The Athenian Tetradrachm arrived in stunning condition, exactly as described. The provenance credentials supplied by NBJ Art Gallery are impeccable and verified by leading experts. A truly magnificent addition to my university research collection.',
    date: 'June 12, 2026',
    verifiedPurchase: true,
    type: 'academic',
    badge: 'VERIFIED ACADEMIC PORTFOLIO'
  },
  {
    id: 'r2',
    userName: 'Tareq Al-Mansoori',
    rating: 5,
    comment: 'Expertise is second to none. NBJ has been my trusted guide in collecting early Umayyad gold. Their customer service is premium, and shipping is safe and fast to Dubai. Standard-setting packaging.',
    date: 'May 28, 2026',
    verifiedPurchase: true,
    type: 'private',
    badge: 'SOVEREIGN PRIVATE COLLECTION'
  },
  {
    id: 'r3',
    userName: 'Dr. Evelyn de Rossi',
    rating: 5,
    comment: 'Outstanding museum-grade relics. Secured a beautiful Greek red-figure vase via their auctions. Transparent bidding, extremely fast response times, and full TL certification. Absolute luxury experience.',
    date: 'April 15, 2026',
    verifiedPurchase: true,
    type: 'museum',
    badge: 'MUSEUM CABINET ACQUISITION'
  },
  {
    id: 'r4',
    userName: 'Lady Elizabeth Thorne',
    rating: 5,
    comment: 'Acquired a spectacular Roman Aureus representing the golden age of Trajan. The piece exhibits an exceptionally sharp strike with brilliant underlying lustre. Complete discretion in transferring the capsule to our private estate bank vaults.',
    date: 'March 10, 2026',
    verifiedPurchase: true,
    type: 'private',
    badge: 'SOVEREIGN PRIVATE COLLECTION'
  },
  {
    id: 'r5',
    userName: 'Jean-Pierre Laurent',
    rating: 5,
    comment: 'Exceptional experience bidding in the live Dubai Downtown events! The real-time appraisal validation checks are flawless, and registering bids on high-value Byzantine lots was seamless. Customer service is genuinely peerless.',
    date: 'February 22, 2026',
    verifiedPurchase: true,
    type: 'private',
    badge: 'SOVEREIGN PRIVATE COLLECTION'
  },
  {
    id: 'r6',
    userName: 'Dr. Hiroshi Tanaka',
    rating: 5,
    comment: 'The preservation protocols on the Ptolemaic silver tetradrachm surpass standard museum requirements. Sealed in an inert argon environment, it was trace-escorted by armed curators. Academic pedigree of this high standard is extremely rare.',
    date: 'January 14, 2026',
    verifiedPurchase: true,
    type: 'academic',
    badge: 'VERIFIED ACADEMIC PORTFOLIO'
  },
  {
    id: 'r7',
    userName: 'Marcus Sterling',
    rating: 5,
    comment: 'Bidding on and securing the Phoenician electrum stater was direct, transparent, and completely secure. The document package containing the forensic metallurgical report and optical scans is absolutely brilliant.',
    date: 'December 05, 2025',
    verifiedPurchase: true,
    type: 'museum',
    badge: 'MUSEUM CABINET ACQUISITION'
  }
];
