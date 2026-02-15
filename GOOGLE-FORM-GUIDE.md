# 📋 คู่มือการสร้าง Google Form สำหรับระบบบัตรเติมน้ำมัน

## ขั้นตอนการสร้าง Google Form

### 1. สร้าง Form ใหม่

1. ไปที่ https://forms.google.com
2. คลิก **+ Blank** เพื่อสร้าง Form ใหม่
3. ตั้งชื่อ Form: **"แบบฟอร์มบันทึกการเติมน้ำมันรถราชการ"**
4. ใส่คำอธิบาย: **"สำหรับบันทึกการเติมน้ำมันรถสถาบันเทคโนโลยีจิตรลดา"**

---

### 2. เพิ่มคำถาม

#### คำถามที่ 1: วันที่เบิกบัตร
```
Type: Date
Title: วันที่เบิกบัตร
Description: ระบุวันที่เบิกบัตรน้ำมัน
Required: Yes ✓
```

#### คำถามที่ 2: วันที่คืนบัตร
```
Type: Date
Title: วันที่คืนบัตร
Description: ระบุวันที่คืนบัตรน้ำมัน
Required: Yes ✓
```

#### คำถามที่ 3: ทะเบียนรถ
```
Type: Multiple choice (Radio buttons)
Title: ทะเบียนรถ
Description: เลือกทะเบียนรถที่ใช้งาน
Options:
  ○ 1นฌ4360
  ○ 1นฌ4361
  ○ 1นฌ4362
  ○ 1นฌ4363
Required: Yes ✓
```

**หรือใช้ Dropdown:**
```
Type: Dropdown
Title: ทะเบียนรถ
Options:
  - เลือกทะเบียนรถ
  - 1นฌ4360
  - 1นฌ4361
  - 1นฌ4362
  - 1นฌ4363
Required: Yes ✓
```

#### คำถามที่ 4: ชื่อผู้ใช้บัตร
```
Type: Dropdown
Title: ชื่อผู้ใช้บัตร
Description: เลือกชื่อพนักงานขับรถ
Options:
  - เลือกชื่อพนักงานขับรถ
  - นายธนพล พรหมมีศรี
  - นายอนุสรณ์ อมราพิทักษ์
  - นายภูวนัย ผลสง่า
  - นายกิตชุฒิพงษ์ โคตะมะ
  - นายสุวิทย์ ทองมา
Required: Yes ✓
```

#### คำถามที่ 5: เลขกิโลเมตร
```
Type: Short answer
Title: เลขกิโลเมตร
Description: ระบุเลขกิโลเมตรที่แสดงบนรถ
Response validation:
  - Number
  - Greater than or equal to 0
Placeholder: เช่น 30076.5
Required: Yes ✓
```

#### คำถามที่ 6: จำนวนลิตร
```
Type: Short answer
Title: จำนวนลิตร
Description: ระบุจำนวนลิตรที่เติม
Response validation:
  - Number
  - Greater than 0
Placeholder: เช่น 56.792
Required: Yes ✓
```

#### คำถามที่ 7: จำนวนเงิน (บาท)
```
Type: Short answer
Title: จำนวนเงิน (บาท)
Description: ระบุจำนวนเงินที่ใช้จ่าย
Response validation:
  - Number
  - Greater than 0
Placeholder: เช่น 1710
Required: Yes ✓
```

#### คำถามที่ 8: เลขที่ Sale Slip
```
Type: Short answer
Title: เลขที่ Sale Slip
Description: ระบุเลขที่ใบเสร็จ (Sale Slip)
Placeholder: เช่น #3368266
Required: Yes ✓
```

#### คำถามที่ 9: หมายเหตุ
```
Type: Paragraph
Title: หมายเหตุ
Description: ระบุรายละเอียดเพิ่มเติม (ถ้ามี)
Placeholder: ระบุข้อมูลเพิ่มเติม...
Required: No ✗
```

---

### 3. ปรับแต่ง Form

#### Settings (⚙️)

**General:**
- ✓ Collect email addresses
- ✓ Limit to 1 response (ถ้าต้องการ)
- ✓ Response receipts: Always

**Presentation:**
- Show progress bar: ✓
- Shuffle question order: ✗
- Show link to submit another response: ✓
- Confirmation message: "ขอบคุณที่บันทึกข้อมูล ข้อมูลของคุณถูกบันทึกเรียบร้อยแล้ว"

**Quizzes:**
- Make this a quiz: ✗ (ไม่ใช่แบบทดสอบ)

---

### 4. เชื่อมต่อกับ Google Sheets

1. คลิกแท็บ **"Responses"** ที่ด้านบนของ Form
2. คลิกไอคอน **"Link to Sheets"** (สีเขียว)
3. เลือก:
   - **"Select existing spreadsheet"** ถ้ามี Sheet อยู่แล้ว
   - **"Create a new spreadsheet"** ถ้าต้องการสร้างใหม่
