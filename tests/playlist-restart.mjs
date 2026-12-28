// A playlist starts over after its playback ends; sleep and interrupted ambient music keep their place.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';
import vm from 'node:vm';
const source = fs.readFileSync(new URL('../src/index.tsx', import.meta.url), 'utf8');
const tree = ts.createSourceFile('index.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
const names = new Set(['playlistSelections', 'notifyPlayback', 'stopPlayback', 'getPlaySignature', 'playlistForScope', 'shouldRepeatSong', 'applyRepeat', 'selectedPlaylistTrack', 'movePlaylist', 'playTrack', 'sleepResumePoint', 'capturePositionForSleep', 'handleSystemSuspend', 'toggleCardPlayback']);
// Keep source order so declarations precede their use.
const code = tree.statements.filter(node => ts.isVariableStatement(node) && names.has(node.declarationList.declarations[0].name.getText(tree))).map(node => node.getText(tree)).join('\n');
const audio = {dataset: {}, src: '', paused: true, loop: false, volume: 1, currentTime: 0, play: async () => { audio.paused = false; }, pause: () => { audio.paused = true; }};
const sandbox = {audio, console: {...console, info: () => {}}, window: {setTimeout: () => 0, clearInterval: () => {}}, logClient: () => {},
  refreshDesktopModeState: async () => false, shouldBlockRunningPlayback: () => false, resolveAudioUrl: async track => track.path,
  seekAudioToOffset: async (element, seconds) => { element.currentTime = seconds; return true; }, isIgnorablePlaybackError: error => { throw error; }, clamp: (value, min, max) => Math.min(max, Math.max(min, value)), setAudioVolume: () => {}, getEffectiveTrackVolume: () => 1};
const state = `
const GLOBAL_AMBIENT_APP_ID=-1, STORE_TRACK_APP_ID=-2, MAX_START_SKIP=60, USE_BACKEND_PLAYBACK=false;
let sharedAudio=audio, stopPlaybackToken=0, stopPlaybackFadeInterval=null, systemSuspending=false, playInvocationCounter=0, playInFlightSignature=null;
let desktopModeActive=false, runningGameAppId=null, currentPlayingTrack=null, userPausedScope=null, playlistTransition=false, visualizerAudioContext=null, globalAmbientResumeSnapshot=null;
let playbackState={appId:null,reason:'auto',status:'stopped'};
const failedAutoPlaybackPaths=new Set(), playbackListeners=new Set();
const ensureAudio=()=>sharedAudio;
const captureGlobalAmbientResumeSnapshot=()=>{globalAmbientResumeSnapshot={path:currentPlayingTrack.path}};
const clearGlobalAmbientResumeSnapshot=()=>{globalAmbientResumeSnapshot=null};
let systemLifecycleGeneration=0;
const discardPlaybackResources=()=>stopPlayback(false);
const songs=id=>({appId:id,path:id+'-first',loop:true,loopLast:true,additionalTracks:[{path:id+'-last'}]});
let latestTracksForAutoPlay={42:songs(42),43:songs(43)}, latestGlobalTrackForAutoPlay=songs(-1), latestStoreTrackForAutoPlay=null;
`;
vm.createContext(sandbox);
vm.runInContext(ts.transpileModule(state + code + `
globalThis.api={play:id=>playTrack(playlistForScope(id)[0],'auto'), advance:()=>movePlaylist(1,true), stop:()=>stopPlayback(false),
  held:()=>userPausedScope, toggle:()=>toggleCardPlayback(), sleep:()=>{handleSystemSuspend();systemSuspending=false}, path:()=>playbackState.path, snapshot:value=>{globalAmbientResumeSnapshot=value}};`, {compilerOptions: {target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None}}).outputText, sandbox);
const p = sandbox.api;

await p.play(42); await p.advance();
assert.equal(p.path(), '42-last'); assert.equal(audio.loop, true, 'Last song repeats');
await p.play(42); assert.equal(p.path(), '42-last', 'Autoplay polls must not restart a playing list');
p.stop(); await p.play(42);
assert.equal(p.path(), '42-first', 'Leaving and returning starts over'); assert.equal(audio.loop, false);

await p.advance(); await p.play(43); await p.play(42);
assert.equal(p.path(), '42-first', 'Switching games directly also ends the previous playlist');

await p.play(-1); await p.advance();
p.snapshot({path: '-1-last'}); p.stop(); await p.play(-1);
assert.equal(p.path(), '-1-last', 'Interrupted ambient music keeps its song');
await p.play(42); await p.play(-1);
assert.equal(p.path(), '-1-last', 'Ambient keeps its song across a game theme');
p.snapshot(null); p.stop(); await p.play(-1);
assert.equal(p.path(), '-1-first', 'Ambient set to stop starts over');

p.stop(); await p.play(42); await p.advance(); audio.currentTime = 30;
p.sleep(); await p.play(42);
assert.equal(p.path(), '42-last', 'Sleep keeps the song'); assert.equal(audio.currentTime, 30, 'Sleep keeps the position');
p.stop(); await p.play(42);
assert.equal(p.path(), '42-first', 'Leaving after wake starts over'); assert.equal(audio.currentTime, 0);
await p.advance(); p.sleep(); await p.play(43); await p.play(42);
assert.equal(p.path(), '42-first', 'Playing something else after wake ends the slept playlist');

for (const id of [42, -1]) {
  p.stop(); await p.play(id); await p.advance(); audio.currentTime = 20;
  await p.toggle(); p.sleep();
  await Promise.all([p.play(id), p.play(id)]); // Overlapping autoplay polls on wake.
  assert.equal(p.held(), id, 'Later autoplay polls must leave it paused');
  assert.equal(audio.paused, true, 'Paused music stays paused after wake');
  assert.equal(p.path(), id + '-last'); assert.equal(audio.currentTime, 20);
  await p.toggle(); assert.equal(audio.paused, false, 'Play resumes it');
}
p.stop(); await p.play(-1); await p.advance(); audio.ended = true;
p.sleep(); audio.ended = false; await p.play(-1);
assert.equal(p.path(), '-1-first', 'Finished ambient playlist starts over after wake');
console.log('playlist restart checks passed');
