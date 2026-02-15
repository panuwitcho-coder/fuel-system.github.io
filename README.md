# 🚗 ระบบบริหารจัดการบัตรเติมน้ำมันรถราชการ

## สถาบันเทคโนโลยีจิตรลดา - งานระบบกายภาพและโสตทัศนูปกรณ์

---

## 📌 ภาพรวมโปรเจค

ระบบบริหารจัดการบัตรเติมน้ำมันรถราชการแบบครบวงจร สำหรับจัดการข้อมูลการเติมน้ำมัน 4 คัน ได้แก่:
- **1นฌ4360** - ศูนย์เรียนรู้เกษตรนวัต
- **1นฌ4361** - อาคาร 615
- **1นฌ4362** - อาคาร 615  
- **1นฌ4363** - อาคาร 615

### ✨ ฟีเจอร์หลัก

- 📊 **Dashboard** - สถิติและภาพรวมการใช้งานแบบ Real-time
- 🚗 **การจัดการรถ** - ดูงบประมาณและสถานะแต่ละคัน
- 📝 **บันทึกการเติมน้ำมัน** - เพิ่ม แก้ไข ลบ และค้นหาบันทึก
- 📈 **รายงาน** - สร้างรายงานรายเดือนพร้อมสถิติ
- ☁️ **Google Sheets Integration** - เชื่อมต่อกับ Google Sheets เพื่อเก็บข้อมูลบน Cloud
- 📱 **Google Form** - กรอกข้อมูลผ่าน Form ง่ายๆ บนมือถือ
- 🔐 **ระบบ Login** - แยกสิทธิ์ตามบทบาทผู้ใช้
- 📥 **Export** - Export ข้อมูลเป็น CSV

---

## 🎯 โครงสร้างไฟล์

```
fuel-card-system/
│
├── fuel-card-system.html      # Web Application หลัก
├── google-apps-script.js      # Google Apps Script สำหรับ API
├── USER-MANUAL.md             # คู่มือการใช้งานฉบับสมบูรณ์
└── README.md                  # ไฟล์นี้
```

---

## 🚀 Quick Start

### ขั้นตอนที่ 1: ติดตั้ง Web Application

```bash
# วิธีที่ 1: ใช้งานแบบออฟไลน์
1. ดับเบิลคลิกไฟล์ fuel-card-system.html
2. ระบบจะเปิดใน Browser

# วิธีที่ 2: Deploy บนเซิร์ฟเวอร์
1. อัปโหลดไฟล์ไปยัง Web Hosting
2. เข้าถึงผ่าน URL
```

### ขั้นตอนที่ 2: Login

**บัญชีทดสอบ:**
```
Username: superadmin
Password: admin123
```

### ขั้นตอนที่ 3: เชื่อมต่อ Google Sheets (Optional)

1. สร้าง Google Sheet ใหม่
2. ติดตั้ง Apps Script (คัดลอกจากไฟล์ `google-apps-script.js`)
3. Deploy เป็น Web App
4. คัดลอก URL ไปใส่ในตั้งค่าระบบ

**อ่านรายละเอียดเพิ่มเติม:** [USER-MANUAL.md](USER-MANUAL.md)

---

## 📋 รายละเอียดระบบ

### ข้อมูลหน่วยงาน

**ชื่อหน่วยงาน:** งานระบบกายภาพและโสตทัศนูปกรณ์

**รายการงาน/ส่วนงาน:**
- คณะบริหารธุรกิจ
- คณะเทคโนโลยีอุตสาหกรรม
- คณะเทคโนโลยีดิจิทัล
- สำนักวิชาเกษตรนวัต
- โรงเรียนจิตรลดาวิชาชีพ
- สำนักวิชาศึกษาทั่วไป
- และอื่นๆ อีก 18 งาน/ส่วนงาน

**ทะเบียนรถ:**
- 1นฌ4360 (งบประมาณ 15,000 บาท/เดือน)
- 1นฌ4361 (งบประมาณ 15,000 บาท/เดือน)
- 1นฌ4362 (งบประมาณ 15,000 บาท/เดือน)
- 1นฌ4363 (งบประมาณ 15,000 บาท/เดือน)

**พนักงานขับรถ:**
- นายธนพล พรหมมีศรี (รหัส 57044)
- นายอนุสรณ์ อมราพิทักษ์ (รหัส 57045)
- นายภูวนัย ผลสง่า (รหัส 65004)
- นายกิตชุฒิพงษ์ โคตะมะ (รหัส 65008)
- นายสุวิทย์ ทองมา

