// Check Auth
const token = api.getToken();
if (!token) window.location.href = 'login.html';

const user = JSON.parse(localStorage.getItem('user'));
if (user) {
    const display = document.getElementById('username-display');
    if (display) display.textContent = user.username;
}

async function loadHistory() {
    try {
        const history = await api.get('/detection/history');
        const list = document.getElementById('scans-list');
        if (!list) return;

        if (history.length === 0) {
            list.innerHTML = '<p style="text-align: center; color: var(--text-muted);">No scans yet. Start by analyzing an image!</p>';
            return;
        }

        list.innerHTML = history.map(scan => `
      <div class="scan-item glass-panel">
        <div>
          <div style="font-weight: 600; margin-bottom: 0.3rem;">Scan #${scan.id}</div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">${new Date(scan.created_at).toLocaleString()}</div>
        </div>
        <div style="flex: 1; margin: 0 2rem; font-size: 0.9rem;">
          <span class="status-badge status-${scan.result.toLowerCase().includes('real') ? 'real' : scan.result.toLowerCase().includes('ai') ? 'ai' : 'fake'}">
            ${scan.result}
          </span>
          <span style="margin-left: 1rem; color: var(--text-muted); font-size: 0.8rem;">
            Confidence: ${(scan.confidence * 100).toFixed(1)}%
          </span>
        </div>
        <div>
          <a href="results.html?id=${scan.id}" class="btn btn-outline" style="padding: 0.5rem 1rem; font-size: 0.9rem;">View Details</a>
        </div>
      </div>
    `).join('');
    } catch (err) {
        console.error(err);
    }
}

document.addEventListener('DOMContentLoaded', loadHistory);
