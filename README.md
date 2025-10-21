# ถอดเสียงภาษาไทย – เว็บแอป (ไมค์สด + อัปโหลดไฟล์)

โครงสร้างนี้มี 2 โหมด
1) **Live (ไมค์)** – ใช้ Web Speech API บน Chrome/Edge พร้อม **auto-restart** ให้ทำงานต่อเนื่องขึ้น
2) **File Upload** – อัปโหลดไฟล์ไปยังเซิร์ฟเวอร์ `/stt` เพื่อถอดเสียงด้วยผู้ให้บริการ STT (เช่น OpenAI GPT-4o-transcribe/whisper-1)

> หมายเหตุ: Web Speech API **ไม่รองรับการป้อนไฟล์เสียงโดยตรง** และมี **ข้อจำกัดเวลา/การหยุด session** เอง — เราแก้ด้วยการ **auto-restart** และสำหรับงานยาวให้ใช้โหมดไฟล์แทน

## การใช้งานอย่างรวดเร็ว
```bash
# 1) ติดตั้ง dependency
npm i

# 2) ตั้งค่า environment
export OPENAI_API_KEY=sk-...          # ใส่คีย์ของคุณ
export MODEL=gpt-4o-mini-transcribe   # หรือ gpt-4o-transcribe / whisper-1

# 3) รันเซิร์ฟเวอร์
npm start

# 4) เปิดเบราว์เซอร์ไปที่
http://localhost:8787/index.html
