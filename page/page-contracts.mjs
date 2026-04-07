/**
 * Compatibility layer.
 *
 * The page layer is now intentionally more flexible and lives in
 * `./page-blocks.mjs`. Keep this file so existing imports do not break, but
 * prefer the block registry and archetypes over hard page contracts.
 */

export {
  pageBlockMeta as pageContractMeta,
  pageBlocks as pageContracts,
  pageArchetypes,
  pagePlanningQuestions,
} from "./page-blocks.mjs";
