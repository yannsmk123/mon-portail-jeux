import { readFile } from "node:fs/promises";
import { mainActionReady } from "../training/actions.js";
import { createAsyncTrainingPolicy } from "../training/policy.js";
import { createResidualPolicy } from "./residualPolicy.js";
import { evolutionDeck } from "./decks.js";
import { chooseHeuristic, parseHeuristic } from "./heuristic.js";
let programs;
function deckKey(deck) {
    return JSON.stringify([[...deck.mainDeck].sort(), [...deck.eggDeck].sort()]);
}
/** An explicit preview policy is validated before admitting rooms. */
export async function startEvolvedBots(environment) {
    const path = environment.AEGIS_BOT_HEURISTIC;
    if (!path)
        return;
    if (environment.AEGIS_BOT_CHECKPOINT)
        throw new Error("Configure one bot policy: heuristic or checkpoint");
    if (programs !== undefined)
        throw new Error("Evolved bot policies are already started");
    const value = JSON.parse(await readFile(path, "utf8"));
    if (value?.schemaVersion !== 1 ||
        typeof value.pilots !== "object" ||
        value.pilots === null ||
        Array.isArray(value.pilots))
        throw new Error("Expected a versioned heuristic pilot catalog");
    const generic = parseHeuristic(value.generic);
    const pilots = new Map();
    for (const [version, program] of Object.entries(value.pilots)) {
        let deck;
        try {
            deck = evolutionDeck(version).deck;
        }
        catch (error) {
            throw new Error(`Unknown heuristic deck: ${version}`, { cause: error });
        }
        const key = deckKey(deck);
        if (pilots.has(key))
            throw new Error(`Duplicate heuristic deck multiset: ${version}`);
        pilots.set(key, parseHeuristic(program));
    }
    programs = { generic, pilots };
}
export function stopEvolvedBots() {
    programs = undefined;
}
/** The scorer sees the same filtered observations used in the evaluation harness. */
export function evolvedBotOptions(input) {
    const active = programs;
    if (active === undefined)
        return undefined;
    const program = active.pilots.get(deckKey(input.decks[input.seat])) ?? active.generic;
    let disabled = false;
    const disable = () => {
        disabled = true;
    };
    const policy = program.basePolicy === "projected-balanced"
        ? createResidualPolicy({
            engine: input.engine,
            seat: input.seat,
            seed: (input.seed ?? 0) + input.seat * 7919,
            program,
        })
        : createAsyncTrainingPolicy(input.engine, input.seat, async (window) => {
            if (disabled)
                throw new Error("Heuristic action rejected; using the standard bot for this match");
            return chooseHeuristic(program, window, (input.seed ?? 0) + input.seat * 7919);
        });
    return {
        policy: {
            ...policy,
            name: `evolved:${program.title}`,
            chooseMainAction(view, signal) {
                if (disabled)
                    throw new Error("Heuristic action rejected; using the standard bot for this match");
                return policy.chooseMainAction(view, signal);
            },
            noteRejected: disable,
            onEngineRejection: disable,
        },
        rebindEngine: (engine) => evolvedBotOptions({ ...input, engine }),
        canChooseMainAction: () => mainActionReady(input.engine),
        policyTimeoutMs: 1_000,
    };
}
