# Naltikan Portfolio — คู่มือ Deploy (GitHub Pages + Apps Script)

สถาปัตยกรรม: **GitHub Pages** โฮสต์หน้าเว็บ (index.html) → ดึงข้อมูลจาก **Apps Script API** → อ่าน/เขียน **Google Sheet "Resume Nalatikan"**

ข้อดี: หน้าเว็บโหลดเร็ว มี URL สวย (github.io) แก้ข้อมูลผ่านโหมด Admin บนเว็บได้เลย ข้อมูลทั้งหมดยังอยู่ที่ Google Sheet ที่เดียว และเว็บเวอร์ชัน Apps Script เดิมก็ยังใช้ได้พร้อมกัน

---

## ขั้นที่ 1 — อัปเดต Apps Script (ทำครั้งเดียว)

1. เปิด [script.google.com](https://script.google.com) → โปรเจกต์ **Resume**
2. เปิดไฟล์ **Code.gs** → ลบของเดิมทั้งหมด → วางเนื้อหาจากไฟล์ `AppsScript-Code.gs`
3. เปิดไฟล์ **Index.html** → ลบของเดิมทั้งหมด → วางเนื้อหาจากไฟล์ `AppsScript-Index.html`
4. กดบันทึก (Ctrl+S)
5. **การทำให้ใช้งานได้ (Deploy)** → **จัดการการทำให้ใช้งานได้** → กดไอคอนดินสอ ✏️
   - เวอร์ชัน: เลือก **เวอร์ชันใหม่**
   - ผู้ที่มีสิทธิ์เข้าถึง: **ทุกคน (Anyone)** ← สำคัญมาก ไม่งั้น GitHub ดึงข้อมูลไม่ได้
   - กด **ทำให้ใช้งานได้**
6. คัดลอก **URL /exec** เก็บไว้ (ถ้าแก้ deployment เดิม URL จะเหมือนเดิม)

ทดสอบ: เปิด `<URL>/exec?api=data` ในเบราว์เซอร์ — ถ้าเห็นข้อความ JSON ยาว ๆ แปลว่า API ทำงานแล้ว ✓

## ขั้นที่ 2 — ตั้งค่า URL ในหน้าเว็บ

เปิดไฟล์ `index.html` ในโฟลเดอร์นี้ หาบรรทัด (อยู่ช่วงต้นของ `<script>`):

```js
const API_URL='https://script.google.com/macros/s/AKfycbweKZz.../exec';
```

ใส่ URL /exec ของคุณ (ค่าปัจจุบันคือ URL ของ deployment "Demo4" ที่ใช้อยู่ — ถ้าใช้ deployment เดิมไม่ต้องแก้อะไร)

## ขั้นที่ 3 — Deploy ขึ้น GitHub Pages

1. เข้า [github.com](https://github.com) → **New repository**
   - ตั้งชื่อ เช่น `portfolio` (หรือ `<username>.github.io` จะได้ URL สั้นสุด)
   - เลือก **Public** → Create
2. กด **uploading an existing file** → ลากไฟล์ `index.html` เข้าไป → **Commit changes**
3. ไปที่ **Settings → Pages**
   - Source: **Deploy from a branch**
   - Branch: **main** / โฟลเดอร์ **/ (root)** → **Save**
4. รอ 1-2 นาที เว็บจะขึ้นที่ `https://<username>.github.io/portfolio/`

## การใช้งานหลัง Deploy

- **เพิ่ม/แก้ผลงาน:** เปิดเว็บ → กด 🔒 มุมขวาบน → ใส่ PIN (เริ่มต้น `1234`) → ใช้ปุ่ม ✏️ / ＋ ได้เลย ข้อมูลบันทึกกลับลง Google Sheet อัตโนมัติ
- หรือแก้ใน Google Sheet ตรง ๆ ก็ได้เหมือนเดิม — รีเฟรชเว็บก็อัปเดต
- **เปลี่ยน PIN ทันทีหลัง deploy** (เมนู Admin → เปลี่ยน PIN)
- ใส่หลายรูปต่อผลงาน: คอลัมน์ ImageURLs คั่นแต่ละลิงก์ด้วยเว้นวรรคหรือขึ้นบรรทัดใหม่
- คำที่แก้ได้ผ่าน Admin → "แก้ไขเนื้อหาหลัก": `heroTitle`, `heroDesc`, `heroTag`, `skills` (คั่นด้วย ,), `stats` (รูปแบบ `3+|Years,24h|SLA,100%|Audit`), `profileImage`, `contactEmail`, `contactLine`, `contactPhone`

## แก้ปัญหาที่พบบ่อย

| อาการ | สาเหตุ / วิธีแก้ |
|---|---|
| ค้างที่ LOADING | API_URL ผิด หรือ deployment ไม่ได้ตั้งเป็น "ทุกคน" |
| ?api=data ขึ้นหน้า login Google | สิทธิ์เข้าถึงยังไม่ใช่ Anyone — deploy เวอร์ชันใหม่อีกรอบ |
| แก้ข้อมูลแล้วเว็บไม่เปลี่ยน | กด Refresh (เว็บ cache ข้อมูลเก่าไว้เพื่อความไว จะอัปเดตเองเมื่อโหลดเสร็จ) |
| รูปไม่ขึ้น | ลิงก์ Google Drive แบบ uc?export มักโดนบล็อก — แนะนำอัปโหลดที่ postimg.cc แล้วใช้ Direct link |
