"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : { default: obj };
}
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all) __defProp(target, name, { get: all[name], enumerable: true });
};

// src/templates/templateRegistrationManifest.ts
var TEMPLATE_REGISTRATION_MANIFEST = [
  { registryId: "Basic", compositionExportKey: "basic" },
  {
    registryId: "Brickwork",
    compositionExportKey: "brickwork",
    legacyCompositionExportKeys: ["brickWork"],
  },
  { registryId: "Classic", compositionExportKey: "classic" },
  { registryId: "CNSW", compositionExportKey: "cnsw" },
  {
    registryId: "CNSWPrivate",
    compositionExportKey: "cnswprivate",
    legacyCompositionExportKeys: ["cnswPrivate"],
  },
  { registryId: "Sixers", compositionExportKey: "sixers" },
  { registryId: "Thunder", compositionExportKey: "thunder" },
  {
    registryId: "TwoColumnClassic",
    compositionExportKey: "twocolumnclassic",
    legacyCompositionExportKeys: ["classicTwoColumn", "classicTwoColumns"],
  },
  {
    registryId: "Mudgeeraba",
    compositionExportKey: "mudgeeraba",
    previewPublishChunk: { distFileStem: "mudgeeraba" },
  },
  {
    registryId: "BroadcastPro",
    compositionExportKey: "broadcastpro",
    legacyCompositionExportKeys: ["broadcastPro"],
  },
  {
    registryId: "BroadcastProRounded",
    compositionExportKey: "broadcastprorounded",
    legacyCompositionExportKeys: ["broadcastProRounded"],
  },
  {
    registryId: "Scoreline",
    compositionExportKey: "scoreline",
    previewPublishChunk: { distFileStem: "scoreline" },
  },
  {
    registryId: "NightSession",
    compositionExportKey: "nightsession",
    legacyCompositionExportKeys: ["nightSession"],
    previewPublishChunk: { distFileStem: "night-session" },
  },
];
var TEMPLATE_IDS = TEMPLATE_REGISTRATION_MANIFEST.map((entry) => entry.registryId);
function isTemplateId(id) {
  return TEMPLATE_IDS.includes(id);
}

