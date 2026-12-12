// The chapters of the OB/GYN practice bank (medical/index.html).
// Books: Obstetrics by Ten Teachers, 20th edition (2017) and
// Gynaecology by Ten Teachers, 20th edition (2017), the references the
// Jordan Medical Council lists for the comprehensive exam, and the optional
// reference Blueprints Obstetrics & Gynecology, 6th edition (src: "BP").
// `w` is the weight of a chapter in a practice exam: how many of the 50
// questions it gets on average (with its book's share: 30 obstetrics, 20
// gynaecology). Each chapter's questions are in bank/<id>.js. The hard
// exam uses only the chapters with src "HARD" and the standard exam only the
// others, each with the same 30 + 20 split.
window.MEDBANK = {
  chapters: [
    { id: "obs-01", book: "O", n: 1, w: 0.5, en: "Obstetric history and examination", ar: "القصة المرضية والفحص في التوليد" },
    { id: "obs-02", book: "O", n: 2, w: 1.0, en: "Antenatal care", ar: "رعاية الحامل قبل الولادة" },
    { id: "obs-03", book: "O", n: 3, w: 0.7, en: "Normal fetal development and growth", ar: "النمو والتطور الطبيعي للجنين" },
    { id: "obs-04", book: "O", n: 4, w: 1.0, en: "Assessment of fetal wellbeing", ar: "تقييم سلامة الجنين" },
    { id: "obs-05", book: "O", n: 5, w: 1.0, en: "Prenatal diagnosis", ar: "التشخيص قبل الولادة" },
    { id: "obs-06", book: "O", n: 6, w: 1.6, en: "Antenatal obstetric complications", ar: "مضاعفات الحمل قبل الولادة" },
    { id: "obs-07", book: "O", n: 7, w: 0.8, en: "Multiple pregnancy", ar: "الحمل المتعدد" },
    { id: "obs-08", book: "O", n: 8, w: 1.0, en: "Preterm labour", ar: "الولادة المبكرة" },
    { id: "obs-09", book: "O", n: 9, w: 1.5, en: "Hypertensive disorders of pregnancy", ar: "اضطرابات ارتفاع ضغط الدم في الحمل" },
    { id: "obs-10", book: "O", n: 10, w: 1.8, en: "Medical complications of pregnancy", ar: "المضاعفات الطبية في الحمل" },
    { id: "obs-11", book: "O", n: 11, w: 1.2, en: "Perinatal infections", ar: "العدوى حول الولادة" },
    { id: "obs-12", book: "O", n: 12, w: 1.6, en: "Labour: normal and abnormal", ar: "المخاض الطبيعي وغير الطبيعي" },
    { id: "obs-13", book: "O", n: 13, w: 1.0, en: "Operative delivery", ar: "الولادة الجراحية والآلية" },
    { id: "obs-14", book: "O", n: 14, w: 1.5, en: "Obstetric emergencies", ar: "طوارئ التوليد" },
    { id: "obs-15", book: "O", n: 15, w: 1.0, en: "The puerperium", ar: "فترة النفاس" },
    { id: "obs-16", book: "O", n: 16, w: 0.6, en: "The neonate", ar: "المولود الجديد" },
    { id: "gyn-01", book: "G", n: 1, w: 0.5, en: "The development and anatomy of the female sexual organs and pelvis", ar: "نمو وتشريح الأعضاء التناسلية الأنثوية والحوض" },
    { id: "gyn-02", book: "G", n: 2, w: 0.5, en: "Gynaecological history, examination and investigations", ar: "القصة والفحص والاستقصاءات في أمراض النساء" },
    { id: "gyn-03", book: "G", n: 3, w: 1.2, en: "Hormonal control of the menstrual cycle and hormonal disorders", ar: "التحكم الهرموني بالدورة الشهرية واضطراباته" },
    { id: "gyn-04", book: "G", n: 4, w: 1.2, en: "Disorders of menstrual bleeding", ar: "اضطرابات النزف الشهري" },
    { id: "gyn-05", book: "G", n: 5, w: 1.5, en: "Implantation and early pregnancy", ar: "الانغراس ومشاكل الحمل المبكر" },
    { id: "gyn-06", book: "G", n: 6, w: 1.2, en: "Contraception and abortion", ar: "منع الحمل والإجهاض المحرَّض" },
    { id: "gyn-07", book: "G", n: 7, w: 1.0, en: "Subfertility", ar: "تأخر الإنجاب (العقم)" },
    { id: "gyn-08", book: "G", n: 8, w: 0.9, en: "The menopause and postreproductive health", ar: "سن انقطاع الطمث وما بعده" },
    { id: "gyn-09", book: "G", n: 9, w: 1.0, en: "Genitourinary problems", ar: "مشاكل الجهاز التناسلي البولي (العدوى)" },
    { id: "gyn-10", book: "G", n: 10, w: 0.9, en: "Urogynaecology and pelvic floor problems", ar: "أمراض المسالك البولية النسائية وقاع الحوض" },
    { id: "gyn-11", book: "G", n: 11, w: 1.0, en: "Benign conditions of the ovary and pelvis", ar: "الحالات الحميدة في المبيض والحوض" },
    { id: "gyn-12", book: "G", n: 12, w: 1.0, en: "Benign conditions of the uterus, cervix and endometrium", ar: "الحالات الحميدة في الرحم وعنق الرحم وبطانته" },
    { id: "gyn-13", book: "G", n: 13, w: 0.6, en: "Benign conditions of the vulva and vagina, psychosexual disorders and FGM", ar: "حالات الفرج والمهبل الحميدة والاضطرابات النفسية الجنسية وتشويه الأعضاء التناسلية" },
    { id: "gyn-14", book: "G", n: 14, w: 0.9, en: "Malignant disease of the ovary", ar: "أورام المبيض الخبيثة" },
    { id: "gyn-15", book: "G", n: 15, w: 0.9, en: "Malignant disease of the uterus", ar: "أورام الرحم الخبيثة" },
    { id: "gyn-16", book: "G", n: 16, w: 1.1, en: "Premalignant and malignant disease of the lower genital tract", ar: "أمراض الجهاز التناسلي السفلي ما قبل الخبيثة والخبيثة" },
    { id: "gyn-17", book: "G", n: 17, w: 0.5, en: "Gynaecological surgery and therapeutics", ar: "الجراحة والعلاجات في أمراض النساء" },
    // Blueprints Obstetrics & Gynecology, 6th edition (optional reference; US practice).
    { id: "bp-01", src: "BP", book: "O", n: 1, w: 0.5, en: "Pregnancy and prenatal care", ar: "الحمل ورعاية ما قبل الولادة" },
    { id: "bp-02", src: "BP", book: "O", n: 2, w: 0.7, en: "Early pregnancy complications", ar: "مضاعفات الحمل المبكر" },
    { id: "bp-03", src: "BP", book: "O", n: 3, w: 0.6, en: "Prenatal screening, diagnosis and treatment", ar: "الفحص والتشخيص والعلاج قبل الولادة" },
    { id: "bp-04", src: "BP", book: "O", n: 4, w: 0.8, en: "Normal labor and delivery", ar: "المخاض والولادة الطبيعية" },
    { id: "bp-05", src: "BP", book: "O", n: 5, w: 0.7, en: "Antepartum hemorrhage", ar: "النزف قبل الولادة" },
    { id: "bp-06", src: "BP", book: "O", n: 6, w: 0.7, en: "Complications of labor and delivery", ar: "مضاعفات المخاض والولادة" },
    { id: "bp-07", src: "BP", book: "O", n: 7, w: 0.6, en: "Fetal complications of pregnancy", ar: "مضاعفات الحمل الجنينية" },
    { id: "bp-08", src: "BP", book: "O", n: 8, w: 0.7, en: "Hypertension and pregnancy", ar: "ارتفاع ضغط الدم والحمل" },
    { id: "bp-09", src: "BP", book: "O", n: 9, w: 0.6, en: "Diabetes during pregnancy", ar: "السكري أثناء الحمل" },
    { id: "bp-10", src: "BP", book: "O", n: 10, w: 0.7, en: "Infectious diseases in pregnancy", ar: "الأمراض المعدية في الحمل" },
    { id: "bp-11", src: "BP", book: "O", n: 11, w: 0.6, en: "Other medical complications of pregnancy", ar: "مضاعفات طبية أخرى في الحمل" },
    { id: "bp-12", src: "BP", book: "O", n: 12, w: 0.6, en: "Postpartum care and complications", ar: "رعاية ما بعد الولادة ومضاعفاتها" },
    { id: "bp-13", src: "BP", book: "G", n: 13, w: 0.4, en: "Benign disorders of the lower genital tract", ar: "الاضطرابات الحميدة في الجهاز التناسلي السفلي" },
    { id: "bp-14", src: "BP", book: "G", n: 14, w: 0.5, en: "Benign disorders of the upper genital tract", ar: "الاضطرابات الحميدة في الجهاز التناسلي العلوي" },
    { id: "bp-15", src: "BP", book: "G", n: 15, w: 0.5, en: "Endometriosis and adenomyosis", ar: "الانتباذ البطاني الرحمي والعضال الغدي" },
    { id: "bp-16", src: "BP", book: "G", n: 16, w: 0.5, en: "Infections of the lower female reproductive tract", ar: "عدوى الجهاز التناسلي الأنثوي السفلي" },
    { id: "bp-17", src: "BP", book: "G", n: 17, w: 0.5, en: "Upper female reproductive tract and systemic infections", ar: "عدوى الجهاز التناسلي العلوي والعدوى الجهازية" },
    { id: "bp-18", src: "BP", book: "G", n: 18, w: 0.4, en: "Pelvic organ prolapse", ar: "هبوط أعضاء الحوض" },
    { id: "bp-19", src: "BP", book: "G", n: 19, w: 0.4, en: "Urinary incontinence", ar: "سلس البول" },
    { id: "bp-20", src: "BP", book: "G", n: 20, w: 0.5, en: "Puberty, the menstrual cycle and menopause", ar: "البلوغ والدورة الشهرية وسن اليأس" },
    { id: "bp-21", src: "BP", book: "G", n: 21, w: 0.5, en: "Amenorrhea", ar: "انقطاع الطمث" },
    { id: "bp-22", src: "BP", book: "G", n: 22, w: 0.5, en: "Abnormalities of the menstrual cycle", ar: "اضطرابات الدورة الشهرية" },
    { id: "bp-23", src: "BP", book: "G", n: 23, w: 0.4, en: "Hirsutism and virilism", ar: "الشعرانية والترجل" },
    { id: "bp-24", src: "BP", book: "G", n: 24, w: 0.5, en: "Contraception and sterilization", ar: "منع الحمل والتعقيم" },
    { id: "bp-25", src: "BP", book: "G", n: 25, w: 0.3, en: "Elective termination of pregnancy", ar: "الإنهاء الاختياري للحمل" },
    { id: "bp-26", src: "BP", book: "G", n: 26, w: 0.5, en: "Infertility and assisted reproductive technologies", ar: "العقم وتقنيات المساعدة على الإنجاب" },
    { id: "bp-27", src: "BP", book: "G", n: 27, w: 0.3, en: "Neoplastic disease of the vulva and vagina", ar: "أورام الفرج والمهبل" },
    { id: "bp-28", src: "BP", book: "G", n: 28, w: 0.5, en: "Cervical neoplasia and cervical cancer", ar: "أورام عنق الرحم وسرطانه" },
    { id: "bp-29", src: "BP", book: "G", n: 29, w: 0.4, en: "Endometrial cancer", ar: "سرطان بطانة الرحم" },
    { id: "bp-30", src: "BP", book: "G", n: 30, w: 0.5, en: "Ovarian and fallopian tube tumors", ar: "أورام المبيض وقناة فالوب" },
    { id: "bp-31", src: "BP", book: "G", n: 31, w: 0.4, en: "Gestational trophoblastic disease", ar: "مرض الأرومة الغاذية الحملي" },
    { id: "bp-32", src: "BP", book: "G", n: 32, w: 0.3, en: "Benign breast disease and breast cancer", ar: "أمراض الثدي الحميدة وسرطان الثدي" },
    // The advanced bank (src "HARD"): only the hard exam takes these.
    { id: "h-o-01", parts: 7, src: "HARD", book: "O", n: 1, w: 1.1, en: "Screening, genetics and fetal anomalies", ar: "المسح والوراثة والتشوهات الجنينية" },
    { id: "h-o-02", parts: 7, src: "HARD", book: "O", n: 2, w: 1.0, en: "Fetal growth, Doppler, alloimmunisation and twins", ar: "نمو الجنين والدوبلر والتمنيع الخيفي والتوائم" },
    { id: "h-o-03", parts: 7, src: "HARD", book: "O", n: 3, w: 1.1, en: "Hypertension, HELLP and liver disease", ar: "ارتفاع الضغط وHELLP وأمراض الكبد" },
    { id: "h-o-04", parts: 7, src: "HARD", book: "O", n: 4, w: 1.0, en: "Diabetes, thyroid and endocrine disease", ar: "السكري والدرق والأمراض الغدية" },
    { id: "h-o-05", parts: 6, src: "HARD", book: "O", n: 5, w: 1.2, en: "Cardiac, thromboembolic, renal, neurological and autoimmune disease", ar: "أمراض القلب والخثار والكلى والأعصاب والمناعة الذاتية" },
    { id: "h-o-06", parts: 6, src: "HARD", book: "O", n: 6, w: 1.0, en: "Infections in pregnancy and the newborn", ar: "العدوى في الحمل وحديثي الولادة" },
    { id: "h-o-07", parts: 6, src: "HARD", book: "O", n: 7, w: 1.0, en: "Preterm labour, PPROM and antepartum haemorrhage", ar: "الولادة المبكرة وتمزق الأغشية المبكر والنزف قبل الولادة" },
    { id: "h-o-08", parts: 6, src: "HARD", book: "O", n: 8, w: 1.3, en: "Labour, fetal monitoring and operative birth", ar: "المخاض ومراقبة الجنين والولادة الجراحية" },
    { id: "h-o-09", parts: 6, src: "HARD", book: "O", n: 9, w: 1.2, en: "Obstetric emergencies and maternal collapse", ar: "طوارئ التوليد وانهيار الأم" },
    { id: "h-o-10", parts: 6, src: "HARD", book: "O", n: 10, w: 0.9, en: "Puerperium, perinatal mental health and the newborn", ar: "النفاس والصحة النفسية حول الولادة والمولود" },
    { id: "h-o-11", parts: 6, src: "HARD", book: "O", n: 11, w: 0.8, en: "Physiology, anatomy, pharmacology and statistics", ar: "الفيزيولوجيا والتشريح والأدوية والإحصاء" },
    { id: "h-o-12", src: "HARD", book: "O", n: 12, w: 1.0, en: "Past exam questions, December 2026 (recall)", ar: "أسئلة امتحان سابق، كانون الأول 2026 (من الذاكرة)" },
    { id: "h-g-01", parts: 6, src: "HARD", book: "G", n: 1, w: 1.1, en: "Reproductive endocrinology, amenorrhoea, PCOS and DSD", ar: "الغدد الصم التناسلية وانقطاع الطمث وتكيس المبايض واضطرابات التمايز الجنسي" },
    { id: "h-g-02", parts: 6, src: "HARD", book: "G", n: 2, w: 1.0, en: "Subfertility and assisted reproduction", ar: "العقم والمساعدة على الإنجاب" },
    { id: "h-g-03", parts: 6, src: "HARD", book: "G", n: 3, w: 1.1, en: "Early pregnancy, ectopic pregnancy and gestational trophoblastic disease", ar: "الحمل المبكر والحمل خارج الرحم ومرض الأرومة الغاذية" },
    { id: "h-g-04", parts: 6, src: "HARD", book: "G", n: 4, w: 1.0, en: "Contraception, UKMEC and termination of pregnancy", ar: "منع الحمل ومعايير UKMEC وإنهاء الحمل" },
    { id: "h-g-05", parts: 6, src: "HARD", book: "G", n: 5, w: 1.1, en: "Menstrual disorders, fibroids, adenomyosis and endometriosis", ar: "اضطرابات الحيض والأورام الليفية والعضال الغدي والبطانة المهاجرة" },
    { id: "h-g-06", parts: 6, src: "HARD", book: "G", n: 6, w: 0.9, en: "Urogynaecology, prolapse and fistula", ar: "طب المسالك النسائية والهبوط والناسور" },
    { id: "h-g-07", parts: 6, src: "HARD", book: "G", n: 7, w: 0.9, en: "Genital infections, sexual health and vulval disease", ar: "العدوى التناسلية والصحة الجنسية وأمراض الفرج" },
    { id: "h-g-08", parts: 6, src: "HARD", book: "G", n: 8, w: 1.0, en: "Oncology: cervix, vulva and vagina", ar: "الأورام: عنق الرحم والفرج والمهبل" },
    { id: "h-g-09", parts: 6, src: "HARD", book: "G", n: 9, w: 1.1, en: "Oncology: endometrium and ovary", ar: "الأورام: بطانة الرحم والمبيض" },
    { id: "h-g-10", parts: 6, src: "HARD", book: "G", n: 10, w: 0.9, en: "Menopause, HRT and osteoporosis", ar: "سن اليأس والعلاج الهرموني البديل وهشاشة العظام" },
    { id: "h-g-11", parts: 6, src: "HARD", book: "G", n: 11, w: 0.9, en: "Gynaecological surgery, complications, consent and paediatric gynaecology", ar: "الجراحة النسائية والمضاعفات والموافقة وأمراض النساء لدى الأطفال والمراهقات" },
    { id: "h-g-12", src: "HARD", book: "G", n: 12, w: 1.0, en: "Past exam questions, December 2026 (recall)", ar: "أسئلة امتحان سابق، كانون الأول 2026 (من الذاكرة)" },
  ],
  questions: [],
  // Each bank file calls MEDBANK.add("<chapter id>", [ ...questions ]).
  // A question: q (the case and question), qa (the case and question in
  // Arabic, shown only after the answer is checked), o (five options), oa
  // (the five options in Arabic, in the same order, also shown only after
  // the check), a
  // (index of the right option, 0-4), r (why each option is right or wrong, English),
  // ra (the same in Arabic), x (explanation, English), xa (explanation,
  // Arabic), s (summary, Arabic). The id is the chapter id and the number;
  // a chapter's later files (<id>-2.js ...) call add(ch, list, part), and
  // their ids carry the part too, so they stay the same whatever the order
  // the files load in.
  add(ch, list, part) {
    const pre = ch + (part > 1 ? "-p" + part : "") + "-";
    list.forEach((q, i) => {
      q.ch = ch;
      q.id = pre + String(i + 1).padStart(3, "0");
      this.questions.push(q);
    });
  },
};
