import { blankProject, compileCatalog, parseDeckText, validateDeck, validateCampaign, makePackManifest, makeZip, validProjectShape } from './core-browser.mjs';
// No public server and no user account: data remains in this browser.
const STORAGE_KEY = 'digimon-arena.arcade-studio.setup.v1';
let localCatalog = null;
let rawCards = [];
async function loadLocalCatalog() {
  if (localCatalog) return;
  const response = await fetch('./catalog.json', { cache: 'no-store' });
  if (!response.ok) throw new Error('Catalogue des cartes non disponible sur ce site.');
  const data = await response.json();
  rawCards = data.cards;
  localCatalog = compileCatalog(data.cards, data.events, data.pairs);
}
function readLocalProject() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return blankProject();
  const candidate = JSON.parse(stored);
  if (!validProjectShape(candidate)) throw new Error('Sauvegarde du navigateur invalide. Utilise la restauration de ton fichier JSON.');
  return candidate;
}
async function localApi(route, data, method) {
  if (route === '/api/project') {
    if (method === 'GET') return readLocalProject();
    if (!validProjectShape(data)) throw new Error('Projet Arcade Studio invalide.');
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
    catch { throw new Error('Stockage du navigateur saturé ou indisponible. Télécharge ton projet JSON pour le conserver.'); }
    return { saved: true };
  }
  await loadLocalCatalog();
  if (route === '/api/status') return { ready: true, cards: rawCards.length, asOf: localCatalog.asOf };
  if (route === '/api/cards') return { count: rawCards.length, cards: rawCards.map((c) => ({ id: c.cardId, name: c.nameEn, kind: c.kinds?.includes('DigiEgg') ? 'egg' : 'main', rarity: c.rarity, colors: c.colors })) };
  if (route === '/api/deck/check') {
    const deck = parseDeckText(data.text, localCatalog);
    const report = validateDeck(deck, localCatalog);
    return { mainDeck: deck.mainDeck, eggDeck: deck.eggDeck, ok: report.ok && !deck.errors.length, errors: [...deck.errors, ...report.errors], checkedAsOf: localCatalog.asOf };
  }
  if (route === '/api/campaign/check') return validateCampaign(project, data.campaignId, localCatalog);
  if (route === '/api/pack/export') {
    const { manifest, files } = makePackManifest(project, data.campaignId, localCatalog);
    const name = manifest.campaignName.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9_-]+/g, '_').slice(0,60) || 'campagne';
    return { zip: makeZip(files), filename: `${name}.arcade.zip` };
  }
  throw new Error('Action inconnue.');
}
const tabs = [
  ['accueil', '⌂', 'Tableau de bord'],
  ['avatars', '▧', 'Avatars'],
  ['characters', '♟', 'Personnages'],
  ['decks', '▤', 'Decklists'],
  ['opponents', '⚔', 'Adversaires'],
  ['campaigns', '♜', 'Campagnes'],
  ['export', '⇩', 'Exporter'],
];
const aiLevels = ['Débutant','Facile','Normale','Difficile','Expert','Maître'];
const aiProfiles = ['Équilibré','Agressif','Contrôle','Défensif','Évolution','Combo'];
const empty = () => ({schema:'digimon-arena.arcade-studio.project.v1',version:1,avatars:[],characters:[],decks:[],opponents:[],campaigns:[]});
const ui = {tab:'accueil',selected:{},chapterId:null,report:null,deckResult:null,ready:false};
let project = empty();
let cards = new Map();
let status = null;
let saveChain = Promise.resolve();
const el = (id) => document.getElementById(id);
const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const id = (prefix) => `${prefix}_${crypto.randomUUID().replaceAll('-','').slice(0,20)}`;
const newBattle = () => ({id:id('bat'),opponentId:''});
const newChapter = () => ({id:id('chap'),name:'Nouveau chapitre',bossBonus:150,battles:Array.from({length:5},newBattle)});
const avatar = (avatarId) => project.avatars.find((a) => a.id === avatarId);
const options = (items, chosen, emptyName = 'Sélectionner…') => `<option value="">${esc(emptyName)}</option>${items.map(([value,label])=>`<option value="${esc(value)}" ${chosen===value?'selected':''}>${esc(label)}</option>`).join('')}`;
const field = (label, html, hint='') => `<div class="field"><label>${esc(label)}</label>${html}${hint?`<div class="hint">${esc(hint)}</div>`:''}</div>`;
const input = (scope, fieldName, value, kind='text', other='') => `<input type="${kind}" data-scope="${scope}" data-field="${fieldName}" value="${esc(value)}" ${other}>`;
const select = (scope, fieldName, selected, entries, emptyName='Sélectionner…') => `<select data-scope="${scope}" data-field="${fieldName}">${options(entries,selected,emptyName)}</select>`;
const img = (a, className='preview') => a ? `<img class="${className}" src="${a.dataUrl}" alt="${esc(a.name)}">` : `<div class="placeholder-avatar" aria-label="Sans image">◇</div>`;
const saveLabel = (txt) => {el('saved-status').textContent = txt;};
async function request(route, data, method='POST') {
  const result = await localApi(route, data, method);
  if (result?.zip) {
    return new Response(new Blob([result.zip], { type: 'application/zip' }), {
      status: 200, headers: { 'Content-Disposition': `attachment; filename="${result.filename}"` }
    });
  }
  return new Response(JSON.stringify(result), { status: 200, headers: { 'Content-Type': 'application/json' } });
}
async function json(route, data, method='POST') { return (await request(route, data, method)).json(); }

