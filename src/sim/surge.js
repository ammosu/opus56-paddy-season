// 倒地推出去的浪：離機身軸線走了多遠、還有多高。畫面、鏡頭、推倒農夫都用這一份
export const SP = 32, KD = .29, LIFE = 11, A0 = 6, A1 = 88;
export const waveDist = t => 7 + SP * (1 - Math.exp(-KD * t)) / KD, waveH = (t, wet) => (10.5 * Math.min(1, t / .55) ** 1.4 * Math.exp(-t * .33)) * (.30 + .70 * wet);
export const axisDist = (f, x, z) => { const l = Math.min(A1, Math.max(A0, (x - f.ox) * f.dx + (z - f.oz) * f.dz)), nx = x - f.ox - f.dx * l, nz = z - f.oz - f.dz * l, d = Math.hypot(nx, nz) || 1; return [d, nx / d, nz / d]; };
