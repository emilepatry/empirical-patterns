/**
 * generate-data.ts
 *
 * Reads the Excel spreadsheet and generates typed JSON files for the app.
 * Run with: npx tsx scripts/generate-data.ts
 */

import * as XLSX from "xlsx";
import * as fs from "fs";
import * as path from "path";

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

const XLSX_PATH = path.resolve(
  __dirname,
  "../resources/New Library Structure (FEBRUARY 2026).xlsx"
);
const OUT_DIR = path.resolve(__dirname, "../src/data");

// Sheet name constants (as they appear in the workbook)
const SHEETS = {
  flows: "UI Flows",
  productType: "Product  Interface Type", // note: double space
  orgType: "Organization Type",
  sector: "Regulated Sector",
  jurisdiction: "Jurisdiction (Multi-Select)",
  surface: "Surface",
  devices: "Devices",
  dataTypes: "Data Types Involved (Multi-Sele",
  riskContext: "Risk Context Labels (Multi-Sele",
  patternCategories: "pattern_categories",
  privacyProperties: "privacy_properties",
  allExamples: "all_examples",
  evidenceSources: "evidence_sources",
  heuristics: "heuristics",
  patternReference: "pattern_reference",
  propertyReference: "property_reference",
  expectationTags: "expectation_tags",
  flowToPattern: "flow_to_pattern_recommendation_",
  patternToProperties: "pattern_to_typical_properties",
  patternToGdpr: "pattern_to_gdpr_expectations",
  propertyToGdpr: "property_to_gdpr_expectations",
} as const;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

type Row = Record<string, string | number | boolean | null>;

function readSheet(wb: XLSX.WorkBook, sheetName: string): Row[] {
  const ws = wb.Sheets[sheetName];
  if (!ws) {
    console.warn(`⚠ Sheet "${sheetName}" not found. Skipping.`);
    return [];
  }
  const raw: Row[] = XLSX.utils.sheet_to_json(ws, { defval: null });
  // Filter out rows that are entirely null/empty
  return raw.filter((row) =>
    Object.values(row).some(
      (v) => v !== null && v !== undefined && String(v).trim() !== ""
    )
  );
}