function toast(message, bad=false) {const node=el('toast');node.textContent=message;node.style.background=bad?'#633047':'#173b52';node.classList.add('shown');clearTimeout(toast.timer);toast.timer=setTimeout(()=>node.classList.remove('shown'),4400);}
function save() {
  const snapshot=JSON.parse(JSON.stringify(project));
  saveLabel('Enregistrement…');
  saveChain=saveChain.catch(()=>{}).then(async()=>{await json('/api/project',snapshot);saveLabel('✓ Projet enregistré sur cet appareil');});
  saveChain.catch((error)=>{saveLabel('Échec de sauvegarde');toast(error.message,true);});
  return saveChain;
}
function mutate(callback){callback();ui.report=null;ui.deckResult=null;save();render();}
function selected(collection){const all=project[collection];const current=all.find((o)=>o.id===ui.selected[collection]);if(current)return current;ui.selected[collection]=all[0]?.id;return all[0]||null;}
function get(scope){if(scope==='chapter'){const camp=selected('campaigns');return camp?.chapters.find(c=>c.id===ui.chapterId)||camp?.chapters[0];}return selected(scope);}
function listEntries(collection, labeler, subber=()=>'', thumb=false){
  const active=selected(collection);
  if(!project[collection].length)return '<div class="empty">Aucun élément pour le moment.</div>';
  return `<div class="item-list">${project[collection].map((o)=>`<button class="list-item ${active?.id===o.id?'selected':''}" data-action="select" data-collection="${collection}" data-id="${esc(o.id)}">${thumb?img(avatar(o.avatarId),'list-img'):''}<span><b>${esc(labeler(o))}</b><small>${esc(subber(o))}</small></span></button>`).join('')}</div>`;
}
function nav(){el('navigation').innerHTML=tabs.map(([key,icon,label])=>`<button class="nav-item ${ui.tab===key?'active':''}" data-action="tab" data-tab="${key}"><span class="glyph">${icon}</span>${label}</button>`).join('');el('page-title').textContent=tabs.find(([x])=>x===ui.tab)?.[2]||'Arcade Studio';}
function summary(){return `<div class="stats">${[['Avatars',project.avatars.length],['Decks',project.decks.length],['Adversaires',project.opponents.length],['Campagnes',project.campaigns.length]].map(([k,v])=>`<div class="stat"><b>${v}</b><small>${k}</small></div>`).join('')}</div>`;}
function home(){return `
  <div class="hero"><h2>Arcade Studio · Crée tes propres adversaires</h2><p>Un studio indépendant pour associer des portraits et des decks vérifiés à une IA, créer des chapitres de 3 à 10 combats et exporter tes campagnes. Ton projet est sauvegardé sur cet appareil : exporte régulièrement sa copie JSON. Aucun changement dans le moteur Digimon Arena.</p></div>
  ${summary()}
  <div class="overview-cards">
    <div class="card"><h3>1 · Préparer les ressources</h3><p>Importe tes images et tes decklists. La validation utilise le catalogue et les restrictions présents dans ton dossier Aegis.</p><button class="btn secondary" data-action="tab" data-tab="decks">Importer mes decks</button></div>
    <div class="card"><h3>2 · Créer les personnages</h3><p>Constitue une bibliothèque de personnages et attribue à chaque adversaire un deck, un niveau fixe et un profil IA.</p><button class="btn secondary" data-action="tab" data-tab="characters">Créer un personnage</button></div>
    <div class="card"><h3>3 · Organiser les combats</h3><p>Compose plusieurs campagnes indépendantes à progression linéaire, chacune avec ses chapitres et son boss final.</p><button class="btn secondary" data-action="tab" data-tab="campaigns">Créer une campagne</button></div>
    <div class="card"><h3>4 · Vérifier et exporter</h3><p>Sauvegarde ton projet puis télécharge un fichier <b>.arcade.zip</b> avec les avatars, decks et profils de ta campagne.</p><button class="btn secondary" data-action="tab" data-tab="export">Contrôler les packs</button></div>
  </div>
  <div class="data-warning"><b>Version initiale de l'éditeur :</b> les packs peuvent être créés et téléchargés, mais Digimon Arena ne possède pas encore le module capable de les importer et de lancer leurs combats. Les styles IA devront aussi être reliés au moteur au moment de cette intégration.</div>
  `;}
