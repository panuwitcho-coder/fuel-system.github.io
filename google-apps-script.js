/**
 * Google Apps Script สำหรับระบบบริหารจัดการบัตรเติมน้ำมันรถราชการ
 * สถาบันเทคโนโลยีจิตรลดา - งานระบบกายภาพและโสตทัศนูปกรณ์
 * 
 * วิธีการติดตั้ง:
 * 1. เปิด Google Sheet ของคุณ
 * 2. ไปที่ Extensions > Apps Script
 * 3. คัดลอกโค้ดนี้ทั้งหมด แล้ววางใน Code.gs
 * 4. บันทึกโปรเจค (Ctrl+S หรือ Cmd+S)
 * 5. คลิก Deploy > New deployment
 * 6. เลือก type: Web app
 * 7. Execute as: Me
 * 8. Who has access: Anyone
 * 9. คลิก Deploy
 * 10. คัดลอก Web app URL ไปใส่ในระบบ
 */

// ====================== CONFIGURATION ======================

// กำหนดชื่อ Sheet (ปรับแต่งตามต้องการ)
const SHEET_NAMES = {
  SUMMARY: 'สรุปรายการการเติมนํ้าเชื้อเพลิง',
  DRIVERS: 'รายชื่อพนักงานขับรถ',
  VEHICLE_1: '1นฌ4360',
  VEHICLE_2: '1นฌ4361',
  VEHICLE_3: '1นฌ4362',
  VEHICLE_4: '1นฌ4363'
};

// กำหนดงบประมาณต่อคันต่อเดือน
const MONTHLY_BUDGET = 15000;

// ข้อมูลพนักงานขับรถ
const DRIVERS = [
  { id: '57044', name: 'นายธนพล พรหมมีศรี' },
  { id: '57045', name: 'นายอนุสรณ์ อมราพิทักษ์' },
  { id: '65004', name: 'นายภูวนัย ผลสง่า' },
  { id: '65008', name: 'นายกิตชุฒิพงษ์ โคตะมะ' },
  { id: '-', name: 'นายสุวิทย์ ทองมา' }
];

// รายการงาน/ส่วนงาน
const DEPARTMENTS = [
  'คณะบริหารธุรกิจ',
  'คณะเทคโนโลยีอุตสาหกรรม',
  'คณะเทคโนโลยีดิจิทัล',
  'สำนักวิชาเกษตรนวัต',
  'โรงเรียนจิตรลดาวิชาชีพ',
  'สำนักวิชาศึกษาทั่วไป',
  'งานบริหารทั่วไปและสื่อสารองค์กร',
  'งานยุทธศาสตร์ แผน และงบประมาณ',
  'งานการเงินและบัญชี',
  'งานพัสดุ',
  'งานเทคโนโลยีสารสนเทศ',
  'งานระบบกายภาพและโสตทัศนูปกรณ์',
  'งานบริหารทรัพยากรมนุษย์และนิติการ',
  'งานพัฒนาคุณภาพการศึกษา',
  'งานวิจัยและวิรัชกิจ',
  'งานทะเบียนและวัดผล',
  'งานวิทยทรัพยากร',
  'งานนวัตกรรมและสื่อการเรียนการสอน',
  'ศูนย์บริการวิชาการ',
  'ศูนย์นวัตกิจ',
  'ศูนย์เรียนรู้เกษตรนวัต',
  'งานทุนการศึกษาและบริการนักเรียนนักศึกษา',
  'งานพัฒนาและติดตามผลนักเรียนนักศึกษา',
  'งานกิจการหอพักนักเรียนนักศึกษา'
];

// ====================== MAIN FUNCTIONS ======================

/**
 * doGet - รับคำขอ GET (สำหรับทดสอบการเชื่อมต่อ)
 */
