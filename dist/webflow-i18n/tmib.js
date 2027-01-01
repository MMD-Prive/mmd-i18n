/* Generated from MMD canonical i18n — tmib; do not hand edit. */

/* SOURCE: i18n.dict.js */
/* =====================================================
   MMD PRIVÉ — i18n DICTIONARY (SINGLE FILE • LOCK)
   LOCK: v2026-LOCK-01i18n (2026-02-01)

   - Languages: th / en / zh / jp
   - Safe merge (never wipes existing keys)
   - Covers:
     • Global UI
     • Common labels / CTA (Pay pages)
     • Pay / Course
     • Membership / Black Card
     • DUETS VOL.3 poster copy keys
   ===================================================== */

(function () {
  "use strict";

  window.I18N_DICT = window.I18N_DICT || {};
  const D = window.I18N_DICT;

  D.th = D.th || {};
  D.en = D.en || {};
  D.zh = D.zh || {};
  D.jp = D.jp || {};

  // Public membership: static copy. Package amounts and status stay server-owned.
  Object.assign(D.th, {
    "curatedMembership.title": "MMD Membership",
    "curatedMembership.lead": "เลือกแพ็กเกจที่เหมาะกับคุณ เชื่อม LINE แล้วตรวจยอดก่อนชำระ",
    "curatedMembership.story": "ACT 001 อ่านฟรีทุกตอน",
    "curatedMembership.intro": "เริ่มต้นกับ MMD",
    "curatedMembership.benefits": "สิทธิ์และรายละเอียด",
    "curatedMembership.member": "สมัคร Curated Member",
    "curatedMembership.upgrade": "ตัวเลือกมากขึ้น",
    "curatedMembership.elite": "สมัคร Elite",
    "curatedMembership.priority": "สิทธิ์ลำดับก่อน",
    "curatedMembership.red": "สมัคร Red Card",
    "curatedMembership.rules": "กติกา",
  });
  Object.assign(D.en, {
    "curatedMembership.title": "MMD Membership",
    "curatedMembership.lead": "Choose your membership, connect LINE, and review the total before paying.",
    "curatedMembership.story": "Read all ACT 001 episodes free",
    "curatedMembership.intro": "Get started with MMD",
    "curatedMembership.benefits": "Benefits and details",
    "curatedMembership.member": "Join Curated Member",
    "curatedMembership.upgrade": "More ways to explore",
    "curatedMembership.elite": "Join Elite",
    "curatedMembership.priority": "Priority access",
    "curatedMembership.red": "Join Red Card",
    "curatedMembership.rules": "Terms",
  });
  Object.assign(D.zh, {
    "curatedMembership.title": "MMD 会员",
    "curatedMembership.lead": "选择会员方案，连接 LINE，然后在付款前核对金额。",
    "curatedMembership.story": "免费阅读 ACT 001 全部章节",
    "curatedMembership.intro": "开启 MMD 体验",
    "curatedMembership.benefits": "权益与详情",
    "curatedMembership.member": "加入 Curated Member",
    "curatedMembership.upgrade": "更多选择",
    "curatedMembership.elite": "加入 Elite",
    "curatedMembership.priority": "优先权益",
    "curatedMembership.red": "加入 Red Card",
    "curatedMembership.rules": "条款",
  });

  // Owner-reviewed admin held queue labels. Pending images are not verified payments.
  Object.assign(D.th, {
    "admin.held_review.title": "สลิปรอตรวจ",
    "admin.held_review.navigation_label": "หมวดตรวจสลิป",
    "admin.held_review.loading": "กำลังอ่านรายการสลิปรอตรวจ…",
  });

  // MY MODEL Booking privacy entry. Same Thai fallback in the Webflow adapter.
  Object.assign(D.th, {
    "myModel.privacy.open": "ความเป็นส่วนตัว · ซ่อนจากลูกค้าบางคน",
  });

  // MY MODEL D-1 LINE reminder card. Worker transport mirrors these TH keys.
  Object.assign(D.th, {
    "myModel.reconfirm.open": "เปิด MY MODEL",
    "myModel.reconfirm.cardAlt": "เปิด MY MODEL เพื่อตรวจรายละเอียดและรับทราบงาน",
    "myModel.reconfirm.cardBody": "ตรวจรายละเอียดงาน แล้วกด “รับทราบงานแล้ว” ใน MY MODEL",
  });

   
/* Black Card — TH (add to i18n.dict.js) */
     Object.assign(D.th, {
"blackcard.eyebrow": "MMD PRIVÉ • BLACK CARD",
"blackcard.hero.h": "BLACK CARD",
"blackcard.hero.p": "สิทธิ์ระดับสูงสุดของระบบ MMD Privé — ไม่เปิดรับทั่วไป และไม่ได้ออกแบบมาเพื่อทุกคน",

"blackcard.badge.price.k": "ค่าถือครอง",
"blackcard.badge.price.v": "25,000 THB",
"blackcard.badge.term.k": "ระยะเวลา",
"blackcard.badge.term.v": "5 Years",
"blackcard.badge.tier.k": "สถานะ",
"blackcard.badge.tier.v": "SVIP",

"blackcard.cta.primary": "Proceed to Payment",
"blackcard.cta.secondary": "Request Consideration",
"blackcard.cta.back": "Back to Benefits",

"blackcard.guesthint": "สำหรับผู้สนใจ: สิทธิ์นี้ใช้ระบบพิจารณา กรุณาเริ่มจาก Premium หรือแจ้งทีมเพื่อประเมินความเหมาะสม",

"blackcard.roleline.guest": "ROLE: Guest — View only",
"blackcard.roleline.member": "ROLE: Member — Eligible for screening",
"blackcard.roleline.vip": "ROLE: VIP — Priority screening",
"blackcard.roleline.blackcard": "ROLE: Black Card — Highest tier",
"blackcard.roleline.admin": "ROLE: Admin — Review mode",

"blackcard.flow.h": "From Premium to Black Card",
"blackcard.flow.p": "Black Card ไม่ใช่ “อัปเกรด” แต่คือ “การยอมรับความสัมพันธ์” ที่เกิดจากความต่อเนื่อง ความชัดเจน และมาตรฐานการใช้บริการ",
"blackcard.flow.s1.h": "Premium (Baseline)",
"blackcard.flow.s1.p": "เข้าระบบเต็มรูปแบบ • ต่อเนื่อง • รู้จักกันจริง",
"blackcard.flow.s2.h": "Signal & Screening",
"blackcard.flow.s2.p": "ระบบดูความเหมาะสม • ความสม่ำเสมอ • มารยาทในการใช้งาน",
"blackcard.flow.s3.h": "Invitation Only",
"blackcard.flow.s3.p": "เมื่อถึงเวลาที่เหมาะสม ทีมจะติดต่อ / เปิดทางให้คุณเอง",
"blackcard.flow.note": "หมายเหตุ: Black Card อาจมีการปรับเงื่อนไขตามช่วงเวลา และอยู่ภายใต้ดุลยพินิจของผู้ก่อตั้ง",

"blackcard.benefits.h": "What You Receive",
"blackcard.benefits.p": "สิทธิ์ที่ให้ “ความต่อเนื่อง” และ “ความเร็ว” แบบสูงสุด — แต่ยังคงมาตรฐานและความปลอดภัยของระบบ",

"blackcard.b1.h": "All Telegram Access",
"blackcard.b1.p": "เข้ากลุ่มทุกระดับที่เกี่ยวข้องกับสมาชิก SVIP (ตามระบบและความเหมาะสม)",
"blackcard.b2.h": "Drive & Archive",
"blackcard.b2.p": "เข้าถึงคลังข้อมูล/อัปเดตที่ระบบเปิดให้กับระดับสูงสุดของสมาชิก",
"blackcard.b3.h": "Highest Priority",
"blackcard.b3.p": "ความสำคัญสูงสุดในการประสานงาน — แต่ยังอยู่บนกติกาและมาตรฐานเดียวกัน",

"blackcard.terms.k1": "Access status",
"blackcard.terms.v1": "SVIP",
"blackcard.terms.k2": "Period",
"blackcard.terms.v2": "5 years",
"blackcard.terms.k3": "Fee",
"blackcard.terms.v3": "25,000 THB",

"blackcard.approval.h": "Approval & Authority",
"blackcard.approval.p": "Black Card คือพื้นที่ที่เราปกป้องมาตรฐานของสมาชิกระดับสูงสุด ดังนั้นการเข้าถึงจะเกิดขึ้นเมื่อ “เหมาะสม” เท่านั้น",
"blackcard.approval.q": "ผมไม่ให้ Black Card เพราะใคร “จ่ายไหว” — ผมให้เพราะคุณ “เหมาะสม”",
"blackcard.approval.by": "— Per (Owner)",
"blackcard.approval.lock": "การชำระเงินอาจต้องผ่านการยืนยันตัวตน/เงื่อนไขของระบบ และอยู่ภายใต้ดุลยพินิจของทีม",

"blackcard.footer.note": "Note: สิทธิ์สามารถปรับตามช่วงเวลา • ระบบ • และความเหมาะสมของสมาชิก"
 });
  /* =====================================================
     GLOBAL UI
     ===================================================== */
  Object.assign(D.th, {
    "brand.owner": "Per (Owner)",
    "ui.ok": "ตกลง",
    "ui.cancel": "ยกเลิก",
    "ui.close": "ปิด",
    "ui.loading": "กำลังโหลด...",
    "ui.error": "เกิดข้อผิดพลาด",
  });

  Object.assign(D.en, {
    "brand.owner": "Per (Owner)",
    "ui.ok": "OK",
    "ui.cancel": "Cancel",
    "ui.close": "Close",
    "ui.loading": "Loading...",
    "ui.error": "Something went wrong",
  });

  Object.assign(D.zh, {
    "brand.owner": "Per（Owner）",
    "ui.ok": "确定",
    "ui.cancel": "取消",
    "ui.close": "关闭",
    "ui.loading": "加载中…",
    "ui.error": "发生错误",
  });

  Object.assign(D.jp, {
    "brand.owner": "Per（Owner）",
    "ui.ok": "OK",
    "ui.cancel": "キャンセル",
    "ui.close": "閉じる",
    "ui.loading": "読み込み中…",
    "ui.error": "エラーが発生しました",
  });

  /* =====================================================
     COMMON LABELS / CTA (ใช้ร่วมทุกหน้า pay)
     ===================================================== */
  Object.assign(D.th, {
    "label.customer": "ชื่อลูกค้า",
    "label.date": "วันที่ใช้บริการ",
    "label.model": "ชื่อนายแบบ",
    "label.service_type": "ประเภทงาน",
    "label.net_amount": "จำนวนเงินสุทธิ",

    "cta.promptpay": "ชำระโดย scan QR code",
    "cta.bank": "โอนผ่านบัญชีธนาคาร",
    "cta.card": "ชำระด้วยบัตรเครดิต ผ่าน PayPal (มีค่าดำเนินการและ service fee 4%)",
    "cta.pay_now": "ดำเนินการชำระเงิน",
  });

  Object.assign(D.en, {
    "label.customer": "Customer",
    "label.date": "Service Date",
    "label.model": "Model",
    "label.service_type": "Service Type",
    "label.net_amount": "Net Amount",

    "cta.promptpay": "Pay via QR Code",
    "cta.bank": "Bank Transfer",
    "cta.card": "Pay by Credit Card via PayPal (4% service fee)",
    "cta.pay_now": "Proceed to Payment",
  });

  Object.assign(D.zh, {
    "label.customer": "客户",
    "label.date": "服务日期",
    "label.model": "模特",
    "label.service_type": "服务类型",
    "label.net_amount": "应付金额",

    "cta.promptpay": "扫码支付",
    "cta.bank": "银行转账",
    "cta.card": "通过 PayPal 使用信用卡付款（4% 服务费）",
    "cta.pay_now": "继续付款",
  });

  Object.assign(D.jp, {
    "label.customer": "お客様名",
    "label.date": "ご利用日",
    "label.model": "モデル",
    "label.service_type": "サービス内容",
    "label.net_amount": "お支払い金額",

    "cta.promptpay": "QRコードで支払う",
    "cta.bank": "銀行振込",
    "cta.card": "PayPal経由でクレジットカード決済（手数料4%）",
    "cta.pay_now": "支払いに進む",
  });

  /* =====================================================
     PAY / COURSE (Luxury – Per voice)
     ===================================================== */
  Object.assign(D.th, {
    "pay.course.kicker": "MMD PRIVÉ · COURSE PAYMENT",
    "pay.course.title": "ชำระค่าคอร์สงาน private",
    "pay.course.subtitle": "หน้านี้ออกแบบสำหรับการชำระเงินโดยตรง เป็นความลับ และ Per เป็นคนดูแลเองทั้งหมด",

    "pay.course.section.plan": "แผนชำระ",
    "pay.course.plan.30": "มัดจำ 30%",
    "pay.course.plan.70": "ชำระก่อนเริ่มงาน 70%",
    "pay.course.plan.100": "ชำระครบ 100%",

    "pay.course.section.details": "รายละเอียดคอร์ส",
    "pay.course.section.methods": "ช่องทางชำระเงิน",
    "pay.course.section.summary": "สรุปยอดชำระ",

    "pay.course.promptpay.hint": "ระบบจะเปิด promptpay.io ตามยอดที่ต้องชำระ",

    "pay.course.bank.title": "🎗 KTB Bank",
    "pay.course.bank.th": "ธ. กรุงไทย",
    "pay.course.bank.accountName": "ชื่อบัญชี: ธัชชะ ป.",
    "pay.course.bank.accountNo": "เลขบัญชี: 1420335898",
  });

  Object.assign(D.en, {
    "pay.course.kicker": "MMD PRIVÉ · COURSE PAYMENT",
    "pay.course.title": "Private Course Payment",
    "pay.course.subtitle": "A direct, confidential payment page curated and managed by Per.",
  });

  Object.assign(D.zh, {
    "pay.course.kicker": "MMD PRIVÉ · COURSE PAYMENT",
    "pay.course.title": "私人课程付款",
    "pay.course.subtitle": "用于直接且保密的付款页面，由 Per 亲自设计与管理。",
  });

  Object.assign(D.jp, {
    "pay.course.kicker": "MMD PRIVÉ · COURSE PAYMENT",
    "pay.course.title": "プライベートコースのお支払い",
    "pay.course.subtitle": "Per が直接設計・管理する、機密性の高い決済ページです。",
  });

  /* =====================================================
     HELPERS / INTERNAL NOTES
     ===================================================== */
  Object.assign(D.th, {
    "membership.helper.blackcard":
      "Black Card เป็นสถานะการเข้าถึงแบบความสัมพันธ์ ไม่ใช่แพ็กเกจที่สามารถสมัครหรือซื้อได้โดยตรง",
    "blackcard.helper.premium":
      "คุณอยู่ในระดับ Premium หากใช้งานต่อเนื่องและเหมาะสม Per จะพิจารณาสถานะเพิ่มเติมตามดุลยพินิจ",
    "blackcard.helper.vip":
      "คุณอยู่ในกลุ่มที่ระบบให้ความสำคัญ Per จะประเมินการเข้าถึงในระดับที่เหมาะสมต่อไป",
  });

  Object.assign(D.en, {
    "blackcard.internal.note":
      "Black Card access is granted manually by owner only. Do not disclose criteria or promise eligibility.",
  });

  /* =====================================================
     MEMBERSHIP / BLACK CARD (Structure page)
     ===================================================== */
  Object.assign(D.th, {
    "membership.title": "โครงสร้างสมาชิก",
    "membership.subtitle": "เลือกการเข้าถึงที่เหมาะกับคุณ",
    "membership.helper": "หน้านี้เป็นข้อมูลแพ็กเกจ ไม่ใช่หน้าชำระเงิน",

    "pkg.7days.title": "7 Days Guest Pass",
    "pkg.7days.desc": "ทดลองระบบและบรรยากาศ ไม่ถือเป็นสถานะสมาชิก",
    "pkg.7days.desc.m": "ทดลองระบบ · 7 วัน",

    "pkg.standard.title": "Standard",
    "pkg.standard.desc": "เริ่มใช้งานอย่างเป็นระบบ เหมาะสำหรับการใช้งานทั่วไป",
    "pkg.standard.desc.m": "เริ่มใช้งาน",

    "pkg.premium.title": "Premium",
    "pkg.premium.desc": "สำหรับผู้ใช้งานต่อเนื่อง ลำดับความสำคัญสูงขึ้น",
    "pkg.premium.desc.m": "ใช้งานต่อเนื่อง",

    "cta.manage": "จัดการสถานะสมาชิก",

    "black.title": "Black Card",
    "black.subtitle": "ไม่ใช่ทุกคนจะเข้าถึงได้",
    "black.statement": "Black Card ไม่ได้เปิดให้สมัครทั่วไป และไม่รับประกันการอนุมัติ",
    "black.statement.m": "Invite-only · Subject to review",
    "black.cta": "เข้าสู่ขั้นตอนการพิจารณา",
  });

  Object.assign(D.en, {
    "membership.title": "Membership Structure",
    "membership.subtitle": "Choose the level that fits your usage",
    "membership.helper": "This page explains packages. It is not a payment page.",

    "pkg.7days.title": "7 Days Guest Pass",
    "pkg.7days.desc": "Try the system. Not a membership.",
    "pkg.7days.desc.m": "7-day trial",

    "pkg.standard.title": "Standard",
    "pkg.standard.desc": "A structured starting point.",
    "pkg.standard.desc.m": "Getting started",

    "pkg.premium.title": "Premium",
    "pkg.premium.desc": "Designed for ongoing use with higher priority.",
    "pkg.premium.desc.m": "Ongoing use",

    "cta.manage": "Manage membership status",

    "black.title": "Black Card",
    "black.subtitle": "Access is considered",
    "black.statement": "Black Card is invite-only and subject to review.",
    "black.statement.m": "Invite-only",
    "black.cta": "Proceed to consideration",
  });

  Object.assign(D.zh, {
    "membership.title": "会员结构",
    "membership.subtitle": "选择适合您的访问级别",
    "membership.helper": "本页面为方案说明，并非付款页面。",

    "pkg.7days.title": "7 天体验",
    "pkg.7days.desc": "体验系统，不属于正式会员。",
    "pkg.7days.desc.m": "7 天体验",

    "pkg.standard.title": "Standard",
    "pkg.standard.desc": "系统化的入门选择。",
    "pkg.standard.desc.m": "入门",

    "pkg.premium.title": "Premium",
    "pkg.premium.desc": "适合持续使用，优先级更高。",
    "pkg.premium.desc.m": "持续使用",

    "cta.manage": "管理会员状态",

    "black.title": "Black Card",
    "black.subtitle": "仅限受邀",
    "black.statement": "Black Card 需审核，不保证通过。",
    "black.statement.m": "仅限受邀",
    "black.cta": "进入审核流程",
  });

  Object.assign(D.jp, {
    "membership.title": "メンバーシップ構成",
    "membership.subtitle": "利用に合ったアクセスを選択",
    "membership.helper": "このページはプラン説明であり、決済ページではありません。",

    "pkg.7days.title": "7日ゲストパス",
    "pkg.7days.desc": "システム体験（正式メンバーシップではありません）。",
    "pkg.7days.desc.m": "7日トライアル",

    "pkg.standard.title": "Standard",
    "pkg.standard.desc": "整った導入プラン。",
    "pkg.standard.desc.m": "はじめる",

    "pkg.premium.title": "Premium",
    "pkg.premium.desc": "継続利用向け（優先度が上がります）。",
    "pkg.premium.desc.m": "継続利用",

    "cta.manage": "メンバー状況を管理",

    "black.title": "Black Card",
    "black.subtitle": "誰でも入れるわけではありません",
    "black.statement": "Black Card は招待制で、審査があり承認を保証しません。",
    "black.statement.m": "招待制 · 審査あり",
    "black.cta": "審査に進む",
  });

  /* =====================================================
     DUETS VOL.3 (Poster / package copy)
     ===================================================== */
  Object.assign(D.th, {
    "duets.slogan": "Discreet by design, Elegant by choice.",
    "duets.package": "PACKAGE MMD DUETS VOL.3",
    "duets.dated": "ลงวันที่",
    "duets.credit1": "บทภาพยนตร์เรื่องสั้นโดย เปอร์",
    "duets.credit2": "กำกับภาพโดย เปอร์",
    "duets.pill.proven": "พิสูจน์มาแล้วกับตา · 2 ครั้ง",

    "duets.why.title": "คู่นี้ดียังไง ?",
    "duets.why.p1":
      "เปอร์มองว่ามันคือเคมีที่เข้า ต้องบอกอย่างนี้ก่อน คือเราดูไม่ออกเลยว่านิสัยจริงๆใครเป็นยังไง ใน Trust Me เปอร์ถึงบอกว่าอย่าเชื่อในสิ่งที่เห็นแค่เปลือก ให้เชื่อรีวิวที่เกิดขึ้นจริง หรือเชื่อที่เปอร์บอกดีที่สุด",
    "duets.why.p2":
      "บอกเลยว่างานนี้ เห็น Kenji จะดูเหมือนเจ้าชู้ คุมเกม แต่ไม่ใช่เลย TarT ต่างหากที่ร้ายที่สุด คุณเชื่อเปอร์ไหมล่ะ​?",

    "duets.tier.kenji": "VIP — EMs11-Kenji",
    "duets.tier.tart": "Standard — Tar T",

    "duets.quote.kenji":
      "“ผมรู้ตัวว่าชอบอะไรไม่ชอบอะไร กลัวจะเจ็บอีกไหมก็กลัว แต่ถ้าใช่ก็ไม่อายที่จะแสดงความรู้สึกออกไป ถ้ามีโอกาส เข้าหาแบบไม่ลังเลแน่นอนครับ”",
    "duets.quote.tart":
      "“ผมเคยสดใสกว่านี้… ผมเห็นกับตาตัวเองเลย สายตาของเขามุ่งมั่นแน่วแน่ เหงื่อทุกหยดทุ่มเท ไม่มีถอย”",

    "duets.key.small1": "สมัครสมาชิกไพรเวท MMD Privé",
    "duets.key.small2": "ดูรูปเต็มๆ · ในกลุ่ม Telegram Premium",
    "duets.key.small3": "Story-driven duo scenes — unseen.",
  });

  Object.assign(D.en, {
    "duets.slogan": "Discreet by design, Elegant by choice.",
    "duets.package": "PACKAGE MMD DUETS VOL.3",
    "duets.dated": "Dated",
    "duets.credit1": "Short film screenplay by Per",
    "duets.credit2": "Cinematography by Per",
    "duets.pill.proven": "Proven · 2 times",

    "duets.why.title": "Why this couple?",
    "duets.why.p1":
      "For me, it’s chemistry. You can’t tell who someone is from the surface. In Trust Me, I always say: don’t believe what you see—believe what’s proven, and believe what I tell you.",
    "duets.why.p2":
      "You may think Kenji is a flirt who controls the game—but he isn’t. Tart is the most dangerous one. Do you trust me?",

    "duets.tier.kenji": "VIP — EMs11-Kenji",
    "duets.tier.tart": "Standard — Tar T",

    "duets.quote.kenji":
      "“I know what I like and what I don’t. I’m scared of getting hurt again—sure. But if it’s right, I’m not ashamed to show it. If I get the chance, I’ll go in without hesitation.”",
    "duets.quote.tart":
      "“I used to be brighter than this… I saw it with my own eyes—his gaze was unwavering. Every drop of sweat was a choice. No backing down.”",

    "duets.key.small1": "Apply for MMD Privé Private Membership",
    "duets.key.small2": "See the full set · Telegram Premium group",
    "duets.key.small3": "Story-driven duo scenes — unseen.",
  });

  Object.assign(D.zh, {
    "duets.slogan": "Discreet by design, Elegant by choice.",
    "duets.package": "PACKAGE MMD DUETS VOL.3",
    "duets.dated": "日期",
    "duets.credit1": "短片剧本：Per",
    "duets.credit2": "摄影：Per",
    "duets.pill.proven": "亲眼见证 · 2 次",

    "duets.why.title": "为什么是这对？",
    "duets.why.p1":
      "在我看来，这是化学反应。光看表面，你永远猜不出一个人的真实。Trust Me 里我一直说：别信你看到的外壳，要信真实发生过的评价，或直接信我。",
    "duets.why.p2":
      "你可能以为 Kenji 花心、很会控场——但不是。最危险的其实是 Tart。你信我吗？",

    "duets.tier.kenji": "VIP — EMs11-Kenji",
    "duets.tier.tart": "Standard — Tar T",

    "duets.quote.kenji":
      "“我很清楚自己喜欢什么、不喜欢什么。怕不怕再受伤？当然怕。但如果是对的，我不怕表达。只要有机会，我一定会毫不犹豫地靠近。”",
    "duets.quote.tart":
      "“我以前比现在更阳光… 但我亲眼看到，他的眼神坚定到不可动摇。每一滴汗都是全力以赴，从不退缩。”",

    "duets.key.small1": "申请加入 MMD Privé 私密会员",
    "duets.key.small2": "查看完整照片 · Telegram Premium 群组",
    "duets.key.small3": "故事驱动的双人场景——未公开。",
  });

  Object.assign(D.jp, {
    "duets.slogan": "Discreet by design, Elegant by choice.",
    "duets.package": "PACKAGE MMD DUETS VOL.3",
    "duets.dated": "日付",
    "duets.credit1": "短編脚本：Per",
    "duets.credit2": "撮影：Per",
    "duets.pill.proven": "この目で見た · 2回",

    "duets.why.title": "Why this couple?",
    "duets.why.p1":
      "私にとっては“相性”です。表面だけでは本当の性格は分からない。Trust Me でも言ってる—見えるものだけを信じないで。実際に起きたレビューか、私の言葉を信じて。",
    "duets.why.p2":
      "Kenji が遊び人で主導権を握るタイプに見えるかもしれない。でも違う。危ないのは Tart のほう。私を信じる？",

    "duets.tier.kenji": "VIP — EMs11-Kenji",
    "duets.tier.tart": "Standard — Tar T",

    "duets.quote.kenji":
      "“好き嫌いは自分で分かってる。もう傷つきたくないって怖さもある。でも、正しい相手なら気持ちは隠さない。チャンスがあるなら迷わず近づく。”",
    "duets.quote.tart":
      "“前はもっと明るかった…でもこの目で見た。彼の視線は揺るがなかった。汗の一滴一滴が覚悟で、引かなかった。”",

    "duets.key.small1": "MMD Privé プライベート会員にสมัคร",
    "duets.key.small2": "全写真を見る · Telegram Premium グループ",
    "duets.key.small3": "物語主導のデュオシーン—未公開。",
  });
  // Personal Friend Referral LV15 — consent-first, model-to-model copy.
  Object.assign(D.th, {
    "partner.recommend.skip": "ข้ามไปเนื้อหา",
    "partner.recommend.loading": "กำลังเตรียมหน้า",
    "partner.recommend.imageFallback": "ภาพโหลดไม่สำเร็จ เนื้อหาและปุ่มยังใช้งานได้ครับ",
    "partner.recommend.hero.title": "แนะนำเพื่อน",
    "partner.recommend.hero.accent": "ให้ MMD รู้จัก",
    "partner.recommend.hero.body": "สำหรับนายแบบที่อยากแนะนำเพื่อนให้ MMD รู้จัก ถ้าเจ้าตัวรับรู้และโอเค ส่งข้อมูลสั้น ๆ มาเริ่มคุยกันได้เลยครับ",
    "partner.recommend.send": "ส่งข้อมูลให้ MMD",
    "partner.recommend.seeSteps": "ดู 3 ขั้นตอน",
    "partner.recommend.reassurance": "เจ้าตัวรับรู้ก่อน · เลือกวิธีติดต่อได้",
    "partner.recommend.steps.title": "เริ่มง่าย ๆ ใน 3 ขั้นตอน",
    "partner.recommend.step1.label": "คุยกับเพื่อน",
    "partner.recommend.step2.label": "เตรียมข้อมูล",
    "partner.recommend.step3.label": "เลือกวิธีคุย",
    "partner.recommend.step1.title": "ให้เพื่อนรับรู้ก่อน",
    "partner.recommend.step1.body": "บอกเพื่อนว่าคุณอยากแนะนำให้ MMD รู้จัก แล้วตกลงกันว่าจะส่งข้อมูลส่วนไหนครับ",
    "partner.recommend.step2.title": "เริ่มจากข้อมูลสั้น ๆ",
    "partner.recommend.step2.body": "ชื่อเล่น รูปปัจจุบันหรือโปรไฟล์สาธารณะ ความสัมพันธ์ของคุณกับเพื่อน และวิธีติดต่อที่เจ้าตัวสะดวกครับ",
    "partner.recommend.step3.title": "เลือกวิธีติดต่อที่สบายใจ",
    "partner.recommend.step3.body": "ให้ MMD คุยผ่านคุณก่อน หรือติดต่อเจ้าตัวโดยตรงตามที่ตกลงกันไว้ได้ครับ",
    "partner.recommend.faq.title": "ก่อนส่งข้อมูล",
    "partner.recommend.faq.after.title": "หลังส่งแล้วเกิดอะไรขึ้น?",
    "partner.recommend.faq.after.body": "MMD จะดูข้อมูลเบื้องต้นและติดต่อกลับ เพื่อบอกว่าขั้นถัดไปควรคุยผ่านคุณหรือคุยกับเจ้าตัวโดยตรงครับ",
    "partner.recommend.faq.care.title": "ข้อมูลได้รับการดูแลอย่างไร?",
    "partner.recommend.faq.care.body": "เจ้าตัวเลือกข้อมูลที่เปิดเผย วิธีติดต่อ และจังหวะการคุยได้ MMD ดูข้อมูลเท่าที่จำเป็นต่อการพิจารณาและประสานงานครับ",
    "partner.recommend.faq.work.title": "คุยเรื่องงานและเงื่อนไขเมื่อไร?",
    "partner.recommend.faq.work.body": "เมื่อมีงานที่เหมาะ MMD จะสรุปบทบาท ขอบเขต และเงื่อนไขให้ผู้เกี่ยวข้องเข้าใจก่อนเริ่มงานครับ",
    "partner.recommend.agency.title": "ดูแลนายแบบในฐานะโมเดลลิ่ง?",
    "partner.recommend.agency.body": "คุยเรื่องรายชื่อ เรท งาน และข้อตกลง ผ่านเส้นทางสำหรับผู้จัดการหรือเอเจนซีครับ",
    "partner.recommend.agency.cta": "ไปหน้าโมเดลลิ่ง",
    "partner.recommend.dock.label": "พร้อมแนะนำเพื่อน?",
    "partner.recommend.partnerHome": "หน้า Partner",
    "partner.recommend.steps.label": "ขั้นตอนแนะนำเพื่อน"
});

  // Partner introduction LV15 — audience, MMD reference rates, and local LINE draft.
  Object.assign(D.th, {
    "partner.referral.skip": "ข้ามไปดูเรท",
    "partner.referral.loading": "กำลังเตรียมหน้า",
    "partner.referral.partnerHome": "หน้า Partner",
    "partner.referral.menu.label": "เมนู Partner",
    "partner.referral.menu.pages": "หน้าอื่นของ Partner",
    "partner.referral.menu.fee": "ค่าแนะนำ",
    "partner.referral.imageFallback": "ภาพโหลดไม่สำเร็จ เนื้อหาและปุ่มยังใช้งานได้ครับ",
    "partner.referral.hero.audience": "ผู้แนะนำ · ผู้ดูแล · โมเดลลิ่ง",
    "partner.referral.hero.title": "แนะนำนายแบบ",
    "partner.referral.hero.accent": "คุยเรทกับเปอร์ให้ชัด",
    "partner.referral.hero.body": "ขอให้เจ้าตัวรับรู้ก่อน แล้วบอกว่าพี่เป็นผู้แนะนำหรือผู้ดูแล เราคุยหน้าที่และเรทให้ตรงกันก่อนเริ่มครับ",
    "partner.referral.send": "ส่งข้อมูลให้เปอร์",
    "partner.referral.seeRates": "ดูเรท",
    "partner.referral.hero.reassurance": "เจ้าตัวยินยอม · ตกลงบทบาทก่อนเริ่ม",
    "partner.referral.rates.reference": "เรทอ้างอิง MMD",
    "partner.referral.rates.title": "ค่าตอบแทนสำหรับผู้แนะนำ",
    "partner.referral.rates.direction": "ค่าแนะนำครั้งเดียวหรือ Bridge ที่ MMD ตกลงจ่ายแยกให้ผู้แนะนำหรือผู้ดูแล",
    "partner.referral.rates.caption": "ค่าตอบแทนอ้างอิงสำหรับผู้แนะนำ แยกตาม Tier และรูปแบบความร่วมมือ",
    "partner.referral.rates.contactHeader": "ค่าแนะนำครั้งเดียว",
    "partner.referral.rates.bridgeHeader": "ประสานต่อ",
    "partner.referral.rates.individual": "ตกลงรายคน",
    "partner.referral.rates.orIndividual": "หรือรายคน",
    "partner.referral.rates.note": "เปอร์จะยืนยันเรทจริง ฐานคำนวณ หน้าที่ และจำนวนงานหรือช่วงเวลาที่ครอบคลุมไว้ใน Agreement / MY Partner ก่อนเริ่มครับ",
    "partner.referral.rates.fullLink": "ดูเรทตามบทบาทและเงื่อนไข",
    "partner.referral.methods.title": "วิธีตกลงค่าตอบแทน",
    "partner.referral.methods.label": "รูปแบบค่าตอบแทน",
    "partner.referral.methods.bridge.tab": "ประสานต่อ",
    "partner.referral.methods.contact.tab": "เปิดคอนแทค",
    "partner.referral.methods.contact.sub": "ครั้งเดียว",
    "partner.referral.methods.copartner.tab": "ราคารวม",
    "partner.referral.methods.profit.tab": "แบ่งกำไร",
    "partner.referral.methods.bridge.title": "ประสานงานต่อในบทบาทที่ตกลง",
    "partner.referral.methods.bridge.body": "ช่วยดูบรีฟ คิว และการเปลี่ยนแปลงตามหน้าที่ที่รับไว้ ยืนยันเปอร์เซ็นต์ ฐานคำนวณ และช่วงงานก่อนเริ่ม จ่ายเมื่องานและการชำระเงินครบเงื่อนไขครับ",
    "partner.referral.methods.contact.title": "เปิดคอนแทคที่เจ้าตัวอนุญาต",
    "partner.referral.methods.contact.body": "เหมาะกับการแนะนำครั้งเดียว เมื่อเจ้าตัวอนุญาตให้ติดต่อและตรวจคอนแทคตรงกันแล้ว MMD จ่ายค่าแนะนำครั้งเดียวตามที่ตกลงไว้ครับ",
    "partner.referral.methods.copartner.title": "ราคารวมต้องคุยโครงสร้างก่อน",
    "partner.referral.methods.copartner.body": "หากจะเสนอราคา Model + Partner ขอคุยค่าตัว ส่วนของผู้ดูแล หน้าที่ และราคาที่ลูกค้าจะจ่ายจริงก่อน เปอร์จะพิจารณาตามขอบเขตงานและบริการ แล้วตกลงเป็นรายดีลครับ",
    "partner.referral.methods.profit.title": "แบ่งกำไรตามข้อตกลงของโครงการ",
    "partner.referral.methods.profit.body": "ตกลงรายได้ ต้นทุนที่นับรวม และสัดส่วนแบ่งกำไรก่อนเริ่มแต่ละโครงการ จ่ายเมื่องานและยอดรับครบตามข้อตกลงครับ",
    "partner.referral.methods.pricing": "สำหรับการดูแลต่อเนื่อง เปอร์อยากเริ่มคุยจากส่วนแบ่งเป็นเปอร์เซ็นต์ตามหน้าที่ ให้ราคาเป็นธรรม ขายได้จริง และมีโอกาสร่วมงานกันระยะยาวครับ",
    "partner.referral.pricing.title": "ราคาต้องขายได้ และเป็นธรรมกับทุกฝ่าย",
    "partner.referral.pricing.intro": "ผมขอคุยเรื่องราคาให้ตรงกันก่อนครับ การบวกส่วนของตัวเองเข้าไปในเรทโมเดล แล้วส่งยอดรวมมาให้เอเจนซีขายต่อ โดยไม่คุยโครงสร้างราคาและเงื่อนไขที่เสนอผ่านช่องทางอื่น เป็นการผลักภาระเรื่องราคาและความเชื่อมั่นมาให้เอเจนซี",
    "partner.referral.pricing.investment": "MMD ลงทุนสูงทั้งการหาลูกค้าที่มีกำลังจ่าย การประสานงาน และการดูแลประสบการณ์ของลูกค้า เพื่อสร้างโอกาสให้นายแบบและ Partner เข้าถึงงานที่มีมูลค่าสูงขึ้น ราคาจึงต้องเผื่อให้ทุกฝ่ายทำหน้าที่ของตัวเองได้อย่างเหมาะสม",
    "partner.referral.pricing.channels": "ถ้านายแบบคนเดียวกันถูกเสนอหลายช่องทาง แล้วลูกค้าพบราคาที่ต่ำกว่ามากในงานที่มีขอบเขตและเงื่อนไขใกล้เคียงกัน ลูกค้าย่อมตั้งคำถามกับ MMD เราต้องอธิบายได้ว่าราคาต่างกันเพราะอะไรและลูกค้าได้รับคุณค่าเพิ่มตรงไหน",
    "partner.referral.pricing.trust": "เมื่อราคาถูกบวกซ้อนหลายชั้นจนยอดที่ลูกค้าจ่ายห่างจากยอดที่นายแบบได้รับมาก โดยไม่มีหน้าที่หรือบริการรองรับ ความรู้สึกของทั้งลูกค้าและนายแบบย่อมได้รับผลกระทบ ความเชื่อมั่นที่เสียไปอาจทำให้ทุกฝ่ายเสียโอกาสระยะยาว",
    "partner.referral.pricing.percentage": "ผมจึงอยากเริ่มจากการตกลงแบ่งเปอร์เซ็นต์ตามหน้าที่และฐานคำนวณที่ชัดเจน ส่วนของ Partner ต่อหนึ่งงานอาจลดลง เพื่อให้ราคาเหมาะสมและเพิ่มโอกาสให้นายแบบได้งานต่อเนื่องมากขึ้นครับ",
    "partner.referral.pricing.partnership": "การติดต่อโมเดล ผมทำเองได้ แต่ผมเลือกทำงานกับ Partner เพื่อแบ่งหน้าที่อย่างมืออาชีพ และใช้เวลากับการหาลูกค้าและดูแลลูกค้าให้ดี การร่วมงานกันจึงต้องเคารพต้นทุนและหน้าที่ของกันและกัน ตั้งราคาที่ขายได้จริง และไม่เอากำไรของฝ่ายเดียวเป็นตัวตั้งจนลูกค้า นายแบบ และเอเจนซีต้องเสียประโยชน์",
    "partner.referral.methods.partnerNote": "ถ้ารับหน้าที่ประสานต่อ ให้ใช้ MY Partner เพื่อยืนยันข้อตกลงและติดตามงาน",
    "partner.referral.methods.partnerLink": "เปิด MY Partner",
    "partner.referral.faq.title": "คุยให้เข้าใจก่อนเริ่ม",
    "partner.referral.faq.types.title": "Partner 4 ประเภทของหน้านี้",
    "partner.referral.faq.types.managementTitle": "Management Partner",
    "partner.referral.faq.types.management": "ผู้ดูแลนายแบบจริง ประสานบรีฟ คิว คุณภาพ และความพร้อม",
    "partner.referral.faq.types.contactTitle": "Contact Provider",
    "partner.referral.faq.types.contact": "ผู้เชื่อมคอนแทคที่เจ้าตัวอนุญาตให้ติดต่อ",
    "partner.referral.faq.types.personalTitle": "Personal Referral",
    "partner.referral.faq.types.personal": "ผู้แนะนำเพื่อนหรือคนรู้จักเป็นการส่วนตัว",
    "partner.referral.faq.types.highProfileTitle": "High-profile Referral",
    "partner.referral.faq.types.highProfile": "เคสที่ต้องดูแลชื่อเสียง ข้อมูล และความเป็นส่วนตัวเป็นพิเศษ",
    "partner.referral.faq.types.distinction": "ประเภท Partner บอกความสัมพันธ์และลักษณะการดูแล ส่วนค่าตอบแทนให้ตกลงตามหน้าที่ของแต่ละดีลครับ",
    "partner.referral.faq.money.title": "เรทโมเดล ค่าแนะนำ และ Agency Fee",
    "partner.referral.faq.money.modelTitle": "เรทโมเดล / ราคา Model + Partner",
    "partner.referral.faq.money.modelBody": "เรทโมเดลคือราคางานของนายแบบ หากรวมส่วนของผู้ดูแลมาแล้ว ขอคุยส่วนที่รวมอยู่ หน้าที่ และขอบเขตงานกับเปอร์ก่อนยืนยันราคาเป็นรายดีลครับ",
    "partner.referral.faq.money.referrerTitle": "ค่าตอบแทนผู้แนะนำ",
    "partner.referral.faq.money.referrerBody": "ค่าแนะนำครั้งเดียวหรือ Bridge ตามข้อตกลง แยกให้ชัดจากส่วนผู้ดูแลที่รวมอยู่ในราคา Co-Partner แล้ว เพื่อไม่คิดค่าตอบแทนหน้าที่เดียวกันซ้ำครับ",
    "partner.referral.faq.money.mmdTitle": "Agency Fee ของ MMD",
    "partner.referral.faq.money.mmdBody": "ในดีลที่ราคา Model + Partner รวมส่วนของผู้ดูแลแล้ว Agency Fee ที่ตกลงสำหรับ MMD เป็นส่วนที่ MMD เก็บไว้ ไม่ต้องนำมาแบ่ง Partner อีกครับ",
    "partner.referral.faq.roles.title": "ผู้แนะนำมาจากบทบาทไหนได้บ้าง?",
    "partner.referral.role.model": "นายแบบแนะนำนายแบบ",
    "partner.referral.role.model.body": "ขออนุญาตเพื่อน เชื่อมคุย และติดตามบรีฟตามที่รับปาก",
    "partner.referral.role.client": "ลูกค้าแนะนำนายแบบ",
    "partner.referral.role.client.body": "แจ้งความสัมพันธ์และความยินยอม แยกบทบาทประสานออกจากการจ้าง โดย MMD พิจารณาการร่วมงาน",
    "partner.referral.role.friend": "เพื่อนแนะนำเพื่อน",
    "partner.referral.role.friend.body": "เชื่อมคุยและช่วยตอบคำถาม โดยให้เพื่อนตัดสินใจได้อย่างสบายใจ",
    "partner.referral.role.acquaintance": "คนรู้จักทั่วไป",
    "partner.referral.role.acquaintance.body": "ยืนยันที่มาคอนแทคและช่วยประสานตามที่ตกลง",
    "partner.referral.role.scout": "Talent Scout อิสระ",
    "partner.referral.role.scout.body": "คัดข้อมูล ความพร้อม และคิว ก่อนส่งให้ MMD พิจารณา",
    "partner.referral.role.manager": "ผู้ดูแลนายแบบรายบุคคล",
    "partner.referral.role.manager.body": "ประสานนายแบบ บรีฟ คิว การเปลี่ยนแปลง และการปิดงาน",
    "partner.referral.role.agency": "โมเดลลิ่ง / เอเจนซี",
    "partner.referral.role.agency.body": "ยืนยันสิทธิ์ตัวแทน ราคา หน้าที่ประสาน และขอบเขตการเข้าถึงข้อมูลของแต่ละคน",
    "partner.referral.faq.friend.title": "ถ้าเป็นเพื่อนแนะนำเพื่อนล่ะ?",
    "partner.referral.faq.friend.body": "เลือกช่วยโดยไม่รับค่าตอบแทน ค่าแนะนำครั้งเดียว หรือ Bridge สำหรับสามงานแรกที่เข้าเงื่อนไขได้ โดยคุยและตกลงก่อนงานแรกครับ",
    "partner.referral.faq.friend.link": "ถ้าเป็นนายแบบที่จะแนะนำเพื่อน อ่านทางนี้",
    "partner.referral.faq.jobs.title": "Public / Private ต่างจาก Tier อย่างไร?",
    "partner.referral.faq.jobs.body": "Public และ Private คือประเภทงาน ส่วน Standard, Premium, GWs, EMs และ Secretive คือ Tier ของนายแบบ ทั้งสองเรื่องกำหนดแยกกันครับ",
    "partner.referral.faq.exclusive.title": "Exclusive หมายถึงการดูแลแบบไหน?",
    "partner.referral.faq.exclusive.body": "เป็นการดูแลข้อมูลและการประสานงานอย่างเป็นความลับ โดยเฉพาะ GWs และ EMs นายแบบยังเลือกทำงานที่อื่นได้ตามความสมัครใจครับ",
    "partner.referral.faq.consent.title": "ใครประสานงานและดูแลข้อมูล?",
    "partner.referral.faq.consent.body": "เปอร์เป็นผู้ดูแลและประสานงานหลักของ MMD ขอให้เจ้าตัวยินยอมก่อนส่งข้อมูล และส่งเฉพาะส่วนที่อนุญาตให้คุยต่อครับ",
    "partner.referral.faq.payment.title": "ยืนยันเรทและรับค่าตอบแทนเมื่อไร?",
    "partner.referral.faq.payment.body": "ให้เปอร์ยืนยันเรทจริง ฐานคำนวณ หน้าที่ และช่วงงานใน Agreement / MY Partner ก่อนเริ่ม จ่ายเมื่อเงื่อนไขของรูปแบบนั้นครบถ้วนครับ",
    "partner.referral.faq.payment.link": "อ่าน Partner Terms",
    "partner.referral.routes.label": "เลือกหน้าตามบทบาทของพี่",
    "partner.referral.routes.personal.title": "นายแบบแนะนำเพื่อน",
    "partner.referral.routes.personal.body": "เส้นทางแนะนำเพื่อนแบบส่วนตัว",
    "partner.referral.routes.fee.title": "ผู้แนะนำทุกบทบาท",
    "partner.referral.routes.fee.body": "ดูตารางค่าแนะนำและเงื่อนไข",
    "partner.referral.routes.manager.title": "โมเดลลิ่ง / ผู้จัดการ",
    "partner.referral.routes.manager.body": "ภาพรวมการดูแลนายแบบหลายคน",
    "partner.referral.routes.terms.title": "พร้อมตกลงหน้าที่",
    "partner.referral.routes.terms.body": "อ่านเงื่อนไขก่อนร่วมงาน",
    "partner.referral.compose.title": "เตรียมข้อความคุยกับเปอร์",
    "partner.referral.compose.summary": "กรอกสั้น ๆ แล้วนำข้อความไปส่งใน LINE",
    "partner.referral.compose.intro": "หน้านี้ช่วยเตรียมข้อความให้พี่คัดลอก จากนั้นเปิด LINE วางข้อความ และกดส่งให้เปอร์ด้วยตัวเองครับ",
    "partner.referral.compose.fallback": "คุยกับเปอร์ผ่าน LINE ได้เลยครับ",
    "partner.referral.openLine": "เปิด LINE",
    "partner.referral.form.label": "ข้อมูลสำหรับเตรียมข้อความแนะนำนายแบบ",
    "partner.referral.form.legend": "ข้อมูลเบื้องต้นและความยินยอม",
    "partner.referral.form.role": "บทบาทของพี่",
    "partner.referral.form.role.choose": "เลือกบทบาท",
    "partner.referral.form.tier": "Tier ที่อยากคุย",
    "partner.referral.form.tier.choose": "เลือก Tier",
    "partner.referral.form.unsure": "ยังไม่แน่ใจ ให้เปอร์ช่วยดู",
    "partner.referral.form.method": "รูปแบบที่อยากคุย",
    "partner.referral.form.method.choose": "เลือกรูปแบบ",
    "partner.referral.form.method.bridge": "Bridge — ประสานต่อ",
    "partner.referral.form.method.contact": "เปิดคอนแทคครั้งเดียว",
    "partner.referral.form.method.copartner": "Co-Partner — ราคารวม",
    "partner.referral.form.method.profit": "Profit Share — แบ่งกำไร",
    "partner.referral.form.job": "ประเภทงานที่อยากคุย",
    "partner.referral.form.brief": "รายละเอียดสั้น ๆ",
    "partner.referral.form.brief.placeholder": "เล่าความสัมพันธ์กับนายแบบ ความพร้อม และสิ่งที่อยากคุยกับเปอร์",
    "partner.referral.form.brief.hint": "ส่งเฉพาะข้อมูลที่เจ้าตัวอนุญาต ความยาวไม่เกิน 1,500 ตัวอักษร",
    "partner.referral.form.consent": "เจ้าตัวรับรู้และอนุญาตให้ส่งข้อมูลเพื่อเชื่อมคุยกับ MMD แล้ว",
    "partner.referral.form.prepare": "เตรียมข้อความ",
    "partner.referral.form.draft": "ข้อความสำหรับส่งให้เปอร์",
    "partner.referral.form.copy": "คัดลอกข้อความ",
    "partner.referral.footer.menu": "เมนูท้ายหน้า Partner",
    "partner.referral.dock.label": "มีคนที่อยากแนะนำ?",
    "partner.referral.form.changed": "ข้อมูลเปลี่ยนแล้ว กดเตรียมข้อความอีกครั้งก่อนส่งครับ",
    "partner.referral.form.required": "เลือกข้อมูลที่จำเป็น เติมรายละเอียดสั้น ๆ และยืนยันว่าเจ้าตัวอนุญาตก่อนครับ",
    "partner.referral.message.title": "สวัสดีครับเปอร์ ขอคุยเรื่องแนะนำนายแบบให้ MMD",
    "partner.referral.message.role": "ผู้แนะนำ",
    "partner.referral.message.tier": "Tier นายแบบ",
    "partner.referral.message.method": "รูปแบบที่อยากคุย",
    "partner.referral.message.work": "ประเภทงาน",
    "partner.referral.message.consent": "เจ้าตัวรับรู้และอนุญาตให้เชื่อมคุยแล้ว",
    "partner.referral.message.agreement": "ขอคุยเรท หน้าที่ และเงื่อนไขกับเปอร์ให้ชัดก่อนเริ่มครับ",
    "partner.referral.form.ready": "ข้อความพร้อมแล้ว คัดลอก เปิด LINE แล้ววางและกดส่งด้วยตัวเองครับ",
    "partner.referral.form.copied": "คัดลอกแล้ว เปิด LINE วางข้อความ แล้วกดส่งได้เลยครับ",
    "partner.referral.form.copyFallback": "คัดลอกไม่สำเร็จ เลือกข้อความด้านบนแล้วคัดลอกด้วยตัวเอง จากนั้นเปิด LINE ครับ"
});
})();


