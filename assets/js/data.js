/* Temporary demo assets and catalog. Replace prices, stock and contact details with live store data before launch. */
const CDN = 'https://i0.wp.com/medizin.thememove.com/wp-content/uploads/2020/04/';
const image = (file, alt, base = CDN) => ({src: 'assets/images/' + file, alt, source: base + file, width: 400, height: 400});
const storeData = {
  hero: image('product-mask-1.png', 'White and black protective face mask with blue straps', 'https://i0.wp.com/medizin.thememove.com/wp-content/uploads/2020/06/'),
  products: [
    {id:'biotin-5000-mcg',category:'Functional Foods',title:'Biotin 5000 Mcg',price:'₹4,530',old:'₹6,380',badge:'-29%',img:'Image-8-400x400.png',base:'https://i0.wp.com/medizin.thememove.com/wp-content/uploads/2020/12/',sold:2,available:98},
    {id:'oyster-plus-zinc-2',category:'Personal Care',title:'Oyster PLus Zinc 2',price:'₹4,530',old:'₹6,380',badge:'-29%',img:'Image-9-400x400.png',base:'https://i0.wp.com/medizin.thememove.com/wp-content/uploads/2020/12/',sold:5,available:99},
    {id:'disposable-hand-wash-gel',category:'Personal',title:'Disposable Hand Wash Gel',price:'₹1,850',old:'₹2,490',badge:'-26%',img:'18-400x400.jpg',sold:7,available:89},
    {id:'surgical-latex-gloves',category:'Hospital Equipment',title:'Surgical Latex Gloves',price:'₹920',old:'₹1,480',badge:'-38%',img:'3.1-2-400x400.jpg',sold:24,available:6},
    {id:'focus-factor-kid',category:'Fitness',title:'Focus Factor — KID',price:'₹2,310',old:'₹3,230',badge:'-29%',img:'Image-10-400x400.png',base:'https://i0.wp.com/medizin.thememove.com/wp-content/uploads/2020/12/',sold:3,available:88},
    {id:'anti-septic-dry-hand-gel',category:'Home Medical Supplies',title:'Anti-septic Dry Hand Gel',price:'₹1,760–₹2,680',old:'₹1,760–₹3,230',badge:'SALE !',img:'6.2-1-400x400.jpg'},
    {id:'search-lab-n95-face-mask',category:'Facemask',title:'Search Lab N95 Face Mask',price:'₹2,030',old:'₹2,310',badge:'SOLD OUT',img:'10.1-400x400.jpg'},
    {id:'temperature-gun',category:'Personal',title:'Temperature Gun',price:'₹3,230',old:'₹4,160',badge:'-22%',img:'9-400x400.jpg',stock:2},
    {id:'anti-virus-carbon-mask',category:'Facemask',title:'Anti-virus Carbon Mask',price:'₹3,230',img:'8.3-1-400x400.jpg'},
    {id:'12-ply-gauze-sponges',category:'Hospital Equipment',title:'12-Ply Gauze Sponges',price:'₹650',old:'₹920',badge:'-30%',img:'26-400x400.jpg'},
    {id:'botanical-hand-sanitizer-gel',category:'Pharmacy',title:'Botanical Hand Sanitizer Gel',price:'₹1,290',badge:'HOT',img:'2.1-2-400x400.jpg'},
    {id:'classic-personal-vaporizer',category:'Independent Living',title:'Classic Personal Vaporizer',price:'₹6,930',img:'25-400x400.jpg'},
    {id:'digital-thermometer',category:'Home Medical Supplies',title:'Digital Thermometer',price:'₹4,160 – ₹5,080',img:'31.3-1-400x400.jpg'},
    {id:'dental-tools-kit',category:'Hospital Equipment',title:'Dental Tools Kit',price:'₹3,230',img:'3.4-400x400.jpg'},
    {id:'steam-vaporizer',category:'Home Medical Supplies',title:'Steam Vaporizer',price:'₹7,950',img:'25-400x400.jpg'},
    {id:'stainless-steel-scissors',category:'Hospital Equipment',title:'Stainless Steel Scissors',price:'₹1,200',old:'₹1,480',img:'3.4-400x400.jpg'}
  ],
};
const productImage = p => image(p.img, p.title, p.base || CDN);
