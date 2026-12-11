// Record toggle with real microphone access where available
export function initRecorder() {
  const recBtn = document.getElementById('rec-btn');
  const label = document.getElementById('rec-label');

  let stream = null;
  let recorder = null;
  let chunks = [];
  let timer = null;
  let seconds = 0;

  function fmt(s) {
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }

  function reset(text) {
    clearInterval(timer);
    recBtn.setAttribute('aria-pressed', 'false');
    recBtn.setAttribute('aria-label', 'Record this sentence');
    label.textContent = text || 'Tap to record';

    if (stream) {
      stream.getTracks().forEach(function (track) {
        track.stop();
      });
      stream = null;
    }
  }

  recBtn.addEventListener('click', function () {
    if (recBtn.getAttribute('aria-pressed') === 'true') {
      if (recorder && recorder.state !== 'inactive') recorder.stop();
      else reset();
      return;
    }

    if (!navigator.mediaDevices || !window.MediaRecorder) {
      label.textContent = 'Recording isn’t supported in this browser';
      return;
    }

    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
      stream = s;
      chunks = [];
      seconds = 0;
      recorder = new MediaRecorder(s);

      recorder.ondataavailable = function (e) {
        if (e.data.size) chunks.push(e.data);
      };

      recorder.onstop = function () {
        const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
        // TODO: upload `blob` with the consent record, language and province
        console.log('Recorded clip', blob);
        reset('Saved. Tap to record again');
      };

      recorder.start();
      recBtn.setAttribute('aria-pressed', 'true');
      recBtn.setAttribute('aria-label', 'Stop recording');
      label.textContent = 'Recording… 0:00 · tap to stop';

      timer = setInterval(function () {
        seconds++;
        label.textContent = 'Recording… ' + fmt(seconds) + ' · tap to stop';
      }, 1000);
    }).catch(function () {
      label.textContent = 'Allow microphone access to record';
    });
  });
}
