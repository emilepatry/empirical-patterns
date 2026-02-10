// ==========================================================================
// Empirical Patterns — Data Layer
// Typed accessors for the generated JSON files.
// All data is imported statically (resolved at build time by Next.js).
// ==========================================================================

import type {
  Flow,
  FlowCategory,
  FlowsData,
  Pattern,
  Property,
  FacetsData,
  FacetCategory,
  FacetValue,
  ReferenceData,
  EvidenceSource,
  Heuristic,
  ExpectationTag,
  Regulation,
  Example,
} from "./types";
import { FACET_TO_EXAMPLE_FIELD } from "./types";

// Static JSON imports (resolved at build time via resolveJsonModule)
import flowsJson from "@/data/flows.json";
import patternsJson from "@/data/patterns.json";
import propertiesJson from "@/data/properties.json";
import facetsJson from "@/data/facets.json";
import referenceJson from "@/data/reference.json";
import regulationsJson from "@/data/regulations.json";
import examplesJson from "@/data/examples.json";

// Cast to typed structures
const flowsData = flowsJson as unknown as FlowsData;
const patternsData = patternsJson as Record<string, Pattern>;
const propertiesData = propertiesJson as Record<string, Property>;
const facetsData = facetsJson as FacetsData;
const referenceData = referenceJson as ReferenceData;
const regulationsData = regulationsJson as Record<string, Regulation>;
const examplesData = examplesJson as Record<string, Example>;

// ==========================================================================
// Utilities
// ==========================================================================

/** Generate a URL-safe slug from a string */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Enrich a raw flow object with a computed slug if not already present.
 * This ensures flows work with slug-based routing even if the JSON
 * was generated before slugs were added.
 */
function enrichFlow(flow: Flow): Flow {
  if (flow.slug) return flow;
  return { ...flow, slug: slugify(flow.name) };
}

// ==========================================================================
// Flows
// ==========================================================================

/** All flow categories, sorted by sortOrder */
export function getFlowCategories(): FlowCategory[] {
  return [...flowsData.flowCategories].sort((a, b) => a.sortOrder - b.sortOrder);
}

/** All flows as an array, ordered by ID */
export function getFlows(): Flow[] {
  return Object.values(flowsData.flows)
    .map(enrichFlow)
    .sort((a, b) => a.id.localeCompare(b.id));
}

/** Single flow by ID */
export function getFlow(id: string): Flow | undefined {
  const flow = flowsData.flows[id];
  return flow ? enrichFlow(flow) : undefined;
}

/** Flow by slug */
export function getFlowBySlug(slug: string): Flow | undefined {
  return getFlows().find((f) => f.slug === slug);
}

/** All flows belonging to a category, sorted by ID */
export function getFlowsByCategory(categoryId: string): Flow[] {
  return getFlows().filter((f) => f.categoryId === categoryId);
}

/** Flows grouped by category, in category sort order */
export function getFlowsGrouped(): Array<{ category: FlowCategory; flows: Flow[] }> {
  const categories = getFlowCategories();
  return categories.map((cat) => ({
    category: cat,
    flows: getFlowsByCategory(cat.id),
  }));
}

// ==========================================================================
// Patterns
// ==========================================================================

/** All patterns as an array */
export function getPatterns(): Pattern[] {
  return Object.values(patternsData);
}

/** Single pattern by ID */
export function getPattern(id: string): Pattern | undefined {
  return patternsData[id];
}

/** Pattern by slug */
export function getPatternBySlug(slug: string): Pattern | undefined {
  return getPatterns().find((p) => p.slug === slug);
}

