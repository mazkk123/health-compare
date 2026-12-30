// Typical adult ranges. lo/hi may be [female, male]. A lab's own printed range always replaces these.
const TESTS={
 hb:{n:'Haemoglobin',u:'g/L',lo:[115,130],hi:[165,180],a:/ha?emoglobin(?! ?a1c)|\bhb\b/i,c:'iron',g:'Blood count',
  what:'The protein in red blood cells that carries oxygen around your body.',
  low:'This is anaemia. Low iron is a common reason; others include low B12 or folate, heavy periods, bleeding in the gut and long-term illness.',
  high:'Can come from dehydration, smoking, living at altitude or lung conditions, and occasionally the body making too many red cells.',
  ask:'What is causing it, and do I need iron, B12 or folate checked?'},
 wbc:{n:'White cell count',u:'×10⁹/L',lo:4,hi:11,a:/white (blood )?cell|\bwbc\b|\bwcc\b/i,g:'Blood count',
  what:'Cells that fight infection.',low:'Can follow a viral infection or some medicines. It is also normal for some people.',
  high:'Most often infection or inflammation. Steroids, smoking and stress on the body can raise it too.',ask:'Should this be repeated once I am well?'},
 plt:{n:'Platelets',u:'×10⁹/L',lo:150,hi:400,a:/platelet/i,g:'Blood count',
  what:'Tiny cells that help blood clot.',low:'May cause easy bruising. Causes include viral infection, alcohol, some medicines and immune conditions.',
  high:'Often a reaction to infection, inflammation or low iron. A lasting rise needs looking into.',ask:'When should this be checked again?'},
 mcv:{n:'Red cell size (MCV)',u:'fL',lo:80,hi:100,a:/\bmcv\b|mean cell vol|mean corpuscular vol/i,g:'Blood count',
  what:'The average size of your red blood cells. It helps explain why someone is anaemic.',low:'Small cells, often from low iron or an inherited trait such as thalassaemia.',
  high:'Large cells, seen with low B12 or folate, alcohol, thyroid problems and some medicines.',ask:'Do my iron, B12 and folate explain this?'},
 fer:{n:'Ferritin',u:'µg/L',lo:[13,30],hi:[150,400],a:/ferritin/i,c:'iron',g:'Iron and vitamins',
  what:'Shows how much iron your body has stored.',low:'Your iron stores are running down, even if haemoglobin is still normal.',
  high:'Rises with inflammation, infection, alcohol and liver problems, so it does not always mean too much iron.',ask:'Why are my iron stores low, and how long should I treat it?'},
 b12:{n:'Vitamin B12',u:'ng/L',lo:180,hi:null,a:/\bb ?12\b/i,g:'Iron and vitamins',
  what:'A vitamin needed for nerves and blood cells.',low:'Can cause tiredness, tingling and anaemia. Common reasons are a vegan diet, metformin, acid-reducing medicines and pernicious anaemia.',
  high:'Usually from supplements or injections.',ask:'Do I need tablets, injections or a test for the cause?',note:'180 is a common decision point for ng/L. Many labs report in different units or measure active B12.'},
 vitd:{n:'Vitamin D',u:'nmol/L',lo:50,hi:null,a:/vit(amin)? ?d|25.?(oh|hydroxy)/i,g:'Iron and vitamins',
  what:'Helps your body use calcium for bones and muscles.',low:'Common in UK winters. Below 25 is generally treated as deficiency; 25 to 50 may not be enough for some people.',
  high:'Usually fine. Very high levels come from taking too much supplement.',ask:'What dose should I take, and for how long?'},
 a1c:{n:'HbA1c',u:'mmol/mol',lo:null,hi:41,a:/hba1c|ha?emoglobin a1c|glycated/i,c:'diabetes',g:'Sugar and cholesterol',
  what:'Your average blood sugar over the past two to three months.',low:'A low figure is rarely a concern without diabetes treatment.',
  high:'42 to 47 means a raised risk of type 2 diabetes. 48 or more is in the diabetes range and usually needs a second test to confirm.',ask:'Do I need a repeat test, and can I join the NHS diabetes prevention programme?'},
 chol:{n:'Total cholesterol',u:'mmol/L',lo:null,hi:5,a:/cholesterol/i,c:'cholesterol',g:'Sugar and cholesterol',
  what:'All the cholesterol in your blood, helpful and unhelpful together.',low:'Not usually a concern.',
  high:'Adds to the risk of heart attack and stroke. It matters alongside age, blood pressure, smoking and family history.',ask:'What is my 10-year heart risk (QRISK) score?'},
 ldl:{n:'LDL cholesterol',u:'mmol/L',lo:null,hi:3,a:/\bldl\b/i,c:'cholesterol',g:'Sugar and cholesterol',
  what:'The type of cholesterol that builds up in arteries.',low:'Good for most people.',high:'Food, weight, genes and an underactive thyroid can all raise it. People with heart disease have lower targets.',ask:'What target is right for me?'},
 hdl:{n:'HDL cholesterol',u:'mmol/L',lo:[1.2,1],hi:null,a:/\bhdl\b/i,c:'cholesterol',g:'Sugar and cholesterol',
  what:'The helpful type, which carries cholesterol away.',low:'Linked with higher heart risk. Being active and stopping smoking help.',high:'Usually good.',ask:'How does this change my overall heart risk?'},
 tsh:{n:'Thyroid (TSH)',u:'mU/L',lo:.27,hi:4.2,a:/\btsh\b|thyroid stim/i,c:'thyroid',g:'Thyroid',
  what:'The signal telling your thyroid to work. It moves the opposite way to thyroid hormone.',low:'May mean an overactive thyroid, or a levothyroxine dose that is too high.',
  high:'May mean an underactive thyroid. A small rise is often repeated before treatment.',ask:'What is my free T4, and should TSH be repeated?'},
 egfr:{n:'Kidney filter rate (eGFR)',u:'mL/min',lo:60,hi:null,a:/egfr|glomerular/i,g:'Kidneys and salts',
  what:'An estimate of how well your kidneys filter blood. It falls gently with age.',low:'Below 60 for three months or more can mean chronic kidney disease. One low result may just be dehydration.',
  high:'90 or more is normal. 60 to 89 is fine for most people if urine tests are clear.',ask:'Do I need a urine test and a repeat, and are my medicines safe for my kidneys?'},
 cre:{n:'Creatinine',u:'µmol/L',lo:[45,59],hi:[84,104],a:/creatinine/i,g:'Kidneys and salts',
  what:'A waste product your kidneys clear.',low:'Often just less muscle, or pregnancy.',high:'Kidneys may be clearing less. Dehydration, a large muscle mass or a meaty meal can also raise it.',ask:'How does this compare with my older results?'},
 k:{n:'Potassium',u:'mmol/L',lo:3.5,hi:5.3,a:/potassium/i,g:'Kidneys and salts',
  what:'A salt that keeps heart and muscles working.',low:'Often from water tablets, vomiting or diarrhoea.',high:'Can come from kidney problems or medicines such as ramipril. A delayed blood sample also raises it falsely. High levels can affect the heart.',ask:'How soon should this be repeated?'},
 na:{n:'Sodium',u:'mmol/L',lo:133,hi:146,a:/sodium/i,g:'Kidneys and salts',
  what:'A salt that controls fluid balance.',low:'Water tablets, some antidepressants and drinking a lot of fluid can lower it.',high:'Usually dehydration.',ask:'Could one of my medicines be the cause?'},
 alt:{n:'Liver enzyme (ALT)',u:'U/L',lo:null,hi:[35,50],a:/\balt\b|alanine/i,g:'Liver and inflammation',
  what:'An enzyme that leaks out when liver cells are irritated.',low:'Not a concern.',high:'Common causes are fatty liver, alcohol, medicines and viral infection.',ask:'Do I need a repeat or a liver scan?'},
 crp:{n:'Inflammation (CRP)',u:'mg/L',lo:null,hi:5,a:/\bcrp\b|c.?reactive/i,g:'Liver and inflammation',
  what:'Rises quickly when there is inflammation or infection.',low:'This is what you want to see.',high:'A small rise is common after a cold. A large rise suggests significant infection or inflammation.',ask:'What do you think is causing it?'}
};
// Values where someone should speak to a clinician the same day, if the lab has not already called.
const TODAY={hb:v=>v<80,plt:v=>v<50,k:v=>v<3||v>=6,na:v=>v<125||v>155,egfr:v=>v<15,wbc:v=>v<1.5||v>30,crp:v=>v>100};

