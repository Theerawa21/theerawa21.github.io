# เพิ่มเอกสารสำหรับดาวน์โหลด

1. วางไฟล์ PDF, Word, Excel หรือ ZIP ที่ต้องการเผยแพร่ในโฟลเดอร์ `documents/` ใช้ชื่อไฟล์ภาษาอังกฤษ เช่น `registration-form.pdf`
2. เพิ่มรายการใน `assets/documents.json` ตัวอย่าง:

```json
[
  {
    "title": "แบบฟอร์มลงทะเบียน",
    "titleEn": "Registration form",
    "description": "แบบฟอร์มสำหรับกรอกข้อมูลลงทะเบียน",
    "descriptionEn": "Registration details form",
    "file": "documents/registration-form.pdf"
  }
]
```

3. Commit และ push ขึ้น GitHub แล้วรอ GitHub Pages เผยแพร่ รายการจะปรากฏทั้งหน้าไทยและอังกฤษ

เพิ่มเอกสารหลายรายการโดยคั่นแต่ละรายการด้วยจุลภาค ชื่อและคำอธิบายภาษาอังกฤษเป็นข้อมูลเสริม ถ้าไม่ระบุจะใช้ภาษาไทย ไฟล์ในโฟลเดอร์นี้เปิดให้ทุกคนดาวน์โหลดได้
