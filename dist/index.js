// Decky Loader will pass this api in, it's versioned to allow for backwards compatibility.
// @ts-ignore

// Prevents it from being duplicated in output.
const manifest = {"name":"ThemeDeck","author":"Your Name","flags":[],"api_version":1,"publish":{"tags":["music","theme","library"],"description":"ThemeDeck assigns local music to game pages, plus optional global and store-only tracks with independent controls.","image":"https://opengraph.githubassets.com/1/SteamDeckHomebrew/PluginLoader"}};
const API_VERSION = 2;
const internalAPIConnection = window.__DECKY_SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED_deckyLoaderAPIInit;
// Initialize
if (!internalAPIConnection) {
    throw new Error('[@decky/api]: Failed to connect to the loader as as the loader API was not initialized. This is likely a bug in Decky Loader.');
}
// Version 1 throws on version mismatch so we have to account for that here.
let api;
try {
    api = internalAPIConnection.connect(API_VERSION, manifest.name);
}
catch {
    api = internalAPIConnection.connect(1, manifest.name);
    console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version 1. Some features may not work.`);
}
if (api._version != API_VERSION) {
    console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version ${api._version}. Some features may not work.`);
}
const callable = api.callable;
const routerHook = api.routerHook;
const toaster = api.toaster;
const executeInTab = api.executeInTab;
const definePlugin = (fn) => {
    return (...args) => {
        // TODO: Maybe wrap this
        return fn(...args);
    };
};

var DefaultContext = {
  color: undefined,
  size: undefined,
  className: undefined,
  style: undefined,
  attr: undefined
};
var IconContext = SP_REACT.createContext && /*#__PURE__*/SP_REACT.createContext(DefaultContext);

var _excluded = ["attr", "size", "title"];
function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }
function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } } return target; }
function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function Tree2Element(tree) {
  return tree && tree.map((node, i) => /*#__PURE__*/SP_REACT.createElement(node.tag, _objectSpread({
    key: i
  }, node.attr), Tree2Element(node.child)));
}
function GenIcon(data) {
  return props => /*#__PURE__*/SP_REACT.createElement(IconBase, _extends({
    attr: _objectSpread({}, data.attr)
  }, props), Tree2Element(data.child));
}
function IconBase(props) {
  var elem = conf => {
    var {
        attr,
        size,
        title
      } = props,
      svgProps = _objectWithoutProperties(props, _excluded);
    var computedSize = size || conf.size || "1em";
    var className;
    if (conf.className) className = conf.className;
    if (props.className) className = (className ? className + " " : "") + props.className;
    return /*#__PURE__*/SP_REACT.createElement("svg", _extends({
      stroke: "currentColor",
      fill: "currentColor",
      strokeWidth: "0"
    }, conf.attr, attr, svgProps, {
      className: className,
      style: _objectSpread(_objectSpread({
        color: props.color || conf.color
      }, conf.style), props.style),
      height: computedSize,
      width: computedSize,
      xmlns: "http://www.w3.org/2000/svg"
    }), title && /*#__PURE__*/SP_REACT.createElement("title", null, title), props.children);
  };
  return IconContext !== undefined ? /*#__PURE__*/SP_REACT.createElement(IconContext.Consumer, null, conf => elem(conf)) : elem(DefaultContext);
}

// THIS FILE IS AUTO GENERATED
function FaMusic (props) {
  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 512 512"},"child":[{"tag":"path","attr":{"d":"M470.38 1.51L150.41 96A32 32 0 0 0 128 126.51v261.41A139 139 0 0 0 96 384c-53 0-96 28.66-96 64s43 64 96 64 96-28.66 96-64V214.32l256-75v184.61a138.4 138.4 0 0 0-32-3.93c-53 0-96 28.66-96 64s43 64 96 64 96-28.65 96-64V32a32 32 0 0 0-41.62-30.49z"},"child":[]}]})(props);
}function FaPause (props) {
  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 448 512"},"child":[{"tag":"path","attr":{"d":"M144 479H48c-26.5 0-48-21.5-48-48V79c0-26.5 21.5-48 48-48h96c26.5 0 48 21.5 48 48v352c0 26.5-21.5 48-48 48zm304-48V79c0-26.5-21.5-48-48-48h-96c-26.5 0-48 21.5-48 48v352c0 26.5 21.5 48 48 48h96c26.5 0 48-21.5 48-48z"},"child":[]}]})(props);
}function FaPlay (props) {
  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 448 512"},"child":[{"tag":"path","attr":{"d":"M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z"},"child":[]}]})(props);
}function FaStepBackward (props) {
  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 448 512"},"child":[{"tag":"path","attr":{"d":"M64 468V44c0-6.6 5.4-12 12-12h48c6.6 0 12 5.4 12 12v176.4l195.5-181C352.1 22.3 384 36.6 384 64v384c0 27.4-31.9 41.7-52.5 24.6L136 292.7V468c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12z"},"child":[]}]})(props);
}function FaStepForward (props) {
  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 448 512"},"child":[{"tag":"path","attr":{"d":"M384 44v424c0 6.6-5.4 12-12 12h-48c-6.6 0-12-5.4-12-12V291.6l-195.5 181C95.9 489.7 64 475.4 64 448V64c0-27.4 31.9-41.7 52.5-24.6L312 219.3V44c0-6.6 5.4-12 12-12h48c6.6 0 12 5.4 12 12z"},"child":[]}]})(props);
}function FaTrash (props) {
  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 448 512"},"child":[{"tag":"path","attr":{"d":"M432 32H312l-9.4-18.7A24 24 0 0 0 281.1 0H166.8a23.72 23.72 0 0 0-21.4 13.3L136 32H16A16 16 0 0 0 0 48v32a16 16 0 0 0 16 16h416a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16zM53.2 467a48 48 0 0 0 47.9 45h245.8a48 48 0 0 0 47.9-45L416 128H32z"},"child":[]}]})(props);
}

let assignments = new Map();
let activeApi;
let refreshTimer;
let loaded = false;
const refresh = () => {
    if (!activeApi || refreshTimer)
        return;
    refreshTimer = setTimeout(() => {
        refreshTimer = undefined;
        try {
            // Filters may be nested or saved, so refresh both shelf collections.
            const ids = new Set([...activeApi.getShelves(), ...activeApi.getSmartShelves()].map(s => s.id));
            ids.forEach(id => activeApi.refreshShelf(id));
        }
        catch (error) {
            console.warn('[ThemeDeck] Shelf refresh failed', error);
        }
    }, 250);
};
const updateShelfAssignments = (tracks) => {
    const next = new Map();
    for (const [key, track] of Object.entries(tracks)) {
        // Reserved global/store keys must never become game assignments.
        if (!/^\d+$/.test(key) || !track?.path)
            continue;
        const id = Number(key);
        if (!Number.isSafeInteger(id) || id <= 0)
            continue;
        next.set(id, typeof track.assigned_at === 'number' && Number.isFinite(track.assigned_at) ? track.assigned_at : 0);
    }
    const changed = !loaded || next.size !== assignments.size || [...next].some(([id, date]) => assignments.get(id) !== date);
    assignments = next;
    loaded = true;
    if (changed)
        refresh();
};
const sortRecentlyAssigned = (ids) => [...ids].sort((a, b) => {
    const aHas = assignments.has(a), bHas = assignments.has(b);
    if (aHas !== bHas)
        return aHas ? -1 : 1;
    return (assignments.get(b) ?? 0) - (assignments.get(a) ?? 0) || a - b;
});
const startDeckShelvesIntegration = (fetchTracks, fetchLibrary) => {
    let disposed = false;
    let offHost;
    let registrations = [];
    let generation = 0;
    const clear = () => {
        generation++;
        activeApi = undefined;
        if (refreshTimer)
            clearTimeout(refreshTimer);
        refreshTimer = undefined;
        registrations.splice(0).reverse().forEach(off => off());
    };
    const integration = {
        name: 'ThemeDeck', version: '3.1.1',
        onMount(api) {
            clear();
            if (disposed || api.version < 3)
                return;
            activeApi = api;
            const current = generation;
            const sync = async () => {
                const tracks = await fetchTracks();
                if (!disposed && generation === current)
                    updateShelfAssignments(tracks);
            };
            for (const [mode, label] of [
                ['with-music', 'ThemeDeck: Games with music'],
                ['without-music', 'ThemeDeck: Games without music'],
                ['recent-music', 'ThemeDeck: Recently assigned music'],
            ]) {
                registrations.push(api.registerShelfSource({
                    id: `themedeck.${mode}`, label,
                    async resolve(limit) {
                        await sync();
                        if (disposed || generation !== current)
                            return [];
                        let ids;
                        if (mode === 'without-music') {
                            const library = await fetchLibrary();
                            if (disposed || generation !== current)
                                return [];
                            const libraryIds = new Set((library.games ?? []).map(g => g.appid));
                            // Include unplayed games and non-Steam shortcuts in Steam's live library.
                            const store = window.appStore;
                            store?.m_mapAppOverview?.forEach((app, id) => {
                                if (app.app_type === 1 || app.app_type === 1073741824)
                                    libraryIds.add(app.appid ?? id);
                            });
                            ids = [...libraryIds].filter(id => Number.isSafeInteger(id) && id > 0 && !assignments.has(id));
                        }
                        else
                            ids = [...assignments.keys()];
                        ids = mode === 'recent-music' ? sortRecentlyAssigned(ids) : ids.sort((a, b) => a - b);
                        return ids.slice(0, Math.max(0, limit));
                    },
                }));
            }
            for (const hasMusic of [true, false])
                registrations.push(api.registerFilterType({
                    id: `themedeck.${hasMusic ? 'has-music' : 'no-music'}`,
                    label: `ThemeDeck: ${hasMusic ? 'Has music assigned' : 'Has no music assigned'}`,
                    invertible: true,
                    evaluate: app => loaded && assignments.has(app.appid) === hasMusic,
                }));
            registrations.push(api.registerSortOption({
                id: 'themedeck.recent-music', label: 'ThemeDeck: Most recently assigned music',
                sort: ids => sortRecentlyAssigned(ids),
            }));
            void sync().catch(error => console.warn('[ThemeDeck] Could not load shelf assignments', error));
        },
        onUnmount: clear,
    };
    const attach = () => {
        if (disposed || offHost)
            return;
        const host = window.deckShelves;
        if (!host)
            return;
        try {
            offHost = host.register(integration);
        }
        catch (error) {
            clear();
            console.warn('[ThemeDeck] Deck Shelves registration failed', error);
        }
    };
    const teardown = () => { offHost = undefined; clear(); };
    window.addEventListener('deck-shelves:ready', attach);
    window.addEventListener('deck-shelves:teardown', teardown);
    attach();
    return () => {
        disposed = true;
        window.removeEventListener('deck-shelves:ready', attach);
        window.removeEventListener('deck-shelves:teardown', teardown);
        offHost?.();
        offHost = undefined;
        clear();
        assignments.clear();
        loaded = false;
    };
};

// Logarithmic bands give bass, mids and treble useful space in a small display.
const spectrumHeights = (data, sampleRate, fftSize, count) => {
    const lowHz = 40;
    const highHz = Math.min(16000, sampleRate / 2);
    const hzPerBin = sampleRate / fftSize;
    return Array.from({ length: count }, (_, i) => {
        const start = Math.max(1, Math.floor(lowHz * Math.pow(highHz / lowHz, i / count) / hzPerBin));
        const end = Math.min(data.length, Math.max(start + 1, Math.ceil(lowHz * Math.pow(highHz / lowHz, (i + 1) / count) / hzPerBin)));
        let sum = 0;
        for (let bin = start; bin < end; bin += 1)
            sum += Math.pow(data[bin] / 255, 2);
        const level = end > start ? Math.sqrt(sum / (end - start)) : 0;
        return 0.08 + Math.min(1, level) * 0.92;
    });
};
// Fast attack follows notes; slower release keeps motion readable without a CSS delay.
const smoothHeights = (previous, target, elapsedMs) => target.map((value, i) => {
    const old = previous[i] ?? 0.08;
    const timeConstant = value > old ? 35 : 150;
    return old + (value - old) * (1 - Math.exp(-elapsedMs / timeConstant));
});

const BUILD_LABEL = "ThemeDeck Build 2026-12-01 12:56:06 EST";
const BUILD_ID = "2026-12-01-125606-EST";

// Decky transports Python exceptions as objects rather than JavaScript Errors.
const getErrorMessage = (error, fallback) => {
    const seen = new Set();
    const read = (value, depth) => {
        if (depth > 6 || value == null || seen.has(value))
            return "";
        if (typeof value === "string") {
            const text = value.trim();
            if (!text)
                return "";
            if (text.startsWith("{")) {
                try {
                    return read(JSON.parse(text), depth + 1) || text;
                }
                catch { /* plain text */ }
            }
            return text;
        }
        if (typeof value !== "object")
            return "";
        seen.add(value);
        const object = value;
        for (const key of ["python_message", "python_error", "python_exception", "message", "error", "cause", "details", "exception"]) {
            const message = read(object[key], depth + 1);
            if (message)
                return message;
        }
        for (const key of ["python_traceback", "traceback"]) {
            const trace = read(object[key], depth + 1);
            if (trace)
                return trace.split("\n").filter((line) => line.trim()).pop() || trace;
        }
        try {
            const serialized = JSON.stringify(value);
            return serialized === "{}" ? "" : serialized;
        }
        catch {
            return "";
        }
    };
    return read(error, 0) || fallback;
};