const ABBR={BP:'blood pressure',HR:'heart rate',BMI:'body mass index',OD:'once a day',BD:'twice a day',TDS:'three times a day',QDS:'four times a day',PRN:'only when needed',NOCTE:'at night',MANE:'in the morning',NAD:'nothing abnormal found',FBC:'full blood count',LFT:'liver function test',LFTS:'liver function tests',"U&E":'kidney function and salts test',"U&ES":'kidney function and salts tests',TFT:'thyroid function test',TFTS:'thyroid function tests',"O/E":'on examination',"C/O":'complaining of',"H/O":'history of',"F/U":'follow-up',"R/V":'review',SOB:'short of breath',SOBOE:'short of breath on exertion',URTI:'cold or throat infection',LRTI:'chest infection',UTI:'urine infection',T2DM:'type 2 diabetes',HTN:'high blood pressure',IHD:'heart disease from narrowed arteries',AF:'atrial fibrillation, an irregular heartbeat',CKD:'chronic kidney disease',COPD:'long-term lung disease',GORD:'acid reflux',IBS:'irritable bowel syndrome',IDA:'iron deficiency anaemia',ECG:'heart tracing',MSU:'midstream urine sample',FIT:'stool test for hidden blood',NSAID:'anti-inflammatory such as ibuprofen',PPI:'acid-reducing medicine such as omeprazole',SSRI:'type of antidepressant such as sertraline',ACEI:'blood pressure medicine such as ramipril',DNA:'did not attend',NKDA:'no known drug allergies',SX:'symptoms',TX:'treatment',RX:'prescription',DX:'diagnosis',HX:'history',"2WW":'urgent suspected cancer referral',LMP:'last period',PMH:'past medical history',STAT:'immediately'};

