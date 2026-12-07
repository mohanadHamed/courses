MEDBANK.add("h-o-11", [
{
q: "A new test for pre-eclampsia has a sensitivity of 80% and a specificity of 90%. What is its positive likelihood ratio?",
qa: "اختبار جديد لما قبل الإرجاج حساسيته 80% ونوعيته 90%. ما نسبة الأرجحية الإيجابية له؟",
o: ["0.22", "8", "0.89", "9", "4"],
a: 1,
r: ["0.22 is the negative likelihood ratio: (1 − sensitivity) / specificity = 0.2 / 0.9.", "Right: positive likelihood ratio = sensitivity / (1 − specificity) = 0.8 / 0.1 = 8. A positive result multiplies the pre-test odds by 8. Unlike predictive values, likelihood ratios do not depend on prevalence.", "0.89 is the mean of sensitivity and specificity (a meaningless figure here).", "9 would require a specificity of about 91%.", "4 would correspond to 1 − specificity of 0.2 (specificity 80%)."],
ra: ["0.22 هي النسبة الأرجحية السلبية: (1 − الحساسية) / النوعية = 0.2 / 0.9.", "صحيح: النسبة الأرجحية الإيجابية = الحساسية / (1 − النوعية) = 0.8 / 0.1 = 8. والنتيجة الإيجابية تضرب الأرجحية قبل الفحص في 8. وبخلاف القيم التنبؤية لا تعتمد النسب الأرجحية على الانتشار.", "0.89 متوسط الحساسية والنوعية (رقم بلا معنى هنا).", "9 تتطلب نوعية نحو 91%.", "4 توافق 1 − النوعية = 0.2 (نوعية 80%)."],
x: "A positive LR above 10 or a negative LR below 0.1 usually changes clinical decisions substantially.",
xa: "النسبة الإيجابية فوق 10 أو السلبية تحت 0.1 تغير القرار السريري عادة تغييراً كبيراً.",
s: "LR+ = الحساسية / (1 − النوعية)؛ LR− = (1 − الحساسية) / النوعية."
},
{
q: "Researchers identify 300 women who had a stillbirth and 600 women with a live birth from the same hospitals, then compare how often each group had slept supine in late pregnancy. Which measure of association does this design estimate?",
qa: "يحدد باحثون 300 امرأة حدثت لهن ولادة جنين ميت و600 امرأة بولادة حية من المستشفيات نفسها، ثم يقارنون كم مرة نامت كل مجموعة على الظهر في أواخر الحمل. أي مقياس ارتباط يقدّره هذا التصميم؟",
o: ["Relative risk", "Odds ratio", "Incidence rate", "Number needed to treat", "Hazard ratio"],
a: 1,
r: ["Relative risk needs incidence in exposed and unexposed groups, which a case-control design cannot provide because the investigators fix the number of cases.", "Right: this is a case-control study: participants are selected by outcome and exposure is compared. It estimates the odds ratio, which approximates the relative risk when the outcome is rare (as with stillbirth). Case-control designs are efficient for rare outcomes but prone to recall and selection bias.", "Incidence cannot be calculated when the number of cases is fixed by design.", "NNT comes from trials (absolute risk differences).", "Hazard ratios come from time-to-event (survival) analyses, usually in cohorts or trials."],
ra: ["الخطر النسبي يحتاج معدل الحدوث في المعرضين وغير المعرضين، وتصميم الحالات والشواهد لا يوفره لأن الباحثين يحددون عدد الحالات.", "صحيح: هذه دراسة حالات وشواهد: يُختار المشاركون حسب النتيجة وتُقارن نسبة التعرض. وهي تقدر نسبة الأرجحية التي تقارب الخطر النسبي عندما تكون النتيجة نادرة (كموت الجنين). وتصاميم الحالات والشواهد فعالة للنتائج النادرة لكنها عرضة لتحيز التذكر والاختيار.", "لا يمكن حساب معدل الحدوث عندما يُحدد عدد الحالات بالتصميم.", "العدد اللازم للعلاج يأتي من التجارب (فروق الخطر المطلقة).", "نسب الخطورة تأتي من تحليلات الزمن حتى الحدث، عادة في الأتراب أو التجارب."],
x: "Cohort studies start from exposure and follow people forward, allowing calculation of incidence and relative risk.",
xa: "تبدأ دراسات الأتراب من التعرض وتتابع المشاركين للأمام، فتتيح حساب معدل الحدوث والخطر النسبي.",
s: "دراسة حالات وشواهد → نسبة الأرجحية (تقارب الخطر النسبي في النتائج النادرة)."
},
{
q: "In a randomised trial of a new tocolytic versus placebo, 15% of women in each arm crossed over to the other treatment. Which analysis best preserves the benefits of randomisation for the primary result?",
qa: "في تجربة عشوائية لمثبط مخاض جديد مقابل دواء وهمي، انتقلت 15% من النساء في كل ذراع إلى العلاج الآخر. أي تحليل يحافظ على فوائد التوزيع العشوائي أكثر للنتيجة الأساسية؟",
o: ["Per-protocol analysis, including only women who received their allocated treatment", "Intention-to-treat analysis", "As-treated analysis, grouping women by the drug they actually received", "Excluding all women who crossed over and re-randomising them", "Subgroup analysis of women who adhered fully"],
a: 1,
r: ["Per-protocol analysis removes non-adherent women, who may differ systematically, so groups are no longer comparable.", "Right: intention-to-treat analyses all participants in the groups to which they were randomised, whatever treatment they received. It preserves the balance of known and unknown confounders achieved by randomisation and reflects real-world effectiveness; crossover tends to bias results towards no difference.", "As-treated analysis breaks randomisation and introduces confounding.", "Re-randomisation after crossover is not a recognised analysis.", "Subgroup analyses are secondary and prone to chance findings."],
ra: ["تحليل حسب البروتوكول يستبعد غير الملتزمات وقد يختلفن منهجياً، فلا تعود المجموعات متكافئة.", "صحيح: تحليل نية العلاج يحلل كل المشاركات في المجموعات التي وُزعن عليها عشوائياً أياً كان العلاج المتلقى. ويحافظ على توازن العوامل المربكة المعروفة وغير المعروفة الذي حققه التوزيع العشوائي، ويعكس الفعالية الواقعية، والتبادل يميل لتحيز النتائج نحو عدم الفرق.", "التحليل حسب العلاج المتلقى يكسر العشوائية ويدخل الإرباك.", "إعادة التوزيع بعد التبادل ليست تحليلاً معتمداً.", "تحليلات المجموعات الفرعية ثانوية وعرضة لنتائج الصدفة."],
x: "In non-inferiority trials, both intention-to-treat and per-protocol analyses are reported, because ITT can falsely favour non-inferiority.",
xa: "في تجارب عدم الدونية يُعرض تحليل نية العلاج وحسب البروتوكول معاً، لأن نية العلاج قد ترجح عدم الدونية زيفاً.",
s: "نية العلاج: تحليل الجميع حسب التوزيع العشوائي → يحافظ على فوائد العشوائية."
},
{
q: "A meta-analysis reports that progesterone reduced preterm birth with a relative risk of 0.80 (95% confidence interval 0.62 to 1.03). Which interpretation is correct?",
qa: "يذكر تحليل تلوي أن البروجسترون خفّض الولادة الباكرة بخطر نسبي 0.80 (فاصل الثقة 95% من 0.62 إلى 1.03). أي تفسير صحيح؟",
o: ["Progesterone significantly reduces preterm birth by 20%", "Not significant at 5%; data fit a 38% reduction to a 3% increase", "The result proves progesterone has no effect", "The 95% CI means there is a 95% chance the true RR is 0.80", "Significant at 5% because the point estimate is below 1"],
a: 1,
r: ["The interval includes 1, so the result is not statistically significant at the 5% level.", "Right: a 95% CI that crosses 1 (no effect) means the result is not statistically significant at p < 0.05. The data are compatible with effects ranging from a 38% reduction to a 3% increase in risk. Absence of significance is not proof of no effect; the study may be underpowered.", "A non-significant result does not prove there is no effect.", "The CI is a range of values compatible with the data; the point estimate is 0.80, but the interval expresses uncertainty about it.", "Significance depends on whether the CI excludes 1, not on the point estimate."],
ra: ["الفترة تتضمن 1، فالنتيجة ليست ذات دلالة إحصائية عند مستوى 5%.", "صحيح: فترة الثقة 95% التي تعبر 1 (لا أثر) تعني أن النتيجة غير دالة عند p < 0.05. والبيانات متوافقة مع آثار من نقص 38% إلى زيادة 3% في الخطر. وغياب الدلالة ليس دليلاً على انعدام الأثر، فقد تكون الدراسة ضعيفة القوة.", "النتيجة غير الدالة لا تثبت انعدام الأثر.", "فترة الثقة مجال قيم متوافقة مع البيانات؛ التقدير النقطي 0.80 والفترة تعبر عن عدم اليقين حوله.", "الدلالة تعتمد على استبعاد الفترة للقيمة 1 لا على التقدير النقطي."],
x: "For ratio measures the null value is 1; for differences (e.g. mean difference, risk difference) it is 0.",
xa: "للمقاييس النسبية قيمة اللاأثر 1، وللفروق (فرق المتوسط، فرق الخطر) هي 0.",
s: "RR 0.80 (0.62–1.03) → غير دال لأن الفترة تعبر 1؛ ليس دليلاً على انعدام الأثر."
},
{
q: "A screening programme for ovarian cancer detects tumours earlier, and 5-year survival from diagnosis rises from 40% to 60%. However, mortality from ovarian cancer in the screened population is unchanged. Which bias best explains the apparent survival benefit?",
qa: "برنامج مسح لسرطان المبيض يكشف الأورام أبكر، ويرتفع البقاء 5 سنوات من التشخيص من 40% إلى 60%. لكن الوفيات من سرطان المبيض في المجتمع الممسوح لم تتغير. أي تحيز يفسر أكثر فائدة البقاء الظاهرية؟",
o: ["Selection bias", "Lead-time bias", "Recall bias", "Publication bias", "Attrition bias"],
a: 1,
r: ["Selection (healthy-volunteer) bias may contribute, but the key feature here is earlier diagnosis without a change in time of death.", "Right: lead-time bias occurs when screening advances the time of diagnosis without delaying death, so survival measured from diagnosis appears longer. Length-time bias (detecting slower-growing tumours) and overdiagnosis also inflate survival. Mortality reduction in a randomised trial is the appropriate outcome; UKCTOCS showed no significant reduction in ovarian cancer deaths.", "Recall bias affects retrospective exposure reporting.", "Publication bias concerns which studies are published.", "Attrition bias results from differential loss to follow-up."],
ra: ["تحيز الاختيار (المتطوع السليم) قد يسهم، لكن السمة الأساسية هنا تشخيص أبكر دون تغير موعد الوفاة.", "صحيح: يحدث تحيز وقت التقدم عندما يقدم المسح موعد التشخيص دون تأخير الوفاة، فيبدو البقاء المقاس من التشخيص أطول. وتحيز طول الوقت (كشف الأورام الأبطأ نمواً) والإفراط في التشخيص يضخمان البقاء أيضاً. والنتيجة المناسبة هي نقص الوفيات في تجربة عشوائية، وقد أظهرت UKCTOCS عدم نقص دال في وفيات سرطان المبيض.", "تحيز التذكر يؤثر في الإبلاغ الرجعي عن التعرض.", "تحيز النشر يخص الدراسات المنشورة.", "تحيز الفقد ينتج عن اختلاف الفقد في المتابعة."],
x: "Screening programmes should be judged by disease-specific or all-cause mortality in randomised trials, not by survival from diagnosis.",
xa: "تُقيم برامج المسح بالوفيات النوعية أو الكلية في التجارب العشوائية لا بالبقاء من التشخيص.",
s: "بقاء أطول من التشخيص دون تغير الوفيات → تحيز وقت التقدم."
},
{
q: "A meta-analysis of 12 trials of a cervical pessary reports a pooled risk ratio with an I² statistic of 78%. What does this indicate?",
qa: "يذكر تحليل تلوي لـ 12 تجربة للفرزجة العنقية نسبة خطر مجمّعة مع إحصائية I² تبلغ 78%. على ماذا يدل ذلك؟",
o: ["78% of the trials were of high quality", "Substantial heterogeneity between trials", "A 78% probability that the pooled result is correct", "Strong evidence of publication bias", "The pessary reduces preterm birth by 78%"],
a: 1,
r: ["I² does not measure trial quality.", "Right: I² describes the percentage of variation across studies due to heterogeneity rather than chance; values above about 75% indicate considerable heterogeneity. The pooled estimate should be interpreted cautiously, a random-effects model used, and sources of heterogeneity (population, device, outcome definitions) explored. Pessary trials have indeed given conflicting results.", "I² is not a probability of correctness.", "Publication bias is assessed with funnel plots and related tests, not I².", "I² says nothing about effect size."],
ra: ["I² لا يقيس جودة التجارب.", "صحيح: يصف I² نسبة التباين بين الدراسات الناتجة عن عدم التجانس لا الصدفة، والقيم فوق نحو 75% تدل على عدم تجانس كبير. ويُفسر التقدير المجمع بحذر ويُستخدم نموذج الآثار العشوائية وتُستكشف مصادر عدم التجانس (المجتمع، الجهاز، تعريف النتائج). وقد أعطت تجارب الحلقة المهبلية نتائج متضاربة فعلاً.", "I² ليس احتمال صحة.", "تحيز النشر يُقيم بمخططات القمع والاختبارات المرتبطة لا بـI².", "I² لا يخبر عن حجم الأثر."],
x: "Roughly, I² of 0–40% may be unimportant, 30–60% moderate, 50–90% substantial and 75–100% considerable heterogeneity (Cochrane).",
xa: "تقريباً: I² بين 0 و40% قد يكون غير مهم، و30–60% متوسط، و50–90% كبير، و75–100% كبير جداً (كوكرين).",
s: "I² = 78% → عدم تجانس كبير بين الدراسات؛ فسّر بحذر واستخدم الآثار العشوائية."
},
{
q: "A funnel plot of trials of an intervention for preterm birth shows that small trials with large beneficial effects are present, but small trials showing no benefit or harm are missing. What is the most likely explanation?",
qa: "يُظهر مخطط القمع (funnel plot) لتجارب تدخل للولادة الباكرة وجود تجارب صغيرة بآثار مفيدة كبيرة، لكن التجارب الصغيرة التي لا تُظهر فائدة أو تُظهر ضرراً مفقودة. ما التفسير الأرجح؟",
o: ["Lead-time bias", "Publication bias (small-study effects)", "Regression to the mean", "Contamination between trial arms", "Confounding by indication"],
a: 1,
r: ["Lead-time bias relates to screening and survival.", "Right: an asymmetric funnel plot, with small negative studies missing, suggests publication bias: small studies with favourable results are more likely to be published. Other small-study effects (poorer methodological quality in small trials, true heterogeneity) can also cause asymmetry. Searching trial registries and unpublished data helps.", "Regression to the mean affects repeated measurements in individuals selected for extreme values.", "Contamination dilutes the difference between arms within a trial.", "Confounding by indication occurs in observational studies when the reason for treatment is linked to the outcome."],
ra: ["تحيز وقت التقدم يتعلق بالمسح والبقاء.", "صحيح: مخطط القمع غير المتناظر مع غياب الدراسات الصغيرة السلبية يوحي بتحيز النشر: فالدراسات الصغيرة ذات النتائج الإيجابية أكثر احتمالاً للنشر. وقد تسبب تأثيرات الدراسات الصغيرة الأخرى (ضعف الجودة المنهجية، عدم التجانس الحقيقي) عدم التناظر أيضاً. والبحث في سجلات التجارب والبيانات غير المنشورة يساعد.", "الارتداد نحو المتوسط يؤثر في القياسات المتكررة لأفراد مختارين بقيم متطرفة.", "التلوث يخفف الفرق بين الذراعين داخل التجربة.", "الإرباك بالاستطباب يحدث في الدراسات الرصدية حين يرتبط سبب العلاج بالنتيجة."],
x: "Prospective trial registration before recruitment is required by major journals to reduce selective publication.",
xa: "تشترط المجلات الكبرى تسجيل التجارب مسبقاً قبل التجنيد لإنقاص النشر الانتقائي.",
s: "مخطط قمع غير متناظر مع غياب الدراسات الصغيرة السلبية → تحيز النشر."
},
{
q: "A woman with moderate mitral stenosis is counselled about when her cardiac workload will be greatest. At which time is cardiac output highest?",
qa: "امرأة مصابة بتضيق تاجي متوسط تُرشد حول متى يكون عبء قلبها الأكبر. في أي وقت يكون النتاج القلبي الأعلى؟",
o: ["At 12 weeks, when most of the pregnancy rise has occurred", "Immediately after birth", "At 40 weeks, before labour starts", "At 6 weeks postpartum", "In the first stage of labour, between contractions"],
a: 1,
r: ["Cardiac output starts to rise from about 5 weeks but continues to increase into the second trimester.", "Right: cardiac output rises 30–50% in pregnancy, mostly by 20–24 weeks, increases further with each contraction in labour, and peaks immediately after birth (up to 60–80% above pre-pregnancy values) because of autotransfusion from the contracted uterus and relief of caval compression. This is why women with stenotic valve lesions often decompensate postpartum.", "Cardiac output plateaus or falls slightly at term, especially supine.", "By 6 weeks it is returning towards pre-pregnancy values.", "Output increases in labour, especially during contractions, but the peak is immediately after birth."],
ra: ["يبدأ النتاج القلبي بالارتفاع من نحو الأسبوع الخامس لكنه يستمر بالازدياد حتى الثلث الثاني.", "صحيح: يرتفع النتاج القلبي 30–50% في الحمل، معظمه بحلول 20–24 أسبوعاً، ويزداد أكثر مع كل انقباضة في المخاض، ويبلغ ذروته بعد الولادة مباشرة (حتى 60–80% فوق ما قبل الحمل) بسبب النقل الذاتي من الرحم المتقلص وزوال ضغط الوريد الأجوف. ولهذا تتدهور مريضات تضيق الصمامات غالباً بعد الولادة.", "يستقر النتاج القلبي أو ينخفض قليلاً عند التمام، خاصة بالاستلقاء.", "بحلول 6 أسابيع يعود نحو قيم ما قبل الحمل.", "يزداد في المخاض خاصة مع الانقباضات، لكن الذروة بعد الولادة مباشرة."],
x: "Systemic vascular resistance falls by about 20–30% in early pregnancy, mainly through progesterone and nitric oxide.",
xa: "تنخفض المقاومة الوعائية الجهازية نحو 20–30% في بداية الحمل، أساساً بالبروجسترون وأكسيد النتريك.",
s: "ذروة النتاج القلبي بعد الولادة مباشرة (نقل ذاتي) → خطر تدهور أمراض الصمامات."
},
{
q: "Which statement about the haematological changes of normal pregnancy is correct?",
qa: "أي عبارة عن التغيرات الدموية في الحمل الطبيعي صحيحة؟",
o: ["Red cell mass falls, causing the physiological anaemia of pregnancy", "Plasma volume rises about 40–50%, red cell mass about 20–30%", "Plasma volume and red cell mass rise by the same proportion", "Haemoglobin is lowest in the first trimester", "White cell count falls in pregnancy and labour"],
a: 1,
r: ["Red cell mass increases; the anaemia is dilutional.", "Right: plasma volume rises by about 40–50% while red cell mass rises by about 20–30%, producing haemodilution with a fall in haemoglobin, haematocrit and blood viscosity, which favours placental perfusion. UK thresholds for anaemia are Hb below 110 g/L in the first trimester, below 105 g/L in the second and third, and below 100 g/L postpartum.", "The disproportion causes haemodilution.", "Haemoglobin is lowest in the late second and early third trimester.", "White cell count rises, especially in labour (neutrophilia)."],
ra: ["كتلة الكريات الحمر تزداد، وفقر الدم تمددي.", "صحيح: يرتفع حجم البلازما نحو 40–50% بينما ترتفع كتلة الكريات الحمر نحو 20–30%، فيحدث تمدد مع انخفاض الخضاب والهيماتوكريت ولزوجة الدم، مما يحسن تروية المشيمة. وعتبات فقر الدم البريطانية: Hb أقل من 110 في الثلث الأول، وأقل من 105 في الثاني والثالث، وأقل من 100 بعد الولادة.", "عدم التناسب يسبب التمدد.", "يكون الخضاب أدنى في أواخر الثلث الثاني وأوائل الثالث.", "يرتفع تعداد الكريات البيض خاصة في المخاض (عدلات)."],
x: "Iron requirements rise to about 4–6 mg per day in the second and third trimesters.",
xa: "تزداد حاجة الحديد إلى نحو 4–6 ملغ يومياً في الثلثين الثاني والثالث.",
s: "البلازما +40–50% والكريات الحمر +20–30% → فقر دم تمددي؛ العتبات 110/105/100."
},
{
q: "In a gynaecoid pelvis, which diameter forms the narrowest part of the birth canal (the plane of least pelvic dimensions)?",
qa: "في الحوض الأنثوي النموذجي (gynaecoid)، أي قطر يشكل أضيق جزء في قناة الولادة (مستوى أصغر أبعاد الحوض)؟",
o: ["The anteroposterior diameter of the inlet (obstetric conjugate)", "The interspinous diameter of the midpelvis", "The transverse diameter of the inlet", "The anteroposterior diameter of the outlet", "The oblique diameter of the inlet"],
a: 1,
r: ["The obstetric conjugate (about 11 cm) is the narrowest inlet diameter but not the narrowest of the canal.", "Right: the interspinous diameter (about 10–11 cm) at the level of the ischial spines is the narrowest diameter of the birth canal. The ischial spines also mark station 0 and are a landmark for the pudendal nerve block.", "The transverse inlet diameter (about 13 cm) is the widest inlet diameter.", "The outlet AP diameter (about 11.5–13 cm) increases as the coccyx moves back.", "The oblique inlet diameter is about 12 cm."],
ra: ["القطر المقترن التوليدي (نحو 11 سم) أضيق أقطار المدخل لكنه ليس أضيق القناة.", "صحيح: القطر بين الشوكتين الوركيتين (نحو 10–11 سم) هو أضيق أقطار قناة الولادة. وتمثل الشوكتان أيضاً المستوى 0 وعلامة لإحصار العصب الفرجي.", "القطر المستعرض للمدخل (نحو 13 سم) أعرض أقطاره.", "القطر الأمامي الخلفي للمخرج (نحو 11.5–13 سم) يزداد مع تراجع العصعص.", "القطر المائل للمدخل نحو 12 سم."],
x: "The diagonal conjugate, measured clinically, is about 1.5–2 cm longer than the obstetric conjugate.",
xa: "القطر المقترن القطري المقاس سريرياً أطول بنحو 1.5–2 سم من المقترن التوليدي.",
s: "أضيق قطر في قناة الولادة: بين الشوكتين الوركيتين (نحو 10 سم)."
},
{
q: "A fetus is in a direct occipito-posterior position with a deflexed head. Which presenting diameter is the head most likely to present?",
qa: "جنين بوضعية قذالية خلفية مباشرة مع رأس غير منثنٍ. أي قطر متقدم هو الأرجح أن يتقدم به الرأس؟",
o: ["Suboccipitobregmatic, 9.5 cm", "Occipitofrontal, 11.5 cm", "Mentovertical, 13.5 cm", "Submentobregmatic, 9.5 cm", "Biparietal, 9.5 cm"],
a: 1,
r: ["Suboccipitobregmatic is the diameter of a well-flexed vertex in an occipito-anterior position.", "Right: a deflexed occipito-posterior head presents the occipitofrontal diameter (about 11.5 cm), which explains slower progress and more operative birth. With flexion the suboccipitofrontal diameter (about 10 cm) presents; rotation to OA allows the suboccipitobregmatic diameter (9.5 cm).", "Mentovertical is the brow presentation diameter.", "Submentobregmatic is the face presentation diameter.", "The biparietal diameter is a transverse diameter, not the anteroposterior presenting diameter."],
ra: ["القطر تحت القذالي الجبهي القمي هو قطر الرأس المنثني جيداً في الوضع القذالي الأمامي.", "صحيح: الرأس غير المنثني في الوضع القذالي الخلفي يقدم القطر القذالي الجبهي (نحو 11.5 سم)، ما يفسر بطء التقدم وكثرة الولادة الجراحية. ومع الانثناء يقدم القطر تحت القذالي الجبهي (نحو 10 سم)، والدوران للأمامي يتيح القطر تحت القذالي البريغمي (9.5 سم).", "الذقني القمي قطر المجيء الجبهي.", "تحت الذقني البريغمي قطر المجيء الوجهي.", "القطر بين الجداريين قطر مستعرض لا القطر الأمامي الخلفي المتقدم."],
x: "About 10–20% of fetuses are OP at the start of labour, but most rotate; only about 5% remain OP at birth.",
xa: "نحو 10–20% من الأجنة في وضع خلفي عند بدء المخاض، لكن معظمها يدور، ونحو 5% فقط يبقى خلفياً عند الولادة.",
s: "قذالي خلفي غير منثنٍ → القطر القذالي الجبهي 11.5 سم."
},
{
q: "Which nerve pathways carry labour pain, and how does this guide analgesia?",
qa: "أي مسارات عصبية تنقل ألم المخاض، وكيف يوجّه ذلك التسكين؟",
o: ["First- and second-stage pain are both carried by the pudendal nerve (S2–S4)", "First stage T10–L1 visceral; second stage S2–S4 pudendal", "First stage S2–S4; second stage T10–L1", "All labour pain travels in the lumbar plexus (L1–L4)", "First-stage pain is carried by the vagus nerve"],
a: 1,
r: ["A pudendal block relieves perineal pain in the second stage but not uterine contraction pain.", "Right: first-stage pain (uterine contraction and cervical dilatation) is visceral, carried by afferents accompanying sympathetic nerves to T10–L1. Second-stage pain from vaginal and perineal stretch is somatic, carried by the pudendal nerve (S2–S4). An epidural must cover T10 to S4 for complete labour analgesia; a pudendal block helps only perineal pain.", "The segments are reversed.", "The lumbar plexus does not carry uterine afferents.", "The vagus does not carry uterine pain."],
ra: ["إحصار العصب الفرجي يخفف ألم العجان في المرحلة الثانية لا ألم انقباض الرحم.", "صحيح: ألم المرحلة الأولى (انقباض الرحم وتوسع العنق) حشوي تنقله ألياف واردة ترافق الأعصاب الودية إلى T10–L1. وألم المرحلة الثانية من تمدد المهبل والعجان جسدي ينقله العصب الفرجي (S2–S4). ويجب أن تغطي فوق الجافية من T10 إلى S4 لتسكين كامل، وإحصار الفرجي يفيد ألم العجان فقط.", "المستويات معكوسة.", "الضفيرة القطنية لا تنقل الألياف الواردة الرحمية.", "العصب المبهم لا ينقل ألم الرحم."],
x: "A sensory block to T4 is needed for caesarean section because of peritoneal handling.",
xa: "يلزم حصار حسي حتى T4 للقيصرية بسبب التعامل مع الصفاق.",
s: "ألم المرحلة الأولى T10–L1 (حشوي)، والثانية S2–S4 (الفرجي)."
},
{
q: "A woman with epilepsy on phenytoin has more seizures at 28 weeks. Her total phenytoin level has fallen below the target range and her albumin is 26 g/L. What is the most appropriate action?",
qa: "امرأة مصابة بالصرع على phenytoin تزداد نوباتها في الأسبوع 28. انخفض مستوى الفينيتوين الكلي أقل من المدى المستهدف والألبومين 26 g/L. ما الإجراء الأنسب؟",
o: ["Increase the dose until the total level is back in the usual range", "Measure the free (unbound) phenytoin level before changing the dose", "Switch to valproate, which has more stable pharmacokinetics", "Give IV albumin to raise protein binding", "No action, as total levels do not change in pregnancy"],
a: 1,
r: ["Raising the dose to normalise total levels can cause toxicity, because the free fraction rises when albumin falls.", "Right: in pregnancy, falling albumin increases the free (active) fraction of highly protein-bound drugs such as phenytoin, while total levels fall (also from increased clearance and volume of distribution). Free phenytoin levels guide dosing. The seizures may still need a dose increase if the free level is low, but decisions should not rest on total levels alone.", "Valproate is the most teratogenic antiepileptic and is avoided.", "Albumin infusion has no role.", "Total levels usually fall in pregnancy."],
ra: ["رفع الجرعة لتطبيع المستوى الكلي قد يسبب السمية لأن الجزء الحر يرتفع عند انخفاض الألبومين.", "صحيح: في الحمل يزيد انخفاض الألبومين الجزء الحر (الفعال) من الأدوية عالية الارتباط بالبروتين كالفينيتوين، بينما ينخفض المستوى الكلي (وأيضاً لزيادة التصفية وحجم التوزع). ومستوى الفينيتوين الحر يوجه الجرعة. وقد تحتاج النوبات زيادة الجرعة إن كان الحر منخفضاً، لكن القرار لا يقوم على المستوى الكلي وحده.", "الفالبروات أكثر مضادات الصرع تشويهاً ويُتجنب.", "تسريب الألبومين لا دور له.", "المستويات الكلية تنخفض عادة في الحمل."],
x: "Plasma volume expansion, increased renal clearance and hepatic enzyme induction all change drug levels in pregnancy.",
xa: "تمدد حجم البلازما وزيادة التصفية الكلوية وتحريض إنزيمات الكبد كلها تغير مستويات الأدوية في الحمل.",
s: "فينيتوين في الحمل مع ألبومين منخفض → قِس المستوى الحر قبل تغيير الجرعة."
},
{
q: "Which placental hormone is principally responsible for the progressive insulin resistance of the second and third trimesters?",
qa: "أي هرمون مشيمي هو المسؤول الرئيسي عن مقاومة الإنسولين المتزايدة في الثلثين الثاني والثالث؟",
o: ["Human chorionic gonadotrophin", "Human placental lactogen", "Oestriol", "Relaxin", "Inhibin A"],
a: 1,
r: ["hCG peaks at 8–10 weeks and maintains the corpus luteum; it does not drive late-pregnancy insulin resistance.", "Right: human placental lactogen (hPL), together with placental growth hormone, progesterone, cortisol and prolactin, causes insulin resistance that rises with placental mass, diverting glucose to the fetus. When pancreatic beta-cells cannot compensate, gestational diabetes develops. Insulin resistance resolves quickly after delivery of the placenta.", "Oestriol reflects fetoplacental function and has little effect on insulin sensitivity.", "Relaxin softens connective tissue and contributes to vasodilation.", "Inhibin A is a marker in Down syndrome screening and pre-eclampsia."],
ra: ["يبلغ hCG ذروته في 8–10 أسابيع ويحافظ على الجسم الأصفر، ولا يقود مقاومة الإنسولين المتأخرة.", "صحيح: اللاكتوجين المشيمي البشري (hPL) مع هرمون النمو المشيمي والبروجسترون والكورتيزول والبرولاكتين يسبب مقاومة إنسولين ترتفع مع كتلة المشيمة، فيُحول الغلوكوز للجنين. وعندما تعجز خلايا بيتا عن التعويض يحدث سكري الحمل. وتزول المقاومة سريعاً بعد خروج المشيمة.", "الإستريول يعكس وظيفة الجنين والمشيمة وتأثيره ضئيل في حساسية الإنسولين.", "الريلاكسين يلين النسيج الضام ويسهم في التوسع الوعائي.", "الإنهيبين A واسم في مسح متلازمة داون وما قبل الارتعاج."],
x: "This rapid fall in insulin resistance after birth is why glucose-lowering treatment for GDM is stopped immediately after delivery.",
xa: "هذا الانخفاض السريع في المقاومة بعد الولادة سبب إيقاف علاج سكري الحمل فور الولادة.",
s: "مقاومة الإنسولين في الحمل → اللاكتوجين المشيمي البشري أساساً."
},
{
q: "Why does fetal haemoglobin (HbF) have a higher oxygen affinity than adult haemoglobin?",
qa: "لماذا يملك خضاب الدم الجنيني (HbF) ألفة أعلى للأكسجين من خضاب البالغين؟",
o: ["It contains more haem groups per molecule", "It binds 2,3-BPG less strongly", "Fetal blood has a higher temperature than maternal blood", "Fetal blood is more acidic, increasing oxygen binding", "It contains beta chains with greater oxygen-binding sites"],
a: 1,
r: ["Both HbF and HbA contain four haem groups.", "Right: HbF (α2γ2) binds 2,3-bisphosphoglycerate (2,3-BPG) less avidly than HbA (α2β2), so its oxygen dissociation curve is shifted to the left (higher affinity). Together with the Bohr effect at the placenta and the high fetal haemoglobin concentration, this enables oxygen transfer from mother to fetus.", "Higher temperature would lower affinity (right shift).", "Acidosis lowers oxygen affinity (Bohr effect, right shift).", "HbF has gamma chains instead of beta chains."],
ra: ["كل من HbF وHbA يحتوي أربع مجموعات هيم.", "صحيح: يرتبط HbF (α2γ2) بـ2,3-ثنائي فوسفوغليسيرات بشكل أضعف من HbA (α2β2)، فينزاح منحنى تفكك الأكسجين لليسار (ألفة أعلى). ومع تأثير بور في المشيمة وارتفاع تركيز خضاب الجنين يتيح ذلك نقل الأكسجين من الأم للجنين.", "الحرارة الأعلى تنقص الألفة (انزياح يمين).", "الحماض ينقص ألفة الأكسجين (تأثير بور، انزياح يمين).", "يحتوي HbF سلاسل غاما بدل بيتا."],
x: "Switching from gamma to beta globin begins before birth; HbF falls to adult levels by about 6–12 months, when beta-thalassaemia major becomes apparent.",
xa: "يبدأ التحول من غاما إلى بيتا قبل الولادة، وينخفض HbF لمستويات البالغين بنحو 6–12 شهراً حين يظهر الثلاسيميا الكبرى.",
s: "HbF يرتبط بـ2,3-BPG أضعف → ألفة أكسجين أعلى (انزياح يسار)."
}
], 2);
