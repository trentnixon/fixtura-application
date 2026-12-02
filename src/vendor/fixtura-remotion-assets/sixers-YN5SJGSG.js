"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

var _chunkZ6J5CS4Qjs = require("./chunk-Z6J5CS4Q.js");

var _chunkIFK37YAGjs = require("./chunk-IFK37YAG.js");

var _chunkTJC2BAL4js = require("./chunk-TJC2BAL4.js");

var _chunk5UQ3UXFZjs = require("./chunk-5UQ3UXFZ.js");

// src/templates/variants/sixers/theme.ts
var basicTheme = {
  ..._chunkTJC2BAL4js.baseTheme,
  // ===== FONT CONFIGURATION =====
  fonts: {
    title: {
      family: "Slightly Marker",
    },
    subtitle: {
      family: "Slightly Marker",
    },
    copy: {
      family: "Resolve",
    },
  },
  // ===== COMPONENT STYLES =====
  // Ready-to-use style objects for components
  componentStyles: {
    // Title component styles
    title: {
      className: "text-[14em] font-normal tracking-normal leading-snug text-center m-0 px-4 my-8",
    },
    titleSmall: {
      className: "text-7xl font-normal tracking-normal leading-none text-center m-0 mt-8 px-4",
    },
    // Subtitle component styles
    subtitle: {
      className: "text-7xl font-normal tracking-wider leading-normal text-center m-0  px-4",
    },
    // Body text component styles
    bodyText: {
      className: "text-xl font-normal tracking-normal leading-normal",
    },
    // Player name component styles
    playerName: {
      className: "text-3xl font-black tracking-tight leading-normal",
    },
    // Score component styles
    score: {
      className: "text-6xl font-black tracking-tight leading-normal",
    },
    // Team name component styles
    teamName: {
      className: "text-4xl font-black tracking-tight leading-normal",
    },
    // Label component styles
    label: {
      className: "text-lg font-medium tracking-normal leading-normal",
    },
    // Ladder label component styles
    ladderGradeLabel: {
      className: "text-2xl font-medium tracking-normal leading-normal",
    },
    ladderTeamName: {
      className: "text-3xl font-medium tracking-normal leading-normal",
    },
    ladderTeamPoints: {
      className: "text-3xl font-medium tracking-normal leading-normal",
    },
    Top5PlayerName: {
      className: "text-4xl font-black tracking-normal leading-normal",
    },
    Top5PlayerTeam: {
      className: "text-2xl font-semibold opacity-80 tracking-wider leading-tight",
    },
    Top5PlayerScore: {
      className: "text-6xl font-black  tracking-normal leading-tight mr-2",
    },
    Top5PlayerScoreSuffix: {
      className: "text-2xl font-black  tracking-wide leading-loose",
    },
    ResultScore: {
      className: "text-3xl font-bold  tracking-normal leading-tight ",
    },
    ResultScoreFirstInnings: {
      className: "text-3xl font-bold  tracking-normal leading-tight ",
    },
    ResultScoreYetToBat: {
      className: "text-3xl font-bold  tracking-wider py-6",
    },
    ResultTeamName: {
      className: "text-2xl font-semibold  tracking-wider leading-normal",
    },
    ResultPlayerName: {
      className: "text-2xl font-semibold  tracking-normal leading-normal",
    },
    ResultPlayerScore: {
      className: "text-2xl font-semibold  tracking-normal leading-normal",
    },
    ResultSyntax: {
      className: "text-2xl font-semibold  tracking-wider leading-normal py-4 ml-4",
    },
    ResultFixtureResult: {
      className: "text-4xl font-normal text-center  tracking-wider leading-normal italic",
    },
    ResultMetaData: {
      className: "text-2xl font-semibold  tracking-wider leading-normal",
    },
    ResultStatementShort: {
      className: "text-3xl font-semibold  tracking-wider leading-snug py-2 px-16",
    },
    ResultStatementText: {
      className: "text-3xl font-semibold  tracking-wider leading-snug ",
    },
    ResultVS: {
      className: "text-2xl font-semibold  tracking-wider leading-normal",
    },
    RosterPlayerName: {
      className: "text-3xl font-bold  tracking-wider leading-normal",
    },
    metadataSmall: {
      className: "text-2xl font-normal  tracking-wider leading-normal",
    },
    metadataMedium: {
      className: "text-3xl font-semibold  tracking-wider leading-normal",
    },
    metadataLarge: {
      className: "text-4xl font-semibold  tracking-widest leading-normal",
    },
    TeamOfTheWeekPlayerName: {
      className: "text-3xl font-black tracking-normal leading-normal",
    },
    TeamOfTheWeekTeam: {
      className: "text-2xl font-semibold opacity-80 tracking-wider leading-none",
    },
    TeamOfTheWeekType: {
      className: "text-xl font-normal tracking-wider leading-none",
    },
    TeamOfTheWeekStat: {
      className: "text-4xl font-bold tracking-normal leading-none mr-2",
    },
  },
  // ===== LAYOUT CONFIGURATION =====
  layout: {
    heights: {
      asset: 1100,
      header: 130,
      footer: 120,
    },
    spacing: {
      section: "space-y-8",
      item: "space-y-4",
    },
    padding: {
      container: "p-8",
      section: "py-6",
      item: "py-2",
    },
    borderRadius: {
      container: "rounded-none",
    },
  },
  mode: {
    light: {
      container: {
        background: "#fff",
        backgroundAlt: "#f0f0f0",
        backgroundTransparent: "rgba(255, 255, 255, 0.5)",
      },
      text: {
        title: "#000",
        copy: "#000",
      },
    },
    lightAlt: {
      container: {
        background: "#fff",
        backgroundAlt: "#f0f0f0",
        backgroundTransparent: "rgba(255, 255, 255, 0.5)",
      },
      text: {
        title: "#fff",
        copy: "#000",
      },
    },
    dark: {
      container: {
        background: "#000",
        backgroundAlt: "#1a1a1a",
        backgroundTransparent: "rgba(0, 0, 0, 0.5)",
      },
      text: {
        title: "#fff",
        copy: "#fff",
      },
    },
    darkAlt: {
      container: {
        background: "#000",
        backgroundAlt: "#1a1a1a",
        backgroundTransparent: "rgba(0, 0, 0, 0.5)",
      },
      text: {
        title: "#000",
        copy: "#fff",
      },
    },
  },
};