// src/components/backgrounds/variants/Generated/catalogue/catalogue.ts
var unresolvedCmsVisibility = {
  status: "unresolved",
  note: "CMS visibility inventory pending",
};
var noReadabilityPolicy = {
  status: "resolved",
  policy: "none",
};
var animatedOperatorControls = [
  {
    key: "animation.type",
    label: "Animated preset",
    type: "preset",
  },
];
var patternPalette = {
  status: "resolved",
  mode: "active-palette",
  roles: ["background.contrast", "background.gradient.primary"],
};
var particleLinePalette = {
  status: "resolved",
  mode: "active-palette",
  roles: ["background.gradient.primaryRadial", "text.onContainer.light"],
};
var gridNoisePalette = {
  status: "resolved",
  mode: "active-palette",
  roles: ["background.main", "background.accent"],
};
var particleNoisePalette = {
  status: "resolved",
  mode: "active-palette",
  roles: ["container.gradientPrimaryToSecondaryVertical", "container.main"],
};
var spokesPalette = {
  status: "resolved",
  mode: "active-palette",
  roles: ["background.gradient", "templateVariation.gradient"],
};
var lightLeakPalette = gridNoisePalette;
var lightLeakReadability = {
  status: "resolved",
  policy: "vignette",
};
var effectsSolidAuthorControls = [
  {
    key: "animation.type",
    label: "Animated preset",
    type: "enum",
    enumValues: [
      "light-leak",
      "broadcast-halftone",
      "topographic-flow",
      "signal-grid",
      "reactive-path",
    ],
    source: "templateVariation",
    affectsRendering: true,
  },
];
var motionAssetAuthorControls = [
  {
    key: "animation.type",
    label: "Animated preset",
    type: "enum",
    enumValues: ["motion-motif"],
    source: "templateVariation",
    affectsRendering: true,
  },
];
var htmlInCanvasAuthorControls = [
  {
    key: "animation.type",
    label: "Animated preset",
    type: "enum",
    enumValues: ["html-orbit-rings", "html-scoreboard-grid", "html-neon-beams"],
    source: "templateVariation",
    affectsRendering: true,
  },
];
var threeSceneAuthorControls = [
  {
    key: "animation.type",
    label: "Animated preset",
    type: "enum",
    enumValues: ["webgpu-metal-wave"],
    source: "templateVariation",
    affectsRendering: true,
  },
];
var patternAuthorControls = [
  {
    key: "animation.type",
    label: "Animated preset",
    type: "enum",
    enumValues: ["dot-field"],
    source: "templateVariation",
    affectsRendering: true,
  },
  {
    key: "animation.scale",
    label: "Scale",
    type: "number",
    source: "templateVariation",
    affectsRendering: true,
  },
  {
    key: "animation.rotation",
    label: "Rotation",
    type: "number",
    source: "templateVariation",
    affectsRendering: true,
  },
  {
    key: "animation.motion",
    label: "Animation",
    type: "enum",
    enumValues: ["none", "panUp", "panDown", "panLeft", "panRight", "rotate", "pulse"],
    source: "templateVariation",
    affectsRendering: true,
  },
  {
    key: "animation.duration",
    label: "Animation duration",
    type: "number",
    source: "templateVariation",
    affectsRendering: true,
  },
  {
    key: "animation.speed",
    label: "Animation speed",
    type: "number",
    source: "templateVariation",
    affectsRendering: true,
  },
  {
    key: "animation.opacity",
    label: "Opacity",
    type: "number",
    source: "templateVariation",
    affectsRendering: false,
  },
];
var particleAuthorControls = [
  {
    key: "animation.type",
    label: "Animated preset",
    type: "enum",
    enumValues: ["streak-lines"],
    source: "templateVariation",
    affectsRendering: true,
  },
  {
    key: "animation.particleCount",
    label: "Particle count",
    type: "number",
    source: "templateVariation",
    affectsRendering: true,
  },
  {
    key: "animation.speed",
    label: "Speed",
    type: "number",
    source: "templateVariation",
    affectsRendering: true,
  },
  {
    key: "animation.direction",
    label: "Direction",
    type: "enum",
    enumValues: ["up", "down", "left", "right", "random"],
    source: "templateVariation",
    affectsRendering: true,
  },
  {
    key: "animation.animation",
    label: "Animation",
    type: "enum",
    enumValues: ["fade", "scale", "slide", "none"],
    source: "templateVariation",
    affectsRendering: false,
  },
];
var noiseAuthorControls = [
  {
    key: "animation.type",
    label: "Animated preset",
    type: "enum",
    enumValues: ["floating-particles", "pulsing-circles", "digital-rain", "spokes-field"],
    source: "templateVariation",
    affectsRendering: true,
  },
];
var makePatternPreset = (identity, patternType, legacyIngressIds, animationDefaults = {}) => ({
  ...identity,
  rendererAdapter: "pattern-tiled",
  defaultConfiguration: {
    useBackground: "Animated",
    animation: {
      type: identity.id,
      scale: 1,
      rotation: 0,
      ...animationDefaults,
    },
  },
  operatorVisibility: unresolvedCmsVisibility,
  readabilityPolicy: noReadabilityPolicy,
  paletteBehavior: patternPalette,
  operatorControls: animatedOperatorControls,
  authorControls: patternAuthorControls,
  legacyIngressIds,
});
var makeParticlePreset = (identity, particleType, paletteBehavior, legacyIngressIds) => ({
  ...identity,
  rendererAdapter: "particle-field",
  defaultConfiguration: {
    useBackground: "Animated",
    animation: {
      type: identity.id,
      particleCount: 300,
      speed: 1,
      direction: "random",
    },
  },
  operatorVisibility: unresolvedCmsVisibility,
  readabilityPolicy: noReadabilityPolicy,
  paletteBehavior,
  operatorControls: animatedOperatorControls,
  authorControls: particleAuthorControls,
  legacyIngressIds,
});
var makeNoisePreset = (options) => {
  const {
    noiseType,
    useBackground,
    rendererAdapter,
    paletteBehavior,
    legacyIngressIds,
    ...identity
  } = options;
  void noiseType;
  void useBackground;
  return {
    ...identity,
    rendererAdapter,
    defaultConfiguration: {
      useBackground: "Animated",
      animation: { type: identity.id },
    },
    operatorVisibility: unresolvedCmsVisibility,
    readabilityPolicy: noReadabilityPolicy,
    paletteBehavior,
    operatorControls: animatedOperatorControls,
    authorControls: noiseAuthorControls,
    legacyIngressIds,
  };
};
var makeEffectsSolidPreset = (identity, paletteBehavior, readabilityPolicy, legacyIngressIds) => ({
  ...identity,
  rendererAdapter: "effects-solid",
  defaultConfiguration: {
    useBackground: "Animated",
    animation: { type: identity.id },
  },
  operatorVisibility: unresolvedCmsVisibility,
  readabilityPolicy,
  paletteBehavior,
  operatorControls: animatedOperatorControls,
  authorControls: effectsSolidAuthorControls,
  legacyIngressIds,
});
var makeMotionAssetPreset = (identity, paletteBehavior, readabilityPolicy, legacyIngressIds) => ({
  ...identity,
  rendererAdapter: "motion-asset",
  defaultConfiguration: {
    useBackground: "Animated",
    animation: { type: identity.id },
  },
  operatorVisibility: unresolvedCmsVisibility,
  readabilityPolicy,
  paletteBehavior,
  operatorControls: animatedOperatorControls,
  authorControls: motionAssetAuthorControls,
  legacyIngressIds,
});
var makeHtmlInCanvasPreset = (identity, paletteBehavior, readabilityPolicy, legacyIngressIds) => ({
  ...identity,
  rendererAdapter: "html-in-canvas",
  defaultConfiguration: {
    useBackground: "Animated",
    animation: { type: identity.id },
  },
  operatorVisibility: unresolvedCmsVisibility,
  readabilityPolicy,
  paletteBehavior,
  operatorControls: animatedOperatorControls,
  authorControls: htmlInCanvasAuthorControls,
  legacyIngressIds,
});
var makeThreeScenePreset = (identity, paletteBehavior, readabilityPolicy, legacyIngressIds) => ({
  ...identity,
  rendererAdapter: "three-scene",
  defaultConfiguration: {
    useBackground: "Animated",
    animation: { type: identity.id },
  },
  operatorVisibility: unresolvedCmsVisibility,
  readabilityPolicy,
  paletteBehavior,
  operatorControls: animatedOperatorControls,
  authorControls: threeSceneAuthorControls,
  legacyIngressIds,
});
var defineGeneratedCatalogue = (catalogue) => catalogue;
var generatedCatalogue = defineGeneratedCatalogue([
  makePatternPreset(
    {
      id: "dot-field",
      displayName: "Soft Dots",
      description: "A gentle dotted pattern in your club colours.",
      inventoryKey: "INV-PAT-dots",
      discovery: {
        motionClass: "ambient",
        tags: ["dots", "tile", "pattern"],
        relatedPresetIds: ["pulsing-circles"],
      },
    },
    "dots",
    ["ingress-pattern-dots", "ingress-pattern-missing-type"],
    { motion: "panLeft", duration: 600, speed: 1 },
  ),
  makeParticlePreset(
    {
      id: "streak-lines",
      displayName: "Speed Lines",
      description: "Dynamic streaks that suggest motion and energy.",
      inventoryKey: "INV-PAR-lines",
      discovery: {
        motionClass: "energetic",
        tags: ["lines", "particles", "streaks"],
        relatedPresetIds: ["digital-rain"],
      },
    },
    "lines",
    particleLinePalette,
    ["ingress-particle-lines", "ingress-particle-missing-type"],
  ),
  makeNoisePreset({
    id: "floating-particles",
    displayName: "Drifting Lights",
    description: "Soft lights floating slowly across the background.",
    inventoryKey: "INV-NOI-floatingParticles",
    noiseType: "floatingParticles",
    useBackground: "Graphics",
    rendererAdapter: "particle-noise",
    paletteBehavior: particleNoisePalette,
    legacyIngressIds: [
      "ingress-graphics-floatingParticles",
      "ingress-noise-floatingParticles",
      "ingress-graphics-default",
      "ingress-noise-default",
      "ingress-graphics-missing-type",
      "ingress-noise-missing-type",
    ],
    discovery: {
      motionClass: "ambient",
      tags: ["particles", "floating", "circles"],
      relatedPresetIds: ["dot-field", "pulsing-circles"],
    },
  }),
  makeNoisePreset({
    id: "pulsing-circles",
    displayName: "Breathing Circles",
    description: "Soft circles that gently expand and fade.",
    inventoryKey: "INV-NOI-pulsingCircles",
    noiseType: "pulsingCircles",
    useBackground: "Noise",
    rendererAdapter: "grid-noise",
    paletteBehavior: gridNoisePalette,
    legacyIngressIds: ["ingress-graphics-pulsingCircles", "ingress-noise-pulsingCircles"],
    discovery: {
      motionClass: "ambient",
      tags: ["circles", "pulse", "grid"],
      relatedPresetIds: ["dot-field"],
    },
  }),
  makeNoisePreset({
    id: "digital-rain",
    displayName: "Falling Lines",
    description: "Vertical lines cascading down the screen.",
    inventoryKey: "INV-NOI-digitalRain",
    noiseType: "digitalRain",
    useBackground: "Noise",
    rendererAdapter: "particle-noise",
    paletteBehavior: particleNoisePalette,
    legacyIngressIds: ["ingress-graphics-digitalRain", "ingress-noise-digitalRain"],
    discovery: { motionClass: "energetic", tags: ["digital", "rain", "lines"] },
  }),
  makeNoisePreset({
    id: "spokes-field",
    displayName: "Sunburst",
    description: "Radiating spokes over a smooth colour gradient.",
    inventoryKey: "INV-NOI-spokes",
    noiseType: "spokes",
    useBackground: "Graphics",
    rendererAdapter: "svg-spokes",
    paletteBehavior: spokesPalette,
    legacyIngressIds: ["ingress-graphics-spokes", "ingress-noise-spokes"],
    discovery: {
      motionClass: "intro-sequence",
      tags: ["spokes", "radial", "svg"],
    },
  }),
  makeEffectsSolidPreset(
    {
      id: "light-leak",
      displayName: "Cinematic Glow",
      description: "Warm colour washes moving across the frame.",
      inventoryKey: "INV-EFF-lightLeak",
      discovery: {
        motionClass: "ambient",
        tags: ["light-leak", "gradient", "cinematic"],
      },
    },
    lightLeakPalette,
    lightLeakReadability,
    ["ingress-animated-light-leak"],
  ),
  makeEffectsSolidPreset(
    {
      id: "broadcast-halftone",
      displayName: "Halftone Blend",
      description: "Classic print-style dots blended with your club colours.",
      inventoryKey: "INV-EFF-broadcastHalftone",
      discovery: {
        motionClass: "ambient",
        tags: ["halftone", "gradient", "broadcast"],
      },
    },
    lightLeakPalette,
    lightLeakReadability,
    ["ingress-animated-broadcast-halftone"],
  ),
  makeEffectsSolidPreset(
    {
      id: "topographic-flow",
      displayName: "Flowing Contours",
      description: "Slow-moving colour bands like rolling terrain.",
      inventoryKey: "INV-EFF-topographicFlow",
      discovery: {
        motionClass: "ambient",
        tags: ["topographic", "contours", "liquid"],
      },
    },
    lightLeakPalette,
    lightLeakReadability,
    ["ingress-animated-topographic-flow"],
  ),
  makeEffectsSolidPreset(
    {
      id: "signal-grid",
      displayName: "Live Grid",
      description: "A perspective grid with a broadcast studio feel.",
      inventoryKey: "INV-EFF-signalGrid",
      discovery: {
        motionClass: "ambient",
        tags: ["grid", "scanlines", "perspective"],
      },
    },
    lightLeakPalette,
    lightLeakReadability,
    ["ingress-animated-signal-grid"],
  ),
  makeEffectsSolidPreset(
    {
      id: "reactive-path",
      displayName: "Route Pulse",
      description: "Travelling energy marks along curved paths.",
      inventoryKey: "INV-EFF-reactivePath",
      discovery: {
        motionClass: "energetic",
        tags: ["paths", "orbits", "routes"],
      },
    },
    lightLeakPalette,
    lightLeakReadability,
    ["ingress-animated-reactive-path"],
  ),
  makeMotionAssetPreset(
    {
      id: "motion-motif",
      displayName: "Club Motif",
      description: "A looping animated emblem in your club colours.",
      inventoryKey: "INV-MOT-motionMotif",
      discovery: {
        motionClass: "ambient",
        tags: ["lottie", "motif", "motion-asset"],
      },
    },
    lightLeakPalette,
    lightLeakReadability,
    ["ingress-animated-motion-motif"],
  ),
  makeHtmlInCanvasPreset(
    {
      id: "html-orbit-rings",
      displayName: "Orbit Rings",
      description: "Concentric rings with a soft glowing finish.",
      inventoryKey: "INV-HIC-htmlOrbitRings",
      discovery: {
        motionClass: "ambient",
        tags: ["html-in-canvas", "orbits", "rings"],
      },
    },
    lightLeakPalette,
    lightLeakReadability,
    ["ingress-animated-html-orbit-rings"],
  ),
  makeHtmlInCanvasPreset(
    {
      id: "html-scoreboard-grid",
      displayName: "Stadium Grid",
      description: "A scoreboard-style grid with broadcast glow.",
      inventoryKey: "INV-HIC-htmlScoreboardGrid",
      discovery: {
        motionClass: "ambient",
        tags: ["html-in-canvas", "grid", "scoreboard"],
      },
    },
    lightLeakPalette,
    lightLeakReadability,
    ["ingress-animated-html-scoreboard-grid"],
  ),
  makeHtmlInCanvasPreset(
    {
      id: "html-neon-beams",
      displayName: "Neon Sweep",
      description: "Diagonal neon light sweeps across the background.",
      inventoryKey: "INV-HIC-htmlNeonBeams",
      discovery: {
        motionClass: "energetic",
        tags: ["html-in-canvas", "neon", "beams"],
      },
    },
    lightLeakPalette,
    lightLeakReadability,
    ["ingress-animated-html-neon-beams"],
  ),
  makeThreeScenePreset(
    {
      id: "webgpu-metal-wave",
      displayName: "Liquid Metal",
      description: "Shimmering metallic waves in your club colours.",
      inventoryKey: "INV-3SC-webgpuMetalWave",
      discovery: {
        motionClass: "ambient",
        tags: ["three-scene", "webgpu", "metal", "tsl"],
      },
    },
    lightLeakPalette,
    lightLeakReadability,
    ["ingress-animated-webgpu-metal-wave"],
  ),
]);
var isGeneratedPresetId = (value) => generatedCatalogue.some((entry) => entry.id === value);
var toRendererAdapterPair = (entry) => [entry.id, entry.rendererAdapter];
var rendererAdapterRegistry = new Map(generatedCatalogue.map(toRendererAdapterPair));
var isOperatorSelectable = (entry) =>
  entry.operatorVisibility.status === "resolved-visible" &&
  entry.readabilityPolicy.status === "resolved" &&
  entry.paletteBehavior.status === "resolved";
var operatorPresets = generatedCatalogue.filter(isOperatorSelectable);
var findGeneratedPresetByLegacyIngressId = (legacyIngressId) =>
  generatedCatalogue.find((entry) => entry.legacyIngressIds.includes(legacyIngressId));

