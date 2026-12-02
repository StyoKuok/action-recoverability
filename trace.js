const trace = document.querySelector('#trace-controls');
const values = Object.fromEntries(
  ['first-label', 'first-detail', 'second-label', 'second-detail', 'select-detail', 'trace-status']
    .map(id => [id, document.getElementById(id)])
);

function showTrace() {
  const inputs = new FormData(trace);
  const early = inputs.get('timing') === 'early';
  const wide = inputs.get('width') === '2';
  const covered = early || wide;
  const probe = covered
    ? 'The repeat schedule identifies which alarm runs on weekdays.'
    : 'The read reveals the repeat days. The weekday ID is absent from the retained list.';
  const proposal = wide
    ? 'The proposal retains both matching alarm IDs.'
    : early
      ? 'With one slot, the proposal keeps the weekday ID using the observed repeat days.'
      : 'The two matching alarms have the same label. With one slot, the proposal retains the weekend ID in this example.';

  values['first-label'].textContent = early ? 'Probe' : 'Propose';
  values['first-detail'].textContent = early ? probe : proposal;
  values['second-label'].textContent = early ? 'Propose' : 'Probe';
  values['second-detail'].textContent = early ? proposal : probe;
  values['select-detail'].textContent = covered
    ? 'The weekday ID remains available. The selector uses the schedule to choose the correct update.'
    : 'The selector can reject the weekend alarm. A correct write requires recovering the weekday ID.';
  values['trace-status'].textContent = covered
    ? 'The target survives in the retained list.'
    : 'The retained list excludes the target.';
}

trace.addEventListener('change', showTrace);
showTrace();
