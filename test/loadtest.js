// Belastingstest: simuleert N telefoons + quizmaster + Commissaris.
// Speelt één vraag van ronde 1 en (als er gebeurtenissen zijn) één gebeurtenis van ronde 2,
// en ruimt daarna alles op (scores en spelers worden gewist!).
// Gebruik:  node test/loadtest.js [url] [aantal] [wachtwoord]
//   bv.     node test/loadtest.js https://jouw-quiz.onrender.com 300 geheim
const { io } = require('socket.io-client');

const URL = process.argv[2] || 'http://localhost:3000';
const N = +(process.argv[3] || 300);
const PW = process.argv[4] || process.env.ADMIN_PASSWORD || 'quizmaster';
const LETTERS = ['A', 'B', 'C', 'D'];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const pct = (arr, p) => arr[Math.min(arr.length - 1, Math.floor(arr.length * p))];

(async () => {
  console.log(`Test tegen ${URL} met ${N} telefoons`);
  const host = io(URL, { transports: ['websocket'] });
  let hs = null;
  host.on('state', s => { hs = s; });
  await new Promise(r => host.on('connect', r));
  const ok = await new Promise(r => host.emit('host:auth', PW, r));
  if (!ok.ok) { console.error('Wachtwoord fout'); process.exit(1); }
  await sleep(300);
  const hasQuiz = hs.quiz.qTotal > 0, hasTl = hs.tlList.length > 0;
  if (!hasQuiz && !hasTl) { console.error('Er staan nog geen vragen of gebeurtenissen in.'); process.exit(1); }
  const act = a => host.emit('host:action', a);
  act({ type: 'resetScores' }); // schone lei, zodat gebeurtenis 1 nog niet gespeeld is
  await sleep(200);

  // ---------- telefoons verbinden in golven ----------
  const phones = [];
  const t0 = Date.now();
  const joinTimes = [];
  for (let i = 0; i < N; i++) {
    const s = io(URL, { transports: ['websocket'], forceNew: true });
    phones.push(new Promise(resolve => {
      s.on('connect', () => {
        const t = Date.now();
        // eerst de boodschap-vraag overslaan; als overslaan uit staat, een testboodschap sturen
        s.emit('player:join', { skipped: true }, res => {
          if (res.needMessage) {
            s.emit('player:join', { message: '(belastingstest)' }, r2 => { joinTimes.push(Date.now() - t); resolve({ s, team: r2.team }); });
          } else { joinTimes.push(Date.now() - t); resolve({ s, team: res.team }); }
        });
      });
      s.on('connect_error', e => console.error('verbindingsfout', e.message));
    }));
    if (i % 25 === 24) await sleep(100);
  }
  const ps = await Promise.all(phones);
  const teams = ps.reduce((a, p) => (a[p.team]++, a), { rood: 0, groen: 0 });
  joinTimes.sort((a, b) => a - b);
  console.log(`Verbonden in ${Date.now() - t0} ms. Teams:`, teams, `| aanmelden p50 ${pct(joinTimes, .5)} ms, p95 ${pct(joinTimes, .95)} ms`);

  async function massVote(choiceFor) {
    const vt = [];
    let refused = 0;
    await Promise.all(ps.map(async (p, i) => {
      await sleep(Math.random() * 3000);
      const choice = choiceFor(p);
      const t = Date.now();
      const res = await new Promise(r => p.s.emit('player:vote', choice, r));
      vt.push(Date.now() - t);
      if (!res.ok) refused++;
      if (i % 10 === 0) await new Promise(r => p.s.emit('player:vote', choice, r)); // dubbel tikken
    }));
    vt.sort((a, b) => a - b);
    console.log(`  Stemmen verwerkt: p50 ${pct(vt, .5)} ms, p95 ${pct(vt, .95)} ms, max ${vt[vt.length - 1]} ms, geweigerd ${refused}`);
  }

  // ---------- ronde 1 ----------
  const choiceIdx = hs.quiz.list.findIndex(x => x.type !== 'statements');
  const stmIdx = hs.quiz.list.findIndex(x => x.type === 'statements');
  if (choiceIdx >= 0) {
    console.log('\nRonde 1 · één goed antwoord');
    act({ type: 'setMode', mode: 'quiz' }); await sleep(150);
    act({ type: 'goto', index: choiceIdx }); await sleep(200);
    act({ type: 'showAnswers' }); await sleep(200);
    act({ type: 'startCountdown' }); await sleep(300);
    const correct = hs.quiz.correct;
    console.log('  Aftellen gestart, goede antwoord =', LETTERS[correct], '| seconden:', hs.countdownSeconds);
    await massVote(p => {
      const good = p.team === 'rood' ? Math.random() < .7 : Math.random() < .4;
      return good ? LETTERS[correct] : LETTERS[(correct + 1 + Math.floor(Math.random() * 3)) % 4];
    });
    act({ type: 'stopVoting' }); await sleep(200);
    const late = await new Promise(r => ps[0].s.emit('player:vote', 'A', r));
    console.log('  Stem na sluiten geweigerd:', !late.ok);
    act({ type: 'reveal' }); await sleep(400);
    const q = hs.quiz.list[hs.quiz.qNumber - 1];
    const h = hs.quiz.history[q.id];
    console.log('  Uitslag rood:', h.stats.rood, 'groen:', h.stats.groen);
    console.log('  % goed:', { rood: Math.round(h.pct.rood * 100) + '%', groen: Math.round(h.pct.groen * 100) + '%' }, '→ bonus:', h.bonus);
    console.log('  Totaal stemmen', h.stats.rood.total + h.stats.groen.total, 'van', N);
  }

  if (stmIdx >= 0) {
    console.log('\nRonde 1 · stellingen');
    act({ type: 'setMode', mode: 'quiz' }); await sleep(150);
    act({ type: 'goto', index: stmIdx }); await sleep(200);
    act({ type: 'showAnswers' }); await sleep(200);
    act({ type: 'startCountdown' }); await sleep(300);
    const truths = hs.quiz.list[stmIdx].truths;
    const trueL = LETTERS.filter((_, i) => truths[i]);
    console.log('  Waar:', trueL.join(', ') || '(geen)');
    // rood vinkt vooral de ware aan, groen vinkt willekeurig aan
    await massVote(p => {
      const set = LETTERS.filter((L, i) => p.team === 'rood' ? (truths[i] ? Math.random() < .8 : Math.random() < .2) : Math.random() < .5);
      return set.length ? set : [LETTERS[Math.floor(Math.random() * 4)]];
    });
    act({ type: 'stmPicks', team: 'rood', letters: trueL });
    act({ type: 'stmPicks', team: 'groen', letters: LETTERS });
    act({ type: 'reveal' }); await sleep(400);
    const h = hs.quiz.history[hs.quiz.list[stmIdx].id];
    for (const t of ['rood', 'groen']) console.log(`  Publiek ${t}: ${h.stats[t].total} stemmers, ${h.stats[t].plus} boven 0 = ${Math.round(h.stats[t].plusPct * 100)}% (${h.stats[t].good} goed / ${h.stats[t].bad} fout aangevinkt)`);
    console.log('  Podium (rood alleen ware, groen alles):', h.podiumPoints, '| publiekspunt:', h.bonus);
  }

  // ---------- ronde 2 ----------
  if (hasTl) {
    console.log('\nRonde 2');
    const com = io(URL, { transports: ['websocket'] });
    await new Promise(r => com.on('connect', r));
    await new Promise(r => com.emit('commissaris:auth', PW, r));
    const cact = a => com.emit('host:action', a);
    act({ type: 'setMode', mode: 'timeline' }); await sleep(150);
    act({ type: 'tlGoto', index: 0 }); await sleep(250);
    const ev = hs.tlFull.event, c = ev.correctSlot, n = hs.tlFull.slots.length;
    console.log(`  Gebeurtenis "${ev.title}" (${ev.year}), juiste vak ${c + 1} van ${n}, team ${ev.team} plaatst`);
    await massVote(p => (p.team === 'rood' ? (Math.random() < .6 ? c : (c + 1) % n) : Math.floor(Math.random() * n)));
    cact({ type: 'tlPlace', slot: c }); await sleep(200);
    const late = await new Promise(r => ps[0].s.emit('player:vote', 0, r));
    console.log('  Stem na plaatsing geweigerd:', !late.ok);
    cact({ type: 'tlClaim', slot: null }); await sleep(150);
    act({ type: 'next' }); await sleep(150);
    act({ type: 'next' }); await sleep(250);
    const r = hs.tlFull.event;
    console.log('  Publiek:', { rood: r.stats.rood.total, groen: r.stats.groen.total }, '| punten', r.points, '| bonus', r.bonus);
    cact({ type: 'tlScore' }); await sleep(200);
    console.log('  Stand:', hs.scores);
    com.close();
  }

  // ---------- opruimen ----------
  act({ type: 'resetScores' });
  act({ type: 'resetPlayers' });
  act({ type: 'setMode', mode: 'quiz' });
  await sleep(400);
  ps.forEach(p => p.s.close()); host.close();
  console.log('\nOpgeruimd: scores en testspelers gewist.');
  process.exit(0);
})();