const load = callable("get_song_storage");
const remove = callable("delete_song_storage");
const cleanup = callable("clean_song_storage");
const clearMissing = callable("clear_missing_song_assignments");
const storageSize = (bytes) => {
    if (bytes < 1024)
        return `${bytes} B`;
    if (bytes < 1024 * 1024)
        return `${(bytes / 1024).toFixed(1)} KiB`;
    if (bytes < 1024 * 1024 * 1024)
        return `${(bytes / (1024 * 1024)).toFixed(1)} MiB`;
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GiB`;
};
const assignmentLabel = (key) => key === "__global__" ? "Global ambient" : key === "__store__" ? "Store" : `Game ${key}`;
const CompactStorageSection = ({ title, children }) => window.SP_REACT.createElement("div", { style: { marginBottom: 10 } },
    window.SP_REACT.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 6 } }, title),
    children);
const CompactStorageRow = ({ children }) => window.SP_REACT.createElement("div", { style: { marginBottom: 6 } }, children);
const SongStorage = ({ Button, onChanged, embedded = false, onClose }) => {
    const [storage, setStorage] = SP_REACT.useState(null);
    const [busy, setBusy] = SP_REACT.useState(false);
    const [error, setError] = SP_REACT.useState("");
    const [notice, setNotice] = SP_REACT.useState("");
    const [filter, setFilter] = SP_REACT.useState("all");
    const [visibleCount, setVisibleCount] = SP_REACT.useState(30);
    const [pending, setPending] = SP_REACT.useState(null);
    const actionInFlight = SP_REACT.useRef(false);
    const confirmationRef = SP_REACT.useRef(null);
    const refreshRef = SP_REACT.useRef(null);
    const back = () => embedded ? onClose?.() : DFL.Navigation.NavigateBack();
    const focusButton = (element) => {
        const button = element?.querySelector("button, [role='button']");
        button?.focus();
        button?.scrollIntoView({ block: "nearest" });
    };
    const refresh = async () => {
        setBusy(true);
        setError("");
        try {
            setStorage(await load());
        }
        catch (error) {
            setError(getErrorMessage(error, "Unable to read song storage"));
        }
        finally {
            setBusy(false);
        }
    };
    SP_REACT.useEffect(() => { void refresh(); }, []);
    SP_REACT.useEffect(() => { if (pending)
        focusButton(confirmationRef.current); }, [pending]);
    SP_REACT.useEffect(() => { if (storage && !busy)
        focusButton(refreshRef.current); }, [!!storage]);
    const confirm = async () => {
        if (!pending || actionInFlight.current)
            return;
        actionInFlight.current = true;
        setBusy(true);
        setError("");
        setNotice("");
        try {
            if (pending.missing) {
                setStorage(await clearMissing());
                setNotice("Missing-file assignments cleared. No files were deleted.");
            }
            else {
                const result = pending.file ? await remove(pending.file.id, true, pending.file.assignments) : await cleanup(pending.category);
                setStorage(result.storage);
                setNotice(`Freed ${storageSize(result.freed_bytes)}.${result.errors?.length ? ` Some files could not be deleted: ${result.errors.join("; ")}` : ""}`);
            }
            onChanged();
            setPending(null);
            window.setTimeout(() => focusButton(refreshRef.current), 0);
        }
        catch (error) {
            setError(getErrorMessage(error, "Unable to delete files"));
        }
        finally {
            setBusy(false);
            actionInFlight.current = false;
        }
    };
    const locked = busy || storage?.busy || !!pending;
    const entries = storage?.files.filter((file) => filter === "all" || (filter === "unused" ? !file.assignments.length : file.category === filter)) || [];
    const Container = embedded ? SP_REACT.Fragment : DFL.ScrollPanel;
    const Section = embedded ? CompactStorageSection : DFL.PanelSection;
    const Row = embedded ? CompactStorageRow : DFL.PanelSectionRow;
    return window.SP_REACT.createElement(Container, null,
        window.SP_REACT.createElement("div", { "data-themedeck-storage": embedded ? "inline" : "page", style: { padding: embedded ? 12 : "48px 24px 140px", marginTop: embedded ? 8 : 0, borderRadius: 6, background: embedded ? "rgba(255,255,255,.04)" : undefined, fontSize: embedded ? 12 : undefined, overflowWrap: "anywhere" } },
            window.SP_REACT.createElement(Section, { title: "Song storage" },
                window.SP_REACT.createElement(Row, null,
                    window.SP_REACT.createElement("div", null,
                        !embedded && window.SP_REACT.createElement("p", null, "Manage songs downloaded by ThemeDeck and cached YouTube previews. Your own music outside these folders is not listed or deleted."),
                        window.SP_REACT.createElement("p", { style: { margin: "4px 0" } }, "Deleting a file permanently removes it and clears all its assignments. Your own music outside ThemeDeck folders is excluded."),
                        storage && window.SP_REACT.createElement("p", null,
                            "Total: ",
                            window.SP_REACT.createElement("strong", null, storageSize(storage.total_bytes)),
                            " \u00B7 Downloads: ",
                            storageSize(storage.download_bytes),
                            " \u00B7 Previews: ",
                            storageSize(storage.preview_bytes),
                            " \u00B7 Unused: ",
                            storageSize(storage.unused_bytes)),
                        storage?.busy && window.SP_REACT.createElement("p", null, "A preview or download is in progress. Deletion is paused; refresh after it finishes."),
                        error && window.SP_REACT.createElement("p", { role: "alert", style: { color: "#ffb4b4", whiteSpace: "pre-wrap" } }, error),
                        notice && window.SP_REACT.createElement("p", { role: "status" }, notice))),
                window.SP_REACT.createElement(Row, null,
                    window.SP_REACT.createElement("div", { ref: refreshRef, style: { display: "flex", flexDirection: embedded ? "row" : "column", flexWrap: "wrap", gap: 6, width: "100%" } },
                        window.SP_REACT.createElement(Button, { disabled: busy || !!pending, onClick: refresh, onCancel: back }, "Refresh storage"),
                        window.SP_REACT.createElement(Button, { disabled: !!locked || !storage?.files.some((file) => file.category === "previews" && !file.assignments.length), onClick: () => setPending({ category: "previews", description: "Delete all unused cached previews? Assigned files will be kept. You can download previews again." }), onCancel: back }, "Clear cached previews"),
                        window.SP_REACT.createElement(Button, { disabled: !!locked || !storage?.files.some((file) => !file.assignments.length), onClick: () => setPending({ category: "unused", description: "Permanently delete all unassigned ThemeDeck downloads and previews? Assigned songs and your own local music will be kept." }), onCancel: back }, "Delete all unused files"),
                        !!storage?.missing_assignments.length && window.SP_REACT.createElement(Button, { disabled: !!locked, onClick: () => setPending({ missing: true, description: `Clear ${storage.missing_assignments.length} assignments whose files are missing? This removes broken references without deleting any files.` }), onCancel: back },
                            "Clear missing-file assignments (",
                            storage.missing_assignments.length,
                            ")"),
                        !embedded && window.SP_REACT.createElement(Button, { disabled: busy, onClick: back, onCancel: back }, "Back"))),
                pending && window.SP_REACT.createElement(Row, null,
                    window.SP_REACT.createElement("div", { ref: confirmationRef, style: { width: "100%" } },
                        window.SP_REACT.createElement("p", { role: "alert" }, pending.description),
                        window.SP_REACT.createElement("div", { style: { display: "flex", flexDirection: embedded ? "row" : "column", flexWrap: "wrap", gap: 6 } },
                            window.SP_REACT.createElement(Button, { disabled: busy, onClick: () => { setPending(null); window.setTimeout(() => focusButton(refreshRef.current), 0); }, onCancel: () => setPending(null) }, "Cancel"),
                            window.SP_REACT.createElement(Button, { disabled: busy, onClick: confirm, onCancel: () => setPending(null) }, busy ? "Working…" : pending.missing ? "Confirm clear assignments" : "Confirm permanent deletion"))))),
            window.SP_REACT.createElement(Section, { title: "Files \u2014 largest first" },
                window.SP_REACT.createElement(Row, null,
                    window.SP_REACT.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 } }, [["all", "All"], ["downloads", "Downloads"], ["previews", "Previews"], ["unused", "Unused"]].map(([value, label]) => window.SP_REACT.createElement(Button, { key: value, disabled: busy || !!pending, onClick: () => { setFilter(value); setVisibleCount(30); }, onCancel: back },
                        filter === value ? "✓ " : "",
                        label)))),
                window.SP_REACT.createElement("div", { style: embedded ? { maxHeight: 240, overflowY: "auto" } : undefined },
                    busy && !storage ? window.SP_REACT.createElement(DFL.Spinner, null) : entries.length === 0 ? window.SP_REACT.createElement(Row, null, "No files in this category.") : entries.slice(0, visibleCount).map((file) => window.SP_REACT.createElement(Row, { key: file.id },
                        window.SP_REACT.createElement("div", { style: { width: "100%", borderBottom: "1px solid #ffffff22", paddingBottom: embedded ? 6 : 12 } },
                            window.SP_REACT.createElement("div", { style: { fontWeight: 600 } }, file.name),
                            window.SP_REACT.createElement("div", null,
                                storageSize(file.bytes),
                                " \u00B7 ",
                                file.category === "previews" ? "Preview cache" : "Download"),
                            window.SP_REACT.createElement("div", null, file.assignments.length ? `Assigned to: ${file.assignments.map(assignmentLabel).join(", ")}` : "Unused — no assignments"),
                            window.SP_REACT.createElement(Button, { style: { marginTop: embedded ? 4 : 8, width: embedded ? "auto" : "100%" }, disabled: !!locked, onClick: () => setPending({ file, description: `Permanently delete “${file.name}” (${storageSize(file.bytes)})? ${file.assignments.length ? `This will also clear: ${file.assignments.map(assignmentLabel).join(", ")}.` : "This file has no assignments."}` }), onCancel: back }, "Delete from disk\u2026")))),
                    entries.length > visibleCount && window.SP_REACT.createElement(Row, null,
                        window.SP_REACT.createElement(Button, { disabled: !!locked, onClick: () => setVisibleCount((count) => count + 30), onCancel: back },
                            "Show more files (",
                            entries.length - visibleCount,
                            " remaining)"))))));
};
// Keep ordinary unassign non-destructive, but offer real deletion beside it
// whenever this assignment points to a ThemeDeck-owned file.
const DeleteAssignedSong = ({ assignment, path, Button, onDeleted }) => {
    const [file, setFile] = SP_REACT.useState(null);
    const [confirming, setConfirming] = SP_REACT.useState(false);
    const [busy, setBusy] = SP_REACT.useState(false);
    const [error, setError] = SP_REACT.useState("");
    const inFlight = SP_REACT.useRef(false);
    const controlsRef = SP_REACT.useRef(null);
    SP_REACT.useEffect(() => {
        if (confirming) {
            const cancel = controlsRef.current?.querySelector("button, [role='button']");
            cancel?.focus();
            cancel?.scrollIntoView({ block: "nearest" });
        }
    }, [confirming]);
    SP_REACT.useEffect(() => {
        let active = true;
        setFile(null);
        setConfirming(false);
        setError("");
        void load().then((storage) => {
            if (active)
                setFile(storage.files.find((entry) => entry.assignments.includes(assignment)) || null);
        }).catch(() => { });
        return () => { active = false; };
    }, [assignment, path]);
    const erase = async () => {
        if (!file || inFlight.current)
            return;
        inFlight.current = true;
        setBusy(true);
        setError("");
        try {
            await remove(file.id, true, file.assignments);
            onDeleted();
            setFile(null);
            setConfirming(false);
        }
        catch (error) {
            setError(getErrorMessage(error, "Unable to delete downloaded song"));
        }
        finally {
            inFlight.current = false;
            setBusy(false);
        }
    };
    if (!file)
        return null;
    return window.SP_REACT.createElement("div", { ref: controlsRef, style: { width: "100%", marginTop: 8 } },
        confirming ? window.SP_REACT.createElement(window.SP_REACT.Fragment, null,
            window.SP_REACT.createElement("p", { role: "alert" },
                "Permanently delete \u201C",
                file.name,
                "\u201D (",
                storageSize(file.bytes),
                ") from disk? This also clears: ",
                file.assignments.map(assignmentLabel).join(", "),
                ". This cannot be undone."),
            window.SP_REACT.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8 } },
                window.SP_REACT.createElement(Button, { disabled: busy, onClick: () => setConfirming(false), onCancel: () => setConfirming(false) }, "Cancel"),
                window.SP_REACT.createElement(Button, { disabled: busy, onClick: erase, onCancel: () => setConfirming(false) }, busy ? "Deleting…" : "Confirm permanent deletion"))) : window.SP_REACT.createElement(Button, { onClick: () => setConfirming(true), onCancel: () => DFL.Navigation.NavigateBack() }, "Delete downloaded file from disk\u2026"),
        error && window.SP_REACT.createElement("p", { role: "alert", style: { color: "#ffb4b4" } }, error));
};

const GAME_DETAIL_ROUTES = [
    "/library/app/:appid",
    "/library/details/:appid",
    "/library/:collection/app/:appid",
];
const DETAIL_PATTERNS = GAME_DETAIL_ROUTES.map((route) => {
    const pattern = route
        .replace(/\//g, "\\/")
        .replace(":collection", "[^\\/]+")
        .replace(":appid", "(\\d+)");
    return new RegExp(`^${pattern}`);
});
const focusFirstInteractiveElement = (root, selector = "button, input, textarea, select, [role='button'], [role='radio'], [tabindex]:not([tabindex='-1'])") => {
    if (!root)
        return;
    const element = root.querySelector(selector);
    element?.focus();
};
const scrollFocusedElementIntoView = (target) => {
    const element = target instanceof HTMLElement ? target : null;
    element?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: "smooth",
    });
};
const findNearestScrollableParent = (element) => {
    let parent = element.parentElement;
    while (parent) {
        const style = window.getComputedStyle(parent);
        const canScrollY = /(auto|scroll|overlay)/.test(style.overflowY);
        if (canScrollY && parent.scrollHeight > parent.clientHeight + 8) {
            return parent;
        }
        parent = parent.parentElement;
    }
    parent = element.parentElement;
    while (parent) {
        if (parent.scrollHeight > parent.clientHeight + 8) {
            return parent;
        }
        parent = parent.parentElement;
    }
    return null;
};
const scrollYouTubeResultIntoView = (target) => {
    const element = target instanceof HTMLElement ? target : null;
    const resultCard = element?.closest("[data-themedeck-youtube-result-card='true']") ??
        element;
    if (!resultCard)
        return;
    const placeResult = () => {
        const scroller = findNearestScrollableParent(resultCard);
        if (!scroller) {
            resultCard.scrollIntoView({
                block: "center",
                inline: "nearest",
                behavior: "auto",
            });
            return;
        }
        const scrollerRect = scroller.getBoundingClientRect();
        const cardRect = resultCard.getBoundingClientRect();
        const desiredTop = Math.min(Math.max(360, scroller.clientHeight * 0.62), Math.max(220, scroller.clientHeight - 80));
        scroller.scrollTop += cardRect.top - scrollerRect.top - desiredTop;
    };
    placeResult();
    window.requestAnimationFrame(placeResult);
    window.setTimeout(placeResult, 120);
    window.setTimeout(placeResult, 260);
};
const ControllerDialogButton = DFL.DialogButton;
const ControllerButton = ({ children, onClick, disabled, style, className, buttonRef, onCancel, onGamepadFocus, onButtonDown, onGamepadDirection, ...buttonProps }) => (window.SP_REACT.createElement(ControllerDialogButton, { ...buttonProps, className: className, ref: buttonRef, disabled: disabled, focusable: !disabled, onClick: (event) => onClick?.(event), onCancelButton: () => onCancel?.(), onButtonDown: onButtonDown, onGamepadDirection: onGamepadDirection, onGamepadFocus: (event) => {
        if (onGamepadFocus) {
            onGamepadFocus(event);
            return;
        }
        scrollFocusedElementIntoView(event?.target);
    }, style: style }, children));
const movePlaylistTrack = callable("move_playlist_track");
const removePlaylistTrack = callable("remove_playlist_track");
const fetchTracks = callable("get_tracks");
const fetchGlobalTrack = callable("get_global_track");
const fetchStoreTrack = callable("get_store_track");
const resolveStoreAppNames = callable("resolve_store_app_names");
const assignTrack = callable("set_track");
const assignGlobalTrack = callable("set_global_track");
const assignStoreTrack = callable("set_store_track");
const deleteTrack = callable("remove_track");
const deleteGlobalTrack = callable("remove_global_track");
const deleteStoreTrack = callable("remove_store_track");
const updateTrackVolume = callable("set_volume");
const updateGlobalVolume = callable("set_global_volume");
const updateStoreVolume = callable("set_store_volume");
const updateTrackStartOffset = callable("set_start_offset");
const updateTrackLoop = callable("set_loop");
const updateGlobalStartOffset = callable("set_global_start_offset");
const updateGlobalLoop = callable("set_global_loop");
const updateStoreStartOffset = callable("set_store_start_offset");
const updateStoreLoop = callable("set_store_loop");
const listDirectory = callable("list_directory");
const loadTrackAudio = callable("load_track_audio");
const searchYouTube = callable("search_youtube");
const downloadYouTubeAudio = callable("download_youtube_audio");
const getYouTubePreviewStream = callable("get_youtube_preview_stream");
const getYtDlpStatus = callable("get_yt_dlp_status");
const updateYtDlp = callable("update_yt_dlp");
const setYouTubeFirefoxCookies = callable("set_youtube_firefox_cookies");
callable("play_track_backend");
callable("stop_backend_playback");
const logClientEvent = callable("log_client_event");
const getSteamLibraryGames = callable("get_steam_library_games");
const TRACKS_UPDATED_EVENT = "themedeck:tracks-updated";
const AUDIO_EXTENSIONS = ["mp3", "aac", "flac", "ogg", "wav", "m4a"];
const AUTO_PLAY_STORAGE_KEY = "themedeck:autoPlay";
const AUTO_PLAY_EVENT = "themedeck:auto-play-changed";
const GLOBAL_AMBIENT_ENABLED_STORAGE_KEY = "themedeck:globalAmbientEnabled";
const GLOBAL_AMBIENT_ENABLED_EVENT = "themedeck:global-ambient-enabled-changed";
const STORE_TRACK_ENABLED_STORAGE_KEY = "themedeck:storeTrackEnabled";
const STORE_TRACK_ENABLED_EVENT = "themedeck:store-track-enabled-changed";
const AMBIENT_DISABLE_STORE_STORAGE_KEY = "themedeck:ambientDisableStore";
const AMBIENT_DISABLE_STORE_EVENT = "themedeck:ambient-disable-store-changed";
const AMBIENT_INTERRUPTION_MODE_STORAGE_KEY = "themedeck:ambientInterruptionMode";
const AMBIENT_INTERRUPTION_MODE_EVENT = "themedeck:ambient-interruption-mode-changed";
const LAUNCH_STOP_MODE_STORAGE_KEY = "themedeck:launchStopMode";
const LAUNCH_STOP_MODE_EVENT = "themedeck:launch-stop-mode-changed";
const BACKGROUND_MUSIC_STORAGE_KEY = "themedeck:allowBackgroundMusic";
const BACKGROUND_MUSIC_EVENT = "themedeck:background-music-changed";
const NOW_PLAYING_CARD_ENABLED_STORAGE_KEY = "themedeck:nowPlayingCardEnabled";
const NOW_PLAYING_CARD_ENABLED_EVENT = "themedeck:now-playing-card-enabled-changed";
const NOW_PLAYING_CARD_ANCHOR_STORAGE_KEY = "themedeck:nowPlayingCardAnchor";
const NOW_PLAYING_CARD_ANCHOR_EVENT = "themedeck:now-playing-card-anchor-changed";
const NOW_PLAYING_CARD_OFFSET_X_STORAGE_KEY = "themedeck:nowPlayingCardOffsetX";
const NOW_PLAYING_CARD_OFFSET_X_EVENT = "themedeck:now-playing-card-offsetx-changed";
const NOW_PLAYING_CARD_OFFSET_Y_STORAGE_KEY = "themedeck:nowPlayingCardOffsetY";
const NOW_PLAYING_CARD_OFFSET_Y_EVENT = "themedeck:now-playing-card-offsety-changed";
const NOW_PLAYING_CARD_WIDTH_STORAGE_KEY = "themedeck:nowPlayingCardWidth";
const NOW_PLAYING_CARD_WIDTH_EVENT = "themedeck:now-playing-card-width-changed";
const MASTER_VOLUME_STORAGE_KEY = "themedeck:masterVolume";
const MASTER_VOLUME_EVENT = "themedeck:master-volume-changed";
const GLOBAL_AMBIENT_APP_ID = -1;
const STORE_TRACK_APP_ID = -2;
const UI_MODE_GAMEPAD = 4;
const UI_MODE_DESKTOP = 7;
const UI_MODE_POLL_MS = 2000;
const UI_MODE_CACHE_MS = 1000;
const RUNNING_APP_POLL_MS = 1250;
const LAUNCH_FINISH_FALLBACK_MS = 6000;
const SP_TAB_CANDIDATES = [
    "SP",
    "sp",
    "SharedJSContext",
    "Steam",
    "SteamUI",
    "MainMenu",
    "GamepadUI",
    "Library",
];
const LIBRARY_EXCLUDED_APP_IDS = new Set([
    7, // Steam client
    760, // Steam screenshots/uploader component
    12210, // Steam Linux runtime/tool entries
    12211,
    12212,
    12213,
    12218,
    228980, // Steamworks Common Redistributables
]);
const focusListeners = new Set();
let focusedAppId = null;
let locationInterval = null;
let steamAppRetry = null;
const steamAppSubscriptions = [];
const playbackListeners = new Set();
let playbackState = {
    appId: null,
    reason: "auto",
    status: "stopped",
};
let sharedAudio = null;
let visualizerAudioContext = null;
let visualizerAnalyser = null;
let visualizerSourceNode = null;
let visualizerSourceAudio = null;
let visualizerStreamSourceNode = null;
let visualizerOutputGain = null;
let visualizerDataArray = null;
let visualizerCapture = null;
let visualizerRetryAfterMs = 0;
let visualizerBoundSrc = null;
const audioCache = new Map();
let latestTracksForAutoPlay = {};
let latestGlobalTrackForAutoPlay = null;
let latestStoreTrackForAutoPlay = null;
let activeDetailRouteAppId = null;
let activeDetailBridgeCount = 0;
let contextMenuActiveAppId = null;
let autoPlaybackTick = null;
let autoPlaybackStarted = false;
let stopAutoPlaybackSubscription = null;
let autoPlaybackTrackRefreshInFlight = false;
let autoPlaybackRouteInterval = null;
let autoPlaybackStoreProbeInFlight = false;
let storeContextActive = false;
let systemSuspending = false;
let systemLifecycleGeneration = 0;
const systemLifecycleSubscriptions = [];
const systemResumeRecoveryTimeouts = new Set();
let playInvocationCounter = 0;
let playInFlightSignature = null;
let desktopModeActive = false;
let desktopModeLastCheck = 0;
let desktopModeRefreshInFlight = null;
let uiModePollInterval = null;
let stopUIModeSubscription = null;
let runningGameAppId = null;
let launchActivityAppId = null;
let lastGameDetailContextSeenAtMs = 0;
let runningAppPollInterval = null;
let runningAppRetry = null;
let runningAppRefreshInFlight = false;
const runningAppSubscriptions = [];
const launchingAppFirstSeenAtMs = new Map();
let launchStopModeRuntime = "launch_start";
let backgroundLaunchHold = null;
let runningStateInitialized = false;
let menuContextPoll = null;
const menuContextSubscriptions = [];
let lastMenuContextSignature = "";
let globalAmbientResumeSnapshot = null;
let ambientInterruptionModeRuntime = "stop";
let masterVolumeRuntime = 1;
let stopPlaybackFadeInterval = null;
let stopPlaybackToken = 0;
function toErrorMessage(error) {
    return error instanceof Error ? error.message : String(error);
}
function logClient(level, message, payload) {
    void logClientEvent(level, message, payload).catch(() => {
        // no-op
    });
}
const readPreference = (key, fallback = true) => {
    try {
        const raw = window.localStorage?.getItem(key);
        if (raw === null) {
            return fallback;
        }
        return raw === "true";
    }
    catch (error) {
        console.error("[ThemeDeck] unable to read preference", { key, error });
        return fallback;
    }
};
const persistPreference = (key, event, value) => {
    try {
        window.localStorage?.setItem(key, value ? "true" : "false");
    }
    catch (error) {
        console.error("[ThemeDeck] unable to store preference", { key, error });
    }
    window.dispatchEvent(new CustomEvent(event, { detail: value }));
};
const readBackgroundMusicSetting = () => readPreference(BACKGROUND_MUSIC_STORAGE_KEY, false);
const persistBackgroundMusicSetting = (value) => persistPreference(BACKGROUND_MUSIC_STORAGE_KEY, BACKGROUND_MUSIC_EVENT, value);
// A mounted library route can remain behind a game. Require Steam's full main
// window AND its foreground app ID; the quick-access/Steam overlay is not enough.
const readMainMenuContext = () => {
    try {
        const steamUI = window.SteamUIStore;
        const main = steamUI?.GetWindowForRunningAppNavigation?.();
        const path = main?.LocationPathName;
        return {
            visible: steamUI?.MainWindowVisible?.Value === true &&
                main?.IsMainGamepadUIWindow?.() === true &&
                typeof path === "string" && !path.startsWith("/apprunning") &&
                main?.MenuStore?.IsAnySideMenuVisible?.() === false,
            focusedAppId: Number(window.FocusedAppWindowStore?.GetFocusedAppID?.()),
            path: typeof path === "string" ? path : "",
        };
    }
    catch {
        return { visible: false, focusedAppId: NaN, path: "" };
    }
};
const isBackgroundMenuPlaybackAllowed = () => {
    if (!readBackgroundMusicSetting())
        return false;
    const context = readMainMenuContext();
    return runningGameAppId !== null &&
        (launchActivityAppId === null || launchActivityAppId === runningGameAppId) &&
        context.visible && context.focusedAppId === 769 && !backgroundLaunchHold;
};
const shouldBlockRunningPlayback = () => runningGameAppId !== null && !isBackgroundMenuPlaybackAllowed();
const readAutoPlaySetting = () => readPreference(AUTO_PLAY_STORAGE_KEY, true);
const persistAutoPlaySetting = (value) => persistPreference(AUTO_PLAY_STORAGE_KEY, AUTO_PLAY_EVENT, value);
const readGlobalAmbientEnabledSetting = () => readPreference(GLOBAL_AMBIENT_ENABLED_STORAGE_KEY, false);
const persistGlobalAmbientEnabledSetting = (value) => persistPreference(GLOBAL_AMBIENT_ENABLED_STORAGE_KEY, GLOBAL_AMBIENT_ENABLED_EVENT, value);
const readStoreTrackEnabledSetting = () => readPreference(STORE_TRACK_ENABLED_STORAGE_KEY, true);
const persistStoreTrackEnabledSetting = (value) => persistPreference(STORE_TRACK_ENABLED_STORAGE_KEY, STORE_TRACK_ENABLED_EVENT, value);
const readAmbientDisableStoreSetting = () => readPreference(AMBIENT_DISABLE_STORE_STORAGE_KEY, true);
const persistAmbientDisableStoreSetting = (value) => persistPreference(AMBIENT_DISABLE_STORE_STORAGE_KEY, AMBIENT_DISABLE_STORE_EVENT, value);
const parseAmbientInterruptionMode = (value) => {
    if (value === "mute" || value === "pause" || value === "stop") {
        return value;
    }
    return "stop";
};
const parseLaunchStopMode = (value) => {
    if (value === "game_started" || value === "launch_start") {
        return value;
    }
    return "launch_start";
};
const readLaunchStopModeSetting = () => {
    try {
        const raw = window.localStorage?.getItem(LAUNCH_STOP_MODE_STORAGE_KEY);
        const parsed = parseLaunchStopMode(raw);
        launchStopModeRuntime = parsed;
        return parsed;
    }
    catch (error) {
        console.error("[ThemeDeck] unable to read launch stop mode", error);
        return launchStopModeRuntime;
    }
};
const persistLaunchStopModeSetting = (value) => {
    const normalized = parseLaunchStopMode(value);
    launchStopModeRuntime = normalized;
    try {
        window.localStorage?.setItem(LAUNCH_STOP_MODE_STORAGE_KEY, normalized);
    }
    catch (error) {
        console.error("[ThemeDeck] unable to store launch stop mode", error);
    }
    window.dispatchEvent(new CustomEvent(LAUNCH_STOP_MODE_EVENT, {
        detail: normalized,
    }));
};
const getLaunchStopModeRuntime = () => launchStopModeRuntime;
const readAmbientInterruptionModeSetting = () => {
    try {
        const raw = window.localStorage?.getItem(AMBIENT_INTERRUPTION_MODE_STORAGE_KEY);
        const parsed = parseAmbientInterruptionMode(raw);
        ambientInterruptionModeRuntime = parsed;
        return parsed;
    }
    catch (error) {
        console.error("[ThemeDeck] unable to read ambient interruption mode", error);
        return ambientInterruptionModeRuntime;
    }
};
const persistAmbientInterruptionModeSetting = (value) => {
    const normalized = parseAmbientInterruptionMode(value);
    ambientInterruptionModeRuntime = normalized;
    try {
        window.localStorage?.setItem(AMBIENT_INTERRUPTION_MODE_STORAGE_KEY, normalized);
    }
    catch (error) {
        console.error("[ThemeDeck] unable to store ambient interruption mode", error);
    }
    window.dispatchEvent(new CustomEvent(AMBIENT_INTERRUPTION_MODE_EVENT, {
        detail: normalized,
    }));
};
const getAmbientInterruptionModeRuntime = () => ambientInterruptionModeRuntime;
const parseNowPlayingCardAnchor = (value) => {
    if (value === "top_left" ||
        value === "top_right" ||
        value === "bottom_left" ||
        value === "bottom_right") {
        return value;
    }
    return "bottom_right";
};
const readNumericPreference = (key, fallback) => {
    try {
        const raw = window.localStorage?.getItem(key);
        if (raw === null) {
            return fallback;
        }
        const parsed = Number.parseFloat(raw);
        return Number.isFinite(parsed) ? parsed : fallback;
    }
    catch (error) {
        console.error("[ThemeDeck] unable to read numeric preference", { key, error });
        return fallback;
    }
};
const persistNumericPreference = (key, event, value) => {
    try {
        window.localStorage?.setItem(key, String(value));
    }
    catch (error) {
        console.error("[ThemeDeck] unable to store numeric preference", { key, error });
    }
    window.dispatchEvent(new CustomEvent(event, { detail: value }));
};
const readNowPlayingCardEnabledSetting = () => readPreference(NOW_PLAYING_CARD_ENABLED_STORAGE_KEY, true);
const persistNowPlayingCardEnabledSetting = (value) => persistPreference(NOW_PLAYING_CARD_ENABLED_STORAGE_KEY, NOW_PLAYING_CARD_ENABLED_EVENT, value);
const readNowPlayingCardAnchorSetting = () => {
    try {
        const raw = window.localStorage?.getItem(NOW_PLAYING_CARD_ANCHOR_STORAGE_KEY);
        return parseNowPlayingCardAnchor(raw);
    }
    catch (error) {
        console.error("[ThemeDeck] unable to read now playing anchor", error);
        return "bottom_right";
    }
};
const persistNowPlayingCardAnchorSetting = (value) => {
    const normalized = parseNowPlayingCardAnchor(value);
    try {
        window.localStorage?.setItem(NOW_PLAYING_CARD_ANCHOR_STORAGE_KEY, normalized);
    }
    catch (error) {
        console.error("[ThemeDeck] unable to store now playing anchor", error);
    }
    window.dispatchEvent(new CustomEvent(NOW_PLAYING_CARD_ANCHOR_EVENT, {
        detail: normalized,
    }));
};
const readNowPlayingCardOffsetXSetting = () => clamp(readNumericPreference(NOW_PLAYING_CARD_OFFSET_X_STORAGE_KEY, 0), -300, 300);
const readNowPlayingCardOffsetYSetting = () => clamp(readNumericPreference(NOW_PLAYING_CARD_OFFSET_Y_STORAGE_KEY, 0), -300, 300);
const readNowPlayingCardWidthSetting = () => clamp(readNumericPreference(NOW_PLAYING_CARD_WIDTH_STORAGE_KEY, 340), 220, 620);
const persistNowPlayingCardOffsetXSetting = (value) => persistNumericPreference(NOW_PLAYING_CARD_OFFSET_X_STORAGE_KEY, NOW_PLAYING_CARD_OFFSET_X_EVENT, clamp(value, -300, 300));
const persistNowPlayingCardOffsetYSetting = (value) => persistNumericPreference(NOW_PLAYING_CARD_OFFSET_Y_STORAGE_KEY, NOW_PLAYING_CARD_OFFSET_Y_EVENT, clamp(value, -300, 300));
const persistNowPlayingCardWidthSetting = (value) => persistNumericPreference(NOW_PLAYING_CARD_WIDTH_STORAGE_KEY, NOW_PLAYING_CARD_WIDTH_EVENT, clamp(value, 220, 620));
const readMasterVolumeSetting = () => {
    const normalized = clamp(readNumericPreference(MASTER_VOLUME_STORAGE_KEY, 100), 1, 100);
    masterVolumeRuntime = normalized / 100;
    return normalized;
};
const persistMasterVolumeSetting = (value) => {
    const normalized = Math.round(clamp(value, 1, 100));
    masterVolumeRuntime = normalized / 100;
    persistNumericPreference(MASTER_VOLUME_STORAGE_KEY, MASTER_VOLUME_EVENT, normalized);
};
const getEffectiveTrackVolume = (trackVolume) => {
    if (masterVolumeRuntime < 1) {
        return masterVolumeRuntime;
    }
    return clamp(trackVolume ?? 1);
};
const subscribePlayback = (listener) => {
    playbackListeners.add(listener);
    return () => {
        playbackListeners.delete(listener);
    };
};
const notifyPlayback = (next) => {
    playbackState = next;
    playbackListeners.forEach((listener) => {
        try {
            listener(next);
        }
        catch (error) {
            console.error("[ThemeDeck] playback listener failed", error);
        }
    });
};
const ensureAudio = () => {
    const sharedFromWindow = window.__themedeckSharedAudio;
    if (sharedFromWindow && sharedAudio !== sharedFromWindow) {
        sharedAudio = sharedFromWindow;
    }
    if (!sharedAudio) {
        sharedAudio = document.createElement("audio");
        sharedAudio.loop = true;
        sharedAudio.preload = "auto";
        sharedAudio.muted = false;
        sharedAudio.style.position = "fixed";
        sharedAudio.style.left = "-10000px";
        sharedAudio.style.top = "-10000px";
        sharedAudio.style.width = "1px";
        sharedAudio.style.height = "1px";
        sharedAudio.style.opacity = "0";
        sharedAudio.style.pointerEvents = "none";
        sharedAudio.setAttribute("playsinline", "true");
        sharedAudio.setAttribute("webkit-playsinline", "true");
        if (!sharedAudio.isConnected) {
            document.body?.appendChild(sharedAudio);
        }
        const eventNames = [
            "play",
            "playing",
            "seeked",
            "pause",
            "ended",
            "stalled",
            "suspend",
            "waiting",
            "error",
        ];
        eventNames.forEach((eventName) => {
            sharedAudio?.addEventListener(eventName, () => {
                const audio = sharedAudio;
                if (!audio)
                    return;
                if (eventName === "ended" && playbackState.status === "playing") {
                    void movePlaylist(1, true);
                }
                // Chromium can leave captureStream tracks live but silent after a loop,
                // seek or resumed playback. Rebind on media lifecycle events, not silence.
                if ((eventName === "playing" || eventName === "seeked") && visualizerCapture) {
                    resetVisualizerGraph(false);
                    visualizerRetryAfterMs = 0;
                    logClient("debug", "visualizer_playback_rebind", { event: eventName });
                }
                logClient("info", "audio_event", {
                    event: eventName,
                    paused: audio.paused,
                    ended: audio.ended,
                    muted: audio.muted,
                    volume: audio.volume,
                    readyState: audio.readyState,
                    networkState: audio.networkState,
                    currentTime: Number.isFinite(audio.currentTime) ? audio.currentTime : null,
                    src: audio.currentSrc || audio.src,
                });
            });
        });
        window.__themedeckSharedAudio = sharedAudio;
    }
    if (!sharedAudio.isConnected) {
        document.body?.appendChild(sharedAudio);
    }
    sharedAudio.muted = false;
    return sharedAudio;
};
const resetVisualizerGraph = (closeContext = false) => {
    try {
        visualizerSourceNode?.disconnect();
    }
    catch {
        // ignore
    }
    try {
        visualizerStreamSourceNode?.disconnect();
    }
    catch {
        // ignore
    }
    try {
        visualizerAnalyser?.disconnect();
    }
    catch {
        // ignore
    }
    try {
        visualizerOutputGain?.disconnect();
    }
    catch {
        // ignore
    }
    if (closeContext && visualizerAudioContext) {
        void visualizerAudioContext.close().catch(() => { });
        visualizerAudioContext = null;
    }
    visualizerAnalyser = null;
    visualizerSourceNode = null;
    visualizerSourceAudio = null;
    visualizerStreamSourceNode = null;
    visualizerOutputGain = null;
    visualizerDataArray = null;
    visualizerCapture?.getTracks().forEach((track) => track.stop());
    visualizerCapture = null;
    visualizerBoundSrc = null;
};
const ensureVisualizerAnalyser = (audio) => {
    if (!audio.src) {
        return null;
    }
    const activeSrc = audio.currentSrc || audio.src;
    if (visualizerBoundSrc && activeSrc && visualizerBoundSrc !== activeSrc) {
        resetVisualizerGraph(false);
    }
    const nowMs = Date.now();
    if (nowMs < visualizerRetryAfterMs) {
        return null;
    }
    try {
        if (!visualizerAudioContext) {
            const AudioContextCtor = window.AudioContext ||
                window.webkitAudioContext;
            if (!AudioContextCtor) {
                return null;
            }
            visualizerAudioContext = new AudioContextCtor();
            logClient("info", "audio_context_created", {
                state: visualizerAudioContext.state,
            });
        }
        const context = visualizerAudioContext;
        if (!context) {
            return null;
        }
        if (context.state === "suspended") {
            void context.resume().catch((error) => {
                logClient("warning", "audio_context_resume_failed", {
                    error: toErrorMessage(error),
                });
            });
        }
        if (context.state === "closed") {
            resetVisualizerGraph(true);
            visualizerAudioContext = null;
            return null;
        }
        // Ended capture tracks indicate a broken tap; silence alone does not.
        if (visualizerCapture && !visualizerCapture.getAudioTracks().some((track) => track.readyState === "live")) {
            resetVisualizerGraph(false);
        }
        if (!visualizerAnalyser) {
            visualizerAnalyser = context.createAnalyser();
            visualizerAnalyser.fftSize = 2048;
            visualizerAnalyser.smoothingTimeConstant = 0;
            visualizerAnalyser.minDecibels = -80;
            visualizerAnalyser.maxDecibels = -20;
        }
        if (!visualizerOutputGain) {
            visualizerOutputGain = context.createGain();
            // Process the capture silently; the original audio element supplies playback.
            visualizerOutputGain.gain.value = 0;
            visualizerAnalyser.connect(visualizerOutputGain);
            visualizerOutputGain.connect(context.destination);
        }
        if (visualizerSourceAudio && visualizerSourceAudio !== audio) {
            try {
                visualizerSourceNode?.disconnect();
            }
            catch {
                // ignore
            }
            try {
                visualizerStreamSourceNode?.disconnect();
            }
            catch {
                // ignore
            }
            visualizerSourceNode = null;
            visualizerStreamSourceNode = null;
            visualizerSourceAudio = null;
        }
        if (!visualizerSourceNode && !visualizerStreamSourceNode) {
            const capture = audio.captureStream?.() ??
                audio.mozCaptureStream?.();
            if (!capture) {
                logClient("warning", "visualizer_capture_unavailable", {
                    src: activeSrc,
                    contextState: context.state,
                });
                return null;
            }
            visualizerCapture = capture;
            visualizerStreamSourceNode = context.createMediaStreamSource(capture);
            visualizerStreamSourceNode.connect(visualizerAnalyser);
            visualizerSourceAudio = audio;
            visualizerBoundSrc = activeSrc;
            logClient("debug", "visualizer_source_bound", {
                mode: "capture-stream",
                src: activeSrc,
                contextState: context.state,
            });
        }
        if (!visualizerDataArray) {
            visualizerDataArray = new Uint8Array(visualizerAnalyser.frequencyBinCount);
        }
        return {
            context,
            analyser: visualizerAnalyser,
            data: visualizerDataArray,
        };
    }
    catch (error) {
        console.error("[ThemeDeck] visualizer init failed", error);
        logClient("warning", "visualizer_init_failed", {
            error: toErrorMessage(error),
        });
        visualizerRetryAfterMs = Date.now() + 1500;
        return null;
    }
};
const revokeCacheEntry = (path) => {
    const cached = audioCache.get(path);
    if (cached) {
        URL.revokeObjectURL(cached.objectUrl);
        audioCache.delete(path);
    }
};
const clearAudioCache = (path) => {
    if (path) {
        revokeCacheEntry(path);
        return;
    }
    for (const entry of audioCache.values()) {
        URL.revokeObjectURL(entry.objectUrl);
    }
    audioCache.clear();
};
const decodePayloadToObjectUrl = (payload) => {
    let base64 = payload.data;
    let mime = payload.mime;
    if (base64.startsWith("data:")) {
        const match = base64.match(/^data:([^;]+);base64,(.+)$/);
        if (match) {
            mime = mime ?? match[1];
            base64 = match[2];
        }
    }
    const binary = window.atob(base64);
    const buffer = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) {
        buffer[index] = binary.charCodeAt(index);
    }
    const blob = new Blob([buffer.buffer], {
        type: mime || "audio/mpeg",
    });
    return URL.createObjectURL(blob);
};
const resolveAudioUrl = async (track) => {
    const cached = audioCache.get(track.path);
    if (cached) {
        return cached.objectUrl;
    }
    const payload = await loadTrackAudio(track.path);
    if (!payload?.data) {
        throw new Error("No audio data returned");
    }
    const objectUrl = decodePayloadToObjectUrl(payload);
    audioCache.set(track.path, {
        objectUrl,
        mtime: payload.mtime ?? 0,
    });
    for (const [path, entry] of audioCache) {
        if (audioCache.size <= 4)
            break;
        if (path !== track.path && entry.objectUrl !== sharedAudio?.currentSrc)
            revokeCacheEntry(path);
    }
    return objectUrl;
};
const clearGlobalAmbientResumeSnapshot = () => {
    globalAmbientResumeSnapshot = null;
};
const captureGlobalAmbientResumeSnapshot = (modeOverride) => {
    const mode = modeOverride ?? getAmbientInterruptionModeRuntime();
    if (mode === "stop") {
        clearGlobalAmbientResumeSnapshot();
        return;
    }
    if (playbackState.appId !== GLOBAL_AMBIENT_APP_ID ||
        playbackState.status !== "playing") {
        return;
    }
    const audio = sharedAudio;
    const globalTrack = latestGlobalTrackForAutoPlay;
    if (!audio || !globalTrack) {
        return;
    }
    let seconds = 0;
    try {
        if (Number.isFinite(audio.currentTime)) {
            seconds = Math.max(0, audio.currentTime);
        }
    }
    catch (_ignored) {
        // no-op
    }
    const durationSeconds = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : null;
    globalAmbientResumeSnapshot = {
        path: currentPlayingTrack?.path ?? globalTrack.path,
        seconds,
        capturedAtMs: Date.now(),
        durationSeconds,
        mode,
    };
};
const getGlobalAmbientResumeTime = (track) => {
    const snapshot = globalAmbientResumeSnapshot;
    if (!snapshot) {
        return undefined;
    }
    const selectedPath = playlistSelections.get(GLOBAL_AMBIENT_APP_ID) ?? track.path;
    if (snapshot.path !== selectedPath) {
        clearGlobalAmbientResumeSnapshot();
        return undefined;
    }
    let nextSeconds = snapshot.seconds;
    if (snapshot.mode === "mute") {
        nextSeconds += Math.max(0, (Date.now() - snapshot.capturedAtMs) / 1000);
    }
    const duration = snapshot.durationSeconds;
    if (duration && Number.isFinite(duration) && duration > 0) {
        nextSeconds %= duration;
    }
    return Math.max(0, nextSeconds);
};
const seekAudioToOffset = async (audio, targetSeconds) => {
    const resolveTargetTime = () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
            return targetSeconds % audio.duration;
        }
        return targetSeconds;
    };
    const tryApply = () => {
        try {
            audio.currentTime = resolveTargetTime();
            return true;
        }
        catch (_ignored) {
            return false;
        }
    };
    if (tryApply()) {
        return true;
    }
    return await new Promise((resolve) => {
        let settled = false;
        let timeoutId = 0;
        const finish = (success) => {
            if (settled) {
                return;
            }
            settled = true;
            if (timeoutId) {
                window.clearTimeout(timeoutId);
            }
            audio.removeEventListener("loadedmetadata", onReady);
            audio.removeEventListener("canplay", onReady);
            audio.removeEventListener("durationchange", onReady);
            audio.removeEventListener("error", onError);
            resolve(success);
        };
        const onReady = () => {
            finish(tryApply());
        };
        const onError = () => {
            finish(false);
        };
        timeoutId = window.setTimeout(() => {
            finish(tryApply());
        }, 1500);
        audio.addEventListener("loadedmetadata", onReady);
        audio.addEventListener("canplay", onReady);
        audio.addEventListener("durationchange", onReady);
        audio.addEventListener("error", onError);
    });
};
const stopPlayback = (fade, reason = "unspecified") => {
    const token = ++stopPlaybackToken;
    if (stopPlaybackFadeInterval) {
        window.clearInterval(stopPlaybackFadeInterval);
        stopPlaybackFadeInterval = null;
    }
    const audio = sharedAudio;
    logClient("info", "stop_playback_invoked", {
        reason,
        fade,
        hasAudio: !!audio,
        playbackAppId: playbackState.appId,
        playbackReason: playbackState.reason,
        playbackStatus: playbackState.status,
        stack: (new Error().stack || "").split("\n").slice(1, 4).join(" | "),
    });
    if (!audio) {
        notifyPlayback({
            appId: null,
            reason: "auto",
            status: "stopped",
        });
        return;
    }
    const finish = () => {
        if (token !== stopPlaybackToken) {
            return;
        }
        if (stopPlaybackFadeInterval) {
            window.clearInterval(stopPlaybackFadeInterval);
            stopPlaybackFadeInterval = null;
        }
        audio.pause();
        audio.currentTime = 0;
        audio.src = "";
        notifyPlayback({
            appId: null,
            reason: "auto",
            status: "stopped",
        });
    };
    if (!fade || audio.paused) {
        finish();
        return;
    }
    const startingVolume = audio.volume;
    let step = 0;
    const steps = 8;
    stopPlaybackFadeInterval = window.setInterval(() => {
        if (token !== stopPlaybackToken) {
            if (stopPlaybackFadeInterval) {
                window.clearInterval(stopPlaybackFadeInterval);
                stopPlaybackFadeInterval = null;
            }
            return;
        }
        step += 1;
        audio.volume = Math.max(0, startingVolume * (1 - step / steps));
        if (step >= steps) {
            if (stopPlaybackFadeInterval) {
                window.clearInterval(stopPlaybackFadeInterval);
                stopPlaybackFadeInterval = null;
            }
            audio.volume = startingVolume;
            finish();
        }
    }, 40);
};
const getPlaySignature = (track, reason) => `${reason}|${track.appId}|${track.path}`;
const isIgnorablePlaybackError = (error) => {
    if (error instanceof DOMException) {
        if (error.name === "AbortError" || error.name === "NotAllowedError") {
            return true;
        }
    }
    const message = String(error?.message ?? error ?? "").toLowerCase();
    return (message.includes("interrupted") ||
        message.includes("abort") ||
        message.includes("notallowederror"));
};
// Do not repeatedly retry an inaccessible file on every autoplay poll.
// Assignment changes or an explicit Play action allow another attempt.
const failedAutoPlaybackPaths = new Set();
const playlistSelections = new Map();
let currentPlayingTrack = null;
let userPausedScope = null;
let playlistTransition = false;
const playlistForScope = (appId) => {
    const root = appId === GLOBAL_AMBIENT_APP_ID ? latestGlobalTrackForAutoPlay
        : appId === STORE_TRACK_APP_ID ? latestStoreTrackForAutoPlay : latestTracksForAutoPlay[appId];
    if (!root)
        return [];
    return [root, ...(root.additionalTracks ?? [])].map(item => ({ ...item, appId,
        volume: root.volume, startOffset: root.startOffset, loop: root.loop, additionalTracks: undefined }));
};
const selectedPlaylistTrack = (track) => {
    const list = playlistForScope(track.appId);
    const selected = list.find(item => item.path === playlistSelections.get(track.appId));
    return selected ? { ...selected, resumeTime: track.resumeTime } : list[0] ? { ...list[0], resumeTime: track.resumeTime } : track;
};
const movePlaylist = async (direction, automatic = false) => {
    if (playlistTransition || playbackState.appId === null)
        return;
    const appId = playbackState.appId;
    const list = playlistForScope(appId);
    if (!list.length)
        return;
    const index = Math.max(0, list.findIndex(item => item.path === currentPlayingTrack?.path));
    if (automatic && index === list.length - 1 && !list[0].loop) {
        userPausedScope = appId;
        notifyPlayback({ ...playbackState, paused: true });
        return;
    }
    const next = list[(index + direction + list.length) % list.length];
    playlistSelections.set(appId, next.path);
    playlistTransition = true;
    try {
        await playTrack(next, playbackState.reason);
    }
    finally {
        playlistTransition = false;
    }
};
const toggleCardPlayback = async () => {
    const audio = sharedAudio;
    if (!audio || playbackState.appId === null)
        return;
    if (!audio.paused) {
        userPausedScope = playbackState.appId;
        audio.pause();
        notifyPlayback({ ...playbackState, paused: true });
    }
    else {
        try {
            userPausedScope = null;
            if (audio.ended)
                audio.currentTime = 0;
            await audio.play();
            notifyPlayback({ ...playbackState, paused: false });
        }
        catch (error) {
            userPausedScope = playbackState.appId;
            toaster.toast({ title: "ThemeDeck", body: getErrorMessage(error, "Unable to resume music") });
        }
    }
};
const playTrack = async (track, reason) => {
    track = selectedPlaylistTrack(track);
    userPausedScope = null;
    if (reason === "auto" && failedAutoPlaybackPaths.has(track.path))
        return;
    if (reason === "manual")
        failedAutoPlaybackPaths.delete(track.path);
    if (systemSuspending) {
        return;
    }
    stopPlaybackToken += 1;
    if (stopPlaybackFadeInterval) {
        window.clearInterval(stopPlaybackFadeInterval);
        stopPlaybackFadeInterval = null;
    }
    const inDesktopMode = await refreshDesktopModeState();
    if (inDesktopMode || systemSuspending) {
        return;
    }
    if (shouldBlockRunningPlayback()) {
        return;
    }
    const signature = getPlaySignature(track, reason);
    if (playInFlightSignature === signature) {
        return;
    }
    const invocationId = ++playInvocationCounter;
    playInFlightSignature = signature;
    const audio = ensureAudio();
    try {
        const nextUrl = await resolveAudioUrl(track);
        if (invocationId !== playInvocationCounter) {
            return;
        }
        if (shouldBlockRunningPlayback()) {
            return;
        }
        const sameTrack = playbackState.appId === track.appId &&
            audio.src === nextUrl &&
            playbackState.status === "playing";
        if (!sameTrack) {
            audio.src = nextUrl;
        }
        const maybeSetSinkId = audio.setSinkId;
        if (typeof maybeSetSinkId === "function") {
            try {
                await maybeSetSinkId.call(audio, "default");
                logClient("debug", "set_sink_id_ok", {
                    sinkId: audio.sinkId,
                });
            }
            catch (error) {
                logClient("warning", "set_sink_id_failed", {
                    error: toErrorMessage(error),
                });
            }
        }
        audio.loop = playlistForScope(track.appId).length <= 1 && track.loop !== false;
        audio.muted = false;
        audio.volume = getEffectiveTrackVolume(track.volume);
        const configuredOffset = clamp(track.startOffset ?? 0, 0, 30);
        const offset = typeof track.resumeTime === "number" && Number.isFinite(track.resumeTime)
            ? Math.max(0, track.resumeTime)
            : configuredOffset;
        let seekApplied = true;
        if (offset > 0) {
            seekApplied = await seekAudioToOffset(audio, offset);
        }
        else if (!sameTrack) {
            try {
                audio.currentTime = 0;
            }
            catch (_ignored) {
                // no-op
            }
        }
        if (shouldBlockRunningPlayback()) {
            return;
        }
        logClient("info", "play_attempt", {
            appId: track.appId,
            reason,
            sameTrack,
            volume: audio.volume,
            muted: audio.muted,
            readyState: audio.readyState,
            networkState: audio.networkState,
            contextState: visualizerAudioContext?.state ?? null,
            src: nextUrl,
        });
        await audio.play();
        if (offset > 0 && !seekApplied) {
            await seekAudioToOffset(audio, offset);
        }
        if (invocationId !== playInvocationCounter) {
            return;
        }
        if (reason === "auto" &&
            track.appId === GLOBAL_AMBIENT_APP_ID &&
            typeof track.resumeTime === "number") {
            clearGlobalAmbientResumeSnapshot();
        }
        console.info("[ThemeDeck] playback started", {
            appId: track.appId,
            reason,
            volume: audio.volume,
            muted: audio.muted,
            paused: audio.paused,
            currentTime: Number.isFinite(audio.currentTime) ? audio.currentTime : null,
            src: audio.currentSrc || audio.src,
            desktopModeActive,
            runningGameAppId,
        });
        logClient("info", "play_started", {
            appId: track.appId,
            reason,
            volume: audio.volume,
            muted: audio.muted,
            paused: audio.paused,
            readyState: audio.readyState,
            networkState: audio.networkState,
            contextState: visualizerAudioContext?.state ?? null,
            currentTime: Number.isFinite(audio.currentTime) ? audio.currentTime : null,
            src: audio.currentSrc || audio.src,
        });
        const emitProbe = (tag) => {
            if (audio !== sharedAudio) {
                return;
            }
            logClient("info", tag, {
                appId: track.appId,
                paused: audio.paused,
                ended: audio.ended,
                muted: audio.muted,
                volume: audio.volume,
                readyState: audio.readyState,
                networkState: audio.networkState,
                contextState: visualizerAudioContext?.state ?? null,
                currentTime: Number.isFinite(audio.currentTime) ? audio.currentTime : null,
            });
        };
        window.setTimeout(() => emitProbe("play_probe_1200ms"), 1200);
        window.setTimeout(() => emitProbe("play_probe_8000ms"), 8000);
        window.setTimeout(() => emitProbe("play_probe_15000ms"), 15000);
        currentPlayingTrack = track;
        playlistSelections.set(track.appId, track.path);
        notifyPlayback({ appId: track.appId, path: track.path, reason, status: "playing", paused: false });
    }
    catch (error) {
        if (invocationId !== playInvocationCounter) {
            return;
        }
        if (isIgnorablePlaybackError(error)) {
            console.warn("[ThemeDeck] playback interrupted", error);
            logClient("warning", "play_interrupted", {
                appId: track.appId,
                reason,
                error: toErrorMessage(error),
            });
            return;
        }
        console.error("[ThemeDeck] failed to play", error);
        logClient("error", "play_failed", {
            appId: track.appId,
            reason,
            error: toErrorMessage(error),
        });
        const message = error instanceof Error && error.message
            ? error.message
            : "Unknown playback error";
        toaster.toast({
            title: "ThemeDeck",
            body: `Can't play ${track.filename}: ${message}`,
        });
        failedAutoPlaybackPaths.add(track.path);
        stopPlayback(false, "play_failed_exception");
    }
    finally {
        if (invocationId === playInvocationCounter &&
            playInFlightSignature === signature) {
            playInFlightSignature = null;
        }
    }
};
const applyVolumeToActiveTrack = (appId, volume) => {
    if (!sharedAudio) {
        return;
    }
    if (playbackState.appId !== appId ||
        playbackState.status !== "playing") {
        return;
    }
    sharedAudio.volume = getEffectiveTrackVolume(volume);
};
const applyStartOffsetToActiveTrack = (appId, startOffset) => {
    if (!sharedAudio) {
        return;
    }
    if (playbackState.appId !== appId || playbackState.status !== "playing") {
        return;
    }
    try {
        sharedAudio.currentTime = clamp(startOffset, 0, 30);
    }
    catch (_ignored) {
        // no-op
    }
};
const applyLoopToActiveTrack = (appId, loop) => {
    if (!sharedAudio) {
        return;
    }
    if (playbackState.appId !== appId || playbackState.status !== "playing") {
        return;
    }
    sharedAudio.loop = playlistForScope(appId).length <= 1 && loop;
};
const getTrackVolumeForPlaybackState = (state) => {
    if (state.appId === GLOBAL_AMBIENT_APP_ID) {
        return latestGlobalTrackForAutoPlay?.volume;
    }
    if (state.appId === STORE_TRACK_APP_ID) {
        return latestStoreTrackForAutoPlay?.volume;
    }
    if (state.appId && state.appId > 0) {
        return latestTracksForAutoPlay[state.appId]?.volume;
    }
    return undefined;
};
const applyMasterVolumeToActiveTrack = () => {
    if (!sharedAudio || playbackState.status !== "playing") {
        return;
    }
    sharedAudio.volume = getEffectiveTrackVolume(getTrackVolumeForPlaybackState(playbackState));
};
const notifyFocus = (appId) => {
    focusedAppId = appId;
    focusListeners.forEach((listener) => listener(appId));
    scheduleAutoPlaybackFromContext();
};
const setContextMenuActiveAppId = (appId) => {
    const normalized = appId && appId > 0 ? appId : null;
    if (contextMenuActiveAppId === normalized) {
        return;
    }
    contextMenuActiveAppId = normalized;
    scheduleAutoPlaybackFromContext();
};
const getLibraryPath = () => {
    try {
        const focusedWindow = window.SteamUIStore?.GetFocusedWindowInstance?.() ??
            DFL.Router.WindowStore?.GamepadUIMainWindowInstance;
        const browserWindow = focusedWindow?.BrowserWindow ??
            DFL.Router.WindowStore?.GamepadUIMainWindowInstance?.BrowserWindow;
        return browserWindow?.location?.pathname ?? "";
    }
    catch (error) {
        console.error("[ThemeDeck] unable to read library window", error);
        return "";
    }
};
const getDetailRouteCandidates = () => {
    const candidates = new Set();
    const pushLocation = (loc) => {
        if (!loc)
            return;
        const composed = `${loc.pathname || ""}${loc.hash || ""}${loc.search || ""}`
            .trim()
            .toLowerCase();
        if (composed) {
            candidates.add(composed);
        }
        const href = String(loc.href || "").trim().toLowerCase();
        if (href) {
            candidates.add(href);
        }
    };
    try {
        const focusedWindow = window.SteamUIStore?.GetFocusedWindowInstance?.() ??
            DFL.Router.WindowStore?.GamepadUIMainWindowInstance;
        const browserWindow = focusedWindow?.BrowserWindow ??
            DFL.Router.WindowStore?.GamepadUIMainWindowInstance?.BrowserWindow;
        pushLocation(browserWindow?.location ?? null);
    }
    catch {
        // ignore
    }
    pushLocation(window.location);
    try {
        pushLocation(window.top?.location ?? null);
    }
    catch {
        // ignore cross-origin access
    }
    return Array.from(candidates);
};
const readAppIdFromRouteSignals = () => {
    const candidates = getDetailRouteCandidates();
    const genericPatterns = [
        /\/library\/app\/(\d+)/,
        /\/library\/details\/(\d+)/,
        /\/library\/[^\/]+\/app\/(\d+)/,
    ];
    for (const candidate of candidates) {
        for (const pattern of DETAIL_PATTERNS) {
            const match = candidate.match(pattern);
            if (match?.[1]) {
                const parsed = Number.parseInt(match[1], 10);
                if (!Number.isNaN(parsed) && parsed > 0) {
                    return parsed;
                }
            }
        }
        for (const pattern of genericPatterns) {
            const match = candidate.match(pattern);
            if (match?.[1]) {
                const parsed = Number.parseInt(match[1], 10);
                if (!Number.isNaN(parsed) && parsed > 0) {
                    return parsed;
                }
            }
        }
    }
    return null;
};
const readAppIdFromLocation = () => {
    return readAppIdFromRouteSignals();
};
const startLocationWatcher = () => {
    if (locationInterval) {
        return;
    }
    const update = () => {
        const pathname = getLibraryPath();
        if (!pathname) {
            // Steam can briefly report an empty path during focus transitions; do not
            // clear focus state on that transient signal.
            return;
        }
        const appId = readAppIdFromLocation();
        // Only promote a resolved app id. Do not push null from this poller, because
        // transient route states can otherwise interrupt active game playback.
        if (appId && appId !== focusedAppId) {
            notifyFocus(appId);
        }
    };
    update();
    locationInterval = window.setInterval(update, 750);
};
const stopLocationWatcher = () => {
    if (locationInterval) {
        window.clearInterval(locationInterval);
        locationInterval = null;
    }
};
const extractAppId = (...candidates) => {
    for (const candidate of candidates) {
        if (typeof candidate === "number" && !Number.isNaN(candidate) && candidate > 0) {
            return candidate;
        }
        if (typeof candidate === "string") {
            const parsed = Number.parseInt(candidate, 10);
            if (!Number.isNaN(parsed))
                return parsed;
        }
        if (candidate && typeof candidate === "object") {
            const possible = candidate.appid ??
                candidate.app_id ??
                candidate.unAppID ??
                candidate.nAppID ??
                candidate.id;
            if (possible) {
                const parsed = Number.parseInt(possible, 10);
                if (!Number.isNaN(parsed))
                    return parsed;
            }
        }
    }
    return null;
};
const wrapUnsubscribe = (token) => {
    if (!token)
        return null;
    if (typeof token === "function") {
        return token;
    }
    if (typeof token.Unsubscribe === "function") {
        return () => token.Unsubscribe();
    }
    if (typeof token.dispose === "function") {
        return () => token.dispose();
    }
    if (typeof token.unregister === "function") {
        return () => token.unregister();
    }
    if (typeof token.Unregister === "function") {
        return () => token.Unregister();
    }
    return null;
};
const parseUIMode = (value) => {
    if (typeof value === "number" && !Number.isNaN(value)) {
        return value;
    }
    if (typeof value === "string") {
        const normalized = value.trim().toLowerCase();
        if (normalized === "desktop") {
            return UI_MODE_DESKTOP;
        }
        if (normalized === "gamepad") {
            return UI_MODE_GAMEPAD;
        }
        const parsed = Number.parseInt(normalized, 10);
        if (!Number.isNaN(parsed)) {
            return parsed;
        }
        return null;
    }
    if (value && typeof value === "object") {
        const candidate = value.m_eUIMode ??
            value.eUIMode ??
            value.uiMode ??
            value.mode;
        return parseUIMode(candidate);
    }
    return null;
};
const setDesktopModeState = (next) => {
    if (next === desktopModeActive) {
        return;
    }
    desktopModeActive = next;
    if (desktopModeActive && playbackState.status === "playing") {
        stopPlayback(true, "setDesktopModeState");
    }
    scheduleAutoPlaybackFromContext();
};
const readDesktopModeFromWindows = async () => {
    try {
        const ui = window?.SteamClient?.UI;
        const getDesired = ui?.GetDesiredSteamUIWindows;
        if (typeof getDesired !== "function") {
            return null;
        }
        const windows = await getDesired.call(ui);
        if (!Array.isArray(windows) || !windows.length) {
            return null;
        }
        const hasGamepadWindow = windows.some((entry) => {
            const type = Number(entry?.windowType);
            return type === 0 || type === 1;
        });
        const hasDesktopWindow = windows.some((entry) => {
            const type = Number(entry?.windowType);
            return type === 5 || type === 6 || type === 7;
        });
        if (hasGamepadWindow) {
            return false;
        }
        if (hasDesktopWindow) {
            return true;
        }
    }
    catch (error) {
        console.error("[ThemeDeck] ui window probe failed", error);
    }
    return null;
};
const refreshDesktopModeState = async (force = false) => {
    const now = Date.now();
    if (!force && now - desktopModeLastCheck < UI_MODE_CACHE_MS) {
        return desktopModeActive;
    }
    if (desktopModeRefreshInFlight) {
        return desktopModeRefreshInFlight;
    }
    desktopModeRefreshInFlight = (async () => {
        let resolved = null;
        try {
            const ui = window?.SteamClient?.UI;
            const getMode = ui?.GetUIMode;
            if (typeof getMode === "function") {
                const modeValue = await getMode.call(ui);
                const mode = parseUIMode(modeValue);
                if (mode !== null) {
                    resolved = mode === UI_MODE_DESKTOP;
                }
            }
        }
        catch (error) {
            console.error("[ThemeDeck] ui mode probe failed", error);
        }
        if (resolved === null) {
            resolved = await readDesktopModeFromWindows();
        }
        if (resolved !== null) {
            setDesktopModeState(resolved);
        }
        desktopModeLastCheck = Date.now();
        return desktopModeActive;
    })();
    try {
        return await desktopModeRefreshInFlight;
    }
    finally {
        desktopModeRefreshInFlight = null;
    }
};
const startDesktopModeWatcher = () => {
    void refreshDesktopModeState(true);
    if (uiModePollInterval) {
        return;
    }
    const ui = window?.SteamClient?.UI;
    const registerForUIModeChanged = ui?.RegisterForUIModeChanged;
    if (typeof registerForUIModeChanged === "function") {
        try {
            const token = registerForUIModeChanged.call(ui, (modeValue) => {
                const parsed = parseUIMode(modeValue);
                if (parsed !== null) {
                    setDesktopModeState(parsed === UI_MODE_DESKTOP);
                    return;
                }
                void refreshDesktopModeState(true);
            });
            stopUIModeSubscription = wrapUnsubscribe(token);
        }
        catch (error) {
            console.error("[ThemeDeck] ui mode subscription failed", error);
        }
    }
    uiModePollInterval = window.setInterval(() => {
        void refreshDesktopModeState();
    }, UI_MODE_POLL_MS);
};
const stopDesktopModeWatcher = () => {
    stopUIModeSubscription?.();
    stopUIModeSubscription = null;
    if (uiModePollInterval) {
        window.clearInterval(uiModePollInterval);
        uiModePollInterval = null;
    }
};
const startSteamAppWatchers = () => {
    const apps = window?.SteamClient?.Apps;
    if (!apps) {
        if (steamAppRetry)
            return;
        steamAppRetry = window.setInterval(() => {
            if (startSteamAppWatchers()) {
                window.clearInterval(steamAppRetry);
                steamAppRetry = null;
            }
        }, 2000);
        return false;
    }
    const handlers = [
        apps.RegisterForAppDetails?.bind(apps),
        apps.RegisterForAppOverviewChanges?.bind(apps),
    ].filter(Boolean);
    handlers.forEach((registerFn) => {
        try {
            const unsub = registerFn((...args) => {
                const candidate = extractAppId(...args);
                if (candidate) {
                    notifyFocus(candidate);
                }
            });
            const cleaner = wrapUnsubscribe(unsub);
            if (cleaner) {
                steamAppSubscriptions.push(cleaner);
            }
        }
        catch (error) {
            console.error("[ThemeDeck] steam app watcher failed", error);
        }
    });
    return handlers.length > 0;
};
const stopSteamAppWatchers = () => {
    steamAppSubscriptions.splice(0).forEach((clean) => {
        try {
            clean();
        }
        catch (error) {
            console.error("[ThemeDeck] steam app watcher cleanup failed", error);
        }
    });
    if (steamAppRetry) {
        window.clearInterval(steamAppRetry);
        steamAppRetry = null;
    }
};
const isEligibleRunningAppId = (appId) => Number.isFinite(appId) &&
    appId > 0 &&
    !LIBRARY_EXCLUDED_APP_IDS.has(appId);
