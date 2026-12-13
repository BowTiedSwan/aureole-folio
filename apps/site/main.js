import { mountFolio } from 'aureole-folio'
import 'aureole-folio/style.css'
import { plates } from 'aureole-folio/plates'

const leaves = {
  en: [
    ['The celestial dial', 'Observe the slender hand. As the heavens turn, its shadow traces the hours across a field of beaten gold.'],
    ['A flowering stem', 'From one stem the leaves unfold in turns, each catching the light its neighbour leaves behind.'],
    ['On the flight of birds', 'Consider the wing in extension. Its longest ribs carry the cloth; the small joint bears the changing load.']
  ],
  he: [
    ['גלגל הרקיע', 'הביטו במחוג הדק. עם תנועת הכוכבים צלו מסמן את השעות על פני לוח הזהב.'],
    ['ענף פורח', 'מתוך גבעול אחד נפרשים העלים בזה אחר זה, וכל עלה פונה מעט לעבר האור.'],
    ['על מעוף הציפורים', 'התבוננו בכנף הפרושה. הצלעות הארוכות נושאות את הקרום והמפרק הקטן מאפשר תנועה.']
  ],
  ar: [
    ['قرص السماء', 'تأمّل المؤشر الرفيع. كلما دارت النجوم رسم ظلّه مسار الساعات على صفحة من الذهب.'],
    ['ساق مزهرة', 'تنبت الأوراق من ساق واحدة بالتناوب، وتميل كل ورقة نحو الضوء الذي تتركه جارتها.'],
    ['في طيران الطيور', 'تأمّل الجناح حين يمتدّ. تحمل أضلاعه الطويلة الغشاء ويسمح المفصل الصغير بالحركة.']
  ]
}
const themes = Object.keys(plates)
const buttons = document.querySelectorAll('.choices button')
const language = document.querySelector('#script')
let theme = 'celestial', dispose
function render() {
  const lang = language.value, index = themes.indexOf(theme)
  const [title, text] = leaves[lang][index]
  dispose?.()
  dispose = mountFolio(document.querySelector('#specimen'), {
    theme, lang, title, rubric: {en:'The book of observations', he:'ספר התצפיות', ar:'كتاب المشاهدات'}[lang],
    sections:[{text, initial:true, figure:plates[theme]}]
  })
  buttons.forEach(button => button.setAttribute('aria-pressed', String(button.value === theme)))
  document.querySelector('#number').textContent = `Fol. 0${index+1}r`
}
buttons.forEach(button => button.addEventListener('click', () => { theme = button.value; render() }))
language.addEventListener('change', render)
render()
