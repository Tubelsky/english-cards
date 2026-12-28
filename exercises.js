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
,{
 id:'class-trip',
 title:'Our Class Trip',
 he:'הטיול של הכיתה',
 added:'2026-12-21',
 text:[
  "Today our class goes on a trip to the zoo. We meet at school at eight o'clock in the morning. Our teacher, Mrs. Cohen, counts the children. There are twenty-five children in our class. We go to the zoo by bus.",
  "At the zoo, we see many animals. The monkeys are funny. They jump from tree to tree. The elephant is very big and gray. My friend Eli likes the lions, but I like the penguins best. They are black and white, and they swim very fast.",
  "At twelve o'clock, we eat lunch under a big tree. I have a sandwich and an apple. After lunch, we visit the snakes. Some children are scared, but I am not. We go back to school at three o'clock. We are tired, but happy."
 ],
 parts:[
  {type:'vocab',title:'Words from the story',he:'כרטיסיות מילים',sub:'שמע את המילה ובחר את התרגום הנכון.',items:[
   ['trip','טיול'],['zoo','גן חיות'],['meet','להיפגש'],['teacher','מורה'],['counts','סופרת'],['bus','אוטובוס'],['funny','מצחיק'],['jump','לקפוץ'],
   ['gray','אפור'],['penguins','פינגווינים'],['fast','מהר'],['lunch','ארוחת צהריים'],['under','מתחת'],['scared','מפחדים'],['go back','לחזור'],['tired','עייפים']
  ]},
  {type:'open',title:'A. Answer the questions',he:'חלק א: ענה על השאלות',sub:'כתוב תשובה קצרה באנגלית.',items:[
   {q:'Where does the class go today?',he:'לאן הכיתה נוסעת היום?',a:'To the zoo.',need:[['zoo']]},
   {q:'What time do they meet at school?',he:'באיזו שעה הם נפגשים בבית הספר?',a:"At eight o'clock.",need:[['eight','8']]},
   {q:'How many children are in the class?',he:'כמה ילדים יש בכיתה?',a:'Twenty-five.',need:[['twenty','25']]},
   {q:'How do they go to the zoo?',he:'איך הם נוסעים לגן החיות?',a:'By bus.',need:[['bus']]},
   {q:'What does the writer eat for lunch?',he:'מה הכותב אוכל בארוחת הצהריים?',a:'A sandwich and an apple.',need:[['sandwich','apple']]},
   {q:'What time do they go back to school?',he:'באיזו שעה הם חוזרים לבית הספר?',a:"At three o'clock.",need:[['three','3']]}
  ]},
  {type:'tf',title:'B. True or False',he:'חלק ב: נכון או לא נכון',sub:'בחר True אם המשפט נכון לפי הסיפור, או False אם לא.',items:[
   {q:"The teacher's name is Mrs. Cohen.",he:'השם של המורה הוא גברת כהן.',a:true,why:'Our teacher, Mrs. Cohen, counts the children.'},
   {q:'The monkeys are sad.',he:'הקופים עצובים.',a:false,why:'The monkeys are funny.'},
   {q:'Eli likes the penguins.',he:'אלי אוהב את הפינגווינים.',a:false,why:'Eli likes the lions.'},
   {q:'They eat lunch under a tree.',he:'הם אוכלים ארוחת צהריים מתחת לעץ.',a:true,why:'They eat lunch under a big tree.'},
   {q:'The writer is scared of the snakes.',he:'הכותב מפחד מהנחשים.',a:false,why:'Some children are scared, but the writer is not.'}
  ]},
  {type:'find',title:'C. Find in the text',he:'חלק ג: מצא בטקסט',sub:'חפש בסיפור והעתק את המילים.',items:[
   {q:'Three animals',he:'שלוש חיות',n:3,words:['monkeys','elephant','lions','penguins','snakes'],a:'monkeys, elephant, lions, penguins, snakes (any three)'},
   {q:'Two colors',he:'שני צבעים',n:2,words:['gray','grey','black','white'],a:'gray, black, white (any two)'},
   {q:'The opposite of "slow"',he:'ההפך של "לאט"',n:1,words:['fast'],a:'fast'}
  ]}
 ]
}
,{
 id:'grandmas-house',
 title:"A Rainy Day at Grandma's",
 he:'יום גשום אצל סבתא',
 added:'2026-12-22',
 text:[
  "It is a cold and rainy Saturday. Lior and her sister Shira visit their grandma. Grandma lives in a small house near the sea. She has a garden with many flowers and an old cat. The cat's name is Mitzi.",
  "Grandma is a great cook. Today the girls help her make vegetable soup. Lior cuts the carrots and Shira washes the tomatoes. Grandma puts everything in a big pot. The kitchen smells wonderful!",
  "After lunch, it is still raining, so they can't go outside. They play cards and listen to music. Grandma tells them a story about her childhood in Morocco. At five o'clock, Dad comes to take the girls home. Shira says, \"Thank you, Grandma! Can we come again next week?\""
 ],
 parts:[
  {type:'vocab',title:'Words from the story',he:'כרטיסיות מילים',sub:'שמע את המילה ובחר את התרגום הנכון.',items:[
   ['rainy','גשום'],['cold','קר'],['visit','לבקר'],['sister','אחות'],['near','ליד'],['cook','טבחית'],['vegetable','ירק'],['cuts','חותכת'],
   ['washes','שוטפת'],['pot','סיר'],['smells','מריח'],['still','עדיין'],['outside','בחוץ'],['story','סיפור'],['childhood','ילדות'],['again','שוב']
  ]},
  {type:'open',title:'A. Answer the questions',he:'חלק א: ענה על השאלות',sub:'כתוב תשובה קצרה באנגלית.',items:[
   {q:'What is the weather like on Saturday?',he:'איך מזג האוויר בשבת?',a:'It is cold and rainy.',need:[['rainy','rain','raining','cold']]},
   {q:'Where does Grandma live?',he:'איפה סבתא גרה?',a:'In a small house near the sea.',need:[['sea','house']]},
   {q:"What is the cat's name?",he:'איך קוראים לחתולה?',a:'Mitzi.',need:[['mitzi','mitsi','mizi']]},
   {q:'What do the girls help Grandma make?',he:'במה הבנות עוזרות לסבתא להכין?',a:'Vegetable soup.',need:[['soup']]},
   {q:'What does Lior cut?',he:'מה ליאור חותכת?',a:'The carrots.',need:[['carrots','carrot']]},
   {q:'What time does Dad come?',he:'באיזו שעה אבא מגיע?',a:"At five o'clock.",need:[['five','5']]}
  ]},
  {type:'tf',title:'B. True or False',he:'חלק ב: נכון או לא נכון',sub:'בחר True אם המשפט נכון לפי הסיפור, או False אם לא.',items:[
   {q:'Lior and Shira are sisters.',he:'ליאור ושירה הן אחיות.',a:true,why:'Lior and her sister Shira visit their grandma.'},
   {q:'Grandma has a young cat.',he:'לסבתא יש חתולה צעירה.',a:false,why:'Grandma has an old cat.'},
   {q:'Shira washes the tomatoes.',he:'שירה שוטפת את העגבניות.',a:true,why:'Shira washes the tomatoes.'},
   {q:'The girls play outside after lunch.',he:'הבנות משחקות בחוץ אחרי ארוחת הצהריים.',a:false,why:"It is still raining, so they can't go outside."},
   {q:'Grandma tells a story about Morocco.',he:'סבתא מספרת סיפור על מרוקו.',a:true,why:'She tells them about her childhood in Morocco.'}
  ]},
  {type:'find',title:'C. Find in the text',he:'חלק ג: מצא בטקסט',sub:'חפש בסיפור והעתק את המילים.',items:[
   {q:'Two vegetables',he:'שני ירקות',n:2,words:['carrots','tomatoes','tomato'],a:'carrots, tomatoes'},
   {q:'Two family members',he:'שני בני משפחה',n:2,words:['grandma','sister','dad'],a:'grandma, sister, dad (any two)'},
   {q:'The opposite of "young"',he:'ההפך של "צעיר"',n:1,words:['old'],a:'old'}
  ]}
 ]
}
,{
 id:'sports-day',
 title:'Sports Day',
 he:'יום ספורט',
 added:'2026-12-23',
 text:[
  "Today is Sports Day at our school. All the children wear blue or yellow T-shirts. I am in the blue team with my best friend, Adam. The sun is shining and it is very hot, so we drink a lot of water.",
  "The first game is a running race. Adam runs very fast and he comes first! I come third. Then we play basketball. I am not tall, but I can throw the ball well. Our team wins the game, eleven to eight.",
  "The last game is the tug of war. The yellow team is very strong, and they win. At the end of the day, the head teacher gives medals to the winners. Adam gets a gold medal. I am a little sad, but I am proud of my friend."
 ],
 parts:[
  {type:'vocab',title:'Words from the story',he:'כרטיסיות מילים',sub:'שמע את המילה ובחר את התרגום הנכון.',items:[
   ['wear','ללבוש'],['team','קבוצה'],['shining','זורחת'],['hot','חם'],['race','מרוץ'],['first','ראשון'],['third','שלישי'],['tall','גבוה'],
   ['throw','לזרוק'],['wins','מנצחת'],['last','אחרון'],['end','סוף'],['medals','מדליות'],['winners','מנצחים'],['sad','עצוב'],['proud','גאה']
  ]},
  {type:'open',title:'A. Answer the questions',he:'חלק א: ענה על השאלות',sub:'כתוב תשובה קצרה באנגלית.',items:[
   {q:'What special day is it at school today?',he:'איזה יום מיוחד יש היום בבית הספר?',a:'Sports Day.',need:[['sports','sport']]},
   {q:"What color is the writer's team?",he:'באיזה צבע הקבוצה של הכותב?',a:'Blue.',need:[['blue']]},
   {q:"Who is the writer's best friend?",he:'מי החבר הכי טוב של הכותב?',a:'Adam.',need:[['adam']]},
   {q:'Why do the children drink a lot of water?',he:'למה הילדים שותים הרבה מים?',a:'Because it is very hot.',need:[['hot','sun','shining']]},
   {q:'What is the score of the basketball game?',he:'מה התוצאה של משחק הכדורסל?',a:'Eleven to eight.',need:[['eleven','11'],['eight','8']]},
   {q:'What does Adam get at the end of the day?',he:'מה אדם מקבל בסוף היום?',a:'A gold medal.',need:[['medal','gold']]}
  ]},
  {type:'tf',title:'B. True or False',he:'חלק ב: נכון או לא נכון',sub:'בחר True אם המשפט נכון לפי הסיפור, או False אם לא.',items:[
   {q:'It is a cold day.',he:'זה יום קר.',a:false,why:'It is very hot.'},
   {q:'The writer comes first in the race.',he:'הכותב מגיע ראשון במרוץ.',a:false,why:'Adam comes first. The writer comes third.'},
   {q:'The blue team wins the basketball game.',he:'הקבוצה הכחולה מנצחת במשחק הכדורסל.',a:true,why:'Our team wins the game, eleven to eight.'},
   {q:'The yellow team wins the tug of war.',he:'הקבוצה הצהובה מנצחת במשיכת החבל.',a:true,why:'The yellow team is very strong, and they win.'},
   {q:'The writer is proud of Adam.',he:'הכותב גאה באדם.',a:true,why:'I am proud of my friend.'}
  ]},
  {type:'find',title:'C. Find in the text',he:'חלק ג: מצא בטקסט',sub:'חפש בסיפור והעתק את המילים.',items:[
   {q:'Two colors',he:'שני צבעים',n:2,words:['blue','yellow','gold'],a:'blue, yellow, gold (any two)'},
   {q:'Two sports or games',he:'שני ענפי ספורט או משחקים',n:2,words:['race','running','basketball','tug'],a:'running race, basketball, tug of war (any two)'},
   {q:'The opposite of "weak"',he:'ההפך של "חלש"',n:1,words:['strong'],a:'strong'}
  ]}
 ]
}
,{
 id:'snowy-rabbit',
 title:'Snowy the Rabbit',
 he:'הארנבת סנואי',
 added:'2026-12-24',
 text:[
  "Yael has a new pet. It is a small white rabbit, and its name is Snowy. Snowy has big pink eyes, soft fur and very long ears. Snowy lives in a cage in Yael's room.",
  "Rabbits eat a lot of vegetables. Every day, Yael gives Snowy carrots, lettuce and fresh water. Snowy can't eat chocolate or candy, because it is bad for rabbits. In the afternoon, Yael opens the cage and Snowy hops around the room.",
  "One evening, Yael can't find Snowy! She looks under the bed and behind the door, but Snowy isn't there. Then she hears a little noise in the kitchen. Snowy is next to the fridge, eating a piece of lettuce. Yael laughs and gives Snowy a big hug."
 ],
 parts:[
  {type:'vocab',title:'Words from the story',he:'כרטיסיות מילים',sub:'שמע את המילה ובחר את התרגום הנכון.',items:[
   ['pet','חיית מחמד'],['white','לבן'],['fur','פרווה'],['cage','כלוב'],['vegetables','ירקות'],['lettuce','חסה'],['fresh','טרי'],['bad','רע'],
   ['afternoon','אחר הצהריים'],['hops','מקפצת'],['evening','ערב'],['find','למצוא'],['hears','שומעת'],['noise','רעש'],['laughs','צוחקת'],['hug','חיבוק']
  ]},
  {type:'open',title:'A. Answer the questions',he:'חלק א: ענה על השאלות',sub:'כתוב תשובה קצרה באנגלית.',items:[
   {q:"What is the rabbit's name?",he:'איך קוראים לארנבת?',a:'Snowy.',need:[['snowy','snowie']]},
   {q:'What color is Snowy?',he:'באיזה צבע סנואי?',a:'White.',need:[['white']]},
   {q:'Where does Snowy live?',he:'איפה סנואי גרה?',a:"In a cage in Yael's room.",need:[['cage','room']]},
   {q:'What does Yael give Snowy every day?',he:'מה יעל נותנת לסנואי כל יום?',a:'Carrots, lettuce and fresh water.',need:[['carrots','carrot','lettuce','water']]},
   {q:"Why can't Snowy eat chocolate?",he:'למה סנואי לא יכולה לאכול שוקולד?',a:'Because it is bad for rabbits.',need:[['bad']]},
   {q:'Where does Yael find Snowy?',he:'איפה יעל מוצאת את סנואי?',a:'In the kitchen, next to the fridge.',need:[['kitchen','fridge']]}
  ]},
  {type:'tf',title:'B. True or False',he:'חלק ב: נכון או לא נכון',sub:'בחר True אם המשפט נכון לפי הסיפור, או False אם לא.',items:[
   {q:'Snowy has short ears.',he:'לסנואי יש אוזניים קצרות.',a:false,why:'Snowy has very long ears.'},
   {q:"Snowy lives in Yael's room.",he:'סנואי גרה בחדר של יעל.',a:true,why:"Snowy lives in a cage in Yael's room."},
   {q:'Snowy eats candy every day.',he:'סנואי אוכלת ממתקים כל יום.',a:false,why:"Snowy can't eat candy. It is bad for rabbits."},
   {q:'Yael looks under the bed.',he:'יעל מחפשת מתחת למיטה.',a:true,why:'She looks under the bed and behind the door.'},
   {q:'Yael is angry with Snowy.',he:'יעל כועסת על סנואי.',a:false,why:'Yael laughs and gives Snowy a big hug.'}
  ]},
  {type:'find',title:'C. Find in the text',he:'חלק ג: מצא בטקסט',sub:'חפש בסיפור והעתק את המילים.',items:[
   {q:'Two things Snowy eats or drinks',he:'שני דברים שסנואי אוכלת או שותה',n:2,words:['carrots','lettuce','water'],a:'carrots, lettuce, water (any two)'},
   {q:'Two places in a house',he:'שני מקומות בבית',n:2,words:['room','kitchen'],a:'room, kitchen'},
   {q:'The opposite of "hard"',he:'ההפך של "קשה"',n:1,words:['soft'],a:'soft'}
  ]}
 ]
}
,{
 id:'camping-night',
 title:'A Night in a Tent',
 he:'לילה באוהל',
 added:'2026-12-28',
 text:[
  "Last summer, Omer and his dad went camping in the Galilee. They drove for two hours and stopped next to a quiet river. Dad and Omer put up a green tent between two trees.",
  "In the evening, they collected dry sticks and made a small campfire. They cooked corn and potatoes on the fire. Then they looked up at the sky. There were hundreds of bright stars. Dad showed Omer the moon through a small telescope.",
  "At night, Omer heard a strange sound outside the tent. He was a little afraid, so he took his flashlight and looked out. It was only a hedgehog looking for food! In the morning, they swam in the cold river and packed their bags. Omer said, \"Dad, can we go camping again next month?\""
 ],
 parts:[
  {type:'vocab',title:'Words from the story',he:'כרטיסיות מילים',sub:'שמע את המילה ובחר את התרגום הנכון.',items:[
   ['summer','קיץ'],['river','נהר'],['quiet','שקט'],['tent','אוהל'],['collected','אספו'],['dry','יבש'],['sticks','מקלות'],['campfire','מדורה'],
   ['corn','תירס'],['sky','שמיים'],['bright','זוהר'],['stars','כוכבים'],['moon','ירח'],['strange','מוזר'],['flashlight','פנס'],['hedgehog','קיפוד']
  ]},
  {type:'open',title:'A. Answer the questions',he:'חלק א: ענה על השאלות',sub:'כתוב תשובה קצרה באנגלית.',items:[
   {q:'Who went camping with Omer?',he:'מי יצא לקמפינג עם עומר?',a:'His dad.',need:[['dad','father']]},
   {q:'Where did they put up the tent?',he:'איפה הם הקימו את האוהל?',a:'Between two trees, next to a river.',need:[['trees','tree','river']]},
   {q:'What did they cook on the fire?',he:'מה הם בישלו על האש?',a:'Corn and potatoes.',need:[['corn','potatoes','potato']]},
   {q:'What did Dad show Omer through the telescope?',he:'מה אבא הראה לעומר בטלסקופ?',a:'The moon.',need:[['moon']]},
   {q:'What made the strange sound?',he:'מה עשה את הרעש המוזר?',a:'A hedgehog.',need:[['hedgehog']]},
   {q:'What did they do in the morning?',he:'מה הם עשו בבוקר?',a:'They swam in the river and packed their bags.',need:[['swam','swim','packed','pack','river','bags']]}
  ]},
  {type:'tf',title:'B. True or False',he:'חלק ב: נכון או לא נכון',sub:'בחר True אם המשפט נכון לפי הסיפור, או False אם לא.',items:[
   {q:'The tent was green.',he:'האוהל היה ירוק.',a:true,why:'They put up a green tent.'},
   {q:'They cooked fish on the fire.',he:'הם בישלו דגים על האש.',a:false,why:'They cooked corn and potatoes.'},
   {q:'There were only a few stars in the sky.',he:'היו רק כמה כוכבים בשמיים.',a:false,why:'There were hundreds of bright stars.'},
   {q:'Omer was a little afraid at night.',he:'עומר פחד קצת בלילה.',a:true,why:'He was a little afraid, so he took his flashlight.'},
   {q:'The river was warm.',he:'הנהר היה חם.',a:false,why:'They swam in the cold river.'}
  ]},
  {type:'find',title:'C. Find in the text',he:'חלק ג: מצא בטקסט',sub:'חפש בסיפור והעתק את המילים.',items:[
   {q:'Two foods they cooked',he:'שני מאכלים שהם בישלו',n:2,words:['corn','potatoes'],a:'corn, potatoes'},
   {q:'Two things in the sky at night',he:'שני דברים בשמיים בלילה',n:2,words:['stars','moon'],a:'stars, moon'},
   {q:'The opposite of "wet"',he:'ההפך של "רטוב"',n:1,words:['dry'],a:'dry'}
  ]}
 ]
}
];