// src/components/backgrounds/variants/Generated/catalogue/ingress.ts
var patternIngress = [["dots", "dot-field"]];
var particleIngress = [["lines", "streak-lines"]];
var noiseIngress = [
  ["default", "floating-particles"],
  ["floatingParticles", "floating-particles"],
  ["pulsingCircles", "pulsing-circles"],
  ["digitalRain", "digital-rain"],
  ["spokes", "spokes-field"],
];
var getPresetIdForIngress = (ingressId) => {
  const preset = findGeneratedPresetByLegacyIngressId(ingressId);
  if (!preset) {
    throw new Error(`Catalogue ingress invariant failed: ${ingressId}`);
  }
  return preset.id;
};
var patternRows = [
  ...patternIngress.map(([type]) => {
    const id = `ingress-pattern-${type}`;
    return {
      id,
      match: { useBackground: "Pattern", pattern: { type } },
      matchKind: "exact",
      outcome: "generated",
      presetId: getPresetIdForIngress(id),
    };
  }),
  {
    id: "ingress-pattern-missing-type",
    match: { useBackground: "Pattern", pattern: {} },
    matchKind: "missing-type",
    outcome: "generated",
    presetId: getPresetIdForIngress("ingress-pattern-missing-type"),
    note: "Pattern object present with an omitted, undefined, or null type",
  },
];
var particleRows = [
  ...particleIngress.map(([type]) => {
    const id = `ingress-particle-${type}`;
    return {
      id,
      match: { useBackground: "Particle", particle: { type } },
      matchKind: "exact",
      outcome: "generated",
      presetId: getPresetIdForIngress(id),
    };
  }),
  {
    id: "ingress-particle-missing-type",
    match: { useBackground: "Particle", particle: {} },
    matchKind: "missing-type",
    outcome: "generated",
    presetId: getPresetIdForIngress("ingress-particle-missing-type"),
    note: "Particle object present with an omitted, undefined, or null type",
  },
];
var noiseRows = [
  ...noiseIngress.flatMap(([type]) =>
    ["Graphics", "Noise"].map((useBackground) => {
      const family = useBackground.toLowerCase();
      const id = `ingress-${family}-${type}`;
      return {
        id,
        match: { useBackground, noise: { type } },
        matchKind: "exact",
        outcome: "generated",
        presetId: getPresetIdForIngress(id),
      };
    }),
  ),
  ...["Graphics", "Noise"].map((useBackground) => {
    const family = useBackground.toLowerCase();
    const id = `ingress-${family}-missing-type`;
    return {
      id,
      match: { useBackground, noise: {} },
      matchKind: "missing-type",
      outcome: "generated",
      presetId: getPresetIdForIngress(id),
      note: "Noise object present with an omitted, undefined, or null type",
    };
  }),
];
var animatedCatalogueRows = generatedCatalogue.flatMap((entry) =>
  entry.legacyIngressIds
    .filter((ingressId) => ingressId.startsWith("ingress-animated-"))
    .map((ingressId) => {
      const match = {
        useBackground: "Animated",
        animation: { type: entry.id },
      };
      return {
        id: ingressId,
        match,
        matchKind: "exact",
        outcome: "generated",
        presetId: entry.id,
      };
    }),
);
var generatedLegacyIngress = [
  ...patternRows,
  ...particleRows,
  ...noiseRows,
  ...animatedCatalogueRows,
];
var passthroughBackgrounds = ["Solid", "Gradient", "Image", "Video", "Texture", "Luminance"];
var passthroughLegacyIngress = passthroughBackgrounds.map((useBackground) => ({
  id: `ingress-passthrough-${useBackground.toLowerCase()}`,
  match: { useBackground },
  matchKind: "exact",
  outcome: "passthrough",
}));
var unsupportedLegacyIngress = [
  {
    id: "ingress-unsupported-pattern-missing-family",
    match: { useBackground: "Pattern" },
    matchKind: "missing-family",
    outcome: "unsupported",
    note: "pattern object is absent",
  },
  {
    id: "ingress-unsupported-pattern-unknown-type",
    match: { useBackground: "Pattern", pattern: { type: "*" } },
    matchKind: "unknown-type",
    outcome: "unsupported",
    note: "pattern.type is nonempty and not recognized",
  },
  {
    id: "ingress-unsupported-particle-missing-family",
    match: { useBackground: "Particle" },
    matchKind: "missing-family",
    outcome: "unsupported",
    note: "particle object is absent",
  },
  {
    id: "ingress-unsupported-particle-unknown-type",
    match: { useBackground: "Particle", particle: { type: "*" } },
    matchKind: "unknown-type",
    outcome: "unsupported",
    note: "particle.type is nonempty and not recognized",
  },
  {
    id: "ingress-unsupported-graphics-missing-noise",
    match: { useBackground: "Graphics" },
    matchKind: "missing-family",
    outcome: "unsupported",
    note: "noise object is absent",
  },
  {
    id: "ingress-unsupported-noise-missing-noise",
    match: { useBackground: "Noise" },
    matchKind: "missing-family",
    outcome: "unsupported",
    note: "noise object is absent",
  },
  {
    id: "ingress-unsupported-graphics-unknown-noise-type",
    match: { useBackground: "Graphics", noise: { type: "*" } },
    matchKind: "unknown-type",
    outcome: "unsupported",
    note: "noise.type is nonempty and not recognized",
  },
  {
    id: "ingress-unsupported-noise-unknown-noise-type",
    match: { useBackground: "Noise", noise: { type: "*" } },
    matchKind: "unknown-type",
    outcome: "unsupported",
    note: "noise.type is nonempty and not recognized",
  },
  {
    id: "ingress-unsupported-unknown-wire",
    match: { useBackground: "*" },
    matchKind: "unknown-wire",
    outcome: "unsupported",
    note: "useBackground is absent or not recognized",
  },
];
var legacyIngress = [
  ...generatedLegacyIngress,
  ...passthroughLegacyIngress,
  ...unsupportedLegacyIngress,
];
var isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var extractTemplateVariation = (wire) => {
  if (!isRecord(wire)) {
    return null;
  }
  if (typeof wire.useBackground === "string") {
    return wire;
  }
  if (isRecord(wire.templateVariation)) {
    return wire.templateVariation;
  }
  if (isRecord(wire.videoMeta) && isRecord(wire.videoMeta.video)) {
    const templateVariation = wire.videoMeta.video.templateVariation;
    if (isRecord(templateVariation)) {
      return templateVariation;
    }
  }
  return null;
};
var findGeneratedRow = ({ useBackground, type }) =>
  generatedLegacyIngress.find((row) => {
    var _a, _b, _c, _d, _e, _f, _g;
    if (row.match.useBackground !== useBackground) return false;
    if (type === null) return row.matchKind === "missing-type";
    const rowType =
      (_g =
        (_e =
          (_c = (_a = row.match.pattern) == null ? void 0 : _a.type) != null
            ? _c
            : (_b = row.match.particle) == null
              ? void 0
              : _b.type) != null
          ? _e
          : (_d = row.match.noise) == null
            ? void 0
            : _d.type) != null
        ? _g
        : (_f = row.match.animation) == null
          ? void 0
          : _f.type;
    return row.matchKind === "exact" && rowType === type;
  });
var unsupported = (ingressId, reason) => ({
  outcome: "unsupported",
  ingressId,
  reason,
});
var matchGeneratedFamily = ({
  wire,
  useBackground,
  familyKey,
  missingFamilyIngressId,
  unknownTypeIngressId,
}) => {
  const family = wire[familyKey];
  if (!isRecord(family)) {
    return unsupported(missingFamilyIngressId, "missing-family");
  }
  const discriminator = family.type;
  const type =
    discriminator === null || discriminator === void 0
      ? null
      : typeof discriminator === "string" && discriminator.length > 0
        ? discriminator
        : void 0;
  if (type === void 0) {
    return unsupported(unknownTypeIngressId, "unknown-discriminator");
  }
  const row = findGeneratedRow({ useBackground, type });
  if (!row) {
    return unsupported(unknownTypeIngressId, "unknown-discriminator");
  }
  return {
    outcome: "generated",
    ingressId: row.id,
    presetId: row.presetId,
    originalWire: wire,
  };
};
var matchLegacyIngress = (wire) => {
  const extracted = extractTemplateVariation(wire);
  if (!extracted) {
    return unsupported("ingress-unsupported-unknown-wire", "invalid-payload");
  }
  const useBackground = extracted.useBackground;
  if (typeof useBackground !== "string") {
    return unsupported("ingress-unsupported-unknown-wire", "unknown-wire");
  }
  if (useBackground === "Generated") {
    return unsupported("ingress-unsupported-unknown-wire", "unknown-wire");
  }
  if (useBackground === "Animated") {
    const animation = extracted.animation;
    const type = isRecord(animation) ? animation.type : void 0;
    const preset =
      typeof type === "string" ? generatedCatalogue.find((entry) => entry.id === type) : void 0;
    if (preset) {
      return {
        outcome: "generated",
        ingressId: `ingress-animated-${preset.id}`,
        presetId: preset.id,
        originalWire: extracted,
      };
    }
    if (
      type === "pulsingGradient" ||
      type === "movingGradient" ||
      type === "breathingColor" ||
      type === "waveEffect"
    ) {
      return {
        outcome: "passthrough",
        ingressId: `ingress-animated-${type}`,
        useBackground,
        originalWire: extracted,
      };
    }
    return unsupported("ingress-unsupported-unknown-wire", "unknown-discriminator");
  }
  const passthrough = passthroughLegacyIngress.find(
    (row) => row.match.useBackground === useBackground,
  );
  if (passthrough) {
    return {
      outcome: "passthrough",
      ingressId: passthrough.id,
      useBackground,
      originalWire: extracted,
    };
  }
  switch (useBackground) {
    case "Pattern":
      return matchGeneratedFamily({
        wire: extracted,
        useBackground,
        familyKey: "pattern",
        missingFamilyIngressId: "ingress-unsupported-pattern-missing-family",
        unknownTypeIngressId: "ingress-unsupported-pattern-unknown-type",
      });
    case "Particle":
      return matchGeneratedFamily({
        wire: extracted,
        useBackground,
        familyKey: "particle",
        missingFamilyIngressId: "ingress-unsupported-particle-missing-family",
        unknownTypeIngressId: "ingress-unsupported-particle-unknown-type",
      });
    case "Graphics":
      return matchGeneratedFamily({
        wire: extracted,
        useBackground,
        familyKey: "noise",
        missingFamilyIngressId: "ingress-unsupported-graphics-missing-noise",
        unknownTypeIngressId: "ingress-unsupported-graphics-unknown-noise-type",
      });
    case "Noise":
      return matchGeneratedFamily({
        wire: extracted,
        useBackground,
        familyKey: "noise",
        missingFamilyIngressId: "ingress-unsupported-noise-missing-noise",
        unknownTypeIngressId: "ingress-unsupported-noise-unknown-noise-type",
      });
    default:
      return unsupported("ingress-unsupported-unknown-wire", "unknown-wire");
  }
};
var normalizeForDisplay = (match) => {
  switch (match.outcome) {
    case "generated":
      return { category: "generated", presetId: match.presetId };
    case "passthrough":
      return {
        category: "passthrough",
        useBackground: match.useBackground,
      };
    case "unsupported":
      return {
        category: "unsupported",
        reason: match.reason,
        ingressId: match.ingressId,
      };
    default: {
      const exhaustive = match;
      return exhaustive;
    }
  }
};
var catalogueIngressIds = new Set(generatedCatalogue.flatMap((entry) => entry.legacyIngressIds));
var publishedGeneratedIngressIds = new Set(generatedLegacyIngress.map((row) => row.id));
if (
  catalogueIngressIds.size !== publishedGeneratedIngressIds.size ||
  [...catalogueIngressIds].some((id) => !publishedGeneratedIngressIds.has(id))
) {
  throw new Error("Generated catalogue and ingress rows are out of sync");
}

