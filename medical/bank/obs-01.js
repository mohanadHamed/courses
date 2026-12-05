MEDBANK.add("obs-01", [
{
q: "A 30-year-old woman is 12 weeks pregnant. She has had one miscarriage at 9 weeks, one termination at 7 weeks, and a spontaneous vaginal delivery of a live baby at 38 weeks. How is her obstetric status best described?",
o: ["Gravida 3, para 1", "Gravida 4, para 1", "Gravida 4, para 3", "Gravida 3, para 2", "Gravida 4, para 1+2"],
a: 4,
r: ["She has been pregnant four times, not three: the current pregnancy counts.", "Correct count of pregnancies and births, but it hides the two losses before 24 weeks, which are usually written after the plus sign.", "Parity counts births (live births, or stillbirths after 24 weeks), not all pregnancies; the two losses are not births.", "Both numbers are wrong: four pregnancies, one birth.", "Right: four pregnancies in total (including this one), one birth after 24 weeks, and two pregnancies that ended before 24 weeks."],
ra: ["عدد مرات الحمل أربع وليس ثلاثاً، لأن الحمل الحالي يُحسب.", "العدد صحيح، لكن هذه الصيغة لا تُظهر الحملين اللذين انتهيا قبل 24 أسبوعاً، واللذين يُكتبان عادة بعد إشارة الزائد.", "الولادة (Parity) تحسب الولادات فقط (مولود حي، أو مولود ميت بعد 24 أسبوعاً)، لا كل مرات الحمل.", "الرقمان خاطئان: أربع مرات حمل وولادة واحدة.", "صحيح: أربع مرات حمل (منها الحالي)، وولادة واحدة بعد 24 أسبوعاً، وحملان انتهيا قبل 24 أسبوعاً."],
x: "Gravidity is the total number of pregnancies, whatever the outcome, including the current one. Parity is the number of live births at any gestation plus stillbirths after 24 weeks. Pregnancies that ended before 24 weeks (miscarriage, termination, ectopic) are written after a plus sign: G4 P1+2.",
xa: "عدد مرات الحمل (Gravidity) هو مجموع كل مرات الحمل مهما كانت نتيجتها، بما فيها الحمل الحالي. أما عدد الولادات (Parity) فهو عدد المواليد الأحياء في أي عمر حملي مضافاً إليه المواليد الأموات بعد 24 أسبوعاً. الحمل الذي انتهى قبل 24 أسبوعاً (إجهاض تلقائي، إنهاء حمل، حمل خارج الرحم) يُكتب بعد إشارة الزائد، فتصبح المريضة G4 P1+2.",
s: "Gravida = كل مرات الحمل بما فيها الحالي؛ Para = الولادات بعد 24 أسبوعاً (أو مولود حي في أي عمر)؛ ما قبل 24 أسبوعاً يُكتب بعد +."
},
{
q: "A woman who is now 10 weeks pregnant previously delivered twins (both alive) at 34 weeks. She has had no other pregnancies. What is her gravidity and parity?",
o: ["Gravida 2, para 1", "Gravida 2, para 2", "Gravida 3, para 2", "Gravida 1, para 2", "Gravida 3, para 1"],
a: 1,
r: ["Twins count as two births for parity.", "Right: two pregnancies (twins and the current one); twins count as two for parity.", "A twin pregnancy is one pregnancy, so gravidity is 2, not 3.", "The current pregnancy must be counted in gravidity.", "Gravidity counts pregnancies (2), and parity counts each baby born (2)."],
ra: ["التوأم يُحسب ولادتين في عدد الولادات.", "صحيح: حملان (حمل التوأم والحمل الحالي)، والتوأم يُحسب ولادتين.", "حمل التوأم حمل واحد، فعدد مرات الحمل 2 وليس 3.", "يجب أن يُحسب الحمل الحالي في عدد مرات الحمل.", "عدد مرات الحمل 2، وعدد الولادات 2 لأن كل مولود يُحسب."],
x: "A multiple pregnancy counts once for gravidity, but each baby delivered counts for parity. So a woman who had twins and is pregnant again is G2 P2.",
xa: "الحمل المتعدد يُحسب مرة واحدة في عدد مرات الحمل، لكن كل مولود يُحسب في عدد الولادات. لذلك فالمرأة التي أنجبت توأماً وهي حامل مرة أخرى تكون G2 P2.",
s: "التوأم = حمل واحد (Gravida) لكن ولادتان (Para)."
},
{
q: "A woman's last menstrual period started on 10 March. Her cycles are regular, 28 days. Using Naegele's rule, what is her estimated date of delivery?",
o: ["10 December", "17 November", "17 December", "3 December", "24 December"],
a: 2,
r: ["This is 9 months without adding the 7 days.", "Adding 7 days and subtracting 3 months from March gives December, not November.", "Right: add 9 months (10 December) and 7 days (17 December).", "This subtracts 7 days instead of adding them.", "This adds 14 days instead of 7."],
ra: ["هذا بإضافة 9 أشهر دون إضافة 7 أيام.", "إضافة 9 أشهر إلى آذار تعطي كانون الأول وليس تشرين الثاني.", "صحيح: نضيف 9 أشهر (10 كانون الأول) ثم 7 أيام (17 كانون الأول).", "هذا بطرح 7 أيام بدل إضافتها.", "هذا بإضافة 14 يوماً بدل 7."],
x: "Naegele's rule: take the first day of the LMP, add 9 months and 7 days (or subtract 3 months and add 7 days and 1 year). It assumes a regular 28-day cycle with ovulation on day 14; the median length of pregnancy is 280 days (40 weeks) from the LMP.",
xa: "قاعدة نيغلي: نأخذ اليوم الأول من آخر دورة شهرية ونضيف 9 أشهر و7 أيام (أو نطرح 3 أشهر ونضيف 7 أيام وسنة). تفترض القاعدة دورة منتظمة مدتها 28 يوماً والإباضة في اليوم 14، ومتوسط مدة الحمل 280 يوماً (40 أسبوعاً) من آخر دورة.",
s: "موعد الولادة المتوقع = أول يوم من آخر دورة + 9 أشهر + 7 أيام."
},
{
q: "A woman with regular 35-day cycles had her LMP on 1 January. When calculating her estimated date of delivery from the LMP, what adjustment should be made to Naegele's rule?",
o: ["No adjustment is needed", "Subtract 7 days from the calculated date", "Add 7 days to the calculated date", "Add 14 days to the calculated date", "Subtract 14 days from the calculated date"],
a: 2,
r: ["The rule assumes a 28-day cycle; a longer cycle means later ovulation.", "Subtracting is for cycles shorter than 28 days.", "Right: the cycle is 7 days longer than 28, so ovulation and the EDD are about 7 days later.", "The difference from 28 days is 7 days, not 14.", "The correction goes in the wrong direction and is too large."],
ra: ["القاعدة تفترض دورة 28 يوماً، والدورة الأطول تعني إباضة متأخرة.", "الطرح يكون للدورات الأقصر من 28 يوماً.", "صحيح: الدورة أطول من 28 يوماً بسبعة أيام، فتتأخر الإباضة وموعد الولادة نحو 7 أيام.", "الفرق عن 28 يوماً هو 7 أيام لا 14.", "التصحيح في الاتجاه الخطأ وأكبر من اللازم."],
x: "Naegele's rule assumes ovulation on day 14 of a 28-day cycle. For a longer cycle, add the number of days by which the cycle exceeds 28; for a shorter cycle, subtract. In practice, the dating ultrasound scan in the first trimester replaces LMP dating.",
xa: "تفترض قاعدة نيغلي حدوث الإباضة في اليوم 14 من دورة مدتها 28 يوماً. إذا كانت الدورة أطول نضيف الفرق عن 28 يوماً، وإذا كانت أقصر نطرح الفرق. وفي الممارسة يُعتمد على تصوير التأريخ بالأمواج فوق الصوتية في الثلث الأول بدل حساب آخر دورة.",
s: "دورة أطول من 28 يوماً: أضف الفرق؛ دورة أقصر: اطرح الفرق."
},
{
q: "At booking, a woman's LMP gives a gestation of 12+2 weeks, but the ultrasound crown–rump length gives 11+0 weeks. Which date should be used for the estimated date of delivery?",
o: ["The LMP date, because the difference is less than 2 weeks", "The ultrasound date from the crown–rump length", "The average of the two dates", "The LMP date, confirmed by a second scan at 20 weeks", "The date from the head circumference at the anomaly scan"],
a: 1,
r: ["When a good-quality dating scan is done in the first trimester, its date is used whatever the LMP.", "Right: CRL between 10+0 and 13+6 weeks is the most accurate way to date the pregnancy, and this EDD is used.", "Dates are not averaged; the scan date is used.", "Waiting for a later scan is less accurate, because biological variation in size increases with gestation.", "Head circumference is used only if the first scan is after 14 weeks; it is less accurate than CRL."],
ra: ["عند إجراء تصوير تأريخ جيد في الثلث الأول يُعتمد تاريخه مهما كان تاريخ آخر دورة.", "صحيح: قياس طول الجنين من الرأس إلى العجز (CRL) بين 10+0 و13+6 أسبوعاً هو الأدق لتأريخ الحمل، ويُعتمد موعد الولادة الناتج عنه.", "لا يُحسب متوسط التاريخين، بل يُعتمد تاريخ التصوير.", "التصوير المتأخر أقل دقة، لأن التفاوت الطبيعي في الحجم يزداد مع تقدم الحمل.", "محيط الرأس يُستعمل فقط إذا كان أول تصوير بعد 14 أسبوعاً، وهو أقل دقة من CRL."],
x: "Pregnancy is best dated by ultrasound: crown–rump length between 10+0 and 13+6 weeks, or head circumference between 14 and 20 weeks if the woman books late. Once set, the scan EDD is used regardless of the LMP. Accurate dating matters for screening tests, assessing growth and timing induction for prolonged pregnancy.",
xa: "أفضل طريقة لتأريخ الحمل هي الأمواج فوق الصوتية: قياس طول الجنين من الرأس إلى العجز بين 10+0 و13+6 أسبوعاً، أو محيط الرأس بين 14 و20 أسبوعاً إذا حضرت الحامل متأخرة. بعد تحديده يُعتمد موعد الولادة حسب التصوير مهما كان تاريخ آخر دورة. دقة التأريخ مهمة لفحوص المسح، وتقييم النمو، وتوقيت تحريض الولادة في الحمل المديد.",
s: "التأريخ الأدق: CRL بين 10 و14 أسبوعاً، ويُعتمد حتى لو خالف تاريخ آخر دورة."
},
{
q: "A woman at 28 weeks has a symphysis–fundal height of 28 cm. From which gestation should SFH be measured and plotted at each antenatal visit?",
o: ["12 weeks", "16 weeks", "20 weeks", "24 weeks", "32 weeks"],
a: 3,
r: ["At 12 weeks the uterus is only just palpable above the symphysis.", "SFH is not reliable this early.", "Formal serial SFH plotting is recommended from 24 weeks, not 20.", "Right: SFH is measured and plotted at each visit from 24 weeks.", "Starting at 32 weeks would miss early growth restriction."],
ra: ["في الأسبوع 12 يكاد الرحم يُجس فوق عظم العانة.", "قياس ارتفاع قاع الرحم غير موثوق في هذا العمر.", "يُوصى بالقياس المنتظم من الأسبوع 24 لا 20.", "صحيح: يُقاس ارتفاع قاع الرحم ويُسجّل على المخطط في كل زيارة من الأسبوع 24.", "البدء في الأسبوع 32 يفوّت اكتشاف تأخر النمو المبكر."],
x: "Symphysis–fundal height is measured from the top of the symphysis pubis to the fundus, with the tape measure facing down to avoid bias, at every antenatal visit from 24 weeks. The mean is about 20 cm at 20 weeks and rises about 1 cm per week (about 36 cm at 36 weeks). Plotting on a customized chart helps detect small and large babies.",
xa: "يُقاس ارتفاع قاع الرحم من أعلى عظم العانة إلى قاع الرحم، مع قلب شريط القياس لتجنب التحيز، في كل زيارة من الأسبوع 24. المتوسط نحو 20 سم في الأسبوع 20 ويزداد نحو 1 سم كل أسبوع (نحو 36 سم في الأسبوع 36). تسجيله على مخطط مخصص للمرأة يساعد في اكتشاف الجنين الصغير أو الكبير.",
s: "ارتفاع قاع الرحم يُقاس من الأسبوع 24، ويساوي تقريباً عمر الحمل بالأسابيع (سم)."
},
{
q: "On abdominal palpation at 37 weeks, the fetal head is felt over the pelvic brim. Only two-fifths of the head can be palpated above the brim. What does this mean?",
o: ["The head is not engaged", "The head is engaged", "The lie is oblique", "The presentation is a brow", "The head is fully free above the brim"],
a: 1,
r: ["When three-fifths or more is palpable, the head is not engaged; here only two-fifths is palpable.", "Right: two-fifths or less palpable means the widest diameter has passed the pelvic brim, so the head is engaged.", "The lie is longitudinal because the head (a pole) is over the pelvis.", "Palpation of fifths says nothing about the attitude of the head.", "A free head is 5/5 palpable."],
ra: ["عند جس ثلاثة أخماس أو أكثر لا يكون الرأس منخرطاً، وهنا يُجس خُمسان فقط.", "صحيح: جس خمسين أو أقل يعني أن أعرض قطر للرأس تجاوز مدخل الحوض، فالرأس منخرط.", "الوضع طولي لأن الرأس (قطب) فوق الحوض.", "عدد الأخماس المجسوسة لا يدل على درجة انثناء الرأس.", "الرأس الحر يُجس كاملاً (5/5)."],
x: "Engagement is assessed by the number of fifths of the fetal head palpable abdominally. When the widest part of the head (the biparietal diameter) has passed through the pelvic brim, two-fifths or less can be felt: the head is engaged. In primigravidae the head often engages from 36 weeks; in multiparous women it may not engage until labour.",
xa: "يُقيَّم انخراط الرأس بعدد أخماس رأس الجنين التي تُجس عبر البطن. عندما يتجاوز أعرض قطر للرأس (القطر بين الجداريين) مدخل الحوض، يُجس خمسان أو أقل، فيكون الرأس منخرطاً. عند البكريات ينخرط الرأس غالباً من الأسبوع 36، أما متعددات الولادة فقد لا ينخرط حتى بدء المخاض.",
s: "رأس مجسوس 2/5 أو أقل = منخرط؛ 3/5 أو أكثر = غير منخرط."
},
{
q: "On palpation at 36 weeks, there is no fetal pole over the pelvic inlet; the head is in the right flank and the breech in the left flank. What is the fetal lie?",
o: ["Longitudinal", "Oblique", "Transverse", "Unstable", "Breech"],
a: 2,
r: ["A longitudinal lie needs a pole over the pelvis.", "In an oblique lie the leading pole lies to one side of the pelvis, not across the abdomen.", "Right: the fetus lies directly across the abdomen with both poles in the flanks.", "An unstable lie is one that changes between visits; one examination cannot show this.", "Breech is a presentation, not a lie."],
ra: ["الوضع الطولي يتطلب وجود قطب فوق الحوض.", "في الوضع المائل يكون القطب الأمامي إلى جانب الحوض، لا عرضياً عبر البطن.", "صحيح: الجنين ممدد عرضياً عبر البطن وقطباه في الخاصرتين.", "الوضع غير الثابت هو الذي يتغير بين الزيارات، ولا يُعرف من فحص واحد.", "المقعدي (Breech) مجيء وليس وضعاً."],
x: "Lie is the relationship of the long axis of the fetus to that of the uterus. If a pole (head or breech) is over the pelvis, the lie is longitudinal. In an oblique lie the leading pole is just to one side of the pelvis; in a transverse lie the fetus lies directly across the abdomen. Presentation (cephalic, breech, shoulder) describes the part over the pelvis.",
xa: "الوضع (Lie) هو علاقة المحور الطولي للجنين بالمحور الطولي للرحم. إذا كان قطب (الرأس أو المقعدة) فوق الحوض فالوضع طولي. في الوضع المائل يكون القطب الأمامي إلى جانب الحوض، وفي الوضع العرضي يكون الجنين ممدداً عبر البطن. أما المجيء (Presentation) فيصف الجزء الموجود فوق الحوض: رأسي أو مقعدي أو كتفي.",
s: "الوضع = محور الجنين بالنسبة للرحم (طولي/مائل/عرضي)؛ المجيء = الجزء فوق الحوض."
},
{
q: "A woman at 34 weeks is being examined lying flat on her back. She becomes pale, dizzy and sweaty. What is the most likely cause, and what should be done?",
o: ["Vasovagal reaction; elevate her legs", "Aortocaval compression; turn her to the left lateral position", "Hypoglycaemia; give oral glucose", "Placental abruption; arrange urgent delivery", "Pulmonary embolism; start oxygen and anticoagulation"],
a: 1,
r: ["Elevating the legs while she stays supine does not relieve compression of the vena cava.", "Right: the gravid uterus compresses the inferior vena cava and aorta when supine, reducing venous return; left lateral tilt relieves it.", "Nothing suggests diabetes or fasting; the timing points to posture.", "There is no pain, bleeding or uterine tenderness.", "Symptoms that start on lying flat and settle with position are typical of supine hypotension, not PE."],
ra: ["رفع الساقين مع بقائها على ظهرها لا يخفف الضغط على الوريد الأجوف.", "صحيح: الرحم الحامل يضغط على الوريد الأجوف السفلي والأبهر عند الاستلقاء على الظهر فيقل العائد الوريدي، والميل إلى الجانب الأيسر يخففه.", "لا شيء يشير إلى السكري أو الصيام، والتوقيت مرتبط بالوضعية.", "لا يوجد ألم أو نزف أو إيلام في الرحم.", "الأعراض التي تبدأ عند الاستلقاء وتتحسن بتغيير الوضعية نموذجية لهبوط الضغط الاستلقائي وليس للصمة رئوية."],
x: "In late pregnancy women should never lie completely flat. The uterus compresses the inferior vena cava (and aorta), reducing venous return and cardiac output: supine hypotension. The patient is examined semi-recumbent or with a left lateral tilt; in collapse or resuscitation the uterus is displaced to the left.",
xa: "في أواخر الحمل يجب ألا تستلقي الحامل على ظهرها تماماً. فالرحم يضغط على الوريد الأجوف السفلي (والأبهر)، فيقل العائد الوريدي والنتاج القلبي، وهذا هو هبوط الضغط الاستلقائي. تُفحص الحامل وهي نصف جالسة أو مائلة إلى اليسار، وفي حالات الانهيار أو الإنعاش يُزاح الرحم إلى اليسار.",
s: "الحامل في أواخر الحمل لا تُفحص مستلقية تماماً على ظهرها: ميل إلى اليسار لتجنب ضغط الوريد الأجوف."
},
{
q: "During a booking visit, which of the following is the most important reason to ask about the outcome of each previous pregnancy in order?",
o: ["To calculate the body mass index", "To identify risks that recur and plan care for this pregnancy", "To decide the blood group of the fetus", "To estimate the date of delivery", "To decide whether a dating scan is needed"],
a: 1,
r: ["BMI comes from height and weight, not obstetric history.", "Right: many problems recur (pre-eclampsia, preterm birth, growth restriction, stillbirth, PPH, caesarean scar), so the past history decides the plan and level of care.", "The fetal blood group cannot be decided from the history.", "The EDD comes from the LMP and the dating scan.", "Every woman is offered a dating scan."],
ra: ["مؤشر كتلة الجسم يُحسب من الطول والوزن لا من القصة التوليدية.", "صحيح: كثير من المشاكل تتكرر (ما قبل الارتعاج، الولادة المبكرة، تأخر النمو، موت الجنين، نزف ما بعد الولادة، ندبة قيصرية)، فالقصة السابقة تحدد خطة الرعاية ومستواها.", "لا يمكن تحديد فصيلة دم الجنين من القصة.", "موعد الولادة يُحسب من آخر دورة وتصوير التأريخ.", "يُعرض تصوير التأريخ على كل الحوامل."],
x: "The past obstetric history, listed pregnancy by pregnancy, identifies recurrent risks: hypertension or pre-eclampsia, preterm birth, small-for-gestational-age babies, stillbirth, gestational diabetes, postpartum haemorrhage, previous caesarean section and perinatal mental illness. This decides whether the woman needs consultant-led care and specific interventions (for example aspirin, serial growth scans, early glucose testing).",
xa: "القصة التوليدية السابقة، مكتوبة حملاً بعد حمل، تكشف المخاطر التي قد تتكرر: ارتفاع الضغط وما قبل الارتعاج، الولادة المبكرة، صغر الجنين، موت الجنين داخل الرحم، سكري الحمل، نزف ما بعد الولادة، القيصرية السابقة، والأمراض النفسية حول الولادة. وعلى أساسها يُقرر هل تحتاج الحامل رعاية يقودها استشاري، وتدخلات محددة مثل الأسبرين أو تصوير النمو المتكرر أو فحص السكر المبكر.",
s: "القصة التوليدية السابقة تحدد مخاطر التكرار وخطة رعاية الحمل الحالي."
},
{
q: "A woman at 32 weeks has an SFH of 27 cm plotted below the 10th centile on her customized chart. What is the most appropriate next step?",
o: ["Repeat SFH measurement in 4 weeks", "Arrange an ultrasound scan for fetal growth and liquor volume", "Induce labour at once", "Reassure her, as SFH is often inaccurate", "Arrange a cardiotocograph only"],
a: 1,
r: ["Waiting 4 weeks could miss worsening growth restriction.", "Right: a single SFH below the 10th centile (or slowing growth) needs an ultrasound for estimated fetal weight, liquor and Doppler.", "There is no evidence yet of fetal compromise to justify delivery at 32 weeks.", "SFH is a screening test; an abnormal result must be followed up, not dismissed.", "A CTG alone does not assess fetal size or growth."],
ra: ["الانتظار 4 أسابيع قد يفوّت تفاقم تأخر النمو.", "صحيح: قياس واحد أقل من المئين العاشر (أو تباطؤ النمو) يستدعي تصويراً بالأمواج فوق الصوتية لتقدير وزن الجنين وكمية السائل والدوبلر.", "لا دليل بعد على ضيق الجنين يبرر الولادة في الأسبوع 32.", "قياس ارتفاع قاع الرحم فحص مسح، ونتيجته غير الطبيعية تحتاج متابعة لا تجاهلاً.", "تخطيط قلب الجنين وحده لا يقيّم حجم الجنين ونموه."],
x: "SFH is a screening test for fetal growth. A first measurement below the 10th centile, or serial measurements that are static or cross centiles, should prompt an ultrasound scan for estimated fetal weight, amniotic fluid and umbilical artery Doppler. Women in whom SFH is unreliable (high BMI, large fibroids) should have serial scans instead.",
xa: "قياس ارتفاع قاع الرحم فحص مسح لنمو الجنين. إذا كان أول قياس أقل من المئين العاشر، أو كانت القياسات المتتالية ثابتة أو تعبر المئينات نزولاً، يجب طلب تصوير بالأمواج فوق الصوتية لتقدير وزن الجنين وكمية السائل الأمنيوسي ودوبلر الشريان السري. أما الحوامل اللواتي يكون القياس عندهن غير موثوق (سمنة شديدة، أورام ليفية كبيرة) فيُتابعن بتصوير متكرر.",
s: "ارتفاع قاع الرحم أقل من المئين العاشر أو نمو بطيء ← تصوير لتقدير الوزن والسائل والدوبلر."
},
{
q: "Which part of the social history at booking is most important to ask in private, without the partner present?",
o: ["Occupation", "Smoking", "Domestic abuse", "Housing", "Alcohol intake"],
a: 2,
r: ["Occupation can be asked in front of the partner.", "Smoking matters but does not need privacy for safety reasons.", "Right: domestic abuse often starts or worsens in pregnancy; every woman should be asked in private at least once.", "Housing can be discussed with the partner present.", "Alcohol use matters but the safety issue is greatest for domestic abuse."],
ra: ["يمكن السؤال عن المهنة بحضور الزوج.", "التدخين مهم لكنه لا يتطلب الخصوصية لأسباب تتعلق بالسلامة.", "صحيح: العنف الأسري كثيراً ما يبدأ أو يزداد في الحمل، ويجب سؤال كل حامل عنه على انفراد مرة واحدة على الأقل.", "يمكن مناقشة السكن بحضور الزوج.", "تعاطي الكحول مهم، لكن مسألة السلامة أكبر في العنف الأسري."],
x: "Pregnancy is a time of increased risk of domestic violence, which is linked to miscarriage, abruption, preterm birth and maternal death. Every woman should be seen alone at least once during antenatal care and asked directly and sensitively; professional interpreters (not family members) should be used when needed.",
xa: "الحمل فترة يزداد فيها خطر العنف الأسري، وهو مرتبط بالإجهاض وانفكاك المشيمة والولادة المبكرة ووفاة الأم. يجب رؤية كل حامل وحدها مرة واحدة على الأقل أثناء رعاية الحمل وسؤالها مباشرة وبلطف، مع استخدام مترجم محترف عند الحاجة لا أحد أفراد العائلة.",
s: "اسأل كل حامل عن العنف الأسري على انفراد مرة واحدة على الأقل."
},
{
q: "In a woman at 38 weeks with the occiput lying towards the mother's back and to the left, which fetal position is this?",
o: ["Left occipito-anterior", "Right occipito-posterior", "Left occipito-posterior", "Direct occipito-anterior", "Left occipito-transverse"],
a: 2,
r: ["In occipito-anterior positions the occiput faces the mother's front.", "The occiput is on the mother's left, not her right.", "Right: the occiput is to the left and towards the mother's back (posterior).", "Direct OA means the occiput is directly behind the symphysis pubis.", "In OT the occiput points directly to the side, not backwards."],
ra: ["في الوضعيات القذالية الأمامية يتجه القذال نحو بطن الأم.", "القذال إلى يسار الأم لا يمينها.", "صحيح: القذال إلى اليسار ونحو ظهر الأم (خلفي).", "القذالي الأمامي المباشر يعني أن القذال خلف عظم العانة مباشرة.", "في الوضعية المستعرضة يتجه القذال إلى الجانب مباشرة لا إلى الخلف."],
x: "Position describes the relationship of the denominator of the presenting part to the maternal pelvis. For a vertex presentation the denominator is the occiput: left or right, and anterior, transverse or posterior. Occipito-posterior positions often cause backache and a longer labour, and many rotate to anterior.",
xa: "الوضعية (Position) هي علاقة نقطة الدلالة في الجزء المتقدم بحوض الأم. في المجيء القمّي تكون نقطة الدلالة هي القذال: يميناً أو يساراً، وأمامياً أو مستعرضاً أو خلفياً. الوضعيات القذالية الخلفية تسبب غالباً ألم الظهر ومخاضاً أطول، وكثير منها يدور إلى الأمام.",
s: "الوضعية تُسمّى بموقع القذال: يمين/يسار + أمامي/مستعرض/خلفي."
},
{
q: "A woman at 30 weeks attends with vaginal bleeding. Before any digital vaginal examination, what must be excluded?",
o: ["Cervical ectropion", "Placenta praevia", "Urinary tract infection", "Vaginal candidiasis", "Preterm rupture of membranes"],
a: 1,
r: ["An ectropion is a cause of bleeding but does not make examination dangerous.", "Right: a digital examination can cause torrential haemorrhage if the placenta is low; check the placental site on the scan first.", "A UTI does not make vaginal examination dangerous.", "Candidiasis does not cause dangerous bleeding.", "Rupture of membranes is assessed with a speculum, and is not the danger of digital examination in bleeding."],
ra: ["الشتر (Ectropion) سبب للنزف لكنه لا يجعل الفحص خطيراً.", "صحيح: الفحص المهبلي بالإصبع قد يسبب نزفاً غزيراً إذا كانت المشيمة منخفضة، لذا يجب التأكد من موقع المشيمة بالتصوير أولاً.", "التهاب المسالك البولية لا يجعل الفحص المهبلي خطيراً.", "الفطريات المهبلية لا تسبب نزفاً خطيراً.", "تمزق الأغشية يُقيّم بالمنظار، وليس هو خطر الفحص بالإصبع عند النزف."],
x: "In antepartum haemorrhage, digital vaginal examination must not be done until placenta praevia has been excluded by ultrasound (or the anomaly scan report). A speculum examination is safe and can show local causes such as ectropion or polyps, and the amount of bleeding.",
xa: "في نزف ما قبل الولادة لا يُجرى الفحص المهبلي بالإصبع قبل استبعاد المشيمة المنزاحة بالأمواج فوق الصوتية (أو تقرير تصوير التشوهات). أما الفحص بالمنظار فهو آمن، ويكشف الأسباب الموضعية مثل الشتر أو السلائل، ويُظهر كمية النزف.",
s: "نزف في الحمل: لا فحص مهبلي بالإصبع قبل استبعاد المشيمة المنزاحة."
},
{
q: "Which drug history item at booking is most important to check in a woman planning to continue her pregnancy?",
o: ["Use of paracetamol", "Folic acid supplementation", "Use of antacids", "Use of iron in a previous pregnancy", "Use of oral contraceptives before conception"],
a: 1,
r: ["Paracetamol is generally safe in pregnancy.", "Right: folic acid (400 micrograms, or 5 mg if high risk) reduces neural tube defects, and should continue until 12 weeks.", "Antacids are not harmful.", "Past iron use is not a key risk.", "Contraceptive use before conception does not harm the fetus."],
ra: ["الباراسيتامول آمن عموماً في الحمل.", "صحيح: حمض الفوليك (400 ميكروغرام، أو 5 ملغ لعالية الخطورة) يقلل عيوب الأنبوب العصبي، ويستمر حتى الأسبوع 12.", "مضادات الحموضة غير ضارة.", "استعمال الحديد في حمل سابق ليس خطراً مهماً.", "استعمال حبوب منع الحمل قبل الحمل لا يضر الجنين."],
x: "Ask about all medication, including over-the-counter drugs, and about folic acid. Folic acid 400 micrograms daily is advised from before conception until 12 weeks; 5 mg daily for women at higher risk of neural tube defects (previous affected pregnancy, diabetes, antiepileptic drugs, BMI 30 or more). Potentially teratogenic drugs (for example valproate, warfarin, ACE inhibitors) must be reviewed.",
xa: "يجب السؤال عن جميع الأدوية، بما فيها التي تُصرف دون وصفة، وعن حمض الفوليك. يُنصح بحمض الفوليك 400 ميكروغرام يومياً من قبل الحمل حتى الأسبوع 12، و5 ملغ يومياً للحوامل عالِيات الخطورة لعيوب الأنبوب العصبي (حمل سابق مصاب، سكري، أدوية الصرع، مؤشر كتلة جسم 30 أو أكثر). كما يجب مراجعة الأدوية التي قد تسبب التشوهات مثل الفالبروات والوارفارين ومثبطات الإنزيم المحول للأنجيوتنسين.",
s: "حمض الفوليك 400 ميكروغرام (5 ملغ لعالية الخطورة) قبل الحمل حتى 12 أسبوعاً."
}
]);
