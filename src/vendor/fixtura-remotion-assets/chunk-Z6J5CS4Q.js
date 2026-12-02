"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

var _chunkTJC2BAL4js = require("./chunk-TJC2BAL4.js");

// src/components/layout/screen/OneColumn.tsx
var _remotion = require("remotion");
var _jsxruntime = require("react/jsx-runtime");
var OneColumn = ({ Header }) => {
  const { layout } = _chunkTJC2BAL4js.useThemeContext.call(void 0);
  const { heights } = layout;
  const compositionRouteHeight = _chunkTJC2BAL4js.getCompositionSectionHeight.call(void 0, heights);
  const headerPx = heights.header;
  const { data } = _chunkTJC2BAL4js.useVideoDataContext.call(void 0);
  const { timings } = data;
  const { FPS_MAIN } = timings;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _remotion.AbsoluteFill, {
    children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", {
      className: "flex flex-col h-full w-full ",
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", {
          style: {
            height: `${headerPx}px`,
            minHeight: `${headerPx}px`,
            maxHeight: `${headerPx}px`,
            flexShrink: 0,
          },
          className: "flex min-h-0 w-full flex-col overflow-visible px-2 py-0",
          children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", {
            className: "flex h-full min-h-0 w-full flex-col",
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Header, {}),
          }),
        }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", {
          className: "relative",
          style: {
            height: `${compositionRouteHeight}px`,
          },
          children: _chunkTJC2BAL4js.RouteToComposition.call(void 0),
        }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkTJC2BAL4js.ProgressTimer, {
          FRAMES: FPS_MAIN != null ? FPS_MAIN : 0,
        }),
      ],
    }),
  });
};

exports.OneColumn = OneColumn;
//# sourceMappingURL=chunk-Z6J5CS4Q.js.map
