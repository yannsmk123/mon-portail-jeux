import { ReplayLibrary } from "../replays/ReplayLibrary.js";
import { type Express } from "express";
import { ParticipantStore } from "../tournaments/participants/index.js";
import { SeriesStore } from "../tournaments/series/index.js";
import { SwissProgram } from "../tournaments/swiss/index.js";
import { BotSeatingStore } from "../tournaments/bots/index.js";
import { EliminationStore } from "../tournaments/elimination/index.js";
import { ArbitrationService } from "../tournaments/arbitration/index.js";
import type { IssueTracker } from "#api/bugs/GitHubIssueTracker";
import type { DeckReportTracker } from "../community/deckReports.js";
import { TopCutProgram } from "../tournaments/topcut/index.js";
import { type Mailer } from "../email/mailer.js";
import { type DiscordAvatarSource } from "./discordAvatars.js";
import type { HumanVerifier } from "#api/accounts/turnstileVerifier";
import { AccountStore } from "./AccountStore.js";
export declare function installAccountRoutes(app: Express, store: AccountStore, participants?: ParticipantStore, series?: SeriesStore, swiss?: SwissProgram, elimination?: EliminationStore, botSeating?: BotSeatingStore, topCut?: TopCutProgram, arbitration?: ArbitrationService, bugTracker?: IssueTracker, mailer?: Mailer, deckReports?: DeckReportTracker, discordAvatars?: DiscordAvatarSource, replays?: ReplayLibrary, humanVerifier?: HumanVerifier): void;
//# sourceMappingURL=routes.d.ts.map