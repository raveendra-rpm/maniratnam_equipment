/* Product catalog — extracted page by page from "SARK MEDICAL SERVICES" catalogue PDF (32 pages).
   To add/edit a product: add a line using P(category, title, description, [features], pdfPage, badge).
   Product image: put file at assets/images/products/<id>.jpg  (id = slug of the title, shown on product page URL).
   Prices are not in the catalogue, so they are blank => "Price on request". Fill `price` later if needed. */

const CDN = '';
const image = (file, alt, base = CDN) => ({src: 'assets/images/' + file, alt, source: base + file, width: 400, height: 400});

/* Catalogue index (pages 1-17) */
const CATEGORIES = [
  'Laparoscopy Camera',
  'Light Source Endoscopy',
  'CO2 Insufflator',
  'Olympus Gastro / Colono / Broncho Scope',
  'Harmonic / Cautery',
  'Scopes / Instruments for Laparoscopy',
  'Morcellator',
  'Ventilator',
  'Patient / Cardiac Monitor',
  'Anesthesia',
  'ECG / Defibrillator',
  'BiPAP / Oxygen Concentrator',
  'Syringe / Infusion Pump',
  'NICU Warmer / Phototherapy / CTG',
  'Surgical Microscope',
  'IABP Datascope (CS 100/300)',
  'Accessories'
];
const C = CATEGORIES;

const slug = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const P = (category, title, desc, features = [], page = 0, badge = '') => ({
  id: slug(title), category, title, desc, features, page, badge, price: ''
});