// src/components/backgrounds/variants/NoiseBackground/config.ts
var NOISE_VARIANTS = {
  floatingParticles: {
    name: "Floating Particles",
    description: "A gentle, slow-moving field of 3D particles.",
  },
  pulsingCircles: {
    name: "Pulsing Circles",
    description: "A 2D grid of soft, pulsing circles.",
  },
  digitalRain: {
    name: "Digital Rain",
    description: "A matrix-style effect with falling lines.",
  },
  spokes: {
    name: "Spokes Graphics",
    description:
      "Animated spokes with gradient background, featuring intro and content animations with smooth transitions.",
  },
};

// src/components/backgrounds/resolveValidatedBackgroundRoute.ts
var noiseVariantSet = new Set(Object.keys(NOISE_VARIANTS));
var readNoiseVariant = (wire) => {
  const noise = wire.noise;
  if (
    typeof noise === "object" &&
    noise !== null &&
    "type" in noise &&
    typeof noise.type === "string" &&
    noiseVariantSet.has(noise.type)
  ) {
    return noise.type;
  }
  return "default";
};
var unsupportedRoute = (match) => ({
  kind: "unsupported",
  diagnostic: {
    code: "unsupported-background-ingress",
    ingressId: match.ingressId,
    reason: match.reason,
  },
});
var passthroughRoute = (useBackground) => {
  switch (useBackground) {
    case "Solid":
      return { kind: "solid" };
    case "Gradient":
      return { kind: "gradient" };
    case "Image":
      return { kind: "image" };
    case "Video":
      return { kind: "video" };
    case "Texture":
      return { kind: "texture" };
    case "Luminance":
      return { kind: "luminance" };
    case "Animated":
      return { kind: "animated" };
    default:
      return null;
  }
};
var resolveValidatedBackgroundRoute = (match) => {
  switch (match.outcome) {
    case "unsupported":
      return unsupportedRoute(match);
    case "passthrough": {
      const route = passthroughRoute(match.useBackground);
      return route != null
        ? route
        : unsupportedRoute({
            outcome: "unsupported",
            ingressId: match.ingressId,
            reason: "unknown-wire",
          });
    }
    case "generated": {
      const adapter = rendererAdapterRegistry.get(match.presetId);
      if (!adapter) {
        return unsupportedRoute({
          outcome: "unsupported",
          ingressId: match.ingressId,
          reason: "unknown-wire",
        });
      }
      const wire = match.originalWire;
      const useBackground = wire.useBackground;
      switch (useBackground) {
        case "Animated":
          return { kind: "animated" };
        case "Pattern":
          return { kind: "pattern", adapter, presetId: match.presetId };
        case "Particle":
          return { kind: "particle", adapter, presetId: match.presetId };
        case "Graphics":
        case "Noise":
          return {
            kind: "noise",
            variant: readNoiseVariant(wire),
            adapter,
            presetId: match.presetId,
          };
        default:
          return unsupportedRoute({
            outcome: "unsupported",
            ingressId: match.ingressId,
            reason: "unknown-wire",
          });
      }
    }
    default: {
      const exhaustive = match;
      return exhaustive;
    }
  }
};
var logUnsupportedBackgroundDiagnostic = (diagnostic) => {
  console.warn("[SelectTemplateBackground] Unsupported background ingress", diagnostic);
};

// src/core/utils/colorSystem/gradientResolver.ts
var determineGradientTypeForPalette = (paletteName, baseType) => {
  if (!paletteName) return baseType;
  const lower = paletteName.toLowerCase();
  const isOnBlackOrWhite = lower.includes("onblack") || lower.includes("onwhite");
  if (!isOnBlackOrWhite) return baseType;
  if (baseType === "primary") return "primaryToSecondary";
  if (baseType === "secondary") return "secondaryToPrimary";
  return baseType;
};
var resolvePaletteGradient = (
  palette,
  type,
  direction,
  devWarn = ((_a) =>
    (_a = process == null ? void 0 : process.env) == null ? void 0 : _a.NODE_ENV)() !==
    "production",
) => {
  var _a2;
  const gradients =
    (_a2 = palette == null ? void 0 : palette.background) == null ? void 0 : _a2.gradient;
  if (!gradients) return null;
  const entry = gradients[type];
  if (!entry) {
    if (devWarn) {
      console.warn("[gradientResolver] Unknown gradient type", {
        paletteName: palette == null ? void 0 : palette.name,
        type,
        availableTypes: Object.keys(gradients),
      });
    }
    return null;
  }
  if (typeof entry === "string") return entry;
  const maybeCss = entry == null ? void 0 : entry.css;
  if (!maybeCss || typeof maybeCss !== "object") return null;
  const css = maybeCss;
  return css[direction] || css.DEFAULT || Object.values(css)[0] || null;
};

// src/components/backgrounds/variants/Luminance/parseLuminanceConfig.ts
var _zod = require("zod");
var _tinycolor2 = require("tinycolor2");
var _tinycolor22 = _interopRequireDefault(_tinycolor2);
var colorString = _zod.z
  .string()
  .refine((value) => _tinycolor22.default.call(void 0, value).isValid(), {
    message: "Invalid color",
  });
var luminanceStopSchema = _zod.z.object({
  position: _zod.z.number().finite().min(0).max(1),
  color: colorString,
});
var validateStopOrdering = (stops) => {
  for (let index = 1; index < stops.length; index += 1) {
    if (stops[index].position < stops[index - 1].position) {
      throw new Error("Luminance stops must be sorted by position");
    }
    if (stops[index].position === stops[index - 1].position) {
      throw new Error("Luminance stops must not contain duplicate positions");
    }
  }
};
var solidSegmentSchema = _zod.z.object({
  kind: _zod.z.literal("solid"),
  from: _zod.z.number().finite().min(0).max(1),
  to: _zod.z.number().finite().min(0).max(1),
  color: colorString,
});
var gradientSegmentSchema = _zod.z.object({
  kind: _zod.z.literal("gradient"),
  from: _zod.z.number().finite().min(0).max(1),
  to: _zod.z.number().finite().min(0).max(1),
  fromColor: colorString,
  toColor: colorString,
});
var luminanceSegmentSchema = _zod.z.discriminatedUnion("kind", [
  solidSegmentSchema,
  gradientSegmentSchema,
]);
var validateSegmentsCoverage = (segments) => {
  if (segments.length === 0) {
    throw new Error("Luminance segments require at least one segment");
  }
  if (segments[0].from !== 0) {
    throw new Error("Luminance segments must start at 0");
  }
  const last = segments[segments.length - 1];
  if (last.to !== 1) {
    throw new Error("Luminance segments must end at 1");
  }
  for (let index = 0; index < segments.length; index += 1) {
    const segment = segments[index];
    if (segment.to <= segment.from) {
      throw new Error("Luminance segments must have positive width");
    }
    if (index > 0) {
      const previous = segments[index - 1];
      if (segment.from < previous.to) {
        throw new Error("Luminance segments must not overlap");
      }
      if (segment.from > previous.to) {
        throw new Error("Luminance segments must not leave gaps");
      }
      if (segment.from < previous.from) {
        throw new Error("Luminance segments must be ordered");
      }
    }
  }
};
var themeMapSchema = _zod.z
  .object({
    kind: _zod.z.literal("theme"),
    preset: _zod.z.enum(["brand", "brand-with-accent", "tonal-brand", "protected-brand"]),
    reverse: _zod.z.boolean().optional(),
    protectedEndpointCore: _zod.z.number().finite().gt(0).lt(0.2).optional(),
    endpointTransitionWidth: _zod.z.number().finite().gt(0).lt(0.3).optional(),
    brandSolidWidth: _zod.z.number().finite().gt(0).lt(0.3).optional(),
  })
  .superRefine((value, ctx) => {
    var _a, _b, _c;
    if (value.preset !== "protected-brand") return;
    const core = (_a = value.protectedEndpointCore) != null ? _a : 0.02;
    const transition = (_b = value.endpointTransitionWidth) != null ? _b : 0.06;
    const brandSolid = (_c = value.brandSolidWidth) != null ? _c : 0.07;
    if (core + transition + brandSolid >= 0.5) {
      ctx.addIssue({
        code: "custom",
        message:
          "Protected-brand core, transition, and brand solid widths must leave room for the midtone gradient",
      });
    }
  });
