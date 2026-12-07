MEDBANK.add("h-o-11", [
{
q: "A healthy woman at 32 weeks has routine bloods. Which result is abnormal for her stage of pregnancy and needs further assessment?",
qa: "امرأة سليمة في الأسبوع 32 أُجريت لها تحاليل دم روتينية. أي نتيجة غير طبيعية لمرحلة حملها وتحتاج تقييماً إضافياً؟",
o: ["Alkaline phosphatase of 280 IU/L", "Serum creatinine of 95 µmol/L", "Arterial PaCO₂ of 4.0 kPa", "D-dimer above the non-pregnant cut-off value", "Haemoglobin 108 g/L with normal red cell indices"],
a: 1,
r: ["Placental ALP raises total ALP two- to fourfold in the third trimester.", "Right: GFR rises by about 50% in pregnancy, so creatinine falls (usually below about 75 µmol/L in the third trimester). A value of 95 suggests renal impairment (e.g. pre-eclampsia or renal disease).", "Progesterone drives hyperventilation; PaCO₂ falls to about 3.7–4.2 kPa with compensated respiratory alkalosis.", "D-dimer rises progressively in normal pregnancy, which limits its use for VTE.", "Anaemia at 28 weeks or later is Hb <105 g/L (BSH); 108 is within normal for pregnancy."],
ra: ["الفوسفاتاز القلوي المشيمي يرفع الكلي مرتين إلى أربع في الثلث الأخير.", "صحيح: يرتفع معدل الترشيح الكبيبي نحو 50% في الحمل فينخفض الكرياتينين (عادة أقل من نحو 75 ميكرومول/ل في الثلث الأخير). وقيمة 95 توحي بقصور كلوي (كما في ما قبل الارتعاج أو مرض كلوي).", "البروجستيرون يسبب فرط التهوية فينخفض PaCO₂ إلى نحو 3.7–4.2 كيلوباسكال مع قلاء تنفسي معاوض.", "يرتفع D-dimer تدريجياً في الحمل الطبيعي مما يحد استخدامه للخثار.", "فقر الدم عند 28 أسبوعاً فما بعد هو Hb <105 غ/ل (BSH)، و108 طبيعي للحمل."],
x: "Other normal changes: plasma volume up about 45–50%, cardiac output up 30–50% (mostly by the second trimester), systemic vascular resistance down, urate falls early then rises late, fibrinogen and factors VII, VIII and X rise, protein S falls.",
xa: "تغيرات طبيعية أخرى: ازدياد حجم البلازما نحو 45–50%، والنتاج القلبي 30–50% (معظمه بحلول الثلث الثاني)، وانخفاض المقاومة الوعائية، وانخفاض اليورات مبكراً ثم ارتفاعها لاحقاً، وارتفاع الفيبرينوجين والعوامل VII وVIII وX، وانخفاض البروتين S.",
s: "الكرياتينين ينخفض في الحمل؛ 95 ميكرومول/ل في الثلث الأخير غير طبيعي."
},
{
q: "A screening test for a fetal condition has a sensitivity of 90% and a specificity of 95%. It is applied to 10,000 women in whom the prevalence is 1%. What is the positive predictive value?",
qa: "اختبار مسح لحالة جنينية حساسيته 90% ونوعيته 95%. طُبق على 10,000 امرأة نسبة الانتشار بينهن 1%. ما القيمة التنبؤية الإيجابية؟",
o: ["About 9%", "About 15%", "About 99.9%", "About 84.6%", "About 1.8%"],
a: 1,
r: ["Not derived from the figures (90/1,000 confuses the denominators).", "Right: affected = 100; true positives = 90. Unaffected = 9,900; false positives = 5% × 9,900 = 495. PPV = 90 / (90 + 495) ≈ 15%.", "This is the negative predictive value (9,405 / 9,415).", "This is the proportion of positives who are unaffected (1 − PPV).", "Not derived from the calculation."],
ra: ["لا يُشتق من الأرقام (90 من 1000 يخلط المقامات).", "صحيح: المصابات = 100، والإيجابيات الحقيقية = 90. وغير المصابات = 9900، والإيجابيات الكاذبة = 5% × 9900 = 495. القيمة التنبؤية الإيجابية = 90 / (90 + 495) ≈ 15%.", "هذه القيمة التنبؤية السلبية (9405 / 9415).", "هذه نسبة غير المصابات بين الإيجابيات (1 − القيمة الإيجابية).", "لا يدعمها الحساب."],
x: "PPV depends heavily on prevalence: the same test in a high-risk group has a much higher PPV. NPV here = 9,405 / (9,405 + 10) ≈ 99.9%. Sensitivity and specificity are properties of the test; predictive values are properties of the test in a population.",
xa: "تعتمد القيمة التنبؤية الإيجابية بشدة على الانتشار، فالاختبار نفسه في مجموعة عالية الخطر قيمته أعلى بكثير. والقيمة السلبية هنا = 9405 / (9405 + 10) ≈ 99.9%. والحساسية والنوعية خصائص الاختبار، أما القيم التنبؤية فخصائصه في مجتمع معين.",
s: "حساسية 90%، نوعية 95%، انتشار 1% → القيمة التنبؤية الإيجابية نحو 15% فقط."
},
{
q: "In a trial, aspirin reduced pre-term pre-eclampsia from 8% to 5% in high-risk women. What is the number needed to treat to prevent one case?",
qa: "في تجربة، خفّض الأسبرين ما قبل الإرجاج قبل تمام الحمل من 8% إلى 5% لدى النساء عاليات الخطورة. ما العدد اللازم علاجه لمنع حالة واحدة؟",
o: ["3", "33", "13", "38", "333"],
a: 1,
r: ["Confuses absolute risk reduction (3%) with NNT.", "Right: absolute risk reduction = 8% − 5% = 3% = 0.03; NNT = 1 / 0.03 ≈ 33.", "Not derived from these figures.", "This is the relative risk reduction expressed as a number (37.5%).", "A decimal error (1 / 0.003)."],
ra: ["يخلط بين خفض الخطر المطلق (3%) والعدد اللازم للعلاج.", "صحيح: خفض الخطر المطلق = 8% − 5% = 3% = 0.03، والعدد اللازم للعلاج = 1 / 0.03 ≈ 33.", "لا يُشتق من هذه الأرقام.", "هذا خفض الخطر النسبي معبراً عنه برقم (37.5%).", "خطأ في الفاصلة العشرية (1 / 0.003)."],
x: "Relative risk = 5/8 = 0.625; relative risk reduction = 37.5%. Relative measures look impressive; absolute measures and NNT guide clinical decisions and counselling.",
xa: "الخطر النسبي = 5/8 = 0.625، وخفض الخطر النسبي = 37.5%. المقاييس النسبية تبدو مبهرة، لكن المطلقة والعدد اللازم للعلاج توجه القرار والاستشارة.",
s: "العدد اللازم للعلاج = 1 ÷ خفض الخطر المطلق = 1 ÷ 0.03 ≈ 33."
},
{
q: "In the fetal circulation, the best-oxygenated blood from the umbilical vein is directed preferentially to which destination?",
qa: "في الدوران الجنيني، يُوجَّه الدم الأفضل أكسجة من الوريد السري بشكل تفضيلي إلى أي مقصد؟",
o: ["The right ventricle, then the pulmonary trunk and the lungs", "Foramen ovale to the left heart, coronary and cerebral vessels", "The ductus arteriosus and the descending aorta", "The portal vein and the left lobe of the liver", "The umbilical arteries via the internal iliac arteries, back to the placenta"],
a: 1,
r: ["Less-oxygenated SVC blood goes mainly to the right ventricle.", "Right: ductus venosus blood (high velocity) streams along the IVC across the foramen ovale (crista dividens) into the left atrium and ventricle, supplying the coronary arteries and brain first.", "The ductus arteriosus carries mainly right-ventricular (less oxygenated) blood to the descending aorta.", "Some umbilical venous blood perfuses the liver, but the best-oxygenated stream bypasses it via the ductus venosus.", "The umbilical arteries return deoxygenated blood to the placenta."],
ra: ["دم الوريد الأجوف العلوي الأقل أكسجة يذهب أساساً للبطين الأيمن.", "صحيح: دم القناة الوريدية (سريع) يتدفق على طول الوريد الأجوف السفلي عبر الثقبة البيضية (الحرف الفاصل) إلى الأذين والبطين الأيسرين، فيغذي الشرايين التاجية والدماغ أولاً.", "القناة الشريانية تحمل دم البطين الأيمن الأقل أكسجة إلى الأبهر النازل.", "بعض دم الوريد السري يروي الكبد، لكن التيار الأعلى أكسجة يتجاوزه عبر القناة الوريدية.", "الشريانان السريان يعيدان الدم غير المؤكسج للمشيمة."],
x: "This explains 'brain sparing' in growth restriction and why ductus venosus Doppler (absent or reversed a-wave) reflects cardiac decompensation and is used to time delivery in early-onset FGR.",
xa: "يفسر هذا 'تجنيب الدماغ' في تقييد النمو، ولماذا يعكس دوبلر القناة الوريدية (غياب أو انعكاس الموجة a) قصور القلب ويُستخدم لتوقيت الولادة في تقييد النمو المبكر.",
s: "أعلى دم أكسجة: القناة الوريدية → الثقبة البيضية → القلب الأيسر → التاجيات والدماغ."
},
{
q: "A woman with chronic hypertension on enalapril has a positive pregnancy test at 7 weeks. What does NICE (NG133) advise?",
qa: "امرأة مصابة بارتفاع ضغط مزمن على enalapril لديها اختبار حمل إيجابي في الأسبوع 7. بماذا تنصح NICE (NG133)؟",
o: ["Continue enalapril, as fetotoxic effects begin only after 20 weeks of gestation", "Stop within 2 days of notification; switch to an alternative", "Advise termination because of first-trimester exposure", "Stop all antihypertensives until booking at 12 weeks", "Add labetalol and halve the enalapril dose"],
a: 1,
r: ["ACE inhibitors should be stopped once pregnancy is known.", "Right: NICE: stop ACE inhibitors and ARBs ideally within 2 days of notification of pregnancy and offer alternatives (labetalol, nifedipine or methyldopa). Main fetotoxicity (renal failure, oligohydramnios, skull hypoplasia) occurs in the second and third trimesters; first-trimester exposure carries only a small, uncertain risk.", "Not justified: first-trimester exposure carries only a small risk (and termination for this reason is not permitted in Jordan).", "Uncontrolled hypertension is harmful.", "Enalapril should be stopped, not reduced."],
ra: ["تُوقف مثبطات الإنزيم المحول عند معرفة الحمل.", "صحيح: حسب NICE تُوقف مثبطات الإنزيم المحول وحاصرات مستقبلات الأنجيوتنسين خلال يومين من معرفة الحمل، وتُعرض بدائل (لابيتالول، نيفيدبين، ميثيل دوبا). والسمية الجنينية الرئيسية (فشل كلوي، قلة السائل، نقص تعظم الجمجمة) في الثلثين الثاني والثالث، والتعرض في الثلث الأول خطره صغير وغير مؤكد.", "غير مبرر، وفي الأردن لا يُسمح بالإنهاء لهذا السبب أيضاً.", "ارتفاع الضغط غير المضبوط ضار.", "يُوقف الإنالابريل لا يُخفض."],
x: "Also stop chlorothiazide (NICE: risk of congenital abnormality and neonatal complications). Target BP in pregnancy: 135/85 mmHg. Offer aspirin 75–150 mg from 12 weeks to women with chronic hypertension.",
xa: "يُوقف أيضاً الكلوروثيازيد (حسب NICE لخطر التشوهات ومضاعفات الوليد). والضغط المستهدف في الحمل 135/85. ويُعرض الأسبرين 75–150 ملغ من 12 أسبوعاً لمريضات الضغط المزمن.",
s: "حامل على مثبط الإنزيم المحول → أوقفيه خلال يومين وبدلي بلابيتالول أو نيفيدبين."
},
{
q: "For a transvaginal pudendal nerve block in the second stage, where should the needle be directed?",
qa: "لإحصار العصب الفرجي عبر المهبل في المرحلة الثانية، إلى أين يجب توجيه الإبرة؟",
o: ["Into the ischiorectal fossa, 3 cm anterior to the anus, directed towards the coccyx", "Posteromedial to the ischial spine, through the sacrospinous ligament", "Lateral to the cervix at 3 and 9 o'clock", "Into the obturator foramen beneath the pubic ramus", "Over the sacral promontory via the posterior fornix"],
a: 1,
r: ["Not the correct landmark.", "Right: the pudendal nerve (S2–S4) leaves the pelvis through the greater sciatic foramen, passes behind the sacrospinous ligament close to the ischial spine, then re-enters the perineum through the lesser sciatic foramen into Alcock's canal.", "This describes a paracervical block (first stage).", "The obturator nerve, not the pudendal, runs here.", "Not the correct landmark."],
ra: ["ليس المعلم الصحيح.", "صحيح: يغادر العصب الفرجي (S2–S4) الحوض عبر الثقبة الوركية الكبرى، ويمر خلف الرباط العجزي الشوكي قرب الشوكة الوركية، ثم يعود للعجان عبر الثقبة الوركية الصغرى إلى قناة ألكوك.", "هذا وصف إحصار جانب عنق الرحم (المرحلة الأولى).", "هنا يمر العصب السدادي لا الفرجي.", "ليس المعلم الصحيح."],
x: "Pudendal block anaesthetises the lower vagina, vulva and perineum but not the upper vagina or cervix; it is useful for low-cavity instrumental births and perineal repair. Aspirate before injecting because the internal pudendal vessels lie close to the nerve.",
xa: "يخدر الإحصار الفرجي أسفل المهبل والفرج والعجان دون أعلى المهبل أو العنق، ويفيد للولادات بالأدوات المنخفضة وإصلاح العجان. ويجب الشفط قبل الحقن لقرب الأوعية الفرجية الداخلية من العصب.",
s: "إحصار العصب الفرجي: خلف الشوكة الوركية وإلى الأنسي منها عبر الرباط العجزي الشوكي."
},
{
q: "During a caesarean hysterectomy for placenta accreta, the ureter is most at risk at which point?",
qa: "أثناء استئصال رحم قيصري لمشيمة ملتصقة، عند أي نقطة يكون الحالب أكثر عرضة للخطر؟",
o: ["Where it crosses the common iliac bifurcation at the pelvic brim, beside the ovarian vessels", "Under the uterine artery, about 1.5–2 cm lateral to the cervix", "In the posterior abdominal wall, on psoas", "At the pelviureteric junction", "Within the bladder wall at the ureteric orifice"],
a: 1,
r: ["A recognised site (infundibulopelvic ligament ligation), but less at risk in caesarean hysterectomy than near the cervix.", "Right: 'water under the bridge'; the ureter passes beneath the uterine artery close to the lateral fornix. Distortion from accreta, bleeding and hurried clamping make this the commonest site of injury.", "Not in the operative field.", "Not in the operative field.", "The bladder may be injured during dissection, but the ureteric orifice itself is rarely the site."],
ra: ["موقع معروف (عند ربط الرباط القمعي الحوضي)، لكنه أقل خطراً في استئصال الرحم القيصري من منطقة العنق.", "صحيح: 'الماء تحت الجسر'؛ يمر الحالب تحت الشريان الرحمي قرب القبو الجانبي، وتشوه التشريح بالالتصاق والنزف والملاقط المتعجلة يجعله أشيع موقع للأذى.", "ليس في ساحة العملية.", "ليس في ساحة العملية.", "قد تُصاب المثانة أثناء التسليخ، لكن فوهة الحالب نفسها نادراً ما تكون الموقع."],
x: "Other sites: the vaginal angles and the cardinal ligament (uterosacral ligament during vault suspension). For planned accreta surgery, consider preoperative ureteric stents in selected cases and involve a urologist.",
xa: "مواقع أخرى: زوايا المهبل والرباط الرئيسي (والرباط الرحمي العجزي عند تعليق القبة). وفي جراحة الالتصاق المخططة تُدرس دعامات حالبية قبل العملية في حالات منتقاة مع إشراك جراح المسالك.",
s: "أشيع موقع لأذى الحالب في استئصال الرحم: تحت الشريان الرحمي على بعد 1.5–2 سم من العنق."
},
{
q: "At 9 weeks, a woman with severe hyperemesis has TSH <0.01 mU/L and free T4 slightly above the reference range. She has no goitre, no eye signs, and TSH receptor antibodies are negative. What is the appropriate management?",
qa: "في الأسبوع 9، لدى امرأة مصابة بالتقيؤ الحملي المفرط الشديد TSH <0.01 mU/L وfree T4 أعلى قليلاً من المدى المرجعي. ليس لديها دراق، ولا علامات عينية، وأضداد مستقبل TSH سلبية. ما التدبير المناسب؟",
o: ["Start carbimazole now and repeat thyroid function tests in 4 weeks' time", "Supportive care only; repeat tests as hCG falls", "Start propylthiouracil, safer in the first trimester", "Radioactive iodine uptake scan to confirm the diagnosis", "Propranolol for 6 months as definitive treatment"],
a: 1,
r: ["Antithyroid drugs are not indicated for gestational transient thyrotoxicosis.", "Right: hCG stimulates the TSH receptor; gestational transient thyrotoxicosis resolves by about 18–20 weeks. Treat the hyperemesis (fluids, antiemetics, thiamine); a short beta-blocker course only if symptomatic.", "PTU is the preferred antithyroid drug in the first trimester for Graves' disease, but not indicated here.", "Radioiodine is contraindicated in pregnancy.", "Not definitive and not usually needed."],
ra: ["مضادات الدرق غير مستطبة للانسمام الدرقي الحملي العابر.", "صحيح: يحفز hCG مستقبل TSH، ويزول الانسمام الدرقي الحملي العابر قرابة 18–20 أسبوعاً. يُعالج القيء (سوائل، مضادات القيء، الثيامين)، ويُعطى حاصر بيتا قصير فقط عند الأعراض.", "البروبيل ثيويوراسيل هو المفضل في الثلث الأول لداء غريفز، لكنه غير مستطب هنا.", "اليود المشع ممنوع في الحمل.", "ليس علاجاً نهائياً ولا يلزم عادة."],
x: "Clues for Graves' disease: symptoms before pregnancy, goitre, ophthalmopathy and positive TRAb. TRAb crosses the placenta and can cause fetal or neonatal thyrotoxicosis even after thyroidectomy. Normal pregnancy: TBG rises, total T4/T3 rise, TSH is lowest in the first trimester.",
xa: "دلائل داء غريفز: أعراض قبل الحمل، دراق، اعتلال العين، وأضداد مستقبل TSH إيجابية. وهذه الأضداد تعبر المشيمة وقد تسبب انسماماً درقياً جنينياً أو وليدياً حتى بعد استئصال الدرق. وفي الحمل الطبيعي يرتفع TBG وT4/T3 الكلي، ويكون TSH أدنى في الثلث الأول.",
s: "انسمام درقي حملي عابر (hCG) مع القيء → علاج داعم، لا مضادات درق."
},
{
q: "A woman with Sjögren's syndrome is planning pregnancy. She is anti-Ro positive and has had no previously affected child. What is the risk of congenital heart block, and how is it monitored?",
qa: "امرأة مصابة بمتلازمة Sjögren تخطط للحمل. هي إيجابية anti-Ro ولم يُصب لها طفل سابقاً. ما خطر الإحصار القلبي الخلقي، وكيف يُراقَب؟",
o: ["About 20%; a single fetal echocardiogram at 32 weeks is the recommended surveillance", "About 2%; serial fetal PR intervals from 16 to 26 weeks", "About 50%; delivery is advised if block develops", "Negligible; no extra monitoring is needed", "About 2%; maternal ECG each trimester is enough"],
a: 1,
r: ["The risk is much lower, and the window of risk is earlier.", "Right: anti-Ro (± anti-La) IgG crosses the placenta from about 16 weeks and can damage the fetal conduction system; risk about 2%, rising to about 15–20% after one affected child. Monitor fetal mechanical PR interval (often weekly or fortnightly) from 16 to 26 weeks; hydroxychloroquine may reduce recurrence.", "Overstated, and established complete block is not an indication for early delivery by itself.", "The risk is real and complete block is irreversible.", "Maternal ECG does not detect fetal heart block."],
ra: ["الخطر أقل بكثير، ونافذة الخطر أبكر.", "صحيح: تعبر أضداد Ro (± La) من نوع IgG المشيمة من نحو 16 أسبوعاً وقد تتلف جهاز التوصيل الجنيني؛ الخطر نحو 2% ويرتفع إلى نحو 15–20% بعد طفل مصاب. يُراقب الفاصل PR الآلي للجنين (غالباً أسبوعياً أو كل أسبوعين) من 16 إلى 26 أسبوعاً، وقد يقلل الهيدروكسي كلوروكوين النكس.", "مبالغ فيه، والإحصار التام الثابت ليس بذاته استطباباً للولادة المبكرة.", "الخطر حقيقي والإحصار التام غير عكوس.", "تخطيط قلب الأم لا يكشف إحصار قلب الجنين."],
x: "Neonatal lupus also causes a transient photosensitive rash and cytopenias. Complete heart block carries significant mortality, and many affected babies need a pacemaker.",
xa: "يسبب الذئب الوليدي أيضاً طفحاً ضوئياً عابراً ونقص خلايا الدم. وللإحصار التام وفيات مهمة، ويحتاج كثير من الرضع المصابين ناظم خطا.",
s: "أضداد Ro: خطر إحصار القلب الخلقي نحو 2% (15–20% بعد طفل مصاب)؛ مراقبة PR الجنيني 16–26 أسبوعاً."
},
{
q: "After a 14-hour labour with high-dose oxytocin infused in 5% dextrose, a woman has a generalised seizure 1 hour after birth. BP is 118/72 mmHg, urine protein is negative, and serum sodium is 118 mmol/L. What is the most likely mechanism?",
qa: "بعد مخاض 14 ساعة مع تسريب أوكسيتوسين بجرعة عالية في سكر العنب 5%، أصابت امرأة نوبة اختلاج معممة بعد ساعة من الولادة. الضغط 118/72 mmHg، وبروتين البول سلبي، وصوديوم المصل 118 mmol/L. ما الآلية الأرجح؟",
o: ["Eclampsia with an atypical presentation and normal blood pressure at the time of the fit", "Water intoxication from oxytocin's antidiuretic action", "Postpartum cerebral venous sinus thrombosis", "Local anaesthetic toxicity from the epidural", "Hypoglycaemia from insulin release after dextrose"],
a: 1,
r: ["Possible differential, but normal BP, no proteinuria and marked hyponatraemia point elsewhere.", "Right: oxytocin is structurally similar to vasopressin; at high doses with large volumes of electrolyte-free fluid it causes water intoxication and hyponatraemic seizures. Restrict fluids; give hypertonic saline for seizures, correcting sodium slowly.", "Should be considered with headache and focal signs but does not explain Na 118.", "Unlikely an hour after birth with no top-up history.", "Dextrose causes hyperglycaemia, not hypoglycaemia, in the mother."],
ra: ["تشخيص تفريقي محتمل، لكن الضغط الطبيعي وغياب البروتين ونقص الصوديوم الشديد تشير لغيره.", "صحيح: يشبه الأوكسيتوسين الفازوبريسين بنيوياً، وبجرعات عالية مع أحجام كبيرة من سوائل خالية من الشوارد يسبب تسمماً مائياً ونوبات بسبب نقص الصوديوم. تُقيد السوائل ويُعطى المحلول الملحي مرتفع التوتر للنوبات مع تصحيح الصوديوم ببطء.", "يُفكر به مع الصداع والعلامات البؤرية، لكنه لا يفسر الصوديوم 118.", "غير مرجح بعد ساعة من الولادة دون جرعة إضافية.", "الدكستروز يسبب ارتفاع سكر الأم لا انخفاضه."],
x: "Oxytocin is diluted in 0.9% saline or Hartmann's in UK practice to reduce this risk; strict fluid balance is needed in long labours. Over-rapid correction (>10 mmol/L in 24 hours) risks osmotic demyelination.",
xa: "يُمدد الأوكسيتوسين بمحلول ملحي 0.9% أو هارتمان في الممارسة البريطانية لتقليل هذا الخطر، ويلزم ضبط صارم لتوازن السوائل في المخاض الطويل. والتصحيح السريع (>10 مليمول/ل في 24 ساعة) يعرض لزوال الميالين التناضحي.",
s: "نوبة بعد أوكسيتوسين بجرعة عالية في دكستروز مع صوديوم 118 → تسمم مائي (تأثير مضاد للإدرار)."
},
{
q: "Six weeks after a massive postpartum haemorrhage requiring 12 units of blood, a woman has failed to lactate and complains of fatigue and dizziness. Hypopituitarism is suspected. Which replacement must be started first?",
qa: "بعد ستة أسابيع من نزف كبير بعد الولادة احتاج 12 وحدة دم، فشلت امرأة في الإرضاع وتشكو من التعب والدوار. يُشتبه بقصور النخامى. أي تعويض يجب البدء به أولاً؟",
o: ["Levothyroxine, because hypothyroidism explains the fatigue", "Hydrocortisone, before any thyroid hormone replacement", "Cabergoline to restore lactation", "Oestrogen–progestogen replacement first", "Desmopressin as the main replacement therapy"],
a: 1,
r: ["Giving thyroxine first can precipitate an adrenal crisis by increasing cortisol clearance.", "Right: Sheehan syndrome; failure of lactation is often the first sign. Glucocorticoid replacement must come before levothyroxine. Check morning cortisol, free T4 (TSH is unreliable in central hypothyroidism), prolactin, gonadotrophins and IGF-1.", "Cabergoline suppresses, not restores, lactation.", "Can be given later; not the priority.", "Diabetes insipidus is uncommon in Sheehan syndrome."],
ra: ["إعطاء الثيروكسين أولاً قد يسبب أزمة كظرية بزيادة تصفية الكورتيزول.", "صحيح: متلازمة شيهان، وفشل الإرضاع غالباً أول علامة. يجب تعويض الكورتيزول قبل الليفوثيروكسين. يُقاس الكورتيزول الصباحي وT4 الحر (TSH غير موثوق في القصور المركزي) والبرولاكتين والمنشطات التناسلية وIGF-1.", "الكابرغولين يكبت الإدرار لا يعيده.", "يمكن إعطاؤه لاحقاً، ليس الأولوية.", "البوال التفه غير شائع في متلازمة شيهان."],
x: "The pituitary enlarges in pregnancy (lactotroph hyperplasia), making it vulnerable to ischaemia with hypotension. Presentation may be delayed for years, with amenorrhoea, loss of axillary and pubic hair, and hypoglycaemia.",
xa: "تتضخم النخامى في الحمل (فرط تنسج الخلايا المفرزة للبرولاكتين) فتصبح عرضة للإقفار مع هبوط الضغط. وقد يتأخر الظهور سنوات مع انقطاع الطمث وفقد شعر الإبط والعانة ونقص السكر.",
s: "متلازمة شيهان → ابدئي الهيدروكورتيزون قبل الثيروكسين."
},
{
q: "A woman with a previous DVT has thrombophilia testing at 20 weeks. Which result is least reliable during pregnancy?",
qa: "امرأة لها خثار وريدي عميق سابق أُجري لها فحص أهبة تخثرية في الأسبوع 20. أي نتيجة هي الأقل موثوقية أثناء الحمل؟",
o: ["Factor V Leiden genotype by PCR", "Free protein S level in plasma", "Prothrombin G20210A by PCR", "Anticardiolipin IgG titre", "Antithrombin activity, off heparin"],
a: 1,
r: ["Genetic tests are unaffected by pregnancy.", "Right: protein S (total and free) falls substantially in normal pregnancy, so a low value cannot diagnose deficiency; repeat at least 6–8 weeks after birth and off hormones.", "Genetic tests are unaffected by pregnancy.", "Interpretable, although persistence must be confirmed at 12 weeks.", "Antithrombin is largely unchanged in normal pregnancy (falls in pre-eclampsia and with heparin)."],
ra: ["الفحوص الجينية لا تتأثر بالحمل.", "صحيح: ينخفض البروتين S (الكلي والحر) كثيراً في الحمل الطبيعي، فلا تشخص القيمة المنخفضة العوز؛ يُعاد الفحص بعد 6–8 أسابيع على الأقل من الولادة ودون هرمونات.", "الفحوص الجينية لا تتأثر بالحمل.", "قابل للتفسير، مع وجوب تأكيد الاستمرار بعد 12 أسبوعاً.", "مضاد الثرومبين لا يتغير غالباً في الحمل الطبيعي (ينخفض في ما قبل الارتعاج ومع الهيبارين)."],
x: "Activated protein C resistance is also increased in normal pregnancy, so the functional APC-resistance assay is unreliable; use genotyping for factor V Leiden. RCOG GTG 37a: testing does not usually change thromboprophylaxis in a woman with a previous VTE.",
xa: "تزداد مقاومة البروتين C المنشط في الحمل الطبيعي أيضاً، فيكون الاختبار الوظيفي غير موثوق، ويُستخدم التنميط الجيني للعامل V لايدن. وحسب RCOG GTG 37a لا يغير الفحص عادة الوقاية من الخثار لدى امرأة سبق لها خثار.",
s: "البروتين S ينخفض في الحمل → لا يُشخص عوزه أثناء الحمل."
},
{
q: "Which woman planning pregnancy should be advised to take folic acid 5 mg daily rather than 400 micrograms, according to UK guidance?",
qa: "أي امرأة تخطط للحمل يجب نصحها بتناول folic acid 5 mg يومياً بدلاً من 400 microgram، حسب الإرشادات البريطانية؟",
o: ["A 39-year-old whose last pregnancy had trisomy 21", "A woman with a BMI of 32 kg/m²", "A woman on levothyroxine", "A woman with gestational diabetes in her last pregnancy", "A woman who smokes 10 cigarettes a day"],
a: 1,
r: ["Trisomy is not an indication.", "Right: high-dose folic acid is advised for BMI ≥30, pre-existing diabetes, antiepileptic drugs, previous NTD pregnancy, personal or family history of NTD, and haemoglobinopathies such as sickle cell disease and thalassaemia.", "Hypothyroidism alone is not an indication.", "Previous gestational diabetes alone is not an indication (pre-existing diabetes is).", "Smoking and alcohol need cessation advice, not high-dose folate."],
ra: ["التثلث الصبغي ليس استطباباً.", "صحيح: يوصى بالجرعة العالية لمؤشر كتلة ≥30، والسكري السابق للحمل، ومضادات الصرع، وحمل سابق بعيب أنبوب عصبي، وقصة شخصية أو عائلية لعيب أنبوبي، والاعتلالات الهيموغلوبينية كالمنجلي والثلاسيميا.", "قصور الدرق وحده ليس استطباباً.", "سكري الحمل السابق وحده ليس استطباباً (بخلاف السكري السابق للحمل).", "التدخين والكحول يحتاجان نصح الإقلاع لا الجرعة العالية."],
x: "Start at least 1 month (ideally 3 months) before conception and continue to 12 weeks. In Jordan, mandatory premarital thalassaemia screening identifies carriers, but carriers alone do not need high-dose folic acid; women with thalassaemia major or intermedia do.",
xa: "يبدأ قبل الحمل بشهر على الأقل (ويفضل 3 أشهر) ويستمر إلى 12 أسبوعاً. وفي الأردن يكشف فحص الثلاسيميا الإلزامي قبل الزواج الحاملات، لكن الحاملة وحدها لا تحتاج الجرعة العالية، بخلاف مريضة الثلاسيميا الكبرى أو المتوسطة.",
s: "حمض الفوليك 5 ملغ: BMI ≥30، سكري، مضادات صرع، عيب أنبوب عصبي سابق/عائلي، اعتلال هيموغلوبيني."
},
{
q: "A randomised trial of 200 women finds no significant difference in a primary outcome between two treatments. The sample size calculation shows the study had only 50% power to detect the expected difference. What is the most appropriate conclusion?",
qa: "تجربة عشوائية على 200 امرأة لم تجد فرقاً مهماً في النتيجة الأساسية بين علاجين. يُظهر حساب حجم العينة أن الدراسة كانت قدرتها 50% فقط لكشف الفرق المتوقع. ما الاستنتاج الأنسب؟",
o: ["The treatments are equivalent and either can be used in practice from now on", "An important difference may have been missed (type II error)", "A type I error has occurred: a false positive", "The p-value proves the null hypothesis is true", "Selection bias explains the result"],
a: 1,
r: ["Absence of evidence is not evidence of equivalence; equivalence needs a specific design.", "Right: with low power, the probability of a false-negative result (β) is high—here 50%. Trials usually aim for 80–90% power.", "A type I error is a false-positive result; this trial was negative.", "A non-significant p-value does not prove the null hypothesis.", "Randomisation reduces selection bias."],
ra: ["غياب الدليل ليس دليلاً على التكافؤ، فالتكافؤ يحتاج تصميماً خاصاً.", "صحيح: مع قوة منخفضة يكون احتمال النتيجة السلبية الكاذبة (β) عالياً—هنا 50%. وتهدف التجارب عادة إلى قوة 80–90%.", "خطأ النوع الأول نتيجة إيجابية كاذبة، وهذه التجربة سلبية.", "القيمة p غير الدالة لا تثبت فرضية العدم.", "العشوائية تقلل انحياز الاختيار."],
x: "Power = 1 − β. It depends on sample size, effect size, variability and α. A confidence interval that includes both no effect and a clinically important effect means the study is inconclusive.",
xa: "القوة = 1 − β، وتعتمد على حجم العينة وحجم الأثر والتباين وα. وفاصل الثقة الذي يشمل انعدام الأثر وأثراً مهماً سريرياً يعني أن الدراسة غير حاسمة.",
s: "تجربة سلبية بقوة 50% → قد يكون فرق مهم قد فات (خطأ من النوع الثاني)."
}
]);
