/* Edtech Vendor Evaluation Kit - Vendor Privacy & Risk Scorer
 * Zero-dependency, WCAG 2.1 AA accessible client-side scoring tool.
 * Content: CC BY 4.0. Code: MIT.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "edtech_kit_vendor_risk_scorer_v1";

  var DIMENSIONS = [
    {
      id: "privacy",
      name: "Student Data Privacy (FERPA, COPPA, DPA readiness)",
      weight: 30,
      maxPoints: 30
    },
    {
      id: "security",
      name: "Security (SSO, MFA, SOC 2, encryption)",
      weight: 20,
      maxPoints: 20
    },
    {
      id: "instruction",
      name: "Instructional Alignment & Evidence",
      weight: 25,
      maxPoints: 25
    },
    {
      id: "accessibility",
      name: "Accessibility (WCAG 2.1 AA, VPAT 2.5)",
      weight: 15,
      maxPoints: 15
    },
    {
      id: "cost",
      name: "Total Cost & Sustainability",
      weight: 10,
      maxPoints: 10
    }
  ];

  var DEAL_BREAKERS = [
    {
      id: "sellsData",
      label: "Sells or shares student data for targeted ads"
    },
    {
      id: "trainsAi",
      label: "Trains public AI models on student PII"
    },
    {
      id: "refusesDpa",
      label: "Refuses to sign district DPA / NDPA"
    },
    {
      id: "noFerpaCoppa",
      label: "No FERPA / COPPA compliance path"
    },
    {
      id: "criticalBlocker",
      label: "Critical unresolved security or accessibility blocker"
    }
  ];

  var AI_PII_TIERS = {
    "tier-a": "Tier A - PII stays in district environment (highest protection)",
    "tier-b": "Tier B - Limited PII leaves under verified two-contract protections",
    "tier-c": "Tier C - PII leaves and upstream protections are unverified or absent"
  };

  var AI_CHECKS = [
    {
      id: "contract1NoTrain",
      label: "Contract 1 (District-to-vendor DPA / AI addendum) bans training and secondary use"
    },
    {
      id: "contract2UpstreamVerified",
      label: "Contract 2 (Vendor-to-upstream AI provider) enterprise/API no-training and ZDR or limited retention verified"
    },
    {
      id: "fieldDisclosureComplete",
      label: "Vendor completed the Data Payload and Field-Disclosure Table"
    },
    {
      id: "changeNoticeAndLogs",
      label: "Abuse-monitoring log exceptions, human review, breach flow-down, and provider change notice disclosed"
    }
  ];

  var EVIDENCE_LABELS = {
    0: "0 - Not available or cannot show",
    1: "1 - Needs custom work or future release",
    2: "2 - Written vendor claim only",
    3: "3 - Shown live with vendor sample data",
    4: "4 - Shown live with district data",
    5: "5 - Passed district acceptance test"
  };

  var TIER_ICONS = {
    approve:
      '<svg class="scorer-tier-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></svg>',
    conditional:
      '<svg class="scorer-tier-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    hold:
      '<svg class="scorer-tier-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="10" y1="15" x2="10" y2="9"/><line x1="14" y1="15" x2="14" y2="9"/></svg>',
    "do-not-adopt":
      '<svg class="scorer-tier-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>'
  };

  var SAMPLES = {
    approve: {
      label: "Approve sample (Pathway Reader K-5)",
      metadata: {
        toolName: "Pathway Reader K-5",
        vendorName: "Cedar Creek Learning",
        reviewerName: "Instructional Tech & Privacy Team",
        gradeBandUseCase: "Grades K-5 Literacy Practice & Progress Monitoring",
        reviewDate: ""
      },
      dealBreakers: {
        sellsData: false,
        trainsAi: false,
        refusesDpa: false,
        noFerpaCoppa: false,
        criticalBlocker: false
      },
      scores: {
        privacy: 5,
        security: 5,
        instruction: 4,
        accessibility: 4,
        cost: 4
      },
      notes: {
        privacy: "Signed state NDPA exhibit; FERPA/COPPA verified; 30-day certified deletion.",
        security: "Current SOC 2 Type II scoped to app; SAML SSO, admin MFA, TLS 1.3 and AES-256.",
        instruction: "Live pilot across 4 elementary sites; ESSA Tier 2 efficacy study reviewed.",
        accessibility: "Current VPAT 2.5 (WCAG 2.1 AA); keyboard and screen-reader spot check passed.",
        cost: "3-year all-in TCO verified; 3% written annual renewal cap and open CSV export."
      }
    },
    conditional: {
      label: "Conditional sample (BridgeTalk Family Messaging)",
      metadata: {
        toolName: "BridgeTalk Family Messaging",
        vendorName: "Harborline Communications",
        reviewerName: "District Communications & IT Security",
        gradeBandUseCase: "Grades K-12 Multilingual Family Messaging",
        reviewDate: ""
      },
      dealBreakers: {
        sellsData: false,
        trainsAi: false,
        refusesDpa: false,
        noFerpaCoppa: false,
        criticalBlocker: false
      },
      scores: {
        privacy: 4,
        security: 4,
        instruction: 3,
        accessibility: 3,
        cost: 3
      },
      notes: {
        privacy: "State NDPA redlines accepted in writing; final countersignature pending.",
        security: "SOC 2 Type II plus bridge letter provided; OIDC SSO verified in test tenant.",
        instruction: "Shown live with vendor sample data; dual-enrollment roster edge cases untested.",
        accessibility: "VPAT 2.5 lists minor mobile focus issues; written remediation scheduled next quarter.",
        cost: "Base pricing clear; SMS overage tiers and renewal cap need written addendum."
      }
    },
    reject: {
      label: "Do Not Adopt sample with deal-breakers (SparkQuiz AI Tutor)",
      metadata: {
        toolName: "SparkQuiz AI Tutor",
        vendorName: "BrightSpark Consumer Apps",
        reviewerName: "Data Privacy Officer",
        gradeBandUseCase: "Grades 6-12 Formative Assessment & AI Tutoring",
        reviewDate: ""
      },
      dealBreakers: {
        sellsData: false,
        trainsAi: true,
        refusesDpa: true,
        noFerpaCoppa: false,
        criticalBlocker: false
      },
      scores: {
        privacy: 1,
        security: 4,
        instruction: 4,
        accessibility: 3,
        cost: 4
      },
      notes: {
        privacy: "Click-wrap Terms only; refuses state NDPA; permits model training on student prompts.",
        security: "SAML SSO and encryption shown live; independent SOC 2 Type II still in progress.",
        instruction: "Engaging live demo with district prompts, but no independent efficacy evidence.",
        accessibility: "Older VPAT on file; some unlabeled interactive quiz controls need fixes.",
        cost: "Low introductory year-1 rate, but renewal pricing is uncapped."
      }
    }
  };

  function createDefaultState() {
    return {
      metadata: {
        toolName: "",
        vendorName: "",
        reviewerName: "",
        gradeBandUseCase: "",
        reviewDate: ""
      },
      dealBreakers: {
        sellsData: false,
        trainsAi: false,
        refusesDpa: false,
        noFerpaCoppa: false,
        criticalBlocker: false
      },
      scores: {
        privacy: 0,
        security: 0,
        instruction: 0,
        accessibility: 0,
        cost: 0
      },
      notes: {
        privacy: "",
        security: "",
        instruction: "",
        accessibility: "",
        cost: ""
      },
      aiAssessment: {
        enabled: false,
        piiTier: "tier-b",
        checks: {
          contract1NoTrain: false,
          contract2UpstreamVerified: false,
          fieldDisclosureComplete: false,
          changeNoticeAndLogs: false
        }
      }
    };
  }

  function sanitizeString(value, maxLen) {
    if (typeof value !== "string") return "";
    if (value.length > maxLen) return value.slice(0, maxLen);
    return value;
  }

  function isPlainObject(val) {
    return typeof val === "object" && val !== null && !Array.isArray(val);
  }

  function validateState(raw) {
    var clean = createDefaultState();
    if (!isPlainObject(raw)) {
      return { valid: false, state: clean };
    }

    var metaKeys = ["toolName", "vendorName", "reviewerName", "gradeBandUseCase", "reviewDate"];
    if (isPlainObject(raw.metadata)) {
      for (var i = 0; i < metaKeys.length; i++) {
        var mk = metaKeys[i];
        if (typeof raw.metadata[mk] === "string") {
          var v = sanitizeString(raw.metadata[mk], 250);
          if (mk === "reviewDate" && v !== "" && !/^\d{4}-\d{2}-\d{2}$/.test(v)) {
            v = "";
          }
          clean.metadata[mk] = v;
        }
      }
    }

    if (isPlainObject(raw.dealBreakers)) {
      for (var d = 0; d < DEAL_BREAKERS.length; d++) {
        var dk = DEAL_BREAKERS[d].id;
        clean.dealBreakers[dk] = raw.dealBreakers[dk] === true;
      }
    }

    if (isPlainObject(raw.scores)) {
      for (var s = 0; s < DIMENSIONS.length; s++) {
        var sk = DIMENSIONS[s].id;
        var num = raw.scores[sk];
        if (typeof num === "number" && isFinite(num) && Math.floor(num) === num && num >= 0 && num <= 5) {
          clean.scores[sk] = num;
        }
      }
    }

    if (isPlainObject(raw.notes)) {
      for (var n = 0; n < DIMENSIONS.length; n++) {
        var nk = DIMENSIONS[n].id;
        if (typeof raw.notes[nk] === "string") {
          clean.notes[nk] = sanitizeString(raw.notes[nk], 500);
        }
      }
    }

    if (isPlainObject(raw.aiAssessment)) {
      clean.aiAssessment.enabled = raw.aiAssessment.enabled === true;
      if (
        typeof raw.aiAssessment.piiTier === "string" &&
        Object.prototype.hasOwnProperty.call(AI_PII_TIERS, raw.aiAssessment.piiTier)
      ) {
        clean.aiAssessment.piiTier = raw.aiAssessment.piiTier;
      }
      if (isPlainObject(raw.aiAssessment.checks)) {
        for (var a = 0; a < AI_CHECKS.length; a++) {
          var ak = AI_CHECKS[a].id;
          clean.aiAssessment.checks[ak] = raw.aiAssessment.checks[ak] === true;
        }
      }
    }

    return { valid: true, state: clean };
  }

  function readStorageSafe() {
    try {
      if (typeof window === "undefined" || !window.localStorage) {
        return { available: false, recoveredCorrupt: false, state: createDefaultState() };
      }
      var rawText = window.localStorage.getItem(STORAGE_KEY);
      if (rawText === null) {
        return { available: true, recoveredCorrupt: false, state: createDefaultState() };
      }
      var parsed = JSON.parse(rawText);
      var checked = validateState(parsed);
      if (!checked.valid) {
        try {
          window.localStorage.removeItem(STORAGE_KEY);
        } catch (_rmErr) {
          // Ignore storage removal errors
        }
        return { available: true, recoveredCorrupt: true, state: checked.state };
      }
      return { available: true, recoveredCorrupt: false, state: checked.state };
    } catch (_err) {
      try {
        if (typeof window !== "undefined" && window.localStorage) {
          window.localStorage.removeItem(STORAGE_KEY);
        }
      } catch (_ignore) {
        // Storage unavailable or blocked
      }
      var storageAccessible = false;
      try {
        var probeKey = STORAGE_KEY + "_probe";
        window.localStorage.setItem(probeKey, "1");
        window.localStorage.removeItem(probeKey);
        storageAccessible = true;
      } catch (_probeErr) {
        storageAccessible = false;
      }
      return {
        available: storageAccessible,
        recoveredCorrupt: storageAccessible,
        state: createDefaultState()
      };
    }
  }

  function writeStorageSafe(state) {
    try {
      if (typeof window === "undefined" || !window.localStorage) {
        return false;
      }
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (_err) {
      return false;
    }
  }

  function clearStorageSafe() {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.removeItem(STORAGE_KEY);
      }
      return true;
    } catch (_err) {
      return false;
    }
  }

  function computeEvaluation(state) {
    var totalWeighted = 0;
    var dimensionResults = [];
    var lowScoreDimensions = [];

    for (var i = 0; i < DIMENSIONS.length; i++) {
      var dim = DIMENSIONS[i];
      var score = state.scores[dim.id] || 0;
      var weighted = (dim.weight * score) / 5;
      totalWeighted += weighted;
      if (score <= 1) {
        lowScoreDimensions.push(dim.name);
      }
      dimensionResults.push({
        id: dim.id,
        name: dim.name,
        weight: dim.weight,
        score: score,
        weighted: weighted,
        evidenceLabel: EVIDENCE_LABELS[score] || EVIDENCE_LABELS[0],
        note: state.notes[dim.id] || ""
      });
    }

    var activeDealBreakers = [];
    for (var j = 0; j < DEAL_BREAKERS.length; j++) {
      var db = DEAL_BREAKERS[j];
      if (state.dealBreakers[db.id]) {
        activeDealBreakers.push(db.label);
      }
    }

    var rawTierKey;
    var rawTierLabel;
    if (totalWeighted >= 80) {
      rawTierKey = "approve";
      rawTierLabel = "Approve";
    } else if (totalWeighted >= 65) {
      rawTierKey = "conditional";
      rawTierLabel = "Conditional";
    } else if (totalWeighted >= 50) {
      rawTierKey = "hold";
      rawTierLabel = "Hold";
    } else {
      rawTierKey = "do-not-adopt";
      rawTierLabel = "Do Not Adopt";
    }

    var overridden = activeDealBreakers.length > 0;
    var tierKey = overridden ? "do-not-adopt" : rawTierKey;
    var tierLabel = overridden ? "Do Not Adopt" : rawTierLabel;
    var badgeText = overridden ? "DO NOT ADOPT (Deal-Breaker Override)" : tierLabel.toUpperCase();

    var ai = state.aiAssessment || createDefaultState().aiAssessment;
    var aiEnabled = ai.enabled === true;
    var aiPiiTier = Object.prototype.hasOwnProperty.call(AI_PII_TIERS, ai.piiTier)
      ? ai.piiTier
      : "tier-b";
    var aiChecks = ai.checks || {};
    var aiChecksPassed = 0;
    for (var k = 0; k < AI_CHECKS.length; k++) {
      if (aiChecks[AI_CHECKS[k].id] === true) {
        aiChecksPassed++;
      }
    }

    var aiCapActive = false;
    var aiCapTitle = "";
    var aiCapReason = "";
    var aiGuidance = "";

    if (aiEnabled) {
      if (aiPiiTier === "tier-a") {
        aiGuidance =
          "Tier A (Less to Trust): Student PII stays inside the district environment (de-identified, pseudonymized, redacted, or district-hosted). Eligible for highest Student Data Privacy scores (4 to 5) when verified live or passed in a district acceptance test alongside core security controls.";
      } else if (aiPiiTier === "tier-b") {
        if (!aiChecks.contract1NoTrain || !aiChecks.contract2UpstreamVerified) {
          aiGuidance =
            "Tier B (Two-Contract Verification Incomplete): Both Contract 1 (district DPA / AI addendum) and Contract 2 (vendor-to-upstream AI provider enterprise/API no-training and ZDR/limited retention) must be verified in writing before full approval. Recommendation cannot exceed Conditional until both contracts are confirmed.";
          if (!overridden && tierKey === "approve") {
            tierKey = "conditional";
            tierLabel = "Conditional";
            badgeText = "CONDITIONAL (AI Verification Cap)";
            aiCapActive = true;
            aiCapTitle = "AI Two-Contract Verification Cap Active - Capped at Conditional";
            aiCapReason =
              "Limited PII leaves the district environment (Tier B), but Contract 1 and/or Contract 2 verification is still incomplete. Verify both contracts in writing before full approval.";
          }
        } else if (aiChecksPassed < AI_CHECKS.length) {
          aiGuidance =
            "Tier B (Core Two-Contract Terms Verified): Contract 1 and Contract 2 are checked. Complete the remaining Data Payload field disclosure or abuse-log/change-notice checks before pilot or rollout.";
        } else {
          aiGuidance =
            "Tier B (All Two-Contract Checks Verified): Contract 1, Contract 2, field disclosure, and log/change-notice checks are verified. Eligible for strong Student Data Privacy scores (3 to 4, or 5 after a passed acceptance test); still prefer Tier A PII minimization when comparing finalists.";
        }
      } else {
        aiGuidance =
          "Tier C (High Risk - Unverified Upstream Protections): Student PII leaves the district environment while upstream AI terms are unverified or absent. Score Student Data Privacy at 2 or below for AI features and hold any pilot with real student data until Contract 2 is verified or PII is removed before processing.";
        if (!overridden && (tierKey === "approve" || tierKey === "conditional")) {
          tierKey = "hold";
          tierLabel = "Hold";
          badgeText = "HOLD (AI Verification Cap)";
          aiCapActive = true;
          aiCapTitle = "AI Two-Contract Verification Cap Active - Capped at Hold";
          aiCapReason =
            "Tier C selected: student PII leaves the district environment while upstream AI protections are unverified or absent. Verify Contract 2 upstream enterprise/API terms or move to Tier A PII minimization before approving.";
        }
      }
    }

    var rationale = "";
    if (overridden) {
      rationale =
        "Overridden to Do Not Adopt because " +
        activeDealBreakers.length +
        " non-negotiable deal-breaker" +
        (activeDealBreakers.length === 1 ? " is" : "s are") +
        " flagged (raw weighted score: " +
        totalWeighted +
        " / 100). A rubric score cannot offset a failed privacy, DPA, security, or accessibility gate. Pause or disqualify until every flagged item is resolved in writing.";
    } else if (aiCapActive) {
      rationale =
        "Weighted score is " +
        totalWeighted +
        " / 100 (" +
        rawTierLabel +
        "), but recommendation is capped at " +
        tierLabel +
        " by the AI Two-Contract Verification check. " +
        aiCapReason;
    } else if (tierKey === "approve") {
      rationale =
        "Strong verified evidence across privacy, security, instruction, accessibility, and cost (" +
        totalWeighted +
        " / 100). Ready for final DPA countersignature, procurement verification, and district approval.";
    } else if (tierKey === "conditional") {
      rationale =
        "Promising fit with manageable gaps (" +
        totalWeighted +
        " / 100). Proceed only after written remediation commitments, DPA/VPAT addenda, or scripted pilot acceptance tests close open items.";
    } else if (tierKey === "hold") {
      rationale =
        "Insufficient verified evidence or material gaps remain (" +
        totalWeighted +
        " / 100). Hold adoption and do not transfer student data until live demos, independent security audits, or accessibility checks are completed.";
    } else {
      rationale =
        "Score falls below minimum district readiness threshold (" +
        totalWeighted +
        " / 100). Do not move student data or proceed to contracting based on current evidence.";
    }

    if (!overridden && lowScoreDimensions.length > 0 && totalWeighted >= 50) {
      rationale +=
        " Watch item: score of 0 or 1 recorded in " +
        lowScoreDimensions.length +
        " dimension" +
        (lowScoreDimensions.length === 1 ? "" : "s") +
        " - verify whether a deal-breaker applies before piloting.";
    }

    return {
      totalWeighted: totalWeighted,
      rawTierKey: rawTierKey,
      rawTierLabel: rawTierLabel,
      tierKey: tierKey,
      tierLabel: tierLabel,
      badgeText: badgeText,
      overridden: overridden,
      activeDealBreakers: activeDealBreakers,
      dimensionResults: dimensionResults,
      rationale: rationale,
      aiSummary: {
        enabled: aiEnabled,
        piiTier: aiPiiTier,
        piiTierLabel: AI_PII_TIERS[aiPiiTier],
        checksPassed: aiChecksPassed,
        checksTotal: AI_CHECKS.length,
        capActive: aiCapActive,
        capTitle: aiCapTitle,
        capReason: aiCapReason,
        guidance: aiGuidance
      }
    };
  }

  /**
   * Formula-injection-safe RFC 4180 CSV cell encoding.
   * Prefixes any cell starting with =, +, -, @, tab (\t), or CR (\r) with a single quote (')
   * before applying RFC 4180 quoting.
   */
  function encodeCsvCell(value) {
    var str = value === null || value === undefined ? "" : String(value);
    if (/^[=+\-@\t\r]/.test(str)) {
      str = "'" + str;
    }
    if (/[",\r\n]/.test(str)) {
      return '"' + str.replace(/"/g, '""') + '"';
    }
    return str;
  }

  function buildCsvContent(state, evalResult) {
    var rows = [
      ["Section", "Item", "Weight (%)", "Score (0-5)", "Weighted Points", "Status / Value", "Notes"]
    ];

    rows.push(["Metadata", "Tool Name", "", "", "", state.metadata.toolName, ""]);
    rows.push(["Metadata", "Vendor", "", "", "", state.metadata.vendorName, ""]);
    rows.push(["Metadata", "Reviewer", "", "", "", state.metadata.reviewerName, ""]);
    rows.push(["Metadata", "Grade Band / Use Case", "", "", "", state.metadata.gradeBandUseCase, ""]);
    rows.push(["Metadata", "Review Date", "", "", "", state.metadata.reviewDate, ""]);

    rows.push([
      "Summary",
      "Weighted Score (Max 100)",
      "100",
      "",
      String(evalResult.totalWeighted),
      evalResult.tierLabel,
      evalResult.rationale
    ]);
    rows.push([
      "Summary",
      "Deal-Breaker Override",
      "",
      "",
      "",
      evalResult.overridden
        ? "Yes (" + evalResult.activeDealBreakers.length + " flagged)"
        : "No",
      evalResult.activeDealBreakers.join("; ")
    ]);

    for (var d = 0; d < DEAL_BREAKERS.length; d++) {
      var db = DEAL_BREAKERS[d];
      var flagged = state.dealBreakers[db.id] === true;
      rows.push([
        "Deal-Breaker Gate",
        db.label,
        "",
        "",
        "",
        flagged ? "FLAGGED (Do Not Adopt)" : "Clear",
        ""
      ]);
    }

    for (var i = 0; i < evalResult.dimensionResults.length; i++) {
      var dr = evalResult.dimensionResults[i];
      rows.push([
        "Evaluation Dimension",
        dr.name,
        String(dr.weight),
        String(dr.score),
        String(dr.weighted),
        dr.evidenceLabel,
        dr.note
      ]);
    }

    if (evalResult.aiSummary && evalResult.aiSummary.enabled) {
      rows.push([
        "AI Two-Contract Verification",
        "AI-Enabled Product Assessment",
        "",
        "",
        "",
        "Enabled (" + evalResult.aiSummary.checksPassed + " of " + evalResult.aiSummary.checksTotal + " checks verified)",
        evalResult.aiSummary.capActive ? evalResult.aiSummary.capReason : evalResult.aiSummary.guidance
      ]);
      rows.push([
        "AI Two-Contract Verification",
        "PII Minimization Tier",
        "",
        "",
        "",
        evalResult.aiSummary.piiTierLabel,
        ""
      ]);
      var aiChecksState = (state.aiAssessment && state.aiAssessment.checks) || {};
      for (var ac = 0; ac < AI_CHECKS.length; ac++) {
        var aiItem = AI_CHECKS[ac];
        rows.push([
          "AI Two-Contract Verification",
          aiItem.label,
          "",
          "",
          "",
          aiChecksState[aiItem.id] === true ? "Verified" : "Not Verified",
          ""
        ]);
      }
    } else {
      rows.push([
        "AI Two-Contract Verification",
        "AI-Enabled Product Assessment",
        "",
        "",
        "",
        "Not enabled",
        "Standard non-AI scoring applied"
      ]);
    }

    var lines = [];
    for (var r = 0; r < rows.length; r++) {
      var encoded = [];
      for (var c = 0; c < rows[r].length; c++) {
        encoded.push(encodeCsvCell(rows[r][c]));
      }
      lines.push(encoded.join(","));
    }
    return lines.join("\r\n") + "\r\n";
  }

  function makeSafeFilename(toolName) {
    var slug = String(toolName || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48);
    return slug ? "vendor-risk-score-" + slug + ".csv" : "vendor-risk-score.csv";
  }

  function triggerCsvDownload(state, evalResult) {
    var csvText = buildCsvContent(state, evalResult);
    var blob = new Blob([csvText], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = makeSafeFilename(state.metadata.toolName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function initScorer() {
    var root = document.getElementById("vendor-risk-scorer");
    if (!root) return;

    var liveRegion = document.getElementById("scorer-live-region");
    var storageNote = document.getElementById("scorer-storage-note");
    var summaryPanel = document.getElementById("scorer-summary");
    var scoreValueEl = document.getElementById("scorer-score-value");
    var tierBadgeEl = document.getElementById("scorer-tier-badge");
    var progressFillEl = document.getElementById("scorer-progress-fill");
    var progressTrackEl = document.getElementById("scorer-progress-track");
    var rationaleEl = document.getElementById("scorer-rationale");
    var overrideBoxEl = document.getElementById("scorer-override-box");
    var overrideListEl = document.getElementById("scorer-override-list");
    var aiCapBoxEl = document.getElementById("scorer-ai-cap-box");
    var aiCapTitleEl = document.getElementById("scorer-ai-cap-title");
    var aiCapReasonEl = document.getElementById("scorer-ai-cap-reason");
    var aiFieldsetEl = document.getElementById("scorer-ai-fieldset");
    var aiEnabledEl = document.getElementById("ai-enabled");
    var aiPanelBodyEl = document.getElementById("ai-panel-body");
    var aiPiiTierEl = document.getElementById("ai-pii-tier");
    var printAiTierEl = document.getElementById("print-ai-tier");
    var aiGuidanceBoxEl = document.getElementById("ai-guidance-box");
    var aiGuidanceTextEl = document.getElementById("ai-guidance-text");

    var metaInputs = {
      toolName: document.getElementById("meta-tool-name"),
      vendorName: document.getElementById("meta-vendor-name"),
      reviewerName: document.getElementById("meta-reviewer-name"),
      gradeBandUseCase: document.getElementById("meta-grade-band"),
      reviewDate: document.getElementById("meta-review-date")
    };

    var storageInit = readStorageSafe();
    var state = storageInit.state;
    var storageAvailable = storageInit.available;

    if (storageNote) {
      if (!storageAvailable) {
        storageNote.textContent =
          "Browser local storage is unavailable in this session. Your inputs will work normally, but will not persist after closing this tab.";
      } else if (storageInit.recoveredCorrupt) {
        storageNote.textContent =
          "Previous saved data could not be read and was safely reset. Changes save automatically in your browser.";
      } else {
        storageNote.textContent =
          "Saved locally in your browser only. No data is transmitted to any server.";
      }
    }

    function announce(message) {
      if (!liveRegion) return;
      liveRegion.textContent = "";
      window.setTimeout(function () {
        liveRegion.textContent = message;
      }, 30);
    }

    function syncInputsFromState() {
      var mKey;
      for (mKey in metaInputs) {
        if (Object.prototype.hasOwnProperty.call(metaInputs, mKey) && metaInputs[mKey]) {
          metaInputs[mKey].value = state.metadata[mKey] || "";
        }
      }

      for (var d = 0; d < DEAL_BREAKERS.length; d++) {
        var dbId = DEAL_BREAKERS[d].id;
        var cb = document.getElementById("db-" + dbId);
        if (cb) {
          cb.checked = state.dealBreakers[dbId] === true;
        }
      }

      for (var i = 0; i < DIMENSIONS.length; i++) {
        var dimId = DIMENSIONS[i].id;
        var sel = document.getElementById("score-" + dimId);
        var note = document.getElementById("note-" + dimId);
        if (sel) {
          sel.value = String(state.scores[dimId] || 0);
        }
        if (note) {
          note.value = state.notes[dimId] || "";
        }
      }

      var ai = state.aiAssessment || createDefaultState().aiAssessment;
      if (aiEnabledEl) {
        aiEnabledEl.checked = ai.enabled === true;
      }
      if (aiPiiTierEl) {
        aiPiiTierEl.value = ai.piiTier || "tier-b";
      }
      for (var a = 0; a < AI_CHECKS.length; a++) {
        var aiId = AI_CHECKS[a].id;
        var aiCb = document.getElementById("ai-check-" + aiId);
        if (aiCb) {
          aiCb.checked = ai.checks && ai.checks[aiId] === true;
        }
      }
    }

    function renderEvaluation() {
      var result = computeEvaluation(state);

      if (summaryPanel) {
        summaryPanel.setAttribute("data-tier", result.tierKey);
      }
      if (scoreValueEl) {
        scoreValueEl.textContent = String(result.totalWeighted);
      }
      if (tierBadgeEl) {
        tierBadgeEl.innerHTML =
          (TIER_ICONS[result.tierKey] || "") +
          "<span>" +
          result.badgeText +
          "</span>";
      }
      if (progressFillEl) {
        progressFillEl.style.width = result.totalWeighted + "%";
      }
      if (progressTrackEl) {
        progressTrackEl.setAttribute("aria-valuenow", String(result.totalWeighted));
        progressTrackEl.setAttribute(
          "aria-valuetext",
          result.totalWeighted + " out of 100, recommendation: " + result.tierLabel
        );
      }
      if (rationaleEl) {
        rationaleEl.textContent = result.rationale;
      }

      if (overrideBoxEl && overrideListEl) {
        if (result.overridden) {
          overrideBoxEl.hidden = false;
          overrideListEl.innerHTML = "";
          for (var a = 0; a < result.activeDealBreakers.length; a++) {
            var li = document.createElement("li");
            li.textContent = result.activeDealBreakers[a];
            overrideListEl.appendChild(li);
          }
        } else {
          overrideBoxEl.hidden = true;
          overrideListEl.innerHTML = "";
        }
      }

      if (aiCapBoxEl && result.aiSummary) {
        if (result.aiSummary.capActive) {
          aiCapBoxEl.hidden = false;
          if (aiCapTitleEl) aiCapTitleEl.textContent = result.aiSummary.capTitle;
          if (aiCapReasonEl) aiCapReasonEl.textContent = result.aiSummary.capReason;
        } else {
          aiCapBoxEl.hidden = true;
        }
      }

      if (aiFieldsetEl && result.aiSummary) {
        aiFieldsetEl.setAttribute("data-ai-enabled", result.aiSummary.enabled ? "true" : "false");
      }
      if (aiPanelBodyEl && result.aiSummary) {
        aiPanelBodyEl.hidden = !result.aiSummary.enabled;
      }
      if (printAiTierEl && result.aiSummary) {
        printAiTierEl.textContent = "PII Tier: " + result.aiSummary.piiTierLabel;
      }
      if (aiGuidanceBoxEl && aiGuidanceTextEl && result.aiSummary) {
        aiGuidanceBoxEl.setAttribute("data-ai-tier", result.aiSummary.piiTier);
        aiGuidanceTextEl.textContent = result.aiSummary.guidance;
      }

      for (var d = 0; d < DEAL_BREAKERS.length; d++) {
        var dbId = DEAL_BREAKERS[d].id;
        var isFlagged = state.dealBreakers[dbId] === true;
        var wrapper = document.getElementById("db-wrap-" + dbId);
        var statusTag = document.getElementById("db-status-" + dbId);
        if (wrapper) {
          if (isFlagged) {
            wrapper.classList.add("is-flagged");
          } else {
            wrapper.classList.remove("is-flagged");
          }
        }
        if (statusTag) {
          statusTag.textContent = isFlagged ? "FLAGGED - Do Not Adopt" : "Clear";
        }
      }

      for (var i = 0; i < result.dimensionResults.length; i++) {
        var dr = result.dimensionResults[i];
        var ptsEl = document.getElementById("points-" + dr.id);
        var printValEl = document.getElementById("print-score-" + dr.id);
        if (ptsEl) {
          ptsEl.textContent = dr.weighted + " / " + dr.weight + " pts";
        }
        if (printValEl) {
          printValEl.textContent = "Evidence: " + dr.evidenceLabel;
        }
      }

      return result;
    }

    function persistAndRender(announcementText) {
      if (storageAvailable) {
        var saved = writeStorageSafe(state);
        if (!saved && storageNote) {
          storageAvailable = false;
          storageNote.textContent =
            "Browser local storage is unavailable or full. Changes remain active in this tab only.";
        }
      }
      var res = renderEvaluation();
      if (announcementText) {
        announce(announcementText);
      }
      return res;
    }

    // Bind metadata inputs
    Object.keys(metaInputs).forEach(function (key) {
      var input = metaInputs[key];
      if (!input) return;
      input.addEventListener("input", function () {
        state.metadata[key] = sanitizeString(input.value, 250);
        persistAndRender("");
      });
    });

    // Bind deal-breaker checkboxes
    for (var d = 0; d < DEAL_BREAKERS.length; d++) {
      (function (db) {
        var cb = document.getElementById("db-" + db.id);
        if (!cb) return;
        cb.addEventListener("change", function () {
          state.dealBreakers[db.id] = cb.checked === true;
          var res = persistAndRender("");
          var msg = cb.checked
            ? "Deal-breaker flagged: " +
              db.label +
              ". Recommendation overridden to Do Not Adopt."
            : "Deal-breaker cleared: " +
              db.label +
              ". Current recommendation: " +
              res.tierLabel +
              ", score " +
              res.totalWeighted +
              " out of 100.";
          announce(msg);
        });
      })(DEAL_BREAKERS[d]);
    }

    // Bind AI-enabled verification controls
    if (aiEnabledEl) {
      aiEnabledEl.addEventListener("change", function () {
        if (!state.aiAssessment) state.aiAssessment = createDefaultState().aiAssessment;
        state.aiAssessment.enabled = aiEnabledEl.checked === true;
        var res = persistAndRender("");
        announce(
          state.aiAssessment.enabled
            ? "AI-enabled product verification panel enabled. Current recommendation: " +
                res.badgeText +
                "."
            : "AI-enabled product verification panel disabled. Standard scoring active."
        );
      });
    }

    if (aiPiiTierEl) {
      aiPiiTierEl.addEventListener("change", function () {
        if (!state.aiAssessment) state.aiAssessment = createDefaultState().aiAssessment;
        state.aiAssessment.piiTier = Object.prototype.hasOwnProperty.call(
          AI_PII_TIERS,
          aiPiiTierEl.value
        )
          ? aiPiiTierEl.value
          : "tier-b";
        var res = persistAndRender("");
        announce(
          "AI PII minimization tier set to " +
            AI_PII_TIERS[state.aiAssessment.piiTier] +
            ". Recommendation: " +
            res.badgeText +
            "."
        );
      });
    }

    for (var aci = 0; aci < AI_CHECKS.length; aci++) {
      (function (item) {
        var cb = document.getElementById("ai-check-" + item.id);
        if (!cb) return;
        cb.addEventListener("change", function () {
          if (!state.aiAssessment) state.aiAssessment = createDefaultState().aiAssessment;
          state.aiAssessment.checks[item.id] = cb.checked === true;
          var res = persistAndRender("");
          announce(
            item.label +
              (cb.checked ? " marked verified." : " unmarked.") +
              " Recommendation: " +
              res.badgeText +
              "."
          );
        });
      })(AI_CHECKS[aci]);
    }

    // Bind dimension selects & notes
    for (var i = 0; i < DIMENSIONS.length; i++) {
      (function (dim) {
        var sel = document.getElementById("score-" + dim.id);
        var note = document.getElementById("note-" + dim.id);
        if (sel) {
          sel.addEventListener("change", function () {
            var parsed = parseInt(sel.value, 10);
            state.scores[dim.id] =
              !isNaN(parsed) && parsed >= 0 && parsed <= 5 ? parsed : 0;
            var res = persistAndRender("");
            announce(
              dim.name +
                " set to " +
                state.scores[dim.id] +
                " out of 5. Total weighted score: " +
                res.totalWeighted +
                " out of 100. Recommendation: " +
                res.tierLabel +
                "."
            );
          });
        }
        if (note) {
          note.addEventListener("input", function () {
            state.notes[dim.id] = sanitizeString(note.value, 500);
            persistAndRender("");
          });
        }
      })(DIMENSIONS[i]);
    }

    // Bind sample buttons
    var sampleButtons = root.querySelectorAll("[data-sample]");
    for (var s = 0; s < sampleButtons.length; s++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var sampleKey = btn.getAttribute("data-sample");
          var sample = SAMPLES[sampleKey];
          if (!sample) return;
          state = validateState(sample).state;
          syncInputsFromState();
          var res = persistAndRender("");
          announce(
            "Loaded " +
              sample.label +
              ". Weighted score: " +
              res.totalWeighted +
              " out of 100. Recommendation: " +
              res.badgeText +
              "."
          );
        });
      })(sampleButtons[s]);
    }

    // Bind Export CSV button
    var exportBtn = document.getElementById("btn-export-csv");
    if (exportBtn) {
      exportBtn.addEventListener("click", function () {
        var res = computeEvaluation(state);
        triggerCsvDownload(state, res);
        announce(
          "Exported formula-safe CSV file " + makeSafeFilename(state.metadata.toolName) + "."
        );
      });
    }

    // Bind Print button
    var printBtn = document.getElementById("btn-print-sheet");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    // Bind Reset button
    var resetBtn = document.getElementById("btn-reset-scorer");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state = createDefaultState();
        clearStorageSafe();
        syncInputsFromState();
        renderEvaluation();
        announce("Evaluation reset to blank defaults. Weighted score: 0 out of 100.");
      });
    }

    // Initial render
    syncInputsFromState();
    renderEvaluation();
  }

  // Expose pure helpers for optional automated verification while staying browser-safe
  if (typeof window !== "undefined") {
    window.VendorRiskScorer = {
      encodeCsvCell: encodeCsvCell,
      validateState: validateState,
      computeEvaluation: computeEvaluation,
      buildCsvContent: buildCsvContent
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initScorer);
    } else {
      initScorer();
    }
  }
})();
