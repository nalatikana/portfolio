/* =====================================================================
   ผลงานที่เก็บไว้ในเว็บเอง (ไม่ได้มาจาก Google Sheet)
   - แสดงก่อนผลงานจาก Sheet เรียงตามลำดับในไฟล์นี้ (ใส่งานใหม่ไว้บนสุด)
   - ภาพเก็บในโฟลเดอร์ works/<id>/
   - status: 'live' = ใช้งานจริง · 'pilot' = ต้นแบบ/ทดลองใช้ · 'mockup' = ออกแบบหน้าจอ/ข้อเสนอ
   - fit: 'contain' สำหรับภาพ mockup พื้นหลังโปร่งใส (ไม่ครอปภาพ)
   ===================================================================== */
window.LOCAL_WORKS = [
{
  id:'creator-playbook',
  status:'live',
  year:'2026',
  type:{th:'Interactive E-book',en:'Interactive E-book'},
  name:{th:'Creator Commerce Playbook — คู่มือวางแผนคอนเทนต์และการขายสำหรับ Creator / Affiliate',en:'Creator Commerce Playbook — Content Planning & Sales Enablement Guide for Creators and Affiliates'},
  tagline:{
    th:'Interactive E-book ที่รวมความรู้ตั้งแต่วิเคราะห์ตัวตน วางแพลนโพสต์ สรุปสินค้า คิด Hook เขียน Script จนถึงเตรียมกรอบไลฟ์ ไว้ในระบบเดียว',
    en:'A mobile-first interactive e-book that brings creator positioning, content planning, product analysis, hooks, scripts and live-selling prep into one system.'
  },
  summary:{
    th:'<b>สรุปสั้น ๆ:</b> อ่านได้ 2 แบบ คือโหมดหนังสือ (ทีละบท มีปุ่มก่อนหน้า/ถัดไป) และโหมดเว็บไซต์ (เลื่อนอ่านยาว) มีสารบัญกดได้ รองรับมือถือ และมี Prompt พร้อมคัดลอกไปใช้งานจริง',
    en:'<b>In short:</b> two reading modes, book mode (one chapter at a time with previous/next) and website mode (one long scroll), with clickable chapters, mobile layouts and copy-ready AI prompts.'
  },
  steps:{
    th:[
      {h:'วิเคราะห์ตัวตน',d:'หา Core Identity และ Positioning ของ Creator'},
      {h:'วางแพลนโพสต์',d:'แผน 7 วันจาก 5 Pillars ตัวตน ความรู้ รีวิว พิสูจน์ ขาย'},
      {h:'สรุปสินค้า',d:'USP, Pain Point, กลุ่มลูกค้า และ Key Message'},
      {h:'Hook และ Script',d:'Hook 3 วินาทีแรก และสคริปต์ TikTok พร้อมลำดับภาพ'},
      {h:'กรอบไลฟ์',d:'โครงไลฟ์ 30 นาที ตั้งแต่เปิด เล่า Pain point ถึงปิดการขาย'}
    ],
    en:[
      {h:'Creator positioning',d:'Find the core identity and positioning'},
      {h:'Content plan',d:'A 7-day plan from five pillars: identity, knowledge, review, proof, sell'},
      {h:'Product summary',d:'USP, pain points, audience and key message'},
      {h:'Hooks and scripts',d:'The first three seconds and a TikTok script with shot order'},
      {h:'Live-selling frame',d:'A 30-minute live structure from opening and pain points to the close'}
    ]
  },
  features:{
    th:['สลับโหมดหนังสือและโหมดเว็บไซต์ได้','สารบัญแบบกดได้ และแถบบอกบทที่กำลังอ่าน','Prompt พร้อมคัดลอก แยกตามบท ทั้งวิเคราะห์ตัวตน แพลนโพสต์ สรุปสินค้า Hook Script กรอบไลฟ์ และ Infographic','ออกแบบให้อ่านบนมือถือเป็นหลัก'],
    en:['Switch between book mode and website mode','Clickable contents and a current-chapter bar','Copy-ready prompts per chapter: positioning, post plan, product summary, hooks, scripts, live frame and infographic','Mobile-first layout']
  },
  link:'https://thegoodmillionmall.github.io/EBOOK/',
  imgs:[
    {src:'works/creator-playbook/01-cover.jpg',th:'หน้าปก พร้อมปุ่มสลับโหมดหนังสือ / เว็บไซต์',en:'Cover with book / website mode switch'},
    {src:'works/creator-playbook/02-book-mode.jpg',th:'โหมดหนังสือ: บทวางแพลนโพสต์ พร้อมสารบัญด้านซ้ายและปุ่มก่อนหน้า/ถัดไป',en:'Book mode: content-plan chapter with contents and previous/next'},
    {src:'works/creator-playbook/03-prompts.jpg',th:'Prompt พร้อมคัดลอก แยกตามบท',en:'Copy-ready prompts by chapter'},
    {src:'works/creator-playbook/04-mobile-cover.jpg',fit:'contain',th:'หน้าปกบนมือถือ',en:'Cover on mobile'},
    {src:'works/creator-playbook/05-mobile-chapter.jpg',fit:'contain',th:'อ่านทีละบทบนมือถือ',en:'Reading a chapter on mobile'}
  ]
},
{
  id:'daily-fortune',
  status:'pilot',
  year:'2026',
  type:{th:'Interactive Web App',en:'Interactive Web App'},
  name:{th:'Daily Fortune — เว็บแอปแคมเปญการ์ดประจำวัน',en:'Daily Fortune — Interactive Campaign Web App'},
  tagline:{
    th:'ต้นแบบเว็บแอปแคมเปญร้านเครื่องดื่ม หลังซื้อสินค้า ลูกค้ากรอกเลขใบเสร็จ ถ่ายรูปคู่กับแก้ว แล้วเปิดการ์ดด้วยท่าทางมือผ่านกล้องหรือแตะหน้าจอ',
    en:'A web app prototype for a beverage retail campaign: after a purchase, customers enter a receipt number, take a photo with their drink, and reveal a card with hand gestures or touch.'
  },
  summary:{
    th:'<b>ได้อะไร:</b> ลูกค้าได้การ์ดข้อความให้กำลังใจพร้อมรูปของตัวเอง เก็บหรือแชร์ได้ และมีโอกาสได้รางวัลตามแคมเปญ ส่วนทีมแคมเปญแก้ข้อความ รางวัล และภาพการ์ดเองได้จากหน้าตั้งค่า',
    en:'<b>Outcome:</b> customers get an encouraging card with their own photo to keep or share, with a chance of a campaign reward; the campaign team updates messages, rewards and card artwork from a settings page.'
  },
  steps:{
    th:[
      {h:'กรอกเลขใบเสร็จ',d:'ใช้เลข order จากการซื้อเพื่อเข้าเล่น'},
      {h:'ถ่ายรูปคู่แก้ว',d:'เลือกได้ว่าจะถ่ายรูปหรือไม่ รูปจะไปอยู่บนหน้าการ์ด'},
      {h:'เลือกการ์ดด้วยมือ',d:'ยกมือหน้ากล้อง โบกเลือก แล้วบีบนิ้วโป้งกับนิ้วชี้เพื่อหยิบ หรือแตะบนจอแทน'},
      {h:'เปิดโชค',d:'การ์ดพลิกพร้อมแอนิเมชัน แสดงข้อความประจำวัน หรือรางวัลพิเศษ'},
      {h:'เก็บและแชร์',d:'ดาวน์โหลด แชร์ด้วย QR หรือพิมพ์เป็น Photo Receipt'}
    ],
    en:[
      {h:'Enter receipt number',d:'Use the order number from the purchase to start'},
      {h:'Photo with the drink',d:'Optional; the photo goes on the card face'},
      {h:'Pick a card by hand',d:'Wave in front of the camera and pinch thumb and index finger to grab, or tap instead'},
      {h:'Reveal',d:'The card flips with an animation, showing the daily message or a special reward'},
      {h:'Keep and share',d:'Download, share by QR, or print as a photo receipt'}
    ]
  },
  features:{
    th:['ติดตามมือด้วย MediaPipe Hands ผ่านเว็บแคม ไม่ต้องติดตั้งแอป','แอนิเมชันวงการ์ดและการพลิกเปิดด้วย GSAP','ใช้ได้ทั้งมือถือและเดสก์ท็อป สลับเป็นการแตะได้','หน้าตั้งค่าสำหรับแก้ข้อความ รางวัล และภาพหน้า–หลังการ์ด','ดาวน์โหลด แชร์ด้วย QR และพิมพ์การ์ดได้'],
    en:['MediaPipe Hands tracking through the webcam, no app install','Card ring and flip animations with GSAP','Works on mobile and desktop, with a touch fallback','Settings page for messages, rewards and card front/back artwork','Download, QR share and print']
  },
  tech:['MediaPipe Hands','GSAP','html2canvas','QR code','Supabase','GitHub Pages'],
  link:'https://nalatikana.github.io/Nomu/',
  imgs:[
    {src:'works/daily-fortune/01-deck.jpg',th:'วงการ์ดให้เลือก หลังกรอกเลขใบเสร็จ',en:'The card ring after entering a receipt number'},
    {src:'works/daily-fortune/02-reveal.jpg',th:'การ์ดที่เปิดแล้ว พร้อมปุ่ม Download, Share, Print',en:'A revealed card with download, share and print'},
    {src:'works/daily-fortune/03-gate.jpg',th:'หน้าแรก: กรอกเลขใบเสร็จเพื่อเข้าเล่น',en:'Start: enter a receipt number to play'},
    {src:'works/daily-fortune/04-mobile-deck.jpg',fit:'contain',th:'วงการ์ดบนมือถือ',en:'Card ring on mobile'},
    {src:'works/daily-fortune/05-mobile-gate.jpg',fit:'contain',th:'หน้าแรกบนมือถือ',en:'Start screen on mobile'},
    {src:'works/daily-fortune/06-admin.jpg',th:'หน้าตั้งค่า: แก้ข้อความบนการ์ดทีละอัน',en:'Settings: edit card messages one by one'}
  ]
},
{
  id:'scd-transport',
  status:'live',
  year:'2026',
  type:{th:'Web App',en:'Web App'},
  name:{th:'S.C.D. Transport — ระบบติดตามงานขนส่งสินค้าทางอากาศ ครบวงจร',en:'S.C.D. Transport — End-to-End Air Cargo Operations Platform'},
  tagline:{
    th:'ติดตามสินค้าส่งออกทุกชิ้น ตั้งแต่รับจากลูกค้า เข้าคลัง ติดแท็ก ส่งถึงสนามบิน จนวางบิล ในระบบเดียว ทั้งเว็บสำหรับสำนักงานและแอปมือถือสำหรับทีมหน้างาน',
    en:'One system that follows every export shipment from customer pickup to warehouse, tagging and QA, the airport terminal and billing, with a web control tower for the office and a mobile app for the field.'
  },
  summary:{
    th:'<b>ทำเพื่ออะไร:</b> งานส่งออกหนึ่งชิ้นผ่านมือหลายทีม ทั้ง CS คนขับ คลัง คนติดแท็ก QA ทีม Terminal และบัญชี ระบบนี้รวมสถานะ เอกสาร และรูปไว้ที่งานเดียว ทุกคนเห็นข้อมูลชุดเดียวกัน',
    en:'<b>Why:</b> one export shipment passes through CS, drivers, the warehouse, taggers, QA, the terminal team and accounting. The platform keeps status, documents and photos on one job, so everyone sees the same record.'
  },
  numbers:[
    {v:'10',th:'ขั้นตอนงานหลัก',en:'workflow steps'},
    {v:'16',th:'บทบาทผู้ใช้',en:'user roles'},
    {v:'1,119',th:'ชุดทดสอบอัตโนมัติ',en:'automated tests'},
    {v:'707',th:'commits ใน ~5 เดือน (ก.ค.–ธ.ค. 2026)',en:'commits in ~5 months (Jul–Dec 2026)'}
  ],
  helps:{
    th:['รู้ทันทีว่างานแต่ละชิ้นอยู่ขั้นไหน ค้างที่ใคร และงานไหนเสี่ยงไม่ทันเที่ยวบิน','หน้างานสแกนบาร์โค้ดปุ่มเดียว ระบบพาไปขั้นถัดไปเอง ลดการพิมพ์ผิด','ทุกขั้นเก็บรูปหลักฐาน เวลา ผู้ทำ และ GPS ตรวจย้อนได้ ดาวน์โหลดทั้งงานเป็น ZIP ได้','คนติดแท็กกับคน QA ต้องเป็นคนละคน ลดความผิดพลาดก่อนส่งออก'],
    en:['See where each shipment is, who holds it, and which jobs risk missing their flight','Field staff scan one barcode and the app opens the next step, cutting typing errors','Every step keeps photo evidence, time, person and GPS; download a whole job as a ZIP','Tagging and QA must be done by two different people before export']
  },
  steps:{
    th:[
      {h:'CS เปิดงาน',d:'นำเข้าไฟล์ ยืนยัน Invoice จัดกลุ่มงาน (CS · Admin)'},
      {h:'คนขับรับสินค้า',d:'ถ่ายรูป GPS ลายเซ็น ใบ Cargo (Driver)'},
      {h:'ถึงคลัง WH3',d:'ลงของที่ Dock ใบตรวจปล่อย (WH3)'},
      {h:'รับเข้าคลัง',d:'สแกน House แนบเอกสาร นับจำนวน (WH Staff)'},
      {h:'ติดแท็ก',d:'สแกนแท็กทุกกล่อง ถ่ายรูป (Tagging)'},
      {h:'QA ตรวจ',d:'คนละคนกับคนติดแท็ก แล้วปิดรับเข้า (QA)'},
      {h:'เตรียมส่งออก',d:'หา Location หยิบของ ทำ Load Plan (WH · Check House)'},
      {h:'จอง AOT',d:'จองคิวเข้าสนามบิน รออนุมัติ (Console)'},
      {h:'Terminal',d:'ชั่งน้ำหนัก วัดขนาด X-Ray โหลดถาด (Terminal)'},
      {h:'วางบิล',d:'สร้าง Invoice ส่งอีเมล ติดตาม Due date (Billing)'}
    ],
    en:[
      {h:'CS opens the job',d:'Import files, confirm invoice, group jobs (CS · Admin)'},
      {h:'Driver pickup',d:'Photos, GPS, signature, cargo form (Driver)'},
      {h:'Arrive at WH3',d:'Unload at the dock, release document (WH3)'},
      {h:'Warehouse receiving',d:'Scan House, attach documents, count (WH Staff)'},
      {h:'Tagging',d:'Scan every carton tag, photo (Tagging)'},
      {h:'QA check',d:'A different person from the tagger, then close (QA)'},
      {h:'Outbound prep',d:'Locate, pick, load plan (WH · Check House)'},
      {h:'AOT booking',d:'Airport queue booking and approval (Console)'},
      {h:'Terminal',d:'Weigh, measure, X-Ray, load (Terminal)'},
      {h:'Billing',d:'Invoice, email, due-date follow-up (Billing)'}
    ]
  },
  features:{
    th:['Control Tower: ภาพรวมงานตามช่วงวันที่ งานรอ CS ยืนยัน งานเสี่ยง และพนักงานหน้างานที่เข้างานอยู่ ส่งออก PDF หรือ Excel ได้','ไทม์ไลน์ของแต่ละงาน ตั้งแต่ Pickup ถึง Billing พร้อมเอกสารที่ยังขาด และปุ่มดูรูปของแต่ละขั้น','แอปหน้างาน สแกนปุ่มเดียว ระบบแยกเองว่าเป็นงานเข้าคลังหรือส่งออก เมนูแสดงตามบทบาท','รูปหลักฐานแยกตามขั้น ดูใหญ่ เซฟลงเครื่อง หรือดาวน์โหลดทั้งงานเป็น ZIP','สิทธิ์ตามบทบาท 16 แบบ ลูกค้าเห็นเฉพาะงานของตัวเอง','ลงเวลาเข้างานด้วย GPS รูปถ่าย และ PIN ขอลาและ OT ได้'],
    en:['Control tower: jobs by date range, waiting for CS, at risk, and field staff on duty; export to PDF or Excel','Timeline per job from pickup to billing, with missing documents and a photo button on each step','Field app with one-button scan that tells inbound from outbound; menus follow each role','Photo evidence grouped by stage: view large, save, or download a whole job as a ZIP','16 role-based permission sets; customers see only their own jobs','Clock in with GPS, a photo and a PIN; request leave and overtime']
  },
  tech:['Next.js 16','Node.js API','PostgreSQL','Object storage','Python FastAPI · OpenCV · zxing-cpp','Telegram alerts','GitHub Actions + Docker, auto-rollback on failed health check'],
  imgs:[
    {src:'works/scd-transport/01-timeline.jpg',th:'ไทม์ไลน์ปฏิบัติการของแต่ละงาน พร้อมเอกสารที่ยังขาดและปุ่มดูรูป',en:'Operation timeline per job, with missing documents and photo buttons'},
    {src:'works/scd-transport/02-dashboard.jpg',th:'Control Tower: แดชบอร์ดผู้บริหาร',en:'Control tower: executive dashboard'},
    {src:'works/scd-transport/03-photos-web.jpg',th:'รูปหลักฐานทั้งหมดของงาน แยกตามขั้น ดาวน์โหลด ZIP ได้',en:'All photos of a job grouped by stage, with ZIP download'},
    {src:'works/scd-transport/04-mobile-home.jpg',fit:'contain',th:'แอปหน้างาน: สแกนปุ่มเดียว และเช็คอินด้วยรูปและ GPS',en:'Field app: one-button scan and photo + GPS check-in'},
    {src:'works/scd-transport/05-mobile-menu.jpg',fit:'contain',th:'เมนูงานตามบทบาท: เข้างาน Inbound แท็ก/QA ย้าย Location',en:'Role menu: check-in, inbound, tag/QA, location move'},
    {src:'works/scd-transport/06-mobile-photos.jpg',fit:'contain',th:'ดูรูปของงานบนมือถือ',en:'Job photos on mobile'}
  ]
},
{
  id:'event-erp',
  status:'live',
  year:'2026',
  type:{th:'Web App',en:'Web App'},
  name:{th:'Event & Project ERP — ระบบบริหารงานอีเวนต์ โครงการ และการเงิน',en:'Event & Project ERP — Events, Projects & Finance'},
  tagline:{
    th:'เว็บแอปภายในสำหรับธุรกิจอีเวนต์และงานโครงการ เชื่อมฝ่ายขาย ทีมโครงการ และฝ่ายบัญชีไว้ในระบบเดียว ตั้งแต่ใบเสนอราคาไปจนถึงรับชำระและจ่ายเงิน',
    en:'An internal web app for event and project-based businesses that connects sales, project teams and accounting in one place, from quotation to payment.'
  },
  summary:{
    th:'<b>จุดเด่น:</b> ทุกโครงการผูกกับใบเสนอราคาต้นทาง ทุกทีมจึงย้อนดูที่มาของเอกสาร และเห็นว่างานอยู่ขั้นตอนไหนได้จากระบบเดียว',
    en:'<b>Key idea:</b> every project is linked to its source quotation, so each team can trace related documents and see where work stands in one system.'
  },
  steps:{
    th:[
      {h:'ฝ่ายขาย: ศูนย์เอกสารขาย',d:'ทำใบเสนอราคา ใบวางบิล ใบกำกับภาษี ใบเสร็จ และใบลดหนี้ได้ในที่เดียว'},
      {h:'ทีมโครงการ: งวดงานและงบประมาณ',d:'ติดตามงวดงาน งบประมาณ และ timeline รายโครงการ พร้อมคำขอเบิกค่าใช้จ่ายและวางบิลผู้รับเหมา'},
      {h:'ฝ่ายบัญชี: คิวจ่ายเงิน',d:'ตรวจความครบของเอกสารประกอบ และติดตามสถานะการจ่ายของแต่ละรายการ'},
      {h:'ผู้บริหาร: แดชบอร์ดกำไร',d:'ดูรายได้ ต้นทุน กำไร และยอดค้างชำระ เทียบช่วงเวลาได้'}
    ],
    en:[
      {h:'Sales: one document hub',d:'Quotations, billing notes, tax invoices, receipts and credit notes in one workspace.'},
      {h:'Projects: milestones and budgets',d:'Track milestones, budgets and timelines per project, plus expense requests and contractor billing.'},
      {h:'Accounting: payment queue',d:'Check supporting documents are complete and track the payment status of each item.'},
      {h:'Management: profit dashboard',d:'Revenue, costs, profit and outstanding balances, compared across periods.'}
    ]
  },
  features:{
    th:['ปรับหน้าพรีวิวใบเสนอราคาให้รองรับเอกสาร A4 หลายหน้า จัดหัวตาราง หน่วย และยอดเงินให้อ่านง่าย แล้วตรวจการแสดงผลผ่านการทดสอบบนระบบจริง'],
    en:['Refined the quotation preview for multi-page A4 layouts, keeping table headers, units and amounts readable, and verified the layout through production acceptance testing.']
  },
  note:{
    th:'ชื่อ "Event & Project ERP" เป็นชื่อกลางสำหรับพอร์ตโฟลิโอ ภาพแรกเป็นม็อกอัปที่ใช้ข้อมูลสมมติ ภาพหน้าจอจริงปิดชื่อบริษัท ลูกค้า และตัวเลขธุรกิจแล้ว',
    en:'"Event & Project ERP" is a neutral name for this portfolio. The first image is a mockup with sample data; real screens have company, client and business figures blacked out.'
  },
  imgs:[
    {src:'works/event-erp/01-mockup.jpg',th:'ม็อกอัปแดชบอร์ดโครงการคู่กับใบเสนอราคา (ข้อมูลสมมติ)',en:'Mockup: project dashboard with a quotation (sample data)'},
    {src:'works/event-erp/02-dashboard.jpg',th:'แดชบอร์ดกำไร: รายได้ ต้นทุน กำไร ยอดค้างชำระ',en:'Profit dashboard: revenue, cost, profit, outstanding'},
    {src:'works/event-erp/03-projects.jpg',th:'ศูนย์บริหารโปรเจกต์: งบประมาณ ต้นทุนจริง และสถานะรายโครงการ',en:'Project centre: budget, actual cost and status per project'},
    {src:'works/event-erp/04-quotation.jpg',th:'พรีวิวใบเสนอราคาแบบ A4 พร้อมส่งออก Excel และ PDF',en:'A4 quotation preview with Excel and PDF export'}
  ]
},
{
  id:'audit-ai',
  status:'live',
  year:'2026',
  type:{th:'Web App',en:'Web App'},
  name:{th:'Audit AI Reconciliation — ระบบกระทบยอดฝาก–ถอน',en:'Audit AI Reconciliation — Deposit & Withdrawal Matching'},
  tagline:{
    th:'ระบบช่วยทีมออดิทตรวจว่ารายการฝาก–ถอนในระบบหลังบ้าน ตรงกับรายการเดินบัญชีธนาคารและรายงานผู้ให้บริการชำระเงินหรือไม่ เจอรายการไม่ตรงก็เปิดเคสให้ตรวจและติดตามจนปิดได้',
    en:'Helps the audit team check that back-office deposits and withdrawals match bank statements and payment-provider reports. When something does not match, it opens a case to review and follow through to closure.'
  },
  summary:{
    th:'<b>สรุปสั้น ๆ:</b> ลดงานไล่เทียบยอดใน Excel ให้ทีมออดิทใช้เวลากับรายการที่ต้องตรวจจริง และติดตามคำชี้แจง หลักฐาน และการอนุมัติได้จากเคสเดียวกัน',
    en:'<b>In short:</b> less time matching figures in Excel, more time on the items that really need checking, with explanations, evidence and approvals tracked in the same case.'
  },
  steps:{
    th:[
      {h:'ตรวจความครบถ้วนของไฟล์',d:'รับไฟล์จากอีเมลกลางหรือการอัปโหลด ตรวจว่าไฟล์มาครบ ถูกประเภท และตรงกับรอบที่ตรวจ แจ้งเตือนเมื่อมีไฟล์ขาด'},
      {h:'กระทบยอดอัตโนมัติ',d:'อ่าน CSV, Excel และ PDF Statement ในรูปแบบที่รองรับ แล้วจับคู่รายการด้วย บัญชี + เวลา + จำนวนเงิน ตามกฎของแต่ละแหล่งข้อมูล'},
      {h:'แยกรายการผิดปกติ',d:'เช่น ยอดไม่ตรง พบเพียงฝั่งเดียว รายการซ้ำ หรือเวลาคลาดเคลื่อน แสดงข้อมูลต้นทางให้เทียบ และจัดลำดับตามความรุนแรง'},
      {h:'ติดตามคำชี้แจงและหลักฐาน',d:'ส่งเคสให้ผู้รับผิดชอบตอบกลับและแนบหลักฐานในระบบ หัวหน้าออดิทตรวจทาน อนุมัติ หรือส่งกลับ เคสที่จับคู่ไม่ชัดเจนรอคนตรวจ'},
      {h:'บันทึกและสรุปความเสียหาย',d:'เก็บเคสที่ยืนยันแล้วในทะเบียนความเสียหาย สรุปยอด และปิดรอบรายงาน'},
      {h:'แดชบอร์ดและส่งออกรายงาน',d:'ดูอัตราจับคู่ เคสค้าง เคสเกินกำหนด (SLA) และ KPI ตามบริษัทหรือกะ ส่งออก Excel/CSV ได้'},
      {h:'สิทธิ์และการตรวจสอบย้อนหลัง',d:'จำกัดการเข้าถึงตามบทบาทและบริษัทที่รับผิดชอบ บันทึกว่าใครทำอะไร เมื่อไร'}
    ],
    en:[
      {h:'Check files are complete',d:'Receive files from a shared mailbox or upload, check they are all there, of the right type and for the right period, and flag anything missing.'},
      {h:'Match automatically',d:'Read supported CSV, Excel and PDF statements and match records by account + time + amount, using rules per data source.'},
      {h:'Separate the exceptions',d:'Amount differences, one-sided records, duplicates or time drift, shown next to the source data and ranked by severity.'},
      {h:'Track explanations and evidence',d:'Send each case to its owner to reply and attach evidence; the audit lead reviews, approves or sends it back. Unclear matches wait for a person.'},
      {h:'Record and total the losses',d:'Keep confirmed cases in a loss register, total them and close the reporting period.'},
      {h:'Dashboard and export',d:'Match rate, open cases, SLA breaches and KPIs by company or shift, with Excel/CSV export.'},
      {h:'Access control and audit trail',d:'Access limited by role and company, with a log of who did what and when.'}
    ]
  },
  note:{
    th:'ภาพหน้าจอใช้ข้อมูลตัวอย่าง',
    en:'Screen shows sample data.'
  },
  imgs:[
    {src:'works/audit-ai/01-dashboard.jpg',th:'แดชบอร์ดตรวจสอบประจำวัน: ยอดจับคู่ รายการผิดปกติ เคสเกิน SLA และขั้นตอนงาน 6 ขั้น (ข้อมูลตัวอย่าง)',en:'Daily audit dashboard: matches, exceptions, SLA breaches and the 6-step workflow (sample data)'}
  ]
},
{
  id:'openinnoscore',
  status:'wip',
  teaser:true, // แสดงแค่ชื่อ + ภาพเบลอ · ข้อมูลเต็มอยู่ใน portfolio-private/
  year:'2026',
  type:{th:"Decision Support",en:"Decision Support"},
  name:{th:"OpenInnoScore™ — ต้นแบบระบบสนับสนุนการตัดสินใจ",en:"OpenInnoScore™ — Decision-Support Prototype"},
  tagline:{th:'',en:''},
  imgs:[{src:'works/wip/openinnoscore.jpg',th:'',en:''}]
},
{
  id:'kliq-passport',
  status:'live',
  year:'2026',
  type:{th:'Event System',en:'Event System'},
  name:{th:'KLIQ Experience Passport — ระบบพาสปอร์ตและจับรางวัลในงานเปิดตัว',en:'KLIQ Experience Passport — Event Passport & Lucky Draw'},
  tagline:{
    th:'ระบบงานเปิดตัวสวิตช์ไฟ KLIQ 5 ซีรีส์ สำหรับแขก 400 คน ตั้งแต่ลงทะเบียน เดินเก็บแสตมป์ 6 ฐาน รับของที่ระลึก จนถึงรอบชิงรางวัลบนเวที ใช้งานผ่านเว็บล้วน',
    en:'A web-only event system for the KLIQ 5-series switch launch: 400 guests, registration, a 6-station stamp passport, souvenirs and a live stage lucky draw.'
  },
  client:{th:'KLIQ (งานเปิดตัวสินค้า)',en:'KLIQ (product launch event)'},
  problem:{
    th:['งานมีแขก 400 คน ต้องลงทะเบียนให้เร็วและไม่เกิดคิวยาว','ต้องรู้ว่าแขกเดินครบทุกฐานหรือยัง ก่อนรับของที่ระลึก','การจับรางวัลบนเวทีต้องโปร่งใส ตรวจสอบย้อนหลังได้ และ MC คุมจังหวะเองได้','ไม่อยากให้แขกต้องลงแอปหรือใช้อุปกรณ์พิเศษ'],
    en:['400 guests had to be registered quickly without long queues','Staff needed to know who had visited every station before handing out souvenirs','The stage draw had to be transparent, auditable and paced by the MC','Guests should not need an app or special hardware']
  },
  helps:{
    th:['ลงทะเบียนเร็ว ด้วยเบอร์โทรที่ลงไว้ล่วงหน้าหรือ Walk-in แล้วได้การ์ดลุ้นโชคทันที','ทีมงานเห็นภาพรวมแบบเรียลไทม์ ทั้งจำนวนคนลงทะเบียน คนผ่านแต่ละฐาน และของที่แจกไปแล้ว','จับรางวัลโปร่งใส มีบันทึกทุกครั้ง (audit log)','เจ้าหน้าที่ใช้กล้องมือถือสแกน QR ได้เลย ไม่ต้องซื้ออุปกรณ์เพิ่ม','MC คุมการเปิดการ์ดและหมุนวงล้อด้วยปุ่ม Space','ส่งออกข้อมูลเป็น Excel ได้ในคลิกเดียว'],
    en:['Fast check-in by pre-registered phone number or walk-in, with a lucky-draw card issued instantly','Live overview of registrations, station traffic and souvenirs handed out','A transparent draw with every result recorded in an audit log','Staff scan QR codes with their own phone cameras; no extra hardware','The MC runs the card reveal and wheel with the Space bar','One-click Excel export']
  },
  features:{
    th:['ลงทะเบียน 2 แบบ: ล่วงหน้าและ Walk-in · 1 เบอร์ = 1 สิทธิ์','สุ่มการ์ด 1 ใน 5 ซีรีส์ (UNO · IKON · FORMA · NOVA · CASA) พร้อมเลขลุ้นโชค','Passport สแกน QR เก็บแสตมป์ 6 ฐาน ไม่บังคับลำดับ','จุดรับของที่ระลึก สแกน QR แขกแล้วบันทึกการมอบของ','จอเวที: เปิดการ์ด OUT/IN → หมุนวงล้อ → ป๊อปอัปผู้โชคดีพร้อมนับถอยหลัง 30 วินาที','หลังบ้าน: ภาพรวมสด รายชื่อ ฐานและ QR ของรางวัล ตั้งค่า และส่งออก Excel'],
    en:['Two check-in paths, pre-registered and walk-in, one entry per phone number','A random card from 5 series (UNO, IKON, FORMA, NOVA, CASA) with a draw number','A passport that collects stamps from 6 station QR codes in any order','A souvenir desk that scans the guest QR and logs the hand-over','Stage screen: OUT/IN card reveal, wheel spin, winner popup with a 30-second claim timer','Back office: live overview, guest list, stations and QR, prizes, settings, Excel export']
  },
  numbers:[
    {v:'400',th:'แขกในงาน',en:'guests'},
    {v:'6',th:'ฐานกิจกรรมสแกน QR',en:'QR stamp stations'},
    {v:'5',th:'ซีรีส์การ์ดลุ้นรางวัล',en:'lucky-draw card series'},
    {v:'790',th:'req/s ผ่านการทดสอบโหลด',en:'req/s in load testing'}
  ],
  tech:['Supabase (Realtime)','Netlify','QR Code','Web App (no install)'],
  imgs:[
    {src:'works/kliq-passport/01-hero.jpg',th:'ภาพรวม: จอเวที หน้าลงทะเบียน และการ์ดลุ้นโชคบนมือถือ',en:'Overview: stage screen, registration and the lucky-draw card'},
    {src:'works/kliq-passport/02-journey.jpg',th:'เส้นทางแขก: ลงทะเบียน → การ์ด → เก็บแสตมป์ 6 ฐาน → รับของที่ระลึก',en:'Guest journey: register, card, 6 stamps, souvenir'},
    {src:'works/kliq-passport/03-stage.jpg',th:'จอเวที: เปิดการ์ด 5 ใบ → หมุนวงล้อ → ผู้โชคดี',en:'Stage: open 5 cards, spin the wheel, announce the winner'},
    {src:'works/kliq-passport/04-backoffice.jpg',th:'หลังบ้านเรียลไทม์และหน้าเจ้าหน้าที่ประจำจุด',en:'Live back office and staff station screens'}
  ]
},
{
  id:'tgm-creator-hub',
  status:'live',
  year:'2026',
  type:{th:'Web App',en:'Web App'},
  name:{th:'TGM Creator Hub — ระบบรับคลิปนายหน้า',en:'TGM Creator Hub — Affiliate Clip Submission'},
  tagline:{
    th:'เว็บแอปเน้นมือถือสำหรับแบรนด์ THE GOOD MILLION ให้ครีเอเตอร์ส่งคลิปรีวิว และให้ทีมงานตรวจ อนุมัติ และบริหารแคมเปญได้ในที่เดียว',
    en:'A mobile-first web app for THE GOOD MILLION: creators submit review clips, and the team reviews, approves and runs campaigns in one place.'
  },
  client:{th:'THE GOOD MILLION (แบรนด์ดูแลเส้นผม)',en:'THE GOOD MILLION (hair-care brand)'},
  problem:{
    th:['คลิปของนายหน้าส่งเข้ามาหลายช่องทาง ทีมงานต้องไล่หาในแชท','ครีเอเตอร์ถามข้อมูลสินค้าและเงื่อนไขซ้ำ ๆ','วัดผลไม่ได้ว่างานอีเวนต์แต่ละงานได้คลิปเท่าไร','ควบคุมคุณภาพคอนเทนต์ได้ยาก'],
    en:['Clips arrived through many channels and the team chased them in chats','Creators asked the same product and rules questions again and again','No way to measure how many clips each event produced','Content quality was hard to control']
  },
  helps:{
    th:['คลิปทุกชิ้นเข้าคิวเดียว ตรวจและอนุมัติจากหน้าจอเดียว','แยกยอดคลิปตามแคมเปญ รู้ผลของแต่ละอีเวนต์','ครีเอเตอร์เห็นเงื่อนไขและข้อมูลสินค้าครบ เช็กสถานะเองได้','ต้องยอมรับเงื่อนไขก่อนส่ง ช่วยให้คลิปตรงแนวทางแบรนด์'],
    en:['Every clip lands in one queue and is reviewed from one screen','Clips are counted per campaign, so each event is measurable','Creators get clear rules and full product info, and check their own status','Terms accepted before submitting keep clips on brand']
  },
  features:{
    th:['เลือกแคมเปญ “ครีเอเตอร์ทั่วไป” หรือ “ครีเอเตอร์ในงาน” แล้วยอมรับเงื่อนไข','ส่งได้ครั้งละหลายคลิป ได้รหัสอ้างอิงไว้เช็กสถานะ','Creator Hub: ข้อมูลสินค้า 6 ตัว โปรโมชั่น Hashtag กดคัดลอกได้ และฟอร์มขอรับสินค้าตัวอย่าง','ป้าย QR ขนาด A5 สำหรับหน้าบูธ พร้อมป๊อปอัปโปสเตอร์งาน','หลังบ้าน: สร้างแคมเปญ อนุมัติคลิปและคำขอ แก้ข้อมูล Hub ดาวน์โหลด QR และ CSV'],
    en:['Pick a general or in-event campaign, then accept its terms','Submit several clips at once and get a reference code to track status','Creator Hub: 6 products, promos, one-tap hashtags and a sample request form','A5 booth QR sign with an event poster popup','Admin: campaigns, clip and request approvals, hub content, QR and CSV export']
  },
  tech:['Next.js 15','TypeScript','Supabase (Postgres, Auth, Storage, RLS)','Vercel','GitHub'],
  link:'https://affiliate-tgm.vercel.app',
  imgs:[
    {src:'works/tgm-creator-hub/01-campaign.jpg',fit:'contain',th:'เลือกแคมเปญก่อนส่งคลิป',en:'Choose a campaign before submitting'},
    {src:'works/tgm-creator-hub/02-submit.jpg',fit:'contain',th:'ฟอร์มส่งลิงก์คลิป เลือกสินค้าในคลิป (ข้อมูลตัวอย่าง)',en:'Clip submission form (sample data)'},
    {src:'works/tgm-creator-hub/03-hub.jpg',fit:'contain',th:'Creator Hub: ข้อมูลสินค้าและโค้ดส่วนลด',en:'Creator Hub: products and promo code'},
    {src:'works/tgm-creator-hub/04-event-popup.jpg',fit:'contain',th:'ป๊อปอัปงานอีเวนต์หลังสแกน QR หน้าบูธ',en:'Event popup after scanning the booth QR'},
    {src:'works/tgm-creator-hub/05-admin-campaigns.jpg',th:'หลังบ้าน: รายการแคมเปญ ยอดคลิป และคำขอรับของ',en:'Admin: campaigns with clip and request counts'}
  ]
},
{
  id:'npa-rental',
  countAsBuilt:false, // งานทดสอบ/BA ไม่นับในตัวเลข "ระบบที่สร้าง"
  status:'live',
  year:'2026',
  type:{th:'QA / Business Analysis',en:'QA / Business Analysis'},
  name:{th:'ตรวจระบบเช่า-เช่าซื้อทรัพย์ NPA ก่อนใช้งานเต็มรูปแบบ',en:'Checking an NPA Rental & Hire-Purchase System Before Full Roll-out'},
  tagline:{
    th:'ระบบขายและเช่าซื้อทรัพย์มือสอง (NPA) ที่ทีมพัฒนาส่งมอบแล้ว ฉันรับหน้าที่ตรวจว่าทำได้ครบตามที่บริษัทสั่งไว้หรือยัง แล้วสรุปให้ทีมพัฒนารู้ว่าต้องแก้อะไรก่อน',
    en:'A system for selling and leasing repossessed property (NPA) had been delivered. My job was to check whether it actually did what the company had ordered, and tell the developers what to fix first.'
  },
  summary:{
    th:'<b>สรุปสั้น ๆ:</b> ตรวจ 2 รอบ เทียบกับรายการสิ่งที่บริษัทขอไว้ 32 ข้อ ระหว่างรอบ 1 กับรอบ 2 ข้อที่ระบบ<b>ยังไม่มีเลย</b>ลดจาก 18 เหลือ 11 และมีข้อที่<b>ทำได้ครบแล้ว</b>เพิ่มจาก 0 เป็น 3 ระหว่างทางเจอปัญหา 11 เรื่อง รวมถึงจุดที่แสดงเลขบัตรประชาชนเต็มซึ่งผิด PDPA',
    en:'<b>In short:</b> two rounds of checks against the 32 things the company asked for. Between round 1 and round 2, items <b>missing entirely</b> fell from 18 to 11, and items <b>fully done</b> rose from 0 to 3. Along the way I found 11 issues, including full national ID numbers shown on screen, a PDPA problem.'
  },
  glossary:[
    {t:{th:'Requirement',en:'Requirement'},d:{th:'สิ่งที่บริษัทสั่งให้ระบบต้องทำได้ เช่น “คำนวณเงินดาวน์ได้” มีทั้งหมด 32 ข้อ',en:'Something the company asked the system to do, e.g. “calculate the down payment”. 32 in total.'}},
    {t:{th:'Gap',en:'Gap'},d:{th:'ข้อที่ระบบยังทำไม่ได้ หรือทำได้ไม่ครบตามที่สั่ง',en:'An item the system cannot do yet, or only partly does.'}},
    {t:{th:'Flow',en:'Flow'},d:{th:'ขั้นตอนงานตั้งแต่ต้นจนจบ เช่น ต่อรองราคา → อนุมัติ → ทำสัญญา มี 14 เส้นทาง',en:'A task from start to finish, e.g. negotiate → approve → sign. 14 in total.'}}
  ],
  numbers:[
    {v:'90+',th:'หน้าจอที่เข้าไปตรวจทีละหน้า',en:'screens checked one by one'},
    {v:'32',th:'ข้อที่บริษัทสั่งไว้ (Requirement)',en:'requirements checked'},
    {v:'11',th:'ปัญหาที่เจอและรายงาน',en:'issues found and reported'},
    {v:'76',th:'ภาพหลักฐานแนบรายงาน',en:'evidence screenshots'}
  ],
  steps:{
    th:[
      {h:'แตกความต้องการเป็นข้อ ๆ',d:'อ่านเอกสารที่บริษัทสั่ง แล้วแยกเป็น 32 ข้อที่ตรวจได้ และ 14 ขั้นตอนงานที่ต้องทำได้ครบทั้งเส้น'},
      {h:'ลองใช้ระบบจริงทุกหน้า',d:'เข้าไปทีละหน้า มากกว่า 90 หน้าจอ แบบดูอย่างเดียว ไม่แก้ข้อมูลจริง แล้วจดว่าข้อไหน มี / มีบางส่วน / ยังไม่มี'},
      {h:'หาว่าพังเพราะอะไร',d:'เมื่อหน้าไหนค้างหรือ error เปิดเครื่องมือของเบราว์เซอร์ดูว่าต้นเหตุอยู่ที่ส่วนไหนของระบบ ทีมพัฒนาจะได้ไม่ต้องเดา'},
      {h:'สรุปให้คนสองกลุ่ม',d:'ทีมพัฒนาได้ไฟล์ Excel ที่บอกว่าต้องแก้อะไร พร้อมภาพหลักฐาน 76 ภาพ ส่วนผู้บริหารได้สไลด์สรุปสั้น ๆ'},
      {h:'ตรวจซ้ำรอบ 2',d:'หลังทีมพัฒนาปรับระบบ ตรวจใหม่ด้วยเกณฑ์เดิม เพื่อวัดว่าดีขึ้นจริงแค่ไหน'}
    ],
    en:[
      {h:'Break the brief into checkable items',d:'Turned the company’s requirements into 32 checkable items and 14 end-to-end flows.'},
      {h:'Use every screen of the real system',d:'Went through 90+ screens read-only, without touching live data, marking each item as done, partial or missing.'},
      {h:'Find out why things break',d:'When a screen hung or errored, used the browser’s developer tools to find which part of the system failed, so developers did not have to guess.'},
      {h:'Report to two audiences',d:'Developers got an Excel tracker of what to fix with 76 evidence screenshots; executives got a short slide summary.'},
      {h:'Check again in round 2',d:'After the fixes, re-checked with the same criteria to measure the real improvement.'}
    ]
  },
  compare:{
    title:{th:'ผลรอบ 1 เทียบรอบ 2',en:'Round 1 vs round 2'},
    intro:{th:'นับจาก 32 ข้อที่บริษัทสั่งไว้ แถบยาวเต็มคือ 32 ข้อ',en:'Counted out of the 32 requirements; a full bar is 32.'},
    max:32,
    rows:[
      {label:{th:'ระบบยังไม่มีเลย',en:'Missing entirely'},hint:{th:'ยิ่งน้อยยิ่งดี',en:'lower is better'},before:18,after:11,verdict:{th:'ลดลง 7 ข้อ',en:'7 fewer'}},
      {label:{th:'มีแล้วบางส่วน',en:'Partly done'},hint:{th:'ข้อที่เคยไม่มี ขยับขึ้นมาอยู่ตรงนี้',en:'items that moved up from missing'},before:13,after:17,verdict:{th:'เพิ่มขึ้น 4 ข้อ',en:'4 more'}},
      {label:{th:'ทำได้ครบแล้ว',en:'Fully done'},hint:{th:'ยิ่งมากยิ่งดี',en:'higher is better'},before:0,after:3,verdict:{th:'เพิ่มขึ้น 3 ข้อ',en:'3 more'}},
      {label:{th:'ขั้นตอนงานที่ทำได้ครบทั้งเส้น',en:'Flows that work end to end'},hint:{th:'จาก 14 เส้นทาง · ยิ่งมากยิ่งดี',en:'out of 14 · higher is better'},before:3,after:4,max:14,verdict:{th:'เพิ่มขึ้น 1 เส้นทาง',en:'1 more'}}
    ]
  },
  findings:[
    {sev:'high',tag:{th:'ใช้งานไม่ได้',en:'Broken'},th:'หน้าสัญญาเช่าโหลดค้าง ไม่ขึ้นข้อมูล',en:'The lease contract page hangs and shows nothing',why:{th:'ต้นเหตุ: ระบบหลังบ้านตอบกลับผิดพลาด (HTTP 500)',en:'Cause: the backend returns an error (HTTP 500)'}},
    {sev:'high',tag:{th:'ใช้งานไม่ได้',en:'Broken'},th:'หน้ารายการสัญญาเช่าซื้อเปิดไม่ได้',en:'The hire-purchase contract list will not open',why:{th:'ต้นเหตุ: ระบบหลังบ้านตอบกลับผิดพลาด (HTTP 500)',en:'Cause: the backend returns an error (HTTP 500)'}},
    {sev:'high',tag:{th:'ข้อมูลส่วนบุคคล',en:'Personal data'},th:'หน้ารายการแสดงเลขบัตรประชาชนลูกค้าเต็ม 13 หลัก',en:'List pages show customers’ full national ID numbers',why:{th:'เสี่ยงผิด PDPA ควรแสดงแค่บางหลัก',en:'A PDPA risk; only part of the number should show'}},
    {sev:'mid',tag:{th:'ไม่ตรงที่สั่ง',en:'Not as ordered'},th:'ตัวเลือกเงินดาวน์เป็น 5 / 15 / 20% แต่ที่สั่งไว้คือ 0 / 5 / 10 / 25%',en:'Down payment options are 5/15/20% but the order said 0/5/10/25%'},
    {sev:'mid',tag:{th:'ตั้งค่าไม่ครบ',en:'Setup'},th:'คำนวณค่าคอมมิชชั่นตัวแทนไม่ได้',en:'Agent commission cannot be calculated',why:{th:'ต้นเหตุ: อัตราคอมมิชชั่นมีผลหลังวันโอนทรัพย์ จึงต้องตั้งค่าก่อนวันโอน',en:'Cause: the rate only applies after the transfer date, so it must be set beforehand'}},
    {sev:'ok',tag:{th:'แก้แล้ว',en:'Fixed'},th:'หน้าอัตราค่าเผื่อหนี้สงสัยจะสูญเปิดไม่ได้ในรอบ 1 ทีมพัฒนาแก้แล้วในรอบ 2',en:'The provision-rate page failed in round 1 and was fixed by round 2'}
  ],
  role:{
    th:['Tester / BA','วางเกณฑ์ตรวจ ตรวจทุกหน้าจอ และหาต้นเหตุปัญหา','เขียนรายงานให้ทั้งทีมพัฒนาและผู้บริหาร'],
    en:['Tester / BA','Set the checklist, tested every screen and traced root causes','Wrote reports for both developers and executives']
  },
  note:{
    th:'ภาพในหน้านี้วาดใหม่ด้วยข้อมูลตัวอย่าง ไม่ใช่ภาพจากระบบจริง เพื่อปกป้องข้อมูลลูกค้า และไม่ระบุชื่อบริษัท',
    en:'Screens here are redrawn with sample data, not captured from the live system, to protect customer data. The company is not named.'
  },
  imgs:[
    {src:'works/npa-rental/01-dashboard.jpg',th:'ระบบที่ตรวจ: แดชบอร์ดภาพรวมทรัพย์และงานต่อรอง (ข้อมูลตัวอย่าง)',en:'System under test: asset and negotiation dashboard (sample data)'},
    {src:'works/npa-rental/02-workflow.jpg',th:'ระบบที่ตรวจ: ขั้นตอนต่อรองและอนุมัติราคา 11 ขั้น (ข้อมูลตัวอย่าง)',en:'System under test: 11-step negotiation and approval (sample data)'},
    {src:'works/npa-rental/03-test-report.jpg',th:'สไลด์สรุปผลทดสอบที่ส่งให้ผู้บริหาร',en:'Test summary slide for executives'}
  ]
},
{
  id:'big-mountain',
  status:'mockup',
  year:'2026',
  type:{th:'UX / Mockup',en:'UX / Mockup'},
  name:{th:'ระบบสะสมแต้มรีไซเคิล — Big Mountain',en:'Recycle-to-Reward Points — Big Mountain'},
  tagline:{
    th:'ออกแบบระบบสะสมแต้มจากขวดและกระป๋อง สำหรับงานเทศกาลดนตรีกลางแจ้ง: สแกน QR ลงทะเบียน ส่งขวดที่ 10 จุด แลกของรางวัล และลุ้น Top 3',
    en:'A QR-based recycling reward system designed for an outdoor music festival: register, drop bottles at 10 points, redeem rewards, chase the Top 3.'
  },
  problem:{
    th:['งานมีผู้ร่วมหลายหมื่นคน ขยะขวดและกระป๋องจำนวนมาก','คูปองกระดาษหาย ปลอมได้ และวัดผลไม่ได้','แบรนด์ไม่ได้ข้อมูลผู้ร่วมกิจกรรม และไม่รู้ว่าช่องทางไหนดึงคนได้'],
    en:['Tens of thousands of attendees and a lot of bottle and can waste','Paper coupons get lost, can be faked and cannot be measured','The sponsor got no participant data and no channel attribution']
  },
  helps:{
    th:['ผู้ร่วมงานเห็นแต้มและอันดับทันที ไม่ต้องถือคูปอง','สต๊าฟบันทึกได้ใน 3 แตะ แก้ไขได้ภายใน 5 นาที และตรวจย้อนหลังได้','ผู้จัดเห็นคิวและสต๊อกของรางวัลแบบสด ปรับกติกาได้โดยไม่ต้องหยุดงาน','แบรนด์ได้ฐานข้อมูลที่ได้รับความยินยอม และรายชื่อผู้ชนะที่ตรวจสอบแล้ว'],
    en:['Attendees see points and rank instantly, with no paper coupons','Staff log a drop in 3 taps, can correct it within 5 minutes, and every change is audited','Organisers see queues and reward stock live and can adjust rules without stopping','The sponsor gets consented data and verified winners']
  },
  features:{
    th:['QR 2 ช่องทาง (เพจ / Walk-in) ติดตามแหล่งที่มาอัตโนมัติ','สะสมแต้ม 10 จุด 1 ชิ้น = 1 แต้ม ปิดรับรายวัน 23:00','ภารกิจ เหรียญตรา Happy Hour และ Leaderboard บนยอดเขา','จุดแลกของรางวัลส่วนกลางพร้อม Reward Tiers','หลังบ้าน 6 หน้า: ภาพรวม แหล่งที่มา ของรางวัล จุดและสต๊าฟ ผู้ใช้ ปิดงานและส่งออกผู้ชนะ'],
    en:['Two QR sources (page / walk-in) tracked automatically','10 drop points, 1 item = 1 point, daily lock at 23:00','Missions, badges, happy hour and a mountain-podium leaderboard','A central redemption booth with reward tiers','6 admin pages: overview, sources, rewards, points and staff, users, close-out and winner export']
  },
  numbers:[
    {v:'26',th:'หน้าจอ mockup',en:'mockup screens'},
    {v:'10',th:'จุดรับขวด',en:'drop points'},
    {v:'3',th:'บทบาทผู้ใช้',en:'user roles'},
    {v:'5',th:'โมดูลหลัก',en:'core modules'}
  ],
  role:{
    th:['แปล requirement ลูกค้าเป็น user journey 3 บทบาท และ 5 โมดูล','ออกแบบ UX/UI 26 หน้าจอ: ผู้เข้าร่วม 10 · สต๊าฟ 5 · Admin 6 · ภาพรวม/สื่อ 5','เพิ่ม gamification และกติกากันโกง','กำหนดชุดสี ฟอนต์ คอมโพเนนต์ และ data flow ให้ทีมพัฒนา'],
    en:['Turned the client brief into journeys for 3 roles and 5 modules','Designed 26 screens: 10 attendee, 5 staff, 6 admin, 5 overview and print','Added gamification and anti-cheat rules','Defined colours, type, components and data flow for the dev team']
  },
  note:{
    th:'งานออกแบบ (mockup) ยังไม่ได้พัฒนาเป็นระบบจริง ตัวเลข ชื่อ และเบอร์โทรในภาพเป็นข้อมูลตัวอย่างทั้งหมด',
    en:'A design mockup, not yet built. All numbers, names and phone numbers in the screens are sample data.'
  },
  imgs:[
    {src:'works/big-mountain/01-overview.jpg',th:'ภาพรวม: ป๊อปอัปแคมเปญ การ์ดประจำตัว ได้รับแต้ม Leaderboard',en:'Overview: campaign popup, ID card, points added, leaderboard'},
    {src:'works/big-mountain/02-register.jpg',th:'ลงทะเบียนไม่ถึง 1 นาที แล้วได้การ์ดประจำตัว',en:'Register in under a minute and get an ID card'},
    {src:'works/big-mountain/03-gamification.jpg',th:'ภารกิจ เหรียญตรา แลกของรางวัล และ Leaderboard',en:'Missions, badges, rewards and leaderboard'},
    {src:'works/big-mountain/04-staff.jpg',th:'ฝั่งสต๊าฟและจุดแลกของรางวัล',en:'Staff and redemption booth screens'},
    {src:'works/big-mountain/05-admin.jpg',th:'หลังบ้าน: ภาพรวมระบบ (ข้อมูลตัวอย่าง)',en:'Admin overview (sample data)'}
  ]
},
{
  id:'eco-tree',
  status:'mockup',
  year:'2026',
  type:{th:'UX / Mockup',en:'UX / Mockup'},
  name:{th:'ระบบต้นไม้ดิจิทัลรักษ์โลก',en:'Digital Eco-Friendly Tree'},
  tagline:{
    th:'กิจกรรมวันสิ่งแวดล้อมโลกแบบไร้กระดาษ: สแกน QR บนจอ TV อ่านโบรชัวร์ ส่งข้อความ แล้วข้อความกลายเป็นใบไม้ที่บินขึ้นไปบนต้นไม้ซึ่งโตขึ้นตามจำนวนข้อความ',
    en:'A paperless World Environment Day activity: scan the QR on the TV, read the brochure, send a message, and watch it fly up as a leaf on a tree that grows with every message.'
  },
  problem:{
    th:['กิจกรรมงานสิ่งแวดล้อมยังใช้โบรชัวร์และกระดาษเขียนข้อความ','ผู้ร่วมงานไม่เห็นว่าการมีส่วนร่วมของตัวเองไปรวมกับคนอื่นอย่างไร'],
    en:['Environment events still relied on printed brochures and paper notes','Visitors could not see their contribution add up with everyone else’s']
  },
  helps:{
    th:['ลดกระดาษ: โบรชัวร์และการเขียนข้อความย้ายไปอยู่บนมือถือ','ผู้ร่วมงานเห็นข้อความของตัวเองขึ้นบนจอทันที เกิดการมีส่วนร่วม','ผู้จัดตั้งค่าชื่องาน โบรชัวร์ QR ธีม และระดับการเติบโตได้เอง'],
    en:['Less paper: the brochure and message writing move to the phone','Visitors see their message appear on screen at once','Organisers set the event name, brochure, QR, theme and growth levels themselves']
  },
  features:{
    th:['จอ TV ธีมกลางวันและกลางคืน','มือถือ 3 ขั้น: โบรชัวร์ → กรอกชื่อและข้อความ → ส่งใบไม้ขึ้นต้นไม้','ต้นไม้โต 5 ระดับ: ดิน 0 · ต้นอ่อน 2 · ต้นกล้า 10 · ต้นกำลังโต 50 · ต้นเต็มต้น 100 ใบ','หลังบ้าน: ชื่องาน โบรชัวร์ QR ธีม ระดับการเติบโต ส่งออก CSV และรีเซ็ต','คู่มือแอดมินภาษาไทย'],
    en:['TV screen in day and night themes','Three phone steps: brochure, name and message, send the leaf','Five growth stages: soil 0, sprout 2, seedling 10, growing 50, full tree 100 leaves','Admin: event name, brochure, QR, theme, growth levels, CSV export, reset','Thai admin manual']
  },
  note:{
    th:'งานออกแบบ (mockup) ยังไม่ได้ทำระบบหลังบ้านจริง ข้อความและตัวเลขในภาพเป็นข้อมูลตัวอย่าง',
    en:'A design mockup; the backend is not built. Messages and numbers on screen are sample data.'
  },
  imgs:[
    {src:'works/eco-tree/01-tv-day.jpg',th:'จอ TV ธีมกลางวัน: ใบไม้คือข้อความจากผู้ร่วมงาน',en:'TV screen, day theme: each leaf is a visitor message'},
    {src:'works/eco-tree/02-tv-night.jpg',th:'จอ TV ธีมกลางคืน',en:'TV screen, night theme'},
    {src:'works/eco-tree/03-mobile-brochure.jpg',fit:'contain',th:'มือถือ 1/3: โบรชัวร์งาน',en:'Phone 1/3: event brochure'},
    {src:'works/eco-tree/04-mobile-form.jpg',fit:'contain',th:'มือถือ 2/3: กรอกชื่อและข้อความ',en:'Phone 2/3: name and message'},
    {src:'works/eco-tree/05-growth.jpg',th:'ต้นไม้โต 5 ระดับตามจำนวนข้อความ',en:'Five growth stages by message count'},
    {src:'works/eco-tree/06-admin.jpg',th:'หลังบ้าน: ตั้งค่าแคมเปญ',en:'Admin: campaign settings'}
  ]
},
{
  id:'metro-medical',
  status:'live',
  year:'2026',
  type:{th:'Web App',en:'Web App'},
  name:{th:'Metro Medical Stock — ระบบคลังเครื่องมือแพทย์',en:'Metro Medical Stock — Medical Device Inventory'},
  tagline:{
    th:'ระบบคลังเครื่องมือแพทย์ สแกนบาร์โค้ด ติดตาม Lot และวันหมดอายุ ตั้งแต่รับเข้าจนจ่ายออก',
    en:'A barcode, lot and expiry inventory system for a medical device distributor, from receiving to issue.'
  },
  client:{th:'บริษัท เมโทร เมดิคอล จำกัด',en:'Metro Medical Co., Ltd.'},
  problem:{
    th:['สต็อกอยู่ในไฟล์ Excel อัปเดตด้วยมือ ข้อมูลไม่เป็นปัจจุบัน','ไม่เห็นว่าบนชั้นมี Lot ไหน และหมดอายุเมื่อไร','เสี่ยงจ่ายเครื่องมือที่ใกล้หมดอายุหรือหมดอายุแล้วให้โรงพยาบาล','การนับสต็อกและทำรายงานใช้เวลาหลายชั่วโมง'],
    en:['Stock lived in a spreadsheet, updated by hand and rarely current','No view of which lot sits on the shelf or when it expires','Risk of shipping a short-dated or expired device to a hospital','Counts, stock cards and reports took hours of manual work']
  },
  helps:{
    th:['ลดความเสี่ยงจ่ายของหมดอายุ ระบบเลือก Lot ที่หมดอายุก่อนให้อัตโนมัติ (FEFO) และไม่ยอมให้จ่าย Lot ที่หมดอายุแล้ว','ฝ่ายขายและผู้บริหารเห็นยอดคงเหลือแยกตาม Lot แบบเรียลไทม์','สแกนบาร์โค้ดแทนการพิมพ์ ทำงานเร็วขึ้นและผิดพลาดน้อยลง','ทุกการเคลื่อนไหวมีเอกสาร ผู้ทำ และเวลา ตรวจสอบย้อนหลังได้ และออกทะเบียนคุมตามแบบ อย. ได้'],
    en:['FEFO picks the earliest-expiring lot automatically and expired lots are blocked from issue','Sales and management see live stock per lot without asking the warehouse','Scanning replaces typing codes, lots and dates, so fewer errors','Every movement is logged with document, user and time, ready for Thai FDA stock cards']
  },
  features:{
    th:['สแกนได้ 3 ช่องทาง: เครื่องยิง USB/PDA กล้องมือถือ และคีย์บอร์ด อ่าน Lot และวันหมดอายุจาก GS1','เอกสาร 6 ประเภท: รับเข้า จ่ายออก ปรับยอด โอน ทำลาย ตรวจนับ','สิทธิ์ผู้ใช้ 5 ระดับ พร้อมขั้นอนุมัติรายการยกเว้น','พิมพ์ฉลาก GS1-128, DataMatrix และป้ายตำแหน่งชั้นวาง','Stock card ตามแบบ อย. ส่งออก Excel แจ้งเตือนรายวันทางอีเมลและ LINE'],
    en:['Three ways to scan: USB scanner or PDA, phone camera, keyboard; reads GS1 lot and expiry','Six document types: receive, issue, adjust, transfer, dispose, stock count','Five user roles with approval for exceptions','GS1-128 and DataMatrix labels plus shelf-location tags','Thai FDA stock card, Excel export, daily email and LINE alerts']
  },
  numbers:[
    {v:'21',th:'รายการสินค้าจริง นำเข้าจาก Excel',en:'real products imported from Excel'},
    {v:'11,904',th:'หน่วย ยอดยกมาตั้งแต่วันเปิดใช้',en:'units migrated as opening stock'},
    {v:'6',th:'ประเภทเอกสาร มีเลขที่และตรวจสอบได้',en:'document types, numbered and audited'},
    {v:'5',th:'ระดับสิทธิ์ผู้ใช้',en:'user roles with approval rules'}
  ],
  tech:['Supabase (PostgreSQL + RLS)','Edge Functions','pg_cron','Netlify','GitHub','Resend','LINE Messaging API','GS1 Barcode'],
  role:{
    th:['เก็บความต้องการจากงานคลังและฝ่ายขาย','ออกแบบขั้นตอนงานและหน้าจอ','ตั้งค่า GitHub, Supabase, Netlify และนำขึ้นระบบจริง','ทดสอบ จัดทำคู่มือ และปรับตามผู้ใช้'],
    en:['Gathered needs from the warehouse and sales teams','Designed the workflows and screens','Set up and deployed on GitHub, Supabase and Netlify','Tested, wrote the user manual, iterated with users']
  },
  imgs:[
    {src:'works/metro-medical/hero.png',fit:'contain',th:'แดชบอร์ดคลังสินค้า บนคอมพิวเตอร์และมือถือ',en:'Warehouse dashboard on desktop and mobile'},
    {src:'works/metro-medical/phones.png',fit:'contain',th:'หน้าจอบนมือถือ สำหรับสแกนรับเข้าและจ่ายออกหน้างาน',en:'Mobile screens for scanning on the warehouse floor'}
  ]
},
{
  id:'qsmart-picu',
  status:'pilot',
  year:'2026',
  type:{th:'Web App',en:'Web App'},
  name:{th:'Q-Smart 3P PICU — ระบบประเมินความเสี่ยงขณะรับส่งเวร',en:'Q-Smart 3P PICU — Shift-Handover Risk Check'},
  tagline:{
    th:'ย้ายแบบตรวจสอบความเสี่ยงทางการพยาบาลขณะรับส่งเวรของหอผู้ป่วยวิกฤตเด็ก จากกระดาษมาเป็นดิจิทัล ใช้ได้ทั้งมือถือข้างเตียงและคอมที่เคาน์เตอร์',
    en:'A digital risk-check for nursing shift handover in the Pediatric ICU, used on a phone at the bedside or a desktop at the nurses’ station.'
  },
  problem:{
    th:['ต้องเขียน 36 ข้อใน 9 Goal ใหม่ทุกเวร แม้ข้อมูลไม่เปลี่ยน','วันหมดอายุของอุปกรณ์ (circuit, filter, suction, A-line ฯลฯ) ต้องจำเอง เพราะหมดไม่พร้อมกัน','หัวหน้าหอต้องนับมือเพื่อดูว่าเตียงไหนยังประเมินไม่ครบ'],
    en:['36 items across 9 goals rewritten every shift, even when nothing changed','Each device expires on its own schedule, tracked by memory','The head nurse counted by hand to see which beds were incomplete']
  },
  helps:{
    th:['พยาบาลไม่ต้องเขียนข้อมูลเดิมซ้ำทุกเวร','อุปกรณ์ใกล้หมดหรือหมดอายุมีการแจ้งเตือน ไม่หลุดโดยไม่มีใครรู้','หัวหน้าหอติดตามความครบถ้วนได้ทุกเวร'],
    en:['Nurses stop rewriting unchanged data','Expiring and expired devices are flagged, not missed','Completeness is tracked every shift']
  },
  features:{
    th:['ประเมินครบ 9 Goal · 36 ข้อ (ผ่าน / ไม่ผ่าน / N/A) ทำคนเดียวหรือแบ่ง 2 คนเป็น Part 1 และ Part 2 พร้อมกันได้','ลงข้อมูลตั้งต้นครั้งเดียวตอนรับผู้ป่วย แล้วใช้ต่อได้ทุกเวร','ติดตามอุปกรณ์รายเตียง เปลี่ยนวัน Exp เปลี่ยนอุปกรณ์ ถอดออก พร้อมประวัติ','Dashboard KPI: % ประเมินครบ ข้อไม่ผ่าน อุปกรณ์ใกล้หมด ดูย้อนหลัง 7 / 30 วัน และ Export เปิดใน Excel ได้ ภาษาไทยไม่เพี้ยน','สิทธิ์ผู้ใช้ 3 ระดับ: Admin, หัวหน้าหอ, พยาบาล'],
    en:['All 9 goals and 36 items (pass / fail / N/A), by one nurse or split into two parts','Baseline entered once at admission and carried forward every shift','Per-bed device tracking: change expiry, replace or remove, with history','KPI dashboard with 7/30-day views and Excel export with Thai intact','Three user roles: admin, head nurse, nurse']
  },
  numbers:[
    {v:'9',th:'Goal ความปลอดภัย',en:'safety goals'},
    {v:'36',th:'ข้อประเมินต่อเวร',en:'check items per shift'},
    {v:'3',th:'ระดับสิทธิ์ผู้ใช้',en:'user roles'},
    {v:'2',th:'หน้าจอ: มือถือ และคอมพิวเตอร์',en:'layouts: phone and desktop'}
  ],
  tech:['Vercel','Preact + htm','Supabase (PostgreSQL + Auth)','Row Level Security','GitHub'],
  note:{th:'สถานะ: ต้นแบบ รอขออนุมัติจาก IT และ PDPA ก่อนใช้ข้อมูลผู้ป่วยจริง ข้อมูลในภาพเป็นข้อมูลทดสอบ',en:'Status: prototype awaiting IT and PDPA approval before real patient data. Screens show test data.'},
  imgs:[
    {src:'works/qsmart-picu/01-home-desktop.jpg',th:'หน้าหลักหัวหน้าหอ: สถานะรายเตียงทั้งหอ',en:'Head-nurse home: status of every bed'},
    {src:'works/qsmart-picu/02-kpi-desktop.jpg',th:'Dashboard KPI: % ผ่านราย Goal และตารางเตียง × เวร',en:'KPI dashboard: pass rate by goal and bed-by-shift grid'},
    {src:'works/qsmart-picu/03-assess-mobile.jpg',fit:'contain',th:'ประเมินบนมือถือ แบ่ง 2 คน (Part 1 / Part 2)',en:'Mobile assessment split between two nurses'},
    {src:'works/qsmart-picu/04-devices-mobile.jpg',fit:'contain',th:'อุปกรณ์รายเตียง พร้อมวันหมดอายุ',en:'Per-bed devices with expiry dates'},
    {src:'works/qsmart-picu/05-kpi-mobile.jpg',fit:'contain',th:'รายงาน KPI บนมือถือ',en:'KPI report on mobile'}
  ]
},
{
  id:'branch-task',
  status:'wip',
  teaser:true, // แสดงแค่ชื่อ + ภาพเบลอ · ข้อมูลเต็มอยู่ใน portfolio-private/
  year:'2026',
  type:{th:"UX / Mockup",en:"UX / Mockup"},
  name:{th:"ระบบแท็กงานสาขา",en:"Branch Task Tagging System"},
  tagline:{th:'',en:''},
  imgs:[{src:'works/wip/branch-task.jpg',th:'',en:''}]
}
];
