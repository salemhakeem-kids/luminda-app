// Static, curated Pi help cards. Not model-generated. Facts come from official Pi Network pages (listed in "src").
const CARDS = {
 kyc: {
  title:{en:"KYC help",zh:"KYC 实名认证帮助",ar:"مساعدة التحقق KYC"},
  src:"minepi.com/kyc-faqs · minepi.com/blog/kyc-january-2024",
  body:{
   en:"KYC (Know Your Customer) confirms that each Pioneer is a distinct real person.\n\n1. Install Pi Browser and open the Pi KYC app (KYC.PI) there.\n2. Have your ID documents ready and enter your details exactly as they appear on the ID. Missing or mismatched data and unclear ID photos are a major cause of stuck applications.\n3. A brand new account can only apply after mining for 30 days (they do not need to be consecutive).\n4. \"Tentative\" approval is not full approval. Migration to Mainnet needs full KYC approval.\n\nOnly use the KYC app inside Pi Browser. Nobody from Pi will ask for your passphrase or password.",
   zh:"KYC(实名认证)用来确认每位 Pioneer 都是真实且唯一的个人。\n\n1. 安装 Pi Browser,并在其中打开 Pi KYC 应用(KYC.PI)。\n2. 准备好身份证件,并严格按照证件上的信息填写。信息缺失、不一致或证件照片不清晰,是申请卡住的主要原因。\n3. 新账号需要先挖矿满 30 天(不必连续)才能申请。\n4. “暂定通过(Tentative)”不等于完全通过。迁移到主网需要完全通过 KYC。\n\n请只在 Pi Browser 内使用 KYC 应用。Pi 官方人员不会向你索要助记词(passphrase)或密码。",
   ar:"التحقق KYC (اعرف عميلك) يؤكد أن كل Pioneer شخص حقيقي ومميز.\n\n١. ثبّت Pi Browser وافتح تطبيق Pi KYC (KYC.PI) من داخله.\n٢. جهّز وثائق هويتك وأدخل بياناتك كما هي مكتوبة في الهوية تماماً. النقص أو عدم التطابق في البيانات أو عدم وضوح صورة الهوية من أهم أسباب تعطّل الطلبات.\n٣. الحساب الجديد لا يستطيع التقديم إلا بعد التعدين لمدة ٣٠ يوماً (لا يشترط أن تكون متتالية).\n٤. الموافقة \"المبدئية\" (Tentative) ليست موافقة كاملة. الانتقال إلى الشبكة الرئيسية (Mainnet) يتطلب موافقة KYC كاملة.\n\nاستخدم تطبيق KYC داخل Pi Browser فقط. لن يطلب منك أحد من Pi عبارة المرور (passphrase) أو كلمة السر."
  }
 },
 migration: {
  title:{en:"Mainnet migration",zh:"迁移到主网",ar:"الانتقال إلى Mainnet"},
  src:"minepi.com/blog/second-migrations · minepi.com/blog/mainnet-migration-upgrade",
  body:{
   en:"Migration moves your transferable Pi balance to the Pi Mainnet blockchain.\n\n1. Pass full KYC first.\n2. Create your Pi Wallet and complete the Mainnet Checklist in the Mainnet dashboard of the Pi mining app.\n3. Before you become eligible you must complete Pi Wallet two-factor authentication (2FA), which is Step 3 of the Mainnet Checklist. You may need to add a trusted email address to your account.\n4. Migrations are rolled out gradually and in batches. Once you are eligible and in the queue, keep your checklist complete and check your migration status in the app.\n5. Second migrations (started in 2026) bring a second transferable balance, including referral bonuses from team members who fully passed KYC.\n\nMigration is irreversible. Only trust 2FA emails from official Pi Network domains.",
   zh:"迁移是把你可转移的 Pi 余额转到 Pi 主网区块链。\n\n1. 先完全通过 KYC。\n2. 创建 Pi 钱包,并在 Pi 挖矿应用的主网(Mainnet)面板中完成“主网清单(Mainnet Checklist)”。\n3. 在获得迁移资格之前,必须完成 Pi 钱包的双重验证(2FA),即主网清单的第 3 步。你可能需要先给账号添加一个可信邮箱。\n4. 迁移是分批逐步开放的。获得资格并进入队列后,请保持清单完成,并在应用中查看迁移状态。\n5. 第二次迁移(2026 年开始)可迁移第二笔可转移余额,包括已完全通过 KYC 的团队成员带来的推荐奖励。\n\n迁移不可撤销。只信任来自 Pi Network 官方域名的 2FA 邮件。",
   ar:"الانتقال ينقل رصيدك القابل للتحويل من Pi إلى بلوكتشين Pi Mainnet.\n\n١. أكمل التحقق KYC بالكامل أولاً.\n٢. أنشئ محفظة Pi وأكمل قائمة Mainnet (Mainnet Checklist) من لوحة Mainnet في تطبيق التعدين.\n٣. قبل أن تصبح مؤهلاً يجب إكمال المصادقة الثنائية (2FA) لمحفظة Pi، وهي الخطوة ٣ في القائمة. قد تحتاج إلى إضافة بريد إلكتروني موثوق إلى حسابك.\n٤. يتم فتح الانتقال تدريجياً وعلى دفعات. عندما تصبح مؤهلاً وفي الطابور، أبقِ القائمة مكتملة وتحقق من حالة الانتقال في التطبيق.\n٥. الانتقال الثاني (بدأ في 2026) ينقل رصيداً ثانياً قابلاً للتحويل، ويشمل مكافآت الإحالة من أعضاء الفريق الذين أكملوا KYC بالكامل.\n\nالانتقال لا رجعة فيه. ثق فقط برسائل 2FA الواردة من نطاقات Pi Network الرسمية."
  }
 },
 wallet: {
  title:{en:"Wallet safety",zh:"钱包安全",ar:"أمان المحفظة"},
  src:"minepi.com/blog/pi-wallet-safety · minepi.com/safety",
  body:{
   en:"Your wallet passphrase controls all of your Pi. Nobody can recover it for you and blockchain transactions cannot be undone.\n\n1. Never type your passphrase into any site or app except exactly \"wallet.pinet.com\" inside Pi Browser. The real Pi Wallet shows a purple bar with the Pi logo.\n2. No Pi Core Team member will ever ask you for your passphrase, password or verification codes, and they will never call you individually.\n3. Be careful with fake websites, ads, emails and social media accounts that pretend to be Pi.\n4. Only trust 2FA emails from official Pi Network domains.\n5. Store your passphrase safely and privately. Luminda will never ask for it. Do not paste it into this chat.\n\nFor the official list of channels and apps, see the Pi Safety Center.",
   zh:"钱包助记词(passphrase)掌控你全部的 Pi。没有人能帮你找回,区块链交易也无法撤销。\n\n1. 除了在 Pi Browser 内打开的 “wallet.pinet.com”(必须完全一致),绝不要在任何网站或应用中输入助记词。真正的 Pi 钱包会显示带 Pi 标志的紫色导航栏。\n2. Pi 核心团队成员绝不会向你索要助记词、密码或验证码,也不会单独给你打电话。\n3. 小心冒充 Pi 的假网站、广告、邮件和社交媒体账号。\n4. 只信任来自 Pi Network 官方域名的 2FA 邮件。\n5. 请安全、私密地保管助记词。Luminda 永远不会向你索要,请不要把它粘贴到本聊天中。\n\n官方渠道和应用的完整列表,请查看 Pi 安全中心(Pi Safety Center)。",
   ar:"عبارة المرور (passphrase) لمحفظتك تتحكم في كل ما تملكه من Pi. لا أحد يستطيع استرجاعها لك، ومعاملات البلوكتشين لا يمكن التراجع عنها.\n\n١. لا تكتب عبارة المرور في أي موقع أو تطبيق إلا في \"wallet.pinet.com\" تماماً داخل Pi Browser. محفظة Pi الحقيقية تظهر بشريط بنفسجي عليه شعار Pi.\n٢. لن يطلب منك أي عضو في فريق Pi Core عبارة المرور أو كلمة السر أو رموز التحقق، ولن يتصل بك فردياً.\n٣. احذر من المواقع والإعلانات والبريد وحسابات التواصل المزيفة التي تنتحل اسم Pi.\n٤. ثق فقط برسائل 2FA الواردة من نطاقات Pi Network الرسمية.\n٥. احفظ عبارة المرور بأمان وخصوصية. لوميندا لن تطلبها أبداً، فلا تلصقها في هذه المحادثة.\n\nللقائمة الرسمية للقنوات والتطبيقات، راجع مركز أمان Pi (Pi Safety Center)."
  }
 }
};