/** Get patterns recommended for a given flow (with priority info) */
export function getPatternsForFlow(flowId: string): Array<{ pattern: Pattern; priority: string; notes: string }> {
  const flow = getFlow(flowId);
  if (!flow) return [];
  return flow.recommendedPatterns
    .map((rec) => {
      const pattern = getPattern(rec.patternId);
      return pattern ? { pattern, priority: rec.priority, notes: rec.notes } : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);
}

// ==========================================================================
// Properties
// ==========================================================================

/** All properties as an array */
export function getProperties(): Property[] {
  return Object.values(propertiesData);
}

/** Single property by ID */
export function getProperty(id: string): Property | undefined {
  return propertiesData[id];
}

/** Property by slug */
export function getPropertyBySlug(slug: string): Property | undefined {
  return getProperties().find((p) => p.slug === slug);
}

/** Get properties typically associated with a pattern */
export function getPropertiesForPattern(patternId: string): Array<{ property: Property; strength: string; notes: string }> {
  const pattern = getPattern(patternId);
  if (!pattern) return [];
  return pattern.typicalProperties
    .map((link) => {
      const property = getProperty(link.propertyId);
      return property ? { property, strength: link.strength, notes: link.notes } : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);
}

// ==========================================================================
// Facets
// ==========================================================================

/** All facet categories, sorted by sortOrder */
export function getFacetCategories(): FacetCategory[] {
  return Object.values(facetsData.categories).sort((a, b) => a.sortOrder - b.sortOrder);
}

/** Single facet category by key */
export function getFacetCategory(key: string): FacetCategory | undefined {
  return facetsData.categories[key];
}

/** Resolve a facet value ID to its label/definition */
export function getFacetValue(valueId: string): FacetValue | undefined {
  for (const cat of Object.values(facetsData.categories)) {
    const found = cat.values.find((v) => v.id === valueId);
    if (found) return found;
  }
  return undefined;
}

// ==========================================================================
// Reference (Evidence, Heuristics, Expectations)
// ==========================================================================

/** All evidence sources */
export function getEvidenceSources(): EvidenceSource[] {
  return Object.values(referenceData.evidence);
}

/** Single evidence source by ID */
export function getEvidence(id: string): EvidenceSource | undefined {
  return referenceData.evidence[id];
}

/** Evidence sources that apply to a given pattern */
export function getEvidenceForPattern(patternId: string): EvidenceSource[] {
  return getEvidenceSources().filter((e) => e.appliesToPatternIds.includes(patternId));
}

/** Evidence sources that apply to a given property */
export function getEvidenceForProperty(propertyId: string): EvidenceSource[] {
  return getEvidenceSources().filter((e) => e.appliesToPropertyIds.includes(propertyId));
}

/** All heuristics */
export function getHeuristics(): Heuristic[] {
  return Object.values(referenceData.heuristics);
}

/** Single heuristic by ID */
export function getHeuristic(id: string): Heuristic | undefined {
  return referenceData.heuristics[id];
}

/** All expectation tags */
export function getExpectationTags(): ExpectationTag[] {
  return Object.values(referenceData.expectations);
}

/** Single expectation tag by ID */
export function getExpectationTag(id: string): ExpectationTag | undefined {
  return referenceData.expectations[id];
}

/** Expectation tags for a given regulation */
export function getExpectationTagsByRegulation(regulationId: string): ExpectationTag[] {
  return getExpectationTags().filter((e) => e.regulationId === regulationId);
}

// ==========================================================================
// Regulations
// ==========================================================================

/** All regulations */
export function getRegulations(): Regulation[] {
  return Object.values(regulationsData);
}

/** Single regulation by ID */
export function getRegulation(id: string): Regulation | undefined {
  return regulationsData[id];
}

// ==========================================================================
// Examples
// ==========================================================================

/** All examples as an array */
export function getExamples(): Example[] {
  return Object.values(examplesData);
}

/** Single example by ID */
export function getExample(id: string): Example | undefined {
  return examplesData[id];
}

/** Examples for a given flow */
export function getExamplesByFlow(flowId: string): Example[] {
  return getExamples().filter((ex) => ex.primaryFlowId === flowId);
}

/** Examples that use a given pattern */
export function getExamplesByPattern(patternId: string): Example[] {
  return getExamples().filter((ex) => ex.patternIds.includes(patternId));
}

/** Examples that exhibit a given property */
export function getExamplesByProperty(propertyId: string): Example[] {
  return getExamples().filter((ex) => ex.propertyIds.includes(propertyId));
}

/**
 * Filter examples by multiple facet selections.
 * `filters` is a record of facet category key → selected value IDs.
 * An example matches if it has at least one selected value in every active facet category.
 * Empty/unset categories are ignored (match all).
 */
export function filterExamples(
  examples: Example[],
  filters: Record<string, string[]>
): Example[] {
  const activeFilters = Object.entries(filters).filter(
    ([, values]) => values.length > 0
  );

  if (activeFilters.length === 0) return examples;

  return examples.filter((ex) =>
    activeFilters.every(([facetKey, selectedValues]) => {
      const fieldName = FACET_TO_EXAMPLE_FIELD[facetKey];
      if (!fieldName) return true;
      const exampleValues = ex[fieldName];
      if (!Array.isArray(exampleValues)) return true;
      return selectedValues.some((v) => (exampleValues as string[]).includes(v));
    })
  );
}

// ==========================================================================
// Cross-reference utilities
// ==========================================================================

/** Get all unique regulation IDs across all examples */
export function getUniqueRegulationIds(): string[] {
  const set = new Set<string>();
  for (const ex of getExamples()) {
    for (const r of ex.regulationIds) set.add(r);
  }
  return Array.from(set).sort();
}

/** Count examples per flow */
export function getExampleCountsByFlow(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const ex of getExamples()) {
    if (ex.primaryFlowId) {
      counts[ex.primaryFlowId] = (counts[ex.primaryFlowId] || 0) + 1;
    }
  }
  return counts;
}

/** Count examples per pattern */
export function getExampleCountsByPattern(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const ex of getExamples()) {
    for (const pId of ex.patternIds) {
      counts[pId] = (counts[pId] || 0) + 1;
    }
  }
  return counts;
}

