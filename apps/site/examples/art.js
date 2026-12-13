import { svgAsset } from 'aureole-folio'

const repeat = (count, draw) => Array.from({length: count}, (_, i) => draw(i)).join('')
const ink = '#463723', gold = '#c9a255', blue = '#254664', red = '#a14736'
function drawing(viewBox, body, alt) {
  return svgAsset(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" stroke="${ink}" stroke-linejoin="round">${body}</svg>`, alt)
}
function rosette(x, y, radius) {
  return `<g transform="translate(${x} ${y})"><circle r="${radius}" fill="${gold}"/>
    ${repeat(8, i => `<ellipse transform="rotate(${i * 45})" cy="${-radius * .46}" rx="${radius * .17}" ry="${radius * .38}" fill="${red}" stroke-width=".6"/>`)}
    <circle r="${radius * .2}" fill="#f3d996"/></g>`
}
function tower(x) {
  return `<g transform="translate(${x} 0)">
    <path d="M-9 96V38l-3-3v-6h5v4h4v-4h5v4h4v-4h5v6l-3 3v58Z" fill="${gold}"/>
    <path d="M-9 29 0 11l9 18zm6 64V55q3-10 6 0v38z" fill="${red}"/>
    <path d="M-8 39H8M-8 43H8M-9 94H9M0 11V4l9 2-9 3" fill="none"/></g>`
}
export const arcade = drawing('0 0 400 103', `
  <rect x="7" y="12" width="386" height="85" fill="${blue}" stroke="${gold}" stroke-width="4"/>
  ${repeat(18, i => rosette(21+i*21,22,4.4))}
  ${repeat(4, i => `<g transform="translate(${20+i*90} 0)">
    <path d="M0 97V80Q3 55 24 53Q38 50 45 34Q53 51 66 53Q88 57 90 80V97" fill="#efe2bd" stroke="${gold}" stroke-width="3"/>
    <path d="M20 88q17-4 23-25q3-8 10-6q8 2 6 9l8 3-10 1q-3 11-15 12l-16 9 6-10Z" fill="${i%2?red:blue}"/>
    <path d="M31 80q12-13 18-13q-2 11-18 13m11 2-1 6m6-7 1 6" fill="${gold}"/><circle cx="54" cy="61" r="1"/>
  </g>`)}
  ${repeat(5,i => tower(20+i*90))}`, 'ארקדה מוזהבת ובה ארבע ציפורים בין מגדלים')

export const seal = drawing('0 0 90 90', `<circle cx="45" cy="45" r="38" fill="${blue}" stroke="${gold}" stroke-width="4"/>${rosette(45,45,30)}`, '')

export const floatStudy = drawing('0 0 140 138', `
  <path d="M24 28v80q34 11 67 0V28" fill="#eddcba" stroke-width="2"/>
  <path d="M25 67q10-4 18 0t18 0t18 0l11-2v42q-32 10-65 0z" fill="#8aa7a7"/>
  <ellipse cx="57" cy="66" rx="17" ry="5" fill="${gold}"/>
  <path d="M57 62V21h47v70" fill="none"/><circle cx="104" cy="21" r="8" fill="${gold}"/>
  <path d="M98 91h12v15H98z" fill="${red}"/>
  ${repeat(8,i=>`<path d="M12 ${38+i*9}h${i%2?4:8}" fill="none"/>`)}
  <path d="M14 121h106m-103-3-3 3 3 3m100-6 3 3-3 3" fill="none"/>`, 'رسم توضيحي لعوّامة وخيط يمرّ فوق بكرة')

function lavender(x, turn, scale) {
  return `<g transform="translate(${x} 153) rotate(${turn}) scale(${scale})">
    <path d="M0 0Q-5-50 0-127" fill="none" stroke="#52623b" stroke-width="2"/>
    ${repeat(5,i=>`<g transform="translate(-1 ${-25-i*17})"><path d="M0 0q-19-5-24-20Q-5-15 0 0m0-5q17-13 21-26Q4-24 0-5" fill="#819069" stroke-width=".7"/></g>`)}
    ${repeat(6,i=>`<g transform="translate(0 ${-96-i*6})"><ellipse transform="rotate(-33)" cx="-3" cy="-2" rx="3.3" ry="6" fill="#827298"/><ellipse transform="rotate(33)" cx="3" cy="-2" rx="3.3" ry="6" fill="#a69ab8"/></g>`)}
  </g>`
}
export const herbarium = drawing('0 0 370 172', `
  <path d="M12 155h346" stroke="#968365"/>${lavender(70,-17,.75)}${lavender(166,12,1.08)}${lavender(262,26,.88)}
  ${repeat(34,i=>`<path d="M${19+i*10} 155v${i%5?3:7}" stroke-width=".7"/>`)}
  <g font-family="serif" font-size="12" fill="${ink}" stroke="none"><text x="77" y="60">i.</text><text x="200" y="27">ii.</text><text x="320" y="59">iii.</text></g>`,
  'Three ink-and-wash studies of lavender stems, drawn at different angles against a ruled baseline.')

export const bee = drawing('0 0 100 75', `<g transform="rotate(-18 50 40)">
  <g fill="#e1dfc4"><ellipse cx="41" cy="26" rx="19" ry="9" transform="rotate(35 41 26)"/><ellipse cx="59" cy="23" rx="10" ry="16"/>
  <path d="m27 17 26 20m-15-9 3-5m14 11 8-21" fill="none"/></g>
  <ellipse cx="43" cy="42" rx="19" ry="10" fill="${gold}"/><path d="M33 34q-3 9 0 16m8-18q-3 11 0 20m8-20q-2 9 0 18" fill="none" stroke-width="3"/>
  <circle cx="62" cy="39" r="8" fill="${ink}"/><path d="m66 33 8-9m-6 11 12-4M42 50l-5 9-9 2m20-11 5 10 8 2" fill="none"/></g>`, 'Pen study of a bee with two translucent wings.')
