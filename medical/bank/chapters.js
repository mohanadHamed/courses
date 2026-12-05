// The chapters of the OB/GYN practice bank (medical/index.html).
// Books: Obstetrics by Ten Teachers, 20th edition (2017) and
// Gynaecology by Ten Teachers, 20th edition (2017), the references the
// Jordan Medical Council lists for the comprehensive exam.
// `w` is the weight of a chapter in a practice exam: how many of the 30
// questions it gets on average (with its book's share: 18 obstetrics, 12
// gynaecology). Each chapter's questions are in bank/<id>.js.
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
  ],
  questions: [],
  // Each bank file calls MEDBANK.add("<chapter id>", [ ...questions ]).
  // A question: q (the case and question), o (five options), a (index of the
  // right option, 0-4), r (why each option is right or wrong, English),
  // ra (the same in Arabic), x (explanation, English), xa (explanation,
  // Arabic), s (summary, Arabic). The id is the chapter id and the number.
  add(ch, list) {
    list.forEach((q, i) => {
      q.ch = ch;
      q.id = ch + "-" + String(i + 1).padStart(3, "0");
      this.questions.push(q);
    });
  },
};
