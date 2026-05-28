/**
 * GAM URL Validator
 * Validates parsed GAM request URLs against brand-specific configurations.
 */

const GAMValidator = {
  /**
   * Extract network code and ad unit name from any GAM request format.
   * Handles: iu_parts (comma-separated), iu (slash-separated), slotname (slash-separated)
   */
  extractAdUnitInfo(params) {
    let iuParts = params.iu_parts;
    let iu = params.iu;
    let slotname = params.slotname;

    let networkCode = null;
    let adUnitName = null;
    let source = null;
    let raw = "";

    if (iuParts) {
      // Comma-separated format: "3048,d.thesun,news,uknews"
      raw = typeof iuParts === "string" ? iuParts : iuParts.toString();
      const parts = raw.split(",");
      if (parts.length >= 2) {
        networkCode = parts[0].trim();
        if (networkCode.includes(":")) {
          const codeParts = networkCode.split(":");
          for (const cp of codeParts) {
            if (cp === "3048" || cp === "5850") { networkCode = cp; break; }
          }
        }
        adUnitName = parts[1].trim();
      }
      source = "iu_parts";
    } else if (iu || slotname) {
      // Slash-separated format: "/3048/d.thesun/news/uknews"
      raw = typeof (iu || slotname) === "string" ? (iu || slotname) : (iu || slotname).toString();
      const parts = raw.replace(/^\//, "").split("/");
      if (parts.length >= 2) {
        networkCode = parts[0].trim();
        adUnitName = parts[1].trim();
      }
      source = iu ? "iu" : "slotname";
    }

    return { networkCode, adUnitName, source, raw };
  },

  /**
   * Detect if this is a video ad request.
   */
  isVideoRequest(params) {
    return params.env === "vp" ||
      params.output === "xml_vast4" ||
      params.output === "xml_vmap1" ||
      !!params.vpos ||
      !!params.vid_d;
  },

  /**
   * Detect brand from parsed URL data.
   * Uses iu_parts parameter to extract networkCode and adUnitName.
   * Returns { brand, config } or null if not detected.
   */
  detectBrand(parsedData) {
    const params = parsedData.params;

    const adInfo = this.extractAdUnitInfo(params);
    let networkCode = adInfo.networkCode;
    let adUnitName = adInfo.adUnitName;

    // Handle edge case like "d.thetimes.co.uk/money_mentor" where adUnit includes a slash
    if (adUnitName && !AD_UNIT_TO_BRAND[adUnitName]) {
      // Try combining with next segment from raw
      let parts;
      if (adInfo.source === "iu_parts") {
        parts = adInfo.raw.split(",");
      } else {
        parts = adInfo.raw.replace(/^\//, "").split("/");
      }
      if (parts.length >= 3) {
        const combined = parts[1].trim() + "/" + parts[2].trim();
        if (AD_UNIT_TO_BRAND[combined]) {
          adUnitName = combined;
        }
      }
    }

    // Primary lookup by adUnitName
    let matchingBrands = adUnitName ? AD_UNIT_TO_BRAND[adUnitName] : null;

    // Fallback: detect brand from 'url' parameter (the page URL in the GAM request)
    if (!matchingBrands || matchingBrands.length === 0) {
      const fallbackBrand = this.detectBrandFromPageUrl(params);
      if (fallbackBrand) {
        return {
          brand: fallbackBrand,
          candidates: [fallbackBrand],
          config: BRAND_CONFIGS[fallbackBrand],
          networkCode: networkCode || "unknown",
          adUnitName: adUnitName || "unknown",
          detectedVia: "url",
        };
      }
      return null;
    }

    // If multiple brands share same adUnitName (e.g., times_render, times_radio, times_holidays)
    // try to narrow down using other signals
    let brandName = matchingBrands[0];
    if (matchingBrands.length > 1) {
      // Use page URL to narrow down among candidates
      const urlBrand = this.detectBrandFromPageUrl(params);
      if (urlBrand && matchingBrands.includes(urlBrand)) {
        brandName = urlBrand;
      } else {
        // Use ad unit section path to disambiguate
        let sectionParts = [];
        if (adInfo.source === "iu_parts") {
          sectionParts = adInfo.raw.split(",").slice(2);
        } else if (adInfo.source === "iu" || adInfo.source === "slotname") {
          sectionParts = adInfo.raw.replace(/^\//, "").split("/").slice(2);
        }
        const iuSection = sectionParts.join("/").toLowerCase();
        const urlParam = params.url ? params.url.toString() : "";
        for (const candidate of matchingBrands) {
          // Check if section/URL path hints at a specific brand
          if (candidate === "times_radio" && (iuSection.includes("radio") || urlParam.includes("radio"))) {
            brandName = candidate;
            break;
          }
          if (candidate === "times_holidays" && (iuSection.includes("holiday") || urlParam.includes("holiday") || urlParam.includes("travel"))) {
            brandName = candidate;
            break;
          }
          if (candidate === "times_render_us" && urlParam.includes("/us/")) {
            brandName = candidate;
            break;
          }
        }
        // Default to times_render for generic thetimes.com pages
        if (brandName === matchingBrands[0] && matchingBrands.includes("times_render")) {
          brandName = "times_render";
        }
      }

      return {
        brand: brandName,
        candidates: matchingBrands,
        config: BRAND_CONFIGS[brandName],
        networkCode,
        adUnitName,
        detectedVia: "iu_parts+disambiguation",
      };
    }

    return {
      brand: brandName,
      candidates: [brandName],
      config: BRAND_CONFIGS[brandName],
      networkCode,
      adUnitName,
    };
  },

  /**
   * Fallback: detect brand from the 'url' or page host in the GAM request params.
   */
  detectBrandFromPageUrl(params) {
    // The GAM request often has a 'url' parameter with the page URL
    let pageUrl = params.url;
    if (!pageUrl) return null;
    if (typeof pageUrl !== "string") pageUrl = pageUrl.toString();

    // Domain-to-brand mapping for fallback detection
    const domainBrandMap = {
      "thesun.co.uk": "sun",
      "thesun.com": "suncom",
      "thescottishsun.co.uk": "scottishsun",
      "thesun.ie": "irishsun",
      "thetimes.com": "times_render",
      "thetimes.co.uk": "times_render",
      "pagesix.com": "pagesix",
      "nypost.com": "nypost",
      "decider.com": "decider",
      "talksport.com": "talksport",
      "talktv.com": "talktv",
      "dreamteamfc.com": "dreamteamfc",
      "virginradio.co.uk": "virgin_radio",
      "timesradio.com": "times_radio",
      "thetls.co.uk": "tls",
    };

    // Path-based overrides for brands sharing same domain
    const pathOverrides = [
      { domain: "thetimes.com", pathMatch: "/travel", brand: "times_holidays" },
      { domain: "thetimes.co.uk", pathMatch: "/travel", brand: "times_holidays" },
      { domain: "thetimes.com", pathMatch: "/radio", brand: "times_radio" },
      { domain: "thetimes.co.uk", pathMatch: "/radio", brand: "times_radio" },
      { domain: "thetimes.com", pathMatch: "/money-mentor", brand: "times_money_mentor" },
      { domain: "thetimes.co.uk", pathMatch: "/money-mentor", brand: "times_money_mentor" },
    ];

    try {
      const urlObj = new URL(pageUrl);
      const hostname = urlObj.hostname.replace(/^www\./, "");
      const pathname = urlObj.pathname.toLowerCase();

      // Check path overrides first (more specific)
      for (const override of pathOverrides) {
        if ((hostname === override.domain || hostname.endsWith("." + override.domain)) &&
            pathname.startsWith(override.pathMatch)) {
          return override.brand;
        }
      }

      for (const [domain, brand] of Object.entries(domainBrandMap)) {
        if (hostname === domain || hostname.endsWith("." + domain)) {
          return brand;
        }
      }
    } catch {
      // Not a valid URL, try substring match
      for (const [domain, brand] of Object.entries(domainBrandMap)) {
        if (pageUrl.includes(domain)) {
          return brand;
        }
      }
    }
    return null;
  },

  /**
   * Detect which ad stack a request is using for brands with multiple stacks.
   * Returns the stack config override or null if using default.
   */
  detectAdStack(parsedData, config) {
    if (!config.adStacks) return null;

    const params = parsedData.params;
    const adInfo = this.extractAdUnitInfo(params);
    const raw = adInfo.raw || "";

    // Check if ad unit info matches a stack pattern
    if (raw) {
      for (const [stackName, stackConfig] of Object.entries(config.adStacks)) {
        if (stackConfig.adUnitPattern && raw.includes(stackConfig.adUnitPattern)) {
          return { name: stackName, config: stackConfig };
        }
        if (stackConfig.adUnitName && raw.includes(stackConfig.adUnitName)) {
          return { name: stackName, config: stackConfig };
        }
        // Check platform variants (e.g., pagesix.desktop, post.mobile)
        if (stackConfig.adUnitVariants) {
          for (const variant of stackConfig.adUnitVariants) {
            if (raw.includes(variant)) {
              return { name: stackName, config: stackConfig };
            }
          }
        }
      }
    }

    // If doesn't match any stack pattern, check if it matches the default or variants
    if (raw) {
      const matchesDefault = raw.includes(config.adUnitName);
      const matchesVariant = config.adUnitVariants && config.adUnitVariants.some(v => raw.includes(v));
      if (matchesDefault || matchesVariant) {
        const ncuStack = config.adStacks["ncu-ad-manager"];
        if (ncuStack) return { name: "ncu-ad-manager", config: ncuStack };
      }
    }

    // If detected via URL fallback and has "Independent" or similar non-standard pattern
    if (raw && (raw.includes("Independent") || raw.includes("Ind-"))) {
      const mmStack = config.adStacks["minutemedia"];
      if (mmStack) return { name: "minutemedia", config: mmStack };
    }

    return null;
  },

  /**
   * Run all validation checks against a parsed GAM URL for a specific brand.
   * Returns an array of validation results.
   */
  validate(parsedData, brandName) {
    const config = BRAND_CONFIGS[brandName];
    if (!config) {
      return [{ rule: "Brand Config", status: "error", message: `No config found for brand: ${brandName}` }];
    }

    const params = parsedData.params;
    const isVideo = this.isVideoRequest(params);

    // Detect ad stack variant
    const adStack = this.detectAdStack(parsedData, config);
    const effectiveConfig = adStack
      ? { ...config, ...adStack.config, _stackName: adStack.name }
      : config;

    const results = [];

    // Show request type
    if (isVideo) {
      const vpos = params.vpos || "unknown";
      const output = params.output || "unknown";
      results.push({
        rule: "Request Type",
        status: "info",
        message: `Video ad request (vpos=${vpos}, output=${output}) — cust_params validation uses relaxed rules`,
      });
    }

    // Show which ad stack was detected
    if (adStack) {
      results.push({
        rule: "Ad Stack",
        status: "info",
        message: `Detected ad stack: ${adStack.name}`,
      });
    }

    // 1. Validate Network Code
    results.push(this.validateNetworkCode(parsedData, config));

    // 2. Validate Ad Unit Name (skip fail for alt stacks, show info instead)
    if (adStack && adStack.name !== "ncu-ad-manager") {
      const adInfo = this.extractAdUnitInfo(params);
      results.push({
        rule: "Ad Unit Name",
        status: "info",
        message: `Using ${adStack.name} stack: ad unit path "${adInfo.raw}"`,
      });
    } else {
      results.push(this.validateAdUnitName(parsedData, config));
    }

    // 3. Validate cust_params presence (using effective config)
    // For video requests, use relaxed rules (INFO instead of FAIL for missing keys)
    if (isVideo) {
      results.push(...this.validateCustParamsVideo(parsedData, effectiveConfig));
    } else {
      results.push(...this.validateCustParams(parsedData, effectiveConfig));
    }

    // 4. Validate content type (skip for stacks without contentTypeKey)
    if (effectiveConfig.contentTypeKey) {
      results.push(this.validateContentType(parsedData, effectiveConfig));
    }

    // 5. Validate testgroup format
    results.push(this.validateTestGroup(parsedData, effectiveConfig));

    // 6. Validate prev_scp pos value (skip for video — uses cust_params pos instead)
    if (!isVideo) {
      results.push(this.validatePrevScpPos(parsedData, effectiveConfig, brandName));
    } else {
      // Video ads have pos in cust_params directly
      results.push(this.validateVideoPos(parsedData));
    }

    // 7. Validate correlator presence
    results.push(this.validateCorrelator(parsedData));

    // 8. Validate prev_iu_szs and dids (skip for video requests)
    if (!isVideo) {
      results.push(this.validatePrevIuSzsAndDids(parsedData));
    }

    return results;
  },

  validateNetworkCode(parsedData, config) {
    const params = parsedData.params;
    const adInfo = this.extractAdUnitInfo(params);
    const expectedCode = String(config.networkCode);

    if (adInfo.networkCode === expectedCode) {
      return { rule: "Network Code", status: "pass", message: `Correct: ${expectedCode} (via ${adInfo.source || "unknown"})` };
    }
    if (adInfo.networkCode && adInfo.raw.includes(expectedCode)) {
      return { rule: "Network Code", status: "pass", message: `Correct: ${expectedCode}` };
    }
    return { rule: "Network Code", status: "fail", message: `Expected ${expectedCode}, found "${adInfo.networkCode || ""}" (source: ${adInfo.source || "none"})` };
  },

  validateAdUnitName(parsedData, config) {
    const params = parsedData.params;
    const adInfo = this.extractAdUnitInfo(params);
    let foundAdUnit = adInfo.adUnitName || "";

    // Handle combined names like d.thetimes.co.uk/money_mentor
    if (foundAdUnit && foundAdUnit !== config.adUnitName) {
      let parts;
      if (adInfo.source === "iu_parts") {
        parts = adInfo.raw.split(",");
      } else {
        parts = adInfo.raw.replace(/^\//, "").split("/");
      }
      if (parts.length >= 3) {
        const combined = parts[1].trim() + "/" + parts[2].trim();
        if (combined === config.adUnitName) {
          foundAdUnit = combined;
        }
      }
    }

    if (foundAdUnit === config.adUnitName) {
      return { rule: "Ad Unit Name", status: "pass", message: `Correct: ${config.adUnitName}` };
    }

    // Check platform variants (e.g., pagesix.desktop, post.mobile)
    const variants = config.adUnitVariants || [];
    if (variants.includes(foundAdUnit)) {
      return { rule: "Ad Unit Name", status: "pass", message: `Correct (platform variant): ${foundAdUnit}` };
    }

    return { rule: "Ad Unit Name", status: "fail", message: `Expected "${config.adUnitName}"${variants.length ? " or variants: " + variants.join(", ") : ""}, found "${foundAdUnit}" (source: ${adInfo.source || "none"})` };
  },

  validateCustParams(parsedData, config) {
    const results = [];
    const params = parsedData.params;

    // cust_params could be a URLSearchParams object or a string
    let custParams = params.cust_params;
    let custParamKeys = [];

    if (custParams instanceof URLSearchParams) {
      custParamKeys = Array.from(custParams.keys());
    } else if (typeof custParams === "string") {
      // Could be semicolon or & delimited
      const normalized = custParams.replace(/;/g, "&");
      const sp = new URLSearchParams(normalized);
      custParamKeys = Array.from(sp.keys());
    } else if (custParams && typeof custParams === "object") {
      custParamKeys = Object.keys(custParams);
    }

    if (custParamKeys.length === 0) {
      results.push({
        rule: "Cust Params",
        status: "warn",
        message: "No cust_params found in URL",
      });
      return results;
    }

    const expected = config.expectedCustParams || [];
    const optional = config.optionalCustParams || [];
    const present = [];
    const missing = [];

    for (const key of expected) {
      if (custParamKeys.includes(key)) {
        present.push(key);
      } else {
        missing.push(key);
      }
    }

    // Check optional keys
    const optionalMissing = [];
    for (const key of optional) {
      if (!custParamKeys.includes(key)) {
        optionalMissing.push(key);
      }
    }

    // Extra keys not in expected or optional
    const allKnown = [...expected, ...optional];
    const extra = custParamKeys.filter((k) => !allKnown.includes(k));

    if (missing.length === 0) {
      results.push({
        rule: "Cust Params (Required Keys)",
        status: "pass",
        message: `All ${expected.length} required keys present: ${present.join(", ")}`,
      });
    } else {
      results.push({
        rule: "Cust Params (Required Keys)",
        status: "fail",
        message: `Missing ${missing.length}/${expected.length} keys: ${missing.join(", ")}<br>Present: ${present.join(", ")}`,
        details: { present, missing },
      });
    }

    // Check which optional keys are present
    const optionalPresent = optional.filter((k) => custParamKeys.includes(k));

    if (optionalMissing.length > 0) {
      let msg = `${optionalMissing.length} optional key(s) not present: ${optionalMissing.join(", ")}`;
      if (optionalPresent.length > 0) {
        msg += `<br>Present: ${optionalPresent.join(", ")}`;
      }
      results.push({
        rule: "Cust Params (Optional Keys)",
        status: "info",
        message: msg,
      });
    } else if (optionalPresent.length > 0) {
      results.push({
        rule: "Cust Params (Optional Keys)",
        status: "pass",
        message: `All ${optionalPresent.length} optional keys present: ${optionalPresent.join(", ")}`,
      });
    }

    if (extra.length > 0) {
      results.push({
        rule: "Cust Params (Extra Keys)",
        status: "info",
        message: `${extra.length} additional key(s): ${extra.join(", ")}`,
      });
    }

    return results;
  },

  /**
   * Relaxed cust_params validation for video ad requests.
   * Video requests typically only have cont_type + video-specific keys.
   */
  validateCustParamsVideo(parsedData, config) {
    const results = [];
    const params = parsedData.params;

    let custParams = params.cust_params;
    let custParamKeys = [];

    if (custParams instanceof URLSearchParams) {
      custParamKeys = Array.from(custParams.keys());
    } else if (typeof custParams === "string") {
      const normalized = custParams.replace(/;/g, "&");
      const sp = new URLSearchParams(normalized);
      custParamKeys = Array.from(sp.keys());
    } else if (custParams && typeof custParams === "object") {
      custParamKeys = Object.keys(custParams);
    }

    if (custParamKeys.length === 0) {
      results.push({
        rule: "Cust Params (Video)",
        status: "warn",
        message: "No cust_params found in video request",
      });
      return results;
    }

    // For video, only cont_type is truly expected; rest are video-specific
    const videoExpected = ["cont_type"];
    const videoOptional = [
      "permutive", "pos", "vid", "subscriber", "refresh", "resized",
      "swipe_count", "features", "gdpr_consent", "testgroup",
      "cat_brandsafety", "cat_emotion", "cat_ents", "cat_iab", "cat_sent",
      "illu_gam", "id", "fr", "ias-kw",
      "hb_cache_host", "hb_uuid", "hb_dsp", "hb_adomain", "hb_format",
      "hb_size", "hb_pb", "hb_adid", "hb_bidder",
    ];

    const present = videoExpected.filter((k) => custParamKeys.includes(k));
    const missing = videoExpected.filter((k) => !custParamKeys.includes(k));

    if (missing.length === 0) {
      results.push({
        rule: "Cust Params (Video - Required)",
        status: "pass",
        message: `Required key(s) present: ${present.join(", ")}`,
      });
    } else {
      results.push({
        rule: "Cust Params (Video - Required)",
        status: "info",
        message: `Missing video key(s): ${missing.join(", ")} (may be acceptable for some video formats)`,
      });
    }

    // Show video-specific keys present
    const videoKeysPresent = custParamKeys.filter((k) => !videoExpected.includes(k));
    if (videoKeysPresent.length > 0) {
      results.push({
        rule: "Cust Params (Video - Keys)",
        status: "info",
        message: `${videoKeysPresent.length} video/prebid key(s): ${videoKeysPresent.join(", ")}`,
      });
    }

    return results;
  },

  /**
   * Validate pos value in cust_params for video requests.
   */
  validateVideoPos(parsedData) {
    const params = parsedData.params;
    let custParams = params.cust_params;
    let posValue = null;

    if (custParams instanceof URLSearchParams) {
      posValue = custParams.get("pos");
    } else if (typeof custParams === "string") {
      const normalized = custParams.replace(/;/g, "&");
      const sp = new URLSearchParams(normalized);
      posValue = sp.get("pos");
    } else if (custParams && typeof custParams === "object") {
      posValue = custParams.pos;
    }

    if (posValue) {
      return { rule: "Video Slot Position", status: "pass", message: `pos="${posValue}" (in cust_params)` };
    }
    return { rule: "Video Slot Position", status: "info", message: "No pos value in cust_params for video request" };
  },

  validateContentType(parsedData, config) {
    const params = parsedData.params;
    let custParams = params.cust_params;
    let contentTypeValue = null;
    const contentTypeKey = config.contentTypeKey;

    if (custParams instanceof URLSearchParams) {
      contentTypeValue = custParams.get(contentTypeKey);
    } else if (typeof custParams === "string") {
      const normalized = custParams.replace(/;/g, "&");
      const sp = new URLSearchParams(normalized);
      contentTypeValue = sp.get(contentTypeKey);
    } else if (custParams && typeof custParams === "object") {
      contentTypeValue = custParams[contentTypeKey];
    }

    if (!contentTypeValue) {
      return { rule: "Content Type", status: "warn", message: `Key "${contentTypeKey}" not found in cust_params` };
    }

    const validValues = Object.values(config.validContentTypes);
    if (validValues.includes(contentTypeValue)) {
      const pageType = Object.entries(config.validContentTypes).find(([, v]) => v === contentTypeValue);
      return { rule: "Content Type", status: "pass", message: `Valid: ${contentTypeKey}=${contentTypeValue} (${pageType ? pageType[0] : "matched"})` };
    }

    return {
      rule: "Content Type",
      status: "fail",
      message: `Invalid ${contentTypeKey}="${contentTypeValue}". Expected one of: ${validValues.join(", ")}`,
    };
  },

  validateTestGroup(parsedData, config) {
    const params = parsedData.params;
    let custParams = params.cust_params;
    let testgroupValue = null;

    if (custParams instanceof URLSearchParams) {
      testgroupValue = custParams.get("testgroup");
    } else if (typeof custParams === "string") {
      const normalized = custParams.replace(/;/g, "&");
      const sp = new URLSearchParams(normalized);
      testgroupValue = sp.get("testgroup");
    } else if (custParams && typeof custParams === "object") {
      testgroupValue = custParams["testgroup"];
    }

    if (!testgroupValue || testgroupValue === "null" || testgroupValue === "") {
      return { rule: "Test Group", status: "info", message: "testgroup is empty/null (acceptable)" };
    }

    const validPattern = /^[1-9]$|^[1-9][0-9]$/;
    if (validPattern.test(testgroupValue)) {
      return { rule: "Test Group", status: "pass", message: `Valid: testgroup=${testgroupValue} (range 1-99)` };
    }

    return { rule: "Test Group", status: "fail", message: `Invalid testgroup="${testgroupValue}". Must be 1-99.` };
  },

  validatePrevScpPos(parsedData, config, brandName) {
    const params = parsedData.params;
    let prevScp = params.prev_scp;
    let posValue = null;

    if (prevScp instanceof URLSearchParams) {
      posValue = prevScp.get("pos");
    } else if (typeof prevScp === "string") {
      const normalized = prevScp.replace(/\|/g, "&");
      const sp = new URLSearchParams(normalized);
      posValue = sp.get("pos");
    } else if (prevScp && typeof prevScp === "object") {
      posValue = prevScp["pos"];
    }

    if (!posValue) {
      return { rule: "Slot Position (pos)", status: "info", message: "No pos value in prev_scp" };
    }

    // Known slot positions per brand family
    const commonSlots = [
      "leaderboard", "header", "mpu", "inline-ad", "sticky-leaderboard",
      "billboard", "sponsor-logo", "outstream", "native", "sky",
      "article-mpu", "mid-article", "footer", "interstitial",
    ];

    // Position is generally valid if it's a non-empty string
    if (posValue && posValue.length > 0) {
      return { rule: "Slot Position (pos)", status: "pass", message: `pos="${posValue}"` };
    }

    return { rule: "Slot Position (pos)", status: "warn", message: `Empty pos value in prev_scp` };
  },

  validateCorrelator(parsedData) {
    const params = parsedData.params;
    const correlator = params.correlator;

    if (!correlator) {
      return { rule: "Correlator", status: "warn", message: "No correlator parameter found" };
    }

    if (correlator && String(correlator).length > 0) {
      return { rule: "Correlator", status: "pass", message: `Present: ${correlator}` };
    }

    return { rule: "Correlator", status: "fail", message: "Correlator is empty" };
  },

  validatePrevIuSzsAndDids(parsedData) {
    const params = parsedData.params;
    const prevIuSzs = params.prev_iu_szs;

    if (!prevIuSzs) {
      return { rule: "prev_iu_szs", status: "info", message: "Not present (may be first request on page)" };
    }

    if (String(prevIuSzs).length > 0) {
      return { rule: "prev_iu_szs", status: "pass", message: `Present: ${prevIuSzs}` };
    }

    return { rule: "prev_iu_szs", status: "fail", message: "prev_iu_szs is empty" };
  },
};
