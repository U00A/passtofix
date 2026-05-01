// Curated seed data for SGMHA platform
// Every item has a proper category, realistic content, and topic-matched photo

function img(id: string, w = 800): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
}

export const AVATARS = [
  img('1507003211169-0a1dd7228f2d', 400),
  img('1494790108377-be9c29b29330', 400),
  img('1472099645785-5658abf4ff4e', 400),
  img('1438761681033-6461ffad8d80', 400),
  img('1500648767791-00dcc994a43e', 400),
  img('1534528741775-53994a69daeb', 400),
  img('1506794778202-cad84cf45f1d', 400),
  img('1573496359142-b8d87734a5a2', 400),
];

export const USERS = [
  { firstName: 'Karim', lastName: 'Mansouri', avatar: 0, wilayaId: 16, isExpert: true, category: 'mobile-devices', repPoints: 4200, yearsExp: 8, rate: 300000, bio: 'Certified mobile repair technician specializing in Samsung and Apple devices. 8 years of hands-on micro-soldering experience.' },
  { firstName: 'Amira', lastName: 'Belkacem', avatar: 1, wilayaId: 31, isExpert: true, category: 'computers', repPoints: 3800, yearsExp: 6, rate: 250000, bio: 'Computer hardware engineer and data recovery specialist. Dell and HP certified technician.' },
  { firstName: 'Yassine', lastName: 'Haddad', avatar: 2, wilayaId: 25, isExpert: true, category: 'home-appliances', repPoints: 5100, yearsExp: 12, rate: 200000, bio: 'Home appliance repair expert with 12 years experience. Owner of Haddad Fix Solutions in Constantine.', hasBusiness: true },
  { firstName: 'Nadia', lastName: 'Zerrouki', avatar: 3, wilayaId: 19, isExpert: true, category: 'audio', repPoints: 2900, yearsExp: 5, rate: 350000, bio: 'Audio equipment specialist and entertainment system installer. JBL and Bose authorized service.' },
  { firstName: 'Omar', lastName: 'Brahimi', avatar: 4, wilayaId: 9, isExpert: false, category: '', repPoints: 450, yearsExp: 0, rate: 0, bio: 'Electronics enthusiast. Love tinkering with phones and gadgets in my spare time.' },
  { firstName: 'Selma', lastName: 'Lounis', avatar: 5, wilayaId: 15, isExpert: false, category: '', repPoints: 320, yearsExp: 0, rate: 0, bio: 'DIY repair hobbyist learning from the community. Fixed my first phone screen last month!' },
  { firstName: 'Mehdi', lastName: 'Saidi', avatar: 6, wilayaId: 5, isExpert: false, category: '', repPoints: 680, yearsExp: 0, rate: 0, bio: 'PC gamer and builder. Always hunting for good deals on components.' },
  { firstName: 'Rania', lastName: 'Kaci', avatar: 7, wilayaId: 23, isExpert: false, category: '', repPoints: 210, yearsExp: 0, rate: 0, bio: 'Electrical engineering student at Annaba University. Interested in IoT and embedded systems.' },
];

export const TAGS = [
  { name: 'samsung', slug: 'samsung' },
  { name: 'iphone', slug: 'iphone' },
  { name: 'screen-repair', slug: 'screen-repair' },
  { name: 'battery', slug: 'battery' },
  { name: 'laptop', slug: 'laptop' },
  { name: 'charging', slug: 'charging' },
  { name: 'ps5', slug: 'ps5' },
  { name: 'bluetooth', slug: 'bluetooth' },
  { name: 'soldering', slug: 'soldering' },
  { name: 'overheating', slug: 'overheating' },
  { name: 'water-damage', slug: 'water-damage' },
  { name: 'display', slug: 'display' },
  { name: 'motherboard', slug: 'motherboard' },
  { name: 'wifi', slug: 'wifi' },
  { name: 'speaker', slug: 'speaker' },
];