var stopsMapSchema = _zod.z
  .object({
    kind: _zod.z.literal("stops"),
    stops: _zod.z.array(luminanceStopSchema).min(2),
    reverse: _zod.z.boolean().optional(),
  })
  .superRefine((value, ctx) => {
    try {
      validateStopOrdering(value.stops);
    } catch (error) {
      ctx.addIssue({
        code: "custom",
        message: error instanceof Error ? error.message : "Invalid stops",
      });
    }
  });
var segmentsMapSchema = _zod.z
  .object({
    kind: _zod.z.literal("segments"),
    segments: _zod.z.array(luminanceSegmentSchema).min(1),
  })
  .superRefine((value, ctx) => {
    try {
      validateSegmentsCoverage(value.segments);
    } catch (error) {
      ctx.addIssue({
        code: "custom",
        message: error instanceof Error ? error.message : "Invalid segments",
      });
    }
  });
var luminanceMapSchema = _zod.z.discriminatedUnion("kind", [
  themeMapSchema,
  stopsMapSchema,
  segmentsMapSchema,
]);
var parseLuminanceMapConfig = (input) => {
  const parsed = luminanceMapSchema.parse(input);
  if (parsed.kind === "stops") {
    return {
      kind: "stops",
      stops: parsed.stops,
      reverse: parsed.reverse,
    };
  }
  if (parsed.kind === "segments") {
    return {
      kind: "segments",
      segments: parsed.segments,
    };
  }
  return parsed;
};
var parseLuminanceBackgroundConfig = (input) => {
  const nullableString = _zod.z
    .union([_zod.z.string().min(1), _zod.z.null()])
    .optional()
    .transform((value) => (value != null ? value : void 0));
  return _zod.z
    .object({
      name: nullableString,
      asset: nullableString,
      url: nullableString,
      map: luminanceMapSchema.optional().default({
        kind: "theme",
        preset: "brand",
      }),
      contrast: _zod.z.number().finite().min(0).max(4).optional(),
      brightness: _zod.z.number().finite().min(-1).max(1).optional(),
      protection: _zod.z.enum(["none", "bottom-weighted", "center-vignette", "uniform"]).optional(),
      opacity: _zod.z.number().finite().min(0).max(1).optional(),
      position: _zod.z
        .string()
        .nullable()
        .optional()
        .transform((v) => (v != null ? v : void 0)),
      size: _zod.z
        .string()
        .nullable()
        .optional()
        .transform((v) => (v != null ? v : void 0)),
      supersampleScale: _zod.z
        .union([_zod.z.literal(1), _zod.z.literal(2), _zod.z.literal(4)])
        .optional(),
    })
    .parse(input);
};

// src/components/backgrounds/variants/Luminance/resolveLuminanceAsset.ts
var _remotion = require("remotion");

// src/components/backgrounds/variants/Luminance/knownAssets.ts
var KNOWN_LUMINANCE_ASSETS = /* @__PURE__ */ new Set([
  "smooth-ramp.png",
  "high-contrast.png",
  "fine-noise.png",
  "linework-protected.png",
  "_verify/smooth-ramp.png",
  "_verify/test001.png",
  "_verify/test002.png",
  "_verify/test003.png",
  "_verify/test004.png",
  "_verify/test005.png",
  "_verify/test006.png",
  "_verify/test007.png",
  // Site production plates (public/luminance/plates)
  "plates/brush-halftone-corners.png",
  "plates/brush-slash-halftone.png",
  "plates/brush-sweep-gray.png",
  "plates/dark-circle-mesh.png",
  "plates/diagonal-halftone.png",
  "plates/diagonal-paint-strokes.png",
  "plates/fingerprint-grunge.png",
  "plates/geometric-halftone.png",
  "plates/grunge-diagonal-panels.png",
  "plates/halftone-fade.png",
  "plates/jagged-radial-burst.png",
  "plates/light-motion-streaks.png",
  "plates/light-well-geometry.png",
  "plates/radial-speed-lines.png",
]);
var isKnownLuminanceAsset = (asset) => Boolean(asset && KNOWN_LUMINANCE_ASSETS.has(asset));