4. คลิก **"Select"** หรือ **"Create"**

---

### 5. ติดตั้ง Apps Script Trigger

1. เปิด Google Sheet ที่เชื่อมต่อกับ Form
2. ไปที่ **Extensions > Apps Script**
3. คัดลอกโค้ดจากไฟล์ `google-apps-script.js` ทั้งหมด
4. วางลงในตัวแก้ไข (ลบโค้ดเดิมทิ้ง)
5. **Save** โปรเจค (💾 หรือ Ctrl+S)
6. ตั้งชื่อโปรเจค: **"Fuel Card System"**

**ติดตั้ง Trigger:**

1. คลิกไอคอน **"Triggers"** (นาฬิกา ⏰) ที่แถบด้านซ้าย
2. คลิก **"+ Add Trigger"**
3. ตั้งค่าดังนี้:
   ```
   Choose which function to run: onFormSubmit
   Choose which deployment: Head
   Select event source: From spreadsheet
   Select event type: On form submit
   Failure notification settings: Notify me daily
   ```
4. คลิก **"Save"**
5. อนุญาตสิทธิ์ตามที่ระบบขอ

---

### 6. แชร์ Form

#### วิธีแชร์

**วิธีที่ 1: ส่งลิงก์**
1. คลิกปุ่ม **"Send"** ที่มุมบนขวา
2. คลิกไอคอน **"🔗 Link"**
3. คลิก **"Copy"**
4. แชร์ลิงก์ให้กับพนักงานขับรถ

**วิธีที่ 2: สร้าง QR Code**
1. คัดลอกลิงก์ Form
2. ไปที่ https://www.qr-code-generator.com/
3. วางลิงก์
4. สร้าง QR Code
5. ดาวน์โหลดและพิมพ์ติดในรถ

**วิธีที่ 3: Embed ในเว็บไซต์**
1. คลิกปุ่ม **"Send"**
2. คลิกไอคอน **"< > Embed HTML"**
3. คัดลอกโค้ด HTML
4. วางในเว็บไซต์

---

### 7. การแจ้งเตือน (Optional)

#### Email Notification

เพิ่มโค้ดใน Apps Script เพื่อส่งอีเมลเมื่อมีการส่ง Form:

```javascript
function sendNotificationEmail(record) {
  const recipientEmail = 'your-email@example.com'; // เปลี่ยนเป็นอีเมลของคุณ
  
  const subject = `[แจ้งเตือน] บันทึกการเติมน้ำมัน - ${record.vehicle}`;
  
  const body = `
    มีการบันทึกการเติมน้ำมันใหม่:
    
    ทะเบียนรถ: ${record.vehicle}
    ผู้ใช้บัตร: ${record.driver}
    วันที่: ${record.checkoutDate}
    กิโลเมตร: ${record.km}
    จำนวนลิตร: ${record.liters}
    จำนวนเงิน: ${record.amount} บาท
    Sale Slip: ${record.slip}
  `;
  
  MailApp.sendEmail(recipientEmail, subject, body);
}
```

---

### 8. ทดสอบ Form

1. **ทดสอบกรอกข้อมูล:**
   - เปิด Form ในโหมด Preview (ไอคอน 👁️)
   - กรอกข้อมูลทดสอบ
   - Submit

2. **ตรวจสอบใน Google Sheets:**
   - เปิด Google Sheet ที่เชื่อมต่อ
   - ตรวจสอบว่าข้อมูลเข้า Sheet หรือไม่

3. **ตรวจสอบการทำงานของ Trigger:**
   - ใน Apps Script คลิก "Executions" (ประวัติ)
   - ดูว่า onFormSubmit ทำงานหรือไม่
   - ถ้ามี Error แสดงว่าต้องแก้ไข

---

## 📱 การใช้งานบนมือถือ

### สำหรับพนักงานขับรถ

**ขั้นตอนการกรอก Form บนมือถือ:**

1. **เปิด Form:**
   - สแกน QR Code หรือคลิกลิงก์
   - Form จะเปิดใน Browser

2. **กรอกข้อมูล:**
   - กรอกวันที่เบิก/คืนบัตร
   - เลือกทะเบียนรถ
   - เลือกชื่อของคุณ
   - กรอกเลขกิโลเมตร
   - กรอกจำนวนลิตร
   - กรอกจำนวนเงิน
   - กรอกเลขที่ Sale Slip
   - (Optional) กรอกหมายเหตุ

3. **ส่งข้อมูล:**
   - ตรวจสอบความถูกต้อง
   - คลิก "Submit"
   - เห็นข้อความ "ขอบคุณ..."

---

## 🔧 การปรับแต่ง Form

### เปลี่ยนธีม (Theme)

