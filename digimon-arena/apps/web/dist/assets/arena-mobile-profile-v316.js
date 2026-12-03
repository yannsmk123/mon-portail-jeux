// Digimon Arena 31.6: preferences local to this device; no gameplay or server changes.
const KEY="digimon-arena-fluidity-v1", TOUCH="digimon-arena-touch-mode-v1", EVENT="digimon-arena-touch-mode-change";
const browser=typeof window!=="undefined";
const valid=v=>["auto","fluid","full"].includes(v)?v:"auto";
function read(k){try{return window.localStorage.getItem(k)}catch{return null}}
export function detectMobile(nav,coarse=false){return !!(coarse||/Android|iPhone|iPad|iPod/i.test(nav?.userAgent||"")||(/Mac/i.test(nav?.platform||"")&&(nav?.maxTouchPoints||0)>1))}
const media=browser&&typeof window.matchMedia==="function"?window.matchMedia("(pointer: coarse)"):null;
export const mobileDevice=()=>browser&&detectMobile(window.navigator,media?.matches);
let choice=browser?valid(read(KEY)):"auto";
let manualTouch;
export const readTouchChoice=()=>manualTouch??read(TOUCH);
export const touchEnabled=()=>{const v=readTouchChoice();return v==="on"?true:v==="off"?false:mobileDevice()};
export const effectiveFluid=(p,m,t)=>p==="fluid"||(p==="auto"&&(m||t));
export const getProfile=()=>choice;
export const isFluid=()=>effectiveFluid(choice,mobileDevice(),touchEnabled());
const listeners=new Set();
function refresh(){if(!browser)return;document.documentElement.toggleAttribute("data-da-fluid",isFluid());for(const f of listeners)f()}
export function subscribeProfile(f){listeners.add(f);return()=>listeners.delete(f)}
export function setProfile(v){choice=valid(v);try{window.localStorage.setItem(KEY,choice)}catch{}refresh()}
export function recordTouch(enabled){manualTouch=enabled?"on":"off";refresh()}
export function resetTouch(){manualTouch="auto";try{window.localStorage.removeItem(TOUCH)}catch{}syncTouch()}
function syncTouch(){const on=touchEnabled();if(on)document.documentElement.setAttribute("data-da-touch-mode","on");else document.documentElement.removeAttribute("data-da-touch-mode");window.dispatchEvent(new CustomEvent(EVENT,{detail:on}));refresh()}
if(browser){refresh();window.addEventListener(EVENT,refresh);window.addEventListener("storage",e=>{if(e.key===KEY||e.key===null){choice=valid(read(KEY));refresh()}if(e.key===TOUCH||e.key===null){manualTouch=undefined;syncTouch()}});if(media?.addEventListener)media.addEventListener("change",syncTouch);else media?.addListener?.(syncTouch)}
export function fluidQuality(t){const rank=t.rank;return {...t,maxDpr:rank===0?1:1.25,frameRate:rank===0?30:60,antialias:false,textureWidth:rank===0?384:512,textureBudgetBytes:(rank===0?32:48)*1024*1024,floorSegments:rank===0?1:24,floorWave:false,floorEnergy:false,bloom:false,moteCount:rank===0?0:16,shardCount:rank===0?3:4}}
