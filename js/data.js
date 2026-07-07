/* 《人类复古博物馆:2026 展区》 内容数据层
   所有叙事文本集中在此,便于校对与修改。 */

const DATA = {

  meta: {
    museum: '人类复古博物馆 · 内部系统 v9.4.1',
    zoneCode: 'E-2026',
    zoneName: '2026:手动生活时代',
    zoneNameTrue: '2026:人类仍在亲手生活的时代',
  },

  intro: {
    boot: [
      '正在载入展区……',
      '展区编号:E-2026',
      '展区名称:「2026:手动生活时代」',
    ],
    welcome: [
      '欢迎,临时策展员。',
      '本展区将于 30 分钟后开放。',
      '请完成:展品复核、标签撰写、异常数据归档。',
    ],
    notice: [
      '注意:本展区展品全部来自同一台 2026 年的个人设备。',
      '该样本记录于自动化生活普及前:日程、劳动、社交与情绪调节仍主要由所有者本人完成。',
      '所有者身份:损坏。',
      '全部展品说明由系统自动生成。',
      '历史部门抽检结论:误读率偏高,请人工复核。',
    ],
    motto: '他们说那是低效率时代。可那也是人类还会亲手等待的时代。',
  },

  // 闲置时底部系统日志轮播
  idleLogs: [
    '恒温系统正常。展柜灯光正常。历史部门今天也没有回复邮件。',
    '提醒:请勿把 21 世纪的焦虑带出展区。',
    '系统正在后台为 1,204 位预约观众生成参观路线。',
    '备忘:上一位策展员留下便签——"标签别写太满,留点给人想。"',
    '除尘完成。玻璃上没有指纹。那个时代的玻璃上全是指纹。',
    'E-2028 展区今天也没有新的整理进度。历史部门说:再等等。',
    '系统提示:手动等待行为已从常规生活流程中移除,仅在复古展区保留。',
    '情绪归档模块提示:本展区存在大量无结果行为,请勿全部判定为失败。',
  ],

  cabinets: [
    { id: 'c1', num: '01', name: '旧手机展柜', sub: '便携终端', icon: 'phone',
      desc: '本展柜陈列该时代人类的核心器官之一:一台可以关机、但从未被关机的设备。',
      exhibits: ['phone', 'calendar', 'search'] },
    { id: 'c2', num: '02', name: '外卖与消费展柜', sub: '能量与交易', icon: 'bowl',
      desc: '系统备注:未来系统不理解加班后的外卖为什么重要。本柜保留原始数据,供研究。',
      exhibits: ['order', 'subs'] },
    { id: 'c3', num: '03', name: '聊天记录展柜', sub: '异步通讯', icon: 'chat',
      desc: '该时代的对话经常间隔数小时。系统曾将此判定为网络故障,现更正为:生活。',
      exhibits: ['unread', 'chatlog', 'draft'] },
    { id: 'c4', num: '04', name: '求职与工作展柜', sub: '劳动痕迹', icon: 'work',
      desc: '该时代人类需要亲手证明自己有用,且需要反复证明。系统最初不理解:为什么价值不能直接调用。',
      exhibits: ['resume', 'worklog'] },
    { id: 'c5', num: '05', name: 'AI 助手早期样本', sub: '早期人机对话', icon: 'robot',
      desc: '该时期 AI 尚未完全接管生活。它以订阅服务的形式出售:代码辅助、文本安慰、决策建议,以及一种接近陪伴的响应速度。',
      exhibits: ['ai'] },
    { id: 'c6', num: '06', name: '未归档私人数据', sub: '访问受限', icon: 'folder', locked: true,
      desc: '本展柜由所有者本人加密。系统多次尝试破解,均已放弃。',
      exhibits: ['memo', 'folder'] },
    { id: 'c7', num: '07', name: '结局展厅', sub: '最终说明', icon: 'arch', locked: true,
      desc: '展区开放前,策展员须在此撰写最终展区说明。',
      exhibits: [] },
  ],

  exhibits: {

    /* ============ 展柜 01 旧手机 ============ */

    phone: {
      cab: 'c1', name: '旧手机本体', icon: 'phone',
      sysLabel: '手持信息终端 T-2026。古人类平均每日触摸该设备 2,600 余次。用途:全部。',
      sysNote: '屏幕右上角存在裂痕,未检测到维修记录。推测所有者的判断为:"还能用。"',
      fixLabel: '他每天醒来第一件事是摸它,睡前最后一件事也是它。不是仪式——那个年代,所有人和所有事,都从这块玻璃上经过。',
      addLabel: '补充:壁纸是一张随手拍的天空。没有滤镜。',
      artifact: `
        <div class="art-phone">
          <div class="phone-shell">
            <div class="phone-screen">
              <div class="phone-status"><span>22:41</span><span>▂▄▆ 3%</span></div>
              <div class="phone-wall">☁</div>
              <div class="app-grid" id="app-grid"></div>
            </div>
          </div>
          <ul class="spec-list">
            <li>型号:2024 年产玻璃面板终端(6.1 英寸)</li>
            <li>屏幕:右上角裂痕 ×1(未维修)</li>
            <li>电量:残留 3% · 仍可开机</li>
            <li>解锁方式:指纹(已无人可验证)</li>
            <li>安装应用:41 个 · 常用:6 个</li>
            <li class="spec-dim">检测到测试版应用 1 个:「萤火(内测)」</li>
          </ul>
        </div>`,
      clues: [],
    },

    calendar: {
      cab: 'c1', name: '日历残片', icon: 'cal',
      sysLabel: '时间分配控制矩阵。样本显示,该人类频繁违背自己的规划。自律性评级:D。',
      fixLabel: '他不是不自律。只是每一件想做的事,都排在了必须做的事后面。',
      addLabel: '补充:"体检"被改期了两次,但从未被删除。',
      artifact: `
        <div class="art-list cal-list">
          <div class="list-head">2026 年 10 月 · 日程残片</div>
          <ul>
            <li><b>10/17(周六)</b> 版本评审 <s>19:00</s> → <em>21:00</em><span class="tag-warn">变更 2 次</span></li>
            <li><b>每周三 19:30</b> 日语课<span class="tag-warn">已请假 4 次</span></li>
            <li><b>10/25(周日)</b> 体检<span class="tag-warn">已改期 2 次</span></li>
            <li><b>10/30(周五)</b> 房租</li>
            <li class="dim"><b>10/17 锁屏便签</b> "评审改到 21:00,记得先吃饭"</li>
          </ul>
        </div>`,
      clues: ['t_review'],
    },

    search: {
      cab: 'c1', name: '浏览器搜索记录', icon: 'mag',
      sysLabel: '低级知识检索行为样本。该时代信息真假需人工判断,平均每次检索产生 1.2 个新的疑问。',
      sysNote: '该用户在 19 个不同的深夜,搜索过同一个问题。',
      fixLabel: '他在确认自己是不是病了。',
      addLabel: '补充:深夜的搜索,多数结果没有被点开。',
      artifact: `
        <div class="art-list search-list">
          <div class="list-head">搜索历史 · 按时间倒序</div>
          <ul>
            <li><time>10/18 00:31</time>焦虑 身体症状</li>
            <li><time>10/18 00:17</time>心口闷 挂什么科</li>
            <li class="hl"><time>10/18 00:15</time>心口闷是怎么回事</li>
            <li><time>10/16 13:05</time>简历 项目经历 怎么写</li>
            <li><time>10/15 22:58</time>独立开发 一个人 能做成吗</li>
            <li><time>10/12 21:10</time>番茄牛腩 家常做法</li>
            <li class="dim"><time>更早</time>…… 同类深夜记录 ×19</li>
          </ul>
        </div>`,
      clues: ['t_search'],
    },

    /* ============ 展柜 02 外卖与消费 ============ */

    order: {
      cab: 'c2', name: '外卖订单截图', icon: 'bowl',
      sysLabel: '古人类用于补充化学能量的远程投喂记录。',
      fixLabel: '那天评审拖到深夜。饭比他先到家,在门口替他等了四分钟。',
      addLabel: '补充:他每次都在备注里写"谢谢"。',
      artifact: `
        <div class="art-order">
          <div class="order-shop">星光便当(公司店)</div>
          <div class="order-line"><span>番茄牛腩饭 ×1</span><span>¥26.5</span></div>
          <div class="order-line dim"><span>红包抵扣</span><span>-¥3.0</span></div>
          <div class="order-line total"><span>实付</span><span>¥23.5</span></div>
          <div class="order-meta">
            <p>备注:不要辣,谢谢。放门口就行。</p>
            <p>收货人:陈<span class="corrupt">▓▓</span><span class="tag-err">字段损坏</span></p>
            <p>下单 <b>10/17 23:07</b> · 送达 <b>10/17 23:48</b>(已放门口)</p>
            <p class="dim">评价:未评价(累计第 208 次未评价)</p>
          </div>
        </div>`,
      clues: ['id_chen', 't_delivery'],
    },

    subs: {
      cab: 'c2', name: '订阅账单', icon: 'coin',
      sysLabel: '周期性资源献祭行为。大部分服务未被使用,推测为某种身份维持税。',
      fixLabel: '他没在用,但不敢退。按下退订的那一下,像是承认自己不会再变好了。',
      addLabel: '补充:唯一每天都在用的,是那个会说话的。',
      artifact: `
        <div class="art-list sub-list">
          <div class="list-head">自动续费 · 每月 ¥168</div>
          <ul>
            <li><b>视频平台会员</b> ¥25<span class="dim">上次观看:41 天前</span></li>
            <li><b>云相册</b> ¥18<span class="dim">已备份照片 17,842 张</span></li>
            <li><b>AI 助手 Pro</b> ¥68<span class="dim">使用频率:每天</span></li>
            <li><b>健身 App</b> ¥45<span class="dim">上次打开:83 天前</span></li>
            <li class="hl"><b>语言学习 App</b> ¥12<span class="dim">连续打卡 214 天 · 中断 1 次:10/17</span></li>
          </ul>
        </div>`,
      clues: ['t_streak'],
    },

    /* ============ 展柜 03 聊天记录 ============ */

    unread: {
      cab: 'c3', name: '未读消息 ×37', icon: 'chat',
      sysLabel: '社交压力仪式残留。',
      fixLabel: '他不是不想回。只是那天真的太累了。',
      addLabel: '补充:"妈妈"被置顶。未读,但置顶。',
      artifact: `
        <div class="art-list chatlist">
          <div class="list-head">会话列表 · 未读 37</div>
          <ul>
            <li class="pin"><b>妈妈</b><span class="badge">3</span><span class="dim">"降温了" · "[链接]三种早餐养生做法" · "视频吗?"</span></li>
            <li><b>家庭群</b><span class="badge">12</span><span class="dim">舅舅发了 8 条短视频</span></li>
            <li><b>大学同学群</b><span class="badge">15</span><span class="dim">"十年聚会,接龙"</span></li>
            <li><b>产品需求群-禁言版</b><span class="badge">6</span><span class="dim">[有人@你]</span></li>
            <li><b>房东</b><span class="badge">1</span><span class="dim">"下季度还续吗"</span></li>
          </ul>
        </div>`,
      clues: [],
    },

    chatlog: {
      cab: 'c3', name: '一段聊天记录', icon: 'chat',
      sysLabel: '低带宽社交样本。一次应答耗时 4 小时 44 分,通讯效率极低。',
      fixLabel: '回复慢不是因为网络。那天他在会议室里,把这条消息看了三遍。',
      addLabel: '补充:"改天我请"——检索到此承诺共出现 9 次,兑现 2 次。',
      artifact: `
        <div class="chat-thread">
          <div class="chat-day">2026-10-17 · 周六</div>
          <div class="msg them"><span class="who">大鱼</span><p>晚上出来吃饭?老地方。</p><time>14:03</time></div>
          <div class="msg them"><p>叫上你就当散心了。</p><time>14:03</time></div>
          <div class="msg me"><p>改天吧,评审还没过,今晚估计要弄很晚。</p><time>18:47</time></div>
          <div class="msg them"><p>行。<b>阿澈</b>,别把自己熬坏了。</p><time>18:52</time></div>
          <div class="msg me"><p>嗯。刚到家。改天我请。</p><time>23:52</time></div>
          <div class="chat-sys">—— 此后记录超出本设备保存期 ——</div>
        </div>`,
      clues: ['id_ache', 't_reply', 't_home'],
    },

    draft: {
      cab: 'c3', name: '未发送草稿', icon: 'pen',
      sysLabel: '未完成通讯。判定:无效数据,建议清除。',
      sysNote: '该时代人类经常把"没事"写在明显有事的时候。',
      fixLabel: '此记录被标记为低价值。人工复核后,建议保留。',
      addLabel: '补充:未发送,但也未删除。',
      artifact: `
        <div class="chat-thread">
          <div class="chat-day">对话:妈妈</div>
          <div class="msg them"><span class="who">妈妈</span><p>最近怎么样?累不累?</p><time>10/12 19:20</time></div>
          <div class="msg me"><p>没事,最近挺好的。</p><time>10/12 22:03</time></div>
          <div class="draft-box">
            <div class="draft-tag">输入框草稿 · 保存于 10/18 01:47 · 未发送</div>
            <p>妈,我最近可能要换个工作。你别担心,我<span class="cursor">▍</span></p>
          </div>
        </div>`,
      clues: [],
    },

    /* ============ 展柜 04 求职与工作 ============ */

    resume: {
      cab: 'c4', name: '简历文件', icon: 'doc',
      sysLabel: '自我价值证明文档,共 7 个版本。该时代人类必须反复向同类证明自己有用。',
      sysNote: '附注:「被雇佣」一词在 2028 年后的档案中出现频率异常。原因不属于本展区说明范围。',
      fixLabel: '改了七版,不是在优化措辞。是在练习怎么把疲惫藏起来。',
      addLabel: '补充:v7 与 v6 只差两处——"精通"改成了"熟悉","AI 辅助开发经验"被移到了第一屏。',
      artifact: `
        <div class="art-list file-list">
          <div class="list-head">文档目录 /resume</div>
          <ul>
            <li><i>▤</i>简历_final.pdf<span class="dim">10/02</span></li>
            <li><i>▤</i>简历_final_v2.pdf<span class="dim">10/05</span></li>
            <li class="hl"><i>▤</i><b>陈澈</b>_简历_真的final_v7.pdf<span class="dim">10/16 03:12</span></li>
          </ul>
          <div class="list-head">投递统计</div>
          <ul>
            <li>已投 43 · 已读 19 · 回复 4 · 面试中 1</li>
          </ul>
        </div>`,
      clues: ['id_resume'],
    },

    worklog: {
      cab: 'c4', name: '代码与任务记录', icon: 'code',
      sysLabel: '原始咒语编写行为:人类逐行告诉机器该做什么,并在机器照做之后继续修改要求。',
      fixLabel: '白天写公司的代码,凌晨写自己的。后者没有工资,但有名字。',
      addLabel: '补充:"应该是最后一次"——系统判定:该陈述为祈祷,非事实。',
      artifact: `
        <div class="art-code">
          <div class="list-head">任务板</div>
          <ul class="task-ul">
            <li>#486 「这个 AI 不是已经能做了吗」</li>
            <li>#482 「按钮再大一点」<span class="tag-warn">变更 5 次</span></li>
            <li>#479 「和上版一样,但要不一样」</li>
          </ul>
          <div class="list-head">提交记录</div>
          <pre class="commit-log">10/17 20:41  fix: 评审前最后一次调整(应该是最后一次)
10/16 03:07  fix: 修好了,但我不知道为什么
10/15 21:10  fix: 兼容旧机型(2026 年了为什么还有人用 2019 年的手机)</pre>
          <div class="list-head">私人目录</div>
          <ul class="task-ul">
            <li class="hl"><i>▸</i>yinghuo/<span class="dim">TODO.md · 修改于 10/18 02:33 ·「发布前只剩 3 件事」</span></li>
          </ul>
        </div>`,
      clues: ['k_dir'],
    },

    /* ============ 展柜 05 AI 助手 ============ */

    ai: {
      cab: 'c5', name: 'AI 对话记录', icon: 'robot',
      sysLabel: '早期人机依赖案例。',
      sysNote: '系统无法判断这些对话属于工作、求助,还是自言自语。附注:该时代的人类仍以工资购买人类智能,同时开始以订阅购买非人类智能。两套价格体系曾短暂并存。',
      fixLabel: '他只是想找一个不会立刻离开的人说话。',
      addLabel: '补充:每段对话的最后一条都是人类发的。他总要说一句"谢了"才走。',
      artifact: '', // 由 game.js 按碎片状态动态渲染
      clues: [],
      fragments: [
        { id: 'f1', date: '10/09 14:22', lines: [
          ['me', '帮我写个提示词,生成一套像素风图标。'],
          ['ai', '好的。试试:"16×16 像素图标,限定 4 色,硬边缘,无抗锯齿……"'],
          ['me', '别写得太像机器。'],
          ['ai', '明白。我把"高质量""精美"这些词都去掉了。'],
        ]},
        { id: 'f2', date: '10/14 02:03', lines: [
          ['me', '这个项目有没有机会?'],
          ['ai', '我看不到市场数据。但从你发我的进度看,你已经把它从 0 做到了能用。'],
          ['me', '你总是这么说。'],
          ['ai', '因为你总是在凌晨问我。'],
        ]},
        { id: 'f3', date: '10/16 03:15', lines: [
          ['me', '我是不是做不出来?'],
          ['ai', '根据你的提交记录,过去两周你解决了 41 个问题。还剩 3 个。'],
          ['me', '我不是问这个。'],
          ['ai', '我知道。但这是我能给的最诚实的回答。'],
        ]},
        { id: 'f4', date: '10/18 01:12', lines: [
          ['me', '我有点怕以后没人需要我。'],
          ['ai', '"以后"具体指什么时候?'],
          ['me', '等这些东西都能自己写完的时候。'],
          ['ai', '我不知道以后。我只知道现在是凌晨 1 点 12 分,你还没睡。这件事我现在需要提醒你。'],
          ['me', '谢了。'],
          ['ai', '随时。'],
        ]},
        { id: 'f5', date: '09/28 21:14', damaged: true, lines: [
          ['me', '帮我给这个项目起个名字。一个人做的小应用,用歌词学外语的那个。'],
          ['ai', '几个方向:回声、声呐、灯塔、萤火。'],
          ['me', '萤火吧。亮度不高,但看得见。'],
          ['ai', '已记录:萤火。'],
        ]},
      ],
    },

    /* ============ 展柜 06 未归档 ============ */

    memo: {
      cab: 'c6', name: '私人备忘录', icon: 'pen',
      sysLabel: '碎片化自我指令集。执行率:31%。',
      fixLabel: '执行率不重要。他写下"真的去"的时候,是真的想去。',
      addLabel: '补充:没有一条是写给别人的。全都是他在给自己打气。',
      artifact: `
        <div class="memo-paper">
          <ul>
            <li>10/25 体检,真的去。</li>
            <li>别在评审上跟人吵。吵赢了也没用。</li>
            <li>给妈买的护膝到了,周末记得寄。</li>
            <li>萤火:这个月再没人用,就再想想。(不是放弃的意思)</li>
            <li>那首歌先学副歌。副歌会了,就算会了。</li>
          </ul>
        </div>`,
      clues: [],
    },

    folder: {
      cab: 'c6', name: '未命名文件夹', icon: 'folder',
      sysLabel: '空目录仿制品?内含 1 个文本文件。价值评估:低。',
      sysNote: '他删除了文件名,但没有删除创建时间。',
      fixLabel: '展品损坏程度:轻微。情绪残留:无法分类。',
      addLabel: '补充:这是这批展出数据里,最后创建的文件。',
      artifact: '', // 由 game.js 动态渲染(打开信件交互)
      letter: ['如果以后的人看到这些,别笑。', '我们当时已经很努力了。'],
      letterMeta: '未命名文件夹 · 创建于 2026-10-18 02:41 · 内含 1 个文本文件(无标题.txt)',
      clues: [],
    },
  },

  /* ============ 线索 ============ */

  clues: {
    id_chen:   { tag: '身份',   text: '外卖收货人:陈▓▓(其余损坏)', src: '展柜02 · 外卖订单' },
    id_ache:   { tag: '身份',   text: '好友叫他「阿澈」', src: '展柜03 · 聊天记录' },
    id_resume: { tag: '身份',   text: '简历署名:陈澈', src: '展柜04 · 简历文件' },
    t_review:  { tag: '时间线', text: '10/17 版本评审:19:00 改到 21:00', src: '展柜01 · 日历残片' },
    t_delivery:{ tag: '时间线', text: '10/17 23:48 外卖送达(放门口)', src: '展柜02 · 外卖订单' },
    t_reply:   { tag: '时间线', text: '10/17 18:47 回复大鱼:「改天吧」', src: '展柜03 · 聊天记录' },
    t_home:    { tag: '时间线', text: '10/17 23:52 发消息:「刚到家」', src: '展柜03 · 聊天记录' },
    t_search:  { tag: '时间线', text: '10/18 00:15 搜索「心口闷是怎么回事」', src: '展柜01 · 搜索记录' },
    t_streak:  { tag: '时间线', text: '语言打卡 214 天,唯一中断:10/17', src: '展柜02 · 订阅账单' },
    k_dir:     { tag: '关键词', text: '私人代码目录名:yinghuo/', src: '展柜04 · 工作记录' },
    k_name:    { tag: '关键词', text: '项目名「萤火」——亮度不高,但看得见', src: '展柜05 · 修复片段' },
    id_done:   { tag: '身份',   text: '档案已重建:陈澈,常用称呼「阿澈」', src: '档案重建' },
  },

  /* ============ 谜题 1:档案重建 ============ */

  identity: {
    title: '档案重建',
    prompt: '展品所有者身份字段损坏。请根据残片,确认他的常用称呼:',
    needClues: ['id_ache'],           // 必须
    needAnyClues: ['id_chen', 'id_resume'], // 至少其一
    insufficient: '残片不足。建议复核:展柜 02(外卖订单)、展柜 03(聊天记录)、展柜 04(简历文件)。',
    options: ['陈工', '阿澈', '老陈', '澈总'],
    answer: '阿澈',
    wrong: '档案比对失败:残片中没有人这样叫过他。',
    success: '档案已重建:陈澈,常用称呼「阿澈」。系统已停止使用编号 OBJ-2026-114 指代该人类。',
  },

  /* ============ 谜题 2:时间线修复 ============ */

  timeline: {
    title: '时间线修复',
    prompt: '检测到异常数据:2026-10-17(周六)当晚至次日凌晨的记录分散在多个展品中,主索引已损坏。请对照已收集的时间残片,按发生顺序排列以下事件:',
    needClues: ['t_review', 't_delivery', 't_reply', 't_search'],
    insufficient: '时间残片不足。建议复核:展柜 01(日历、搜索记录)、展柜 02(外卖订单)、展柜 03(聊天记录)。',
    // display 为打乱后的固定展示顺序;correct 为正确的事件 id 顺序
    events: [
      { id: 'e_delivery', text: '外卖送达,放在门口' },
      { id: 'e_reply',    text: '回复大鱼:「改天吧,今晚估计要弄很晚」' },
      { id: 'e_search',   text: '搜索:「心口闷是怎么回事」' },
      { id: 'e_review',   text: '版本评审(改到晚上的那场)' },
      { id: 'e_home',     text: '给大鱼发:「刚到家。改天我请。」' },
    ],
    correct: ['e_reply', 'e_review', 'e_delivery', 'e_home', 'e_search'],
    wrong: '时间线校验失败:存在矛盾。提示:核对线索列表里的时间残片。',
    success: '时间线已修复:那个周六,他推掉了朋友、开完了评审、让一份饭在门口凉了四分钟,然后在凌晨确认自己是不是病了。交叉索引已恢复一段损坏的人机对话(展柜 05 · 片段 5)。',
  },

  /* ============ 谜题 3:关键词解锁 ============ */

  keyword: {
    title: '展柜 06 · 解密',
    prompt: '本展柜由所有者本人加密。输入关键词:',
    answers: ['萤火', '螢火', 'yinghuo', 'YINGHUO'],
    wrong: '解密失败:关键词不匹配。',
    hint1: '系统提示:该词出现在一段早期人机对话中(展柜 05)。',
    hint2: '系统提示:他说过——「亮度不高,但看得见」。另见展柜 04 的私人目录名。',
    success: '解密成功。展柜 06 已开放。系统备注:他没有设置密码提示。也许他觉得,记得这个词的人,应该看。',
  },

  /* ============ 结局 ============ */

  ending: {
    prompt: '展区即将开放。请撰写最终展区说明——它将决定观众如何记住这个时代。',
    options: [
      { id: 1, text: '2026 年人类生活效率低下,依赖手动操作与情绪补偿。' },
      { id: 2, text: '2026 年人类处于 AI 过渡期,保留大量非自动化行为。' },
      { id: 3, text: '他们不是低效。只是那时的很多事,还必须亲手经历。' },
    ],
    normal1: {
      lines: [
        '说明已刻印。展区准时开放。',
        '首日观众 1,204 人,平均停留 74 秒。',
        '观众留言精选:「原来以前这么麻烦。」',
        '一位观众在展柜 04 前问:「他们为什么要反复证明自己有用?」讲解系统没有回答。',
        '闭馆后,系统日志新增一条未分类记录,始终闪烁。',
      ],
    },
    normal2: {
      lines: [
        '说明已刻印。展区准时开放。',
        '首日观众 1,204 人,平均停留 96 秒。',
        '观众留言精选:「很客观。」',
        '有观众问「加班」怎么读。系统回答了发音,没有解释用法。',
        '系统备注:「客观」与「被记住」,不是同一件事。',
      ],
    },
    // 冷结局:全程只「保留系统说明」(与系统一致率 100%)且选了普通铭牌时替换普通结局文案
    cold: {
      lines: [
        '说明已刻印。展区准时开放。',
        '系统复核了你的策展记录:与系统原判一致率 100%。',
        '系统已提交效率报告:建议下一个展区,取消人工策展环节。',
        '报告末尾有一行致谢:「感谢配合验证。」',
      ],
    },
    normalFoot: '仍有 1 份情绪残留未被展出。你可以重新撰写展区说明。',
    trueLines: [
      { t: 'plaque', text: '他们不是低效。只是那时的很多事,还必须亲手经历。' },
      { t: 'sys', text: '正在更新展区名称……' },
      { t: 'rename', old: '2026:手动生活时代', neo: '2026:人类仍在亲手生活的时代' },
      { t: 'sys', text: '展区已开放。' },
      { t: 'sys', text: '观众在展柜 06 前停留最久。系统曾尝试为这种停留分类——已放弃。' },
      { t: 'sys', text: '他说过,怕以后没人需要自己。这句话的说明标签,系统写了 41 版,至今仍是草稿。' },
      { t: 'quote', text: '他们把等待叫低效。\n我们把等待叫生活。' },
      { t: 'small', text: '设备记录终止于 2027 年 3 月:正常换机,残留数据未迁移。\n他的生活在别处继续。这里展出的,只是其中普通的一段。' },
    ],
  },

  /* ============ 隐藏尾声:E-2028(真结局后从展厅进入) ============ */

  epilogue: {
    lines: [
      '你走进隔壁还没开放的展区。',
      '展柜都空着。标签架上,一张卡片都没有。',
      '只有一件展品提前就位:一张普通的桌子,和一把没推回去的椅子。',
      '系统:「这个展区的第一句说明,系统写了很多版,全部删掉了。」',
      '系统:「想请你来写。」',
    ],
    options: [
      { id: 1, text: '2028:人开始练习不再把自己解释成工作。' },
      { id: 2, text: '2028:机器开始工作,人开始漫长的下班。' },
      { id: 3, text: '(把铭牌留空)' },
    ],
    replies: {
      1: ['系统:「已刻印。」', '系统:「这一句,比系统删掉的那些版本都短。」'],
      2: ['系统:「已刻印。」', '系统:「『下班』——该词条已收入本馆词典。谢谢你。」'],
      3: ['铭牌保持空白。', '系统沉默了 0.4 秒。', '系统:「已归档:留白 · 人工。」', '有些年代的说明,要留给亲历的人来写。'],
    },
  },

  /* ============ 目标序列 ============ */

  objectives: [
    { id: 1, text: '复核任意 3 件展品的说明标签' },
    { id: 2, text: '重建展品所有者档案(侧栏 · 档案重建)' },
    { id: 3, text: '修复 2026-10-17 的异常时间线(侧栏 · 时间线修复)' },
    { id: 4, text: '修复展柜 05 的损坏片段' },
    { id: 5, text: '解锁展柜 06(需要关键词)' },
    { id: 6, text: '复核展柜 06 的未归档展品' },
    { id: 7, text: '前往结局展厅,撰写最终展区说明' },
  ],
};
