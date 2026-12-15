# คู่มือการใช้งาน BOPP Portal

เว็บคู่มือการใช้งาน [BOPP Portal](https://portal.bopp.digital) สร้างด้วย [VitePress](https://vitepress.dev) และเผยแพร่บน GitHub Pages

🌐 **เว็บคู่มือ:** https://bopp-crm.github.io/bopp-portal-manual/

## โครงสร้าง

```
docs/
├── .vitepress/config.mts      # ตั้งค่าเว็บ (base, sidebar, search)
├── index.md                   # หน้าแรก
├── getting-started/           # เริ่มต้นใช้งาน
├── overview/                  # ภาพรวม
├── members/                   # สมาชิก
├── rewards/                   # รางวัล
├── sales/                     # รายการขาย
├── system/                    # ระบบ
└── public/images/<หมวด>/<หน้า>/  # ภาพหน้าจอประกอบแต่ละหน้า
```

## รันในเครื่อง

```bash
npm install
npm run docs:dev      # เปิด http://localhost:5173/bopp-portal-manual/
npm run docs:build    # build ไปที่ docs/.vitepress/dist
```

## การเผยแพร่

ทุกครั้งที่ push ขึ้น `main` GitHub Actions (`.github/workflows/deploy.yml`) จะ build และ deploy ขึ้น GitHub Pages อัตโนมัติ