;

/* SOURCE: pages/tmib.js */
/* Trust Me in Bangkok — public pages only. Each row is [published source, English, Simplified Chinese]. */
(function (W) {
  "use strict";

  const rows = {
    "meta.concert": ["Trust Me in Bangkok | Our First Concert","Trust Me in Bangkok • Our First Concert","Trust Me in Bangkok｜我们的第一场演唱会"],
    "meta.description": ["ย้อนกลับไปคืนคอนเสิร์ตแรกของ HITO, HIEI, HIRO และ HIMA จากความทรงจำก่อนเข้ามหาวิทยาลัยถึงปีสี่","Relive the first concert HITO, HIEI, HIRO and HIMA went to together, from the days before the entrance exam to their final year.","和 HITO、HIEI、HIRO、HIMA 一起回到第一次结伴听演唱会的夜晚，重温从备考到大四的回忆。"],
    "meta.concertSocial": ["Trust Me in Bangkok · Our First Concert","Trust Me in Bangkok · Our First Concert","Trust Me in Bangkok · 我们的第一场演唱会"],
    "meta.invitation": ["จำคอนเสิร์ตแรกที่เราไปด้วยกันได้ไหม","Remember the first concert we went to together?","还记得我们一起去听的第一场演唱会吗？"],
    "nav.brand": ["MMD Privé Home","MMD Privé home","MMD Privé 首页"],
    "nav.public": ["MMD Public navigation","MMD public navigation","MMD 网站导航"],
    "nav.profiles": ["Profiles","Profiles","个人资料"],
    "nav.request": ["ส่งคำขอ","Send request","提交预约"],
    "nav.membership": ["Membership","Membership","会员"],
    "nav.open": ["เปิดเมนู","Open menu","打开菜单"],
    "nav.home": ["Home","Home","首页"],
    "nav.booking": ["Booking","Booking","预约"],
    "nav.hall": ["Hall","Hall","大厅"],
    "account.label": ["บัญชี MY MMD","MY MMD account","MY MMD 账户"],
    "account.open": ["เปิด MY MMD ในแท็บใหม่","Open MY MMD in a new tab","在新标签页中打开 MY MMD"],
    "account.error": ["ยังตรวจบัญชีไม่ได้","Can’t check account","暂时无法查询账户"],
    "account.retry": ["ลองอีกครั้ง","Try again","重试"],
    "nav.tmib": ["TMIB หน้าแรก","TMIB home","TMIB 首页"],
    "nav.timeline": ["ช่วงเวลา","Timeline","时间线"],
    "nav.first": ["Year One","Year One","大一"],
    "nav.fourth": ["Year Four","Year Four","大四"],
    "nav.chapters": ["Chapters","Chapters","章节"],
    "poster.expand": ["ดูโปสเตอร์ Trust Me in Bangkok แบบเต็ม","View the full Trust Me in Bangkok poster","查看完整的 Trust Me in Bangkok 海报"],
    "poster.scene": ["โปสเตอร์ Trust Me in Bangkok สี่เพื่อนกอดคอกันบนเวที HITO ถือกีตาร์ HIEI ร้องเพลง HIMA พันมือนักมวย และ HIRO เตะสูง","Trust Me in Bangkok poster. Four friends on stage, arms around each other. HITO holds a guitar, HIEI sings, HIMA wears boxing wraps and HIRO kicks high.","Trust Me in Bangkok 海报。四位好友在台上勾肩搭背，HITO 抱着吉他，HIEI 唱歌，HIMA 缠着拳击绷带，HIRO 高踢腿。"],
    "hero.before": ["BEFORE ENTRANCE","BEFORE THE EXAM","入学考试前"],
    "hero.wish": ["ตอนนั้น เราแค่อยาก","All we wanted was","那时候，我们只想"],
    "hero.label": ["Trust Me in Bangkok — ตอนนั้น เราแค่อยากสอบติดที่เดียวกัน","Trust Me in Bangkok — All we wanted was to get into the same school","Trust Me in Bangkok — 那时候，我们只想考进同一所大学"],
    "hero.school": ["สอบติดที่เดียวกัน","to get in together","一起考进同一所大学"],
    "hero.lead": ["HITO, HIEI, HIMA และ HIRO สัญญากันว่าจะเข้ามหาวิทยาลัยการแสดงให้ได้ทั้งสี่คน แล้ววันประกาศผลสอบก็มาถึง…","HITO, HIEI, HIMA and HIRO made a pact. All four of them would get into the same performing arts school. Then the results came out…","HITO、HIEI、HIMA 和 HIRO 约好，四个人要一起考进同一所表演艺术学院。终于，放榜的日子到了……"],
    "opening.watch": ["ดู Opening","Watch opening","看片头"],
    "nav.journal": ["เปิดบันทึก","Read the note","读手记"],
    "nav.choose": ["เลือกบท","Choose a chapter","选择章节"],
    "opening.label": ["Opening","Opening","片头"],
    "stage.openHouse": ["Open House","Open House","校园开放日"],
    "opening.youth": ["Opening · Youth · Flure · Pad Mix","Opening · Youth · Flure · Pad Mix","片头 · Youth · Flure · Pad Mix"],
    "opening.heading": ["TRUST ME IN BANGKOK / OPENING","TRUST ME IN BANGKOK / OPENING","TRUST ME IN BANGKOK / 片头"],
    "opening.that": ["ฤดูร้อน","That","那年"],
    "opening.summer": ["ปีนั้น","summer","夏天"],
    "opening.play": ["▶ ดู Opening 1:40","▶ Watch opening　1:40","▶ 看片头　1:40"],
    "opening.ep02": ["อ่าน EP02 ↗","Read EP02 ↗","阅读 EP02 ↗"],
    "hiei.special": ["HIEI Special","HIEI Special","HIEI 特别篇"],
    "hiei.intro": ["INTRO","INTRO","序章"],
    "hiei.song": ["ลืม","Forgotten","遗忘"],
    "hiei.watch": ["ดูอินโทร ↗","Watch intro ↗","看序章 ↗"],
    "hiei.covers": ["ดูปกแต่ละตอน","Browse episode covers","浏览各集封面"],
    "hiei.tabIntro": ["INTRO ลืม","INTRO · Forgotten","序章 · 遗忘"],
    "hiei.tab1": ["ACT 01 หลังเที่ยงคืน","ACT 01 · After Midnight","ACT 01 · 午夜过后"],
    "hiei.tab2": ["ACT 02 ให้เวลา 1 วัน","ACT 02 · Give Me a Day","ACT 02 · 给我一天"],
    "hiei.tab3": ["ACT 03 คืนฝนตก","ACT 03 · A Rainy Night","ACT 03 · 雨夜"],
    "hiei.tabSecret": ["ACT 03.5 แปดนาที","ACT 03.5 · Eight Minutes","ACT 03.5 · 八分钟"],
    "hiei.tab4": ["ACT 04 พรุ่งนี้ เก้าโมง","ACT 04 · Nine Tomorrow","ACT 04 · 明天九点"],
    "hiei.tab5": ["ACT 05 อีกหนึ่งนาที","ACT 05 · One More Minute","ACT 05 · 再一分钟"],
    "hiei.loading": ["กำลังโหลดภาพ…","Loading image…","正在加载图片…"],
    "hiei.songLabel": ["INTRO ลืม โดย JELLY ROCKET อินโทรเพลง HIEI ความยาว 4 นาที 22 วินาที","HIEI intro • Forgotten by JELLY ROCKET, 4 minutes 22 seconds","HIEI 片头曲《遗忘》，JELLY ROCKET 演唱，时长 4 分 22 秒"],
    "hiei.introAlt": ["ฮิเอมองฝนผ่านกระจกริมหน้าต่าง","HIEI watches the rain through the window.","HIEI 隔着窗玻璃看雨。"],
    "hiei.quote": ["“มีไรให้ช่วยก็มาหานะ”","“Come find me if you need anything.”","“有事就来找我啊。”"],
    "hiei.lead": ["เคนจิพูดไว้แค่นั้นเอง แต่คืนที่ฮิเออยู่คนเดียวไม่ไหว เขาจำประโยคนี้ได้ขึ้นใจ","That was all Kenji said. But on the night HIEI couldn’t bear to be alone, he remembered every word.","Kenji 就说了这么一句。可那晚，HIEI 再也受不了独自一人时，这句话他一个字都没忘。"],
    "hiei.play": ["▶ INTRO","▶ INTRO","▶ 序章"],
    "hiei.series": ["Special Series","Special Series","特别篇系列"],
    "hiei.count": ["5 ตอน + 1 ตอนพิเศษ","5 episodes + 1 special","5 集 + 1 集特别篇"],
    "hiei.access": ["Intro ดูฟรี / ACT 02–05 สำหรับสมาชิก MMD ตั้งแต่ Member 690 บาทขึ้นไป","Free intro / ACT 02–05 for MMD members on the ฿690 Member plan or higher","序章免费 / ACT 02–05 限 MMD Member（690 泰铢）及以上等级会员阅读"],
    "hiei.alt1": ["ฮิเอในเสื้อเชิ้ตขาวลุกขึ้นบนเตียงกลางดึก","In a white shirt, HIEI sits up in bed in the middle of the night.","深夜，穿白衬衫的 HIEI 从床上坐起。"],
    "hiei.act1": ["หลังเที่ยงคืน","After Midnight","午夜过后"],
    "hiei.alt2": ["ฮิเอกอดเคนจิข้างหน้าต่างที่มีฝนพรำ","HIEI hugs Kenji by the window as rain falls outside.","窗外细雨绵绵，HIEI 在窗边抱住 Kenji。"],
    "hiei.act2": ["ให้เวลา 1 วัน","Give Me a Day","给我一天"],
    "hiei.alt3": ["ฮิเอกับเคนจินั่งกินข้าวด้วยกันในคืนฝนตก","HIEI and Kenji share a meal on a rainy night.","雨夜里，HIEI 和 Kenji 坐在一起吃饭。"],
    "hiei.act3": ["คืนฝนตก","A Rainy Night","雨夜"],
    "hiei.altSecret": ["ฮิเอหันกลับมามองกลางสายฝน","HIEI looks back in the rain.","HIEI 在雨中回头。"],
    "hiei.secret": ["SPECIAL SECRET","SPECIAL SECRET","隐藏特别篇"],
    "hiei.actSecret": ["แปดนาที","Eight Minutes","八分钟"],
    "hiei.tiers": ["เฉพาะ Red Card, Black Card และ VIP","Red Card, Black Card and VIP only","仅限 Red Card、Black Card 和 VIP 会员"],
    "hiei.alt4": ["เคนจิยื่นหมวกกันน็อกให้ฮิเอข้างมอเตอร์ไซค์สีส้ม","Kenji hands HIEI a helmet beside an orange motorcycle.","橙色摩托车旁，Kenji 把头盔递给 HIEI。"],
    "hiei.act4": ["พรุ่งนี้ เก้าโมง","Nine Tomorrow","明天九点"],
    "hiei.alt5": ["ฮิเอยกมือขึ้นก่อนเคาะประตู","HIEI raises his hand to knock.","HIEI 抬手，准备敲门。"],
    "hiei.act5": ["อีกหนึ่งนาที","One More Minute","再一分钟"],
    "note.author": ["เบื้องหลังจากคนเขียน","Behind the scenes with the writer","作者的幕后手记"],
    "note.per": ["A NOTE FROM PER","A NOTE FROM PER","PER 的手记"],
    "note.story": ["Behind the Story","Behind the Story","故事背后"],
    "note.more": ["อ่านเบื้องหลัง ↗","Go behind the scenes ↗","阅读幕后故事 ↗"],
    "note.write": ["เขียนถึงเปอร์","Write to Per","写给 Per"],
    "hima.alt": ["ฮิมะยิ้มเขิน ก่อนวิ่งไปบอกแม่ว่ามีคนชอบ","HIMA smiles shyly before running to tell his mum someone likes him.","HIMA 腼腆一笑，跑去告诉妈妈有人喜欢他。"],
    "hima.after": ["SPECIAL GALLERY / AFTER EP05","SPECIAL GALLERY / AFTER EP05","特别相册 / EP05 之后"],
    "hima.quote": ["พรุ่งนี้เราไปหาเธอมั่งดิ","Can I come see you tomorrow for a change?","明天换我去找你，好不好？"],
    "hima.who": ["ชมฟรีเฉพาะสมาชิก MMD ทุกประเภท","Free for all MMD members","所有 MMD 会员均可免费观看"],
    "hima.verify": ["ยืนยันสิทธิ์ก่อนชมเรื่องราวหลังจบตอน","Verify your access to see what happened next.","验证会员资格，看看这一集之后的故事。"],
    "hima.open": ["ยืนยันสิทธิ์และเปิดแกลเลอรี","Check access and open gallery","验证资格并打开相册"],
    "hima.login": ["เข้าสู่ MY MMD ↗","Go to MY MMD ↗","进入 MY MMD ↗"],
    "hima.ep05": ["อ่าน EP05 ฟรี →","Read EP05 free →","免费阅读 EP05 →"],
    "comment.write": ["เขียนถึง HIMA","Write to HIMA","写给 HIMA"],
    "comment.label": ["HIMA EP05 Comments","HIMA EP05 comments","HIMA EP05 留言"],
    "comment.display": ["ชื่อที่แสดง","Display name","显示名称"],
    "comment.pen": ["ชื่อเล่นหรือนามปากกา","Nickname or pen name","昵称或笔名"],
    "comment.prompt": ["อยากบอกอะไรหมา หลังดูจบ?","What would you like to tell HIMA after watching?","看完后，你想对 HIMA 说什么？"],
    "comment.limit": ["เขียนได้ 350 ตัวอักษร งดใส่ข้อมูลติดต่อ","Up to 350 characters. Please leave out contact details.","最多 350 个字符，请勿填写联系方式。"],
    "comment.consent": ["ยินยอมให้ทีมคัดชื่อที่แสดงและข้อความนี้ไปลงในสารบัญสาธารณะ","I agree that the team may feature my display name and message in the public episode guide.","我同意团队选登我的显示名称和留言，公开展示在剧集目录中。"],
    "comment.done": ["ขอบคุณที่เขียนถึง HIMA ครับ ทีมจะอ่านก่อนเลือกลงสารบัญ","Thanks for writing to HIMA. The team will review your message before selecting comments for the guide.","谢谢你写给 HIMA 的话。团队会先阅读留言，再选登到剧集目录中。"],
    "comment.error": ["ยังส่งไม่ได้ กรุณาลองอีกครั้ง","Couldn’t send your message. Please try again.","暂时无法发送，请重试。"],
    "comment.read": ["อ่านข้อความที่ทีมคัดไว้ในสารบัญ ↗","Read selected messages in the episode guide ↗","到剧集目录查看精选留言 ↗"],
    "stage.zoom": ["ขยายภาพ Open House","Enlarge the Open House photo","放大校园开放日照片"],
    "stage.guitar": ["HITO ถือกีตาร์หันไปฟัง HIEI ที่ถือไมค์ เห็นจี้ X ที่ข้อมือ","Guitar in hand, HITO turns to listen to HIEI at the mic. An X charm hangs from HIEI’s wrist.","HITO 抱着吉他，转头听手拿麦克风的 HIEI 说话。HIEI 手腕上挂着 X 形吊坠。"],
    "stage.before": ["Before Entrance","Before the Exam","入学考试前"],
    "stage.open": ["Open","Open","校园"],
    "stage.house": ["House","House","开放日"],
    "stage.saw": ["ตอนที่ HITO เห็นจี้ X","When HITO spotted the X charm","HITO 看见了那枚 X 形吊坠"],
    "stage.wrist": ["บนข้อมือของ HIEI","on HIEI’s wrist","就在 HIEI 的手腕上"],
    "stage.select": ["เลือกช็อต Open House","Choose an Open House shot","选择开放日镜头"],
    "stage.host": ["พิธีกรคุยกับ HIEI บนเวที มี HITO นั่งถือกีตาร์อยู่ข้าง ๆ","The host interviews HIEI on stage. HITO sits beside him with his guitar.","主持人在台上采访 HIEI，HITO 抱着吉他坐在旁边。"],
    "stage.welcome": ["HIMA ปรบมือ HITO โอบไหล่ HIEI และ HIRO ชูป้าย WELCOME HIEI!","HIMA applauds, HITO puts an arm around HIEI and HIRO holds up a WELCOME HIEI! sign.","HIMA 鼓掌，HITO 搂着 HIEI 的肩，HIRO 举起写着 WELCOME HIEI! 的牌子。"],
    "photo.full": ["ดูภาพเต็ม","View full image","查看大图"],
    "year.label": ["Year","Year","大"],
    "year.one": ["One","One","一"],
    "year.academy": ["ปีหนึ่งที่ MMD Academy","First year at MMD Academy","在 MMD Academy 的第一年"],
    "year.guitar": ["เล่นกีตาร์บนดาดฟ้า","Playing guitar on the rooftop","在天台弹吉他"],
    "year.basketball": ["ถือลูกบาสในสนามตอนเย็น","Holding a basketball on the court at dusk","傍晚在球场上抱着篮球"],
    "year.coffee": ["ยื่นแก้วกาแฟในคาเฟ่","Offering a coffee in a café","在咖啡馆递出一杯咖啡"],
    "year.stairs": ["หันมายิ้มบนบันไดมหาวิทยาลัย","Turning to smile on the campus steps","在校园台阶上回头微笑"],
    "year.four": ["Four","Four","四"],
    "year.graduation": ["ก่อนเรียนจบ","Just before graduation","毕业前夕"],
    "year.hima": ["ฮิมะในชุดนักศึกษาปี 4 ถือสมุดและเปิดประตูรอเพื่อน","In his fourth-year uniform, HIMA holds a notebook and keeps the door open for his friends.","大四的 HIMA 拿着笔记本，开着门等朋友。"],
    "year.deskZoom": ["ดูรูปบนโต๊ะ HIRO แบบเต็ม","Enlarge the photo on HIRO’s desk","放大 HIRO 桌上的照片"],
    "year.deskAlt": ["รูปหมู่คืน Freshy Night บนโต๊ะ HIRO ตอนปีสี่","The Freshy Night group photo on HIRO’s desk in his fourth year.","大四时，HIRO 桌上的迎新夜合影。"],
    "fresh.name": ["Freshy Night","Freshy Night","迎新夜"],
    "fresh.desk": ["รูปใบนั้นยังอยู่บนโต๊ะ HIRO","That photo is still on HIRO’s desk.","那张照片还在 HIRO 的桌上。"],
    "fresh.play": ["เล่น Freshy Night","Play Freshy Night","播放迎新夜"],
    "fresh.views": ["· 4 มุมมอง","· 4 perspectives","· 四个视角"],
    "action.close": ["ปิด","Close","关闭"],
    "fresh.label": ["Freshy Night — สี่ความทรงจำ","Freshy Night — Four memories","迎新夜 — 四段回忆"],
    "nav.ep03": ["อ่าน EP03 · มิติ ↗","Read EP03 · Dimensions ↗","阅读 EP03 · 维度 ↗"],
    "nav.hiei": ["HIEI Special Series · 5 ตอน ↗","HIEI Special Series · 5 episodes ↗","HIEI 特别篇系列 · 5 集 ↗"],
    "nav.hima": ["Special Gallery · HIMA ↘","Special Gallery · HIMA ↘","特别相册 · HIMA ↘"],
    "poster.main": ["โปสเตอร์ Trust Me in Bangkok","Trust Me in Bangkok poster","Trust Me in Bangkok 海报"],
    "poster.vertical": ["โปสเตอร์ Trust Me in Bangkok แนวตั้ง","Vertical Trust Me in Bangkok poster","Trust Me in Bangkok 竖版海报"],
    "note.writer": ["บันทึกจากคนเขียน","A note from the writer","作者手记"],
    "note.history": ["ผมเคยเป็นโปรดิวเซอร์ ทำแคสติ้ง และกำกับหนังโฆษณา ผมแต่งเรื่องนี้ขึ้นมาชะโลมหัวใจตัวเอง เพราะทุกครั้งที่ได้นั่งเขียนบท คิดมุมกล้อง แล้วเปิดเพลงที่รัก ผมยังมีความสุขเหมือนเดิม","I used to produce commercials, cast them and direct them. I wrote this story to take care of my own heart. Sitting down to write a scene, picture a camera angle and put on a song I love still makes me as happy as it ever did.","我以前做广告片制片，负责选角，也当过导演。写这个故事，是想安慰一下自己。每次坐下来写剧本、想镜头、放一首喜欢的歌，我还是和从前一样开心。"],
    "note.hope": ["HITO, HIEI, HIMA และ HIRO อยากสอบเข้ามหาวิทยาลัยการแสดงให้ได้ด้วยกันทั้งสี่คน ผมเองก็อยากให้พวกเขาทำสำเร็จ จนถึงวันที่ต้องเขียนฉากประกาศผลสอบ…","HITO, HIEI, HIMA and HIRO all wanted to get into the same performing arts school. I wanted it for them just as badly. Then came the day I had to write the scene where the results come out…","HITO、HIEI、HIMA 和 HIRO 都想考进同一所表演艺术学院。我也跟他们一样，盼着四个人都能考上。直到有一天，我得动笔写放榜那场戏了……"],
    "episodes.before": ["ก่อนสอบเข้า · ACT 001","Before the Exam · ACT 001","入学考试前 · ACT 001"],
    "ep01.free": ["EP01 / อ่านฟรี","EP01 / Free","EP01 / 免费"],
    "ep01.title": ["คืนแรกที่ความเกรงใจเริ่มเบาลง","The Night We Let Our Guard Down","不再那么拘谨的第一夜"],
    "ep01.summary": ["จากพิจิตรถึงรังสิต คืนแรกที่เพื่อนในแชตได้นั่งเล่นเกมข้างกัน","From Phichit to Rangsit. For the first time, two friends who met online sit side by side to play a game.","从披集到兰实，两个在网上认识的朋友，第一次并肩坐着打游戏。"],
    "ep02.free": ["EP02 / อ่านฟรี","EP02 / Free","EP02 / 免费"],
    "ep02.title": ["ร่ม","Umbrella","伞"],
    "ep02.summary": ["แม่ของ HIRO ยื่นผ้าเช็ดตัวให้เด็กที่เพิ่งรู้จักชื่อเมื่อกี้","HIRO’s mum hands a towel to a boy whose name she only just learned.","HIRO 的妈妈把毛巾递给一个刚刚才知道名字的男孩。"],
    "ep03.free": ["EP03 / อ่านฟรี","EP03 / Free","EP03 / 免费"],
    "ep03.title": ["มิติ","Dimensions","维度"],
    "ep04.free": ["EP04 / อ่านฟรี","EP04 / Free","EP04 / 免费"],
    "ep04.title": ["ซ้อนท้าย","Riding Pillion","坐在后座"],
    "ep04.summary": ["ขนมปังหนึ่งก้อน จักรยานหนึ่งคัน แล้วก็คนที่รออยู่หน้าร้านซ่อม","A loaf of bread, a bicycle and someone waiting outside the repair shop.","一条面包，一辆自行车，还有一个等在修车铺门口的人。"],
    "ep05.free": ["EP05 / อ่านฟรี","EP05 / Free","EP05 / 免费"],
    "ep05.title": ["ข่าวดีที่พ่อบอกไปทั้งซอย","Good News Travels Fast","爸爸把喜讯传遍了整条巷子"],
    "ep05.summary": ["HIMA ดักรอเพื่อนสองวันเพื่อทวงคำตอบ ทำไมยิ่งซ่อมโซ่เก่ง ยิ่งไม่ได้เจอคนที่ชอบ","HIMA spends two days waiting for his friends to answer one question. Why does getting better at fixing chains mean seeing less of his crush?","HIMA 堵了朋友两天，就想问个明白。怎么链条修得越好，反而越见不到喜欢的人？"],
    "ep06.free": ["EP06 / อ่านฟรี","EP06 / Free","EP06 / 免费"],
    "ep06.title": ["กูมาเป็นเพื่อนเฉย ๆ","I Just Came to Keep You Company","我只是来陪你的"],
    "ep06.summary": ["HIMA บอกว่าจะไม่ขึ้นเวที พอ HIRO หันกล้องกลับมา เก้าอี้ข้าง ๆ ก็ว่างแล้ว","HIMA swears he won’t go on stage. By the time HIRO turns the camera back, the seat beside him is empty.","HIMA 说自己绝不上台。等 HIRO 把镜头转回来，身边的座位已经空了。"],
    "ep07.full": ["EP07 ฟังมือมันดิ อ่านเต็มตอน","EP07 · Listen to His Hands — Read the full episode","EP07 · 听听他的手 — 阅读全篇"],
    "ep07.alt": ["LISTEN TO HIS HANDS · ฮิโตะยกดินสอค้างเหนือกล่องเหล็ก ฮิมะกลั้นขำรอจังหวะเคาะ","LISTEN TO HIS HANDS · HITO holds a pencil over a tin box. HIMA stifles a laugh, waiting for the tap.","听听他的手 · HITO 把铅笔悬在铁盒上，HIMA 憋着笑，等他敲下去。"],
    "ep07.free": ["EP07 / ตอนล่าสุด / อ่านฟรี","EP07 / Latest / Free","EP07 / 最新一集 / 免费"],
    "ep07.title": ["ฟังมือมันดิ","Listen to His Hands","听听他的手"],
    "ep07.summary": ["ฮิมะให้ทุกคนหลับตาฟังคลิปเมื่อวานอีกที คราวนี้ฮิโระเพิ่งรู้ว่าตัวเองถ่ายอะไรไว้","HIMA asks everyone to close their eyes and listen to yesterday’s clip again. Only then does HIRO realise what he recorded.","HIMA 让大家闭上眼睛，再听一遍昨天的片段。直到这时，HIRO 才发现自己录到了什么。"],
    "nav.episodes": ["สารบัญทุกตอน ↗","All episodes ↗","全部剧集 ↗"],
    "nav.behind": ["Behind the Story ↗","Behind the Story ↗","故事背后 ↗"],
    "stage.pair": ["HITO และ HIEI บนเวทีมหาวิทยาลัย","HITO and HIEI on the university stage","大学舞台上的 HITO 和 HIEI"],
    "stage.angles": ["เลือกภาพ Open House","Choose an Open House photo","选择校园开放日照片"],
    "stage.on": ["บนเวที","On stage","舞台上"],
    "stage.charm": ["จี้ X","X charm","X 形吊坠"],
    "stage.hello": ["Welcome HIEI!","Welcome HIEI!","欢迎 HIEI！"],
    "photo.characters": ["ภาพตัวละคร","Character portraits","人物照"],
    "photo.front": ["ดูภาพหน้าตรง","View front portrait","查看正面照"],
    "photo.period": ["เลือกช่วงเวลา","Choose a year","选择时期"],
    "fresh.launch": ["▶ Freshy Night","▶ Freshy Night","▶ 迎新夜"],
    "account.checking": ["กำลังตรวจบัญชี…","Checking account…","正在查询账户…"],
    "year.firstTerm": ["ปีการศึกษา 2565","Academic year 2022","2022 学年"],
    "year.lastTerm": ["ปีการศึกษา 2568","Academic year 2025","2025 学年"],
    "year.enlarge": ["ดูภาพบนโต๊ะ HIRO แบบเต็ม","Enlarge the photo on HIRO’s desk","放大 HIRO 桌上的照片"],
    "year.ending": ["เล่นตอนจบ","Play the ending","播放结尾"],
    "year.desk": ["ภาพบนโต๊ะ HIRO","The photo on HIRO’s desk","HIRO 桌上的照片"],
    "year.memory": ["ความทรงจำ","Memories","回忆"],
    "player.pause": ["หยุดชั่วคราว","Pause","暂停"],
    "player.mute": ["ปิดเสียง","Mute","静音"],
    "player.skip": ["ข้าม","Skip","跳过"],
    "year.before": ["ก่อนสอบเข้า","Before the Exam","入学考试前"],
    "chapter.friends": ["HITO กับ HIRO เริ่มสนิทกัน","HITO and HIRO grow closer","HITO 和 HIRO 渐渐熟络"],
    "chapter.hima": ["HIMA เข้ามาในกลุ่ม","HIMA joins the group","HIMA 加入了他们"],
    "chapter.meal": ["มื้อแรกของสามคน","Their first meal as a trio","三个人的第一顿饭"],
    "chapter.hiei": ["ทั้งกลุ่มพบ HIEI","The group meets HIEI","大家遇见了 HIEI"],
    "chapter.family": ["HITO เปิดเรื่องครอบครัว","HITO opens up about his family","HITO 聊起家里的事"],
    "chapter.house": ["บ้าน HIRO กลายเป็นที่รวมตัว","HIRO’s house becomes their hangout","HIRO 家成了大家的据点"],
    "chapter.choices": ["HIMA เริ่มคิดเรื่องทางเลือกของตัวเอง","HIMA starts thinking about his options","HIMA 开始考虑自己的选择"],
    "comment.invite": ["ชอบตอนไหนที่สุด เล่าให้ฟังหน่อย","Which part did you like best? Tell us.","最喜欢哪一段？说给我们听听。"],
    "comment.thanks": ["Thank you! Your submission has been received!","Thank you! We’ve received your message.","谢谢！我们已收到你的留言。"],
    "comment.failed": ["Oops! Something went wrong while submitting the form.","Something went wrong. Please try again.","发送失败，请重试。"],
    "trust.meta": ["Trust Me in Bangkok | มินิซีรีส์ของ HITO, HIEI, HIMA และ HIRO","Trust Me in Bangkok — A miniseries about HITO, HIEI, HIMA and HIRO","Trust Me in Bangkok — HITO、HIEI、HIMA 和 HIRO 的迷你剧"],
    "trust.description": ["คุณเคยเห็นสี่คนนี้แล้ว นี่คือเรื่องของพวกเขาตั้งแต่ก่อนขึ้นปี 1 จนถึงปี 4 ที่ MMD Academy อ่าน ACT 001 ฟรีทั้งหมด","You’ve seen these four before. Here’s their story, from before the entrance exam to their fourth year at MMD Academy. Read all of ACT 001 free.","你已经见过他们四个了。这是他们从备考到 MMD Academy 大四的故事。ACT 001 全篇免费阅读。"],
    "trust.social": ["คุณเคยเห็นสี่คนนี้แล้ว นี่คือเรื่องของพวกเขา","You’ve seen these four before. This is their story.","你已经见过他们四个了。这是他们的故事。"],
    "trust.choose": ["เลือกเรื่อง","Choose a story","选择故事"],
    "trust.all": ["ทุกตอน","All episodes","全部剧集"],
    "trust.year": ["ปี 4","Year 4","大四"],
    "trust.seen": ["คุณเคยเห็น","You’ve seen","你已经见过"],
    "trust.four": ["สี่คนนี้แล้ว","these four before","他们四个了"],
    "trust.start": ["นี่คือเรื่องของพวกเขา ตั้งแต่ก่อนขึ้นปี 1","Their story starts before Year One.","他们的故事，从大一之前说起。"],
    "trust.free": ["ACT 001 อ่านฟรีทั้งหมด","All of ACT 001 is free","ACT 001 全篇免费"],
    "trust.countdown": ["อีก 45 วันจะถึงวันสอบเข้า MMD Academy","45 days until the MMD Academy entrance exam","离 MMD Academy 入学考试还有 45 天"],
    "trust.read": ["เริ่มอ่าน EP01","Start EP01","从 EP01 读起"],
    "trust.rewind": ["ย้อนไปก่อนขึ้นปี 1","Before Year 1","回到大一前"],
    "trust.opening": ["Opening Trust Me in Bangkok","Trust Me in Bangkok opening","Trust Me in Bangkok 片头"],
    "trust.rain": ["ฮิเอพิงหน้าต่างที่เปียกฝน มีโทรศัพท์วางอยู่ข้างมือ","HIEI leans on a rain-streaked window, his phone beside his hand.","HIEI 靠着满是雨痕的窗，手机就在手边。"],
    "trust.kenji": ["เคนจิพูดไว้แค่นั้นเอง","That was all Kenji said.","Kenji 就说了这么一句。"],
    "trust.night": ["แต่คืนที่ฮิเออยู่คนเดียวไม่ไหว","But the night HIEI couldn’t be alone,","可那晚，HIEI 再也受不了独自一人时，"],
    "trust.remember": ["เขาจำประโยคนี้ได้ขึ้นใจ","he remembered every word.","这句话他一个字都没忘。"],
    "trust.intro": ["INTRO ลืม โดย JELLY ROCKET ความยาว 4 นาที 22 วินาที","Forgotten by JELLY ROCKET, 4 minutes 22 seconds","序章《遗忘》，JELLY ROCKET 演唱，时长 4 分 22 秒"],
    "trust.access": ["/ ACT 02–05 สำหรับสมาชิก MMD","/ ACT 02–05 for MMD members","/ ACT 02–05 限 MMD 会员"],
    "trust.freeIntro": ["Intro ดูฟรี","Free intro","序章免费"],
    "trust.minimum": ["ตั้งแต่ Member 690 บาทขึ้นไป","on the ฿690 Member plan or higher","Member（690 泰铢）及以上等级"],
    "trust.exclusive": ["Exclusive Scene","Exclusive Scene","专属场景"],
    "trust.only": ["เฉพาะลูกค้าระดับ","For","仅限"],
    "trust.or": ["VIP และ","VIP and","VIP 和"],
    "trust.tiers": ["เท่านั้น","members only","会员"],
    "trust.poster": ["โปสเตอร์ Trust Me in Bangkok สี่เพื่อนกอดคอกันบนเวที HITO สะพายกีตาร์ HIEI ร้องเพลง HIMA พันมือ และ HIRO เตะขาสูง","Trust Me in Bangkok poster. Four friends on stage, arms around each other. HITO has a guitar slung over his shoulder, HIEI sings, HIMA wears hand wraps and HIRO kicks high.","Trust Me in Bangkok 海报。四个朋友在台上勾肩搭背，HITO 背着吉他，HIEI 唱歌，HIMA 双手缠着绷带，HIRO 高踢腿。"],
    "trust.promise": ["สัญญากันว่าจะเข้าเรียน","We promised","四个人约好"],
    "trust.same": ["ที่เดียวกันทั้งสี่คน","we’d all get in together","要考进同一所大学"],
    "trust.series": ["มินิซีรีส์ของ HITO, HIEI, HIMA และ HIRO","A miniseries about HITO, HIEI, HIMA and HIRO","一部关于 HITO、HIEI、HIMA 和 HIRO 的迷你剧"],
    "trust.strangers": ["ย้อนไปตอนที่ทั้งสี่ยังไม่รู้จักกัน","Back when they were strangers","回到四个人还互不相识的时候"],
    "trust.watch": ["ดู Opening 1:40","Watch opening 1:40","看片头 1:40"],
    "trust.youth": ["ดู Opening Youth โดย Flure เวอร์ชัน Pad Mix ความยาว 1 นาที 40 วินาที","Watch the opening • Youth by Flure, Pad Mix, 1 minute 40 seconds","观看片头，Flure《Youth》Pad Mix 版，时长 1 分 40 秒"],
    "trust.walk": ["ACT 001 Four Strangers, One Summer สี่คนเดินกลับบ้านด้วยกันในซอยตอนค่ำ","ACT 001 · Four Strangers, One Summer. The four friends walk home together at dusk.","ACT 001 · 四个陌生人，一个夏天。傍晚，四个朋友一起穿过巷子回家。"],
    "ep01.read": ["อ่าน EP01 คืนแรกที่ความเกรงใจเริ่มเบาลง","Read EP01 · The Night We Let Our Guard Down","阅读 EP01 · 不再那么拘谨的第一夜"],
    "trust.ep01Alt": ["HITO ยกสองมือบนเตียงข้าง HIRO ที่ใส่แว่น","HITO holds both hands up on the bed next to HIRO, who is wearing glasses.","HITO 坐在床上举起双手，身旁是戴着眼镜的 HIRO。"],
    "trust.episode": ["EPISODE","EPISODE","剧集"],
    "trust.now": ["อ่านตอนนี้","Read now","立即阅读"],
    "trust.arrival": ["HITO มาถึงกรุงเทพฯ พร้อมเป้ใบเดียว","HITO arrives in Bangkok with just a backpack","HITO 背着一个包来到曼谷"],
    "trust.ask": ["HIRO มารอรับที่รังสิต อีก 45 วันจะถึงวันสอบ มีเรื่องเดียวที่ HITO ยังไม่กล้าถาม ว่าช่วงเตรียมสอบขออยู่ด้วยได้ไหม","HIRO is waiting at Rangsit. With 45 days until the exam, HITO still hasn’t found the nerve to ask if he can stay with him while they study.","HIRO 在兰实等他。离考试还有 45 天，HITO 有句话一直不敢问。备考这段时间，能不能住你家？"],
    "trust.game": ["HITO ท้า HIRO แข่งเกมสามตา เดิมพันด้วยที่พักช่วงเตรียมสอบ","HITO challenges HIRO to a best-of-three game. A place to stay until the exam is at stake.","HITO 向 HIRO 发起游戏挑战，三局两胜，赌的是备考期间的住处。"],
    "ep01.heading": ["EP01 คืนแรกที่ความเกรงใจเริ่มเบาลง","EP01 · The Night We Let Our Guard Down","EP01 · 不再那么拘谨的第一夜"],
    "trust.first": ["อ่าน EP01","Read EP01","阅读 EP01"],
    "trust.siam": ["HITO กับ HIRO ยืนคุยกันบนสถานีสยามตอนพระอาทิตย์ตก","HITO and HIRO talk at Siam Station at sunset.","夕阳下，HITO 和 HIRO 在暹罗站聊天。"],
    "trust.three": ["จากสองคน แล้วก็มีคนที่สาม","And then there were three","后来，又多了一个人"],
    "trust.names": ["HITO กับ HIRO แล้วก็ HIMA","HITO, HIRO and now HIMA","HITO、HIRO，还有 HIMA"],
    "ep02.read": ["อ่าน EP02 ร่ม","Read EP02 · Umbrella","阅读 EP02 · 伞"],
    "trust.ep02Alt": ["HITO ชี้ให้ HIRO ดูอะไรบางอย่าง ทั้งคู่ยิ้มอยู่บนเตียง","HITO points something out to HIRO. They smile, sitting together on the bed.","HITO 指给 HIRO 看，两个人坐在床上笑了。"],
    "ep02.heading": ["EP02 ร่ม","EP02 · Umbrella","EP02 · 伞"],
    "trust.ghost": ["เมื่อคืนเพิ่งเล่าเรื่องผี เช้านี้ใครมาเคาะประตูห้อง HIRO กันแน่","Last night they traded ghost stories. So who’s knocking on HIRO’s door this morning?","昨晚才讲完鬼故事，今天一早，到底是谁在敲 HIRO 的房门？"],
    "ep03.read": ["อ่าน EP03 มิติ","Read EP03 · Dimensions","阅读 EP03 · 维度"],
    "trust.ep03Alt": ["พี่เป้ายืนมอง HIRO กับ HITO เปิดซองที่โรงละคร","Pao watches HIRO and HITO open an envelope at the theatre.","剧场里，Pao 看着 HIRO 和 HITO 打开信封。"],
    "ep03.heading": ["EP03 มิติ","EP03 · Dimensions","EP03 · 维度"],
    "trust.tickets": ["HIRO บอกว่าไปแป๊บเดียว สุดท้าย HITO ได้ไปยืนฉีกตั๋วหน้าโรงละครด้วย","HIRO said it would only take a minute. Somehow, HITO ends up tearing tickets at the theatre door.","HIRO 说去一下就回来。结果，HITO 也站到了剧场门口帮忙撕票。"],
    "ep04.read": ["อ่าน EP04 ซ้อนท้าย","Read EP04 · Riding Pillion","阅读 EP04 · 坐在后座"],
    "trust.ep04Alt": ["HIRO กับ HITO นั่งดู HIMA ซ่อมจักรยาน","HIRO and HITO watch HIMA fix a bike.","HIRO 和 HITO 坐着看 HIMA 修自行车。"],
    "ep04.heading": ["EP04 ซ้อนท้าย","EP04 · Riding Pillion","EP04 · 坐在后座"],
    "ep05.read": ["อ่าน EP05 ข่าวดีที่พ่อบอกไปทั้งซอย","Read EP05 · Good News Travels Fast","阅读 EP05 · 爸爸把喜讯传遍了整条巷子"],
    "trust.ep05Alt": ["HITO กอดคอ HIMA ขณะที่ HIRO ชี้ออกไปหน้าร้าน","HITO has an arm around HIMA as HIRO points outside the shop.","HITO 搂着 HIMA 的肩，HIRO 指向店外。"],
    "ep05.heading": ["EP05 ข่าวดีที่พ่อบอกไปทั้งซอย","EP05 · Good News Travels Fast","EP05 · 爸爸把喜讯传遍了整条巷子"],
    "trust.twoDays": ["HIMA ดักรอเพื่อนสองวันเพื่อทวงคำตอบ","HIMA waits two days to ask his friends one question.","HIMA 堵了朋友两天，就想问个明白。"],
    "trust.chain": ["ทำไมยิ่งซ่อมโซ่เก่ง ยิ่งไม่ได้เจอคนที่ชอบ","Why does getting better at fixing chains mean seeing less of his crush?","怎么链条修得越好，反而越见不到喜欢的人？"],
    "trust.gallery": ["เปิดแกลเลอรี HIMA ฟรีสำหรับสมาชิก MMD","Open HIMA’s gallery, free for MMD members","打开 HIMA 相册，MMD 会员免费"],
    "trust.fourth": ["แล้วคนที่สี่ล่ะ?","And the fourth?","那第四个人呢？"],
    "trust.songs": ["HIEI รู้จักเพลงไทยอยู่ไม่กี่เพลง","HIEI knows only a handful of Thai songs.","HIEI 会唱的泰语歌没几首。"],
    "trust.mic": ["แล้วไมค์ก็ดันมาอยู่ในมือเขา","Somehow the mic lands in his hand.","偏偏麦克风就到了他手里。"],
    "ep06.heading": ["EP06 กูมาเป็นเพื่อนเฉย ๆ","EP06 · I Just Came to Keep You Company","EP06 · 我只是来陪你的"],
    "trust.noStage": ["HIMA บอกว่าจะไม่ขึ้นเวที","HIMA swears he won’t go on stage.","HIMA 说自己绝不上台。"],
    "trust.empty": ["พอ HIRO หันกล้องกลับมา เก้าอี้ข้าง ๆ ก็ว่างแล้ว","By the time HIRO turns the camera back, the seat beside him is empty.","等 HIRO 把镜头转回来，身边的座位已经空了。"],
    "ep06.read": ["อ่าน EP06 กูมาเป็นเพื่อนเฉย ๆ","Read EP06 · I Just Came to Keep You Company","阅读 EP06 · 我只是来陪你的"],
    "trust.ep06Alt": ["HIEI ในเสื้อสีแดงไวน์ถือไมค์ร้องเพลงให้เพื่อนทั้งสามฟัง","In a wine-red shirt, HIEI sings into a mic for his three friends.","HIEI 穿着酒红色上衣，拿着麦克风唱给三个朋友听。"],
    "ep07.read": ["อ่าน EP07 ฟังมือมันดิ","Read EP07 · Listen to His Hands","阅读 EP07 · 听听他的手"],
    "trust.ep07Alt": ["HIEI หลับตาฟังขณะเพื่อนทั้งสี่นั่งติวรอบโต๊ะ","HIEI listens with his eyes closed as the four friends study around a table.","四个朋友围坐在桌边复习，HIEI 闭上眼睛仔细听。"],
    "ep07.heading": ["EP07 ฟังมือมันดิ","EP07 · Listen to His Hands","EP07 · 听听他的手"],
    "trust.day1": ["DAY 1 · ติววันแรก HIEI ต้องหลับตาฟังคลิปเดิมอีกครั้ง คราวนี้เขาได้ยินอะไร","DAY 1 · At their first study session, HIEI listens to the same clip with his eyes closed. What does he hear this time?","第一天 · 第一次一起复习，HIEI 闭上眼睛重听那段录音。这次他听到了什么？"],
    "ep08.read": ["อ่าน EP08 เผื่อไว้สี่วิ","Read EP08 · Leave Four Seconds","阅读 EP08 · 留出四秒"],
    "trust.ep08Alt": ["HITO ยื่นช้อนแทนไมค์ให้ HIRO ที่โต๊ะอาหาร เพื่อนทั้งสี่หัวเราะด้วยกัน","At the table, HITO offers HIRO a spoon as a mic. All four laugh.","饭桌上，HITO 把勺子当成麦克风递给 HIRO，四个人笑成一团。"],
    "ep08.heading": ["EP08 เผื่อไว้สี่วิ","EP08 · Leave Four Seconds","EP08 · 留出四秒"],
    "trust.day2": ["DAY 2 · โจทย์คือเพลงโปรดคนละเพลง แล้วทำไม HIMA ถึงพกเสื้อมาสองตัว","DAY 2 · Each of them has to pick one favourite song. So why did HIMA bring two shirts?","第二天 · 题目是每人选一首最喜欢的歌。那 HIMA 为什么带了两件上衣？"],
    "trust.room": ["HITO กับ HIRO เล่นเกมข้างเตียงในห้อง HIRO มี HIEI และ HIMA นั่งดูอยู่ด้วย","HITO and HIRO play a game by HIRO’s bed as HIEI and HIMA watch.","HITO 和 HIRO 在 HIRO 的床边打游戏，HIEI 和 HIMA 坐在一旁看。"],
    "trust.from": ["จากคนไม่รู้จัก","From strangers","从陌生人"],
    "trust.to": ["กลายเป็นแบบนี้","to this","变成了这样"],
    "trust.market": ["โปสเตอร์ ACT 001 Four Strangers, One Summer สี่เพื่อนเดินเที่ยวตลาดกลางคืน","ACT 001 · Four Strangers, One Summer poster. Four friends at the night market.","ACT 001《四个陌生人，一个夏天》海报，四个朋友一起逛夜市。"],
    "trust.break": ["ปิดเทอมนั้น","That summer,","那个暑假"],
    "trust.city": ["ทั้งกรุงเทพฯ เป็นของเรา","Bangkok was ours","整个曼谷都属于我们"],
    "trust.allFree": ["ACT 001 ก่อนขึ้นปี 1 อ่านฟรีทั้งหมด","Read all of ACT 001 free, before Year One.","ACT 001 大一之前，全篇免费阅读。"],
    "trust.noSignup": ["ไม่ต้องสมัครสมาชิก","No sign-up needed","无需注册"],
    "trust.freeStart": ["อ่านฟรีตั้งแต่ EP01","Start free with EP01","从 EP01 免费读起"],
    "trust.index": ["ดูสารบัญ","Episode guide","剧集目录"],
    "trust.talatAlt": ["ที่ตลาดน้อย HIRO ยื่นกาแฟให้ HITO ที่นั่งบนสกูตเตอร์ HIMA จดลงสมุด ส่วน HIEI ยกกล้องขึ้นถ่าย","In Talat Noi, HIRO hands a coffee to HITO on a scooter. HIMA writes in his notebook and HIEI raises his camera.","在达叻仔，HIRO 把咖啡递给坐在踏板车上的 HITO，HIMA 低头做笔记，HIEI 举起相机。"],
    "trust.talat": ["ตลาดน้อย","Talat Noi","达叻仔"],
    "trust.afternoon": ["บ่ายวันหนึ่ง","One afternoon","某个午后"],
    "trust.riverAlt": ["เพื่อนทั้งสี่บนดาดฟ้าริมเจ้าพระยา HIRO ชี้ไปฝั่งตรงข้าม HIMA กางแผนที่","On a rooftop by the Chao Phraya, HIRO points across the river and HIMA unfolds a map.","湄南河畔的天台上，HIRO 指向对岸，HIMA 展开地图。"],
    "trust.river": ["ริมเจ้าพระยา","By the Chao Phraya","湄南河畔"],
    "trust.dusk": ["ตอนฟ้าเริ่มมืด","At dusk","暮色初临"],
    "trust.yaowaratAlt": ["HIRO กางร่มให้เพื่อนขณะเลือกขนมที่เยาวราชหลังฝนตก","After the rain in Yaowarat, HIRO holds an umbrella over his friends as they pick out snacks.","雨后的耀华力路，HIRO 为挑选小吃的朋友撑着伞。"],
    "trust.yaowarat": ["เยาวราช","Yaowarat","耀华力路"],
    "trust.rainy": ["คืนที่ฝนตก","A rainy night","下雨的夜晚"],
    "trust.study": ["อ่านหนังสือด้วยกัน","We studied together","一起看书"],
    "trust.asleep": ["แล้วก็หลับไปด้วยกัน","and fell asleep together","也一起睡着了"],
    "trust.studyAlt": ["HIRO กับ HIMA ก้มดูหนังสือ HIEI ยืนถือแก้วอยู่ข้างหลัง ส่วน HITO ถือจานข้าวเดินเข้ามา","HIRO and HIMA are reading. HIEI stands behind them with a glass while HITO walks in carrying a plate of rice.","HIRO 和 HIMA 低头看书，HIEI 端着杯子站在身后，HITO 端着一盘饭走进来。"],
    "trust.readAlt": ["HIRO ตั้งใจอ่าน HIMA ช่วยชี้ HIEI ยืนถือแก้ว ส่วน HITO มาพร้อมจานข้าว","HIRO reads as HIMA points to a line. HIEI holds a glass and HITO brings a plate of rice.","HIRO 专心看书，HIMA 指着书上的一行字，HIEI 拿着杯子，HITO 端来一盘饭。"],
    "trust.sleepAlt": ["HIRO หลับบนเตียงลายสก็อต เพื่อนอีกสามคนนอนบนฟูกข้างเตียง","HIRO sleeps on a plaid bedspread. His three friends sleep on a mattress beside the bed.","HIRO 睡在格子床单上，三个朋友睡在床边的地铺上。"],
    "trust.bed": ["เตียงมีเตียงเดียว ที่เหลือปูนอนกับพื้น","One bed. Everyone else slept on the floor.","只有一张床，其他人都打地铺。"],
    "trust.madeIt": ["ปีหนึ่ง ได้เรียนที่เดียวกันจริงๆ","Year One. We made it together.","大一，我们真的考到了一起"],
    "trust.academy": ["ที่ MMD Academy","At MMD Academy","就在 MMD Academy"],
    "trust.himaFirst": ["HIMA ปี 1 สะพายเป้ ยิ้มกว้างบนบันไดมหาวิทยาลัย","First-year HIMA beams on the campus steps, backpack over his shoulder.","大一的 HIMA 背着书包，在校园台阶上笑得灿烂。"],
    "trust.hitoFirst": ["HITO เล่นกีตาร์บนดาดฟ้า","HITO plays guitar on the rooftop.","HITO 在天台弹吉他。"],
    "trust.hieiFirst": ["HIEI ถือลูกบาสในสนามตอนเย็น","HIEI holds a basketball on the court at dusk.","傍晚，HIEI 在球场上抱着篮球。"],
    "trust.hiroFirst": ["HIRO ยื่นแก้วกาแฟในคาเฟ่","HIRO offers a coffee in a café.","HIRO 在咖啡馆递出一杯咖啡。"],
    "trust.photoAlt": ["รูปหมู่สี่คนจากคืน Freshy Night วางอยู่บนโต๊ะ HIRO ตอนปี 4","The four friends’ Freshy Night photo sits on HIRO’s desk in Year Four.","大四时，HIRO 桌上摆着四个人的迎新夜合影。"],
    "trust.still": ["ถึงปี 4 รูปใบนี้ก็ยังอยู่บนโต๊ะ HIRO","Four years in, that photo is still on HIRO’s desk.","到了大四，那张照片还摆在 HIRO 的桌上。"],
    "trust.replay": ["คืน Freshy Night ทุกครั้งที่เพลงวน เพื่อนอีกคนจะเล่าคืนนั้นให้ฟัง","Freshy Night. Each time the song loops, another friend tells his side of that night.","迎新夜。歌曲每循环一次，就换一个人讲述他记得的那一晚。"],
    "trust.guys": ["แล้วทั้งสี่คน","The four of them,","四个人"],
    "trust.together": ["ก็ยังอยู่ด้วยกัน","still together","依然在一起"],
    "trust.table": ["จากโต๊ะอ่านหนังสือวันนั้น มาเป็นโต๊ะทำงานตอนปี 4","The table they studied at is now their worktable in Year Four.","当年一起复习的书桌，成了大四的工作台。"],
    "trust.fourthAlt": ["ตอนปี 4 HITO กับ HIRO ดูแท็บเล็ตด้วยกัน HIMA ยืนมองอยู่ข้างหลัง HIEI เก็บอุปกรณ์กล้อง","In Year Four, HITO and HIRO share a tablet. HIMA watches from behind as HIEI packs up his camera gear.","大四的 HITO 和 HIRO 一起看平板，HIMA 站在身后，HIEI 收拾摄影器材。"],
    "trust.himaLast": ["HIMA ปี 4 ในชุดสูทสีดำ เนกไทสีทอง ยืนอยู่ใต้ซุ้มโค้ง","In Year Four, HIMA stands under an arch in a black suit and gold tie.","大四的 HIMA 身穿黑色西装，系着金色领带，站在拱门下。"],
    "trust.hitoLast": ["HITO ในสูทปี 4","HITO in his Year Four suit","穿着大四西装的 HITO"],
    "trust.hieiLast": ["HIEI ในสูทปี 4","HIEI in his Year Four suit","穿着大四西装的 HIEI"],
    "trust.hiroLast": ["HIRO ในสูทปี 4","HIRO in his Year Four suit","穿着大四西装的 HIRO"],
    "trust.know": ["ตอนนี้คุณรู้จัก","Now you know them","现在，你对他们"],
    "trust.better": ["พวกเขามากขึ้นแล้ว","a little better","又多了一点了解"],
    "trust.view": ["ดูสารบัญทุกตอน","See all episodes","查看全部剧集"],
    "trust.per": ["เปอร์นั่งร่างภาพเพื่อนทั้งสี่คนที่โต๊ะทำงานตอนกลางคืน","Per sketches the four friends at his desk at night.","夜里，Per 在书桌前勾勒四个朋友的模样。"],
    "trust.before": ["ก่อนจะเป็นซีรีส์","Before it was a series,","在成为剧集之前，"],
    "trust.love": ["มันเคยเป็นความรัก","it was love","它曾是一份热爱"],
    "trust.note": ["บันทึกจากคนที่ยังไม่อยากลืมว่า ตัวเองเคยรักอะไร","A note from someone who wants to remember what he loved","一篇手记，写给不愿忘记自己曾经热爱什么、"],
    "trust.joy": ["และเคยมีความสุขกับอะไร","and what made him happy.","又曾因什么而快乐的自己。"],
    "trust.behind": ["อ่าน Behind the Story","Read Behind the Story","阅读幕后故事"],
    "trust.credit": ["Trust Me in Bangkok เรื่องโดยเปอร์","Trust Me in Bangkok • A story by Per","Trust Me in Bangkok · 故事创作 Per"],
    "trust.links": ["ลิงก์เพิ่มเติม","More links","更多链接"],
    "trust.guide": ["สารบัญ","Episode guide","剧集目录"],
    "trust.accessLink": ["แพ็กเกจและสิทธิ์อ่าน","Plans and access","套餐与阅读权限"],
    "trust.banner": ["โปสเตอร์และ Opening","Poster and opening","海报与片头"],
    "trust.next": ["ช่วงต่อไป","Next","下一节"],
    "trust.reach": ["HITO มาถึงกรุงเทพฯ","HITO arrives in Bangkok","HITO 来到曼谷"],
    "trust.pack": ["เป้ใบเดียว กับอีก 45 วันก่อนสอบ","One backpack. 45 days until the exam.","一个背包，距离考试还有 45 天。"],
    "trust.wait": ["HIRO มารอรับที่รังสิต มีเรื่องเดียวที่ HITO ยังไม่กล้าถาม ว่าช่วงเตรียมสอบขออยู่ด้วยได้ไหม","HIRO is waiting at Rangsit. HITO still hasn’t dared ask if he can stay with him while they study.","HIRO 在兰实等他。HITO 还有句话不敢问，备考期间能不能住你家？"],
    "trust.back": ["ก่อนหน้า","Previous","上一节"],
    "trust.third": ["แล้วก็มีคนที่สาม","Then came a third","后来又来了第三个人"],
    "trust.station": ["HITO กับ HIRO บนสถานีสยาม","HITO and HIRO at Siam Station","暹罗站的 HITO 和 HIRO"],
    "trust.oneMic": ["HIEI กับไมค์หนึ่งตัว","HIEI and a microphone","HIEI 和一支麦克风"],
    "trust.holidays": ["ปิดเทอมทั่วกรุงเทพฯ","A summer in Bangkok","曼谷的暑假"],
    "trust.soon": ["อีกไม่นานก็สอบแล้ว","The exam is almost here","考试快到了"],
    "trust.tired": ["อ่านด้วยกัน หลับด้วยกัน","Studying and sleeping side by side","一起看书，一起睡着"],
    "trust.firstYear": ["ปีหนึ่ง ได้เรียนด้วยกัน","Year One, together","一起上大一"],
    "trust.desk": ["รูปบนโต๊ะ HIRO","The photo on HIRO’s desk","HIRO 桌上的照片"],
    "trust.fresh": ["คืน Freshy Night","Freshy Night","迎新夜"],
    "trust.group": ["รูปหมู่สี่คนจากคืน Freshy Night บนโต๊ะ HIRO","The Freshy Night group photo of the four friends on HIRO’s desk","HIRO 桌上四个人的迎新夜合影"],
    "trust.loop": ["ถึงปี 4 รูปใบนี้ก็ยังอยู่ตรงนั้น ทุกครั้งที่เพลงวน เพื่อนอีกคนจะเล่าคืนนั้นให้ฟัง","The photo is still there in Year Four. Each time the song loops, another friend tells his side of that night.","到了大四，照片还在那里。歌曲每循环一次，就换一个人讲述他记得的那一晚。"],
    "trust.deskStory": ["จากโต๊ะอ่านหนังสือวันนั้น มาเป็นโต๊ะทำงานตอนปี 4 แล้วทั้งสี่คนก็ยังอยู่ด้วยกัน","Their old study table is now their worktable in Year Four. And all four of them are still together.","当年复习的书桌，成了大四的工作台。四个人还在一起。"],
    "trust.perNote": ["บันทึกจากเปอร์","A note from Per","Per 的手记"],
    "trust.journal": ["อ่านบันทึก","Read the note","读手记"],
    "index.meta": ["TMIB Stories | ACT 001 อ่านฟรีทุก EP","TMIB Stories — Read every episode of ACT 001 free","TMIB 剧集目录 · ACT 001 全篇免费"],
    "index.description": ["เลือกอ่าน Trust Me in Bangkok ตามลำดับตอน เปิด ACT 001 ฟรีโดยไม่ต้องสมัครสมาชิก พร้อมดูราคาและสิทธิ์อ่านเรื่องหลักและตอนพิเศษของสมาชิก MMD","Read Trust Me in Bangkok in order. ACT 001 is free without sign-up. Compare MMD membership prices and access to the main story and specials.","按顺序阅读 Trust Me in Bangkok。无需注册即可免费阅读 ACT 001，查看各 MMD 会员套餐的价格以及正篇和特别篇的阅读权限。"],
    "index.social": ["TMIB Stories · Four Strangers, One Summer","TMIB Stories · Four Strangers, One Summer","TMIB 剧集目录 · 四个陌生人，一个夏天"],
    "index.preview": ["สารบัญ Trust Me in Bangkok · ACT 001 อ่านฟรีทุกตอนที่เผยแพร่ ดูสิทธิ์อ่านเรื่องหลักและตอนพิเศษของสมาชิก MMD แต่ละแพ็กเกจ","Trust Me in Bangkok episode guide. Read every published episode of ACT 001 free and compare MMD membership access to the series and specials.","Trust Me in Bangkok 剧集目录。免费阅读 ACT 001 已发布的全部剧集，了解各 MMD 会员套餐的正篇及特别篇阅读权限。"],
    "index.skip": ["ข้ามไปยังรายชื่อตอน","Skip to episodes","跳到剧集列表"],
    "index.nav": ["เมนู TMIB","TMIB navigation","TMIB 导航"],
    "index.intro": ["บทนำ","Introduction","序言"],
    "index.start": ["เริ่มอ่านฟรี","Start free","免费读起"],
    "index.menu": ["เมนู","Menu","菜单"],
    "index.toc": ["เมนูสารบัญ TMIB","TMIB episode menu","TMIB 剧集菜单"],
    "index.mobile": ["เมนูบนมือถือ","Mobile menu","手机菜单"],
    "index.heading": ["TRUST ME IN BANGKOK / STORIES","TRUST ME IN BANGKOK / STORIES","TRUST ME IN BANGKOK / 剧集目录"],
    "index.view": ["ดูแพ็กเกจและสิทธิ์อ่าน ↓","Plans and access ↓","查看套餐与阅读权限 ↓"],
    "index.special": ["HIEI Special Series","HIEI Special Series","HIEI 特别篇系列"],
    "index.count": ["5 ตอน + 1 ตอนพิเศษ ↓","5 episodes + 1 special ↓","5 集 + 1 集特别篇 ↓"],
    "index.four": ["Four Strangers,","Four Strangers,","四个陌生人，"],
    "index.summer": ["One Summer","One Summer","一个夏天"],
    "index.free": ["อ่านฟรีทุกตอนโดยไม่ต้องสมัครสมาชิก · เปิดแล้ว 8 ตอน","8 episodes available · Read them all free without signing up","已更新 8 集 · 无需注册，全部免费阅读"],
    "index.all": ["ACT 001 ทั้ง 8 ตอน","All 8 episodes of ACT 001","ACT 001 全 8 集"],
    "index.latest": ["EP 08 · ตอนล่าสุด","EP 08 · Latest","EP 08 · 最新一集"],
    "ep08.title": ["เผื่อไว้สี่วิ","Leave Four Seconds","留出四秒"],
    "ep08.summary": ["HIMA พกเสื้อมาสองตัว พอหยิบตัวที่ซ่อนไว้ออกมา HIRO กลับดีใจกว่าเจ้าของเสื้อ","HIMA brings two shirts. When he pulls out the one he’s been hiding, HIRO is even more excited than he is.","HIMA 带了两件上衣。等他拿出藏起来的那件，HIRO 比他还兴奋。"],
    "index.group": ["สี่เพื่อนนั่งพิงกันบนบันไดหลังคอนเสิร์ต","The four friends lean against each other on the steps after the concert.","演唱会结束后，四个朋友靠在一起坐在台阶上。"],
    "index.photos": ["SPECIAL / PHOTO & MUSIC","SPECIAL / PHOTO & MUSIC","特别篇 / 照片与音乐"],
    "index.fresh": ["Freshy","Freshy","迎新"],
    "index.night": ["Night","Night","夜"],
    "index.desk": ["รูปหมู่ใบเดียวบนโต๊ะ HIRO","One group photo on HIRO’s desk","HIRO 桌上的一张合影"],
    "index.loop": ["ทุกครั้งที่เพลงวน เพื่อนอีกคนจะเล่าคืนนั้นให้ฟัง","Each time the song loops, another friend tells his side of that night.","歌曲每循环一次，就换一个人讲述他记得的那一晚。"],
    "index.player": ["ไปที่เครื่องเล่น Freshy Night","Open the Freshy Night player","打开迎新夜播放器"],
    "hiei.teaser1": ["ฮิเอนอนไม่หลับ คืนนี้เขานึกถึงคนที่เคยเก็บคีย์การ์ดมาคืน","HIEI can’t sleep. Tonight he’s thinking about the guy who once found his keycard and handed it back.","HIEI 睡不着。今晚，他想起了那个捡到门卡又还给他的人。"],
    "hiei.teaser2": ["ฮิเอขอกอดเพื่อนสักพัก จู่ ๆ ก็มีเสียงดังมาจากห้องนอน","HIEI asks his friend to hold him for a while. Suddenly there’s a noise in the bedroom.","HIEI 想让朋友抱他一会儿。突然，卧室里传来一声响动。"],
    "hiei.teaser3": ["พอต้ากลับ เคนจิชวนฮิเอเข้าครัว คำที่พูดยากค่อย ๆ หลุดออกมา","After Ta leaves, Kenji invites HIEI into the kitchen. Bit by bit, the words he’s struggled to say come out.","Ta 走后，Kenji 叫 HIEI 一起进厨房。那些难以启齿的话，终于一点点说了出来。"],
    "hiei.teaser4": ["เคนจิยื่นหมวกกันน็อกให้ฮิเอ แล้วพาเพื่อนขี่รถไปสระบุรี","Kenji hands HIEI a helmet and takes him on a motorcycle ride to Saraburi.","Kenji 把头盔递给 HIEI，骑车载他去北标府。"],
    "hiei.finale": ["ACT 05 / ตอนจบ","ACT 05 / Finale","ACT 05 / 大结局"],
    "hiei.teaser5": ["แปดโมงห้าสิบเก้า ฮิเอกลับมายืนหน้าประตูบานเดิม","At 8:59, HIEI stands at that same door again.","八点五十九分，HIEI 再次站在那扇门前。"],
    "index.comments": ["คอมเมนต์จากผู้อ่าน HIMA","Reader messages for HIMA","读者给 HIMA 的留言"],
    "index.after": ["AFTER EP05 / HIMA","AFTER EP05 / HIMA","EP05 之后 / HIMA"],
    "index.write": ["อ่านแล้วอยากบอกหมาว่า…","After reading, I want to tell HIMA…","读完后，我想对 HIMA 说……"],
    "index.empty": ["ทีมจะคัดข้อความจากผู้อ่านมาให้อ่านกันตรงนี้","The team will share selected reader messages here.","我们会在这里刊登精选读者留言。"],
    "index.gallery": ["ดู Gallery แล้วเขียนถึง HIMA ↗","Visit the gallery and write to HIMA ↗","看相册，写给 HIMA ↗"],
    "index.plan": ["เรื่องหลักวางไว้ 60 ตอน","60 episodes planned for the main story","正篇计划共 60 集"],
    "index.published": ["ตอนนี้อ่านได้ตั้งแต่ EP01 ถึง EP08","EP01 through EP08 are available now","目前可阅读 EP01 至 EP08"],
    "index.overview": ["ดูภาพรวม ACT 001 ↗","Explore ACT 001 ↗","查看 ACT 001 概览 ↗"],
    "plans.heading": ["PUBLIC PACKAGE / RED CARD","PUBLIC PACKAGE / RED CARD","公开套餐 / RED CARD"],
    "plans.free": ["ACT 001 อ่านฟรีทุกตอนที่เผยแพร่ ไม่ต้องสมัครสมาชิก","Every published episode of ACT 001 is free. No sign-up needed.","ACT 001 已发布的所有剧集均可免费阅读，无需注册。"],
    "plans.next": ["สำหรับ ACT ถัดไป เลือกแพ็กเกจตามเรื่องที่อยากอ่านได้เลยครับ","For the next acts, pick a plan based on the stories you’d like to read.","后续篇章可按想读的内容选择套餐。"],
    "plans.public1": ["01 / PUBLIC","01 / PUBLIC","01 / 公开套餐"],
    "plans.member": ["อ่านเรื่องหลักทุก ACT ที่เปิดให้สมาชิกอ่าน โดยไม่ต้องจ่ายเพิ่มรายตอน","Read every act of the main story available to members, with no extra charge per episode.","可阅读向会员开放的全部正篇，无需按集另付费。"],
    "plans.year": ["1 ปี","1 year","1 年"],
    "plans.memberPrice": ["690 บาท","฿690","690 泰铢"],
    "plans.public2": ["02 / PUBLIC","02 / PUBLIC","02 / 公开套餐"],
    "plans.elite": ["อ่านเรื่องหลัก ตอนพิเศษ และเรื่องแยกของตัวละคร พร้อมชมภาพพิเศษและอ่านล่วงหน้าในตอนที่กำหนด ยกเว้น Exclusive Scene","Read the main story, specials and character spin-offs. Get bonus photos and early access to selected episodes. Exclusive Scenes are excluded.","可阅读正篇、特别篇和人物番外，欣赏特别照片并抢先阅读指定剧集。不含专属场景（Exclusive Scene）。"],
    "plans.twoYears": ["2 ปี","2 years","2 年"],
    "plans.elitePrice": ["4,990 บาท","฿4,990","4,990 泰铢"],
    "plans.red": ["อ่านเรื่องหลักทุก ACT และเปิดดูเนื้อหาที่จัดไว้เฉพาะผู้ถือ Red Card","Read every act of the main story and access content reserved for Red Card holders.","可阅读全部正篇，查看 Red Card 持卡人专属内容。"],
    "plans.redPrice": ["11,499 บาท","฿11,499","11,499 泰铢"],
    "plans.already": ["เป็นสมาชิกอยู่แล้ว?","Already a member?","已经是会员？"],
    "plans.check": ["ใช้ LINE บัญชีเดิมตรวจสิทธิ์ก่อนสมัครเพิ่ม","Check your access with your original LINE account before signing up again.","再次申请前，请先用原来的 LINE 账户查询权益。"],
    "plans.status": ["เช็กสิทธิ์ MY MMD ↗","Check MY MMD access ↗","查询 MY MMD 权益 ↗"],
    "plans.details": ["ดูรายละเอียด Public Package และ Red Card ↗","Explore Public Package and Red Card ↗","查看公开套餐和 Red Card 详情 ↗"],
    "plans.terms": ["ราคาแสดงสำหรับการสมัครใหม่ สิทธิ์เริ่มหลังยืนยันการชำระเงินและใช้ได้ตามอายุสมาชิก โปรดตรวจราคาและสิทธิ์ของบัญชีก่อนชำระเงิน","Prices shown are for new memberships. Access begins when payment is confirmed and lasts for the membership term. Check the price and benefits for your account before paying.","所示价格适用于新会员。权益自付款确认后生效，在会员有效期内可用。付款前请核对账户对应的价格和权益。"],
    "index.author": ["AN ORIGINAL STORY BY PER","AN ORIGINAL STORY BY PER","原创故事 · PER"],
    "index.top": ["กลับด้านบน ↑","Back to top ↑","回到顶部 ↑"],
    "index.studio": ["FROM THE STUDIO","FROM THE STUDIO","来自工作室"],
    "index.studioNote": ["บันทึกจากคนทำเรื่องนี้ และจังหวะที่ภาพเริ่มกลายเป็นซีรี่ส์","The creator’s notes on the moment still images began to turn into a series.","创作者手记，记录一张张画面开始变成剧集的那一刻。"],
    "nav.main": ["MMD หน้าหลัก","MMD home","MMD 首页"],
    "account.signedOut": ["ยังไม่ได้เข้าสู่ระบบ","Not signed in","尚未登录"],
    "hiei.check": ["ตรวจสิทธิ์ ↗","Check access ↗","查询权限 ↗"],
    "hiei.read": ["เปิดตอน ↗","Open episode ↗","打开剧集 ↗"],
    "hiei.imageError": ["ยังแสดงภาพไม่ได้ กรุณาเปิดตอนเพื่อตรวจสอบอีกครั้ง","Image unavailable. Open the episode to check again.","暂时无法显示图片，请打开剧集重新查看。"],
    "hiei.login": ["เข้าสู่ระบบเพื่อดูภาพของตอนนี้","Sign in to see this episode’s cover.","请登录后查看本集封面。"],
    "hiei.restricted": ["สิทธิ์ปัจจุบันยังไม่ครอบคลุมตอนนี้","Your current plan doesn’t include this episode.","你当前的会员权益不包含本集。"],
    "account.signIn": ["เข้าสู่ระบบ","Sign in","登录"],
    "nav.close": ["ปิดเมนู","Close menu","关闭菜单"],
    "account.switch": ["เปลี่ยนบัญชี","Switch account","切换账户"],
    "account.unverified": ["ยืนยันสมาชิกไม่ได้","Can’t verify membership","无法验证会员资格"],
    "account.none": ["ไม่พบสิทธิ์ที่ใช้งานอยู่","No active access found","未找到有效权益"],
    "hima.dialog": ["HIMA · พรุ่งนี้เราไปหาเธอมั่งดิ","HIMA · Can I come see you tomorrow for a change?","HIMA · 明天换我去找你，好不好？"],
    "hima.close": ["ปิดแกลเลอรี ×","Close gallery ×","关闭相册 ×"],
    "hima.special": ["HIMA · ภาพพิเศษหลัง EP05","HIMA · Bonus photos after EP05","HIMA · EP05 后的特别照片"],
    "hima.checking": ["กำลังตรวจสิทธิ์กับ MY MMD…","Checking access with MY MMD…","正在通过 MY MMD 验证权限…"],
    "hima.needLogin": ["เข้าสู่ MY MMD ในเบราว์เซอร์นี้ แล้วกลับมากดตรวจสิทธิ์อีกครั้ง","Sign in to MY MMD in this browser, then come back and check access again.","请在当前浏览器登录 MY MMD，再回来重新验证权限。"],
    "hima.inactive": ["ยังไม่พบสิทธิ์สมาชิกที่ใช้งานได้ กรุณาตรวจสอบบัญชีใน MY MMD","No active membership found. Please check your MY MMD account.","未找到有效会员资格，请在 MY MMD 查看账户。"],
    "hima.account": ["ตรวจสอบบัญชี MY MMD ↗","Check MY MMD account ↗","查看 MY MMD 账户 ↗"],
    "hima.retry": ["ตรวจสิทธิ์อีกครั้ง","Check access again","重新验证权限"],
    "hima.error": ["ขณะนี้ยังเปิดแกลเลอรีไม่ได้ ลองอีกครั้งได้ในอีกสักครู่","The gallery is unavailable. Please try again in a moment.","暂时无法打开相册，请稍后重试。"],
    "comment.submit": ["ส่งให้ทีมคัดเลือก","Submit for review","提交审核"],
    "comment.wait": ["กำลังส่ง…","Sending…","正在发送…"],
    "comment.required": ["กรุณากรอกข้อความ","Please enter a message.","请填写内容。"],
    "stage.question": ["ตอนพิธีกรหันไปถาม","The host turns to ask a question","主持人转过来提问"],
    "stage.points": ["แล้ว HIEI ชี้มาที่ตัวเอง","and HIEI points to himself","HIEI 指了指自己"],
    "stage.arm": ["HITO โอบไหล่ HIEI","HITO puts an arm around HIEI","HITO 搂住 HIEI 的肩"],
    "stage.sign": ["ส่วน HIRO ชูป้ายต้อนรับ","as HIRO holds up a welcome sign","HIRO 举起了欢迎牌"],
    "photo.life": ["ดูภาพชีวิตปีหนึ่ง","See life in Year One","查看大一生活照"],
    "photo.face": ["· ภาพหน้าตรง","· Front portrait","· 正面照"],
    "ep03.summary": ["HITO มาตามหาเทปเก่า แต่หันมาอีกทีเพื่อนหายไปไหน","HITO came looking for an old cassette. He turns around and his friend is gone.","HITO 是来找旧磁带的，可一转身，朋友怎么不见了？"],
    "fresh.stage": ["สี่เพื่อนมองเวที Freshy Night","Four friends look towards the Freshy Night stage.","四个朋友望向迎新夜的舞台。"],
    "fresh.pose": ["เพื่อนขอถ่ายรูปสี่หนุ่ม","A friend asks to take a photo of the four of them.","朋友想给四个男生拍张照。"],
    "fresh.cup": ["โยนลูกปิงปองลงแก้วแดง","Throwing a ping-pong ball into a red cup.","把乒乓球投进红杯子。"],
    "fresh.sing": ["กอดคอร้องเพลง","Singing with their arms around each other.","勾肩搭背一起唱。"],
    "fresh.lean": ["สี่คนเอนตัวไปด้วยกัน","All four lean to one side.","四个人一起往一边倒。"],
    "fresh.camera": ["เพื่อนยกกล้องขึ้นถ่าย","A friend raises the camera.","朋友举起相机。"],
    "fresh.photo": ["ภาพหมู่ของทั้งสี่","A group photo of the four friends.","四个朋友的合影。"],
    "fresh.fourth": ["รูปใบนั้นบนโต๊ะ HIRO ปีสี่","That photo on HIRO’s desk in Year Four.","大四时，HIRO 桌上的那张照片。"],
    "fresh.listen": ["ฮิเออิก้มลงฟังฮิโระที่ชี้ไปทางเวที POLYCAT","HIEI leans in to hear HIRO, who points at POLYCAT on stage.","HIRO 指着台上的 POLYCAT，HIEI 俯身听他说话。"],
    "fresh.beat": ["ฮิเออิอมยิ้มพลางเคาะปลายนิ้วตามจังหวะที่ราวกั้นหน้าเวที","HIEI smiles, tapping along on the barrier with his fingertips.","HIEI 抿嘴笑着，指尖在舞台前的栏杆上打着拍子。"],
    "fresh.chords": ["ฮิโตะหลับตาเอนรับเสียงดนตรี นิ้วจับคอร์ดกลางอากาศจนสร้อยลอยขึ้นจากอก","Eyes closed, HITO leans into the music, playing chords in the air. His necklace swings off his chest.","HITO 闭眼沉浸在音乐里，手指在空中按着和弦，项链从胸前荡起。"],
    "fresh.light": ["ฮิเออินิ่งไปกลางฝูงคนที่กำลังเต้น แสงจากเวทีสะท้อนในตา","HIEI stands still as everyone dances around him, stage lights reflected in his eyes.","周围的人都在跳舞，HIEI 却静了下来，眼里映着舞台灯光。"],
    "fresh.rail": ["ฮิเออิก้มลงคุยกับฮิมะข้างราวกั้น ฮิมะแตะแขนเพื่อนฟังเงียบ ๆ","HIEI leans towards HIMA by the barrier. HIMA touches his arm and listens quietly.","栏杆旁，HIEI 俯身对 HIMA 说话。HIMA 轻碰他的手臂，静静听着。"],
    "fresh.fist": ["นักร้องหันไมค์ให้คนดู ฮิเออิชูกำปั้นร้องสุดเสียง เพื่อนพากันหันมามอง","The singer turns the mic to the crowd. HIEI raises a fist and belts it out. His friends turn to stare.","歌手把麦克风递向观众。HIEI 举拳放声唱，朋友们都转过头来看他。"],
    "fresh.throw": ["ฮิมะกระโดดโยนแจ็กเก็ตหนังข้ามหัวฮิโระ ฮิโตะกับฮิเออิเฮลั่น","HIMA jumps and flings his leather jacket over HIRO’s head. HITO and HIEI cheer.","HIMA 跳起来，把皮夹克扔过 HIRO 头顶。HITO 和 HIEI 大声欢呼。"],
    "fresh.catch": ["ฮิโระก้มคว้าแจ็กเก็ตจากใต้รองเท้าคนดู แว่นไหลลงมาขณะหัวเราะ","HIRO rescues the jacket from under the crowd’s feet. His glasses slip as he laughs.","HIRO 弯腰从人群脚下抢回夹克，笑得眼镜都滑了下来。"],
    "fresh.film": ["ฮิโระคล้องแจ็กเก็ตไว้ที่แขน ยกมือถือถ่ายฮิมะกับฮิโตะที่กอดคอร้องเพลง","Jacket over one arm, HIRO films HIMA and HITO singing with their arms around each other.","HIRO 手臂上挂着夹克，举起手机拍下勾肩唱歌的 HIMA 和 HITO。"],
    "fresh.wave": ["ฮิมะสวมแจ็กเก็ตคืน ฮิเออิโบกมือลาทั้งที่ยืนอยู่ข้างกัน ฮิโตะกับฮิโระหัวเราะ","HIMA puts his jacket back on. HIEI waves goodbye from right beside him. HITO and HIRO laugh.","HIMA 穿回夹克，身旁的 HIEI 却冲他挥手道别。HITO 和 HIRO 笑了。"],
    "fresh.waitlist": ["ฮิมะเจอชื่อตัวเองในรายชื่อสำรองอันดับสอง","HIMA finds his name second on the waiting list.","HIMA 在候补名单第二位看到了自己的名字。"],
    "fresh.pins": ["เพื่อนเปิดกล่องเข็มสามใบ ฮิมะยิ้มทั้งที่มือว่าง","His friends open three boxes of pins. HIMA smiles, empty-handed.","朋友们打开三个装着徽章的盒子。HIMA 两手空空，仍然笑着。"],
    "fresh.wrist": ["ฮิโตะคว้าข้อมือฮิมะชวนแทรกเข้าไปหน้าเวที","HITO grabs HIMA’s wrist and pulls him through the crowd towards the stage.","HITO 一把拉住 HIMA 的手腕，带他挤到舞台前。"],
    "fresh.pause": ["ปลายนิ้วของฮิเออิชะงักเหนือราวกั้นเมื่อได้ยินท่อนนั้น","At that line, HIEI’s fingertips freeze above the barrier.","听到那一句时，HIEI 的指尖停在了栏杆上方。"],
    "fresh.smile": ["ฮิโระลดมือถือ มองเพื่อนสามคนแล้วแอบยิ้ม","HIRO lowers his phone and smiles to himself at his three friends.","HIRO 放下手机，看着三个朋友偷偷笑了。"],
    "fresh.steps": ["หลังเวทีเงียบลง ทั้งสี่นั่งไหล่พิงกันบนขั้นบันได","Once the stage goes quiet, the four sit shoulder to shoulder on the steps.","舞台安静下来，四个人肩靠肩坐在台阶上。"],
    "fresh.himaPalm": ["จากสายตาฮิมะ ฝ่ามือที่ว่างเปล่ากับเงาของสี่คน","Through HIMA’s eyes, an empty palm and four shadows.","HIMA 眼中，空空的掌心和四个人的影子。"],
    "fresh.himaHand": ["จากสายตาฮิมะ ฮิโตะหันมายื่นมือให้กลางฝูงชน","HIMA sees HITO turn and reach for him in the crowd.","HIMA 看见人群中的 HITO 回头向他伸手。"],
    "fresh.hieiHands": ["จากสายตาฮิเออิ เห็นมือของคนข้าง ๆ ค่อย ๆ เกี่ยวกัน","HIEI sees two hands beside him slowly link fingers.","HIEI 看见身旁两只手的手指慢慢勾在一起。"],
    "fresh.hieiFriend": ["จากสายตาฮิเออิ ฮิมะโน้มเข้ามาฟังจนจบ","HIEI watches HIMA lean close and listen to the end.","HIEI 看着 HIMA 凑近，一直听到最后。"],
    "fresh.hitoGuitar": ["จากสายตาฮิโตะ นิ้วมือไล่คอร์ดตามมือกีตาร์บนเวที","HITO watches his fingers follow the chords of the guitarist on stage.","HITO 看见自己的手指跟着台上的吉他手变换和弦。"],
    "fresh.hitoBand": ["จากสายตาฮิโตะ สามเพื่อนเล่นเป็นวงส่งกลับมาให้เขา","HITO sees his three friends playing back to him like a band.","HITO 看见三个朋友像一支乐队一样为他演奏。"],
    "fresh.hiroFrame": ["จากสายตาฮิโระ ภาพในมือถือมีเพื่อนครบสามคน","On HIRO’s screen, all three of his friends fit in the frame.","HIRO 的手机画面里，三个朋友一个不少。"],
    "fresh.hiroSpace": ["จากสายตาฮิโระ เพื่อนเว้นที่แล้วกวักมือเรียกให้เข้ากล้อง","HIRO sees his friends make room and wave him into the shot.","HIRO 看见朋友们给他让出位置，招手叫他入镜。"],
    "player.close": ["ปิดภาพ","Close photo","关闭照片"],
    "player.start": ["เล่นภาพพร้อมเพลง","Play with music","播放配乐画面"],
    "credits.thanks": ["ขอบคุณเสียงเพลงดีดี","Thank you for the music","感谢那些好听的歌"],
    "credits.meet": ["ที่พาให้เราพบกัน ..","that brought us together…","让我们遇见彼此……"],
    "player.captions": ["แสดงข้อความเล่าเรื่อง","Show narration","显示旁白字幕"],
    "player.full": ["เต็มจอ","Full screen","全屏"],
    "player.chapter": ["เลือกช่วง","Choose a section","选择片段"],
    "player.night": ["คืนเฟรชชี่","Freshy Night","迎新夜"],
    "player.front": ["หน้าเวที","Front row","舞台前"],
    "player.concert": ["คอนเสิร์ต","Concert","演唱会"],
    "player.nextHiei": ["ต่อไป HIEI","Next · HIEI","下一位 · HIEI"],
    "player.voice": ["เลือกความทรงจำ","Choose a memory","选择一段回忆"],
    "player.memories": ["เรื่องเดียวกันในสี่ความทรงจำ","One night, four memories","同一晚，四段回忆"],
    "player.select": ["เลือกชื่อเพื่อน หรือปล่อยให้เพลงวน","Pick a friend or let the music loop.","选一个人，或让音乐循环播放。"],
    "player.hima": ["ดูความทรงจำของ HIMA","See HIMA’s memory","看 HIMA 的回忆"],
    "player.space": ["ที่ว่าง","A Place for Me","留给我的位置"],
    "player.hiei": ["ดูความทรงจำของ HIEI","See HIEI’s memory","看 HIEI 的回忆"],
    "player.when": ["วันไหน","Which Day?","哪一天？"],
    "player.hito": ["ดูความทรงจำของ HITO","See HITO’s memory","看 HITO 的回忆"],
    "player.band": ["วงของผม","My Band","我的乐队"],
    "player.hiro": ["ดูความทรงจำของ HIRO","See HIRO’s memory","看 HIRO 的回忆"],
    "player.behind": ["หลังกล้อง","Behind the Camera","镜头后面"],
    "player.track": ["ครั้งแรก · Blissonic","First Time · Blissonic","第一次 · Blissonic"],
    "player.song": ["เล่นเพลง","Play music","播放音乐"],
    "player.seek": ["ตำแหน่งเพลง","Playback position","播放进度"],
    "player.repeat": ["เปิดหรือปิดการวนช่วงคอนเสิร์ต","Toggle concert loop","开关演唱会片段循环"],
    "player.loop": ["วนเพลง","Loop","循环"],
    "himaVoice.numbers": ["วันนั้นผมจำได้อยู่สองตัวเลข","I remember two numbers from that day.","那天，我只记得两个数字。"],
    "himaVoice.wait": ["สำรองอันดับสอง ต้องรอคนสละสิทธิ์สองคน","Second on the waiting list. Two people had to give up their places.","候补第二。得有两个人放弃名额才轮得到我。"],
    "himaVoice.pins": ["ส่วนเข็มที่พวกมันได้กัน… สามอัน","And the pins my friends got… Three.","他们拿到的徽章呢……三枚。"],
    "himaVoice.behind": ["คืนนั้นผมยืนอยู่ข้างหลังพวกมัน","That night I stood behind them.","那晚，我站在他们后面。"],
    "himaVoice.call": ["“ฮิมะ มึงจะยืนตรงนั้นอีกนานมั้ย”","“HIMA, you gonna stand back there all night?”","“HIMA，你还要在后面站多久啊？”"],
    "himaVoice.reply": ["ไอ้โตะมันไม่รอฟังผมตอบด้วยซ้ำ","HITO didn’t even wait for an answer.","HITO 压根没等我回答。"],
    "himaVoice.start": ["จำไม่ได้แล้วว่าใครเริ่มก่อน","I forget who started it.","我已经忘了是谁先闹起来的。"],
    "himaVoice.shirt": ["“เชี่ย! เสื้อกู!”","“Shit! My jacket!”","“靠！我的外套！”"],
    "himaVoice.save": ["ไอ้โร่เก็บทันด้วย","HIRO actually got it back in time.","HIRO 居然还真给我捡回来了。"],
    "himaVoice.still": ["คืนนั้นผมยังเป็นตัวสำรองอันดับสอง","I was still second on the waiting list that night.","那晚，我还是候补第二。"],
    "himaVoice.middle": ["แต่พวกมันขยับให้ผมนั่งตรงกลาง","But they scooted over so I could sit in the middle.","可他们往旁边挪了挪，让我坐在正中间。"],
    "himaVoice.here": ["เห็นมั้ย… ผมอยู่ตรงนี้","See? That’s me, right there.","看见没？我就在这儿。"],
    "hieiVoice.stop": ["จำได้ว่ามือผมหยุดตรงท่อนนี้","I remember my hand stopping right here.","我记得听到这里，手就停了。"],
    "hieiVoice.know": ["ก่อนหน้านั้นไอ้โร่ถามว่ารู้จักวงนี้มั้ย","HIRO had just asked if I knew this band.","刚才 HIRO 还问我认不认识这支乐队。"],
    "hieiVoice.thai": ["ผมบอกว่าไม่ค่อยได้ฟังเพลงไทย","I told him I hardly listened to Thai music.","我说我不太听泰语歌。"],
    "hieiVoice.line": ["แล้วเขาก็ร้องประโยคนึง","Then the singer sang this one line.","接着，主唱唱了这么一句。"],
    "hieiVoice.said": ["ประโยคที่ผมเคยพูดกับใครคนนึง","Something I’d once said to someone.","那是我曾经对一个人说过的话。"],
    "hieiVoice.meet": ["“เราเจอกันอีกได้ใช่มั้ย”","“We’ll see each other again, right?”","“我们还能再见吧？”"],
    "hieiVoice.yes": ["เขาบอกว่า “ได้ดิ”","They said, “Of course.”","对方说，“当然啊。”"],
    "hieiVoice.date": ["“แล้วมึงได้นัดกันมั้ย”","“So did you two set a date?”","“那你们约好了吗？”"],
    "hieiVoice.ask": ["จนป่านนี้ผมยังไม่กล้าถามเลย","I still haven’t worked up the nerve to ask…","直到现在，我还是没敢问……"],
    "hieiVoice.when": ["ว่าวันไหน","Which day?","哪一天？"],
    "hieiVoice.water": ["ไอ้ฮิมะบอกจะไปเอาน้ำ","HIMA said he was going to get some water.","HIMA 说去拿瓶水。"],
    "hieiVoice.farewell": ["“จนกว่าเราจะพบกันใหม่ เยี่ยห์”","“Till we meet again, yeah!”","“直到我们再次相见，耶！”"],
    "hieiVoice.steps": ["“กูไปแค่สามก้าวเองไอ้สัส!”","“Dude, I took three damn steps!”","“靠，我才走了三步啊！”"],
    "hieiVoice.sing": ["ตั้งแต่นั้น ผมก็ร้องส่งพวกมันทุกที","Now I sing them off every time.","从那以后，他们一走，我就唱这句送行。"],
    "hitoVoice.listen": ["ตรงนี้แหละ ฟังกีตาร์ดิ","Right here. Listen to that guitar.","就这儿，听听这吉他。"],
    "hitoVoice.hand": ["มือซ้ายผมไปเองเลย","My left hand moved on its own.","我的左手自己就动起来了。"],
    "hitoVoice.stage": ["ตอนแรกก็อยากขึ้นไปเล่นบนนั้นนะ","At first I wanted to get up there and play.","一开始，我也想上台弹。"],
    "hitoVoice.turn": ["แต่พอหันกลับมา…","But when I turned around…","可一回头……"],
    "hitoVoice.band": ["ผมมีวงของผมแล้วว่ะ","I already had a band.","我已经有自己的乐队了啊。"],
    "hitoVoice.drums": ["มือกลองโยนเสื้อทิ้งกลางเพลง","My drummer flung his jacket off mid-song.","鼓手唱到一半把外套扔了。"],
    "hitoVoice.keys": ["มือคีย์บอร์ดลงไปเก็บ","My keyboard player went to fetch it.","键盘手弯下腰去捡。"],
    "hitoVoice.singer": ["ส่วนนักร้องนำวงผม…","And my lead singer…","至于我家主唱……"],
    "hitoVoice.music": ["“ไหนมึงบอกไม่ค่อยฟังเพลงไทยไง!”","“I thought you hardly listened to Thai music!”","“你不是说你不怎么听泰语歌吗！”"],
    "hitoVoice.harmony": ["“ไอ้โร่ ถ่ายตอนกูร้องประสานไว้ปะ”","“HIRO, did you get me singing harmony?”","“HIRO，我唱和声那段你录了吗？”"],
    "hitoVoice.yes": ["“ถ่ายดิ”","“Sure did.”","“录了啊。”"],
    "hitoVoice.play": ["ผมขอมันเปิดฟัง","I asked him to play it back.","我让他放来听听。"],
    "hitoVoice.where": ["ไหนเสียงกูวะ","Where the hell’s my voice?","我的声音呢？"],
    "hitoVoice.gone": ["แล้ววงไปไหน","Where’s the band?","乐队呢？"],
    "hitoVoice.clip": ["ทั้งคลิปมีแต่เสียงไอ้โร่","All you could hear was HIRO.","整段视频里只有 HIRO 的声音。"],
    "hiroVoice.record": ["ผมตั้งใจจะอัดเสียงไอ้โตะนะ","I swear I meant to record HITO.","我真的是想录 HITO 的。"],
    "hiroVoice.mic": ["ลืมไปว่าไมค์มันอยู่ใกล้ปากใครที่สุด","I forgot whose mouth was closest to the mic.","就是忘了谁的嘴离麦克风最近。"],
    "hiroVoice.photos": ["คืนนั้นผมถ่ายไว้เยอะมาก","I took so many photos that night.","那天晚上，我拍了好多照片。"],
    "hiroVoice.solo": ["ไอ้โตะตอนโซโล่","HITO playing his solo.","HITO 弹独奏的时候。"],
    "hiroVoice.jacket": ["ไอ้ฮิมะตอนโยนเสื้อ","HIMA tossing his jacket.","HIMA 扔外套的时候。"],
    "hiroVoice.singing": ["ไอ้ฮิเออิตอนร้องลั่น","HIEI singing his heart out.","HIEI 放声唱的时候。"],
    "hiroVoice.scroll": ["พอไล่ดูทีละรูป…","Then I scrolled through them…","后来一张一张翻过去……"],
    "hiroVoice.three": ["มีแต่พวกมันสามคน","Just the three of them.","全是他们三个。"],
    "hiroVoice.join": ["“ไอ้แว่น เข้ามาดิวะ!”","“Hey, Four-Eyes! Get in here!”","“喂，眼镜仔！快进来啊！”"],
    "hiroVoice.camera": ["ผมเลยฝากคนข้าง ๆ ถ่ายให้","So I handed the camera to someone next to me.","我就请旁边的人帮忙拍了一张。"],
    "hiroVoice.last": ["“ชิดกันหน่อย เหลือรูปสุดท้ายแล้ว”","“A little closer. Last shot!”","“再靠近点，最后一张了！”"],
    "hiroVoice.shutter": ["ไม่มีใครได้ยินเสียงชัตเตอร์เลย","None of us heard the shutter.","谁也没听见快门声。"],
    "hiroVoice.stairs": ["หลังจากนั้น เรานั่งพักกันตรงบันได","Afterwards we sat down on the steps.","后来，我们坐在台阶上歇了会儿。"],
    "hiroVoice.stay": ["ไม่มีใครลุกกลับสักคน","Nobody got up to leave.","谁也没起身要走。"],
    "hiroVoice.desk": ["ปีสี่แล้ว รูปนี้ก็ยังอยู่บนโต๊ะผม","It’s Year Four. That photo’s still on my desk.","都大四了，这张照片还在我桌上。"],
    "fresh.meet": ["วันแรกที่นัดกันมาเจอเพื่อนใหม่","The day we first met our new friends.","第一次约好见新朋友的那天。"],
    "fresh.hiro": ["ปีสี่แล้ว รูปนี้ก็ยังอยู่บนโต๊ะฮิโระ","It’s Year Four. That photo’s still on HIRO’s desk.","都大四了，这张照片还在 HIRO 桌上。"],
    "fresh.versions": ["คนในรูปจำคืนนั้นได้คนละแบบ","Everyone in the photo remembers that night differently.","照片里的每个人，记得的都是不一样的夜晚。"],
    "fresh.second": ["คนที่สองจากซ้ายยังไม่รู้เลยว่าจะได้เรียนกับเพื่อนไหม","The second from the left still didn’t know if he’d get to study with his friends.","左起第二个，还不知道自己能不能和朋友一起上学。"],
    "player.preview": ["ลองดูรอยต่อ","Preview transition","试听衔接"],
    "player.hold": ["พักภาพและเพลง","Pause photos and music","暂停画面和音乐"],
    "player.loading": ["กำลังเตรียมเพลง…","Loading music…","正在加载音乐…"],
    "player.replay": ["เล่นใหม่","Replay","重播"],
    "player.resume": ["เล่นต่อ","Resume","继续播放"],
    "player.once": ["เล่นครั้งเดียว","Play once","播放一次"],
    "player.unmute": ["เปิดเสียง","Unmute","取消静音"],
    "player.error": ["เปิดเพลงไม่ได้ กรุณาลองกดเล่นอีกครั้ง","Can’t play music. Please try again.","音乐播放失败，请重试。"],
    "opening.pause": ["Ⅱ หยุดชั่วคราว","Ⅱ Pause","Ⅱ 暂停"],
    "opening.again": ["▶ ดูอีกครั้ง","▶ Replay","▶ 重播"],
    "opening.resume": ["▶ เล่นต่อ","▶ Resume","▶ 继续播放"],
    "credits.label": ["เครดิตเพลง","Music credits","音乐鸣谢"],
    "credits.jelly": ["ลืม (Forgotten) · JELLY ROCKET","Forgotten · JELLY ROCKET","遗忘 · JELLY ROCKET"],
    "trust.envelope": ["มือถือซองกระดาษสีน้ำตาลอยู่หน้าโรงละคร","A hand holds a brown envelope outside the theatre.","剧场门前，一只手拿着牛皮纸信封。"],
    "trust.beforeFirst": ["ก่อนขึ้นปี 1","Before Y1","大一前"],
    "trust.return": ["กลับมาตอนปี 4","Back to Year 4","回到大四"],
    "nav.mobile": ["Mobile navigation","Mobile navigation","移动端导航"],
    "nav.mainMenu": ["MMD Privé main navigation","MMD Privé main navigation","MMD Privé 主导航"],
    "nav.services": ["Services","Services","服务"],
    "nav.careers": ["ร่วมงานกับ MMD","Work with MMD","加入 MMD"],
    "nav.partner": ["ร่วมเป็นพาร์ตเนอร์","Become a partner","成为合作伙伴"],
    "nav.contact": ["Contact","Contact","联系我们"],
    "nav.language": ["ภาษา","Language","语言"],
    "tile.HIMANow": ["HIMA ตอนปี 4 แตะเพื่อดูก่อนขึ้นปี 1","HIMA in Year 4. Tap to see him before Year 1.","大四的 HIMA，轻触查看大一前的样子。"],
    "tile.HIMAThen": ["HIMA ก่อนขึ้นปี 1 แตะเพื่อดูตอนปี 4","HIMA before Year 1. Tap to see him in Year 4.","大一前的 HIMA，轻触查看大四的样子。"],
    "player.nextHIMA": ["ต่อไป HIMA","Next · HIMA","下一位 · HIMA"],
    "tile.HITONow": ["HITO ตอนปี 4 แตะเพื่อดูก่อนขึ้นปี 1","HITO in Year 4. Tap to see him before Year 1.","大四的 HITO，轻触查看大一前的样子。"],
    "tile.HITOThen": ["HITO ก่อนขึ้นปี 1 แตะเพื่อดูตอนปี 4","HITO before Year 1. Tap to see him in Year 4.","大一前的 HITO，轻触查看大四的样子。"],
    "player.nextHITO": ["ต่อไป HITO","Next · HITO","下一位 · HITO"],
    "tile.HIEINow": ["HIEI ตอนปี 4 แตะเพื่อดูก่อนขึ้นปี 1","HIEI in Year 4. Tap to see him before Year 1.","大四的 HIEI，轻触查看大一前的样子。"],
    "tile.HIEIThen": ["HIEI ก่อนขึ้นปี 1 แตะเพื่อดูตอนปี 4","HIEI before Year 1. Tap to see him in Year 4.","大一前的 HIEI，轻触查看大四的样子。"],
    "tile.HIRONow": ["HIRO ตอนปี 4 แตะเพื่อดูก่อนขึ้นปี 1","HIRO in Year 4. Tap to see him before Year 1.","大四的 HIRO，轻触查看大一前的样子。"],
    "tile.HIROThen": ["HIRO ก่อนขึ้นปี 1 แตะเพื่อดูตอนปี 4","HIRO before Year 1. Tap to see him in Year 4.","大一前的 HIRO，轻触查看大四的样子。"],
    "player.nextHIRO": ["ต่อไป HIRO","Next · HIRO","下一位 · HIRO"],
    "player.joinHIMA": ["ฟังช่วงเปลี่ยนจาก HIMA ไป HIEI","Hear the transition from HIMA to HIEI","试听从 HIMA 到 HIEI 的衔接"],
    "player.joinHIEI": ["ฟังช่วงเปลี่ยนจาก HIEI ไป HITO","Hear the transition from HIEI to HITO","试听从 HIEI 到 HITO 的衔接"],
    "player.joinHITO": ["ฟังช่วงเปลี่ยนจาก HITO ไป HIRO","Hear the transition from HITO to HIRO","试听从 HITO 到 HIRO 的衔接"],
    "player.joinHIRO": ["ฟังช่วงเปลี่ยนจาก HIRO ไป HIMA","Hear the transition from HIRO to HIMA","试听从 HIRO 到 HIMA 的衔接"],
    "fresh.kicker": ["FRESHY NIGHT","FRESHY NIGHT","迎新夜"],
    "fresh.front": ["FRONT ROW","FRONT ROW","舞台前"],
    "credits.special": ["SPECIAL THANKS","SPECIAL THANKS","特别鸣谢"],
    "fresh.pauseLabel": ["Ⅱ Freshy Night","Ⅱ Freshy Night","Ⅱ 迎新夜"],
    "credits.end": ["SPECIAL THANKS\nขอบคุณเสียงเพลงดีดี\nที่พาให้เราพบกัน ..","SPECIAL THANKS\nThank you for the music\nthat brought us together…","特别鸣谢\n感谢那些好听的歌\n让我们遇见彼此……"]
  };

  const dict = W.I18N_DICT = W.I18N_DICT || {};
  ["th", "en", "zh"].forEach((lang, index) => {
    const table = dict[lang] = dict[lang] || {};
    for (const [name, copy] of Object.entries(rows)) table["tmib." + name] = copy[index];
  });
})(window);