// src/templates/variants/sixers/components/SixersIntro.tsx
var _jsxruntime = require("react/jsx-runtime");
var SixersIntro = () => {
  var _a, _b;
  const { club, metadata } = _chunkTJC2BAL4js.useVideoDataContext.call(void 0);
  const { animations } = _chunkTJC2BAL4js.useAnimationContext.call(void 0);
  const TextAnimations = animations.text.intro;
  const LogoAnimations = animations.image.intro.logo;
  const { fontClasses } = _chunkTJC2BAL4js.useThemeContext.call(void 0);
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkIFK37YAGjs.VerticalStackLogoTitleName, {
    alignment: "center",
    Logo: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", {
      className: "w-full h-full flex justify-center py-0 items-center max-h-[400px] max-w-[700px]",
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkTJC2BAL4js.AnimatedImage, {
        src: ((_a = club.logo) == null ? void 0 : _a.url) || "",
        alt: club.name,
        width: "auto",
        height: "auto",
        fit: "contain",
        animation: LogoAnimations.introIn,
        exitAnimation: LogoAnimations.introOut,
        exitFrame: LogoAnimations.introExitFrame,
      }),
    }),
    Title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", {
      className: "overflow-hidden mb-0 mt-[-1.5em]",
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkTJC2BAL4js.AnimatedText, {
        textAlign: "center",
        type: "title",
        variant: "onContainerTitle",
        letterAnimation: "word",
        animation: TextAnimations.mainTitle,
        exitAnimation: TextAnimations.introOut,
        exitFrame: TextAnimations.introExitFrame,
        fontFamily: (_b = fontClasses.title) == null ? void 0 : _b.family,
        children: metadata.title,
      }),
    }),
    Name: null,
    PrimarySponsor: /* @__PURE__ */ _jsxruntime.jsx.call(
      void 0,
      _chunkTJC2BAL4js.IntroPrimarySponsors,
      {
        introIn: LogoAnimations.introIn,
        introOut: LogoAnimations.introOut,
        introExitFrame: LogoAnimations.introExitFrame,
      },
    ),
  });
};