const getStateText = (candidate) => String(candidate?.state ??
    candidate?.app_state ??
    candidate?.strAppState ??
    candidate?.status ??
    candidate?.m_eAppState ??
    candidate?.eAppState ??
    "")
    .trim()
    .toLowerCase();
const hasStartedMarker = (candidate) => {
    if (!candidate || typeof candidate !== "object") {
        return false;
    }
    const startedFlags = [
        candidate.playing,
        candidate.in_game,
        candidate.inGame,
        candidate.bInGame,
        candidate.BInGame,
        candidate.is_ingame,
        candidate.isInGame,
    ];
    if (startedFlags.some((value) => value === true ||
        value === 1 ||
        value === "1" ||
        String(value).toLowerCase() === "true")) {
        return true;
    }
    const stateText = getStateText(candidate);
    if (!stateText) {
        return false;
    }
    if (stateText.includes("in-game") ||
        stateText.includes("in_game") ||
        stateText.includes("ingame") ||
        stateText.includes("playing") ||
        stateText.includes("active") ||
        stateText === "running") {
        return true;
    }
    return false;
};
const hasLaunchingMarker = (candidate) => {
    if (!candidate || typeof candidate !== "object") {
        return false;
    }
    const launchFlags = [
        candidate.running,
        candidate.is_running,
        candidate.isRunning,
        candidate.bIsRunning,
        candidate.BIsRunning,
    ];
    if (launchFlags.some((value) => value === true ||
        value === 1 ||
        value === "1" ||
        String(value).toLowerCase() === "true")) {
        return true;
    }
    const stateText = getStateText(candidate);
    if (!stateText) {
        return false;
    }
    return (stateText.includes("launch") ||
        stateText.includes("starting") ||
        stateText.includes("prelaunch") ||
        stateText.includes("pre-launch") ||
        stateText.includes("queued") ||
        stateText.includes("initializing"));
};
const collectRunningAppStates = (candidate, target, assumeRunning, visited = new Set()) => {
    if (candidate == null) {
        return;
    }
    if (typeof candidate === "number" || typeof candidate === "bigint") {
        const appId = Number(candidate);
        if (assumeRunning && isEligibleRunningAppId(appId)) {
            target.launching.add(appId);
        }
        return;
    }
    if (typeof candidate === "string") {
        const parsed = Number.parseInt(candidate, 10);
        if (assumeRunning && !Number.isNaN(parsed) && isEligibleRunningAppId(parsed)) {
            target.launching.add(parsed);
        }
        return;
    }
    if (typeof candidate !== "object") {
        return;
    }
    if (visited.has(candidate)) {
        return;
    }
    visited.add(candidate);
    if (Array.isArray(candidate)) {
        candidate.forEach((entry) => collectRunningAppStates(entry, target, assumeRunning, visited));
        return;
    }
    if (candidate instanceof Set) {
        candidate.forEach((entry) => collectRunningAppStates(entry, target, assumeRunning, visited));
        return;
    }
    if (candidate instanceof Map) {
        candidate.forEach((value, key) => {
            collectRunningAppStates(value, target, assumeRunning, visited);
            if (assumeRunning) {
                collectRunningAppStates(key, target, true, visited);
            }
        });
        return;
    }
    const appId = extractAppId(candidate);
    const started = hasStartedMarker(candidate);
    const launching = hasLaunchingMarker(candidate);
    if (appId && (assumeRunning || started || launching)) {
        if (isEligibleRunningAppId(appId)) {
            if (started) {
                target.started.add(appId);
            }
            else {
                target.launching.add(appId);
            }
        }
    }
    [
        "runningApps",
        "running_apps",
        "apps",
        "sessions",
        "games",
        "rgRunningApps",
        "rgApps",
        "rgGames",
        "map_running",
    ].forEach((key) => {
        if (key in candidate) {
            collectRunningAppStates(candidate[key], target, assumeRunning, visited);
        }
    });
};
const readRunningGameAppId = async () => {
    const snapshot = {
        started: new Set(),
        launching: new Set(),
    };
    const steamApps = window?.SteamClient?.Apps;
    const appStore = window?.appStore;
    const methodSources = [
        { owner: steamApps, method: "GetRunningApps", assumeRunning: true },
        { owner: steamApps, method: "GetRunningAppList", assumeRunning: true },
        { owner: steamApps, method: "GetAppsRunning", assumeRunning: true },
        { owner: steamApps, method: "GetCurrentlyRunningApp", assumeRunning: true },
        { owner: appStore, method: "GetRunningApps", assumeRunning: true },
        { owner: appStore, method: "GetCurrentlyRunningApp", assumeRunning: true },
    ];
    for (const source of methodSources) {
        const fn = source.owner?.[source.method];
        if (typeof fn !== "function") {
            continue;
        }
        try {
            const result = await Promise.resolve(fn.call(source.owner));
            collectRunningAppStates(result, snapshot, source.assumeRunning);
        }
        catch (_ignored) {
            // no-op
        }
    }
    [
        steamApps?.m_mapRunningApps,
        steamApps?.m_runningApps,
        steamApps?.runningApps,
        appStore?.m_mapRunningApps,
        appStore?.m_runningApps,
        appStore?.runningApps,
        DFL.Router?.WindowStore?.m_mapRunningApps,
        DFL.Router?.WindowStore?.m_runningApps,
        DFL.Router?.WindowStore?.runningApps,
        window.SteamUIStore?.RunningApps,
        window.SteamUIStore?.MainRunningApp,
        DFL.Router?.MainRunningApp,
        DFL.Router?.RunningApp,
    ].forEach((value) => collectRunningAppStates(value, snapshot, true));
    const mode = getLaunchStopModeRuntime();
    if (mode === "game_started") {
        const startedOnlyMethods = [
            { owner: steamApps, method: "GetCurrentGameID" },
            { owner: steamApps, method: "GetRunningGameID" },
            { owner: appStore, method: "GetCurrentGameID" },
            { owner: appStore, method: "GetRunningGameID" },
        ];
        for (const source of startedOnlyMethods) {
            const fn = source.owner?.[source.method];
            if (typeof fn !== "function") {
                continue;
            }
            try {
                const directAppId = extractAppId(await Promise.resolve(fn.call(source.owner)));
                if (directAppId && isEligibleRunningAppId(directAppId)) {
                    snapshot.started.add(directAppId);
                }
            }
            catch (_ignored) {
                // no-op
            }
        }
    }
    const now = Date.now();
    for (const appId of Array.from(launchingAppFirstSeenAtMs.keys())) {
        if (!snapshot.launching.has(appId)) {
            launchingAppFirstSeenAtMs.delete(appId);
        }
    }
    for (const appId of snapshot.launching.values()) {
        if (!launchingAppFirstSeenAtMs.has(appId)) {
            launchingAppFirstSeenAtMs.set(appId, now);
        }
    }
    const ids = new Set(snapshot.started);
    if (mode !== "game_started") {
        for (const appId of snapshot.launching.values()) {
            ids.add(appId);
        }
    }
    else {
        for (const appId of snapshot.launching.values()) {
            const firstSeen = launchingAppFirstSeenAtMs.get(appId) ?? now;
            if (now - firstSeen >= LAUNCH_FINISH_FALLBACK_MS) {
                ids.add(appId);
            }
        }
    }
    const launchOrRunIds = new Set([
        ...snapshot.started.values(),
        ...snapshot.launching.values(),
    ]);
    const routeAppId = readAppIdFromLocation();
    if (routeAppId && launchOrRunIds.has(routeAppId)) {
        launchActivityAppId = routeAppId;
    }
    else if (focusedAppId && launchOrRunIds.has(focusedAppId)) {
        launchActivityAppId = focusedAppId;
    }
    else {
        launchActivityAppId = Array.from(launchOrRunIds.values()).sort((a, b) => a - b)[0] ?? null;
    }
    const routeCheckAppId = routeAppId;
    if (routeCheckAppId && ids.has(routeCheckAppId)) {
        return routeCheckAppId;
    }
    if (focusedAppId && ids.has(focusedAppId)) {
        return focusedAppId;
    }
    const ordered = Array.from(ids.values()).sort((a, b) => a - b);
    return ordered[0] ?? null;
};
const setRunningGameAppId = (next) => {
    const normalized = next && isEligibleRunningAppId(next) ? next : null;
    if (runningGameAppId === normalized) {
        runningStateInitialized = true;
        return;
    }
    if (normalized !== null && runningStateInitialized) {
        backgroundLaunchHold = { appId: normalized, path: readMainMenuContext().path };
    }
    else if (normalized === null) {
        backgroundLaunchHold = null;
    }
    runningStateInitialized = true;
    runningGameAppId = normalized;
    refreshMainMenuContext();
    if (shouldBlockRunningPlayback() && playbackState.status === "playing") {
        if (playbackState.appId === GLOBAL_AMBIENT_APP_ID) {
            captureGlobalAmbientResumeSnapshot();
        }
        stopPlayback(true, "setRunningGameAppId");
    }
    scheduleAutoPlaybackFromContext();
};
const refreshRunningGameState = async () => {
    if (runningAppRefreshInFlight) {
        return;
    }
    runningAppRefreshInFlight = true;
    try {
        const next = await readRunningGameAppId();
        setRunningGameAppId(next);
    }
    catch (error) {
        console.error("[ThemeDeck] running game probe failed", error);
    }
    finally {
        runningAppRefreshInFlight = false;
    }
};
const startRunningGameWatcher = () => {
    if (runningAppPollInterval) {
        return;
    }
    const apps = window?.SteamClient?.Apps;
    if (!apps) {
        if (!runningAppRetry) {
            runningAppRetry = window.setInterval(() => {
                const retryApps = window?.SteamClient?.Apps;
                if (!retryApps) {
                    return;
                }
                window.clearInterval(runningAppRetry);
                runningAppRetry = null;
                startRunningGameWatcher();
            }, 2000);
        }
        return;
    }
    const registerMethods = [
        "RegisterForRunningAppsChanged",
        "RegisterForRunningAppChanges",
        "RegisterForAppRunningStateChanged",
        "RegisterForAppRunningStateChange",
        "RegisterForGameActionStart",
        "RegisterForGameActionEnd",
        "RegisterForGameLaunched",
        "RegisterForGameExited",
        "RegisterForAppDetails",
        "RegisterForAppOverviewChanges",
    ];
    registerMethods.forEach((method) => {
        const register = apps?.[method];
        if (typeof register !== "function") {
            return;
        }
        try {
            const token = register.call(apps, () => {
                void refreshRunningGameState();
            });
            const clean = wrapUnsubscribe(token);
            if (clean) {
                runningAppSubscriptions.push(clean);
            }
        }
        catch (error) {
            console.error("[ThemeDeck] running watcher failed", { method, error });
        }
    });
    runningAppPollInterval = window.setInterval(() => {
        void refreshRunningGameState();
    }, RUNNING_APP_POLL_MS);
    void refreshRunningGameState();
};
const stopRunningGameWatcher = () => {
    runningAppSubscriptions.splice(0).forEach((clean) => {
        try {
            clean();
        }
        catch (error) {
            console.error("[ThemeDeck] running watcher cleanup failed", error);
        }
    });
    if (runningAppPollInterval) {
        window.clearInterval(runningAppPollInterval);
        runningAppPollInterval = null;
    }
    if (runningAppRetry) {
        window.clearInterval(runningAppRetry);
        runningAppRetry = null;
    }
    runningAppRefreshInFlight = false;
    runningGameAppId = null;
    runningStateInitialized = false;
    backgroundLaunchHold = null;
    launchActivityAppId = null;
    launchingAppFirstSeenAtMs.clear();
};
const resolveLibraryContextMenu = () => {
    try {
        const moduleWithContextMenu = DFL.findModuleByExport((candidate) => !!candidate?.toString?.().includes("().LibraryContextMenu"), 1);
        if (moduleWithContextMenu && typeof moduleWithContextMenu === "object") {
            const siblingMatch = Object.values(moduleWithContextMenu).find((sibling) => typeof sibling === "function" &&
                !!sibling?.toString?.().includes("navigator:"));
            if (typeof siblingMatch === "function") {
                const component = DFL.fakeRenderComponent(siblingMatch);
                if (component?.type?.prototype) {
                    return component.type;
                }
            }
        }
        // Fallback for older clients or alternative bundles.
        const byChild = DFL.findModuleChild((module) => {
            if (typeof module !== "object")
                return;
            for (const prop in module) {
                const value = module[prop];
                if (value?.toString?.().includes?.("().LibraryContextMenu")) {
                    return Object.values(module).find((sibling) => sibling?.toString?.().includes?.("createElement") &&
                        sibling?.toString?.().includes?.("navigator:"));
                }
            }
            return;
        });
        const fallback = DFL.fakeRenderComponent(byChild);
        return fallback?.type ?? null;
    }
    catch (error) {
        console.error("[ThemeDeck] unable to resolve context menu", error);
        return null;
    }
};
const extractAppIdFromTree = (node) => {
    if (!node) {
        return null;
    }
    const candidate = extractAppId(node?.appid, node?.overview?.appid, node?._owner?.pendingProps?.overview?.appid, node?.props?.overview?.appid);
    if (candidate) {
        return candidate;
    }
    const children = node?.children ?? node?.props?.children;
    if (!children)
        return null;
    if (Array.isArray(children)) {
        for (const child of children) {
            const result = extractAppIdFromTree(child);
            if (result)
                return result;
        }
    }
    else {
        return extractAppIdFromTree(children);
    }
    return null;
};
const coerceMenuChildren = (children) => {
    if (!children)
        return null;
    if (Array.isArray(children))
        return children;
    if (Array.isArray(children?.props?.children))
        return children.props.children;
    if (Array.isArray(children?.children))
        return children.children;
    return null;
};
const collectMenuChildArrays = (root, arrays = [], seen = new WeakSet()) => {
    if (!root)
        return arrays;
    if (Array.isArray(root)) {
        arrays.push(root);
        root.forEach((child) => collectMenuChildArrays(child, arrays, seen));
        return arrays;
    }
    if (typeof root !== "object")
        return arrays;
    if (seen.has(root))
        return arrays;
    seen.add(root);
    collectMenuChildArrays(root.props?.children, arrays, seen);
    collectMenuChildArrays(root.children, arrays, seen);
    return arrays;
};
const pruneThemeDeckMenu = (children) => {
    const list = coerceMenuChildren(children);
    if (!Array.isArray(list))
        return;
    const existing = list.findIndex((entry) => entry?.key === "themedeck-change-music");
    if (existing !== -1) {
        list.splice(existing, 1);
    }
};
const insertThemeDeckMenu = (children, appId) => {
    if (!appId)
        return;
    const list = coerceMenuChildren(children);
    if (!Array.isArray(list))
        return;
    pruneThemeDeckMenu(list);
    const propertiesIdx = list.findIndex((item) => DFL.findInReactTree(item, (node) => typeof node?.onSelected === "function" &&
        node.onSelected.toString().includes("AppProperties")));
    const menuItem = (window.SP_REACT.createElement(DFL.MenuItem, { key: "themedeck-change-music", onSelected: () => {
            const latestAppId = extractAppId(appId) ??
                readAppIdFromLocation() ??
                extractAppId(focusedAppId);
            if (!latestAppId) {
                toaster.toast({
                    title: "ThemeDeck",
                    body: "Couldn't determine current game app id",
                });
                return;
            }
            DFL.Navigation.CloseSideMenus?.();
            DFL.Navigation.Navigate(`/themedeck/${latestAppId}`);
        } }, "Choose Music..."));
    if (propertiesIdx >= 0) {
        list.splice(propertiesIdx, 0, menuItem);
    }
    else {
        list.push(menuItem);
    }
};
const isGameContextMenu = (items) => {
    if (!items?.length)
        return false;
    return !!DFL.findInReactTree(items, (node) => {
        const onSelected = typeof node?.props?.onSelected === "function"
            ? node.props.onSelected
            : typeof node?.onSelected === "function"
                ? node.onSelected
                : null;
        return !!onSelected?.toString?.().includes("launchSource");
    });
};
const isLibraryAppContextMenu = (items) => {
    if (!items?.length)
        return false;
    return !!DFL.findInReactTree(items, (node) => {
        const onSelected = typeof node?.props?.onSelected === "function"
            ? node.props.onSelected
            : typeof node?.onSelected === "function"
                ? node.onSelected
                : null;
        if (!onSelected)
            return false;
        const source = onSelected.toString();
        return (source.includes("launchSource") ||
            source.includes("AppProperties") ||
            source.includes("ShowAppProperties") ||
            source.includes("InstallApp") ||
            source.includes("Download"));
    });
};
const deriveAppIdFromMenuItems = (items, fallback) => {
    if (!items || !items.length) {
        return fallback ?? null;
    }
    const parent = items.find((entry) => entry?._owner?.pendingProps?.overview?.appid);
    const fromOwner = extractAppId(parent?._owner?.pendingProps?.overview?.appid);
    if (fromOwner) {
        return fromOwner;
    }
    const fromOverview = DFL.findInTree(items, (node) => node?.overview?.appid ?? node?.props?.overview?.appid, { walkable: ["props", "children", "_owner", "pendingProps"] });
    const overviewAppId = extractAppId(fromOverview?.overview?.appid, fromOverview?.props?.overview?.appid);
    if (overviewAppId) {
        return overviewAppId;
    }
    const foundAppNode = DFL.findInTree(items, (node) => node?.app?.appid ??
        node?.props?.app?.appid ??
        node?.appid ??
        node?.props?.appid ??
        node?.app_id ??
        node?.props?.app_id, { walkable: ["props", "children", "_owner", "pendingProps"] });
    const fromAppNode = extractAppId(foundAppNode?.app?.appid, foundAppNode?.props?.app?.appid, foundAppNode?.appid, foundAppNode?.props?.appid, foundAppNode?.app_id, foundAppNode?.props?.app_id);
    if (fromAppNode) {
        return fromAppNode;
    }
    return fallback ?? null;
};
const patchMenuItems = (menuItems, fallbackAppId) => {
    const candidates = collectMenuChildArrays(menuItems).filter((entries) => entries.length > 0);
    if (!candidates.length)
        return null;
    const entries = candidates.find((candidate) => isGameContextMenu(candidate)) ??
        candidates.find((candidate) => isLibraryAppContextMenu(candidate)) ??
        (fallbackAppId ? candidates.find((candidate) => candidate.length > 1) : null) ??
        (fallbackAppId ? candidates[0] : null);
    if (!entries) {
        return null;
    }
    const derivedAppId = deriveAppIdFromMenuItems(entries, fallbackAppId);
    if (!derivedAppId)
        return null;
    insertThemeDeckMenu(entries, derivedAppId);
    return derivedAppId;
};
const patchRenderedContextMenu = (node, state) => {
    const menuItems = node?.props?.children?.[0] ?? node?.props?.children ?? node;
    const fallbackAppId = extractAppIdFromTree(node) ??
        state.appId ??
        readAppIdFromLocation() ??
        extractAppId(focusedAppId);
    const patched = patchMenuItems(menuItems, fallbackAppId);
    if (patched) {
        state.appId = patched;
        setContextMenuActiveAppId(patched);
    }
    return patched;
};
const patchContextMenuFocus = () => {
    const MenuComponent = resolveLibraryContextMenu();
    if (!MenuComponent?.prototype) {
        return null;
    }
    const state = { appId: null };
    const patches = {};
    if (typeof MenuComponent.prototype.componentWillUnmount === "function") {
        patches.unmount = DFL.afterPatch(MenuComponent.prototype, "componentWillUnmount", () => {
            setContextMenuActiveAppId(null);
        });
    }
    patches.outer = DFL.afterPatch(MenuComponent.prototype, "render", (_args, component) => {
        let appId = extractAppId(component?._owner?.pendingProps?.overview?.appid) ?? null;
        if (!appId) {
            const fallback = DFL.findInTree(component?.props?.children, (node) => node?.app?.appid, { walkable: ["props", "children"] });
            if (fallback?.app?.appid) {
                appId = extractAppId(fallback.app.appid);
            }
        }
        if (appId) {
            state.appId = appId;
            setContextMenuActiveAppId(appId);
            // Do not broadcast context-menu app focus into playback state.
            // Autoplay should react only to actual game detail routes.
        }
        if (!patches.inner) {
            patches.inner = DFL.afterPatch(component, "type", (_innerArgs, rendered) => {
                const renderedType = rendered?.type;
                if (renderedType?.prototype?.render) {
                    DFL.afterPatch(renderedType.prototype, "render", (_renderArgs, ret2) => {
                        const menuItems = ret2?.props?.children?.[0];
                        if (!Array.isArray(menuItems))
                            return ret2;
                        if (!isGameContextMenu(menuItems))
                            return ret2;
                        try {
                            pruneThemeDeckMenu(menuItems);
                        }
                        catch (_error) {
                            return ret2;
                        }
                        const fallbackAppId = appId ??
                            readAppIdFromLocation() ??
                            extractAppId(focusedAppId);
                        const resolvedAppId = deriveAppIdFromMenuItems(menuItems, fallbackAppId);
                        if (resolvedAppId) {
                            insertThemeDeckMenu(menuItems, resolvedAppId);
                            state.appId = resolvedAppId;
                            setContextMenuActiveAppId(resolvedAppId);
                        }
                        return ret2;
                    });
                }
                else {
                    patchRenderedContextMenu(rendered, state);
                }
                if (renderedType?.prototype?.shouldComponentUpdate) {
                    DFL.afterPatch(renderedType.prototype, "shouldComponentUpdate", ([nextProps], shouldUpdate) => {
                        const menuItems = nextProps?.children;
                        if (!Array.isArray(menuItems))
                            return shouldUpdate;
                        try {
                            pruneThemeDeckMenu(menuItems);
                        }
                        catch (_error) {
                            return shouldUpdate;
                        }
                        if (shouldUpdate === true) {
                            const fallbackAppId = appId ??
                                state.appId ??
                                readAppIdFromLocation() ??
                                extractAppId(focusedAppId);
                            const resolvedAppId = deriveAppIdFromMenuItems(menuItems, fallbackAppId);
                            if (resolvedAppId) {
                                insertThemeDeckMenu(menuItems, resolvedAppId);
                                state.appId = resolvedAppId;
                                setContextMenuActiveAppId(resolvedAppId);
                            }
                        }
                        return shouldUpdate;
                    });
                }
                return rendered;
            });
        }
        else if (appId) {
            const patched = patchMenuItems(component?.props?.children, appId);
            if (patched) {
                state.appId = patched;
                setContextMenuActiveAppId(patched);
            }
        }
        return component;
    });
    return () => {
        patches.outer?.unpatch();
        patches.inner?.unpatch();
        patches.unmount?.unpatch();
        setContextMenuActiveAppId(null);
    };
};
// Hook the game menu where its items are built, following SteamGridDB: the game
// menu class renders an inner menu, and the items only exist one level down.
// findVar comes from the @decky/ui that Decky Loader provides at runtime.
const patchAppMenuClass = () => {
    try {
        const AppMenu = DFL.findVar?.((value) => !!value?.prototype?.AddToNewCollection &&
            !!value?.prototype?.AddToFavorites &&
            !!value?.prototype?.BuildManageSubmenu);
        const found = typeof AppMenu?.prototype?.render === "function";
        logClient("info", "app_menu_class_hook", { found });
        if (!found)
            return null;
        const patches = [];
        let active = true;
        let appId = null; // game of the menu drawn last
        let innerHooked = false;
        const ownerId = (node) => extractAppId(node?._owner?.pendingProps?.overview?.appid);
        const propId = (tree) => extractAppId(DFL.findInTree(tree, (node) => node?.app?.appid, { walkable: ["props", "children"] })?.app?.appid);
        const addItem = (items) => {
            if (!Array.isArray(items))
                return;
            pruneThemeDeckMenu(items);
            // Submenus have no "Properties..." entry and are left alone.
            const isAppMenu = items.some((item) => DFL.findInReactTree(item, (node) => !!node?.onSelected?.toString().includes("AppProperties")));
            if (!active || !isAppMenu)
                return;
            // The items can be newer than appId when Steam reuses a menu for another game.
            const newer = items.find((item) => ownerId(item) && ownerId(item) !== appId);
            const id = newer ? ownerId(newer) : propId(items) ?? appId;
            if (id)
                insertThemeDeckMenu(items, id);
        };
        const hookInner = (proto) => {
            if (!active || innerHooked || typeof proto?.render !== "function")
                return;
            innerHooked = true;
            patches.push(DFL.afterPatch(proto, "render", (_args, rendered) => {
                try {
                    addItem(rendered?.props?.children?.[0]);
                }
                catch (error) {
                    console.error("[ThemeDeck] app menu insert failed", error);
                }
                return rendered;
            }));
            // Steam can refresh the game's data while the menu is open.
            if (typeof proto.shouldComponentUpdate === "function") {
                patches.push(DFL.afterPatch(proto, "shouldComponentUpdate", ([next], shouldUpdate) => {
                    try {
                        if (shouldUpdate === true)
                            addItem(next?.children);
                    }
                    catch (error) {
                        console.error("[ThemeDeck] app menu update failed", error);
                    }
                    return shouldUpdate;
                }));
            }
        };
        patches.push(DFL.afterPatch(AppMenu.prototype, "render", function (_args, component) {
            try {
                appId =
                    ownerId(component) ??
                        propId(component?.props?.children) ??
                        extractAppId(this?.props?.overview?.appid);
                if (!innerHooked && typeof component?.type === "function") {
                    DFL.afterPatch(component, "type", (_inner, rendered) => {
                        hookInner(rendered?.type?.prototype);
                        return rendered;
                    });
                }
                else {
                    addItem(component?.props?.children);
                }
            }
            catch (error) {
                console.error("[ThemeDeck] app menu patch failed", error);
            }
            return component;
        }));
        return () => {
            active = false;
            patches.reverse().forEach((patch) => patch.unpatch());
        };
    }
    catch (error) {
        console.error("[ThemeDeck] app menu class patch failed", error);
        return null;
    }
};
// Steam's newer client bundles no longer expose the LibraryContextMenu marker.
// Intercept menu creation and wrap only the app menu identified by its behavior.
const patchAppMenuCreation = () => {
    const patches = [];
    const wrapped = new WeakMap();
    let active = true;
    try {
        const module = DFL.findModuleByExport((candidate) => typeof candidate?.prototype?.CreateContextMenuInstance === "function" &&
            typeof candidate?.prototype?.GetVisibleMenus === "function");
        const Manager = module && Object.values(module).find((candidate) => typeof candidate?.prototype?.CreateContextMenuInstance === "function" &&
            typeof candidate?.prototype?.GetVisibleMenus === "function");
        if (!Manager)
            return null;
        patches.push(DFL.beforePatch(Manager.prototype, "CreateContextMenuInstance", (args) => {
            const element = args[0];
            if (!element?.props?.overview?.appid || typeof element.type !== "function")
                return;
            DFL.afterPatch(element, "type", (_args, rendered) => {
                const Original = rendered?.type;
                if (!active || typeof Original?.prototype?.GetTargetApps !== "function" ||
                    typeof Original?.prototype?.BuildManageSubmenu !== "function")
                    return rendered;
                let Wrapped = wrapped.get(Original);
                if (!Wrapped) {
                    Wrapped = class extends Original {
                        constructor(...args) {
                            super(...args);
                            // Resolve Steam's lazily bound render before patching the instance.
                            DFL.afterPatch(this, "render", (_args, result) => {
                                if (active)
                                    patchMenuItems(result, extractAppId(this.props?.overview?.appid));
                                return result;
                            });
                        }
                    };
                    wrapped.set(Original, Wrapped);
                }
                return { ...rendered, type: Wrapped };
            });
        }));
    }
    catch (error) {
        console.error("[ThemeDeck] app menu creation patch failed", error);
    }
    return () => { active = false; patches.reverse().forEach(patch => patch.unpatch()); };
};
const patchShowContextMenu = () => {
    try {
        const [module, _menuFn, exportName] = DFL.findModuleDetailsByExport((candidate) => {
            const source = candidate?.toString?.();
            return (typeof source === "string" &&
                source.includes("GetContextMenuManagerFromWindow(") &&
                source.includes(".CreateContextMenuInstance("));
        }, 1);
        if (!module || !exportName || typeof module[exportName] !== "function") {
            return null;
        }
        const patch = DFL.beforePatch(module, exportName, (args) => {
            const children = args?.[0];
            const fallbackAppId = readAppIdFromLocation() ??
                extractAppId(contextMenuActiveAppId) ??
                extractAppId(focusedAppId);
            const patchedAppId = patchMenuItems(children, fallbackAppId ?? null);
            if (patchedAppId) {
                setContextMenuActiveAppId(patchedAppId);
            }
        });
        return () => {
            patch?.unpatch();
        };
    }
    catch (error) {
        console.error("[ThemeDeck] failed to patch showContextMenu", error);
        return null;
    }
};
const injectBridgeIntoRoute = (routePattern) => routerHook.addPatch(routePattern, (tree) => {
    const routeProps = DFL.findInReactTree(tree, (node) => node?.renderFunc);
    if (!routeProps) {
        return tree;
    }
    const handler = DFL.createReactTreePatcher([
        (input) => DFL.findInReactTree(input, (x) => x?.props?.children?.props?.overview)?.props?.children,
    ], (_, ret) => {
        const container = DFL.findInReactTree(ret, (x) => Array.isArray(x?.props?.children) &&
            typeof x?.props?.className === "string" &&
            x.props.className.includes(DFL.appDetailsClasses.InnerContainer));
        if (!container ||
            !Array.isArray(container.props.children) ||
            container.props.children.some((child) => child?.key === "themedeck-bridge")) {
            return ret;
        }
        container.props.children = [
            ...container.props.children,
            window.SP_REACT.createElement(GameFocusBridge, { key: "themedeck-bridge" }),
        ];
        return ret;
    });
    DFL.afterPatch(routeProps, "renderFunc", handler);
    return tree;
});
const GameFocusBridge = () => {
    const params = DFL.useParams();
    const parsed = params?.appid ? Number.parseInt(params.appid, 10) : NaN;
    const appId = Number.isNaN(parsed) ? null : parsed;
    SP_REACT.useEffect(() => {
        activeDetailBridgeCount += 1;
        activeDetailRouteAppId = appId;
        notifyFocus(appId);
        return () => {
            activeDetailBridgeCount = Math.max(0, activeDetailBridgeCount - 1);
            // Route transitions can briefly unmount/remount detail pages; delay clear
            // so a replacement bridge can mount first.
            window.setTimeout(() => {
                if (activeDetailBridgeCount === 0) {
                    activeDetailRouteAppId = null;
                    notifyFocus(null);
                }
            }, 120);
        };
    }, [appId]);
    return window.SP_REACT.createElement(NowPlayingCard, { gamePage: true });
};
const NowPlayingCard = ({ gamePage = false }) => {
    const playback = usePlaybackStateValue();
    const appId = playback.appId;
    const [cardSettings] = useNowPlayingCardSettings();
    const playingTrack = SP_REACT.useMemo(() => {
        if (!appId || !cardSettings.enabled) {
            return null;
        }
        if (playback.status !== "playing" || playback.appId !== appId) {
            return null;
        }
        return currentPlayingTrack ?? latestTracksForAutoPlay[appId] ?? null;
    }, [appId, cardSettings.enabled, playback.appId, playback.status, playback.path]);
    const parsedNowPlaying = SP_REACT.useMemo(() => {
        if (!playingTrack) {
            return null;
        }
        const sourceName = toHumanReadableTrackName(playingTrack.filename || "") ||
            toHumanReadableTrackName(playingTrack.path.split("/").pop() || "");
        const gameName = appId === GLOBAL_AMBIENT_APP_ID ? "Global ambient music" : appId === STORE_TRACK_APP_ID ? "Store music" : appId ? getDisplayName(appId) : "Unknown game";
        const resolved = resolveNowPlayingText(sourceName, gameName);
        return {
            trackName: resolved.trackName,
            albumName: resolved.albumName,
        };
    }, [appId, playingTrack]);
    const anchorStyle = SP_REACT.useMemo(() => {
        const baseMargin = 26;
        const style = {
            position: "fixed",
            zIndex: 1001,
            width: "max-content",
            maxWidth: `${cardSettings.width}px`,
            pointerEvents: "auto",
        };
        if (cardSettings.anchor === "top_left") {
            style.top = `${baseMargin + cardSettings.offsetY}px`;
            style.left = `${baseMargin + cardSettings.offsetX}px`;
        }
        else if (cardSettings.anchor === "top_right") {
            style.top = `${baseMargin + cardSettings.offsetY}px`;
            style.right = `${baseMargin - cardSettings.offsetX}px`;
        }
        else if (cardSettings.anchor === "bottom_left") {
            style.bottom = `${baseMargin - cardSettings.offsetY}px`;
            style.left = `${baseMargin + cardSettings.offsetX}px`;
        }
        else {
            style.bottom = `${baseMargin - cardSettings.offsetY}px`;
            style.right = `${baseMargin - cardSettings.offsetX}px`;
        }
        return style;
    }, [cardSettings.anchor, cardSettings.offsetX, cardSettings.offsetY, cardSettings.width]);
    const marqueeBaseStyle = {
        width: "100%",
        overflow: "hidden",
        whiteSpace: "nowrap",
        textOverflow: "ellipsis",
    };
    if (!parsedNowPlaying || (gamePage ? playback.appId !== activeDetailRouteAppId : (playback.appId ?? 0) > 0)) {
        return null;
    }
    return (window.SP_REACT.createElement(DFL.Focusable, { "flow-children": "column", style: anchorStyle },
        window.SP_REACT.createElement("style", null, `
        @keyframes themedeck-nowplaying-marquee {
          0% { transform: translateX(0); }
          72%, 86% { transform: translateX(calc(-50% - 6px)); }
          100% { transform: translateX(calc(-50% - 6px)); }
        }
      `),
        window.SP_REACT.createElement("div", { style: {
                padding: "0.62rem 0.8rem 0.66rem 0.8rem",
                borderRadius: "0.75rem",
                border: "1px solid rgba(140, 192, 255, 0.5)",
                background: "linear-gradient(150deg, rgba(27,34,47,0.92) 0%, rgba(18,23,32,0.9) 100%)",
                boxShadow: "0 8px 26px rgba(0,0,0,0.44)",
                backdropFilter: "blur(8px)",
            } },
            window.SP_REACT.createElement("div", { style: {
                    fontSize: "0.66rem",
                    letterSpacing: "0.08em",
                    opacity: 0.75,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.5rem",
                } },
                window.SP_REACT.createElement("span", { style: { display: "inline-grid", whiteSpace: "nowrap" } },
                    window.SP_REACT.createElement("span", { "aria-hidden": "true", style: { gridArea: "1 / 1", visibility: "hidden" } }, "NOW PLAYING"),
                    window.SP_REACT.createElement("span", { style: { gridArea: "1 / 1" } }, playback.paused ? "PAUSED" : "NOW PLAYING")),
                window.SP_REACT.createElement(NowPlayingVisualizer, null)),
            window.SP_REACT.createElement("div", { style: { ...marqueeBaseStyle, marginTop: "0.14rem", fontSize: "0.96rem", fontWeight: 700 } },
                window.SP_REACT.createElement(MarqueeText, { text: parsedNowPlaying.trackName })),
            window.SP_REACT.createElement("div", { style: { ...marqueeBaseStyle, paddingRight: 28, boxSizing: "border-box", marginTop: "0.1rem", fontSize: "0.77rem", opacity: 0.84 } },
                window.SP_REACT.createElement(MarqueeText, { text: parsedNowPlaying.albumName })),
            window.SP_REACT.createElement(PlaylistPlaybackControls, null))));
};
const formatRemaining = (seconds) => {
    if (!Number.isFinite(seconds))
        return "—";
    const remaining = Math.max(0, Math.ceil(seconds));
    return `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}`;
};
const PlaylistPlaybackControls = () => {
    const playback = usePlaybackStateValue();
    const [remaining, setRemaining] = SP_REACT.useState("—");
    SP_REACT.useEffect(() => {
        const tick = () => {
            const audio = sharedAudio;
            setRemaining(audio && Number.isFinite(audio.duration) ? formatRemaining(audio.duration - audio.currentTime) : "—");
        };
        tick();
        const timer = window.setInterval(tick, 250);
        return () => window.clearInterval(timer);
    }, [playback.path]);
    const footerRef = SP_REACT.useRef(null);
    SP_REACT.useEffect(() => {
        const footer = footerRef.current;
        const doc = footer?.ownerDocument;
        if (!footer || !doc)
            return;
        let returnTarget = null;
        let lastPlaybackButton = null;
        const navigate = (raw) => {
            const event = raw;
            const target = event.target;
            if (!target || !doc.contains(target))
                return;
            const inside = footer.contains(target);
            const focus = (element) => {
                if (!element)
                    return;
                event.preventDefault();
                element.focus();
            };
            if (inside) {
                const gear = footer.querySelector('[aria-label="Choose ThemeDeck music"]');
                const pause = footer.querySelector('[aria-label="Pause music"], [aria-label="Play music"]');
                const controls = Array.from(footer.querySelectorAll('button')).filter(button => !button.disabled);
                const current = target.closest('button');
                const index = controls.indexOf(current);
                if (event.detail.button === DFL.GamepadButton.DIR_LEFT || event.detail.button === DFL.GamepadButton.DIR_RIGHT) {
                    const direction = event.detail.button === DFL.GamepadButton.DIR_RIGHT ? 1 : -1;
                    focus(controls[Math.max(0, Math.min(controls.length - 1, index + direction))]);
                    return;
                }
                if (event.detail.button === DFL.GamepadButton.DIR_UP) {
                    if (current !== gear)
                        lastPlaybackButton = current;
                    focus(gear);
                    return;
                }
                if (event.detail.button === DFL.GamepadButton.DIR_DOWN && current === gear) {
                    focus(lastPlaybackButton?.isConnected && !lastPlaybackButton.disabled ? lastPlaybackButton : pause);
                    return;
                }
            }
            if (inside && (event.detail.button === DFL.GamepadButton.CANCEL || event.detail.button === DFL.GamepadButton.DIR_DOWN)) {
                const destination = returnTarget?.isConnected ? returnTarget : findPlay();
                if (destination) {
                    event.preventDefault();
                    destination.focus();
                }
                return;
            }
            if (inside || event.detail.button !== DFL.GamepadButton.DIR_UP)
                return;
            const play = findPlay();
            // Only bridge the game's main action row; leave menus and other page rows alone.
            if (!play || Math.abs(target.getBoundingClientRect().top - play.getBoundingClientRect().top) > 55)
                return;
            const pause = footer.querySelector('[aria-label="Pause music"], [aria-label="Play music"]');
            if (pause) {
                returnTarget = target;
                event.preventDefault();
                pause.focus();
            }
        };
        const findPlay = () => Array.from(doc.querySelectorAll('button,[role="button"]')).find(element => /^(Play|Resume|Stream|Install)$/.test(element.textContent?.trim() ?? "") && !footer.contains(element)) ?? null;
        const controller = window.FocusNavController;
        const registration = controller?.SetCatchAllGamepadInput?.((button, down) => {
            if (!down || controller.GetActiveNavTree?.()?.id !== "GamepadUI_Full_Root")
                return false;
            let handled = false;
            navigate({ target: doc.activeElement, detail: { button }, preventDefault: () => { handled = true; }, stopImmediatePropagation: () => { } });
            return handled;
        });
        return () => registration?.Unregister();
    }, [playback.appId]);
    const list = playback.appId !== null ? playlistForScope(playback.appId) : [];
    const index = list.findIndex(item => item.path === playback.path);
    const style = { minWidth: 0, width: 24, padding: 0, height: 24, border: "none", borderRadius: "50%", background: "transparent", boxShadow: "none", color: "#e4edf7", fontSize: 11, display: "flex", justifyContent: "center", alignItems: "center", flexShrink: 0 };
    return window.SP_REACT.createElement("div", { ref: footerRef, className: "themedeck-player-footer", style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginTop: 5 } },
        window.SP_REACT.createElement("style", null, `
      .themedeck-player-footer button { transition: background 120ms, color 120ms; }
      .themedeck-player-footer button:hover,
      .themedeck-player-footer button:focus,
      .themedeck-player-footer button.gpfocus { background: rgba(160,202,255,.18) !important; outline: 1px solid rgba(160,202,255,.65); outline-offset: 0; }
      .themedeck-player-footer button.Disabled { opacity: .3; }
    `),
        window.SP_REACT.createElement(DFL.Focusable, { "flow-children": "row", style: { display: "flex", alignItems: "center", gap: 2 } },
            window.SP_REACT.createElement(ControllerButton, { onCancel: () => DFL.Navigation.NavigateBack(), "aria-label": "Previous track", title: "Previous track", style: style, disabled: list.length < 2, onClick: () => void movePlaylist(-1) },
                window.SP_REACT.createElement(FaStepBackward, null)),
            window.SP_REACT.createElement(ControllerButton, { onCancel: () => DFL.Navigation.NavigateBack(), "aria-label": playback.paused ? "Play music" : "Pause music", title: playback.paused ? "Play" : "Pause", style: { ...style, background: "rgba(160,202,255,.09)" }, onClick: () => void toggleCardPlayback() }, playback.paused ? window.SP_REACT.createElement(FaPlay, null) : window.SP_REACT.createElement(FaPause, null)),
            window.SP_REACT.createElement(ControllerButton, { onCancel: () => DFL.Navigation.NavigateBack(), "aria-label": "Next track", title: "Next track", style: style, disabled: list.length < 2, onClick: () => void movePlaylist(1) },
                window.SP_REACT.createElement(FaStepForward, null))),
        window.SP_REACT.createElement(DFL.Focusable, { "flow-children": "column", style: { position: "relative", display: "flex", gap: 7, alignItems: "center", whiteSpace: "nowrap", fontSize: 10, color: "#b5c2d1", fontVariantNumeric: "tabular-nums" } },
            window.SP_REACT.createElement(ControllerButton, { "aria-label": "Choose ThemeDeck music", title: "Choose ThemeDeck music", onCancel: () => DFL.Navigation.NavigateBack(), style: { ...style, position: "absolute", right: 0, bottom: "calc(100% + 2px)", fontSize: 13 }, onClick: () => DFL.Navigation.Navigate(playback.appId === GLOBAL_AMBIENT_APP_ID ? "/themedeck/global" : playback.appId === STORE_TRACK_APP_ID ? "/themedeck/store" : playback.appId && playback.appId > 0 ? `/themedeck/${playback.appId}` : "/themedeck") },
                window.SP_REACT.createElement("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true" },
                    window.SP_REACT.createElement("path", { d: "M8 4.5 18 2v6.4l-2-.5V5.8L10 7.3V18c0 2.3-2.4 4-5 4-2.2 0-4-1.4-4-3.2s2-3.3 4.4-3.3c1 0 1.9.2 2.6.6Z" }),
                    window.SP_REACT.createElement("path", { fillRule: "evenodd", d: "M21.27 13.82 L23.14 14.48 L23.14 17.52 L21.27 18.18 L21.27 18.18 L22.12 19.98 L19.98 22.12 L18.18 21.27 L18.18 21.27 L17.52 23.14 L14.48 23.14 L13.82 21.27 L13.82 21.27 L12.02 22.12 L9.88 19.98 L10.73 18.18 L10.73 18.18 L8.86 17.52 L8.86 14.48 L10.73 13.82 L10.73 13.82 L9.88 12.02 L12.02 9.88 L13.82 10.73 L13.82 10.73 L14.48 8.86 L17.52 8.86 L18.18 10.73 L18.18 10.73 L19.98 9.88 L22.12 12.02 L21.27 13.82 Z M19 16 A3 3 0 1 0 13 16 A3 3 0 1 0 19 16 Z" }))),
            list.length > 1 && window.SP_REACT.createElement("span", { style: { opacity: .65 } },
                index + 1,
                "/",
                list.length),
            window.SP_REACT.createElement("span", { "aria-label": "Time remaining", title: "Time remaining" },
                "\u2212",
                remaining)));
};
const AssignedPlaylist = ({ track, scope, refresh }) => {
    const [busy, setBusy] = SP_REACT.useState(false);
    const list = track ? [track, ...(track.additionalTracks ?? [])] : [];
    return window.SP_REACT.createElement(DFL.PanelSection, { title: `Assigned songs (${list.length})` },
        window.SP_REACT.createElement(DFL.PanelSectionRow, null,
            window.SP_REACT.createElement("div", null,
                window.SP_REACT.createElement("div", { style: { fontSize: 12, opacity: .7, marginBottom: 6 } }, list.length ? "New songs are added to this playlist. Use the arrows to change playback order." : "No songs yet. Search YouTube to add your first song."))),
        list.map((item, i) => window.SP_REACT.createElement(DFL.PanelSectionRow, { key: item.path },
            window.SP_REACT.createElement("div", { style: { width: "100%", display: "flex", alignItems: "center", gap: 8, padding: "4px 0" } },
                window.SP_REACT.createElement("div", { title: item.filename, style: { flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 13 } },
                    i + 1,
                    ". ",
                    toHumanReadableTrackName(item.filename)),
                list.length > 1 && window.SP_REACT.createElement(DFL.Focusable, { "flow-children": "row", style: { display: "flex", gap: 4 } }, [-1, 1].map(direction => window.SP_REACT.createElement(ControllerButton, { key: direction, style: { minWidth: 30, width: 30, height: 28, padding: 0, fontSize: 14 }, disabled: busy || (direction === -1 ? i === 0 : i === list.length - 1), "aria-label": `${direction === -1 ? "Move up" : "Move down"}: ${item.filename}`, onClick: async () => {
                        setBusy(true);
                        try {
                            await movePlaylistTrack(scope, item.path, direction);
                            window.dispatchEvent(new Event(TRACKS_UPDATED_EVENT));
                            await refresh();
                        }
                        catch (error) {
                            toaster.toast({ title: "ThemeDeck", body: getErrorMessage(error, "Unable to reorder songs") });
                        }
                        finally {
                            setBusy(false);
                        }
                    } }, direction === -1 ? "↑" : "↓"))),
                window.SP_REACT.createElement(ControllerButton, { style: { minWidth: 64, width: "auto", height: 28, padding: "2px 8px", fontSize: 12 }, disabled: busy, onClick: async () => {
                        setBusy(true);
                        try {
                            await removePlaylistTrack(scope, item.path);
                            handleSongStorageChanged();
                            await refresh();
                        }
                        catch (error) {
                            toaster.toast({ title: "ThemeDeck", body: getErrorMessage(error, "Unable to remove song") });
                        }
                        finally {
                            setBusy(false);
                        }
                    } }, "Remove")))));
};
const NowPlayingVisualizer = () => {
    const BAR_COUNT = 16;
    const playback = usePlaybackStateValue();
    const [barHeights, setBarHeights] = SP_REACT.useState(() => new Array(BAR_COUNT).fill(0.08));
    SP_REACT.useEffect(() => {
        let frame = 0;
        let lastSample = 0;
        let failures = 0;
        let heights = new Array(BAR_COUNT).fill(0.08);
        const tick = (now) => {
            frame = window.requestAnimationFrame(tick);
            if (now - lastSample < 1000 / 30)
                return;
            const elapsed = lastSample ? Math.min(250, now - lastSample) : 1000 / 30;
            lastSample = now;
            let target = new Array(BAR_COUNT).fill(0.08);
            const audio = sharedAudio;
            if (playback.status === "playing" && audio && !audio.paused) {
                try {
                    const bundle = ensureVisualizerAnalyser(audio);
                    if (bundle?.context.state === "running") {
                        bundle.analyser.getByteFrequencyData(bundle.data);
                        target = spectrumHeights(bundle.data, bundle.context.sampleRate, bundle.analyser.fftSize, BAR_COUNT);
                        failures = 0;
                    }
                }
                catch (error) {
                    failures += 1;
                    if (failures >= 6) {
                        logClient("warning", "visualizer_sampling_recovery", { error: toErrorMessage(error) });
                        resetVisualizerGraph(true);
                        visualizerRetryAfterMs = Date.now() + 600;
                        failures = 0;
                    }
                }
            }
            heights = smoothHeights(heights, target, elapsed);
            setBarHeights(heights);
        };
        frame = window.requestAnimationFrame(tick);
        return () => window.cancelAnimationFrame(frame);
    }, [playback.status]);
    return (window.SP_REACT.createElement("div", { style: {
            width: "56px",
            height: "12px",
            display: "flex",
            alignItems: "flex-end",
            gap: "1px",
        } }, barHeights.map((heightRatio, i) => (window.SP_REACT.createElement("div", { key: i, style: {
            width: "2px",
            height: "12px",
            background: `hsla(${Math.round((i / Math.max(1, BAR_COUNT - 1)) * 300)}, 84%, 60%, 0.95)`,
            borderRadius: "1px",
            transform: `scaleY(${Math.max(0.08, Math.min(1, heightRatio))})`,
            transformOrigin: "bottom center",
        } })))));
};
const MarqueeText = ({ text }) => {
    const containerRef = SP_REACT.useRef(null);
    const measureRef = SP_REACT.useRef(null);
    const [shouldScroll, setShouldScroll] = SP_REACT.useState(false);
    const [scrollReady, setScrollReady] = SP_REACT.useState(false);
    SP_REACT.useEffect(() => {
        const measure = () => {
            const container = containerRef.current;
            const measureNode = measureRef.current;
            if (!container || !measureNode) {
                return;
            }
            const contentWidth = measureNode.getBoundingClientRect().width;
            const containerWidth = container.getBoundingClientRect().width;
            const measuredOverflow = contentWidth > containerWidth + 2;
            const heuristicOverflow = text.length > 34;
            setShouldScroll(measuredOverflow || heuristicOverflow);
        };
        measure();
        const timeoutId = window.setTimeout(measure, 60);
        window.addEventListener("resize", measure);
        let observer = null;
        if (typeof ResizeObserver !== "undefined" && containerRef.current) {
            observer = new ResizeObserver(() => {
                measure();
            });
            observer.observe(containerRef.current);
        }
        return () => {
            window.clearTimeout(timeoutId);
            window.removeEventListener("resize", measure);
            observer?.disconnect();
        };
    }, [text]);
    SP_REACT.useEffect(() => {
        if (!shouldScroll) {
            setScrollReady(false);
            return;
        }
        const timeoutId = window.setTimeout(() => {
            setScrollReady(true);
        }, 3000);
        return () => {
            window.clearTimeout(timeoutId);
        };
    }, [shouldScroll, text]);
    if (!shouldScroll || !scrollReady) {
        return (window.SP_REACT.createElement("div", { ref: containerRef, style: { overflow: "hidden", whiteSpace: "nowrap", position: "relative" } },
            window.SP_REACT.createElement("span", { ref: measureRef, style: {
                    position: "absolute",
                    visibility: "hidden",
                    pointerEvents: "none",
                    whiteSpace: "nowrap",
                } }, text),
            window.SP_REACT.createElement("span", null, text)));
    }
    const durationSeconds = clamp(text.length * 0.28, 8, 24);
    return (window.SP_REACT.createElement("div", { ref: containerRef, style: { overflow: "hidden", whiteSpace: "nowrap", position: "relative", width: "100%" } },
        window.SP_REACT.createElement("span", { ref: measureRef, style: {
                position: "absolute",
                visibility: "hidden",
                pointerEvents: "none",
                whiteSpace: "nowrap",
            } }, text),
        window.SP_REACT.createElement("div", { style: {
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                minWidth: "max-content",
                animation: `themedeck-nowplaying-marquee ${durationSeconds}s linear infinite`,
                animationPlayState: "running",
                willChange: "transform",
            } },
            window.SP_REACT.createElement("span", null, text),
            window.SP_REACT.createElement("span", null, text))));
};
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const formatDuration = (seconds) => {
    if (!seconds || seconds <= 0) {
        return "";
    }
    const total = Math.floor(seconds);
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
};
const formatYtDlpVersion = (version) => {
    const text = String(version || "").trim();
    const match = text.match(/^(\d{4})\.(\d{2})\.(\d{2})(.*)$/);
    if (!match) {
        return text;
    }
    const monthNames = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];
    const monthIndex = Number.parseInt(match[2], 10) - 1;
    const monthName = monthNames[monthIndex];
    if (!monthName) {
        return text;
    }
    return `${match[1]}, ${monthName} ${match[3]}${match[4] || ""}`;
};
const sanitizeYouTubeQuery = (value) => {
    return String(value || "")
        .normalize("NFKD")
        .replace(/[™®©]/g, "")
        .replace(/[^\w\s:'&+.-]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
};
const extractYouTubeIdsFromText = (value) => {
    const text = String(value || "");
    if (!text)
        return [];
    const ids = new Set();
    const patterns = [
        /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{6,})/g,
        /\[([A-Za-z0-9_-]{6,})\](?=\.[A-Za-z0-9]+$|$)/g,
        /(?:^|[^A-Za-z0-9_-])([A-Za-z0-9_-]{11})(?=\.[A-Za-z0-9]+$|[^A-Za-z0-9_-]|$)/g,
    ];
    for (const pattern of patterns) {
        let match;
        while ((match = pattern.exec(text)) !== null) {
            const candidate = match[1];
            if (candidate) {
                ids.add(candidate);
            }
        }
    }
    return Array.from(ids);
};
const toHumanReadableTrackName = (value) => {
    let text = String(value || "").trim();
    if (!text) {
        return "";
    }
    text = text.replace(/\.[a-z0-9]{2,5}$/i, "");
    text = text.replace(/\s*\[[A-Za-z0-9_-]{6,}\]?$/, "");
    text = text.replace(/\s*\((official|audio|lyrics?|music video|video)\)\s*$/i, "");
    text = text.replace(/_/g, " ");
    text = text.replace(/\s+/g, " ").trim();
    return text;
};
const resolveNowPlayingText = (sourceName, gameName) => {
    const cleaned = toHumanReadableTrackName(sourceName);
    const defaultAlbum = toHumanReadableTrackName(gameName) || "Unknown album";
    if (!cleaned) {
        return { trackName: "Unknown track", albumName: defaultAlbum };
    }
    const parts = cleaned
        .split(/\s+[-–—]\s+/)
        .map((part) => part.trim())
        .filter(Boolean);
    if (parts.length >= 2) {
        const first = parts[0];
        const rest = parts.slice(1).join(" - ");
        const firstLooksAlbum = /(ost|soundtrack|album|score)/i.test(first);
        const restLooksAlbum = /(ost|soundtrack|album|score)/i.test(rest);
        if (restLooksAlbum && !firstLooksAlbum) {
            return {
                trackName: first || cleaned,
                albumName: rest || defaultAlbum,
            };
        }
        if (firstLooksAlbum && !restLooksAlbum) {
            return {
                trackName: rest || cleaned,
                albumName: first || defaultAlbum,
            };
        }
        return {
            trackName: rest || cleaned,
            albumName: first || defaultAlbum,
        };
    }
    return { trackName: cleaned, albumName: defaultAlbum };
};
const normalizeGlobalTrack = (raw) => {
    if (!raw?.path) {
        return null;
    }
    return {
        additionalTracks: (raw.additional_tracks ?? []).map(item => normalizeGlobalTrack(item)).filter((item) => !!item),
        path: raw.path,
        filename: raw.filename || raw.path.split("/").pop() || "Global track",
        volume: typeof raw.volume === "number" ? clamp(raw.volume) : 1,
        startOffset: typeof raw.start_offset === "number"
            ? clamp(raw.start_offset, 0, 30)
            : 0,
        loop: raw.loop !== false,
    };
};
const normalizeTracks = (raw, updateShelves = true) => {
    const normalized = {};
    if (raw && updateShelves)
        updateShelfAssignments(raw);
    if (!raw) {
        return normalized;
    }
    for (const [key, track] of Object.entries(raw)) {
        if (!track)
            continue;
        const idFromKey = Number.parseInt(key, 10);
        const appId = Number.isNaN(idFromKey) ? track.app_id : idFromKey;
        if (appId === undefined || appId === null || Number.isNaN(appId))
            continue;
        normalized[appId] = {
            appId,
            additionalTracks: (track.additional_tracks ?? []).map(item => ({ ...normalizeGlobalTrack(item), additionalTracks: undefined, appId, youtubeId: item.youtube_id })),
            path: track.path,
            filename: track.filename ||
                track.path?.split("/").pop() ||
                `Track ${appId}`,
            volume: typeof track.volume === "number" ? clamp(track.volume) : 1,
            startOffset: typeof track.start_offset === "number"
                ? clamp(track.start_offset, 0, 30)
                : 0,
            loop: track.loop !== false,
            youtubeId: typeof track.youtube_id === "string" ? track.youtube_id : undefined,
        };
    }
    return normalized;
};
const getStoreRouteCandidates = () => {
    const candidates = new Set();
    const pushLocation = (loc) => {
        if (!loc)
            return;
        const composed = `${loc.pathname || ""}${loc.hash || ""}${loc.search || ""}`
            .trim()
            .toLowerCase();
        if (composed) {
            candidates.add(composed);
        }
        const href = String(loc.href || "").trim().toLowerCase();
        if (href) {
            candidates.add(href);
        }
    };
    try {
        const focusedWindow = window.SteamUIStore?.GetFocusedWindowInstance?.() ??
            DFL.Router.WindowStore?.GamepadUIMainWindowInstance;
        const browserWindow = focusedWindow?.BrowserWindow ??
            DFL.Router.WindowStore?.GamepadUIMainWindowInstance?.BrowserWindow;
        pushLocation(browserWindow?.location ?? null);
    }
    catch {
        // ignore
    }
    pushLocation(window.location);
    try {
        pushLocation(window.top?.location ?? null);
    }
    catch {
        // ignore cross-origin access
    }
    return Array.from(candidates);
};
const looksLikeStoreSignal = (value) => {
    if (typeof value !== "string")
        return false;
    const text = value.toLowerCase();
    return (text.includes("/store") ||
        text.includes("#/store") ||
        text.includes("tab=store") ||
        text.includes("storehome") ||
        text.includes("store.steampowered.com") ||
        text.includes("store%2esteampowered%2ecom") ||
        (text.includes("openurl") && text.includes("store")));
};
const looksLikeThemeDeckSignal = (value) => {
    if (typeof value !== "string")
        return false;
    const text = value.toLowerCase();
    return (text.includes("/themedeck") ||
        text.includes("#/themedeck") ||
        text.includes("%2fthemedeck"));
};
const isStoreRoute = (route) => {
    const text = (route || "").toLowerCase();
    if (!text)
        return false;
    const variants = new Set([text]);
    const tryDecode = (value) => {
        try {
            const decoded = decodeURIComponent(value);
            if (decoded && decoded !== value) {
                variants.add(decoded);
            }
        }
        catch {
            // ignore decode issues
        }
    };
    tryDecode(text);
    for (const value of Array.from(variants)) {
        tryDecode(value);
    }
    for (const value of variants) {
        if (looksLikeStoreSignal(value)) {
            return true;
        }
    }
    return false;
};
const detectStoreFromWindowState = () => {
    const focusedCandidates = [
        window.SteamUIStore?.GetFocusedWindowInstance?.(),
        DFL.Router?.WindowStore?.GetFocusedWindowInstance?.(),
        DFL.Router?.WindowStore?.m_FocusedWindowInstance,
        DFL.Router?.WindowStore?.m_FocusedWindow,
        DFL.Router?.WindowStore,
        window.SteamUIStore,
    ];
    for (const candidate of focusedCandidates) {
        if (!candidate)
            continue;
        const directValues = [
            candidate?.strTitle,
            candidate?.m_strTitle,
            candidate?.title,
            candidate?.name,
            candidate?.WindowType,
            candidate?.m_eWindowType,
            candidate?.route,
            candidate?.path,
            candidate?.url,
            candidate?.href,
            candidate?.location?.href,
            candidate?.BrowserWindow?.location?.href,
            candidate?.BrowserWindow?.document?.URL,
            candidate?.BrowserWindow?.document?.location?.href,
        ];
        if (directValues.some((value) => looksLikeStoreSignal(value))) {
            return true;
        }
        const queue = [candidate];
        const seen = new WeakSet();
        let scanned = 0;
        while (queue.length && scanned < 250) {
            const next = queue.shift();
            scanned += 1;
            if (!next || typeof next !== "object") {
                continue;
            }
            const objectValue = next;
            if (seen.has(objectValue)) {
                continue;
            }
            seen.add(objectValue);
            for (const [key, value] of Object.entries(objectValue)) {
                if (typeof value === "string" &&
                    /url|href|path|route|uri|src|title|name|location/i.test(key) &&
                    looksLikeStoreSignal(value)) {
                    return true;
                }
                if (value && typeof value === "object") {
                    queue.push(value);
                }
            }
        }
    }
    return false;
};
const isThemeDeckRouteActive = () => {
    const candidates = getStoreRouteCandidates();
    if (candidates.some((route) => looksLikeThemeDeckSignal(route))) {
        return true;
    }
    try {
        const path = getLibraryPath();
        if (looksLikeThemeDeckSignal(path)) {
            return true;
        }
    }
    catch {
        // ignore
    }
    return false;
};
const isGamepadContextMenuVisible = () => {
    try {
        const modalClassName = String(DFL.gamepadContextMenuClasses?.BasicContextMenuModal || "").trim();
        const activeClassName = String(DFL.gamepadContextMenuClasses?.active || "").trim();
        if (!modalClassName) {
            return false;
        }
        const nodes = Array.from(document.getElementsByClassName(modalClassName));
        for (const node of nodes) {
            const style = window.getComputedStyle(node);
            if (style.display === "none" ||
                style.visibility === "hidden" ||
                Number(style.opacity || "1") === 0) {
                continue;
            }
            const isMarkedActive = (!!activeClassName &&
                (node.classList.contains(activeClassName) ||
                    !!node.closest(`.${activeClassName}`))) ||
                node.getAttribute("aria-hidden") === "false";
            if (!isMarkedActive) {
                continue;
            }
            const rect = node.getBoundingClientRect();
            if (rect.width > 0 && rect.height > 0) {
                return true;
            }
        }
    }
    catch (error) {
        console.error("[ThemeDeck] context menu visibility probe failed", error);
    }
    return false;
};
const isStorePathSync = () => {
    if (getStoreRouteCandidates().some((route) => isStoreRoute(route))) {
        return true;
    }
    if (detectStoreFromWindowState()) {
        return true;
    }
    try {
        const hasStoreFrame = document.querySelector("iframe[src*='store.steampowered.com'], webview[src*='store.steampowered.com'], a[href*='store.steampowered.com']") !== null;
        if (hasStoreFrame) {
            return true;
        }
    }
    catch {
        // ignore DOM probe failures
    }
    return false;
};
const isStorePath = () => storeContextActive || isStorePathSync();
const detectStoreFromTabs = async () => {
    const probeCode = `
    (() => {
      try {
        const href = String(window.location?.href || "").toLowerCase();
        const path = String(window.location?.pathname || "").toLowerCase();
        const hash = String(window.location?.hash || "").toLowerCase();
        const search = String(window.location?.search || "").toLowerCase();
        const full = href + " " + path + " " + hash + " " + search;
        if (full.includes("store.steampowered.com") || full.includes("/store") || full.includes("#/store")) {
          return true;
        }
        const hasStoreFrame = !!document.querySelector("iframe[src*='store.steampowered.com'], webview[src*='store.steampowered.com'], a[href*='store.steampowered.com']");
        if (hasStoreFrame) {
          return true;
        }
        return false;
      } catch {
        return false;
      }
    })();
  `;
    const results = await Promise.all(SP_TAB_CANDIDATES.map(async (tab) => {
        try {
            const result = await Promise.race([
                executeInTab(tab, true, probeCode),
                new Promise((resolve) => {
                    window.setTimeout(() => resolve(null), 1000);
                }),
            ]);
            const value = result && typeof result === "object" && "result" in result
                ? result.result
                : result;
            return value === true || value === "true";
        }
        catch {
            return false;
        }
    }));
    return results.some(Boolean);
};
const refreshStoreContext = async () => {
    if (autoPlaybackStoreProbeInFlight) {
        return;
    }
    autoPlaybackStoreProbeInFlight = true;
    try {
        const syncStore = isStorePathSync();
        const tabStore = await detectStoreFromTabs();
        const next = syncStore || tabStore;
        if (next !== storeContextActive) {
            storeContextActive = next;
            scheduleAutoPlaybackFromContext();
        }
    }
    catch (error) {
        console.error("[ThemeDeck] refresh store context failed", error);
    }
    finally {
        autoPlaybackStoreProbeInFlight = false;
    }
};
const resolveAutoTrackFromContext = () => {
    if (shouldBlockRunningPlayback()) {
        return null;
    }
    // Prefer the mounted game-details bridge app id, but fall back to route/url
    // signals so autoplay still works through remounts/focus transitions.
    const routeSignalAppId = readAppIdFromRouteSignals();
    const bridgeAppId = activeDetailBridgeCount > 0 ? activeDetailRouteAppId : null;
    const effectiveAppId = bridgeAppId ?? routeSignalAppId;
    if (effectiveAppId && readAutoPlaySetting()) {
        const gameTrack = latestTracksForAutoPlay[effectiveAppId];
        if (gameTrack) {
            return gameTrack;
        }
    }
    // Never promote global/store ambient while an app launch/run is in progress.
    if (launchActivityAppId !== null && !isBackgroundMenuPlaybackAllowed()) {
        return null;
    }
    const inStore = isStorePath();
    if (inStore && readStoreTrackEnabledSetting() && latestStoreTrackForAutoPlay) {
        return {
            appId: STORE_TRACK_APP_ID,
            path: latestStoreTrackForAutoPlay.path,
            filename: latestStoreTrackForAutoPlay.filename,
            volume: latestStoreTrackForAutoPlay.volume,
            startOffset: latestStoreTrackForAutoPlay.startOffset,
            loop: latestStoreTrackForAutoPlay.loop,
        };
    }
    if (inStore && readAmbientDisableStoreSetting()) {
        return null;
    }
    if (!readGlobalAmbientEnabledSetting()) {
        return null;
    }
    if (!latestGlobalTrackForAutoPlay) {
        return null;
    }
    const currentPath = getLibraryPath();
    if (!currentPath && playbackState.reason === "auto" && playbackState.status === "playing") {
        if (playbackState.appId === STORE_TRACK_APP_ID &&
            readStoreTrackEnabledSetting() &&
            latestStoreTrackForAutoPlay) {
            return {
                appId: STORE_TRACK_APP_ID,
                path: latestStoreTrackForAutoPlay.path,
                filename: latestStoreTrackForAutoPlay.filename,
                volume: latestStoreTrackForAutoPlay.volume,
                startOffset: latestStoreTrackForAutoPlay.startOffset,
                loop: latestStoreTrackForAutoPlay.loop,
            };
        }
        if (playbackState.appId === GLOBAL_AMBIENT_APP_ID && latestGlobalTrackForAutoPlay) {
            const resumeTime = getGlobalAmbientResumeTime(latestGlobalTrackForAutoPlay);
            return {
                appId: GLOBAL_AMBIENT_APP_ID,
                path: latestGlobalTrackForAutoPlay.path,
                filename: latestGlobalTrackForAutoPlay.filename,
                volume: latestGlobalTrackForAutoPlay.volume,
                startOffset: latestGlobalTrackForAutoPlay.startOffset,
                loop: latestGlobalTrackForAutoPlay.loop,
                resumeTime,
            };
        }
        if (playbackState.appId &&
            playbackState.appId > 0 &&
            (playbackState.appId === activeDetailRouteAppId ||
                playbackState.appId === launchActivityAppId)) {
            const currentGameTrack = latestTracksForAutoPlay[playbackState.appId];
            if (currentGameTrack) {
                return currentGameTrack;
            }
        }
    }
    if (readAmbientDisableStoreSetting() && isStorePath()) {
        return null;
    }
    const resumeTime = getGlobalAmbientResumeTime(latestGlobalTrackForAutoPlay);
    return {
        appId: GLOBAL_AMBIENT_APP_ID,
        path: latestGlobalTrackForAutoPlay.path,
        filename: latestGlobalTrackForAutoPlay.filename,
        volume: latestGlobalTrackForAutoPlay.volume,
        startOffset: latestGlobalTrackForAutoPlay.startOffset,
        loop: latestGlobalTrackForAutoPlay.loop,
        resumeTime,
    };
};
const applyAutoPlaybackFromContext = () => {
    if (systemSuspending) {
        return;
    }
    if (activeDetailBridgeCount > 0 && activeDetailRouteAppId) {
        lastGameDetailContextSeenAtMs = Date.now();
    }
    else {
        const routeSignalAppId = readAppIdFromRouteSignals();
        if (routeSignalAppId) {
            lastGameDetailContextSeenAtMs = Date.now();
        }
    }
    if (desktopModeActive) {
        if (playbackState.status === "playing") {
            stopPlayback(true, "applyAutoPlaybackFromContext_desktopMode");
        }
        return;
    }
    if (shouldBlockRunningPlayback()) {
        if (playbackState.status === "playing") {
            if (playbackState.appId === GLOBAL_AMBIENT_APP_ID) {
                captureGlobalAmbientResumeSnapshot();
            }
            stopPlayback(true, "applyAutoPlaybackFromContext_runningGame");
        }
        return;
    }
    if (isGamepadContextMenuVisible()) {
        // Do not change autoplay track selection while a context menu is open.
        return;
    }
    const launchSuppressionActive = launchActivityAppId !== null &&
        !isBackgroundMenuPlaybackAllowed() &&
        (activeDetailRouteAppId === launchActivityAppId ||
            playbackState.appId === launchActivityAppId ||
            runningGameAppId === launchActivityAppId);
    if (launchSuppressionActive &&
        playbackState.status === "playing" &&
        (playbackState.appId === GLOBAL_AMBIENT_APP_ID ||
            playbackState.appId === STORE_TRACK_APP_ID)) {
        if (playbackState.appId === GLOBAL_AMBIENT_APP_ID) {
            captureGlobalAmbientResumeSnapshot();
        }
        stopPlayback(true, "applyAutoPlaybackFromContext_launchSuppression");
        return;
    }
    if (isThemeDeckRouteActive()) {
        if (playbackState.reason === "auto" && playbackState.status === "playing") {
            if (playbackState.appId === GLOBAL_AMBIENT_APP_ID) {
                captureGlobalAmbientResumeSnapshot();
            }
            stopPlayback(true, "applyAutoPlaybackFromContext_themeDeckRoute");
        }
        return;
    }
    const shouldSuppressGlobal = !readGlobalAmbientEnabledSetting() ||
        (readAmbientDisableStoreSetting() && isStorePath());
    if (shouldSuppressGlobal &&
        playbackState.appId === GLOBAL_AMBIENT_APP_ID &&
        playbackState.status === "playing") {
        captureGlobalAmbientResumeSnapshot();
        stopPlayback(true, "applyAutoPlaybackFromContext_shouldSuppressGlobal");
        return;
    }
    if (playbackState.reason === "manual") {
        return;
    }
    if (launchActivityAppId !== null &&
        !isBackgroundMenuPlaybackAllowed() &&
        playbackState.reason === "auto" &&
        playbackState.status === "playing" &&
        playbackState.appId === launchActivityAppId &&
        playbackState.appId > 0) {
        // During launch transition, keep the currently-playing game track alive.
        return;
    }
    const nextTrack = resolveAutoTrackFromContext();
    if (!nextTrack) {
        const playingAppId = typeof playbackState.appId === "number" ? playbackState.appId : null;
        if (playbackState.reason === "auto" &&
            playbackState.status === "playing" &&
            playingAppId !== null &&
            playingAppId > 0 &&
            latestTracksForAutoPlay[playingAppId] &&
            Date.now() - lastGameDetailContextSeenAtMs < 220) {
            // Keep the active game track alive through transient route/context gaps.
            return;
        }
        if (playbackState.reason === "auto" && playbackState.status === "playing") {
            if (playbackState.appId === GLOBAL_AMBIENT_APP_ID) {
                captureGlobalAmbientResumeSnapshot();
            }
            stopPlayback(true, "applyAutoPlaybackFromContext_noNextTrack");
        }
        return;
    }
    if (playbackState.reason === "auto" &&
        playbackState.status === "playing" &&
        playbackState.appId === GLOBAL_AMBIENT_APP_ID &&
        nextTrack.appId !== GLOBAL_AMBIENT_APP_ID) {
        captureGlobalAmbientResumeSnapshot();
    }
    if (playlistTransition || (userPausedScope === nextTrack.appId && playbackState.appId === nextTrack.appId))
        return;
    if (playbackState.reason === "auto" &&
        playbackState.status === "playing" &&
        playbackState.appId === nextTrack.appId &&
        playlistForScope(nextTrack.appId).some(item => item.path === currentPlayingTrack?.path) &&
        ((!!sharedAudio &&
                !sharedAudio.paused &&
                !sharedAudio.ended &&
                !!(sharedAudio.currentSrc || sharedAudio.src)))) {
        return;
    }
    playTrack(nextTrack, "auto");
};
const scheduleAutoPlaybackFromContext = () => {
    if (autoPlaybackTick) {
        window.clearTimeout(autoPlaybackTick);
    }
    autoPlaybackTick = window.setTimeout(() => {
        autoPlaybackTick = null;
        applyAutoPlaybackFromContext();
    }, 0);
};
const refreshAutoPlaybackTrackCache = async () => {
    failedAutoPlaybackPaths.clear();
    if (autoPlaybackTrackRefreshInFlight) {
        return;
    }
    autoPlaybackTrackRefreshInFlight = true;
    try {
        const [trackData, globalData, storeData] = await Promise.all([
            fetchTracks(),
            fetchGlobalTrack(),
            fetchStoreTrack(),
        ]);
        latestTracksForAutoPlay = normalizeTracks(trackData);
        latestGlobalTrackForAutoPlay = normalizeGlobalTrack(globalData);
        latestStoreTrackForAutoPlay = normalizeGlobalTrack(storeData);
        if (sharedAudio && currentPlayingTrack) {
            const list = playlistForScope(currentPlayingTrack.appId);
            sharedAudio.loop = list.length === 1 && list[0].loop;
        }
        if (!latestGlobalTrackForAutoPlay ||
            (globalAmbientResumeSnapshot &&
                !playlistForScope(GLOBAL_AMBIENT_APP_ID).some(item => item.path === globalAmbientResumeSnapshot?.path))) {
            clearGlobalAmbientResumeSnapshot();
        }
        scheduleAutoPlaybackFromContext();
    }
    catch (error) {
        console.error("[ThemeDeck] refresh auto playback cache failed", error);
    }
    finally {
        autoPlaybackTrackRefreshInFlight = false;
    }
};
const refreshMainMenuContext = () => {
    const context = readMainMenuContext();
    const path = context.path;
    if (backgroundLaunchHold && (!context.visible || context.focusedAppId !== 769 ||
        (path && path !== backgroundLaunchHold.path))) {
        backgroundLaunchHold = null;
    }
    const signature = `${context.visible}|${context.focusedAppId}|${!!backgroundLaunchHold}|${readBackgroundMusicSetting()}`;
    if (signature === lastMenuContextSignature)
        return;
    lastMenuContextSignature = signature;
    logClient("info", "background_music_context", { ...context, allowed: isBackgroundMenuPlaybackAllowed(), launchHold: !!backgroundLaunchHold });
    if (shouldBlockRunningPlayback()) {
        playInvocationCounter += 1;
        playInFlightSignature = null;
        if (playbackState.appId === GLOBAL_AMBIENT_APP_ID)
            captureGlobalAmbientResumeSnapshot();
        stopPlayback(false, "background_music_foreground_change");
    }
    scheduleAutoPlaybackFromContext();
};
const handleBackgroundMusicChanged = () => {
    // Explicitly enabling the setting is an intentional return to menu playback.
    backgroundLaunchHold = null;
    lastMenuContextSignature = "";
    refreshMainMenuContext();
};
const startMainMenuWatcher = () => {
    if (menuContextPoll !== null)
        return;
    const ui = window.SteamClient?.System?.UI;
    const changed = () => queueMicrotask(refreshMainMenuContext);
    const registrations = [
        () => window.SteamUIStore?.MainWindowVisible?.Subscribe?.(changed),
        () => ui?.RegisterForFocusChangeEvents?.(changed),
    ];
    registrations.forEach(register => {
        try {
            const clean = wrapUnsubscribe(register());
            if (clean)
                menuContextSubscriptions.push(clean);
        }
        catch (error) {
            logClient("warning", "background_music_watcher_failed", { error: toErrorMessage(error) });
        }
    });
    menuContextPoll = window.setInterval(refreshMainMenuContext, 250);
    refreshMainMenuContext();
};
const stopMainMenuWatcher = () => {
    menuContextSubscriptions.splice(0).forEach(clean => { try {
        clean();
    }
    catch { } });
    if (menuContextPoll !== null)
        window.clearInterval(menuContextPoll);
    menuContextPoll = null;
    lastMenuContextSignature = "";
};
const handleLaunchStopModeChanged = () => {
    void refreshRunningGameState();
    scheduleAutoPlaybackFromContext();
};
const handleMasterVolumeChanged = () => {
    applyMasterVolumeToActiveTrack();
    scheduleAutoPlaybackFromContext();
};
const discardPlaybackResources = (reason) => {
    playInvocationCounter += 1;
    playInFlightSignature = null;
    stopPlayback(false, reason);
    resetVisualizerGraph(true);
    visualizerRetryAfterMs = 0;
    const audio = sharedAudio;
    if (audio) {
        try {
            audio.pause();
            audio.removeAttribute("src");
            audio.load();
            audio.remove();
        }
        catch (error) {
            logClient("warning", "discard_audio_failed", {
                reason,
                error: toErrorMessage(error),
            });
        }
    }
    if (window.__themedeckSharedAudio === audio) {
        delete window.__themedeckSharedAudio;
    }
    sharedAudio = null;
    clearAudioCache();
};
const handleSystemSuspend = () => {
    systemSuspending = true;
    systemLifecycleGeneration += 1;
    logClient("info", "system_suspend_requested", {
        playbackAppId: playbackState.appId,
        playbackStatus: playbackState.status,
    });
    if (playbackState.appId === GLOBAL_AMBIENT_APP_ID &&
        playbackState.status === "playing") {
        // Sleep is a pause regardless of the normal interruption preference. This
        // preserves the ambient position without counting time spent asleep.
        captureGlobalAmbientResumeSnapshot("pause");
    }
    discardPlaybackResources("system_suspend");
};
const handleSystemResume = async () => {
    const generation = ++systemLifecycleGeneration;
    logClient("info", "system_resume_from_suspend");
    // A suspend callback can be missed during a Steam UI reload. Capture any
    // surviving position before throwing away browser media objects that may no
    // longer be usable after wake.
    if (playbackState.appId === GLOBAL_AMBIENT_APP_ID &&
        playbackState.status === "playing") {
        captureGlobalAmbientResumeSnapshot("pause");
    }
    systemSuspending = true;
    discardPlaybackResources("system_resume_reset");
    systemSuspending = false;
    desktopModeLastCheck = 0;
    await refreshDesktopModeState(true);
    if (generation !== systemLifecycleGeneration || systemSuspending)
        return;
    await refreshRunningGameState();
    if (generation !== systemLifecycleGeneration || systemSuspending)
        return;
    await refreshAutoPlaybackTrackCache();
    if (generation !== systemLifecycleGeneration || systemSuspending)
        return;
    scheduleAutoPlaybackFromContext();
    [350, 1500].forEach((delay) => {
        const timeoutId = window.setTimeout(() => {
            systemResumeRecoveryTimeouts.delete(timeoutId);
            if (generation !== systemLifecycleGeneration || systemSuspending)
                return;
            void refreshRunningGameState();
            scheduleAutoPlaybackFromContext();
        }, delay);
        systemResumeRecoveryTimeouts.add(timeoutId);
    });
};
const startSystemLifecycleWatcher = () => {
    if (systemLifecycleSubscriptions.length) {
        return;
    }
    const system = window?.SteamClient?.System;
    const registrations = [
        ["RegisterForOnSuspendRequest", handleSystemSuspend],
        ["RegisterForOnResumeFromSuspend", () => void handleSystemResume()],
    ];
    registrations.forEach(([method, handler]) => {
        const register = system?.[method];
        if (typeof register !== "function") {
            logClient("warning", "system_lifecycle_api_unavailable", { method });
            return;
        }
        try {
            const clean = wrapUnsubscribe(register.call(system, handler));
            if (clean) {
                systemLifecycleSubscriptions.push(clean);
            }
        }
        catch (error) {
            logClient("warning", "system_lifecycle_registration_failed", {
                method,
                error: toErrorMessage(error),
            });
        }
    });
};
const stopSystemLifecycleWatcher = () => {
    systemLifecycleSubscriptions.splice(0).forEach((clean) => {
        try {
            clean();
        }
        catch (error) {
            console.error("[ThemeDeck] lifecycle watcher cleanup failed", error);
        }
    });
    systemResumeRecoveryTimeouts.forEach((timeoutId) => window.clearTimeout(timeoutId));
    systemResumeRecoveryTimeouts.clear();
    systemLifecycleGeneration += 1;
    systemSuspending = false;
};
const startAutoPlaybackCoordinator = () => {
    if (autoPlaybackStarted) {
        return;
    }
    autoPlaybackStarted = true;
    ambientInterruptionModeRuntime = readAmbientInterruptionModeSetting();
    launchStopModeRuntime = readLaunchStopModeSetting();
    masterVolumeRuntime = readMasterVolumeSetting() / 100;
    startSystemLifecycleWatcher();
    startDesktopModeWatcher();
    startRunningGameWatcher();
    startMainMenuWatcher();
    refreshAutoPlaybackTrackCache();
    stopAutoPlaybackSubscription = subscribePlayback(() => {
        scheduleAutoPlaybackFromContext();
    });
    window.addEventListener(AUTO_PLAY_EVENT, scheduleAutoPlaybackFromContext);
    window.addEventListener(GLOBAL_AMBIENT_ENABLED_EVENT, scheduleAutoPlaybackFromContext);
    window.addEventListener(STORE_TRACK_ENABLED_EVENT, scheduleAutoPlaybackFromContext);
    window.addEventListener(AMBIENT_DISABLE_STORE_EVENT, scheduleAutoPlaybackFromContext);
    window.addEventListener(AMBIENT_INTERRUPTION_MODE_EVENT, scheduleAutoPlaybackFromContext);
    window.addEventListener(LAUNCH_STOP_MODE_EVENT, handleLaunchStopModeChanged);
    window.addEventListener(BACKGROUND_MUSIC_EVENT, handleBackgroundMusicChanged);
    window.addEventListener(MASTER_VOLUME_EVENT, handleMasterVolumeChanged);
    window.addEventListener(TRACKS_UPDATED_EVENT, refreshAutoPlaybackTrackCache);
    refreshStoreContext();
    autoPlaybackRouteInterval = window.setInterval(() => {
        scheduleAutoPlaybackFromContext();
        refreshStoreContext();
    }, 750);
};
const stopAutoPlaybackCoordinator = () => {
    if (!autoPlaybackStarted) {
        return;
    }
    autoPlaybackStarted = false;
    stopSystemLifecycleWatcher();
    stopRunningGameWatcher();
    stopMainMenuWatcher();
    stopAutoPlaybackSubscription?.();
    stopAutoPlaybackSubscription = null;
    window.removeEventListener(AUTO_PLAY_EVENT, scheduleAutoPlaybackFromContext);
    window.removeEventListener(GLOBAL_AMBIENT_ENABLED_EVENT, scheduleAutoPlaybackFromContext);
    window.removeEventListener(STORE_TRACK_ENABLED_EVENT, scheduleAutoPlaybackFromContext);
    window.removeEventListener(AMBIENT_DISABLE_STORE_EVENT, scheduleAutoPlaybackFromContext);
    window.removeEventListener(AMBIENT_INTERRUPTION_MODE_EVENT, scheduleAutoPlaybackFromContext);
    window.removeEventListener(LAUNCH_STOP_MODE_EVENT, handleLaunchStopModeChanged);
    window.removeEventListener(BACKGROUND_MUSIC_EVENT, handleBackgroundMusicChanged);
    window.removeEventListener(MASTER_VOLUME_EVENT, handleMasterVolumeChanged);
    window.removeEventListener(TRACKS_UPDATED_EVENT, refreshAutoPlaybackTrackCache);
    stopDesktopModeWatcher();
    if (autoPlaybackRouteInterval) {
        window.clearInterval(autoPlaybackRouteInterval);
        autoPlaybackRouteInterval = null;
    }
    activeDetailRouteAppId = null;
    activeDetailBridgeCount = 0;
    contextMenuActiveAppId = null;
    storeContextActive = false;
};
const useTrackState = (options) => {
    const [tracks, setTracks] = SP_REACT.useState({});
    const [globalTrack, setGlobalTrack] = SP_REACT.useState(null);
    const [storeTrack, setStoreTrack] = SP_REACT.useState(null);
    const [loadingTracks, setLoadingTracks] = SP_REACT.useState(true);
    const silent = false;
    const refreshTracks = SP_REACT.useCallback(async () => {
        try {
            const [trackData, globalData, storeData] = await Promise.all([
                fetchTracks(),
                fetchGlobalTrack(),
                fetchStoreTrack(),
            ]);
            const normalizedTracks = normalizeTracks(trackData);
            const normalizedGlobal = normalizeGlobalTrack(globalData);
            const normalizedStore = normalizeGlobalTrack(storeData);
            setTracks(normalizedTracks);
            setGlobalTrack(normalizedGlobal);
            setStoreTrack(normalizedStore);
            latestTracksForAutoPlay = normalizedTracks;
            latestGlobalTrackForAutoPlay = normalizedGlobal;
            latestStoreTrackForAutoPlay = normalizedStore;
            scheduleAutoPlaybackFromContext();
        }
        catch (error) {
            console.error("[ThemeDeck] load tracks failed", error);
            {
                toaster.toast({
                    title: "ThemeDeck",
                    body: "Failed to load saved tracks",
                });
            }
        }
        finally {
            setLoadingTracks(false);
        }
    }, [silent]);
    SP_REACT.useEffect(() => {
        refreshTracks();
    }, [refreshTracks]);
    SP_REACT.useEffect(() => {
        const handler = () => {
            clearAudioCache();
            refreshTracks();
        };
        window.addEventListener(TRACKS_UPDATED_EVENT, handler);
        return () => window.removeEventListener(TRACKS_UPDATED_EVENT, handler);
    }, [refreshTracks]);
    return {
        tracks,
        setTracks,
        globalTrack,
        setGlobalTrack,
        storeTrack,
        setStoreTrack,
        loadingTracks,
        refreshTracks,
    };
};
const getDisplayName = (appId) => {
    const store = window?.appStore;
    const overview = store?.GetAppOverviewByAppID?.(appId) ||
        store?.GetAppOverviewByGameID?.(appId);
    return (overview?.display_name ||
        overview?.localized_name ||
        overview?.name ||
        `App ${appId}`);
};
const isInstalledAppOverview = (overview) => {
    if (!overview || typeof overview !== "object") {
        return false;
    }
    const explicitFlags = [
        overview.is_installed,
        overview.installed,
        overview.bIsInstalled,
        overview.bInstalled,
        overview.isInstalled,
    ];
    for (const flag of explicitFlags) {
        if (typeof flag === "boolean") {
            return flag;
        }
        if (typeof flag === "number") {
            return flag !== 0;
        }
    }
    const statusValue = overview.eAppOwnershipInstalledState ??
        overview.installed_state ??
        overview.install_state ??
        overview.eInstalledState;
    if (typeof statusValue === "number") {
        return statusValue !== 0;
    }
    const stateText = String(overview.state ??
        overview.app_state ??
        overview.strAppState ??
        overview.status ??
        overview.m_eAppState ??
        overview.eAppState ??
        "")
        .trim()
        .toLowerCase();
    if (stateText) {
        return (stateText.includes("installed") ||
            stateText.includes("ready") ||
            stateText.includes("downloaded") ||
            stateText.includes("cached"));
    }
    return false;
};
const getThemeDeckRouteAppId = (pathname) => {
    const path = pathname || window.location.pathname || "";
    const match = path.match(/\/themedeck\/(\d+)/);
    if (!match)
        return null;
    const parsed = Number.parseInt(match[1], 10);
    return Number.isNaN(parsed) || parsed <= 0 ? null : parsed;
};
const usePlaybackStateValue = () => {
    const [state, setState] = SP_REACT.useState(playbackState);
    SP_REACT.useEffect(() => subscribePlayback(setState), []);
    return state;
};
const useBooleanPreference = (readFn, persistFn, eventName) => {
    const [value, setValue] = SP_REACT.useState(() => readFn());
    SP_REACT.useEffect(() => {
        const handler = (event) => {
            const detail = event.detail;
            if (typeof detail === "boolean") {
                setValue(detail);
                return;
            }
            setValue(readFn());
        };
        window.addEventListener(eventName, handler);
        return () => window.removeEventListener(eventName, handler);
    }, [readFn, eventName]);
    const update = SP_REACT.useCallback((next) => {
        setValue(next);
        persistFn(next);
    }, [persistFn]);
    return [value, update];
};
const useBackgroundMusicSetting = () => useBooleanPreference(readBackgroundMusicSetting, persistBackgroundMusicSetting, BACKGROUND_MUSIC_EVENT);
const useAutoPlaySetting = () => useBooleanPreference(readAutoPlaySetting, persistAutoPlaySetting, AUTO_PLAY_EVENT);
const useAmbientDisableStoreSetting = () => useBooleanPreference(readAmbientDisableStoreSetting, persistAmbientDisableStoreSetting, AMBIENT_DISABLE_STORE_EVENT);
const useGlobalAmbientEnabledSetting = () => useBooleanPreference(readGlobalAmbientEnabledSetting, persistGlobalAmbientEnabledSetting, GLOBAL_AMBIENT_ENABLED_EVENT);
const useStoreTrackEnabledSetting = () => useBooleanPreference(readStoreTrackEnabledSetting, persistStoreTrackEnabledSetting, STORE_TRACK_ENABLED_EVENT);
const useMasterVolumeSetting = () => {
    const [value, setValue] = SP_REACT.useState(() => readMasterVolumeSetting());
    SP_REACT.useEffect(() => {
        const handler = (event) => {
            const parsed = Number.parseFloat(String(event.detail ?? ""));
            setValue(Number.isFinite(parsed)
                ? Math.round(clamp(parsed, 1, 100))
                : readMasterVolumeSetting());
        };
        window.addEventListener(MASTER_VOLUME_EVENT, handler);
        return () => window.removeEventListener(MASTER_VOLUME_EVENT, handler);
    }, []);
    const update = SP_REACT.useCallback((next) => {
        const normalized = Math.round(clamp(next, 1, 100));
        setValue(normalized);
        persistMasterVolumeSetting(normalized);
        applyMasterVolumeToActiveTrack();
    }, []);
    return [value, update];
};
const useAmbientInterruptionModeSetting = () => {
    const [mode, setMode] = SP_REACT.useState(readAmbientInterruptionModeSetting());
    SP_REACT.useEffect(() => {
        const handler = (event) => {
            const detail = event.detail;
            setMode(parseAmbientInterruptionMode(detail));
        };
        window.addEventListener(AMBIENT_INTERRUPTION_MODE_EVENT, handler);
        return () => window.removeEventListener(AMBIENT_INTERRUPTION_MODE_EVENT, handler);
    }, []);
    const update = SP_REACT.useCallback((value) => {
        const normalized = parseAmbientInterruptionMode(value);
        setMode(normalized);
        if (normalized === "stop") {
            clearGlobalAmbientResumeSnapshot();
        }
        persistAmbientInterruptionModeSetting(normalized);
    }, []);
    return [mode, update];
};
const useLaunchStopModeSetting = () => {
    const [mode, setMode] = SP_REACT.useState(readLaunchStopModeSetting());
    SP_REACT.useEffect(() => {
        const handler = (event) => {
            const detail = event.detail;
            setMode(parseLaunchStopMode(detail));
        };
        window.addEventListener(LAUNCH_STOP_MODE_EVENT, handler);
        return () => window.removeEventListener(LAUNCH_STOP_MODE_EVENT, handler);
    }, []);
    const update = SP_REACT.useCallback((value) => {
        const normalized = parseLaunchStopMode(value);
        setMode(normalized);
        persistLaunchStopModeSetting(normalized);
    }, []);
    return [mode, update];
};
const useNowPlayingCardSettings = () => {
    const [settings, setSettings] = SP_REACT.useState({
        enabled: readNowPlayingCardEnabledSetting(),
        anchor: readNowPlayingCardAnchorSetting(),
        offsetX: readNowPlayingCardOffsetXSetting(),
        offsetY: readNowPlayingCardOffsetYSetting(),
        width: readNowPlayingCardWidthSetting(),
    });
    SP_REACT.useEffect(() => {
        const onEnabled = (event) => {
            const detail = event.detail;
            setSettings((prev) => ({ ...prev, enabled: typeof detail === "boolean" ? detail : readNowPlayingCardEnabledSetting() }));
        };
        const onAnchor = (event) => {
            const detail = event.detail;
            setSettings((prev) => ({ ...prev, anchor: parseNowPlayingCardAnchor(detail) }));
        };
        const onOffsetX = (event) => {
            const detail = event.detail;
            const parsed = Number(detail);
            setSettings((prev) => ({
                ...prev,
                offsetX: Number.isFinite(parsed) ? clamp(parsed, -300, 300) : prev.offsetX,
            }));
        };
        const onOffsetY = (event) => {
            const detail = event.detail;
            const parsed = Number(detail);
            setSettings((prev) => ({
                ...prev,
                offsetY: Number.isFinite(parsed) ? clamp(parsed, -300, 300) : prev.offsetY,
            }));
        };
        const onWidth = (event) => {
            const detail = event.detail;
            const parsed = Number(detail);
            setSettings((prev) => ({
                ...prev,
                width: Number.isFinite(parsed) ? clamp(parsed, 220, 620) : prev.width,
            }));
        };
        window.addEventListener(NOW_PLAYING_CARD_ENABLED_EVENT, onEnabled);
        window.addEventListener(NOW_PLAYING_CARD_ANCHOR_EVENT, onAnchor);
        window.addEventListener(NOW_PLAYING_CARD_OFFSET_X_EVENT, onOffsetX);
        window.addEventListener(NOW_PLAYING_CARD_OFFSET_Y_EVENT, onOffsetY);
        window.addEventListener(NOW_PLAYING_CARD_WIDTH_EVENT, onWidth);
        return () => {
            window.removeEventListener(NOW_PLAYING_CARD_ENABLED_EVENT, onEnabled);
            window.removeEventListener(NOW_PLAYING_CARD_ANCHOR_EVENT, onAnchor);
            window.removeEventListener(NOW_PLAYING_CARD_OFFSET_X_EVENT, onOffsetX);
            window.removeEventListener(NOW_PLAYING_CARD_OFFSET_Y_EVENT, onOffsetY);
            window.removeEventListener(NOW_PLAYING_CARD_WIDTH_EVENT, onWidth);
        };
    }, []);
    const update = SP_REACT.useCallback((next) => {
        if (typeof next.enabled === "boolean") {
            persistNowPlayingCardEnabledSetting(next.enabled);
        }
        if (next.anchor) {
            persistNowPlayingCardAnchorSetting(next.anchor);
        }
        if (typeof next.offsetX === "number" && Number.isFinite(next.offsetX)) {
            persistNowPlayingCardOffsetXSetting(next.offsetX);
        }
        if (typeof next.offsetY === "number" && Number.isFinite(next.offsetY)) {
            persistNowPlayingCardOffsetYSetting(next.offsetY);
        }
        if (typeof next.width === "number" && Number.isFinite(next.width)) {
            persistNowPlayingCardWidthSetting(next.width);
        }
    }, []);
    return [settings, update];
};
const Content = () => {
    const { tracks, setTracks, globalTrack, setGlobalTrack, storeTrack, setStoreTrack, } = useTrackState();
    const [library, setLibrary] = SP_REACT.useState([]);
    const [installedLibraryAppIds, setInstalledLibraryAppIds] = SP_REACT.useState(new Set());
    const [autoPlay, setAutoPlay] = useAutoPlaySetting();
    const [globalAmbientEnabled, setGlobalAmbientEnabled] = useGlobalAmbientEnabledSetting();
    const [storeTrackEnabled, setStoreTrackEnabled] = useStoreTrackEnabledSetting();
    const [masterVolume, setMasterVolume] = useMasterVolumeSetting();
    const [ambientDisableStore, setAmbientDisableStore] = useAmbientDisableStoreSetting();
    const [ambientInterruptionMode, setAmbientInterruptionMode] = useAmbientInterruptionModeSetting();
    const [launchStopMode, setLaunchStopMode] = useLaunchStopModeSetting();
    const [backgroundMusic, setBackgroundMusic] = useBackgroundMusicSetting();
    const [nowPlayingCardSettings, updateNowPlayingCardSettings] = useNowPlayingCardSettings();
    const [ytDlpStatus, setYtDlpStatus] = SP_REACT.useState({
        installed: false,
    });
    const [ytDlpBusy, setYtDlpBusy] = SP_REACT.useState(false);
    const [firefoxCookiesBusy, setFirefoxCookiesBusy] = SP_REACT.useState(false);
    const [bulkAssign, setBulkAssign] = SP_REACT.useState({
        running: false,
        stopRequested: false,
        total: 0,
        completed: 0,
        assigned: 0,
        skipped: 0,
        failed: 0,
        currentGame: "",
        message: "",
    });
    const bulkAssignStopRequestedRef = SP_REACT.useRef(false);
    const bulkAssignRunIdRef = SP_REACT.useRef(0);
    const [showMissingGames, setShowMissingGames] = SP_REACT.useState(false);
    const [bulkAssignMode, setBulkAssignMode] = SP_REACT.useState("all");
    const [resolvedMissingNames, setResolvedMissingNames] = SP_REACT.useState({});
    const [failedMissingNameIds, setFailedMissingNameIds] = SP_REACT.useState({});
    const missingNameAttemptsRef = SP_REACT.useRef(new Map());
    const resolvingMissingNameIdsRef = SP_REACT.useRef(new Set());
    const [missingResolveInFlightCount, setMissingResolveInFlightCount] = SP_REACT.useState(0);
    const playback = usePlaybackStateValue();
    const pageRef = SP_REACT.useRef(null);
    const getGameName = SP_REACT.useCallback((appId) => {
        const store = window?.appStore;
        const overview = store?.GetAppOverviewByAppID?.(appId);
        return (overview?.display_name ||
            overview?.localized_name ||
            overview?.name ||
            library.find((game) => game.appid === appId)?.name ||
            tracks[appId]?.filename ||
            getDisplayName(appId));
    }, [tracks, library]);
    const libraryGames = SP_REACT.useMemo(() => {
        const seen = new Set();
        const unique = [];
        for (const game of library) {
            if (!game || !Number.isFinite(game.appid) || game.appid <= 0) {
                continue;
            }
            if (seen.has(game.appid)) {
                continue;
            }
            seen.add(game.appid);
            unique.push(game);
        }
        return unique;
    }, [library]);
    const filteredLibraryGames = SP_REACT.useMemo(() => {
        const isInstalled = (appId) => installedLibraryAppIds.has(appId);
        if (bulkAssignMode === "installed") {
            return libraryGames.filter((game) => isInstalled(game.appid));
        }
        if (bulkAssignMode === "uninstalled") {
            return libraryGames.filter((game) => !isInstalled(game.appid));
        }
        return libraryGames;
    }, [bulkAssignMode, installedLibraryAppIds, libraryGames]);
    const missingGamesStatus = SP_REACT.useMemo(() => {
        const unknownNamePattern = /^App\s+\d+$/i;
        return libraryGames
            .filter((game) => !tracks[game.appid])
            .map((game) => {
            const resolvedName = String(resolvedMissingNames[game.appid] || "").trim();
            const baseName = String(getGameName(game.appid) || game.name || "").trim();
            const fallbackName = resolvedName || baseName;
            const isUnknown = !fallbackName || unknownNamePattern.test(fallbackName);
            const failed = !!failedMissingNameIds[game.appid];
            const status = isUnknown
                ? failed
                    ? "failed"
                    : "pending"
                : "resolved";
            const name = status === "failed"
                ? "Name unavailable"
                : fallbackName;
            return {
                appid: game.appid,
                name,
                status,
            };
        })
            .sort((a, b) => {
            if (a.status !== b.status) {
                if (a.status === "resolved")
                    return -1;
                if (b.status === "resolved")
                    return 1;
                if (a.status === "failed")
                    return 1;
                if (b.status === "failed")
                    return -1;
            }
            return a.name.localeCompare(b.name);
        });
    }, [libraryGames, tracks, getGameName, resolvedMissingNames, failedMissingNameIds]);
    const missingGamesList = SP_REACT.useMemo(() => missingGamesStatus.filter((game) => game.status !== "pending"), [missingGamesStatus]);
    const missingGameNameStats = SP_REACT.useMemo(() => {
        const total = missingGamesStatus.length;
        const resolved = missingGamesStatus.filter((game) => game.status === "resolved").length;
        const failed = missingGamesStatus.filter((game) => game.status === "failed").length;
        const pending = Math.max(0, total - resolved - failed);
        const processed = resolved + failed;
        const percent = total > 0 ? Math.round((processed / total) * 100) : 100;
        return { total, resolved, failed, pending, processed, percent };
    }, [missingGamesStatus]);
    const unresolvedMissingGameIds = SP_REACT.useMemo(() => {
        return missingGamesStatus
            .filter((game) => game.status === "pending")
            .map((game) => game.appid);
    }, [missingGamesStatus]);
    SP_REACT.useEffect(() => {
        const activeMissingIds = new Set(libraryGames
            .filter((game) => !tracks[game.appid])
            .map((game) => game.appid));
        setResolvedMissingNames((prev) => {
            let changed = false;
            const next = {};
            for (const [idRaw, name] of Object.entries(prev)) {
                const appId = Number.parseInt(idRaw, 10);
                if (activeMissingIds.has(appId)) {
                    next[appId] = name;
                }
                else {
                    changed = true;
                }
            }
            return changed ? next : prev;
        });
        setFailedMissingNameIds((prev) => {
            let changed = false;
            const next = {};
            for (const idRaw of Object.keys(prev)) {
                const appId = Number.parseInt(idRaw, 10);
                if (activeMissingIds.has(appId)) {
                    next[appId] = true;
                }
                else {
                    changed = true;
                }
            }
            return changed ? next : prev;
        });
        for (const appId of Array.from(missingNameAttemptsRef.current.keys())) {
            if (!activeMissingIds.has(appId)) {
                missingNameAttemptsRef.current.delete(appId);
            }
        }
        for (const appId of Array.from(resolvingMissingNameIdsRef.current.values())) {
            if (!activeMissingIds.has(appId)) {
                resolvingMissingNameIdsRef.current.delete(appId);
            }
        }
        setMissingResolveInFlightCount(resolvingMissingNameIdsRef.current.size);
    }, [libraryGames, tracks]);
    SP_REACT.useEffect(() => {
        if (!showMissingGames) {
            return;
        }
        let cancelled = false;
        const resolveBatch = async () => {
            if (cancelled) {
                return;
            }
            if (!unresolvedMissingGameIds.length) {
                return;
            }
            const idsToResolve = unresolvedMissingGameIds
                .filter((appId) => !resolvingMissingNameIdsRef.current.has(appId))
                .slice(0, 6);
            if (!idsToResolve.length) {
                return;
            }
            idsToResolve.forEach((appId) => {
                resolvingMissingNameIdsRef.current.add(appId);
            });
            setMissingResolveInFlightCount(resolvingMissingNameIdsRef.current.size);
            try {
                const resolved = await resolveStoreAppNames(idsToResolve);
                if (cancelled || !resolved || typeof resolved !== "object") {
                    return;
                }
                const updates = {};
                const resolvedIdSet = new Set();
                for (const [idRaw, nameRaw] of Object.entries(resolved)) {
                    const appId = Number.parseInt(idRaw, 10);
                    const name = String(nameRaw || "").trim();
                    if (!Number.isFinite(appId) || appId <= 0 || !name) {
                        continue;
                    }
                    updates[appId] = name;
                    resolvedIdSet.add(appId);
                    missingNameAttemptsRef.current.delete(appId);
                }
                const failedNow = [];
                for (const appId of idsToResolve) {
                    if (resolvedIdSet.has(appId)) {
                        continue;
                    }
                    const attempts = (missingNameAttemptsRef.current.get(appId) || 0) + 1;
                    missingNameAttemptsRef.current.set(appId, attempts);
                    if (attempts >= 3) {
                        failedNow.push(appId);
                        missingNameAttemptsRef.current.delete(appId);
                    }
                }
                if (Object.keys(updates).length) {
                    setResolvedMissingNames((prev) => ({
                        ...prev,
                        ...updates,
                    }));
                }
                if (Object.keys(updates).length || failedNow.length) {
                    setFailedMissingNameIds((prev) => {
                        const next = { ...prev };
                        for (const appId of Object.keys(updates).map((id) => Number(id))) {
                            delete next[appId];
                        }
                        for (const appId of failedNow) {
                            next[appId] = true;
                        }
                        return next;
                    });
                }
            }
            catch (error) {
                console.error("[ThemeDeck] failed to resolve missing game names", error);
            }
            finally {
                idsToResolve.forEach((appId) => resolvingMissingNameIdsRef.current.delete(appId));
                setMissingResolveInFlightCount(resolvingMissingNameIdsRef.current.size);
            }
        };
        void resolveBatch();
        const intervalId = window.setInterval(() => {
            void resolveBatch();
        }, 1800);
        return () => {
            cancelled = true;
            window.clearInterval(intervalId);
        };
    }, [showMissingGames, unresolvedMissingGameIds]);
    const loadLibrary = SP_REACT.useCallback(async () => {
        try {
            setInstalledLibraryAppIds(new Set());
            const byId = new Map();
            const detectedInstalledAppIds = new Set();
            const addEntry = (entry, fallbackId) => {
                const fallbackAppId = Number.parseInt(String(fallbackId ?? ""), 10);
                let appid = Number.NaN;
                let nameCandidate;
                if (entry && typeof entry === "object") {
                    const appidRaw = entry?.appid ??
                        entry?.app_id ??
                        entry?.unAppID ??
                        entry?.nAppID ??
                        entry?.id ??
                        fallbackId;
                    appid = Number.parseInt(String(appidRaw ?? ""), 10);
                    nameCandidate =
                        entry?.display_name ||
                            entry?.localized_name ||
                            entry?.name ||
                            entry?.strTitle ||
                            entry?.title;
                }
                else if (typeof entry === "number" || typeof entry === "bigint") {
                    appid = Number(entry);
                }
                else if (typeof entry === "string") {
                    const entryAsId = Number.parseInt(entry, 10);
                    if (Number.isFinite(entryAsId) && entryAsId > 0) {
                        appid = entryAsId;
                    }
                    else if (Number.isFinite(fallbackAppId) && fallbackAppId > 0) {
                        appid = fallbackAppId;
                        nameCandidate = entry;
                    }
                }
                else if (Number.isFinite(fallbackAppId) && fallbackAppId > 0) {
                    appid = fallbackAppId;
                }
                if (!Number.isFinite(appid) || appid <= 0) {
                    return;
                }
                if (LIBRARY_EXCLUDED_APP_IDS.has(appid)) {
                    return;
                }
                const overview = appStore?.GetAppOverviewByAppID?.(appid) ||
                    appStore?.GetAppOverviewByGameID?.(appid);
                const appType = Number(overview?.app_type ?? entry?.app_type ?? NaN);
                const isDlc = Number.isFinite(appType) && (appType & (1 << 5)) !== 0;
                if (isDlc) {
                    return;
                }
                if (overview?.visible_in_game_list === false) {
                    return;
                }
                const installed = isInstalledAppOverview(overview);
                const name = String(overview?.display_name ||
                    overview?.localized_name ||
                    overview?.name ||
                    nameCandidate ||
                    getDisplayName(appid) ||
                    `App ${appid}`);
                const existing = byId.get(appid);
                if (!existing || existing.name.startsWith("App ")) {
                    byId.set(appid, { appid, name });
                }
                if (installed) {
                    detectedInstalledAppIds.add(appid);
                }
            };
            const addCollection = (raw) => {
                if (!raw) {
                    return;
                }
                if (Array.isArray(raw)) {
                    raw.forEach((entry) => addEntry(entry));
                    return;
                }
                if (raw instanceof Set) {
                    raw.forEach((value) => addEntry(value));
                    return;
                }
                if (raw instanceof Map) {
                    raw.forEach((value, key) => addEntry(value, key));
                    return;
                }
                if (typeof raw === "object") {
                    Object.entries(raw).forEach(([key, value]) => addEntry(value, key));
                    addEntry(raw);
                }
            };
            const steamApps = window?.SteamClient?.Apps;
            const appStore = window?.appStore;
            const bootstrap = steamApps?.GetLibraryBootstrapData?.() ??
                appStore?.GetLibraryBootstrapData?.();
            addCollection(bootstrap?.library?.apps);
            addCollection(bootstrap?.apps);
            addCollection(bootstrap?.rgApps);
            addCollection(appStore?.m_mapAppOverview);
            addCollection(appStore?.m_mapAppData);
            addCollection(appStore?.m_mapOwnedApps);
            addCollection(appStore?.m_mapApps);
            addCollection(appStore?.m_rgApps);
            addCollection(appStore?.m_rgAppData);
            addCollection(appStore?.m_rgAppOverviews);
            addCollection(appStore?.m_rgOwnedApps);
            try {
                const ownedResponse = await Promise.resolve(steamApps?.GetOwnedGames?.());
                addCollection(ownedResponse?.apps);
                addCollection(ownedResponse?.rgApps);
                addCollection(ownedResponse?.games);
                addCollection(ownedResponse?.rgGames);
            }
            catch (_ignored) {
                // no-op
            }
            try {
                const backendLibrary = await getSteamLibraryGames();
                addCollection(backendLibrary?.games);
                const backendInstalledIds = Array.isArray(backendLibrary?.installed_app_ids)
                    ? backendLibrary.installed_app_ids
                    : [];
                backendInstalledIds.forEach((rawAppId) => {
                    const appId = Number.parseInt(String(rawAppId ?? ""), 10);
                    if (Number.isFinite(appId) && appId > 0) {
                        detectedInstalledAppIds.add(appId);
                    }
                });
                logClient("info", "library_backend_scan", {
                    games: Array.isArray(backendLibrary?.games) ? backendLibrary.games.length : 0,
                    installed: backendInstalledIds.length,
                });
            }
            catch (error) {
                console.error("[ThemeDeck] backend library scan failed", error);
                logClient("warning", "library_backend_scan_failed", {
                    error: getErrorMessage(error, "Unknown library scan error"),
                });
            }
            const games = Array.from(byId.values()).sort((a, b) => a.name.localeCompare(b.name));
            setLibrary(games);
            setInstalledLibraryAppIds(detectedInstalledAppIds);
            console.info("[ThemeDeck] library detection count", games.length);
            logClient("info", "library_detection_count", {
                games: games.length,
                installed: detectedInstalledAppIds.size,
            });
        }
        catch (error) {
            console.error("[ThemeDeck] library load failed", error);
        }
    }, []);
    SP_REACT.useEffect(() => {
        void loadLibrary();
        const intervalId = window.setInterval(() => {
            void loadLibrary();
        }, 5000);
        const timeoutId = window.setTimeout(() => {
            window.clearInterval(intervalId);
        }, 30000);
        return () => {
            window.clearInterval(intervalId);
            window.clearTimeout(timeoutId);
        };
    }, [loadLibrary]);
    const refreshYtDlpStatus = SP_REACT.useCallback(async () => {
        try {
            const status = await getYtDlpStatus();
            setYtDlpStatus(status);
        }
        catch (error) {
            console.error("[ThemeDeck] yt-dlp status failed", error);
        }
    }, []);
    SP_REACT.useEffect(() => {
        refreshYtDlpStatus();
    }, [refreshYtDlpStatus]);
    const handleFirefoxCookiesChange = async (enabled) => {
        if (firefoxCookiesBusy) {
            return;
        }
        const previous = Boolean(ytDlpStatus.firefox_cookies_enabled);
        setFirefoxCookiesBusy(true);
        setYtDlpStatus((current) => ({
            ...current,
            cookies_browser: enabled ? "firefox" : "",
            firefox_cookies_enabled: enabled,
        }));
        try {
            const status = await setYouTubeFirefoxCookies(enabled);
            setYtDlpStatus(status);
        }
        catch (error) {
            console.error("[ThemeDeck] Firefox cookie setting failed", error);
            setYtDlpStatus((current) => ({
                ...current,
                cookies_browser: previous ? "firefox" : "",
                firefox_cookies_enabled: previous,
            }));
            toaster.toast({
                title: "ThemeDeck",
                body: `Failed to save Firefox cookie setting: ${getErrorMessage(error, "Unknown settings error")}`,
            });
        }
        finally {
            setFirefoxCookiesBusy(false);
        }
    };
    const handleUpdateYtDlp = async () => {
        if (ytDlpBusy) {
            return;
        }
        logClient("info", "yt_dlp_update_button_pressed", {
            installed: ytDlpStatus.installed,
            version: ytDlpStatus.version || "",
            source: ytDlpStatus.source || "",
            path: ytDlpStatus.path || "",
        });
        setYtDlpBusy(true);
        toaster.toast({
            title: "ThemeDeck",
            body: "Updating YouTube support (yt-dlp and Deno). This can take a minute.",
        });
        try {
            const status = await updateYtDlp();
            setYtDlpStatus(status);
            logClient("info", "yt_dlp_update_success", {
                version: status.version || "",
                source: status.source || "",
                path: status.path || "",
                denoVersion: status.deno_version || "",
                denoPath: status.deno_path || "",
            });
            toaster.toast({
                title: "ThemeDeck",
                body: `YouTube support ready (yt-dlp ${formatYtDlpVersion(status.version) || "latest"}, Deno ${status.deno_version || "ready"})`,
            });
        }
        catch (error) {
            console.error("[ThemeDeck] update yt-dlp failed", error);
            logClient("error", "yt_dlp_update_failed", {
                error: getErrorMessage(error, "Unknown update error"),
            });
            toaster.toast({
                title: "ThemeDeck",
                body: `Failed to update YouTube support: ${getErrorMessage(error, "Unknown update error")}`,
            });
        }
        finally {
            setYtDlpBusy(false);
            refreshYtDlpStatus();
        }
    };
    const handleStopBulkAssign = SP_REACT.useCallback(() => {
        if (!bulkAssign.running) {
            return;
        }
        bulkAssignStopRequestedRef.current = true;
        setBulkAssign((prev) => ({
            ...prev,
            stopRequested: true,
            message: "Stopping after current operation...",
        }));
    }, [bulkAssign.running]);
    const handleBulkAssign = SP_REACT.useCallback(async (mode) => {
        if (bulkAssign.running || ytDlpBusy) {
            return;
        }
        setBulkAssignMode(mode);
        if (!ytDlpStatus.ready) {
            toaster.toast({ title: "ThemeDeck", body: "YouTube support is not ready. Use Update YouTube support first." });
            return;
        }
        if (!libraryGames.length) {
            toaster.toast({
                title: "ThemeDeck",
                body: "No games found in library.",
            });
            return;
        }
        let latestTracks = tracks;
        try {
            latestTracks = normalizeTracks(await fetchTracks());
        }
        catch (_ignored) {
            // Keep using current in-memory tracks if refresh fails.
        }
        const scopedGames = mode === "installed"
            ? libraryGames.filter((game) => installedLibraryAppIds.has(game.appid))
            : mode === "uninstalled"
                ? libraryGames.filter((game) => !installedLibraryAppIds.has(game.appid))
                : libraryGames;
        const allMissingGames = scopedGames.filter((game) => !latestTracks[game.appid]);
        if (!allMissingGames.length) {
            const modeLabel = mode === "installed"
                ? "installed games"
                : mode === "uninstalled"
                    ? "uninstalled games"
                    : "library games";
            toaster.toast({
                title: "ThemeDeck",
                body: `No ${modeLabel} are missing assigned music.`,
            });
            return;
        }
        const unknownNamePattern = /^App\s+\d+$/i;
        const resolvedNameById = new Map();
        for (const game of allMissingGames) {
            const baseName = getGameName(game.appid) || game.name || `App ${game.appid}`;
            if (baseName && !unknownNamePattern.test(baseName.trim())) {
                resolvedNameById.set(game.appid, baseName);
            }
        }
        const unresolvedIds = allMissingGames
            .map((game) => game.appid)
            .filter((appId) => !resolvedNameById.has(appId));
        if (unresolvedIds.length) {
            try {
                const resolvedFromStore = await resolveStoreAppNames(unresolvedIds);
                for (const [idRaw, nameRaw] of Object.entries(resolvedFromStore || {})) {
                    const appId = Number.parseInt(idRaw, 10);
                    const name = String(nameRaw || "").trim();
                    if (!Number.isFinite(appId) || appId <= 0 || !name) {
                        continue;
                    }
                    resolvedNameById.set(appId, name);
                }
            }
            catch (error) {
                console.error("[ThemeDeck] resolve store app names failed", error);
            }
        }
        const getSearchName = (game) => (resolvedNameById.get(game.appid) ||
            getGameName(game.appid) ||
            game.name ||
            `App ${game.appid}`);
        const missingGames = allMissingGames;
        const unknownNameCount = allMissingGames.filter((game) => unknownNamePattern.test(getSearchName(game).trim())).length;
        const runId = Date.now();
        bulkAssignRunIdRef.current = runId;
        bulkAssignStopRequestedRef.current = false;
        let completed = 0;
        let assigned = 0;
        let skipped = 0;
        let failed = 0;
        setBulkAssign({
            running: true,
            stopRequested: false,
            total: missingGames.length,
            completed: 0,
            assigned: 0,
            skipped: 0,
            failed: 0,
            currentGame: "",
            message: unknownNameCount > 0
                ? `Preparing bulk assignment... (${unknownNameCount} unnamed games will still be attempted)`
                : "Preparing bulk assignment...",
        });
        for (const game of missingGames) {
            if (bulkAssignRunIdRef.current !== runId ||
                bulkAssignStopRequestedRef.current) {
                break;
            }
            const gameName = getSearchName(game);
            const isUnknownName = unknownNamePattern.test(gameName.trim());
            const baseSearchName = isUnknownName ? `Steam app ${game.appid}` : gameName;
            const queryCandidates = Array.from(new Set(isUnknownName
                ? [
                    `Steam app ${game.appid} soundtrack`,
                    `App ${game.appid} soundtrack`,
                    `App ${game.appid} game music`,
                ]
                : [
                    `${baseSearchName} soundtrack`,
                    `${baseSearchName} OST`,
                    `${baseSearchName} theme`,
                    `${baseSearchName} game music`,
                    baseSearchName,
                ]));
            try {
                latestTracks = normalizeTracks(await fetchTracks());
            }
            catch (_ignored) {
                latestTracks = tracks;
            }
            if (latestTracks[game.appid]) {
                completed += 1;
                skipped += 1;
                setBulkAssign((prev) => ({
                    ...prev,
                    completed,
                    skipped,
                    currentGame: gameName,
                    message: `Skipped ${gameName} (already assigned).`,
                }));
                continue;
            }
            const candidateResults = [];
            const seenVideoIds = new Set();
            let hadSearchError = false;
            let searchErrorSummary = "";
            for (const query of queryCandidates) {
                if (bulkAssignRunIdRef.current !== runId ||
                    bulkAssignStopRequestedRef.current) {
                    break;
                }
                setBulkAssign((prev) => ({
                    ...prev,
                    currentGame: gameName,
                    message: `Searching YouTube for ${gameName} (${query})...`,
                }));
                try {
                    const response = await searchYouTube(query, 5);
                    const results = response?.results || [];
                    for (const result of results) {
                        if (!result?.id || seenVideoIds.has(result.id)) {
                            continue;
                        }
                        seenVideoIds.add(result.id);
                        candidateResults.push(result);
                        if (candidateResults.length >= 8) {
                            break;
                        }
                    }
                    if (candidateResults.length >= 3) {
                        break;
                    }
                }
                catch (error) {
                    hadSearchError = true;
                    searchErrorSummary = getErrorMessage(error, "Unknown search error");
                }
            }
            if (bulkAssignRunIdRef.current !== runId ||
                bulkAssignStopRequestedRef.current) {
                break;
            }
            if (!candidateResults.length) {
                completed += 1;
                if (hadSearchError) {
                    failed += 1;
                }
                else {
                    skipped += 1;
                }
                setBulkAssign((prev) => ({
                    ...prev,
                    completed,
                    skipped,
                    failed,
                    currentGame: gameName,
                    message: hadSearchError
                        ? `Search failed for ${gameName}: ${searchErrorSummary}`
                        : `No eligible YouTube results for ${gameName}.`,
                }));
                continue;
            }
            try {
                latestTracks = normalizeTracks(await fetchTracks());
            }
            catch (_ignored) {
                latestTracks = tracks;
            }
            if (latestTracks[game.appid]) {
                completed += 1;
                skipped += 1;
                setBulkAssign((prev) => ({
                    ...prev,
                    completed,
                    skipped,
                    currentGame: gameName,
                    message: `Skipped ${gameName} (already assigned).`,
                }));
                continue;
            }
            let assignedCurrentGame = false;
            let lastDownloadError = "";
            for (let index = 0; index < candidateResults.length; index += 1) {
                if (bulkAssignRunIdRef.current !== runId ||
                    bulkAssignStopRequestedRef.current) {
                    break;
                }
                const result = candidateResults[index];
                setBulkAssign((prev) => ({
                    ...prev,
                    currentGame: gameName,
                    message: `Downloading match ${index + 1}/${candidateResults.length} for ${gameName}...`,
                }));
                try {
                    const response = await downloadYouTubeAudio(game.appid, result.webpage_url);
                    const normalized = normalizeTracks(response?.tracks);
                    latestTracks = normalized;
                    setTracks(normalized);
                    latestTracksForAutoPlay = normalized;
                    window.dispatchEvent(new Event(TRACKS_UPDATED_EVENT));
                    assigned += 1;
                    completed += 1;
                    assignedCurrentGame = true;
                    setBulkAssign((prev) => ({
                        ...prev,
                        completed,
                        assigned,
                        currentGame: gameName,
                        message: `Assigned ${gameName}.`,
                    }));
                    break;
                }
                catch (error) {
                    lastDownloadError = getErrorMessage(error, "Unknown download error");
                }
            }
            if (!assignedCurrentGame) {
                completed += 1;
                failed += 1;
                setBulkAssign((prev) => ({
                    ...prev,
                    completed,
                    failed,
                    currentGame: gameName,
                    message: `All download attempts failed for ${gameName}: ${lastDownloadError || "No usable results"}`,
                }));
            }
        }
        if (bulkAssignRunIdRef.current !== runId) {
            return;
        }
        const wasStopped = bulkAssignStopRequestedRef.current;
        bulkAssignStopRequestedRef.current = false;
        setBulkAssign((prev) => ({
            ...prev,
            running: false,
            stopRequested: false,
            currentGame: "",
            message: wasStopped
                ? `Stopped. Assigned ${assigned}, skipped ${skipped}, failed ${failed}.`
                : `Done. Assigned ${assigned}, skipped ${skipped}, failed ${failed}.`,
        }));
        toaster.toast({
            title: "ThemeDeck",
            body: wasStopped
                ? `Bulk assign stopped. Assigned ${assigned}, skipped ${skipped}, failed ${failed}.`
                : `Bulk assign complete. Assigned ${assigned}, skipped ${skipped}, failed ${failed}.`,
        });
    }, [
        bulkAssign.running,
        installedLibraryAppIds,
        getGameName,
        libraryGames,
        tracks,
        ytDlpBusy,
        ytDlpStatus.ready,
        setTracks,
    ]);
    const handleGlobalPreviewToggle = () => {
        if (!globalTrack)
            return;
        if (playback.appId === GLOBAL_AMBIENT_APP_ID &&
            playback.status === "playing") {
            stopPlayback(false, "handleGlobalPreviewToggle_manualPause");
            return;
        }
        playTrack({
            appId: GLOBAL_AMBIENT_APP_ID,
            path: globalTrack.path,
            filename: globalTrack.filename,
            volume: globalTrack.volume,
            startOffset: globalTrack.startOffset,
            loop: globalTrack.loop,
        }, "manual");
    };
    const handleGlobalVolumeChange = async (value) => {
        if (!globalTrack)
            return;
        const normalizedVolume = clamp(value / 100);
        const nextGlobal = { ...globalTrack, volume: normalizedVolume };
        setGlobalTrack(nextGlobal);
        latestGlobalTrackForAutoPlay = nextGlobal;
        applyVolumeToActiveTrack(GLOBAL_AMBIENT_APP_ID, normalizedVolume);
        try {
            const updated = await updateGlobalVolume(normalizedVolume);
            const normalized = normalizeGlobalTrack(updated);
            setGlobalTrack(normalized);
            latestGlobalTrackForAutoPlay = normalized;
            window.dispatchEvent(new Event(TRACKS_UPDATED_EVENT));
            scheduleAutoPlaybackFromContext();
        }
        catch (error) {
            console.error("[ThemeDeck] global volume update failed", error);
            toaster.toast({
                title: "ThemeDeck",
                body: "Couldn't save global track volume",
            });
        }
    };
    const handleGlobalStartOffsetChange = async (value) => {
        if (!globalTrack)
            return;
        const normalizedOffset = clamp(value, 0, 30);
        const nextGlobal = { ...globalTrack, startOffset: normalizedOffset };
        setGlobalTrack(nextGlobal);
        latestGlobalTrackForAutoPlay = nextGlobal;
        applyStartOffsetToActiveTrack(GLOBAL_AMBIENT_APP_ID, normalizedOffset);
        try {
            const updated = await updateGlobalStartOffset(normalizedOffset);
            const normalized = normalizeGlobalTrack(updated);
            setGlobalTrack(normalized);
            latestGlobalTrackForAutoPlay = normalized;
            window.dispatchEvent(new Event(TRACKS_UPDATED_EVENT));
            scheduleAutoPlaybackFromContext();
        }
        catch (error) {
            console.error("[ThemeDeck] global start offset update failed", error);
            toaster.toast({
                title: "ThemeDeck",
                body: "Couldn't save global song start truncation",
            });
        }
    };
    const handleGlobalLoopChange = async (value) => {
        if (!globalTrack)
            return;
        const nextGlobal = { ...globalTrack, loop: value };
        setGlobalTrack(nextGlobal);
        latestGlobalTrackForAutoPlay = nextGlobal;
        applyLoopToActiveTrack(GLOBAL_AMBIENT_APP_ID, value);
        try {
            const updated = await updateGlobalLoop(value);
            const normalized = normalizeGlobalTrack(updated);
            setGlobalTrack(normalized);
            latestGlobalTrackForAutoPlay = normalized;
            window.dispatchEvent(new Event(TRACKS_UPDATED_EVENT));
            scheduleAutoPlaybackFromContext();
        }
        catch (error) {
            console.error("[ThemeDeck] global loop update failed", error);
            toaster.toast({
                title: "ThemeDeck",
                body: "Couldn't save global track loop setting",
            });
        }
    };
    const handleRemoveGlobalTrack = async () => {
        if (!globalTrack)
            return;
        try {
            const removedPath = globalTrack.path;
            const updated = await deleteGlobalTrack();
            const normalized = normalizeTracks(updated);
            setTracks(normalized);
            setGlobalTrack(null);
            latestTracksForAutoPlay = normalized;
            latestGlobalTrackForAutoPlay = null;
            clearGlobalAmbientResumeSnapshot();
            clearAudioCache(removedPath);
            if (playback.appId === GLOBAL_AMBIENT_APP_ID) {
                stopPlayback(true, "handleRemoveGlobalTrack");
            }
            window.dispatchEvent(new Event(TRACKS_UPDATED_EVENT));
            scheduleAutoPlaybackFromContext();
        }
        catch (error) {
            console.error("[ThemeDeck] remove global track failed", error);
            toaster.toast({
                title: "ThemeDeck",
                body: "Failed to remove global track",
            });
        }
    };
    const handleStorePreviewToggle = () => {
        if (!storeTrack)
            return;
        if (playback.appId === STORE_TRACK_APP_ID && playback.status === "playing") {
            stopPlayback(false, "handleStorePreviewToggle_manualPause");
            return;
        }
        playTrack({
            appId: STORE_TRACK_APP_ID,
            path: storeTrack.path,
            filename: storeTrack.filename,
            volume: storeTrack.volume,
            startOffset: storeTrack.startOffset,
            loop: storeTrack.loop,
        }, "manual");
    };
    const handleStoreVolumeChange = async (value) => {
        if (!storeTrack)
            return;
        const normalizedVolume = clamp(value / 100);
        const nextStore = { ...storeTrack, volume: normalizedVolume };
        setStoreTrack(nextStore);
        latestStoreTrackForAutoPlay = nextStore;
        applyVolumeToActiveTrack(STORE_TRACK_APP_ID, normalizedVolume);
        try {
            const updated = await updateStoreVolume(normalizedVolume);
            const normalized = normalizeGlobalTrack(updated);
            setStoreTrack(normalized);
            latestStoreTrackForAutoPlay = normalized;
            window.dispatchEvent(new Event(TRACKS_UPDATED_EVENT));
            scheduleAutoPlaybackFromContext();
        }
        catch (error) {
            console.error("[ThemeDeck] store volume update failed", error);
            toaster.toast({
                title: "ThemeDeck",
                body: "Couldn't save store track volume",
            });
        }
    };
    const handleStoreStartOffsetChange = async (value) => {
        if (!storeTrack)
            return;
        const normalizedOffset = clamp(value, 0, 30);
        const nextStore = { ...storeTrack, startOffset: normalizedOffset };
        setStoreTrack(nextStore);
        latestStoreTrackForAutoPlay = nextStore;
        applyStartOffsetToActiveTrack(STORE_TRACK_APP_ID, normalizedOffset);
        try {
            const updated = await updateStoreStartOffset(normalizedOffset);
            const normalized = normalizeGlobalTrack(updated);
            setStoreTrack(normalized);
            latestStoreTrackForAutoPlay = normalized;
            window.dispatchEvent(new Event(TRACKS_UPDATED_EVENT));
            scheduleAutoPlaybackFromContext();
        }
        catch (error) {
            console.error("[ThemeDeck] store start offset update failed", error);
            toaster.toast({
                title: "ThemeDeck",
                body: "Couldn't save store song start truncation",
            });
        }
    };
    const handleStoreLoopChange = async (value) => {
        if (!storeTrack)
            return;
        const nextStore = { ...storeTrack, loop: value };
        setStoreTrack(nextStore);
        latestStoreTrackForAutoPlay = nextStore;
        applyLoopToActiveTrack(STORE_TRACK_APP_ID, value);
        try {
            const updated = await updateStoreLoop(value);
            const normalized = normalizeGlobalTrack(updated);
            setStoreTrack(normalized);
            latestStoreTrackForAutoPlay = normalized;
            window.dispatchEvent(new Event(TRACKS_UPDATED_EVENT));
            scheduleAutoPlaybackFromContext();
        }
        catch (error) {
            console.error("[ThemeDeck] store loop update failed", error);
            toaster.toast({
                title: "ThemeDeck",
                body: "Couldn't save store track loop setting",
            });
        }
    };
    const handleRemoveStoreTrack = async () => {
        if (!storeTrack)
            return;
        try {
            const removedPath = storeTrack.path;
            const updated = await deleteStoreTrack();
            const normalized = normalizeTracks(updated);
            setTracks(normalized);
            setStoreTrack(null);
            latestTracksForAutoPlay = normalized;
            latestStoreTrackForAutoPlay = null;
            clearAudioCache(removedPath);
            if (playback.appId === STORE_TRACK_APP_ID) {
                stopPlayback(true, "handleRemoveStoreTrack");
            }
            window.dispatchEvent(new Event(TRACKS_UPDATED_EVENT));
            scheduleAutoPlaybackFromContext();
        }
        catch (error) {
            console.error("[ThemeDeck] remove store track failed", error);
            toaster.toast({
                title: "ThemeDeck",
                body: "Failed to remove store track",
            });
        }
    };
    SP_REACT.useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            focusFirstInteractiveElement(pageRef.current, "button, [role='button'], [role='radio'], input, textarea, select, [tabindex]:not([tabindex='-1'])");
        }, 0);
        return () => window.clearTimeout(timeoutId);
    }, []);
    return (window.SP_REACT.createElement(DFL.ScrollPanel, null,
        window.SP_REACT.createElement("div", { ref: pageRef, className: "themedeck-main", style: {
                paddingBottom: "1.5rem",
                paddingRight: "0.85rem",
                paddingLeft: "0.25rem",
                width: "100%",
                maxWidth: "100%",
                boxSizing: "border-box",
                overflowX: "hidden",
            } },
            window.SP_REACT.createElement("style", null, `
        .themedeck-main,
        .themedeck-main * {
          min-width: 0 !important;
          box-sizing: border-box !important;
        }
        .themedeck-main .themedeck-fit {
          width: calc(100% - 0.35rem) !important;
          max-width: calc(100% - 0.35rem) !important;
          min-width: 0 !important;
          margin-right: auto !important;
          box-sizing: border-box !important;
        }
        .themedeck-main .themedeck-wrap {
          white-space: normal !important;
          overflow-wrap: anywhere !important;
          word-break: break-word !important;
        }
        .themedeck-main [class*="PanelSectionRow"] {
          max-width: 100% !important;
          width: 100% !important;
          min-width: 0 !important;
        }
        .themedeck-main [class*="PanelSectionRow"] > * {
          max-width: 100% !important;
          min-width: 0 !important;
        }
        .themedeck-main [class*="FieldLabel"],
        .themedeck-main [class*="FieldDescription"],
        .themedeck-main [class*="ValueSuffix"],
        .themedeck-main [class*="Value"] {
          white-space: normal !important;
          overflow-wrap: anywhere !important;
          word-break: break-word !important;
        }
      `),
            window.SP_REACT.createElement(DFL.PanelSection, null,
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement("div", { style: { width: "100%", paddingTop: "0.2rem" } },
                        window.SP_REACT.createElement("div", { style: { fontSize: "0.95rem", fontWeight: 700 } },
                            "Latest change: ",
                            BUILD_LABEL.replace(/^ThemeDeck Build\s*/, "")),
                        window.SP_REACT.createElement("div", { style: { fontSize: "0.8rem", opacity: 0.75, marginTop: "0.15rem" } },
                            "Build ID: ",
                            BUILD_ID),
                        window.SP_REACT.createElement("div", { style: { fontSize: "0.86rem", opacity: 0.88, marginTop: "0.25rem" } }, "To assign music tracks, go to a game's page, select the \"gear\" icon, then \"Choose Music...\""),
                        window.SP_REACT.createElement("hr", { style: { margin: "0.4rem 0" } })))),
            window.SP_REACT.createElement("div", { style: { marginTop: "-0.75rem" } },
                window.SP_REACT.createElement(DFL.PanelSection, null,
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement(DFL.ToggleField, { checked: autoPlay, label: "Auto play on game page", description: "Start music as soon as you open a game's details view.", onChange: (value) => setAutoPlay(value) })),
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement("div", { style: { width: "100%" } },
                            window.SP_REACT.createElement("div", { style: { fontWeight: 600 } }, "Stop music after pressing Play"),
                            window.SP_REACT.createElement("div", { style: { opacity: 0.8, fontSize: "0.85rem" } }, "Choose when ThemeDeck music should stop during game launch:"),
                            window.SP_REACT.createElement("div", { style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "0.35rem",
                                    marginTop: "0.45rem",
                                }, role: "radiogroup", "aria-label": "Stop music timing on launch" }, [
                                {
                                    value: "launch_start",
                                    label: "At launch start",
                                },
                                {
                                    value: "game_started",
                                    label: "At launch finish",
                                },
                            ].map((option) => (window.SP_REACT.createElement("button", { key: option.value, className: "DialogButton themedeck-fit themedeck-wrap", onClick: () => setLaunchStopMode(option.value), role: "radio", "aria-checked": launchStopMode === option.value, style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                    justifyContent: "flex-start",
                                    width: "100%",
                                    boxSizing: "border-box",
                                    whiteSpace: "normal",
                                    textAlign: "left",
                                    fontSize: "0.92rem",
                                    paddingRight: "0.65rem",
                                    paddingLeft: "0.65rem",
                                    border: launchStopMode === option.value
                                        ? "1px solid rgba(120, 180, 255, 0.85)"
                                        : undefined,
                                } },
                                window.SP_REACT.createElement("span", { style: { minWidth: "1.4rem", textAlign: "center" } }, launchStopMode === option.value ? "(x)" : "( )"),
                                window.SP_REACT.createElement("span", null, option.label))))))),
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement(DFL.ToggleField, { checked: backgroundMusic, label: "Allow music while games/apps run in the background", description: "Resume music when browsing Steam while a game or app is still running. Stops when you return to the game.", onChange: setBackgroundMusic })),
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement(DFL.ToggleField, { checked: nowPlayingCardSettings.enabled, label: "Show game-page now playing card", description: "Displays artist/track while game music is playing.", onChange: (value) => updateNowPlayingCardSettings({ enabled: value }) })),
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement("div", { style: { width: "100%" } },
                            window.SP_REACT.createElement("div", { style: { fontWeight: 600 } }, "Now playing card anchor"),
                            window.SP_REACT.createElement("div", { style: { opacity: 0.8, fontSize: "0.85rem" } }, "Choose where the card starts before fine-tuning offsets."),
                            window.SP_REACT.createElement("div", { style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "0.35rem",
                                    marginTop: "0.45rem",
                                }, role: "radiogroup", "aria-label": "Now playing card anchor" }, [
                                { value: "top_left", label: "Top left" },
                                { value: "top_right", label: "Top right" },
                                { value: "bottom_left", label: "Bottom left" },
                                { value: "bottom_right", label: "Bottom right" },
                            ].map((option) => (window.SP_REACT.createElement("button", { key: option.value, className: "DialogButton themedeck-fit themedeck-wrap", onClick: () => updateNowPlayingCardSettings({ anchor: option.value }), role: "radio", "aria-checked": nowPlayingCardSettings.anchor === option.value, style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                    justifyContent: "flex-start",
                                    width: "100%",
                                    boxSizing: "border-box",
                                    whiteSpace: "normal",
                                    textAlign: "left",
                                    fontSize: "0.92rem",
                                    paddingRight: "0.65rem",
                                    paddingLeft: "0.65rem",
                                    border: nowPlayingCardSettings.anchor === option.value
                                        ? "1px solid rgba(120, 180, 255, 0.85)"
                                        : undefined,
                                } },
                                window.SP_REACT.createElement("span", { style: { minWidth: "1.4rem", textAlign: "center" } }, nowPlayingCardSettings.anchor === option.value ? "(x)" : "( )"),
                                window.SP_REACT.createElement("span", null, option.label))))),
                            window.SP_REACT.createElement("div", { style: { marginTop: "0.35rem" } },
                                window.SP_REACT.createElement(DFL.SliderField, { value: Math.round(nowPlayingCardSettings.offsetX), label: "Horizontal offset", min: -300, max: 300, step: 1, valueSuffix: "px", showValue: true, onChange: (value) => updateNowPlayingCardSettings({ offsetX: clamp(value, -300, 300) }) })),
                            window.SP_REACT.createElement("div", { style: { marginTop: "0.35rem" } },
                                window.SP_REACT.createElement(DFL.SliderField, { value: Math.round(nowPlayingCardSettings.offsetY), label: "Vertical offset", min: -300, max: 300, step: 1, valueSuffix: "px", showValue: true, onChange: (value) => updateNowPlayingCardSettings({ offsetY: clamp(value, -300, 300) }) })),
                            window.SP_REACT.createElement("div", { style: { marginTop: "0.35rem" } },
                                window.SP_REACT.createElement(DFL.SliderField, { value: Math.round(nowPlayingCardSettings.width), label: "Card max width", min: 220, max: 620, step: 5, valueSuffix: "px", showValue: true, onChange: (value) => updateNowPlayingCardSettings({ width: clamp(value, 220, 620) }) })))),
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement(DFL.ToggleField, { checked: globalAmbientEnabled, label: "Enable global/ambient track", description: "Keep global track assigned, but toggle its playback on non-game pages.", onChange: (value) => {
                                setGlobalAmbientEnabled(value);
                                scheduleAutoPlaybackFromContext();
                            } })),
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement(DFL.ToggleField, { checked: storeTrackEnabled, label: "Enable store track", description: "Keep store track assigned, but toggle its playback on store pages.", onChange: (value) => {
                                setStoreTrackEnabled(value);
                                scheduleAutoPlaybackFromContext();
                            } })),
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement(DFL.ToggleField, { checked: ambientDisableStore, label: "Disable global/ambient track while in game store", description: "When enabled, global ambient music is muted on store pages.", onChange: (value) => {
                                setAmbientDisableStore(value);
                                scheduleAutoPlaybackFromContext();
                            } })),
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement("div", { style: { width: "100%" } },
                            window.SP_REACT.createElement("div", { style: { fontWeight: 600 } }, "Global/ambient interruption behavior"),
                            window.SP_REACT.createElement("div", { style: { opacity: 0.8, fontSize: "0.85rem" } }, "When game/store music interrupts global ambient:"),
                            window.SP_REACT.createElement("div", { style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "0.35rem",
                                    marginTop: "0.45rem",
                                }, role: "radiogroup", "aria-label": "Global ambient interruption behavior" }, [
                                {
                                    value: "stop",
                                    label: "Stop (restart)",
                                },
                                {
                                    value: "pause",
                                    label: "Pause",
                                },
                                {
                                    value: "mute",
                                    label: "Mute",
                                },
                            ].map((option) => (window.SP_REACT.createElement("button", { key: option.value, className: "DialogButton themedeck-fit themedeck-wrap", onClick: () => setAmbientInterruptionMode(option.value), role: "radio", "aria-checked": ambientInterruptionMode === option.value, style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                    justifyContent: "flex-start",
                                    width: "100%",
                                    boxSizing: "border-box",
                                    whiteSpace: "normal",
                                    textAlign: "left",
                                    fontSize: "0.92rem",
                                    paddingRight: "0.65rem",
                                    paddingLeft: "0.65rem",
                                    border: ambientInterruptionMode === option.value
                                        ? "1px solid rgba(120, 180, 255, 0.85)"
                                        : undefined,
                                } },
                                window.SP_REACT.createElement("span", { style: { minWidth: "1.4rem", textAlign: "center" } }, ambientInterruptionMode === option.value ? "(x)" : "( )"),
                                window.SP_REACT.createElement("span", null, option.label))))))),
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement("button", { className: "DialogButton themedeck-fit themedeck-wrap", onClick: () => DFL.Navigation.Navigate("/themedeck/global"), style: {
                                textAlign: "left",
                                fontSize: "0.92rem",
                                paddingRight: "0.65rem",
                                paddingLeft: "0.65rem",
                            } }, "Choose global/ambient track...")),
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement("button", { className: "DialogButton themedeck-fit themedeck-wrap", onClick: () => DFL.Navigation.Navigate("/themedeck/store"), style: {
                                textAlign: "left",
                                fontSize: "0.92rem",
                                paddingRight: "0.65rem",
                                paddingLeft: "0.65rem",
                            } }, "Choose store-only track...")),
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement(DFL.ToggleField, { checked: Boolean(ytDlpStatus.firefox_cookies_enabled), label: "Use Firefox cookies for YouTube", description: "Enable only when YouTube asks you to sign in or confirm you are not a bot. Firefox must be signed into YouTube.", onChange: handleFirefoxCookiesChange })),
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement("div", { style: {
                                width: "100%",
                                display: "flex",
                                flexDirection: "column",
                                gap: "0.4rem",
                                alignItems: "stretch",
                            } },
                            window.SP_REACT.createElement("div", { style: { color: "#ff6b6b", fontWeight: 700, fontSize: "0.86rem" } }, "Use this if YouTube search, previews, or downloads stop working."),
                            window.SP_REACT.createElement("div", { style: { color: "#ff8f8f", fontSize: "0.84rem" } }, ytDlpStatus.installed
                                ? `yt-dlp ${formatYtDlpVersion(ytDlpStatus.version) || ""}`.trim()
                                : "yt-dlp not installed"),
                            window.SP_REACT.createElement("div", { style: { color: "#ff8f8f", fontSize: "0.84rem" } },
                                ytDlpStatus.deno_installed
                                    ? `Deno ${ytDlpStatus.deno_version || "ready"}`
                                    : "Deno not configured",
                                ` • Firefox cookies ${ytDlpStatus.firefox_cookies_enabled ? "enabled" : "disabled"}`),
                            window.SP_REACT.createElement("button", { className: "DialogButton themedeck-fit themedeck-wrap", onClick: handleUpdateYtDlp, disabled: ytDlpBusy, style: {
                                    textAlign: "left",
                                    fontSize: "0.92rem",
                                    paddingRight: "0.65rem",
                                    paddingLeft: "0.65rem",
                                    color: "#ff6b6b",
                                    border: "1px solid rgba(255, 107, 107, 0.7)",
                                } }, ytDlpBusy ? "Updating..." : "Update YouTube support"))))),
            window.SP_REACT.createElement(DFL.PanelSection, { title: "Song storage" },
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(ControllerButton, { onClick: () => DFL.Navigation.Navigate("/themedeck/storage") }, "Manage downloaded songs and preview cache"))),
            window.SP_REACT.createElement(DFL.PanelSection, { title: "Auto-assign missing game tracks (yt-dlp)" },
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement("div", { style: { width: "100%" } },
                        window.SP_REACT.createElement("div", { style: { opacity: 0.8, fontSize: "0.85rem" } }, "Uses first YouTube result per game and only targets games with no assigned track."),
                        window.SP_REACT.createElement("div", { style: { opacity: 0.95, fontSize: "0.88rem", marginTop: "0.25rem", fontWeight: 600 } },
                            "Games currently without music assigned:",
                            " ",
                            filteredLibraryGames.filter((game) => !tracks[game.appid]).length),
                        window.SP_REACT.createElement("div", { style: { opacity: 0.75, fontSize: "0.8rem", marginTop: "0.15rem" } },
                            "Total library games detected: ",
                            libraryGames.length),
                        window.SP_REACT.createElement("div", { style: {
                                display: "flex",
                                flexDirection: "column",
                                gap: "0.35rem",
                                marginTop: "0.5rem",
                            } }, [
                            { value: "all", label: "Download music for all games" },
                            {
                                value: "installed",
                                label: "Download music only for installed games",
                            },
                            {
                                value: "uninstalled",
                                label: "Download music only for uninstalled games",
                            },
                        ].map((option) => (window.SP_REACT.createElement("button", { key: option.value, className: "DialogButton themedeck-fit themedeck-wrap", onClick: () => {
                                void handleBulkAssign(option.value);
                            }, style: {
                                textAlign: "left",
                                fontSize: "0.92rem",
                                paddingRight: "0.8rem",
                                paddingLeft: "0.8rem",
                                minHeight: "2.8rem",
                                display: "block",
                                border: bulkAssignMode === option.value
                                    ? "1px solid rgba(98, 168, 255, 0.9)"
                                    : "1px solid rgba(255, 255, 255, 0.12)",
                            } }, option.label)))),
                        window.SP_REACT.createElement("div", { style: { marginTop: "0.5rem" } },
                            window.SP_REACT.createElement("button", { className: "DialogButton themedeck-fit themedeck-wrap", onClick: handleStopBulkAssign, disabled: !bulkAssign.running, style: {
                                    fontSize: "0.92rem",
                                    paddingRight: "0.65rem",
                                    paddingLeft: "0.65rem",
                                    width: "100%",
                                } }, "STOP")),
                        (bulkAssign.running || bulkAssign.message) && (window.SP_REACT.createElement("div", { style: { marginTop: "0.55rem" } },
                            window.SP_REACT.createElement("div", { style: {
                                    width: "100%",
                                    height: "0.55rem",
                                    borderRadius: "0.35rem",
                                    background: "rgba(255,255,255,0.18)",
                                    overflow: "hidden",
                                } },
                                window.SP_REACT.createElement("div", { style: {
                                        width: `${bulkAssign.total > 0
                                            ? Math.min(100, Math.round((bulkAssign.completed / bulkAssign.total) * 100))
                                            : 0}%`,
                                        height: "100%",
                                        background: "rgba(98, 168, 255, 0.95)",
                                        transition: "width 0.2s ease",
                                    } })),
                            window.SP_REACT.createElement("div", { style: { marginTop: "0.35rem", fontSize: "0.82rem", opacity: 0.85 } },
                                bulkAssign.completed,
                                "/",
                                bulkAssign.total,
                                " completed",
                                " • ",
                                "assigned ",
                                bulkAssign.assigned),
                            window.SP_REACT.createElement("div", { style: { marginTop: "0.15rem", fontSize: "0.82rem", opacity: 0.85 } },
                                "skipped ",
                                bulkAssign.skipped,
                                " • ",
                                "failed ",
                                bulkAssign.failed),
                            bulkAssign.currentGame && (window.SP_REACT.createElement("div", { style: { marginTop: "0.2rem", fontSize: "0.82rem", opacity: 0.85 } },
                                "Current game: ",
                                bulkAssign.currentGame,
                                bulkAssign.stopRequested ? " (stopping...)" : "")),
                            !!bulkAssign.message && (window.SP_REACT.createElement("div", { style: { marginTop: "0.2rem", fontSize: "0.82rem", opacity: 0.85 } }, bulkAssign.message)))))),
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement("div", { style: {
                            width: "100%",
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.45rem",
                        } },
                        window.SP_REACT.createElement("button", { className: "DialogButton themedeck-fit themedeck-wrap", onClick: () => setShowMissingGames((prev) => !prev), style: {
                                textAlign: "left",
                                fontSize: "0.92rem",
                                paddingRight: "0.65rem",
                                paddingLeft: "0.65rem",
                            } }, showMissingGames ? "Hide games without music" : "Show games without music"),
                        showMissingGames ? (window.SP_REACT.createElement("div", { style: {
                                width: "100%",
                                borderRadius: "0.4rem",
                                background: "rgba(255,255,255,0.05)",
                                padding: "0.55rem 0.65rem",
                                maxHeight: "16rem",
                                overflowY: "auto",
                                overflowX: "hidden",
                            } }, missingGameNameStats.total > 0 ? (window.SP_REACT.createElement(window.SP_REACT.Fragment, null,
                            window.SP_REACT.createElement("div", { style: { fontSize: "0.82rem", opacity: 0.9, marginBottom: "0.35rem" } },
                                missingGameNameStats.resolved,
                                "/",
                                missingGameNameStats.total,
                                " names resolved",
                                " • ",
                                "pending ",
                                missingGameNameStats.pending,
                                " • ",
                                "unavailable ",
                                missingGameNameStats.failed,
                                missingResolveInFlightCount > 0
                                    ? ` • checking ${missingResolveInFlightCount}`
                                    : ""),
                            window.SP_REACT.createElement("div", { style: {
                                    width: "100%",
                                    height: "0.5rem",
                                    borderRadius: "0.35rem",
                                    background: "rgba(255,255,255,0.16)",
                                    overflow: "hidden",
                                    marginBottom: "0.45rem",
                                } },
                                window.SP_REACT.createElement("div", { style: {
                                        width: `${missingGameNameStats.percent}%`,
                                        height: "100%",
                                        background: "rgba(98, 168, 255, 0.95)",
                                        transition: "width 0.25s ease",
                                    } })),
                            missingGameNameStats.pending > 0 && missingGamesList.length === 0 ? (window.SP_REACT.createElement("div", { style: { opacity: 0.8, fontSize: "0.86rem", marginBottom: "0.25rem" } }, "Resolving game names...")) : null,
                            missingGamesList.map((game) => (window.SP_REACT.createElement("div", { key: game.appid, style: {
                                    padding: "0.22rem 0",
                                    fontSize: "0.86rem",
                                    overflowWrap: "anywhere",
                                    wordBreak: "break-word",
                                    color: game.status === "failed"
                                        ? "rgba(255, 200, 200, 0.92)"
                                        : "inherit",
                                } },
                                game.name,
                                " (",
                                game.appid,
                                ")"))))) : (window.SP_REACT.createElement("div", { style: { opacity: 0.8, fontSize: "0.86rem" } }, "No games are missing music.")))) : null))),
            window.SP_REACT.createElement(DFL.PanelSection, { title: "Global / ambient track" }, !globalTrack ? (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement("div", null, "No global track selected."))) : (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.Focusable, { style: { width: "100%" } },
                    window.SP_REACT.createElement("div", { style: { fontWeight: 600, overflowWrap: "anywhere" } }, globalTrack.filename),
                    window.SP_REACT.createElement("div", { style: { opacity: 0.8, fontSize: "0.9rem", overflowWrap: "anywhere" } }, globalTrack.path),
                    window.SP_REACT.createElement("div", { style: {
                            display: "flex",
                            gap: "0.5rem",
                            marginTop: "0.5rem",
                            flexWrap: "nowrap",
                        } },
                        window.SP_REACT.createElement("button", { className: "DialogButton", style: {
                                width: "3rem",
                                height: "2.6rem",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                padding: 0,
                            }, title: playback.appId === GLOBAL_AMBIENT_APP_ID &&
                                playback.status === "playing"
                                ? "Pause preview"
                                : "Preview track", onClick: handleGlobalPreviewToggle }, playback.appId === GLOBAL_AMBIENT_APP_ID &&
                            playback.status === "playing" ? (window.SP_REACT.createElement(FaPause, null)) : (window.SP_REACT.createElement(FaPlay, null))),
                        window.SP_REACT.createElement("button", { className: "DialogButton", style: {
                                width: "3rem",
                                height: "2.6rem",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                padding: 0,
                            }, title: "Remove global ambient music", onClick: handleRemoveGlobalTrack },
                            window.SP_REACT.createElement(FaTrash, null))),
                    window.SP_REACT.createElement("div", { style: { marginTop: "0.5rem" } },
                        window.SP_REACT.createElement(DFL.SliderField, { value: Math.round(globalTrack.volume * 100), label: "Volume", min: 0, max: 100, step: 5, valueSuffix: "%", showValue: true, onChange: handleGlobalVolumeChange })),
                    window.SP_REACT.createElement("div", { style: { marginTop: "0.35rem" } },
                        window.SP_REACT.createElement(DFL.SliderField, { value: globalTrack.startOffset, label: "Start skip", min: 0, max: 30, step: 0.25, valueSuffix: "s", showValue: true, onChange: handleGlobalStartOffsetChange })),
                    window.SP_REACT.createElement("div", { style: { marginTop: "0.35rem" } },
                        window.SP_REACT.createElement(DFL.ToggleField, { checked: globalTrack.loop, label: "Loop track", description: "Play continuously when this track is active.", onChange: handleGlobalLoopChange })))))),
            window.SP_REACT.createElement(DFL.PanelSection, { title: "Store-only track" }, !storeTrack ? (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement("div", null, "No store-only track selected."))) : (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.Focusable, { style: { width: "100%" } },
                    window.SP_REACT.createElement("div", { style: { fontWeight: 600, overflowWrap: "anywhere" } }, storeTrack.filename),
                    window.SP_REACT.createElement("div", { style: { opacity: 0.8, fontSize: "0.9rem", overflowWrap: "anywhere" } }, storeTrack.path),
                    window.SP_REACT.createElement("div", { style: {
                            display: "flex",
                            gap: "0.5rem",
                            marginTop: "0.5rem",
                            flexWrap: "nowrap",
                        } },
                        window.SP_REACT.createElement("button", { className: "DialogButton", style: {
                                width: "3rem",
                                height: "2.6rem",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                padding: 0,
                            }, title: playback.appId === STORE_TRACK_APP_ID &&
                                playback.status === "playing"
                                ? "Pause preview"
                                : "Preview track", onClick: handleStorePreviewToggle }, playback.appId === STORE_TRACK_APP_ID &&
                            playback.status === "playing" ? (window.SP_REACT.createElement(FaPause, null)) : (window.SP_REACT.createElement(FaPlay, null))),
                        window.SP_REACT.createElement("button", { className: "DialogButton", style: {
                                width: "3rem",
                                height: "2.6rem",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                padding: 0,
                            }, title: "Remove store-only music", onClick: handleRemoveStoreTrack },
                            window.SP_REACT.createElement(FaTrash, null))),
                    window.SP_REACT.createElement("div", { style: { marginTop: "0.5rem" } },
                        window.SP_REACT.createElement(DFL.SliderField, { value: Math.round(storeTrack.volume * 100), label: "Volume", min: 0, max: 100, step: 5, valueSuffix: "%", showValue: true, onChange: handleStoreVolumeChange })),
                    window.SP_REACT.createElement("div", { style: { marginTop: "0.35rem" } },
                        window.SP_REACT.createElement(DFL.SliderField, { value: storeTrack.startOffset, label: "Start skip", min: 0, max: 30, step: 0.25, valueSuffix: "s", showValue: true, onChange: handleStoreStartOffsetChange })),
                    window.SP_REACT.createElement("div", { style: { marginTop: "0.35rem" } },
                        window.SP_REACT.createElement(DFL.ToggleField, { checked: storeTrack.loop, label: "Loop track", description: "Play continuously when this track is active.", onChange: handleStoreLoopChange })))))),
            window.SP_REACT.createElement(DFL.PanelSection, { title: "ThemeDeck master volume" },
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement("div", { style: { width: "100%" } },
                        window.SP_REACT.createElement(DFL.SliderField, { value: masterVolume, label: "Master volume override", min: 1, max: 100, step: 1, valueSuffix: "%", showValue: true, onChange: setMasterVolume }),
                        window.SP_REACT.createElement("div", { style: { opacity: 0.78, fontSize: "0.84rem", marginTop: "0.35rem" } }, "At 100%, ThemeDeck respects each game/global/store track volume. Below 100%, all ThemeDeck music plays at this volume instead.")))))));
};
const ChangeTheme = ({ scope }) => {
    const params = DFL.useParams();
    const appId = scope === "global" ? GLOBAL_AMBIENT_APP_ID : scope === "store" ? STORE_TRACK_APP_ID : Number(params?.appid);
    const assignmentKey = scope === "global" ? "__global__" : scope === "store" ? "__store__" : String(appId);
    const selectionName = scope === "global" ? "Ambient music" : scope === "store" ? "Store music" : getDisplayName(appId);
    const normalizeSelection = SP_REACT.useCallback((data) => normalizeTracks(scope ? (data?.[assignmentKey] ? { [appId]: data[assignmentKey] } : {}) : data, !scope)[appId] ?? null, [appId, assignmentKey, scope]);
    const [musicPanel, setMusicPanel] = SP_REACT.useState(null);
    const [showYouTubeSetup, setShowYouTubeSetup] = SP_REACT.useState(false);
    const [track, setTrack] = SP_REACT.useState(null);
    const [loading, setLoading] = SP_REACT.useState(true);
    const [currentDir, setCurrentDir] = SP_REACT.useState("/home/deck");
    const [browser, setBrowser] = SP_REACT.useState({
        path: "/home/deck",
        dirs: [],
        files: [],
    });
    const [browserLoading, setBrowserLoading] = SP_REACT.useState(true);
    const [ytDlpStatus, setYtDlpStatus] = SP_REACT.useState({
        installed: false,
    });
    const [ytDlpBusy, setYtDlpBusy] = SP_REACT.useState(false);
    const [firefoxCookiesBusy, setFirefoxCookiesBusy] = SP_REACT.useState(false);
    const [youtubeQuery, setYoutubeQuery] = SP_REACT.useState("");
    const [youtubeLoading, setYoutubeLoading] = SP_REACT.useState(false);
    const [youtubeResults, setYoutubeResults] = SP_REACT.useState([]);
    const [youtubeError, setYoutubeError] = SP_REACT.useState("");
    const [downloadingVideoId, setDownloadingVideoId] = SP_REACT.useState(null);
    const [routePathname, setRoutePathname] = SP_REACT.useState(window.location.pathname || "");
    const [selectedYouTubeId, setSelectedYouTubeId] = SP_REACT.useState(null);
    const pageRef = SP_REACT.useRef(null);
    const youtubeActionRefs = SP_REACT.useRef({});
    const youtubeSearchButtonRef = SP_REACT.useRef(null);
    const localBrowseButtonRef = SP_REACT.useRef(null);
    const assignedVideoIds = SP_REACT.useMemo(() => {
        const ids = new Set();
        for (const item of [track, ...(track?.additionalTracks ?? [])]) {
            if (item?.youtubeId)
                ids.add(item.youtubeId);
            for (const source of [item?.filename, item?.path]) {
                for (const id of extractYouTubeIdsFromText(source))
                    ids.add(id);
            }
        }
        return ids;
    }, [track]);
    const [previewLoadingVideoId, setPreviewLoadingVideoId] = SP_REACT.useState(null);
    const [previewingVideoId, setPreviewingVideoId] = SP_REACT.useState(null);
    const previewAudioRef = SP_REACT.useRef(null);
    const previewObjectUrlRef = SP_REACT.useRef(null);
    const playback = usePlaybackStateValue();
    const navigateBack = SP_REACT.useCallback(() => DFL.Navigation.NavigateBack(), []);
    const loadTrack = SP_REACT.useCallback(async () => {
        if (!appId)
            return;
        setLoading(true);
        try {
            const data = await fetchTracks();
            setTrack(normalizeSelection(data));
        }
        catch (error) {
            console.error("[ThemeDeck] failed to load track", error);
        }
        finally {
            setLoading(false);
        }
    }, [appId, normalizeSelection]);
    SP_REACT.useEffect(() => {
        loadTrack();
    }, [loadTrack]);
    SP_REACT.useEffect(() => {
        let lastPath = window.location.pathname || "";
        const intervalId = window.setInterval(() => {
            const currentPath = window.location.pathname || "";
            if (currentPath !== lastPath) {
                lastPath = currentPath;
                setRoutePathname(currentPath);
            }
        }, 150);
        return () => window.clearInterval(intervalId);
    }, []);
    SP_REACT.useEffect(() => {
        const routeAppId = getThemeDeckRouteAppId(routePathname);
        const targetAppId = appId || routeAppId;
        if (!targetAppId)
            return;
        setYoutubeError("");
        setYoutubeResults([]);
        setYoutubeQuery("");
        const nextQuery = sanitizeYouTubeQuery(scope ? (scope === "global" ? "ambient game music" : "game store background music") : `${getDisplayName(targetAppId)} theme music`);
        setYoutubeQuery(nextQuery);
        const delayedRefresh = window.setTimeout(() => {
            setYoutubeQuery(sanitizeYouTubeQuery(scope ? (scope === "global" ? "ambient game music" : "game store background music") : `${getDisplayName(targetAppId)} theme music`));
        }, 250);
        return () => {
            window.clearTimeout(delayedRefresh);
        };
    }, [appId, routePathname]);
    SP_REACT.useEffect(() => {
        if (!youtubeResults.length) {
            setSelectedYouTubeId(null);
            return;
        }
        const currentlySelected = youtubeResults.find((item) => item.id === selectedYouTubeId);
        if (!currentlySelected) {
            setSelectedYouTubeId(youtubeResults[0].id);
        }
    }, [youtubeResults, selectedYouTubeId]);
    const refreshYtDlpStatus = SP_REACT.useCallback(async (silent = false) => {
        try {
            const status = await getYtDlpStatus();
            setYtDlpStatus(status);
        }
        catch (error) {
            console.error("[ThemeDeck] yt-dlp status failed", error);
            if (!silent) {
                toaster.toast({
                    title: "ThemeDeck",
                    body: "Failed to read yt-dlp status",
                });
            }
        }
    }, []);
    SP_REACT.useEffect(() => {
        refreshYtDlpStatus(true);
    }, [refreshYtDlpStatus]);
    const handleFirefoxCookiesChange = async (enabled) => {
        if (firefoxCookiesBusy) {
            return;
        }
        const previous = Boolean(ytDlpStatus.firefox_cookies_enabled);
        setFirefoxCookiesBusy(true);
        setYtDlpStatus((current) => ({
            ...current,
            cookies_browser: enabled ? "firefox" : "",
            firefox_cookies_enabled: enabled,
        }));
        try {
            const status = await setYouTubeFirefoxCookies(enabled);
            setYtDlpStatus(status);
        }
        catch (error) {
            console.error("[ThemeDeck] Firefox cookie setting failed", error);
            setYtDlpStatus((current) => ({
                ...current,
                cookies_browser: previous ? "firefox" : "",
                firefox_cookies_enabled: previous,
            }));
            toaster.toast({
                title: "ThemeDeck",
                body: `Failed to save Firefox cookie setting: ${getErrorMessage(error, "Unknown settings error")}`,
            });
        }
        finally {
            setFirefoxCookiesBusy(false);
        }
    };
    const refreshDirectory = SP_REACT.useCallback(async (nextDir) => {
        if (!appId)
            return;
        setBrowserLoading(true);
        try {
            const listing = await listDirectory(nextDir || currentDir);
            setBrowser(listing);
            setCurrentDir(listing.path);
        }
        catch (error) {
            console.error("[ThemeDeck] list directory failed", error);
        }
        finally {
            setBrowserLoading(false);
        }
    }, [appId, currentDir]);
    SP_REACT.useEffect(() => {
        refreshDirectory("/home/deck");
    }, []);
    SP_REACT.useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            focusFirstInteractiveElement(pageRef.current, "button, [role='button'], [role='radio'], [tabindex]:not([tabindex='-1'])");
        }, 0);
        return () => window.clearTimeout(timeoutId);
    }, [appId]);
    SP_REACT.useEffect(() => () => {
        const preview = previewAudioRef.current;
        if (preview) {
            preview.pause();
            preview.src = "";
            previewAudioRef.current = null;
        }
    }, []);
    const saveFromPath = async (fullPath) => {
        if (!appId)
            return;
        try {
            const filename = fullPath.split("/").pop() || "track";
            if (scope === "global")
                await assignGlobalTrack(fullPath, filename);
            else if (scope === "store")
                await assignStoreTrack(fullPath, filename);
            else
                await assignTrack(appId, fullPath, filename);
            window.dispatchEvent(new Event(TRACKS_UPDATED_EVENT));
            await loadTrack();
            toaster.toast({
                title: "ThemeDeck",
                body: `Added track for ${selectionName}. Existing songs kept.`,
            });
        }
        catch (error) {
            console.error("[ThemeDeck] save from path failed", error);
            const message = error instanceof Error && error.message
                ? error.message
                : "Unable to add that file";
            console.error("[ThemeDeck] save from path detailed error", {
                app: appId,
                message,
                error,
                fullPath,
            });
            toaster.toast({
                title: "ThemeDeck",
                body: `Unable to add file (${fullPath}): ${message}`,
            });
        }
    };
    const handleYouTubeSearch = async (overrideQuery) => {
        const query = (youtubeQuery).trim();
        if (!query) {
            toaster.toast({
                title: "ThemeDeck",
                body: "Enter a search query first",
            });
            return;
        }
        setYoutubeLoading(true);
        setYoutubeError("");
        try {
            const response = await searchYouTube(query, 20);
            setYoutubeResults((response?.results ?? []).filter((result) => !result.duration || result.duration <= 15 * 60));
        }
        catch (error) {
            console.error("[ThemeDeck] youtube search failed", error);
            const message = getErrorMessage(error, "Unknown search error");
            setYoutubeError(message);
            toaster.toast({
                title: "ThemeDeck",
                body: `YouTube search failed: ${message}`,
            });
        }
        finally {
            setYoutubeLoading(false);
            refreshYtDlpStatus(true);
        }
    };
    const stopPreview = () => {
        const preview = previewAudioRef.current;
        if (!preview)
            return;
        preview.pause();
        preview.currentTime = 0;
        preview.src = "";
        if (previewObjectUrlRef.current) {
            URL.revokeObjectURL(previewObjectUrlRef.current);
            previewObjectUrlRef.current = null;
        }
        setPreviewingVideoId(null);
    };
    const handleYouTubePreview = async (result) => {
        if (previewingVideoId === result.id) {
            stopPreview();
            return;
        }
        setPreviewLoadingVideoId(result.id);
        setYoutubeError("");
        try {
            const response = await getYouTubePreviewStream(result.webpage_url);
            let previewUrl = (response?.stream_url || "").trim();
            if (!previewUrl && response?.data) {
                if (previewObjectUrlRef.current) {
                    URL.revokeObjectURL(previewObjectUrlRef.current);
                    previewObjectUrlRef.current = null;
                }
                previewUrl = decodePayloadToObjectUrl({
                    data: response.data,
                    mime: response.mime,
                    mtime: response.mtime,
                });
                previewObjectUrlRef.current = previewUrl;
            }
            if (!previewUrl) {
                throw new Error("No preview audio returned");
            }
            let preview = previewAudioRef.current;
            if (!preview) {
                preview = new Audio();
                preview.preload = "none";
                previewAudioRef.current = preview;
            }
            preview.onended = () => {
                setPreviewingVideoId(null);
            };
            preview.onerror = () => {
                setPreviewingVideoId(null);
            };
            preview.pause();
            preview.currentTime = 0;
            preview.src = previewUrl;
            await preview.play();
            setPreviewingVideoId(result.id);
        }
        catch (error) {
            const message = getErrorMessage(error, "Preview failed");
            setYoutubeError(`Preview failed: ${message}`);
            console.error("[ThemeDeck] youtube preview failed", error);
            toaster.toast({
                title: "ThemeDeck",
                body: `Preview failed: ${message}`,
            });
            setPreviewingVideoId(null);
        }
        finally {
            setPreviewLoadingVideoId(null);
            refreshYtDlpStatus(true);
        }
    };
    const handleYouTubeDownload = async (result) => {
        if (!appId)
            return;
        setDownloadingVideoId(result.id);
        setYoutubeError("");
        try {
            const response = await downloadYouTubeAudio(appId, result.webpage_url);
            setTrack(normalizeSelection(response?.tracks));
            window.dispatchEvent(new Event(TRACKS_UPDATED_EVENT));
            toaster.toast({
                title: "ThemeDeck",
                body: `Added "${response.filename}" for ${selectionName}. Existing songs kept.`,
            });
        }
        catch (error) {
            console.error("[ThemeDeck] youtube download failed", error);
            const message = getErrorMessage(error, "Unknown download error");
            setYoutubeError(`Download failed: ${message}`);
            toaster.toast({
                title: "ThemeDeck",
                body: `YouTube download failed: ${message}`,
            });
        }
        finally {
            setDownloadingVideoId(null);
            refreshYtDlpStatus(true);
        }
    };
    const joinPath = (base, child) => base === "/" ? `/${child}` : `${base.replace(/\/$/, "")}/${child}`;
    const goUp = () => {
        if (currentDir === "/")
            return;
        const parent = currentDir.replace(/\/[^/]+$/, "") || "/";
        refreshDirectory(parent);
    };
    const handleDirClick = (dir) => {
        refreshDirectory(joinPath(currentDir, dir));
    };
    const handleFileClick = (file) => {
        saveFromPath(joinPath(currentDir, file));
    };
    const handleRemove = async () => {
        if (!appId)
            return;
        try {
            if (scope === "global") {
                await deleteGlobalTrack();
                latestGlobalTrackForAutoPlay = null;
                clearGlobalAmbientResumeSnapshot();
            }
            else if (scope === "store") {
                await deleteStoreTrack();
                latestStoreTrackForAutoPlay = null;
            }
            else
                await deleteTrack(appId);
            delete latestTracksForAutoPlay[appId];
            if (playbackState.appId === appId) {
                ++playInvocationCounter;
                stopPlayback(false, "unassign_game_track");
            }
            window.dispatchEvent(new Event(TRACKS_UPDATED_EVENT));
            setTrack(null);
            toaster.toast({
                title: "ThemeDeck",
                body: `Unassigned music for ${selectionName}. File kept; use Manage storage to delete downloads.`,
            });
        }
        catch (error) {
            console.error("[ThemeDeck] route remove failed", error);
        }
    };
    const handleTrackVolumeChange = async (value) => {
        if (!track || !appId)
            return;
        const normalizedVolume = clamp(value / 100);
        const nextTrack = { ...track, volume: normalizedVolume };
        setTrack(nextTrack);
        applyVolumeToActiveTrack(appId, normalizedVolume);
        try {
            const updated = scope === "global" ? { [assignmentKey]: await updateGlobalVolume(normalizedVolume) } : scope === "store" ? { [assignmentKey]: await updateStoreVolume(normalizedVolume) } : await updateTrackVolume(appId, normalizedVolume);
            setTrack(normalizeSelection(updated) ?? nextTrack);
            window.dispatchEvent(new Event(TRACKS_UPDATED_EVENT));
        }
        catch (error) {
            console.error("[ThemeDeck] route volume update failed", error);
            toaster.toast({
                title: "ThemeDeck",
                body: "Couldn't save volume",
            });
        }
    };
    const handleTrackStartOffsetChange = async (value) => {
        if (!track || !appId)
            return;
        const normalizedOffset = clamp(value, 0, 30);
        const nextTrack = { ...track, startOffset: normalizedOffset };
        setTrack(nextTrack);
        applyStartOffsetToActiveTrack(appId, normalizedOffset);
        try {
            const updated = scope === "global" ? { [assignmentKey]: await updateGlobalStartOffset(normalizedOffset) } : scope === "store" ? { [assignmentKey]: await updateStoreStartOffset(normalizedOffset) } : await updateTrackStartOffset(appId, normalizedOffset);
            setTrack(normalizeSelection(updated) ?? nextTrack);
            window.dispatchEvent(new Event(TRACKS_UPDATED_EVENT));
        }
        catch (error) {
            console.error("[ThemeDeck] route start offset update failed", error);
            toaster.toast({
                title: "ThemeDeck",
                body: "Couldn't save song start truncation",
            });
        }
    };
    const handleTrackLoopChange = async (value) => {
        if (!track || !appId)
            return;
        const nextTrack = { ...track, loop: value };
        setTrack(nextTrack);
        applyLoopToActiveTrack(appId, value);
        try {
            const updated = scope === "global" ? { [assignmentKey]: await updateGlobalLoop(value) } : scope === "store" ? { [assignmentKey]: await updateStoreLoop(value) } : await updateTrackLoop(appId, value);
            setTrack(normalizeSelection(updated) ?? nextTrack);
            window.dispatchEvent(new Event(TRACKS_UPDATED_EVENT));
        }
        catch (error) {
            console.error("[ThemeDeck] route loop update failed", error);
            toaster.toast({
                title: "ThemeDeck",
                body: "Couldn't save loop setting",
            });
        }
    };
    const handleTrackPreviewToggle = () => {
        if (!track || !appId)
            return;
        if (playback.appId === appId && playback.status === "playing") {
            stopPlayback(false, "handleTrackPreviewToggle_manualPause");
            return;
        }
        playTrack(track, "manual");
    };
    const audioFiles = SP_REACT.useMemo(() => browser.files.filter((file) => AUDIO_EXTENSIONS.some((ext) => file.toLowerCase().endsWith(`.${ext}`))), [browser.files]);
    const focusYouTubeResultAction = (nextIndex, action) => {
        if (!youtubeResults.length)
            return;
        const normalizedIndex = (nextIndex + youtubeResults.length) % youtubeResults.length;
        setSelectedYouTubeId(youtubeResults[normalizedIndex].id);
        window.setTimeout(() => {
            const refKey = `${normalizedIndex}:${action}`;
            const nextButton = youtubeActionRefs.current[refKey] ??
                document.querySelector(`[data-themedeck-youtube-result-index="${normalizedIndex}"]` +
                    `[data-themedeck-youtube-action="${action}"]`);
            nextButton?.focus();
            scrollYouTubeResultIntoView(nextButton);
        }, 0);
    };
    const focusControllerElement = (element) => {
        if (!element)
            return;
        element.focus();
        element.scrollIntoView({
            block: "center",
            inline: "nearest",
            behavior: "smooth",
        });
    };
    const handleYouTubeResultActionFocus = (result, target) => {
        setSelectedYouTubeId(result.id);
        scrollYouTubeResultIntoView(target);
    };
    const handleYouTubeResultActionDirection = (event, index, action, activate) => {
        const button = Number(event?.detail?.button ?? event?.button);
        if (button === DFL.GamepadButton.OK) {
            event?.preventDefault?.();
            event?.stopPropagation?.();
            activate();
            return;
        }
        if (button === DFL.GamepadButton.DIR_UP && action === "download") {
            event?.preventDefault?.();
            event?.stopPropagation?.();
            focusYouTubeResultAction(index, "preview");
            return;
        }
        if (button === DFL.GamepadButton.DIR_DOWN && action === "preview") {
            event?.preventDefault?.();
            event?.stopPropagation?.();
            focusYouTubeResultAction(index, "download");
            return;
        }
        if ((button === DFL.GamepadButton.DIR_UP && action === "preview") ||
            (button === DFL.GamepadButton.DIR_DOWN && action === "download")) {
            event?.preventDefault?.();
            event?.stopPropagation?.();
            return;
        }
        if (button === DFL.GamepadButton.DIR_LEFT && index === 0) {
            event?.preventDefault?.();
            event?.stopPropagation?.();
            focusControllerElement(youtubeSearchButtonRef.current);
            return;
        }
        if (button === DFL.GamepadButton.DIR_RIGHT && index === youtubeResults.length - 1) {
            event?.preventDefault?.();
            event?.stopPropagation?.();
            focusControllerElement(localBrowseButtonRef.current);
            return;
        }
        if (button !== DFL.GamepadButton.DIR_LEFT && button !== DFL.GamepadButton.DIR_RIGHT) {
            return;
        }
        event?.preventDefault?.();
        event?.stopPropagation?.();
        focusYouTubeResultAction(index + (button === DFL.GamepadButton.DIR_RIGHT ? 1 : -1), action);
    };
    const directoryShortcuts = [
        { label: "Home", path: "/home/deck" },
        { label: "Music", path: "/home/deck/Music" },
        { label: "Downloads", path: "/home/deck/Downloads" },
        { label: "SD card", path: "/run/media/mmcblk0p1" },
        { label: "Root", path: "/" },
    ];
    if (!appId) {
        return (window.SP_REACT.createElement(DFL.ScrollPanel, null,
            window.SP_REACT.createElement("div", { style: { padding: 24, paddingBottom: 120 } },
                window.SP_REACT.createElement(DFL.PanelSection, { title: "ThemeDeck" },
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null, "Invalid game id.")))));
    }
    return (window.SP_REACT.createElement(DFL.ScrollPanel, null,
        window.SP_REACT.createElement("div", { ref: pageRef, className: "themedeck-music-picker", style: {
                padding: 24,
                paddingTop: 64,
                paddingBottom: 70,
                minHeight: "100vh",
                boxSizing: "border-box",
            } },
            window.SP_REACT.createElement("style", null, `
          .themedeck-music-picker button.DialogButton { flex: 0 0 auto !important; width: auto !important; min-width: 0 !important; min-height: 28px !important; padding: 5px 10px !important; font-size: 12px !important; line-height: 1.2 !important; }
          .themedeck-compact-slider { padding: 6px 10px !important; min-height: 0 !important; margin: 0 !important; }
          .themedeck-compact-slider > div { display: flex !important; align-items: center !important; gap: 10px !important; padding: 0 !important; }
          .themedeck-compact-slider > div > div { margin: 0 !important; padding: 0 !important; min-width: 0 !important; }
          .themedeck-compact-slider > div > div:first-child { flex: 0 0 110px !important; }
          .themedeck-compact-slider > div > div:last-child { flex: 1 1 auto !important; }
          .themedeck-compact-slider [id$="_Label"] { display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 8px !important; font-size: 12px !important; line-height: 18px !important; margin: 0 !important; }
          .themedeck-compact-slider [id$="_Label"] * { font-size: 12px !important; line-height: 18px !important; }
          .themedeck-compact-slider .SliderControlPanelGroup, .themedeck-compact-slider [role="slider"], .themedeck-compact-slider .SliderControl { min-height: 24px !important; height: 24px !important; padding-top: 0 !important; padding-bottom: 0 !important; }
          .themedeck-compact-slider .SliderHandle { width: 8px !important; height: 16px !important; top: 4px !important; border-radius: 3px !important; transform: none !important; scale: 1 !important; box-shadow: none !important; }
          .themedeck-compact-slider .SliderTrack { position: absolute !important; height: 4px !important; top: 10px !important; margin: 0 !important; }
          .themedeck-compact-slider .SliderHandleContainer { height: 24px !important; top: 0 !important; margin: 0 !important; }
          .themedeck-music-picker input { font-size: 14px !important; }
        `),
            window.SP_REACT.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 12 } },
                window.SP_REACT.createElement("div", { style: { fontSize: 19, fontWeight: 700 } },
                    "Music for ",
                    selectionName),
                window.SP_REACT.createElement(ControllerButton, { onClick: navigateBack, onCancel: navigateBack }, "Done")),
            window.SP_REACT.createElement(DFL.PanelSection, { title: "Search YouTube \u2022 Add music" },
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", gap: 12 } },
                        window.SP_REACT.createElement("span", { style: { fontSize: 12, opacity: .75 } }, track ? "Download & Add keeps your existing songs." : "Find a soundtrack, preview it, then download."),
                        window.SP_REACT.createElement(ControllerButton, { onClick: () => setShowYouTubeSetup(!showYouTubeSetup), onCancel: navigateBack }, showYouTubeSetup ? "Hide setup" : "YouTube setup"))),
                showYouTubeSetup && window.SP_REACT.createElement(window.SP_REACT.Fragment, null,
                    "          ",
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement("div", { style: {
                                width: "100%",
                                display: "flex",
                                flexDirection: "column",
                                gap: "0.35rem",
                            } },
                            window.SP_REACT.createElement("div", { style: { fontWeight: 600 } }, ytDlpStatus.installed
                                ? `yt-dlp ${formatYtDlpVersion(ytDlpStatus.version) || ""}`.trim()
                                : "yt-dlp not installed"),
                            ytDlpStatus.path ? (window.SP_REACT.createElement("div", { style: { fontFamily: "monospace", fontSize: "0.8rem", opacity: 0.8 } }, ytDlpStatus.path)) : null,
                            window.SP_REACT.createElement("div", { style: { fontSize: "0.82rem", opacity: 0.8 } },
                                ytDlpStatus.deno_installed
                                    ? `Deno ${ytDlpStatus.deno_version || "ready"}`
                                    : "Deno not configured",
                                ` • Firefox cookies ${ytDlpStatus.firefox_cookies_enabled ? "enabled" : "disabled"}`),
                            window.SP_REACT.createElement("div", { style: { opacity: 0.8, fontSize: "0.85rem" } }, "Search YouTube for game music, download audio locally, and assign it to this game. Enable Firefox cookies below if YouTube asks you to sign in."),
                            !ytDlpStatus.ready ? (window.SP_REACT.createElement(ControllerButton, { onCancel: navigateBack, onClick: async () => {
                                    if (ytDlpBusy) {
                                        return;
                                    }
                                    logClient("info", "yt_dlp_install_button_pressed", {
                                        appId,
                                        installed: ytDlpStatus.installed,
                                        version: ytDlpStatus.version || "",
                                        source: ytDlpStatus.source || "",
                                        path: ytDlpStatus.path || "",
                                    });
                                    setYtDlpBusy(true);
                                    toaster.toast({
                                        title: "ThemeDeck",
                                        body: "Installing/updating yt-dlp and Deno. This can take a minute.",
                                    });
                                    try {
                                        const status = await updateYtDlp();
                                        setYtDlpStatus(status);
                                        logClient("info", "yt_dlp_install_success", {
                                            appId,
                                            version: status.version || "",
                                            source: status.source || "",
                                            path: status.path || "",
                                            denoVersion: status.deno_version || "",
                                            denoPath: status.deno_path || "",
                                        });
                                        toaster.toast({
                                            title: "ThemeDeck",
                                            body: `YouTube support ready (yt-dlp ${formatYtDlpVersion(status.version) || "latest"}, Deno ${status.deno_version || "ready"})`,
                                        });
                                    }
                                    catch (error) {
                                        logClient("error", "yt_dlp_install_failed", {
                                            appId,
                                            error: getErrorMessage(error, "Unknown update error"),
                                        });
                                        toaster.toast({
                                            title: "ThemeDeck",
                                            body: `Failed to install YouTube support: ${getErrorMessage(error, "Unknown update error")}`,
                                        });
                                    }
                                    finally {
                                        setYtDlpBusy(false);
                                        refreshYtDlpStatus(true);
                                    }
                                }, disabled: ytDlpBusy, style: { width: "fit-content" } }, ytDlpBusy
                                ? "Installing..."
                                : ytDlpStatus.installed
                                    ? "Set up YouTube support"
                                    : "Install YouTube support")) : null)),
                    window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                        window.SP_REACT.createElement(DFL.ToggleField, { checked: Boolean(ytDlpStatus.firefox_cookies_enabled), label: "Use Firefox cookies for YouTube", description: "Firefox must be installed and signed into YouTube. Leave this disabled unless YouTube requires authentication.", onChange: handleFirefoxCookiesChange }))),
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement("div", { style: {
                            display: "grid",
                            gridTemplateColumns: "1fr auto",
                            width: "100%",
                            gap: "0.5rem",
                            alignItems: "center",
                        } },
                        window.SP_REACT.createElement(DFL.TextField, { value: youtubeQuery, onChange: (event) => setYoutubeQuery(event.target.value), style: { width: "100%", minWidth: 0 } }),
                        window.SP_REACT.createElement(ControllerButton, { buttonRef: (element) => {
                                youtubeSearchButtonRef.current = element;
                            }, onCancel: navigateBack, onClick: () => handleYouTubeSearch(), disabled: youtubeLoading || ytDlpBusy, style: { minWidth: 90 } }, youtubeLoading ? "Searching..." : "Search YouTube"))),
                window.SP_REACT.createElement(DFL.PanelSectionRow, null, youtubeError ? (window.SP_REACT.createElement("div", { style: {
                        width: "100%",
                        padding: "0.55rem 0.7rem",
                        borderRadius: "0.35rem",
                        background: "rgba(255, 90, 90, 0.13)",
                        color: "#ffd7d7",
                        fontSize: "0.85rem",
                        lineHeight: 1.35,
                        whiteSpace: "pre-wrap",
                        wordBreak: "break-word",
                    } }, youtubeError)) : null),
                window.SP_REACT.createElement(DFL.PanelSectionRow, null, youtubeLoading ? (window.SP_REACT.createElement(DFL.Spinner, null)) : (window.SP_REACT.createElement("div", { style: {
                        width: "100%",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.6rem",
                    } },
                    window.SP_REACT.createElement("div", { style: {
                            width: "100%",
                            display: "grid",
                            gap: "0.5rem",
                            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                            gridAutoRows: youtubeResults.length ? "14.5rem" : "auto",
                        } },
                        youtubeResults.map((result, resultIndex) => {
                            const duration = formatDuration(result.duration);
                            const thumbnailUrl = `https://i.ytimg.com/vi/${encodeURIComponent(result.id)}/hqdefault.jpg`;
                            const isCurrentlyAssigned = assignedVideoIds.has(result.id);
                            const isSelected = selectedYouTubeId === result.id;
                            return (window.SP_REACT.createElement("div", { key: result.id, "data-themedeck-youtube-result-card": "true", style: {
                                    borderRadius: "0.4rem",
                                    padding: "0.6rem",
                                    background: isCurrentlyAssigned
                                        ? "rgba(80, 190, 90, 0.22)"
                                        : "rgba(255,255,255,0.05)",
                                    border: isCurrentlyAssigned
                                        ? "1px solid rgba(120, 230, 130, 0.75)"
                                        : isSelected
                                            ? "1px solid rgba(120, 180, 255, 0.85)"
                                            : "1px solid transparent",
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "0.28rem",
                                    height: "calc(100% - 0.25rem)",
                                    marginTop: "0.25rem",
                                    minHeight: 0,
                                    overflow: "hidden",
                                    scrollMarginTop: "12rem",
                                    scrollMarginBottom: "2rem",
                                } },
                                window.SP_REACT.createElement("div", { style: {
                                        minHeight: "1.1rem",
                                        display: "flex",
                                        gap: "0.25rem",
                                        alignItems: "center",
                                        flexWrap: "nowrap",
                                        overflow: "hidden",
                                    } },
                                    isSelected ? (window.SP_REACT.createElement("span", { style: { fontSize: "0.7rem", opacity: 0.92 } }, "Selected")) : null,
                                    isCurrentlyAssigned ? (window.SP_REACT.createElement("span", { style: {
                                            display: "inline-block",
                                            maxWidth: "100%",
                                            padding: "0.1rem 0.3rem",
                                            borderRadius: "0.25rem",
                                            background: "rgba(120, 230, 130, 0.2)",
                                            color: "#b9fbc1",
                                            fontWeight: 700,
                                            fontSize: "0.68rem",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            whiteSpace: "nowrap",
                                        } }, "Currently assigned")) : null),
                                window.SP_REACT.createElement("div", { onClick: () => setSelectedYouTubeId(result.id), style: { cursor: "pointer" } },
                                    window.SP_REACT.createElement("img", { src: thumbnailUrl, alt: result.title, style: {
                                            width: "100%",
                                            height: "4.5rem",
                                            objectFit: "cover",
                                            borderRadius: "0.35rem",
                                            background: "rgba(0,0,0,0.25)",
                                        } })),
                                window.SP_REACT.createElement("div", { style: {
                                        fontWeight: 600,
                                        fontSize: "0.82rem",
                                        lineHeight: 1.18,
                                        minHeight: "2rem",
                                        maxHeight: "2rem",
                                        overflow: "hidden",
                                        display: "-webkit-box",
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: "vertical",
                                        wordBreak: "break-word",
                                    }, title: result.title }, result.title),
                                window.SP_REACT.createElement("div", { style: {
                                        opacity: 0.8,
                                        fontSize: "0.72rem",
                                        lineHeight: 1.15,
                                        minHeight: "0.9rem",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        whiteSpace: "nowrap",
                                    } }, [result.uploader || "", duration].filter(Boolean).join("  |  ") ||
                                    "YouTube"),
                                window.SP_REACT.createElement("div", { style: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: "0.3rem",
                                        marginTop: "auto",
                                    } },
                                    window.SP_REACT.createElement(ControllerButton, { "data-themedeck-youtube-result-index": resultIndex, "data-themedeck-youtube-action": "preview", buttonRef: (element) => {
                                            youtubeActionRefs.current[`${resultIndex}:preview`] =
                                                element;
                                        }, onCancel: navigateBack, onGamepadFocus: (event) => handleYouTubeResultActionFocus(result, event?.target), onButtonDown: (event) => handleYouTubeResultActionDirection(event, resultIndex, "preview", () => {
                                            setSelectedYouTubeId(result.id);
                                            handleYouTubePreview(result);
                                        }), onGamepadDirection: (event) => handleYouTubeResultActionDirection(event, resultIndex, "preview", () => {
                                            setSelectedYouTubeId(result.id);
                                            handleYouTubePreview(result);
                                        }), onClick: () => {
                                            setSelectedYouTubeId(result.id);
                                            handleYouTubePreview(result);
                                        }, disabled: previewLoadingVideoId !== null || downloadingVideoId !== null, style: {
                                            width: "100%",
                                            minWidth: 0,
                                            minHeight: "2rem",
                                            whiteSpace: "nowrap",
                                            fontSize: "0.75rem",
                                            scrollMarginTop: "15rem",
                                            scrollMarginBottom: "3rem",
                                        } }, previewLoadingVideoId === result.id
                                        ? "Loading..."
                                        : previewingVideoId === result.id
                                            ? "Stop Preview"
                                            : "Play Preview"),
                                    window.SP_REACT.createElement(ControllerButton, { "data-themedeck-youtube-result-index": resultIndex, "data-themedeck-youtube-action": "download", buttonRef: (element) => {
                                            youtubeActionRefs.current[`${resultIndex}:download`] =
                                                element;
                                        }, onCancel: navigateBack, onGamepadFocus: (event) => handleYouTubeResultActionFocus(result, event?.target), onButtonDown: (event) => handleYouTubeResultActionDirection(event, resultIndex, "download", () => {
                                            setSelectedYouTubeId(result.id);
                                            handleYouTubeDownload(result);
                                        }), onGamepadDirection: (event) => handleYouTubeResultActionDirection(event, resultIndex, "download", () => {
                                            setSelectedYouTubeId(result.id);
                                            handleYouTubeDownload(result);
                                        }), onClick: () => {
                                            setSelectedYouTubeId(result.id);
                                            handleYouTubeDownload(result);
                                        }, disabled: downloadingVideoId !== null, style: {
                                            width: "100%",
                                            minWidth: 0,
                                            minHeight: "2rem",
                                            whiteSpace: "nowrap",
                                            fontSize: "0.75rem",
                                            scrollMarginTop: "15rem",
                                            scrollMarginBottom: "3rem",
                                        } }, downloadingVideoId === result.id
                                        ? "Downloading..."
                                        : track ? "Download & Add" : "Download"))));
                        }),
                        !youtubeResults.length && (window.SP_REACT.createElement("div", { style: { opacity: 0.7, whiteSpace: "nowrap" } }, "No results yet. Search for a game soundtrack above."))))))),
            window.SP_REACT.createElement(AssignedPlaylist, { track: track, scope: assignmentKey, refresh: loadTrack }),
            window.SP_REACT.createElement(DFL.Focusable, { "flow-children": "row", style: { display: "flex", gap: 8, margin: "10px 0" } },
                window.SP_REACT.createElement(ControllerButton, { onClick: () => setMusicPanel(musicPanel === "settings" ? null : "settings"), onCancel: navigateBack }, musicPanel === "settings" ? "Hide playlist settings" : "Playlist settings"),
                window.SP_REACT.createElement(ControllerButton, { onClick: () => setMusicPanel(musicPanel === "files" ? null : "files"), onCancel: navigateBack }, musicPanel === "files" ? "Hide local files" : "Browse local files"),
                window.SP_REACT.createElement(ControllerButton, { onClick: () => setMusicPanel(musicPanel === "storage" ? null : "storage"), onCancel: navigateBack }, musicPanel === "storage" ? "Hide song storage" : "Song storage")),
            musicPanel === "storage" && window.SP_REACT.createElement(SongStorage, { embedded: true, Button: ControllerButton, onClose: () => setMusicPanel(null), onChanged: () => { handleSongStorageChanged(); void loadTrack(); } }),
            musicPanel === "settings" && window.SP_REACT.createElement("div", { className: "themedeck-compact-settings", style: { padding: 12, marginTop: 8, borderRadius: 6, background: "rgba(255,255,255,.04)" } },
                window.SP_REACT.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 8 } }, "Playlist settings"),
                loading ? window.SP_REACT.createElement(DFL.Spinner, null) : track ? window.SP_REACT.createElement(window.SP_REACT.Fragment, null,
                    window.SP_REACT.createElement(DFL.Focusable, { "flow-children": "row", style: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 } },
                        window.SP_REACT.createElement(ControllerButton, { onCancel: navigateBack, onClick: handleTrackPreviewToggle }, playback.appId === appId && playback.status === "playing" ? "Pause" : "Play"),
                        window.SP_REACT.createElement(ControllerButton, { onCancel: navigateBack, onClick: handleRemove }, "Unassign all songs"),
                        window.SP_REACT.createElement(DeleteAssignedSong, { assignment: assignmentKey, path: track.path, Button: ControllerButton, onDeleted: () => { handleSongStorageChanged(); void loadTrack(); } })),
                    window.SP_REACT.createElement(DFL.Focusable, { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 24px" } },
                        window.SP_REACT.createElement(DFL.SliderField, { className: "themedeck-compact-slider", value: Math.round(track.volume * 100), label: "Volume", min: 0, max: 100, step: 5, valueSuffix: "%", showValue: true, onChange: handleTrackVolumeChange }),
                        window.SP_REACT.createElement(DFL.SliderField, { className: "themedeck-compact-slider", value: track.startOffset, label: "Start skip", min: 0, max: 30, step: 0.25, valueSuffix: "s", showValue: true, onChange: handleTrackStartOffsetChange }),
                        window.SP_REACT.createElement("div", { style: { gridColumn: "1 / -1" } },
                            window.SP_REACT.createElement(DFL.ToggleField, { checked: track.loop, label: "Loop playlist", onChange: handleTrackLoopChange })))) : window.SP_REACT.createElement("div", { style: { fontSize: 13 } }, "No music selected yet.")),
            musicPanel === "files" && window.SP_REACT.createElement("div", { style: { padding: 12, marginTop: 8, borderRadius: 6, background: "rgba(255,255,255,.04)" } },
                window.SP_REACT.createElement("div", { style: { fontSize: 14, fontWeight: 700, marginBottom: 8 } }, "Local audio files"),
                window.SP_REACT.createElement("div", { style: {
                        width: "100%",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.5rem",
                    } },
                    window.SP_REACT.createElement("div", { style: {
                            display: "flex",
                            width: "100%",
                            gap: "0.5rem",
                            alignItems: "center",
                            flexWrap: "wrap",
                        } },
                        window.SP_REACT.createElement(ControllerButton, { buttonRef: (element) => {
                                localBrowseButtonRef.current = element;
                            }, onCancel: navigateBack, onClick: goUp }, "Up"),
                        directoryShortcuts.map((shortcut) => (window.SP_REACT.createElement(ControllerButton, { key: shortcut.label, onCancel: navigateBack, onClick: () => refreshDirectory(shortcut.path), style: { minWidth: "6rem", whiteSpace: "nowrap" } }, shortcut.label)))),
                    window.SP_REACT.createElement("div", { style: {
                            fontFamily: "monospace",
                            fontSize: "0.78rem",
                            lineHeight: 1.35,
                            opacity: 0.85,
                            wordBreak: "break-word",
                        } }, currentDir)),
                window.SP_REACT.createElement("div", { style: { marginTop: 8, maxHeight: 240, overflowY: "auto" } }, browserLoading ? (window.SP_REACT.createElement(DFL.Spinner, null)) : (window.SP_REACT.createElement("div", { style: {
                        width: "100%",
                        display: "grid",
                        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                        gap: "4px",
                        paddingRight: "0.25rem",
                    } },
                    browser.dirs.map((dir) => (window.SP_REACT.createElement(ControllerButton, { key: `dir-${dir}`, onCancel: navigateBack, onClick: () => handleDirClick(dir), style: {
                            justifyContent: "flex-start",
                            minHeight: 28,
                            width: "100%",
                            textAlign: "left",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                        } },
                        "\uD83D\uDCC1 ",
                        dir))),
                    audioFiles.map((file) => (window.SP_REACT.createElement(ControllerButton, { key: `file-${file}`, onCancel: navigateBack, onClick: () => handleFileClick(file), style: {
                            justifyContent: "flex-start",
                            minHeight: 28,
                            width: "100%",
                            textAlign: "left",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                        } },
                        track ? "Add" : "Assign",
                        ": ",
                        file))),
                    !browser.dirs.length && !audioFiles.length ? (window.SP_REACT.createElement("div", { style: { opacity: 0.6 } }, "No folders or audio files here.")) : null)))))));
};
const ChangeGlobalTheme = () => window.SP_REACT.createElement(ChangeTheme, { scope: "global" });
const ChangeStoreTheme = () => window.SP_REACT.createElement(ChangeTheme, { scope: "store" });
const handleSongStorageChanged = () => {
    // Drop stale references before stopPlayback schedules another autoplay pass.
    latestTracksForAutoPlay = {};
    latestGlobalTrackForAutoPlay = null;
    latestStoreTrackForAutoPlay = null;
    ++playInvocationCounter;
    stopPlayback(false, "storage_changed");
    clearAudioCache();
    window.dispatchEvent(new Event(TRACKS_UPDATED_EVENT));
};
var index = definePlugin(() => {
    routerHook.addGlobalComponent("ThemeDeckNowPlaying", NowPlayingCard);
    const stopDeckShelves = startDeckShelvesIntegration(fetchTracks, getSteamLibraryGames);
    startLocationWatcher();
    startSteamAppWatchers();
    startAutoPlaybackCoordinator();
    const gamePatches = GAME_DETAIL_ROUTES.map((path) => injectBridgeIntoRoute(path));
    const appMenuClassUnpatch = patchAppMenuClass();
    // The older hooks only run when the class hook is unavailable.
    const appMenuCreationUnpatch = appMenuClassUnpatch ? null : patchAppMenuCreation();
    const contextMenuUnpatch = appMenuClassUnpatch ? null : patchContextMenuFocus();
    const showContextMenuUnpatch = appMenuClassUnpatch ? null : patchShowContextMenu();
    routerHook.addRoute("/themedeck/storage", () => window.SP_REACT.createElement(SongStorage, { Button: ControllerButton, onChanged: handleSongStorageChanged }), { exact: true });
    routerHook.addRoute("/themedeck/global", () => window.SP_REACT.createElement(ChangeGlobalTheme, null), { exact: true });
    routerHook.addRoute("/themedeck/store", () => window.SP_REACT.createElement(ChangeStoreTheme, null), { exact: true });
    routerHook.addRoute("/themedeck/:appid", () => window.SP_REACT.createElement(ChangeTheme, null), { exact: true });
    return {
        name: "ThemeDeck",
        titleView: (window.SP_REACT.createElement("div", { style: { display: "flex", flexDirection: "column", lineHeight: 1.1 } },
            window.SP_REACT.createElement("div", { className: DFL.staticClasses.Title }, "ThemeDeck"),
            window.SP_REACT.createElement("div", { style: { fontSize: "0.68rem", opacity: 0.72, marginTop: "0.1rem" } }, BUILD_LABEL.replace(/^ThemeDeck Build\s*/, "")))),
        icon: window.SP_REACT.createElement(FaMusic, null),
        content: window.SP_REACT.createElement(Content, null),
        onDismount() {
            routerHook.removeGlobalComponent("ThemeDeckNowPlaying");
            stopDeckShelves();
            stopLocationWatcher();
            stopSteamAppWatchers();
            stopAutoPlaybackCoordinator();
            stopPlayback(false, "onDismount");
            clearAudioCache();
            appMenuClassUnpatch?.();
            appMenuCreationUnpatch?.();
            contextMenuUnpatch?.();
            showContextMenuUnpatch?.();
            gamePatches.forEach((patch, index) => {
                try {
                    routerHook.removePatch(GAME_DETAIL_ROUTES[index], patch);
                }
                catch (error) {
                    console.error("[ThemeDeck] remove patch failed", error);
                }
            });
            try {
                routerHook.removeRoute("/themedeck/:appid");
            }
            catch (error) {
                console.error("[ThemeDeck] remove route failed", error);
            }
            try {
                routerHook.removeRoute("/themedeck/global");
            }
            catch (error) {
                console.error("[ThemeDeck] remove global route failed", error);
            }
            try {
                routerHook.removeRoute("/themedeck/store");
                routerHook.removeRoute("/themedeck/storage");
            }
            catch (error) {
                console.error("[ThemeDeck] remove store route failed", error);
            }
        },
    };
});

export { index as default };
//# sourceMappingURL=index.js.map