const products = [
  /* ===== 01 LAPAROSCOPY CAMERA (PDF pages 3-8) ===== */
  P(C[0], 'Stryker 1688 4K Laparoscopy Stack System with Advanced Imaging Modality',
    'Stryker 1688 4K Laparoscopy Tower System with Advanced Imaging modality. Ultra high definition with unmatched clarity and precision during surgical procedures.',
    ['System includes: Stryker 1688 4K AIM Camera Control Unit', 'Stryker 1688 4K AIM Camera Head', 'Stryker L11 LED Light Source', 'Stryker 32" 4K Surgical Display Monitor', 'Stryker Pneumosure CO2 Insufflator', 'Stryker SDC3 information management system',
     'Surgical procedures: Laparoscopy, Arthroscopy, Cystoscopy, ENT/Skull, Hysteroscopy', 'The 1688 Video Camera is indicated for general laparoscopy, nasopharyngoscopy, ear endoscopy, sinuscopy and plastic surgery wherever a laparoscope/endoscope/arthroscope/sinuscope is indicated for use'], 3, 'REFURB'),
  P(C[0], 'Karl Storz Image 1 Hub HD Dual Channel Laparoscopy System with H3-Z',
    'Karl Storz SCB Image 1 Hub HD 222010 20 with H3-Z 222200 55 camera head laparoscopy. The IMAGE 1 HD family is the backbone of the Karl Storz Full HD imaging system: 1,920 x 1,080 resolution, progressive scan, lag-free image and natural colour reproduction.',
    ['Stack tower includes: Karl Storz SCB Image 1 Hub 222010 20 Processor', 'Karl Storz H3-Z Camera Head 222200 55', 'Karl Storz SCB Xenon 300 Light Source 201340 20', 'Karl Storz AIDA Control NEO Unit 200461 20', 'Karl Storz SCB Endoflator 264305 20', 'Karl Storz WideView HD Monitor', 'Karl Storz 200903 31 Touch Screen Monitor, Sony Printer',
     'IMAGE 1 HUB HD Camera Control Unit SCB: FULL HD CCU with HD and SD head receptacle, ICM module for printing, still image and movie capture to USB, ready for OR integration via SCB interface, optional SD-SDI interface', 'System powers on and produces excellent images when tested with scope; in excellent condition'], 4, 'REFURB'),
  P(C[0], 'G-MED FHD Laparoscopy System (GM1200)',
    'Aokace Technology G-MED FHD laparoscopy system GM1200. GMP medical device production, ISO13485 quality management system and CE certified. Optimized algorithm delivers high-quality images with natural colour.',
    ['Full HD laparoscopy tower with monitor, camera control unit and light source', 'AOKACE — "German quality and national manufacturing"'], 5),
  P(C[0], 'G-MED Portable Endoscope System',
    'G-MED portable endoscope system with camera head and software application.',
    ['Image output: 1920*1080 60fps', 'USB 2.0', 'Operating system: Windows 7 or above required', 'Protection against water: IP68', 'Camera head buttons: programmable according to user needs', 'Standard edition: including camera head and software application', 'Length of camera head cord: 3 m', 'Weight: 108g (video cord not included), 182g (video cord included)'], 5),
  P(C[0], 'Stryker 1688 AIM 4K Camera Control Unit with Camera Head',
    'High-quality pre-owned STRYKER 1688 AIM 4K Camera Unit with Camera Head, fully tested and refurbished. Best choice for laparoscopy, endoscopy, arthroscopy, urology, gynecology and ENT surgeries.',
    ['Brand / Model: STRYKER 1688 AIM 4K Camera Control Unit (CCU) with Camera Head', 'Condition: Pre-Owned / Refurbished – excellent working condition', 'Image quality: Ultra HD 4K resolution',
     'Features: intuitive camera control with self-illuminating button; durable aluminum coupler with single-handed focusing design; ergonomic cable connector for reliable connection'], 6, 'REFURB'),
  P(C[0], 'Stryker 1488 / 1588 AIM Camera (Refurb)',
    'Refurbished Stryker 1588 AIM camera system for hospital use.',
    ['Model: Stryker 1588 AIM', 'Usage: Hospital', 'Brand: Stryker', 'Imaging system: 1/3 inch progressive, scan CMOS, high definition', 'Operating temperature: 10 - 30 °C', 'Operating relative humidity: 25-75%', 'Storage temperature: -18 to 60 °C', 'Storage relative humidity: 15-90%', 'Camera head cable: 3 m', 'Voltage: 100 - 240 V AC', 'Frequency: 50 - 60 Hz'], 6, 'REFURB'),
  P(C[0], 'Stryker 4K Monitor / VisionPro 26" LED Display (Refurb)',
    'Stryker VisionPro 26" LED display designed to optimise the surgical image. Increased brightness, contrast and custom gamma curves give surgeons improved clarity and colour reproduction. Double-sided anti-reflective protective layer reduces glare and accidental panel damage.',
    [], 7, 'REFURB'),
  P(C[0], 'Stryker 1288 & 1488 HD 3-Chip Camera (Refurb)',
    'The 1488 HD camera system uses advanced CMOS technology and premium optics. Optimal visualisation for a variety of surgical specialties with 9 dedicated surgical specialty settings for use across multi-specialty facilities.',
    [], 7, 'REFURB'),
  P(C[0], 'Stryker Crossfire Shaver System (Refurb)',
    'CrossFire 2 offers revolutionary resection capability and enhanced ablation in one complete arthroscopy solution, with shaver and RF functionality in one console.',
    ['CrossFire 2 console and footswitch control SERFAS energy probes, Formula Series hand pieces and TPS Small Joint hand pieces', 'Integrates with CrossFlow pump to optimise fluid flow', 'Eliminates need for multiple foot switches and consoles', 'Completely customizable interface'], 7, 'REFURB'),
  P(C[0], 'Karl Storz Image 1 Hub / Telecam SL II Camera (Refurb)',
    'Refurbished Karl Storz camera control units: SCB Image 1 Hub 222010 20 with camera head and Telecam SL II 202130 20.',
    [], 8, 'REFURB'),

  /* ===== 02 LIGHT SOURCE ENDOSCOPY ===== */
  P(C[1], 'Stryker L9000 / L10 / L11 LED Light Source (Refurb)',
    'LED technology light source. The long life of the LED reduces overall cost of ownership and environmental waste of replacement bulbs. L9000 can be activated from both the 1288 and 1488 camera heads.',
    [], 7, 'REFURB'),
  P(C[1], 'Karl Storz Xenon 300 Light Source (Refurb)',
    'Xenon 300W light source with highest possible light output for HD camera applications. Life is approximately 500 hrs on bulb.',
    [], 8, 'REFURB'),
  P(C[1], 'Karl Storz Power LED 175 Light Source (Refurb)',
    'Karl Storz Power LED 175 (20161420) cold light source, refurbished.',
    [], 8, 'REFURB'),
  P(C[1], 'LED Endoscopy Cold Light Source',
    'Endoscopy cold light source with continuously controllable intensity.',
    ['Input power: 220V±20V 50Hz', 'Rated power input: 100VA', 'Rated power of lamp: 80W', 'Luminous flux: 1800lm', 'Lens aperture: 5mm optical fiber', 'Color rendering index: 90', 'Spectral ranging: 400-700nm', 'Working life of lamp: >20000h', 'Color temperature: 5000K-6500K', 'Light output: >2000000LX', 'Intensity control: continuously controllable during 0-100'], 8),

  /* ===== 03 CO2 INSUFFLATOR ===== */
  P(C[2], 'Stryker CO2 Insufflator 30 / 40 / 45 Ltr',
    'Stryker 40L High Flow and Pneumo Sure CO2 insufflators in 30 / 40 / 45 litre versions. Provides superior performance, safety and reliability and maintains pneumoperitoneum under extreme conditions. Technically and cosmetically refurbished.',
    [], 9, 'REFURB'),
  P(C[2], 'Karl Storz CO2 Insufflator (Thermoflator) 30 / 40 Ltr',
    'Karl Storz Thermoflator 264320 20 CO2 insufflator in 30 / 40 litre versions with digital displays.',
    [], 9, 'REFURB'),
  P(C[2], 'Digital CO2 Insufflator',
    'Digital CO2 insufflator with universal regulator and safety features.',
    ['Digital indication of set pressure from 0-30mm Hg', 'Digital indication of intra abdominal pressure', 'Digital indication of set and actual flow from 1 to 30 liters/minute', 'Digital indication of total volume consumed 0 to 99 liters', 'Pulsatile flow of gas in veress mode', 'Non-pulsatile flow of gas in trocar mode', 'Auto cut-off and restart on abdominal pressure reaching set value', 'Universal regulator to accept any size of CO2 cylinder', 'In-built filter to curtail pollutants from cylinder gas', 'Safety valve in regulator acting as auto blow-off for excess CO2 pressure in cylinder', 'Cylinder gas indicator in console (empty/full); feather touch switch to change to air mode', 'Feather touch tactile switch', 'Voltage 230V a.c. 50Hz ±10%'], 9),

  /* ===== 04 OLYMPUS GASTRO / COLONO / BRONCHO SCOPE ===== */
  P(C[3], 'Olympus CV-190 Video System Center (EVIS EXERA III)',
    'EVIS EXERA III Video System Center CV-190 gives easy access to advanced diagnostic features of EVIS EXERA III endoscopes, with Picture-in-Picture functions that improve ergonomics in the endoscopy room.',
    ['Dual Focus – unique optical imaging technology for detailed examination of mucosal changes at the touch of a button when connecting HQ190 endoscopes', 'Brighter, more powerful Narrow Band Imaging for improved lesion detection', 'True-to-life HD endoscopic images of breath-taking clarity'], 10, 'REFURB'),
  P(C[3], 'Olympus CV-170 Video Processor',
    'The Optera video processor CV-170 offers HDTV image quality and NBI (Narrow Band Imaging) which supports maximizing diagnostic yield. Long-life LED light source incorporated in one design, with lower running cost compared to conventional processors.',
    [], 10, 'REFURB'),
  P(C[3], 'Olympus CV-150 Video Endoscopy Processor',
    'Olympus CV-150 video endoscopy processor for hospital use.',
    ['Brand: Olympus', 'Type: Endoscopy instrument', 'Video signal output: Y/C, RGB, VBS composite and XGA signal – simultaneous output possible', 'White balance: automatic by pressing the front panel switch', 'Color tone adjustment: R control (±7 steps), B control (±7 steps)', 'Iris mode selection: average, peak', 'Image enhancement: structural or edge enhancement can be selected'], 10, 'REFURB'),
  P(C[3], 'Olympus CV-260 Lucera Video Processor (Refurb)',
    'Lucera series clear vision unit contains processor, light source, endoscope and accessories.',
    ['Model: CV-260', 'Type: Video processor', 'Features: Analog', 'Brand: Olympus', 'Application: Clinical, Hospital'], 11, 'REFURB'),
  P(C[3], 'Fujinon Endoscopes (Refurb)',
    'Refurbished Fujifilm / Fujinon Advancia electronic endoscope system – video processor and light source.',
    [], 11, 'REFURB'),
  P(C[3], 'Olympus Gastroscope / Colonoscope / ERCP Scope / Bronchoscope',
    'We stock all generations of endoscopes. Used, refurbished and certified pre-owned gastroscopes, colonoscopes, sigmoidoscopes, duodenoscopes, laryngoscopes, bronchoscopes, cystoscopes, ureteroscopes, hysteroscopes and more. Used video endoscopy systems, video processors and video cameras in stock. Used rigid endoscopes too.',
    [], 12, 'REFURB'),

  /* ===== 05 HARMONIC / CAUTERY (PDF pages 13-14) ===== */
  P(C[4], 'Valleylab Covidien Force FX Cautery (Refurb)',
    'Electro surgical generator. Instant Response technology keeps delivered power virtually constant regardless of tissue type.',
    ['Improved performance at lower power settings minimizes risk of tissue damage and neuromuscular stimulation', 'Three internal microcontrollers reduce system reaction time and increase processing speed', 'Spray coagulation voltage of no more than 9000 volts peak-to-peak', 'Power Efficiency Rating (PER) of approximately 98', 'Three cut modes', 'Four coag modes', 'Three bipolar modes'], 13, 'REFURB'),
  P(C[4], 'Erbe Cautery Machine (Refurb)',
    'Refurbished Erbe electrosurgical cautery machines including ICC 80 and ICC 200 models.',
    [], 13, 'REFURB'),
  P(C[4], 'Smart 4 Coutery',
    'Smart 4 electro surgical generator with microcontroller technology.',
    ['Feedback-controlled response system – automatically stops energy delivery as soon as seal cycle is complete', 'Minimum cutting effect', 'Spray coagulation', 'Pure and smooth cut', 'Bipolar output with a non-sparking characteristic', 'Prompt start even in irrigated procedures', 'Provides good hemostasis effect', 'Applications: Micro-surgery, Laparoscopy surgery, Neuro surgery'], 13),
  P(C[4], 'Gen-4 / 11 Ethicon Harmonic (Refurb)',
    'Ethicon ultrasonic harmonic generator for endo-surgery. Electrical signal causes piezo-electric ceramics in the transducers to activate and convert electrical energy into mechanical or longitudinal motion transferred to the blade extender.',
    ['Hand/Foot activated', 'Improved power delivery', 'Built-in system diagnostics, easy-to-read control panel', 'Dual foot switch receptacle', 'State-of-the-art digital core "smart" chip in hand piece defines output power curve'], 14, 'REFURB'),
  P(C[4], 'Valleylab Force Triad (Refurb)',
    'Covidien Valleylab Force TRIAD bipolar electrosurgical unit for hospital use.',
    ['Type: Bipolar electrosurgery', 'Model: Force TRIAD', 'Type of equipment: Electrosurgical unit', 'Usage: Hospital', 'Brand: Covidien', 'Color: White and blue', 'Weight: 30 LBS', 'Material: PVC'], 14, 'REFURB'),

  /* ===== 06 SCOPES / INSTRUMENT FOR LAPAROSCOPY (PDF pages 15-19) ===== */
  P(C[5], 'G-MED Ureterorenoscope (URS) 6.0 / 7.5 Fr Universal',
    'Urology – optics (urethrorenoscope). Instrument channel for accessory instruments 1x4 Fr or 2x2.4 Fr. Picture shows Marberger ureterorenoscope.',
    ['Universal Marberger 19450mm / 12": Item no 240.00053.00', 'Universal Bichler l=430mm: Item no 240.00173.00'], 15),
  P(C[5], 'G-MED Ureterorenoscope (URS) 8.0 / 9.8 Fr Universal',
    'Instrument channel for accessory instruments 1x5 Fr or 2x3 Fr. Picture shows Bichler ureterorenoscope.',
    ['Universal Marberger l=315mm, 12": Item no 240.00001.00', 'Universal Bichler l=315mm, 12": Item no 240.00055.00', 'Universal Marberger l=430mm, 12": Item no 240.00031.00', 'Universal Bichler l=430mm, 12": Item no 240.00054.00'], 15),
  P(C[5], 'G-MED Ureterorenoscope (URS) 8.5 / 11.5 Fr Universal',
    'Instrument channel for accessory instruments 1x6 Fr or 2x4 Fr. Picture shows Marberger ureterorenoscope.',
    ['Universal Marberger l=315mm, 12": Item no 240.00056.00', 'Universal Bichler l=315mm, 12": Item no 240.00057.00', 'Universal Marberger l=430mm, 12": Item no 240.00058.00', 'Universal Bichler l=430mm, 12": Item no 240.00059.00'], 15),
  P(C[5], 'G-MED Laparoscope / Hysteroscope / Cystoscope Optics – Storz Compatible',
    'G-MED rigid telescopes compatible with Storz.',
    ['l=302.5mm, 0°: Item no 240.00005.00', 'l=302.5mm, 30°: Item no 240.00006.00', 'l=302.5mm, 70°: Item no 240.00052.00'], 16),
  P(C[5], 'G-MED Laparoscope / Hysteroscope / Cystoscope Optics – Wolf Compatible',
    'G-MED rigid telescopes compatible with Wolf.',
    ['l=300mm, 0°: Item no 240.00094.00', 'l=300mm, 30°: Item no 240.00095.00', 'l=300mm, 70°: Item no 240.00096.00'], 16),
  P(C[5], 'G-MED Optic Protection Sleeve (Blue) with Extension',
    'Extension for optic protection (Verlängerung für Schutzhülse blau) and optic protection blue (Schutzhülse blau).',
    [], 16),
  P(C[5], 'G-MED Working Element (Wolf Compatible)',
    'G-MED working element compatible with Wolf.',
    ['For 2.8mm optics: Item no 220.01830.00', 'For 4.0mm optics: Item no 220.00964.00'], 16),
  P(C[5], 'Pelvis Bladder Endoscope Set',
    'Complete rigid pelvis bladder endoscope set.',
    ['S608-101 Endoscope 12° Φ4x282mm', 'S608-102 Working Element', 'S608-103 Outer Sheath Fr26', 'S608-104 Inner Sheath', 'S608-105 Obturator', 'S602-107 Suction Connector (with tube)', 'S602-116 In-flow Valve', 'S602-117 Out-flow Valve'], 17),
  P(C[5], 'Resectoscopy Set (works with Green Laser)',
    'Resectoscopy set that works with green laser.',
    ['S511-101 Working Element', 'S511-102 Outer Sheath', 'S511-103 Inner Sheath', 'S511-104 Obturator', 'S511-105 Seal Rubber', 'S511-106 Coagulation Ball', 'S511-107 Suction Connector with Tube', 'S602-104 Endoscope 12° Φ4x302mm', 'S603-106 Evacuator (Ellik)'], 17),
  P(C[5], 'Cystoscope Set',
    'Complete rigid cystoscope set with sheaths, working element, trocars and flexible forceps.',
    ['S602-102 Endoscope 30° Φ4x302mm', 'S602-118 Working Element', 'S602-105 Sheath Fr17', 'S602-106 Sheath Fr19.5', 'S602-107 Sheath Fr21', 'S602-108 Sheath Fr23', 'S602-109 Endoscope Bridge', 'S602-116 In-flow Valve', 'S602-117 Out-flow Valve', 'S602-201 Trocar (Large)', 'S602-202 Trocar (Medium)', 'S602-110 Flexible Biopsy Forceps Φ2x400mm', 'S602-111 Flexible Foreign Body Forceps Φ2x400mm', 'S602-112 Flexible Toothed Forceps Φ2x400mm', 'S602-113 Flexible Scissors Φ2x400mm'], 17),
  P(C[5], 'Urethrotomy Set',
    'Complete rigid urethrotomy set with knives.',
    ['S607-102 Working Element', 'S602-104 Endoscope (12° Φ2x302mm)', 'S607-103 Supplementary Sheath', 'S607-104 Sheath', 'Obturator', 'S607-117 Half-round Knife', 'S607-118 Lancet', 'S607-119 Hook Shaped Knife', 'S603-106 Evacuator (Ellik)', 'S602-116 In-flow Valve', 'S602-117 Out-flow Valve'], 18),
  P(C[5], 'Resectoscope Set',
    'Complete resectoscope set with HF cable and electrodes.',
    ['S602-104 Endoscope (12° Φ4x302mm)', 'S502-103 Working Element', 'S502-104 Inner Sheath', 'S502-106 Outer Sheath', 'S502-107 Obturator', 'HF Cable', 'S603-106 Evacuator (Ellik)', 'S603-107 Suction Connector (with tube)', 'S602-116 In-flow Valve', 'S602-117 Out-flow Valve', 'S502-108 Electrode, Dental type', 'S502-109 Electrode, Trench type', 'S502-110 Electrode, Spud type', 'S502-111 Cutting Loop', 'S502-112 Electrode, Ball type', 'S502-113 Electrode, Needle type'], 18),
  P(C[5], 'Hysteroscopy Set (Working)',
    'Hysteroscopy (work) set with endoscope, sheath, work element and flexible instruments.',
    ['S602-102 Endoscope 4mm, 30°', 'S506-102 Work Element', 'S506-103 Sheath', 'S506-105 Obturator', 'S506-110 Flexible Brush', 'S602-116 In-flow Valve', 'S602-117 Out-flow Valve', 'S602-110 Flexible Biopsy Forceps Φ2x400mm', 'S602-111 Flexible Toothed Forceps Φ2x400mm', 'S602-112 Flexible Foreign Body Forceps Φ2x400mm', 'S602-113 Flexible Scissors Φ2x400mm'], 19),
  P(C[5], 'Hysteroscopy Set (Channel 2.5mm)',
    'Hysteroscopy set with 2.5mm channel working element and rigid instruments.',
    ['S510-101 Working Element (Channel 2.5mm)', 'S602-106 Endoscope Φ3x302mm 30°', 'S604-207 Biopsy Forceps Rigid Φ1.6x420mm', 'S604-208 Scissors Rigid Φ1.6x420mm', 'S510-104 Clean Needle', 'S602-116 In-flow Valve', 'S602-117 Out-flow Valve'], 19),

  /* ===== 07 MORCELLATOR (PDF page 20) ===== */
  P(C[6], 'Morcellator (Continuous Resection) Set',
    'Electric morcellator for continuous resection, with control unit, motor cable and a full range of accessories.',
    ['S504-125 Control Unit', 'S504-118A Electric Motor', 'Motor Cable', 'S504-101C Big Uterus Grasping Forceps Φ10x375mm', 'S504-102C Small Uterus Grasping Forceps Φ5x375mm',
     'S504-105C Converter Φ10-5mm', 'S504-106C Converter Φ15-10mm', 'S504-107C Converter Φ18x10mm', 'S504-108C Hysterectomia Apparatus Φ18x330mm', 'S504-109C Hysterectomia Apparatus Φ15x330mm', 'S504-110C Hysterectomia Apparatus Φ10x330mm', 'S504-121 Aiming Stick Φ10x500mm',
     'S504-114C Knife-Shaped Inner Core Φ10-15mm', 'S504-115C Knife-Shaped Inner Core Φ10-18mm', 'S504-122C Dilator Φ15-10mm', 'S504-113C Dilator Φ10-18mm', 'S504-103C Puncture Cannula Φ15x95mm', 'S504-104C Puncture Cannula Φ18x95mm',
     'S504-105 Uterus Measuring Stick Φ5x500mm', 'S504-119 Knot-Pushing Stick Φ5x420mm', 'S504-107 Curved-Hemostatic Forceps', 'S504-122 Cervix Forceps', 'S504-123 Cervix Forceps', 'S504-114 Reducer Φ18mm-Φ10mm', 'S504-115 Reducer Φ15mm-Φ10mm'], 20),

  /* ===== 08 VENTILATOR (PDF pages 21-22) ===== */
  P(C[7], 'Drager Babylog 8000 Plus Ventilator (Refurb)', 'Drager Babylog 8000 Plus neonatal / infant ventilator.', [], 21, 'REFURB'),
  P(C[7], 'Drager Evita XL Ventilator Refurbished', 'Drager Evita XL ICU ventilator, refurbished.', [], 21, 'REFURB'),
  P(C[7], 'Drager Evita Savina Ventilator Refurbished',
    'An integrated safety concept makes the Savina the natural choice for challenging environments such as rural areas or regions with unreliable power grids. Internal battery bridges power failures up to an hour (up to 5 hours with optional external battery). Internal turbine means no external compressed air is required. Integrated sensors for minute volume, airway pressure and oxygen concentration.',
    ['Brand: Drager', 'Model: Savina', 'Patient age group: Adult, Paediatric', 'Tidal volume: 0.05 to 2.0 L, BTPS', 'Ventilation modes: IPPV (CMV), IPPVAssist (CMVAssist), SIMV, SIMVASB (SIMV/PS), CPAP, CPAPASB (CPAP/PS), BIPAP1, (PCV+) (optional) BIPAP1 ASB (PCV+/PS) (optional)', 'Respiratory rate: 0-150 bpm'], 21, 'REFURB'),
  P(C[7], 'Drager Evita Infinity V500 / VN500 ICU Ventilator (Refurb)',
    'Tools for your ventilation therapy.',
    ['Lung diagnostic tools like the Low Flow maneuver (inflection points)', 'Breath by breath recruitment trends (e.g. PEEP, EIP, VT, Cdyn)', 'Recruitment tools (e.g. Inspiration Hold, QuickSet, PressureLink)', 'PC-APRV with AutoRelease', 'Volumetric CO2-Monitoring (VCO2, VTCO2, Slope Phase 3, Vds/VTe)', 'Weaning parameters (e.g. RSBi, P0.1, NIF)', 'Automatic weaning with SmartCare/PS'], 21, 'REFURB'),
  P(C[7], 'Servo-Air Ventilator (Refurb)', 'Getinge / Maquet Servo-air ventilator with NIV, refurbished.', [], 22, 'REFURB'),
  P(C[7], 'Maquet Servo U Ventilator (Refurb)', 'Maquet Servo-u ventilator, refurbished.', [], 22, 'REFURB'),
  P(C[7], 'Maquet Servo I Ventilator (Refurb)',
    'A cost-efficiency product making your investment go further. Modular design with simplified cleaning, maintenance and easy upgradeability. SERVO-i Adult can be upgraded to Universal, removing the need for different ventilators by patient type.',
    ['Dimensions: Patient Unit W 300 x D 205 x H 415 mm', 'User Interface: W 355 x D 53 x H 295 mm', 'Weight: approx 20 kg (Patient Unit 15 kg, User Interface 5 kg)'], 22, 'REFURB'),
  P(C[7], 'LTV 950 / 1150 / 1200 Ventilator', 'CareFusion / Pulmonetic LTV series portable ventilators LTV 950, LTV 1150 and LTV 1200.', [], 22),

  /* ===== 09 PATIENT / CARDIAC MONITOR (PDF page 23) ===== */
  P(C[8], 'Yonker Monitor',
    'Multi-parameter patient monitor, suitable for adult, pediatrics and neonates.',
    ['12.1" color TFT LCD screen with multi channel waveforms display', 'Rechargeable high energy built-in lithium battery', 'Simplified menus and dedicated function keys, 96 hours data storage', 'Monitors end-tidal CO2 and inspired CO2 accuracy at high respiration rates', 'Gas monitoring with cutting edge water filter tube'], 23),
  P(C[8], 'G-MED Patient Monitor',
    'Best cost-performance bedside patient monitor, light and handy.',
    ['Six standard parameters: NIBP, ECG, RESP, SPO2, HR & PR, Temp', '12.1" real color TFT LED touchscreen', 'Suitable for adult / pediatric / neonatal / medicine / surgery / operating room / ICU / CCU', 'Best iMAC ECG algorithm for more accurate data', 'Intuitive interface with configurable user modes', 'No. of leads in ECG: 5'], 23),
  P(C[8], 'Philips Monitor MP 50 & 70 & 30 (Refurb)',
    'Philips IntelliVue MP30 / MP50 / MP70 multi parameter monitor, refurbished.',
    ['IBP measurement range 10-300mmHg', 'Pulse rate range 20-254bpm', 'Parameters: Multi parameter monitor', 'ECG lead mode: 3 lead', 'Display: LCD', 'Power source: Battery operated', 'Voltage: 220 V', 'Suitable for Neonatal, Infant'], 23, 'REFURB'),
  P(C[8], 'CMS5100 Patient Monitor',
    'Applicable for adult, pediatric and neonatal for all-round monitoring.',
    ['Standard parameters: SPO2, NIBP, RESP, TEMP, PR', 'Optional parameters: 2-IBP, CO2, thermal printer'], 23),

  /* ===== 10 ANESTHESIA (PDF page 24) ===== */
  P(C[9], 'GE Datex Ohmeda Aestiva 5 / Aspire Anesthesia (Refurb)',
    'The Aestiva 5 with 7900 SmartVent is a balance of advanced ventilation and exceptional capabilities, delivering a cost-effective approach to anesthesia therapy for a broad patient range.',
    ['Superior ventilation: 7900 SmartVent', 'Volume mode, Pressure Control mode, Pressure Support (PSVPro), SIMV, electronic PEEP', 'Tidal volume compensation', 'One motion from mechanical to manual mode', 'Two key presses to total standby: end case'], 24, 'REFURB'),
  P(C[9], 'Drager Trio / Fabius / Fabius Plus Anesthesia Machine (Refurb)',
    'Powerful, accurate ventilation without drive gas. The electrically driven e-vent ventilator delivers ICU-like performance for adult and pediatric patients. Piston ventilation, all major ventilation modes, can be equipped with two vaporizers. COSY compact breathing system for low-flow anaesthesia; CLICAbsorber compatible.',
    [], 24, 'REFURB'),

  /* ===== 11 ECG / DEFIBRILLATOR (PDF page 25) ===== */
  P(C[10], 'Zoncare 3 Channel ECG',
    'Zoncare 3 channel ECG machine.',
    ['Weight: 1.2kg', 'ECG lead annotation: Yes', 'Digital sampling rate: 32000 Hz', 'A/D converter: 24 bits', 'Frequency response: 0.01 to 350 Hz', 'LED screen: 5.6 inch', 'Support peripherals: USB, SD card'], 25),
  P(C[10], 'Zoncare 12 Channel ECG (U90)',
    'Zoncare U90 classic 12-channel ECG machine.',
    ['Number of channels: 12', 'Brand: Zoncare', 'Model: U90', 'Machine type: Portable', 'Digital display: Yes, digital filtering: Yes', 'Operating mode: Automatic', 'Built-in printer: Yes'], 25),
  P(C[10], 'Philips Heartstart XL / XL+ Defibrillator (Refurb)',
    'Philips Heartstart XL / XL+ defibrillator, refurbished.',
    ['Rechargeable battery', '3-lead ECG cable', 'Philips multifunction therapy cable', '1 set of adult pads for defibrillation and pacing (if selected)', 'Philips SpO2 adult reusable sensor'], 25, 'REFURB'),

  /* ===== 12 BIPAP / OXYGEN CONCENTRATOR (PDF page 26) ===== */
  P(C[11], 'Beyond BOP BiPAP',
    'BiPAP with innovative tracking technology for accurate and comfortable therapy.',
    ['Ramp capabilities allow a 0-60 minutes time period with adjustable ramp starting pressure', 'LC-BIPAP-30T T AVPS', 'Models available: CAP, AUTO S, AUTO S ST, S/T, PC, TVAPS'], 26),
  P(C[11], 'Topson BiPAP',
    'Topson BiPAP machine with mask kit.',
    ['LC-BIPAP-30T T AVPS', 'Models available: CAP, AUTO S, AUTO S ST, S/T, PC, TVAPS'], 26),
  P(C[11], 'Oxygen Concentrator 5 Ltr (Konsung KSOC-5)',
    'Portable oxygen concentrator.',
    ['Brand: Konsung', 'Flow rate: 1-5 litre', 'Model: KSOC-5', 'Product type: Portable', 'Weight: 18kg', 'Oxygen concentration: 93%', 'Outlet pressure: 30-70kPa', 'Sound level: 52dB', 'Power: 450W', 'Input voltage: 220V/110V', 'Dimension: 390mm x 310mm x 590mm (W*D*L)', 'Certification: CE/ISO13485'], 26),
  P(C[11], 'Suction Machine',
    'Suction machine in 1/4 HP, 1/2 HP and 1 HP available. Copper motor, easy to operate. Used in ICU, NICU, OT.',
    [], 26),

  /* ===== 13 SYRINGE / INFUSION (PDF pages 26-27) ===== */
  P(C[12], 'Masimo Radical 7 Pulse Oximeter Refurbished',
    '3-in-1 device for use as a bedside, handheld or transport monitor.',
    ['Configurable parameter and alarm settings', 'Audible & visual alarms for critical values', 'Option to programme patient profiles', 'Easy to connect to a wireless network'], 27, 'REFURB'),
  P(C[12], 'PM1000N Nellcor Covidien Pulse Oximeter (Refurb)',
    'Nellcor PM1000N pulse oximeter, made in India.',
    ['Parameter measures: SpO2 + Pulse rate', 'Weight: 2.0 kg (4.5 lb)', 'Pulse rate range: 20 to 250 bpm', 'Measurement range SpO2: 1% to 100%', 'Pulse amplitude: 0.03% to 20%', 'Low perfusion: 70% to 100% 2 digits', 'Power requirements: 80-263 VAC, 47/63 Hz, 20 V', 'Fuse rating: slow blow 1.5A250V', 'Battery capacity: 6 hours under nominal load', 'Operating temperature: 5 °C to 40 °C', 'Size: 203 H x 389 W x 356 D (mm)'], 27, 'REFURB'),
  P(C[12], 'Beyond Syringe Pump',
    'Digital syringe pump for drug delivery.',
    ['Application: Drug delivery', 'Type: Infusion pump', 'Features: Digital', 'Number of syringes: 1.0', 'Syringe size: 5ml - 60ml', 'Brand: Beyond', 'Material: PBT', 'Minimum order quantity: 1 unit'], 27),
  P(C[12], 'Beyond Infusion Pump BYZ-820',
    'Beyond infusion pump BYZ-820.',
    ['Flow rate range: 1-600ml/h', 'Volume limit: 1-9999 ml', 'Accuracy: ±5%', 'KVO flow rate: 1ml/h (keep vein open)', 'Power supply: AC100-240V, 50/60 Hz, 25VA', 'Water proof: IPX1', 'Battery: rechargeable lithium polymer, 7.4 V, 1650mAh', 'Electrical safety: compliant with IEC 60601'], 27),

  /* ===== 14 NICU WARMER / PHOTOTHERAPY / CTG (PDF pages 28-29) ===== */
  P(C[13], 'IW5200 Infant Warmer',
    'Advanced infant warmer with 360° bed rotation, smooth bed tilting, electronic height adjustment and unbreakable polycarbonate side support. Multiple monitor tray; infusion pump can be mounted on side rail.',
    ['Optional modules: Inbuilt SpO2 module (Nonin PureSAT), Inbuilt CPAP module (Air/O2 blender/mixer, servo humidifier, bubble CPAP generator), Inbuilt resuscitation module (T-piece resuscitation, slow suction, Air/O2 blender), Inbuilt weighing scale (up to 10 Kg, accuracy 10g), Inbuilt LED phototherapy',
     'Ordering information: IW6100 – IW6000 with Neotherm D10; IW6200 – with Neotherm D20; IW6300 – with Neotherm iLCD; IW6400 – with Neotherm iWARM'], 28),
  P(C[13], 'IW4000 Infant Warmer (IW4100 / IW4100 A / IW4X00 A)',
    'Mild steel construction infant warmer with rectangular bassinet trolley and unbreakable polycarbonate side support. IW4X00 A has smooth bed tilting and X-ray facility, available with fixed or detachable trolley.',
    ['IW4100 – IW4000 with Neotherm D10', 'IW4200 – IW4000 with Neotherm D20', 'IW4300 – IW4000 with Neotherm iLCD'], 28),
  P(C[13], 'Fetal Monitor BT-350 (CTG)',
    'The BT-350 is a microprocessor-based fetal monitor providing continuous monitoring, display and recording of fetal heart rate (FHR) and uterine contraction (UC) for antepartum testing and monitoring.',
    ['Twin FHR (dual pulsed Doppler)', 'High-sensitivity from the 0.985MHz & waterproof probe', 'Probe holders (4 on both sides)', 'Multiple language support', 'Built-in quick guide (LCD type only)', 'Interpretation function', 'CCV (cross channel verification) function', 'Data saving (450 hours) and USB function', 'GE / Philips paper compatible', 'Rechargeable battery (1 hour operation: option)', 'Desktop and wall mount installation'], 29),
  P(C[13], 'LED Phototherapy BT-400',
    'High power LED phototherapy unit for hospital and clinical purpose.',
    ['Model: BT-400', 'Brand: Bistos', 'Lamp: Higher power LED', 'Usage/Application: Hospital, clinical purpose'], 29),

  /* ===== 15 SURGICAL MICROSCOPE (PDF pages 30-31) ===== */
  P(C[14], 'Zeiss OPMI Pentero Surgical Microscope (Refurb)', 'Karl Zeiss OPMI Pentero surgical microscope, refurbished.', [], 30, 'REFURB'),
  P(C[14], 'Zeiss OPMI Visu 200 / 160 Surgical Microscope (Refurb)', 'Karl Zeiss OPMI Visu 200/160 surgical microscope, refurbished.', [], 30, 'REFURB'),
  P(C[14], 'Leica M520 / M530 Surgical Microscope (Refurb)', 'Leica M520 / M530 surgical microscope, refurbished.', [], 31, 'REFURB'),

  /* ===== 16 IABP DATASCOPE (PDF page 31) ===== */
  P(C[15], 'Datascope CS100 / CS300 IABP Machine (Refurb)', 'Datascope CS100 / CS300 intra-aortic balloon pump (IABP) machine, refurbished.', [], 31, 'REFURB'),

  /* ===== 17 ACCESSORIES (PDF page 32) ===== */
  P(C[16], 'SpO2 Sensors', 'SpO2 sensors / probes for patient monitors and pulse oximeters.', [], 32),
  P(C[16], 'ECG Cables', 'ECG cables and lead wires.', [], 32),
  P(C[16], 'NIBP Cuffs & Hoses', 'NIBP cuffs and hoses for patient monitors.', [], 32),
  P(C[16], 'IBP Transducers & Cables', 'IBP transducers and cables.', [], 32),
  P(C[16], 'Cautery Accessories', 'Cautery accessories including handpieces / pencils and cables.', [], 32),
  P(C[16], 'Ventilator Accessories', 'Ventilator breathing circuits and accessories.', [], 32),
  P(C[16], 'HME Filter', 'Heat and moisture exchange (HME) filters.', [], 32),
  P(C[16], 'BiPAP-CPAP Mask', 'BiPAP / CPAP masks.', [], 32),
  P(C[16], 'Bacteria / Viral Filter', 'Bacterial / viral filters.', [], 32)
];

const storeData = {
  hero: image('product-mask-1.png', 'Medical equipment'),
  categories: CATEGORIES,
  products
};

const PLACEHOLDER_IMG = 'assets/images/placeholder-product.svg';
const productImage = p => ({src: p.img ? 'assets/images/' + p.img : `assets/images/products/${p.id}.jpg`, alt: p.title, width: 400, height: 400});
