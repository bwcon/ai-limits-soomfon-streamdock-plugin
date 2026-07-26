// Shared Property Inspector helpers for the AI Usage plugin.
// Exposes window.AIUsagePI with the Stream Deck PI socket glue, manual
// localization loading, and the accent palette list used by every action PI.
window.AIUsagePI = (() => {
  const accentPalettes = [
    { id: "emerald", name: "Emerald", top: "#34D399", bottom: "#34D399" },
    { id: "azure", name: "Azure", top: "#38BDF8", bottom: "#38BDF8" },
    { id: "violet", name: "Violet", top: "#A78BFA", bottom: "#A78BFA" },
    { id: "amber", name: "Amber", top: "#FBBF24", bottom: "#FBBF24" },
    { id: "rose", name: "Rose", top: "#FB7185", bottom: "#FB7185" },
    { id: "teal", name: "Teal", top: "#2DD4BF", bottom: "#2DD4BF" },
    { id: "gold", name: "Gold", top: "#D4A338", bottom: "#D4A338" },
    { id: "slate", name: "Slate", top: "#94A3B8", bottom: "#94A3B8" },
    { id: "ice-silver", name: "Ice Silver", top: "#bfd7ea", bottom: "#e8ecef" },
    { id: "blue-cyan", name: "Blue Cyan", top: "#94a9ff", bottom: "#28e3ff" },
    { id: "cyan-lime", name: "Cyan Lime", top: "#00f3ff", bottom: "#39ff14" },
    { id: "peach-orange", name: "Peach Orange", top: "#ffc09b", bottom: "#ff8a2a" },
  ];

  /**
   * Boots the Stream Deck PI websocket and hands back a small controller.
   * @param {(settings:object, ctx:object) => void} onReady called once settings load.
   */
  function connect(onReady) {
    let websocket = null;
    let uuid = null;
    let actionInfo = null;
    let settings = {};
    let readyCb = onReady;

    function send(event, payload) {
      if (!websocket || websocket.readyState !== 1) return;
      const message = { event, context: uuid };
      if (payload !== undefined) message.payload = payload;
      websocket.send(JSON.stringify(message));
    }

    const api = {
      get settings() { return settings; },
      get actionInfo() { return actionInfo; },
      setSettings(next) {
        settings = Object.assign({}, settings, next);
        send("setSettings", settings);
      },
      getSettings() { send("getSettings"); },
    };

    window.connectElgatoStreamDeckSocket = (inPort, inUUID, inRegisterEvent, inInfo, inActionInfo) => {
      uuid = inUUID;
      try { actionInfo = JSON.parse(inActionInfo); } catch (_) { actionInfo = inActionInfo; }
      let info = {};
      try { info = JSON.parse(inInfo); } catch (_) { info = {}; }

      if (actionInfo && actionInfo.payload && actionInfo.payload.settings) {
        settings = actionInfo.payload.settings;
      }

      const lang = (info && info.application && info.application.language) || "en";
      loadLocalization(lang).then((loc) => {
        applyLocalization(loc, actionInfo);

        websocket = new WebSocket("ws://127.0.0.1:" + inPort);
        websocket.onopen = () => {
          websocket.send(JSON.stringify({ event: inRegisterEvent, uuid: inUUID }));
          send("getSettings");
        };
        websocket.onmessage = (evt) => {
          let data;
          try { data = JSON.parse(evt.data); } catch (_) { return; }
          if (data.event === "didReceiveSettings" && data.payload && data.payload.settings) {
            settings = data.payload.settings;
            if (readyCb) { readyCb(settings, api); readyCb = null; }
          }
        };
      });
    };

    return api;
  }

  async function loadLocalization(lang) {
    const tryLoad = async (code) => {
      try {
        const res = await fetch("../" + code + ".json");
        if (!res.ok) return null;
        const json = await res.json();
        return (json && json.Localization) || {};
      } catch (_) {
        return null;
      }
    };
    return (await tryLoad(lang)) || (await tryLoad("en")) || {};
  }

  function applyLocalization(loc, actionInfo) {
    const isDial = actionInfo && actionInfo.action && actionInfo.action.endsWith('.dial');
    document.querySelectorAll("[data-i18n-content]").forEach((el) => {
      const key = el.getAttribute("data-i18n-content");
      const specificKey = isDial ? key + "_DIAL" : key + "_KEY";
      if (loc[specificKey]) {
        el.textContent = loc[specificKey];
      } else if (loc[key]) {
        el.textContent = loc[key];
      }
    });
  }

  return { connect, accentPalettes };
})();
