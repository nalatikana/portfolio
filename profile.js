/* =====================================================================
   ข้อมูลโปรไฟล์ที่เก็บไว้ในเว็บเอง — ใช้แทนค่าใน Google Sheet
   - content: แทนค่าแต่ละ key ในแท็บ content (heroTag, heroDesc, skills, nowFocus)
     ย่อหน้าใน heroDesc คั่นด้วยบรรทัดว่าง
     nowFocus: 1 บรรทัด = 1 การ์ด  รูปแบบ  หัวข้อ|รายละเอียด|ป้าย
   - experience: ตำแหน่งที่เพิ่มไว้บนสุดของประวัติการทำงาน
   - expOverride: แก้บางช่องของตำแหน่งที่มาจาก Sheet (จับคู่ด้วยชื่อบริษัท)
   ===================================================================== */
window.LOCAL_PROFILE = {
  content:{
    heroTag:{
      th:'Project Manager & Business Analyst | Process Improvement | System Design',
      en:'Project Manager & Business Analyst | Process Improvement | System Design'
    },
    // แถบสีน้ำเงิน: หัวข้อ|ก่อน|หลัง|หน่วย|คำอธิบาย (เจ้าของให้ตัวเลข 8 → 2 ชม.)
    statsFeature:{
      th:'ระบบที่ทำงานแทนคน|8|2|ชม.|งานที่เคยต้องใช้คนทำวันละ 8 ชั่วโมง เหลือเพียง 2 ชั่วโมง เพราะระบบทำส่วนที่ซ้ำ ๆ ให้ คนจึงมีเวลาไปโฟกัสงานที่ต้องใช้การตัดสินใจจริง',
      en:'Systems that do the work|8|2|hrs|Work that took a person 8 hours a day now takes 2. The system handles the repetitive part, so people can focus on the decisions that matter.'
    },
    heroDesc:{
      th:'ชอบทำงานตรงกลางระหว่างฝั่งธุรกิจกับทีมเทคโนโลยี ฟังให้รู้ว่าปัญหาจริงคืออะไร แล้วเปลี่ยนให้เป็นระบบที่คนใช้งานได้จริง\n\nเรียนจบสายบัญชี แล้วเริ่มงานแรกเป็นผู้ตรวจนับสต็อก ต่อด้วย Internal Audit ที่ทำให้เห็นว่ากระบวนการพังตรงไหน จากนั้นได้ดูแลลูกค้าควบคู่กับงานตรวจสอบ ขยับมาคุมงานขายและปฏิบัติการ จนวันนี้ได้ทำ Project Manager และ Business Analyst เต็มตัว ทุกขั้นที่ผ่านมาทำให้มองงานได้ทั้งมุมตัวเลข ความเสี่ยง ผู้ใช้ และกระบวนการ\n\nสิ่งที่ตั้งใจเสมอคือ ใช้ข้อมูลและเทคโนโลยีทำให้งานง่ายขึ้น เร็วขึ้น และพาองค์กรเปลี่ยนไปทีละขั้นอย่างมีระบบ',
      en:'I like working in the space between business teams and technology: finding the real problem, then turning it into a system people actually use.\n\nI graduated in accounting and started as a stock auditor, then moved into internal audit, where I learned to see where processes break. From there I took on customer service alongside audit work, then led sales and operations, and today I work full-time as a project manager and business analyst. Each step taught me to read work through numbers, risk, users and process.\n\nWhat I always aim for: using data and technology to make work simpler and faster, and to move change forward step by step.'
    },
    // เส้นทางอาชีพใต้คำแนะนำตัว: ชื่อ|ปี คั่นด้วย >
    heroPath:{
      th:'จบบัญชี > Stock Audit|2023 > Internal Audit|2023 > CS & Audit|2024 > Sales & Ops|2025 > PM & BA|2026',
      en:'Accounting grad > Stock Audit|2023 > Internal Audit|2023 > CS & Audit|2024 > Sales & Ops|2025 > PM & BA|2026'
    },
    skills:{
      th:'Project Management,Business Analysis,Business Process Improvement,Requirement Gathering & Analysis,System Design & Workflow Design,UI/UX Mockup & Prototyping,Data Analysis,Stakeholder Management,Developer Team Coordination,User Acceptance Testing (UAT),Digital Transformation,IT Consulting',
      en:'Project Management,Business Analysis,Business Process Improvement,Requirement Gathering & Analysis,System Design & Workflow Design,UI/UX Mockup & Prototyping,Data Analysis,Stakeholder Management,Developer Team Coordination,User Acceptance Testing (UAT),Digital Transformation,IT Consulting'
    },
    nowFocus:{
      th:[
        'บริหารโครงการ|วางแผนการดำเนินงาน ติดตามความคืบหน้า และดูแลทีม Developer ให้ทำงานสอดคล้องกับความต้องการของลูกค้า|Project Management',
        'วิเคราะห์ความต้องการ|รวบรวมและวิเคราะห์ Business Requirements เพื่อนำมาออกแบบระบบให้ตอบโจทย์การใช้งาน|Business Analysis',
        'ออกแบบกระบวนการทำงาน|วิเคราะห์และออกแบบ Business Process & Workflow เพื่อเพิ่มประสิทธิภาพและลดความซับซ้อน|Process & Workflow',
        'Mockup และ Prototype|ออกแบบหน้าจอตัวอย่างเพื่อสื่อสารแนวทางการพัฒนา และพัฒนาระบบสนับสนุนการทำงาน|UI/UX',
        'ประสานงานและนำเสนอ|เชื่อมลูกค้า ผู้ใช้งาน ทีม Developer และทีม IT ดำเนินการประชุม นำเสนอแนวทาง และเสนอแนะการปรับปรุงระบบ|Stakeholder',
        'ทดสอบและปรับปรุงต่อเนื่อง|ทำ UAT ร่วมกับทีม IT และผู้ใช้งาน รวบรวม Feedback และวิเคราะห์ข้อมูลสรุปภาพรวมเพื่อสนับสนุนการตัดสินใจ|UAT & Data'
      ].join('\n'),
      en:[
        'Project management|Plan the work, track progress and keep the developer team aligned with what the client needs|Project Management',
        'Requirements analysis|Gather and analyse business requirements and turn them into a system design that fits real use|Business Analysis',
        'Process design|Analyse and design business processes and workflows to raise efficiency and cut complexity|Process & Workflow',
        'Mockups and prototypes|Design screen mockups to communicate the direction of development, and build support tools|UI/UX',
        'Coordination and presenting|Connect clients, users, developers and IT; run meetings, present approaches and recommend improvements|Stakeholder',
        'Testing and continuous improvement|Run UAT with IT and users, collect feedback and analyse data into summaries that support decisions|UAT & Data'
      ].join('\n')
    }
  },
  experience:[
    {
      Year:'JUN 2026 - NOW',
      Company:'Cube Analytics Consulting',
      Role:'Project Manager & Business Analyst (PM & BA)',
      Desc_TH:[
        'บริหารจัดการโครงการพัฒนาระบบ วางแผนการดำเนินงาน และติดตามความคืบหน้าของโครงการ',
        'ประสานงานระหว่างลูกค้า ผู้ใช้งาน ทีมพัฒนาระบบ (Developer) และทีม IT',
        'รวบรวมและวิเคราะห์ความต้องการทางธุรกิจ (Business Requirements) เพื่อนำมาออกแบบระบบให้ตอบโจทย์การใช้งาน',
        'วิเคราะห์และออกแบบกระบวนการทำงาน (Business Process & Workflow) เพื่อเพิ่มประสิทธิภาพและลดความซับซ้อนในการดำเนินงาน',
        'ออกแบบ Mockup และ Prototype เพื่อสื่อสารแนวทางการพัฒนาระบบ',
        'ออกแบบและพัฒนาระบบสนับสนุนการทำงาน เพื่อปรับปรุงกระบวนการทำงานให้มีประสิทธิภาพมากขึ้น',
        'วิเคราะห์ข้อมูลและสรุปภาพรวมการดำเนินงาน เพื่อสนับสนุนการตัดสินใจทางธุรกิจ',
        'ดูแลและประสานงานทีม Developer ให้ดำเนินงานสอดคล้องกับความต้องการของลูกค้า',
        'ดำเนินการประชุม นำเสนอแนวทางการพัฒนา และเสนอแนะการปรับปรุงระบบ',
        'ทดสอบระบบร่วมกับทีม IT และผู้ใช้งาน (User Acceptance Testing / UAT) เพื่อให้ระบบสอดคล้องกับความต้องการทางธุรกิจ',
        'รวบรวม Feedback จากผู้ใช้งาน เพื่อนำมาวิเคราะห์และปรับปรุงระบบอย่างต่อเนื่อง'
      ].map(x=>'- '+x).join('\n'),
      Desc_EN:[
        'Manage system development projects: plan the work and track progress',
        'Coordinate between clients, users, the developer team and IT',
        'Gather and analyse business requirements to design systems that fit real use',
        'Analyse and design business processes and workflows to raise efficiency and reduce complexity',
        'Design mockups and prototypes to communicate the direction of development',
        'Design and build support systems that make day-to-day work more efficient',
        'Analyse data and summarise operations to support business decisions',
        'Lead and coordinate the developer team so delivery matches client needs',
        'Run meetings, present development approaches and recommend system improvements',
        'Run user acceptance testing (UAT) with IT and users so the system meets business needs',
        'Collect user feedback and use it to keep improving the system'
      ].map(x=>'- '+x).join('\n')
    }
  ],
  expOverride:{
    // ย้ายมาตำแหน่งใหม่ มิ.ย. 2026 — ทำที่นี่ถึง พ.ค. 2026 (เจ้าของยืนยันแล้ว)
    'Giggatun Co., Ltd.':{Year:'OCT 2025 - MAY 2026'}
  }
};
