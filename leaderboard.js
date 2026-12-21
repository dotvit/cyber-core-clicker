const lbModal = document.getElementById('lb-modal');
const lbList = document.getElementById('lb-list');

const LB_I18N = {
  ru: {
    you: 'Вы',
    empty: 'Рекордов пока нет. Станьте первым!',
    mock: 'Доступно после загрузки в Яндекс Игры',
    error: 'Не удалось загрузить рейтинг'
  },
  en: {
    you: 'You',
    empty: 'No records yet. Be the first!',
    mock: 'Available after publishing on Yandex Games',
    error: 'Failed to load leaderboard'
  },
  de: {
    you: 'Du',
    empty: 'Noch keine Rekorde. Sei der Erste!',
    mock: 'Verfügbar nach Veröffentlichung auf Yandex Games',
    error: 'Bestenliste konnte nicht geladen werden'
  },
  es: {
    you: 'Tú',
    empty: 'Aún no hay récords. ¡Sé el primero!',
    mock: 'Disponible tras publicar en Yandex Games',
    error: 'Error al cargar la clasificación'
  },
  fr: {
    you: 'Vous',
    empty: 'Aucun record pour le moment. Soyez le premier !',
    mock: 'Disponible après publication sur Yandex Games',
    error: 'Échec du chargement du classement'
  },
  kk: {
    you: 'Сіз',
    empty: 'Әзірге рекордтар жоқ. Бірінші болыңыз!',
    mock: 'Яндекс Ойындарға жүктегеннен кейін қолжетімді',
    error: 'Рейтингті жүктеу мүмкін болмады'
  }
};

function renderLeaderboardRows(entries, myRank) {
  const dict = LB_I18N[currentLang] || LB_I18N.ru;
  if (!entries || entries.length === 0) {
    lbList.innerHTML = `<div class="placeholder-msg">${dict.empty}</div>`;
    return;
  }

  lbList.innerHTML = '';
  entries.forEach(entry => {
    const isMe = entry.rank === myRank;
    const rawName = entry.player && entry.player.publicName ? entry.player.publicName : `#${entry.rank}`;
    const name = isMe ? `${rawName} (${dict.you})` : rawName;
    const scorePower = (entry.score || 0) / 1000;
    const approxFlops = scorePower > 0 ? formatNum(Math.pow(10, scorePower)) : '0';

    const row = document.createElement('div');
    row.className = `lb-row ${isMe ? 'me' : ''}`;
    row.innerHTML = `
      <span><b>#${entry.rank}</b> ${name}</span>
      <span style="color:var(--gold); font-weight:800;">${approxFlops} FLOPS</span>
    `;
    lbList.appendChild(row);
  });
}

function openLeaderboard() {
  if (!lbModal || !lbList) return;
  lbModal.style.display = 'flex';
  const dict = LB_I18N[currentLang] || LB_I18N.ru;

  if (typeof ysdk === 'undefined' || !ysdk || !lb) {
    const myApprox = formatNum(state.totalScore || 0);
    lbList.innerHTML = `
      <div class="lb-row me">
        <span><b>#1</b> ${dict.you}</span>
        <span style="color:var(--gold); font-weight:800;">${myApprox} FLOPS</span>
      </div>
      <div class="placeholder-msg" style="padding:20px 10px; font-size:12px;">${dict.mock}</div>
    `;
    return;
  }

  lbList.innerHTML = '<div class="placeholder-msg" style="padding:20px;">⏳ ...</div>';

  lb.getLeaderboardEntries('topflops', { quantityTop: 10, includeUser: true, quantityAround: 3 })
    .then(res => {
      const myRank = res.userRank || -1;
      renderLeaderboardRows(res.entries, myRank);
    })
    .catch(() => {
      lbList.innerHTML = `<div class="placeholder-msg">${dict.error}</div>`;
    });
}

document.getElementById('lb-btn')?.addEventListener('click', openLeaderboard);
document.getElementById('close-lb-btn')?.addEventListener('click', () => {
  if (lbModal) lbModal.style.display = 'none';
});
