export const profile = {
  name: '魏子淇',
  englishName: 'Ziqi Wei',
  school: '清华大学',
  degree: '计算机科学与技术博士研究生',
  employer: '腾讯 TEG',
  position: '传输层协议栈工程师',
  bio: '我主要研究 QUIC 与 TCP 协议优化、CDN 架构和视频传输。近期也在探索边缘云上的模型部署与推理优化。',
  email: 'weiziqi9945@gmail.com',
  github: 'https://github.com/Thuwzq',
};

export const researchInterests = [
  { icon: 'protocol', title: '传输层协议', description: 'QUIC 与 TCP 的设计、实现和优化。' },
  { icon: 'network', title: 'CDN 架构', description: '边缘网络的负载均衡与大规模部署。' },
  { icon: 'video', title: '视频传输', description: '视频点播与直播场景中的传输优化。' },
  { icon: 'chip', title: '边缘云模型部署与推理优化', description: '边缘 GPU 上的模型部署与算子调优。' },
] as const;

export const workExperience = [
  { period: '2025.12 — 至今', organization: profile.employer, role: profile.position + '（青云计划）' },
  { period: '2023.03 — 2025.11', organization: '腾讯 TEG', role: '网络基础架构研究实习生' },
  { period: '2022.03 — 2023.02', organization: '鹏城实验室', role: '访问学生' },
];

export const education = [
  { period: '2021 — 至今', organization: profile.school, role: '计算机科学与技术 · 工学博士' },
  { period: '2017 — 2021', organization: '东北大学', role: '软件工程 · 工学学士' },
];

interface Project {
  name: string;
  description: string;
  tags: string[];
  link: string;
  privateRepo?: boolean;
}

const sglang: Project = {
  name: 'GLM-5.3-Flash SGLang 推理优化',
  description: '针对 RTX PRO 5000 调整 TileLang 注意力内核，让 34 个 KDA 层共享预填充阶段的有效 token 数，减少 CPU 与 GPU 的重复同步。',
  tags: ['SGLang', 'FP8', 'Triton', 'TileLang'],
  link: 'https://github.com/Thuwzq/sglang/tree/glm5.3-flash-fp8-pro5000',
};

export const projects: Project[] = [
  sglang,
  {
    name: 'TQUIC',
    description: '基于腾讯开源的跨平台 QUIC 协议库进行定制与优化，支持多路径传输和连接迁移。',
    tags: ['Rust', 'C', 'QUIC'],
    link: 'https://github.com/Tencent/tquic',
  },
  {
    name: 'FFmpeg with TQUIC',
    description: '将 TQUIC 集成到 FFmpeg，通过 QUIC 实现低延迟推流与拉流。',
    tags: ['C', 'FFmpeg', 'QUIC'],
    link: 'https://github.com/Thuwzq/FFmpeg_with_tquic',
  },
  {
    name: 'iOS Player with FFmpeg',
    privateRepo: true,
    description: '基于 FFmpeg 的 iOS 视频播放器，支持通过 QUIC 拉取视频流。',
    tags: ['Swift', 'FFmpeg', 'iOS'],
    link: 'https://github.com/Thuwzq/ios_player_with_ffmpeg',
  },
];

const emvod = {
  title: 'EMVOD: Elastic Multi-Path QUIC Scheduling for CDN Video-on-Demand Service',
  authors: 'Ziqi Wei, Qing Li, Tianyun Zhao, Cheng Luo, Changkui Ouyang, Xiaofei Yu, Dayi Zhao, Yong Jiang',
  year: 2026,
  venue: 'EuroSys',
  type: '会议',
  link: 'https://dl.acm.org/doi/10.1145/3767295.3803585',
};

export const publications = [
  emvod,
  {
    title: 'QDSR: Accelerating Layer-7 Load Balancing by Direct Server Return with QUIC',
    authors: 'Ziqi Wei, Zhiqiang Wang, Qing Li, Yuan Yang, Cheng Luo, Fuyu Wang, Yong Jiang, Sijie Yang, Zhenhui Yuan',
    year: 2024,
    venue: 'USENIX ATC',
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

export const featuredWorks = [
  {
    illustration: 'inference',
    title: 'SGLang 推理优化',
    summary: '优化 GLM-5.3-Flash 的 FP8 推理，减少长文本预填充时的同步开销。',
    link: sglang.link,
    label: 'GitHub',
  },
  {
    illustration: 'multipath',
    title: 'EMVOD',
    venue: `${emvod.venue} ${emvod.year}`,
    summary: '为 CDN 视频点播设计弹性调度策略，在多条 QUIC 路径间动态分配视频流量。',
    link: emvod.link,
    label: '论文原文',
  },
];
