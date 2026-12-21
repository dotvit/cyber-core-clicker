function openLeaderboardModal() {
  const modal = document.getElementById('lb-modal');
  const list = document.getElementById('lb-list');
  if (!modal || !list) return;

  modal.style.display = 'flex';
  list.innerHTML = `<div class="placeholder-msg">${currentLang === 'en' ? 'Loading...' : 'Загрузка...'}</div>`;

  if (ysdk && lb) {
    lb.getLeaderboardEntries('top_flops', { quantityTop: 10, includeUser: true, quantityAround: 2 })
      .then(res => {
        if (!res.entries || res.entries.length === 0) {
          renderDemoLeaderboard(list);
          return;
        }
        list.innerHTML = '';
        res.entries.forEach(entry => {
          const isMe = res.userRank === entry.rank;
          const approxFlops = Math.pow(10, entry.score / 1000);
          const name = entry.player.publicName || (currentLang === 'en' ? 'Cyber Engineer' : 'Кибер-инженер');
          list.innerHTML += `
            <div class="lb-row ${isMe ? 'me' : ''}">
              <span>#${entry.rank} <b>${name}</b></span>
              <span style="color:var(--gold); font-weight:800;">${formatNum(approxFlops)}</span>
            </div>
          `;
        });
      })
      .catch(() => renderDemoLeaderboard(list));
  } else {
    renderDemoLeaderboard(list);
  }
}

function renderDemoLeaderboard(list) {
  const myScore = Math.max(1, state.totalScore);
  const rows = [
    { rank: 1, name: 'NeoArchitect', score: Math.max(myScore * 45, 1e18) },
    { rank: 2, name: 'QuantumMind', score: Math.max(myScore * 12, 5e14) },
    { rank: 3, name: 'CyberFox', score: Math.max(myScore * 3.2, 2e11) },
    { rank: 4, name: currentLang === 'en' ? 'You (Local)' : 'Вы (Локально)', score: myScore, me: true }
  ].sort((a, b) => b.score - a.score);

  list.innerHTML = '';
  rows.forEach((r, idx) => {
    list.innerHTML += `
      <div class="lb-row ${r.me ? 'me' : ''}">
        <span>#${idx + 1} <b>${r.name}</b></span>
        <span style="color:var(--gold); font-weight:800;">${formatNum(r.score)}</span>
      </div>
    `;
  });
}

document.getElementById('lb-btn')?.addEventListener('click', openLeaderboardModal);
document.getElementById('close-lb-btn')?.addEventListener('click', () => {
  document.getElementById('lb-modal').style.display = 'none';
});
