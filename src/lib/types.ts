// ==========================================================================
// Empirical Patterns — Data Types
// Generated JSON structure from: scripts/generate-data.ts
// ==========================================================================

// --------------------------------------------------------------------------
// Flows (flows.json)
// --------------------------------------------------------------------------

export interface FlowCategory {
  id: string;
  name: string;
  sortOrder: number;
}

export interface PatternRecommendation {
  patternId: string;
  priority: "High" | "Med" | "Low";
  notes: string;
}

export interface Flow {
  id: string;
  slug: string;
  categoryId: string;
  name: string;
  definition: string;
  recommendedPatterns: PatternRecommendation[];
}

export interface FlowsData {
  flowCategories: FlowCategory[];
  flows: Record<string, Flow>;
}

// --------------------------------------------------------------------------
// Patterns (patterns.json)
// --------------------------------------------------------------------------

export interface TypicalPropertyLink {
  propertyId: string;
  strength: "Primary" | "Secondary";
  notes: string;
}

export interface GdprExpectationLink {
  expectationId: string;
  strength: "Primary" | "Secondary";
  notes: string;
}

export interface Pattern {
  id: string;
  name: string;
  slug: string;
  definition: string;
  definitionLong: string;
  useCases: string[];
  designGuidance: string[];
  pitfalls: string[];
  evaluativeQuestions: string[];
  heuristicsSupported: string[];
  evidenceIds: string[];
  exampleEntryNotes: string[];
  typicalProperties: TypicalPropertyLink[];
  gdprExpectations: GdprExpectationLink[];
}

// --------------------------------------------------------------------------
// Properties (properties.json)
// --------------------------------------------------------------------------

export interface Property {
  id: string;
  name: string;
  slug: string;
  definition: string;
  howToSpot: string;
  definitionLong: string;
  howToSpotDetailed: string[];
  designMoves: string[];
  pitfalls: string[];
  evaluativeQuestions: string[];
  heuristicsSupported: string[];
  evidenceIds: string[];
  gdprExpectations: GdprExpectationLink[];
}

// --------------------------------------------------------------------------
// Facets (facets.json)
// --------------------------------------------------------------------------

export interface FacetValue {
  id: string;
  label: string;
  definition: string;
  defaultSelected: boolean;
  notes: string;
  sortOrder: number;
  /** Only present on risk_context facet values */
  examples?: string;
}

export interface FacetCategory {
  id: string;
  label: string;
  multiSelect: boolean;
  sortOrder: number;
  values: FacetValue[];
}

export interface FacetsData {
  categories: Record<string, FacetCategory>;
}

// --------------------------------------------------------------------------
// Reference (reference.json)
// --------------------------------------------------------------------------

export interface EvidenceSource {
  id: string;
  title: string;
  year: string;
  url: string;
  evidenceType: string;
  appliesToPatternIds: string[];
  appliesToPropertyIds: string[];
  notes: string;
}

export interface Heuristic {
  id: string;
  name: string;
  slug: string;
  definition: string;
  sourceUrl: string;
}

export interface ExpectationTag {
  id: string;
  regulationId: string;
  article: string;
  articleUrl: string;
  shortLabel: string;
  description: string;
}

export interface ReferenceData {
  evidence: Record<string, EvidenceSource>;
  heuristics: Record<string, Heuristic>;
  expectations: Record<string, ExpectationTag>;
}

// --------------------------------------------------------------------------
// Regulations (regulations.json)
// --------------------------------------------------------------------------

export interface Regulation {
  id: string;
  name: string;
  shortName: string;
  jurisdiction: string;
  url: string;
  notes: string;
}

// --------------------------------------------------------------------------
// Examples (examples.json)
// --------------------------------------------------------------------------

export interface Example {
  id: string;
  title: string;
  sourceUrl: string;
  linkToScreenshot: string;
  figmaUrl: string;
  primaryFlowId: string;
  summary: string;
  /** Resolved image path for card display (local asset or external URL) */
  screenshotUrl: string;
  regulationIds: string[];
  patternIds: string[];
  propertyIds: string[];
  facetProductTypeIds: string[];
  facetOrgTypeIds: string[];
  facetSectorIds: string[];
  facetJurisdictionIds: string[];
  facetSurfaceIds: string[];
  facetDeviceIds: string[];
  facetDataTypeIds: string[];
  riskContextIds: string[];
  gdprExpectationTags: string[];
  ciNotes: string;
  evaluativeNotes: string;
  assetsPrimary: string[];
  assetsSecondary: string[];
  sourceProduct: string;
  sourceType: string;
  dateCaptured: string;
  curator: string;
  reviewStatus: string;
  notesInternal: string;
}

// --------------------------------------------------------------------------
// Facet field mapping (for filtering examples by facet category)
// --------------------------------------------------------------------------

/** Maps facet category keys to the corresponding field name on Example */
export const FACET_TO_EXAMPLE_FIELD: Record<string, keyof Example> = {
  product_type: "facetProductTypeIds",
  org_type: "facetOrgTypeIds",
  sector: "facetSectorIds",
  jurisdiction: "facetJurisdictionIds",
  surface: "facetSurfaceIds",
  device: "facetDeviceIds",
  data_type: "facetDataTypeIds",
  risk_context: "riskContextIds",
};