// src/templates/variants/sixers/components/SixersOutro.tsx
var _remotion = require("remotion");

var GRID_SETTINGS = {
  columns: 2,
  rows: 3,
  gap: "0.25rem",
  containerMaxWidth: 1600,
  containerMaxHeight: 900,
  cellMaxSize: 600,
  cellPadding: 16,
  cellAspectRatio: "1 / 1",
  chunkSize: _chunk5UQ3UXFZjs.OUTRO_SPONSOR_PAGE_SIZE,
  sequenceDurationInFrames: _chunk5UQ3UXFZjs.OUTRO_PAGE_DURATION_FRAMES,
  logoExitFrame: _chunk5UQ3UXFZjs.OUTRO_PAGE_LOGO_EXIT_FRAME,
  logoDelayIncrement: _chunk5UQ3UXFZjs.OUTRO_PAGE_LOGO_STAGGER_FRAMES,
};
var SponsorGrid = ({ sponsors, LogoAnimations }) =>
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", {
    className: "grid justify-center items-center w-full h-full",
    style: {
      gridTemplateColumns: `repeat(${GRID_SETTINGS.columns}, minmax(0, 1fr))`,
      gridTemplateRows: `repeat(${GRID_SETTINGS.rows}, minmax(0, 1fr))`,
      gap: GRID_SETTINGS.gap,
      maxWidth: GRID_SETTINGS.containerMaxWidth,
      maxHeight: GRID_SETTINGS.containerMaxHeight,
      gridAutoRows: "1fr",
    },
    children: sponsors
      .filter((sponsor) => sponsor.logo && sponsor.logo.url)
      .map((sponsor, idx) => {
        var _a;
        return /* @__PURE__ */ _jsxruntime.jsx.call(
          void 0,
          "div",
          {
            className: "flex items-center justify-center w-full h-full",
            style: {
              aspectRatio: GRID_SETTINGS.cellAspectRatio,
              maxWidth: GRID_SETTINGS.cellMaxSize,
              maxHeight: GRID_SETTINGS.cellMaxSize,
              padding: GRID_SETTINGS.cellPadding,
            },
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkTJC2BAL4js.AnimatedImage, {
              src: sponsor.logo.url,
              alt: sponsor.name || "",
              width: "100%",
              height: "100%",
              fit: "contain",
              animation: LogoAnimations.introIn,
              exitAnimation:
                (_a = LogoAnimations.exitAnimation) != null ? _a : LogoAnimations.introOut,
              animationDelay: idx * GRID_SETTINGS.logoDelayIncrement,
              exitFrame: GRID_SETTINGS.logoExitFrame,
            }),
          },
          `${sponsor.id}_${idx}`,
        );
      }),
  });