function str(value: unknown): string {
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

function num(value: unknown): number {
  if (value === null || value === undefined) return 0;
  const n = Number(value);
  return isNaN(n) ? 0 : n;
}

function bool(value: unknown): boolean {
  if (typeof value === "boolean") return value;
  const s = str(value).toLowerCase();
  return s === "true" || s === "1" || s === "yes";
}

/** Generate a URL-safe slug from a string */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Parse a cell that contains a JSON array string, e.g. '["PAT-01","PAT-02"]' */
function parseJsonArray(value: unknown): string[] {
  const s = str(value);
  if (!s || s === "[]") return [];
  try {
    const parsed = JSON.parse(s);
    if (Array.isArray(parsed)) return parsed.map(String);
  } catch {
    // If it's not valid JSON, try pipe-delimited fallback
    if (s.includes("|")) return s.split("|").map((v) => v.trim()).filter(Boolean);
  }
  // Single value
  return s ? [s] : [];
}

function writeJson(filename: string, data: unknown): void {
  const filePath = path.join(OUT_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf-8");
  console.log(`✓ ${filename}`);
}

// ---------------------------------------------------------------------------
// Main generation
// ---------------------------------------------------------------------------

function generate() {
  console.log("Reading spreadsheet...");
  const wb = XLSX.readFile(XLSX_PATH);
  console.log(`Found sheets: ${wb.SheetNames.join(", ")}\n`);

  // Ensure output directory exists
  if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
  }

  // ------ Read all sheets ------
  const flowRows = readSheet(wb, SHEETS.flows);
  const patCatRows = readSheet(wb, SHEETS.patternCategories);
  const patRefRows = readSheet(wb, SHEETS.patternReference);
  const propRows = readSheet(wb, SHEETS.privacyProperties);
  const propRefRows = readSheet(wb, SHEETS.propertyReference);
  const exampleRows = readSheet(wb, SHEETS.allExamples);
  const evidenceRows = readSheet(wb, SHEETS.evidenceSources);
  const heuristicRows = readSheet(wb, SHEETS.heuristics);
  const expectationRows = readSheet(wb, SHEETS.expectationTags);
  const flowToPatRows = readSheet(wb, SHEETS.flowToPattern);
  const patToPropRows = readSheet(wb, SHEETS.patternToProperties);
  const patToGdprRows = readSheet(wb, SHEETS.patternToGdpr);
  const propToGdprRows = readSheet(wb, SHEETS.propertyToGdpr);

  // Facet sheets
  const facetSheetMap: Record<string, { sheetName: string; label: string; multiSelect: boolean }> = {
    product_type: { sheetName: SHEETS.productType, label: "Product / interface type", multiSelect: true },
    org_type: { sheetName: SHEETS.orgType, label: "Organization type", multiSelect: true },
    sector: { sheetName: SHEETS.sector, label: "Regulated sector", multiSelect: true },
    jurisdiction: { sheetName: SHEETS.jurisdiction, label: "Jurisdiction", multiSelect: true },
    surface: { sheetName: SHEETS.surface, label: "Surface", multiSelect: true },
    device: { sheetName: SHEETS.devices, label: "Device", multiSelect: true },
    data_type: { sheetName: SHEETS.dataTypes, label: "Data types involved", multiSelect: true },
    risk_context: { sheetName: SHEETS.riskContext, label: "Risk context", multiSelect: true },
  };

  // ================================================================
  // 1. flows.json
  // ================================================================
  console.log("Generating flows.json...");

  // Build flow categories with explicit ordering
  const categorySet = new Map<string, number>();
  for (const row of flowRows) {
    const cat = str(row["flow_category"]);
    if (cat && !categorySet.has(cat)) {
      categorySet.set(cat, categorySet.size + 1);
    }
  }

  const flowCategories = Array.from(categorySet.entries()).map(([name, order]) => ({
    id: `cat-${String(order).padStart(2, "0")}`,
    name,
    sortOrder: order,
  }));

  // Build category name → id lookup
  const catNameToId: Record<string, string> = {};
  for (const fc of flowCategories) {
    catNameToId[fc.name] = fc.id;
  }

  // Build flow-to-pattern recommendation lookup: flowId → recommendations[]
  const flowPatternMap = new Map<string, Array<{ patternId: string; priority: string; notes: string }>>();
  for (const row of flowToPatRows) {
    const flowId = str(row["flow_id"]);
    const rec = {
      patternId: str(row["pattern_id"]),
      priority: str(row["priority"]),
      notes: str(row["notes"]),
    };
    if (!flowPatternMap.has(flowId)) flowPatternMap.set(flowId, []);
    flowPatternMap.get(flowId)!.push(rec);
  }

  const flows: Record<string, unknown> = {};
  for (const row of flowRows) {
    const id = str(row["flow_id"]);
    if (!id) continue;
    const name = str(row["flow_name"]);
    flows[id] = {
      id,
      slug: slugify(name),
      categoryId: catNameToId[str(row["flow_category"])] || "",
      name,
      definition: str(row["definition (1–2 lines)"]) || str(row["definition (1\u20132 lines)"]),
      recommendedPatterns: flowPatternMap.get(id) || [],
    };
  }

  writeJson("flows.json", { flowCategories, flows });

  // ================================================================
  // 2. patterns.json
  // ================================================================
  console.log("Generating patterns.json...");

  // Build pattern reference lookup
  const patRefMap = new Map<string, Row>();
  for (const row of patRefRows) {
    patRefMap.set(str(row["pattern_id"]), row);
  }

  // Build pattern → typical properties
  const patPropMap = new Map<string, Array<{ propertyId: string; strength: string; notes: string }>>();
  for (const row of patToPropRows) {
    const patId = str(row["pattern_id"]);
    const link = {
      propertyId: str(row["property_id"]),
      strength: str(row["strength"]),
      notes: str(row["notes"]),
    };
    if (!patPropMap.has(patId)) patPropMap.set(patId, []);
    patPropMap.get(patId)!.push(link);
  }

  // Build pattern → GDPR expectations
  const patGdprMap = new Map<string, Array<{ expectationId: string; strength: string; notes: string }>>();
  for (const row of patToGdprRows) {
    const patId = str(row["pattern_id"]);
    const link = {
      expectationId: str(row["expectation_id"]),
      strength: str(row["strength"]),
      notes: str(row["notes"]),
    };
    if (!patGdprMap.has(patId)) patGdprMap.set(patId, []);
    patGdprMap.get(patId)!.push(link);
  }

  const patterns: Record<string, unknown> = {};
  for (const row of patCatRows) {
    const id = str(row["pattern_id"]);
    if (!id) continue;
    const ref = patRefMap.get(id) || {};

    patterns[id] = {
      id,
      name: str(row["pattern_name"]),
      slug: str(row["slug"]),
      definition: str(row["definition"]),
      definitionLong: str(ref["definition_long"]),
      useCases: parseJsonArray(ref["use_cases"]),
      designGuidance: parseJsonArray(ref["design_guidance"]),
      pitfalls: parseJsonArray(ref["pitfalls"]),
      evaluativeQuestions: parseJsonArray(ref["evaluative_questions"]),
      heuristicsSupported: parseJsonArray(ref["heuristics_supported"]),
      evidenceIds: parseJsonArray(ref["evidence_ids"]),
      exampleEntryNotes: parseJsonArray(ref["example_entry_notes"]),
      typicalProperties: patPropMap.get(id) || [],
      gdprExpectations: patGdprMap.get(id) || [],
    };
  }

  writeJson("patterns.json", patterns);

  // ================================================================
  // 3. properties.json
  // ================================================================
  console.log("Generating properties.json...");

  // Build property reference lookup
  const propRefMap = new Map<string, Row>();
  for (const row of propRefRows) {
    propRefMap.set(str(row["property_id"]), row);
  }

  // Build property → GDPR expectations
  const propGdprMap = new Map<string, Array<{ expectationId: string; strength: string; notes: string }>>();
  for (const row of propToGdprRows) {
    const propId = str(row["property_id"]);
    const link = {
      expectationId: str(row["expectation_id"]),
      strength: str(row["strength"]),
      notes: str(row["notes"]),
    };
    if (!propGdprMap.has(propId)) propGdprMap.set(propId, []);
    propGdprMap.get(propId)!.push(link);
  }

  const properties: Record<string, unknown> = {};
  for (const row of propRows) {
    const id = str(row["property_id"]);
    if (!id) continue;
    const ref = propRefMap.get(id) || {};

    properties[id] = {
      id,
      name: str(row["property_name"]),
      slug: str(row["slug"]),
      definition: str(row["definition"]),
      howToSpot: str(row["how_to_spot (observable indicators)"]),
      definitionLong: str(ref["definition_long"]),
      howToSpotDetailed: parseJsonArray(ref["how_to_spot"]),
      designMoves: parseJsonArray(ref["design_moves"]),
      pitfalls: parseJsonArray(ref["pitfalls"]),
      evaluativeQuestions: parseJsonArray(ref["evaluative_questions"]),
      heuristicsSupported: parseJsonArray(ref["heuristics_supported"]),
      evidenceIds: parseJsonArray(ref["evidence_ids"]),
      gdprExpectations: propGdprMap.get(id) || [],
    };
  }

  writeJson("properties.json", properties);

  // ================================================================
  // 4. facets.json
  // ================================================================
  console.log("Generating facets.json...");

  const facetCategories: Record<string, unknown> = {};
  let facetSortOrder = 0;

  for (const [key, config] of Object.entries(facetSheetMap)) {
    facetSortOrder++;
    const rows = readSheet(wb, config.sheetName);

    if (key === "risk_context") {
      // Risk context has a different schema
      const values = rows.map((row, i) => ({
        id: str(row["risk_id"]),
        label: str(row["risk_label"]),
        definition: str(row["definition (tagging guidance)"]),
        examples: str(row["examples of when to apply"]),
        defaultSelected: false,
        notes: "",
        sortOrder: i + 1,
      }));

      facetCategories[key] = {
        id: key,
        label: config.label,
        multiSelect: config.multiSelect,
        sortOrder: facetSortOrder,
        values,
      };
    } else {
      // Standard facet schema
      const values = rows.map((row, i) => ({
        id: str(row["value_id"]),
        label: str(row["value_label"]),
        definition: str(row["definition"]),
        defaultSelected: bool(row["default_selected"]),
        notes: str(row["notes"]),
        sortOrder: i + 1,
      }));

      facetCategories[key] = {
        id: key,
        label: config.label,
        multiSelect: config.multiSelect,
        sortOrder: facetSortOrder,
        values,
      };
    }
  }

  writeJson("facets.json", { categories: facetCategories });

  // ================================================================
  // 5. reference.json
  // ================================================================
  console.log("Generating reference.json...");

  // Evidence sources
  const evidence: Record<string, unknown> = {};
  for (const row of evidenceRows) {
    const id = str(row["evidence_id"]);
    if (!id) continue;
    evidence[id] = {
      id,
      title: str(row["title"]),
      year: str(row["year"]),
      url: str(row["url"]),
      evidenceType: str(row["evidence_type"]),
      appliesToPatternIds: parseJsonArray(row["applies_to_pattern_ids"]),
      appliesToPropertyIds: parseJsonArray(row["applies_to_property_ids"]),
      notes: str(row["notes"]),
    };
  }

  // Heuristics
  const heuristics: Record<string, unknown> = {};
  for (const row of heuristicRows) {
    const id = str(row["heuristic_id"]);
    if (!id) continue;
    heuristics[id] = {
      id,
      name: str(row["heuristic_name"]),
      slug: str(row["slug"]),
      definition: str(row["definition"]),
      sourceUrl: str(row["source_url"]),
    };
  }

  // Expectation tags -- add regulationId derived from the ID prefix
  const expectations: Record<string, unknown> = {};
  for (const row of expectationRows) {
    const id = str(row["expectation_id"]);
    if (!id) continue;

    // Derive regulationId from prefix (e.g., "GDPR-A12-..." → "GDPR")
    const regulationId = id.split("-")[0] || "GDPR";

    expectations[id] = {
      id,
      regulationId,
      article: str(row["article"]),
      articleUrl: str(row["article_url"]),
      shortLabel: str(row["short_label"]),
      description: str(row["description"]),
    };
  }

  writeJson("reference.json", { evidence, heuristics, expectations });

  // ================================================================
  // 6. regulations.json
  // ================================================================
  console.log("Generating regulations.json...");

  // Seed with known regulations; derive additional ones from expectation tag prefixes
  const regulationIds = new Set<string>();
  for (const row of expectationRows) {
    const id = str(row["expectation_id"]);
    if (id) regulationIds.add(id.split("-")[0]);
  }
  // Also collect from example regulation_ids
  for (const row of exampleRows) {
    for (const regId of parseJsonArray(row["regulation_ids"])) {
      regulationIds.add(regId);
    }
  }

  const REGULATION_SEED: Record<string, { name: string; shortName: string; jurisdiction: string; url: string; notes: string }> = {
    GDPR: {
      name: "General Data Protection Regulation",
      shortName: "GDPR",
      jurisdiction: "EU/EEA",
      url: "https://gdpr-info.eu/",
      notes: "Primary regulation for initial launch",
    },
    CCPA: {
      name: "California Consumer Privacy Act",
      shortName: "CCPA",
      jurisdiction: "US (California)",
      url: "https://oag.ca.gov/privacy/ccpa",
      notes: "",
    },
    CPRA: {
      name: "California Privacy Rights Act",
      shortName: "CPRA",
      jurisdiction: "US (California)",
      url: "https://cppa.ca.gov/",
      notes: "Amends and extends CCPA",
    },
    PIPEDA: {
      name: "Personal Information Protection and Electronic Documents Act",
      shortName: "PIPEDA",
      jurisdiction: "Canada",
      url: "https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/",
      notes: "",
    },
    LGPD: {
      name: "Lei Geral de Proteção de Dados",
      shortName: "LGPD",
      jurisdiction: "Brazil",
      url: "https://www.gov.br/esporte/pt-br/acesso-a-informacao/lgpd",
      notes: "",
    },
    HIPAA: {
      name: "Health Insurance Portability and Accountability Act",
      shortName: "HIPAA",
      jurisdiction: "US",
      url: "https://www.hhs.gov/hipaa/index.html",
      notes: "Healthcare sector specific",
    },
    COPPA: {
      name: "Children's Online Privacy Protection Act",
      shortName: "COPPA",
      jurisdiction: "US",
      url: "https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa",
      notes: "Children's data specific",
    },
    ePrivacy: {
      name: "ePrivacy Directive",
      shortName: "ePrivacy",
      jurisdiction: "EU/EEA",
      url: "https://digital-strategy.ec.europa.eu/en/policies/eprivacy-directive",
      notes: "Cookie/electronic communications specific",
    },
    POPIA: {
      name: "Protection of Personal Information Act",
      shortName: "POPIA",
      jurisdiction: "South Africa",
      url: "https://popia.co.za/",
      notes: "",
    },
  };

  const regulations: Record<string, unknown> = {};
  for (const regId of regulationIds) {
    const seed = REGULATION_SEED[regId];
    regulations[regId] = seed
      ? { id: regId, ...seed }
      : { id: regId, name: regId, shortName: regId, jurisdiction: "", url: "", notes: "Auto-generated stub" };
  }

  writeJson("regulations.json", regulations);

  // ================================================================
  // 7. examples.json
  // ================================================================
  console.log("Generating examples.json...");

  const examples: Record<string, unknown> = {};
  for (const row of exampleRows) {
    const id = str(row["example_id"]);
    if (!id) continue;

    // Resolve screenshotUrl: prefer local asset, then external link
    const linkToScreenshot = str(row["link_to_screenshot"]);
    const assetsPrimaryRaw = parseJsonArray(row["assets_primary"]);
    const screenshotUrl = assetsPrimaryRaw.length > 0
      ? assetsPrimaryRaw[0]
      : linkToScreenshot || "";

    examples[id] = {
      id,
      title: str(row["title"]),
      sourceUrl: str(row["source_url"]),
      linkToScreenshot,
      figmaUrl: str(row["figma_url"]),
      primaryFlowId: str(row["primary_flow_id"]),
      summary: str(row["summary"]),
      screenshotUrl,
      regulationIds: parseJsonArray(row["regulation_ids"]),
      patternIds: parseJsonArray(row["pattern_ids"]),
      propertyIds: parseJsonArray(row["property_ids"]),
      facetProductTypeIds: parseJsonArray(row["facet_product_type_ids"]),
      facetOrgTypeIds: parseJsonArray(row["facet_org_type_ids"]),
      facetSectorIds: parseJsonArray(row["facet_sector_ids"]),
      facetJurisdictionIds: parseJsonArray(row["facet_jurisdiction_ids"]),
      facetSurfaceIds: parseJsonArray(row["facet_surface_ids"]),
      facetDeviceIds: parseJsonArray(row["facet_device_ids"]),
      facetDataTypeIds: parseJsonArray(row["facet_data_type_ids"]),
      riskContextIds: parseJsonArray(row["risk_context_ids"]),
      gdprExpectationTags: parseJsonArray(row["gdpr_expectation_tags"]),
      ciNotes: str(row["ci_notes"]),
      evaluativeNotes: str(row["evaluative_notes"]),
      assetsPrimary: parseJsonArray(row["assets_primary"]),
      assetsSecondary: parseJsonArray(row["assets_secondary"]),
      sourceProduct: str(row["source_product"]),
      sourceType: str(row["source_type"]),
      dateCaptured: str(row["date_captured"]),
      curator: str(row["curator"]),
      reviewStatus: str(row["review_status"]),
      notesInternal: str(row["notes_internal"]),
    };
  }

  writeJson("examples.json", examples);

  // ================================================================
  // Validation
  // ================================================================
  console.log("\n--- Validation ---");

  const validFlowIds = new Set(Object.keys(flows));
  const validPatternIds = new Set(Object.keys(patterns));
  const validPropertyIds = new Set(Object.keys(properties));
  const validEvidenceIds = new Set(Object.keys(evidence));
  const validHeuristicIds = new Set(Object.keys(heuristics));
  const validExpectationIds = new Set(Object.keys(expectations));
  const validRegulationIds = new Set(Object.keys(regulations));

  // Collect all valid facet value IDs
  const validFacetValueIds = new Set<string>();
  for (const cat of Object.values(facetCategories) as Array<{ values: Array<{ id: string }> }>) {
    for (const v of cat.values) {
      if (v.id) validFacetValueIds.add(v.id);
    }
  }

  let errors = 0;
  function validationError(msg: string) {
    console.error(`  ✗ ${msg}`);
    errors++;
  }

  // Validate flow → pattern recommendations
  for (const [flowId, flow] of Object.entries(flows) as Array<[string, { recommendedPatterns: Array<{ patternId: string }> }]>) {
    for (const rec of flow.recommendedPatterns) {
      if (!validPatternIds.has(rec.patternId)) {
        validationError(`Flow ${flowId} references unknown pattern ${rec.patternId}`);
      }
    }
  }

  // Validate pattern references
  for (const [patId, pat] of Object.entries(patterns) as Array<[string, {
    heuristicsSupported: string[];
    evidenceIds: string[];
    typicalProperties: Array<{ propertyId: string }>;
    gdprExpectations: Array<{ expectationId: string }>;
  }]>) {
    for (const hId of pat.heuristicsSupported) {
      if (!validHeuristicIds.has(hId)) {
        validationError(`Pattern ${patId} references unknown heuristic ${hId}`);
      }
    }
    for (const eId of pat.evidenceIds) {
      if (!validEvidenceIds.has(eId)) {
        validationError(`Pattern ${patId} references unknown evidence ${eId}`);
      }
    }
    for (const tp of pat.typicalProperties) {
      if (!validPropertyIds.has(tp.propertyId)) {
        validationError(`Pattern ${patId} references unknown property ${tp.propertyId}`);
      }
    }
    for (const ge of pat.gdprExpectations) {
      if (!validExpectationIds.has(ge.expectationId)) {
        validationError(`Pattern ${patId} references unknown expectation ${ge.expectationId}`);
      }
    }
  }

  // Validate property references
  for (const [propId, prop] of Object.entries(properties) as Array<[string, {
    heuristicsSupported: string[];
    evidenceIds: string[];
    gdprExpectations: Array<{ expectationId: string }>;
  }]>) {
    for (const hId of prop.heuristicsSupported) {
      if (!validHeuristicIds.has(hId)) {
        validationError(`Property ${propId} references unknown heuristic ${hId}`);
      }
    }
    for (const eId of prop.evidenceIds) {
      if (!validEvidenceIds.has(eId)) {
        validationError(`Property ${propId} references unknown evidence ${eId}`);
      }
    }
    for (const ge of prop.gdprExpectations) {
      if (!validExpectationIds.has(ge.expectationId)) {
        validationError(`Property ${propId} references unknown expectation ${ge.expectationId}`);
      }
    }
  }

  // Validate examples
  for (const [exId, ex] of Object.entries(examples) as Array<[string, {
    primaryFlowId: string;
    patternIds: string[];
    propertyIds: string[];
    regulationIds: string[];
    facetProductTypeIds: string[];
    facetOrgTypeIds: string[];
    facetSectorIds: string[];
    facetJurisdictionIds: string[];
    facetSurfaceIds: string[];
    facetDeviceIds: string[];
    facetDataTypeIds: string[];
    riskContextIds: string[];
    gdprExpectationTags: string[];
  }]>) {
    if (ex.primaryFlowId && !validFlowIds.has(ex.primaryFlowId)) {
      validationError(`Example ${exId} references unknown flow ${ex.primaryFlowId}`);
    }
    for (const pId of ex.patternIds) {
      if (!validPatternIds.has(pId)) {
        validationError(`Example ${exId} references unknown pattern ${pId}`);
      }
    }
    for (const pId of ex.propertyIds) {
      if (!validPropertyIds.has(pId)) {
        validationError(`Example ${exId} references unknown property ${pId}`);
      }
    }
    for (const rId of ex.regulationIds) {
      if (!validRegulationIds.has(rId)) {
        validationError(`Example ${exId} references unknown regulation ${rId}`);
      }
    }
    const allFacetIds = [
      ...ex.facetProductTypeIds,
      ...ex.facetOrgTypeIds,
      ...ex.facetSectorIds,
      ...ex.facetJurisdictionIds,
      ...ex.facetSurfaceIds,
      ...ex.facetDeviceIds,
      ...ex.facetDataTypeIds,
      ...ex.riskContextIds,
    ];
    for (const fId of allFacetIds) {
      if (!validFacetValueIds.has(fId)) {
        validationError(`Example ${exId} references unknown facet value ${fId}`);
      }
    }
    for (const eId of ex.gdprExpectationTags) {
      if (!validExpectationIds.has(eId)) {
        validationError(`Example ${exId} references unknown expectation ${eId}`);
      }
    }
  }

  // Summary
  console.log("");
  if (errors === 0) {
    console.log("✓ All references valid. No integrity errors found.");
  } else {
    console.log(`✗ Found ${errors} validation error(s). Review above.`);
  }

  console.log("\nStats:");
  console.log(`  Flows: ${Object.keys(flows).length}`);
  console.log(`  Flow categories: ${flowCategories.length}`);
  console.log(`  Patterns: ${Object.keys(patterns).length}`);
  console.log(`  Properties: ${Object.keys(properties).length}`);
  console.log(`  Facet categories: ${Object.keys(facetCategories).length}`);
  console.log(`  Evidence sources: ${Object.keys(evidence).length}`);
  console.log(`  Heuristics: ${Object.keys(heuristics).length}`);
  console.log(`  Expectation tags: ${Object.keys(expectations).length}`);
  console.log(`  Regulations: ${Object.keys(regulations).length}`);
  console.log(`  Examples: ${Object.keys(examples).length}`);
  console.log("\nDone.");
}

generate();