;

/* SOURCE: pages/tmib.runtime.js */
/* Trust Me in Bangkok. Keep Webflow's elements, events, media and access checks intact. */
(function (W, D) {
  "use strict";

  const path = W.location.pathname.replace(/\/+$/, "");
  if (!["/tmib", "/trustme", "/tmib/stories"].includes(path)) return;

  // The embeds mix bare text with links, line breaks, styled fragments and controls.
  // Bind only exact source strings, never replace the containing element's HTML.
  const selector = [
    "#tmib-v3", "#tmt", "#tmib-lv15", "#tmib-account", "#tmib-public-lv3",
    "#hima-reader-note", "#hs-view", ".bt-entry", "head title",
    'meta[name="description"],meta[name="twitter:description"],meta[name="twitter:title"]', 'meta[property$=":description"]', 'meta[property$=":title"]'
  ].join(",");
  const ignore = "script,style,svg,noscript,template,code,pre,[contenteditable]," +
    "[data-no-i18n],#hima-editor-picks,#hima-comments blockquote,#hima-comments cite,.tmib-languages";
  const attrs = ["title", "alt", "aria-label", "placeholder", "aria-description", "data-wait"];
  const keys = new Map();
  const originals = new WeakMap();
  const roots = new Set();
  const statusCopies = new WeakMap();
  const normalize = value => value.replace(/\s+/g, " ").trim();
  const dict = W.I18N_DICT;
  for (const [key, text] of Object.entries(dict.th)) {
    if (key.startsWith("tmib.")) keys.set(normalize(text), key);
  }
  let lang = "th";
  let control;
  const message = key => dict[lang][key] || dict.th[key];

  function translate(raw) {
    if (lang === "th") return raw;
    const key = keys.get(normalize(raw));
    if (key) return raw.replace(/\S[\s\S]*\S|\S/, () => message(key));
    // The stage writes both lines to the same text node when a shot is selected.
    if (raw.includes("\n")) return raw.split("\n").map(translate).join("\n");
    return raw;
  }

  function render(node, attr, raw) {
    if (!raw) return;
    let fields = originals.get(node);
    const previous = fields && fields.get(attr);
    const source = previous && previous.output === raw ? previous.source : raw;
    let output = translate(source);
    if (output === source && !previous) return;
    if (lang === "en" && !attr && node.parentElement && !/\s$/.test(output)) {
      const next = node.nextSibling || node.parentElement.nextSibling;
      if (next && (next.nodeName === "WBR" || (next.nodeName === "I" && node.parentElement.id === "opening-title"))) output += " ";
    }
    if (!fields) originals.set(node, fields = new Map());
    fields.set(attr, { source, output });
    if (output === raw) return;
    if (attr) node.setAttribute(attr, output);
    else if (W.TextTrackCue && node instanceof W.TextTrackCue) node.text = output;
    else node.data = output;
  }

  // The live hero checks these Thai status strings via textContent to decide when
  // to retry. A rendered span keeps the status text readable by that code verbatim.
  function status(el) {
    const text = el.textContent;
    const key = keys.get(normalize(text));
    const current = statusCopies.get(el);
    if (lang === "th" || !key) {
      if (current && current.parentNode === el) el.textContent = text;
      statusCopies.delete(el);
      return;
    }
    let span = current;
    if (!span || span.parentNode !== el) {
      span = D.createElement("span");
      span.attachShadow({mode: "open"});
      span.textContent = text;
      statusCopies.set(el, span);
      el.replaceChildren(span);
    }
    if (span.shadowRoot.textContent !== message(key)) span.shadowRoot.textContent = message(key);
  }

  function accountLabel(el) {
    const key = keys.get(normalize(el.textContent));
    return key && key.startsWith("tmib.account.");
  }

  function update(el) {
    if (el.matches(ignore)) return;
    // Account names are user data, even if a name happens to match a title.
    if (el.matches("#tmib-account .ma-info b") && !accountLabel(el)) {
      const copy = statusCopies.get(el);
      if (copy && copy.parentNode === el) el.textContent = copy.textContent;
      statusCopies.delete(el);
      return;
    }
    for (const attr of attrs) render(el, attr, el.getAttribute(attr));
    if (el.matches("meta")) render(el, "content", el.content);
    if (el.matches('input[type="submit"]')) render(el, "value", el.getAttribute("value"));
    if (el.matches("#tmib-account .ma-info b,#hh7 .status")) {
      status(el);
      return;
    }
    if (el.matches("#tmib-v3,#tmib-account,#hima-after-05,#hiei-special,#tmib-lv15")) el.lang = lang;
    if (el.matches("#hima-pen,#hima-text") && el.validity.customError &&
        ["th", "en", "zh"].some(code => el.validationMessage === dict[code]["tmib.comment.required"])) {
      el.setCustomValidity(message("tmib.comment.required"));
    }
    if (el.matches("textarea")) return;
    for (const child of el.childNodes) {
      if (child.nodeType === 3) render(child, "", child.data);
      else if (child.nodeType === 1) update(child);
    }
  }

  // Only the existing end-credit cue is localized. Preserve timings and music.
  function credits() {
    for (const video of D.querySelectorAll('video[data-tmib-score="youth"]')) {
      for (const track of video.textTracks) {
        if (track.label !== dict.th["tmib.credits.label"]) continue;
        for (const cue of track.cues || []) {
          if (cue.text === dict.th["tmib.credits.end"] || originals.has(cue)) render(cue, "", cue.text);
        }
      }
    }
  }

  function portrait() {
    const dialog = D.querySelector("#tmib-v3 #portrait");
    const selected = dialog && dialog.querySelector('[data-image][aria-pressed="true"]');
    if (!selected) return;
    const photo = dialog.querySelector("img");
    const name = (dialog.dataset.person || "").toUpperCase() || message("tmib.stage.openHouse");
    const front = dialog.dataset.view === "front" ? " " + message("tmib.photo.face") : "";
    const alt = name + " · " + selected.textContent + front;
    if (photo && photo.alt !== alt) photo.alt = alt;
  }

  function refreshControl() {
    if (!control) return;
    control.setAttribute("aria-label", message("tmib.nav.language"));
    for (const button of control.children) {
      button.setAttribute("aria-pressed", String(button.lang === lang));
    }
  }

  function switcher(header) {
    const row = header && header.querySelector(".hpfh-header-inner");
    if (!control) {
      control = D.createElement("div");
      control.className = "tmib-languages";
      control.setAttribute("role", "group");
      for (const [code, label, full] of [["th", "TH", "ไทย"], ["en", "EN", "English"], ["zh", "中文", "简体中文"]]) {
        const button = D.createElement("button");
        button.type = "button";
        button.lang = code;
        button.textContent = label;
        button.setAttribute("aria-label", full);
        button.addEventListener("click", () => W.MMD_I18N.setLang(code));
        control.append(button);
      }
    }
    const style = D.createElement("style");
    style.textContent = [
      ".tmib-languages{display:flex;justify-content:center;align-items:center;gap:2px;flex:none;background:#501f2d;color:#fff8ef}",
      ".tmib-languages button{font:600 12px/1 system-ui,sans-serif;min-height:40px;min-width:36px;padding:0 6px;color:inherit;border:0;cursor:pointer;background:transparent}",
      ".tmib-languages button[aria-pressed=true]{color:#f6d49c;text-decoration:underline;text-underline-offset:5px}",
      ".tmib-languages button:focus-visible{outline:2px solid #f6d49c;outline-offset:-3px}",
      ".hpfh-header-inner .tmib-languages{background:transparent;margin-left:auto}",
      ".hpfh-header-inner .hpfh-nav+.tmib-languages{margin-left:0}",
      "@media(max-width:380px){.hpfh-header-inner .bh-brand-name{display:none}}"
    ].join("\n");
    if (row) {
      header.append(style);
      row.insertBefore(control, row.querySelector("[data-hpfh-menu-button]"));
    } else {
      D.head.append(style);
      D.body.prepend(control);
    }
    refreshControl();
  }

  function refresh() {
    for (const root of roots) {
      if (!root.isConnected) roots.delete(root);
      else if (root instanceof ShadowRoot) Array.from(root.children).forEach(update);
      else update(root);
    }
    portrait();
    credits();
    refreshControl();
  }

  const observer = new MutationObserver(records => {
    const changed = new Set();
    for (const record of records) {
      const el = record.target.nodeType === 3 ? record.target.parentElement : record.target;
      if (!el || !el.isConnected || !el.closest || el.closest(ignore)) continue;
      if (el.closest("#hh7 .status,#tmib-account .ma-info b")) {
        changed.add(el.closest("#hh7 .status,#tmib-account .ma-info b"));
      } else if (record.type === "attributes") {
        render(el, record.attributeName, el.getAttribute(record.attributeName));
      } else if (record.type === "characterData") {
        render(record.target, "", record.target.data);
      } else {
        for (const added of record.addedNodes) {
          if (added.nodeType === 3) render(added, "", added.data);
          if (added.nodeType === 1) changed.add(added);
        }
      }
    }
    for (const el of changed) if (el.isConnected) update(el);
    if (D.querySelector("#portrait[open]")) portrait();
  });

  function register(root) {
    if (!root || roots.has(root)) return;
    roots.add(root);
    // Keep the generic Webflow reverse binder off these mixed-content embeds.
    if (!(root instanceof ShadowRoot)) root.setAttribute("data-mmd-i18n-skip", "");
    observer.observe(root, {
      subtree: true, childList: true, characterData: true, attributes: true,
      attributeFilter: attrs.concat("value")
    });
  }

  function discover() {
    const header = D.querySelector("[data-mmd-home-bar]")?.shadowRoot;
    if (header && !roots.has(header)) {
      register(header);
      switcher(header);
    }
    register(D.getElementById("tmib-memories")?.shadowRoot);
    register(D.getElementById("hs-view"));
    register(D.querySelector(".bt-entry"));
  }

  function start() {
    for (const node of D.querySelectorAll(selector)) register(node);
    discover();
    if (!control) switcher();
    // The player creates its shadow tree on first open, without adding a host node.
    const ending = D.querySelector("#tmib-v3 #ending");
    if (ending) {
      const mounted = new MutationObserver(() => {
        const player = D.getElementById("tmib-memories")?.shadowRoot;
        if (!player) return;
        mounted.disconnect();
        register(player);
        Array.from(player.children).forEach(update);
      });
      mounted.observe(ending, { attributes: true, attributeFilter: ["open"] });
    }
    new MutationObserver(() => {
      const count = roots.size;
      discover();
      if (roots.size !== count) refresh();
    }).observe(D.body, { childList: true });
    D.addEventListener("loadedmetadata", event => {
      if (event.target.matches?.('video[data-tmib-score="youth"]')) queueMicrotask(credits);
    }, true);
    D.addEventListener("input", event => {
      const input = event.target;
      if (input.matches?.("#hima-pen,#hima-text") && input.validity.customError &&
          input.validationMessage === dict.th["tmib.comment.required"]) {
        input.setCustomValidity(message("tmib.comment.required"));
      }
    });
    const css = D.createElement("style");
    css.textContent = [
      '#tmib-account[data-hh-checking] .ma-info:before{content:attr(data-checking)}',
      'html[lang="en"] #tmt .t17{white-space:normal;text-wrap:balance}',
      'html[lang="en"] #tmt :is(.t28,.t66,.t70),html[lang="en"] #tmib-v3 h1{text-wrap:balance;overflow-wrap:anywhere}',
      '@media(max-width:520px){html:not([lang="th"]) #tmib-lv15 .si-head{flex-wrap:wrap;gap:10px 16px}html:not([lang="th"]) #tmib-lv15 .si-head .si-more{position:static;margin-bottom:0}}',
      'html[lang="zh"] :is(#tmt,#tmib-v3,#tmib-lv15) :is(h1,h2,h3,p){line-break:strict;word-break:normal}'
    ].join("\n");
    D.head.append(css);
    D.addEventListener("mmd:i18n:ready", language);
    D.addEventListener("mmd:i18n:change", language);
    if (W.MMD_I18N) language({detail: {lang: W.MMD_I18N.getLang()}});
  }

  function language(event) {
    lang = event.detail.lang;
    // Keep links opened with ?lang= consistent with subsequent manual choices.
    const url = new URL(W.location.href);
    if (event.type === "mmd:i18n:change" && url.searchParams.has("lang") && url.searchParams.get("lang") !== lang) {
      url.searchParams.set("lang", lang);
      W.history.replaceState(W.history.state, "", url);
    }
    const info = D.querySelector("#tmib-account .ma-info");
    if (info) info.dataset.checking = message("tmib.account.checking");
    refresh();
  }

  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", start, {once: true});
  else start();
})(window, document);