function avatarsView(){const active=selected('avatars');return `
  <div class="section-header"><div><h2>Bibliothèque de portraits</h2><p>PNG, JPG et WebP. Miniature carrée optimisée pour le jeu.</p></div><div class="buttons"><button class="btn" data-action="upload-avatar">+ Importer une image</button></div></div>
  ${project.avatars.length?`<div class="avatar-grid">${project.avatars.map(a=>`<button class="avatar-tile ${active?.id===a.id?'selected':''}" data-action="select" data-collection="avatars" data-id="${esc(a.id)}">${img(a,'avatar-img')}<span>${esc(a.name)}</span></button>`).join('')}</div>`:'<div class="empty">Importe une première image pour créer ta bibliothèque d’avatars.</div>'}
  ${active?`<div class="card" style="margin-top:20px"><div class="section-header"><h2>Image sélectionnée</h2><button class="btn danger small" data-action="delete" data-collection="avatars">Supprimer</button></div><div class="columns"><div>${img(active)}</div><div>${field('Nom du portrait',input('avatars','name',active.name))}<p class="hint">Le portrait est enregistré dans ton projet, puis intégré aux packs utilisés par les campagnes.</p><button class="btn secondary" data-action="upload-avatar">Ajouter un autre portrait</button></div></div></div>`:''}`;}