var SixersOutro = ({ doesAccountHaveSponsors }) => {
  var _a, _b;
  const { sponsors } = _chunkTJC2BAL4js.useVideoDataContext.call(void 0);
  const { animations } = _chunkTJC2BAL4js.useAnimationContext.call(void 0);
  const LogoAnimations = animations.image.sponsor.logo;
  if (!doesAccountHaveSponsors) {
    return null;
  }
  const sponsorsArray = _chunk5UQ3UXFZjs.buildOutroSponsorSequence.call(void 0, {
    primary: (_a = sponsors == null ? void 0 : sponsors.primary) != null ? _a : [],
    general: (_b = sponsors == null ? void 0 : sponsors.general) != null ? _b : [],
  });
  const groups = _chunk5UQ3UXFZjs.chunkSponsors.call(
    void 0,
    sponsorsArray,
    GRID_SETTINGS.chunkSize,
  );
  const sequences = groups.map((group) => ({
    content: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _remotion.AbsoluteFill, {
      className: "flex flex-col justify-center items-center",
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SponsorGrid, {
        sponsors: group,
        LogoAnimations,
      }),
    }),
    durationInFrames: GRID_SETTINGS.sequenceDurationInFrames,
  }));
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkTJC2BAL4js.TransitionSeriesWrapper, {
    sequences,
    transitionType: "none",
    timing: { type: "linear", durationInFrames: 1 },
  });
};

// src/templates/variants/sixers/components/SixersBackground.tsx

var SixersBackground = () => {
  return /* @__PURE__ */ _jsxruntime.jsx.call(
    void 0,
    _chunkTJC2BAL4js.SelectTemplateBackground,
    {},
  );
};

// src/templates/variants/sixers/components/SixersMainHeader.tsx

var SixersMainHeader = () => {
  var _a, _b;
  const { layout, fontClasses } = _chunkTJC2BAL4js.useThemeContext.call(void 0);
  const { club, metadata, data } = _chunkTJC2BAL4js.useVideoDataContext.call(void 0);
  const { animations } = _chunkTJC2BAL4js.useAnimationContext.call(void 0);
  const TextAnimations = animations.text.main;
  const LogoAnimations = animations.image.main.title.logo;
  const { heights } = layout;
  const { timings } = data;
  const exitFrame = _chunkTJC2BAL4js.calculateMainHeaderExitFrame.call(void 0, timings);
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkTJC2BAL4js.VerticalHeaderTitleOnly, {
    height: heights.header,
    alignment: "center",
    Logo: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", {
      className: "w-full h-full flex justify-center items-center ",
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", {
        className: "w-full h-full flex items-center rounded-none max-h-[120px] max-w-[150px]",
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkTJC2BAL4js.AnimatedImage, {
          src: (_a = club.logo) == null ? void 0 : _a.url,
          width: "auto",
          height: "auto",
          fit: "contain",
          className: "rounded-none",
          animation: LogoAnimations.introIn,
          exitAnimation: LogoAnimations.introOut,
          exitFrame,
        }),
      }),
    }),
    Title: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkTJC2BAL4js.AnimatedText, {
      textAlign: "center",
      type: "subtitle",
      variant: "onContainerTitle",
      letterAnimation: "none",
      animation: TextAnimations.title,
      exitAnimation: TextAnimations.copyOut,
      exitFrame,
      fontFamily: (_b = fontClasses.title) == null ? void 0 : _b.family,
      className: "mt-8",
      children: metadata.title,
    }),
    Name: null,
  });
};

// src/templates/variants/sixers/components/SixersMain.tsx

var SixersMain = () => {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkZ6J5CS4Qjs.OneColumn, {
    Header: SixersMainHeader,
  });
};

