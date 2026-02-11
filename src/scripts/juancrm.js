document.addEventListener('DOMContentLoaded', function () {
  const scene = document.querySelector('a-scene');
  const assets = scene ? scene.querySelector('a-assets') : null;
  const splash = document.getElementById('splash');
  const loading = document.querySelector('#splash .loading');
  const startButton = document.getElementById('btnEnter');

  if (!scene || !assets || !splash || !loading || !startButton) {
    return;
  }

  startButton.style.display = 'none';
  startButton.style.opacity = '0';

  const managedAssets = Array.from(
    assets.querySelectorAll('a-asset-item, img, audio, video')
  );

  const total = managedAssets.length;
  let completed = 0;
  let errored = 0;
  let isResolved = false;

  const unlockAudioContext = function () {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
  };

  const updateReadyState = function () {
    if (isResolved || completed < total) {
      return;
    }

    isResolved = true;
    loading.style.display = 'none';
    startButton.style.display = 'block';
    startButton.style.opacity = '1';

    if (errored > 0) {
      startButton.textContent = 'ERROR DE CARGA';
      startButton.setAttribute('data-ready', 'false');
      return;
    }

    startButton.textContent = 'ENTER';
    startButton.setAttribute('data-ready', 'true');
  };

  const settledAssets = new WeakSet();

  const onAssetDone = function (assetEl, hasError) {
    if (settledAssets.has(assetEl)) {
      return;
    }
    settledAssets.add(assetEl);

    completed += 1;
    if (hasError) {
      errored += 1;
    }
    updateReadyState();
  };

  managedAssets.forEach(function (assetEl) {
    const tagName = assetEl.tagName.toLowerCase();
    const isImage = tagName === 'img';

    if (assetEl.hasLoaded === true) {
      onAssetDone(assetEl, false);
      return;
    }

    if (isImage && assetEl.complete && assetEl.naturalWidth > 0) {
      onAssetDone(assetEl, false);
      return;
    }

    assetEl.addEventListener(
      'load',
      function () {
        onAssetDone(assetEl, false);
      },
      { once: true }
    );

    assetEl.addEventListener(
      'loaded',
      function () {
        onAssetDone(assetEl, false);
      },
      { once: true }
    );

    assetEl.addEventListener(
      'error',
      function () {
        const assetSrc = assetEl.getAttribute('src') || '(sin src)';
        console.error('Asset failed:', assetSrc, assetEl);
        onAssetDone(assetEl, true);
      },
      { once: true }
    );
  });

  if (total === 0) {
    completed = 0;
    updateReadyState();
  }

  startButton.addEventListener('click', function () {
    if (startButton.getAttribute('data-ready') !== 'true') {
      window.location.reload();
      return;
    }

    unlockAudioContext();
    splash.style.display = 'none';
    scene.emit('scene-started');
  });

  // Avoid infinite spinner if one asset never dispatches events.
  setTimeout(function () {
    if (!isResolved && completed < total) {
      const pending = managedAssets.filter(function (assetEl) {
        return !settledAssets.has(assetEl);
      });

      pending.forEach(function (assetEl) {
        const assetSrc = assetEl.getAttribute('src') || '(sin src)';
        console.warn('Asset pending timeout:', assetSrc, assetEl);
      });

      errored += pending.length;
      completed += pending.length;
      updateReadyState();
    }
  }, 180000);
});
