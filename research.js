(() => {
  'use strict';
  const slides = window.DECK_SLIDES;
  const escape = window.DECK_ESCAPE;
  const paper = window.DECK_PAPER;
  const byPage = page => slides[page - 1];
  const titles = [
    '集成电路与 FPGA 的历史背景', '可配置逻辑与可配置互连', '计算架构的分工与取舍',
    '四类应用的约束与硬件响应', '约束如何传导到可验证指标', '技术路线与工程权衡',
  ];
  const descriptions = [
    '线性年份轴标出从单基底集成、现场配置到中国产业政策的关键节点。',
    '两组图说明配置存储位如何选择阵列互连，以及 XOR 查找表如何以输入为地址选择配置位。',
    '对照 CPU、GPU、FPGA 与 ASIC 的执行组织、典型任务和工程约束。各列为定性分类。',
    '将通信前传、金融网络、工业感知、芯片原型与相应系统约束、硬件实现及验证指标对应。',
    '将功耗散热、片外访问、布线和供应链条件与其系统影响及工程指标对应。',
    '将片上异构与 NoC、芯粒与 eFPGA、开放 EDA 对应到待解决问题与工程验证条件。',
  ];
  window.DECK_FIGURES.forEach((item, i) => {
    item.title = titles[i];
    item.src = 'assets/figures/research-0' + (i + 1) + '.svg';
    item.caption = descriptions[i];
  });

  const chapters = [
    ['国内外历程', '历史演进与国内外进展', '03–06', 3],
    ['技术特点', '从电路机制到实现代价', '07–09', 7],
    ['产业作用', '从硬件能力到业务指标', '10–12', 10],
    ['现实挑战', '2025–2026 功耗、工具与供应链', '13–15', 13],
    ['未来趋势', '2025–2026 异构、芯粒与开放工具', '16–18', 16],
  ];

  function panel(kicker, name, choices, content, extra = '') {
    const tabs = choices.map(([key, label], i) =>
      '<button type="button" data-lab="' + name + '" data-choice="' + key + '" aria-pressed="' +
      (i === 0) + '">' + escape(label) + '</button>').join('');
    return '<div class="lab-panel ' + extra + '"><div class="lab-head"><span class="eyebrow">' +
      escape(kicker) + '</span><div class="lab-tabs">' + tabs + '</div></div><div class="lab-readout" data-readout="' +
      name + '" aria-live="polite">' + content + '</div></div>';
  }

  function roadmap() {
    return '<nav class="story-map" aria-label="五章导览">' + chapters.map(([title, question, range, target], i) =>
      '<button class="roadmap-step" data-page="' + target + '" style="--step:' + i + '">' +
      '<span class="chapter-range">' + range + '<span aria-hidden="true">↗</span></span><h3>' + title + '</h3><p>' + question + '</p></button>'
    ).join('') + '</nav>';
  }

  byPage(2).title = '集成电路如何支撑信息产业？';
  byPage(2).short = '主题与五章导览';
  byPage(2).subtitle = '集成电路将计算、存储与通信集成到硬件系统中。以 FPGA 为例，观察硬件能力如何转化为产业价值。';
  byPage(2).body = '<div class="foundation-overview"><div class="foundation-chain">' + [
    ['器件集成', '逻辑 · 存储 · 互连', '在芯片上组织可量产的硬件功能'],
    ['系统能力', '计算 · 存储 · 通信', '用芯片与软件构成信息处理系统'],
    ['产业服务', '网络 · 云计算 · 工业系统', '用吞吐、时延和能效衡量系统价值'],
  ].map(([label, title, detail], i) =>
    '<div class="foundation-node" style="--step:' + i + '"><span>' + label + '</span><h2>' + title + '</h2><p>' + detail + '</p></div>'
  ).join('') + '</div><div class="foundation-focus"><strong>以 FPGA 为例</strong><p>同一颗芯片可以重配逻辑与数据通路。哪些任务值得为此承担面积、时延与功耗开销？</p></div>' +
    roadmap() + '</div>';

  function timelineRows(items, extra = '') {
    return '<div class="recent-rows no-link-col ' + extra + '">' + items.map(([date, title, detail]) =>
      '<section><div class="recent-date">' + date + '</div><div><h3>' + title + '</h3><p>' +
      detail + '</p></div></section>').join('') + '</div>';
  }

  /* Page 3: Panoramic History (1959-2014 + 2025-2026), clean cards + direct offline figure buttons */
  const history = byPage(3);
  history.en = 'FROM INTEGRATION TO RECONFIGURATION';
  history.title = '集成电路与 FPGA：从单片集成到当代系统';
  history.short = '发展历程与近年节点';
  history.subtitle = '集成使器件规模化，现场配置让芯片适配任务，专用资源和互连把可配置逻辑带入系统。';
  history.citation = '离线图证已内嵌，完整文献与大陆可访问链接统一汇总于第 20 页。';
  const earlyMilestones = [
    ['1959–61', '集成电路与平面互连', 'Kilby 申请单基底集成专利；Noyce 平面互连专利获授权。'],
    ['1965–74', '集成规模与缩放', 'Moore 论述集成规模；Dennard 等给出恒电场缩放规律。'],
    ['1984–85', '现场可配置逻辑', 'Freeman 专利优先权；首款商用 FPGA XC2064 随后问世。'],
    ['1992–2007', '从片上专用资源到系统', '片上 RAM、乘法器、收发器与处理器逐步集成。'],
    ['2014', '中国推进集成电路产业链', '《推进纲要》部署设计、制造、封测等产业环节。'],
    ['2014', 'FPGA 进入数据中心服务', 'Catapult 以 FPGA 阵列验证搜索排序加速。'],
  ];
  const recentMilestones = [
    ['2025.08', 'UCIe 3.0 发布', '芯粒互连标准新增 48、64 GT/s 数据率。'],
    ['2025.09', 'Altera 股权交割', 'Silver Lake 取得 51%，Intel 保留 49%。'],
    ['2026.05', 'FENIX 公开发表', '交换芯片与 FPGA 分工，原型验证网络推理。'],
    ['2026.08', '国内 RFSoC 验证进展', '复旦微电披露两款器件完成流片、测试和可靠性验证。'],
    ['2026.10', 'Agilex 27 路线图发布', 'Altera 公布片上数据网络和预计供样时间。'],
    ['2026.11', '国产 FPGA 销售结构变化', '安路科技披露凤凰系列销售占比提升。'],
  ];
  history.body = '<div class="recent-history"><div class="history-columns">' +
    '<section class="history-period"><h2>1959–2014 · 技术与产业起点</h2>' +
    timelineRows(earlyMilestones, 'history-track') + '</section>' +
    '<section class="history-period"><h2>2025–2026 · 近期进展</h2>' +
    timelineRows(recentMilestones, 'history-track') + '</section></div>' +
    '<div class="history-origin-note"><b>离线原图快览（点击放大）</b>' + [
      [8, 'Kilby 专利'], [9, 'Noyce 专利'], [7, 'Freeman 专利附图'], [2, 'Trimberger 图 1'], [14, 'Catapult 环网'],
    ].map(([id, title]) => '<button type="button" class="evidence-link" data-image="' + id +
      '">' + escape(title) + ' ↗</button>').join('') + '</div></div>';

  /* Page 4: Reconfigurability + Direct AMD DS950 CLB screenshot (c29) + Freeman patent (c07) */
  const configuration = byPage(4);
  configuration.title = '出厂后可配置：同一个 LUT，怎样实现不同电路？';
  configuration.short = '从早期 FPGA 到当代 LUT';
  configuration.subtitle = '2026 年 Versal 手册给出两种 LUT 配置方式，功能由写入的配置位决定。';
  configuration.citation = '已离线内嵌 AMD DS950（2026-11）第 32 页原文与 Freeman 专利附图；统一来源见第 20 页。';
  configuration.body = '<div class="configuration-layout"><section class="evidence-update configuration-main has-shot">' +
    '<div><span>AMD DS950 · 2026 年 11 月版</span><h2>同一个 LUT 的两种工作方式</h2></div>' +
    '<div class="lut-modes"><div><b>1 × 6 输入</b><p>实现一个六输入逻辑函数，输出一路结果。</p></div>' +
    '<div><b>2 × 5 输入</b><p>实现两个五输入逻辑函数，共享输入，各自输出。</p></div></div>' +
    paper(29, 'AMD DS950 第 32 页 · CLB 与 LUT 原文截屏', 'compact original-evidence') + '</section>' +
    '<div class="history-context">' +
    '<h2>历史源头（1984–1985）</h2><p>早期 XC2064 已通过配置位选择逻辑函数与连线，这一思想延续到当代器件。</p>' +
    paper(7, 'Freeman 专利原图 · 可配置单元') + '</div></div>';

  /* Page 5: International FPGA Development — Full History (1984-2022) + Recent (2025-2026) with direct screenshots */
  const abroad = byPage(5);
  abroad.en = 'GLOBAL FPGA HISTORY & DEVELOPMENTS';
  abroad.title = '国际发展历程：从三个时代到芯粒与片上网络';
  abroad.short = '国际发展历程（1984–2026）';
  abroad.subtitle = '纵览四十年架构演进：由胶水逻辑、云端加速到近两年量产器件、UCIe 芯粒互连与片上数据网络。';
  abroad.citation = '历史数据源自 Trimberger (2015)、Catapult (2014) 与 Versal (2019)；近两年截屏均已离线内嵌，链接见第 20 页。';
  const abroadEarly = [
    ['1984–1991', '发明时代', 'XC2064 替代板级离散逻辑，确立可配置逻辑与工具范式。'],
    ['1992–2007', '扩张与积累', '集成片上 RAM、DSP、高速收发器与处理器，容量增超万倍。'],
    ['2014–2022', '云端与异构化', 'Catapult 进入数据中心；Intel/AMD 并购，7nm Versal 推出 ACAP。'],
  ];
  const abroadRecent = [
    ['2025 年末', 'Versal Prime Gen 2 量产', '2VM3858 首批量产器件出货，强化标量算力与封装集成。'],
    ['2026.08', 'Versal RF 引入 UCIe 1.1', '支持同封装专用芯粒直连，拓展异构集成边界。'],
    ['2026.10', 'Agilex 27 · HyperFlow', 'Altera 公布分布式片上数据网络，预计 2027 下半年供样。'],
  ];
  abroad.body = '<div class="dual-era-layout">' +
    '<section class="era-column"><h2>1984–2022 · 奠基、扩张与云端异构</h2>' +
    timelineRows(abroadEarly, 'era-list') +
    '<div class="shot-strip two">' +
    paper(2, 'Trimberger Fig. 1 · 30 年尺度演进', 'compact original-evidence') +
    paper(14, 'Catapult · 6×8 FPGA 环网', 'compact original-evidence') +
    '</div></section>' +
    '<section class="era-column recent-col"><h2>2025–2026 · 量产、芯粒与片上网络</h2>' +
    timelineRows(abroadRecent, 'era-list') +
    '<div class="shot-strip three">' +
    paper(34, 'Versal Gen 2 资源表', 'compact original-evidence') +
    paper(31, 'AMD UCIe 官方公告', 'compact original-evidence') +
    paper(32, 'Agilex 27 中文报道', 'compact original-evidence') +
    '</div></section></div>';

  /* Page 6: Domestic FPGA Development — Full History (2014-2024) + Recent (2026) with direct screenshots */
  const domestic = byPage(6);
  domestic.en = 'CHINA’S FPGA HISTORY & DEVELOPMENTS';
  domestic.title = '中国发展历程：从政策布局到高端器件验证';
  domestic.short = '中国发展历程（2014–2026）';
  domestic.subtitle = '串联国家产业政策、本土厂商谱系成型与 2026 年高端 RFSoC 验证、产品结构升级。';
  domestic.citation = '2014–2024 脉络依据国家政策与公开数据手册；2026 年半年报与厂商截屏已离线内嵌，链接见第 20 页。';
  const domesticEarly = [
    ['2014–2020', '国家战略与生态起步', '《推进纲要》设立大基金，国发〔2020〕8 号文强化自主设计制造。'],
    ['2021–2022', '资本与商用突围', '安路科技科创板上市；紫光同创、复旦微电建立多层次产品线。'],
    ['2023–2024', '22nm 与千万门级迭代', '高云推出 GW5AST-138（138K LUT4+RISC-V）；紫光同创发布 Titan-2。'],
  ];
  const domesticRecent = [
    ['2026.08', '复旦微电 · 两款 RFSoC', '68DR、52DR 完成流片、测试与可靠性验证，推进通信客户导入。'],
    ['2026.09', '高云 · GW5A 手册迭代', '官方发布 DS1103E，完善 25K/60K/138K 器件与接口文档体系。'],
    ['2026.11', '安路科技 · 凤凰系列放量', '公司披露 2026 前三季度营收高增，凤凰系列销售占比提升。'],
  ];
  domestic.body = '<div class="dual-era-layout">' +
    '<section class="era-column"><h2>2014–2024 · 政策引领与谱系成型</h2>' +
    timelineRows(domesticEarly, 'era-list') +
    '<div class="shot-strip one">' +
    paper(12, '高云 GW5AST-138 数据手册原表（138,240 LUT4 · 12.5 Gbps）', 'compact original-evidence') +
    '</div></section>' +
    '<section class="era-column recent-col"><h2>2026 · 高端验证与产品结构升级</h2>' +
    timelineRows(domesticRecent, 'era-list') +
    '<div class="shot-strip three">' +
    paper(28, '复旦微电半年报原文', 'compact original-evidence') +
    paper(30, '高云 GW5A 表 1-1', 'compact original-evidence') +
    paper(33, '安路官网动态截屏', 'compact original-evidence') +
    '</div></section></div>';

  /* Page 7: Interactive 2-input LUT */
  byPage(7).subtitle = '输入是地址，配置位决定输出。用双输入教学模型理解当代器件手册中的 LUT。';
  byPage(7).citation = '本页为双输入教学模型；当代 LUT 规格见第 4 页 DS950 原文截屏，统一来源见第 20 页。';
  byPage(7).body = byPage(7).body
    .replace('<span class="lut-address">A B →</span>', '<span class="lut-address">地址选择</span><span class="lut-signal" aria-hidden="true"></span>')
    .replace('<p class="lut-formula"', '<div class="truth-cells" aria-label="当前函数的查找表"></div><p class="lut-formula"');

  /* Page 8: SPAC Benchmark + Original Table I (c21) */
  const benchmarks = {
    area: {title:'LUT 用量', unit:'k LUT', max:400, ticks:[0,100,200,300,400], values:[80.1,315.6],
      note:'LUT 用量约增至 3.94 倍。端口翻倍时，交叉连接和队列资源都要扩展。'},
    clock: {title:'布线后频率', unit:'MHz', max:180, ticks:[0,45,90,135,180], values:[146,137],
      note:'增加端口后，布线报告频率从 146 MHz 降到 137 MHz。'},
    delay: {title:'空载报文通路延迟', unit:'ns', max:140, ticks:[0,35,70,105,140], values:[68.3,109.2],
      note:'布局布线后的空载单报文延迟。衡量无竞争时从输入端口到输出端口的通路。'},
  };

  function benchmarkMarkup(key) {
    const item = benchmarks[key];
    const rows = item.values.map((value, i) => {
      const width = value / item.max * 100;
      return '<div class="metric-row" style="--step:' + i + '"><span>' + (i ? '16' : '8') +
        ' 端口</span><div class="metric-track"><div class="metric-bars ' + (i ? 'is-red' : '') +
        '"><i style="width:' + width + '%"></i></div><b class="metric-value ' + (width > 78 ? 'inside' : '') +
        '" style="--end:' + width + '%">' + value + '</b></div></div>';
    }).join('');
    return '<div class="metric-caption">' + item.title + ' <small>' + item.unit + ' · 线性轴从 0 开始</small></div>' +
      '<div class="metric-chart" style="--tick-spacing:25%"><div class="metric-rows">' + rows +
      '</div><div class="metric-axis">' + item.ticks.map(tick => '<span>' + tick + '</span>').join('') +
      '</div></div><p class="metric-note fine">' + item.note + '</p>';
  }

  const benchmark = byPage(8);
  benchmark.title = '可编程数据通路扩展，要付出哪些成本？';
  benchmark.short = '资源与时序的工程代价';
  benchmark.subtitle = '对照 2026 年 SPAC Ethernet 的 8 端口与 16 端口实现，读懂资源与时序的权衡。';
  benchmark.citation = '数据源自 IEEE FCCM 2026 SPAC 表 I（已内嵌原表截屏）；历史对照见 Kuon & Rose (2007)，统一来源见第 20 页。';
  benchmark.body = '<div class="benchmark-layout"><div class="benchmark-main">' +
    panel('SPAC Ethernet · 512 位数据通路', 'benchmark', [['area','资源'],['clock','频率'],['delay','延迟']], benchmarkMarkup('area'), 'benchmark-lab') +
    '<div class="benchmark-summary"><p data-benchmark-summary="area"><b>80.1 → 315.6</b><span>k LUT</span></p>' +
    '<p data-benchmark-summary="clock"><b>146 → 137</b><span>MHz</span></p>' +
    '<p data-benchmark-summary="delay"><b>68.3 → 109.2</b><span>ns（空载）</span></p></div></div>' +
    '<div class="benchmark-evidence benchmark-recent">' +
    '<section class="evidence-update benchmark-reading"><span>SPAC · IEEE FCCM 2026</span>' +
    '<h2>对照原表的两行配置</h2><p>先锁定 SPAC Ethernet 的 512 位配置，再按 8、16 端口读 LUT、布线后频率和空载延迟。</p></section>' +
    paper(21, '论文原表 I · 点击放大', 'original-evidence') +
    '<button class="evidence-link" data-image="4">历史 FPGA / ASIC 基准原图 ↗</button></div></div>';

  /* Page 9: Heterogeneous Architecture + Direct Versal Gen 2 Table 1 screenshot (c34) */
  const architecture = byPage(9);
  architecture.subtitle = '用当代器件理解处理器、可编程逻辑与专用硬核怎样在系统中分工。';
  architecture.citation = '已离线内嵌 AMD Versal 全系列资源对照表（表 1）；统一来源见第 20 页。';
  architecture.body = '<div class="two-column"><div class="stack modern-architecture">' +
    '<section class="evidence-update configuration-update has-shot"><div><span>AMD Versal Gen 2 · 2026</span><h2>异构资源与片上网络分工</h2>' +
    '<p>处理系统、可编程逻辑与 AI Engine 集成于同一器件，由片上网络 NoC 组织数据流。</p></div>' +
    paper(34, 'AMD Versal 全系列资源对照表（点击放大）', 'compact original-evidence') + '</section><div class="architecture-roles">' +
    '<div><b>CPU</b><span>控制与调度</span></div><div><b>可编程逻辑</b><span>接口适配与定制数据通路</span></div>' +
    '<div><b>AI Engine</b><span>密集向量运算</span></div></div></div>' +
    '<div class="radar-panel">' + paper('f3', '计算架构的分工与取舍') +
    '<p class="figure-note">定性架构比较。实际选型须按同一工作负载测试吞吐、时延和能效。</p></div></div>';

  /* Page 10: Industry Restructuring & Supply + Direct Intel 8-K (c35) & AMD SU200P (c36) screenshots */
  const industry = byPage(10);
  industry.title = '从企业重组到器件供给';
  industry.short = '产业布局与量产公告';
  industry.subtitle = '把 2025 年 Altera 控制权变更与 2026 年 AMD 器件量产放在同一产业链中观察。';
  industry.citation = '已离线内嵌 Intel Form 8-K 原文与 AMD SU200P 中文报道截屏；统一来源见第 20 页。';
  industry.body = '<div class="industry-layout">' +
    '<section class="evidence-update industry-product has-shot"><div><span>Intel Form 8-K · 2025 年 9 月</span>' +
    '<h2>Silver Lake × Altera</h2><p class="industry-status">9 月 12 日完成股权交割（约 33 亿美元股权估值）</p></div>' +
    '<dl class="device-specs"><div><dt>51%</dt><dd>Silver Lake 取得的股权</dd></div><div><dt>49%</dt><dd>Intel 保留的股权</dd></div></dl>' +
    paper(35, 'Intel SEC Form 8-K Item 2.01 原文截屏', 'compact original-evidence') + '</section>' +
    '<section class="evidence-update industry-product has-shot"><div><span>AMD 官方公告 · 2026 年 6 月</span><h2>Spartan UltraScale+ SU200P</h2>' +
    '<p class="industry-status">公告于 <strong>2026 年 7 月</strong>进入批量生产（16nm FinFET）</p></div>' +
    '<dl class="device-specs"><div><dt>最高 572 路 I/O</dt><dd>218k 逻辑单元 · 1.0–3.3V</dd></div>' +
    '<div><dt>PCIe Gen4 ×8</dt><dd>面向服务器管理与交换控制</dd></div></dl>' +
    paper(36, 'AMD SU200P 中文报道与规格截屏', 'compact original-evidence') + '</section></div>';

  /* Page 11: Application Landscape — interactive tabs with direct offline evidence screenshot per tab */
  const scenarios = {
    link: {
      stages: ['网络报文', '协议解析与调度', '端口转发'],
      constraint: 'IEEE FCCM 2026 · SPAC 根据协议与流量生成交换机数据通路。',
      advantage: '生成解析、转发与调度逻辑，按端口规模和报文格式调优。',
      measure: '布线后频率 146/137 MHz · 空载延迟 68.3/109.2 ns', image: 21, imageLabel: 'SPAC 原表 I 截屏',
    },
    packet: {
      stages: ['突发交易流量', '交换调度与排队', '出端口'],
      constraint: 'IEEE FCCM 2026 · SPAC 用具有突发性的交易流量轨迹做硬件感知仿真。',
      advantage: '可按流量分布调整缓存和调度策略。',
      measure: '吞吐与排队延迟 · 轨迹驱动仿真结果', image: 21, imageLabel: 'SPAC 实验表截屏',
    },
    sensor: {
      stages: ['传感器图像', 'FPGA 运行 CNN', '主机后处理'],
      constraint: 'Electronics 2026 · YOLOv5n 的卷积由 FPGA 运行，主机完成后处理。',
      advantage: '片上复用与双缓冲减少计算等待。',
      measure: '27.2 FPS · 包含主机后处理的端到端单帧速率', image: 26, imageLabel: 'YOLOv5n 板卡实测图',
    },
    proto: {
      stages: ['待验证 RTL', 'HAPS-200 原型', '软件与接口联调'],
      constraint: '新思科技 2026 · 推出软件定义硬件辅助验证与 HAPS-200 原型平台。',
      advantage: '投片前在可运行硬件上启动软件，检查 IP 与接口。',
      measure: '软件启动 · 调试可见性 · 验证覆盖', image: 37, imageLabel: '新思科技中文公告截屏',
    },
  };

  function scenarioMarkup(key) {
    const scene = scenarios[key];
    const phases = ['输入', 'FPGA 处理', '后续环节'];
    return '<div class="scenario-body-grid"><div class="scenario-main-col">' +
      '<p class="lab-thesis">' + scene.constraint + '</p><div class="animated-stages">' +
      '<div class="flow-signal" aria-hidden="true"></div>' +
      scene.stages.map((name, i) => '<div class="flow-stage" style="--step:' + i + '"><small>' +
        phases[i] + '</small><strong>' + name + '</strong></div>').join('') +
      '</div><div class="scenario-outcome"><div><span>可配置性的作用</span><b>' + scene.advantage +
      '</b></div><div><span>验证指标</span><b>' + scene.measure + '</b></div></div></div>' +
      '<div class="scenario-shot-col">' + paper(scene.image, scene.imageLabel + ' · 点击放大', 'compact original-evidence') + '</div></div>';
  }

  byPage(11).subtitle = '从通信、金融网络、工业感知和芯片设计看可配置硬件如何回应不同系统约束。';
  byPage(11).body = '<div class="scenario-slide">' +
    panel('数据通路与离线图证', 'scenario', [['link','通信'],['packet','金融网络'],['sensor','工业感知'],['proto','芯片原型']], scenarioMarkup('link'), 'scenario-lab') +
    '</div>';
  byPage(11).citation = '各应用场景均已内嵌离线论文原图或官方中文公告截屏；统一来源见第 20 页。';

  /* Page 12: 2026 System Benchmarks (FENIX + OmpSs@FPGA) — clean paper evidence, zero raw link dump */
  const cases = byPage(12);
  cases.en = 'SYSTEM BENCHMARKS';
  cases.title = '2026 年实测：网络推理与 FPGA 集群';
  cases.short = '两项 2026 年系统实测';
  cases.subtitle = '用相同的提问读两篇论文：芯片如何分工？实验测量了什么？';
  cases.citation = '已离线内嵌 FENIX（NSDI 2026）与 OmpSs@FPGA（TRETS 2026）论文原图原表；统一来源见第 20 页。';

  const fenix = '<div class="case-content fenix-case selected" data-case="fenix">' +
    '<div class="fenix-top">' + paper(22, '论文原图 2 · FENIX 原型架构', 'original-evidence') +
    '<aside class="fenix-metrics" aria-label="原型评估指标"><div><strong>1.2 / 2.3 <small>µs</small></strong>' +
    '<h3>推理微基准</h3><p>§7.5 正文 / 图 11 推理柱</p></div><div><strong>0.912</strong>' +
    '<h3>流级 RNN Macro-F1</h3><p>ISCXVPN2016 加密流量分类，表 2</p></div></aside></div>' +
    '<div class="fenix-foot"><p>交换芯片转发报文并筛选流特征，FPGA 执行推理。推理耗时只覆盖模型执行环节。</p>' +
    '<div class="paper-actions"><button type="button" class="evidence-link" data-image="24">放大原图 11 ↗</button>' +
    '<button type="button" class="evidence-link" data-image="23">放大原表 2 ↗</button></div></div>' +
    '<p class="pdf-case-summary"><b>OmpSs@FPGA · ACM TRETS 2026</b> Cholesky 分解，32 节点，IMP 相对 OMPIF 提速 1.85×（图 11(e)）。</p></div>';
  const ompss = '<div class="case-content fenix-case" data-case="ompss">' +
    '<div class="fenix-top">' + paper(25, '论文原图 11 · (e) 为 Cholesky 分解', 'original-evidence') +
    '<aside class="fenix-metrics" aria-label="集群基准指标"><div><strong>1.85×</strong><h3>相对 OMPIF 的提速</h3><p>IMP，32 节点，论文图 11(e)</p></div>' +
    '<div><strong>82%</strong><h3>并行效率</h3><p>32 节点 · Cholesky 分解</p></div></aside></div>' +
    '<div class="fenix-foot"><p>IMP 按依赖传送数据并去除全局同步点。指标对应相同框架、负载与节点数。</p>' +
    '<span class="inline-tag">离线原文与原图已内嵌</span></div></div>';
  cases.body = '<div class="case-tabs"><button type="button" class="selected" data-case-target="fenix">' +
    'FENIX <small>交换机原型 · USENIX NSDI 2026</small></button>' +
    '<button type="button" data-case-target="ompss">OmpSs@FPGA <small>FPGA 集群 · ACM TRETS 2026</small></button></div>' + fenix + ompss;

  /* Page 13: Challenge 1 (2026 Energy & Memory Boundary) */
  const energy = byPage(13);
  energy.en = '2026 CHALLENGE · POWER & MEMORY';
  energy.title = '算力、带宽与能耗，要在同一系统中核对';
  energy.short = '挑战一 · 数据搬运与能耗（2026）';
  energy.subtitle = '用 2026 年视觉原型的实测数字，区分端到端性能、片上计算和功率估算。';
  energy.citation = '2026 年挑战案例：Electronics 2026 论文原图 11 与原表 5 已离线内嵌；统一来源见第 20 页。';
  energy.body = '<div class="industry-layout"><section class="evidence-update industry-product"><span>2026 视觉检测原型 · YOLOv5n</span>' +
    '<h2>实际系统的单帧测量</h2><p class="industry-status">200 MHz FPGA + 主机协作</p><dl class="device-specs">' +
    '<div><dt>27.2 FPS</dt><dd>按实测端到端单帧耗时折算，含主机后处理</dd></div>' +
    '<div><dt>8.536 W</dt><dd>Vivado 估算的片上功耗</dd></div></dl><p>片外搬运权重与主机后处理均影响整机表现，报告速率时须同时界定功耗边界。</p>' +
    '<span class="inline-tag">右侧已内嵌论文原图 11 与表 5</span></section><div class="energy-evidence">' +
    paper(26, '论文原图 11 · 板卡检测实验', 'original-evidence') +
    paper(27, '论文原表 5 · FPGA 与主机分段耗时', 'original-evidence') + '</div></div>';

  /* Page 14: Challenge 2 (2025 VTR 9 CAD & Timing Closure) + Direct VTR 9 routing visual (c40) */
  const cad = byPage(14);
  cad.en = '2025 CHALLENGE · FPGA CAD & TIMING';
  cad.short = '挑战二 · EDA 与时序收敛（2025）';
  cad.subtitle = '用时序裕量判断目标频率能否满足，并对照 2025 年 VTR 9 开源布局布线流程。';
  cad.citation = '2025 年挑战案例：VTR 9（ACM TRETS 2025）布局布线可视化已离线内嵌；统一来源见第 20 页。';

  const logicDelay = 2.4;
  const routeDelays = {compact: 1.2, detour: 2.4};
  const maxPeriod = 6.5;

  function timingMarkup() {
    return '<label class="timing-control"><span>时钟周期</span><input type="range" min="3.5" max="' + maxPeriod +
      '" value="5" step="0.1" data-timing-period aria-label="时钟周期，纳秒"><output data-timing-period-value>5.0 ns</output></label>' +
      '<div class="timing-diagram"><div class="timing-track"><span class="logic-delay" style="width:' +
      logicDelay / maxPeriod * 100 + '%">逻辑 ' + logicDelay.toFixed(1) + '</span><span class="route-delay"></span>' +
      '<i class="timing-deadline" aria-hidden="true"></i></div><div class="timing-status"><span>裕量</span><output data-timing-slack></output></div></div>';
  }

  cad.body = '<div class="cad-vtr-layout"><div class="cad-left-col">' +
    '<div class="challenge-flow compact-flow">' +
    '<div class="flow-column"><span class="flow-en">01 / SYNTH</span><h3>综合映射</h3><p>资源推断与流水化</p></div>' +
    '<div class="flow-column"><span class="flow-en">02 / PLACE</span><h3>时序布局</h3><p>跨区域连接代价</p></div>' +
    '<div class="flow-column"><span class="flow-en">03 / ROUTE</span><h3>拥塞布线</h3><p>线长与延迟耦合</p></div>' +
    '<div class="flow-column"><span class="flow-en">04 / SIGN-OFF</span><h3>时序收敛</h3><p>建立/保持检查</p></div></div>' +
    panel('建立时序 · 简化模型', 'timing', [['compact','紧凑布线'],['detour','绕行布线']], timingMarkup(), 'timing-lab') +
    '<p class="fine">示例假设（ns）：裕量 = 时钟周期 − 逻辑延迟 − 布线延迟。</p></div>' +
    '<div class="cad-right-col">' +
    paper(40, 'VTR 9 / VPR · 开源布局布线与通道拥塞原图（点击放大）', 'original-evidence') +
    '</div></div>';

  /* Page 15: Challenge 3 (2026 China High-End & Supply Chain) + Direct Fudan Micro 2026 H1 Report screenshot (c28) */
  const supply = byPage(15);
  supply.en = '2026 CHALLENGE · SYSTEM-LEVEL BREAKTHROUGH';
  supply.short = '挑战三 · 中国高端化（2026）';
  supply.subtitle = '高端器件进入实际系统，要依次解决设计、制造封测、工具和应用验证。';
  supply.citation = '2026 年挑战案例：复旦微电 2026 年半年报第 15–16 页原文已离线内嵌；统一来源见第 20 页。';
  const riskChainStart = supply.body.indexOf('<div class="risk-chain">');
  const riskChainMarkup = supply.body.slice(riskChainStart);
  supply.body = '<div class="supply-top-grid">' +
    '<section class="evidence-update domestic-update-card"><span>复旦微电 · 2026 年半年度报告（第 15–16 页）</span>' +
    '<h2>两款 RFSoC 完成流片与可靠性验证</h2>' +
    '<p>68DR、52DR 已完成流片、测试与可靠性验证，后续推进通信客户导入；同步探索 Fathom L4 Agent 开发平台以降低工具门槛。</p></section>' +
    paper(28, '2026 半年报原文截屏 · 点击放大', 'compact original-evidence') +
    '</div>' + riskChainMarkup;

  /* Page 16: Trend 1 (2026 Heterogeneous Platforms & NoC) + Direct Agilex 27 screenshot (c32) */
  const adaptive = byPage(16);
  adaptive.en = '2026 OUTLOOK · ADAPTIVE COMPUTE PLATFORMS';
  adaptive.short = '展望一 · 异构与片上网络（2026）';
  adaptive.subtitle = '将控制、密集算术与定制流式处理映射到不同引擎，再用 NoC 组织数据传输。';
  const accelerator = {
    control: {name:'标量引擎', task:'系统控制、配置与任务调度', target:'scalar'},
    compute: {name:'智能引擎', task:'密集向量运算与矩阵乘加', target:'adaptive-ai'},
    stream: {name:'自适应引擎', task:'可定制的数据通路与协议适配', target:'fabric'},
  };
  function engineMarkup(key) {
    const engine = accelerator[key];
    return '<div class="engine-result"><b>' + engine.name + '</b><span>' + engine.task + '</span></div>';
  }
  adaptive.citation = '2026 年趋势案例：AMD Versal Gen 2 与 Altera Agilex 27 中文报道截屏已离线内嵌；统一来源见第 20 页。';
  adaptive.body = adaptive.body
    .replace('<div class="engine"><h3>标量引擎', '<div class="engine" data-engine-target="scalar"><h3>标量引擎')
    .replace('<div class="engine"><h3>自适应引擎', '<div class="engine" data-engine-target="fabric"><h3>自适应引擎')
    .replace('<div class="engine wide">', '<div class="engine wide" data-engine-target="adaptive-ai">')
    .replace('VERSAL / ADAPTIVE SOC · 架构示意', 'VERSAL AI EDGE GEN 2 · 架构示意')
    .replace('<button class="evidence-link" data-image="f6">未来演化技术全景 ↗</button>',
      panel('任务映射 · 架构示意', 'engine', [['control','系统控制'], ['compute','密集运算'], ['stream','流式处理']], engineMarkup('control'), 'engine-lab'))
    .replace(/<div class="trend-text stack">[\s\S]*?(?=<div class="lab-panel engine-lab")/,
      '<div class="trend-text stack"><div class="adaptive-intro"><h2>2026 · Versal AI Edge Gen 2</h2>' +
      '<p>处理系统、AI Engine 与可编程逻辑通过 NoC 协同。点击下方按钮观察分工。</p></div>' +
      '<section class="evidence-update route-update has-side-shot"><div><span>Altera · 2026 年 10 月</span><h2>Agilex 27 · HyperFlow</h2>' +
      '<p>分布式片上数据网络，预计 2027 年下半年提供工程样片。</p></div>' +
      paper(32, 'Agilex 27 报道截屏', 'compact original-evidence') + '</section>');

  /* Page 17: Trend 2 (2025-2026 Chiplets & eFPGA) + Direct UCIe 3.0 (c38), AMD UCIe (c31), HeiChips (c39) screenshots */
  const packaging = byPage(17);
  packaging.en = '2025–2026 OUTLOOK · CHIPLETS & EFPGA';
  packaging.short = '展望二 · 芯粒与 eFPGA（2025–2026）';
  packaging.subtitle = '封装级互连让不同裸片协作，嵌入式 FPGA 则把可编程逻辑集成进一颗芯片。';
  packaging.citation = '2025–2026 年趋势案例：UCIe 3.0 规范、AMD Versal RF 公告与 HeiChips 版图均已离线内嵌；链接见第 20 页。';
  packaging.body = '<div class="two-column"><div class="packaging-left"><div class="packaging">' +
    '<div class="pack-diagram-label">两颗裸片 · 同封装互连<br><span class="muted">拟支持 UCIe 1.1 的 Versal RF 场景</span></div>' +
    '<div class="interposer chiplet-row"><span>Versal RF<br>可编程逻辑</span><b>UCIe</b><span>专用芯粒</span></div>' +
    '<p class="pack-label">原理示意 · UCIe 3.0 已支持 48/64 GT/s，AMD 2026 公告对应 UCIe 1.1</p></div>' +
    '<div class="shot-strip two">' +
    paper(38, 'UCIe 3.0 官方规范截屏', 'compact original-evidence') +
    paper(31, 'AMD Versal RF UCIe 公告', 'compact original-evidence') +
    '</div></div>' +
    '<div class="energy-steps trend-efpga-col"><section><h3>2025 · 嵌入式可编程逻辑（eFPGA）</h3>' +
    '<p>HeiChips 2025 流片项目在 IHP 130nm 芯片中央集成 FABulous eFPGA（288 LUT4 + 4 KiB SRAM），用 Yosys/nextpnr 配置用户模块互连。</p></section>' +
    paper(39, 'HeiChips 2025 · FABulous eFPGA 实际流片版图（点击放大）', 'original-evidence') + '</div></div>';

  /* Page 18: Trend 3 (2025-2026 Open Tools & Multi-Node Cluster) + Direct OmpSs@FPGA (c25) & VTR 9 (c40) */
  const openTools = byPage(18);
  openTools.en = '2025–2026 OUTLOOK · OPEN EDA & CLUSTERS';
  openTools.short = '展望三 · 开放工具与集群（2025–2026）';
  openTools.subtitle = '2025 年的 VTR 9 用于探索与评估 FPGA 架构，2026 年的 OmpSs@FPGA 把工具问题延伸到多板集群。';
  openTools.citation = '2025–2026 年趋势案例：VTR 9 与 OmpSs@FPGA 论文原图已离线内嵌；统一来源见第 20 页。';
  const future = {
    hetero: {route:'异构与 NoC（2026）', problem:'计算组织与片上数据搬运', validation:'用目标负载检查映射效率与互连拥塞。', page:16},
    chiplet: {route:'芯粒与 eFPGA（2025–2026）', problem:'封装内集成与逻辑复用', validation:'检查跨芯粒带宽、功耗、封装和验证成本。', page:17},
    open: {route:'开放 EDA（2025–2026）', problem:'工具与器件适配', validation:'核对目标器件、比特流支持范围及收敛结果。', page:14},
  };

  function futureMarkup(key) {
    const route = future[key];
    return '<div class="future-result"><div><span>技术路线</span><strong>' + route.route +
      '</strong></div><div><span>对应瓶颈</span><strong>' + route.problem + '</strong></div>' +
      '<div class="future-verification"><span>验证条件</span><p>' + route.validation +
      '</p><button class="evidence-link" data-page="' + route.page + '">回看第 ' + route.page + ' 页 ↗</button></div></div>';
  }

  openTools.body = '<div class="two-column tools-layout"><div class="stack"><div><h2>2025 · VTR 9 架构与 CAD 探索</h2>' +
    '<div class="open-flow"><span>RTL</span><span>综合</span><span>布局布线</span><span>时序分析</span></div>' +
    '<p class="fine">支持硬核 NoC 与 3D FPGA 架构探索，复现须记录器件模型、约束与版本。</p></div>' +
    panel('从瓶颈回到技术路线', 'future', [['hetero','异构'],['chiplet','芯粒'],['open','EDA']], futureMarkup('hetero'), 'future-lab') +
    '</div><section class="evidence-update tools-case has-shot">' +
    '<div><span>ACM TRETS · 2026</span><h2>OmpSs@FPGA · 多节点集群编程</h2>' +
    '<p>开源框架统一管理多类 FPGA/HBM 板卡与节点间通信，32 节点 Cholesky 分解相对 OMPIF 提速 1.85×。</p></div>' +
    paper(25, 'OmpSs@FPGA 原图 11(e) · 32 节点扩展性', 'compact original-evidence') + '</section></div>';

  /* Page 19: Conclusion */
  byPage(19).title = '集成电路奠定产业基础，FPGA 扩展硬件适应能力';
  byPage(19).short = '结论与适用条件';
  byPage(19).citation = '全篇离线截屏共 40 幅，完整参考文献与大陆可访问链接汇总于第 20 页。';
  byPage(19).subtitle = '从芯片到产业的价值，要经过器件能力、系统实现和应用验证三个环节。';
  byPage(19).body = '<div class="foundation-summary">' + [
    ['器件基础', '在芯片上集成逻辑、存储与互连', '从 1959 年单片集成到 2026 年芯粒与 RFSoC，工艺与互连决定规模上限。', 3, '回看发展历程'],
    ['系统实现', '通过 FPGA 重配逻辑与数据通路', '可配置性带来面积、时延、动态功耗及工具开销，须按实测权衡。', 8, '回看资源与时序对比'],
    ['产业价值', '按实际负载检验系统收益', '2026 年 FENIX 交换机推理与 OmpSs@FPGA 集群实测，把分工落实到系统指标。', 12, '回看系统实测'],
  ].map(([layer, claim, detail, page, label], i) => '<div class="summary-layer" style="--step:' + i + '">' +
    '<span>' + layer + '</span><h2>' + claim + '</h2><p>' + detail + '</p><button class="evidence-link" data-page="' + page + '">' +
    label + ' ↗</button></div>').join('') + '</div><p class="foundation-verdict">当需求会变、数据流可并行，且系统收益覆盖实现开销时，可配置硬件就有产业价值。</p>';

  /* Page 20: Unified Reference & Mainland-Accessible Link Hub */
  const bibliography = byPage(20);
  bibliography.en = 'UNIFIED SOURCES & MAINLAND-ACCESSIBLE LINKS';
  bibliography.title = '参考文献与统一来源汇总';
  bibliography.short = '统一来源与大陆可访问链接';
  bibliography.subtitle = '正文均已离线内嵌关键内容截屏（40 幅）；以下统一列出中国大陆可访问链接与离线原文入口。';
  bibliography.citation = '共收录 52 条文献与披露来源、40 幅离线截屏图证；点击右下按钮可按关键词检索全部条目。';

  const refsById = new Map(window.DECK_DATA.references.map(r => [r.id, r]));
  function unifiedLinkRow(id, label) {
    const r = refsById.get(id);
    const pdfBtn = r?.pdf ? '<a class="src-badge pdf" href="' + escape(r.pdf) + '" target="_blank" rel="noopener">PDF</a>' : '';
    const webBtn = r?.url ? '<a class="src-badge web" href="' + escape(r.url) + '" target="_blank" rel="noopener">链接 ↗</a>' : '';
    return '<li><span class="src-id">' + escape(id) + '</span><span class="src-name">' + escape(label) + '</span><span class="src-links">' + pdfBtn + webBtn + '</span></li>';
  }

  const unifiedGroups = [
    ['历史奠基与架构（1959–2024）', [
      ['S1-01', 'Kilby (1959) 集成电路专利'],
      ['S1-02', 'Noyce (1961) 平面互连专利'],
      ['R04', 'Freeman (1989) FPGA 奠基专利'],
      ['R01', 'Trimberger (2015) FPGA 三个时代'],
      ['R02', 'Kuon & Rose (2007) FPGA/ASIC 差距'],
      ['R03', 'Putnam 等 (2014) Catapult 环网'],
      ['S1-07', '国务院 (2014/2020) 集成电路纲要'],
    ]],
    ['国内外产业进展（2021–2026）', [
      ['S2-08', '高云 GW5AST-138 数据手册'],
      ['N26-14', '高云 GW5A DS1103E（2026-09）'],
      ['N26-03', '复旦微电 2026 半年报（巨潮资讯）'],
      ['N26-15', '安路科技 凤凰系列动态（2026-11）'],
      ['N26-05', 'Intel Form 8-K · Altera 交割'],
      ['N26-06', 'AMD Versal Prime Gen 2 中文公告'],
      ['N26-02', 'AMD Spartan SU200P 中文公告'],
    ]],
    ['2025–2026 实测、挑战与展望', [
      ['N26-12', 'AMD DS950 v2.12 CLB 手册'],
      ['N26-07', 'SPAC · IEEE FCCM 2026'],
      ['N26-01', 'FENIX · USENIX NSDI 2026'],
      ['N26-08', 'OmpSs@FPGA · ACM TRETS 2026'],
      ['N26-09', 'YOLOv5n 视觉 · Electronics 2026'],
      ['N26-10', '新思科技 HAPS-200 中文公告'],
      ['N26-17', 'VTR 9 · ACM TRETS 2025'],
      ['N26-04', 'Altera Agilex 27（至顶网报道）'],
      ['N26-11', 'UCIe 3.0 规范（2025-08）'],
      ['N26-18', 'HeiChips 2025 FABulous eFPGA'],
    ]],
  ];

  bibliography.body = '<div class="unified-sources">' +
    '<div class="unified-columns">' + unifiedGroups.map(([group, items]) =>
      '<section class="unified-group"><h2>' + group + '</h2><ul>' +
      items.map(([id, label]) => unifiedLinkRow(id, label)).join('') + '</ul></section>'
    ).join('') + '</div>' +
    '<div class="unified-footer-bar"><p>全篇 <b>40 幅</b>离线截屏已直接嵌入对应正文页，国内教室断网零 VPN 即可完整演示。</p>' +
    '<div class="unified-actions"><button type="button" class="primary-button" data-action="library">检索全部 52 条文献与 40 幅图证 ↗</button></div></div></div>';

  for (const slide of slides) {
    slide.body = slide.body.replace(/assets\/figures\/f0([1-6])\.png" alt="[^"]*"/g,
      (_, number) => 'assets/figures/research-0' + number + '.svg" alt="' + escape(titles[number - 1]) + '"');
  }

  const state = {
    benchmark:'area', scenario:'link', timing:'compact',
    period:5, engine:'control', future:'hetero',
  };
  const initial = Object.freeze({...state});
  const views = {benchmark:benchmarkMarkup, scenario:scenarioMarkup, engine:engineMarkup, future:futureMarkup};
  const options = {
    benchmark:Object.keys(benchmarks), scenario:Object.keys(scenarios),
    timing:Object.keys(routeDelays), engine:Object.keys(accelerator), future:Object.keys(future),
  };
  const choiceButtons = () => [...document.querySelectorAll('[data-lab]')];

  function readTiming() {
    const input = document.querySelector('[data-timing-period]');
    if (!input) return;
    const value = state.period;
    const extraDelay = routeDelays[state.timing];
    const slack = Math.round((value - logicDelay - extraDelay) * 10) / 10;
    input.value = value;
    const track = input.closest('.lab-readout').querySelector('.timing-track');
    track.style.setProperty('--deadline', value / maxPeriod * 100 + '%');
    track.style.setProperty('--route-width', extraDelay / maxPeriod * 100 + '%');
    track.querySelector('.route-delay').textContent = '布线 ' + extraDelay.toFixed(1);
    document.querySelector('[data-timing-period-value]').value = value.toFixed(1) + ' ns';
    const output = document.querySelector('[data-timing-slack]');
    output.value = (slack >= 0 ? '+' : '−') + Math.abs(slack).toFixed(1) + ' ns';
    output.classList.toggle('violation', slack < 0);
    output.parentElement.classList.toggle('violation', slack < 0);
    output.setAttribute('aria-label', slack < 0 ? '建立时序违例' : '满足建立时序');
  }

  function select(name, value) {
    if (!options[name]?.includes(value)) return;
    state[name] = value;
    choiceButtons().filter(button => button.dataset.lab === name).forEach(button =>
      button.setAttribute('aria-pressed', String(button.dataset.choice === value)));
    const readout = document.querySelector('[data-readout="' + name + '"]');
    if (views[name]) readout.innerHTML = views[name](value);
    if (name === 'timing') readTiming();
    if (name === 'engine') {
      document.querySelectorAll('[data-engine-target]').forEach(block =>
        block.classList.toggle('engine-active', block.dataset.engineTarget === accelerator[value].target));
      replay(document.querySelector('.noc-bus'), 'engine-signal');
    }
    if (name === 'benchmark') {
      for (const summary of document.querySelectorAll('[data-benchmark-summary]')) {
        summary.classList.toggle('metric-current', summary.dataset.benchmarkSummary === value);
      }
    }
  }

  function apply(next, force = false) {
    if (!next) return;
    if (Number.isFinite(next.period) && next.period >= 3.5 && next.period <= 6.5) {
      state.period = next.period;
      readTiming();
    }
    for (const name of Object.keys(options)) {
      if (force || state[name] !== next[name]) select(name, next[name]);
    }
  }

  function replay(element, className) {
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
  }

  function updateTruthTable(bits, address) {
    const cells = document.querySelector('.truth-cells');
    if (!cells) return;
    cells.innerHTML = bits.map((value, i) => '<div class="' + (address === i ? 'active' : '') + '"' +
      (address === i ? ' aria-current="true"' : '') + '><small>' + i.toString(2).padStart(2, '0') +
      '</small><b>' + value + '</b></div>').join('');
    replay(cells.closest('.lut-demo'), 'lut-trace');
  }

  function initialize(preview, publish) {
    apply(initial, true);
    if (preview) return;
    document.addEventListener('click', event => {
      const button = event.target.closest('[data-lab]');
      if (!button) return;
      select(button.dataset.lab, button.dataset.choice);
      publish();
    });
    document.addEventListener('input', event => {
      if (!event.target.matches('[data-timing-period]')) return;
      state.period = Number(event.target.value);
      readTiming();
      publish();
    });
  }

  window.DECK_LABS = {initialize, apply, state:() => ({...state}), updateTruthTable};
})();