1. คลิกไอคอน **"Palette"** 🎨 ที่ด้านบน
2. เลือกสีธีม:
   - **สีหลัก:** #f59e0b (Amber/ส้ม) - เหมาะกับธีมน้ำมัน
   - **พื้นหลัง:** Light หรือ Image
3. เลือกฟอนต์:
   - **Header:** Basic
   - **Questions:** Noto Sans Thai (สำหรับภาษาไทย)

### เพิ่มรูปภาพ Header

1. คลิกไอคอน **"Add image"** ที่ด้านบนของ Form
2. อัปโหลดรูปภาพ:
   - โลโก้สถาบัน
   - รูปรถ
   - รูปปั๊มน้ำมัน
3. ปรับขนาดและตำแหน่ง

### เพิ่ม Description

แก้ไข Description ของแต่ละคำถามให้ชัดเจน:

**ตัวอย่าง:**
```
คำถาม: จำนวนลิตร
Description: ระบุจำนวนลิตรที่เติม (ดูจากใบเสร็จ Sale Slip)
            ตัวอย่าง: 56.792
```

---

## 📊 การดูผลลัพธ์

### ใน Google Forms

1. คลิกแท็บ **"Responses"**
2. ดูสถิติ:
   - จำนวนผู้ตอบ
   - กราฟสรุป (สำหรับ Multiple choice)
3. ดูแต่ละคำตอบ:
   - คลิก **"Individual"**
   - ดูรายละเอียดแต่ละคน

### ใน Google Sheets

1. เปิด Google Sheet ที่เชื่อมต่อ
2. Sheet "Form Responses 1" จะมีข้อมูลทั้งหมด
3. Columns:
   - A: Timestamp
   - B: วันที่เบิกบัตร
   - C: วันที่คืนบัตร
   - D: ทะเบียนรถ
   - E: ชื่อผู้ใช้บัตร
   - F: เลขกิโลเมตร
   - G: จำนวนลิตร
   - H: จำนวนเงิน (บาท)
   - I: เลขที่ Sale Slip
   - J: หมายเหตุ

---

## 🐛 แก้ปัญหาที่พบบ่อย

### Q1: ข้อมูลไม่เข้า Sheet

**A:** ตรวจสอบ:
1. ✓ Link to Sheets ถูกต้องหรือไม่
2. ✓ Trigger onFormSubmit ตั้งค่าแล้วหรือยัง
3. ✓ Apps Script มี Permission หรือไม่

### Q2: Trigger ไม่ทำงาน

**A:**
1. ใน Apps Script > Executions
2. ดู Error log
3. แก้ไขตาม Error message
4. ทดสอบใหม่

### Q3: Email Notification ไม่ส่ง

**A:**
1. ตรวจสอบอีเมลใน `recipientEmail`
2. ตรวจสอบว่า Gmail API enabled
3. ตรวจสอบ Quota (Gmail มีขอบเขตการส่ง)

### Q4: Form ใช้งานช้าบนมือถือ

**A:**
1. ลดจำนวนคำถาม (ถ้าเป็นไปได้)
2. ลดขนาดรูปภาพ Header
3. ใช้ Dropdown แทน Multiple choice (รูปแบบ Radio)

---

## 💡 เคล็ดลับ

### การปรับปรุง Form

**ทำให้ใช้งานง่ายขึ้น:**
- ใส่คำอธิบายที่ชัดเจน
- ใส่ Placeholder ในทุกช่อง
- ใช้ Response Validation เพื่อป้องกันข้อมูลผิด
- เรียงคำถามตามลำดับการทำงาน

**เพิ่มความน่าเชื่อถือ:**
- เพิ่มโลโก้สถาบัน
- ใช้สีที่เป็นทางการ
- ระบุผู้ติดต่อในกรณีมีปัญหา

**ประหยัดเวลา:**
- ใช้ Dropdown แทน Short answer (เมื่อเป็นไปได้)
- ตั้งค่า Default value (ถ้ามี)
- ใช้ Section เพื่อแบ่งหมวดหมู่

---

## 📋 Checklist สำหรับ Setup

- [ ] สร้าง Google Form แล้ว
- [ ] เพิ่มคำถามครบ 9 ข้อ
- [ ] ตั้งค่า Response Validation
- [ ] ปรับแต่งธีมและสี
- [ ] เชื่อมต่อกับ Google Sheets
- [ ] ติดตั้ง Apps Script
- [ ] ตั้งค่า Trigger onFormSubmit
- [ ] ทดสอบกรอก Form
- [ ] ตรวจสอบข้อมูลใน Sheet
- [ ] ตรวจสอบ Trigger ทำงาน
- [ ] สร้าง QR Code
- [ ] แชร์ให้พนักงาน

---

**หากมีปัญหาหรือข้อสงสัย กรุณาติดต่อทีมผู้ดูแลระบบ**

📧 Email: [your-email@example.com]  
📱 Phone: [xxx-xxx-xxxx]