// s: where you can get it. gsl = shops too, p = pharmacy counter, pom = prescription.
const MEDS={
 iron:{n:'Low iron',m:[
  {n:'Ferrous sulfate',how:'Replaces iron. Usually once a day.',se:'Constipation or diarrhoea, tummy pain, feeling sick, dark poo',ck:'Keep well apart from tea, coffee, antacids and levothyroxine.',s:'p'},
  {n:'Ferrous fumarate',how:'Same job, different iron salt. Tablet, capsule or liquid.',se:'Diarrhoea or constipation, stomach pain, heartburn, darker poo',ck:'Swapping to this is a common step if sulfate upsets you. Keep away from children.',s:'p'}]},
 cholesterol:{n:'High cholesterol',m:[
  {n:'Atorvastatin',how:'Cuts cholesterol made in the liver. Once a day, any time.',se:'Headache, feeling sick, indigestion, muscle aches, blocked nose',ck:'Report unexplained muscle pain. Avoid large amounts of grapefruit juice. Not in pregnancy.',s:'pom'},
  {n:'Rosuvastatin',how:'Another strong statin. Once a day.',se:'Headache, dizziness, feeling sick, muscle aches',ck:'Report muscle pain. Keep apart from antacids. Not in pregnancy.',s:'pom'},
  {n:'Ezetimibe',how:'Blocks cholesterol from food. Used with a statin or if statins do not suit.',se:'Headache, tummy upset, wind, tiredness',ck:'Check first if you have liver problems.',s:'pom'}]},
 bp:{n:'High blood pressure',m:[
  {n:'Amlodipine',how:'Relaxes blood vessels. Once a day.',se:'Swollen ankles, flushing, headache, dizziness',ck:'Large amounts of grapefruit can increase its effect.',s:'pom'},
  {n:'Ramipril',how:'ACE inhibitor that relaxes vessels and protects kidneys.',se:'Dry tickly cough, dizziness',ck:'Not in pregnancy. Needs kidney and potassium blood tests. Swollen lips or face: call 999.',s:'pom'},
  {n:'Losartan',how:'Works like ramipril and is often used if the cough is a problem.',se:'Dizziness, tiredness, headache, swollen ankles',ck:'Not in pregnancy. Needs kidney and potassium blood tests.',s:'pom'},
  {n:'Indapamide',how:'Water tablet, usually taken in the morning.',se:'Bumpy red rash, headache, dizziness. More peeing at first',ck:'Can lower sodium and potassium.',s:'pom'}]},
 diabetes:{n:'Type 2 diabetes',m:[
  {n:'Metformin',how:'Helps your body use insulin. Taken with food.',se:'Feeling sick, diarrhoea, loss of appetite, change in taste',ck:'Can lower B12 over time. Pause advice applies if you are vomiting or dehydrated: ask 111 or your GP.',s:'pom'},
  {n:'Dapagliflozin',how:'Makes kidneys pass sugar into urine. Also helps heart and kidneys.',se:'Thrush, back pain, peeing more, low blood sugar',ck:'Rarely causes ketoacidosis. Get urgent help for vomiting, tummy pain or fast breathing.',s:'pom'},
  {n:'Gliclazide',how:'Makes the pancreas release more insulin. Taken with meals.',se:'Low blood sugar (a hypo), stomach pain, diarrhoea',ck:'Know the signs of a hypo. Drivers have extra rules to follow.',s:'pom'}]},
 thyroid:{n:'Underactive thyroid',m:[
  {n:'Levothyroxine',how:'Replaces thyroid hormone. Once a day on an empty stomach, before breakfast.',se:'Trouble sleeping, headache, sweating, feeling anxious',ck:'Keep iron and calcium at least 4 hours apart. Needs regular TSH tests.',s:'pom'}]},
 pain:{n:'Pain and fever',m:[
  {n:'Paracetamol',how:'Eases mild to moderate pain and fever.',se:'Rare at the right dose',ck:'Check cold and flu products, as many already contain it. Too much is dangerous even if you feel well.',s:'gsl'},
  {n:'Ibuprofen',how:'Anti-inflammatory, good for swelling, period and muscle pain. Take with food.',se:'Indigestion, feeling sick, headache, rash',ck:'Avoid with stomach ulcers, kidney or heart failure, or in pregnancy unless told to. Can worsen some asthma.',s:'gsl'},
  {n:'Co-codamol',how:'Paracetamol plus codeine for stronger pain, short term.',se:'Constipation, sleepiness, feeling sick',ck:'Contains paracetamol. Codeine can be addictive after more than 3 days. Do not drive if drowsy.',s:'p',x:'Low strength at the pharmacy counter, higher strengths by prescription'}]},
 reflux:{n:'Heartburn and reflux',m:[
  {n:'Omeprazole',how:'Turns down stomach acid. Once a day before food.',se:'Headache, stomach pain, feeling sick, constipation or diarrhoea',ck:'See a GP for trouble swallowing, weight loss or symptoms lasting over 3 weeks.',s:'gsl',x:'Short courses in shops and pharmacies, longer use by prescription'},
  {n:'Famotidine',how:'Reduces acid a different way.',se:'Headache, dizziness, bowel changes',ck:'Dose may need lowering with kidney problems.',s:'pom'},
  {n:'Alginate (such as Gaviscon)',how:'Forms a raft on top of stomach acid. After meals and at bedtime.',se:'Most people get none',ck:'Some are high in salt. Keep about 2 hours apart from other medicines.',s:'gsl'}]},
 hayfever:{n:'Hay fever and allergy',m:[
  {n:'Cetirizine',how:'Once-a-day antihistamine, usually non-drowsy.',se:'Feeling sleepy, headache, dizziness, dry mouth',ck:'Ask first if you have kidney problems.',s:'gsl'},
  {n:'Loratadine',how:'Once-a-day antihistamine, usually non-drowsy.',se:'Feeling sleepy',ck:'Ask first if you have liver problems.',s:'gsl'},
  {n:'Chlorphenamine',how:'Older, short-acting antihistamine, useful for itch at night.',se:'Drowsiness, dry mouth',ck:'Do not drive if sleepy. Alcohol makes it worse.',s:'p'},
  {n:'Beclometasone nasal spray',how:'Steroid spray for a blocked nose. Works best used daily.',se:'Headache, dry or painful nose, nosebleeds, change in smell',ck:'Takes several days to work fully.',s:'p'}]},
 mood:{n:'Depression and anxiety',m:[
  {n:'Sertraline',how:'SSRI. Once a day. Takes a few weeks to help.',se:'Headache, feeling sick, diarrhoea, poor sleep, sexual problems',ck:'Do not stop suddenly. If you feel worse or unsafe, call 111 and choose the mental health option, or 999.',s:'pom'},
  {n:'Citalopram',how:'SSRI. Once a day.',se:'Headache, feeling sick, sweating, dry mouth, poor sleep, sexual problems',ck:'Can affect heart rhythm at higher doses. Do not stop suddenly.',s:'pom'},
  {n:'Mirtazapine',how:'Works differently and is taken at bedtime. Can help sleep.',se:'Sleepiness, bigger appetite, weight gain, dry mouth',ck:'Report a sore throat with fever quickly. Do not stop suddenly.',s:'pom'}]},
 uti:{n:'Urine infection',m:[
  {n:'Nitrofurantoin',how:'Antibiotic, taken with food. Usually a 3-day course for women.',se:'Feeling sick, diarrhoea, headache, dark yellow or brown pee',ck:'Not suitable with poor kidney function.',s:'pf'},
  {n:'Trimethoprim',how:'Antibiotic, used if resistance is unlikely.',se:'Itching or mild rash, feeling sick',ck:'Can raise potassium, especially with ramipril or losartan. Not usually in early pregnancy.',s:'pom'}]}
};
const SUPPLY={gsl:'Shops, supermarkets and pharmacies',p:'Pharmacy counter, no prescription needed',pom:'Prescription only',pf:'Prescription, or free assessment through Pharmacy First for women 16 to 64 in England'};
// Pairs worth asking about: [first list, second list, message]
const CLASH=[
 [['Paracetamol'],['Co-codamol'],'Both contain paracetamol. Taking them together can cause an overdose.','stop'],
 [['Ibuprofen'],['Ramipril','Losartan','Indapamide'],'Ibuprofen can strain the kidneys and weaken this blood pressure medicine.','ask'],
 [['Ibuprofen'],['Sertraline','Citalopram'],'Together these raise the risk of stomach bleeding.','ask'],
 [['Ferrous sulfate','Ferrous fumarate'],['Levothyroxine'],'Iron stops levothyroxine being absorbed. They are usually taken at least 4 hours apart.','space'],
 [['Alginate (such as Gaviscon)'],['Levothyroxine','Rosuvastatin','Ferrous sulfate','Ferrous fumarate'],'Antacid products can block absorption. Leave a gap between them.','space'],
 [['Ibuprofen'],['Metformin'],'Ibuprofen can affect the kidneys, which matters with metformin.','ask'],
 [['Ibuprofen'],['Mirtazapine'],'The NHS lists these as medicines that may not mix well.','ask'],
 [['Omeprazole'],['Levothyroxine'],'Omeprazole may stop levothyroxine working as well. Your thyroid test may need repeating.','ask'],
 [['Omeprazole'],['Famotidine'],'Both cut stomach acid. They are not usually needed together.','ask'],
 [['Sertraline'],['Levothyroxine'],'Sertraline may affect how well levothyroxine works.','ask'],
 [['Alginate (such as Gaviscon)'],['Cetirizine','Loratadine','Chlorphenamine','Nitrofurantoin'],'Gaviscon can affect how this medicine is absorbed. Leave a gap of 2 hours, or ask a pharmacist.','space'],
 [['Gliclazide'],['Dapagliflozin'],'Often prescribed together, but low blood sugar is more likely.','ask'],
 [['Omeprazole'],['Citalopram'],'Omeprazole can raise citalopram levels, so the dose may need checking.','ask'],
 [['Ramipril'],['Losartan'],'These do a similar job and are not usually taken together.','stop'],
 [['Trimethoprim'],['Ramipril','Losartan'],'Together these can push potassium too high.','ask'],
 [['Trimethoprim'],['Metformin'],'Trimethoprim can raise metformin levels, mainly when kidneys are weak.','ask'],
 [['Atorvastatin'],['Rosuvastatin'],'Both are statins. Only one is normally used.','stop'],
 [['Sertraline'],['Citalopram'],'Both are SSRIs. Together they risk serotonin syndrome.','stop'],
 [['Mirtazapine'],['Sertraline','Citalopram'],'Sometimes prescribed together by a specialist, but needs supervision.','ask'],
 [['Cetirizine'],['Loratadine','Chlorphenamine'],'Both are antihistamines, so you may be doubling up.','ask'],
 [['Loratadine'],['Chlorphenamine'],'Both are antihistamines, so you may be doubling up.','ask'],
 [['Chlorphenamine'],['Co-codamol','Mirtazapine'],'Both cause drowsiness. Do not drive or drink alcohol.','ask'],
 [['Ferrous sulfate'],['Ferrous fumarate'],'Both are iron. Only one is normally used.','stop'],
 [['Indapamide'],['Sertraline','Citalopram'],'Together these can lower sodium, especially in older people.','ask']
];
const slug=n=>/^(Famotidine|Chlorphenamine)$/.test(n)?'':n.startsWith('Alginate')?'gaviscon':n.toLowerCase().replace(/ /g,'-')+(/^(Paracetamol|Ibuprofen|Co-codamol)$/.test(n)?'-for-adults':'');
