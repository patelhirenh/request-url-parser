/**
 * Brand configurations for GAM URL validation.
 * Each brand defines its networkCode, adUnitName, and expected cust_params keys.
 *
 * expectedCustParams: Keys that MUST be in cust_params (page-level targeting)
 * optionalCustParams: Keys that MAY be present depending on page context
 *
 * Note: imgcnt, pcnt are slot-level forward KVPs (appear in prev_scp, not cust_params)
 * Note: search, slug, topics are contextual (may be absent on certain page types)
 */

const BRAND_CONFIGS = {
  "96fm": {
    adUnitName: "d.96fm.ie",
    networkCode: 3048,
    family: "radio",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "prmtvvid", "prmtvwid", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  c103: {
    adUnitName: "d.c103.ie",
    networkCode: 3048,
    family: "radio",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "prmtvvid", "prmtvwid", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  californiapost_android: {
    adUnitName: "d.californiapost.app.android",
    networkCode: 5850,
    family: "us",
    expectedCustParams: [
      "page_type", "path", "section", "environment",
      "adlib", "albranch", "pageviewId", "prmtvsdk", "puid", "prmtvsid",
      "prmtvwid", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["authors", "content", "imgcnt", "arcspan_c", "psg"],
    validContentTypes: { article: "article", section: "home", homepage: "home" },
    contentTypeKey: "page_type",
  },
  californiapost_ios: {
    adUnitName: "d.californiapost.app.ios",
    networkCode: 5850,
    family: "us",
    expectedCustParams: [
      "page_type", "path", "section", "environment",
      "adlib", "albranch", "pageviewId", "prmtvsdk", "puid", "prmtvsid",
      "prmtvwid", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["authors", "content", "imgcnt", "arcspan_c", "psg"],
    validContentTypes: { article: "article", section: "home", homepage: "home" },
    contentTypeKey: "page_type",
  },
  dreamteamfc: {
    adUnitName: "d.dreamteamfc",
    networkCode: 3048,
    family: "sun",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "prmtvvid", "prmtvwid",
      "log", "om_v_id", "kw", "cppid", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  dreamteamfc_android: {
    adUnitName: "d.dreamteamfc.app.android",
    networkCode: 3048,
    family: "sun",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "prmtvvid", "prmtvwid",
      "log", "om_v_id", "kw", "cppid", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  dreamteamfc_ios: {
    adUnitName: "d.dreamteamfc.app.ios",
    networkCode: 3048,
    family: "sun",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "prmtvvid", "prmtvwid",
      "log", "om_v_id", "kw", "cppid", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  fm104: {
    adUnitName: "d.fm104.ie",
    networkCode: 3048,
    family: "radio",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "prmtvvid", "prmtvwid", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  irishsun: {
    adUnitName: "d.thesun.ireland",
    networkCode: 3048,
    family: "sun",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "prmtvvid", "prmtvwid",
      "log", "om_v_id", "kw", "cppid", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  live95fm: {
    adUnitName: "d.live95fm.ie",
    networkCode: 3048,
    family: "radio",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "prmtvvid", "prmtvwid", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  lmfm: {
    adUnitName: "d.lmfm.ie",
    networkCode: 3048,
    family: "radio",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "prmtvvid", "prmtvwid", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  newskit: {
    adUnitName: "d.newskit",
    networkCode: 3048,
    family: "times",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "ra", "prmtvvid", "prmtvwid",
      "log", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  nypost_ios: {
    adUnitName: "d.nypost.app.ios",
    networkCode: 5850,
    family: "us",
    expectedCustParams: [
      "page_type", "path", "section", "environment",
      "adlib", "albranch", "pageviewId", "prmtvsdk", "puid", "prmtvsid",
      "prmtvwid", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["authors", "content", "imgcnt", "arcspan_c", "psg"],
    validContentTypes: { article: "article", section: "home", homepage: "home" },
    contentTypeKey: "page_type",
  },
  onic: {
    adUnitName: "d.onic",
    networkCode: 3048,
    family: "sun",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "prmtvvid", "prmtvwid",
      "log", "om_v_id", "kw", "cppid", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  pagesix: {
    adUnitName: "d.pagesix",
    adUnitVariants: ["pagesix.desktop", "pagesix.mobile"],
    networkCode: 5850,
    family: "us",
    adStacks: {
      "ncu-ad-manager": {
        adUnitName: "d.pagesix",
        adUnitVariants: ["pagesix.desktop", "pagesix.mobile"],
        expectedCustParams: [
          "page_type", "path", "section", "environment",
          "adlib", "albranch", "pageviewId", "prmtvsdk", "puid", "testgroup"
        ],
        optionalCustParams: [
          "authors", "content", "imgcnt", "arcspan_c", "psg",
          "prmtvsid", "prmtvwid", "om_v_id", "kw",
          "site", "ref", "video", "nckey_userGroup", "permutive",
          "ptime", "alReferrer", "alReferrerCat", "connection", "consent",
          "RAMPID", "li-module-enabled", "prmtvctx", "arcspan_pps"
        ],
        contentTypeKey: "page_type",
        validContentTypes: { article: "article", section: "home", homepage: "home" },
      },
      "minutemedia": {
        adUnitPattern: "Ind-Page6",
        expectedCustParams: [
          "pageViewId", "source", "source_version", "permutive"
        ],
        optionalCustParams: [
          "userGroups", "iauHPSpotId", "assetGroupId", "isSliding",
          "slot", "topSpotId", "intent_iq_group", "sessionid", "ENC_UA"
        ],
        contentTypeKey: null,
        validContentTypes: {},
      },
    },
    expectedCustParams: [
      "page_type", "path", "section", "environment",
      "adlib", "albranch", "pageviewId", "prmtvsdk", "puid", "testgroup"
    ],
    optionalCustParams: [
      "authors", "content", "imgcnt", "arcspan_c", "psg",
      "prmtvsid", "prmtvwid", "om_v_id", "kw",
      "site", "ref", "video", "nckey_userGroup", "permutive",
      "ptime", "alReferrer", "alReferrerCat", "connection", "consent",
      "RAMPID", "li-module-enabled", "prmtvctx", "arcspan_pps"
    ],
    validContentTypes: { article: "article", section: "home", homepage: "home" },
    contentTypeKey: "page_type",
  },
  nypost: {
    adUnitName: "d.nypost",
    adUnitVariants: ["post.desktop", "post.mobile"],
    networkCode: 5850,
    family: "us",
    adStacks: {
      "ncu-ad-manager": {
        adUnitName: "d.nypost",
        adUnitVariants: ["post.desktop", "post.mobile"],
        expectedCustParams: [
          "page_type", "path", "section", "environment",
          "adlib", "albranch", "pageviewId", "prmtvsdk", "puid", "testgroup"
        ],
        optionalCustParams: [
          "authors", "content", "imgcnt", "arcspan_c", "psg",
          "prmtvsid", "prmtvwid", "om_v_id", "kw",
          "site", "ref", "video", "nckey_userGroup", "permutive",
          "ptime", "alReferrer", "alReferrerCat", "connection", "consent",
          "RAMPID", "li-module-enabled", "prmtvctx", "arcspan_pps"
        ],
        contentTypeKey: "page_type",
        validContentTypes: { article: "article", section: "home", homepage: "home" },
      },
      "minutemedia": {
        adUnitPattern: "Ind-nypost",
        expectedCustParams: [
          "pageViewId", "source", "source_version", "permutive"
        ],
        optionalCustParams: [
          "userGroups", "iauHPSpotId", "assetGroupId", "isSliding",
          "slot", "topSpotId", "intent_iq_group", "sessionid", "ENC_UA"
        ],
        contentTypeKey: null,
        validContentTypes: {},
      },
    },
    expectedCustParams: [
      "page_type", "path", "section", "environment",
      "adlib", "albranch", "pageviewId", "prmtvsdk", "puid", "testgroup"
    ],
    optionalCustParams: [
      "authors", "content", "imgcnt", "arcspan_c", "psg",
      "prmtvsid", "prmtvwid", "om_v_id", "kw",
      "site", "ref", "video", "nckey_userGroup", "permutive",
      "ptime", "alReferrer", "alReferrerCat", "connection", "consent",
      "RAMPID", "li-module-enabled", "prmtvctx", "arcspan_pps"
    ],
    validContentTypes: { article: "article", section: "home", homepage: "home" },
    contentTypeKey: "page_type",
  },
  decider: {
    adUnitName: "d.decider",
    adUnitVariants: ["decider.desktop", "decider.mobile"],
    networkCode: 5850,
    family: "us",
    adStacks: {
      "ncu-ad-manager": {
        adUnitName: "d.decider",
        adUnitVariants: ["decider.desktop", "decider.mobile"],
        expectedCustParams: [
          "page_type", "path", "section", "environment",
          "adlib", "albranch", "pageviewId", "prmtvsdk", "puid", "testgroup"
        ],
        optionalCustParams: [
          "authors", "content", "imgcnt", "arcspan_c", "psg",
          "prmtvsid", "prmtvwid", "om_v_id", "kw",
          "site", "ref", "video", "nckey_userGroup", "permutive",
          "ptime", "alReferrer", "alReferrerCat", "connection", "consent",
          "RAMPID", "li-module-enabled", "prmtvctx", "arcspan_pps"
        ],
        contentTypeKey: "page_type",
        validContentTypes: { article: "article", section: "home", homepage: "home" },
      },
      "minutemedia": {
        adUnitPattern: "Ind-decider",
        expectedCustParams: [
          "pageViewId", "source", "source_version", "permutive"
        ],
        optionalCustParams: [
          "userGroups", "iauHPSpotId", "assetGroupId", "isSliding",
          "slot", "topSpotId", "intent_iq_group", "sessionid", "ENC_UA"
        ],
        contentTypeKey: null,
        validContentTypes: {},
      },
    },
    expectedCustParams: [
      "page_type", "path", "section", "environment",
      "adlib", "albranch", "pageviewId", "prmtvsdk", "puid", "testgroup"
    ],
    optionalCustParams: [
      "authors", "content", "imgcnt", "arcspan_c", "psg",
      "prmtvsid", "prmtvwid", "om_v_id", "kw",
      "site", "ref", "video", "nckey_userGroup", "permutive",
      "ptime", "alReferrer", "alReferrerCat", "connection", "consent",
      "RAMPID", "li-module-enabled", "prmtvctx", "arcspan_pps"
    ],
    validContentTypes: { article: "article", section: "home", homepage: "home" },
    contentTypeKey: "page_type",
  },
  q102: {
    adUnitName: "d.q102.ie",
    networkCode: 3048,
    family: "radio",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "prmtvvid", "prmtvwid", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  scottishsun: {
    adUnitName: "d.thesun.scotland",
    networkCode: 3048,
    family: "sun",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "prmtvvid", "prmtvwid",
      "log", "om_v_id", "kw", "cppid", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  sun: {
    adUnitName: "d.thesun",
    networkCode: 3048,
    family: "sun",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "prmtvvid", "prmtvwid",
      "log", "om_v_id", "kw", "cppid", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  sun_android: {
    adUnitName: "d.thesun.app.android",
    networkCode: 3048,
    family: "sun",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "prmtvvid", "prmtvwid",
      "log", "om_v_id", "kw", "cppid", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  sun_ios: {
    adUnitName: "d.thesun.app.ios",
    networkCode: 3048,
    family: "sun",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "prmtvvid", "prmtvwid",
      "log", "om_v_id", "kw", "cppid", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  suncom: {
    adUnitName: "d.thesun.com",
    networkCode: 3048,
    family: "sun",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "prmtvvid", "prmtvwid",
      "log", "om_v_id", "kw", "cppid", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  talksport: {
    adUnitName: "d.talksport",
    networkCode: 3048,
    family: "talksport",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "puid", "prmtvvid", "prmtvwid",
      "cc", "om_v_id", "kw", "cppid", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  talktv: {
    adUnitName: "d.talktv",
    networkCode: 3048,
    family: "talksport",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "puid", "prmtvvid", "prmtvwid",
      "cc", "om_v_id", "kw", "cppid", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  times_android: {
    adUnitName: "thetimes.mob.android",
    networkCode: 3048,
    family: "times",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "ra", "prmtvvid", "prmtvwid",
      "log", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  times_holidays: {
    adUnitName: "d.thetimes.co.uk",
    networkCode: 3048,
    family: "times",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "ra", "prmtvvid", "prmtvwid",
      "log", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  times_ios: {
    adUnitName: "thetimes.mob.ios",
    networkCode: 3048,
    family: "times",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "ra", "prmtvvid", "prmtvwid",
      "log", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  times_money_mentor: {
    adUnitName: "d.thetimes.co.uk/money_mentor",
    networkCode: 3048,
    family: "times",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "ra", "prmtvvid", "prmtvwid",
      "log", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  times_radio: {
    adUnitName: "d.thetimes.co.uk",
    networkCode: 3048,
    family: "times",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "ra", "prmtvvid", "prmtvwid",
      "log", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  times_render: {
    adUnitName: "d.thetimes.co.uk",
    networkCode: 3048,
    family: "times",
    expectedCustParams: [
      "cont_type", "path", "section",
      "adlib", "albranch",
      "pageviewId", "prmtvsdk", "ra", "prmtvvid", "prmtvwid",
      "log", "testgroup"
    ],
    optionalCustParams: [
      "article_type", "sec_id", "siteVersion", "env", "kw",
      "search", "slug", "topics", "imgcnt", "pcnt",
      "alReferrer", "alReferrerCat", "cppid", "poll", "connection",
      "consent", "business", "branch", "cc", "permutive", "puid",
      "prmtvsid", "prmtvctx", "prmtvwid", "om_v_id"
    ],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  times_render_us: {
    adUnitName: "d.thetimes.co.uk",
    networkCode: 3048,
    family: "times",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "ra", "prmtvvid", "prmtvwid",
      "log", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics", "imgcnt", "pcnt"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  tls: {
    adUnitName: "tls.thetimes.co.uk",
    networkCode: 3048,
    family: "tls",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "puid", "prmtvvid", "prmtvwid",
      "log", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics"],
    validContentTypes: { article: "article", section: "home", homepage: "home" },
    contentTypeKey: "cont_type",
  },
  u105: {
    adUnitName: "d.u105",
    networkCode: 3048,
    family: "radio",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "prmtvvid", "prmtvwid", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
  virgin_radio: {
    adUnitName: "d.virginradio",
    networkCode: 3048,
    family: "radio",
    expectedCustParams: [
      "article_type", "cont_type", "path", "sec_id", "section",
      "siteVersion", "env", "adlib", "albranch",
      "pageviewId", "prmtvsdk", "prmtvvid", "prmtvwid", "om_v_id", "kw", "testgroup"
    ],
    optionalCustParams: ["search", "slug", "topics"],
    validContentTypes: { article: "art", section: "sec", homepage: "sec" },
    contentTypeKey: "cont_type",
  },
};

/**
 * Builds a reverse lookup: adUnitName → brand name(s)
 */
const AD_UNIT_TO_BRAND = {};
for (const [brand, config] of Object.entries(BRAND_CONFIGS)) {
  const key = config.adUnitName;
  if (!AD_UNIT_TO_BRAND[key]) {
    AD_UNIT_TO_BRAND[key] = [];
  }
  AD_UNIT_TO_BRAND[key].push(brand);
}