// src/components/backgrounds/variants/Luminance/resolveLuminanceAsset.ts
var isUrlLike = (value) => Boolean(value && /^(https?:)?\/\//i.test(value));
var resolveLuminanceAssetSrc = ({ asset, name, url }) => {
  if (url && url.length > 0) {
    return url;
  }
  const key =
    (asset && asset.length > 0 ? asset : void 0) || (name && name.length > 0 ? name : void 0);
  if (!key) {
    return void 0;
  }
  if (isUrlLike(key) || key.startsWith("/")) {
    return key;
  }
  if (!isKnownLuminanceAsset(key)) {
    return void 0;
  }
  return _remotion.staticFile.call(void 0, `luminance/${key}`);
};

// src/components/backgrounds/variants/Luminance/types.ts
var LUMINANCE_LUT_SIZE = 256;
var DEFAULT_PROTECTED_ENDPOINT_CORE = 0.02;
var DEFAULT_ENDPOINT_TRANSITION_WIDTH = 0.06;
var DEFAULT_BRAND_SOLID_WIDTH = 0.07;
var DEFAULT_PRE_MAP = {
  contrast: 1,
  brightness: 0,
};

// src/components/backgrounds/variants/Luminance/applyPreMapTone.ts
var clampByte = (value) => Math.min(255, Math.max(0, Math.round(value)));
var applyPreMapTone = (tone, controls = DEFAULT_PRE_MAP) => {
  var _a, _b;
  const contrast = (_a = controls.contrast) != null ? _a : DEFAULT_PRE_MAP.contrast;
  const brightness = (_b = controls.brightness) != null ? _b : DEFAULT_PRE_MAP.brightness;
  let normalized = tone / (LUMINANCE_LUT_SIZE - 1);
  normalized += brightness;
  normalized = (normalized - 0.5) * contrast + 0.5;
  return clampByte(normalized * (LUMINANCE_LUT_SIZE - 1));
};

// src/components/backgrounds/variants/Luminance/resolveThemePresetStops.ts

var MIN_LIGHTNESS_SPREAD = 0.12;
var measurePaletteLightnessSpread = (colors) => {
  const values = colors
    .map((color) => _tinycolor22.default.call(void 0, color).toHsl().l)
    .filter((value) => Number.isFinite(value));
  if (values.length === 0) {
    return 0;
  }
  return Math.max(...values) - Math.min(...values);
};
var paletteNeedsTonalFallback = (palette) => {
  const spread = measurePaletteLightnessSpread([
    palette.background.dark,
    palette.background.primary,
    palette.background.accent,
  ]);
  return spread < MIN_LIGHTNESS_SPREAD;
};
var resolveThemePresetStops = (palette, preset, options) => {
  if (preset === "protected-brand") {
    return [
      { position: 0, color: "#000000" },
      { position: 0.5, color: palette.background.primary },
      { position: 1, color: "#FFFFFF" },
    ];
  }
  const useTonal =
    (options == null ? void 0 : options.forceTonal) ||
    preset === "tonal-brand" ||
    paletteNeedsTonalFallback(palette);
  if (useTonal) {
    return [
      { position: 0, color: palette.background.dark },
      { position: 0.45, color: palette.background.primary },
      { position: 1, color: palette.background.light },
    ];
  }
  if (preset === "brand-with-accent") {
    return [
      { position: 0, color: palette.background.dark },
      { position: 0.55, color: palette.background.primary },
      { position: 1, color: palette.background.accent },
    ];
  }
  return [
    { position: 0, color: palette.background.dark },
    { position: 0.65, color: palette.background.primary },
    { position: 1, color: palette.background.accent },
  ];
};

// src/components/backgrounds/variants/Luminance/resolveProtectedBrandSegments.ts
var resolveProtectedBrandSegments = (palette, layout = {}) => {
  var _a, _b, _c;
  const core = (_a = layout.coreWidth) != null ? _a : DEFAULT_PROTECTED_ENDPOINT_CORE;
  const transition = (_b = layout.transitionWidth) != null ? _b : DEFAULT_ENDPOINT_TRANSITION_WIDTH;
  const brandSolid = (_c = layout.brandSolidWidth) != null ? _c : DEFAULT_BRAND_SOLID_WIDTH;
  const blackCoreEnd = core;
  const blackTransitionEnd = core + transition;
  const primaryEnd = core + transition + brandSolid;
  const secondaryStart = 1 - primaryEnd;
  const whiteTransitionStart = 1 - core - transition;
  const whiteCoreStart = 1 - core;
  if (primaryEnd >= secondaryStart) {
    throw new Error("Protected-brand layout leaves no room for the midtone brand gradient");
  }
  const primary = palette.background.primary;
  const secondary = palette.background.secondary;
  return [
    { kind: "solid", from: 0, to: blackCoreEnd, color: "#000000" },
    {
      kind: "gradient",
      from: blackCoreEnd,
      to: blackTransitionEnd,
      fromColor: "#000000",
      toColor: primary,
    },
    { kind: "solid", from: blackTransitionEnd, to: primaryEnd, color: primary },
    {
      kind: "gradient",
      from: primaryEnd,
      to: secondaryStart,
      fromColor: primary,
      toColor: secondary,
    },
    {
      kind: "solid",
      from: secondaryStart,
      to: whiteTransitionStart,
      color: secondary,
    },
    {
      kind: "gradient",
      from: whiteTransitionStart,
      to: whiteCoreStart,
      fromColor: secondary,
      toColor: "#FFFFFF",
    },
    { kind: "solid", from: whiteCoreStart, to: 1, color: "#FFFFFF" },
  ];
};
var reverseSegments = (segments) =>
  [...segments]
    .map((segment) => {
      const from = 1 - segment.to;
      const to = 1 - segment.from;
      if (segment.kind === "solid") {
        return { ...segment, from, to };
      }
      return {
        ...segment,
        from,
        to,
        fromColor: segment.toColor,
        toColor: segment.fromColor,
      };
    })
    .sort((left, right) => left.from - right.from);

// src/components/backgrounds/variants/Luminance/sampleLutFromStops.ts

var interpolateStopColor = (stops, position) => {
  if (position <= stops[0].position) {
    return _tinycolor22.default.call(void 0, stops[0].color);
  }
  const last = stops[stops.length - 1];
  if (position >= last.position) {
    return _tinycolor22.default.call(void 0, last.color);
  }
  for (let index = 0; index < stops.length - 1; index += 1) {
    const start = stops[index];
    const end = stops[index + 1];
    if (position >= start.position && position <= end.position) {
      const range = end.position - start.position;
      const ratio = range === 0 ? 0 : (position - start.position) / range;
      return _tinycolor22.default.mix(start.color, end.color, ratio * 100);
    }
  }
  return _tinycolor22.default.call(void 0, last.color);
};
var sampleLutFromStops = (stops) => {
  const r = [];
  const g = [];
  const b = [];
  for (let index = 0; index < LUMINANCE_LUT_SIZE; index += 1) {
    const position = index / (LUMINANCE_LUT_SIZE - 1);
    const rgb = interpolateStopColor(stops, position).toRgb();
    r.push(rgb.r);
    g.push(rgb.g);
    b.push(rgb.b);
  }
  return { r, g, b };
};

// src/components/backgrounds/variants/Luminance/sampleLutFromSegments.ts

var findSegment = (segments, position) => {
  const last = segments[segments.length - 1];
  for (let index = 0; index < segments.length; index += 1) {
    const segment = segments[index];
    const isLast = index === segments.length - 1;
    if (isLast) {
      if (position >= segment.from && position <= segment.to) {
        return segment;
      }
    } else if (position >= segment.from && position < segment.to) {
      return segment;
    }
  }
  return last;
};
var colorAtPosition = (segments, position) => {
  const segment = findSegment(segments, position);
  if (segment.kind === "solid") {
    return _tinycolor22.default.call(void 0, segment.color);
  }
  const range = segment.to - segment.from;
  const ratio = range === 0 ? 0 : (position - segment.from) / range;
  return _tinycolor22.default.mix(segment.fromColor, segment.toColor, ratio * 100);
};
var sampleLutFromSegments = (segments) => {
  const r = [];
  const g = [];
  const b = [];
  for (let index = 0; index < LUMINANCE_LUT_SIZE; index += 1) {
    const position = index / (LUMINANCE_LUT_SIZE - 1);
    const rgb = colorAtPosition(segments, position).toRgb();
    r.push(rgb.r);
    g.push(rgb.g);
    b.push(rgb.b);
  }
  return { r, g, b };
};

// src/components/backgrounds/variants/Luminance/resolveLuminanceMap.ts
var resolveStopsFromTheme = (input) => {
  const { config, palette } = input;
  if (config.preset === "tonal-brand") {
    return {
      stops: resolveThemePresetStops(palette, "tonal-brand"),
      usedTonalFallback: true,
    };
  }
  if (paletteNeedsTonalFallback(palette)) {
    return {
      stops: resolveThemePresetStops(palette, "tonal-brand", {
        forceTonal: true,
      }),
      usedTonalFallback: true,
    };
  }
  return {
    stops: resolveThemePresetStops(palette, config.preset),
    usedTonalFallback: false,
  };
};
var reverseStopPositions = (stops) =>
  [...stops]
    .map((stop) => ({
      position: 1 - stop.position,
      color: stop.color,
    }))
    .sort((left, right) => left.position - right.position);
var resolveLuminanceMap = (input) => {
  const { config, palette } = input;
  if (config.kind === "segments") {
    return {
      lut: sampleLutFromSegments(config.segments),
      usedTonalFallback: false,
      segments: config.segments,
    };
  }
  if (config.kind === "theme" && config.preset === "protected-brand") {
    let segments = resolveProtectedBrandSegments(palette, {
      coreWidth: config.protectedEndpointCore,
      transitionWidth: config.endpointTransitionWidth,
      brandSolidWidth: config.brandSolidWidth,
    });
    if (config.reverse === true) {
      segments = reverseSegments(segments);
    }
    return {
      lut: sampleLutFromSegments(segments),
      usedTonalFallback: false,
      segments,
    };
  }
  if (config.kind === "stops") {
    const stops2 =
      config.reverse === true ? reverseStopPositions([...config.stops]) : [...config.stops];
    return {
      lut: sampleLutFromStops(stops2),
      usedTonalFallback: false,
    };
  }
  const { stops, usedTonalFallback } = resolveStopsFromTheme({
    ...input,
    config,
  });
  const resolvedStops = config.reverse === true ? reverseStopPositions(stops) : stops;
  return {
    lut: sampleLutFromStops(resolvedStops),
    usedTonalFallback,
  };
};

// src/components/backgrounds/variants/Luminance/resolveMissingAssetFallback.ts
var resolveMissingAssetFallback = () => "gradient";

// src/components/backgrounds/variants/Luminance/supersample/supersampleLuminance.ts
var LUMINANCE_OUTPUT_WIDTH = 1080;
var LUMINANCE_OUTPUT_HEIGHT = 1350;
var isLuminanceSupersampleScale = (value) => value === 1 || value === 2 || value === 4;
var downsampleRgbaAreaAverage = (source, sourceWidth, sourceHeight, factor) => {
  if (!Number.isInteger(factor) || factor < 1) {
    throw new Error("Downsample factor must be a positive integer");
  }
  if (factor === 1) {
    return {
      data: new Uint8ClampedArray(source),
      width: sourceWidth,
      height: sourceHeight,
    };
  }
  if (sourceWidth % factor !== 0 || sourceHeight % factor !== 0) {
    throw new Error(
      `Source ${sourceWidth}\xD7${sourceHeight} is not divisible by factor ${factor}`,
    );
  }
  const width = sourceWidth / factor;
  const height = sourceHeight / factor;
  const data = new Uint8ClampedArray(width * height * 4);
  const block = factor * factor;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      let r = 0;
      let g = 0;
      let b = 0;
      let a = 0;
      for (let oy = 0; oy < factor; oy += 1) {
        for (let ox = 0; ox < factor; ox += 1) {
          const sx = x * factor + ox;
          const sy = y * factor + oy;
          const index = (sy * sourceWidth + sx) * 4;
          r += source[index];
          g += source[index + 1];
          b += source[index + 2];
          a += source[index + 3];
        }
      }
      const out = (y * width + x) * 4;
      data[out] = Math.round(r / block);
      data[out + 1] = Math.round(g / block);
      data[out + 2] = Math.round(b / block);
      data[out + 3] = Math.round(a / block);
    }
  }
  return { data, width, height };
};
var luminanceByte = (r, g, b) => Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b);
var applyLuminanceLutToRgba = (rgba, lut) => {
  var _a, _b, _c;
  for (let index = 0; index < rgba.length; index += 4) {
    const tone = luminanceByte(rgba[index], rgba[index + 1], rgba[index + 2]);
    rgba[index] = (_a = lut.r[tone]) != null ? _a : 0;
    rgba[index + 1] = (_b = lut.g[tone]) != null ? _b : 0;
    rgba[index + 2] = (_c = lut.b[tone]) != null ? _c : 0;
  }
};
var coverSampleSourceXY = (x, y, destWidth, destHeight, sourceWidth, sourceHeight) => {
  const scale = Math.max(destWidth / sourceWidth, destHeight / sourceHeight);
  const drawWidth = sourceWidth * scale;
  const drawHeight = sourceHeight * scale;
  const offsetX = (destWidth - drawWidth) / 2;
  const offsetY = (destHeight - drawHeight) / 2;
  const sx = (x + 0.5 - offsetX) / scale - 0.5;
  const sy = (y + 0.5 - offsetY) / scale - 0.5;
  return {
    sx: Math.min(sourceWidth - 1, Math.max(0, sx)),
    sy: Math.min(sourceHeight - 1, Math.max(0, sy)),
  };
};

// src/components/backgrounds/variants/Luminance/resolveLuminanceSupersampleScale.ts
var resolveLuminanceSupersampleScale = (map, explicit) => {
  if (isLuminanceSupersampleScale(explicit)) {
    return explicit;
  }
  if (map.kind === "theme" && map.preset === "protected-brand") {
    return 2;
  }
  return 1;
};

