/* ==========================================================================
   VISIONLAB — Accessible Science Experiment Application
   Module: speech.js (Web Speech API Audio Assistant)
   Provides text-to-speech playback, pause/resume, replay, rate control,
   clear visual status updates, and graceful fallback.
   ========================================================================== */

window.VisionSpeech = (function () {
  const supported = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  let currentText = '';
  let currentLabel = 'No instruction selected';
  let rate = 1.0;
  let state = 'ready'; // 'ready' | 'playing' | 'paused' | 'unsupported'
  let onStateChange = null;
  let utterance = null;

  function setStatusCallback(cb) {
    onStateChange = cb;
    emit();
  }

  function emit() {
    if (typeof onStateChange === 'function') {
      onStateChange({
        supported,
        state: supported ? state : 'unsupported',
        rate,
        currentText,
        currentLabel
      });
    }
  }

  function setRate(newRate) {
    const parsed = parseFloat(newRate);
    if (!Number.isNaN(parsed) && parsed >= 0.6 && parsed <= 1.6) {
      rate = parsed;
      emit();
    }
  }

  function getRate() {
    return rate;
  }

  function setCurrentContent(text, label) {
    currentText = (text || '').trim();
    currentLabel = label || 'Instruction ready';
    emit();
  }

  function pickPreferredVoice() {
    if (!supported) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || !voices.length) return null;
    const english = voices.filter(v => /^en[-_]/i.test(v.lang));
    return (
      english.find(v => /natural|google|microsoft|samantha|aria|zira/i.test(v.name)) ||
      english[0] ||
      voices[0]
    );
  }

  function stop() {
    if (!supported) return;
    window.speechSynthesis.cancel();
    state = 'ready';
    utterance = null;
    emit();
  }

  function speak(text, label) {
    const targetText = (text !== undefined ? text : currentText).trim();
    if (!targetText) return false;

    currentText = targetText;
    if (label) currentLabel = label;

    if (!supported) {
      state = 'unsupported';
      emit();
      return false;
    }

    try {
      window.speechSynthesis.cancel();
      utterance = new SpeechSynthesisUtterance(currentText);
      utterance.lang = 'en-GB';
      utterance.rate = rate;
      utterance.pitch = 1.0;

      const voice = pickPreferredVoice();
      if (voice) utterance.voice = voice;

      utterance.onstart = () => {
        state = 'playing';
        emit();
      };
      utterance.onpause = () => {
        state = 'paused';
        emit();
      };
      utterance.onresume = () => {
        state = 'playing';
        emit();
      };
      utterance.onend = () => {
        state = 'ready';
        emit();
      };
      utterance.onerror = () => {
        state = 'ready';
        emit();
      };

      state = 'playing';
      emit();
      window.speechSynthesis.speak(utterance);
      return true;
    } catch (err) {
      state = 'ready';
      emit();
      return false;
    }
  }

  function pauseOrResume() {
    if (!supported) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      state = 'paused';
      emit();
    } else if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      state = 'playing';
      emit();
    } else if (currentText) {
      speak(currentText, currentLabel);
    }
  }

  function replay() {
    if (currentText) {
      speak(currentText, currentLabel);
    }
  }

  if (supported && typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
    window.speechSynthesis.onvoiceschanged = () => emit();
  }

  return {
    supported,
    setStatusCallback,
    setRate,
    getRate,
    setCurrentContent,
    speak,
    pauseOrResume,
    stop,
    replay,
    getState: () => ({ supported, state: supported ? state : 'unsupported', rate, currentText, currentLabel })
  };
})();
