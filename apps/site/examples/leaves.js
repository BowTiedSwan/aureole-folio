import { arcade, seal, floatStudy, herbarium, bee } from './art.js'

export const examples = [
  {
    id:'gate', name:'The gate of birds', label:'I · Illuminated opening',
    detail:'An architectural headpiece, a painted opening word and a rosette in the outer margin.',
    folio:{theme:'celestial', lang:'he', title:'שער הציפורים', rubric:'מתוך ספר הגן · דף ראשון',
      sections:[
        {figure:arcade, text:'ארבע ציפורים עומדות בין עמודי השער. כאשר השחר נוגע באבן, הראשונה פונה אל הגן והאחרות מקשיבות.', initial:true},
        {heading:'בקצה הדף', text:'הצייר השאיר בין המגדלים חלונות קטנים. מבעד לכל חלון נראה ענף אחר, ובכל ענף מסתתר סיפור.', marginArt:seal, margin:'שמונה עלי כותרת סביב נקודת זהב אחת.'}
      ]}
  },
  {
    id:'clock', name:'The keeper of hours', label:'II · Mechanical commentary',
    detail:'A public-domain miniature of al-Jazari’s elephant clock, paired with a new explanatory sketch. The figure sits at reading-start on the right.',
    folio:{theme:'notebook', lang:'ar', title:'حارس الساعات', rubric:'دفتر الحيل · الورقة الثانية',
      sections:[
        {heading:'ساعة الفيل', text:'فوق ظهر الفيل برج صغير، وعلى قبّته طائر. تتوزّع الشخصيات على طبقات، فتقرأ العين حركة الساعة من أعلى الرسم إلى أسفله.', initial:true, placement:'start',
          figure:{src:'https://images.metmuseum.org/CRDImages/is/web-large/DP234075.jpg', alt:'صفحة من كتاب الجزري تصوّر ساعة الفيل، من مجموعة متحف المتروبوليتان.'}},
        {heading:'من الحركة إلى الإشارة', text:'في الرسم الجانبي نموذج مبسّط: تتحرّك العوّامة مع سطح الماء، وينقل الخيط حركتها إلى ثقل في الجهة المقابلة. راقب موضع الخيط عند البكرة.', marginArt:floatStudy, margin:'دراسة للحركة، وليست نسخة من آلية الساعة الأصلية.'}
      ]}
  },
  {
    id:'lavender', name:'A ledger of lavender', label:'III · Field notebook',
    detail:'Three stems share a ruled baseline. A separate bee study belongs to the observation beside it and follows that paragraph on a narrow screen.',
    folio:{theme:'herbal', lang:'en', title:'A ledger of lavender', rubric:'Kitchen garden · observations in June',
      sections:[
        {figure:herbarium, heading:'Before the bees arrive', text:'At first light the upright stem casts the shortest line across the paper. I marked its foot in ink, then turned the other two cuttings to see where the leaves leave the stalk.', initial:true},
        {heading:'A visitor at noon', text:'A bee worked from the lowest open flower upward. By the time I had drawn a single wing it had crossed to the next spike. The pencil marks record its pauses; the ink records only what held still.', marginArt:bee, margin:'In the margin: the wing is nearly clear. Leave a little of the paper untouched.'}
      ]}
  }
]