### บทบาทผู้ใช้

| บทบาท | สิทธิ์การใช้งาน |
|--------|----------------|
| **พนักงานขับรถ** | ดูข้อมูล, เพิ่มบันทึก |
| **หัวหน้างาน** | ดูข้อมูล, อนุมัติ, รายงาน |
| **นักบริหารงานทั่วไป** | ดูข้อมูล, จัดการบันทึก, รายงาน |
| **ผู้ดูแลระบบ** | สิทธิ์เต็ม, ตั้งค่า, ลบข้อมูล |
| **เจ้าหน้าที่สถาบัน** | ดูข้อมูล, รายงาน |

---

## 🛠️ เทคโนโลยีที่ใช้

### Frontend
- **HTML5** - โครงสร้างหน้าเว็บ
- **CSS3** - การออกแบบและ Animation
- **Vanilla JavaScript** - Logic และการทำงาน
- **Google Fonts** - Sarabun & IBM Plex Mono

### Backend/Storage
- **LocalStorage** - เก็บข้อมูลในเบราว์เซอร์ (โหมดออฟไลน์)
- **Google Sheets API** - เก็บข้อมูลบน Cloud (โหมดออนไลน์)
- **Google Apps Script** - Web API สำหรับเชื่อมต่อ

### Integration
- **Google Forms** - รับข้อมูลจากผู้ใช้
- **Google Sheets** - Database บน Cloud

---

## 📊 โครงสร้างข้อมูล

### Vehicle (ข้อมูลรถ)
```javascript
{
  id: "1",
  plate: "1นฌ4360",
  location: "ศูนย์เรียนรู้เกษตรนวัต",
  monthlyBudget: 15000,
  cardNumber: "5043677012226331"
}
```

### Fuel Record (บันทึกการเติมน้ำมัน)
```javascript
{
  checkoutDate: "2026-01-15",
  returnDate: "2026-01-15",
  vehicle: "1นฌ4360",
  driver: "นายสุวิทย์ ทองมา",
  km: 30076.0,
  liters: 56.792,
  amount: 1710.0,
  slip: "#3368266",
  note: "",
  status: "approved",
  createdAt: "2026-01-15T10:30:00.000Z"
}
```

---

## 🎨 Design System

### Color Palette
- **Primary:** `#f59e0b` (Amber) - ปุ่มหลัก, Accent
- **Success:** `#10b981` (Green) - การอนุมัติ, สถานะดี
- **Danger:** `#ef4444` (Red) - การปฏิเสธ, คำเตือน
- **Info:** `#3b82f6` (Blue) - ข้อมูล
- **Background:** `#060b14` (Dark Blue) - พื้นหลัง
- **Surface:** `#0e1829` (Dark) - พื้นผิว

### Typography
- **Body:** Sarabun (Thai-friendly)
- **Monospace:** IBM Plex Mono (Numbers, Code)

---

## 🔧 การปรับแต่ง

### เปลี่ยนงบประมาณเริ่มต้น

แก้ไขใน `fuel-card-system.html`:
```javascript
const DEFAULT_VEHICLES = [
  {
    ...
    monthlyBudget: 20000  // เปลี่ยนจาก 15000 เป็น 20000
  }
];
```

### เพิ่มผู้ใช้ใหม่

แก้ไขใน `fuel-card-system.html`:
```javascript
const USERS = {
  'username': { 
    password: 'password', 
    name: 'ชื่อ-นามสกุล', 
    role: USER_ROLES.DRIVER 
  },
  // เพิ่มที่นี่
};
```

### เพิ่มรถใหม่

1. **ใน HTML:**
```javascript
const DEFAULT_VEHICLES = [
  ...
  {
    id: '5',
    plate: '1นฌ4364',
    location: 'สถานที่จอดรถ',
    monthlyBudget: 15000,
    cardNumber: '5043677012226335'
  }
];
```

2. **ใน Google Sheets:**
   - สร้าง Sheet ใหม่ชื่อ "1นฌ4364"
   - คัดลอกโครงสร้างจากรถคันอื่น

3. **ใน Apps Script:**
```javascript
const SHEET_NAMES = {
  ...
  VEHICLE_5: '1นฌ4364'
};
```

---

## 📱 Responsive Design

ระบบรองรับการใช้งานบนหลายอุปกรณ์:
- 💻 **Desktop** - Full features
- 📱 **Mobile** - Optimized for touch
- 🖥️ **Tablet** - Adaptive layout

