/* Camada única de integração com o portal.
   O jogo só conversa com window.PORTAL; trocar de portal é trocar este arquivo ou o valor de PORTAL_KIND.
   'local' = versão do claude.ai e testes; 'crazygames' = pacote do CrazyGames. */
window.PORTAL = (function () {
  const kind = window.PORTAL_KIND || 'local';
  let sdk = null, muted = false, playing = false;
  const muteListeners = [];
  const safe = f => { if (!sdk) return; try { f(sdk); } catch (e) { /* o jogo segue sem o portal */ } };

  async function init() {
    if (kind === 'crazygames' && window.CrazyGames && window.CrazyGames.SDK) {
      try {
        const s = window.CrazyGames.SDK;
        /* fora dos domínios do CrazyGames o SDK fica "disabled": não deixamos o início do jogo esperar por ele */
        const onCG = /crazygames|localhost|127\.0\.0\.1/i.test(location.hostname) || /[?&]useLocalSdk=true/.test(location.search);
        await Promise.race([s.init(), new Promise((_, rej) => setTimeout(() => rej(new Error('sdk-timeout')), onCG ? 8000 : 1500))]);
        if (s.environment === 'local' || s.environment === 'crazygames') {
          sdk = s;
          try { muted = !!(s.game.settings && s.game.settings.muteAudio); } catch (e) {}
          try { s.game.addSettingsChangeListener(st => { muted = !!(st && st.muteAudio); muteListeners.forEach(f => f(muted)); }); } catch (e) {}
        }
      } catch (e) { sdk = null; }
    }
  }

  return {
    kind,
    init,
    get active() { return !!sdk; },
    locale() {
      let l = '';
      if (sdk) { try { l = (sdk.user.systemInfo && sdk.user.systemInfo.locale) || ''; } catch (e) {} }
      if (!l && kind === 'local') l = navigator.language || '';
      return l || 'en';
    },
    loadingStart() { safe(s => s.game.loadingStart()); },
    loadingStop() { safe(s => s.game.loadingStop()); },
    gameplayStart() { if (playing) return; playing = true; safe(s => s.game.gameplayStart()); },
    gameplayStop() { if (!playing) return; playing = false; safe(s => s.game.gameplayStop()); },
    happytime() { safe(s => s.game.happytime()); },
    /* tipo de aparelho pelo SDK ('desktop' | 'tablet' | 'mobile'); null fora do portal */
    deviceType() { if (!sdk) return null; try { const d = sdk.user.systemInfo && sdk.user.systemInfo.device; return d && d.type ? String(d.type).toLowerCase() : null; } catch (e) { return null; } },
    isMuted() { return muted; },
    onMute(f) { muteListeners.push(f); },
    /* gravação: módulo Data do portal quando existir (salva na conta do jogador), senão localStorage */
    getItem(k) { if (sdk && sdk.data) { try { return sdk.data.getItem(k); } catch (e) {} } try { return localStorage.getItem(k); } catch (e) { return null; } },
    setItem(k, v) { if (sdk && sdk.data) { try { sdk.data.setItem(k, v); return; } catch (e) {} } try { localStorage.setItem(k, v); } catch (e) {} }
  };
})();
