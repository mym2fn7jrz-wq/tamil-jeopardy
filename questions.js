const categories = [
 {name:"வேற்றுமை உருபு",en:"Case markers",prefix:"V"},
 {name:"வினையெச்சம்",en:"Verbal participles",prefix:"E"},
 {name:"பெயரெச்சம்",en:"Relative participles",prefix:"P"},
 {name:"வினைமுற்று",en:"Finite verbs",prefix:"M"},
 {name:"கலப்புச் சவால்",en:"Mixed challenge",prefix:"K"}
];
const rows = [
["V01","கண்டுபிடி","‘கத்தியால்’ என்ற சொல்லில் உள்ள வேற்றுமை உருபு எது?",["ஐ","ஆல்","கு"],"ஆல்","It indicates the instrument used.","எதைக் கொண்டு செய்கிறோம்? Think of the instrument."],
["V02","நிரப்பு","அவன் பந்தை உதைத்தான். எதை உதைத்தான்?",["பந்து","பந்தை"],"பந்தை","ஐ identifies the object of the action.","Look for the form answering ‘எதை?’."],
["V03","மாற்று","‘அம்மா குழந்தைக்கு உணவு கொடுத்தார்.’ இதில் ‘குழந்தைக்கு’ என்பதன் அடிப்படைப் பெயரையும் வேற்றுமை உருபையும் கூறுங்கள்.",[],"குழந்தை + கு","The case form identifies the recipient.","யாருக்கு உணவு கொடுத்தார்?"],
["V04","திருத்து","‘கண்ணன் பேனாவை எழுதினான்.’ கண்ணன் பேனாவைப் பயன்படுத்தி எழுதினான் என்ற பொருள் வருமாறு திருத்துங்கள்.",[],"கண்ணன் பேனாவால் எழுதினான்.","ஆல் expresses the instrument.","The pen is the instrument used for writing."],
["V05","விளக்கு","‘அவன் நண்பனைக் கண்டான்’ மற்றும் ‘அவன் நண்பனுடன் வந்தான்’—உருபுகளையும் அவை காட்டும் பொருளையும் விளக்குங்கள்.",[],"ஐ — செயப்படுபொருள்; உடன் — உடனிகழ்ச்சி.","ஐ marks the person seen. உடன் expresses accompaniment.","Compare the person seen with the person accompanying him."],
["V06","உருவாக்கு","‘மாணவன்’ என்ற பெயரைப் பயன்படுத்தி, பெறுபவர் என்ற பொருளில் ஒரு வாக்கியமும், உடைமை என்ற பொருளில் ஒரு வாக்கியமும் அமைக்கவும்.",[],"ஆசிரியர் மாணவனுக்குப் புத்தகம் கொடுத்தார். மாணவனுடைய புத்தகம் மேசையில் உள்ளது.","Model answers. Accept other grammatical sentences expressing recipient and possession.","Try மாணவனுக்கு and மாணவனுடைய."],
["E01","கண்டுபிடி","‘அவள் சிரித்துப் பேசினாள்.’ வினையெச்சம் எது?",["சிரித்து","பேசினாள்"],"சிரித்து","It connects to பேசினாள். The sentence includes a linking ப்.","Which action connects to the final verb?"],
["E02","நிரப்பு","அவன் கதவைத் ___ உள்ளே வந்தான்.",["திறந்து","திறந்த","திறந்தான்"],"திறந்து","It links opening the door with coming inside.","Two actions are connected in this sentence."],
["E03","மாற்று","‘அவள் பழத்தைக் கழுவினாள். அவள் பழத்தைச் சாப்பிட்டாள்.’ வினையெச்சம் பயன்படுத்தி இணைக்கவும்.",[],"அவள் பழத்தைக் கழுவிச் சாப்பிட்டாள்.","கழுவி links the two actions.","Change கழுவினாள் into a form that connects to சாப்பிட்டாள்."],
["E04","திருத்து","‘அவன் ஓடிய வந்து சேர்ந்தான்.’ வினையெச்சத்தைப் பயன்படுத்தித் திருத்துங்கள்.",[],"அவன் ஓடி வந்து சேர்ந்தான்.","ஓடி and வந்து are both வினையெச்சங்கள்.","Change ஓடிய so it connects to வந்து."],
["E05","விளக்கு","‘அவன் எழுந்து நடந்து வெளியே சென்றான்.’ வினையெச்சங்களையும் அவற்றை முடிக்கும் வினைமுற்றையும் கூறுங்கள்.",[],"எழுந்து, நடந்து — வினையெச்சங்கள்; சென்றான் — வினைமுற்று.","The linked actions lead to the completing finite verb சென்றான்.","Find the two connected actions and the final completed verb."],
["E06","உருவாக்கு","இரண்டு வினையெச்சங்களும் ஒரு வினைமுற்றும் கொண்ட ஒரு வாக்கியம் அமைக்கவும்.",[],"அவள் எழுந்து குளித்துப் பள்ளிக்குச் சென்றாள்.","Model answer. எழுந்து, குளித்து are வினையெச்சங்கள். சென்றாள் is வினைமுற்று. Accept other valid sentences.","Think of three actions in a morning routine."],
["P01","கண்டுபிடி","‘பாடிய சிறுமி பரிசு பெற்றாள்.’ சிறுமியைப் பற்றிக் கூறும் பெயரெச்சம் எது?",["பாடிய","பெற்றாள்"],"பாடிய","It qualifies சிறுமி.","Which word tells us which girl?"],
["P02","நிரப்பு","நேற்று ___ மழையால் குளம் நிரம்பியது.",["பெய்த","பெய்து","பெய்தது"],"பெய்த","It qualifies மழை.","The missing form describes மழை."],
["P03","மாற்று","‘சிறுவன் ஓடினான். அந்தச் சிறுவன் வென்றான்.’ பெயரெச்சம் பயன்படுத்தி இணைக்கவும்.",[],"ஓடிய சிறுவன் வென்றான்.","ஓடிய qualifies சிறுவன்.","Turn ஓடினான் into a form describing சிறுவன்."],
["P04","திருத்து","‘நான் படித்து புத்தகம் சுவையாக இருந்தது.’ பெயரெச்சம் பயன்படுத்தித் திருத்துங்கள்.",[],"நான் படித்த புத்தகம் சுவையாக இருந்தது.","படித்த qualifies புத்தகம்.","Which form describes the book that I read?"],
["P05","விளக்கு","‘வந்த மாணவன்’, ‘வருகின்ற மாணவன்’, ‘வரும் மாணவன்’—பெயரெச்சங்களையும் அவை காட்டும் காலங்களையும் கூறுங்கள்.",[],"வந்த — இறந்தகாலம்; வருகின்ற — நிகழ்காலம்; வரும் — எதிர்காலம்.","All three qualify மாணவன் in these phrases.","Think past, present, and future."],
["P06","உருவாக்கு","‘மலர்’ என்ற பெயருடன் இறந்தகாலப் பெயரெச்சத்தையும் நிகழ்காலப் பெயரெச்சத்தையும் பயன்படுத்தி இரண்டு தொடர்கள் அமைக்கவும்.",[],"மலர்ந்த மலர்; மலர்கின்ற மலர்.","Model answers. Accept appropriate phrases with the requested tenses.","Use forms of மலர் describing a flower."],
["M01","கண்டுபிடி","‘அவள் கடிதம் எழுதினாள்.’ வினைமுற்று எது?",["அவள்","கடிதம்","எழுதினாள்"],"எழுதினாள்","It completes the statement about the action.","Which word tells what she did?"],
["M02","நிரப்பு","நான் நேற்று பள்ளிக்குச் ___.",["சென்றேன்","சென்றான்","சென்றாள்"],"சென்றேன்","The verb agrees with நான்.","Match the verb ending to நான்."],
["M03","மாற்று","‘அவள் பாடுகிறாள்’ என்ற வாக்கியத்தை இறந்தகாலத்திற்கு மாற்றுங்கள்.",[],"அவள் பாடினாள்.","The action changes from present to past.","Imagine she sang yesterday."],
["M04","திருத்து","‘அவர்கள் விளையாடினான்.’ எழுவாய்க்கு ஏற்றவாறு திருத்துங்கள்.",[],"அவர்கள் விளையாடினார்கள்.","The verb agrees with அவர்கள்.","Look at the number and ending of the subject."],
["M05","விளக்கு","‘எழுதினோம்’ என்ற வினைமுற்றின் காலம், இடம், எண் ஆகியவற்றைக் கூறுங்கள்.",[],"இறந்தகாலம்; தன்மை; பன்மை.","எழுதினோம் means ‘we wrote’.","Who wrote, when, and how many?"],
["M06","மாற்று","‘நான் புத்தகம் படிக்கிறேன்.’ இதைத் தன்மைப் பன்மையிலும் எதிர்காலத்திலும் மாற்றுங்கள்.",[],"நாங்கள் புத்தகம் படிப்போம். / நாம் புத்தகம் படிப்போம்.","Accept either pronoun with the matching future plural verb.","Change ‘I’ to ‘we’ and ‘read’ to ‘will read’."],
["K01","கண்டுபிடி","‘அவன் வந்து அமர்ந்தான்.’ ‘வந்து’ என்னும் சொல்லின் இலக்கண வகை எது?",["வினையெச்சம்","பெயரெச்சம்","வினைமுற்று"],"வினையெச்சம்","வந்து connects to அமர்ந்தான்.","Does it connect to a noun or to another action?"],
["K02","கண்டுபிடி","‘அவன் வந்த நேரம் எனக்குத் தெரியாது.’ ‘வந்த’ என்னும் சொல்லின் இலக்கண வகை எது?",["வினையெச்சம்","பெயரெச்சம்","வினைமுற்று"],"பெயரெச்சம்","வந்த qualifies நேரம்.","Look at the noun immediately following வந்த."],
["K03","விளக்கு","‘பாடி மகிழ்ந்தாள்’ மற்றும் ‘பாடிய சிறுமி’—பாடி, பாடிய ஆகியவற்றின் வகையைக் கூறுங்கள்.",[],"பாடி — வினையெச்சம்; பாடிய — பெயரெச்சம்.","பாடி connects to மகிழ்ந்தாள். பாடிய qualifies சிறுமி.","Compare what each form connects to."],
["K04","கண்டுபிடி","‘அவள் பழத்தை வாங்கிச் சாப்பிட்டாள்.’ வேற்றுமை உருபு, வினையெச்சம், வினைமுற்று ஆகியவற்றைக் கண்டறியுங்கள்.",[],"ஐ — பழத்தை; வாங்கி — வினையெச்சம்; சாப்பிட்டாள் — வினைமுற்று.","ஐ marks the object. வாங்கி links the actions. சாப்பிட்டாள் completes the statement.","Find the object marker, linked action, and final verb."],
["K05","விளக்கு","‘ஓடி வந்த சிறுவன் தண்ணீரைக் குடித்தான்.’ வினையெச்சம், பெயரெச்சம், வினைமுற்று, வேற்றுமை உருபு ஆகியவற்றைக் கண்டறியுங்கள்.",[],"ஓடி — வினையெச்சம்; வந்த — பெயரெச்சம்; குடித்தான் — வினைமுற்று; ஐ — வேற்றுமை உருபு.","வந்த qualifies சிறுவன். ஐ occurs in தண்ணீரை, followed by linking க்.","Identify what connects to an action, what qualifies சிறுவன், and what completes the sentence."],
["K06","உருவாக்கு","ஒரு பெயரெச்சம், ஒரு வினையெச்சம், ஒரு வினைமுற்று கொண்ட வாக்கியம் அமைத்து, மூன்றையும் அடையாளம் காட்டுங்கள்.",[],"பாடிய சிறுமி சிரித்துப் பேசினாள்.","Model answer. பாடிய — பெயரெச்சம்; சிரித்து — வினையெச்சம்; பேசினாள் — வினைமுற்று. Accept other valid sentences.","Describe a person, connect an action, and finish with a finite verb."]
];
const questions = rows.map(([id,task,prompt,choices,answer,explanation,hint]) => ({
 id, category: categories.findIndex(c=>c.prefix===id[0]),
 level: Math.floor((Number(id.slice(1))-1)/2), task,prompt,choices,answer,explanation,hint
}));
