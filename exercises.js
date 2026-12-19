/* כל תרגיל הוא אובייקט אחד ברשימה. כדי להוסיף תרגיל: להעתיק בלוק, לשנות id (באנגלית, בלי רווחים) ואת התוכן. */
window.EXERCISES=[
{
 id:'my-dog-max',
 title:'My Dog Max',
 he:'הכלב שלי מקס',
 added:'2026-12-19',
 text:[
  'Hi! My name is Noa. I am ten years old. I live in Haifa with my mom, my dad and my little brother, Tom. We have a dog. His name is Max. Max is big and brown. He has long ears and a short tail.',
  'Every morning, I give Max food and water. After school, Tom and I take Max to the park. Max likes to run and play with a ball. He doesn\'t like cats!',
  'On Saturday, we go to the beach. Max loves the sea. He swims with my dad. I think Max is the best dog in the world.'
 ],
 parts:[
  {type:'vocab',title:'Words from the story',he:'כרטיסיות מילים',sub:'שמע את המילה ובחר את התרגום הנכון.',items:[
   ['live','לגור'],['little','קטן'],['big','גדול'],['brown','חום'],['ears','אוזניים'],['tail','זנב'],['short','קצר'],
   ['every morning','כל בוקר'],['food','אוכל'],['after school','אחרי בית הספר'],['ball','כדור'],['beach','חוף ים'],
   ['sea','ים'],['swims','שוחה'],['the best','הכי טוב'],['world','עולם']
  ]},
  {type:'open',title:'A. Answer the questions',he:'חלק א: ענה על השאלות',sub:'כתוב תשובה קצרה באנגלית.',items:[
   {q:'How old is Noa?',he:'בת כמה נועה?',a:'She is ten.',need:[['ten','10']]},
   {q:'Where does Noa live?',he:'איפה נועה גרה?',a:'In Haifa.',need:[['haifa']]},
   {q:'What color is Max?',he:'באיזה צבע מקס?',a:'Brown.',need:[['brown']]},
   {q:'What does Noa do every morning?',he:'מה נועה עושה כל בוקר?',a:'She gives Max food and water.',need:[['food'],['water']]},
   {q:'What does Max like to do in the park?',he:'מה מקס אוהב לעשות בפארק?',a:'Run and play with a ball.',need:[['run','play','ball']]},
   {q:'Where does the family go on Saturday?',he:'לאן המשפחה הולכת בשבת?',a:'To the beach.',need:[['beach','sea']]}
  ]},
  {type:'tf',title:'B. True or False',he:'חלק ב: נכון או לא נכון',sub:'בחר True אם המשפט נכון לפי הסיפור, או False אם לא.',items:[
   {q:'Max is small.',he:'מקס קטן.',a:false,why:'Max is big.'},
   {q:'Tom is Noa\'s brother.',he:'תום הוא האח של נועה.',a:true,why:'Tom is Noa\'s little brother.'},
   {q:'Max likes cats.',he:'מקס אוהב חתולים.',a:false,why:'He doesn\'t like cats.'},
   {q:'Max swims with Noa\'s mom.',he:'מקס שוחה עם אמא של נועה.',a:false,why:'He swims with her dad.'}
  ]},
  {type:'find',title:'C. Find in the text',he:'חלק ג: מצא בטקסט',sub:'חפש בסיפור והעתק את המילים.',items:[
   {q:'Two body parts',he:'שני איברים בגוף',n:2,words:['ears','tail'],a:'ears, tail'},
   {q:'Two family members',he:'שני בני משפחה',n:2,words:['mom','dad','brother'],a:'mom, dad, brother (any two)'},
   {q:'The opposite of "long"',he:'ההפך של "ארוך"',n:1,words:['short'],a:'short'}
  ]}
 ]
}
];
