export interface VideoItem {
  title: string;
  bvid: string;
}

export interface AppProject {
  id: string;
  name: string;
  tagline: string;
  description: string;
  githubUrl: string;
  tag: string;
  accentColor: string;
  videos: VideoItem[];
}

export const projects: AppProject[] = [
  {
    id: "immersive-attractor",
    name: "Immersive Attractor",
    tagline: "Mathematical Beauty in Spatial Computing",
    description:
      "Built on Apple's LowLevelMesh API, this app renders attractors, Möbius transformations, Hopf fibrations, hyperbolic helicoids, and fractal flowers directly in your spatial environment. Color rendering is intentionally minimal — the geometry speaks for itself.",
    githubUrl: "https://github.com/ShapeShading/immersive-attractor",
    tag: "LowLevelMesh",
    accentColor: "#7c6cf5",
    videos: [
      { title: "Möbius Transformation", bvid: "BV1o5jtzeEmB" },
      { title: "Möbius Transformation II", bvid: "BV1fi9HYKEh1" },
      { title: "VR Sparkler", bvid: "BV1XHVDz7EAh" },
      { title: "Fractal Flower", bvid: "BV1P1ZwYPEcm" },
      { title: "Hyperbolic Helicoid", bvid: "BV1oxANe3ESK" },
      { title: "Möbius Artificial Flower", bvid: "BV1mJRTYyEHD" },
      { title: "Hopf Fibration", bvid: "BV1inXUYMEW6" },
      { title: "Hopf Fibration II", bvid: "BV15FP7erEok" },
      { title: "VR Lorenz Attractor", bvid: "BV1mi4Se1E8s" },
    ],
  },
  {
    id: "compositor-demo",
    name: "Compositor Demo",
    tagline: "Custom Rendering with Fragment Shaders",
    description:
      "A compositor-based rendering pipeline that exposes fragment shader control for rich color and material effects. From typhoon-eye patterns to collision particles and bifurcation diagrams, this project pushes the limits of what's renderable in visionOS.",
    githubUrl: "https://github.com/ShapeShading/CompositorDemo",
    tag: "Compositor",
    accentColor: "#c084fc",
    videos: [
      { title: "Typhoon Eye Pattern", bvid: "BV1uusGzAEX2" },
      { title: "Floral Ring", bvid: "BV1sepQzhEU2" },
      { title: "Marbles", bvid: "BV1iap8zpEUq" },
      { title: "Collision Particles", bvid: "BV1hz32zaEDx" },
      { title: "Collision Particles II", bvid: "BV1bX3DzuEvd" },
      { title: "Bifurcation Diagram", bvid: "BV1Gx3Qz2Ezg" },
      { title: "VR Architecture", bvid: "BV1MFV3zFEF6" },
    ],
  },
  {
    id: "vr-dive",
    name: "VR Dive",
    tagline: "Games & Shaders via Vibe Coding",
    description:
      "The most experimental project in the series — born from vibe coding sessions. Includes ShaderToy-inspired ray marching visuals, classic games reimagined in VR, and interactive particle experiments. Pure spatial play.",
    githubUrl: "https://github.com/ShapeShading/vr-dive",
    tag: "RayMarching",
    accentColor: "#38bdf8",
    videos: [
      { title: "Ray Marching Visuals", bvid: "BV1KdReBLEpj" },
      { title: "VR Snake", bvid: "BV1BA9wBqEmY" },
      { title: "VR Tetris", bvid: "BV1wY2RBGEyC" },
      { title: "VR Pongwar", bvid: "BV1MpUvBNE8k" },
      { title: "VR Attractor Dots", bvid: "BV1F2UNBTEMm" },
    ],
  },
];
