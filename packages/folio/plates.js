import {svgAsset} from './index.js'

const repeat = (count, draw) => Array.from({length:count}, (_, index) => draw(index)).join('')
const ink = '#403425', gold = '#c99f57', blue = '#344f69'
const rotate = (angle, shape) => `<g transform="rotate(${angle} 180 130)">${shape}</g>`
const star = '<path d="m0-7 1.7 5.3L7 0 1.7 1.7 0 7-1.7 1.7-7 0-1.7-1.7Z" fill="#e1c27d"/>'
const wheel = `
  <circle cx="180" cy="130" r="113" fill="#d7b87d" stroke="${ink}" stroke-width="2"/>
  <circle cx="180" cy="130" r="105" fill="none" stroke="${ink}"/>
  ${repeat(120,i=>rotate(i*3,`<path d="M180 18v${i%5===0?8:3}" stroke="${ink}" stroke-width=".8"/>`))}
  <circle cx="180" cy="130" r="96" fill="${blue}" stroke="${ink}" stroke-width="2"/>
  ${repeat(55,i=>`<circle cx="${180+Math.cos(i*2.4)*Math.sqrt(i/55)*92}" cy="${130+Math.sin(i*2.4)*Math.sqrt(i/55)*92}" r="${i%4?0.7:1.6}" fill="#f3d996"/>`)}
  ${repeat(6,i=>rotate(i*30,`<ellipse cx="180" cy="130" rx="48" ry="92" fill="none" stroke="${gold}" stroke-width=".7"/>`))}
  ${repeat(12,i=>rotate(i*30,`<g transform="translate(180 45) scale(.6)">${star}</g>`))}
  ${repeat(16,i=>rotate(i*22.5,`<path d="M175 110q9-10 5-27q12 19 5 28" fill="${gold}" stroke="${ink}" stroke-width=".8"/>`))}
  <circle cx="180" cy="130" r="23" fill="#dbb36d" stroke="${ink}"/>
  <path d="M162 125q5-5 11 0m13 0q6-5 11 0m-20 1-2 10 5 1m-8 5q7 4 14-1" fill="none" stroke="${ink}"/>
  <path d="m82 174 190-87-180 98z" fill="#b59051" fill-opacity=".72" stroke="${ink}"/>
  <circle cx="180" cy="130" r="4" fill="#f5d992" stroke="${ink}"/>`

const herbal = `
  <g stroke="#504832" stroke-linejoin="round">
  <path d="M169 243Q213 154 173 24" fill="none" stroke-width="3"/>
  ${repeat(9,i=>{
    const side=i%2?-1:1, y=210-i*19
    return `<g transform="translate(${182+8*Math.sin(i/2)} ${y}) scale(${side} 1)">
      <path d="M0 0Q28-17 63-41Q35-43 13-27Q3-19 0 0Z" fill="${i%3?'#718156':'#95a16a'}"/>
      <path d="M0 0Q23-27 61-40m-41 24 2-12m9 6 4-11m-2 10 13-1" fill="none" stroke-width=".8"/>
    </g>`})}
  ${repeat(5,i=>`<g transform="translate(${174+i*3} ${27+i*5}) rotate(${i*69})"><ellipse cy="-9" rx="5" ry="11" fill="#9d5148"/><circle r="3" fill="${gold}"/></g>`)}
  </g>`
const wing = `
  <g fill="none" stroke="#714b34">
  <path d="M38 194Q134 95 315 48Q259 118 226 173Q183 148 147 200Q102 177 38 194Z" fill="#c59e6338" stroke-width="2"/>
  ${repeat(16,i=>`<path d="M${43+i*5} ${191-i*3} Q${125+i*6} ${117+i} ${161+i*9} ${164-i*7}" stroke-width="${i%3?'.7':'1.4'}"/>`)}
  <path d="m41 195 262-141M40 190 302 52M81 213l179-95M80 209l2 8m176-102 3 7" />
  <circle cx="82" cy="172" r="12"/><circle cx="82" cy="172" r="7"/>
  </g>`
function plate(drawing, alt) {
  const marks = repeat(23,i=>`<path d="M${16+i*15} 254v-${i%5===0?6:3}" stroke="${ink}" stroke-width=".7"/>`)
  return svgAsset(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 266"><path d="M12 254h336" stroke="#ad9469"/>${marks}${drawing}</svg>`,alt)
}
export const plates = {
  celestial:plate(wheel,'A brass celestial dial, with a sixteen-rayed sun and a rotating pointer.'),
  herbal:plate(herbal,'A painted botanical study of a flowering stem and its branching leaf veins.'),
  notebook:plate(wing,'A sepia pen study of a mechanical wing, showing its ribs and pivot.')
}