// 2 problems per category = 16 total
export const PROBLEMS = [
  // Mobile Devices
  { category: 'mobile-devices', title: 'iPhone 14 screen unresponsive after battery replacement', content: 'I replaced the battery on my iPhone 14 following an iFixit guide. Now the touchscreen is completely unresponsive in the bottom third of the display. The screen looks fine visually with no cracks or dead pixels. Did I damage the digitizer connector? What should I check first?', status: 'OPEN' as const, urgency: 'HIGH' as const, userIdx: 4, tags: ['iphone', 'screen-repair', 'battery'], views: 487, image: img('1601784551446-20c9e07cdbdb') },
  { category: 'mobile-devices', title: 'Samsung A54 charging port not recognizing cables', content: 'My Samsung Galaxy A54 stopped charging properly. I have to wiggle the USB-C cable at a very specific angle to get it to charge. Tried multiple cables and chargers — same issue. Is the charging port flex replaceable without removing the screen? What tools do I need?', status: 'ANSWERED' as const, urgency: 'MEDIUM' as const, userIdx: 5, tags: ['samsung', 'charging'], views: 312, image: img('1585060544812-6b45742d6a52') },

  // Computers & Laptops
  { category: 'computers', title: 'Dell XPS 15 overheating and thermal throttling during gaming', content: 'My Dell XPS 15 9520 hits 100°C on the CPU within minutes of gaming. I repasted with Arctic MX-5 but no improvement. Fan spins at full speed but the laptop still thermal throttles hard. Could the heat pipe be damaged? Should I try liquid metal?', status: 'OPEN' as const, urgency: 'HIGH' as const, userIdx: 6, tags: ['laptop', 'overheating'], views: 623, image: img('1496181133206-80ce9b88a853') },
  { category: 'computers', title: 'iMac 2021 display showing pink tint on the left side', content: 'My M1 iMac has developed a pink/magenta tint on the left third of the screen. It is most visible on white backgrounds and gets worse when the display is warm. Is this a known issue with the M1 iMac display panels? Any DIY fix or is Apple repair the only option?', status: 'ANSWERED' as const, urgency: 'MEDIUM' as const, userIdx: 7, tags: ['display', 'screen-repair'], views: 289, image: img('1517336714731-bc2ff0e7c1a8') },

  // Home Appliances
  { category: 'home-appliances', title: 'LG washing machine error code OE — won\'t drain water', content: 'My LG front-load washer (model FH4G6TDY2) shows error code OE after every wash cycle. The tub stays full of water. I cleaned the drain filter and checked the hose for kinks but nothing helped. The drain pump makes a humming noise but water doesn\'t move. Is the pump motor dead?', status: 'OPEN' as const, urgency: 'CRITICAL' as const, userIdx: 4, tags: ['water-damage'], views: 891, image: img('1584622650111-99a53440d75b') },
  { category: 'home-appliances', title: 'Samsung refrigerator compressor running but not cooling', content: 'My Samsung RT38K5562SL refrigerator compressor runs constantly but both fridge and freezer sections are warm. The condenser coils are clean. I suspect a refrigerant leak or a faulty compressor relay. How can I diagnose which one it is before calling a technician?', status: 'SOLVED' as const, urgency: 'HIGH' as const, userIdx: 5, tags: ['samsung'], views: 534, image: img('1571175443880-49e1d25b2bc5') },

  // Entertainment
  { category: 'entertainment', title: 'PS5 disc edition not reading any game discs', content: 'My PS5 disc edition suddenly stopped reading all discs — games, Blu-rays, everything. Digital games still work fine. The disc goes in, spins briefly, then I get "Unrecognized Disc" error. I tried rebuilding the database from safe mode. Is the laser lens dead or could it be a ribbon cable issue?', status: 'OPEN' as const, urgency: 'MEDIUM' as const, userIdx: 6, tags: ['ps5'], views: 756, image: img('1606813907291-d86efa9b94db') },
  { category: 'entertainment', title: 'Smart TV keeps losing WiFi connection after firmware update', content: 'My TCL 55" Android TV drops WiFi every 10-15 minutes since the last firmware update. I have to restart it each time to reconnect. Other devices on the same network work perfectly. Factory reset did not help. Is there a way to rollback the firmware?', status: 'ANSWERED' as const, urgency: 'LOW' as const, userIdx: 7, tags: ['wifi'], views: 445, image: img('1593305841991-05c297ba4575') },

  // Power & Charging
  { category: 'power-charging', title: 'UPS battery replacement — which brand is reliable in Algeria?', content: 'My APC Back-UPS 1100VA needs new batteries after 3 years. The original ones are completely dead. I found CSB and Vision brands locally. Which replacement battery brand is most reliable and long-lasting? Also, should I replace both batteries at the same time even if only one seems dead?', status: 'ANSWERED' as const, urgency: 'LOW' as const, userIdx: 4, tags: ['battery'], views: 234, image: img('1609091748178-9b3bcfd68daf') },
  { category: 'power-charging', title: 'Laptop charger sparking at the connector tip', content: 'My HP laptop charger produces small sparks when I plug it into the laptop. The charging port looks slightly burnt. The laptop still charges but I am worried about safety. Is this a charger issue or a laptop port issue? Should I stop using it immediately?', status: 'OPEN' as const, urgency: 'CRITICAL' as const, userIdx: 5, tags: ['laptop', 'charging'], views: 678, image: img('1583863788434-09f6abcae5df') },

  // Tools & Equipment
  { category: 'tools', title: 'Best soldering station for SMD work under 15000 DA?', content: 'I want to start doing micro-soldering for phone board repairs. My budget is around 15000 DA. I have seen the Hakko FX-888D and some Chinese T12-based stations. Which one is better for SMD component work? Do I also need a hot air station or can I start with just a soldering iron?', status: 'ANSWERED' as const, urgency: 'LOW' as const, userIdx: 6, tags: ['soldering'], views: 567, image: img('1504148455328-c8e7e1f2f41b') },
  { category: 'tools', title: 'Digital multimeter reading inconsistent voltage on DC mode', content: 'My UNI-T UT61E multimeter gives fluctuating readings on DC voltage mode. It jumps between values constantly even on a stable battery. AC mode works fine. I tried replacing the fuse but no change. Is the ADC chip damaged or could it be a loose internal connection?', status: 'OPEN' as const, urgency: 'MEDIUM' as const, userIdx: 7, tags: ['motherboard'], views: 198, image: img('1572981779307-38b8cabb2407') },

  // Audio
  { category: 'audio', title: 'JBL Flip 5 not pairing via Bluetooth anymore', content: 'My JBL Flip 5 powers on and plays the startup sound but will not show up in any device\'s Bluetooth scan. I tried holding the Bluetooth button, factory reset (Volume+ and Play), but nothing works. The speaker worked perfectly until yesterday. Could the Bluetooth module have failed?', status: 'OPEN' as const, urgency: 'MEDIUM' as const, userIdx: 4, tags: ['bluetooth', 'speaker'], views: 423, image: img('1505740420928-5e560c06d30e') },
  { category: 'audio', title: 'Condenser microphone picking up constant buzzing noise', content: 'My Audio-Technica AT2020 condenser mic has a persistent 50Hz buzzing noise in all recordings. I tried different USB cables, different PC ports, and even a different computer. The buzz is always there. Could it be a grounding issue inside the mic? The XLR version works fine with the same interface.', status: 'ANSWERED' as const, urgency: 'LOW' as const, userIdx: 5, tags: ['speaker'], views: 345, image: img('1558089687-f282b8cb3205') },

  // Other
  { category: 'other', title: 'How to safely dispose of swollen lithium batteries in Algeria?', content: 'I have collected about 10 swollen lithium-polymer batteries from various phone and laptop repairs. They are starting to puff up dangerously. Is there a proper disposal service in Algiers or Blida? I do not want to just throw them in regular trash. What is the safest temporary storage method?', status: 'OPEN' as const, urgency: 'HIGH' as const, userIdx: 6, tags: ['battery'], views: 890, image: img('1581092162384-8987c1d64926') },
  { category: 'other', title: 'Reliable electronics shipping service between wilayas?', content: 'I frequently sell repair parts across Algeria and need a reliable shipping service that handles fragile electronics properly. Yalidine and EcoTrack are available here but I have had packages arrive damaged. What packaging methods and carriers do you recommend for shipping phone screens and PCBs safely?', status: 'ANSWERED' as const, urgency: 'LOW' as const, userIdx: 7, tags: [], views: 567, image: img('1518770660439-4636190af475') },
];