/** Examples for a given regulation */
export function getExamplesByRegulation(regulationId: string): Example[] {
  return getExamples().filter((ex) => ex.regulationIds.includes(regulationId));
}

/** Examples tagged with a given expectation */
export function getExamplesByExpectation(expectationId: string): Example[] {
  return getExamples().filter((ex) => ex.gdprExpectationTags.includes(expectationId));
}

/** Patterns that have expectations for a given regulation */
export function getPatternsForRegulation(regulationId: string): Pattern[] {
  return getPatterns().filter((p) =>
    p.gdprExpectations.some((ge) => ge.expectationId.startsWith(regulationId + "-"))
  );
}

/** Properties that have expectations for a given regulation */
export function getPropertiesForRegulation(regulationId: string): Property[] {
  return getProperties().filter((p) =>
    p.gdprExpectations.some((ge) => ge.expectationId.startsWith(regulationId + "-"))
  );
}

/** Patterns that cite a specific expectation */
export function getPatternsByExpectation(expectationId: string): Array<{ pattern: Pattern; strength: string; notes: string }> {
  const results: Array<{ pattern: Pattern; strength: string; notes: string }> = [];
  for (const pattern of getPatterns()) {
    const match = pattern.gdprExpectations.find((ge) => ge.expectationId === expectationId);
    if (match) {
      results.push({ pattern, strength: match.strength, notes: match.notes });
    }
  }
  return results;
}

/** Properties that cite a specific expectation */
export function getPropertiesByExpectation(expectationId: string): Array<{ property: Property; strength: string; notes: string }> {
  const results: Array<{ property: Property; strength: string; notes: string }> = [];
  for (const property of getProperties()) {
    const match = property.gdprExpectations.find((ge) => ge.expectationId === expectationId);
    if (match) {
      results.push({ property, strength: match.strength, notes: match.notes });
    }
  }
  return results;
}