function doGet(e) {
  const action = e.parameter.action;
  
  if (action === 'test') {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'success',
      message: 'Connection successful!',
      timestamp: new Date().toISOString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
  
  if (action === 'getRecords') {
    const vehicle = e.parameter.vehicle;
    const records = getVehicleRecords(vehicle);
    return ContentService.createTextOutput(JSON.stringify({
      status: 'success',
      data: records
    })).setMimeType(ContentService.MimeType.JSON);
  }
  
  return ContentService.createTextOutput(JSON.stringify({
    status: 'error',
    message: 'Invalid action'
  })).setMimeType(ContentService.MimeType.JSON);
}

/**
 * doPost - รับคำขอ POST (สำหรับเพิ่ม/แก้ไขข้อมูล)
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const action = data.action;
    
    switch (action) {
      case 'addRecord':
        return addFuelRecord(data.data);
      
      case 'updateRecord':
        return updateFuelRecord(data.data);
      
      case 'deleteRecord':
        return deleteFuelRecord(data.recordId);
      
      case 'clearData':
        return clearVehicleData(data.vehicle);
      
      default:
        return ContentService.createTextOutput(JSON.stringify({
          status: 'error',
          message: 'Invalid action'
        })).setMimeType(ContentService.MimeType.JSON);
    }
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// ====================== RECORD MANAGEMENT ======================

/**
 * เพิ่มบันทึกการเติมน้ำมัน
 */
function addFuelRecord(record) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const vehicleSheet = ss.getSheetByName(record.vehicle);
    
    if (!vehicleSheet) {
      throw new Error(`ไม่พบ Sheet สำหรับรถ ${record.vehicle}`);
    }
    
    // หาแถวถัดไปที่ว่าง (เริ่มจากแถว 8 ตามโครงสร้างเดิม)
    let lastRow = Math.max(8, vehicleSheet.getLastRow() + 1);
    
    // เขียนข้อมูลลงใน Sheet
    const rowData = [
      new Date(record.checkoutDate),  // A: วันที่เบิก
      new Date(record.returnDate),    // B: วันที่คืน
      record.driver,                  // C: ชื่อผู้ใช้บัตร
      parseFloat(record.km),          // D: กิโลเมตร
      parseFloat(record.liters),      // E: ลิตร
      parseFloat(record.amount),      // F: จำนวนเงิน
      '',                             // G: คงเหลือ (จะคำนวณอัตโนมัติ)
      record.driver,                  // H: ลายมือชื่อรับบัตร
      record.driver,                  // I: ลายมือชื่อคืนบัตร
      record.slip,                    // J: เลขที่ Sale Slip
      record.note || '',              // K: หมายเหตุ
      '',                             // L: (ว่าง)
      record.status || 'อนุมัติ'      // M: สถานะ
    ];
    
    vehicleSheet.getRange(lastRow, 1, 1, rowData.length).setValues([rowData]);
    
    // อัปเดต Summary Sheet
    updateSummarySheet();
    
    // จัดรูปแบบ
    formatNewRow(vehicleSheet, lastRow);
    
    return ContentService.createTextOutput(JSON.stringify({
      status: 'success',
      message: 'เพิ่มบันทึกเรียบร้อยแล้ว',
      recordId: lastRow
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * ดึงข้อมูลบันทึกของรถคันใดคันหนึ่ง
 */
function getVehicleRecords(vehiclePlate) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(vehiclePlate);
  
  if (!sheet) {
    return [];
  }
  
  const lastRow = sheet.getLastRow();
  if (lastRow < 8) {
    return [];
  }
  
  const data = sheet.getRange(8, 1, lastRow - 7, 13).getValues();
  
  return data
    .filter(row => row[0] && row[0] !== '') // กรองแถวที่มีข้อมูล
    .map(row => ({
      checkoutDate: formatDate(row[0]),
      returnDate: formatDate(row[1]),
      driver: row[2],
      km: row[3],
      liters: row[4],
      amount: row[5],
      slip: row[9],
      note: row[10],
      status: row[12]
    }));
}

/**
 * อัปเดต Summary Sheet
 */
function updateSummarySheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const summarySheet = ss.getSheetByName(SHEET_NAMES.SUMMARY);
  
  if (!summarySheet) return;
  
  // สูตรคำนวณจะอัปเดตอัตโนมัติ
  // ไม่จำเป็นต้องทำอะไรเพิ่มเติม
  SpreadsheetApp.flush();
}

/**
 * ลบข้อมูลในรถคันใดคันหนึ่ง
 */
function clearVehicleData(vehiclePlate) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(vehiclePlate);
    
    if (!sheet) {
      throw new Error(`ไม่พบ Sheet สำหรับรถ ${vehiclePlate}`);
    }
    
    const lastRow = sheet.getLastRow();
    if (lastRow > 7) {
      sheet.getRange(8, 1, lastRow - 7, 13).clearContent();
    }
    
    return ContentService.createTextOutput(JSON.stringify({
      status: 'success',
      message: `ลบข้อมูลรถ ${vehiclePlate} เรียบร้อยแล้ว`
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// ====================== GOOGLE FORM INTEGRATION ======================

/**
 * onFormSubmit - ทริกเกอร์เมื่อมีการส่ง Google Form
 * 
 * วิธีตั้งค่า:
 * 1. ใน Apps Script Editor ไปที่ Triggers (นาฬิกา)
 * 2. คลิก Add Trigger
 * 3. Choose function: onFormSubmit
 * 4. Event source: From spreadsheet
 * 5. Event type: On form submit
 * 6. Save
 */
function onFormSubmit(e) {
  try {
    const responses = e.values;
    
    // สมมติว่า Form มีคอลัมน์ตามลำดับนี้:
    // Timestamp, วันที่เบิก, วันที่คืน, ทะเบียนรถ, ผู้ใช้บัตร, กิโลเมตร, ลิตร, จำนวนเงิน, Sale Slip, หมายเหตุ
    
    const record = {
      vehicle: responses[3],           // ทะเบียนรถ
      checkoutDate: responses[1],      // วันที่เบิก
      returnDate: responses[2],        // วันที่คืน
      driver: responses[4],            // ผู้ใช้บัตร
      km: responses[5],                // กิโลเมตร
      liters: responses[6],            // ลิตร
      amount: responses[7],            // จำนวนเงิน
      slip: responses[8],              // Sale Slip
      note: responses[9] || '',        // หมายเหตุ
      status: 'อนุมัติ'
    };
    
    // เพิ่มลงใน Sheet ของรถคันนั้น
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const vehicleSheet = ss.getSheetByName(record.vehicle);
    
    if (vehicleSheet) {
      let lastRow = Math.max(8, vehicleSheet.getLastRow() + 1);
      
      const rowData = [
        new Date(record.checkoutDate),
        new Date(record.returnDate),
        record.driver,
        parseFloat(record.km),
        parseFloat(record.liters),
        parseFloat(record.amount),
        '',
        record.driver,
        record.driver,
        record.slip,
        record.note,
        '',
        record.status
      ];
      
      vehicleSheet.getRange(lastRow, 1, 1, rowData.length).setValues([rowData]);
      formatNewRow(vehicleSheet, lastRow);
      
      // ส่งอีเมลแจ้งเตือน (ถ้าต้องการ)
      sendNotificationEmail(record);
    }
    
  } catch (error) {
    Logger.log('Error in onFormSubmit: ' + error.toString());
  }
}

/**
 * ส่งอีเมลแจ้งเตือนเมื่อมีการเพิ่มบันทึกใหม่
 */
function sendNotificationEmail(record) {
  const recipientEmail = 'your-email@example.com'; // เปลี่ยนเป็นอีเมลของคุณ
  
  const subject = `[แจ้งเตือน] บันทึกการเติมน้ำมัน - ${record.vehicle}`;
  
  const body = `
    มีการบันทึกการเติมน้ำมันใหม่:
    
    ทะเบียนรถ: ${record.vehicle}
    ผู้ใช้บัตร: ${record.driver}
    วันที่: ${formatDate(record.checkoutDate)}
    กิโลเมตร: ${record.km}
    จำนวนลิตร: ${record.liters}
    จำนวนเงิน: ${record.amount} บาท
    Sale Slip: ${record.slip}
    
    หมายเหตุ: ${record.note}
  `;
  
  try {
    MailApp.sendEmail(recipientEmail, subject, body);
  } catch (error) {
    Logger.log('Error sending email: ' + error.toString());
  }
}

// ====================== FORMATTING FUNCTIONS ======================

/**
 * จัดรูปแบบแถวใหม่
 */
function formatNewRow(sheet, rowNumber) {
  // ตั้งค่าเส้นขอบ
  const range = sheet.getRange(rowNumber, 1, 1, 13);
  range.setBorder(true, true, true, true, false, false);
  
  // จัดตำแหน่งข้อความ
  range.setVerticalAlignment('middle');
  range.setHorizontalAlignment('left');
  
  // จัดรูปแบบวันที่
  sheet.getRange(rowNumber, 1, 1, 2).setNumberFormat('dd/mm/yyyy');
  
  // จัดรูปแบบตัวเลข
  sheet.getRange(rowNumber, 4).setNumberFormat('#,##0.0');  // กิโลเมตร
  sheet.getRange(rowNumber, 5).setNumberFormat('#,##0.000'); // ลิตร
  sheet.getRange(rowNumber, 6).setNumberFormat('#,##0.00');  // จำนวนเงิน
}

// ====================== UTILITY FUNCTIONS ======================

/**
 * จัดรูปแบบวันที่
 */
function formatDate(date) {
  if (!date) return '';
  
  if (typeof date === 'string') {
    date = new Date(date);
  }
  
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  
  return `${year}-${month}-${day}`;
}

/**
 * คำนวณสรุปรายเดือน
 */
function calculateMonthlySummary(year, month) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const vehicles = [
    SHEET_NAMES.VEHICLE_1,
    SHEET_NAMES.VEHICLE_2,
    SHEET_NAMES.VEHICLE_3,
    SHEET_NAMES.VEHICLE_4
  ];
  
  const summary = {};
  
  vehicles.forEach(vehicleName => {
    const sheet = ss.getSheetByName(vehicleName);
    if (!sheet) return;
    
    const lastRow = sheet.getLastRow();
    if (lastRow < 8) return;
    
    const data = sheet.getRange(8, 1, lastRow - 7, 6).getValues();
    
    let totalAmount = 0;
    let totalLiters = 0;
    let count = 0;
    
    data.forEach(row => {
      if (!row[0]) return;
      
      const recordDate = new Date(row[0]);
      if (recordDate.getFullYear() === year && recordDate.getMonth() === month) {
        totalAmount += parseFloat(row[5]) || 0;
        totalLiters += parseFloat(row[4]) || 0;
        count++;
      }
    });
    
    summary[vehicleName] = {
      totalAmount,
      totalLiters,
      count,
      remaining: MONTHLY_BUDGET - totalAmount
    };
  });
  
  return summary;
}

/**
 * สร้างรายงาน Excel
 */
function generateMonthlyReport(year, month) {
  const summary = calculateMonthlySummary(year, month);
  
  // สร้าง Sheet ใหม่สำหรับรายงาน
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const reportSheetName = `รายงาน_${month + 1}_${year}`;
  
  let reportSheet = ss.getSheetByName(reportSheetName);
  if (reportSheet) {
    ss.deleteSheet(reportSheet);
  }
  
  reportSheet = ss.insertSheet(reportSheetName);
  
  // เขียนหัวข้อ
  const monthNames = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
                      'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
  
  reportSheet.getRange(1, 1).setValue(`รายงานสรุปการใช้น้ำมัน ประจำเดือน ${monthNames[month]} ${year + 543}`);
  reportSheet.getRange(1, 1).setFontWeight('bold').setFontSize(14);
  
  // เขียนหัวตาราง
  const headers = ['ทะเบียนรถ', 'งบประมาณ', 'ใช้ไป', 'คงเหลือ', 'ปริมาณน้ำมัน', 'จำนวนครั้ง'];
  reportSheet.getRange(3, 1, 1, headers.length).setValues([headers]);
  reportSheet.getRange(3, 1, 1, headers.length).setFontWeight('bold').setBackground('#f3f3f3');
  
  // เขียนข้อมูล
  let row = 4;
  Object.keys(summary).forEach(vehicle => {
    const data = summary[vehicle];
    reportSheet.getRange(row, 1, 1, 6).setValues([[
      vehicle,
      MONTHLY_BUDGET,
      data.totalAmount,
      data.remaining,
      data.totalLiters,
      data.count
    ]]);
    row++;
  });
  
  // จัดรูปแบบ
  reportSheet.getRange(4, 2, row - 4, 4).setNumberFormat('#,##0.00');
  reportSheet.autoResizeColumns(1, headers.length);
  
  return reportSheet;
}

// ====================== CUSTOM MENU ======================

/**
 * สร้างเมนูใน Google Sheets
 */
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('🚗 ระบบบัตรน้ำมัน')
    .addItem('📊 สร้างรายงานประจำเดือน', 'showReportDialog')
    .addSeparator()
    .addItem('🗑️ ลบข้อมูลรถ 1นฌ4360', 'clearVehicle1')
    .addItem('🗑️ ลบข้อมูลรถ 1นฌ4361', 'clearVehicle2')
    .addItem('🗑️ ลบข้อมูลรถ 1นฌ4362', 'clearVehicle3')
    .addItem('🗑️ ลบข้อมูลรถ 1นฌ4363', 'clearVehicle4')
    .addSeparator()
    .addItem('ℹ️ เกี่ยวกับ', 'showAbout')
    .addToUi();
}

/**
 * แสดงหน้าต่างสร้างรายงาน
 */
function showReportDialog() {
  const html = HtmlService.createHtmlOutput(`
    <h3>สร้างรายงานประจำเดือน</h3>
    <p>เลือกเดือนและปีที่ต้องการสร้างรายงาน:</p>
    <select id="month">
      <option value="0">มกราคม</option>
      <option value="1">กุมภาพันธ์</option>
      <option value="2">มีนาคม</option>
      <option value="3">เมษายน</option>
      <option value="4">พฤษภาคม</option>
      <option value="5">มิถุนายน</option>
      <option value="6">กรกฎาคม</option>
      <option value="7">สิงหาคม</option>
      <option value="8">กันยายน</option>
      <option value="9">ตุลาคม</option>
      <option value="10">พฤศจิกายน</option>
      <option value="11">ธันวาคม</option>
    </select>
    <input type="number" id="year" value="${new Date().getFullYear()}" min="2020" max="2030">
    <br><br>
    <button onclick="createReport()">สร้างรายงาน</button>
    
    <script>
      function createReport() {
        const month = parseInt(document.getElementById('month').value);
        const year = parseInt(document.getElementById('year').value);
        google.script.run.withSuccessHandler(onSuccess).generateMonthlyReport(year, month);
      }
      
      function onSuccess() {
        alert('สร้างรายงานเรียบร้อยแล้ว');
        google.script.host.close();
      }
    </script>
  `).setWidth(400).setHeight(250);
  
  SpreadsheetApp.getUi().showModalDialog(html, 'สร้างรายงาน');
}

/**
 * แสดงข้อมูลเกี่ยวกับระบบ
 */
function showAbout() {
  const ui = SpreadsheetApp.getUi();
  ui.alert(
    'ระบบบริหารจัดการบัตรเติมน้ำมันรถราชการ',
    'สถาบันเทคโนโลยีจิตรลดา\n' +
    'งานระบบกายภาพและโสตทัศนูปกรณ์\n\n' +
    'เวอร์ชัน 1.0\n' +
    'พัฒนาโดย: Claude AI',
    ui.ButtonSet.OK
  );
}

// ฟังก์ชันลบข้อมูลแต่ละรถ
function clearVehicle1() { clearVehicleWithConfirm(SHEET_NAMES.VEHICLE_1); }
function clearVehicle2() { clearVehicleWithConfirm(SHEET_NAMES.VEHICLE_2); }
function clearVehicle3() { clearVehicleWithConfirm(SHEET_NAMES.VEHICLE_3); }
function clearVehicle4() { clearVehicleWithConfirm(SHEET_NAMES.VEHICLE_4); }

function clearVehicleWithConfirm(vehicleName) {
  const ui = SpreadsheetApp.getUi();
  const response = ui.alert(
    'ยืนยันการลบข้อมูล',
    `คุณต้องการลบข้อมูลทั้งหมดของรถ ${vehicleName} หรือไม่?\n\nการดำเนินการนี้ไม่สามารถย้อนกลับได้!`,
    ui.ButtonSet.YES_NO
  );
  
  if (response === ui.Button.YES) {
    clearVehicleData(vehicleName);
    ui.alert('ลบข้อมูลเรียบร้อยแล้ว');
  }
}
