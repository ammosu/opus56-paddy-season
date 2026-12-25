// 自動降級：看每格花多久，一級一級往下調；穩了再試著往上，試壞了就退回來、下次等久一點。純計算，Node 可測
// 每級：解析度倍率、近處稻子的範圍倍率、倒影解析度倍率、環境遮蔽
export const LADDER = [[1.5, 1, 1, 1], [1.25, 1, 1, 1], [1, 1, 1, 1], [.85, .9, 1, 1], [.75, .7, .8, 1], [.62, .5, .65, 0], [.5, .34, .5, 0]];
export class Auto {
  constructor(top = 2) { this.top = top; this.lv = 2; this.ft = 16; this.warm = 2.5; this.slow = this.good = 0; this.wait = 12; this.up = 99; this.from = null; this.hold = 0; }
  // ms：這一格花的時間；回傳 true 表示換了級
  step(ms, dt) {
    if (this.warm > 0) { this.warm -= dt; this.ft = Math.min(ms, 30); return false; } this.ft += (Math.min(ms, 120) - this.ft) * Math.min(1, dt * 4); this.up += dt; if (this.hold > 0) { this.hold -= dt; return false; }
    if (this.ft > 20.5) { this.good = 0; this.slow += dt; if (this.slow < (this.ft > 40 ? .8 : 1.8)) return false; if (this.lv >= LADDER.length - 1) { if (this.from && this.ft > this.from.ft * .94 && this.ft < 36) { this.lv = this.from.lv; this.from = null; this.hold = 180; this.slow = 0; return true; } return false; } /* 降到底一點都沒變快：是螢幕或系統鎖在 30 格，畫質還回去 */ if (this.up < 9) this.wait = Math.min(300, this.wait * 2.5); if (!this.from) this.from = { lv: this.lv, ft: this.ft }; return this.go(this.ft > 34 ? 2 : 1); }
    this.slow = 0; if (this.ft < 18.5) { this.from = null; if (this.lv > this.top && (this.good += dt) > this.wait) { this.up = 0; return this.go(-1); } } else this.good = 0; return false;
  }
  go(n) { this.lv = Math.max(this.top, Math.min(LADDER.length - 1, this.lv + n)); this.slow = this.good = 0; this.warm = .7; return true; }
}
