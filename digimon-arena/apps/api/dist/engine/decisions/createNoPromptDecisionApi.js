import { noPromptDecisionApis } from "#api/engine/decisions/noPromptDecisionApis";
export function createNoPromptDecisionApi() {
    const api = Object.freeze({
        optional: async () => false,
        chooseTargets: async () => [],
        selectCards: async () => [],
        selectPermanents: async () => [],
        chooseOption: async () => 0,
    });
    noPromptDecisionApis.add(api);
    return api;
}
