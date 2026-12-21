const fs = require('node:fs')
const {spawnSync} = require('node:child_process')
const {frames, timings} = JSON.parse(fs.readFileSync('anim.json', 'utf8'))
function ffmpeg(args, input) {
  const p = spawnSync(process.argv[2] || 'ffmpeg', ['-loglevel','error', ...args], {input,windowsHide:true})
  if (p.status !== 0) throw p.error || new Error(String(p.stderr))
  return p.stdout
}
for (const [r, name] of [[7,'working'],[6,'waiting'],[8,'ready']]) {
  const pngs = frames[r].map(b => Buffer.from(b,'base64'))
  const gif = ffmpeg(['-f','image2pipe','-vcodec','png','-i','pipe:0',
    '-filter_complex','split[a][b];[a]palettegen=reserve_transparent=1[p];[b][p]paletteuse=dither=none',
    '-loop','0','-f','gif','pipe:1'],Buffer.concat(pngs))
  // Write the actual Codex hold times to each GIF graphic control extension.
  let i=0, p=13+(gif[10]&128 ? 3*(2<<(gif[10]&7)) : 0)
  while (p<gif.length && gif[p]!==59) {
    if (gif[p]===33) {
      if (gif[p+1]===249) gif.writeUInt16LE(timings[r][i++]/10,p+4)
      p+=2
    } else if (gif[p]===44) {
      const d=gif[p+9]
      p+=11+(d&128 ? 3*(2<<(d&7)) : 0)
    } else throw new Error('Unexpected GIF structure')
    while (gif[p]) p+=gif[p]+1
    p++
  }
  if (i!==timings[r].length) throw new Error('Frame count differs')
  fs.writeFileSync(name+'.gif',gif)
}