// 2 marketplace items per category = 16 total
export const MARKETPLACE = [
  // Mobile Devices
  { category: 'mobile-devices', title: 'Original Samsung Galaxy S23 AMOLED Display Assembly', desc: 'Genuine Samsung replacement display for Galaxy S23 (SM-S911). Includes frame, digitizer, and AMOLED panel. Pulled from a water-damaged unit with zero screen burn. Tested and fully functional — touch, display, fingerprint sensor all work.', price: 35000, condition: 'LIKE_NEW' as const, sellerIdx: 0, wilayaId: 16, image: img('1511707171634-5f897ff02aa6') },
  { category: 'mobile-devices', title: 'iPhone 15 Pro Charging Port Flex Cable (New)', desc: 'Brand new replacement USB-C charging port flex cable for iPhone 15 Pro. Includes microphone and speaker flex. Compatible with all color variants. Comes sealed in anti-static packaging.', price: 4500, condition: 'NEW' as const, sellerIdx: 0, wilayaId: 16, image: img('1598327105666-7b0b9ee2e689') },

  // Computers
  { category: 'computers', title: 'NVIDIA GeForce RTX 4060 Ti 8GB (Used 6 Months)', desc: 'MSI Ventus 2X RTX 4060 Ti. Used for light gaming only, never mined on. Original box and all accessories included. Runs cool at 65°C under load. Warranty valid until December 2026.', price: 72000, condition: 'LIKE_NEW' as const, sellerIdx: 1, wilayaId: 31, image: img('1587202372775-e229f172b9d2') },
  { category: 'computers', title: 'Crucial 32GB DDR5-5600 SO-DIMM Laptop RAM', desc: 'Brand new Crucial DDR5 laptop RAM kit. 2x16GB, 5600MHz. Perfect upgrade for gaming laptops and workstations. Sealed retail packaging with lifetime warranty.', price: 28000, condition: 'NEW' as const, sellerIdx: 1, wilayaId: 31, image: img('1550745165-9bc0b252726f') },

  // Home Appliances
  { category: 'home-appliances', title: 'Universal Washing Machine Drain Pump Motor', desc: 'Replacement drain pump motor compatible with LG, Samsung, and Beko front-load washers. 30W, 220V. Direct replacement — no modifications needed. Brand new with 6-month warranty.', price: 5500, condition: 'NEW' as const, sellerIdx: 2, wilayaId: 25, image: img('1556761175-5973cf0f32e7') },
  { category: 'home-appliances', title: 'Samsung Refrigerator Main PCB Control Board', desc: 'Replacement main control board for Samsung RT series refrigerators (RT38K, RT43K, RT50K). Tested and programmed. Fixes common cooling and fan speed issues. Includes installation guide.', price: 8200, condition: 'NEW' as const, sellerIdx: 2, wilayaId: 25, image: img('1585663096903-a1c6a2c6db7a') },

  // Entertainment
  { category: 'entertainment', title: 'PS5 DualSense Controller — Cosmic Red Edition', desc: 'Lightly used PS5 DualSense wireless controller in Cosmic Red. All buttons and triggers work perfectly, haptic feedback and adaptive triggers fully functional. No stick drift. Includes original USB-C cable.', price: 14000, condition: 'GOOD' as const, sellerIdx: 3, wilayaId: 19, image: img('1612287230202-1ff1d85d1bdf') },
  { category: 'entertainment', title: 'TCL 55" 4K Smart TV Replacement Main Board', desc: 'Working main board pulled from a TCL 55P635 with cracked panel. Android TV system fully functional. Compatible with 55P635, 55P735, and 55C635 models. Test video available on request.', price: 18000, condition: 'GOOD' as const, sellerIdx: 3, wilayaId: 19, image: img('1461151304267-38535e780c79') },

  // Power & Charging
  { category: 'power-charging', title: 'APC Back-UPS 1100VA Replacement Battery Pack', desc: 'Brand new CSB GP1272 replacement battery set for APC BX1100 UPS. Set of 2 batteries (12V 7.2Ah each). Drop-in replacement, no tools needed. Fresh stock with 2026 manufacturing date.', price: 12000, condition: 'NEW' as const, sellerIdx: 0, wilayaId: 16, image: img('1619641782821-a6d14b6dd6e2') },
  { category: 'power-charging', title: 'Universal 65W USB-C GaN Laptop Charger', desc: 'Compact GaN charger compatible with MacBook Air, Dell XPS, HP Spectre, Lenovo ThinkPad and more. USB-C PD 3.0, 65W output. Foldable plug design. Brand new with 1-year warranty.', price: 7500, condition: 'NEW' as const, sellerIdx: 1, wilayaId: 31, image: img('1583863788434-09f6abcae5df') },

  // Tools
  { category: 'tools', title: 'Hakko FX-888D Digital Soldering Station', desc: 'Professional-grade digital soldering station. Temperature range 200-480°C with precise digital control. Includes T18-B conical tip. Ideal for SMD rework and through-hole soldering. Lightly used in home workshop.', price: 32000, condition: 'LIKE_NEW' as const, sellerIdx: 2, wilayaId: 25, image: img('1530124566582-a45e6a6e4fb4') },
  { category: 'tools', title: 'iFixit Pro Tech Toolkit — 64 Bit Driver Kit', desc: 'Complete precision toolkit for electronics repair. Includes 64 screwdriver bits, spudgers, suction cups, tweezers, and opening picks. Everything you need for phone, laptop, and tablet repair. Brand new sealed.', price: 15000, condition: 'NEW' as const, sellerIdx: 2, wilayaId: 25, image: img('1581092160562-40aa60aa6b39') },

  // Audio
  { category: 'audio', title: 'Sony WH-1000XM5 Replacement Ear Cushions (Black)', desc: 'Genuine Sony replacement ear pads for WH-1000XM5 headphones. Memory foam with protein leather cover. Brand new pair in sealed Sony packaging. Restores comfort and noise isolation to like-new.', price: 3500, condition: 'NEW' as const, sellerIdx: 3, wilayaId: 19, image: img('1484704849700-f032a568e944') },
  { category: 'audio', title: 'Bose SoundLink Mini II Replacement Battery', desc: 'New replacement battery for Bose SoundLink Mini II speaker. 3.7V 2630mAh lithium-ion. Includes pry tools for installation. Restores full 10-hour battery life. Compatible with both original and Special Edition.', price: 6000, condition: 'NEW' as const, sellerIdx: 3, wilayaId: 19, image: img('1545454675-8f0e46d1c7d5') },

  // Other
  { category: 'other', title: 'Anti-Static Wrist Strap Kit with Grounding Mat', desc: 'Professional ESD protection kit. Includes adjustable wrist strap with 6ft coil cord and 12"x12" grounding mat. Essential for safe motherboard and RAM handling. Brand new.', price: 2500, condition: 'NEW' as const, sellerIdx: 0, wilayaId: 16, image: img('1581092921461-eab62e97a780') },
  { category: 'other', title: 'Component Organizer Storage Box — 48 Compartments', desc: 'Clear plastic organizer with 48 adjustable compartments. Perfect for storing screws, flex cables, small ICs, and connectors sorted by device model. Stackable design with secure latches.', price: 3000, condition: 'NEW' as const, sellerIdx: 1, wilayaId: 31, image: img('1591130901666-db26b0ae0e33') },
];

