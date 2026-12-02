// Browser implementation of the local Arcade Studio core. All validation runs on-device.

export const AI_LEVELS = ['Débutant', 'Facile', 'Normale', 'Difficile', 'Expert', 'Maître'];
export const AI_PROFILES = ['Équilibré', 'Agressif', 'Contrôle', 'Défensif', 'Évolution', 'Combo'];
export const projectSchema = 'digimon-arena.arcade-studio.project.v1';
export const packSchema = 'digimon-arena.arcade-pack.v1';
export const blankProject = () => ({ schema: projectSchema, version: 1, avatars: [], characters: [], decks: [], opponents: [], campaigns: [] });
const cardCode = /\b([A-Z]{1,3}\d{0,2}-\d{2,3})(?:_P\d+)?\b/gi;
const normalizeCode = (code) => code.toUpperCase().replace(/^([A-Z]+)0+(\d)/, '$1$2').replace(/_P\d+$/i, '');
const copyCount = /^x?(\d{1,3})x?$/i;
const dateToday = () => new Date().toISOString().slice(0, 10);
const msg = (field, text) => ({ field, text });

export function compileCatalog(cards, events = [], pairs = [], asOf = dateToday()) {
  const byId = new Map(cards.map((c) => [c.cardId, c]));
  const sorted = [...events].filter((e) => e.effectiveDate <= asOf).sort((a, b) => a.effectiveDate.localeCompare(b.effectiveDate));
  const restrictions = new Map();
  for (const e of sorted) {
    if (e.action === 'lift') restrictions.delete(e.cardId);
    else restrictions.set(e.cardId, e);
  }
  return { byId, restrictions, pairs: pairs.filter((p) => p.effectiveDate <= asOf && (!p.untilDate || asOf < p.untilDate)), asOf };
}