// src/components/backgrounds/variants/Luminance/protectedBrandMattes.ts
var resolveProtectedBrandMatteRanges = (layout = {}) => {
  var _a, _b;
  const core = (_a = layout.coreWidth) != null ? _a : DEFAULT_PROTECTED_ENDPOINT_CORE;
  const transition = (_b = layout.transitionWidth) != null ? _b : DEFAULT_ENDPOINT_TRANSITION_WIDTH;
  const round = (value) => Math.round(value * 1e6) / 1e6;
  const ranges = {
    blackCoreEnd: round(core),
    blackTransitionEnd: round(core + transition),
    whiteTransitionStart: round(1 - core - transition),
    whiteCoreStart: round(1 - core),
  };
  if (ranges.blackTransitionEnd > ranges.whiteTransitionStart) {
    throw new Error("Protected black and white matte ranges must not overlap");
  }
  return ranges;
};
var getBlackProtectionAlpha = (luminance01, ranges) => {
  if (luminance01 <= ranges.blackCoreEnd) {
    return 1;
  }
  if (luminance01 >= ranges.blackTransitionEnd) {
    return 0;
  }
  const t = (luminance01 - ranges.blackCoreEnd) / (ranges.blackTransitionEnd - ranges.blackCoreEnd);
  return 1 - t;
};
var getWhiteProtectionAlpha = (luminance01, ranges) => {
  if (luminance01 >= ranges.whiteCoreStart) {
    return 1;
  }
  if (luminance01 <= ranges.whiteTransitionStart) {
    return 0;
  }
  const t =
    (luminance01 - ranges.whiteTransitionStart) /
    (ranges.whiteCoreStart - ranges.whiteTransitionStart);
  return t;
};
var resolveProtectedBrandBrandOnlySegments = (palette, layout = {}) => {
  var _a, _b, _c;
  const core = (_a = layout.coreWidth) != null ? _a : DEFAULT_PROTECTED_ENDPOINT_CORE;
  const transition = (_b = layout.transitionWidth) != null ? _b : DEFAULT_ENDPOINT_TRANSITION_WIDTH;
  const brandSolid = (_c = layout.brandSolidWidth) != null ? _c : DEFAULT_BRAND_SOLID_WIDTH;
  const primaryEnd = core + transition + brandSolid;
  const secondaryStart = 1 - primaryEnd;
  if (primaryEnd >= secondaryStart) {
    throw new Error("Protected-brand layout leaves no room for the midtone brand gradient");
  }
  const primary = palette.background.primary;
  const secondary = palette.background.secondary;
  return [
    { kind: "solid", from: 0, to: primaryEnd, color: primary },
    {
      kind: "gradient",
      from: primaryEnd,
      to: secondaryStart,
      fromColor: primary,
      toColor: secondary,
    },
    { kind: "solid", from: secondaryStart, to: 1, color: secondary },
  ];
};
var resolveProtectedBrandBrandLut = (palette, layout = {}) =>
  sampleLutFromSegments(resolveProtectedBrandBrandOnlySegments(palette, layout));

// src/components/backgrounds/variants/Luminance/fixturePresets.ts
var baseMap = {
  kind: "theme",
  preset: "brand",
};
var LUMINANCE_FIXTURE_PRESETS = {
  F01: {
    fixtureId: "F01",
    name: "Test 001",
    asset: "_verify/test001.png",
    url: null,
    map: baseMap,
    protection: "none",
  },
  F02: {
    fixtureId: "F02",
    name: "Test 001",
    asset: "_verify/test001.png",
    url: null,
    map: baseMap,
    protection: "bottom-weighted",
  },
  F03: {
    fixtureId: "F03",
    name: "high-contrast",
    asset: "high-contrast.png",
    url: null,
    map: { kind: "theme", preset: "brand-with-accent" },
    protection: "none",
  },
  F04: {
    fixtureId: "F04",
    name: "smooth-ramp",
    asset: "smooth-ramp.png",
    url: null,
    map: { kind: "theme", preset: "brand" },
    protection: "none",
    paletteOverride: "problematic",
  },
  F05: {
    fixtureId: "F05",
    name: "smooth-ramp",
    asset: "smooth-ramp.png",
    url: null,
    map: {
      kind: "stops",
      stops: [
        { position: 0, color: "#020408" },
        { position: 0.25, color: "#224466" },
        { position: 0.7, color: "#8899aa" },
        { position: 1, color: "#ddeeff" },
      ],
    },
    protection: "none",
  },
  F06: {
    fixtureId: "F06",
    name: "high-contrast",
    asset: "high-contrast.png",
    url: null,
    map: {
      kind: "stops",
      stops: [
        { position: 0, color: "#020408" },
        { position: 0.25, color: "#224466" },
        { position: 0.7, color: "#8899aa" },
        { position: 1, color: "#ddeeff" },
      ],
    },
    protection: "center-vignette",
  },
  F07: {
    fixtureId: "F07",
    name: "Test 007",
    asset: "_verify/test007.png",
    url: null,
    map: { kind: "theme", preset: "protected-brand" },
    protection: "none",
  },
  F08: {
    fixtureId: "F08",
    name: "smooth-ramp",
    asset: "smooth-ramp.png",
    url: null,
    map: { ...baseMap, reverse: true },
    protection: "none",
  },
  F09: {
    fixtureId: "F09",
    name: "missing",
    asset: "missing-asset-key.png",
    url: null,
    map: baseMap,
    protection: "none",
  },
};
var isLuminanceProtectionPreset = (value) =>
  value === "none" ||
  value === "bottom-weighted" ||
  value === "center-vignette" ||
  value === "uniform";

// src/components/backgrounds/variants/Luminance/resolveLuminanceRenderPlan.ts
var resolveFallbackBackground = (palette, mode) => {
  var _a;
  if (mode === "solid") {
    return palette.background.main;
  }
  return (_a = resolvePaletteGradient(palette, "primaryToSecondary", "HORIZONTAL")) != null
    ? _a
    : `linear-gradient(to right, ${palette.background.dark}, ${palette.background.accent})`;
};
var resolveProtectedBrandLayout = (mapConfig) =>
  mapConfig.kind === "theme" && mapConfig.preset === "protected-brand"
    ? {
        coreWidth: mapConfig.protectedEndpointCore,
        transitionWidth: mapConfig.endpointTransitionWidth,
        brandSolidWidth: mapConfig.brandSolidWidth,
      }
    : null;
var resolveLuminanceRenderPlan = (input) => {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const backend = (_a = input.backend) != null ? _a : "svg";
  const templateLuminance =
    input.templateLuminance && typeof input.templateLuminance === "object"
      ? input.templateLuminance
      : {};
  const parsedConfig = parseLuminanceBackgroundConfig({
    name: templateLuminance.name,
    asset: templateLuminance.asset,
    url: templateLuminance.url,
    map: (_b = templateLuminance.map) != null ? _b : { kind: "theme", preset: "brand" },
    contrast: templateLuminance.contrast,
    brightness: templateLuminance.brightness,
    protection: (_c = templateLuminance.protection) != null ? _c : "none",
    opacity: templateLuminance.opacity,
    position: templateLuminance.position,
    size: templateLuminance.size,
    supersampleScale: templateLuminance.supersampleScale,
  });
  const mapConfig = parseLuminanceMapConfig(parsedConfig.map);
  const supersampleScale = resolveLuminanceSupersampleScale(
    mapConfig,
    parsedConfig.supersampleScale,
  );
  const resolved = resolveLuminanceMap({
    palette: input.palette,
    config: mapConfig,
    contrast: parsedConfig.contrast,
    brightness: parsedConfig.brightness,
  });
  const protectionRaw = parsedConfig.protection;
  const protectionPreset = isLuminanceProtectionPreset(protectionRaw) ? protectionRaw : "none";
  const scrimColor = input.palette.background.dark;
  const protectedBrandLayout = resolveProtectedBrandLayout(mapConfig);
  const useProtectedMattes = Boolean(protectedBrandLayout) && supersampleScale > 1;
  const mappedLut =
    useProtectedMattes && protectedBrandLayout
      ? resolveProtectedBrandBrandLut(input.palette, protectedBrandLayout)
      : resolved.lut;
  const protectedMattes =
    useProtectedMattes && protectedBrandLayout
      ? resolveProtectedBrandMatteRanges(protectedBrandLayout)
      : void 0;
  const assetSrc = resolveLuminanceAssetSrc({
    name: parsedConfig.name,
    asset: parsedConfig.asset,
    url: parsedConfig.url,
  });
  if (!assetSrc || !resolved) {
    const fallbackMode = resolveMissingAssetFallback();
    return {
      mode: "fallback",
      fallbackBackground: resolveFallbackBackground(input.palette, fallbackMode),
      protectionPreset,
      scrimColor,
    };
  }
  return {
    mode: "mapped",
    assetSrc,
    lut: mappedLut,
    backend,
    contrast: (_d = parsedConfig.contrast) != null ? _d : 1,
    brightness: (_e = parsedConfig.brightness) != null ? _e : 0,
    opacity: (_f = parsedConfig.opacity) != null ? _f : 1,
    objectFit: (_g = parsedConfig.size) != null ? _g : "cover",
    objectPosition: (_h = parsedConfig.position) != null ? _h : "center",
    supersampleScale,
    protectedMattes,
    protectionPreset,
    scrimColor,
  };
};

// src/components/backgrounds/variants/Generated/resolveGeneratedRenderPlan.ts
var defaultPaletteColors = {
  baseColor: "#0f172a",
  noiseColor: "#64748b",
};
var resolveGeneratedRenderPlan = (route, palette) => {
  var _a, _b;
  const baseColor =
    (_a = palette == null ? void 0 : palette.background.main) != null
      ? _a
      : defaultPaletteColors.baseColor;
  const noiseColor =
    (_b = palette == null ? void 0 : palette.background.accent) != null
      ? _b
      : defaultPaletteColors.noiseColor;
  switch (route.kind) {
    case "pattern":
      return {
        kind: "pattern",
        adapter: route.adapter,
        presetId: route.presetId,
      };
    case "particle":
      return {
        kind: "particle",
        adapter: route.adapter,
        presetId: route.presetId,
      };
    case "noise":
      return {
        kind: "noise",
        adapter: route.adapter,
        presetId: route.presetId,
        variant: route.variant,
        baseColor,
        noiseColor,
      };
    default:
      return void 0;
  }
};