**Breakpoints:**
- Mobile: `< 768px`
- Tablet: `768px - 1024px`
- Desktop: `> 1024px`

---

## 🔐 ความปลอดภัย

### การจัดเก็บข้อมูล

**โหมดออฟไลน์:**
- ข้อมูลเก็บใน `localStorage` ของ Browser
- ข้อมูลอยู่ในเครื่องผู้ใช้เท่านั้น
- ควรสำรองข้อมูลเป็นประจำ

**โหมดออนไลน์:**
- ข้อมูลเก็บใน Google Sheets
- มีการสำรองอัตโนมัติ
- สามารถกู้คืนได้จาก Version History

### การ Authentication

- ระบบ Login แบบ Client-side
- **แนะนำ:** ในการใช้งานจริงควรใช้ระบบ Authentication ที่ปลอดภัยกว่า
- **สำหรับ Demo:** ใช้ username/password ง่ายๆ

### การปกป้องข้อมูล

**ข้อควรระวัง:**
- ⚠️ ไม่ควรใช้รหัสผ่านที่ง่ายเกินไป
- ⚠️ ควรเปลี่ยนรหัสผ่านเป็นประจำ
- ⚠️ ไม่ควรแชร์บัญชี Admin
- ⚠️ ควรสำรองข้อมูลสม่ำเสมอ

---

## 📈 Roadmap

### Version 1.1 (Coming Soon)
- [ ] Export Excel (xlsx) ด้วย SheetJS
- [ ] แก้ไขบันทึกโดยตรงในตาราง
- [ ] ฟีเจอร์ค้นหาขั้นสูง
- [ ] กราฟและ Chart
- [ ] การแจ้งเตือนทาง Email

### Version 1.2 (Future)
- [ ] Mobile App (React Native)
- [ ] Barcode Scanner สำหรับ Sale Slip
- [ ] AI สำหรับคาดการณ์การใช้น้ำมัน
- [ ] Integration กับระบบอื่นๆ
- [ ] Multi-language support

### Version 2.0 (Long-term)
- [ ] Cloud-based Backend (Node.js + MongoDB)
- [ ] Real-time collaboration
- [ ] Advanced Analytics
- [ ] Mobile Push Notifications

---

## 🐛 Known Issues

### ปัญหาที่ทราบ

1. **Export Excel**
   - ยังไม่รองรับ Export เป็น Excel
   - ชั่วคราวใช้ Export CSV แทน
   
2. **การแก้ไขบันทึก**
   - ยังไม่มี UI สำหรับแก้ไข
   - ต้องลบแล้วเพิ่มใหม่
   
3. **CORS Issues**
   - เมื่อเชื่อมกับ Google Apps Script
   - ใช้โหมด `no-cors` (ไม่เห็น Response)

---

## 🤝 การมีส่วนร่วม

### การรายงานปัญหา

หากพบปัญหาหรือต้องการเสนอแนะ:
1. สร้าง Issue ใน GitHub (ถ้ามี)
2. ติดต่อทีมพัฒนา
3. ส่ง Email มาที่ [email]

### การพัฒนาต่อยอด

ยินดีรับการพัฒนาต่อยอด:
1. Fork โปรเจค
2. สร้าง Feature Branch
3. Commit changes
4. สร้าง Pull Request

---

## 📄 License

ระบบนี้พัฒนาขึ้นเพื่อใช้งานภายในสถาบันเทคโนโลยีจิตรลดา

**© 2026 สถาบันเทคโนโลยีจิตรลดา**  
**งานระบบกายภาพและโสตทัศนูปกรณ์**

---

## 👨‍💻 ผู้พัฒนา

**Developed by:** Claude AI (Anthropic)  
**For:** สถาบันเทคโนโลยีจิตรลดา  
**Department:** งานระบบกายภาพและโสตทัศนูปกรณ์  
**Date:** February 15, 2026  
**Version:** 1.0

---

## 📞 ติดต่อ

**งานระบบกายภาพและโสตทัศนูปกรณ์**  
สถาบันเทคโนโลยีจิตรลดา

📧 Email: [your-email@example.com]  
📱 Phone: [xxx-xxx-xxxx]  
🌐 Website: [https://www.example.com]  
📍 Address: [ที่อยู่]

---

## 🙏 ขอบคุณ

ขอบคุณทุกท่านที่ใช้งานระบบนี้  
หวังว่าจะช่วยให้การทำงานสะดวกและมีประสิทธิภาพมากขึ้น

**Happy Coding! 🚀**