export function parseDeckText(text, catalog) {
  const raw = String(text || '').trim();
  const entries = [];
  const errors = [];
  if (!raw) return { mainDeck: [], eggDeck: [], errors: [msg('import', 'La liste est vide.')] };
  let json;
  try { json = JSON.parse(raw); } catch { json = undefined; }
  if (json && !Array.isArray(json) && typeof json === 'object' && Array.isArray(json.mainDeck) && Array.isArray(json.eggDeck)) {
    for (const [group, list] of [['main', json.mainDeck], ['egg', json.eggDeck]]) {
      for (const item of list) {
        if (typeof item === 'string') entries.push({ code: item, count: 1, group });
        else if (item && typeof item === 'object' && typeof item.cardId === 'string') entries.push({ code: item.cardId, count: Number(item.count ?? 1), group });
        else errors.push(msg('import', 'Entrée JSON non reconnue.'));
      }
    }
  } else if (Array.isArray(json)) {
    for (const item of json) {
      if (typeof item === 'string' && /^exported from\b/i.test(item)) continue;
      if (typeof item === 'string') entries.push({ code: item, count: 1 });
      else if (item && typeof item.cardId === 'string') entries.push({ code: item.cardId, count: Number(item.count ?? 1) });
      else errors.push(msg('import', 'Entrée JSON non reconnue.'));
    }
  } else if (raw.startsWith('[') && /"[^"]*"/.test(raw)) {
    for (const match of raw.matchAll(/"([^"]+)"/g)) {
      if (!/^exported from\b/i.test(match[1])) entries.push({ code: match[1], count: 1 });
    }
  } else {
    for (const [index, lineRaw] of raw.split(/\r?\n/).entries()) {
      const line = lineRaw.trim();
      if (!line || /^(\/\/|#|main deck|digi-egg|digi egg|egg deck|decklist)/i.test(line)) continue;
      const codes = [...line.matchAll(cardCode)];
      if (codes.length === 0) { errors.push(msg('import', `Ligne ${index + 1} non reconnue : ${line.slice(0, 80)}`)); continue; }
      const code = codes.at(-1)[0];
      const tokens = line.replace(code, ' ').replace(/[()[\],]/g, ' ').split(/\s+/).filter(Boolean);
      const first = copyCount.exec(tokens[0] ?? '');
      const last = copyCount.exec(tokens.at(-1) ?? '');
      const count = Number((first ?? last)?.[1] ?? 1);
      entries.push({ code, count });
    }
  }
  const mainDeck = [], eggDeck = [];
  for (const { code, count, group } of entries) {
    const id = normalizeCode(String(code));
    if (!Number.isInteger(count) || count < 1 || count > 100) { errors.push(msg('import', `Quantité invalide : ${code}`)); continue; }
    if (!/^[A-Z]{1,3}\d{0,2}-\d{2,3}$/.test(id)) { errors.push(msg('import', `Référence mal formée : ${code}`)); continue; }
    const def = catalog.byId.get(id);
    if (!def) { errors.push(msg('import', `Carte inconnue dans Aegis : ${id}`)); continue; }
    const egg = def.kinds?.includes('DigiEgg');
    if ((group === 'main' && egg) || (group === 'egg' && !egg)) { errors.push(msg('import', `Mauvaise zone pour ${id}.`)); continue; }
    const target = egg ? eggDeck : mainDeck;
    for (let i = 0; i < count; i++) target.push(id);
  }
  if (entries.length === 0) errors.push(msg('import', 'Aucune référence de carte reconnue.'));
  return { mainDeck, eggDeck, errors };
}

export function validateDeck(deck, catalog) {
  const errors = [];
  const main = deck?.mainDeck ?? [], egg = deck?.eggDeck ?? [];
  if (!Array.isArray(main) || !Array.isArray(egg)) return { ok: false, errors: [msg('deck', 'Format de deck incorrect.')] };
  if (main.length !== 50) errors.push(msg('mainDeck', `Deck principal : ${main.length} cartes au lieu de 50.`));
  if (egg.length > 5) errors.push(msg('eggDeck', `Digi-Œufs : ${egg.length} cartes au lieu de 5 maximum.`));
  const counts = new Map();
  const groups = new Map();
  for (const [zone, list] of [['mainDeck', main], ['eggDeck', egg]]) {
    for (const id of list) {
      const def = catalog.byId.get(id);
      if (!def) { errors.push(msg(zone, `Carte inconnue : ${String(id).slice(0, 32)}.`)); continue; }
      const isEgg = def.kinds?.includes('DigiEgg');
      if ((zone === 'mainDeck' && isEgg) || (zone === 'eggDeck' && !isEgg)) errors.push(msg(zone, `${id} est dans la mauvaise zone.`));
      if ((def.maxCountInDeck ?? 4) === 0) errors.push(msg(zone, `${id} est interdit dans les decks.`));
      counts.set(id, (counts.get(id) ?? 0) + 1);
      const ruleId = /[[(]Rule[\])]\s*Card Number:\s*Also treated as \[([A-Z0-9]+-\d+)\]/i.exec(def.effectText ?? '')?.[1] ?? id;
      const group = groups.get(ruleId) ?? new Map();
      group.set(id, (group.get(id) ?? 0) + 1);
      groups.set(ruleId, group);
    }
  }
  for (const [id, count] of counts) {
    const card = catalog.byId.get(id);
    const restricted = catalog.restrictions.get(id);
    const cap = Math.min(card.maxCountInDeck ?? 4, restricted && restricted.status !== 'banned_pair' ? restricted.count : Infinity);
    if (count > cap) errors.push(msg('limits', `${id} : ${count} exemplaires, maximum ${cap}.`));
  }
  for (const [ruleId, group] of groups) {
    if (group.size < 2) continue;
    const count = [...group.values()].reduce((a, b) => a + b, 0);
    const cap = Math.min(...[...group.keys()].map((id) => {
      const d = catalog.byId.get(id), r = catalog.restrictions.get(id);
      return Math.min(d.maxCountInDeck ?? 4, r && r.status !== 'banned_pair' ? r.count : Infinity);
    }));
    if (count > cap) errors.push(msg('limits', `Numéro de carte partagé ${ruleId} : ${count} exemplaires, maximum ${cap}.`));
  }
  for (const p of catalog.pairs) {
    if (!counts.has(p.cardId)) continue;
    for (const id of p.conflictsWith) if (counts.has(id)) errors.push(msg('banlist', `Combinaison interdite : ${p.cardId} avec ${id}.`));
  }
  return { ok: errors.length === 0, errors, mainCount: main.length, eggCount: egg.length, checkedAsOf: catalog.asOf };
}

export function validateCampaign(project, campaignId, catalog) {
  const errors = [];
  const warnings = [];
  const camp = (project.campaigns ?? []).find((c) => c.id === campaignId);
  if (!camp) return { ok: false, errors: [msg('campagne', 'Campagne introuvable.')], warnings };
  if (!camp.name?.trim()) errors.push(msg('campagne', 'Nom de campagne absent.'));
  if (!Array.isArray(camp.chapters) || camp.chapters.length === 0) errors.push(msg('campagne', 'Ajoute au moins un chapitre.'));
  const decks = new Map((project.decks ?? []).map((d) => [d.id, d]));
  const chars = new Map((project.characters ?? []).map((c) => [c.id, c]));
  const avatars = new Map((project.avatars ?? []).map((a) => [a.id, a]));
  const opponents = new Map((project.opponents ?? []).map((o) => [o.id, o]));
  const validated = new Set();
  const usedIds = new Set();
  for (const [ci, chapter] of (camp.chapters ?? []).entries()) {
    const where = `Chapitre ${ci + 1}`;
    if (!chapter.name?.trim()) errors.push(msg(where, 'Nom de chapitre absent.'));
    if (!Number.isInteger(Number(chapter.bossBonus)) || Number(chapter.bossBonus) < 0 || Number(chapter.bossBonus) > 1000000) errors.push(msg(where, 'Bonus boss invalide.'));
    if (!Array.isArray(chapter.battles) || chapter.battles.length < 3 || chapter.battles.length > 10) { errors.push(msg(where, 'Il faut entre 3 et 10 combats.')); continue; }
    for (const [bi, battle] of chapter.battles.entries()) {
      const slot = `${where} / Combat ${bi + 1}`;
      if (!battle.id || usedIds.has(battle.id)) errors.push(msg(slot, 'Identifiant de combat absent ou dupliqué.'));
      usedIds.add(battle.id);
      const opponent = opponents.get(battle.opponentId);
      if (!opponent) { errors.push(msg(slot, 'Aucun adversaire associé.')); continue; }
      const character = chars.get(opponent.characterId);
      if (!character) errors.push(msg(slot, 'Personnage introuvable.'));
      else if (!character.name?.trim()) errors.push(msg(slot, 'Personnage sans nom.'));
      else if (!avatars.has(character.avatarId)) warnings.push(msg(slot, 'Aucun avatar, portrait neutre utilisé.'));
      const deck = decks.get(opponent.deckId);
      if (!deck) errors.push(msg(slot, 'Deck absent.'));
      else if (!validated.has(deck.id)) {
        validated.add(deck.id);
        const report = validateDeck(deck, catalog);
        for (const issue of report.errors) errors.push(msg(`${slot} / Deck ${deck.name || ''}`, issue.text));
        if (typeof deck.source === 'string' && deck.source.trim()) {
          const parsed = parseDeckText(deck.source, catalog);
          for (const issue of parsed.errors) errors.push(msg(`${slot} / Import ${deck.name || ''}`, issue.text));
          if (JSON.stringify([...parsed.mainDeck].sort()) !== JSON.stringify([...(deck.mainDeck ?? [])].sort()) || JSON.stringify([...parsed.eggDeck].sort()) !== JSON.stringify([...(deck.eggDeck ?? [])].sort())) errors.push(msg(`${slot} / Deck ${deck.name || ''}`, 'La liste source a changé : relance la vérification du deck.'));
        }
      }
      if (!AI_LEVELS.includes(opponent.aiLevel)) errors.push(msg(slot, 'Difficulté IA non reconnue.'));
      if (!AI_PROFILES.includes(opponent.aiProfile)) errors.push(msg(slot, 'Profil IA non reconnu.'));
      if (!Number.isInteger(Number(opponent.level)) || Number(opponent.level) < 1 || Number(opponent.level) > 999) errors.push(msg(slot, 'Niveau Arcade invalide.'));
      for (const key of ['winCredits', 'firstCredits']) {
        if (!Number.isInteger(Number(opponent[key])) || Number(opponent[key]) < 0 || Number(opponent[key]) > 1000000) errors.push(msg(slot, `Récompense ${key} invalide.`));
      }
      if (!Number.isInteger(Number(opponent.replayPercent)) || Number(opponent.replayPercent) < 0 || Number(opponent.replayPercent) > 100) errors.push(msg(slot, 'Pourcentage de revanche invalide.'));
    }
  }
  return { ok: errors.length === 0, errors, warnings, chapters: camp.chapters?.length ?? 0, battles: (camp.chapters ?? []).reduce((n, c) => n + (c.battles?.length ?? 0), 0) };
}

export function makePackManifest(project, campaignId, catalog) {
  const check = validateCampaign(project, campaignId, catalog);
  if (!check.ok) throw new Error(check.errors.map((e) => `${e.field} : ${e.text}`).slice(0, 15).join('\n'));
  const camp = project.campaigns.find((c) => c.id === campaignId);
  const images = new Map();
  const chapters = camp.chapters.map((chapter) => ({
    id: chapter.id,
    name: chapter.name.trim(),
    bossBonus: Number(chapter.bossBonus),
    battles: chapter.battles.map((battle, position) => {
      const o = project.opponents.find((a) => a.id === battle.opponentId);
      const character = project.characters.find((c) => c.id === o.characterId);
      const deck = project.decks.find((d) => d.id === o.deckId);
      const avatar = project.avatars.find((a) => a.id === character.avatarId);
      if (avatar) images.set(avatar.id, avatar);
      return {
        id: battle.id,
        position: position + 1,
        boss: position === chapter.battles.length - 1,
        opponent: {
          id: o.id, name: o.name?.trim() || character.name, characterId: character.id,
          characterName: character.name.trim(), avatar: avatar ? `avatars/${avatar.id}.webp` : null,
          level: Number(o.level), aiLevel: o.aiLevel, aiProfile: o.aiProfile,
          deckName: deck.name, deckTheme: o.deckTheme?.trim() || deck.name,
          showcaseCardIds: [...new Set(deck.mainDeck)].slice(0, 3),
          deck: { mainDeck: [...deck.mainDeck], eggDeck: [...deck.eggDeck], format: 'standard' },
          rewards: { winCredits: Number(o.winCredits), firstCredits: Number(o.firstCredits), replayPercent: Number(o.replayPercent) },
        },
      };
    }),
  }));
  const cover = project.avatars.find((a) => a.id === camp.coverAvatarId);
  if (cover) images.set(cover.id, cover);
  const manifest = {
    schema: packSchema, version: 1, campaignId: camp.id, campaignName: camp.name.trim(),
    exportedAt: new Date().toISOString(),
    requiredGame: 'Digimon Arena + futur module Arcade',
    rules: { unlock: 'linear', playerDeck: 'free', deckVisibility: 'hybrid', avatarDuringDuel: 'static', dialogues: false, difficulty: 'fixed', firstClearBonus: true, creditsWallet: 'digimon-arena-solo-economy-v1' },
    cover: cover ? `avatars/${cover.id}.webp` : null,
    chapters,
    catalogInfo: { cardsSource: 'packages/shared/src/cards/data/cards.json', banlistDate: catalog.asOf, validation: 'local-structural-and-banlist; authoritative game validation required at import' },
  };
  const files = [{ name: 'manifest.json', data: new TextEncoder().encode(JSON.stringify(manifest, null, 2)) }];
  for (const avatar of images.values()) {
    const match = /^data:image\/webp;base64,([A-Za-z0-9+/=]+)$/.exec(avatar.dataUrl ?? '');
    if (!match) throw new Error(`Image invalide pour ${avatar.id}.`);
    const data = Uint8Array.from(atob(match[1]), (ch) => ch.charCodeAt(0));
    if (data.length > 2 * 1024 * 1024) throw new Error('Image trop volumineuse.');
    files.push({ name: `avatars/${avatar.id}.webp`, data });
  }
  return { manifest, files, report: check };
}

const crcTable = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let n = i;
  for (let j = 0; j < 8; j++) n = (n & 1) ? (0xedb88320 ^ (n >>> 1)) : (n >>> 1);
  crcTable[i] = n >>> 0;
}
function crc32(buf) {
  let crc = 0xffffffff;
  for (const n of buf) crc = crcTable[(crc ^ n) & 255] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}
