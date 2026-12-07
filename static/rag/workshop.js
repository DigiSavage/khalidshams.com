(() => {
  const root = document.querySelector('#azure-build');
  if (!root) return;

  const modes = [...root.querySelectorAll('input[name="rag-ws-mode"]')];
  const checks = [...root.querySelectorAll('input[data-ws-check]')];
  const optional = root.querySelector('[data-optional="status"]');
  const result = root.querySelector('#rag-ws-route-result');
  const count = root.querySelector('#rag-ws-progress');
  const bar = root.querySelector('#rag-ws-progress-bar');
  const download = root.querySelector('#rag-ws-download');
  const storageKey = 'khalidshams-rag-azure-workshop-v1';

  function mode() { return modes.find(input => input.checked)?.value || 'knowledge'; }
  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
      if (saved.mode === 'status') modes.find(input => input.value === 'status').checked = true;
      checks.forEach(input => { input.checked = Boolean(saved.checked?.includes(input.dataset.wsCheck)); });
    } catch { /* Storage is optional. */ }
  }
  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({
        mode: mode(),
        checked: checks.filter(input => input.checked).map(input => input.dataset.wsCheck)
      }));
    } catch { /* The course still works when storage is unavailable. */ }
  }
  function render() {
    const withStatus = mode() === 'status';
    const required = checks.filter(input => withStatus || input.dataset.wsCheck !== 'mcp');
    const completed = required.filter(input => input.checked).length;
    optional.classList.toggle('is-optional', !withStatus);
    result.textContent = withStatus
      ? 'Add MCP after the policy path works. The order service must authorize each read; the agent never receives refund authority.'
      : 'Start with RAG only. The order-status MCP step remains available to inspect, but is optional for this route.';
    count.textContent = `${completed} of ${required.length} required proof points recorded`;
    bar.max = required.length;
    bar.value = completed;
    bar.textContent = `${completed} of ${required.length}`;
    save();
  }
  function exportChecklist() {
    const withStatus = mode() === 'status';
    const lines = [
      '# Azure RAG and agent build checklist',
      '',
      `Route: ${withStatus ? 'Policy answer plus read-only order status MCP' : 'Policy answer, RAG only'}`,
      'Status: personal planning record, not evidence of Azure deployment or production readiness.',
      '',
      '## Proof points'
    ];
    root.querySelectorAll('[data-ws-step]').forEach(step => {
      const input = step.querySelector('input[data-ws-check]');
      const label = step.querySelector('summary b')?.textContent || input.dataset.wsCheck;
      const suffix = input.dataset.wsCheck === 'mcp' && !withStatus ? ' (optional for this route)' : '';
      lines.push(`- [${input.checked ? 'x' : ' '}] ${label}${suffix}`);
    });
    lines.push('', 'Review each linked Microsoft guide for the current portal path before creating resources.',
      'Do not put credentials, customer data or private interview notes in this checklist.', '');
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'azure-rag-agent-build-checklist.md';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  load();
  modes.forEach(input => input.addEventListener('change', render));
  checks.forEach(input => input.addEventListener('change', render));
  download.addEventListener('click', exportChecklist);
  render();
})();
