export const ui = {
  en: {
    // Nav
    github: "GitHub",
    // Hero
    badge: "Open Source · visionOS · Apple Vision Pro",
    heroSub: "Immersive spatial experiences for Apple Vision Pro",
    heroDesc:
      "Three open-source visionOS applications exploring the intersection of mathematics and spatial computing — attractors, Möbius transformations, ray marching, and interactive games. Not on the App Store. Available as source code for sideloading.",
    controllerTip: (
      <>
        Connect a{" "}
        <strong className="text-sky-300 font-medium">
          PS5 DualSense controller
        </strong>{" "}
        via Bluetooth to control camera movement inside the apps.
      </>
    ),
    statsApps: "Apps",
    statsDemos: "Demos",
    statsMath: "Math",
    explore: "Explore",
    // Project section
    viewSource: "View Source on GitHub",
    // Footer
    footerDesc:
      "Open-source visionOS experiments. Not affiliated with Apple Inc. All apps are provided as source code for personal sideloading only.",
    footerRights: "Open source under MIT License.",
    // Lang toggle
    switchLang: "中文",
  },
  zh: {
    badge: "开源 · visionOS · Apple Vision Pro",
    heroSub: "Apple Vision Pro 沉浸式空间体验",
    heroDesc:
      "三款开源 visionOS 应用，探索数学之美与空间计算的交汇——吸引子、莫比乌斯变换、光线行进与互动小游戏。目前未上架 App Store，提供源码自行安装。",
    controllerTip: (
      <>
        通过蓝牙连接{" "}
        <strong className="text-sky-300 font-medium">PS5 DualSense 手柄</strong>
        ，可在应用内控制摄像机移动。
      </>
    ),
    statsApps: "应用",
    statsDemos: "演示",
    statsMath: "数学",
    explore: "探索",
    viewSource: "在 GitHub 查看源码",
    footerDesc:
      "开源 visionOS 实验项目，与 Apple Inc. 无关。所有应用仅提供源码供个人自行安装。",
    footerRights: "基于 MIT 协议开源。",
    github: "GitHub",
    switchLang: "English",
  },
} as const;

export type UIKey = keyof (typeof ui)["en"];
