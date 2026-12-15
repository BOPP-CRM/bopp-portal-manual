import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'th-TH',
  title: 'คู่มือการใช้งาน BOPP Portal',
  description: 'คู่มือการใช้งานระบบ BOPP Portal สำหรับ Partner',
  base: '/bopp-portal-manual/',
  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap',
      },
    ],
  ],
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    siteTitle: 'คู่มือ BOPP Portal',
    nav: [
      { text: 'หน้าแรก', link: '/' },
      { text: 'เริ่มต้นใช้งาน', link: '/getting-started/invite-login' },
      { text: 'เปิด BOPP Portal', link: 'https://portal.bopp.digital' },
    ],
    sidebar: [
      {
        "text": "เริ่มต้นใช้งาน",
        "collapsed": false,
        "items": [
          {
            "text": "รับคำเชิญ & เข้าสู่ระบบ",
            "link": "/getting-started/invite-login"
          },
          {
            "text": "ภาพรวมเมนู",
            "link": "/getting-started/menu-overview"
          }
        ]
      },
      {
        "text": "ภาพรวม",
        "collapsed": false,
        "items": [
          {
            "text": "แดชบอร์ด",
            "link": "/overview/dashboard"
          },
          {
            "text": "ข้อมูล Partner",
            "link": "/overview/partner"
          }
        ]
      },
      {
        "text": "สมาชิก",
        "collapsed": false,
        "items": [
          {
            "text": "รายชื่อสมาชิก",
            "link": "/members/member-list"
          },
          {
            "text": "ระดับสมาชิก (Tier)",
            "link": "/members/tiers"
          },
          {
            "text": "Broadcast",
            "link": "/members/broadcast"
          }
        ]
      },
      {
        "text": "รางวัล",
        "collapsed": false,
        "items": [
          {
            "text": "ตรวจสอบใบเสร็จ",
            "link": "/rewards/receipts"
          },
          {
            "text": "จัดการคูปอง",
            "link": "/rewards/coupons"
          },
          {
            "text": "รางวัล QR Code",
            "link": "/rewards/redeem-qrcodes"
          }
        ]
      },
      {
        "text": "รายการขาย",
        "collapsed": false,
        "items": [
          {
            "text": "รายการขาย",
            "link": "/sales/sales"
          }
        ]
      },
      {
        "text": "ระบบ",
        "collapsed": false,
        "items": [
          {
            "text": "จัดการทีม",
            "link": "/system/team"
          },
          {
            "text": "การเชื่อมต่อ",
            "link": "/system/connections"
          }
        ]
      }
    ],
    outline: { level: [2, 3], label: 'ในหน้านี้' },
    docFooter: { prev: 'ก่อนหน้า', next: 'ถัดไป' },
    lastUpdated: { text: 'อัปเดตล่าสุด' },
    darkModeSwitchLabel: 'โหมดมืด',
    lightModeSwitchTitle: 'เปลี่ยนเป็นโหมดสว่าง',
    darkModeSwitchTitle: 'เปลี่ยนเป็นโหมดมืด',
    sidebarMenuLabel: 'เมนู',
    returnToTopLabel: 'กลับขึ้นด้านบน',
    langMenuLabel: 'เปลี่ยนภาษา',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'ค้นหา', buttonAriaLabel: 'ค้นหา' },
          modal: {
            displayDetails: 'แสดงรายละเอียด',
            resetButtonTitle: 'ล้างการค้นหา',
            backButtonTitle: 'ปิดการค้นหา',
            noResultsText: 'ไม่พบผลลัพธ์สำหรับ',
            footer: { selectText: 'เลือก', navigateText: 'เลื่อนดู', closeText: 'ปิด' },
          },
        },
      },
    },
    footer: {
      message: 'คู่มือการใช้งาน BOPP Portal',
      copyright: 'BOPP',
    },
  },
})
