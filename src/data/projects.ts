export interface VideoItem {
  title: string;
  titleZh?: string;
  bvid: string;
}

export interface AppProject {
  id: string;
  name: string;
  nameZh?: string;
  tagline: string;
  taglineZh?: string;
  description: string;
  descriptionZh?: string;
  githubUrl: string;
  tag: string;
  accentColor: string;
  videos: VideoItem[];
}

export const projects: AppProject[] = [
  {
    id: "immersive-attractor",
    name: "Immersive Attractor",
    nameZh: "沉浸吸引子",
    tagline: "Mathematical Beauty in Spatial Computing",
    taglineZh: "空间计算中的数学之美",
    description:
      "Built on Apple's LowLevelMesh API, this app renders attractors, Möbius transformations, Hopf fibrations, hyperbolic helicoids, and fractal flowers directly in your spatial environment. Color rendering is intentionally minimal — the geometry speaks for itself.",
    descriptionZh:
      "基于 Apple LowLevelMesh API 构建，在空间环境中直接渲染吸引子、莫比乌斯变换、Hopf 纤维化、双曲螺旋面与分形花朵。颜色渲染刻意保持简洁——几何本身就是语言。",
    githubUrl: "https://github.com/ShapeShading/immersive-attractor",
    tag: "LowLevelMesh",
    accentColor: "#7c6cf5",
    videos: [
      {
        title: "Möbius Transformation",
        titleZh: "莫比乌斯变换",
        bvid: "BV1o5jtzeEmB",
      },
      {
        title: "Möbius Transformation II",
        titleZh: "莫比乌斯变换 II",
        bvid: "BV1fi9HYKEh1",
      },
      { title: "VR Sparkler", titleZh: "VR 仙女棒", bvid: "BV1XHVDz7EAh" },
      { title: "Fractal Flower", titleZh: "分形花朵", bvid: "BV1P1ZwYPEcm" },
      {
        title: "Hyperbolic Helicoid",
        titleZh: "双曲螺旋面",
        bvid: "BV1oxANe3ESK",
      },
      {
        title: "Möbius Artificial Flower",
        titleZh: "莫比乌斯假花",
        bvid: "BV1mJRTYyEHD",
      },
      { title: "Hopf Fibration", titleZh: "Hopf 纤维化", bvid: "BV1inXUYMEW6" },
      {
        title: "Hopf Fibration II",
        titleZh: "Hopf 纤维化 II",
        bvid: "BV15FP7erEok",
      },
      {
        title: "VR Lorenz Attractor",
        titleZh: "VR 洛伦兹吸引子",
        bvid: "BV1mi4Se1E8s",
      },
    ],
  },
  {
    id: "compositor-demo",
    name: "Compositor Demo",
    nameZh: "合成器演示",
    tagline: "Custom Rendering with Fragment Shaders",
    taglineZh: "通过片元着色器定制渲染",
    description:
      "A compositor-based rendering pipeline that exposes fragment shader control for rich color and material effects. From typhoon-eye patterns to collision particles and bifurcation diagrams, this project pushes the limits of what's renderable in visionOS.",
    descriptionZh:
      "基于 Compositor 的渲染管线，开放片元着色器控制，实现丰富的颜色与材质效果。从台风眼花纹到碰撞粒子、分岔图，本项目探索 visionOS 渲染能力的极限。",
    githubUrl: "https://github.com/ShapeShading/CompositorDemo",
    tag: "Compositor",
    accentColor: "#c084fc",
    videos: [
      {
        title: "Typhoon Eye Pattern",
        titleZh: "台风眼花纹",
        bvid: "BV1uusGzAEX2",
      },
      { title: "Floral Ring", titleZh: "花环", bvid: "BV1sepQzhEU2" },
      { title: "Marbles", titleZh: "弹珠", bvid: "BV1iap8zpEUq" },
      {
        title: "Collision Particles",
        titleZh: "碰撞粒子",
        bvid: "BV1hz32zaEDx",
      },
      {
        title: "Collision Particles II",
        titleZh: "碰撞粒子 II",
        bvid: "BV1bX3DzuEvd",
      },
      { title: "Bifurcation Diagram", titleZh: "分岔图", bvid: "BV1Gx3Qz2Ezg" },
      { title: "VR Architecture", titleZh: "VR 楼", bvid: "BV1MFV3zFEF6" },
    ],
  },
  {
    id: "vr-dive",
    name: "VR Dive",
    nameZh: "VR 潜行",
    tagline: "Games & Shaders via Vibe Coding",
    taglineZh: "Vibe Coding 带来的游戏与着色器",
    description:
      "The most experimental project in the series — born from vibe coding sessions. Includes ShaderToy-inspired ray marching visuals, classic games reimagined in VR, and interactive particle experiments. Pure spatial play.",
    descriptionZh:
      "系列中最具实验性的项目，诞生于 Vibe Coding 创作过程。包含受 ShaderToy 启发的光线行进视觉效果、VR 重制经典游戏以及互动粒子实验。纯粹的空间玩乐。",
    githubUrl: "https://github.com/ShapeShading/vr-dive",
    tag: "RayMarching",
    accentColor: "#38bdf8",
    videos: [
      {
        title: "VR RayMarching: more demos",
        titleZh: "VR 光线行进更多精美图案",
        bvid: "BV1htGH62EiV",
      },
      {
        title: "Ray Marching Visuals",
        titleZh: "光线行进精美图案",
        bvid: "BV1KdReBLEpj",
      },
      { title: "VR Snake", titleZh: "VR 贪食蛇", bvid: "BV1BA9wBqEmY" },
      { title: "VR Tetris", titleZh: "VR 俄罗斯方块", bvid: "BV1wY2RBGEyC" },
      { title: "VR Pongwar", titleZh: "VR Pongwar", bvid: "BV1MpUvBNE8k" },
      {
        title: "VR Attractor Dots",
        titleZh: "VR 吸引子点阵",
        bvid: "BV1F2UNBTEMm",
      },
    ],
  },
];
