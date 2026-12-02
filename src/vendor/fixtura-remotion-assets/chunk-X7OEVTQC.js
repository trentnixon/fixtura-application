"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function _interopRequireWildcard(obj) {
  if (obj && obj.__esModule) {
    return obj;
  } else {
    var newObj = {};
    if (obj != null) {
      for (var key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
          newObj[key] = obj[key];
        }
      }
    }
    newObj.default = obj;
    return newObj;
  }
}

var _chunk5UQ3UXFZjs = require("./chunk-5UQ3UXFZ.js");

// src/core/preview/getProductionCompositionMeta.ts
function getProductionCompositionMeta(data) {
  var _a, _b, _c;
  const videoType = data.videoMeta.video;
  const { appearance, templateVariation, metadata } = videoType;
  const templateId = appearance.template || null;
  const compositionId = metadata.compositionId || null;
  const legacyUseBackground = templateVariation.useBackground || "Solid";
  if (!templateId) {
    throw new Error("No template ID provided for production render");
  }
  if (!legacyUseBackground) {
    throw new Error("No useBackground provided for production render");
  }
  if (!compositionId) {
    throw new Error("No composition ID provided for production render");
  }
  if (!_chunk5UQ3UXFZjs.isTemplateId.call(void 0, templateId)) {
    throw new Error(`Unknown template ID: ${templateId}`);
  }
  const { remoteCompositionId, studioGeneratedCompositionId } =
    _chunk5UQ3UXFZjs.buildProductionCompositionIds.call(void 0, {
      templateId,
      compositionId,
      legacyUseBackground,
      appearanceType: appearance.type,
    });
  const sponsors = (_a = data.videoMeta.club) == null ? void 0 : _a.sponsors;
  const doesAccountHaveSponsors =
    Boolean(metadata.includeSponsors) || _chunk5UQ3UXFZjs.hasSponsors.call(void 0, sponsors);
  const durationInFrames =
    ((_b = data.timings.FPS_INTRO) != null ? _b : 0) +
    ((_c = data.timings.FPS_MAIN) != null ? _c : 0) +
    _chunk5UQ3UXFZjs.calculateOutroDurationFromSponsors.call(
      void 0,
      sponsors,
      doesAccountHaveSponsors,
    );
  return {
    templateId,
    remoteCompositionId,
    studioGeneratedCompositionId,
    durationInFrames,
  };
}

// src/templates/templatePreviewLoaders.ts
var TEMPLATE_PREVIEW_LOADERS = {
  Basic: () =>
    Promise.resolve()
      .then(() => _interopRequireWildcard(require("./basic-R6XC7XGO.js")))
      .then((m) => ({ default: m.Basic })),
  Brickwork: () =>
    Promise.resolve()
      .then(() => _interopRequireWildcard(require("./brickwork-KCDP6IU2.js")))
      .then((m) => ({ default: m.Brickwork })),
  Classic: () =>
    Promise.resolve()
      .then(() => _interopRequireWildcard(require("./classic-3W3HBIM7.js")))
      .then((m) => ({ default: m.Classic })),
  CNSW: () =>
    Promise.resolve()
      .then(() => _interopRequireWildcard(require("./cnsw-FNJS7URF.js")))
      .then((m) => ({ default: m.CNSW })),
  CNSWPrivate: () =>
    Promise.resolve()
      .then(() => _interopRequireWildcard(require("./cnsw-private-ITP7WD22.js")))
      .then((m) => ({
        default: m.CNSWPrivate,
      })),
  Sixers: () =>
    Promise.resolve()
      .then(() => _interopRequireWildcard(require("./sixers-V2PHJYGW.js")))
      .then((m) => ({ default: m.Sixers })),
  Thunder: () =>
    Promise.resolve()
      .then(() => _interopRequireWildcard(require("./thunder-SODXFQP4.js")))
      .then((m) => ({ default: m.Thunder })),
  TwoColumnClassic: () =>
    Promise.resolve()
      .then(() => _interopRequireWildcard(require("./twoColumnClassic-TYN4BFPP.js")))
      .then((m) => ({
        default: m.TwoColumnClassic,
      })),
  Mudgeeraba: () =>
    Promise.resolve()
      .then(() => _interopRequireWildcard(require("./mudgeeraba-PLW6KWF7.js")))
      .then((m) => ({
        default: m.Mudgeeraba,
      })),
  BroadcastPro: () =>
    Promise.resolve()
      .then(() => _interopRequireWildcard(require("./broadcastPro-AKZNLVAQ.js")))
      .then((m) => ({
        default: m.BroadcastPro,
      })),
  BroadcastProRounded: () =>
    Promise.resolve()
      .then(() => _interopRequireWildcard(require("./broadcastProRounded-NYWDLOKQ.js")))
      .then((m) => ({
        default: m.BroadcastProRounded,
      })),
  Scoreline: () =>
    Promise.resolve()
      .then(() => _interopRequireWildcard(require("./scoreline-7SRT7TMJ.js")))
      .then((m) => ({ default: m.Scoreline })),
  NightSession: () =>
    Promise.resolve()
      .then(() => _interopRequireWildcard(require("./nightSession-XPF2NOD2.js")))
      .then((m) => ({
        default: m.NightSession,
      })),
};

// src/package/loadPreviewTemplate.ts
function loadPreviewTemplateComponent(templateId) {
  const loader = TEMPLATE_PREVIEW_LOADERS[templateId];
  return loader().then((m) => m.default);
}

exports.getProductionCompositionMeta = getProductionCompositionMeta;
exports.loadPreviewTemplateComponent = loadPreviewTemplateComponent;
//# sourceMappingURL=chunk-X7OEVTQC.js.map
