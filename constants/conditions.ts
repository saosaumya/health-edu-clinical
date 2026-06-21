export interface ScreeningQuestion {
  id: number;
  text: string;
  options: string[];
  scoring: string;
}

export interface Resource {
  name: string;
  url?: string;
  description: string;
}

export interface Condition {
  id: string;
  name: string;
  icon: string;
  category: string;
  prevalence: string;
  whyUnderdiagnosed: string;
  screeningTool: {
    name: string;
    validated: boolean;
    sensitivity?: string;
    specificity?: string;
    source: string;
    questions: ScreeningQuestion[];
    interpretation: { range: string; meaning: string }[];
  };
  conversationTips: string[];
  documentationGuide: {
    problemList: string[];
    dotPhrases: { name: string; content: string }[];
    avs: string;
  };
  patientResources: Resource[];
  nextSteps: {
    immediate: string[];
    socialWork: { when: string; how: string };
    referrals: string[];
  };
}

const conditions: Condition[] = [
  {
    id: 'ipv',
    name: 'Intimate Partner Violence',
    icon: '🛡️',
    category: 'Safety',
    prevalence: '1 in 4 women experience IPV in their lifetime (CDC, 2022)',
    whyUnderdiagnosed: 'Patients rarely disclose without being asked. Clinicians often skip screening due to discomfort, time constraints, or fear of offending. Universal screening is recommended by ACOG and USPSTF.',
    screeningTool: {
      name: 'HITS (Hurt, Insult, Threaten, Scream)',
      validated: true,
      sensitivity: '86%',
      specificity: '99%',
      source: 'Sherin et al., Family Medicine, 1998',
      questions: [
        { id: 1, text: 'How often does your partner physically HURT you?', options: ['Never', 'Rarely', 'Sometimes', 'Fairly Often', 'Frequently'], scoring: '1-5' },
        { id: 2, text: 'How often does your partner INSULT you or talk down to you?', options: ['Never', 'Rarely', 'Sometimes', 'Fairly Often', 'Frequently'], scoring: '1-5' },
        { id: 3, text: 'How often does your partner THREATEN you with harm?', options: ['Never', 'Rarely', 'Sometimes', 'Fairly Often', 'Frequently'], scoring: '1-5' },
        { id: 4, text: 'How often does your partner SCREAM or curse at you?', options: ['Never', 'Rarely', 'Sometimes', 'Fairly Often', 'Frequently'], scoring: '1-5' },
      ],
      interpretation: [
        { range: '4–10', meaning: 'Low concern — continue routine screening' },
        { range: '11–20', meaning: 'Positive screen — assess safety, offer resources' },
      ],
    },
    conversationTips: [
      'Frame as universal: "We ask all patients these questions because safety affects health."',
      'Use a non-judgmental, empathetic tone. Avoid "why don\'t you just leave?"',
      'Screen privately — ask visitors/partners to step out for "routine exam."',
      'Validate: "Thank you for sharing. What you\'re going through is not your fault."',
      'Assess immediate safety: "Do you feel safe going home today?"',
      'Respect autonomy — the patient decides next steps, not you.',
    ],
    documentationGuide: {
      problemList: ['Intimate partner violence', 'Exposure to violence', 'Safety concern'],
      dotPhrases: [
        {
          name: '.IPVSCREEN',
          content: 'IPV Screening: HITS score ___/20. Patient [denies/reports] concerns regarding partner safety. [Safety plan discussed. Resources provided. Social work consulted.]',
        },
        {
          name: '.IPVSAFETY',
          content: 'Safety Assessment: Patient [feels safe/does not feel safe] returning home. Emergency plan: ___. Hotline number provided: 1-800-799-7233.',
        },
      ],
      avs: 'You were screened for partner safety today. If you or someone you know is in an unsafe relationship, help is available 24/7: National DV Hotline 1-800-799-7233 (thehotline.org). You deserve to feel safe.',
    },
    patientResources: [
      { name: 'National DV Hotline', url: 'https://www.thehotline.org', description: '1-800-799-7233 — 24/7 confidential support' },
      { name: 'Safety Planning Guide', description: 'Personalized safety plan for leaving or staying' },
      { name: 'Love Is Respect', url: 'https://www.loveisrespect.org', description: 'For teens and young adults — text LOVEIS to 22522' },
    ],
    nextSteps: {
      immediate: [
        'Assess immediate safety — does the patient feel safe going home?',
        'Offer the National DV Hotline number',
        'Document using trauma-informed language',
        'Photograph injuries with consent and document in chart',
      ],
      socialWork: {
        when: 'If patient discloses IPV, is in immediate danger, or requests help with safety planning',
        how: 'Place social work consult order. If after hours, contact on-call social worker via operator. For immediate danger, involve security and call 911.',
      },
      referrals: ['Social work', 'Behavioral health', 'Legal advocacy (local DV center)', 'Community DV shelter'],
    },
  },
  {
    id: 'perinatal-mood',
    name: 'Perinatal Mood & Anxiety Disorders',
    icon: '🧠',
    category: 'Mental Health',
    prevalence: '1 in 5 women experience a perinatal mood disorder (ACOG, 2023)',
    whyUnderdiagnosed: 'Patients may normalize symptoms as "baby blues." Stigma around maternal mental health prevents disclosure. Many OB visits focus on physical recovery, missing emotional screening windows.',
    screeningTool: {
      name: 'Edinburgh Postnatal Depression Scale (EPDS)',
      validated: true,
      sensitivity: '86%',
      specificity: '78%',
      source: 'Cox et al., British Journal of Psychiatry, 1987',
      questions: [
        { id: 1, text: 'I have been able to laugh and see the funny side of things', options: ['As much as I always could', 'Not quite so much now', 'Definitely not so much now', 'Not at all'], scoring: '0-3' },
        { id: 2, text: 'I have looked forward with enjoyment to things', options: ['As much as I ever did', 'Rather less than I used to', 'Definitely less than I used to', 'Hardly at all'], scoring: '0-3' },
        { id: 3, text: 'I have blamed myself unnecessarily when things went wrong', options: ['No, never', 'Not very often', 'Yes, some of the time', 'Yes, most of the time'], scoring: '0-3' },
        { id: 4, text: 'I have been anxious or worried for no good reason', options: ['No, not at all', 'Hardly ever', 'Yes, sometimes', 'Yes, very often'], scoring: '0-3' },
        { id: 5, text: 'I have felt scared or panicky for no very good reason', options: ['No, not at all', 'No, not much', 'Yes, sometimes', 'Yes, quite a lot'], scoring: '0-3' },
        { id: 6, text: 'Things have been getting on top of me', options: ['No, I have been coping as well as ever', 'No, most of the time I have coped quite well', 'Yes, sometimes I haven\'t been coping as well as usual', 'Yes, most of the time I have not been able to cope at all'], scoring: '0-3' },
        { id: 7, text: 'I have been so unhappy that I have had difficulty sleeping', options: ['No, not at all', 'Not very often', 'Yes, sometimes', 'Yes, most of the time'], scoring: '0-3' },
        { id: 8, text: 'I have felt sad or miserable', options: ['No, not at all', 'Not very often', 'Yes, quite often', 'Yes, most of the time'], scoring: '0-3' },
        { id: 9, text: 'I have been so unhappy that I have been crying', options: ['No, never', 'Only occasionally', 'Yes, quite often', 'Yes, most of the time'], scoring: '0-3' },
        { id: 10, text: 'The thought of harming myself has occurred to me', options: ['Never', 'Hardly ever', 'Sometimes', 'Yes, quite often'], scoring: '0-3' },
      ],
      interpretation: [
        { range: '0–8', meaning: 'Low risk — continue routine screening' },
        { range: '9–12', meaning: 'Possible depression — monitor closely, consider referral' },
        { range: '13–30', meaning: 'Likely depression — refer for evaluation and treatment' },
        { range: 'Q10 > 0', meaning: 'Any score on Q10 warrants immediate safety assessment' },
      ],
    },
    conversationTips: [
      'Normalize: "Many new parents feel overwhelmed — that\'s why we check in on emotional health too."',
      'Ask about anxiety, not just sadness — perinatal anxiety is equally common but less recognized.',
      'Validate: "Having these feelings doesn\'t make you a bad parent."',
      'Screen at multiple timepoints: prenatal, postpartum 2 weeks, 6 weeks, 3 months, 6 months.',
      'Include partners — they can also develop perinatal mood disorders.',
      'If Q10 is positive: "I want to make sure you\'re safe. Can you tell me more about those thoughts?"',
    ],
    documentationGuide: {
      problemList: ['Perinatal depression', 'Postpartum anxiety', 'Perinatal mood disorder'],
      dotPhrases: [
        {
          name: '.EPDS',
          content: 'Perinatal mood screening: EPDS score ___/30. Q10 (self-harm): ___. Patient [denies/reports] suicidal ideation. [Safety plan discussed. Referral placed. Resources provided.]',
        },
      ],
      avs: 'You were screened for postpartum mood changes today. Feeling sad, anxious, or overwhelmed after having a baby is common and treatable. If you are struggling, please reach out: Postpartum Support International 1-800-944-4773 or text "HELP" to 988.',
    },
    patientResources: [
      { name: 'Postpartum Support International', url: 'https://www.postpartum.net', description: '1-800-944-4773 — support groups, helpline, provider directory' },
      { name: '988 Suicide & Crisis Lifeline', description: 'Call or text 988 — 24/7 crisis support' },
      { name: 'Postpartum Progress', url: 'https://postpartumprogress.com', description: 'Peer support and recovery stories' },
    ],
    nextSteps: {
      immediate: [
        'If Q10 > 0: perform immediate safety assessment (SI/HI, plan, intent, means)',
        'For scores 9–12: schedule close follow-up within 1–2 weeks',
        'For scores 13+: same-day behavioral health referral',
        'Discuss treatment options: therapy (CBT, IPT), medication if appropriate, support groups',
      ],
      socialWork: {
        when: 'If patient reports inability to care for self/baby, active SI, lack of support system, or financial barriers to treatment',
        how: 'Place social work consult. If after hours with active SI, contact psychiatry on-call and consider ED evaluation.',
      },
      referrals: ['Behavioral health / psychiatry', 'Postpartum support group', 'Lactation consultant (if med concerns)', 'Home visiting program'],
    },
  },
  {
    id: 'endometriosis',
    name: 'Endometriosis',
    icon: '🩺',
    category: 'Gynecology',
    prevalence: '1 in 10 women of reproductive age; average 7-year delay in diagnosis',
    whyUnderdiagnosed: 'Symptoms are often dismissed as "normal periods." Diagnosis historically required surgery (laparoscopy). Patients may not realize their pain level is abnormal due to normalization of menstrual suffering.',
    screeningTool: {
      name: 'Endometriosis Symptom Screening (Clinical Assessment)',
      validated: true,
      source: 'ACOG Practice Bulletin No. 114; Agarwal et al., AJOG 2019',
      questions: [
        { id: 1, text: 'Do you have pelvic pain that worsens during your period?', options: ['No', 'Mild', 'Moderate', 'Severe'], scoring: '0-3' },
        { id: 2, text: 'Do you have pain during or after sexual intercourse (dyspareunia)?', options: ['No', 'Occasionally', 'Frequently', 'Always'], scoring: '0-3' },
        { id: 3, text: 'Do you have pain with bowel movements or urination, especially during your period?', options: ['No', 'Occasionally', 'Frequently', 'Always'], scoring: '0-3' },
        { id: 4, text: 'Do you experience heavy menstrual bleeding or bleeding between periods?', options: ['No', 'Occasionally', 'Frequently', 'Always'], scoring: '0-3' },
        { id: 5, text: 'Have you had difficulty getting pregnant?', options: ['Not trying / N/A', 'No difficulty', 'Some difficulty', 'Diagnosed infertility'], scoring: '0-3' },
        { id: 6, text: 'Do you miss work/school due to menstrual pain?', options: ['Never', 'Rarely', 'Sometimes', 'Often'], scoring: '0-3' },
      ],
      interpretation: [
        { range: '0–5', meaning: 'Low suspicion — reassess if symptoms evolve' },
        { range: '6–11', meaning: 'Moderate suspicion — consider imaging and/or GYN referral' },
        { range: '12–18', meaning: 'High suspicion — GYN referral recommended' },
      ],
    },
    conversationTips: [
      'Validate pain: "Your pain is real and deserves to be investigated, not just managed."',
      'Ask about functional impact: "Does your period pain stop you from doing things you normally do?"',
      'Avoid dismissing symptoms: never say "it\'s just cramps" or "that\'s normal for women."',
      'Explain diagnostic options have evolved: MRI and ultrasound can now identify many cases without surgery.',
      'Discuss that effective treatments exist — this is not something to "just live with."',
    ],
    documentationGuide: {
      problemList: ['Endometriosis, suspected', 'Chronic pelvic pain', 'Dysmenorrhea', 'Dyspareunia'],
      dotPhrases: [
        {
          name: '.ENDOSCREEN',
          content: 'Endometriosis screening: Patient reports [dysmenorrhea/dyspareunia/dyschezia/heavy menses/infertility]. Symptom severity: ___. Functional impact: ___. Plan: [pelvic US/MRI/GYN referral/empiric treatment].',
        },
      ],
      avs: 'We discussed your symptoms today and are evaluating for a condition called endometriosis, which affects about 1 in 10 women. This is a treatable condition. Your next steps: [imaging/specialist visit]. Learn more at endofound.org.',
    },
    patientResources: [
      { name: 'Endometriosis Foundation of America', url: 'https://www.endofound.org', description: 'Education, research updates, and support' },
      { name: 'Nancy\'s Nook', description: 'Evidence-based endometriosis education and surgeon directory' },
      { name: 'Endo What? Documentary', description: 'Free documentary about endometriosis awareness' },
    ],
    nextSteps: {
      immediate: [
        'Order pelvic ultrasound (transvaginal preferred)',
        'Consider empiric hormonal therapy (combined OCP, progestins) for symptom relief',
        'NSAIDs for pain management',
        'GYN referral if symptoms are moderate-severe or not responding to initial treatment',
      ],
      socialWork: {
        when: 'If pain is causing work disability, relationship distress, or mental health impact',
        how: 'Refer to social work for disability resources, counseling referral, and support group connections.',
      },
      referrals: ['Gynecology (preferably endometriosis specialist)', 'Pelvic floor physical therapy', 'Pain management', 'Mental health / chronic pain support'],
    },
  },
  {
    id: 'pcos',
    name: 'Polycystic Ovary Syndrome',
    icon: '⚕️',
    category: 'Endocrine',
    prevalence: '6–12% of women of reproductive age; up to 70% remain undiagnosed (CDC)',
    whyUnderdiagnosed: 'Symptoms (irregular periods, acne, weight gain) are often treated individually rather than recognized as a syndrome. Diagnosis requires excluding other causes. Patients may present to different specialists who each see only one piece.',
    screeningTool: {
      name: 'Rotterdam Criteria Clinical Assessment',
      validated: true,
      source: 'Rotterdam ESHRE/ASRM-Sponsored PCOS Consensus Workshop Group, 2004',
      questions: [
        { id: 1, text: 'Are your menstrual cycles irregular (>35 days apart, <8 cycles/year, or absent)?', options: ['No', 'Yes'], scoring: '0 or 1 criterion' },
        { id: 2, text: 'Do you have signs of excess androgen (acne, hirsutism, hair thinning)?', options: ['No', 'Yes'], scoring: '0 or 1 criterion' },
        { id: 3, text: 'Have you had difficulty getting pregnant?', options: ['Not trying / N/A', 'No difficulty', 'Some difficulty', 'Diagnosed infertility'], scoring: 'Clinical context' },
        { id: 4, text: 'Have you experienced unexplained weight gain or difficulty losing weight?', options: ['No', 'Some', 'Significant'], scoring: 'Supporting feature' },
        { id: 5, text: 'Do you have skin darkening in neck folds, armpits, or groin (acanthosis nigricans)?', options: ['No', 'Yes'], scoring: 'Insulin resistance marker' },
      ],
      interpretation: [
        { range: 'Rotterdam: 2 of 3', meaning: 'Diagnosis requires 2 of 3: oligo/anovulation, hyperandrogenism (clinical or biochemical), polycystic ovaries on US — after excluding other causes' },
        { range: 'Labs to order', meaning: 'Total/free testosterone, DHEA-S, 17-OH progesterone, TSH, prolactin, fasting glucose/insulin, lipid panel' },
      ],
    },
    conversationTips: [
      'Frame holistically: "PCOS is a hormonal condition that affects many body systems — it\'s not just about your ovaries."',
      'Be sensitive about weight: focus on metabolic health, not BMI. Avoid weight-shaming language.',
      'Explain it\'s manageable: "There are many effective treatment options depending on your goals."',
      'Ask about fertility goals — treatment differs based on whether the patient wants to conceive.',
      'Screen for mental health: depression and anxiety are 3x more common with PCOS.',
      'Address cosmetic concerns with empathy — hirsutism and acne significantly impact quality of life.',
    ],
    documentationGuide: {
      problemList: ['Polycystic ovary syndrome', 'Oligomenorrhea', 'Hyperandrogenism', 'Insulin resistance'],
      dotPhrases: [
        {
          name: '.PCOSEVAL',
          content: 'PCOS evaluation: Rotterdam criteria assessed. Oligo/anovulation: [Y/N]. Clinical hyperandrogenism: [Y/N]. US findings: ___. Labs: total testosterone ___, DHEA-S ___, 17-OHP ___, TSH ___, fasting glucose/insulin ___. Assessment: [meets/does not meet] criteria for PCOS. Plan: ___.',
        },
      ],
      avs: 'We are evaluating you for polycystic ovary syndrome (PCOS), a common hormonal condition. Lab work has been ordered. PCOS is very treatable — treatment depends on your specific symptoms and goals. Learn more at pcosaa.org.',
    },
    patientResources: [
      { name: 'PCOS Awareness Association', url: 'https://www.pcosaa.org', description: 'Education, community support, and advocacy' },
      { name: 'PCOS Challenge', url: 'https://pcoschallenge.org', description: 'Largest patient support organization for PCOS' },
      { name: 'Verity (UK)', url: 'https://www.verity-pcos.org.uk', description: 'Self-help and peer support for PCOS' },
    ],
    nextSteps: {
      immediate: [
        'Order labs: total/free testosterone, DHEA-S, 17-OH progesterone, TSH, prolactin',
        'Order metabolic labs: fasting glucose, insulin, HgbA1c, lipid panel',
        'Consider pelvic ultrasound if not recently done',
        'Discuss treatment based on goals: OCP for regulation, metformin for insulin resistance, spironolactone for hirsutism',
      ],
      socialWork: {
        when: 'If patient reports significant body image distress, depression/anxiety, or fertility-related grief',
        how: 'Refer to behavioral health. Consider support group referral through PCOS Challenge or local resources.',
      },
      referrals: ['Endocrinology', 'Gynecology', 'Reproductive endocrinology (if fertility concern)', 'Dermatology (for acne/hirsutism)', 'Nutrition / dietitian'],
    },
  },
  {
    id: 'sti',
    name: 'STI Screening',
    icon: '🔬',
    category: 'Infectious Disease',
    prevalence: '26M new STIs annually in the US; half among ages 15–24 (CDC, 2023)',
    whyUnderdiagnosed: 'Stigma prevents patients from requesting testing. Many clinicians don\'t offer opt-out screening. Most STIs are asymptomatic. Patients assume they\'d "know" if they had one.',
    screeningTool: {
      name: 'USPSTF / CDC STI Screening Guidelines',
      validated: true,
      source: 'CDC STI Treatment Guidelines 2021; USPSTF Recommendations',
      questions: [
        { id: 1, text: 'Patient age and sex', options: ['Female <25', 'Female 25+', 'Male <25', 'Male 25+', 'Pregnant'], scoring: 'Determines baseline screening' },
        { id: 2, text: 'Number of sexual partners in past 12 months', options: ['0', '1', '2–4', '5+'], scoring: 'Risk factor' },
        { id: 3, text: 'Condom use', options: ['Always', 'Sometimes', 'Rarely/Never', 'N/A'], scoring: 'Risk factor' },
        { id: 4, text: 'History of STI in past year', options: ['No', 'Yes'], scoring: 'Risk factor — rescreen at 3 months' },
        { id: 5, text: 'Partner with known STI or multiple partners', options: ['No', 'Yes', 'Unsure'], scoring: 'Risk factor' },
      ],
      interpretation: [
        { range: 'All sexually active women <25', meaning: 'Screen annually for chlamydia and gonorrhea' },
        { range: 'Women 25+ with risk factors', meaning: 'Screen for chlamydia and gonorrhea' },
        { range: 'All pregnant patients', meaning: 'Screen for HIV, syphilis, HBV, chlamydia, gonorrhea at first prenatal visit' },
        { range: 'All adolescents and adults 15–65', meaning: 'Screen for HIV at least once; more frequently if at risk' },
      ],
    },
    conversationTips: [
      'Normalize: "STI screening is a routine part of healthcare — I recommend it for all my patients."',
      'Use opt-out framing: "I\'m going to include STI testing with your labs today unless you\'d prefer not to."',
      'Avoid assumptions about sexual behavior based on age, appearance, or relationship status.',
      'Use inclusive language: "Do you have sex with men, women, both, or others?"',
      'If positive: "This is very common and very treatable. Let\'s talk about next steps."',
      'Discuss partner notification with sensitivity — offer expedited partner therapy where legal.',
    ],
    documentationGuide: {
      problemList: ['STI screening, routine', 'Chlamydia infection', 'Gonorrhea infection', 'HIV screening'],
      dotPhrases: [
        {
          name: '.STISCREEN',
          content: 'STI screening performed per USPSTF/CDC guidelines. Tests ordered: [CT/GC NAAT, HIV, RPR, HBsAg, HCV]. Risk factors: ___. Patient counseled on safe sex practices and window periods. Follow-up for results: ___.',
        },
      ],
      avs: 'STI testing was ordered today. Most results are ready in 1–3 days. Many STIs have no symptoms but are easily treatable. We will contact you with results. If positive, early treatment protects you and your partners.',
    },
    patientResources: [
      { name: 'CDC STI Information', url: 'https://www.cdc.gov/sti', description: 'Fact sheets on all major STIs' },
      { name: 'GetTested (CDC)', url: 'https://gettested.cdc.gov', description: 'Find free, confidential testing near you' },
      { name: 'Planned Parenthood', url: 'https://www.plannedparenthood.org', description: 'Affordable testing and treatment' },
    ],
    nextSteps: {
      immediate: [
        'Order appropriate labs based on risk assessment',
        'Provide condoms and safe sex counseling',
        'If positive: treat per CDC guidelines, counsel on partner notification',
        'Schedule test-of-cure for GC/CT at 3 months if positive',
      ],
      socialWork: {
        when: 'If patient reports sexual assault, coercion, commercial sex work, or substance use with sex',
        how: 'Consult social work for safety assessment, trauma support, and connection to victim advocacy services. If sexual assault: follow SAFE exam protocol.',
      },
      referrals: ['Infectious disease (complex cases)', 'HIV specialist (if new diagnosis)', 'Sexual health clinic', 'Victim advocacy (if assault disclosed)'],
    },
  },
];

export default conditions;