export function makeZip(entries) {
  if (entries.length > 1000) throw new Error('Pack trop volumineux.');
  const locals = [], centrals = [];
  const encoder = new TextEncoder();
  let offset = 0;
  const header = (bytes) => {
    const buffer = new ArrayBuffer(bytes);
    return { data: new Uint8Array(buffer), view: new DataView(buffer) };
  };
  for (const { name, data: source } of entries) {
    if (!/^(manifest\.json|avatars\/[a-zA-Z0-9_-]+\.webp)$/.test(name)) throw new Error('Chemin de pack invalide.');
    const data = source instanceof Uint8Array ? source : encoder.encode(String(source));
    const filename = encoder.encode(name);
    const crc = crc32(data);
    const local = header(30);
    local.view.setUint32(0, 0x04034b50, true);
    local.view.setUint16(4, 20, true);
    local.view.setUint16(6, 0x800, true);
    local.view.setUint32(14, crc, true);
    local.view.setUint32(18, data.length, true);
    local.view.setUint32(22, data.length, true);
    local.view.setUint16(26, filename.length, true);
    locals.push(local.data, filename, data);
    const central = header(46);
    central.view.setUint32(0, 0x02014b50, true);
    central.view.setUint16(4, 20, true);
    central.view.setUint16(6, 20, true);
    central.view.setUint16(8, 0x800, true);
    central.view.setUint32(16, crc, true);
    central.view.setUint32(20, data.length, true);
    central.view.setUint32(24, data.length, true);
    central.view.setUint16(28, filename.length, true);
    central.view.setUint32(42, offset, true);
    centrals.push(central.data, filename);
    offset += local.data.length + filename.length + data.length;
  }
  const directory = joinBytes(centrals);
  const end = header(22);
  end.view.setUint32(0, 0x06054b50, true);
  end.view.setUint16(8, entries.length, true);
  end.view.setUint16(10, entries.length, true);
  end.view.setUint32(12, directory.length, true);
  end.view.setUint32(16, offset, true);
  return joinBytes([...locals, directory, end.data]);
}
function joinBytes(chunks) {
  const size = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
  const result = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { result.set(chunk, offset); offset += chunk.length; }
  return result;
}

