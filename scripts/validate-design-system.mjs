import { semanticColorBlueprint } from "../custom-semantic-tokens.mjs";
import { foundationTokenRegistry } from "../foundation/foundation-primitives.mjs";
import { componentRecipes, recipeMetadata } from "../recipes/component-recipes.mjs";
import { compositeRecipes } from "../composite/composite-recipes.mjs";
import { pageArchetypes, pageBlocks } from "../page/page-blocks.mjs";

const semanticLeafKeys = new Set(["description", "value"]);

const buildSemanticRegistry = (node, prefix, acc = new Set()) => {
  acc.add(prefix);

  if (!node || typeof node !== "object" || Array.isArray(node)) {
    return acc;
  }

  const keys = Object.keys(node);
  if (keys.length > 0 && keys.every((key) => semanticLeafKeys.has(key))) {
    return acc;
  }

  for (const [key, value] of Object.entries(node)) {
    const nextPrefix = key === "DEFAULT" ? prefix : `${prefix}.${key}`;
    buildSemanticRegistry(value, nextPrefix, acc);
  }

  return acc;
};

const semanticRegistry = new Set();
for (const [key, value] of Object.entries(semanticColorBlueprint)) {
  buildSemanticRegistry(value, `semantic.${key}`, semanticRegistry);
}

const colorPaletteRegistry = new Set(
  recipeMetadata.supportedColorPaletteSlots.map((slot) => `semantic.colorPalette.${slot}`),
);

const isSemanticReference = (value) => typeof value === "string" && value.startsWith("semantic.");
const isFoundationReference = (value) => typeof value === "string" && value.startsWith("foundation.");
const isComponentReference = (value) => typeof value === "string" && value.startsWith("component.");
const isCompositeReference = (value) => typeof value === "string" && value.startsWith("composite.");
const isPageBlockReference = (value) => typeof value === "string" && value.startsWith("pageBlock.");

const errors = [];
const componentStructureErrors = [];
const componentRegistry = new Set(Object.keys(componentRecipes).map((name) => `component.${name}`));
const compositeRegistry = new Set(Object.keys(compositeRecipes).map((name) => `composite.${name}`));
const pageBlockRegistry = new Set(Object.keys(pageBlocks).map((name) => `pageBlock.${name}`));
const allowedStatuses = new Set(recipeMetadata.supportedStatuses);

const walkValues = (node, path = []) => {
  if (Array.isArray(node)) {
    node.forEach((value, index) => walkValues(value, [...path, String(index)]));
    return;
  }

  if (!node || typeof node !== "object") {
    if (isSemanticReference(node) && !semanticRegistry.has(node) && !colorPaletteRegistry.has(node)) {
      errors.push(`Unknown semantic reference at ${path.join(".")}: ${node}`);
    }

    if (isFoundationReference(node) && !foundationTokenRegistry.includes(node)) {
      errors.push(`Unknown foundation reference at ${path.join(".")}: ${node}`);
    }

    if (isComponentReference(node) && !componentRegistry.has(node)) {
      errors.push(`Unknown component reference at ${path.join(".")}: ${node}`);
    }

    if (isCompositeReference(node) && !compositeRegistry.has(node)) {
      errors.push(`Unknown composite reference at ${path.join(".")}: ${node}`);
    }

    if (isPageBlockReference(node) && !pageBlockRegistry.has(node)) {
      errors.push(`Unknown page block reference at ${path.join(".")}: ${node}`);
    }
    return;
  }

  for (const [key, value] of Object.entries(node)) {
    walkValues(value, [...path, key]);
  }
};

for (const [name, config] of Object.entries(componentRecipes)) {
  for (const section of recipeMetadata.requiredSections) {
    if (!(section in config)) {
      componentStructureErrors.push(`Component ${name} is missing required section: ${section}`);
    }
  }

  if (!allowedStatuses.has(config.status)) {
    componentStructureErrors.push(`Component ${name} has unsupported status: ${String(config.status)}`);
  }

  if (!Array.isArray(config.slots) || config.slots.length === 0) {
    componentStructureErrors.push(`Component ${name} must define at least one slot.`);
  }

  if (!config.sizes || typeof config.sizes !== "object" || Object.keys(config.sizes).length === 0) {
    componentStructureErrors.push(`Component ${name} must define a non-empty sizes section.`);
  }

  if (!config.variants || typeof config.variants !== "object" || Object.keys(config.variants).length === 0) {
    componentStructureErrors.push(`Component ${name} must define a non-empty variants section.`);
  }

  if (!config.states || typeof config.states !== "object") {
    componentStructureErrors.push(`Component ${name} must define a states section.`);
  }

  if (!Array.isArray(config.implementationNotes)) {
    componentStructureErrors.push(`Component ${name} must define implementationNotes as an array.`);
  }
}

for (const componentName of recipeMetadata.priority0Components) {
  if (!(componentName in componentRecipes)) {
    componentStructureErrors.push(`Missing Priority 0 component: ${componentName}`);
  }
}

walkValues(componentRecipes, ["componentRecipes"]);
walkValues(compositeRecipes, ["compositeRecipes"]);
walkValues(pageBlocks, ["pageBlocks"]);
walkValues(pageArchetypes, ["pageArchetypes"]);

if (errors.length > 0 || componentStructureErrors.length > 0) {
  console.error("Design system validation failed.");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  for (const error of componentStructureErrors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Design system validation passed.");
console.log(`- semantic tokens indexed: ${semanticRegistry.size}`);
console.log(`- foundation paths indexed: ${foundationTokenRegistry.length}`);
console.log(`- components indexed: ${Object.keys(componentRecipes).length}`);
console.log(`- composites indexed: ${Object.keys(compositeRecipes).length}`);
console.log(`- page blocks indexed: ${Object.keys(pageBlocks).length}`);
console.log(`- page archetypes indexed: ${Object.keys(pageArchetypes).length}`);
console.log(`- component required sections checked: ${recipeMetadata.requiredSections.length}`);
console.log(`- priority 0 components checked: ${recipeMetadata.priority0Components.length}`);
