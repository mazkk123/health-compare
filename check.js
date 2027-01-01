// Possible causes for a described problem. Every cause, sign and "get help" line comes from the linked NHS page, January 2027.
const CHECK=(()=>{
const SYM={
 fever:['High temperature',/fever|high temp|temperature|feverish|hot and cold|shiver/],
 tired:['Very tired',/tired|exhaust|fatigue|no energy|worn out|drained|lethargic/],
 cough:['Cough',/cough/],
 phlegm:['Coughing up mucus',/phlegm|mucus|chesty/],
 wheeze:['Wheezing',/wheez|whistling/],
 breath:['Short of breath',/short(ness)? of breath|breathless|out of breath/],
 tight:['Tight chest',/tight(ness)?( in)?( my| the)? chest|chest (feels |is )?tight/],
 nose:['Blocked or runny nose',/(block|runn|stuff|congest)\w*[^.,]{0,12}nose|nose[^.,]{0,14}(block|runn|stuff)|congested|snotty/],
 sneeze:['Sneezing',/sneez/],
 itchyeye:['Itchy or watery eyes',/(itch|water)\w*[^.,]{0,12}eyes?|eyes?[^.,]{0,14}(itch|water)/],
 throat:['Sore throat',/(sore|painful|scratchy)[^.,]{0,10}throat|throat[^.,]{0,14}(sore|hurt|pain)|hurts to swallow/],
 glands:['Swollen neck glands',/gland|tonsil/],
 aches:['Aching body',/(body|muscle)s? ?(ache|pain)|aching (all over|body|muscles)|achy/],
 sudden:['Came on very quickly',/came on (very )?(quick|sudden|fast)|suddenly/],
 face:['Pain in cheeks or forehead',/sinus|(pain|press|sore|tender)\w*[^.,]{0,20}(cheek|forehead|face)|(cheek|face|forehead)s?[^.,]{0,14}(pain|hurt|press|sore)/],
 smell:['Lost smell or taste',/(los|no )[^.,]{0,18}(smell|taste)|can'?t (smell|taste)/],
 head:['Headache',/head ?ache|migraine|(pain in|hurts?)[^.,]{0,10} head\b|my head (hurts|is pounding|aches)/],
 throb:['Throbbing, on one side',/throb|pounding|one side of (my |the )?head/],
 band:['Tight band around the head',/(band|press|tight)\w*[^.,]{0,18}head|both sides of (my |the )?head/],
 light:['Light or sound hurts',/(light|noise|sound)s? (hurt|sensitiv|bother)|sensitiv\w* to (light|sound|noise)/],
 sick:['Feeling or being sick',/nause|vomit|being sick|feel(ing)? sick|throwing up|threw up|been sick|\bsick (after|all|every|and|since)/],
 diar:['Diarrhoea',/diarrh|loose (stool|poo)|runny poo|the runs/],
 constip:['Hard poo or going less often',/constipat|(hard|lumpy) (poo|stool)|can'?t poo|not poo|straining/],
 tummy:['Tummy pain',/(tummy|stomach|abdom\w*|belly)[^.,]{0,14}(pain|ache|cramp|hurt|sore)|(pain|cramp)s?[^.,]{0,14}(tummy|stomach|abdom|belly)|stomach ?ache/],
 lowright:['Pain low on the right side',/(lower|low|bottom)[^.,]{0,10}right/],
 upper:['Pain high in the tummy',/(upper|top)[^.,]{0,14}(tummy|stomach|abdom|belly)|under (my |the )?ribs/],
 bloat:['Bloating',/bloat|full of wind|gassy/],
 burn:['Burning in the chest after food',/heart ?burn|acid reflux|reflux|burning[^.,]{0,14}chest|indigestion/],
 sour:['Sour taste in the mouth',/sour|acid[^.,]{0,10}(mouth|throat)|bitter/],
 food:['After food that may have been off',/(dodgy|bad|off|undercooked) (food|chicken|meat|takeaway)|food poison|after (eating )?(a |the )?takeaway/],
 pee:['Burning or stinging when peeing',/(burn|sting|hurt|pain)\w*[^.,]{0,16}(pee|wee|urinat)|cystitis|\buti\b|(urine|water) infection/],
 freq:['Peeing more often',/(pee|wee|urinat)\w*[^.,]{0,12}(often|a lot|more|constant)|keep (needing|going) to (the )?(pee|wee|toilet)|frequent(ly)? (pee|wee|urinat)/],
 flank:['Pain in the side or under the ribs at the back',/flank|kidney pain|pain[^.,]{0,10} my side|back[^.,]{0,10} under (my |the )?ribs/],
 thirst:['Very thirsty',/thirst/],
 weight:['Losing weight without trying',/los(t|ing)[^.,]{0,10}weight|weight loss/],
 gain:['Putting on weight',/weight gain|(gain|put)\w*[^.,]{0,10}weight/],
 cold:['Feeling the cold',/(feel(ing)?|always) (the )?cold\b(?! and)|sensitive to cold/],
 pale:['Paler than usual',/\bpale/],
 palp:['Noticeable heartbeats',/palpitation|heart (is )?(racing|pounding|flutter)/],
 heavy:['Heavy periods',/heavy period/],
 period:['Cramps around a period',/period (pain|cramp)|(pain|cramp)\w*[^.,]{0,16}period/],
 low:['Low mood',/depress|low mood|feel(ing)? (very )?(low|down|hopeless|sad)|lost interest|tearful/],
 worry:['Constant worry',/anxi|worr(y|ied|ying) (all|a lot|constant|about everything)|panic|on edge/],
 sleep:['Trouble sleeping',/insomnia|(can'?t|cannot|trouble|hard to|difficulty|not|bad)\s?(get(ting)? to |fall(ing)? a?)?sleep|wak(e|ing)( up)? (early|in the night|at night)/],
 back:['Back pain',/back ?(ache|pain)|(lower|my) back[^.,]{0,14}(hurt|pain|ache|sore|stiff)|pain[^.,]{0,14} back\b/],
 leg:['Pain, tingling or numbness down one leg',/sciatica|(down|in)( the back of)? (my |one |the )?(left |right )?leg/],
 injury:['Twisted or injured it',/twist|sprain|strain(ed)? (my|a)|pulled (a )?muscle|injur|fell\b|rolled my/],
 swell:['Swelling or bruising',/swell|swollen|bruis/],
 joint:['Joint pain or stiffness',/(joint|knee|hip|finger|hand|ankle|wrist|elbow|shoulder)s?[^.,]{0,16}(pain|hurt|ache|stiff|sore)|(pain|stiff|sore)\w*[^.,]{0,14}(joint|knee|hip|finger|hand|ankle|wrist|elbow|shoulder)|arthritis/],
 toe:['Sudden pain in the big toe',/big toe|gout/],
 rash:['Rash',/rash|hives|welts|spots on|blotch/],
 itch:['Itchy skin',/itch\w*(?![^.,]{0,12}eye)/],
 dry:['Dry, cracked skin',/eczema|(dry|crack|flak|scal)\w*[^.,]{0,16}skin|skin[^.,]{0,14}(dry|crack|flak|scal)/],
 raised:['Raised bumps or patches',/hives|welts|raised/],
 contact:['After touching something new',/new (soap|detergent|cream|perfume|jewel|washing)|after (touching|using)/],
 ring:['Ring-shaped rash',/ring ?worm|ring[- ]shape|circular/],
 crust:['Golden crusty sores',/impetigo|crust/],
 strip:['Painful blisters on one side',/shingles|blister[^.,]{0,24}(one side|strip|band)|(one side|strip|band)[^.,]{0,24}blister/],
 hotskin:['Hot, painful, swollen skin',/cellulitis|skin[^.,]{0,20}(hot|swollen)|hot[^.,]{0,16}skin/],
 ear:['Earache',/ear ?ache|ears?[^.,]{0,14}(pain|hurt|ache|infect)|(pain|ache)\w*[^.,]{0,10} ears?\b/],
 deaf:['Blocked ear or muffled hearing',/ears?[^.,]{0,14}(block|muffl)|block\w*[^.,]{0,10} ears?\b|ear ?wax|can'?t hear/],
 spin:['Spinning or dizzy',/dizz|vertigo|spinning|light-?headed/],
 redeye:['Red, sticky or gritty eyes',/conjunctivitis|pink eye|(red|sticky|gritty|gunky)[^.,]{0,12} eyes?|eyes?[^.,]{0,14}(red|sticky|gritty|gunk)/],
 discharge:['Itching or white discharge',/thrush|discharge/]};
const P='Paracetamol',I='Ibuprofen',C=(n,u,s,need,t,see,h,m=[],o={})=>({n,u:'https://www.nhs.uk/'+u+'/',s,need,t,see,h,m,...o});
// s: signs and how strongly each points here. need: at least one must be present. h: what usually helps. o.max/o.min: 1 short, 2 long-lasting.
const LIST=[
C('Common cold','conditions/common-cold',{nose:3,sneeze:2,throat:2,cough:1,tired:1,aches:.5,fever:.5,smell:.5},['nose','sneeze','throat'],'Comes on over 2 to 3 days with a blocked nose, sneezing and sore throat.','See a GP if it gets worse, or is no better after 10 days.','Rest and fluids. Most people do not need a GP.',[P,I],{max:1}),
C('Flu','conditions/flu',{fever:3,aches:3,sudden:2,tired:1.5,cough:1,head:1,throat:.5},['fever','aches'],'Comes on fast, with a high temperature and an aching body.','Call 111 or your GP if you are 65 or over, pregnant or have a long-term condition.','Rest and fluids.',[P,I],{max:1}),
C('COVID-19','conditions/covid-19',{cough:2,smell:3,fever:2,tired:1,breath:1,aches:1,throat:1,head:.5,nose:.5},['cough','smell','fever'],'A new continuous cough, high temperature, or a change in smell or taste.','Call 111 if it gets worse, or a high temperature lasts 5 days.','Rest and fluids, and stay away from others while unwell.',[P,I],{max:1}),
C('Sinusitis','conditions/sinusitis-sinus-infection',{face:4,nose:2,smell:1,head:1,fever:.5,phlegm:.5},['face'],'Pain around the cheeks, eyes or forehead, often after a cold.','See a GP if no better after 3 weeks. Call 111 if very unwell.','Rest, fluids and a salt water nose rinse. A pharmacist can treat ages 12 and over.',[P,I]),
C('Sore throat or tonsillitis','conditions/tonsillitis',{throat:3,glands:3,fever:1,head:.5,tired:.5,sick:.5},['throat','glands'],'Pain when swallowing, with swollen tonsils or neck glands.','See a GP if no better after a week. Call 999 if you cannot swallow or breathe.','Cool drinks and soft foods. A pharmacist can treat ages 5 and over.',[P,I]),
C('Hay fever','conditions/hay-fever',{itchyeye:4,sneeze:3,nose:1.5,itch:.5,cough:.5,head:.5,tired:.5},['itchyeye','sneeze'],'Itchy eyes, throat or nose, mostly from late March to September.','See a GP if pharmacy medicines do not help.','Avoid pollen where you can. A pharmacist can suggest a tablet or spray.',['Cetirizine','Loratadine','Beclometasone nasal spray']),
C('Chest infection','conditions/chest-infection',{phlegm:4,cough:2,fever:1,breath:1,wheeze:1,tired:.5,aches:.5},['cough','phlegm'],'A chesty cough, often after a cold or flu. Usually better in 7 to 10 days.','Call 111 if you are short of breath, have chest pain or cough up flecks of blood.','Rest and fluids. See a GP if the cough lasts 3 weeks or you are 65 or over.',[P,I]),
C('Pneumonia','conditions/pneumonia',{breath:3,fever:2,cough:2,phlegm:1,wheeze:.5,aches:.5,tired:.5},['breath','cough'],'A cough with breathlessness, high temperature or chest pain.','Call 111 today. Call 999 if you struggle to breathe or feel confused.','Needs checking by a doctor.',[],{u1:1,min2:['breath','fever','cough']}),
C('Asthma','conditions/asthma',{wheeze:4,tight:3,breath:2,cough:1},['wheeze','tight','breath'],'Comes and goes, often worse at night or early morning.','Call 999 for an attack that gets worse, or if you have no inhaler.','See a GP for breathing tests.'),
C('Tension headache','conditions/tension-headaches',{head:2.5,band:3},['head','band'],'Pressure on both sides of the head. You can usually carry on with your day.','See a GP if you get them several times a week.','Rest, water and relaxing. Do not use painkillers on many days a week.',[P,I]),
C('Migraine','conditions/migraine',{head:2,throb:3,light:3,sick:1.5,tired:.5},['head','throb'],'Throbbing, often on one side, with sickness or light hurting.','Call 111 if it lasts over 72 hours or you are pregnant.','Rest in a dark, quiet room.',[P,I]),
C('Heartburn and acid reflux','conditions/heartburn-and-acid-reflux',{burn:4,sour:3,bloat:.5,cough:.5,upper:.5},['burn','sour'],'Burning after eating, bending or lying down, with a sour taste.','Call 999 for chest pain that spreads or comes with sweating or breathlessness. See a GP if food gets stuck or it happens most days.','Smaller meals and raising the head of your bed.',['Alginate (such as Gaviscon)','Omeprazole']),
C('Indigestion','conditions/indigestion',{burn:2.5,bloat:2,upper:2,sick:1,tummy:2},['burn','bloat','upper','tummy'],'Discomfort high in the tummy and feeling full after eating.','Call 111 if it hurts to swallow or there is blood in your vomit or poo.','Smaller meals. Avoid ibuprofen, which can make it worse.',['Alginate (such as Gaviscon)','Omeprazole']),
C('Stomach ulcer','conditions/stomach-ulcer',{upper:3,tummy:1.5,burn:1,bloat:.5,sick:.5},['upper','tummy'],'Burning pain high in the tummy, often worse at night.','Call 999 for black sticky poo or vomit with blood. Call 111 if the pain is getting worse.','Needs a GP. Avoid ibuprofen.'),
C('Gallstones','conditions/gallstones',{upper:3,tummy:1.5,sick:1},['upper'],'Strong, steady pain in the middle or under the right ribs for over 30 minutes.','Call 111 for pain over 30 minutes. Call 999 if your skin or eyes look yellow, or the pain is sudden and severe.','Needs a GP.'),
C('Stomach bug','symptoms/diarrhoea-and-vomiting',{diar:3.5,sick:2.5,tummy:1,fever:.5},['diar','sick'],'Diarrhoea, being sick, or both.','Call 999 for blood or green vomit, or a stiff neck. Call 111 if you cannot keep fluids down.','Small sips of water often. A pharmacist can suggest rehydration sachets.',[P],{max:1}),
C('Food poisoning','conditions/food-poisoning',{food:4,sick:2,diar:2,tummy:1,fever:1},['food','diar'],'Starts within hours or a few days of eating the food.','Call 999 for blood or green vomit. Call 111 if you stay dehydrated.','Small sips of water often. Usually better within a week.',[],{max:1}),
C('Appendicitis','conditions/appendicitis',{lowright:5,tummy:2,sick:1,fever:1},['lowright','tummy'],'Starts near the belly button, then moves low on the right and gets worse.','Call 111 now if the pain is getting worse. Call 999 if it is severe.','Do not wait for a GP message.',[],{u1:1,max:1}),
C('Constipation','conditions/constipation',{constip:4,bloat:1,tummy:1,sick:.5},['constip'],'Fewer than 3 poos a week, or hard and painful to pass.','See a GP if there is blood, weight loss or it is not improving.','More fibre, fluids and moving about. A pharmacist can suggest a laxative.'),
C('Irritable bowel syndrome','conditions/irritable-bowel-syndrome-ibs',{bloat:2.5,tummy:2,diar:1.5,constip:1.5},['tummy','bloat'],'Cramps, bloating, diarrhoea or constipation that come and go.','See a GP soon for blood in your poo, a lump or weight loss.','A GP can check for other causes first.',[],{min:2}),
C('Urine infection','conditions/urinary-tract-infections-utis',{pee:4,freq:2.5,tummy:.5},['pee','freq'],'Burning when you pee, going more often, or cloudy pee.','Call 111 for a high temperature, pain in your back or side, or blood in your pee.','Drink plenty. A pharmacist can treat women aged 16 to 64. Everyone else should see a GP.',[P]),
C('Kidney infection','conditions/kidney-infection',{flank:4,fever:2,pee:1.5,freq:1,sick:1,back:.5},['flank','pee'],'Pain in the side or back with a high temperature and feeling sick.','Call 111 or your GP today. Call 999 if confused or drowsy.','Needs antibiotics quickly.',[],{u1:1,min2:['flank','fever','pee']}),
C('Thrush','conditions/thrush-in-men-and-women',{discharge:4,itch:1,pee:1},['discharge'],'Itching with a thick white discharge.','See a GP if it is your first time, or you are pregnant, under 16 or over 60.','A pharmacist can sell treatment if you have had it before.'),
C('Period pain','symptoms/period-pain',{period:4,tummy:1,back:.5,heavy:1},['period'],'Cramps at the start of a period that can spread to the back and thighs.','Call 111 if it is severe and painkillers do not help. See a GP if it is getting worse.','A heat pad and gentle exercise.',[I,P]),
C('Type 2 diabetes','conditions/type-2-diabetes',{thirst:4,freq:2.5,tired:1.5,weight:2},['thirst','freq'],'Very thirsty, peeing a lot, tired or losing weight.','Ask a GP for a blood test. Call 111 today if you also feel sick, drowsy or breathe fast.','A simple HbA1c blood test can check.',[],{lab:['a1c','high']}),
C('Low iron (anaemia)','conditions/iron-deficiency-anaemia',{tired:2.5,pale:2.5,breath:1.5,palp:1.5,heavy:2,head:.5},['tired','pale','heavy'],'Tired, pale and breathless, often with heavy periods.','See a GP to find the cause.','Get a blood test before buying iron.',[],{min:2,lab:['fer','low'],lab2:['hb','low']}),
C('Underactive thyroid','conditions/underactive-thyroid-hypothyroidism',{tired:2,cold:3,gain:2.5,low:1,constip:1,dry:.5},['tired','cold','gain'],'Tired, cold and putting on weight, slowly over time.','See a GP for a thyroid blood test.','Treated with a daily tablet from your GP.',[],{min:2,lab:['tsh','high']}),
C('Depression','mental-health/conditions/depression-in-adults',{low:4,sleep:1,tired:1,worry:.5},['low'],'Low mood or no interest in things for more than 2 weeks.','If you might harm yourself, call 999, or 111 and choose mental health.','See a GP, or refer yourself to NHS talking therapies.'),
C('Anxiety','mental-health/conditions/generalised-anxiety-disorder-gad',{worry:4,sleep:1,palp:1.5,tired:.5,low:.5},['worry','palp'],'Worry that is hard to control and affects your day.','See a GP if it affects your daily life.','You can refer yourself to NHS talking therapies.'),
C('Insomnia','conditions/insomnia',{sleep:4,tired:1.5},['sleep'],'Regularly hard to fall asleep or stay asleep.','See a GP if it has lasted months or you cannot cope.','A regular bedtime and no screens or caffeine late on.'),
C('Back strain','conditions/back-pain',{back:3.5,injury:1},['back'],'Aching back with no numbness. Often better within weeks.','Call 999 for numbness around your bottom or genitals, weak legs, or trouble peeing.','Keep moving. Ask a pharmacist about painkillers.',[I]),
C('Sciatica','conditions/sciatica',{leg:4,back:1.5},['leg'],'Sharp pain, tingling or numbness down the back of one leg.','Call 999 if it is in both legs, or you have numbness or trouble peeing.','Stay active and use heat. Paracetamol is unlikely to help.'),
C('Sprain or strain','conditions/sprains-and-strains',{injury:4,swell:2,joint:1},['injury'],'Pain, swelling or bruising after a twist or injury.','Call 999 if it looks bent, is numb or you heard a crack. Call 111 if you cannot put weight on it.','Rest, ice and a bandage for 2 to 3 days.',[P,I]),
C('Osteoarthritis','conditions/osteoarthritis',{joint:3,swell:.5},['joint'],'Joint pain and stiffness that comes and goes over months.','See a GP if it does not go away.','Regular gentle exercise.',[I,P],{min:2}),
C('Gout','conditions/gout',{toe:4,joint:1.5,swell:1.5,sudden:1},['toe','joint'],'Sudden severe pain in one joint, often the big toe, which is hot and swollen.','Call 111 if you also have a high temperature or feel sick.','See a GP the first time.',[I]),
C('Eczema','conditions/atopic-eczema',{dry:3.5,itch:2,rash:1},['dry','itch'],'Itchy, dry, cracked skin, often on elbows, knees or hands.','Call 111 if it is crusty, leaking, hot or painful.','Moisturise at least twice a day.'),
C('Contact dermatitis','conditions/contact-dermatitis',{contact:4,itch:1.5,rash:1.5,dry:1.5},['contact','rash','dry'],'An itchy reaction within hours or days of touching something.','See a GP if it keeps coming back.','Avoid the cause. A pharmacist can suggest a moisturiser.'),
C('Hives','conditions/hives',{raised:3.5,rash:2,itch:2,swell:.5},['raised','rash'],'Raised, itchy bumps or patches, often from an allergy.','Call 999 for swollen lips, mouth or throat, or trouble breathing.','A pharmacist can advise on an antihistamine.',['Cetirizine','Loratadine','Chlorphenamine']),
C('Ringworm','conditions/ringworm',{ring:5,rash:1,itch:1,dry:.5},['ring'],'A scaly rash, usually ring-shaped.','See a GP if it is on your scalp or treatment does not work.','A pharmacist can suggest an antifungal cream.'),
C('Impetigo','conditions/impetigo',{crust:5,rash:.5,itch:.5},['crust'],'Sores that burst and leave golden-brown crusts.','See a GP if it gets worse after treatment.','A pharmacist can treat ages 1 and over.'),
C('Shingles','conditions/shingles',{strip:5,rash:1,head:.5,fever:.5},['strip'],'Tingling or pain, then a blistering rash on one side.','Call 111 if it is near your eye or nose, or you are pregnant.','See a pharmacist within 3 days of the rash. They can treat ages 18 and over.',[P],{u1:0}),
C('Cellulitis','conditions/cellulitis',{hotskin:5,swell:1,fever:1},['hotskin'],'A patch of skin that is painful, hot and swollen.','Call 111 or your GP today. Call 999 if shivery, confused or faint.','Needs antibiotics quickly.',[],{u1:1}),
C('Ear infection','conditions/ear-infections',{ear:4,fever:1,deaf:1,spin:.5},['ear'],'Ear pain that starts quickly, sometimes with discharge.','Call 111 if it swells, leaks fluid or your hearing changes. See a GP after 3 days.','Most get better on their own.',[P,I]),
C('Earwax build-up','conditions/earwax-build-up',{deaf:4,ear:1,spin:.5},['deaf'],'A blocked, muffled ear.','See your surgery if it has not cleared after 5 days.','2 to 3 drops of olive oil in the ear. A pharmacist can advise.'),
C('Vertigo','conditions/vertigo',{spin:4,sick:1},['spin'],'Feels like you or the room is spinning.','Call 999 if it comes with a sudden severe headache, weakness, or trouble speaking or seeing.','See a GP if it does not go away or keeps coming back.'),
C('Conjunctivitis','conditions/conjunctivitis',{redeye:4.5,itchyeye:1.5},['redeye'],'Red, gritty or sticky eyes, usually both.','Call 111 for eye pain, light hurting or a change in sight.','Clean your eyelids with cooled boiled water. A pharmacist can suggest drops.')];
// Phones type curly apostrophes, so straighten them before any test.
const str=t=>t.toLowerCase().replace(/[’‘`]/g,"'");
// For emergencies, drop only short denials such as "no chest pain," so a real warning is never lost.
const deny=t=>str(t).replace(/\b(no|don'?t have|do not have|haven'?t got)( any| a)?( \w+){1,2}(?=\s*([.,;\n]|$|\b(and|but|just|or)\b))/g,' ');
const clean=t=>t.toLowerCase().replace(/[’‘]/g,"'").replace(/\b(no|without|don'?t have( a| any)?|do not have( a| any)?|haven'?t (got|had)( a| any)?)\b(?! (energy|taste|smell|sense|interest))[^.,;\n]*?(?=[.,;\n]|\bbut\b|$)/g,' ');
const found=(text,extra=[])=>{const t=clean(text),f=new Set(extra);for(const k in SYM)if(SYM[k][1].test(t))f.add(k);return f};
// Emergencies and same-day signs typed in the person's own words.
const NOW=/(vomit|throw|threw|spit|cough|bring)\w*[^.,]{0,12}blood|want to die|no feeling[^.,]{0,24}(genital|groin|bottom|legs)|worst headache|sudden(ly)?,? (severe|extreme|agonising)[^.,]{0,10}head|thunderclap|blue (lips|skin)|lips (are |have )?(gone |turned )?(blue|swollen|swelling)|throat (is )?(closing|swelling)|(tongue|face) (is )?swelling|can'?t (swallow|stay awake|wake)|numb\w*[^.,]{0,20}(genital|groin|bottom|bum|both legs)|(weak|numb)\w*[^.,]{0,10}both legs|(can'?t|cannot) (pee|wee|urinate)|black,? (sticky|tarry)|coffee ground|stiff neck|collaps|passed out|fainted|heart attack|stroke|arm (is |has gone )?(weak|numb)|(pain|tight)\w*[^.,]{0,20}(in|across|my)[^.,]{0,8}chest|chest (really )?hurts|poisoned|took too (much|many)/i;
const SOON=/blood in[^.,]{0,8}(pee|wee|urine|poo|stool)|(pee|poo)ing blood|yellow (skin|eyes)|(eyes?|skin)[^.,]{0,10}yellow|eye pain|pain in[^.,]{0,8}eyes?|(blur|doubl|los)\w*[^.,]{0,12}(vision|sight)|short(ness)? of breath|breathless|(calf|one leg)[^.,]{0,16}(swollen|swelling|swell)|(swollen|swelling)[^.,]{0,12}(calf|one leg)|testic|hurts? (to|when)[^.,]{0,10}breath|severe|unbearable|agony|excruciating|very high (fever|temp)/i;
const GP=/\blump|los(t|ing)[^.,]{0,10}weight|weight loss|hard to swallow|difficulty swallowing|food (gets )?stuck|mole/i;
const KID=/\b(my|our|a) (\w+ )?(baby|toddler|child|son|daughter|kid|newborn|grandson|granddaughter)\b|\b([1-9]|1[0-5])[- ]?(year|yr|month|week)s?[- ]old/i;
// The person named it themselves.
const NAMED={'Common cold':/\b(a|the|bad|head|heavy|have) cold\b/,'Flu':/\bflu\b/,'COVID-19':/covid/,'Hay fever':/hay ?fever|pollen/,'Asthma':/asthma/,'Migraine':/migraine/,'Irritable bowel syndrome':/\bibs\b|irritable bowel/,'Gallstones':/gall ?stone|gall ?bladder/,'Stomach ulcer':/ulcer/,'Chest infection':/chest infection/,'Type 2 diabetes':/diabet/,'Low iron (anaemia)':/an(a)?emi|low iron/,'Underactive thyroid':/thyroid/,'Kidney infection':/kidney/,'Stomach bug':/stomach bug|tummy bug|norovirus/,'Pneumonia':/pneumonia/,'Appendicitis':/appendi/,'Sinusitis':/sinus/,'Cellulitis':/cellulitis/,'Osteoarthritis':/arthritis/};
function run(text,{extra=[],no=[],long=0,lab={}}={}){
 const f=found(text,extra),out=[];
 for(const c of LIST){
  const hit=Object.keys(c.s).filter(k=>f.has(k)),l=[c.lab,c.lab2].filter(x=>x&&lab[x[0]]==x[1]);
  const nm=NAMED[c.n]?.test(clean(text));if(!nm&&!c.need.some(k=>f.has(k)))continue;
  let sc=hit.reduce((a,k)=>a+c.s[k],0)+2*l.length+(nm?3:0)-no.filter(k=>c.s[k]>=2).length*1.5;
  if(!nm&&c.min2&&hit.filter(k=>c.min2.includes(k)).length<2)continue;
  if(c.max&&long)sc-=3;if(c.min==2)sc+=long?1:-1.5;
  if(sc>=1.5)out.push({...c,hit:hit.map(k=>SYM[k][0]),labs:l.map(x=>x[0]),sc})}
 out.sort((a,b)=>b.sc-a.sc);
 // Questions that would best tell the leading causes apart.
 const q={};out.slice(0,5).forEach((c,i)=>{for(const k in c.s)if(c.s[k]>=2&&!f.has(k)&&!no.includes(k))q[k]=(q[k]||0)+c.s[k]/(i+1)});
 return{list:out,ask:Object.keys(q).sort((a,b)=>q[b]-q[a]).slice(0,4).map(k=>[k,SYM[k][0]]),kid:KID.test(text),preg:/pregnan|breastfeed/i.test(text),any:f.size}}
return{run,SYM,LIST,deny,now:t=>NOW.test(deny(t)),soon:t=>SOON.test(deny(t)),gp:t=>GP.test(deny(t))}})();
