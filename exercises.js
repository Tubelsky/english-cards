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
,{
 id:'dans-birthday',
 title:"Dan's Birthday Party",
 he:'מסיבת יום ההולדת של דן',
 added:'2026-12-20',
 text:[
  "Today is Friday. It is Dan's birthday. He is eleven years old. Dan has a party in the garden. His friends Yoni, Maya and Ben come to the party.",
  "Dan's mother makes a big chocolate cake. There are eleven candles on the cake. The children sing \"Happy Birthday\" and Dan blows out the candles. Then they eat cake and drink orange juice.",
  "Dan gets a lot of presents. Maya gives him a book about space. Yoni and Ben give him a new football. After the party, the children play football in the garden. Dan is very happy. He says, \"This is the best birthday ever!\""
 ],
 parts:[
  {type:'vocab',title:'Words from the story',he:'כרטיסיות מילים',sub:'שמע את המילה ובחר את התרגום הנכון.',items:[
   ['birthday','יום הולדת'],['party','מסיבה'],['garden','גינה'],['friends','חברים'],['mother','אמא'],['makes','מכינה'],['cake','עוגה'],['candles','נרות'],
   ['sing','לשיר'],['blows out','מכבה בנשיפה'],['drink','לשתות'],['presents','מתנות'],['space','חלל'],['new','חדש'],['after','אחרי'],['happy','שמח']
  ]},
  {type:'open',title:'A. Answer the questions',he:'חלק א: ענה על השאלות',sub:'כתוב תשובה קצרה באנגלית.',items:[
   {q:'What day is it today?',he:'איזה יום היום?',a:'Friday.',need:[['friday']]},
   {q:'How old is Dan?',he:'בן כמה דן?',a:'He is eleven.',need:[['eleven','11']]},
   {q:'Where is the party?',he:'איפה המסיבה?',a:'In the garden.',need:[['garden']]},
   {q:"What does Dan's mother make?",he:'מה אמא של דן מכינה?',a:'A big chocolate cake.',need:[['cake']]},
   {q:'What do the children drink?',he:'מה הילדים שותים?',a:'Orange juice.',need:[['juice']]},
   {q:'What does Maya give Dan?',he:'מה מאיה נותנת לדן?',a:'A book about space.',need:[['book']]}
  ]},
  {type:'tf',title:'B. True or False',he:'חלק ב: נכון או לא נכון',sub:'בחר True אם המשפט נכון לפי הסיפור, או False אם לא.',items:[
   {q:'The party is on Saturday.',he:'המסיבה בשבת.',a:false,why:'The party is on Friday.'},
   {q:'There are eleven candles on the cake.',he:'יש אחד עשר נרות על העוגה.',a:true,why:'Dan is eleven, so there are eleven candles.'},
   {q:'Yoni gives Dan a book.',he:'יוני נותן לדן ספר.',a:false,why:'Maya gives him a book. Yoni and Ben give him a football.'},
   {q:'After the party, the children play football.',he:'אחרי המסיבה הילדים משחקים כדורגל.',a:true,why:'They play football in the garden.'},
   {q:'Dan is sad.',he:'דן עצוב.',a:false,why:'Dan is very happy.'}
  ]},
  {type:'find',title:'C. Find in the text',he:'חלק ג: מצא בטקסט',sub:'חפש בסיפור והעתק את המילים.',items:[
   {q:"Three of Dan's friends",he:'שלושה חברים של דן',n:3,words:['yoni','maya','ben'],a:'Yoni, Maya, Ben'},
   {q:'Two things to eat or drink',he:'שני דברים לאכול או לשתות',n:2,words:['cake','juice','orange','chocolate'],a:'cake, orange juice'},
   {q:'The opposite of "sad"',he:'ההפך של "עצוב"',n:1,words:['happy'],a:'happy'}
  ]}
 ]
}
];