export function validProjectShape(project) {
  if (!project || project.schema !== projectSchema || !Array.isArray(project.avatars) || !Array.isArray(project.characters) || !Array.isArray(project.decks) || !Array.isArray(project.opponents) || !Array.isArray(project.campaigns)) return false;
  if (project.avatars.length > 300 || project.characters.length > 500 || project.decks.length > 500 || project.opponents.length > 1000 || project.campaigns.length > 100) return false;
  const collections = ['avatars', 'characters', 'decks', 'opponents', 'campaigns'];
  for (const col of collections) {
    const ids = new Set();
    for (const item of project[col]) {
      if (!item || typeof item.id !== 'string' || !/^[A-Za-z0-9_-]{1,80}$/.test(item.id) || ids.has(item.id)) return false;
      ids.add(item.id);
    }
  }
  for (const a of project.avatars) {
    if (typeof a.name !== 'string' || typeof a.dataUrl !== 'string' || a.dataUrl.length > 3_000_000 || !/^data:image\/webp;base64,[A-Za-z0-9+/=]+$/.test(a.dataUrl)) return false;
  }
  return true;
}

export function projectFingerprint(project) {
  // Non-cryptographic identifier for display only; does not provide integrity/security.
  const value = JSON.stringify(project);
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) hash = Math.imul(hash ^ value.charCodeAt(i), 16777619);
  return (hash >>> 0).toString(16).padStart(8, '0');
}
