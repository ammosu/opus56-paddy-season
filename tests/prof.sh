#!/usr/bin/env bash
# 模擬熱點：tests/prof.sh <probe 參數...>
cd "$(dirname "$0")/.."; d=$(mktemp -d logs/prof.XXXX)
node --cpu-prof --cpu-prof-dir="$d" tests/probe.mjs "$@" > /dev/null
node -e "
const fs=require('fs');const d=process.argv[1];const p=JSON.parse(fs.readFileSync(d+'/'+fs.readdirSync(d)[0]));const self={};const dt=p.timeDeltas;const id={};p.nodes.forEach(n=>id[n.id]=n);p.samples.forEach((s,i)=>{const n=id[s];const k=n.callFrame.functionName+':'+n.callFrame.lineNumber;self[k]=(self[k]||0)+dt[i]});console.log(Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,14).map(([k,v])=>k+' '+(v/1000).toFixed(0)+'ms').join('\n'))" "$d"
