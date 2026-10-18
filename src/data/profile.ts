export const researchInterests = [
  { title: '传输层协议', description: 'QUIC、TCP 的协议设计、性能优化与实现。' },
  { title: 'CDN 架构', description: '边缘网络、负载均衡与大规模部署。' },
  { title: '视频传输', description: '视频点播与直播场景中的传输优化。' },
  { title: '边缘云模型部署与推理优化', description: '边缘云场景下的模型部署与推理性能优化。' },
];

export const workExperience = [
  { period: '2025.12 — 至今', organization: '腾讯 TEG', role: '传输层协议栈工程师（青云计划）' },
  { period: '2023.03 — 2025.11', organization: '腾讯 TEG', role: '网络基础架构研究实习生' },
  { period: '2022.03 — 2023.02', organization: '鹏城实验室', role: '访问学生' },
];

export const education = [
  { period: '2021 — 至今', organization: '清华大学', role: '计算机科学与技术 · 工学博士' },
  { period: '2017 — 2021', organization: '东北大学', role: '软件工程 · 工学学士' },
];

export const projects = [
  {
    name: 'GLM-5.3-Flash SGLang 推理优化',
    description: '面向 RTX PRO 5000 的 GLM-5.3-Flash FP8 推理优化实验，基于 SGLang 调整注意力内核，并减少 KDA Prefill 中重复的 GPU 与 CPU 同步，附基准测试与数值检查记录。',
    tags: ['SGLang', 'FP8', 'Triton', 'TileLang'],
    link: 'https://github.com/Thuwzq/sglang/tree/glm5.3-flash-fp8-pro5000',
  },
  {
    name: 'TQUIC',
    description: '高性能、轻量级、跨平台的 QUIC 协议库，支持多路径与连接迁移等特性。基于腾讯开源项目进行定制化开发与优化。',
    tags: ['Rust', 'C', 'QUIC'],
    link: 'https://github.com/Tencent/tquic',
  },
  {
    name: 'FFmpeg with TQUIC',
    description: '将 TQUIC 集成到 FFmpeg，使其能够通过 QUIC 进行流媒体传输，支持低延迟拉流与推流。',
    tags: ['C', 'FFmpeg', 'QUIC'],
    link: 'https://github.com/Thuwzq/FFmpeg_with_tquic',
  },
  {
    name: 'iOS Player with FFmpeg',
    description: '基于 FFmpeg 的 iOS 视频播放器，支持通过 QUIC 拉取视频流。',
    tags: ['Swift', 'FFmpeg', 'iOS'],
    link: 'https://github.com/Thuwzq/ios_player_with_ffmpeg',
  },
];

export const publications = [
  {
    title: 'EMVOD: Elastic Multi-Path QUIC Scheduling for CDN Video-on-Demand Service',
    authors: 'Ziqi Wei, Qing Li, Tianyun Zhao, Cheng Luo, Changkui Ouyang, Xiaofei Yu, Dayi Zhao, Yong Jiang',
    year: 2026,
    venue: 'EuroSys 2026',
    type: '会议',
    link: 'https://dl.acm.org/doi/10.1145/3767295.3803585',
  },
  {
    title: 'QDSR: Accelerating Layer-7 Load Balancing by Direct Server Return with QUIC',
    authors: 'Ziqi Wei, Zhiqiang Wang, Qing Li, Yuan Yang, Cheng Luo, Fuyu Wang, Yong Jiang, Sijie Yang, Zhenhui Yuan',
    year: 2024,
    venue: 'USENIX ATC 2024',
    type: '会议',
    link: 'https://www.usenix.org/conference/atc24/presentation/wei',
  },
  {
    title: 'DiffTREAT: Differentiated Traffic Scheduling Based on RNN in Data Centers',
    authors: 'Ziqi Wei, Qing Li, Keke Zhu, Jianer Zhou, Longhao Zou, Yong Jiang, Xi Xiao',
    year: 2022,
    venue: 'IEEE Transactions on Cloud Computing',
    type: '期刊',
    link: 'https://ieeexplore.ieee.org/abstract/document/9895430',
  },
];
