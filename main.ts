// RLE
f=require('fs'),d=f.readdirSync('/input')[0],s=f.readFileSync('/input/'+d,'utf8').split('\n'),f.writeFileSync('/output/'+d.slice(0,-2)+'out',s.slice(1).map(x=>x.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n'))