;

/* SOURCE: completed-pages.registry.js */
/* MMD Prive — completed/current route registry for canonical i18n rollout.
   2026-09-04. Historical previews, copies, placeholders and drafts are excluded. */
(function () {
  "use strict";

  var W = window;
  var routes = [
    { path: "/", world: "public" },
    { path: "/profiles", world: "public", bundle: "profiles" },
    { path: "/public/access", world: "public" },
    { path: "/services/companion", world: "public" },
    { path: "/booking", world: "public" },
    { path: "/find", world: "public" },
    { path: "/apply/public-model", world: "public", bundle: "public-model-apply" },
    { path: "/therapists", world: "mms" },
    { path: "/membership", world: "member" },
    { path: "/terms", world: "trust" },
    { path: "/privacy-policy", world: "trust" },
    { path: "/aftercare", world: "trust" },
    { path: "/tmib", world: "public" },
    { path: "/trust/start", world: "trust" },
    { path: "/trust/inme", world: "trust" },

    { path: "/member/login", world: "member" },
    { path: "/member/dashboard", world: "member" },
    { path: "/member/requests", world: "member" },
    { path: "/member/private", world: "member" },
    { path: "/member/membership", world: "member" },
    { path: "/member/kenji-ai-20", world: "member" },
    { path: "/sigil/member/membership/benefits", world: "member", bundle: "member-membership-benefits" },
    { path: "/pay/membership", world: "member" },
    { path: "/confirm/payment-proof", world: "member" },
    { path: "/confirm/public-access-payment", world: "public" },
    { path: "/confirm/public-access-received", world: "public" },
    { path: "/confirm/access-proof", world: "public" },
    { path: "/blackcard/black-card", world: "member", bundle: "blackcard-black-card" },
    { path: "/blackcard/confirm", world: "member", bundle: "blackcard-confirm" },

    { path: "/promotion/6-years-care-back", world: "campaign", bundle: "care-back" },
    { path: "/promotion/6-years-care-back/wish", world: "campaign", bundle: "care-back-wish" },

    { path: "/male-massage/", world: "mms", bundle: "mms" },
    { path: "/male-massage/home", world: "mms", bundle: "mms" },
    { path: "/male-massage/how-to-use", world: "mms", bundle: "mms" },
    { path: "/male-massage/member/mms-booking", world: "mms", bundle: "mms" },
    { path: "/male-massage/therapists/mms", world: "mms", bundle: "mms" },
    { path: "/apply/mms-therapist", world: "mms", bundle: "mms-therapist-application" },
    { path: "/apply/mms-therapist-benefits", world: "mms" },
    { path: "/apply/mms-therapist-rules", world: "mms" },
    { path: "/male-massage/rules/mms-therapist", world: "mms" },
    { path: "/male-massage/apply/mms-fast-track", world: "mms" },

    { path: "/partner/referral", world: "partner" },
    { path: "/shop", world: "shop", bundle: "mmd-shop" },
    { path: "/shop/supplier/portal", world: "shop", bundle: "mmd-shop" },

    { path: "/studio", world: "internal" },
    { path: "/internal/admin/studio", world: "internal" },
    { path: "/internal/admin/studio/upload", world: "internal" },
    { path: "/internal/admin/studio/review", world: "internal" },
    { path: "/internal/admin/studio/model-preview", world: "internal" },
    { path: "/internal/admin/kenji", world: "internal" },
    { path: "/internal/admin/kenji-client-intake", world: "internal" },
    { path: "/internal/admin/jobs/create-job", world: "internal" },
    { path: "/internal/admin/member-intelligence", world: "internal" },
    { path: "/internal/admin/membership-access", world: "internal" }
  ];

  var normalized = routes.map(function (item) {
    return Object.assign({
      locales: ["th", "en", "zh"],
      runtime: "canonical",
      fallback: "selected>th>en>existing-copy",
      exposure: item.world === "internal" ? "internal" : "customer-safe"
    }, item);
  });

  W.MMD_I18N_COMPLETED_ROUTES = normalized;

  function current() {
    var path = (location.pathname || "/").replace(/\/+$/, "") || "/";
    for (var i = 0; i < normalized.length; i += 1) {
      var candidate = normalized[i].path.replace(/\/+$/, "") || "/";
      if (candidate === path) return normalized[i];
    }
    return null;
  }

  try {
    var active = current();
    if (active) {
      document.documentElement.setAttribute("data-mmd-i18n-route", active.path);
      document.documentElement.setAttribute("data-mmd-world", document.documentElement.getAttribute("data-mmd-world") || active.world);
      document.documentElement.setAttribute("data-mmd-i18n-runtime", "canonical");
    }
  } catch (_) {}
})();

