/* Public course data: lesson bodies for paid lessons are NOT here; the server sends them after checking the plan. */
var TRACKS=[{"id":"tourist","name":"Tourist Express","ar":"السائح السريع","blurb":"Ten 5-minute lessons of survival phrases for a trip. No grammar.","level":"Trip-ready"},{"id":"beg","name":"Beginner","ar":"مبتدئ","blurb":"Greetings, people, numbers, shopping, family and directions, with the grammar that holds them together.","level":"A1"},{"id":"int","name":"Intermediate","ar":"متوسط","blurb":"Talk about yesterday and every day, bargain, describe and compare, shop for food and say what you like.","level":"A2"},{"id":"adv","name":"Advanced","ar":"متقدم","blurb":"Plans, travel, hotels, health, renting, safety, advanced verb forms and Moroccan culture.","level":"B1"},{"id":"sa1","acad":true,"name":"Standard I · Script & sound","short":"Script & sound","blurb":"The 33 letters of Tifinagh-IRCAM, how sounds change in speech, and the spelling rules for writing words.","level":"Standard A1","ch":"Ch. 1–2"},{"id":"sa2","acad":true,"name":"Standard II · Noun & pronoun","short":"Noun & pronoun","blurb":"Gender, plural, the free and annexed states, numbers, personal and possessive pronouns.","level":"Standard A2","ch":"Ch. 3–4"},{"id":"sa3","acad":true,"name":"Standard III · The verb","short":"The verb","blurb":"Person endings, the four verb stems, aspect particles, imperative, participle and derived verbs.","level":"Standard B1","ch":"Ch. 5"},{"id":"sa4","acad":true,"name":"Standard IV · The sentence","short":"The sentence","blurb":"Prepositions, adverbs, negation and questions, relative clauses, focus and subordinate clauses.","level":"Standard B2","ch":"Ch. 6–9"},{"id":"sd","acad":true,"ar":true,"review":true,"name":"Bridge · Standard Amazigh through Darija","short":"Through Darija","blurb":"Explained in Arabic for Moroccan Arabic speakers. Learn the 33 letters by their shapes, then everyday situations and the rules behind them.","level":"Bridge · A0–A2","ch":"In Arabic"}];
var LESSONS=[{"id":"t1","track":"tourist","free":true,"title":"Hello, thanks, goodbye","pages":"8, 30","can":"Greet people politely, thank them and say goodbye.","vocab":[["s-salamu εalaykum","Peace be upon you (hello)"],["wa εalaykum s-salam","And peace be upon you (reply)"],["manzakin?","How are you? (to a man)"],["labas","Fine"],["l-ḥamdullah","Thanks be to God"],["šukran","Thank you"],["ak isrbḥ rbbi","Thank you (to a man)"],["ayεawn rbbi","Goodbye"]],"scene":[["","A shop owner greets you at the door."],["Owner","s-salamu εalaykum","Peace be upon you."],["You","wa εalaykum s-salam","And peace be upon you."],["Owner","manzakin?","How are you?"],["You","labas, l-ḥamdullah","Fine, thanks be to God."],["You","šukran, ayεawn rbbi","Thank you, goodbye."]],"tiles":["labas, l-ḥamdullah","Fine, thanks be to God."],"pattern":"Answer “how are you?” with a short, standard reply: labas, l-ḥamdullah. A long answer is not expected.","culture":"Greetings take time in Morocco. If you greet a group, greet everyone the same way you greeted the first person. (p. 7)","mission":"Greet one shopkeeper with s-salamu εalaykum before you ask for anything.","loaded":true,"nv":8},{"id":"t2","track":"tourist","free":true,"title":"Names and where you are from","pages":"8, 18–19","can":"Say your name, ask someone’s name and say where you are from.","vocab":[["isminu ...","My name is ..."],["madak ism?","What is your name? (to a man)"],["madam ism?","What is your name? (to a woman)"],["mtšrfin","Nice to meet you"],["g mani tgit?","Where are you from? (to a man)"],["nkki giġ g mirikan","I am from the US (man)"],["is tgit turist?","Are you a tourist?"],["yah","Yes"],["uhu","No"]],"scene":[["Amina","madak ism?","What is your name?"],["Chris","isminu Chris","My name is Chris."],["Amina","mtšrfin","Nice to meet you."],["Amina","is tgit turist?","Are you a tourist?"],["Chris","yah","Yes."]],"tiles":["isminu Chris","My name is Chris."],"pattern":"Questions to a man end in -k (madak), to a woman in -m (madam). You will hear this k/m switch everywhere.","culture":"Avoid asking about salary, and often about age, especially with women. (p. 18)","mission":"Introduce yourself with isminu ... to one person today.","loaded":true,"nv":9},{"id":"t3","track":"tourist","free":true,"title":"I don’t understand","pages":"32–33, 35","can":"Ask people to repeat, say you don’t understand and ask how to say something.","vocab":[["ur fhmġ","I don’t understand"],["ur ssnġ","I don’t know"],["εawd εafak","Repeat, please (to a man)"],["εawd εafakm","Repeat, please (to a woman)"],["ma tnnit?","What did you say?"],["samḥiyyi","Excuse me"],["mamnk sa nttini ... s tašlḥit?","How do we say ... in Tashelhit?"],["maši muškil","It’s not a problem"]],"scene":[["Seller","... ","(says something quickly)"],["You","samḥiyyi, ur fhmġ","Excuse me, I don’t understand."],["You","εawd εafak","Repeat, please."],["Seller","maši muškil","No problem."]],"tiles":["samḥiyyi, ur fhmġ","Excuse me, I don’t understand."],"pattern":"ur in front of a verb makes it negative: fhmġ (I understand) → ur fhmġ (I don’t understand).","culture":"People are delighted when a visitor tries Tashelhit. Asking how to say something is a good way to start a conversation.","mission":"Ask someone “mamnk sa nttini ... s tašlḥit?” about one object near you.","loaded":true,"nv":8},{"id":"t4","track":"tourist","title":"Numbers and money","pages":"37–40, 49","can":"Ask the price and understand prices in dirhams and ryals.","nv":10,"loaded":false,"vocab":[],"scene":[]},{"id":"t5","track":"tourist","title":"At the corner shop","pages":"50–51","can":"Ask if a shop has something and ask for it politely.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"t6","track":"tourist","title":"Bargaining in the souk","pages":"108–111, 114","can":"Say a price is too high, ask for a better one and close the deal.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"t7","track":"tourist","title":"Finding your way","pages":"62–64","can":"Ask where a place is and understand simple directions.","nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"t8","track":"tourist","title":"Café and restaurant","pages":"132–134","can":"Order drinks and food, ask for a meal without meat and ask for the bill.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"t9","track":"tourist","title":"Taxis and buses","pages":"32, 152–155","can":"Tell a driver where to go, ask for the meter and buy a bus ticket.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"t10","track":"tourist","title":"Hotel, health and help","pages":"144, 159–160, 189","can":"Ask for a room, say you are sick and ask for help or the police.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"b1","track":"beg","free":true,"title":"Greetings in full","pages":"7–9","can":"Run a full Moroccan greeting with gender-correct replies.","vocab":[["ṣbaḥ l-xir","Good morning"],["msa l-xir","Good afternoon"],["mamnk a tgit?","How are you?"],["labas?","Are you fine?"],["labas, nškrt i rbbi","Fine, thanks be to God"],["manzakmin?","How are you? (to a woman)"],["isaqsa gik l-xir","Good, thanks (to a man)"],["isaqsa gim l-xir","Good, thanks (to a woman)"],["imma kyyi?","And you? (man)"],["imma kmmi?","And you? (woman)"]],"scene":[["Amina","s-salamu εalaykum","Peace be upon you."],["Chris","wa εalaykum s-salam","And peace upon you."],["Amina","mamnk a tgit?","How are you?"],["Chris","labas, l-ḥamdullah. imma kmmi?","Fine, thank God. And you?"],["Amina","labas, nškrt i rbbi","Fine, thanks be to God."],["Chris","samḥiyyi, madam ism?","Excuse me, what is your name?"],["Amina","isminu Amina, imma kyyi?","My name is Amina, and you?"],["Chris","isminu Chris","My name is Chris."]],"tiles":["labas, nškrt i rbbi","Fine, thanks be to God."],"pattern":"Many greetings change with the listener: gik / gim, kyyi / kmmi, manzakin / manzakmin.","culture":"Don’t be surprised if a friend greets you but doesn’t introduce you to the people with him. (p. 7)","mission":"Do the full greeting with someone and reply with their gender-correct form.","loaded":true,"nv":10},{"id":"b2","track":"beg","free":true,"title":"I, you, he, she","pages":"10","can":"Use the ten independent pronouns.","vocab":[["nkki","I"],["kyyi","You (man)"],["kmmi","You (woman)"],["ntta","He"],["nttat","She"],["nkni","We"],["knni","You (men, plural)"],["ntni","They (men)"],["ntnti","They (women)"]],"scene":[["Brahim","nkki giġ amġribi. imma kyyi?","I am Moroccan. And you?"],["Steve","nkki giġ amirikani","I am American."]],"tiles":["nkki giġ amġribi","I am Moroccan."],"pattern":"Tashelhit separates you (m), you (f), you (m pl) and you (f pl): kyyi, kmmi, knni, knninti.","culture":"Using the right form for a man or a woman is noticed and appreciated, but people will understand you either way.","mission":"Point at people around you and name the right pronoun.","loaded":true,"nv":9},{"id":"b3","track":"beg","title":"My house, your book","pages":"10–14","can":"Say “my, your, his” and tell masculine from feminine nouns.","nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"b4","track":"beg","title":"Where are you from?","pages":"18–20","can":"Ask and answer about nationality, city, age and marital status.","nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"b5","track":"beg","title":"To be: ili and g","pages":"21–22","can":"Say where something is (ili) and what something is (g).","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"b6","track":"beg","title":"This, that, mine","pages":"22–25","can":"Point at things and say whose they are.","nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"b7","track":"beg","title":"Expressions for every day","pages":"29–35","can":"Use the everyday phrases for meals, thanks, sleep and courtesy.","nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"b8","track":"beg","title":"Numbers and time","pages":"37–46","can":"Count, combine numbers with nouns and tell the time.","nv":10,"loaded":false,"vocab":[],"scene":[]},{"id":"b9","track":"beg","title":"Shopping: there is, I want","pages":"49–54","can":"Ask if something is available and say what you want.","nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"b10","track":"beg","title":"Family","pages":"56–59","can":"Describe your family and say what you have.","nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"b11","track":"beg","title":"Directions and prepositions","pages":"62–64","can":"Say where things are and follow directions in town.","nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"b12","track":"beg","title":"Commands: the imperative","pages":"65","can":"Tell someone to do or not to do something.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"b13","track":"beg","title":"Reading Tifinagh","pages":"209 (appendix)","can":"Recognise common Tifinagh letters on signs.","letters":true,"nv":10,"loaded":false,"vocab":[],"scene":[]},{"id":"i1","track":"int","title":"Days, months, yesterday, today","pages":"68–69, 149","can":"Name days and months and place events in time.","nv":10,"loaded":false,"vocab":[],"scene":[]},{"id":"i2","track":"int","title":"Past tense, pattern 1","pages":"70–73","can":"Conjugate pattern-1 verbs in the past.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"i3","track":"int","title":"Past tense, pattern 2","pages":"73–78","can":"Conjugate pattern-2 verbs, including the irregular stems.","nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"i4","track":"int","title":"Negation and “have you ever”","pages":"78–80","can":"Make negative sentences and ask about experiences.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"i5","track":"int","title":"Object pronouns and questions","pages":"80–88","can":"Replace nouns with pronouns and ask any question.","nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"i6","track":"int","title":"Daily routine: present tense","pages":"92–95","can":"Describe habits and what you are doing now.","nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"i7","track":"int","title":"Linking ideas","pages":"95–101","can":"Join verbs and clauses with ad, baš, lli and conjunctions.","nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"i8","track":"int","title":"Bargaining for clothes","pages":"108–114","can":"Shop for clothes, ask for sizes and colours and bargain.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"i9","track":"int","title":"Colours and adjectives","pages":"113–118","can":"Describe things with colours and adjectives that agree.","nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"i10","track":"int","title":"Comparing things","pages":"119–120","can":"Say something is bigger, better or the same.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"i11","track":"int","title":"Shopping for food","pages":"125–129","can":"Buy fruit, vegetables, spices and meat by weight.","nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"i12","track":"int","title":"Likes, loves and needs","pages":"131–140","can":"Say what you like, love and need.","nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"a1","track":"adv","title":"Body and health","pages":"143–145","can":"Describe pain and common illnesses to a doctor or pharmacist.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"a2","track":"adv","title":"Future plans","pages":"149–151","can":"Talk about plans and say what you will never do.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"a3","track":"adv","title":"Travelling between towns","pages":"152–158","can":"Buy tickets, ask about departures and handle luggage.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"a4","track":"adv","title":"At the hotel; if ...","pages":"159–162","can":"Book a room and make conditional sentences.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"a5","track":"adv","title":"Post office; prepositions with pronouns","pages":"165–171","can":"Send letters and parcels and attach pronouns to prepositions.","nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"a6","track":"adv","title":"Renting a house","pages":"178–181","can":"Look for a house, ask about rooms and negotiate rent.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"a7","track":"adv","title":"Staying safe: unwanted attention","pages":"183–184","can":"Refuse unwanted attention firmly and say you will call the police.","nv":7,"loaded":false,"vocab":[],"scene":[]},{"id":"a8","track":"adv","title":"Theft and police reports","pages":"189–197","can":"Report a lost or stolen item and describe what happened.","nv":7,"loaded":false,"vocab":[],"scene":[]},{"id":"a9","track":"adv","title":"At home: gas and locks","pages":"191–199","can":"Talk about butane gas safety and home security.","nv":7,"loaded":false,"vocab":[],"scene":[]},{"id":"a10","track":"adv","title":"Causative, passive, “used to”","pages":"212–216","can":"Make verbs causative or passive and talk about past habits.","nv":7,"loaded":false,"vocab":[],"scene":[]},{"id":"a11","track":"adv","title":"Participles: who did it?","pages":"216–218","can":"Ask “who did it?” and use verbs as adjectives.","nv":7,"loaded":false,"vocab":[],"scene":[]},{"id":"a12","track":"adv","title":"Tashelhit numbers and proverbs","pages":"27, 33, 88, 101, 124, 210–211","can":"Count in Tashelhit numbers and quote a proverb.","nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"a13","track":"adv","title":"Holidays and festivals","pages":"220–225","can":"Talk about Moroccan religious and national holidays.","nv":7,"loaded":false,"vocab":[],"scene":[]},{"id":"s1","track":"sa1","letters":true,"free":true,"title":"Tifinagh I: vowels and first consonants","pages":"15–17, 25","can":"Read and write 14 Tifinagh letters, including the three vowels.","vocab":[["a","ⴰ"],["i","ⵉ"],["u","ⵓ"],["e","ⴻ"],["b","ⴱ"],["d","ⴷ"],["f","ⴼ"],["l","ⵍ"],["m","ⵎ"],["n","ⵏ"],["r","ⵔ"],["s","ⵙ"],["t","ⵜ"],["z","ⵣ"]],"scene":[["","Read each word letter by letter, left to right."],["Word","ⴰⵎⴰⵏ","aman · water"],["Word","ⴰⴷⵍⵉⵙ","adlis · book"],["Word","ⵜⴰⵎⵓⵔⵜ","tamurt · country"]],"tiles":["ⴰⵎⴰⵏ","aman"],"pattern":"Tifinagh-IRCAM is written left to right, one letter per sound. Full vowels are ⴰ a, ⵉ i and ⵓ u. The neutral vowel ⴻ e is written only where the spelling rules require it (lesson 6).","culture":"Morocco adopted Tifinagh-IRCAM in 2003 to teach Amazigh in schools, and the 2011 constitution made Amazigh an official language.","mission":"Write your own name in Tifinagh with the keyboard in the Tools section.","loaded":true,"nv":14},{"id":"s2","track":"sa1","letters":true,"free":true,"title":"Tifinagh II: emphatic and rounded consonants","pages":"15–21","can":"Read the five emphatic letters and the rounded ⴳⵯ and ⴽⵯ.","vocab":[["ḍ","ⴹ"],["ṛ","ⵕ"],["ṣ","ⵚ"],["ṭ","ⵟ"],["ẓ","ⵥ"],["g","ⴳ"],["gʷ","ⴳⵯ"],["k","ⴽ"],["kʷ","ⴽⵯ"]],"scene":[["","Emphatic letters spread their sound to neighbours, and the spelling shows it."],["Word","ⴰⴹⴰⵕ","aḍaṛ · foot"],["Word","ⴰⵏⵥⴰⵕ","anẓaṛ · rain"],["Word","ⴰⵙⴳⴳⵯⴰⵙ","asggʷas · year"]],"tiles":["ⴰⵎⴰⵏ","aman"],"pattern":"A dot under a Latin letter marks an emphatic sound, and Tifinagh gives each emphatic its own letter. Emphasis spreads to nearby t, d, s, z and r, and both are written: aḍaṛ, anẓaṛ (p. 21). The small ⵯ after ⴳ or ⴽ marks rounded lips.","culture":"IRCAM writes every emphatic, including those that are only coloured by a neighbour. This keeps one spelling for all regional pronunciations.","mission":"Find a word with an emphatic letter on a sign or in a newspaper and copy it.","loaded":true,"nv":9},{"id":"s3","track":"sa1","title":"Tifinagh III: consonants from the back of the mouth","pages":"15–20","can":"Read the last ten letters and complete the 33-letter alphabet.","letters":true,"nv":10,"loaded":false,"vocab":[],"scene":[]},{"id":"s4","track":"sa1","title":"Written form and spoken form","pages":"21–24","can":"Say written words the way they are pronounced in connected speech.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"s5","track":"sa1","title":"What counts as one word","pages":"27–31","can":"Decide where a written word starts and ends.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"s6","track":"sa1","title":"When to write the neutral vowel e","pages":"31–32","can":"Write the neutral vowel ⴻ e in the cases the rules require.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"n1","track":"sa2","title":"Masculine and feminine","pages":"33–37","can":"Form the feminine of a noun and recognise what it adds to the meaning.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"n2","track":"sa2","title":"Plurals","pages":"37–41","can":"Recognise the three ways of forming the plural.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"n3","track":"sa2","title":"The free and the annexed state","pages":"42–48","can":"Put a noun in the annexed state when grammar requires it.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"n4","track":"sa2","title":"Numbers","pages":"55–58","can":"Count from one to ten and say how many people or things.","nv":10,"loaded":false,"vocab":[],"scene":[]},{"id":"n5","track":"sa2","title":"Personal pronouns","pages":"71–73","can":"Use the independent pronouns for emphasis and after d “it is”.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"n6","track":"sa2","title":"Possessives and object pronouns","pages":"74–76","can":"Say whose something is and replace an object with a pronoun.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"v1","track":"sa3","title":"Person endings and the aorist","pages":"85–89","can":"Conjugate a verb in all persons with ad for the future.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"v2","track":"sa3","title":"The accompli","pages":"89–92","can":"Say what happened with the accompli stem.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"v3","track":"sa3","title":"The negative accompli","pages":"92, 142–144","can":"Say what did not happen.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"v4","track":"sa3","title":"The inaccompli and aspect particles","pages":"93–96, 105","can":"Talk about habits and actions in progress.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"v5","track":"sa3","title":"Imperative and participle","pages":"86–87, 96","can":"Give orders and use the participle for “who did”.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"v6","track":"sa3","title":"Derived verbs","pages":"97–104","can":"Make causative, passive and reciprocal verbs.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"y1","track":"sa4","title":"Prepositions","pages":"111–122","can":"Link nouns with the main prepositions and attach pronouns to them.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"y2","track":"sa4","title":"Adverbs and question words","pages":"123–129","can":"Ask where, when and how much, and answer with adverbs.","nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"y3","track":"sa4","title":"Negation and yes/no questions","pages":"142–148","can":"Ask yes/no questions and answer them in full.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"y4","track":"sa4","title":"Relative clauses","pages":"159–164","can":"Say “the person who …” and “the thing that …”.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"y5","track":"sa4","title":"Focus: “it is … that”","pages":"169–173","can":"Highlight one part of a sentence.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"y6","track":"sa4","title":"Complex sentences","pages":"165–181","can":"Join two clauses for purpose, cause, time, condition and wishes.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"d1","track":"sd","letters":true,"free":true,"title":"حروف تيفيناغ بالأشكال ١: الحلقات","pages":"","can":"تقرأ ثمانية حروف مبنية على الحلقة وتكتبها.","vocab":[["a","ⴰ","حلقة صغيرة واحدة. صائت يشبه الفتحة","فتحة"],["r","ⵔ","حلقة فارغة (O). الراء الخفيفة","ر"],["ṛ","ⵕ","حلقة بخط مائل في أسفل اليمين (Q). الراء المفخّمة","ر مفخمة"],["s","ⵙ","حلقة في وسطها نقطة","س"],["ṣ","ⵚ","حلقة بخط مائل في أعلى اليمين","ص"],["b","ⴱ","حلقة يقسمها خط أفقي","ب"],["h","ⵀ","حلقة يقسمها خط عمودي","ه"],["c","ⵛ","نصف حلقة (C) وفي داخلها حلقتان صغيرتان","ش"]],"scene":[["","اقرأ كل كلمة حرفاً حرفاً من اليسار إلى اليمين."],["كلمة","ⴰⵔⴱⴰ","arba · ولد"],["كلمة","ⴱⴰⴱⴰ","baba · أبي"],["كلمة","ⴰⵙ","as · له، لها"]],"spell":{"w":"arba","m":"ولد","ans":["ⴰ","ⵔ","ⴱ","ⴰ"],"extra":["ⵙ","ⵀ"]},"pattern":"لا تحفظ الحروف بترتيبها، احفظها بأشكالها. هذه المجموعة الأولى كلها قائمة على الحلقة: فارغة ⵔ، أو بنقطة ⵙ، أو بخط يقسمها ⴱ ⵀ، أو بخط مائل ⵕ ⵚ. وتيفيناغ صوتية: لكل شكل صوت واحد، ولا يوجد حرف يُكتب ولا يُنطق.","culture":"كانت تيفيناغ تُنقش على الصخور وتُنسج في الزرابي والوشم. والنسخة المعتمدة اليوم في المغرب، «تيفيناغ ـ إيركام»، تُدرَّس في المدارس منذ 2003.","mission":"اكتب اسمك بالحروف التي تعلمتها اليوم، ثم تحقق منه بلوحة المفاتيح في قسم الأدوات.","drill":[{"q":"أي حرف هو حلقة في وسطها نقطة؟","a":"ⵙ","o":["ⵔ","ⴱ","ⵀ"],"tif":true}],"loaded":true,"nv":8},{"id":"d2","track":"sd","title":"حروف تيفيناغ بالأشكال ٢: الخطوط والعُمُد","pages":"","can":"تقرأ عشرة حروف مبنية على الخطوط.","letters":true,"nv":10,"loaded":false,"vocab":[],"scene":[]},{"id":"d3","track":"sd","title":"حروف تيفيناغ بالأشكال ٣: أنصاف المربعات والإطارات","pages":"","can":"تقرأ ستة حروف مبنية على المربع والإطار.","letters":true,"nv":6,"loaded":false,"vocab":[],"scene":[]},{"id":"d4","track":"sd","title":"حروف تيفيناغ بالأشكال ٤: الشكل X والصوائت","pages":"","can":"تقرأ بقية الحروف حتى تكتمل الثلاثة والثلاثون، منها الصوائت وشعار ⵣ.","letters":true,"nv":9,"loaded":false,"vocab":[],"scene":[]},{"id":"d5","track":"sd","free":true,"title":"التحية والتعارف","pages":"","can":"تُسلّم وتُعرّف بنفسك وتشكر.","vocab":[["azul","مرحباً. تحية أمازيغية تصلح لكل وقت"],["mamnk tgid","كيف حالك؟ (للمذكر والمؤنث)"],["tanmmirt","شكراً"],["nkk","أنا"],["kyy","أنت (مذكر)"],["kmm","أنت (مؤنث)"],["isem inu d idir","اسمي إيدير"],["isem inu d tifawt","اسمي تيفاوت"]],"scene":[["","ثلاث جمل تكفي للقاء الأول:"],["إيدير","azul. isem inu d idir.","مرحباً. اسمي إيدير."],["تيفاوت","azul idir. isem inu d tifawt.","مرحباً إيدير. اسمي تيفاوت."],["إيدير","mamnk tgid?","كيف حالك؟"],["تيفاوت","tanmmirt. kyy?","شكراً. وأنت؟"]],"tiles":["azul idir mamnk tgid","مرحباً إيدير، كيف حالك؟"],"pattern":"كلمة azul تُقال لكل أحد وفي كل وقت. وعند السؤال عن الحال يبقى الفعل واحداً للمذكر والمؤنث: mamnk tgid. أما الضمير المستقل فيتغيّر: kyy للمذكر وkmm للمؤنث. وهو اختياري، لأن الفعل يحمل الشخص أصلاً.","culture":"عند السلام باليد، ضع يدك اليمنى على قلبك بعد المصافحة ثم قل azul أو tanmmirt. هذه الحركة تعبّر عن الاحترام، والتحية بلا حركة تبدو باردة بعض الشيء.","mission":"ابدأ حديثاً قصيراً مع شخص تعرفه بكلمة azul، وقل له اسمك بالأمازيغية.","drill":[{"q":"ما الضمير الذي تخاطب به امرأة؟","a":"kmm","o":["kyy","nkk","ntta"]},{"q":"كيف تقول «شكراً»؟","a":"tanmmirt","o":["azul","kyy","nkk"]},{"q":"«اسمي إيدير» هي…","a":"isem inu d idir","o":["isem nnk d idir","isem inu idir","d isem inu idir"]}],"loaded":true,"nv":8},{"id":"d6","track":"sd","title":"العائلة","pages":"","can":"تسمّي أفراد عائلتك وتفهم لماذا تنتهي «أخي» و«أختي» بـ ma.","nv":11,"loaded":false,"vocab":[],"scene":[]},{"id":"d7","track":"sd","title":"الصفات والألوان","pages":"","can":"تصف الأشياء بالحجم واللون، مع مطابقة الجنس.","nv":10,"loaded":false,"vocab":[],"scene":[]},{"id":"d8","track":"sd","title":"هذا وذاك: الإشارة","pages":"","can":"تشير إلى القريب والبعيد، للمذكر والمؤنث والجمع.","nv":10,"loaded":false,"vocab":[],"scene":[]},{"id":"d9","track":"sd","title":"الأيام وأوقات اليوم","pages":"","can":"تقول أيام الأسبوع وتحدد موعداً: اليوم وغداً والبارحة.","nv":12,"loaded":false,"vocab":[],"scene":[]},{"id":"d10","track":"sd","title":"الطريق والاتجاه","pages":"","can":"تقول للسائق أين تذهب وتفرّق بين الاتجاه نحوك وبعيداً عنك.","nv":12,"loaded":false,"vocab":[],"scene":[]},{"id":"d11","track":"sd","title":"الضيافة والأكل","pages":"","can":"تقبل الضيافة وتطلب الخبز والشاي والماء.","nv":8,"loaded":false,"vocab":[],"scene":[]},{"id":"d12","track":"sd","title":"عندي، بدون، والنفي القاطع","pages":"","can":"تقول إنّ عندك شيئاً أو ليس عندك، وتنفي بقوة: أبداً، بعد، شيئاً.","nv":11,"loaded":false,"vocab":[],"scene":[]}];
var PLACEMENT=[{"lvl":"beg","q":"l-ktabinu","a":"My book","o":["Seven thirty","Don’t speak!","But"]},{"lvl":"beg","q":"ḥšuma","a":"It’s shameful","o":["My sister","My book","One man"]},{"lvl":"beg","q":"uhu, ur illi","a":"No, there isn’t","o":["Sit!","But","Far"]},{"lvl":"beg","q":"adur tddut!","a":"Don’t go!","o":["Woman","Yes, there is","Good afternoon"]},{"lvl":"int","q":"ayyur","a":"Month","o":["In order to","Fruit","Today"]},{"lvl":"int","q":"kra n tikkal","a":"Sometimes","o":["Dress","Week","Now"]},{"lvl":"int","q":"l-kswa","a":"Dress","o":["Potatoes","Today","Whenever"]},{"lvl":"int","q":"l-limun","a":"Oranges","o":["Friday","Not anymore","Vegetables"]},{"lvl":"adv","q":"l-bagaj","a":"Luggage","o":["Rental agent","Sliding bolt","Ramadan"]},{"lvl":"adv","q":"asmṣar","a":"Rental agent","o":["Wallet","Five","Luggage"]},{"lvl":"adv","q":"bddl j-jlda n l-buṭa","a":"Change the rubber ring","o":["Hardware store","Congratulations!","Living room"]},{"lvl":"adv","q":"mraw","a":"Ten","o":["Six","A double room","Don’t touch me"]}];
var GRAMMAR=[{"id":"g1","ch":1,"title":"Phonemes and the alphabet","pages":"15–25","free":true,"lessons":["s1","s2","s3","s4"],"sum":"Standard Amazigh uses 33 letters in Tifinagh-IRCAM: three full vowels, the neutral vowel e and 29 consonants, including five emphatics and two rounded velars. Speech blends sounds at word boundaries, but the spelling always records the base form.","rules":["One letter per phoneme; Tifinagh is written left to right.","Emphatics are written even when they are only coloured by a neighbour: aḍaṛ, anẓaṛ.","Assimilation (n + w → ww), glides between vowels and long vowels from a dropped r are never written."],"table":[["ⴰ a","ⴱ b","ⴳ g","ⴳⵯ gʷ","ⴷ d","ⴹ ḍ"],["ⴻ e","ⴼ f","ⴽ k","ⴽⵯ kʷ","ⵀ h","ⵃ ḥ"],["ⵄ ɛ","ⵅ x","ⵇ q","ⵉ i","ⵊ j","ⵍ l"],["ⵎ m","ⵏ n","ⵓ u","ⵔ r","ⵕ ṛ","ⵖ ɣ"],["ⵙ s","ⵚ ṣ","ⵛ c","ⵜ t","ⵟ ṭ","ⵡ w"],["ⵢ y","ⵣ z","ⵥ ẓ","","",""]]},{"id":"g2","ch":2,"title":"Spelling rules","pages":"27–32","free":true,"lessons":["s5","s6"],"sum":"A written word is a noun or verb with its own markers. Everything that attaches to it in speech (demonstratives, pronouns, particles, prepositions) is written as a separate word, with two exceptions.","rules":["Separate: abrid a, ẓṛiɣ tn, ur d ddint, s uḍaṛ.","Joined: kinship noun + possessive (babas), preposition + pronoun (ɣurs).","Write e to avoid three identical consonants (dllel) and when t- meets a stem in tt- (tettu)."]},{"id":"g3","ch":3,"title":"The noun and the noun group","pages":"33–69","lessons":["n1","n2","n3","n4"],"sum":"Nouns vary in gender, number and state. The annexed state is triggered by position: subject after the verb, after most prepositions, after d “and” and after numbers."},{"id":"g4","ch":4,"title":"Pronouns","pages":"71–82","lessons":["n5","n6"],"sum":"Independent pronouns give emphasis; affix pronouns attach to verbs, nouns and prepositions. Object pronouns follow the verb but move in front of it after ur, is, aspect particles, relatives and focus."},{"id":"g5","ch":5,"title":"The verb and the verb group","pages":"83–110","lessons":["v1","v2","v3","v4","v5","v6"],"sum":"Every verb has four stems: aorist, accompli, negative accompli and inaccompli. Person endings are the same for all of them. Aspect particles choose the meaning: ad/rad + aorist for the future, ar/da/la/aqqa + inaccompli for habit or progress."},{"id":"g6","ch":6,"title":"Prepositions","pages":"111–122","lessons":["y1"],"sum":"Prepositions are a closed set of simple and complex forms. They put the following noun in the annexed state, except ar/al and bla, and take fuller forms before an affix pronoun."},{"id":"g7","ch":7,"title":"Adverbs","pages":"123–129","lessons":["y2"],"sum":"Adverbs of place, time and quantity are mostly nouns or noun + preposition; manner is usually s + noun. Question words for place, time and quantity can take a preposition."},{"id":"g8","ch":8,"title":"The simple sentence","pages":"131–157","lessons":["y3"],"sum":"Sentences are verbal or non-verbal (with d “it is”). Negation uses ur, alone or with a second element; questions use intonation, is/ma, or a question word with a participle."},{"id":"g9","ch":9,"title":"The complex sentence","pages":"159–181","lessons":["y4","y5","y6"],"sum":"Relative clauses (lli, nna, nni), complement clauses (is, aqqa, ad), focus (ad, ay, i) and adverbial clauses of time, purpose, cause, concession, condition, result, comparison and manner."}];
var VERBS=[{"v":"ini","en":"say","aor":"ini","acc":["nni","nna"],"neg":"nni","ina":"ttini","free":true,"ref":"88–93"},{"v":"ffɣ","en":"go out","aor":"ffɣ","acc":"ffɣ","neg":"ffiɣ","ina":"ttffɣ","free":true,"der":[["ssufɣ","causative: take out"],["ttusufɣ","passive of the causative: be taken out"]],"ref":"89, 96–104"},{"v":"sɣ","en":"buy","ref":"91, 94"},{"v":"ẓṛ","en":"see","der":[["mmẓṛ","reciprocal: see each other"]],"ref":"90, 94, 103"},{"v":"af","en":"find","ref":"91, 95"},{"v":"ddu","en":"go, leave","ref":"93, 105"},{"v":"kcm","en":"come in","der":[["sskcm","causative: bring in"]],"ref":"87, 95"},{"v":"lmd","en":"learn","der":[["sslmd","causative: teach"]],"ref":"49, 93"},{"v":"awi","en":"carry, take","ref":"87, 90, 93"},{"v":"mun","en":"accompany","ref":"89, 92–93"}];

;(function(){
'use strict';
var SITE_NAV=[{"label":"Courses","href":"/learn/","icon":"book"},{"label":"Dictionary","href":"/dictionary/","icon":"search"},{"label":"Free tools","href":"/tools/","icon":"tools"},{"label":"Tutoring","href":"/tutoring/","icon":"chat"},{"label":"Translation","href":"/translation/","icon":"translate"},{"label":"About","href":"/about/","icon":"info"}];
var I18N_LINKS={"fr":{"/learn/":"/fr/cours/","/about/":"/fr/a-propos/","/contact/":"/fr/contact/","/refunds/":"/fr/remboursements/","/tools/":"/fr/outils/","/tools/alphabet/":"/fr/outils/alphabet/","/tools/keyboard/":"/fr/outils/clavier/","/tools/converter/":"/fr/outils/convertisseur/","/tools/name/":"/fr/outils/prenom/","/tutoring/":"/fr/cours-particuliers/","/translation/":"/fr/traduction/","/terms/":"/fr/conditions/","/privacy/":"/fr/confidentialite/","/dictionary/":"/fr/dictionnaire/"},"ar":{"/learn/":"/ar/duroos/","/about/":"/ar/man-nahnu/","/contact/":"/ar/ittisal/","/refunds/":"/ar/istirjaa/","/tools/":"/ar/adawat/","/tools/alphabet/":"/ar/adawat/abjadiyya/","/tools/keyboard/":"/ar/adawat/lawhat-al-mafatih/","/tools/converter/":"/ar/adawat/muhawwil/","/tools/name/":"/ar/adawat/ismuk/","/tutoring/":"/ar/duroos-khususiyya/","/translation/":"/ar/tarjama/","/terms/":"/ar/shurut/","/privacy/":"/ar/khususiyya/","/dictionary/":"/ar/qamus/"},"es":{"/learn/":"/es/cursos/","/about/":"/es/acerca-de/","/contact/":"/es/contacto/","/refunds/":"/es/reembolsos/","/terms/":"/es/condiciones/","/privacy/":"/es/privacidad/","/tools/":"/es/herramientas/","/tools/alphabet/":"/es/herramientas/alfabeto/","/tools/keyboard/":"/es/herramientas/teclado/","/tools/converter/":"/es/herramientas/convertidor/","/tools/name/":"/es/herramientas/nombre/","/tutoring/":"/es/clases-particulares/","/translation/":"/es/traduccion/","/dictionary/":"/es/diccionario/"}};
var I18N_FILES={"fr":"/app/i18n.fr.f4b5dc42da.js","ar":"/app/i18n.ar.4d5c5e596a.js","es":"/app/i18n.es.d7e40941d1.js"};
/* ---------- UI language: English by default, French / Arabic from ?lang= or the saved choice.
   Audio, lesson keys and saved progress are language-independent: only visible text is swapped. ---------- */
var UIL=(function(){var m=/[?&]lang=(fr|ar|es|en)\b/.exec(location.search),v=m&&m[1];
  try{if(v)localStorage.setItem('t30c_lang',v);else v=localStorage.getItem('t30c_lang');}catch(e){}
  return /^(fr|ar|es)$/.test(v)?v:'en';})();
var I18N=null,I18N_DONE=typeof WeakSet==='function'?new WeakSet():null;
function i18nLookup(k){
  if(!I18N)return null;
  if(Object.prototype.hasOwnProperty.call(I18N.s,k))return I18N.s[k];
  var p=I18N.p||[];
  for(var i=0;i<p.length;i++){var m=p[i][0].exec(k);if(m)return p[i][1].replace(/\$(t?)(\d)/g,function(_,t,d){var v=m[+d];if(v==null)return '';if(t){var r=i18nLookup(v);return r==null?v:r;}return v;});}
  return null;}
function i18nText(n){
  if(I18N_DONE.has(n))return;
  var raw=n.nodeValue,k=raw.replace(/\s+/g,' ').trim();if(!k)return;
  var t=i18nLookup(k);
  if(t!=null){var a=/^\s*/.exec(raw)[0],b=/\s*$/.exec(raw)[0];n.nodeValue=a+t+b;}
  I18N_DONE.add(n);}
var I18N_ATTR=['aria-label','placeholder','title','alt','data-tip'];
function i18nLink(el){
  var h=el.getAttribute&&el.nodeName==='A'&&el.getAttribute('href');
  if(!h||h.charAt(0)!=='/')return;
  var m=/^([^?#]*)(.*)$/.exec(h),to=I18N_LINKS[UIL]&&I18N_LINKS[UIL][m[1]];
  if(to)el.setAttribute('href',to+m[2]);}
function i18nAttrs(el){
  i18nLink(el);
  for(var i=0;i<I18N_ATTR.length;i++){var a=I18N_ATTR[i],v=el.getAttribute&&el.getAttribute(a);
    if(v){var t=i18nLookup(v.replace(/\s+/g,' ').trim());if(t!=null)el.setAttribute(a,t);}}}
function i18nTree(root){
  if(!I18N||!root)return;
  if(root.nodeType===3){if(root.parentNode&&!/^(SCRIPT|STYLE)$/.test(root.parentNode.nodeName))i18nText(root);return;}
  if(root.nodeType!==1)return;
  var w=document.createTreeWalker(root,5),n,t=[];
  i18nAttrs(root);
  while((n=w.nextNode())){
    if(n.nodeType===3){if(!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))t.push(n);}
    else i18nAttrs(n);}
  t.forEach(i18nText);}
function i18nStart(dict){
  I18N=dict;
  document.documentElement.lang=UIL;document.documentElement.dir=UIL==='ar'?'rtl':'ltr';
  var t=i18nLookup(document.title);if(t!=null)document.title=t;
  var md=document.querySelector('meta[name=description]');if(md){var d=i18nLookup(md.content);if(d!=null)md.content=d;}
  i18nTree(document.body);
  new MutationObserver(function(ms){ms.forEach(function(m){for(var i=0;i<m.addedNodes.length;i++)i18nTree(m.addedNodes[i]);});})
    .observe(document.body,{childList:true,subtree:true});
  document.documentElement.classList.remove('i18n-wait');}
if(UIL!=='en'){
  var _s=document.createElement('script');_s.src=I18N_FILES[UIL];_s.onload=function(){i18nStart(window.T30I18N&&window.T30I18N[UIL]);};
  _s.onerror=function(){document.documentElement.classList.remove('i18n-wait');};
  document.head.appendChild(_s);
  setTimeout(function(){document.documentElement.classList.remove('i18n-wait');},2500);}

var mem={};
var store={get:function(k,d){try{var v=localStorage.getItem('t30c_'+k);return v?JSON.parse(v):d;}catch(e){return k in mem?mem[k]:d;}},
  set:function(k,v){mem[k]=v;try{localStorage.setItem('t30c_'+k,JSON.stringify(v));}catch(e){}}};
function fresh(){return {user:null,plan:null,progress:{},cards:{},xp:0,streak:{n:0,last:''},script:'latin',rate:{},track:'tourist',
  role:'learner',lpage:'home',tpage:'overview',receipts:[],certs:{},activity:{},edits:{},status:{},audioNames:{},welcomed:false,goal:0,placed:null,freeIds:null,editId:'t1',ttrack:'all',acad:null,vlab:'ini',gopen:'g1'};}
/* FREE_MODE: everything is open and no price is shown. Set to false (here AND in functions/_lib/free-mode.js) to bring plans and prices back. */
var FREE_MODE=true;
/* SHOW_ACADEMY: false hides the Standard Amazigh Academy (sa1-sa4, grammar, verb lab) and the Darija bridge (sd). Nothing is deleted; set to true to bring them back. */
var SHOW_ACADEMY=false;
if(!SHOW_ACADEMY){for(var hi=TRACKS.length-1;hi>=0;hi--){if(TRACKS[hi].acad)TRACKS.splice(hi,1);}
  for(var hj=LESSONS.length-1;hj>=0;hj--){var hk=LESSONS[hj].track;if(hk==='sd'||/^sa/.test(hk))LESSONS.splice(hj,1);}
  GRAMMAR.length=0;VERBS.length=0;}
var S=store.get('state',null)||fresh();
freeAccess();
var F=fresh();for(var fk in F){if(!(fk in S))S[fk]=F[fk];}
S.view=S.user?'app':'landing';
if(!trackOf(S.track))S.track='tourist';
if(!SHOW_ACADEMY&&(S.lpage==='grammar'||S.lpage==='verbs'))S.lpage='home';
function save(){var c={};for(var k in S){if(k!=='view')c[k]=S[k];}store.set('state',c);if(typeof queueState==='function')queueState();}
var NOCOLLECT=false; /* editor: skip re-reading the (stale) form once after add/move/remove */
var AUD={}; /* audio URLs: blob URLs (this tab) or /api/audio/<key> (server) */
var REC=null,SERVER_AUDIO=false;
/* Content manager access: decided by the server (/api/me checks the signed-in email against ADMIN_EMAILS). Never stored in the browser. */
var ADMIN=false;
function checkAdmin(){
  if(!(S.user&&S.user.real)){ADMIN=false;return Promise.resolve();}
  return fetch('/api/me',{credentials:'same-origin',cache:'no-store'}).then(function(r){return r.ok?r.json():null;}).then(function(j){
    ADMIN=!!(j&&j.admin);hydrate();if(!ADMIN&&S.role==='teacher'){S.role='learner';}render();}).catch(function(){ADMIN=false;});}
function akey(k){return k.replace(':','_');} /* lessonId:index -> lessonId_index */
try{localStorage.removeItem('t30c_admkey');}catch(e){} /* old builds kept an admin key in the browser; it is no longer used */
/* PUT a recording to the server. Resolves true only if the server answered 200. */
function sendAudio(k,blob){if(!ADMIN)return Promise.resolve(false);
  return fetch('/api/audio/'+akey(k),{method:'PUT',credentials:'same-origin',headers:{'Content-Type':(blob.type||'audio/webm').split(';')[0]},body:blob}).then(function(r){return r.ok;}).catch(function(){return false;});}
/* On load: ask the server which phrases have a recording; learners play them from /api/audio/<key>. */
function loadServerAudio(){fetch('/api/audio').then(function(r){return r.ok?r.json():null;}).then(function(j){if(!j||!j.keys)return;SERVER_AUDIO=j.configured!==false;
  var on={},vers=j.versions||{};
  /* old keys (t1_0) map to t1:p0; new keys (t1_p0) win when both exist */
  j.keys.slice().sort(function(a,b){return (/_\d+$/.test(b)?1:0)-(/_\d+$/.test(a)?1:0);}).forEach(function(n){var m=/^([a-z0-9]+)_([a-z0-9]+)$/.exec(n);if(!m)return;var k=m[1]+':'+(/^\d+$/.test(m[2])?'p'+m[2]:m[2]);on[k]=1;AUD[k]='/api/audio/'+n+(vers[n]?'?v='+vers[n]:'');S.audioNames[k]=S.audioNames[k]||'server';});
  for(var nk in S.audioNames){if(S.audioNames[nk]==='server'&&!on[nk]){delete S.audioNames[nk];}}
  render();}).catch(function(){});}

/* ---------- server: accounts and progress sync ---------- */
var API={cfg:{auth:false}};
var SOCIALS=[['google','Google'],['apple','Apple'],['facebook','Facebook'],['microsoft','Microsoft']];
function api(path,body){var o={credentials:'same-origin',headers:{}};
  if(body!==undefined){o.method='POST';o.headers['Content-Type']='application/json';o.body=JSON.stringify(body);}
  return fetch(path,o).then(function(r){return r.json().catch(function(){return null;}).then(function(j){return {ok:r.ok,status:r.status,data:j};});});}
/* What the member has paid for is decided by the server; the browser only mirrors it. */
function payLive(){var p=API.cfg.pay||{};return !!(p.stripe||p.paypal);}
function payOpen(){var p=API.cfg.pay||{};return !!(p.stripe||p.paypal||p.demo);}
/* Signed in on the real site while no payment method is switched on: show "Coming soon" instead of a checkout that cannot work. */
function comingSoon(){return !!(API.cfg.auth&&S.user&&S.user.real&&!payOpen());}
/* In free mode the app behaves as if the learner owned every plan; the server grants the same (functions/_lib/billing.js). */
function freeAccess(){if(FREE_MODE){S.plan='full';if(!S.acad)S.acad={cycle:'acad_year',since:Date.now(),renews:null};}}
function syncAccess(){
  if(!S.user||!S.user.real)return Promise.resolve();
  return api('/api/access').then(function(r){
    if(!r.ok||!r.data)return;
    S.plan=r.data.plan||null;
    S.acad=r.data.acad?{cycle:r.data.acad.cycle,since:(S.acad&&S.acad.since)||Date.now(),renews:r.data.acad.renews||null}:null;
    freeAccess();save();if(S.view==='app')render();hydrate();
  }).catch(function(){});}
function syncProgress(){
  if(!S.user||!S.user.real)return Promise.resolve();
  return api('/api/progress').then(function(r){
    if(!r.ok||!r.data)return;
    var server={};
    r.data.progress.forEach(function(p){server[p.lesson_id]=p;var l=S.progress[p.lesson_id];
      if(!l||!l.done||(l.score||0)<p.score)S.progress[p.lesson_id]={done:true,score:p.score,at:p.completed_at};});
    var up=[];
    for(var id in S.progress){var l=S.progress[id];if(l.done&&(!server[id]||server[id].score<l.score))up.push({lessonId:id,score:l.score,at:l.at});}
    save();if(S.view==='app')render();
    return up.length?api('/api/progress',{items:up}):null;
  }).catch(function(){});}

/* ---------- study state (cards, certificates, points, streak, activity) follows the member to every device ---------- */
var STATE_KEYS=['cards','certs','activity','rate','xp','streak','goal'],SYNCED=false,PUSHED='',PUSHT=0;
function stateSlice(){var o={};STATE_KEYS.forEach(function(k){o[k]=S[k];});return o;}
function mergeState(a,b){ /* a = this device, b = server; the result keeps the newest card, best certificate and busiest day */
  var o={cards:{},certs:{},activity:{},rate:{},xp:Math.max(a.xp||0,b.xp||0),streak:{n:0,last:''},goal:a.goal||b.goal||0},k;
  [a.cards||{},b.cards||{}].forEach(function(src){for(var k in src){var c=src[k],d=o.cards[k];
    if(!d||(c.at||0)>(d.at||0)||((c.at||0)===(d.at||0)&&(c.box||0)>(d.box||0)))o.cards[k]=c;}});
  [a.certs||{},b.certs||{}].forEach(function(src){for(var k in src){if(!o.certs[k]||src[k].score>o.certs[k].score)o.certs[k]=src[k];}});
  [a.activity||{},b.activity||{}].forEach(function(src){for(k in src){o.activity[k]=Math.max(o.activity[k]||0,src[k]||0);}});
  [a.rate||{},b.rate||{}].forEach(function(src){for(k in src)o.rate[k]=src[k];});
  var sa=a.streak||{n:0,last:''},sb=b.streak||{n:0,last:''};
  o.streak=(dnum(sa.last)>dnum(sb.last)||(sa.last===sb.last&&sa.n>=sb.n))?{n:sa.n||0,last:sa.last||''}:{n:sb.n||0,last:sb.last||''};
  return o;}
function applyState(m){STATE_KEYS.forEach(function(k){S[k]=m[k];});}
function syncState(){
  if(!S.user||!S.user.real)return Promise.resolve();
  return api('/api/state').then(function(r){
    if(!r.ok||!r.data)return;
    var m=r.data.state?mergeState(stateSlice(),r.data.state):stateSlice();
    applyState(m);SYNCED=true;PUSHED=r.data.state&&JSON.stringify(m)===JSON.stringify(r.data.state)?JSON.stringify(m):'';
    save();if(S.view==='app')render();
  }).catch(function(){});}
function queueState(){
  if(!SYNCED||!S.user||!S.user.real)return;
  var cur=JSON.stringify(stateSlice());if(cur===PUSHED)return;
  clearTimeout(PUSHT);PUSHT=setTimeout(function(){
    var body=stateSlice(),str=JSON.stringify(body);
    api('/api/state',{state:body}).then(function(r){if(r.ok)PUSHED=str;}).catch(function(){});},1500);}

/* ---------- content ---------- */
/* Stable phrase ids: pid[i] belongs to vocab[i] and never changes when phrases are reordered or removed. Original content gets p0,p1,... (the old positions, so old recordings keep matching). */
LESSONS.forEach(function(L){if(!L.pid||L.pid.length!==L.vocab.length)L.pid=L.vocab.map(function(v,i){return 'p'+i;});});
function newPid(L,used){var p;do{p='n'+Math.random().toString(36).slice(2,8);}while(used.indexOf(p)>-1);return p;}
var ORIGINAL={};LESSONS.forEach(function(L){ORIGINAL[L.id]=JSON.parse(JSON.stringify(L));});
var BY={};
function applyEdits(){LESSONS.forEach(function(L,i){var o=JSON.parse(JSON.stringify(ORIGINAL[L.id])),e=S.edits[L.id];if(e){for(var k in e)o[k]=e[k];if(e.vocab&&(!e.pid||e.pid.length!==e.vocab.length))o.pid=e.vocab.map(function(v,i){return 'p'+i;});}
  for(var k2 in o)L[k2]=o[k2];BY[L.id]=L;});
  LESSONS.forEach(function(L,i){L.n=LESSONS.filter(function(x,j){return x.track===L.track&&j<=i;}).length;});}
applyEdits();
/* ---------- paid lesson text lives on the server ----------
   The page only carries lesson titles and the free lessons. A member's plan is checked by /api/lesson, /api/lessons
   and /api/ref; these helpers fetch what the member owns. */
var TL={};            /* track -> promise: each track is fetched once */
var REFLOADED=false;
function nv(L){return L.loaded===false?L.nv:L.vocab.length;}
function applyBody(b){var O=ORIGINAL[b.id];if(!O)return;for(var k in b)O[k]=b[k];O.loaded=true;O.nv=O.vocab.length;O.pid=O.vocab.map(function(v,i){return 'p'+i;});}
function ownedFetch(url){return fetch(url,{credentials:'same-origin',cache:'no-store'}).then(function(r){if(!r.ok){var e=new Error('http '+r.status);e.status=r.status;throw e;}return r.json();});}
function loadTrack(t){if(!TL[t]){TL[t]=ownedFetch('/api/lessons?track='+encodeURIComponent(t)).then(function(j){(j.lessons||[]).forEach(applyBody);applyEdits();render();}).catch(function(){delete TL[t];});}return TL[t];}
function ensureLesson(id){var L=BY[id];if(!L)return Promise.reject({status:404});if(L.loaded!==false)return Promise.resolve(L);
  return ownedFetch('/api/lesson/'+encodeURIComponent(id)).then(function(b){applyBody(b);applyEdits();return BY[id];});}
function loadRef(){if(REFLOADED)return;REFLOADED=true;
  ownedFetch('/api/ref').then(function(j){GRAMMAR.forEach(function(g){var x=j.grammar&&j.grammar[g.id];if(x){g.rules=x.rules;if(x.table)g.table=x.table;}});
    VERBS.forEach(function(v){var x=j.verbs&&j.verbs[v.v];if(x){for(var k in x)v[k]=x[k];}});render();}).catch(function(){REFLOADED=false;});}
function hydrate(){if(!(S.user&&S.user.real))return;TRACKS.forEach(function(t){if(ADMIN||ownedTrack(t.id))loadTrack(t.id);});if(ADMIN||S.acad)loadRef();}
function trackLessons(t){return LESSONS.filter(function(L){return L.track===t;});}
function trackOf(id){for(var i=0;i<TRACKS.length;i++)if(TRACKS[i].id===id)return TRACKS[i];}
var PLANS={tourist:{name:'Tourist Express',price:19,was:null,covers:['tourist']},full:{name:'Complete course',price:29,was:49,covers:['tourist','beg','int','adv']}};
function isAcad(t){var x=trackOf(t);return !!(x&&x.acad);}
var COMM=TRACKS.filter(function(t){return !t.acad;}),ACADT=TRACKS.filter(function(t){return t.acad;});
var ACAD_PLANS={acad_month:{name:'Standard Amazigh Academy · monthly',price:12,per:'month'},acad_year:{name:'Standard Amazigh Academy · yearly',price:99,per:'year'}};
function acadCount(){return LESSONS.filter(function(L){return isAcad(L.track);}).length;}
function commCount(){return LESSONS.length-acadCount();}
function planLabel(){if(FREE_MODE)return 'Free access';var a=S.plan?PLANS[S.plan].name:'Free preview';return S.acad?(S.plan?a+' · Academy':'Academy'):a;}
var DEFAULT_FREE=LESSONS.filter(function(L){return L.free;}).map(function(L){return L.id;});
function freeIds(){return S.freeIds||DEFAULT_FREE;}
function isFree(L){return freeIds().indexOf(L.id)>-1;}
function unlocked(L){if(FREE_MODE||isFree(L))return true;if(isAcad(L.track))return !!S.acad;if(!S.plan)return false;return PLANS[S.plan].covers.indexOf(L.track)>-1;}
/* Which tracks the learner sees: only what they own. A free-preview learner (owns nothing) sees the tracks that have free lessons. */
var PCARDS=[['t1','s-salamu εalaykum','Peace be upon you (hello)'],['t2','isminu ...','My name is ...'],['t3','ur fhmġ','I don’t understand'],['t4','εšra','Ten'],['t5','taqrεit n waman','A bottle of water'],['t6','iġla bzzaf','It’s too expensive'],['t7','sir nišan','Go straight'],['t8','l-kas n watay s n-nεnaε','A glass of mint tea'],['t9','bdd ġid εafak','Stop here, please'],['t10','is darun kra n l-bit?','Do you have a room?']];
var LIMG={t1:1,t2:1,t3:1,t4:1,t5:1,t6:1,t7:1,t8:1,t9:1,t10:1}; /* lessons that have an illustration in /illus/<id>.svg; add ids here when new artwork is added */
function pinUrl(c){var u='https://azulamazigh.com/',d='Say "'+c[1]+'" ('+c[2]+') in Tashelhit, the Amazigh language of Souss, Morocco. Free lessons with audio. #Tashelhit #Amazigh #Morocco #LearnLanguages #TravelMorocco';return 'https://www.pinterest.com/pin/create/button/?url='+encodeURIComponent(u+'app/#phrases')+'&media='+encodeURIComponent(u+'pins/'+c[0]+'.png')+'&description='+encodeURIComponent(d);}
function limg(L,cls){return L&&LIMG[L.id]?'<img class="'+cls+'" src="/illus/'+L.id+'.svg" alt="" width="480" height="320" loading="lazy">':'';}
var PICK=null; /* track the learner opened on purpose (e.g. "Try Tifinagh free"); not saved */
function ownedTrack(t){if(FREE_MODE)return true;return isAcad(t)?!!S.acad:(S.plan?PLANS[S.plan].covers.indexOf(t)>-1:false);}
function visibleTracks(){var own=TRACKS.filter(function(t){return ownedTrack(t.id);});if(own.length)return own;
  return TRACKS.filter(function(t){return !t.acad&&trackLessons(t.id).some(isFree);});}
function totalItems(){var n=0;LESSONS.forEach(function(L){n+=nv(L);});return n;}
function audioCount(L){var n=0;L.vocab.forEach(function(v,i){if(S.audioNames[L.id+':'+L.pid[i]])n++;});return n;}
function statusOf(L){return S.status[L.id]||'draft';}

/* ---------- helpers ---------- */
var TMAP={a:'ⴰ',b:'ⴱ',d:'ⴷ','ḍ':'ⴹ',e:'ⴻ',f:'ⴼ',g:'ⴳ',h:'ⵀ','ḥ':'ⵃ',i:'ⵉ',j:'ⵊ',k:'ⴽ',l:'ⵍ',m:'ⵎ',n:'ⵏ',o:'ⵓ',p:'ⵒ',q:'ⵇ',r:'ⵔ','ṛ':'ⵕ',s:'ⵙ','ṣ':'ⵚ','š':'ⵛ',t:'ⵜ','ṭ':'ⵟ',u:'ⵓ',v:'ⵠ',w:'ⵡ',x:'ⵅ',y:'ⵢ',z:'ⵣ','ẓ':'ⵥ','ε':'ⵄ','ġ':'ⵖ',c:'ⵛ','ɣ':'ⵖ','ɛ':'ⵄ','ʷ':'ⵯ'};
function toTif(s){var o='';s=String(s).toLowerCase();for(var i=0;i<s.length;i++){var c=s.charAt(i);if(c==='-'||c==='\''||c==='‟')continue;o+=TMAP[c]||c;}return o;}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
var ACAD=false,AR=false;
function isAr(t){var x=trackOf(t);return !!(x&&x.ar===true);}
function tx(en,ar){return AR?ar:en;}
function snd(v){return AR&&v[3]?v[0]+' · '+v[3]:v[0];}
function ts(latin){if(ACAD){var tt='<span class="tif" lang="zgh">'+esc(toTif(latin))+'</span>';return S.script==='tifinagh'?tt:'<span class="tifa">'+tt+'<span class="lat">'+esc(latin)+'</span></span>';}return S.script==='tifinagh'?'<span class="tif" lang="zgh">'+esc(toTif(latin))+'</span>':esc(latin);}
function srcName(t){return isAr(t)?'Standard Amazigh explained in Arabic, checked against IRCAM (2008)':isAcad(t)?'IRCAM, La nouvelle grammaire de l’amazighe (2008)':'Peace Corps Tashlheet Textbook';}
function $(s,el){return (el||document).querySelector(s);}
function $$(s,el){return Array.prototype.slice.call((el||document).querySelectorAll(s));}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function skel(s){return String(s).toLowerCase().replace(/gh/g,'ġ').replace(/sh/g,'š').replace(/kh/g,'x').replace(/ɣ/g,'g').replace(/[ɛʷⵯ]/g,'').replace(/c/g,'s').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ġ/g,'g').replace(/š/g,'s').replace(/[ε3']/g,'').replace(/[^a-zⴰ-⵿]/g,'');}
function dkey(d){d=d||new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function dnum(k){var a=String(k||'').split('-');return a.length===3?new Date(+a[0],+a[1]-1,+a[2]).getTime():0;}
/* A day counts when a lesson is finished or a review card is graded. The streak is shown as 0 once a whole day has been missed. */
function bumpStreak(){var t=dkey();if(S.streak.last!==t){var y=new Date();y.setDate(y.getDate()-1);S.streak.n=(S.streak.last===dkey(y))?S.streak.n+1:1;S.streak.last=t;}}
function streakNow(){var l=S.streak.last;if(!l)return 0;var y=new Date();y.setDate(y.getDate()-1);return(l===dkey()||l===dkey(y))?S.streak.n:0;}
function goalN(){return S.goal>=1&&S.goal<=3?S.goal:1;}
function fmtDate(t){var d=new Date(t);return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});}
function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove('show');},2600);}
var PLAYSVG='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2l11 6-11 6z"/></svg>';
function playBtn(key){if(!key)return '';var real=key&&AUD[key];return '<button class="play'+(real?' real':'')+'" data-act="play" data-k="'+esc(key||'')+'" aria-label="'+(real?'Play recording':'Play audio (placeholder)')+'">'+PLAYSVG+'</button>';}
function cardKey(L,i){return L.id+':'+L.pid[i];}
function itemOf(key){var p=key.split(':');var L=BY[p[0]];var i=L?L.pid.indexOf(p[1]):-1;return {L:L,v:i>-1?L.vocab[i]:undefined,i:i};}
/* One-time move of old position keys (t1:3) to stable ids (t1:p3) in cards, ratings and recording names. */
function migrateKeys(){var ch=false;['cards','rate','audioNames'].forEach(function(f){var o=S[f];if(!o)return;Object.keys(o).forEach(function(k){var m=/^([a-z0-9]+):(\d+)$/.exec(k);if(m){var nk=m[1]+':p'+m[2];if(!(nk in o))o[nk]=o[k];delete o[k];ch=true;}});});if(ch)save();}
migrateKeys();
function dueCount(){var n=0,now=Date.now();for(var k in S.cards){if(S.cards[k].due<=now&&itemOf(k).v)n++;}return n;}
function doneIn(t){return trackLessons(t).filter(function(L){return S.progress[L.id]&&S.progress[L.id].done;}).length;}
function doneAll(){var n=0;for(var k in S.progress)if(S.progress[k].done)n++;return n;}
/* ---------- export the phrase bank: CSV (Excel/Sheets), Anki text file, print/PDF ---------- */
function bankRows(){var out=[];Object.keys(S.cards).forEach(function(k){var it=itemOf(k);if(!it.v||it.L.letters)return;var T=trackOf(it.L.track);
  out.push({latin:it.v[0],tif:isAcad(it.L.track)||!isAr(it.L.track)?toTif(it.v[0]):'',en:it.v[1],track:T?T.name:it.L.track,lesson:it.L.title,box:S.cards[k].box});});return out;}
function csvCell(x){x=String(x==null?'':x);return /[",\n\r]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x;}
function saveText(name,text,type){var b=new Blob([text],{type:type+';charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
function exportBank(fmt){var rows=bankRows();if(!rows.length){toast('Nothing to export yet. Finish a lesson first.');return;}
  if(fmt==='csv'){saveText('tachelhit30-phrases.csv','\ufeff'+['Tashelhit,Tifinagh,Meaning,Course,Lesson,Box'].concat(rows.map(function(r){return [r.latin,r.tif,r.en,r.track,r.lesson,r.box].map(csvCell).join(',');})).join('\r\n'),'text/csv');}
  else if(fmt==='anki'){saveText('tachelhit30-anki.txt','#separator:tab\n#html:false\n#tags column:3\n'+rows.map(function(r){var t=function(x){return String(x).replace(/[\t\r\n]+/g,' ');};return [t(r.latin),t(r.en+(r.tif?'  ('+r.tif+')':'')),t(r.track).replace(/\s+/g,'_')].join('\t');}).join('\n')+'\n','text/plain');}
  else if(fmt==='print'){var d=document.getElementById('printarea');if(!d){d=document.createElement('div');d.id='printarea';document.body.appendChild(d);}
    d.innerHTML='<h1>Azul Amazigh: my phrases</h1><table><thead><tr><th>Tashelhit</th><th>Tifinagh</th><th>Meaning</th><th>Course</th></tr></thead><tbody>'+rows.map(function(r){return '<tr><td>'+esc(r.latin)+'</td><td lang="zgh">'+esc(r.tif)+'</td><td>'+esc(r.en)+'</td><td>'+esc(r.track)+'</td></tr>';}).join('')+'</tbody></table>';
    window.print();}}
function lc(s){return s.charAt(0).toLowerCase()+s.slice(1);}
function initials(n){return esc((n||'?').slice(0,1).toUpperCase());}
var ICON={home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',book:'<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
  rev:'<path d="M4 4v6h6M20 20v-6h-6"/><path d="M20 10a8 8 0 0 0-14-4L4 10M4 14a8 8 0 0 0 14 4l2-4"/>',words:'<path d="M5 4h14v16l-7-4-7 4z"/>',cert:'<circle cx="12" cy="9" r="5"/><path d="M9 13l-2 8 5-3 5 3-2-8"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  edit:'<path d="M4 20h4L20 8l-4-4L4 16z"/>',people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0M16 4a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 4 6"/>',cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',gram:'<path d="M5 3h11l3 3v15H5z"/><path d="M9 9h6M9 13h6M9 17h4"/>',verb:'<path d="M4 12h10M10 6l6 6-6 6"/><path d="M20 4v16"/>',key:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',lockI:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>'};
function ico(n){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+ICON[n]+'</svg>';}

/* ---------- chrome ---------- */
function scriptSeg(){return '<div class="role"><span class="lbl">Script</span><div class="seg" role="group" aria-label="Script"><button data-act="script" data-v="latin" aria-pressed="'+(S.script==='latin')+'">Latin</button><button data-act="script" data-v="tifinagh" aria-pressed="'+(S.script==='tifinagh')+'"><span class="tif" lang="zgh">ⵜⵉⴼⵉⵏⴰⵖ</span></button></div></div>';}
var MENU=false;
function icn(k){return '<svg class="ic" aria-hidden="true"><use href="/icons/ui.svg#i-'+k+'"></use></svg>';}
function topbar(){
  var dark=document.documentElement.getAttribute('data-theme')==='dark'||(!document.documentElement.getAttribute('data-theme')&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);
  var nav=SITE_NAV.map(function(n){return '<a href="'+n.href+'">'+icn(n.icon)+n.label+'</a>';}).join('')+
    (S.user&&ADMIN?'<a href="/manage/dictionary/">'+icn('settings')+'Manage</a>':'')+
    (S.user?'<button class="nav-auth" data-act="logout">'+icn('logout')+'<span>Sign out</span></button>':'<button class="nav-auth" data-act="signin">'+icn('user')+'<span>Sign in</span></button>');
  var end='<details class="langsw"><summary class="iconbtn" aria-label="Language">'+icn('globe')+'<span class="lc">'+UIL.toUpperCase()+'</span></summary><ul><li><a href="/?lang=en" hreflang="en" lang="en"'+(UIL==='en'?' aria-current="true"':'')+'>English</a></li><li><a href="/?lang=fr" hreflang="fr" lang="fr"'+(UIL==='fr'?' aria-current="true"':'')+'>Français</a></li><li><a href="/?lang=ar" hreflang="ar" lang="ar"'+(UIL==='ar'?' aria-current="true"':'')+'>العربية</a></li><li><a href="/?lang=es" hreflang="es" lang="es'+(UIL==='es'?'" aria-current="true"':'"')+'>Español</a></li></ul></details><button class="iconbtn" data-act="theme" aria-label="Switch between light and dark theme">'+icn(dark?'moon':'sun')+'</button>'+
    (S.user?'<button class="btn btn-sm btn-quiet" data-act="logout">Sign out</button>':'<button class="btn btn-sm btn-quiet" data-act="signin">Sign in</button><button class="btn btn-sm btn-primary" data-act="start">Start free</button>');
  return '<a class="skip" href="#main">Skip to content</a><header class="hdr'+(MENU?' open':'')+'" id="topbar"><div class="wrap hdr-in"><button class="brand" data-act="home" aria-label="Azul Amazigh home"><span class="logo" aria-hidden="true">ⵣ</span>Azul Amazigh</button>'+
    '<nav class="hnav" id="barlinks" aria-label="Main">'+nav+'</nav><div class="hdr-end">'+end+'<button class="iconbtn menu-btn" data-act="menu" aria-expanded="'+MENU+'" aria-controls="barlinks" aria-label="Menu">'+icn(MENU?'close':'menu')+'</button></div></div></header>';
}
function subbar(){
  var role=(S.user&&ADMIN)?'<div class="role"><span class="lbl">View as</span><div class="seg" role="group" aria-label="View as"><button data-act="role" data-v="learner" aria-pressed="'+(S.role==='learner')+'">Learner</button><button data-act="role" data-v="teacher" aria-pressed="'+(S.role==='teacher')+'">Content manager</button></div></div>':'';
  return '<div class="subbar"><div class="wrap subbar-in">'+scriptSeg()+role+'</div></div>';
}
function footCols(){
  return '<div class="cols"><div class="about"><a class="brand" href="/"><span class="logo" aria-hidden="true">ⵣ</span>Azul Amazigh</a><p>'+(SHOW_ACADEMY?'Learn Tashelhit and Standard Amazigh with short spoken lessons, a Tifinagh dictionary and free tools.':'Learn Tashelhit with short spoken lessons, a Tifinagh dictionary and free tools.')+'</p></div>'+
    '<div><h4>Learn</h4><a href="/">Open the course</a><a href="/learn/">Courses</a><a href="/tools/alphabet/">Tifinagh alphabet</a></div>'+
    '<div><h4>Free tools</h4><a href="/dictionary/">Amazigh dictionary</a><a href="/tools/keyboard/">Tifinagh keyboard</a><a href="/tools/converter/">Latin to Tifinagh</a></div>'+
    '<div><h4>Services</h4><a href="/tutoring/">Online lessons</a><a href="/translation/">Translation</a></div>'+
    '<div><h4>About</h4><a href="/about/">About</a><a href="/contact/">Contact</a><a href="/terms/">Terms of use</a><a href="/refunds/">Refund policy</a><a href="/privacy/">Privacy policy</a></div></div>';
}
function siteFooter(fine){return '<footer class="ftr"><div class="wrap ftr-in">'+footCols()+'<div class="fine"><span>'+(fine||'Azul Amazigh is an independent project.')+'</span><a href="mailto:rachidelaouad@gmail.com">rachidelaouad@gmail.com</a></div></div></footer>';}
function proto(){if(!API.cfgLoaded||API.cfg.auth)return '';return '<div class="proto"><b>Prototype</b> · Spoken lessons from the Peace Corps Morocco Tashlheet Textbook (2011)'+(SHOW_ACADEMY?'; Academy lessons follow IRCAM’s grammar of Standard Amazigh (2008)':'')+'. Checkout is simulated; audio plays only for phrases the content manager has recorded.</div>';}
var MOTIF='<svg class="motif" aria-hidden="true"><defs><pattern id="mt" width="32" height="24" patternUnits="userSpaceOnUse"><path d="M16 2L28 12L16 22L4 12Z" style="fill:none;stroke:var(--accent);stroke-width:1.5"/><path d="M16 8L22 12L16 16L10 12Z" style="fill:var(--gold)"/></pattern></defs><rect width="100%" height="24" style="fill:url(#mt)"/></svg>';
function sidebar(items,cur,actName,sub,foot){
  var h='',open=false;
  items.forEach(function(it){
    if(typeof it==='string'){h+='<div class="sgrp">'+esc(it)+'</div>';return;}
    h+='<button class="navi" data-act="'+actName+'" data-v="'+it[0]+'"'+(it[0]===cur?' aria-current="page"':'')+'>'+icn(it[2])+'<span class="nl">'+esc(it[1])+'</span>'+(it[3]?'<span class="cnt">'+it[3]+'</span>':'')+'</button>';
  });
  return '<nav class="side" aria-label="Sections"><div class="who"><span class="avatar">'+initials(S.user.name)+'</span><div><b>'+esc(S.user.name)+'</b><span>'+esc(sub)+'</span></div></div><div class="navs">'+h+'</div>'+(foot||'')+'</nav>';
}

/* ---------- landing + auth ---------- */
var HERO=[['labas, l-ḥamdullah','Fine, thanks be to God','t1'],['mnšk?','How much?','t4'],['l-ḥsab εafak','The bill, please','t8'],['imik s imik','Little by little','a12']];
var heroI=0;
function heroKey(h){var L=BY[h[2]];return L&&L.vocab?lineKey(L,h[0]):'';}
function vLanding(){
  var h=HERO[heroI];
  var chips=HERO.map(function(x,i){return '<button class="chip" data-act="hero" data-i="'+i+'" aria-pressed="'+(i===heroI)+'">'+esc(x[1])+'</button>';}).join('');
  var syl=COMM.map(function(t){return '<details class="faq"'+(t.id==='tourist'?' open':'')+'><summary>'+esc(t.name)+' · '+trackLessons(t.id).length+' lessons</summary><ol class="lp-ol">'+trackLessons(t.id).map(function(L){return '<li><b>'+esc(L.title)+'</b>. '+esc(L.can)+' <span class="src">(book pp. '+esc(L.pages)+')</span></li>';}).join('')+'</ol></details>';}).join('');
  var asyl=ACADT.map(function(t){return '<details class="faq"><summary>'+esc(t.name)+' · '+trackLessons(t.id).length+' lessons</summary><ol class="lp-ol">'+trackLessons(t.id).map(function(L){return '<li><b>'+esc(L.title)+'</b>. '+esc(L.can)+(L.pages?' <span class="src">(grammar pp. '+esc(L.pages)+')</span>':'')+'</li>';}).join('')+'</ol></details>';}).join('');
  var tone={tourist:'t-gold',beg:'t-blue',int:'t-terra',adv:'t-ink'};
  var ladder=COMM.map(function(t,i){var n=trackLessons(t.id).length;var tour=t.id==='tourist';
    return '<article class="lp-level"><div class="lp-lvl '+(tone[t.id]||'t-blue')+'"><span class="lp-step">'+(i+1)+'</span><span class="lp-lname">'+esc(t.name)+'</span><span class="pill">'+esc(t.level)+' · '+n+' lessons</span></div>'+
    '<div class="lp-lbody"><p class="muted">'+esc(t.blurb)+'</p><div class="lp-lfoot"><b>'+(FREE_MODE?'Free':(tour?'$19':'$29 for all '+commCount()))+'</b><button class="btn btn-sm'+(tour?' btn-primary':'')+'" data-act="start">'+(tour?'Start free':'Try free')+'</button></div></div></article>';}).join('');
  var acc=ACADT.map(function(t){return '<article class="lp-acard"><span class="pill">'+esc(t.level)+' · '+esc(t.ch)+'</span><h3>'+esc(t.short)+'</h3><p>'+esc(t.blurb)+'</p><span class="lp-n">'+trackLessons(t.id).length+' lessons</span></article>';}).join('');
  var flow=[['Scene','A short dialogue from the book'],['Key phrases','Every word with its meaning'],['Pattern','The grammar point in one line'],['Practice','Eight mixed exercises'],['Say it','Repeat aloud and rate yourself'],['Culture','The book’s cultural note'],['Mission','One real task for today']].map(function(x,i){return '<li><span class="lp-dot">'+(i+1)+'</span><span><b>'+x[0]+'</b> <span class="muted">'+x[1]+'</span></span></li>';}).join('');
  var first=trackLessons('tourist').slice(0,3);
  var prev=first.map(function(L,i){var pc=[66,0,0][i];return '<div class="lp-pl"><span class="lp-pn">'+(i+1)+'</span><div class="lp-pt"><b>'+esc(L.title)+'</b><span class="muted">'+esc(L.can)+'</span><div class="bar-track"><div class="bar-fill" style="width:'+pc+'%"></div></div></div><span class="num lp-pp">'+pc+'%</span></div>';}).join('');
  var tools=[['/dictionary/','Amazigh dictionary','More than 17,000 words with Tifinagh, French, Arabic and English.','search'],['/tools/alphabet/','Tifinagh alphabet','All 33 letters with their Latin sounds.','letters'],['/tools/keyboard/','Tifinagh keyboard','Type Tifinagh on any device.','keyboard'],['/tools/converter/','Latin to Tifinagh','Convert a word or a sentence in one tap.','swap']].map(function(t){return '<a class="card lp-tool" href="'+t[0]+'"><span class="ico">'+icn(t[3])+'</span><h3>'+t[1]+'</h3><p class="muted">'+t[2]+'</p></a>';}).join('');
  var faq=[
    FREE_MODE?['Is the course free?','Yes. Every lesson is free for now, and no card is needed.']:['Can I try the course before paying?','Yes. The free preview has 3 Tourist Express lessons and 2 Beginner lessons, with spaced review, and needs no card.'],
    SHOW_ACADEMY?['Is Tashelhit the same as Standard Amazigh?','No. Tashelhit is the spoken language of southern Morocco, and the spoken course teaches how people really talk. Standard Amazigh is the standardised form taught in Moroccan schools and used in writing, in Tifinagh. The Academy teaches it.']:['Is this the Tashelhit people speak in Morocco?','Yes. The lessons teach everyday spoken Tashelhit, the Amazigh language of the Souss, the High Atlas and the Anti-Atlas, as people really say it.'],
    SHOW_ACADEMY?['Do I need to know Arabic?','No. The spoken course is in English. The bridge course is in Arabic, for people who already speak Moroccan Arabic (Darija).']:['Do I need to know Arabic?','No. You do not need Arabic or French to follow the lessons.'],
    SHOW_ACADEMY?['What are the lessons based on?','The spoken course follows the Peace Corps Morocco Tashlheet Textbook (2011). The Academy follows IRCAM’s La nouvelle grammaire de l’amazighe (2008), with explanations written for this course.']:['What are the lessons based on?','The lessons follow the Peace Corps Morocco Tashlheet Textbook (2011).'],
    FREE_MODE?null:['Can I get a refund?','The complete course has a 14-day refund. The full terms are on the refund policy page.']
  ].filter(Boolean).map(function(q){return '<details class="faq"><summary>'+q[0]+'</summary><p>'+q[1]+'</p></details>';}).join('');
  var sw=S.script==='tifinagh';
  return topbar()+proto()+'<main id="main">'+
  '<section class="lp-hero" aria-labelledby="h-hero"><div class="wrap lp-hero-in"><div class="lp-copy"><h1 id="h-hero">From your first trip to real conversations</h1>'+
  (SHOW_ACADEMY?'<p class="lead">Short, spoken lessons with audio: '+commCount()+' lessons in four levels, then Standard Amazigh in Tifinagh. Built on the Peace Corps Morocco Tashlheet Textbook and IRCAM’s grammar.</p>':'<p class="lead">Learn Tashelhit for your trip to Morocco. Short spoken lessons with audio, starting with 10 survival lessons, then Beginner to Advanced.</p>')+
  '<div class="lp-cta"><button class="btn btn-primary btn-lg" data-act="start">'+(FREE_MODE?'Start learning free':'Try 5 lessons free')+icn('arrow')+'</button><button class="btn btn-lg" data-act="scroll" data-to="courses">Browse courses</button></div>'+
  '<p class="lp-facts">'+(FREE_MODE?'All lessons free, no card needed. ':'Free preview, no card needed. ')+commCount()+' spoken lessons, '+(SHOW_ACADEMY?acadCount()+' Academy lessons, ':'')+'17,000+ dictionary words.</p></div>'+
  '<div class="lp-stage"><div class="card phrase"><div class="lp-phead"><b>Try it: tap a phrase</b>'+scriptSeg()+'</div><div class="chips">'+chips+'</div>'+
  '<div class="word'+(sw?' tif':'')+'"'+(sw?' lang="zgh"':'')+'>'+(sw?esc(toTif(h[0])):esc(h[0]))+'</div>'+
  '<div class="lp-say">'+playBtn(heroKey(h))+'<span>'+esc(h[1])+'</span></div>'+
  '<div class="tip">From lesson “'+esc(BY[h[2]].title)+'” · '+esc(trackOf(BY[h[2]].track).name)+'</div></div></div></div></section>'+

  (SHOW_ACADEMY?'<section class="lp-sec" aria-labelledby="h-path"><div class="wrap"><h2 id="h-path">Choose your path</h2><div class="lp-paths">'+
  '<article class="lp-path p-gold"><span class="ico gold">'+icn('plane')+'</span><h3>Spoken Tashelhit</h3><p>Travelling, or want to chat with people? Start with the 10-lesson Tourist Express, then go on to Beginner, Intermediate and Advanced.</p><button class="btn" data-act="scroll" data-to="courses">See the four levels'+icn('arrow')+'</button></article>'+
  '<article class="lp-path p-blue"><span class="ico">'+icn('letters')+'</span><h3>Standard Amazigh Academy</h3><p>Tifinagh first, following the chapters of IRCAM’s grammar. For anyone, from the very first letter: students, teachers, families and the diaspora.</p><button class="btn" data-act="scroll" data-to="academy">See the Academy'+icn('arrow')+'</button></article>'+
  '<article class="lp-path p-terra"><span class="ico terra">'+icn('globe')+'</span><h3>Bridge through Darija</h3><p lang="ar" dir="rtl" class="lp-ar">دورة بالعربية لمتحدثي الدارجة</p><p>Standard Amazigh explained in Arabic: the 33 letters by their shapes, then everyday situations.</p><button class="btn" data-act="scroll" data-to="academy">See the bridge course'+icn('arrow')+'</button></article></div></div></section>':'')+

  '<section class="lp-sec" id="courses" aria-labelledby="h-courses"><div class="wrap"><div class="lp-shead"><h2 id="h-courses">Spoken Tashelhit: four levels</h2><button class="btn btn-sm" data-act="scroll" data-to="syllabus">All '+commCount()+' lessons</button></div><div class="lp-ladder" id="tracks">'+ladder+'</div></div></section>'+

  '<section class="lp-sec" id="phrases" aria-labelledby="h-cards"><div class="wrap"><h2 id="h-cards">Ten situations, ten phrases for your trip</h2><p class="lead">One phrase from each Tourist Express lesson, as people say it in Souss.</p><div class="lp-cards">'+PCARDS.map(function(c,i){return '<article class="pcard"><img src="/illus/'+c[0]+'.svg" alt="" width="480" height="320" loading="lazy"><div class="pc-b"><span class="pc-n">'+(i+1)+'</span><b class="pc-l" dir="ltr">'+esc(c[1])+'</b>'+(S.script==='tifinagh'?'<span class="pc-t tif" lang="zgh">'+esc(toTif(c[1]))+'</span>':'')+'<span class="pc-e">'+esc(c[2])+'</span><a class="pc-pin" href="'+pinUrl(c)+'" target="_blank" rel="noopener" aria-label="Save to Pinterest: '+esc(c[1])+'">'+icn('pin')+'<span>Pin</span></a></div></article>';}).join('')+'</div></div></section>'+
  '<section class="lp-sec" aria-labelledby="h-prev"><div class="wrap lp-prev"><div><h2 id="h-prev">A clear path, lesson by lesson</h2><p class="lead">Each lesson takes about five minutes. You always see where you are, and hard phrases come back for review.</p><ol class="lp-flow">'+flow+'</ol></div>'+
  '<div class="card lp-plist" aria-label="Preview of the Tourist Express lessons"><div class="lp-ph"><b>Tourist Express</b><span class="pill blue">Preview</span></div>'+prev+'</div></div></section>'+

  '<section class="lp-sec" id="syllabus" aria-labelledby="h-syl"><div class="wrap"><h2 id="h-syl">All '+commCount()+' lessons</h2>'+syl+'</div></section>'+

  (SHOW_ACADEMY?'<section class="lp-band" id="academy" aria-labelledby="h-acad"><div class="wrap"><div class="lp-bhead"><span class="tif lp-bmark" lang="zgh">ⵜⴰⵎⴰⵣⵉⵖⵜ</span><h2 id="h-acad">Standard Amazigh Academy</h2><p>For anyone, from the very first letter: students, teachers, families and the diaspora: Standard Amazigh as taught in Moroccan schools, Tifinagh first, following IRCAM’s <i>La nouvelle grammaire de l’amazighe</i>. '+acadCount()+' lessons, a grammar library, a verb lab and an on-screen Tifinagh keyboard. Includes a bridge explained in Arabic for Darija speakers.</p></div>'+
  '<div class="lp-acards" id="acadcards">'+acc+'</div><div class="lp-asyl">'+asyl+'</div>'+
  (FREE_MODE?'<div class="price lp-aprice"><div class="card stack"><span class="pill gold">Free</span><h3>Everything is free</h3><ul><li>All '+acadCount()+' academic lessons</li><li>Grammar library and verb lab</li><li>Tifinagh keyboard</li></ul><button class="btn btn-primary btn-lg" data-act="start">Start free</button></div></div>':'<div class="price lp-aprice"><div class="card stack"><h3>Academy monthly</h3><div class="amt">$12<span class="muted"> / month</span></div><ul><li>All '+acadCount()+' academic lessons</li><li>Grammar library and verb lab</li><li>Cancel any time</li></ul><button class="btn btn-lg" data-act="buy" data-plan="acad_month">Subscribe monthly</button></div>'+
  '<div class="card stack hot"><span class="pill gold">2 months free</span><h3>Academy yearly</h3><div class="amt">$99<span class="muted"> / year</span></div><ul><li>Everything in monthly</li><li>Level certificates I–IV</li><li>Schools: ask for group licences</li></ul><button class="btn btn-primary btn-lg" data-act="buy" data-plan="acad_year">Subscribe yearly</button></div>'+
  '<div class="card stack"><h3>Try it free</h3><div class="amt">$0</div><ul><li>Tifinagh lessons I and II</li><li>Grammar chapters 1–2</li><li>Tifinagh keyboard</li></ul><button class="btn btn-lg" data-act="start">Start free</button></div></div>')+'</div></section>':'')+

  (FREE_MODE?'':'<section class="lp-sec" id="pricing" aria-labelledby="h-price"><div class="wrap"><h2 id="h-price">Spoken course: pay once, keep it</h2><div class="price">'+
  '<div class="card stack"><h3>Free preview</h3><div class="amt">$0</div><ul><li>3 Tourist Express lessons</li><li>2 Beginner lessons</li><li>Spaced review</li></ul><button class="btn btn-lg" data-act="start">Start free</button></div>'+
  '<div class="card stack"><h3>Tourist Express</h3><div class="amt">$19</div><ul><li>All 10 survival lessons</li><li>Bargaining, taxis, café, hotel, health</li><li>Phrase review on your phone</li></ul><button class="btn btn-lg" data-act="buy" data-plan="tourist">Get Tourist Express</button></div>'+
  '<div class="card stack hot"><span class="pill gold">Launch price</span><h3>Complete course</h3><div class="amt">$29 <s>$49</s></div><ul><li>All 48 lessons, 4 tracks</li><li>Final test and certificate per level</li><li>14-day refund</li></ul><button class="btn btn-primary btn-lg" data-act="buy" data-plan="full">Get the complete course</button></div></div></div></section>')+

  '<section class="lp-sec" aria-labelledby="h-tools"><div class="wrap"><h2 id="h-tools">Free tools and the dictionary</h2><div class="lp-tools">'+tools+'</div></div></section>'+
  '<section class="lp-sec" id="faq" aria-labelledby="h-faq"><div class="wrap lp-faq"><h2 id="h-faq">Questions</h2><div>'+faq+'</div></div></section>'+
  '<section class="lp-sec"><div class="wrap"><div class="lp-cta2"><div><h2>Ready to say your first words?</h2><p>'+(FREE_MODE?'All lessons are free. No card needed.':'Five lessons are free. No card needed.')+'</p></div><button class="btn btn-gold btn-lg" data-act="start">'+(FREE_MODE?'Start learning free':'Try 5 lessons free')+icn('arrow')+'</button></div></div></section>'+
  '</main>'+siteFooter(''+(SHOW_ACADEMY?'Sources: Peace Corps Morocco, Tashlheet Textbook (2011); IRCAM, La nouvelle grammaire de l’amazighe (2008). Academy explanations are written for this course.':'Source: Peace Corps Morocco, Tashlheet Textbook (2011).')+'');
}
var GICON={google:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#4285F4" d="M23 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h6.2a5.3 5.3 0 0 1-2.3 3.5v2.9h3.7c2.2-2 3.4-5 3.4-8.4z"/><path fill="#34A853" d="M12 23.5c3.1 0 5.7-1 7.6-2.8l-3.7-2.9c-1 .7-2.3 1.1-3.9 1.1-3 0-5.5-2-6.4-4.7H1.8v3A11.5 11.5 0 0 0 12 23.5z"/><path fill="#FBBC05" d="M5.6 14.2a6.9 6.9 0 0 1 0-4.4v-3H1.8a11.5 11.5 0 0 0 0 10.4z"/><path fill="#EA4335" d="M12 5.4c1.7 0 3.2.6 4.4 1.7l3.3-3.3A11.5 11.5 0 0 0 1.8 6.8l3.8 3c.9-2.700 3.400-4.400 6.400-4.400z"/></svg>'};
function vAuth(){
  var real=API.cfg.auth,up=S.authMode!=='in';
  var head=real?(up?'Create your free account':'Welcome back'):'Create your free account';
  var sub=real?(up?'Save your progress and use it on any device.':'Sign in to pick up where you left off.'):'You will get a sign-in link by email. In this prototype, signing in is instant.';
  var fields='<div><label for="em">Email</label><input class="field" id="em" type="email" required placeholder="you@example.com" autocomplete="email"></div>';
  if(real){
    if(up)fields='<div><label for="nm">Name</label><input class="field" id="nm" required placeholder="Your name" autocomplete="name"></div>'+fields;
    fields+='<div><label for="pw">Password</label><input class="field" id="pw" type="password" required minlength="8" placeholder="At least 8 characters" autocomplete="'+(up?'new-password':'current-password')+'"></div>';
  }
  var soc=real?SOCIALS.filter(function(x){return API.cfg[x[0]];}):[];
  return '<div class="authwrap"><div class="authcard"><span class="logo" aria-hidden="true">ⵣ</span><h1>'+head+'</h1><p class="muted">'+sub+'</p>'+
  (soc.length?'<div class="stack">'+soc.map(function(x){return '<button class="btn btn-lg btn-block social" data-act="social" data-v="'+x[0]+'">'+(GICON[x[0]]||'')+(up?'Sign up with ':'Sign in with ')+x[1]+'</button>';}).join('')+'</div><div class="or"><span>or use your email</span></div>':'')+
  '<form id="authform" class="stack">'+fields+
  '<button class="btn btn-primary btn-lg btn-block" type="submit">'+(real?(up?'Create account':'Sign in'):'Continue')+'</button></form>'+
  '<div class="authalt">'+(real?'<button class="btn btn-quiet btn-sm" data-act="authmode">'+(up?'I already have an account':'Create a new account')+'</button>':'')+
  (API.cfg.auth?'':'<button class="btn btn-sm" data-act="demo">Continue as demo learner</button>')+'</div></div></div>';
}

/* ---------- learner area ---------- */
var LNAV=['Learn',['home','Home','home'],['courses','My courses','book'],['review','Review','repeat'],['words','My words','translate'],'Study tools',['grammar','Grammar library','grid'],['verbs','Verb lab','swap'],['keyboard','Tifinagh keyboard','keyboard'],'Account',['certs','Certificates','award'],['account','Account','user']];
function vLearner(){
  var vis=visibleTracks();if(S.user&&vis.length&&!vis.some(function(t){return t.id===S.track;})&&PICK!==S.track)S.track=vis[0].id;
  var due=dueCount();
  var items=LNAV.filter(function(x){return SHOW_ACADEMY||typeof x==='string'||(x[0]!=='grammar'&&x[0]!=='verbs');}).map(function(x){return typeof x!=='string'&&x[0]==='review'&&due?[x[0],x[1],x[2],due]:x;});
  var p=S.lpage;if(!SHOW_ACADEMY&&(p==='grammar'||p==='verbs'))p='home';var body=p==='home'?lHome():p==='courses'?lCourses():p==='words'?lWords():p==='certs'?lCerts():p==='grammar'?lGrammar():p==='verbs'?lVerbs():p==='keyboard'?lKeyboard():lAccount();
  var up=FREE_MODE||(S.plan==='full'&&S.acad)?'':'<div class="upg"><b>'+(S.plan==='full'?'Standard Amazigh Academy':'Unlock every lesson')+'</b><span>'+(S.plan==='full'?'Tifinagh and IRCAM grammar from $12 a month.':'The full course from $19.')+'</span><button class="btn btn-gold btn-sm btn-block" data-act="buy" data-plan="'+(S.plan==='full'?'acad_year':(S.plan?'full':''))+'">See plans</button></div>';
  return '<div class="shell">'+sidebar(items,p,'lnav',planLabel(),up)+'<main class="main">'+body+'</main></div>';
}
function nextIn(t){var ls=trackLessons(t);for(var i=0;i<ls.length;i++){if(!(S.progress[ls[i].id]&&S.progress[ls[i].id].done))return ls[i];}return null;}
function weekStrip(){var out='',now=new Date();var names=['S','M','T','W','T','F','S'];
  for(var i=6;i>=0;i--){var d=new Date(now);d.setDate(now.getDate()-i);var k=dkey(d),on=S.activity[k]>0;
    out+='<div><i class="'+(on?'on':'')+(i===0?' today':'')+'" title="'+(S.activity[k]||0)+' lessons"></i><span>'+names[d.getDay()]+'</span></div>';}
  return '<div class="week">'+out+'</div>';}
function statTile(ic,val,lab,tone){return '<div class="stat"><span class="ico '+(tone||'')+'">'+icn(ic)+'</span><div><b>'+val+'</b><span>'+lab+'</span></div></div>';}
function lHome(){
  var t=S.track,T=trackOf(t),nl=nextIn(t),due=dueCount(),lt=0;for(var k in S.activity){if(k===dkey())lt=S.activity[k];}
  var ls=trackLessons(t),dn=doneIn(t),pcT=Math.round(dn/ls.length*100);
  var cont=nl?'<section class="hero2"><div class="hero2-body"><span class="pill gold">'+esc(T.name)+' · lesson '+nl.n+' of '+ls.length+'</span><h2>'+esc(nl.title)+'</h2><p>By the end you can '+esc(lc(nl.can))+'</p><div class="row"><button class="btn btn-primary btn-lg" data-act="lesson" data-id="'+nl.id+'">'+icn('play')+(unlocked(nl)?'Continue learning':'Unlock this lesson')+'</button>'+(nl.pages?'<span class="src">Book pp. '+esc(nl.pages)+'</span>':'')+'</div></div><div class="hero2-side"><div class="ring" style="--p:'+pcT+'"><b class="num">'+pcT+'%</b></div><span class="src num">'+dn+' of '+ls.length+' lessons</span></div></section>'
    :'<section class="hero2"><div class="hero2-body"><h2>'+esc(T.name)+' complete</h2><p>Take the final test on the Certificates page, or pick another track.</p><div><button class="btn btn-primary" data-act="lnav" data-v="certs">Go to certificates</button></div></div></section>';
  var gn=goalN(),reached=lt>=gn;
  var gbtn=[1,2,3].map(function(n){return '<button class="btn btn-sm'+(n===gn?' btn-primary':'')+'" data-act="goal" data-v="'+n+'" aria-pressed="'+(n===gn)+'">'+n+'</button>';}).join('');
  var goal='<section class="card stack"><div class="row"><h3 style="flex:1">This week</h3><span class="src">Daily goal</span>'+gbtn+'</div>'+weekStrip()+'<div class="row"><b class="num">'+lt+' of '+gn+' lesson'+(gn===1?'':'s')+' today</b><span class="muted">'+(reached?'Goal reached. Well done!':(streakNow()>0&&S.streak.last!==dkey()?'Finish a lesson to keep your '+streakNow()+'-day streak.':''))+'</span></div><div class="bar-track"><div class="bar-fill'+(reached?' good':'')+'" style="width:'+Math.min(100,Math.round(lt/gn*100))+'%"></div></div></section>';
  var rev='<section class="card stack"><div class="row"><span class="ico gold">'+icn('repeat')+'</span><h3 style="flex:1">'+due+' card'+(due===1?'':'s')+' to review</h3></div><p class="muted">Five minutes of review keeps phrases from fading.</p><div><button class="btn" data-act="review"'+(Object.keys(S.cards).length?'':' disabled')+'>'+(due?'Review now':'Practise anyway')+'</button></div></section>';
  var tcard=function(x){var l2=trackLessons(x.id),d=doneIn(x.id),pc=Math.round(d/l2.length*100);
    return '<button class="card trk'+(x.acad?' acad':'')+'" data-act="opentrack" data-v="'+x.id+'"><span class="pill'+(x.acad?' gold':'')+'">'+esc(x.level)+(x.acad&&!S.acad?(trackLessons(x.id).some(isFree)?' · 2 free lessons':' · Academy'):'')+'</span><h3>'+esc(x.acad?x.short:x.name)+'</h3><div class="bar-track"><div class="bar-fill" style="width:'+pc+'%"></div></div><span class="src num">'+d+' of '+l2.length+' lessons'+(S.certs[x.id]?' · certified':'')+'</span></button>';};
  var vis=visibleTracks(),vc=COMM.filter(function(x){return vis.indexOf(x)>-1;}),va=ACADT.filter(function(x){return vis.indexOf(x)>-1;});
  var acadCard=S.acad&&!FREE_MODE?'<section class="card row acad"><span class="ico gold">'+icn('award')+'</span><div style="flex:1;min-width:200px"><h3>Academy · '+(S.acad.cycle==='acad_year'?'yearly':'monthly')+'</h3><p class="muted">All '+acadCount()+' academic lessons, the grammar library and the verb lab are open.</p></div><button class="btn" data-act="lnav" data-v="grammar">Grammar library</button><button class="btn" data-act="lnav" data-v="verbs">Verb lab</button></section>':'';
  return '<div class="ph"><div class="t"><h1>Hello, '+esc(S.user.name)+'</h1><p class="muted">'+(streakNow()>0?'You are on a '+streakNow()+'-day streak. Keep it going.':'Pick up where you left off.')+'</p></div></div>'+
   cont+
   '<div class="stats">'+statTile('flame',streakNow(),'day streak','gold')+statTile('award',S.xp,'points')+statTile('translate',Object.keys(S.cards).length,'phrases learned','terra')+statTile('book',doneAll()+' / '+LESSONS.length,'lessons done')+'</div>'+
   '<div class="grid2">'+goal+rev+'</div>'+acadCard+
   (vc.length?'<h2 class="sh">Spoken Tashelhit</h2><div class="grid3">'+vc.map(tcard).join('')+'</div>':'')+
   (va.length?'<h2 class="sh">Standard Amazigh Academy</h2><div class="grid3">'+va.map(tcard).join('')+'</div>':'');
}
function lCourses(){
  var t=S.track,T=trackOf(t),ls=trackLessons(t);
  var visT=visibleTracks();
  var sg=function(list,lab){list=list.filter(function(x){return visT.indexOf(x)>-1||x.id===t;});if(!list.length)return '';return '<div class="row"><span class="src" style="min-width:132px;font-weight:700">'+lab+'</span><div class="seg" role="group" aria-label="'+lab+'">'+list.map(function(x){return '<button data-act="track" data-v="'+x.id+'" aria-pressed="'+(x.id===t)+'">'+esc(x.acad?x.short:x.name)+'</button>';}).join('')+'</div></div>';};
  var segs='<div class="stack" style="gap:8px">'+sg(COMM,'Spoken Tashelhit')+sg(ACADT,'Standard Amazigh Academy')+'</div>';
  var lockNote=T.acad&&!S.acad?'<div class="lock"><span style="flex:1;min-width:200px"><b>Academy subscription.</b> The first two Tifinagh lessons are free; the rest open with an Academy plan.</span><button class="btn btn-primary btn-sm" data-act="buy" data-plan="acad_year">See plans</button></div>':'';
  var rows=ls.map(function(L){var p=S.progress[L.id],u=unlocked(L);
    var pill=p&&p.done?'<span class="pill done">Done '+p.score+'%</span>':((isFree(L)||FREE_MODE)?'<span class="pill free">Free</span>':(u?'<span class="pill">Unlocked</span>':'<span class="pill">Locked</span>'));
    return '<div class="lrow"><span class="n">'+L.n+'</span><div class="t"><b>'+esc(L.title)+'</b><span class="muted">'+esc(L.can)+(L.pages?' · pp. '+esc(L.pages):'')+'</span></div>'+pill+'<button class="btn btn-sm" data-act="lesson" data-id="'+L.id+'">'+(p&&p.done?'Replay':(u?'Start':'Unlock'))+'</button></div>';}).join('');
  var pc=Math.round(doneIn(t)/ls.length*100);
  var plc=!T.acad?'<div class="card row"><span style="flex:1;min-width:200px"><b>Not sure where to start?</b> <span class="muted">12 quick questions, about 2 minutes'+(S.placed?'. Last result: '+esc(trackOf(S.placed.track).name):'')+'.</span></span><button class="btn btn-sm" data-act="placement">Find my level</button></div>':'';
  var vary='<details class="card"><summary><b>'+(SHOW_ACADEMY?'Which Amazigh is this? Tashelhit, Standard Amazigh and the other varieties':'Which Amazigh is this? Tashelhit and the other varieties')+'</b></summary><p class="muted" style="margin-top:8px"><b>Tashelhit</b> (also written Tashelhiyt or Shilha) is the Amazigh language of south-western Morocco: the Souss, the High Atlas and the Anti-Atlas. The spoken courses (Tourist Express to Advanced) teach it, with the spelling of the Peace Corps textbook.</p>'+(SHOW_ACADEMY?'<p class="muted"><b>Standard Moroccan Amazigh</b> is the written standard defined by IRCAM. It is written in Tifinagh and drawn from Tashelhit, Central Atlas Tamazight and Tarifit, so some words and sounds differ from everyday Tashelhit. The Academy courses teach it.</p>':'')+'<p class="muted"><b>Tarifit</b> (north) and <b>Central Atlas Tamazight</b> are related but have their own words and pronunciation. This site does not teach them separately. If you meet a word that differs, the meaning is usually the same idea said another way.</p>'+(SHOW_ACADEMY?'<p class="muted">The Darija bridge course explains Standard Amazigh in Arabic for Moroccan Arabic speakers.</p>':'')+'</details>';
  return '<div class="ph"><div class="t"><h1>'+esc(T.name)+'</h1></div></div>'+segs+plc+vary+
   '<div class="row"><div class="bar-track" style="flex:1"><div class="bar-fill" style="width:'+pc+'%"></div></div><span class="src num">'+doneIn(t)+' / '+ls.length+'</span></div>'+
   lockNote+'<div class="card'+(T.acad?' acad':'')+'"><p class="muted" style="margin-bottom:6px">'+esc(T.blurb)+(T.acad&&!T.ar?' Page numbers refer to IRCAM’s grammar.':'')+'</p>'+(T.review?'<p class="src" style="margin-bottom:10px"><span class="pill gold">Draft</span> Being reviewed before launch.</p>':'')+rows+'</div>';
}
function lWords(){
  var keys=Object.keys(S.cards).filter(function(k){return itemOf(k).v;});
  if(!keys.length)return '<div class="ph"><div class="t"><h1>Your phrase bank</h1></div></div><div class="card stack"><h3>No phrases yet</h3><p class="muted">Every phrase from a finished lesson lands here, with how well you know it and when it comes back for review.</p><div><button class="btn btn-primary" data-act="lnav" data-v="courses">Start a lesson</button></div></div>';
  var now=Date.now();
  var rows=keys.map(function(k){var it=itemOf(k),c=S.cards[k],L=it.L,v=it.v;ACAD=isAcad(L.track);
    var bars='';for(var i=1;i<=5;i++)bars+='<i class="'+(i<=c.box?'on':'')+'"></i>';
    var due=c.due<=now?'<span class="pill warn">Due now</span>':'<span class="src">in '+Math.max(1,Math.round((c.due-now)/86400000))+' d</span>';
    var hay=(v[0]+' '+v[1]+' '+L.title).toLowerCase();
    return '<tr data-hay="'+esc(hay)+'" data-track="'+L.track+'"><td class="wrap"><b>'+(L.letters?'<span class="big-glyph" style="font-size:1.6rem">'+v[1]+'</span>':ts(v[0]))+'</b></td><td class="wrap">'+esc(L.letters?'sound “'+v[0]+'”':v[1])+'</td><td>'+playBtn(k)+'</td><td><span class="strength" title="Box '+c.box+' of 5">'+bars+'</span></td><td>'+due+'</td><td class="wrap src">'+limg(L,'wthumb')+esc(L.title)+'</td></tr>';}).join('');ACAD=false;
  var chips='<div class="chips"><button class="chip" data-act="wfilter" data-v="all" aria-pressed="true">All</button>'+TRACKS.filter(function(t){return keys.some(function(k){return itemOf(k).L.track===t.id;});}).map(function(t){return '<button class="chip" data-act="wfilter" data-v="'+t.id+'" aria-pressed="false">'+esc(t.acad?t.short:t.name)+'</button>';}).join('')+'</div>';
  return '<div class="ph"><div class="t"><h1>Your phrase bank</h1></div><button class="btn btn-primary" data-act="review">Review due phrases</button></div>'+
   '<div class="card row"><span class="muted" style="flex:1;min-width:180px">Take your phrases with you:</span><button class="btn btn-sm" data-act="wexport" data-v="csv">Excel / CSV</button><button class="btn btn-sm" data-act="wexport" data-v="anki">Anki file</button><button class="btn btn-sm" data-act="wexport" data-v="print">Print / PDF</button></div>'+
   '<div class="card stack"><div><label for="wsearch">Search your phrases</label><input class="field" id="wsearch" placeholder="Search in Tashelhit or English" autocomplete="off"></div>'+chips+'<span class="src num" id="wcount">'+keys.length+' phrases</span></div>'+
   '<div class="tablewrap"><table id="wtable"><thead><tr><th>Phrase</th><th>Meaning</th><th>Audio</th><th>Strength</th><th>Next review</th><th>Lesson</th></tr></thead><tbody>'+rows+'</tbody></table></div>';
}
function certCard(t,earned){var T=trackOf(t),c=S.certs[t];
  return '<div class="cert'+(earned?'':' locked')+'">'+(earned?'':'<span class="wm">PREVIEW</span>')+'<div class="z" aria-hidden="true">ⵣ</div><span class="eyebrow">Certificate of completion</span><h3>'+esc(T.name)+' · '+esc(T.level)+'</h3>'+
   '<div class="muted">awarded to</div><div class="name">'+esc(S.user.name)+'</div><div class="muted">for completing all '+trackLessons(t).length+' lessons and the final test of '+(T.acad?'the Standard Amazigh Academy':'Azul Amazigh')+'</div>'+
   '<div class="row" style="justify-content:center;margin-top:14px;gap:24px"><span><b>'+(c?c.score+'%':'—')+'</b><br><span class="src">final test</span></span><span><b>'+(c?fmtDate(c.at):'—')+'</b><br><span class="src">date</span></span></div>'+
   '<p class="src" style="margin-top:12px">'+(T.acad?'Programme following IRCAM, La nouvelle grammaire de l’amazighe (2008)':'Course content based on the Peace Corps Morocco Tashlheet Textbook (2011)')+'</p></div>';}
function lCerts(){
  var blocks=TRACKS.map(function(t){var ls=trackLessons(t.id),d=doneIn(t.id),all=d===ls.length,c=S.certs[t.id];
    var act=c?'<span class="pill ok">Certified</span>':(all?'<button class="btn btn-primary" data-act="test" data-v="'+t.id+'">Take the final test</button>':'<span class="src num">'+(ls.length-d)+' lessons left before the final test</span>');
    return '<div class="card stack"><div class="row"><div style="flex:1;min-width:180px"><span class="pill">'+esc(t.level)+'</span><h3 style="margin-top:6px">'+esc(t.name)+'</h3></div>'+act+'</div><div class="bar-track"><div class="bar-fill'+(all?' good':'')+'" style="width:'+Math.round(d/ls.length*100)+'%"></div></div>'+
      '<details><summary>'+(c?'View certificate':'Preview the certificate')+'</summary><div style="margin-top:12px">'+certCard(t.id,!!c)+'</div></details>'+
      (!c&&!all?'<div><button class="btn btn-sm" data-act="test" data-v="'+t.id+'">Try a practice test now</button></div>':'')+'</div>';}).join('');
  return '<div class="ph"><div class="t"><h1>Final tests and certificates</h1></div></div>'+
   '<p class="muted">Each track ends with a 12-question test drawn from all its lessons. Score 80% or more to earn the certificate.</p>'+blocks;
}
function lAccount(){
  var rec=S.receipts.length?'<div class="tablewrap"><table><thead><tr><th>Date</th><th>Plan</th><th>Amount</th><th>Paid with</th></tr></thead><tbody>'+S.receipts.map(function(r){return '<tr><td>'+fmtDate(r.at)+'</td><td>'+esc(r.plan)+'</td><td class="num">$'+r.amount+'</td><td>'+esc(r.method)+'</td></tr>';}).join('')+'</tbody></table></div>':'<p class="muted">No purchases yet.</p>';
  return '<div class="ph"><div class="t"><h1>Your account</h1></div></div>'+
   '<div class="card stack"><h3>Profile</h3><form id="profform" class="formgrid"><div><label for="pname">Name on certificates</label><input class="field" id="pname" value="'+esc(S.user.name)+'"></div><div><label for="pemail">Email</label><input class="field" id="pemail" value="'+esc(S.user.email)+'" disabled></div><div style="align-self:end"><button class="btn btn-primary" type="submit">Save profile</button></div></form></div>'+
   (FREE_MODE?'<div class="card stack"><h3>Access</h3><div class="row"><b style="flex:1">Free access</b><span class="pill ok">All lessons</span></div><p class="src">Every lesson is free for now.</p></div>':'<div class="card stack"><h3>Plan</h3><div class="row"><b style="flex:1">'+(S.plan?PLANS[S.plan].name:'Free preview')+'</b>'+(S.plan==='full'?'<span class="pill ok">All lessons</span>':'<button class="btn btn-primary btn-sm" data-act="buy" data-plan="'+(S.plan?'full':'')+'">Upgrade</button>')+'</div><h3 style="margin-top:6px">Receipts</h3>'+rec+'</div>'+
   (SHOW_ACADEMY?'<div class="card stack acad"><h3>Standard Amazigh Academy</h3><div class="row"><b style="flex:1">'+(S.acad?ACAD_PLANS[S.acad.cycle].name+(S.acad.renews?' · renews '+fmtDate(S.acad.renews):' · active'):'Not subscribed')+'</b>'+(S.acad?'<button class="btn btn-sm" data-act="acadcancel">Cancel subscription</button>':'<button class="btn btn-primary btn-sm" data-act="buy" data-plan="acad_year">Subscribe</button>')+'</div><p class="src">Billed by Stripe or PayPal as a recurring subscription in production. Cancelling keeps access to the end of the paid period.</p></div>':''))+
   '<div class="card stack"><h3>Preferences</h3><div class="row"><span style="flex:1">Default script</span>'+scriptSeg()+'</div></div>'+
   '<div class="card stack"><h3>Session</h3><div class="row"><button class="btn" data-act="logout">Sign out</button>'+(S.user.real?'':'<button class="btn" data-act="reset">Reset demo data</button>')+'</div></div>'+
   (S.user.real?'<div class="card stack"><h3>Your data</h3><p class="src">Download everything we store about you, or delete your account and your learning data. See the <a href="/privacy/">Privacy policy</a>, <a href="/terms/">Terms</a> and <a href="/refunds/">Refund policy</a>.</p><div class="row"><button class="btn" data-act="export">Download my data</button><button class="btn danger" data-act="delacct">Delete my account</button></div></div>':'');
}

/* ---------- academy tools ---------- */
var KB=[['ⴰ','a'],['ⴱ','b'],['ⴳ','g'],['ⴳⵯ','gʷ'],['ⴷ','d'],['ⴹ','ḍ'],['ⴻ','e'],['ⴼ','f'],['ⴽ','k'],['ⴽⵯ','kʷ'],['ⵀ','h'],['ⵃ','ḥ'],['ⵄ','ɛ'],['ⵅ','x'],['ⵇ','q'],['ⵉ','i'],['ⵊ','j'],['ⵍ','l'],['ⵎ','m'],['ⵏ','n'],['ⵓ','u'],['ⵔ','r'],['ⵕ','ṛ'],['ⵖ','ɣ'],['ⵙ','s'],['ⵚ','ṣ'],['ⵛ','c'],['ⵜ','t'],['ⵟ','ṭ'],['ⵡ','w'],['ⵢ','y'],['ⵣ','z'],['ⵥ','ẓ']];
function kbHTML(target){return '<div class="kbwrap"><div class="kb" role="group" aria-label="Tifinagh keyboard">'+KB.map(function(k){return '<button type="button" data-act="kb" data-t="'+target+'" data-ch="'+k[0]+'" aria-label="'+k[1]+'"><span class="tif" lang="zgh">'+k[0]+'</span><small>'+esc(k[1])+'</small></button>';}).join('')+
  '<button type="button" class="wide" data-act="kbsp" data-t="'+target+'">Space</button><button type="button" class="wide" data-act="kbdel" data-t="'+target+'">Delete</button></div></div>';}
function acadLock(what){return '<div class="lock"><span style="flex:1;min-width:200px"><b>Part of the Academy subscription.</b> '+what+'</span><button class="btn btn-primary btn-sm" data-act="buy" data-plan="acad_year">See Academy plans</button></div>';}
function lGrammar(){
  var chips='<div class="chips">'+GRAMMAR.map(function(g){return '<button class="chip" data-act="gopen" data-v="'+g.id+'" aria-pressed="'+(S.gopen===g.id)+'">'+g.ch+'. '+esc(g.title)+'</button>';}).join('')+'</div>';
  var cards=GRAMMAR.map(function(g){var open=g.free||(!!S.acad&&!!g.rules),body='';
    if(open){ACAD=true;
      var tbl='';if(g.table){if(g.id==='g1'){tbl='<div class="alpha">'+g.table.reduce(function(a,r){return a.concat(r);},[]).filter(Boolean).map(function(c){var p=c.split(' ');return '<div><span class="tif" lang="zgh">'+p[0]+'</span>'+esc(p[1])+'</div>';}).join('')+'</div>';}
        else{tbl='<div class="tablewrap"><table><thead><tr>'+g.table[0].map(function(h){return '<th>'+esc(h)+'</th>';}).join('')+'</tr></thead><tbody>'+g.table.slice(1).map(function(r){return '<tr>'+r.map(function(c,i){return i===0?'<td>'+esc(c)+'</td>':'<td class="wrap">'+(/[a-zɣɛḍṛṣṭẓḥ]/.test(c)?ts(c):esc(c))+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table></div>';}}
      ACAD=false;
      body='<p>'+esc(g.sum)+'</p><ul class="ruleslist">'+g.rules.map(function(r){return '<li>'+esc(r)+'</li>';}).join('')+'</ul>'+tbl;
    }else if(S.acad)body='<p>'+esc(g.sum)+'</p><p class="muted">Loading the chapter…</p>';
    else body='<p>'+esc(g.sum)+'</p>'+acadLock('The full chapter with its rules and tables opens with a plan.');
    var ls='<div class="row">'+g.lessons.map(function(id){var L=BY[id];return '<button class="btn btn-sm" data-act="lesson" data-id="'+id+'">'+esc(trackOf(L.track).short)+' · '+L.n+'. '+esc(L.title)+'</button>';}).join('')+'</div>';
    return '<div class="card stack acad" id="gr-'+g.id+'"><div class="row"><span class="eyebrow" style="flex:1">Chapter '+g.ch+' · grammar pp. '+esc(g.pages)+'</span>'+(open?(g.free||FREE_MODE?'<span class="pill free">Free</span>':''):(S.acad?'':'<span class="pill">Locked</span>'))+'</div><h2>'+esc(g.title)+'</h2>'+body+'<span class="src">Practise it in:</span>'+ls+'</div>';}).join('');
  return '<div class="ph"><div class="t"><h1>Grammar library</h1></div></div>'+
   '<p class="muted">One card per chapter of IRCAM’s <i>La nouvelle grammaire de l’amazighe</i> (2008). The summaries and tables are written for this course; page numbers point to the book for the full treatment.</p>'+chips+cards;
}
var PERS=[['I','','ɣ'],['you (sg.)','t','d'],['he','i',''],['she','t',''],['we','n',''],['you (m. pl.)','t','m'],['you (f. pl.)','t','mt'],['they (m.)','','n'],['they (f.)','','nt']];
function vform(stem,pi){var st=Array.isArray(stem)?(pi<=1?stem[0]:stem[1]):stem,pre=PERS[pi][1],suf=PERS[pi][2];
  if(pre==='i'&&/^[aiu]/.test(st))pre='y';
  if(pre==='t'&&st.indexOf('tt')===0)pre='te';
  return (pre+st+suf).replace(/^(.)\1\1/,'$1e$1$1');}
function lVerbs(){
  var V=VERBS.filter(function(x){return x.v===S.vlab;})[0]||VERBS[0];if(!V.free&&!(S.acad&&V.aor))V=VERBS[0];
  var chips='<div class="chips">'+VERBS.map(function(x){var lk=!x.free&&!(S.acad&&x.aor);return '<button class="chip" data-act="vpick" data-v="'+x.v+'" aria-pressed="'+(x.v===V.v)+'">'+esc(x.v)+' · '+esc(x.en)+(lk?' 🔒':'')+'</button>';}).join('')+'</div>';
  ACAD=true;
  var rows=PERS.map(function(p,i){return '<tr><td><b>'+p[0]+'</b></td><td class="wrap">'+ts('ad '+vform(V.aor,i))+'</td><td class="wrap">'+ts(vform(V.acc,i))+'</td><td class="wrap">'+ts('ur '+vform(V.neg,i))+'</td><td class="wrap">'+ts('ar '+vform(V.ina,i))+'</td></tr>';}).join('');
  var vow=/[aiu]$/.test(V.aor),acc3=Array.isArray(V.acc)?V.acc[1]:V.acc,ina=V.ina;
  var imp=[['one person',V.aor],['men',V.aor+(vow?'t':'at')+' / '+V.aor+'m'],['women',V.aor+(vow?'mt':'amt')+' / '+V.aor+'mt'],['keep doing (one person)',ina]];
  var part=(/^[aiu]/.test(acc3)?'y':'i')+acc3+'n';
  var extra='<div class="grid2"><div class="card stack"><h3>Imperative</h3><div class="tablewrap"><table><tbody>'+imp.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td class="wrap">'+r[1].split(' / ').map(function(x){return ts(x);}).join(' · ')+'</td></tr>';}).join('')+'</tbody></table></div></div>'+
    '<div class="card stack"><h3>Participle (accompli)</h3><div class="tablewrap"><table><tbody><tr><td>singular</td><td>'+ts(part)+'</td></tr><tr><td>plural</td><td>'+ts(acc3+'nin')+'</td></tr><tr><td>“who …?”</td><td>'+ts('wi '+part)+'</td></tr></tbody></table></div>'+
    (V.der?'<h3>Derived forms</h3><div class="tablewrap"><table><tbody>'+V.der.map(function(d){return '<tr><td>'+ts(d[0])+'</td><td class="wrap">'+esc(d[1])+'</td></tr>';}).join('')+'</tbody></table></div>':'')+'</div></div>';
  var head='<div class="card stack acad"><div class="vhead"><span class="tif" lang="zgh">'+esc(toTif(V.v))+'</span><div><h2>'+esc(V.v)+'</h2><span class="muted">'+esc(V.en)+' · aorist '+esc(V.aor)+' · accompli '+esc(Array.isArray(V.acc)?V.acc.join(' / '):V.acc)+' · inaccompli '+esc(V.ina)+'</span></div></div>'+
    '<div class="tablewrap"><table><thead><tr><th>Person</th><th>Future · ad + aorist</th><th>Accompli</th><th>Negative · ur + neg. accompli</th><th>Habit · ar + inaccompli</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
    '<p class="src">Generated from the verb’s four stems and the person endings (grammar pp. 85–96; this verb: pp. '+esc(V.ref)+'). The spelling adds e where t- meets a stem in tt- (tettini) or three identical letters would meet (nenna). Regional forms may differ.</p></div>';
  ACAD=false;
  return '<div class="ph"><div class="t"><h1>Verb lab</h1></div></div>'+
   '<p class="muted">Pick a verb to see it in every person and stem. ini and ffɣ are free; the others open with the Academy.</p>'+chips+head+extra;
}
function lKeyboard(){
  return '<div class="ph"><div class="t"><h1>Tifinagh keyboard</h1></div></div>'+
   '<div class="card stack"><label for="kbout">Write in Tifinagh</label><textarea class="field tifout" id="kbout" placeholder="ⵜⴰⵎⴰⵣⵉⵖⵜ" spellcheck="false" inputmode="none" autocomplete="off" autocapitalize="off"></textarea>'+kbHTML('kbout')+'<div class="row"><button class="btn btn-primary" data-act="kbcopy">Copy text</button><button class="btn" data-act="kbclear">Clear</button><button class="btn" data-act="kbsys">Phone keyboard</button></div></div>'+
   '<div class="card stack"><label for="kblat">Or type IRCAM Latin and read it in Tifinagh</label><input class="field" id="kblat" placeholder="tamaziɣt" autocomplete="off" spellcheck="false"><div class="tifout" id="kbconv" aria-live="polite"></div><p class="src">Use ɣ, ɛ, ḥ, ṛ, ṣ, ṭ, ḍ, ẓ and ʷ from the keyboard above if your device lacks them; c gives ⵛ and x gives ⵅ.</p></div>';
}

/* ---------- content manager area (internal role id: 'teacher') ---------- */
var TNAV=[['overview','Overview','grid'],['lessons','Lessons','book'],['editor','Lesson editor','letters'],['students','Learners','user'],['sales','Sales','award'],['settings','Course settings','settings']];
var SAMPLE_LEARNERS=[['Emma Clarke','UK','Complete','beg',62,'Today',9],['Lukas Weber','Germany','Tourist Express','tourist',100,'Yesterday',4],['Sofia Ricci','Italy','Complete','int',35,'Today',21],['Noah Martin','France','Free preview','tourist',30,'3 days ago',0],['Hannah Lee','USA','Tourist Express','tourist',70,'Today',6],['Daan de Vries','Netherlands','Complete','tourist',100,'2 days ago',2],['Olivia Brown','Canada','Free preview','beg',15,'1 week ago',0],['Mateo García','Spain','Complete','adv',12,'Today',33],['Yasmine Amrani','Belgium','Academy yearly','sa2',48,'Today',14],['Pierre Laurent','France','Academy monthly','sa1',83,'Yesterday',5],['Aïcha Benali','Canada','Complete + Academy','sa3',22,'Today',27]];
var SAMPLE_SALES=[['21 Oct 2026','Yasmine Amrani','Academy yearly',99,'Stripe · card'],['20 Oct 2026','Pierre Laurent','Academy monthly',12,'PayPal'],['20 Oct 2026','Emma Clarke','Complete course',29,'Stripe · card'],['19 Oct 2026','Hannah Lee','Tourist Express',19,'PayPal'],['18 Oct 2026','Mateo García','Complete course',29,'Stripe · card'],['16 Oct 2026','Lukas Weber','Tourist Express',19,'Stripe · Apple Pay'],['15 Oct 2026','Daan de Vries','Complete course',29,'PayPal'],['12 Oct 2026','Sofia Ricci','Complete course',29,'Stripe · card']];
var SIGNUPS=[['Sep 1',12],['Sep 8',18],['Sep 15',15],['Sep 22',24],['Sep 29',31],['Oct 6',28],['Oct 13',39],['Oct 20',47]];
function vTeacher(){
  var pending=LESSONS.filter(function(L){return statusOf(L)==='review';}).length;
  var items=TNAV.map(function(x){return x[0]==='lessons'&&pending?[x[0],x[1],x[2],pending]:x;});
  var p=S.tpage,body=p==='overview'?tOverview():p==='lessons'?tLessons():p==='editor'?tEditor():p==='students'?tStudents():p==='sales'?tSales():tSettings();
  return '<div class="shell">'+sidebar(items,p,'tnav','Content manager')+'<main class="main">'+body+'</main></div>';
}
function chartSVG(){
  var W=560,H=210,l=40,r=16,t=30,b=34,max=50,bw=(W-l-r)/SIGNUPS.length;
  var y=function(v){return t+(H-t-b)*(1-v/max);};
  var grid='';[0,25,50].forEach(function(v){grid+='<line x1="'+l+'" x2="'+(W-r)+'" y1="'+y(v)+'" y2="'+y(v)+'" style="stroke:var(--line)"/><text x="'+(l-8)+'" y="'+(y(v)+4)+'" text-anchor="end" font-size="11" style="fill:var(--muted)">'+v+'</text>';});
  var bars=SIGNUPS.map(function(s,i){var x=l+i*bw+bw*0.18,w=bw*0.64,last=i===SIGNUPS.length-1;
    return '<rect x="'+x+'" y="'+y(s[1])+'" width="'+w+'" height="'+(y(0)-y(s[1]))+'" rx="4" style="fill:var(--accent);opacity:'+(last?1:0.45)+'"/>'+
      '<text x="'+(x+w/2)+'" y="'+(y(s[1])-6)+'" text-anchor="middle" font-size="11" font-weight="'+(last?700:400)+'" style="fill:var(--ink)">'+s[1]+'</text>'+
      '<text x="'+(x+w/2)+'" y="'+(H-12)+'" text-anchor="middle" font-size="11" style="fill:var(--muted)">'+s[0]+'</text>';}).join('');
  return '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Weekly sign-ups, sample data">'+grid+bars+'</svg>';
}
function tOverview(){
  var ti=totalItems(),ai=0;LESSONS.forEach(function(L){ai+=audioCount(L);});
  var appr=LESSONS.filter(function(L){return statusOf(L)==='approved';}).length,rev=LESSONS.filter(function(L){return statusOf(L)==='review';}).length;
  var todo=LESSONS.filter(function(L){return statusOf(L)!=='approved';}).slice(0,5).map(function(L){var a=audioCount(L);
    return '<div class="lrow"><div class="t"><b>'+esc(L.title)+'</b><span class="muted">'+esc(trackOf(L.track).name)+' · '+a+'/'+nv(L)+' recordings</span></div>'+pillStatus(statusOf(L))+'<button class="btn btn-sm" data-act="edit" data-id="'+L.id+'">Open</button></div>';}).join('');
  return '<div class="ph"><div class="t"><h1>Overview</h1></div></div>'+
   '<div class="card stack"><div class="row"><h3 style="flex:1">Course content</h3><span class="src">Live from this prototype</span></div>'+
   '<div class="grid3"><div class="stack"><div class="row"><b class="num" style="font-size:1.5rem">'+ai+' / '+ti+'</b><span class="muted">phrases recorded</span></div><div class="bar-track"><div class="bar-fill" style="width:'+Math.round(ai/ti*100)+'%"></div></div></div>'+
   '<div class="stack"><div class="row"><b class="num" style="font-size:1.5rem">'+appr+' / '+LESSONS.length+'</b><span class="muted">lessons approved by a native speaker</span></div><div class="bar-track"><div class="bar-fill good" style="width:'+Math.round(appr/LESSONS.length*100)+'%"></div></div></div>'+
   '<div class="stack"><div class="row"><b class="num" style="font-size:1.5rem">'+rev+'</b><span class="muted">lessons waiting for review</span></div></div></div></div>'+
   '<div class="row"><h3 style="flex:1">Learners and sales</h3><span class="sample">Sample data</span></div>'+
   '<div class="stats"><div class="stat"><b>214</b><span>learners signed up</span></div><div class="stat"><b>61</b><span>paying learners</span></div><div class="stat"><b>$1,537</b><span>revenue, last 30 days</span></div><div class="stat"><b>23</b><span>Academy subscribers</span></div><div class="stat"><b>$231</b><span>Academy recurring / month</span></div></div>'+
   '<div class="grid2"><div class="card stack chart"><div class="row"><h3 style="flex:1">Sign-ups per week</h3><span class="sample">Sample</span></div>'+chartSVG()+'<p class="src">In production these numbers come from the database and Stripe / PayPal.</p></div>'+
   '<div class="card"><h3 style="margin-bottom:4px">Next to finish</h3>'+(todo||'<p class="muted">Every lesson is approved.</p>')+'</div></div>';
}
function pillStatus(s){return s==='approved'?'<span class="pill ok">Approved</span>':s==='review'?'<span class="pill warn">In review</span>':'<span class="pill">Draft</span>';}
function tLessons(){
  var tf=S.ttrack;
  var segs='<div class="seg" role="tablist" aria-label="Filter by track"><button data-act="ttrack" data-v="all" aria-pressed="'+(tf==='all')+'">All</button>'+TRACKS.map(function(x){return '<button data-act="ttrack" data-v="'+x.id+'" aria-pressed="'+(tf===x.id)+'">'+esc(x.name)+'</button>';}).join('')+'</div>';
  var rows=LESSONS.filter(function(L){return tf==='all'||L.track===tf;}).map(function(L){var a=audioCount(L),s=statusOf(L);
    return '<tr><td class="num">'+L.n+'</td><td>'+esc(trackOf(L.track).name)+'</td><td class="wrap"><b>'+esc(L.title)+'</b>'+(S.edits[L.id]?' <span class="pill gold">Edited</span>':'')+'</td><td class="num">'+esc(L.pages)+'</td><td class="num">'+nv(L)+'</td><td class="num">'+(a?'<b>'+a+'</b>':'0')+' / '+nv(L)+'</td>'+
     '<td><select class="field" data-act="setstatus" data-id="'+L.id+'" aria-label="Status of '+esc(L.title)+'" style="padding:6px 8px"><option value="draft"'+(s==='draft'?' selected':'')+'>Draft</option><option value="review"'+(s==='review'?' selected':'')+'>In review</option><option value="approved"'+(s==='approved'?' selected':'')+'>Approved</option></select></td>'+
     '<td>'+(isFree(L)?'<span class="pill free">Free</span>':'<span class="src">Paid</span>')+'</td><td><button class="btn btn-sm" data-act="edit" data-id="'+L.id+'">Edit</button></td></tr>';}).join('');
  return '<div class="ph"><div class="t"><h1>Lessons</h1></div></div>'+segs+
   '<div class="tablewrap"><table><thead><tr><th>#</th><th>Track</th><th>Lesson</th><th>Book pp.</th><th>Phrases</th><th>Recorded</th><th>Status</th><th>Access</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
   '<p class="src">Status is the native-speaker review workflow: Draft → In review → Approved. Only approved lessons would be published in production.</p>';
}
var draft=null;
function tEditor(){
  var L=BY[S.editId]||LESSONS[0];
  if(L.loaded===false){ensureLesson(L.id).then(function(){render();}).catch(function(){});return '<p class="muted">Loading the lesson…</p>';}
  if(!draft||draft.id!==L.id)draft={id:L.id,title:L.title,can:L.can,pattern:L.pattern,culture:L.culture,mission:L.mission,vocab:L.vocab.map(function(v){return v.slice();}),pid:L.pid.slice()};
  var opts=TRACKS.map(function(t){return '<optgroup label="'+esc(t.name)+'">'+trackLessons(t.id).map(function(x){return '<option value="'+x.id+'"'+(x.id===L.id?' selected':'')+'>'+x.n+'. '+esc(x.title)+'</option>';}).join('')+'</optgroup>';}).join('');
  var vrows=draft.vocab.map(function(v,i){var k=L.id+':'+draft.pid[i],has=!!S.audioNames[k];
    return '<tr><td class="num">'+(i+1)+'</td><td><input class="field" data-vi="'+i+'" data-vf="0" value="'+esc(v[0])+'" aria-label="Tashelhit, phrase '+(i+1)+'" style="min-width:180px"></td><td><input class="field" data-vi="'+i+'" data-vf="1" value="'+esc(v[1])+'" aria-label="Meaning, phrase '+(i+1)+'" style="min-width:180px"></td>'+
     '<td><div class="row audcell">'+(has?playBtn(k)+'<span class="src" style="max-width:120px;overflow:hidden;text-overflow:ellipsis">'+esc(S.audioNames[k])+(AUD[k]?'':' (reload: re-upload)')+'</span>':'<span class="pill warn">No audio</span>')+
     '<button class="btn btn-sm rec'+(REC&&REC.k===k?' on':'')+'" data-act="rec" data-k="'+k+'" aria-label="'+(REC&&REC.k===k?'Stop recording':'Record')+' phrase '+(i+1)+'">'+(REC&&REC.k===k?'■ Stop':'● Record')+'</button>'+
     '<label class="btn btn-sm" style="margin:0">'+(has?'Replace file':'Upload')+'<input type="file" accept="audio/*" data-up="'+k+'" hidden></label></div></td>'+
     '<td><div class="row" style="flex-wrap:nowrap"><button class="btn btn-sm" data-act="vmove" data-i="'+i+'" data-d="-1" aria-label="Move phrase '+(i+1)+' up"'+(i===0?' disabled':'')+'>↑</button><button class="btn btn-sm" data-act="vmove" data-i="'+i+'" data-d="1" aria-label="Move phrase '+(i+1)+' down"'+(i===draft.vocab.length-1?' disabled':'')+'>↓</button><button class="btn btn-sm" data-act="vdel" data-i="'+i+'" aria-label="Remove phrase '+(i+1)+'">Remove</button></div></td></tr>';}).join('');
  return '<div class="ph"><div class="t"><span class="eyebrow">Lesson editor</span><h1 style="font-size:clamp(1.7rem,4vw,2.4rem);margin-top:4px">'+esc(L.title)+'</h1><span class="src">'+esc(trackOf(L.track).name)+' · lesson '+L.n+' · book pp. '+esc(L.pages)+'</span></div>'+
   '<div class="row"><select class="field" data-act="pickedit" aria-label="Choose a lesson">'+opts+'</select>'+pillStatus(statusOf(L))+'</div></div>'+
   '<div class="card stack"><h3>Lesson text</h3><div class="formgrid"><div><label for="ed-title">Title</label><input class="field" id="ed-title" value="'+esc(draft.title)+'"></div><div><label for="ed-can">Goal (“By the end you can …”)</label><input class="field" id="ed-can" value="'+esc(draft.can)+'"></div></div>'+
   '<div><label for="ed-pattern">Pattern</label><textarea class="field" id="ed-pattern">'+esc(draft.pattern)+'</textarea></div><div class="formgrid"><div><label for="ed-culture">Culture note</label><textarea class="field" id="ed-culture">'+esc(draft.culture)+'</textarea></div><div><label for="ed-mission">Mission</label><textarea class="field" id="ed-mission">'+esc(draft.mission)+'</textarea></div></div></div>'+
   '<div class="card stack"><div class="row"><h3 style="flex:1">Phrases and recordings</h3><span class="src num">'+audioCount(L)+' / '+draft.vocab.length+' recorded</span></div>'+
   '<p class="src">Press <b>Record</b>, say the phrase, press <b>Stop</b>, then play it back. A recording is saved to the server when you are signed in as content manager and online; otherwise it stays in this browser tab only. You can also upload an MP3, M4A or WAV file.</p>'+
   '<div class="row"><span class="src">'+(SERVER_AUDIO?'Server storage: connected. Recordings are saved with your content manager sign-in.':'Server storage: not connected (demo mode)')+'</span></div>'+
   '<div class="tablewrap"><table><thead><tr><th>#</th><th>Tashelhit (book transcription)</th><th>Meaning</th><th>Recording</th><th></th></tr></thead><tbody>'+vrows+'</tbody></table></div>'+
   '<div><button class="btn btn-sm" data-act="vadd">Add phrase</button></div></div>'+
   '<div class="row"><button class="btn btn-primary btn-lg" data-act="esave">Save lesson</button><button class="btn btn-lg" data-act="epreview">Preview as learner</button><select class="field" data-act="setstatus" data-id="'+L.id+'" aria-label="Review status"><option value="draft"'+(statusOf(L)==='draft'?' selected':'')+'>Draft</option><option value="review"'+(statusOf(L)==='review'?' selected':'')+'>In review</option><option value="approved"'+(statusOf(L)==='approved'?' selected':'')+'>Approved</option></select>'+(S.edits[L.id]?'<button class="btn" data-act="erevert">Revert to the book version</button>':'')+'</div>';
}
function collectDraft(){if(!draft||!$('#ed-title'))return;
  draft.title=$('#ed-title').value;draft.can=$('#ed-can').value;draft.pattern=$('#ed-pattern').value;draft.culture=$('#ed-culture').value;draft.mission=$('#ed-mission').value;
  $$('[data-vi]').forEach(function(inp){var i=+inp.getAttribute('data-vi'),f=+inp.getAttribute('data-vf');if(draft.vocab[i])draft.vocab[i][f]=inp.value;});}
function tStudents(){
  var rows=SAMPLE_LEARNERS.map(function(s){return '<tr><td><div class="row" style="flex-wrap:nowrap"><span class="avatar" style="width:30px;height:30px;font-size:.85rem">'+esc(s[0].charAt(0))+'</span><b>'+esc(s[0])+'</b></div></td><td>'+esc(s[1])+'</td><td>'+esc(s[2])+'</td><td>'+esc(trackOf(s[3]).name)+'</td><td><div class="row" style="flex-wrap:nowrap"><div class="bar-track" style="width:90px"><div class="bar-fill" style="width:'+s[4]+'%"></div></div><span class="num src">'+s[4]+'%</span></div></td><td class="num">'+s[6]+'</td><td>'+esc(s[5])+'</td></tr>';}).join('');
  var me=S.user?'<tr><td><div class="row" style="flex-wrap:nowrap"><span class="avatar" style="width:30px;height:30px;font-size:.85rem">'+initials(S.user.name)+'</span><b>'+esc(S.user.name)+'</b> <span class="pill done">You</span></div></td><td>—</td><td>'+esc(planLabel())+'</td><td>'+esc(trackOf(S.track).name)+'</td><td><span class="num src">'+doneAll()+' lessons</span></td><td class="num">'+S.streak.n+'</td><td>Today</td></tr>':'';
  return '<div class="ph"><div class="t"><h1>Learners</h1></div><span class="sample">Sample data, except your own row</span></div>'+
   '<div class="tablewrap"><table><thead><tr><th>Learner</th><th>Country</th><th>Plan</th><th>Current track</th><th>Progress</th><th>Streak</th><th>Last active</th></tr></thead><tbody>'+me+rows+'</tbody></table></div>'+
   '<p class="src">In production: filter by plan or track, export to CSV, and email learners who stopped for a week.</p>';
}
function tSales(){
  var mine=S.receipts.map(function(r){return '<tr><td>'+fmtDate(r.at)+'</td><td>'+esc(S.user.name)+' <span class="pill done">Test</span></td><td>'+esc(r.plan)+'</td><td class="num">$'+r.amount+'</td><td>'+esc(r.method)+'</td><td><span class="pill ok">Paid</span></td></tr>';}).join('');
  var rows=SAMPLE_SALES.map(function(s){return '<tr><td>'+s[0]+'</td><td>'+esc(s[1])+'</td><td>'+esc(s[2])+'</td><td class="num">$'+s[3]+'</td><td>'+esc(s[4])+'</td><td><span class="pill ok">Paid</span></td></tr>';}).join('');
  return '<div class="ph"><div class="t"><h1>Sales</h1></div><span class="sample">Sample data, except your test purchases</span></div>'+
   '<div class="stats"><div class="stat"><b>$1,537</b><span>last 30 days</span></div><div class="stat"><b>$25.20</b><span>average order</span></div><div class="stat"><b>64%</b><span>choose the complete course</span></div><div class="stat"><b>1</b><span>refund</span></div></div>'+
   '<div class="tablewrap"><table><thead><tr><th>Date</th><th>Customer</th><th>Plan</th><th>Amount</th><th>Payment</th><th>Status</th></tr></thead><tbody>'+mine+rows+'</tbody></table></div>'+
   '<p class="src">In production each Stripe or PayPal payment sends a signed webhook; the server records the order and unlocks the learner’s plan.</p>';
}
function tSettings(){
  var rows=TRACKS.map(function(t){return '<div class="stack"><span class="eyebrow">'+esc(t.name)+'</span>'+trackLessons(t.id).map(function(L){return '<label style="display:flex;gap:10px;align-items:center;font-weight:500;margin:0"><input type="checkbox" data-act="togglefree" data-id="'+L.id+'"'+(isFree(L)?' checked':'')+'> '+L.n+'. '+esc(L.title)+'</label>';}).join('')+'</div>';}).join('');
  return '<div class="ph"><div class="t"><h1>Course settings</h1></div></div>'+
   '<div class="card stack"><h3>Plans and prices</h3><div class="tablewrap"><table><thead><tr><th>Plan</th><th>Price</th><th>Unlocks</th></tr></thead><tbody><tr><td>Tourist Express</td><td class="num">$19</td><td>Tourist Express (10 lessons)</td></tr><tr><td>Complete course</td><td class="num">$29 launch · $49</td><td>All '+commCount()+' spoken lessons</td></tr><tr><td>Academy monthly</td><td class="num">$12 / month</td><td>'+acadCount()+' academic lessons, grammar library, verb lab</td></tr><tr><td>Academy yearly</td><td class="num">$99 / year</td><td>Same as monthly, plus level certificates</td></tr></tbody></table></div><p class="src">One-time plans use Stripe Checkout in payment mode; Academy plans use subscription mode (Stripe Billing or PayPal Subscriptions) with renewal and cancellation webhooks.</p></div>'+
   '<div class="card stack"><h3>Payment providers</h3><div class="row"><b style="flex:1">Stripe</b><span class="pill">Not connected in prototype</span></div><div class="row"><b style="flex:1">PayPal</b><span class="pill">Not connected in prototype</span></div></div>'+
   '<div class="card stack"><div class="row"><h3 style="flex:1">Free lessons</h3><span class="src">'+freeIds().length+' selected · changes apply to the learner view right away</span></div><div class="grid3">'+rows+'</div></div>';
}

/* ---------- lesson engine ---------- */
var STEPS=['scene','phrases','pattern','practice','say','culture','mission'];
var STEPNAME={scene:'Scene',phrases:'Key phrases',pattern:'Pattern',practice:'Practice',say:'Say it',culture:'Culture note',mission:'Mission'};
var STEPNAME_AR={scene:'المشهد',phrases:'الكلمات',pattern:'القاعدة',practice:'تمرين',say:'انطقها',culture:'ملاحظة',mission:'مهمة اليوم'};
var P=null;
function single(s){return s.indexOf(' ')<0&&s.indexOf('.')<0&&s.length<=12;}
function mcFwd(L,i,pool){var w=function(x){return L.vocab[x];};var oth=shuffle(pool.filter(function(x){return x!==i;})).slice(0,3);
  var opts=shuffle([i].concat(oth)).map(function(x){return {html:L.letters?esc(snd(w(x))):esc(w(x)[1]),ok:x===i};});
  return {type:'mc',q:L.letters?tx('Which sound is ','ما صوت ')+'<span class="big-glyph">'+w(i)[1]+'</span>'+tx('?','؟'):tx('What does <b>'+ts(w(i)[0])+'</b> mean?','ما معنى <b>'+ts(w(i)[0])+'</b>؟'),opts:opts};}
function mcRev(L,i,pool){var w=function(x){return L.vocab[x];};var oth=shuffle(pool.filter(function(x){return x!==i;})).slice(0,3);
  var opts=shuffle([i].concat(oth)).map(function(x){return {html:L.letters?'<span class="big-glyph">'+w(x)[1]+'</span>':ts(w(x)[0]),ok:x===i};});
  return {type:'mc',q:L.letters?tx('Which letter makes the sound “'+esc(snd(w(i)))+'”?','أي حرف ينطق «'+esc(snd(w(i)))+'»؟'):tx('Which one means “'+esc(w(i)[1])+'”?','أيّها يعني «'+esc(w(i)[1])+'»؟'),opts:opts};}
function listenEx(L,i,pool){var oth=shuffle(pool.filter(function(x){return x!==i;})).slice(0,3);
  return {type:'mc',play:cardKey(L,i),q:tx('Listen. What does it mean?','استمع. ما معناها؟'),opts:shuffle([i].concat(oth)).map(function(x){return {html:esc(L.vocab[x][1]),ok:x===i};})};}
function drillEx(d){var f=function(x){return d.tif?'<span class="tif" lang="zgh" style="font-size:1.5rem">'+esc(x)+'</span>':(d.raw?esc(x):ts(x));};
  var q=esc(d.q).replace(/\{\{(.+?)\}\}/g,function(m,w){return '<b>'+ts(w)+'</b>';});
  return {type:'mc',q:q,opts:shuffle([d.a].concat(d.o)).map(function(x){return {html:f(x),ok:x===d.a};})};}
function buildEx(L){
  var idx=L.vocab.map(function(v,i){return i;}),ex=[],o=shuffle(idx);
  function at(i){return o[i%o.length];}
  ex.push(mcFwd(L,at(0),idx));ex.push(mcRev(L,at(1),idx));
  var m=o.slice(0,Math.min(4,o.length));ex.push({type:'match',ids:m,right:shuffle(m)});
  ex.push(mcFwd(L,at(2),idx));
  if(L.letters){var sp=L.spell||{w:'aman',m:'water',ans:['ⴰ','ⵎ','ⴰ','ⵏ'],extra:['ⵙ','ⵍ']},tk=sp.ans;ex.push({type:'tiles',q:tx('Spell “'+sp.w+'” ('+sp.m+') in Tifinagh','اكتب «'+sp.w+'» ('+sp.m+') بتيفيناغ'),ans:tk,pool:shuffle(tk.concat(sp.extra)),raw:true});}
  else{var tokens=L.tiles[0].split(/\s+/),cand=[];L.vocab.forEach(function(v){v[0].split(/\s+/).forEach(function(x){if(x.length>1&&x.indexOf('.')<0&&tokens.indexOf(x)<0&&cand.indexOf(x)<0)cand.push(x);});});
    ex.push({type:'tiles',q:tx('Build: “'+esc(L.tiles[1])+'”','رتّب الجملة: «'+esc(L.tiles[1])+'»'),ans:tokens,pool:shuffle(tokens.concat(shuffle(cand).slice(0,2)))});}
  var ti=null;for(var k=0;k<o.length;k++){if(L.letters||single(L.vocab[o[k]][0])){ti=o[k];break;}}if(ti===null)ti=o[0];
  ex.push({type:'type',i:ti,q:L.letters?tx('Type the sound of ','اكتب نطق الحرف ')+'<span class="big-glyph">'+L.vocab[ti][1]+'</span>':tx('Type the Tashelhit for “'+esc(L.vocab[ti][1])+'”','اكتب بالأمازيغية «'+esc(L.vocab[ti][1])+'»')});
  ex.push(mcRev(L,at(3),idx));ex.push(mcFwd(L,at(4),idx));
  if(L.drill){var slots=[3,7,6];L.drill.slice(0,3).forEach(function(d,j){ex[slots[j]]=drillEx(d);});}
  /* Listening: only phrases that have a recording, so nobody is asked about a sound that does not exist. */
  var heard=shuffle(idx.filter(function(i){return AUD[cardKey(L,i)]&&!L.letters;}));
  if(heard.length){ex[1]=listenEx(L,heard[0],idx);if(heard.length>1&&!(L.drill&&L.drill.length>=2))ex[7]=listenEx(L,heard[1],idx);}
  return ex;
}
function startLesson(id,preview){
  var L=BY[id];
  if(!S.user){S.next='lesson:'+id;S.view='auth';render();return;}
  if(!preview&&!unlocked(L)){openCheckout(isAcad(L.track)?'acad_year':(L.track==='tourist'?'tourist':'full'));return;}
  if(L.loaded===false){ /* paid text is fetched on demand; the server checks the plan */
    toast('Loading the lesson…');
    ensureLesson(id).then(function(){startLesson(id,preview);}).catch(function(e){
      if(e&&e.status===401){S.next='lesson:'+id;S.view='auth';render();toast('Please sign in again.');}
      else if(e&&e.status===403){toast('This lesson is not in your plan.');openCheckout(isAcad(L.track)?'acad_year':(L.track==='tourist'?'tourist':'full'));}
      else toast('Could not load the lesson. Check your connection and try again.');});
    return;}
  ACAD=isAcad(L.track);AR=isAr(L.track);
  P={id:id,step:0,ex:buildEx(L),i:0,first:0,state:{},done:false,preview:!!preview};
  S.view='lesson';render();window.scrollTo(0,0);
}
/* A dialogue line plays the recording of the phrase it repeats (matched against the lesson's phrase list). No match: no button. */
function lineKey(L,text){var t=skel(String(text||'').replace(/[?!.,]/g,''));if(!t||!L.vocab)return '';for(var i=0;i<L.vocab.length;i++){if(skel(String(L.vocab[i][0]).replace(/[?!.,]/g,''))===t)return cardKey(L,i);}return '';}
function vLesson(){
  var L=BY[P.id];
  var head='<div class="lhead"><button class="btn btn-sm" data-act="close">'+(P.preview?'Back to editor':tx('Close','إغلاق'))+'</button><div class="dots" aria-label="Lesson progress">'+STEPS.map(function(s,i){return '<i class="'+(i<=P.step?'on':'')+'"></i>';}).join('')+'</div>'+scriptSeg()+'</div>';
  if(P.done)return head+'<div class="stage">'+vDone()+'</div>';
  var s=STEPS[P.step],body='',nav='';
  var eyebrow='<div>'+(P.preview?'<span class="pill gold" style="margin-bottom:6px">Manager preview</span><br>':'')+'<span class="eyebrow">'+esc(trackOf(L.track).name)+' · '+tx('Lesson ','الدرس ')+L.n+' · '+(AR?STEPNAME_AR[s]:(ACAD&&s==='culture'?'Usage note':STEPNAME[s]))+'</span><h2 style="margin-top:6px">'+esc(L.title)+'</h2><span class="src">'+srcName(L.track)+(AR?'':', pp. '+esc(L.pages))+'</span></div>';
  if(s==='scene')eyebrow=limg(L,'l-hero')+eyebrow;
  if(s==='scene'){
    body='<div class="card">'+L.scene.map(function(l){
      if(!l[0])return '<div class="line"><div class="lnote">'+esc(l[1])+'</div></div>';
      var txt=L.letters?'<span class="tif" lang="zgh" style="font-size:2rem">'+esc(l[1])+'</span>':ts(l[1]);
      return '<div class="line"><div class="wh">'+esc(l[0])+'</div><div style="flex:1;min-width:0"><div class="say">'+txt+'</div><div class="muted">'+esc(l[2])+'</div></div>'+playBtn(lineKey(L,l[1]))+'</div>';
    }).join('')+'</div>';
  }else if(s==='phrases'){
    body='<p class="muted">'+(AR?L.vocab.length+' عناصر · في نهاية الدرس ستستطيع أن '+esc(L.can):L.vocab.length+' items · By the end you can '+esc(lc(L.can)))+'</p>'+L.vocab.map(function(v,i){
      return '<div class="card" style="display:flex;gap:14px;align-items:center;padding:14px 18px"><div style="flex:1;min-width:0"><div class="say">'+(L.letters?'<span class="big-glyph">'+v[1]+'</span>':ts(v[0]))+'</div><div class="muted">'+esc(L.letters?tx('sound “'+v[0]+'”','النطق: '+snd(v)):v[1])+'</div>'+(AR&&v[2]?'<div class="mn">'+esc(v[2])+'</div>':'')+'</div>'+playBtn(cardKey(L,i))+'</div>';}).join('');
  }else if(s==='pattern'){body='<div class="card stack"><h3>'+tx('The pattern','القاعدة')+'</h3><p style="font-size:1.12rem">'+esc(L.pattern)+'</p></div>';
  }else if(s==='practice'){body=vEx();
  }else if(s==='say'){
    body='<p class="muted">'+tx('Listen, say each one aloud, then rate yourself. “Again” brings it back in today’s review.','استمع وانطق كل عنصر بصوت عالٍ، ثم قيّم نفسك. «أعد» تعيده إلى مراجعة اليوم.')+'</p>'+
      L.vocab.map(function(v,i){var k=cardKey(L,i),r=S.rate[k];
        return '<div class="card" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding:14px 18px"><div style="flex:1;min-width:140px"><div class="say" style="font-size:1.2rem">'+(L.letters?'<span class="big-glyph">'+v[1]+'</span>':ts(v[0]))+'</div></div>'+playBtn(k)+'<div class="rate"><button class="btn btn-sm" data-act="rate" data-id="'+k+'" data-v="again" aria-pressed="'+(r==='again')+'">'+tx('Again','أعد')+'</button><button class="btn btn-sm" data-act="rate" data-id="'+k+'" data-v="easy" aria-pressed="'+(r==='easy')+'">'+tx('Easy','سهل')+'</button></div></div>';}).join('');
  }else if(s==='culture'){body='<div class="card stack"><h3>'+(AR?'ملاحظة':(ACAD?'Usage note':'Culture note'))+'</h3><p style="font-size:1.12rem">'+esc(L.culture)+'</p></div>';
  }else{body='<div class="card stack"><h3>'+tx('Today’s mission','مهمة اليوم')+'</h3><p style="font-size:1.12rem">'+esc(L.mission)+'</p><label style="display:flex;gap:10px;align-items:center"><input type="checkbox" id="mis" data-act="mission" '+(P.state.mission?'checked':'')+'> '+tx('I will do this today','سأفعل هذا اليوم')+'</label></div>';}
  if(s!=='practice'){var last=P.step===STEPS.length-1;nav='<div class="nav"><button class="btn" data-act="back"'+(P.step?'':' disabled')+'>'+tx('Back','السابق')+'</button><button class="btn btn-primary btn-lg" data-act="next">'+(last?tx('Finish lesson','إنهاء الدرس'):tx('Next','التالي'))+'</button></div>';}
  return head+'<div class="stage">'+eyebrow+body+nav+'</div>';
}
function vEx(){
  var L=BY[P.id],e=P.ex[P.i],st=P.state,out='',fb='';
  if(e.type==='mc'){out=mcHTML(e,st);}
  else if(e.type==='match'){
    out='<div class="q">'+tx('Match each pair','طابق بين الأزواج')+'</div><div class="pair"><div class="col">'+e.ids.map(function(id,i){var m=st.matched&&st.matched.indexOf(id)>-1;
      return '<button class="opt'+(m?' ok':(st.selL===i?' sel':''))+'" data-act="ml" data-i="'+i+'"'+(m?' disabled':'')+'>'+(L.letters?'<span class="big-glyph">'+L.vocab[id][1]+'</span>':ts(L.vocab[id][0]))+'</button>';}).join('')+'</div><div class="col">'+e.right.map(function(id,i){var m=st.matched&&st.matched.indexOf(id)>-1;
      return '<button class="opt'+(m?' ok':'')+(st.wrongR===i?' no':'')+'" data-act="mr" data-i="'+i+'"'+(m?' disabled':'')+'>'+esc(L.letters?snd(L.vocab[id]):L.vocab[id][1])+'</button>';}).join('')+'</div></div>';
  }else if(e.type==='tiles'){var built=st.built||[];
    var tl=function(x){return e.raw?'<span class="tif" lang="zgh" style="font-size:1.4em">'+esc(x)+'</span>':ts(x);};
    out='<div class="q">'+e.q+'</div><div class="tiles" aria-label="Your answer">'+built.map(function(pi,i){return '<button class="tile" data-act="tr" data-i="'+i+'"'+(st.ok?' disabled':'')+'>'+tl(e.pool[pi])+'</button>';}).join('')+'</div>'+
      '<div class="tiles pool">'+e.pool.map(function(x,i){var used=built.indexOf(i)>-1;return '<button class="tile" data-act="ta" data-i="'+i+'"'+(used||st.ok?' disabled':'')+'>'+tl(x)+'</button>';}).join('')+'</div>'+
      (st.ok?'':'<div><button class="btn btn-primary" data-act="check"'+(built.length?'':' disabled')+'>'+tx('Check','تحقّق')+'</button></div>');
  }else{out='<div class="q">'+e.q+'</div><form id="typeform"><input class="field" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+tx('Type your answer','اكتب جوابك')+'"'+(st.ok?' disabled':'')+' value="'+esc(st.val||'')+'"><p class="src" style="margin-top:6px">'+(AR?'اكتب بالحروف اللاتينية (gh لـ ɣ، sh لـ c، 3 لـ ɛ، والنقاط اختيارية) أو اضغط مفاتيح تيفيناغ.':ACAD?'Type in IRCAM Latin (gh for ɣ, sh for c, 3 for ɛ; dots optional) or tap the Tifinagh keys.':'Type gh for ġ, sh for š, 3 for ε. Dots are optional.')+'</p>'+(ACAD&&!L.letters&&!st.ok?kbHTML('ans'):'')+(st.ok?'':'<div style="margin-top:10px"><button class="btn btn-primary" type="submit">'+tx('Check','تحقّق')+'</button></div>')+'</form>';}
  fb=fbHTML(st);
  var cont=st.ok?'<div class="nav"><span></span><button class="btn btn-primary btn-lg" data-act="exnext">'+(P.i===P.ex.length-1?tx('Continue','متابعة'):tx('Next exercise','التمرين التالي'))+'</button></div>':'';
  return '<div class="muted" style="font-weight:600">'+tx('Exercise '+(P.i+1)+' of '+P.ex.length,'تمرين '+(P.i+1)+' من '+P.ex.length)+'</div><div class="card stack">'+out+fb+'</div>'+cont;
}
function mcHTML(e,st){return '<div class="q">'+e.q+'</div>'+(e.play?'<div class="row"><span class="listen">'+playBtn(e.play)+'</span><span class="muted">'+tx('Tap to listen again','اضغط للاستماع مرة أخرى')+'</span></div>':'')+'<div class="opts">'+e.opts.map(function(o,i){var cls=st.chosen&&st.chosen.indexOf(i)>-1?(o.ok?' ok':' no'):'';
  return '<button class="opt'+cls+'" data-act="mc" data-i="'+i+'"'+(st.ok?' disabled':'')+'>'+o.html+'</button>';}).join('')+'</div>';}
function fbHTML(st){if(st.msg==='ok')return '<div class="fb ok">'+tx('Correct.','صحيح.')+'</div>';if(st.msg==='no')return '<div class="fb no">'+tx('Not quite. Try again.','ليس تماماً. حاول مرة أخرى.')+'</div>';if(st.msg&&st.msg.indexOf('reveal:')===0)return '<div class="fb no">'+st.msg.slice(7)+'</div>';return '';}
function exMiss(reveal){var st=P.state;st.missed=true;st.tries=(st.tries||0)+1;if(st.tries>=2&&reveal){st.ok=true;st.msg='reveal:'+reveal;}else st.msg='no';render();}
function exOk(){var st=P.state;st.ok=true;st.msg='ok';if(!st.missed)P.first++;render();}
function vDone(){var r=P.result,L=BY[P.id],ls=trackLessons(L.track),nx=ls[L.n];
  if(P.preview)return '<div class="card stack big"><h2>Preview finished</h2><p class="muted">Nothing was saved to the learner’s progress.</p><div><button class="btn btn-primary btn-lg" data-act="close">Back to editor</button></div></div>';
  return '<div class="card stack big"><div class="em tif" aria-hidden="true">ⵣ</div><h2>'+tx('Lesson complete','انتهى الدرس')+'</h2><p style="font-size:1.12rem">'+tx(r.score+'% correct on the first try · +'+r.xp+' points','نسبة الصواب من المحاولة الأولى '+r.score+'% · +'+r.xp+' نقطة')+'</p>'+
    '<p class="muted">'+tx(r.cards+' phrase'+(r.cards===1?'':'s')+' added to your phrase bank.','أُضيفت '+r.cards+' عناصر إلى بنك الكلمات.')+'</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">'+(nx?'<button class="btn btn-primary btn-lg" data-act="lesson" data-id="'+nx.id+'">'+tx('Next: ','التالي: ')+esc(nx.title)+'</button>':'<button class="btn btn-primary btn-lg" data-act="tocerts">Final test</button>')+'<button class="btn btn-lg" data-act="dash">Dashboard</button></div></div>';}
function finishLesson(){
  var L=BY[P.id],score=Math.round(P.first/P.ex.length*100),xp=P.first*10+20;
  if(P.preview){P.result={score:score,xp:0,cards:0};P.done=true;render();return;}
  S.xp+=xp;S.progress[P.id]={done:true,score:score,at:Date.now()};
  var added=0,now=Date.now();
  var have={};for(var ck in S.cards){var ci=itemOf(ck);if(ci.v)have[ci.v[0].toLowerCase()+'|'+ci.v[1].toLowerCase()]=1;}
  L.vocab.forEach(function(v,i){var k=cardKey(L,i);if(!S.cards[k]&&!have[v[0].toLowerCase()+'|'+v[1].toLowerCase()]){have[v[0].toLowerCase()+'|'+v[1].toLowerCase()]=1;added++;var easy=S.rate[k]==='easy';S.cards[k]={box:easy?2:1,due:easy?now+86400000:now,at:now};}});
  var t=dkey();S.activity[t]=(S.activity[t]||0)+1;
  bumpStreak();
  P.result={score:score,xp:xp,cards:added};P.done=true;save();if(S.user&&S.user.real)api('/api/progress',{lessonId:P.id,score:score}).catch(function(){});render();window.scrollTo(0,0);
}

/* ---------- final test ---------- */
var T=null;
function startTest(track,again){
  if(trackLessons(track).some(function(L){return L.loaded===false;})){
    if(again){toast('Could not load the lessons for this test.');return;}
    toast('Loading the lessons…');loadTrack(track).then(function(){startTest(track,true);});return;}
  ACAD=isAcad(track);AR=isAr(track);var pool=[];trackLessons(track).forEach(function(L){if(L.letters)return;L.vocab.forEach(function(v,i){pool.push([L,i]);});});
  var qs=shuffle(pool).slice(0,12).map(function(p,j){var idx=p[0].vocab.map(function(v,i){return i;});return j%2?mcRev(p[0],p[1],idx):mcFwd(p[0],p[1],idx);});
  var real=doneIn(track)===trackLessons(track).length;ACAD=isAcad(track);AR=isAr(track);
  T={track:track,qs:qs,i:0,correct:0,state:{},done:false,real:real};S.view='test';render();window.scrollTo(0,0);
}
function vTest(){
  var Tr=trackOf(T.track);
  var head='<div class="lhead"><button class="btn btn-sm" data-act="tocerts">Leave test</button><div class="dots">'+T.qs.map(function(q,i){return '<i class="'+(i<T.i||(i===T.i&&T.state.ok)?'on':'')+'"></i>';}).join('')+'</div></div>';
  if(T.done){var sc=Math.round(T.correct/T.qs.length*100),pass=sc>=80;
    return head+'<div class="stage"><div class="card stack big"><span class="eyebrow">'+esc(Tr.name)+' · final test'+(T.real?'':' · practice')+'</span><h2>'+(pass?'You passed':'Not yet')+'</h2><p style="font-size:1.2rem" class="num">'+sc+'% · '+T.correct+' of '+T.qs.length+' correct</p>'+
      '<p class="muted">'+(pass?(T.real?'Your certificate is ready.':'Finish every lesson in this track to take the real test and earn the certificate.'):'You need 80%. Review your phrases and try again.')+'</p><div class="row" style="justify-content:center"><button class="btn btn-primary btn-lg" data-act="tocerts">'+(pass&&T.real?'See my certificate':'Back to certificates')+'</button><button class="btn btn-lg" data-act="test" data-v="'+T.track+'">Try again</button></div></div></div>';}
  var e=T.qs[T.i],st=T.state;
  return head+'<div class="stage"><div><span class="eyebrow">'+esc(Tr.name)+' · final test'+(T.real?'':' (practice)')+'</span><h2 style="margin-top:6px">Question '+(T.i+1)+' of '+T.qs.length+'</h2><span class="src">One try per question. 80% to pass.</span></div>'+
   '<div class="card stack">'+mcHTML(e,st).replace(/data-act="mc"/g,'data-act="tmc"')+(st.ok?(st.right?'<div class="fb ok">Correct.</div>':'<div class="fb no">Not this time.</div>'):'')+'</div>'+
   (st.ok?'<div class="nav"><span></span><button class="btn btn-primary btn-lg" data-act="tnext">'+(T.i===T.qs.length-1?'See result':'Next question')+'</button></div>':'')+'</div>';
}

/* ---------- review ---------- */
var R=null,INTERVAL=[0,0,1,3,7,14];
function startReview(){var now=Date.now(),ids=Object.keys(S.cards).filter(function(k){return itemOf(k).v;});
  var due=ids.filter(function(k){return S.cards[k].due<=now;});
  R={q:shuffle(due.length?due:ids).slice(0,20),i:0,show:false,practice:!due.length,graded:0};S.view='review';render();}
function vReview(){
  var head='<header class="bar"><button class="btn btn-sm" data-act="dash">Close</button><span class="spacer"></span>'+scriptSeg()+'</header>';
  if(R.i>=R.q.length)return head+'<div class="stage"><div class="card stack big"><h2>Review finished</h2><p class="muted">'+R.graded+' card'+(R.graded===1?'':'s')+' reviewed.</p><div><button class="btn btn-primary btn-lg" data-act="dash">Back to dashboard</button></div></div></div>';
  var k=R.q[R.i],it=itemOf(k),v=it.v,c=S.cards[k],L=it.L;ACAD=isAcad(L.track);AR=isAr(L.track);
  var front=L.letters?'<div class="big-glyph" style="font-size:3.4rem">'+v[1]+'</div>':'<div class="say" style="font-size:1.7rem">'+esc(v[1])+'</div>';
  var back=L.letters?'<div class="say">'+esc(snd(v))+'</div>':'<div class="say" style="font-size:2rem">'+ts(v[0])+'</div>';
  return head+'<div class="stage"><div class="muted" style="font-weight:600">'+(R.practice?'Practice mode · ':'')+'Card '+(R.i+1)+' of '+R.q.length+' · '+esc(L.title)+'</div><div class="card stack big">'+limg(L,'fc-img')+
    '<span class="eyebrow">Box '+c.box+' of 5</span>'+front+(R.show?'<div style="display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap">'+back+playBtn(k)+'</div>':'')+'</div>'+
    (R.show?'<div class="nav"><button class="btn btn-lg" data-act="grade" data-v="again">'+tx('Again','أعد')+'</button><button class="btn btn-primary btn-lg" data-act="grade" data-v="good">'+tx('Got it','فهمتها')+'</button></div>':'<div class="nav"><span></span><button class="btn btn-primary btn-lg" data-act="reveal">'+tx('Show answer','أظهر الجواب')+'</button></div>')+'</div>';
}

/* ---------- checkout ---------- */
var chosenPlan='full',chosenMethod='card';
var chosenAcad='acad_year';
function openSoon(plan){var m=$('#modal');m.hidden=false;
  var nm=plan&&ACAD_PLANS[plan]?ACAD_PLANS[plan].name:(plan&&PLANS[plan]?PLANS[plan].name:'Paid plans');
  m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt1"><span class="pill gold" style="align-self:flex-start">Coming soon</span><h2 id="mt1">Paid plans open soon</h2><p class="muted">'+(plan&&(ACAD_PLANS[plan]||PLANS[plan])?esc(nm)+' is not on sale yet.':'Paid plans are not on sale yet.')+' Leave your email and we will write to you once, when it opens. Nothing is charged.</p><div><label for="soonmail">Email</label><input class="field" id="soonmail" type="email" autocomplete="email" value="'+esc((S.user&&S.user.email)||'')+'"></div><input id="soonhp" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px"><button class="btn btn-primary btn-lg" data-act="soonsend" data-v="'+esc(plan||'')+'">Notify me</button><button class="btn" data-act="mclose">Close</button></div></div>';
  var b=$('#soonmail');if(b)b.focus();}
function openAcad(plan){
  if(comingSoon()){openSoon(plan);return;}
  if(plan&&ACAD_PLANS[plan])chosenAcad=plan;
  var m=$('#modal');m.hidden=false;
  if(S.acad){m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt1"><h2 id="mt1">You are subscribed to the Academy</h2><p class="muted">'+esc(ACAD_PLANS[S.acad.cycle].name)+'. Manage it from your account page.</p><button class="btn btn-primary" data-act="mclose">Close</button></div></div>';return;}
  var plans=['acad_month','acad_year'].map(function(p){var x=ACAD_PLANS[p];
    return '<button class="plan" data-act="apick" data-v="'+p+'" aria-pressed="'+(chosenAcad===p)+'"><span><b>'+(p==='acad_year'?'Yearly':'Monthly')+'</b><br><span class="muted" style="font-size:.9rem">'+(p==='acad_year'?'Two months free, level certificates':'Cancel any time')+'</span></span><span class="p">$'+x.price+'<span class="muted" style="font-size:.85rem"> / '+x.per+'</span></span></button>';}).join('');
  m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt1"><span class="pill gold" style="align-self:flex-start">'+(payLive()?'Secure checkout · subscription':'Test checkout · subscription')+'</span><h2 id="mt1">Standard Amazigh Academy</h2><p class="muted" style="font-size:.95rem">'+acadCount()+' academic lessons, grammar library, verb lab and Tifinagh keyboard. Separate from the spoken course.</p>'+plans+
    '<div><label>Pay with</label><div class="seg" role="group" aria-label="Payment method"><button data-act="amethod" data-v="card" aria-pressed="'+(chosenMethod==='card')+'">Card (Stripe)</button><button data-act="amethod" data-v="paypal" aria-pressed="'+(chosenMethod==='paypal')+'">PayPal</button></div></div>'+
    '<p class="muted" style="font-size:.9rem">'+(payLive()?'You will finish on Stripe or PayPal. Access opens as soon as the payment is confirmed.':'In production this opens a Stripe or PayPal subscription. Here, no payment is taken.')+'</p>'+
    '<button class="btn btn-primary btn-lg" data-act="apay" id="paybtn">'+(payLive()?'Subscribe · $':'Start test subscription · $')+ACAD_PLANS[chosenAcad].price+' / '+ACAD_PLANS[chosenAcad].per+'</button><button class="btn" data-act="mclose">Cancel</button></div></div>';
  var b=$('#paybtn');if(b)b.focus();
}
function openCheckout(plan){
  if(FREE_MODE){toast('Everything is free right now.');return;}
  if(!S.user){S.next='checkout:'+(plan||'full');S.view='auth';render();return;}
  if(comingSoon()){openSoon(plan);return;}
  if(plan&&ACAD_PLANS[plan]){openAcad(plan);return;}
  if(plan)chosenPlan=plan;if(S.plan==='tourist'&&chosenPlan==='tourist')chosenPlan='full';
  var m=$('#modal');m.hidden=false;
  if(S.plan==='full'){m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt1"><h2 id="mt1">You have the complete course</h2><button class="btn btn-primary" data-act="mclose">Close</button></div></div>';return;}
  var plans=['tourist','full'].filter(function(p){return !(S.plan==='tourist'&&p==='tourist');}).map(function(p){var x=PLANS[p];
    return '<button class="plan" data-act="pick" data-v="'+p+'" aria-pressed="'+(chosenPlan===p)+'"><span><b>'+x.name+'</b><br><span class="muted" style="font-size:.9rem">'+(p==='tourist'?'10 survival lessons':'All 48 lessons, 4 tracks')+'</span></span><span class="p">$'+x.price+(x.was?' <s class="muted" style="font-size:.9rem">$'+x.was+'</s>':'')+'</span></button>';}).join('');
  m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt1"><span class="pill gold" style="align-self:flex-start">'+(payLive()?'Secure checkout':'Test checkout')+'</span><h2 id="mt1">Choose your plan</h2>'+plans+
    '<div><label>Pay with</label><div class="seg" role="group" aria-label="Payment method"><button data-act="method" data-v="card" aria-pressed="'+(chosenMethod==='card')+'">Card (Stripe)</button><button data-act="method" data-v="paypal" aria-pressed="'+(chosenMethod==='paypal')+'">PayPal</button></div></div>'+
    '<p class="muted" style="font-size:.9rem">'+(payLive()?'You will finish on Stripe or PayPal. Access opens as soon as the payment is confirmed.':'In production this opens Stripe Checkout or PayPal. Here, no payment is taken.')+'</p>'+
    '<button class="btn btn-primary btn-lg" data-act="pay" id="paybtn">'+(payLive()?'Pay · $':'Complete test purchase · $')+PLANS[chosenPlan].price+'</button><button class="btn" data-act="mclose">Cancel</button></div></div>';
  var b=$('#paybtn');if(b)b.focus();
}
function startPay(plan,btn){
  var r=API.cfg.pay||{},prov=chosenMethod==='paypal'?'paypal':'stripe';
  if(!r[prov]&&r.demo)prov='demo';
  if(!r[prov]){toast((prov==='paypal'?'PayPal':'Card')+' payments are not open yet. Please check back soon.');return;}
  btn.disabled=true;var old=btn.textContent;btn.textContent='Processing...';
  api('/api/checkout',{plan:plan,provider:prov}).then(function(x){
    if(x.ok&&x.data&&x.data.url){location.href=x.data.url;return;}
    if(x.ok&&x.data&&x.data.ok){syncAccess().then(function(){welcome(plan);});return;}
    btn.disabled=false;btn.textContent=old;toast('Payment could not be started. Nothing was charged.');
  }).catch(function(){btn.disabled=false;btn.textContent=old;toast('No connection. Nothing was charged.');});
}
function welcome(plan){
  var ac=plan.indexOf('acad')===0,m=$('#modal');m.hidden=false;
  if(ac&&!isAcad(S.track))S.track='sa1';else if(plan==='tourist')S.track='tourist';save();
  m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true"><h2>'+(ac?'Welcome to the Academy':'You are in')+'</h2><p class="muted">'+(ac?'All academic lessons, the grammar library and the verb lab are open.':esc(PLANS[plan].name)+' is unlocked.')+'</p><button class="btn btn-primary btn-lg" data-act="mdone">Go to my dashboard</button></div></div>';
  render();var b=m.querySelector('button');if(b)b.focus();
}
/* ---------- placement test: 12 quick questions (4 per level) -> where to start. Nothing is unlocked by it. ---------- */
var PL=null;
function placeStart(){PL={i:0,sc:{beg:0,int:0,adv:0},qs:PLACEMENT.map(function(q){return {q:q,opts:shuffle([q.a].concat(q.o))};}),res:null};PL.qs=shuffle(PL.qs).sort(function(a,b){return ['beg','int','adv'].indexOf(a.q.lvl)-['beg','int','adv'].indexOf(b.q.lvl);});
  var m=$('#modal');m.hidden=false;placeRender();}
function placeRec(){var s=PL.sc,rec,why;
  if(s.beg<=1){rec='tourist';why='Start with the Tourist Express phrases, then Beginner.';}
  else if(s.beg<3){rec='beg';why='You know some words already. Beginner will fill the gaps.';}
  else if(s.int<3){rec='int';why='You are past the basics. Intermediate is the right level.';}
  else if(s.adv<3){rec='adv';why='Intermediate is easy for you. Start with Advanced.';}
  else{rec='adv';why='Very good. Advanced fits, and you can take the final test when you are ready.';}
  return {rec:rec,why:why};}
function placeRender(){var m=$('#modal');if(!PL){m.hidden=true;return;}
  if(PL.i>=PL.qs.length){var r=placeRec(),T=trackOf(r.rec),tot=PL.sc.beg+PL.sc.int+PL.sc.adv;S.placed={track:r.rec,at:Date.now()};save();
    m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt2"><h2 id="mt2">Your level: '+esc(T.name)+'</h2><p class="muted">'+tot+' of '+PL.qs.length+' correct. '+esc(r.why)+'</p><button class="btn btn-primary btn-lg" data-act="pgo" data-v="'+r.rec+'">Open '+esc(T.name)+'</button><button class="btn" data-act="pclose">Not now</button></div></div>';return;}
  var q=PL.qs[PL.i];
  m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt2"><span class="src">Question '+(PL.i+1)+' of '+PL.qs.length+'</span><h2 id="mt2">What does <b>'+esc(q.q.q)+'</b> mean?</h2>'+q.opts.map(function(o,i){return '<button class="btn" data-act="pq" data-v="'+i+'">'+esc(o)+'</button>';}).join('')+'<button class="btn btn-sm" data-act="pskip">I do not know</button><button class="btn btn-sm" data-act="pclose">Stop</button></div></div>';}
function placeAnswer(i){var q=PL.qs[PL.i];if(i>=0&&q.opts[i]===q.q.a)PL.sc[q.q.lvl]++;PL.i++;placeRender();}
function closeModal(){var m=$('#modal');m.hidden=true;m.innerHTML='';}

/* ---------- render ---------- */
function fixDir(){var rx=/[؀-ۿ]/;
  $$('#app h1,#app h2,#app h3,#app p,#app li,#app td,#app th,#app summary,#app label,#app button,#app b,#app span,#app div.q,#app div.say,#app div.muted,#app div.lnote,#app div.mn,#app div.wh').forEach(function(el){
    if(el.hasAttribute('dir')||!rx.test(el.textContent))return;
    if(el.querySelector('div,p,ul,ol,table,h1,h2,h3,button,li,td'))return;
    el.setAttribute('dir','auto');el.classList.add('rtl');});}
function render(){
  if(S.view==='app'&&S.role==='teacher'&&ADMIN&&S.tpage==='editor'){if(NOCOLLECT)NOCOLLECT=false;else collectDraft();}
  var h;ACAD=(S.view==='lesson'&&P&&isAcad(BY[P.id].track))||(S.view==='test'&&T&&isAcad(T.track));AR=!!((S.view==='lesson'&&P&&isAr(BY[P.id].track))||(S.view==='test'&&T&&isAr(T.track)));
  if(S.view==='landing')h=vLanding();else if(S.view==='auth')h=vAuth();
  else if(S.view==='lesson')h=vLesson();else if(S.view==='review')h=vReview();else if(S.view==='test')h=vTest();
  else h=(S.role==='teacher'&&ADMIN)?vTeacher():vLearner();
  if(S.view==='landing'){}
  else if(S.view==='lesson'||S.view==='test'||S.view==='review')h='<div class="wrap focus" id="main">'+h+'</div>';
  else h=topbar()+((S.view==='app')?subbar():'')+'<main id="main" class="wrap appmain">'+h+'</main>'+siteFooter();
  $('#app').innerHTML=h;fixDir();document.documentElement.lang=AR?'ar':UIL;
  var af=$('#authform');if(af)af.addEventListener('submit',function(e){e.preventDefault();authSubmit();});
  var pf=$('#profform');if(pf)pf.addEventListener('submit',function(e){e.preventDefault();var n=$('#pname').value.trim();if(n){S.user.name=n;save();render();toast('Profile saved.');}});
  var tf=$('#typeform');if(tf){tf.addEventListener('submit',function(e){e.preventDefault();var v=$('#ans').value;P.state.val=v;var e0=P.ex[P.i],L=BY[P.id],w=L.vocab[e0.i];
    var ok=skel(v)!==''&&(skel(v)===skel(w[0])||(!L.letters&&skel(v)===skel(toTif(w[0]))));
    if(ok)exOk();else exMiss(tx('The answer is “'+esc(w[0])+'”.','الجواب: «'+esc(w[0])+'».'));});var a=$('#ans');if(a&&!a.disabled&&!$('.kbwrap'))a.focus();}
  var ws=$('#wsearch');if(ws)ws.addEventListener('input',filterWords);
  ['ans','kbout'].forEach(function(id){var el=$('#'+id);if(!el)return;['click','keyup','select','input'].forEach(function(evn){el.addEventListener(evn,function(){el._caret=el.selectionStart;el._caretEnd=el.selectionEnd;});});});
  /* The Tifinagh keys must not take focus, or the phone keyboard slides up and hides them. */
  document.querySelectorAll('.kb button').forEach(function(bt){bt.addEventListener('pointerdown',function(ev){ev.preventDefault();});});
  var kl=$('#kblat');if(kl)kl.addEventListener('input',function(){var o=$('#kbconv');if(o)o.textContent=toTif(kl.value);});
  $$('input[data-up]').forEach(function(inp){inp.addEventListener('change',function(){var f=inp.files&&inp.files[0];if(!f)return;var k=inp.getAttribute('data-up');
    if(AUD[k]&&AUD[k].indexOf('blob:')===0)try{URL.revokeObjectURL(AUD[k]);}catch(e){}AUD[k]=URL.createObjectURL(f);S.audioNames[k]=f.name;render();toast('Recording added. Press play to check it.');
    sendAudio(k,f).then(function(ok){toast(ok?'Saved to the server.':'File kept in this browser tab only (sign in as content manager and be online to save it).');});});});
  save();
}
var wTrack='all';
function filterWords(){var q=($('#wsearch')||{}).value||'';q=q.toLowerCase().trim();var n=0;
  $$('#wtable tbody tr').forEach(function(tr){var ok=(wTrack==='all'||tr.getAttribute('data-track')===wTrack)&&(!q||tr.getAttribute('data-hay').indexOf(q)>-1||skel(tr.getAttribute('data-hay')).indexOf(skel(q))>-1);tr.hidden=!ok;if(ok)n++;});
  var c=$('#wcount');if(c)c.textContent=n+' phrase'+(n===1?'':'s');}
function authSubmit(){
  var em=$('#em').value.trim();
  if(!API.cfg.auth){login(em);return;}
  var up=S.authMode!=='in',nm=up?$('#nm').value.trim():'',pw=$('#pw').value;
  api(up?'/api/auth/sign-up/email':'/api/auth/sign-in/email',up?{name:nm||em.split('@')[0],email:em,password:pw}:{email:em,password:pw}).then(function(r){
    if(!r.ok||!r.data||!r.data.user){toast((r.data&&r.data.message)||'Could not sign in. Check your details and try again.');return;}
    S.user={email:r.data.user.email,name:r.data.user.name,real:true,created:Date.parse(r.data.user.createdAt)||0};S.role='learner';S.lpage='home';save();
    syncProgress();syncState();checkAdmin();afterLogin();
  }).catch(function(){toast('No connection. Try again.');});
}
function login(email){if(!email)return;S.user={email:email,name:email.split('@')[0]};S.role='learner';S.lpage='home';toast('Signed in. In production a magic link is emailed.');afterLogin();}
function afterLogin(){var n=S.next;S.next=null;S.view='app';render();
  if(n&&n.indexOf('checkout:')===0)openCheckout(n.slice(9));else if(n&&n.indexOf('lesson:')===0)startLesson(n.slice(7));else maybeWelcome();}
/* First visit after creating an account (within a day, once per browser): say what the account has and ask the goal. Nobody is sent to pay. */
function maybeWelcome(){if(!(S.user&&S.user.real&&!S.welcomed&&S.user.created&&Date.now()-S.user.created<86400000))return;
  S.welcomed=true;save();var m=$('#modal');m.hidden=false;var nm=esc((S.user.name||'').split(' ')[0]||'there');
  m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt1"><h2 id="mt1">Welcome, '+nm+'!</h2><p class="muted">Your account is ready ('+esc(S.user.email)+'). You start on the free preview: '+freeIds().length+' free lessons, no payment needed. '+(comingSoon()?'Paid plans open soon; nothing is charged.':'You can upgrade any time from your account page.')+'</p><b>What do you want to do?</b>'+
    '<button class="btn btn-primary" data-act="wgoal" data-v="tourist">I am travelling to Morocco</button><button class="btn" data-act="wgoal" data-v="beg">Learn spoken Tashelhit from the start</button>'+(SHOW_ACADEMY?'<button class="btn" data-act="wgoal" data-v="sa1">Study Standard Amazigh (Tifinagh)</button>':'')+'<button class="btn" data-act="placement">I know some already: find my level</button><button class="btn" data-act="wgoal" data-v="">Just look around</button></div></div>';
  var b=m.querySelector('button');if(b)b.focus();}
function toApp(page){S.view='app';if(page)S.lpage=page;render();window.scrollTo(0,0);}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('#modal').hidden)closeModal();});
document.addEventListener('change',function(ev){var t=ev.target;var a=t.getAttribute&&t.getAttribute('data-act');if(!a)return;
  if(a==='setstatus'){S.status[t.getAttribute('data-id')]=t.value;render();toast('Status: '+t.options[t.selectedIndex].text+'.');}
  else if(a==='pickedit'){collectDraft();S.editId=t.value;draft=null;render();}
  else if(a==='togglefree'){var ids=freeIds().slice(),id=t.getAttribute('data-id'),i=ids.indexOf(id);if(t.checked&&i<0)ids.push(id);if(!t.checked&&i>-1)ids.splice(i,1);S.freeIds=ids;save();render();}
  else if(a==='mission'&&P){P.state.mission=t.checked;}
});
document.addEventListener('click',function(ev){
  var t=ev.target.closest('[data-act]');if(!t||t.tagName==='SELECT'||(t.tagName==='INPUT'&&t.type==='checkbox'))return;
  var a=t.getAttribute('data-act'),id=t.getAttribute('data-id'),v=t.getAttribute('data-v'),i=parseInt(t.getAttribute('data-i'),10);
  if(a==='rec'){var rk=t.getAttribute('data-k');
    if(REC&&REC.k===rk){REC.mr.stop();return;}
    if(REC){toast('Stop the current recording first.');return;}
    if(!navigator.mediaDevices||!window.MediaRecorder){toast('This browser cannot record. Upload a file instead.');return;}
    navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){var chunks=[],mr=new MediaRecorder(stream);REC={k:rk,mr:mr};
      mr.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data);};
      mr.onstop=function(){stream.getTracks().forEach(function(x){x.stop();});var blob=new Blob(chunks,{type:mr.mimeType||'audio/webm'});REC=null;
        if(AUD[rk]&&AUD[rk].indexOf('blob:')===0)try{URL.revokeObjectURL(AUD[rk]);}catch(e){}
        AUD[rk]=URL.createObjectURL(blob);S.audioNames[rk]='recording';render();
        var pl0=$('#player');if(pl0){pl0.src=AUD[rk];pl0.play().catch(function(){});} /* play it back right away */
        sendAudio(rk,blob).then(function(ok){toast(ok?'Saved to the server.':'Recorded. Kept in this browser tab only (sign in as content manager and be online to save it).');});};
      mr.start();render();}).catch(function(){toast('Microphone permission was refused.');});return;}
  if(a==='play'){var k=t.getAttribute('data-k'),pl=$('#player');
    if(k&&AUD[k]){pl.src=AUD[k];pl.play().catch(function(){});t.classList.add('on');pl.onended=function(){t.classList.remove('on');};}
    else{t.classList.add('on');setTimeout(function(){t.classList.remove('on');},900);if(!play.t){play.t=1;toast(ADMIN?'No recording yet. Add one in the Content manager view.':'No recording for this phrase yet.');}}return;}
  if(a==='home'){MENU=false;closeModal();S.view=S.user?'app':'landing';if(S.user)S.lpage='home';render();window.scrollTo(0,0);}
  else if(a==='script'){S.script=v;render();}
  else if(a==='theme'){var cur=document.documentElement.getAttribute('data-theme');var dark=cur?cur==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.setAttribute('data-theme',dark?'light':'dark');try{localStorage.setItem('t30_theme',dark?'light':'dark');}catch(e){}render();}
  else if(a==='role'){if(v==='teacher'&&!ADMIN)return;S.role=v;S.view='app';draft=null;render();window.scrollTo(0,0);}
  else if(a==='lnav'){if(v==='review'){if(!Object.keys(S.cards).length){toast('Finish a lesson first: its phrases come here for review.');return;}startReview();return;}S.lpage=v;wTrack='all';toApp();}
  else if(a==='tnav'){collectDraft();S.tpage=v;render();window.scrollTo(0,0);}
  else if(a==='opentrack'){S.track=v;PICK=v;toApp('courses');}
  else if(a==='signin'){if(S.user)toApp();else{S.authMode='in';S.view='auth';MENU=false;render();window.scrollTo(0,0);}}
  else if(a==='menu'){MENU=!MENU;render();var mb=$('.menu-btn');if(mb)mb.focus();}
  else if(a==='auth'||a==='start'){if(S.user)toApp();else{S.authMode='up';S.view='auth';render();window.scrollTo(0,0);}}
  else if(a==='demo'){login('demo@learner.test');}
  else if(a==='authmode'){S.authMode=S.authMode==='in'?'up':'in';render();}
  else if(a==='social'){var pv=v,pn=SOCIALS.filter(function(s){return s[0]===pv;})[0][1];
    if(!API.cfg[pv]){toast(pn+' sign-in is not connected yet. Use your email, or the demo learner, for now.');return;}
    api('/api/auth/sign-in/social',{provider:pv,callbackURL:'/app/'}).then(function(r){if(r.data&&r.data.url)location.href=r.data.url;else toast(pn+' sign-in is not available right now.');}).catch(function(){toast('No connection. Try again.');});}
  else if(a==='hero'){heroI=i;render();}
  else if(a==='go'){location.href=t.getAttribute('data-to');}
  else if(a==='scroll'){var el=document.getElementById(t.getAttribute('data-to'));if(el)el.scrollIntoView({behavior:'smooth'});}
  else if(a==='buy'){openCheckout(t.getAttribute('data-plan')||null);}
  else if(a==='pick'){chosenPlan=v;openCheckout();}
  else if(a==='method'){chosenMethod=v;openCheckout();}
  else if(a==='mclose'){closeModal();}
  else if(a==='pay'&&S.user&&S.user.real){startPay(chosenPlan,t);}
  else if(a==='pay'){t.disabled=true;t.textContent='Processing...';setTimeout(function(){var amt=PLANS[chosenPlan].price;
      S.plan=chosenPlan;S.receipts.unshift({at:Date.now(),plan:PLANS[chosenPlan].name,amount:amt,method:chosenMethod==='card'?'Stripe · card':'PayPal'});if(chosenPlan==='tourist')S.track='tourist';save();
      var m=$('#modal');m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true"><h2>You are in</h2><p class="muted">'+PLANS[S.plan].name+' unlocked. A receipt is in your account. In production the Stripe or PayPal webhook unlocks access.</p><button class="btn btn-primary btn-lg" data-act="mdone">Go to my dashboard</button></div></div>';render();var b=m.querySelector('button');if(b)b.focus();},900);}
  else if(a==='export'){fetch('/api/account/export',{credentials:'same-origin',cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('x');return r.blob();}).then(function(b){var u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download='tachelhit30-my-data.json';document.body.appendChild(l);l.click();l.remove();setTimeout(function(){URL.revokeObjectURL(u);},1000);toast('Your data was downloaded.');}).catch(function(){toast('Could not download your data. Sign in again and retry.');});}
  else if(a==='delacct'){var m=$('#modal');m.hidden=false;m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt1"><h2 id="mt1">Delete your account?</h2><p class="muted">This permanently removes your account, progress, reviews, certificates and purchase records. It cannot be undone. An active Academy subscription must be cancelled first, so you are never billed after deleting.</p><div><label for="delpw">Password (leave empty if you signed in with Google)</label><input class="field" id="delpw" type="password" autocomplete="current-password"></div><button class="btn btn-primary btn-lg" data-act="delgo" id="delbtn">Delete everything</button><button class="btn" data-act="mclose">Keep my account</button></div></div>';var f=$('#delpw');if(f)f.focus();}
  else if(a==='delgo'){var pw=($('#delpw')||{}).value||'',body={};if(pw)body.password=pw;t.disabled=true;
    api('/api/auth/delete-user',body).then(function(x){if(x.ok){try{localStorage.removeItem('t30c_state');}catch(e){}location.replace('/app/');return;}
      t.disabled=false;toast((x.data&&x.data.message)?x.data.message:'Could not delete the account. Sign in again and retry.');}).catch(function(){t.disabled=false;toast('No connection. Nothing was deleted.');});}
  else if(a==='soonsend'){var em=($('#soonmail')||{}).value||'',hp=($('#soonhp')||{}).value||'';
    api('/api/waitlist',{email:em,plan:v||null,website:hp}).then(function(x){if(x.ok){closeModal();toast('Thank you. We will write to you when it opens.');}else toast(x.status===400?'Please check the email address.':'Could not save your email right now. Try again later.');});}
  else if(a==='wexport'){exportBank(v);}
  else if(a==='placement'){closeModal();placeStart();}
  else if(a==='pq'){placeAnswer(+v);}
  else if(a==='pskip'){placeAnswer(-1);}
  else if(a==='pclose'){PL=null;closeModal();}
  else if(a==='pgo'){PL=null;closeModal();S.track=v;PICK=v;toApp('courses');}
  else if(a==='wgoal'){closeModal();if(v){S.track=v;PICK=v;toApp('courses');}else toApp('home');}
  else if(a==='mdone'){closeModal();toApp('home');}
  else if(a==='apick'){chosenAcad=v;openAcad();}
  else if(a==='amethod'){chosenMethod=v;openAcad();}
  else if(a==='apay'&&S.user&&S.user.real){startPay(chosenAcad,t);}
  else if(a==='apay'){t.disabled=true;t.textContent='Processing...';setTimeout(function(){var x=ACAD_PLANS[chosenAcad],rn=new Date();if(chosenAcad==='acad_year')rn.setFullYear(rn.getFullYear()+1);else rn.setMonth(rn.getMonth()+1);
      S.acad={cycle:chosenAcad,since:Date.now(),renews:rn.getTime()};S.receipts.unshift({at:Date.now(),plan:x.name,amount:x.price,method:chosenMethod==='card'?'Stripe · subscription':'PayPal · subscription'});if(!isAcad(S.track))S.track='sa1';save();
      var m=$('#modal');m.innerHTML='<div class="scrim"><div class="modal" role="dialog" aria-modal="true"><h2>Welcome to the Academy</h2><p class="muted">All academic lessons, the grammar library and the verb lab are open. In production the subscription webhook grants and renews access.</p><button class="btn btn-primary btn-lg" data-act="mdone">Go to my dashboard</button></div></div>';render();var b=m.querySelector('button');if(b)b.focus();},900);}
  else if(a==='acadcancel'&&S.user&&S.user.real){toast('Cancel from your Stripe or PayPal account. Write to us if you need help.');}
  else if(a==='acadcancel'){S.acad=null;save();render();toast('Test subscription cancelled.');}
  else if(a==='kb'||a==='kbsp'||a==='kbdel'){var el=$('#'+t.getAttribute('data-t'));if(!el||el.disabled)return;var st0=el._caret!=null?Math.min(el._caret,el.value.length):el.value.length,en0=el._caretEnd!=null&&el._caret!=null?Math.min(el._caretEnd,el.value.length):st0,val=el.value;
    if(a==='kbdel'){if(st0===en0&&st0>0){var cut=val.charAt(st0-1)==='ⵯ'?2:1;el.value=val.slice(0,st0-cut)+val.slice(en0);st0-=cut;}else{el.value=val.slice(0,st0)+val.slice(en0);}en0=st0;}
    else{var ch=a==='kbsp'?' ':t.getAttribute('data-ch');el.value=val.slice(0,st0)+ch+val.slice(en0);st0=en0=st0+ch.length;}
    el._caret=st0;el._caretEnd=en0;if(P&&el.id==='ans')P.state.val=el.value;}
  else if(a==='kbcopy'){var o2=$('#kbout');if(!o2)return;try{navigator.clipboard.writeText(o2.value).then(function(){toast('Copied.');},function(){o2.select();toast('Select and copy the text.');});}catch(e){o2.select();toast('Select and copy the text.');}}
  else if(a==='kbsys'){var o4=$('#kbout');if(!o4)return;var sysOn=o4.getAttribute('inputmode')==='none';o4.setAttribute('inputmode',sysOn?'text':'none');t.classList.toggle('btn-primary',sysOn);o4.blur();if(sysOn)o4.focus();}
  else if(a==='kbclear'){var o3=$('#kbout');if(o3)o3.value='';}
  else if(a==='vpick'){var vb=VERBS.filter(function(x){return x.v===v;})[0];if(vb&&!vb.free&&!S.acad){openCheckout('acad_year');return;}S.vlab=v;render();}
  else if(a==='gopen'){S.gopen=v;render();var ge=document.getElementById('gr-'+v);if(ge)ge.scrollIntoView({behavior:'smooth',block:'start'});}
  else if(a==='logout'){if(S.user&&S.user.real){clearTimeout(PUSHT);var pb=stateSlice();(SYNCED&&JSON.stringify(pb)!==PUSHED?api('/api/state',{state:pb}):Promise.resolve()).catch(function(){}).then(function(){return api('/api/auth/sign-out',{});}).catch(function(){});var F2=fresh();STATE_KEYS.concat(['progress','plan','acad','receipts']).forEach(function(k){S[k]=F2[k];});SYNCED=false;PUSHED='';}S.user=null;ADMIN=false;S.role='learner';closeModal();S.view='landing';render();}
  else if(a==='reset'){var sc=S.script;S=fresh();S.script=sc;S.view='landing';applyEdits();draft=null;closeModal();render();toast('Demo data cleared.');}
  else if(a==='track'){S.track=v;PICK=v;render();}
  else if(a==='ttrack'){S.ttrack=v;render();}
  else if(a==='wfilter'){wTrack=v;$$('[data-act=wfilter]').forEach(function(b){b.setAttribute('aria-pressed',b===t?'true':'false');});filterWords();}
  else if(a==='lesson'){startLesson(id);}
  else if(a==='dash'){P=null;R=null;T=null;toApp('home');}
  else if(a==='tocerts'){T=null;P=null;toApp('certs');}
  else if(a==='test'){startTest(v);}
  else if(a==='tmc'){var st=T.state;if(st.ok)return;st.chosen=[i];st.ok=true;st.right=!!T.qs[T.i].opts[i].ok;
    if(!st.right){var ci=-1;T.qs[T.i].opts.forEach(function(o,j){if(o.ok)ci=j;});st.chosen.push(ci);}if(st.right)T.correct++;render();}
  else if(a==='tnext'){if(T.i===T.qs.length-1){T.done=true;var sc=Math.round(T.correct/T.qs.length*100);if(T.real&&sc>=80&&!S.certs[T.track]){S.certs[T.track]={score:sc,at:Date.now()};save();}}else{T.i++;T.state={};}render();window.scrollTo(0,0);}
  else if(a==='close'){if(P&&P.preview){P=null;S.view='app';S.role='teacher';S.tpage='editor';render();return;}P=null;toApp();}
  else if(a==='next'){if(P.step===STEPS.length-1)finishLesson();else{P.step++;P.state={};render();window.scrollTo(0,0);}}
  else if(a==='back'){if(P.step>0){P.step--;render();}}
  else if(a==='rate'){S.rate[id]=(S.rate[id]===v?null:v);render();}
  else if(a==='mc'){var e=P.ex[P.i],st2=P.state;st2.chosen=st2.chosen||[];if(st2.chosen.indexOf(i)>-1)return;st2.chosen.push(i);if(e.opts[i].ok)exOk();else{st2.missed=true;st2.msg='no';render();}}
  else if(a==='ml'){P.state.selL=i;P.state.wrongR=null;render();}
  else if(a==='mr'){var e2=P.ex[P.i],s2=P.state;if(s2.selL==null){toast('Pick an item on the left first.');return;}
    var lid=e2.ids[s2.selL],rid=e2.right[i];s2.matched=s2.matched||[];
    if(lid===rid){s2.matched.push(lid);s2.selL=null;s2.wrongR=null;if(s2.matched.length===e2.ids.length)exOk();else render();}
    else{s2.missed=true;s2.wrongR=i;render();}}
  else if(a==='ta'){var s3=P.state;s3.built=s3.built||[];s3.built.push(i);render();}
  else if(a==='tr'){P.state.built.splice(i,1);render();}
  else if(a==='check'){var e4=P.ex[P.i],b2=(P.state.built||[]).map(function(pi){return e4.pool[pi];});
    if(b2.join('|')===e4.ans.join('|'))exOk();else{P.state.built=[];exMiss(tx('The answer is: ','الجواب: ')+(e4.raw?'<span class="tif" lang="zgh">'+e4.ans.join('')+'</span>':ts(e4.ans.join(' '))));}}
  else if(a==='exnext'){if(P.i===P.ex.length-1){P.step++;P.state={};}else{P.i++;P.state={};}render();window.scrollTo(0,0);}
  else if(a==='review'){startReview();}
  else if(a==='goal'){S.goal=+v;save();render();}
  else if(a==='reveal'){R.show=true;render();}
  else if(a==='grade'){var k2=R.q[R.i],c=S.cards[k2];
    if(v==='good'){c.box=Math.min(c.box+1,5);c.due=Date.now()+INTERVAL[c.box]*86400000;toast(INTERVAL[c.box]?'Next review in '+INTERVAL[c.box]+' day'+(INTERVAL[c.box]===1?'':'s')+'.':'Back later today.');}
    else{c.box=1;c.due=Date.now();}
    c.at=Date.now();bumpStreak();save();R.graded++;R.i++;R.show=false;render();}
  else if(a==='edit'){collectDraft();S.editId=id;draft=null;S.tpage='editor';render();window.scrollTo(0,0);}
  else if(a==='vadd'){collectDraft();draft.vocab.push(['','']);draft.pid.push(newPid(BY[draft.id],draft.pid));NOCOLLECT=true;render();}
  else if(a==='vmove'){collectDraft();var d=+t.getAttribute('data-d'),j=i+d;if(j<0||j>=draft.vocab.length)return;[draft.vocab,draft.pid].forEach(function(arr){var x=arr[i];arr[i]=arr[j];arr[j]=x;});NOCOLLECT=true;render();}
  else if(a==='vdel'){collectDraft();if(draft.vocab.length<=4){toast('A lesson needs at least 4 phrases for its exercises.');return;}draft.vocab.splice(i,1);draft.pid.splice(i,1);NOCOLLECT=true;render();}
  else if(a==='esave'){collectDraft();var keep=draft.vocab.map(function(v){return !!(v[0].trim()&&v[1].trim());}),clean=draft.vocab.filter(function(v,x){return keep[x];}),cpid=draft.pid.filter(function(p,x){return keep[x];});
    if(clean.length<4){toast('Fill in at least 4 phrases before saving.');return;}
    S.edits[draft.id]={title:draft.title.trim()||ORIGINAL[draft.id].title,can:draft.can,pattern:draft.pattern,culture:draft.culture,mission:draft.mission,vocab:clean,pid:cpid};
    applyEdits();draft=null;save();render();toast('Lesson saved. Learners see the change right away.');}
  else if(a==='erevert'){delete S.edits[S.editId];applyEdits();draft=null;save();render();toast('Restored the book version.');}
  else if(a==='epreview'){collectDraft();startLesson(S.editId,true);}
});
function play(){}
var PLAN_IDS=['tourist','full','acad_month','acad_year'];
function bootAuth(){
  api('/api/config').then(function(c){
    if(c.ok&&c.data)API.cfg=c.data;
    API.cfgLoaded=true;
    if(S.view==='auth'||S.view==='landing')render();
    if(!API.cfg.auth)return;
    return api('/api/auth/get-session').then(function(s){
      var u=s.ok&&s.data&&s.data.user;
      if(u){S.user={email:u.email,name:u.name,real:true,created:Date.parse(u.createdAt)||0};if(S.view==='landing'||S.view==='auth')S.view='app';save();render();maybeWelcome();syncProgress();syncState();checkAdmin();
        var qs=new URLSearchParams(location.search),paid=qs.get('paid');
        syncAccess().then(function(){if(paid&&PLAN_IDS.indexOf(paid)>-1)welcome(paid);else if(qs.get('canceled'))toast('Payment canceled. Nothing was charged.');});
        if(paid||qs.get('canceled'))history.replaceState(null,'','/app/');}
      else if(S.user&&S.user.real){S.user=null;S.view='landing';save();render();}
    });
  }).catch(function(){});
}
if(/[?&]signin=1/.test(location.search)&&!S.user){S.authMode='in';S.view='auth';}
else if(/[?&]signup=1/.test(location.search)&&!S.user){S.authMode='up';S.view='auth';}
render();
loadServerAudio();
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){});});}
bootAuth();

})();