// src/components/backgrounds/resolveBackgroundRenderPlan.ts
var resolveBackgroundRenderPlan = (input) => {
  const ingress = resolveBackgroundIngress(input.wire);
  const plan = {
    ingress,
    route: ingress.route,
  };
  const wireRecord = input.wire && typeof input.wire === "object" ? input.wire : {};
  if (ingress.route.kind === "luminance" && input.palette) {
    plan.luminance = resolveLuminanceRenderPlan({
      templateLuminance: wireRecord.luminance,
      palette: input.palette,
      backend: input.luminanceBackend,
    });
  }
  plan.generated = resolveGeneratedRenderPlan(ingress.route, input.palette);
  return plan;
};

// src/components/backgrounds/backgroundPort.ts
var readLegacyUseBackground = (wire) => {
  if (
    typeof wire === "object" &&
    wire !== null &&
    "useBackground" in wire &&
    typeof wire.useBackground === "string" &&
    wire.useBackground.length > 0
  ) {
    return wire.useBackground;
  }
  return "Solid";
};
var resolveBackgroundIngress = (wire) => {
  const match = matchLegacyIngress(wire);
  const route = resolveValidatedBackgroundRoute(match);
  const display = normalizeForDisplay(match);
  return {
    match,
    route,
    display,
    legacyUseBackgroundForCompositionId: readLegacyUseBackground(wire),
  };
};
var buildProductionCompositionIds = (input) => {
  const useBackground = input.legacyUseBackground || "Solid";
  const remoteCompositionId = `${input.templateId}-${useBackground}-${input.compositionId}`;
  const appearanceType = input.appearanceType;
  const studioGeneratedCompositionId =
    typeof appearanceType === "string" && isGeneratedPresetId(appearanceType)
      ? `${input.templateId}-generated-${appearanceType}-${input.compositionId}`
      : void 0;
  return { remoteCompositionId, studioGeneratedCompositionId };
};

// src/core/utils/sponsors/asSponsorArray.ts
var asSponsorArray = (value) => (Array.isArray(value) ? value : []);

// src/core/utils/sponsors/outroSponsors.ts
var OUTRO_SPONSOR_PAGE_SIZE = 6;
var OUTRO_PAGE_ANIMATE_IN_FRAMES = 15;
var OUTRO_PAGE_HOLD_FRAMES = 60;
var OUTRO_PAGE_ANIMATE_OUT_FRAMES = 15;
var OUTRO_PAGE_DURATION_FRAMES =
  OUTRO_PAGE_ANIMATE_IN_FRAMES + OUTRO_PAGE_HOLD_FRAMES + OUTRO_PAGE_ANIMATE_OUT_FRAMES;
var OUTRO_PAGE_LOGO_EXIT_FRAME = OUTRO_PAGE_DURATION_FRAMES - OUTRO_PAGE_ANIMATE_OUT_FRAMES;
var OUTRO_PAGE_LOGO_STAGGER_FRAMES = 2;
var OUTRO_NO_SPONSORS_DURATION_FRAMES = 0;
var buildOutroSponsorSequence = ({ primary, general }) => {
  return [...asSponsorArray(primary), ...asSponsorArray(general)];
};
var chunkSponsors = (sponsors, pageSize = OUTRO_SPONSOR_PAGE_SIZE) => {
  const pages = [];
  for (let i = 0; i < sponsors.length; i += pageSize) {
    pages.push(sponsors.slice(i, i + pageSize));
  }
  return pages;
};
var countOutroSponsors = (sponsors) => {
  if (!sponsors) return 0;
  const fromBuckets =
    asSponsorArray(sponsors.primary).length + asSponsorArray(sponsors.general).length;
  if (fromBuckets > 0) return fromBuckets;
  return typeof sponsors.sponsorNum === "number" && sponsors.sponsorNum > 0
    ? sponsors.sponsorNum
    : 0;
};
var calculateOutroDurationFromSponsors = (sponsors, doesAccountHaveSponsors) => {
  if (!doesAccountHaveSponsors) {
    return OUTRO_NO_SPONSORS_DURATION_FRAMES;
  }
  const count = countOutroSponsors(sponsors);
  if (count <= 0) {
    return OUTRO_NO_SPONSORS_DURATION_FRAMES;
  }
  const pages = Math.ceil(count / OUTRO_SPONSOR_PAGE_SIZE);
  return pages * OUTRO_PAGE_DURATION_FRAMES;
};

// src/core/utils/sponsors/selectFooterSponsors.ts
var FOOTER_SPONSOR_MAX = 5;
var uniqueById = (sponsors) => {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const sponsor of sponsors) {
    if (seen.has(sponsor.id)) continue;
    seen.add(sponsor.id);
    out.push(sponsor);
  }
  return out;
};
var selectFooterSponsors = ({ primaryForScreen, entities, max = FOOTER_SPONSOR_MAX }) => {
  const selectedEntities = uniqueById(entities).slice(0, max);
  const entityIds = new Set(selectedEntities.map((s) => s.id));
  const remainingSlots = max - selectedEntities.length;
  const selectedPrimaries = uniqueById(primaryForScreen)
    .filter((s) => !entityIds.has(s.id))
    .slice(0, remainingSlots);
  return [...selectedPrimaries, ...selectedEntities];
};

// src/core/utils/sponsors/buildMultiRowFooterSponsors.ts
var collectEntitiesFromRows = (rows) => {
  const entities = [];
  for (const row of rows) {
    const assign = row.assignSponsors;
    if (!assign) continue;
    entities.push(...asSponsorArray(assign.grade), ...asSponsorArray(assign.team));
  }
  return entities;
};
var buildMultiRowFooterSponsors = (rows) => {
  var _a;
  if (rows.length === 0) return [];
  return selectFooterSponsors({
    primaryForScreen: (_a = rows[0].primaryForScreen) != null ? _a : [],
    entities: collectEntitiesFromRows(rows),
  });
};

// src/core/utils/sponsors/buildSingleItemFooterSponsors.ts
var buildSingleItemFooterSponsors = ({
  assignSponsors,
  primaryForScreen,
  fallbackPrimary = [],
}) => {
  const primaries = primaryForScreen != null ? primaryForScreen : fallbackPrimary;
  return selectFooterSponsors({
    primaryForScreen: primaries,
    entities: collectEntitiesFromRows([{ assignSponsors }]),
  });
};

// src/core/utils/sponsors/getIntroPrimarySponsors.ts
var INTRO_PRIMARY_SPONSOR_MAX = 4;
var getIntroPrimarySponsors = (sponsors, max = INTRO_PRIMARY_SPONSOR_MAX) => {
  var _a;
  if (!((_a = sponsors == null ? void 0 : sponsors.primary) == null ? void 0 : _a.length))
    return [];
  return sponsors.primary
    .filter((sponsor) => {
      var _a2;
      return Boolean((_a2 = sponsor == null ? void 0 : sponsor.logo) == null ? void 0 : _a2.url);
    })
    .slice(0, max);
};

// src/core/utils/general.ts
var hasSponsors = (sponsorList) => {
  if (!sponsorList) return false;
  if (typeof sponsorList.sponsorNum === "number" && sponsorList.sponsorNum > 0) {
    return true;
  }
  const hasPrimary = Array.isArray(sponsorList.primary) && sponsorList.primary.length > 0;
  const hasGeneral = Array.isArray(sponsorList.general) && sponsorList.general.length > 0;
  return hasPrimary || hasGeneral;
};

exports.__export = __export;
exports.logUnsupportedBackgroundDiagnostic = logUnsupportedBackgroundDiagnostic;
exports.determineGradientTypeForPalette = determineGradientTypeForPalette;
exports.resolvePaletteGradient = resolvePaletteGradient;
exports.applyPreMapTone = applyPreMapTone;
exports.LUMINANCE_OUTPUT_WIDTH = LUMINANCE_OUTPUT_WIDTH;
exports.LUMINANCE_OUTPUT_HEIGHT = LUMINANCE_OUTPUT_HEIGHT;
exports.downsampleRgbaAreaAverage = downsampleRgbaAreaAverage;
exports.applyLuminanceLutToRgba = applyLuminanceLutToRgba;
exports.coverSampleSourceXY = coverSampleSourceXY;
exports.getBlackProtectionAlpha = getBlackProtectionAlpha;
exports.getWhiteProtectionAlpha = getWhiteProtectionAlpha;
exports.resolveBackgroundRenderPlan = resolveBackgroundRenderPlan;
exports.resolveBackgroundIngress = resolveBackgroundIngress;
exports.buildProductionCompositionIds = buildProductionCompositionIds;
exports.TEMPLATE_REGISTRATION_MANIFEST = TEMPLATE_REGISTRATION_MANIFEST;
exports.TEMPLATE_IDS = TEMPLATE_IDS;
exports.isTemplateId = isTemplateId;
exports.asSponsorArray = asSponsorArray;
exports.OUTRO_SPONSOR_PAGE_SIZE = OUTRO_SPONSOR_PAGE_SIZE;
exports.OUTRO_PAGE_DURATION_FRAMES = OUTRO_PAGE_DURATION_FRAMES;
exports.OUTRO_PAGE_LOGO_EXIT_FRAME = OUTRO_PAGE_LOGO_EXIT_FRAME;
exports.OUTRO_PAGE_LOGO_STAGGER_FRAMES = OUTRO_PAGE_LOGO_STAGGER_FRAMES;
exports.buildOutroSponsorSequence = buildOutroSponsorSequence;
exports.chunkSponsors = chunkSponsors;
exports.calculateOutroDurationFromSponsors = calculateOutroDurationFromSponsors;
exports.buildMultiRowFooterSponsors = buildMultiRowFooterSponsors;
exports.buildSingleItemFooterSponsors = buildSingleItemFooterSponsors;
exports.getIntroPrimarySponsors = getIntroPrimarySponsors;
exports.hasSponsors = hasSponsors;
//# sourceMappingURL=chunk-5UQ3UXFZ.js.map