;

/* SOURCE: i18n.autobind.js */
/* =====================================================
   MMD Prive i18n Auto-bind — v1.0.1 (2026-09-04)

   Migration bridge for finished Webflow pages that were built before
   data-i18n attributes became mandatory. It binds ONLY exact, unique
   dictionary values and never guesses translations.
   ===================================================== */
(function () {
  "use strict";

  var W = window;
  var D = document;
  if (W.__MMD_I18N_AUTOBIND_V1__) return;
  W.__MMD_I18N_AUTOBIND_V1__ = true;

  var LANGS = ["th", "en", "zh"];
  var TEXT_SELECTOR = "h1,h2,h3,h4,h5,h6,p,span,strong,small,em,button,a,label,summary,option,legend,dt,dd,li";
  var ATTRS = [
    { name: "placeholder", binding: "data-i18n-placeholder" },
    { name: "title", binding: "data-i18n-title" },
    { name: "aria-label", binding: "data-i18n-aria-label" }
  ];

  function norm(value) {
    return String(value == null ? "" : value).replace(/\s+/g, " ").trim();
  }

  function currentPath() {
    return (location.pathname || "/").replace(/\/+$/, "") || "/";
  }

  function completedRoute() {
    var registry = W.MMD_I18N_COMPLETED_ROUTES;
    if (!Array.isArray(registry) || !registry.length) return false;
    var path = currentPath();
    for (var i = 0; i < registry.length; i += 1) {
      var candidate = String(registry[i].path || "/").replace(/\/+$/, "") || "/";
      if (candidate === path) return true;
    }
    return false;
  }

  function usable(value) {
    var text = norm(value);
    return text.length >= 2 && text.length <= 1200;
  }

  function dictionary() {
    return W.I18N_DICT || W.I18N || W.DICT || {};
  }

  function buildReverse() {
    var reverse = Object.create(null);
    var source = dictionary();

    LANGS.forEach(function (lang) {
      var table = source[lang] || {};
      Object.keys(table).forEach(function (key) {
        var value = table[key];
        if (typeof value !== "string" || !usable(value)) return;
        var token = norm(value);
        if (!reverse[token]) reverse[token] = key;
        else if (reverse[token] !== key) reverse[token] = null;
      });
    });

    return reverse;
  }

  function excluded(el) {
    if (!el || !el.closest) return true;
    return !!el.closest("script,style,pre,code,svg,math,[contenteditable='true'],[data-no-i18n],[data-mmd-i18n-skip]");
  }

  function hasExplicitBinding(el) {
    if (!el || !el.hasAttribute) return true;
    return el.hasAttribute("data-i18n") ||
      el.hasAttribute("data-i18n-text") ||
      el.hasAttribute("data-i18n-html") ||
      el.hasAttribute("data-i18n-placeholder") ||
      el.hasAttribute("data-i18n-title") ||
      el.hasAttribute("data-i18n-aria-label") ||
      el.hasAttribute("data-i18n-attr");
  }

  function safeTextElement(el) {
    if (excluded(el) || hasExplicitBinding(el)) return false;
    var children = el.children || [];
    for (var i = 0; i < children.length; i += 1) {
      var child = children[i];
      if (child.getAttribute && child.getAttribute("aria-hidden") === "true") continue;
      if (norm(child.textContent)) return false;
    }
    return usable(el.textContent);
  }

  function bindText(root, reverse) {
    var nodes = root && root.querySelectorAll ? root.querySelectorAll(TEXT_SELECTOR) : [];
    for (var i = 0; i < nodes.length; i += 1) {
      var el = nodes[i];
      if (!safeTextElement(el)) continue;
      var key = reverse[norm(el.textContent)];
      if (!key) continue;
      el.setAttribute("data-i18n-text", key);
      el.setAttribute("data-mmd-i18n-autobound", "text");
    }
  }

  function bindAttributes(root, reverse) {
    var all = root && root.querySelectorAll ? root.querySelectorAll("[placeholder],[title],[aria-label]") : [];
    for (var i = 0; i < all.length; i += 1) {
      var el = all[i];
      if (excluded(el)) continue;
      for (var j = 0; j < ATTRS.length; j += 1) {
        var item = ATTRS[j];
        if (el.hasAttribute(item.binding)) continue;
        var raw = el.getAttribute(item.name);
        if (!usable(raw)) continue;
        var key = reverse[norm(raw)];
        if (!key) continue;
        el.setAttribute(item.binding, key);
        el.setAttribute("data-mmd-i18n-autobound", "attr");
      }
    }
  }

  function scan(root) {
    if (!completedRoute()) return false;
    root = root || D;
    var reverse = buildReverse();
    bindText(root, reverse);
    bindAttributes(root, reverse);
    try {
      if (W.MMD_I18N && typeof W.MMD_I18N.apply === "function") W.MMD_I18N.apply(root);
      D.documentElement.setAttribute("data-mmd-i18n-autobind", "1");
    } catch (_) {}
    return true;
  }

  function boot() {
    if (!completedRoute()) {
      try { D.documentElement.setAttribute("data-mmd-i18n-autobind", "skipped"); } catch (_) {}
      return;
    }
    scan(D);
    if (typeof W.MutationObserver !== "function" || !D.body) return;
    var queued = false;
    var observer = new W.MutationObserver(function () {
      if (queued) return;
      queued = true;
      W.requestAnimationFrame(function () {
        queued = false;
        scan(D);
      });
    });
    observer.observe(D.body, { childList: true, subtree: true });
    W.__MMD_I18N_AUTOBIND_OBSERVER__ = observer;
  }

  D.addEventListener("mmd:i18n:ready", function () { scan(D); });
  D.addEventListener("mmd:i18n:change", function () { scan(D); });

  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

;

/* SOURCE: i18n.core.v21.js */
/* =====================================================
   MMD Prive i18n Core — MULTI-LANGUAGE ROLLOUT v2.1.0
   2026-09-04

   Canonical runtime for Webflow + Worker-rendered HTML.
   Active languages: th / en / zh
   Default language: th
   Future language: jp (known, not active)

   Safety contract:
   - Missing/blank translation never erases existing copy.
   - Fallback order: selected -> Thai -> English -> existing page copy.
   - Webflow's primary html lang does not override the MMD Thai default.
   - mmd_lang and legacy lang stay synchronized.
   ===================================================== */
(function () {
  "use strict";

  var W = window;
  var D = document;
  if (W.__MMD_I18N_V21__) return;
  W.__MMD_I18N_V21__ = true;

  try {
    if (W.__MMD_I18N_OBSERVER__ && W.__MMD_I18N_OBSERVER__.disconnect) {
      W.__MMD_I18N_OBSERVER__.disconnect();
    }
  } catch (_) {}

  var VERSION = "2.1.0-rollout";
  var DEFAULT_LANG = "th";
  var KNOWN_LANGS = ["th", "en", "zh", "jp"];
  var AVAILABLE_LANGS = ["th", "en", "zh"];
  var STORAGE_KEYS = ["mmd_lang", "lang"];
  var BUTTON_SELECTOR = ".mmd-lang-btn,[data-set-lang],[data-lang-btn]";

  function str(value) {
    return value === null || value === undefined ? "" : String(value);
  }

  function trim(value) {
    return str(value).replace(/\s+/g, " ").trim();
  }

  function nonBlank(value) {
    return trim(value) !== "";
  }

  function safeGet(key) {
    try { return W.localStorage.getItem(key); } catch (_) { return null; }
  }

  function safeSet(key, value) {
    try { W.localStorage.setItem(key, value); } catch (_) {}
  }

  function normalizeLang(input) {
    var lang = trim(input).toLowerCase().replace(/_/g, "-");
    if (!lang) return null;
    if (lang === "ja" || lang.indexOf("ja-") === 0 || lang.indexOf("jp-") === 0) return "jp";
    if (lang.indexOf("zh-") === 0) return "zh";
    if (lang.indexOf("th-") === 0) return "th";
    if (lang.indexOf("en-") === 0) return "en";
    return KNOWN_LANGS.indexOf(lang) >= 0 ? lang : null;
  }

  function availableLang(input) {
    var lang = normalizeLang(input);
    return lang && AVAILABLE_LANGS.indexOf(lang) >= 0 ? lang : null;
  }

  function urlLang() {
    try { return availableLang(new URLSearchParams(W.location.search || "").get("lang")); }
    catch (_) { return null; }
  }

  function storedLang() {
    for (var i = 0; i < STORAGE_KEYS.length; i += 1) {
      var lang = availableLang(safeGet(STORAGE_KEYS[i]));
      if (lang) return lang;
    }
    return null;
  }

  function htmlLang() {
    try {
      if (D.documentElement.getAttribute("data-mmd-use-html-lang") !== "true") return null;
      return availableLang(D.documentElement.getAttribute("lang"));
    } catch (_) { return null; }
  }

  function getLang() {
    return urlLang() || storedLang() || htmlLang() || DEFAULT_LANG;
  }

  function persist(input) {
    var lang = availableLang(input) || DEFAULT_LANG;
    for (var i = 0; i < STORAGE_KEYS.length; i += 1) safeSet(STORAGE_KEYS[i], lang);
    try {
      D.documentElement.setAttribute("lang", lang);
      D.documentElement.setAttribute("data-mmd-lang", lang);
    } catch (_) {}
    return lang;
  }

  function normalizeRole(input) {
    var role = trim(input).toLowerCase().replace(/[_\s]+/g, "-");
    var aliases = {
      guest: "guest", free: "guest", public: "guest",
      standard: "standard", std: "standard",
      premium: "premium", pre: "premium",
      vip: "vip", blackcard: "blackcard", "black-card": "blackcard", black: "blackcard",
      svip: "blackcard", "s-vip": "blackcard",
      "7days": "7days", "7-day": "7days", "7-days": "7days", "guest-pass": "7days"
    };
    return aliases[role] || "guest";
  }

  function currentRole(root) {
    var values = [];
    try {
      if (root && root.getAttribute) values.push(root.getAttribute("data-user-role"));
      if (D.body) values.push(D.body.getAttribute("data-user-role"));
    } catch (_) {}
    values.push(safeGet("mmd_role"));
    values.push(safeGet("role"));
    for (var i = 0; i < values.length; i += 1) if (nonBlank(values[i])) return normalizeRole(values[i]);
    return "guest";
  }

  function dict() {
    return W.I18N_DICT || W.I18N || W.DICT || {};
  }

  function lookup(lang, key) {
    var source = dict();
    if (source[lang] && Object.prototype.hasOwnProperty.call(source[lang], key)) return source[lang][key];
    if (source[key] && Object.prototype.hasOwnProperty.call(source[key], lang)) return source[key][lang];
    return null;
  }

  function fallbacks(input) {
    var selected = availableLang(input) || DEFAULT_LANG;
    var order = [selected, "th", "en"];
    var seen = {};
    return order.filter(function (lang) {
      if (seen[lang]) return false;
      seen[lang] = true;
      return true;
    });
  }

  function keyCandidates(base, role, mobile) {
    var key = trim(base);
    if (!key) return [];
    var r = normalizeRole(role);
    var out = [];
    if (mobile) {
      out.push(key + ".m." + r);
      out.push(key + "." + r + ".m");
      out.push(key + ".m");
    }
    out.push(key + "." + r);
    out.push(key);
    var seen = {};
    return out.filter(function (candidate) {
      if (seen[candidate]) return false;
      seen[candidate] = true;
      return true;
    });
  }

  function t(key, options) {
    if (typeof options === "string") options = { lang: options };
    options = options || {};
    var langs = fallbacks(options.lang || getLang());
    var role = normalizeRole(options.role || currentRole(options.root || D.body));
    var keys = keyCandidates(key, role, !!options.mobile);
    for (var i = 0; i < langs.length; i += 1) {
      for (var j = 0; j < keys.length; j += 1) {
        var value = lookup(langs[i], keys[j]);
        if (nonBlank(value)) return str(value);
      }
    }
    return null;
  }

  function qsa(root, selector) {
    return root && root.querySelectorAll ? root.querySelectorAll(selector) : [];
  }

  function isMobileBinding(el) {
    var value = el && el.getAttribute ? el.getAttribute("data-i18n-mobile") : null;
    if (value === null) return false;
    value = trim(value).toLowerCase();
    return value === "" || value === "true" || value === "1" || value === "yes" || value === "mobile";
  }

  function fallback(el, kind, attr) {
    if (!el || !el.getAttribute) return "";
    var specific = "";
    if (kind === "attr" && attr) specific = el.getAttribute("data-fallback-attr-" + str(attr).toLowerCase()) || "";
    else if (kind) specific = el.getAttribute("data-fallback-" + kind) || "";
    return trim(specific || el.getAttribute("data-fallback") || "");
  }

  function applyValue(el, kind, value, attr) {
    var output = nonBlank(value) ? str(value) : fallback(el, kind, attr);
    if (!nonBlank(output)) return;
    if (kind === "text") el.textContent = output;
    else if (kind === "html") el.innerHTML = output;
    else if (kind === "value") {
      try { el.value = output; } catch (_) { el.setAttribute("value", output); }
    } else if (kind === "attr" && attr) el.setAttribute(attr, output);
    else el.setAttribute(kind, output);
  }

  function applySelector(root, selector, keyAttr, kind, lang, role) {
    var nodes = qsa(root, selector);
    for (var i = 0; i < nodes.length; i += 1) {
      var el = nodes[i];
      var value = t(el.getAttribute(keyAttr), { lang: lang, role: role, mobile: isMobileBinding(el), root: root });
      applyValue(el, kind, value);
    }
  }

  function apply(root, options) {
    root = root || D;
    options = options || {};
    var lang = availableLang(options.lang) || getLang();
    var role = normalizeRole(options.role || currentRole(root));

    applySelector(root, "[data-i18n]", "data-i18n", "html", lang, role);
    applySelector(root, "[data-i18n-text]", "data-i18n-text", "text", lang, role);
    applySelector(root, "[data-i18n-html]", "data-i18n-html", "html", lang, role);
    applySelector(root, "[data-i18n-placeholder]", "data-i18n-placeholder", "placeholder", lang, role);
    applySelector(root, "[data-i18n-title]", "data-i18n-title", "title", lang, role);
    applySelector(root, "[data-i18n-aria-label]", "data-i18n-aria-label", "aria-label", lang, role);
    applySelector(root, "[data-i18n-value]", "data-i18n-value", "value", lang, role);

    var attrNodes = qsa(root, "[data-i18n-attr]");
    for (var a = 0; a < attrNodes.length; a += 1) {
      var el = attrNodes[a];
      var items = str(el.getAttribute("data-i18n-attr")).split(/[;,]/g);
      for (var b = 0; b < items.length; b += 1) {
        var idx = items[b].indexOf(":");
        if (idx <= 0) continue;
        var attr = trim(items[b].slice(0, idx));
        var key = trim(items[b].slice(idx + 1));
        if (!attr || !key) continue;
        applyValue(el, "attr", t(key, { lang: lang, role: role, mobile: isMobileBinding(el), root: root }), attr);
      }
    }

    try {
      D.documentElement.setAttribute("data-mmd-lang", lang);
      D.documentElement.setAttribute("data-mmd-role", role);
    } catch (_) {}
    updateButtons(lang);
    dispatch("mmd:i18n:applied", { lang: lang, role: role, version: VERSION });
    return lang;
  }

  function dispatch(name, detail) {
    try { D.dispatchEvent(new W.CustomEvent(name, { detail: detail })); } catch (_) {}
  }

  function updateButtons(lang) {
    var buttons = qsa(D, BUTTON_SELECTOR);
    for (var i = 0; i < buttons.length; i += 1) {
      var button = buttons[i];
      var target = availableLang(button.getAttribute("data-set-lang") || button.getAttribute("data-lang-btn") || button.getAttribute("data-lang"));
      if (!target) continue;
      var active = target === lang;
      if (button.classList) {
        button.classList.toggle("mmd-lang-active", active);
        button.classList.toggle("is-active", active);
      }
      button.setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  function setLang(input, options) {
    options = options || {};
    var lang = persist(input);
    apply(options.root || D, { lang: lang, role: options.role });
    dispatch("mmd:i18n:change", { lang: lang, version: VERSION });
    return lang;
  }

  function bindButtons() {
    if (D.__MMD_I18N_V21_BUTTONS__) return;
    D.__MMD_I18N_V21_BUTTONS__ = true;
    D.addEventListener("click", function (event) {
      var target = event.target;
      if (target && target.closest) target = target.closest(BUTTON_SELECTOR);
      if (!target || !target.getAttribute) return;
      var lang = target.getAttribute("data-set-lang") || target.getAttribute("data-lang-btn") || target.getAttribute("data-lang");
      if (!availableLang(lang)) return;
      if (event.preventDefault) event.preventDefault();
      setLang(lang);
    });
  }

  function observe() {
    if (typeof W.MutationObserver !== "function") return;
    var target = D.body;
    if (!target) return;
    var observer = new W.MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i += 1) {
        var added = mutations[i].addedNodes || [];
        for (var j = 0; j < added.length; j += 1) {
          if (added[j] && added[j].nodeType === 1) apply(added[j], { lang: getLang() });
        }
      }
    });
    observer.observe(target, { childList: true, subtree: true });
    W.__MMD_I18N_OBSERVER__ = observer;
  }

  function init(options) {
    options = options || {};
    var lang = persist(options.lang || getLang());
    apply(options.root || D, { lang: lang, role: options.role });
    if (options.bindLangButtons !== false) bindButtons();
    if (options.observe !== false) observe();
    dispatch("mmd:i18n:ready", { lang: lang, version: VERSION, languages: AVAILABLE_LANGS.slice() });
    return true;
  }

  var API = {
    version: VERSION,
    languages: AVAILABLE_LANGS.slice(),
    knownLanguages: KNOWN_LANGS.slice(),
    defaultLang: DEFAULT_LANG,
    normalizeLang: normalizeLang,
    normalizeRole: normalizeRole,
    getLang: getLang,
    setLang: setLang,
    t: t,
    apply: apply,
    bindLangButtons: bindButtons,
    init: init
  };

  W.MMD_I18N = API;
  W.T = function (key, options) { return API.t(key, options || {}); };

  function boot() {
    try { API.init({ root: D, observe: true }); } catch (_) {}
  }

  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

;

