$('start').addEventListener('click', start);
$('reset').addEventListener('click', reset);
$('duration').addEventListener('change', reset);
$('next').addEventListener('click', advance);
document.querySelectorAll('[data-signal]').forEach((button) => {
  button.addEventListener('click', () => {
    if (!isPlaying() || state.level !== 1 || state.phase !== 'input' || state.canAdvance) return;
    state.actual.push(Number(button.dataset.signal));
    $('memory-note').textContent = `Введено: ${state.actual.length}/5`;
    if (state.actual.length === state.expected.length) {
      if (checkSequence(state.expected, state.actual)) completeLevel();
      else mistake();
    }
  });
});
$('reaction').addEventListener('click', () => {
  if (!isPlaying() || state.level !== 3 || state.canAdvance) return;
  if (state.phase === 'waiting') {
    mistake();
  } else if (state.phase === 'active') {
    const ms = Math.round(performance.now() - state.signalTime);
    completeLevel();
    $('status').textContent += ` · Реакція: ${ms} мс`;
  }
});
reset();
