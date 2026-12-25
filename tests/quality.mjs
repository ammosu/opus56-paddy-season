// 自動降級的行為：node tests/quality.mjs（假的顯示卡：每級各要多少毫秒，螢幕 60 Hz）
import { Auto, LADDER } from '../src/quality.js'; let bad = 0;
const run = (name, cost, sec, want, o = {}) => { const q = new Auto(o.top ?? 2); let t = 0, n = 0, worst = 0; const hz = o.hz || 60, log = [q.lv]; while (t < sec) { const c = cost(q.lv, t), f = o.lock ? Math.max(1000 / o.lock, Math.ceil(c / (1000 / hz) - .02) * 1000 / hz) : Math.max(1, Math.ceil(c / (1000 / hz) - .02)) * 1000 / hz; if (q.step(f, Math.min(.1, f / 1000))) { n++; log.push(q.lv); } t += f / 1000; if (t > sec * .5 && f > 20.5) worst += f / 1000; } const ok = want(q.lv, n, worst / (sec * .5)); if (!ok) bad++; console.log(ok ? '通過' : '失敗', name, '級', log.slice(0, 14).join('→'), `換 ${n} 次，後半段慢格佔 ${(worst / sec * 200).toFixed(0)}%`); };
const w = [1.6, 1.3, 1, .82, .62, .45, .32]; // 每級相對的工作量
run('快的顯示卡不動', l => 8 * w[l], 120, (l, n) => l === 2 && n === 0); run('144 Hz 也不動', l => 8 * w[l], 60, (l, n) => l === 2 && n === 0, { hz: 144 });
run('慢一倍的筆電', l => 30 * w[l], 240, (l, n, s) => l >= 4 && s < .1); run('非常慢', l => 90 * w[l], 120, l => l === LADDER.length - 1); run('別人暫時佔用後會回來', (l, t) => (t > 20 && t < 45 ? 34 : 9) * w[l], 200, l => l === 2);
run('卡在邊緣不會來回跳', l => 19 * w[l], 600, (l, n, s) => n < 14 && s < .1); run('系統鎖 30 格：畫質還回去', () => 9, 120, l => l === 2, { lock: 30 }); run('手機夠快就升解析度', l => 7 * w[l], 60, l => l === 0, { top: 0 });
console.log(bad ? bad + ' 項失敗' : '全部通過'); process.exit(bad ? 1 : 0);