function charactersView(){const character=selected('characters');const avatarChoices=project.avatars.map(a=>[a.id,a.name]);return `
  <div class="section-header"><div><h2>Personnages</h2><p>Identité et portrait réutilisables dans plusieurs adversaires.</p></div><button class="btn" data-action="new-character">+ Nouveau personnage</button></div>
  <div class="columns"><div class="card">${listEntries('characters',c=>c.name||'Sans nom',c=>avatar(c.avatarId)?.name||'Avatar à choisir',true)}</div>
  <div>${character?`<div class="card"><div class="section-header"><h2>Modifier le personnage</h2><button class="btn danger small" data-action="delete" data-collection="characters">Supprimer</button></div>
    <div class="field-grid"><div>${field('Nom',input('characters','name',character.name))}${field('Portrait',select('characters','avatarId',character.avatarId,avatarChoices,'Aucun avatar'))}${field('Description facultative',input('characters','description',character.description||''))}</div><div>${img(avatar(character.avatarId))}</div></div>
    <div class="hint">Tu peux réutiliser ce personnage dans plusieurs fiches d'adversaires avec des decks différents.</div></div>`:'<div class="empty">Crée un personnage pour commencer.</div>'}</div></div>`;}
function groupedCards(deck){const groups=new Map();for(const id of [...deck.eggDeck,...deck.mainDeck])groups.set(id,(groups.get(id)||0)+1);return [...groups].sort((a,b)=>a[0].localeCompare(b[0])).map(([id,count])=>`<div class="card-line"><b>${count}×</b><span title="${esc(id)}">${esc(id)} · ${esc(cards.get(id)?.name||'?')}</span></div>`).join('')||'<div class="hint">Aucune carte importée.</div>';}
function deckView(){const deck=selected('decks');return `
  <div class="section-header"><div><h2>Decklists</h2><p>Import texte, codes Tabletop Simulator et JSON Aegis. Aucune carte inconnue n'est supprimée silencieusement.</p></div><div class="buttons"><button class="btn secondary" data-action="batch-decks">Importer plusieurs fichiers</button><button class="btn" data-action="new-deck">+ Nouveau deck</button></div></div>
  <div class="columns"><div class="card">${listEntries('decks',d=>d.name||'Sans nom',d=>`${d.mainDeck.length}/50 principales · ${d.eggDeck.length}/5 Digi-Œufs`)}</div>
  <div>${deck?`<div class="card"><div class="section-header"><h2>Importer et vérifier</h2><button class="btn danger small" data-action="delete" data-collection="decks">Supprimer</button></div>
    ${field('Nom du deck',input('decks','name',deck.name))}
    ${field('Decklist à coller',`<textarea id="deck-source" data-scope="decks" data-field="source" placeholder="4 BT1-010&#10;4 BT1-011&#10;...">${esc(deck.source||'')}</textarea>`,'Formats : « 4 BT1-010 », « 4 Agumon BT1-010 », export JSON ou liste de copies.')}
    <div class="buttons"><button class="btn" data-action="check-deck">Vérifier et enregistrer cette liste</button><button class="btn secondary" data-action="create-opponents-batch">Créer des fiches provisoires depuis les decks</button></div>
    <div class="divider"></div>
    <div class="label-row"><b>Cartes reconnues</b><span class="badge">${deck.mainDeck.length}/50 · ${deck.eggDeck.length}/5 œufs</span></div>
    ${ui.deckResult?.deckId===deck.id?`<div class="status ${ui.deckResult.ok?'good':'bad'}">${ui.deckResult.ok?'✓ Validation locale réussie':`✕ ${ui.deckResult.errors.length} problème(s)`}</div>${ui.deckResult.errors.length?`<ul class="danger-list">${ui.deckResult.errors.map(x=>`<li>${esc(x.text)}</li>`).join('')}</ul>`:''}`:''}
    <div class="deck-cards">${groupedCards(deck)}</div>
    <p class="hint">Contrôles locaux : catalogue, taille, types, quantités, restrictions et paires interdites. Le moteur de jeu devra refaire sa validation officielle avant un duel.</p>
  </div>`:'<div class="empty">Crée un deck, puis colle sa liste de cartes.</div>'}</div></div>`;}
function opponentsView() {
  const o = selected('opponents');
  const charOptions = project.characters.map(c => [c.id, c.name || 'Sans nom']);
  const deckOptions = project.decks.map(d => [d.id, `${d.name || 'Deck'} (${d.mainDeck.length}/50)`]);
  let details = '<div class="empty">Crée un personnage et un deck, puis associe-les à un adversaire.</div>';
  if (o) {
    const character = project.characters.find(c => c.id === o.characterId);
    const firstWin = Math.max(0, Number(o.winCredits) || 0) + Math.max(0, Number(o.firstCredits) || 0);
    const replayWin = Math.floor(Math.max(0, Number(o.winCredits) || 0) * Math.max(0, Math.min(100, Number(o.replayPercent) || 0)) / 100);
    details = `<div class="card">
      <div class="section-header"><h2>Fiche d'adversaire</h2><button class="btn danger small" data-action="delete" data-collection="opponents">Supprimer</button></div>
      <div class="field-grid"><div>${field('Nom ou variante', input('opponents','name',o.name))}${field('Personnage',select('opponents','characterId',o.characterId,charOptions))}</div><div>${img(avatar(character?.avatarId))}</div></div>
      ${field('Deck adverse', select('opponents','deckId',o.deckId,deckOptions))}
      ${field('Thème affiché au joueur', input('opponents','deckTheme',o.deckTheme||''), 'Le deck complet restera caché en Arcade.')}
      <div class="field-grid">${field('Niveau Arcade',input('opponents','level',o.level,'number','min="1" max="999"'))}${field('Difficulté IA',select('opponents','aiLevel',o.aiLevel,aiLevels.map(v=>[v,v])))}</div>
      ${field('Profil stratégique IA',select('opponents','aiProfile',o.aiProfile,aiProfiles.map(v=>[v,v])),'Les profils sont enregistrés, mais leur exécution devra être reliée au moteur.')}
      <div class="divider"></div><h3>Économie Arcade</h3>
      <div class="field-grid">${field('Crédits par victoire',input('opponents','winCredits',o.winCredits,'number','min="0"'))}${field('Bonus de 1re victoire',input('opponents','firstCredits',o.firstCredits,'number','min="0"'))}</div>
      ${field('Récompense des combats rejoués (%)',input('opponents','replayPercent',o.replayPercent,'number','min="0" max="100"'),'50 % par défaut, personnalisable par adversaire.')}
      <div class="status">Première victoire : ${firstWin} crédits · Revanche : ${replayWin} crédits.</div>
    </div>`;
  }
  return `<div class="section-header"><div><h2>Adversaires</h2><p>Identité, deck, IA fixe et récompenses.</p></div><div class="buttons"><button class="btn secondary" data-action="duplicate-opponent">Dupliquer</button><button class="btn" data-action="new-opponent">+ Nouvel adversaire</button></div></div>
    <div class="columns"><div class="card">${listEntries('opponents',x=>x.name||project.characters.find(c=>c.id===x.characterId)?.name||'Adversaire',x=>`Niveau ${x.level} · ${x.aiLevel} / ${x.aiProfile}`)}</div><div>${details}</div></div>`;
}
function battlesView(chapter){return chapter.battles.map((battle,index)=>`<div class="battle"><div class="pill ${index===chapter.battles.length-1?'boss':''}">${index===chapter.battles.length-1?'BOSS':`#${index+1}`}</div><select aria-label="Adversaire du combat ${index+1}" data-scope="battle" data-chapter="${esc(chapter.id)}" data-index="${index}" data-field="opponentId">${options(project.opponents.map(o=>[o.id,o.name||'Adversaire']),battle.opponentId,'Choisir un adversaire…')}</select><div class="mini">${index!==chapter.battles.length-1?`<button data-action="move-battle" data-dir="up" data-index="${index}" title="Monter" ${index===0?'disabled':''}>↑</button><button data-action="move-battle" data-dir="down" data-index="${index}" title="Descendre" ${index>=chapter.battles.length-2?'disabled':''}>↓</button>`:'♛'}</div></div>`).join('');}
function campaignsView(){const camp=selected('campaigns');const chap=camp?.chapters.find(c=>c.id===ui.chapterId)||camp?.chapters[0];if(chap)ui.chapterId=chap.id;return `
  <div class="section-header"><div><h2>Campagnes indépendantes</h2><p>3 à 10 combats par chapitre, boss fixe en dernière position et déblocage linéaire.</p></div><button class="btn" data-action="new-campaign">+ Nouvelle campagne</button></div>
  <div class="columns"><div class="card">${listEntries('campaigns',c=>c.name||'Campagne',c=>`${c.chapters.length} chapitre(s)`)}</div>
  <div>${camp?`<div class="card"><div class="section-header"><h2>Campagne</h2><button class="btn danger small" data-action="delete" data-collection="campaigns">Supprimer</button></div>
    ${field('Nom',input('campaigns','name',camp.name))}
    ${field('Image de couverture',select('campaigns','coverAvatarId',camp.coverAvatarId||'',project.avatars.map(a=>[a.id,a.name]),'Aucune couverture'))}
    <div class="buttons"><button class="btn secondary" data-action="add-chapter">+ Ajouter un chapitre</button><button class="btn secondary" data-action="tab" data-tab="export">Vérifier et exporter</button></div></div>
    <div class="card"><h3>Chapitres (${camp.chapters.length})</h3>${camp.chapters.map((c,i)=>`<button class="list-item ${chap?.id===c.id?'selected':''}" data-action="select-chapter" data-id="${esc(c.id)}"><span><b>${i+1}. ${esc(c.name)}</b><small>${c.battles.length} combats · boss final</small></span></button>`).join('')||'<div class="hint">Aucun chapitre pour le moment.</div>'}</div>
    ${chap?`<div class="card"><div class="section-header"><h2>Modifier le chapitre</h2><div class="buttons"><button class="btn danger small" data-action="delete-chapter">Supprimer</button></div></div>
       ${field('Titre du chapitre',input('chapter','name',chap.name))}
       <div class="field-grid">${field('Bonus de première victoire du boss',input('chapter','bossBonus',chap.bossBonus,'number','min="0"'))}<div class="field"><label>Nombre de combats</label><div class="buttons"><button class="btn secondary small" data-action="chapter-size" data-inc="-1" ${chap.battles.length<=3?'disabled':''}>− Retirer</button><span class="badge">${chap.battles.length}</span><button class="btn secondary small" data-action="chapter-size" data-inc="1" ${chap.battles.length>=10?'disabled':''}>+ Ajouter</button></div></div></div>
       <div class="divider"></div><h3>Ordre des combats</h3>${battlesView(chap)}
       <div class="hint">La dernière ligne est toujours le boss. Tu peux choisir le même personnage plusieurs fois avec des adversaires et decks différents.</div>
    </div>`:''}
  `:'<div class="empty">Crée une campagne pour commencer à organiser tes chapitres.</div>'}</div></div>`;}
function exportView(){const camp=selected('campaigns');return `
  <div class="section-header"><div><h2>Validation et export</h2><p>Un pack par campagne, avec ses personnages, decklists et images nécessaires.</p></div><button class="btn secondary" data-action="download-project">Sauvegarder le projet complet</button></div>
  <div class="card"><h3>Choisir la campagne</h3>${field('Campagne à exporter',`<select id="export-campaign">${options(project.campaigns.map(c=>[c.id,c.name]),camp?.id,'Aucune campagne')}</select>`)}
    <div class="buttons"><button class="btn secondary" data-action="validate-campaign" ${camp?'':'disabled'}>Vérifier la campagne</button><button class="btn" data-action="export-pack" ${camp?'':'disabled'}>Télécharger le pack .arcade.zip</button></div>
    <div class="divider"></div>
    ${ui.report?`<div class="status ${ui.report.ok?'good':'bad'}">${ui.report.ok?'✓ Pack prêt à exporter':`✕ ${ui.report.errors.length} erreur(s) bloquante(s)`} · ${ui.report.chapters||0} chapitre(s), ${ui.report.battles||0} combat(s)</div>
       <div class="report-block">${ui.report.errors.length?`<ul class="danger-list">${ui.report.errors.map(e=>`<li><b>${esc(e.field)}</b> — ${esc(e.text)}</li>`).join('')}</ul>`:''}${ui.report.warnings.length?`<ul class="good-list">${ui.report.warnings.map(e=>`<li>${esc(e.field)} — ${esc(e.text)}</li>`).join('')}</ul>`:''}</div>`:'<p class="hint">La validation contrôle les decks, les identifiants, la présence des adversaires, les niveaux, les chapitres, les boss et les gains.</p>'}
  </div>
  <div class="card"><h3>Sauvegardes et transfert</h3><p>Le <b>projet .json</b> conserve aussi tes brouillons : réimporte-le plus tard pour continuer à travailler. Le <b>pack .arcade.zip</b> ne contient que la campagne validée prête pour le futur mode Arcade de Digimon Arena.</p><div class="buttons"><button class="btn secondary" data-action="download-project">Exporter une sauvegarde JSON</button><button class="btn ghost" data-action="restore-project">Importer une sauvegarde JSON</button></div></div>
  <div class="data-warning"><b>Limite actuelle :</b> Digimon Arena ne sait pas encore importer ce pack et lancer les duels Arcade. Cette version crée et valide les fichiers de campagne ; le raccordement au site sera une mise à jour distincte. La validation officielle des decks et l'exécution des profils IA devront être effectuées par le moteur au moment de l'intégration.</div>`;}
function render(){nav();el('view').innerHTML=({accueil:home,avatars:avatarsView,characters:charactersView,decks:deckView,opponents:opponentsView,campaigns:campaignsView,export:exportView}[ui.tab]||home)();}
function downloadBlob(blob,filename){const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function newFromDecks(){let made=0;for(const deck of project.decks){if(deck.mainDeck.length!==50||project.opponents.some(o=>o.deckId===deck.id))continue;const charId=id('char');project.characters.push({id:charId,name:`Dresseur ${deck.name}`,avatarId:'',description:''});project.opponents.push({id:id('opp'),name:deck.name,characterId:charId,deckId:deck.id,deckTheme:deck.name,level:1,aiLevel:'Normale',aiProfile:'Équilibré',winCredits:100,firstCredits:50,replayPercent:50});made++;}toast(`${made} fiche(s) provisoire(s) créée(s) depuis les decks. Vérifie les listes, ajoute les avatars et règle l'IA.`,false);return made;}
async function validateCurrentDeck(){const deck=selected('decks');if(!deck)return;const text=el('deck-source')?.value??deck.source;
  const result=await json('/api/deck/check',{text});
  deck.source=text;deck.mainDeck=result.mainDeck;deck.eggDeck=result.eggDeck;ui.deckResult={...result,deckId:deck.id};await save();render();toast(result.ok?'Deck vérifié avec succès.':`${result.errors.length} erreur(s) dans la liste.`,!result.ok);
}
async function validateCamp(){await saveChain;const idValue=el('export-campaign')?.value||selected('campaigns')?.id;if(!idValue)throw new Error('Crée une campagne.');ui.report=await json('/api/campaign/check',{campaignId:idValue});render();return ui.report;}
async function exportCamp(){await saveChain;const campaignId=el('export-campaign')?.value||selected('campaigns')?.id;if(!campaignId)throw new Error('Sélectionne une campagne.');ui.report=await json('/api/campaign/check',{campaignId});if(!ui.report.ok){render();throw new Error(`Campagne invalide : ${ui.report.errors.length} erreur(s).`);}const response=await request('/api/pack/export',{campaignId});const header=response.headers.get('Content-Disposition')||'';const file=header.match(/filename="([^"]+)"/)?.[1]||'campagne.arcade.zip';downloadBlob(await response.blob(),file);render();toast(`Pack exporté : ${file}`);}
async function avatarFile(file){if(!file||!['image/png','image/jpeg','image/webp'].includes(file.type))throw new Error('Image PNG, JPG ou WebP uniquement.');if(file.size>8*1024*1024)throw new Error('Image de 8 Mo maximum.');
 const reader=await new Promise((yes,no)=>{const r=new FileReader();r.onload=()=>yes(r.result);r.onerror=()=>no(new Error('Lecture impossible.'));r.readAsDataURL(file);});
 const picture=await new Promise((yes,no)=>{const image=new Image();image.onload=()=>yes(image);image.onerror=()=>no(new Error('Image illisible.'));image.src=reader;});
 const c=document.createElement('canvas');c.width=c.height=480;const ctx=c.getContext('2d');const size=Math.min(picture.width,picture.height);ctx.drawImage(picture,(picture.width-size)/2,(picture.height-size)/2,size,size,0,0,480,480);
 const dataUrl=c.toDataURL('image/webp',.84);if(!dataUrl.startsWith('data:image/webp;base64,'))throw new Error('Conversion WebP impossible.');
 const item={id:id('img'),name:file.name.replace(/\.[^.]+$/,'').slice(0,80),dataUrl};project.avatars.push(item);ui.selected.avatars=item.id;await save();render();toast('Portrait importé et sauvegardé.');
}
async function importDeckFiles(files){let done=0;for(const file of [...files].slice(0,100)){
 if(file.size>500000){toast(`Fichier trop volumineux : ${file.name}`,true);continue;}
 const text=await file.text();const result=await json('/api/deck/check',{text});const d={id:id('deck'),name:file.name.replace(/\.[^.]+$/,'').slice(0,85),source:text,mainDeck:result.mainDeck,eggDeck:result.eggDeck};project.decks.push(d);ui.selected.decks=d.id;done++;
 }await save();ui.tab='decks';render();toast(`${done} deck(s) importé(s). Vérifie les erreurs et les quantités avant l'export.`);}
async function actions(event){const button=event.target.closest('button[data-action]');if(!button)return;const action=button.dataset.action;
  try {
    if(action==='tab'){ui.tab=button.dataset.tab;ui.report=null;render();return;}
    if(action==='select'){ui.selected[button.dataset.collection]=button.dataset.id;ui.deckResult=null;render();return;}
    if(action==='select-chapter'){ui.chapterId=button.dataset.id;render();return;}
    if(action==='upload-avatar'){el('avatar-picker').click();return;}
    if(action==='batch-decks'){el('deck-picker').click();return;}
    if(action==='restore-project'){el('project-picker').click();return;}
    if(action==='new-character'){mutate(()=>{const x={id:id('char'),name:'Nouveau personnage',avatarId:'',description:''};project.characters.push(x);ui.selected.characters=x.id;});return;}
    if(action==='new-deck'){mutate(()=>{const x={id:id('deck'),name:'Nouveau deck',source:'',mainDeck:[],eggDeck:[]};project.decks.push(x);ui.selected.decks=x.id;});return;}
    if(action==='new-opponent'){if(!project.characters.length||!project.decks.length)throw new Error('Crée d’abord au moins un personnage et un deck.');mutate(()=>{const x={id:id('opp'),name:'Nouvel adversaire',characterId:project.characters[0].id,deckId:project.decks[0].id,deckTheme:'',level:1,aiLevel:'Normale',aiProfile:'Équilibré',winCredits:100,firstCredits:50,replayPercent:50};project.opponents.push(x);ui.selected.opponents=x.id;});return;}
    if(action==='new-campaign'){mutate(()=>{const x={id:id('camp'),name:'Nouvelle campagne',coverAvatarId:'',chapters:[newChapter()]};project.campaigns.push(x);ui.selected.campaigns=x.id;ui.chapterId=x.chapters[0].id;});return;}
    if(action==='add-chapter'){mutate(()=>{const c=newChapter();selected('campaigns').chapters.push(c);ui.chapterId=c.id;});return;}
    if(action==='delete-chapter'){if(!confirm('Supprimer ce chapitre ?'))return;mutate(()=>{const camp=selected('campaigns');camp.chapters=camp.chapters.filter(c=>c.id!==ui.chapterId);ui.chapterId=camp.chapters[0]?.id||null;});return;}
    if(action==='chapter-size'){const change=Number(button.dataset.inc);mutate(()=>{const c=get('chapter');if(change>0&&c.battles.length<10)c.battles.splice(c.battles.length-1,0,newBattle());if(change<0&&c.battles.length>3)c.battles.splice(c.battles.length-2,1);});return;}
    if(action==='move-battle'){mutate(()=>{const c=get('chapter'),i=Number(button.dataset.index),j=i+(button.dataset.dir==='up'?-1:1);if(i<c.battles.length-1&&j>=0&&j<c.battles.length-1)[c.battles[i],c.battles[j]]=[c.battles[j],c.battles[i]];});return;}
    if(action==='duplicate-opponent'){const o=selected('opponents');if(!o)throw new Error('Aucun adversaire à dupliquer.');mutate(()=>{const x={...o,id:id('opp'),name:o.name+' (copie)'};project.opponents.push(x);ui.selected.opponents=x.id;});return;}
    if(action==='delete'){const collection=button.dataset.collection;const target=selected(collection);if(!target)return;if(!confirm(`Supprimer « ${target.name||target.id} » ? Les campagnes qui l'utilisent devront être corrigées.`))return;mutate(()=>{project[collection]=project[collection].filter(o=>o.id!==target.id);ui.selected[collection]=project[collection][0]?.id;});return;}
    if(action==='check-deck'){await validateCurrentDeck();return;}
    if(action==='create-opponents-batch'){mutate(newFromDecks);return;}
    if(action==='validate-campaign'){await validateCamp();toast(ui.report.ok?'Campagne valide.':`${ui.report.errors.length} erreur(s) à corriger.`,!ui.report.ok);return;}
    if(action==='export-pack'){await exportCamp();return;}
    if(action==='download-project'){await saveChain;downloadBlob(new Blob([JSON.stringify(project,null,2)],{type:'application/json'}),'Arcade_Studio_Mon_Projet.json');toast('Sauvegarde du projet téléchargée.');return;}
  }catch(error){toast(error.message,true);}
}
async function changed(event){const node=event.target;
  try {
    if(node.id==='avatar-picker'){if(node.files?.[0])await avatarFile(node.files[0]);node.value='';return;}
    if(node.id==='deck-picker'){if(node.files?.length)await importDeckFiles(node.files);node.value='';return;}
    if(node.id==='project-picker'){if(node.files?.[0]){const data=JSON.parse(await node.files[0].text());if(data.schema!==project.schema)throw new Error('Sauvegarde Arcade Studio non reconnue.');if(!confirm('Remplacer ton projet local par cette sauvegarde ?'))return;if (!validProjectShape(data)) throw new Error('Sauvegarde Arcade Studio invalide.');await json('/api/project',data);project=data;ui.selected={};ui.report=null;render();toast('Projet restauré.');}node.value='';return;}
    if(node.id==='export-campaign'){ui.selected.campaigns=node.value;ui.report=null;render();return;}
    const scope=node.dataset.scope,fieldName=node.dataset.field;
    if(!scope||!fieldName)return;
    if(scope==='battle') {mutate(()=>{const c=selected('campaigns')?.chapters.find(x=>x.id===node.dataset.chapter);if(c?.battles[Number(node.dataset.index)])c.battles[Number(node.dataset.index)][fieldName]=node.value;});return;}
    const item=get(scope);if(!item)return;
    if(node.tagName==='TEXTAREA'||node.tagName==='INPUT'){
      const numberFields=new Set(['level','winCredits','firstCredits','replayPercent','bossBonus']);
      item[fieldName]=numberFields.has(fieldName)?Number(node.value):node.value;ui.report=null;await save();
      return;
    }
    mutate(()=>{item[fieldName]=node.value;});
  }catch(error){toast(error.message,true);}
}
document.addEventListener('click',actions);
document.addEventListener('change',changed);
let typingSaveTimer;
document.addEventListener('input',(event)=>{
  const node=event.target;
  if(!node?.dataset?.scope||!node?.dataset?.field||!['INPUT','TEXTAREA'].includes(node.tagName))return;
  const item=get(node.dataset.scope);
  if(!item)return;
  const numberFields=new Set(['level','winCredits','firstCredits','replayPercent','bossBonus']);
  item[node.dataset.field]=numberFields.has(node.dataset.field)?Number(node.value):node.value;
  ui.report=null;
  saveLabel('Modifications en cours…');
  clearTimeout(typingSaveTimer);
  typingSaveTimer=setTimeout(()=>save(),650);
});
async function init(){try{
  status=await json('/api/status',undefined,'GET');
  if(!status.ready){el('view').innerHTML=`<div class="status bad">Catalogue Aegis indisponible : ${esc(status.error)}. Place le studio dans le dossier de Digimon Arena.</div>`;el('server-status').textContent='Catalogue indisponible';return;}
  const [loaded,cardInfo]=await Promise.all([json('/api/project',undefined,'GET'),json('/api/cards',undefined,'GET')]);
  project=loaded;
  for(const c of cardInfo.cards)cards.set(c.id,c);
  ui.ready=true;el('server-status').textContent=`${cardInfo.count} cartes · dans ton navigateur`;saveLabel('✓ Enregistrement sur cet appareil');render();
}catch(error){el('view').innerHTML=`<div class="status bad">${esc(error.message)}</div>`;el('server-status').textContent='Erreur';}}
init();
