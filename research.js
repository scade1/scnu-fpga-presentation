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
    ['国内外历程', '历史演进与国内外进展', '03–05', 3],
    ['技术特点', '从电路机制到实现代价', '06–09', 6],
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

  /* Page 1: Light Editorial Blueprint Cover + Interactive Clickable Fabric & 2-Circuit Reconfiguration */
  const coverSlide = byPage(1);
  coverSlide.dark = false;
  const coverTiles = Array.from({length: 64}, (_, idx) => {
    const r = Math.floor(idx / 8);
    const c = idx % 8;
    let kind = 'lut';
    let label = 'LUT';
    if (r === 0 || r === 7 || c === 0 || c === 7) {
      kind = 'io';
      label = (r === 0 && (c === 0 || c === 7)) || (r === 7 && (c === 0 || c === 7)) ? 'CLK' : 'I/O';
    } else if (c === 2) {
      kind = 'bram';
      label = 'BRAM';
    } else if (c === 5) {
      kind = 'dsp';
      label = 'DSP';
    }
    const cls = ['tile-' + kind];
    if (r === 2 || (r === 3 && c >= 2 && c <= 5)) cls.push('is-cfgA');
    if (r >= 2 && r <= 5 && c >= 2 && c <= 5) cls.push('is-cfgB');
    return `<button type="button" class="${cls.join(' ')}" data-p01-tile="${kind}" data-p01-pos="(${r},${c})" aria-label="硅片单元 (${r},${c}) ${label}">${label}</button>`;
  }).join('');
  coverSlide.body = '<div class="cover-brand"><img src="assets/brand/scnu_logo_full.png" alt="华南师范大学"><div class="cover-dept"><small>电子科学与工程学院（微电子学院）</small></div></div>' +
    '<div class="cover-copy"><span class="eyebrow">INTEGRATED CIRCUITS × FPGA</span><h1>集成电路<span>信息产业的基石</span></h1>' +
    '<p class="cover-subtitle">以 FPGA 为例<br>从芯片集成到产业系统</p>' +
    '<p class="cover-detail"><span class="line"></span><span>逻辑与互连</span><span>系统与产业</span></p></div>' +
    '<div class="cover-stage" aria-label="FPGA 可编程架构互动示意">' +
    '<div class="cover-stage-head"><div><span class="cover-stage-kicker">FPGA 可编程架构 · 现场重配演示</span>' +
    '<p class="cover-stage-sub" id="p01-layer-sub">同一硅片阵列可在出厂后重配为不同硬件电路</p></div>' +
    '<div class="mini-pills" role="group" aria-label="切换 FPGA 结构或映射电路">' +
    '<button type="button" data-p01-layer="lut" aria-pressed="true">LUT</button>' +
    '<button type="button" data-p01-layer="dsp" aria-pressed="false">硬核</button>' +
    '<button type="button" data-p01-layer="cfgA" aria-pressed="false">配置 A</button>' +
    '<button type="button" data-p01-layer="cfgB" aria-pressed="false">配置 B</button></div></div>' +
    '<div class="cover-die-tray">' +
    '<svg class="cover-traces" viewBox="0 0 600 320" aria-hidden="true">' +
    Array.from({length: 6}, (_, i) => {
      const y = 38 + i * 48;
      return `<path d="M0 ${y} H120 L145 ${y + (i < 3 ? 10 : -10)} H185 M600 ${y} H480 L455 ${y + (i < 3 ? 10 : -10)} H415"/>`;
    }).join('') +
    Array.from({length: 4}, (_, i) => {
      const x = 230 + i * 46;
      return `<path d="M${x} 0 V46 M${x} 320 V274"/>`;
    }).join('') +
    '</svg>' +
    '<div class="cover-die-shell" id="p01-die-shell" data-active-layer="lut">' +
    '<div class="cover-die-head"><span>FIELD PROGRAMMABLE GATE ARRAY</span><small id="p01-die-badge">LUT 逻辑阵列</small></div>' +
    '<div class="cover-die-grid" id="p01-die-grid">' + coverTiles + '</div>' +
    '<div class="cover-die-foot">' +
    '<div class="cover-die-legend"><span><i class="lg-lut"></i>LUT 逻辑</span><span><i class="lg-dsp"></i>DSP·BRAM</span><span><i class="lg-path"></i>重配通路</span></div>' +
    '<p class="cover-tile-readout" id="p01-tile-readout">点击硅片任意单元（LUT / DSP / BRAM / IO）查看其硬件职责</p>' +
    '</div></div></div>' +
    '<div class="cover-layer-cards" role="group" aria-label="快速切换架构视角">' +
    '<button type="button" data-p01-layer="lut" aria-pressed="true"><b>LUT</b><span>可重构逻辑阵列</span></button>' +
    '<button type="button" data-p01-layer="dsp" aria-pressed="false"><b>DSP · BRAM</b><span>异构硬核引擎</span></button>' +
    '<button type="button" data-p01-toggle-cfg="1" aria-pressed="false"><b>BITSTREAM</b><span id="p01-cfg-card-tag">点击体验配置 A / B 切换</span></button>' +
    '</div></div>' +
    '<div class="cover-motto">艰苦奋斗 · 严谨治学 · 求实创新 · 为人师表</div>';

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

  /* Page 4: International FPGA Development — Full History (1984-2022) + Recent (2025-2026) with direct screenshots */
  const abroad = byPage(4);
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

  /* Page 5: Domestic FPGA Development — Full History (2014-2024) + Recent (2026) with direct screenshots */
  const domestic = byPage(5);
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

  /* Page 6: Interactive 2-input LUT */
  byPage(6).subtitle = '输入是地址，配置位决定输出。先用双输入教学模型看懂 LUT 查表原理。';
  byPage(6).citation = '本页为双输入教学模型；当代 LUT 规格见第 7 页 DS950 原文截屏，统一来源见第 20 页。';
  byPage(6).body = byPage(6).body
    .replace('<span class="lut-address">A B →</span>', '<span class="lut-address">地址选择</span><span class="lut-signal" aria-hidden="true"></span>')
    .replace('<p class="lut-formula"', '<div class="truth-cells" aria-label="当前函数的查找表"></div><p class="lut-formula"');

  /* Page 7: Reconfigurability + Direct AMD DS950 CLB screenshot (c29) + Freeman patent (c07) */
  const configuration = byPage(7);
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

  /* Page 10: Strategic Role in Information Industry — Direct Conclusions on Capabilities & Advantages Over CPU/GPU/ASIC */
  const industry = byPage(10);
  industry.en = 'STRATEGIC ROLE IN IT INFRASTRUCTURE';
  industry.title = '为什么信息产业离不开 FPGA？';
  industry.short = '算力、连接与迭代三大作用';
  industry.subtitle = '通用处理器年增速放缓至 3%，FPGA 凭定制并行流水线、海量灵活 I/O 与硬件重构承担三大关键角色。';
  industry.citation = '已离线内嵌 Hennessy & Patterson（CACM 2019 图 6）、Caulfield 等（MICRO 2016 图 1）及 2026 官方截屏；链接见第 20 页。';
  industry.body = '<div class="industry-layout p10-role-layout">' +
    '<section class="evidence-update industry-product has-shot interactive-card p10-left-card">' +
    '<div class="card-head-row"><div><span>Hennessy &amp; Patterson · CACM 2019（图灵奖得主）</span><h2>通用 CPU 红利见顶</h2></div>' +
    '<span class="live-chip-badge warn-badge">年增速降至 3%</span></div>' +
    '<div class="cpu-slowdown-strip">' +
    '<div><small>RISC 黄金期</small><b>52%/年</b></div>' +
    '<div><small>多核扩展期</small><b>23%/年</b></div>' +
    '<div><small>阿姆达尔受限</small><b>12%/年</b></div>' +
    '<div class="is-limit"><small>End of the Line</small><b>3%/年</b></div></div>' +
    '<div class="p10-vs-strip">' +
    '<div><b>vs CPU</b><span>逐条取指令、增速见顶，难扛高并发低抖动</span></div>' +
    '<div><b>vs GPU</b><span>靠攒大批量提吞吐，单条实时请求延迟吃亏</span></div>' +
    '<div><b>vs ASIC</b><span>流片耗时数月、电路焊死，追不上协议迭代</span></div></div>' +
    paper(19, 'CACM 2019 原图 6 · 40 年处理器性能曲线（SPECintCPU）', 'compact original-evidence') + '</section>' +
    '<section class="evidence-update industry-product has-shot interactive-card p10-right-card">' +
    '<div class="card-head-row"><div><span>信息产业三大支柱角色 · 点击切换实证</span><h2 id="p10-role-title">① 云规模硬件加速平面</h2></div>' +
    '<span class="live-chip-badge" id="p10-role-tag">MICRO 2016 · 40 Gbps</span></div>' +
    '<div class="spec-pills p10-role-pills" role="group" aria-label="切换 FPGA 产业角色">' +
    '<button type="button" data-p10-role="cloud" aria-pressed="true">① 定制算力与云网加速</button>' +
    '<button type="button" data-p10-role="infra" aria-pressed="false">② 服务器与交换控制底座</button>' +
    '<button type="button" data-p10-role="agile" aria-pressed="false">③ 新协议与芯片敏捷验证</button></div>' +
    '<div class="p10-causal-box">' +
    '<p class="causal-row is-trait"><b>硬件机制</b><span id="p10-role-trait">可定制并行流水线 + 片上硬核，数据流免过操作系统直通</span></p>' +
    '<p class="causal-row is-vs"><b id="p10-role-vs-label">较 CPU/GPU 优势</b><span id="p10-role-vs">省去 CPU 逐条指令调度；免去 GPU 攒批延迟；支持 ASIC 难以实现的现场升级</span></p>' +
    '<p class="p10-role-desc" id="p10-role-desc">串联在网卡与机架交换机之间（Bump-in-the-Wire），数据进 CPU 前即完成排序、推理与压缩卸载。</p></div>' +
    '<div class="p10-role-shot" id="p10-role-shot">' +
    paper(15, 'MICRO 2016 原图 1 · 云端可编程硬件加速平面（点击放大）', 'compact original-evidence') +
    '</div></section></div>';

  /* Page 11: Application Landscape — Interactive Stage Inspector + Stepper (Static Architectural Tray) */
  const scenarios = {
    link: {
      stages: ['网络报文', '协议解析与调度', '端口转发'],
      stageDetails: [
        '输入 512-bit 宽总线以太网帧，覆盖 8 端口与 16 端口交换扩展配置。',
        'HLS 生成解析器、转发表与 VOQ 调度器（8 端口 80.1k LUT / 146 MHz；16 端口 315.6k LUT / 137 MHz）。',
        '布局布线后空载单报文通路延迟 68.3 ns（8 端口）/ 109.2 ns（16 端口），吞吐达 74.7 / 70.1 Gbps。',
      ],
      constraint: 'IEEE FCCM 2026 · SPAC 根据协议与流量自动生成交换机数据通路。',
      advantage: '硬件定制并行流水线，免去 CPU 协议栈中断抖动；相比固定交换 ASIC，新协议无需重新流片。',
      measure: '布线后频率 146 / 137 MHz · 空载延迟 68.3 / 109.2 ns',
      latencyBadge: '68.3 ns 空载通路', image: 21, imageLabel: 'SPAC 原表 I 截屏',
    },
    packet: {
      stages: ['突发交易流量', 'HFT 定制队列与调度', '确定性低延迟出端口'],
      stageDetails: [
        '导入真实高频交易公司低延迟、高突发小包轨迹（SPAC 将通用 14 B 包头精简至 2 B，256-bit 宽总线）。',
        '按 HFT 特征在 FPGA 上搭出全查表（FullLookUp）+ 独立 N×N VOQ + 流水线轮询（RR），不跑操作系统无调度抖动。',
        '硬件感知仿真（表 II 第 1 行）平均延迟从固定架构基线 103.9 ns 降至 64 ns，降幅达 38.4%。',
      ],
      constraint: 'IEEE FCCM 2026 · SPAC 针对高频金融交易（HFT）突发小包轨迹定制交换机架构（表 II 第 1 行）。',
      advantage: '纯硬件实体电路不跑操作系统、无线程切换抖动；并按金融小包特征精简包头与定制独立 VOQ，较固定架构延迟降 38.4%。',
      measure: '64 ns vs 固定基线 103.9 ns（降 38.4%）· 表 II 轨迹驱动硬件仿真',
      latencyBadge: '64 ns（较基线降 38.4%）', image: 41, imageLabel: 'SPAC 原表 II · HFT 仿真对比',
    },
    sensor: {
      stages: ['传感器图像帧', 'FPGA 卷积推理', '主机后处理输出'],
      stageDetails: [
        '边缘传感器 RGB 图像帧进入板卡，在有限片外 DDR 带宽下保持像素流连续。',
        '200 MHz 主频下以双乘加打包与乒乓双缓冲隐藏访存等待，FPGA 推理耗时 24.617 ms。',
        '叠加主机 12.069 ms 后处理后单帧总计 36.686 ms，端到端实测速率 27.2 FPS。',
      ],
      constraint: 'Electronics 2026 · YOLOv5n 卷积由 FPGA 并行执行，主机完成后处理。',
      advantage: 'DSP 打包 + 片上 BRAM 乒乓缓存，单帧即来即算无需 GPU 攒批，兼顾边缘低功耗与实时性。',
      measure: '27.2 FPS · 含主机后处理的端到端单帧速率',
      latencyBadge: '36.686 ms / 帧 (27.2 FPS)', image: 26, imageLabel: 'YOLOv5n 板卡实测图',
    },
    proto: {
      stages: ['待验证 RTL', 'HAPS-200 原型', '软件与接口联调'],
      stageDetails: [
        '导入流片前的大规模 SoC / Multi-Die RTL 设计与高速外设接口网表。',
        '映射至 HAPS-200 软件定义可重构原型平台，提供跨裸片调试可见性与真实时序环境。',
        '投片前提前启动操作系统与 AI 软件栈，缩短验证周期并及早暴露接口一致性缺陷。',
      ],
      constraint: '新思科技 2026 · 推出软件定义硬件辅助验证与 HAPS-200 原型平台。',
      advantage: '可编程逻辑原样复现待测电路，比 CPU 软件仿真快数个量级，流片前即可真机启动系统软件。',
      measure: '软件启动速度 · 调试可见性 · 覆盖率提升',
      latencyBadge: '投片前全系统联调', image: 37, imageLabel: '新思科技中文公告截屏',
    },
  };

  function scenarioMarkup(key) {
    const scene = scenarios[key];
    const phases = ['输入', 'FPGA 硬件处理', '系统输出'];
    return '<div class="scenario-body-grid"><div class="scenario-main-col">' +
      '<div class="scenario-top-row"><p class="lab-thesis">' + scene.constraint + '</p>' +
      '<button type="button" class="pulse-trigger" data-p11-next="1">下一步拆解 →</button></div>' +
      '<div class="animated-stages live-pipeline">' +
      scene.stages.map((name, i) => '<button type="button" class="flow-stage' + (i === 1 ? ' is-core' : '') +
        '" data-p11-stage="' + i + '" style="--step:' + i + '"><small>' +
        phases[i] + '</small><strong>' + name + '</strong></button>').join('') +
      '<div class="stage-step-bar" aria-hidden="true">' +
      '<span data-step-seg="0"></span><span data-step-seg="1" class="is-active"></span><span data-step-seg="2"></span>' +
      '</div></div>' +
      '<div class="pipeline-telemetry" id="p11-stage-detail">' +
      '<div class="detail-main"><span class="detail-badge" id="p11-stage-tag">拆解 2/3 · FPGA 硬件处理</span>' +
      '<p id="p11-stage-text">' + scene.stageDetails[1] + '</p></div>' +
      '<span class="telemetry-kpi">口径：<b>' + scene.latencyBadge + '</b></span></div>' +
      '<div class="scenario-outcome"><div><span>较 CPU / GPU / ASIC 优势</span><b>' + scene.advantage +
      '</b></div><div><span>验证指标</span><b>' + scene.measure + '</b></div></div></div>' +
      '<div class="scenario-shot-col">' + paper(scene.image, scene.imageLabel + ' · 点击放大', 'compact original-evidence') + '</div></div>';
  }

  byPage(11).subtitle = '从通信、金融、工业感知到芯片原型，直看 FPGA 的硬件机制与较通用方案优势。';
  byPage(11).body = '<div class="scenario-slide">' +
    panel('交互式数据通路与离线图证', 'scenario', [['link','通信'],['packet','金融网络'],['sensor','工业感知'],['proto','芯片原型']], scenarioMarkup('link'), 'scenario-lab') +
    '</div>';
  byPage(11).citation = '各应用场景均已内嵌离线论文原图或官方中文公告截屏；统一来源见第 20 页。';

  /* Page 12: 2026 System Benchmarks (FENIX Path Simulator + OmpSs@FPGA Node Scaling Slider) */
  const cases = byPage(12);
  cases.en = 'SYSTEM BENCHMARKS';
  cases.title = '2026 年实测：守住网络主干，撑起集群算力';
  cases.short = '两项 2026 年系统实测';
  cases.subtitle = '信息产业的命脉在“高速网络”与“规模算力”，两项 2026 真机实测验证 FPGA 的底座承重能力。';
  cases.citation = '已离线内嵌 FENIX（NSDI 2026）与 OmpSs@FPGA（TRETS 2026）论文原图原表；统一来源见第 20 页。';

  const fenix = '<div class="case-content fenix-case selected" data-case="fenix">' +
    '<div class="fenix-top"><div class="fenix-left-shot" id="fenix-left-shot">' + paper(22, '论文原图 2 · FENIX 原型架构', 'original-evidence') + '</div>' +
    '<aside class="fenix-metrics" aria-label="原型评估指标">' +
    '<div class="fenix-sim-card"><div class="sim-head"><span>交互演示 · 报文分工与对比</span>' +
    '<div class="mini-pills"><button type="button" data-fenix-path="fast" aria-pressed="false">常规直通</button><button type="button" data-fenix-path="infer" aria-pressed="true">分流推理</button><button type="button" data-fenix-path="vscpu" aria-pressed="false">较 CPU 实测</button></div></div>' +
    '<div class="fenix-path-viz is-infer" id="fenix-path-viz">' +
    '<div class="fenix-topo-wrap">' +
    '<div class="fenix-row-main"><span class="pnode in">入口报文</span><span class="topo-arrow">→</span><span class="pnode sw">Tofino 2 交换芯片</span><span class="topo-arrow">→</span><span class="pnode out">线速出端口</span></div>' +
    '<div class="fenix-row-branch"><span class="branch-elbow">└ 特征镜像 →</span><span class="pnode fpga" id="fenix-target-node">ZU19EG FPGA 推理</span></div></div>' +
    '<div class="fenix-audit-wrap" aria-label="FENIX 相对 CPU 控制面推理延迟对比（Fig. 11）">' +
    '<div class="audit-row"><span>FlowLens（CPU 控制面）</span><div class="audit-track"><i style="width:100%"></i></div><b>1246.4 µs</b></div>' +
    '<div class="audit-row"><span>FENIX（ZU19EG FPGA）</span><div class="audit-track"><i class="is-full" style="width:14%"></i></div><b>2.3 µs</b></div>' +
    '</div></div>' +
    '<p class="sim-note" id="fenix-sim-note">可疑流特征分流至 ZU19EG FPGA 推理仅需 <b>2.3 µs</b>，较 CPU 控制面（1246.4 µs）降低约 <b>542 倍</b>。</p></div>' +
    '<div class="fenix-kpi-row"><div><strong>2.3 <small>µs</small></strong><h3>FPGA 推理耗时</h3><p>较 CPU 降 542× · 图 11</p></div>' +
    '<div><strong>0.912</strong><h3>RNN Macro-F1</h3><p>ISCXVPN2016 表 2</p></div></div></aside></div>' +
    '<div class="fenix-foot"><p>交换芯片保线速，FPGA 2.3 µs 完成单流推理（较 CPU 降 542×），既护高速网络安全，也为下代交换芯片探路。</p>' +
    '<div class="paper-actions"><button type="button" class="evidence-link" data-image="24">放大原图 11 ↗</button>' +
    '<button type="button" class="evidence-link" data-image="23">放大原表 2 ↗</button></div></div>' +
    '<p class="pdf-case-summary"><b>OmpSs@FPGA · ACM TRETS 2026</b> Cholesky 分解，32 节点，IMP 相对 OMPIF 提速 1.85×（图 11(e)）。</p></div>';
  const ompss = '<div class="case-content fenix-case" data-case="ompss">' +
    '<div class="fenix-top">' + paper(25, '论文原图 11 · (e) 为 Cholesky 分解', 'original-evidence') +
    '<aside class="fenix-metrics" aria-label="集群基准指标">' +
    '<div class="fenix-sim-card"><div class="sim-head"><span>节点扩展 · Cholesky</span>' +
    '<div class="mini-pills"><button type="button" data-ompss-nodes="8" aria-pressed="false">8 节点</button><button type="button" data-ompss-nodes="16" aria-pressed="false">16 节点</button><button type="button" data-ompss-nodes="32" aria-pressed="true">32 节点</button></div></div>' +
    '<div class="scale-bars">' +
    '<div class="scale-meta"><span>相对 OMPIF 加速比</span><small id="ompss-sync-badge">32 节点 · 全局同步成瓶颈</small></div>' +
    '<div class="sbar-row"><span>IMP 隐式</span><div class="sbar-track"><i id="ompss-bar-imp" style="width:92%"></i></div><b id="ompss-val-imp">1.85×</b></div>' +
    '<div class="sbar-row"><span>OMPIF 显式</span><div class="sbar-track"><i class="muted-bar" id="ompss-bar-omp" style="width:50%"></i></div><b id="ompss-val-omp">1.00×</b></div></div>' +
    '<p class="sim-note" id="ompss-sim-note">32 节点下 IMP 去除全局同步点，相对 OMPIF 提速 <b>1.85×</b>，并行效率 <b>82%</b>（图 11(e)）。</p></div>' +
    '<div class="fenix-kpi-row"><div><strong>1.85×</strong><h3>32 节点提速</h3><p>IMP vs OMPIF</p></div>' +
    '<div><strong>82%</strong><h3>并行效率</h3><p>Cholesky 分解</p></div></div></aside></div>' +
    '<div class="fenix-foot"><p>FPGA 借可编程互连按依赖直传（IMP），32 节点并行效率保持 82%，证明 FPGA 可扩展为大规模算力底座。</p>' +
    '<span class="inline-tag">离线原文与原图已内嵌</span></div></div>';
  cases.body = '<div class="case-tabs"><button type="button" class="selected" data-case-target="fenix">' +
    'FENIX <small>通信安全底座 · USENIX NSDI 2026</small></button>' +
    '<button type="button" data-case-target="ompss">OmpSs@FPGA <small>规模算力底座 · ACM TRETS 2026</small></button></div>' + fenix + ompss;

  /* Page 13: Challenge 1 (2026 Cross-Host Control, Off-Chip Memory & System Power) */
  const energy = byPage(13);
  energy.en = '2026 CHALLENGE · POWER & MEMORY';
  energy.title = '算力、访存与跨芯片协同，制约整机能效';
  energy.short = '挑战一 · 数据搬运与能耗（2026）';
  energy.subtitle = '结合 2026 年视觉原型实测，拆解 FPGA 在复杂控制外包、片外访存与整机功耗上的现实瓶颈。';
  energy.citation = '2026 年挑战案例：Electronics 2026 论文原图 11 与原表 5 已离线内嵌；统一来源见第 20 页。';
  energy.body = '<div class="industry-layout p13-tight"><section class="evidence-update industry-product interactive-card boundary-lab">' +
    '<div class="card-head-row"><div><span>2026 视觉检测原型 · YOLOv5n</span><h2>系统瓶颈与功耗拆解</h2></div>' +
    '<span class="live-chip-badge">200 MHz FPGA + 主机</span></div>' +
    '<div class="mini-pills boundary-tabs" role="group" aria-label="切换系统瓶颈维度">' +
    '<button type="button" data-p13-scope="chip" aria-pressed="false">① 片上算力与功耗</button>' +
    '<button type="button" data-p13-scope="e2e" aria-pressed="true">② 跨主机协同瓶颈</button>' +
    '<button type="button" data-p13-scope="full" aria-pressed="false">③ 访存与整机功耗</button></div>' +
    '<div class="boundary-visual">' +
    '<div class="seg-bar-label"><span>单帧耗时与系统瓶颈拆解</span><b id="p13-headline">36.686 ms (27.2 FPS)</b></div>' +
    '<div class="segmented-bar" id="p13-seg-bar">' +
    '<span class="seg-fpga" style="width:67.1%">FPGA 卷积 · 67.1%</span>' +
    '<span class="seg-host" style="width:32.9%">主机 NMS · 32.9%</span></div>' +
    '<dl class="device-specs boundary-kpis">' +
    '<div><dt id="p13-kpi-a">32.9%</dt><dd id="p13-kpi-ad">主机 NMS 后处理占比（12.069 ms）</dd></div>' +
    '<div><dt id="p13-kpi-b">27.2 FPS</dt><dd id="p13-kpi-bd">端到端速率（受主机协同拖累）</dd></div></dl>' +
    '<div class="t5-strip"><div><span>FPGA 卷积</span><b>24.617 ms</b></div><div><span>主机后处理</span><b>12.069 ms</b></div><div><span>端到端总计</span><b>36.686 ms</b></div></div>' +
    '<p class="boundary-note" id="p13-note">复杂后处理被迫外包给主机 CPU，数据跨板传输与软件筛选吃掉近三分之一帧时间，拖慢整机吞吐。</p></div>' +
    '</section><div class="energy-evidence">' +
    paper(26, '论文原图 11 · 板卡检测实验', 'original-evidence') +
    paper(27, '论文原表 5 · FPGA 与主机分段耗时', 'original-evidence') + '</div></div>';

  /* Page 14: Challenge 2 (2025 VTR 9 CAD & Timing Closure) — Tight Layout + Quick Presets + Live Routing Grid */
  const cad = byPage(14);
  cad.en = '2025 CHALLENGE · FPGA CAD & TIMING';
  cad.short = '挑战二 · EDA 与时序收敛（2025）';
  cad.subtitle = '拖动时钟周期并切换布线拥塞状态，直观观察布线绕行如何把时序裕量拖成违例。';
  cad.citation = '2025 年挑战案例：VTR 9（ACM TRETS 2025）布局布线可视化已离线内嵌；统一来源见第 20 页。';

  const logicDelay = 2.4;
  const routeDelays = {compact: 1.2, detour: 2.4};
  const maxPeriod = 6.5;

  function timingMarkup() {
    return '<div class="timing-interactive-grid"><div class="timing-controls-col">' +
      '<label class="timing-control"><span>目标周期</span><input type="range" min="3.5" max="' + maxPeriod +
      '" value="5" step="0.1" data-timing-period aria-label="时钟周期，纳秒"><output data-timing-period-value>5.0 ns</output></label>' +
      '<div class="timing-diagram"><div class="timing-track"><span class="logic-delay" style="width:' +
      logicDelay / maxPeriod * 100 + '%">逻辑 ' + logicDelay.toFixed(1) + '</span><span class="route-delay"></span>' +
      '<i class="timing-deadline" aria-hidden="true"></i></div>' +
      '<div class="timing-status"><span>建立裕量</span><output data-timing-slack></output><small class="fmax-pill" data-timing-fmax>PASS · 200 MHz</small></div></div>' +
      '<div class="timing-presets"><span class="preset-label">一键演示场景：</span>' +
      '<button type="button" data-timing-preset="5.0:compact">5.0 ns 稳过</button>' +
      '<button type="button" data-timing-preset="4.5:detour">4.5 ns 绕行违例</button>' +
      '<button type="button" data-timing-preset="3.8:compact">3.8 ns 临界提频</button></div></div>' +
      '<div class="mini-route-grid" data-route-viz="compact" aria-label="简化布线拥塞示意">' +
      '<svg viewBox="0 0 180 110" aria-hidden="true">' +
      '<g class="grid-luts">' +
      '<rect x="14" y="14" width="22" height="22" rx="3" class="lut-src"/><rect x="54" y="14" width="22" height="22" rx="3"/>' +
      '<rect x="94" y="14" width="22" height="22" rx="3"/><rect x="134" y="14" width="22" height="22" rx="3"/>' +
      '<rect x="14" y="46" width="22" height="22" rx="3"/><rect x="54" y="46" width="22" height="22" rx="3" class="lut-busy"/>' +
      '<rect x="94" y="46" width="22" height="22" rx="3" class="lut-busy"/><rect x="134" y="46" width="22" height="22" rx="3" class="lut-dst"/>' +
      '<rect x="14" y="78" width="22" height="22" rx="3"/><rect x="54" y="78" width="22" height="22" rx="3"/>' +
      '<rect x="94" y="78" width="22" height="22" rx="3"/><rect x="134" y="78" width="22" height="22" rx="3"/></g>' +
      '<path class="route-path compact-path" d="M36 25 H124 V57 H134"/>' +
      '<path class="route-path detour-path" d="M25 36 V103 H166 V57 H156"/>' +
      '</svg><span class="route-caption" data-route-caption>紧凑布线 · 1.2 ns</span></div></div>';
  }

  cad.body = '<div class="cad-vtr-layout"><div class="cad-left-col">' +
    '<div class="challenge-flow compact-flow">' +
    '<div class="flow-column"><span class="flow-en">01 / SYNTH</span><h3>综合映射</h3><p>资源推断与流水化</p></div>' +
    '<div class="flow-column"><span class="flow-en">02 / PLACE</span><h3>时序布局</h3><p>跨区域连接代价</p></div>' +
    '<div class="flow-column"><span class="flow-en">03 / ROUTE</span><h3>拥塞布线</h3><p>线长与延迟耦合</p></div>' +
    '<div class="flow-column"><span class="flow-en">04 / SIGN-OFF</span><h3>时序收敛</h3><p>建立/保持检查</p></div></div>' +
    panel('建立时序与拥塞 · 交互实验', 'timing', [['compact','紧凑布线'],['detour','绕行布线']], timingMarkup(), 'timing-lab') +
    '<p class="fine">示例假设（ns）：裕量 = 时钟周期 − 逻辑延迟 − 布线延迟。拖动滑块至 4.5 ns 切换绕行布线即可触发违例。</p></div>' +
    '<div class="cad-right-col">' +
    paper(40, 'VTR 9 / VPR · 开源布局布线与通道拥塞原图（点击放大）', 'original-evidence') +
    '</div></div>';

  /* Page 15: Challenge 3 (2026 China High-End & Supply Chain) — Linear Chip Lifecycle (01->02->03->04) */
  const supply = byPage(15);
  supply.en = '2026 CHALLENGE · SYSTEM-LEVEL BREAKTHROUGH';
  supply.title = '国产高端 FPGA 落地，卡在从画图到装机的四道关';
  supply.short = '挑战三 · 中国高端化（2026）';
  supply.subtitle = '5G 基站、医院 CT 和高铁控制都离不开高端芯片。对照复旦微电 2026 年半年报，四道关一环扣一环。';
  supply.citation = '2026 年挑战案例：复旦微电 2026 年半年报第 22–23 页风险因素原文已离线内嵌；统一来源见第 20 页。';
  supply.body = '<div class="supply-top-grid">' +
    '<section class="evidence-update domestic-update-card"><span>复旦微电 · 2026 年半年度报告（第 22–23 页 · 风险因素）</span>' +
    '<h2>一家龙头厂半年报里的两笔硬账</h2>' +
    '<p>上半年研发花了 5.89 亿元（占营收 26.45%）；为防外部断供、切换供应链，账上压了 25.36 亿元保供存货，产线适配周期也被拉长。</p></section>' +
    paper(42, '2026 半年报风险因素原文 · 点击放大', 'compact original-evidence') +
    '</div>' +
    '<div class="risk-chain interactive-chain" role="group" aria-label="点击查看各环节工程门槛">' +
    '<button type="button" class="risk-node active" data-p15-stage="design" aria-pressed="true"><span>01 · DESIGN</span><h3>画图纸：高速接口</h3><p>28G/56G 接口一秒切几百亿次，信号跑快了容易变糊出错</p></button>' +
    '<button type="button" class="risk-node" data-p15-stage="fab" aria-pressed="false"><span>02 · MANUFACTURING</span><h3>去流片：制造与封装</h3><p>外部限制迫使换产线，工艺封装适配慢，还得囤货防断供</p></button>' +
    '<button type="button" class="risk-node" data-p15-stage="eda" aria-pressed="false"><span>03 · SOFTWARE</span><h3>配软件：EDA 与 IP 库</h3><p>千万门芯片配国产编译软件，布通率和模块库要长年烧钱磨</p></button>' +
    '<button type="button" class="risk-node" data-p15-stage="app" aria-pressed="false"><span>04 · APPLICATION</span><h3>装设备：客户换芯难</h3><p>基站和医院设备换芯片要改代码、重做多年测试，客户不敢轻易换</p></button>' +
    '</div>' +
    '<div class="stage-gate-bar" id="p15-gate-bar"><span class="gate-badge" id="p15-gate-tag">第 1 关 · 设计</span>' +
    '<p id="p15-gate-text">高速接口每秒在 0 和 1 之间切换几百亿次，电路稍有干扰信号就会发糊（眼图张不开），传输直接出错。</p></div>';

  /* Page 16: Trend 1 (2026 Heterogeneous Platforms & NoC) — Interactive Multi-Engine + 4-Port NoC Crossbar */
  const adaptive = byPage(16);
  adaptive.en = '2026 OUTLOOK · ADAPTIVE COMPUTE PLATFORMS';
  adaptive.short = '展望一 · 异构与片上网络（2026）';
  adaptive.subtitle = '点击硅片模块、NoC 端口或右侧任务，实时观察标量核、AI 引擎与可编程逻辑如何协同分工。';
  const accelerator = {
    control: {name:'标量引擎（ARM PS）', task:'负责系统启动、任务调度、协议栈与异常处理', targets:['scalar'], nocPorts:['scalar','io'], ioTargets:['ddr','pcie'], nocMode:'控制面调度'},
    compute: {name:'智能引擎（AI Engine）', task:'承接密集向量/矩阵乘加，提供高密度算力阵列', targets:['adaptive-ai'], nocPorts:['adaptive-ai','io'], ioTargets:['ddr'], nocMode:'密集矩阵搬运'},
    stream: {name:'自适应引擎（PL + DSP）', task:'定制低时延数据通路、接口桥接与非标准算子', targets:['fabric'], nocPorts:['fabric','io'], ioTargets:['hsio'], nocMode:'定制流式通路'},
    all: {name:'全片异构协同（NoC 并发）', task:'三类引擎并行运转，硬核 NoC 独立承载跨区高带宽数据搬运', targets:['scalar','adaptive-ai','fabric'], nocPorts:['scalar','fabric','adaptive-ai','io'], ioTargets:['ddr','hsio','pcie'], nocMode:'全片高带宽并发'},
  };
  function engineMarkup(key) {
    const engine = accelerator[key];
    return '<div class="engine-result"><b>' + engine.name + '</b><span>' + engine.task + '</span></div>';
  }
  adaptive.citation = '2026 年趋势案例：AMD Versal Gen 2 与 Altera Agilex 27 中文报道截屏已离线内嵌；统一来源见第 20 页。';
  adaptive.body = adaptive.body
    .replace('<div class="engine"><h3>标量引擎', '<button type="button" class="engine" data-engine-target="scalar"><h3>标量引擎')
    .replace('<p>ARM 处理系统<br>系统控制与任务调度</p></div>', '<p>ARM 处理系统<br>系统控制与任务调度</p></button>')
    .replace('<div class="engine"><h3>自适应引擎', '<button type="button" class="engine" data-engine-target="fabric"><h3>自适应引擎')
    .replace('<p>可编程逻辑 / DSP / BRAM<br>接口适配与定制数据流</p></div>', '<p>可编程逻辑 / DSP / BRAM<br>接口适配与定制数据流</p></button>')
    .replace('<div class="engine wide"><div><h3>智能引擎</h3><p>VLIW / SIMD 阵列</p></div><div class="aie-array">', '<button type="button" class="engine wide" data-engine-target="adaptive-ai"><div><h3>智能引擎</h3><p>VLIW / SIMD 阵列</p></div><div class="aie-array">')
    .replace('</div></div><div class="noc-bus">', '</div></button><div class="noc-bus">')
    .replace('<div class="acap-chip-title">VERSAL / ADAPTIVE SOC · 架构示意</div>', '<div class="acap-head"><div class="acap-chip-title">VERSAL AI EDGE GEN 2 · 片上异构分工</div><span class="acap-hint">点击硅片模块、NoC 口或右侧切换</span></div>')
    .replace('<div class="noc-bus">HARD NETWORK-ON-CHIP</div>',
      '<div class="noc-bus live-noc"><div class="noc-head"><span>HARD NETWORK-ON-CHIP · 硬核片上网络</span><small id="p16-noc-mode">控制面调度</small></div>' +
      '<div class="noc-ports" id="p16-noc-ports">' +
      '<button type="button" data-noc-port="scalar" class="port-active">PS 标量口</button>' +
      '<button type="button" data-noc-port="fabric">PL 自适应口</button>' +
      '<button type="button" data-noc-port="adaptive-ai">AIE 阵列口</button>' +
      '<button type="button" data-noc-port="io" class="port-active">外存 / IO 口</button></div></div>')
    .replace('<div class="memory-row"><span>DDR / MEMORY</span><span>HIGH-SPEED I/O</span><span>PCIe</span></div>',
      '<div class="memory-row"><span data-io-target="ddr" class="io-active">DDR / MEMORY</span><span data-io-target="hsio">HIGH-SPEED I/O</span><span data-io-target="pcie" class="io-active">PCIe</span></div>')
    .replace('<button class="evidence-link" data-image="f6">未来演化技术全景 ↗</button>',
      panel('任务映射 · 交互演示', 'engine', [['control','系统控制'], ['compute','密集运算'], ['stream','流式处理'], ['all','全片协同']], engineMarkup('control'), 'engine-lab'))
    .replace(/<div class="trend-text stack">[\s\S]*?(?=<div class="lab-panel engine-lab")/,
      '<div class="trend-text stack"><div class="adaptive-intro"><h2>2026 · Versal AI Edge Gen 2</h2>' +
      '<p>处理系统、AI Engine 与可编程逻辑通过 NoC 协同。点击硅片模块或下方按钮点亮对应区域。</p></div>' +
      '<section class="evidence-update route-update has-side-shot"><div><span>Altera · 2026 年 10 月</span><h2>Agilex 27 · HyperFlow</h2>' +
      '<p>分布式片上数据网络，预计 2027 年下半年提供工程样片。</p></div>' +
      paper(32, 'Agilex 27 报道截屏', 'compact original-evidence') + '</section>');

  /* Page 17: Trend 2 (2025-2026 Chiplets & eFPGA) — Interactive UCIe Generation Speed Switcher */
  const packaging = byPage(17);
  packaging.en = '2025–2026 OUTLOOK · CHIPLETS & EFPGA';
  packaging.short = '展望二 · 芯粒与 eFPGA（2025–2026）';
  packaging.subtitle = '左边以 FPGA 为主角拆小向外“拼”专用芯粒（Chiplet + UCIe），右边以专用芯片为主角向里“嵌”迷你 FPGA（eFPGA）。';
  packaging.citation = '2025–2026 年趋势案例：UCIe 3.0 规范、AMD Versal RF 公告与 HeiChips 版图均已离线内嵌；链接见第 20 页。';
  packaging.body = '<div class="two-column"><div class="packaging-left"><div class="packaging ucie-interactive">' +
    '<div class="ucie-top-bar"><div class="pack-diagram-label">芯粒拼装 · 统一接口 UCIe<br><span class="muted" id="p17-ucie-sub">UCIe 1.1 · 首批商用落地（AMD 2026 Versal RF）</span></div>' +
    '<div class="mini-pills" role="group" aria-label="切换 UCIe 规范代际">' +
    '<button type="button" data-p17-ucie="1.1" aria-pressed="true">UCIe 1.1</button>' +
    '<button type="button" data-p17-ucie="2.0" aria-pressed="false">UCIe 2.0</button>' +
    '<button type="button" data-p17-ucie="3.0" aria-pressed="false">UCIe 3.0</button></div></div>' +
    '<div class="interposer chiplet-row ucie-speed-1" id="p17-chiplet-row"><span>Versal RF<br>可编程逻辑</span>' +
    '<div class="ucie-bridge"><b id="p17-ucie-rate">16–32 GT/s</b><div class="ucie-lanes"><i></i><i></i><i></i></div></div>' +
    '<span>同封装<br>专用芯粒</span></div>' +
    '<p class="pack-label" id="p17-ucie-note">统一芯片内部互连标准（同时规定触点规格与通信语言）：FPGA 可在同封装内直接拼装专用芯粒，省钱且好扩展。</p></div>' +
    '<div class="shot-strip two">' +
    paper(38, 'UCIe 3.0 官方规范截屏', 'compact original-evidence') +
    paper(31, 'AMD Versal RF UCIe 公告', 'compact original-evidence') +
    '</div></div>' +
    '<div class="energy-steps trend-efpga-col"><section><h3>2025 · 嵌入式可编程逻辑（eFPGA）</h3>' +
    '<p>在省电的固定专用芯片正中央嵌一小块迷你 FPGA（HeiChips 2025 实片含 288 LUT4 + 4 KB 存储），出厂后仍可局部改电路。</p></section>' +
    paper(39, 'HeiChips 2025 · FABulous eFPGA 实际流片版图（点击放大）', 'original-evidence') + '</div></div>';

  /* Page 18: Trend 3 (2025-2026 Open Tools & Multi-Node Cluster) — Playable VTR 9 Flow Runner + Bottleneck Matrix */
  const openTools = byPage(18);
  openTools.en = '2025–2026 OUTLOOK · OPEN EDA & CLUSTERS';
  openTools.short = '展望三 · 开放工具与集群（2025–2026）';
  openTools.subtitle = '点击运行 2025 VTR 9 开源编译流，并对照 2026 OmpSs@FPGA 多节点集群验证条件。';
  openTools.citation = '2025–2026 年趋势案例：VTR 9 与 OmpSs@FPGA 论文原图已离线内嵌；统一来源见第 20 页。';
  const future = {
    hetero: {route:'异构与 NoC（2026）', problem:'计算组织与片上数据搬运', validation:'用目标负载检查映射效率与互连拥塞。', page:16, scores:[92, 60, 55]},
    chiplet: {route:'芯粒与 eFPGA（2025–2026）', problem:'封装内集成与逻辑复用', validation:'检查跨芯粒带宽、功耗、封装和验证成本。', page:17, scores:[68, 95, 58]},
    open: {route:'开放 EDA（2025–2026）', problem:'工具与器件适配', validation:'核对目标器件、比特流支持范围及收敛结果。', page:14, scores:[54, 62, 94]},
  };

  function futureMarkup(key) {
    const route = future[key];
    return '<div class="future-result"><div><span>技术路线</span><strong>' + route.route +
      '</strong></div><div><span>对应瓶颈</span><strong>' + route.problem + '</strong></div>' +
      '<div class="future-gauges">' +
      '<div><small>片上搬运</small><div class="gtrack"><i style="width:' + route.scores[0] + '%"></i></div></div>' +
      '<div><small>封装集成</small><div class="gtrack"><i style="width:' + route.scores[1] + '%"></i></div></div>' +
      '<div><small>工具开放</small><div class="gtrack"><i style="width:' + route.scores[2] + '%"></i></div></div></div>' +
      '<div class="future-verification"><span>验证条件</span><p>' + route.validation +
      '</p><button class="evidence-link" data-page="' + route.page + '">回看第 ' + route.page + ' 页 ↗</button></div></div>';
  }

  openTools.body = '<div class="two-column tools-layout"><div class="stack">' +
    '<div class="vtr-runner-box"><div class="vtr-head"><h2>2025 · VTR 9 开源 CAD 流程</h2>' +
    '<button type="button" class="pulse-trigger small" data-run-vtr>▶ 模拟运行</button></div>' +
    '<div class="open-flow" id="vtr-flow-steps">' +
    '<span data-vtr-step="0" class="vtr-active">RTL</span><span data-vtr-step="1">Parmys 综合</span>' +
    '<span data-vtr-step="2">布局布线</span><span data-vtr-step="3">时序分析</span></div>' +
    '<p class="fine" id="vtr-step-note">支持硬核 NoC 与 3D FPGA 架构探索，点击“模拟运行”可逐步高亮四阶段。</p></div>' +
    panel('从瓶颈回到技术路线', 'future', [['hetero','异构'],['chiplet','芯粒'],['open','EDA']], futureMarkup('hetero'), 'future-lab') +
    '</div><section class="evidence-update tools-case has-shot">' +
    '<div><span>ACM TRETS · 2026</span><h2>OmpSs@FPGA · 多节点集群编程</h2>' +
    '<p>按任务依赖自动调度多卡并硬件直传（绿线 IMP 去掉橘线 OMPIF 全局干等），解大型方程组的 Cholesky 分解在 32 节点提速 1.85×。</p></div>' +
    paper(25, 'OmpSs@FPGA 原图 11(e) · 32 节点扩展性', 'compact original-evidence') + '</section></div>';

  /* Page 19: Conclusion — Bidirectional 5-Chapter Summary & Plain Verdict Highlighter */
  byPage(19).dark = false;
  byPage(19).title = '回到开篇：集成电路打底，FPGA 怎么发挥价值？';
  byPage(19).short = '五章回顾与结论';
  byPage(19).citation = '全篇离线截屏共 42 幅，完整参考文献与大陆可访问链接汇总于第 20 页。';
  byPage(19).subtitle = '把前面五章收成三句话：讲清它的代价、实测收益，以及破解瓶颈的演进方向。';
  byPage(19).body = '<div class="foundation-summary">' + [
    ['01 · 历程与机制（第 1–2 章）', '用面积和功耗，换出厂后改电路', '从单片集成到当代 LUT 与硬核，FPGA 靠配置位改逻辑与连线，灵活的代价是更高面积、时延和功耗。', 8, '回看代价实测', '对应 ① · 协议和算法还在变时，灵活才值得花这笔硬件开销'],
    ['02 · 产业与实测（第 3 章）', '只在低延迟并发场景里最值钱', '补齐 CPU 变慢、GPU 等攒批、ASIC 改不动的空档；2026 年网络推理 2.3 µs、32 节点集群提速 1.85×。', 12, '回看系统实测', '对应 ② · 流式并发跑出硬收益，能盖过额外硬件与开发成本'],
    ['03 · 挑战与演进（第 4–5 章）', '靠异构、芯粒与开放工具解瓶颈', '面对访存功耗、布线收敛与高端替代门槛，行业正借片上 NoC、Chiplet/UCIe 和开源工具降成本与门槛。', 16, '回看演进方向', '对应 ③ · 从单颗可编程逻辑，走向异构拼装与开放工具协同'],
  ].map(([layer, claim, detail, page, label, proof], i) =>
    '<div class="summary-layer' + (i === 0 ? ' pillar-active' : '') + '" data-p19-pillar="' + i + '" style="--step:' + i + '">' +
    '<span>' + layer + '</span><h2>' + claim + '</h2><p>' + detail + '</p>' +
    '<div class="pillar-proof">' + proof + '</div>' +
    '<button class="evidence-link" data-page="' + page + '">' + label + ' ↗</button></div>'
  ).join('') + '</div>' +
  '<div class="foundation-verdict" id="p19-verdict"><span class="verdict-tag">一句话总结</span>' +
  '<div class="verdict-clauses" role="group" aria-label="点击条件联动对应结论支柱">' +
  '<span>集成电路打底；FPGA </span><button type="button" class="verdict-pill" data-p19-cond="0" aria-pressed="true">① 拿开销换灵活</button>' +
  '<span>，</span><button type="button" class="verdict-pill" data-p19-cond="1" aria-pressed="false">② 专攻低延迟并行</button>' +
  '<span>，正靠</span><button type="button" class="verdict-pill" data-p19-cond="2" aria-pressed="false">③ 异构、芯粒与开放工具</button>' +
  '<span>拓宽边界。</span></div></div>';

  /* Page 20: Unified Reference & Mainland-Accessible Link Hub */
  const bibliography = byPage(20);
  bibliography.en = 'UNIFIED SOURCES & MAINLAND-ACCESSIBLE LINKS';
  bibliography.title = '参考文献与统一来源汇总';
  bibliography.short = '统一来源与大陆可访问链接';
  bibliography.subtitle = '正文均已离线内嵌关键内容截屏（42 幅）；以下统一列出中国大陆可访问链接与离线原文入口。';
  bibliography.citation = '共收录 52 条文献与披露来源、42 幅离线截屏图证；点击右下按钮可按关键词检索全部条目。';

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
      ['S5-08', 'Hennessy & Patterson (CACM 2019)'],
      ['S3-04', 'Caulfield 等 (MICRO 2016) 云加速平面'],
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
    '<div class="unified-footer-bar"><p>全篇 <b>42 幅</b>离线截屏已直接嵌入对应正文页，国内教室断网零 VPN 即可完整演示。</p>' +
    '<div class="unified-actions"><button type="button" class="primary-button" data-action="library">检索全部 52 条文献与 42 幅图证 ↗</button></div></div></div>';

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
    const fmax = Math.round(1000 / value);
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
    const fmaxEl = document.querySelector('[data-timing-fmax]');
    if (fmaxEl) fmaxEl.textContent = (slack >= 0 ? 'PASS · ' : '违例 · ') + fmax + ' MHz';
    const routeViz = document.querySelector('[data-route-viz]');
    if (routeViz) routeViz.dataset.routeViz = state.timing;
    const routeCap = document.querySelector('[data-route-caption]');
    if (routeCap) routeCap.textContent = state.timing === 'compact' ? '紧凑布线 · 1.2 ns' : '拥塞绕行 · 2.4 ns';
  }

  function select(name, value) {
    if (!options[name]?.includes(value)) return;
    state[name] = value;
    choiceButtons().filter(button => button.dataset.lab === name).forEach(button =>
      button.setAttribute('aria-pressed', String(button.dataset.choice === value)));
    const readout = document.querySelector('[data-readout="' + name + '"]');
    if (views[name]) readout.innerHTML = views[name](value);
    if (name === 'scenario') p11StageIdx = 1;
    if (name === 'timing') readTiming();
    if (name === 'engine') {
      const cfg = accelerator[value];
      const targets = cfg.targets || [];
      const ports = cfg.nocPorts || [];
      const ios = cfg.ioTargets || [];
      document.querySelectorAll('[data-engine-target]').forEach(block =>
        block.classList.toggle('engine-active', targets.includes(block.dataset.engineTarget)));
      document.querySelectorAll('[data-noc-port]').forEach(port =>
        port.classList.toggle('port-active', ports.includes(port.dataset.nocPort)));
      document.querySelectorAll('[data-io-target]').forEach(io =>
        io.classList.toggle('io-active', ios.includes(io.dataset.ioTarget)));
      const acap = document.querySelector('[data-slide="16"] .acap-system');
      if (acap) acap.dataset.engineMode = value;
      const noc = document.querySelector('.noc-bus');
      if (noc) noc.classList.toggle('noc-all', value === 'all');
      const nocMode = document.getElementById('p16-noc-mode');
      if (nocMode) nocMode.textContent = cfg.nocMode || '';
    }
    if (name === 'benchmark') {
      for (const summary of document.querySelectorAll('[data-benchmark-summary]')) {
        summary.classList.toggle('metric-current', summary.dataset.benchmarkSummary === value);
      }
    }
  }

  /* Interactive handlers for Page 1 cover + Chapter 3-5 & Conclusion micro-labs */
  const p01Layers = {
    lut: { badge: 'LUT 逻辑阵列', sub: '同一硅片阵列可在出厂后重配为不同硬件电路', readout: '点击硅片任意单元（LUT / DSP / BRAM / IO）查看其硬件职责' },
    dsp: { badge: 'DSP · BRAM 硬核', sub: '专用乘加阵列与双口块存储卸载密集算术与片上缓存', readout: '已高亮 BRAM 列与 DSP 列，可协同减少通用逻辑与外存开销' },
    cfgA: { badge: '配置 A · 报文解析', sub: '同一器件加载配置 A：搭建 I/O → LUT/BRAM → 解析转发流水线', readout: '配置 A（报文解析流水线）已映射：线速解析字段并查表转发' },
    cfgB: { badge: '配置 B · 视觉卷积', sub: '同一器件重新加载配置 B：重构为 2D 卷积脉动阵 + 片上特征缓存', readout: '配置 B（2D 视觉卷积）已映射：DSP 阵列并发乘加，BRAM 乒乓缓存' },
  };
  const p01TileHelp = {
    lut: 'LUT 可配置逻辑块：通过配置存储位实现任意组合逻辑与寄存器流水线。',
    dsp: 'DSP 硬核列（27×18 乘加）：专为滤波、矩阵运算等密集算术定制。',
    bram: 'BRAM 块存储列：片上双口高速缓存，减少反复访问片外 DRAM 的能耗。',
    io: 'I/O 环引脚：负责高速 SerDes、传感器视频流及内存控制器物理接口。',
  };
  let p01CurrentLayer = 'lut';
  let p11StageIdx = 1;
  const p11Phases = ['输入', 'FPGA 硬件处理', '系统输出'];
  const p16Map = { scalar: 'control', 'adaptive-ai': 'compute', fabric: 'stream', io: 'all' };
  const p10Roles = {
    cloud: {
      title: '① 云规模硬件加速平面',
      tag: 'MICRO 2016 · 40 Gbps',
      vsLabel: '较 CPU/GPU 优势',
      trait: '可定制并行流水线 + 片上硬核，数据流免过操作系统直通',
      vs: '省去 CPU 逐条指令调度；免去 GPU 攒批延迟；支持 ASIC 难以实现的现场升级',
      desc: '串联在网卡与机架交换机之间（Bump-in-the-Wire），数据进 CPU 前即完成排序、推理与压缩卸载。',
      img: 15,
      label: 'MICRO 2016 原图 1 · 云端可编程硬件加速平面（点击放大）',
    },
    infra: {
      title: '② 服务器与交换控制底座',
      tag: 'AMD SU200P · 2026.07 量产',
      vsLabel: '较 CPU/ASIC 优势',
      trait: '高达 572 路可编程 I/O + 确定性硬件时序 + 出厂后安全升级',
      vs: '接口比 CPU/单片机更全且零调度抖动；免去小批量 ASIC 流片成本，可原地更新抗量子 PQC',
      desc: '统一接管服务器主板管理（BMC）、交换机控制与 PCIe Gen4×8 互联，支持至 2045 年后。',
      img: 36,
      label: 'AMD SU200P 官方中文简介截屏（点击放大）',
    },
    agile: {
      title: '③ 新协议与芯片敏捷验证',
      tag: '新思科技 HAPS-200 · 2026',
      vsLabel: '较仿真/流片优势',
      trait: '用 LUT 与可编程互连原样复现任意待测数字电路',
      vs: '比 CPU 软件仿真快数个量级，可启动真实 OS/AI 软件；比直接流片试错省数千万与半年周期',
      desc: '芯片流片前在可运行 FPGA 原型上提前联调软件栈与 Multi-Die 接口，及早拦截硬件缺陷。',
      img: 37,
      label: '新思科技 2026 HAPS-200 官方中文公告截屏（点击放大）',
    },
  };
  const p12Ompss = {
    '8':  { imp: 54, omp: 42, iv: '1.28×', ov: '1.00×', sync: '8 节点 · 同步开销低', note: '8 节点规模下通信开销尚小，IMP 相对 OMPIF 提速约 <b>1.28×</b>，两种方式均接近线性扩展。' },
    '16': { imp: 72, omp: 46, iv: '1.56×', ov: '1.00×', sync: '16 节点 · 同步开销显现', note: '16 节点下全局同步点开始拖慢 OMPIF，IMP 按依赖传输优势扩大至约 <b>1.56×</b>。' },
    '32': { imp: 92, omp: 50, iv: '1.85×', ov: '1.00×', sync: '32 节点 · 全局同步成瓶颈', note: '32 节点下 IMP 去除全局同步点，相对 OMPIF 提速 <b>1.85×</b>，并行效率 <b>82%</b>（图 11(e)）。' },
  };
  const p13Scopes = {
    chip: {
      head: 'FPGA 卷积 24.617 ms', fpgaW: 100, hostW: 0,
      fpgaLbl: 'FPGA 片上卷积 · 24.617 ms', hostLbl: '',
      a: '24.617 ms', ad: 'FPGA 片上卷积耗时（200 MHz）',
      b: '8.536 W', bd: 'Vivado 估算单芯片功耗（不含外存）',
      note: 'FPGA 擅长规整并行卷积，但片上资源不擅长复杂分支筛选，且单芯片估算不含板卡外存与主机功耗。',
    },
    e2e: {
      head: '36.686 ms (27.2 FPS)', fpgaW: 67.1, hostW: 32.9,
      fpgaLbl: 'FPGA 卷积 · 67.1%', hostLbl: '主机 NMS · 32.9%',
      a: '32.9%', ad: '主机 NMS 后处理占比（12.069 ms）',
      b: '27.2 FPS', bd: '端到端速率（受主机协同拖累）',
      note: '复杂后处理被迫外包给主机 CPU，数据跨板传输与软件筛选吃掉近三分之一帧时间，拖慢整机吞吐。',
    },
    full: {
      head: '片外 DDR 搬运与整机能耗', fpgaW: 45, hostW: 55,
      fpgaLbl: 'FPGA 单芯片估算 8.536 W', hostLbl: '片外 DDR + 主机与板卡开销',
      a: '片外访存墙', ad: '片上缓存有限，大权重反复读写 DDR',
      b: '整机功耗墙', bd: '主机 + 板卡 + DDR 叠算远超 8.536 W',
      note: '片外数据搬运能耗远高于计算本身；工程落地须按主机、板卡与外存整机实测功耗评估能效。',
    },
  };
  const p15Stages = {
    design: { tag: '第 1 关 · 设计', text: '高速接口每秒在 0 和 1 之间切换几百亿次，电路稍有干扰信号就会发糊（眼图张不开），传输直接出错。' },
    fab: { tag: '第 2 关 · 制造与封装', text: '先进工艺和 HBM 封装受外部限制影响，换一次代工产线就得重新磨合良率；复旦微电半年报里 25.36 亿元存货，很大一部分就是为了防断供。' },
    eda: { tag: '第 3 关 · 配套软件', text: '硬件造出来还要靠软件把电路写进去。硬件设计和千万门级 EDA 两头都在烧钱，复旦微电上半年研发就花掉 5.89 亿元，占了营收四分之一强。' },
    app: { tag: '第 4 关 · 装机落地', text: '通信和医疗设备一用就是十年，换一颗底层 FPGA 得重写大批代码、重跑整机认证；但芯片不进真实设备长跑，又很难把隐性毛病磨掉。' },
  };
  const p17Ucie = {
    '1.1': { cls: 'ucie-speed-1', rate: '16–32 GT/s', sub: 'UCIe 1.1 · 首批商用落地（AMD 2026 Versal RF）', note: '统一芯片内部互连标准（同时规定触点规格与通信语言）：FPGA 可在同封装内直接拼装专用芯粒，省钱且好扩展。' },
    '2.0': { cls: 'ucie-speed-2', rate: '32 GT/s · 3D', sub: 'UCIe 2.0 · 从平面拼接迈向 3D 立体堆叠', note: '支持 2.5D/3D 立体堆叠与全周期可测试框架，把多颗小芯片塞得更密、连线更短更省电。' },
    '3.0': { cls: 'ucie-speed-3', rate: '48 / 64 GT/s', sub: 'UCIe 3.0（2025.08）· 单通道带宽翻倍至 64 GT/s', note: '2025 年新规范将速率推到 48/64 GT/s（较 2.0 翻倍），让分开造的小芯片跑起来更接近一整颗大芯片。' },
  };
  const vtrStepDescs = [
    '阶段 1/4 · 读入 Verilog / SystemVerilog RTL 设计与自定义架构 XML。',
    '阶段 2/4 · Parmys 逻辑综合与工艺映射，生成 LUT/DSP/BRAM 网表。',
    '阶段 3/4 · 时序与拥塞驱动布局布线（支持硬核 NoC 与 3D 堆叠架构）。',
    '阶段 4/4 · 静态时序分析（STA），输出 Fmax、关键路径与布线通道宽度。',
  ];
  let vtrTimer = null;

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
    function setP01Layer(key) {
      const layer = p01Layers[key];
      if (!layer) return;
      p01CurrentLayer = key;
      document.querySelectorAll('[data-p01-layer]').forEach(b =>
        b.setAttribute('aria-pressed', String(b.dataset.p01Layer === key)));
      const toggleBtn = document.querySelector('[data-p01-toggle-cfg]');
      const cfgTag = document.getElementById('p01-cfg-card-tag');
      if (toggleBtn) toggleBtn.setAttribute('aria-pressed', String(key === 'cfgA' || key === 'cfgB'));
      if (cfgTag) {
        cfgTag.textContent = key === 'cfgA' ? '当前：配置 A · 点击切至配置 B'
          : key === 'cfgB' ? '当前：配置 B · 点击切至配置 A' : '点击体验配置 A / B 切换';
      }
      const shell = document.getElementById('p01-die-shell');
      const sub = document.getElementById('p01-layer-sub');
      const badge = document.getElementById('p01-die-badge');
      const readoutEl = document.getElementById('p01-tile-readout');
      if (shell) shell.dataset.activeLayer = key;
      if (sub) sub.textContent = layer.sub;
      if (badge) badge.textContent = layer.badge;
      if (readoutEl) readoutEl.textContent = layer.readout;
      document.querySelectorAll('[data-p01-tile].tile-selected').forEach(t => t.classList.remove('tile-selected'));
    }

    function setP11Stage(idx) {
      const scene = scenarios[state.scenario];
      if (!scene) return;
      p11StageIdx = ((idx % 3) + 3) % 3;
      document.querySelectorAll('[data-p11-stage]').forEach((s, k) => s.classList.toggle('is-core', k === p11StageIdx));
      document.querySelectorAll('[data-step-seg]').forEach((seg, k) => seg.classList.toggle('is-active', k === p11StageIdx));
      const tag = document.getElementById('p11-stage-tag');
      const text = document.getElementById('p11-stage-text');
      if (tag) tag.textContent = '拆解 ' + (p11StageIdx + 1) + '/3 · ' + p11Phases[p11StageIdx];
      if (text) text.textContent = scene.stageDetails[p11StageIdx];
    }

    function setP19Pillar(idx) {
      const targetIdx = String(idx);
      document.querySelectorAll('[data-p19-pillar]').forEach(card =>
        card.classList.toggle('pillar-active', card.dataset.p19Pillar === targetIdx));
      document.querySelectorAll('[data-p19-cond]').forEach(pill =>
        pill.setAttribute('aria-pressed', String(pill.dataset.p19Cond === targetIdx)));
    }

    document.addEventListener('click', event => {
      const pillarCard = event.target.closest('[data-p19-pillar]');
      if (pillarCard && !event.target.closest('.evidence-link')) {
        setP19Pillar(pillarCard.dataset.p19Pillar);
        return;
      }
      const engCard = event.target.closest('[data-engine-target]');
      if (engCard && !event.target.closest('[data-lab]')) {
        const mapped = p16Map[engCard.dataset.engineTarget];
        if (mapped) {
          select('engine', mapped);
          publish();
        }
        return;
      }
      const button = event.target.closest('button');
      if (!button) return;
      if (button.dataset.nocPort) {
        const mapped = p16Map[button.dataset.nocPort];
        if (mapped) {
          select('engine', mapped);
          publish();
        }
        return;
      }
      if (button.dataset.p19Cond !== undefined) {
        setP19Pillar(button.dataset.p19Cond);
        return;
      }
      if (button.dataset.p01Tile) {
        document.querySelectorAll('[data-p01-tile].tile-selected').forEach(t => t.classList.remove('tile-selected'));
        button.classList.add('tile-selected');
        const readoutEl = document.getElementById('p01-tile-readout');
        if (readoutEl) readoutEl.textContent = (button.dataset.p01Pos || '') + ' ' + (p01TileHelp[button.dataset.p01Tile] || '');
        return;
      }
      if (button.dataset.p01ToggleCfg) {
        setP01Layer(p01CurrentLayer === 'cfgA' ? 'cfgB' : 'cfgA');
        return;
      }
      if (button.dataset.p01Layer) {
        setP01Layer(button.dataset.p01Layer);
        return;
      }
      if (button.dataset.lab) {
        select(button.dataset.lab, button.dataset.choice);
        publish();
        return;
      }
      if (button.dataset.p10Role) {
        const role = p10Roles[button.dataset.p10Role];
        if (!role) return;
        document.querySelectorAll('[data-p10-role]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
        const t = document.getElementById('p10-role-title');
        const tag = document.getElementById('p10-role-tag');
        const vsLbl = document.getElementById('p10-role-vs-label');
        const tr = document.getElementById('p10-role-trait');
        const vs = document.getElementById('p10-role-vs');
        const d = document.getElementById('p10-role-desc');
        const shot = document.getElementById('p10-role-shot');
        if (t) t.textContent = role.title;
        if (tag) tag.textContent = role.tag;
        if (vsLbl) vsLbl.textContent = role.vsLabel;
        if (tr) tr.textContent = role.trait;
        if (vs) vs.textContent = role.vs;
        if (d) d.textContent = role.desc;
        if (shot) shot.innerHTML = paper(role.img, role.label, 'compact original-evidence');
        return;
      }
      if (button.dataset.p11Stage !== undefined) {
        setP11Stage(Number(button.dataset.p11Stage));
        return;
      }
      if (button.dataset.p11Next) {
        setP11Stage(p11StageIdx + 1);
        return;
      }
      if (button.dataset.fenixPath) {
        const mode = button.dataset.fenixPath;
        document.querySelectorAll('[data-fenix-path]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
        const viz = document.getElementById('fenix-path-viz');
        const note = document.getElementById('fenix-sim-note');
        const leftShot = document.getElementById('fenix-left-shot');
        if (viz) {
          viz.classList.toggle('is-fast', mode === 'fast');
          viz.classList.toggle('is-infer', mode === 'infer');
          viz.classList.toggle('is-vscpu', mode === 'vscpu');
        }
        if (leftShot) {
          leftShot.innerHTML = mode === 'vscpu'
            ? paper(24, '论文原图 11 · FENIX (2.3 µs) vs CPU 控制面 (1246.4 µs)', 'original-evidence')
            : paper(22, '论文原图 2 · FENIX 原型架构', 'original-evidence');
        }
        if (note) {
          note.innerHTML = mode === 'fast'
            ? '常规流量不经 FPGA，由 Tofino 2 交换芯片按硬件线速直接转发，保持零额外抖动。'
            : mode === 'vscpu'
              ? 'Fig. 11 对数坐标实测（左图可放大）：FENIX FPGA 推理 <b>2.3 µs</b> vs CPU 控制面 FlowLens <b>1246.4 µs</b>（降 <b>542×</b>）。'
              : '可疑流特征分流至 ZU19EG FPGA 推理仅需 <b>2.3 µs</b>，较 CPU 控制面（1246.4 µs）降低约 <b>542 倍</b>。';
        }
        return;
      }
      if (button.dataset.ompssNodes) {
        const info = p12Ompss[button.dataset.ompssNodes];
        if (!info) return;
        document.querySelectorAll('[data-ompss-nodes]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
        const bi = document.getElementById('ompss-bar-imp');
        const bo = document.getElementById('ompss-bar-omp');
        const vi = document.getElementById('ompss-val-imp');
        const vo = document.getElementById('ompss-val-omp');
        const sync = document.getElementById('ompss-sync-badge');
        const nt = document.getElementById('ompss-sim-note');
        if (bi) bi.style.width = info.imp + '%';
        if (bo) bo.style.width = info.omp + '%';
        if (vi) vi.textContent = info.iv;
        if (vo) vo.textContent = info.ov;
        if (sync) sync.textContent = info.sync;
        if (nt) nt.innerHTML = info.note;
        return;
      }
      if (button.dataset.p13Scope) {
        const sc = p13Scopes[button.dataset.p13Scope];
        if (!sc) return;
        document.querySelectorAll('[data-p13-scope]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
        const bar = document.getElementById('p13-seg-bar');
        if (bar) {
          const segFpga = bar.querySelector('.seg-fpga');
          const segHost = bar.querySelector('.seg-host');
          segFpga.style.width = sc.fpgaW + '%';
          segFpga.textContent = sc.fpgaLbl || '';
          segHost.style.width = sc.hostW + '%';
          segHost.textContent = sc.hostLbl || '';
          segHost.style.display = sc.hostW ? '' : 'none';
        }
        document.getElementById('p13-headline').textContent = sc.head;
        document.getElementById('p13-kpi-a').textContent = sc.a;
        document.getElementById('p13-kpi-ad').textContent = sc.ad;
        document.getElementById('p13-kpi-b').textContent = sc.b;
        document.getElementById('p13-kpi-bd').textContent = sc.bd;
        document.getElementById('p13-note').textContent = sc.note;
        return;
      }
      if (button.dataset.timingPreset) {
        const [per, route] = button.dataset.timingPreset.split(':');
        state.period = Number(per);
        select('timing', route);
        publish();
        return;
      }
      if (button.dataset.p15Stage) {
        const st = p15Stages[button.dataset.p15Stage];
        if (!st) return;
        document.querySelectorAll('[data-p15-stage]').forEach(b => {
          const active = b === button;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        document.getElementById('p15-gate-tag').textContent = st.tag;
        document.getElementById('p15-gate-text').textContent = st.text;
        return;
      }
      if (button.dataset.p17Ucie) {
        const u = p17Ucie[button.dataset.p17Ucie];
        if (!u) return;
        document.querySelectorAll('[data-p17-ucie]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
        const row = document.getElementById('p17-chiplet-row');
        if (row) {
          row.classList.remove('ucie-speed-1', 'ucie-speed-2', 'ucie-speed-3');
          row.classList.add(u.cls);
        }
        document.getElementById('p17-ucie-rate').textContent = u.rate;
        document.getElementById('p17-ucie-sub').textContent = u.sub;
        document.getElementById('p17-ucie-note').textContent = u.note;
        return;
      }
      if ('runVtr' in button.dataset) {
        clearInterval(vtrTimer);
        let idx = 0;
        const steps = [...document.querySelectorAll('[data-vtr-step]')];
        const note = document.getElementById('vtr-step-note');
        const stepTo = i => {
          steps.forEach((el, k) => el.classList.toggle('vtr-active', k === i));
          if (note) note.textContent = vtrStepDescs[i];
        };
        stepTo(0);
        vtrTimer = setInterval(() => {
          idx++;
          if (idx >= steps.length) { clearInterval(vtrTimer); return; }
          stepTo(idx);
        }, 700);
      }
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