// Expert-specific answers to problems (realistic helpful replies)
export const EXPERT_COMMENTS: Record<string, string[]> = {
  'mobile-devices': [
    'This is almost certainly a display connector issue. After battery replacement, the FPC connector for the digitizer can get partially unseated. Open it back up, disconnect and reconnect the display cables firmly. Make sure the ZIF connector latch is fully closed.',
    'For the charging port, yes it is replaceable without removing the screen on the A54. You need a Y0.6 screwdriver, plastic spudger, and a heat gun set to 80°C to soften the adhesive. The flex cable costs about 2000 DA. Happy to walk you through it.',
  ],
  'computers': [
    'At 100°C even after repasting, the heat pipes are likely the problem. Check if the copper heat pipe has a dark discoloration or feels hollow when tapped — that means the working fluid has leaked. Replacement heat pipe assemblies for XPS 15 are available for around 8000 DA.',
    'The pink tint on M1 iMacs is a known issue with certain display panels from 2021. Unfortunately there is no DIY fix — it requires a full display replacement. If it is still under AppleCare, this should be covered. Without warranty, expect around 90,000 DA for the repair.',
  ],
  'home-appliances': [
    'The humming noise confirms the pump motor is receiving power but not spinning. Most likely the impeller is jammed with debris or the motor windings are burnt. Remove the pump (3 screws on LG models), clean the impeller, and test. If still dead, replacement pump is about 5500 DA.',
    'Start by checking the evaporator fan behind the back panel inside the freezer. If it is not spinning, cold air cannot circulate to the fridge section. Also check for ice buildup on the evaporator coils — a frozen evaporator is the most common cause of this symptom.',
  ],
  'entertainment': [
    'Before assuming the laser is dead, try a manual disc lens cleaning. Use a cotton swab with 99% isopropyl alcohol, very gently wipe the laser lens. Also check the ribbon cable connecting the disc drive to the motherboard — it can work loose over time.',
    'This is a known bug in TCL Android TV firmware. The workaround is to set a static IP address and DNS (use 8.8.8.8) instead of DHCP. Go to Settings > Network > Advanced > IP Settings > Static. This stabilizes the WiFi connection.',
  ],
  'power-charging': [
    'Always replace both batteries at the same time, even if one still holds some charge. Mismatched batteries will cause the weaker one to fail faster and can damage the UPS circuitry. CSB GP1272 is the most reliable option available locally.',
    'Stop using it immediately — sparking at the connector indicates either a damaged pin inside the laptop port or frayed wires inside the charger barrel. Using it risks short-circuiting the motherboard. Inspect the charger tip for burn marks first.',
  ],
  'tools': [
    'For SMD work under 15000 DA, go with a T12-based station (like the KSGER T12). The heating element is in the tip itself so it heats up in 10 seconds and recovers temperature instantly. Much better than the Hakko FX-888D for fine-pitch work. You will also want a hot air station eventually, but the T12 is enough to start.',
    'Fluctuating DC readings on the UT61E usually mean the input protection MOV (metal oxide varistor) is partially shorted. Open the meter and inspect the small disc component near the input terminals. If it looks cracked or discolored, replace it. Common issue after accidentally measuring AC on DC range.',
  ],
  'audio': [
    'Try a hard reset: hold the Power button for 20+ seconds until the speaker fully shuts down. Then hold Bluetooth + Volume Down together for 10 seconds. This resets the Bluetooth module firmware. If that does not work, the BT/WiFi combo chip may need reflowing.',
    'The 50Hz buzz is almost certainly a ground loop, not a mic defect. Since the XLR version works fine, the issue is USB power noise. Try a powered USB hub with galvanic isolation, or use a ground loop isolator on the audio output. A Behringer MicroHD HD400 works great for this.',
  ],
  'other': [
    'Do NOT puncture or throw swollen lithium batteries in regular trash. Store them in a metal container with sand at room temperature away from heat. In Algiers, Mobilis and Djezzy stores sometimes accept old batteries. You can also contact ANVREDET for proper electronic waste disposal options.',
    'For shipping phone screens, use rigid cardboard sandwich packaging with bubble wrap on each side. Label the package as FRAGILE. Yalidine Express has better handling than standard. For PCBs, use anti-static bags inside padded envelopes. I ship about 50 packages monthly with zero damage using this method.',
  ],
};