// src/templates/variants/sixers/animations.ts
var templateAnimations = {
  image: {
    intro: {
      logo: {
        introIn: {
          type: "statReveal",
          duration: 15,
          delay: 5,
          easing: { type: "inOut", base: "ease" },
          custom: { distance: 50 },
        },
        introOut: {
          type: "slideOutTop",
          duration: 15,
          easing: { type: "inOut", base: "ease" },
          custom: { distance: 2e3 },
        },
        introExitFrame: 80,
      },
    },
    main: {
      title: {
        logo: {
          introIn: {
            type: "statReveal",
            duration: 15,
            delay: 5,
            easing: { type: "inOut", base: "ease" },
            custom: { distance: 50 },
          },
          introOut: {
            type: "slideOutTop",
            duration: 15,
            easing: { type: "inOut", base: "ease" },
          },
        },
      },
      item: {
        logo: {
          itemIn: {
            type: "statReveal",
            duration: 15,
            delay: 10,
            easing: { type: "inOut", base: "ease" },
            custom: { distance: 50 },
          },
          itemOut: {
            type: "slideOutTop",
            duration: 15,
            easing: { type: "inOut", base: "ease" },
          },
        },
      },
    },
    sponsor: {
      logo: {
        introIn: {
          type: "statReveal",
          duration: 15,
          delay: 5,
          easing: { type: "inOut", base: "ease" },
          custom: { distance: 50 },
        },
        introOut: {
          type: "slideOutTop",
          duration: 15,
          easing: { type: "inOut", base: "ease" },
        },
      },
    },
  },
  text: {
    intro: {
      mainTitle: {
        type: "typewriter",
        duration: 15,
        easing: { type: "inOut", base: "ease" },
        delay: 5,
        custom: { distance: 500 },
      },
      clubName: {
        type: "typewriter",
        duration: 20,
        easing: { type: "inOut", base: "ease" },
        delay: 0,
        custom: { distance: 200 },
      },
      introOut: {
        type: "slideOutRight",
        duration: 15,
        easing: { type: "inOut", base: "ease" },
        custom: { distance: 900 },
      },
      introExitFrame: 80,
    },
    main: {
      title: {
        type: "fadeInDown",
        duration: 30,
        easing: { type: "inOut", base: "ease" },
        delay: 0,
        custom: { distance: 200 },
      },
      copyIn: {
        type: "typewriter",
        duration: 10,
        easing: { type: "inOut", base: "ease" },
        delay: 200,
      },
      copyOut: {
        type: "typewriter",
        duration: 15,
        easing: { type: "inOut", base: "ease" },
        delay: 200,
      },
    },
    outro: {
      copyIn: {
        type: "typewriter",
        duration: 1e3,
        easing: { type: "inOut", base: "ease" },
        delay: 200,
      },
      copyOut: {
        type: "typewriter",
        duration: 1e3,
        easing: { type: "inOut", base: "ease" },
        delay: 200,
      },
    },
  },
  container: {
    main: {
      parent: {
        containerIn: {
          type: "none",
        },
        containerOut: {
          type: "none",
        },
      },
      itemContainer: {
        containerIn: {
          type: "slideInRight",
          easing: { type: "inOut", base: "ease" },
          duration: 15,
          custom: {
            distance: "105%",
          },
        },
        containerOut: {
          type: "slideOutLeft",
          easing: { type: "inOut", base: "ease" },
          duration: 20,
          custom: {
            distance: "105%",
          },
        },
      },
      itemContainerOuter: {
        containerIn: {
          type: "slideInLeft",
          easing: { type: "inOut", base: "ease" },
          duration: 15,
          custom: {
            distance: 200,
          },
        },
        containerOut: {
          type: "none",
        },
      },
      itemContainerInner: {
        containerIn: {
          type: "scaleIn",
          easing: { type: "inOut", base: "ease" },
          duration: 10,
          custom: {
            distance: 100,
          },
        },
        containerOut: {
          type: "none",
        },
      },
      itemContainerSecondary: {
        containerIn: {
          type: "slideInRight",
          easing: { type: "inOut", base: "ease" },
          duration: 15,
          custom: {
            distance: 200,
          },
        },
        containerOut: {
          type: "none",
        },
      },
    },
  },
  transition: {
    Main: {
      type: "none",
      direction: "none",
      durationInFrames: 15,
    },
  },
};

// src/templates/variants/sixers/index.tsx

var Sixers = ({ data }) => {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkTJC2BAL4js.BaseTemplate, {
    data,
    settings: basicTheme,
    introComponent: SixersIntro,
    outroComponent: SixersOutro,
    backgroundComponent: SixersBackground,
    mainComponentLayout: SixersMain,
    animations: templateAnimations,
  });
};

exports.Sixers = Sixers;
//# sourceMappingURL=sixers-YN5SJGSG.js.map
