import { PrismaClient, Difficulty, ResourceType } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding HamiIT Entrance database...');

  // Demo student (viewer) account
  const passwordHash = await bcrypt.hash('student123', 10);
  const demoUser = await prisma.user.upsert({
    where: { email: 'aarav@hamiit.com' },
    update: { role: 'VIEWER' },
    create: {
      email: 'aarav@hamiit.com',
      name: 'Aarav Adhikari',
      passwordHash,
      role: 'VIEWER',
      targetExam: 'ioe',
      streakDays: 7,
      totalXp: 1450,
    },
  });

  // Demo admin account
  const adminPasswordHash = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@hamiit.com' },
    update: { role: 'ADMIN' },
    create: {
      email: 'admin@hamiit.com',
      name: 'HamiIT Admin',
      passwordHash: adminPasswordHash,
      role: 'ADMIN',
      targetExam: null,
      streakDays: 1,
      totalXp: 0,
    },
  });

  const examsData = [
    {
      slug: 'cee',
      name: 'CEE',
      fullName: 'Common Entrance Examination (MEC)',
      tagline: 'MBBS, BDS, BSc Nursing & Allied Health Sciences',
      description:
        'Nepal’s national medical entrance examination conducted by the Medical Education Commission (MEC). Covers Zoology, Botany, Chemistry, Physics, and Mental Agility Test.',
      accentColor: '#10b981',
      totalMarks: 200,
      durationMinutes: 180,
      negativeMarking: 0.25,
      displayOrder: 1,
      subjects: [
        { slug: 'zoology', name: 'Zoology', description: 'Human physiology, taxonomy, genetics & evolution', weightage: 20 },
        { slug: 'botany', name: 'Botany', description: 'Plant anatomy, physiology, ecology & biotechnology', weightage: 20 },
        { slug: 'chemistry', name: 'Chemistry', description: 'Organic, inorganic & physical chemistry', weightage: 25 },
        { slug: 'physics', name: 'Physics', description: 'Mechanics, optics, electricity & modern physics', weightage: 25 },
        { slug: 'mat', name: 'MAT', description: 'Verbal, numerical & logical mental agility', weightage: 10 },
      ],
    },
    {
      slug: 'ioe',
      name: 'IOE',
      fullName: 'Institute of Engineering Entrance (TU)',
      tagline: 'BE Civil, Computer, Electronics, Electrical & B.Arch',
      description:
        'Tribhuvan University Institute of Engineering computer-based entrance test for Pulchowk, Thapathali, WRC, ERC & affiliated engineering colleges.',
      accentColor: '#25a6eb',
      totalMarks: 140,
      durationMinutes: 120,
      negativeMarking: 0.1,
      displayOrder: 2,
      subjects: [
        { slug: 'mathematics', name: 'Mathematics', description: 'Calculus, vectors, coordinate geometry & algebra', weightage: 36 },
        { slug: 'physics', name: 'Physics', description: 'Mechanics, thermodynamics, waves & electromagnetism', weightage: 32 },
        { slug: 'chemistry', name: 'Chemistry', description: 'Physical, organic & applied engineering chemistry', weightage: 18 },
        { slug: 'english', name: 'English', description: 'Grammar, comprehension, vocabulary & phonetics', weightage: 14 },
      ],
    },
    {
      slug: 'iost',
      name: 'IOST',
      fullName: 'Institute of Science & Technology (TU)',
      tagline: 'BSc CSIT, BIT & Pure Sciences',
      description:
        'Tribhuvan University IOST entrance exam for BSc CSIT and science programs across Nepal. Focuses on Physics, Chemistry, Mathematics, and Computer/English.',
      accentColor: '#6366f1',
      totalMarks: 100,
      durationMinutes: 120,
      negativeMarking: 0,
      displayOrder: 3,
      subjects: [
        { slug: 'mathematics', name: 'Mathematics', description: 'Sets, calculus, matrices & probability', weightage: 25 },
        { slug: 'physics', name: 'Physics', description: 'Mechanics, optics, electronics & semiconductors', weightage: 25 },
        { slug: 'chemistry', name: 'Chemistry', description: 'Atomic structure, bonding & organic reactions', weightage: 25 },
        { slug: 'computer', name: 'Computer & English', description: 'Computer fundamentals, logic gates & English', weightage: 25 },
      ],
    },
    {
      slug: 'cmat',
      name: 'CMAT',
      fullName: 'Central Management Admission Test (TU)',
      tagline: 'BBA, BIM, BHM, BBM & BMS',
      description:
        'Tribhuvan University Faculty of Management standardized aptitude test evaluating Verbal, Quantitative, Logical Reasoning, and Business & General Awareness.',
      accentColor: '#f59e0b',
      totalMarks: 100,
      durationMinutes: 90,
      negativeMarking: 0,
      displayOrder: 4,
      subjects: [
        { slug: 'verbal', name: 'Verbal Ability', description: 'Synonyms, antonyms, idioms & reading comprehension', weightage: 25 },
        { slug: 'quantitative', name: 'Quantitative Ability', description: 'Arithmetic, percentages, ratios & data interpretation', weightage: 25 },
        { slug: 'logical', name: 'Logical Reasoning', description: 'Series, syllogisms, puzzles & analytical reasoning', weightage: 25 },
        { slug: 'awareness', name: 'General Awareness', description: 'Nepal economy, current affairs & business GK', weightage: 25 },
      ],
    },
    {
      slug: 'nursing',
      name: 'Nursing',
      fullName: 'BSc & PCL Nursing Entrance',
      tagline: 'Nursing, Midwifery & Health Care Programs',
      description:
        'Targeted preparation for BSc Nursing and CTEVT PCL Nursing entrance examinations covering Biology, Anatomy & Physiology, Chemistry, English, and Health GK.',
      accentColor: '#ec4899',
      totalMarks: 100,
      durationMinutes: 90,
      negativeMarking: 0,
      displayOrder: 5,
      subjects: [
        { slug: 'anatomy', name: 'Anatomy & Physiology', description: 'Human organ systems, blood & homeostasis', weightage: 30 },
        { slug: 'biology', name: 'Biology', description: 'Cell biology, microbiology & human diseases', weightage: 25 },
        { slug: 'chemistry', name: 'Chemistry', description: 'Solutions, acids/bases & biomolecules', weightage: 20 },
        { slug: 'english', name: 'English & Health GK', description: 'Medical terminology, grammar & public health', weightage: 25 },
      ],
    },
  ];

  const examMap: Record<string, { id: string; subjects: Record<string, string> }> = {};

  for (const exam of examsData) {
    const { subjects, ...examFields } = exam;
    const savedExam = await prisma.examCategory.upsert({
      where: { slug: examFields.slug },
      update: examFields,
      create: examFields,
    });

    const subjectMap: Record<string, string> = {};
    for (const sub of subjects) {
      const savedSub = await prisma.subject.upsert({
        where: { examId_slug: { examId: savedExam.id, slug: sub.slug } },
        update: sub,
        create: { ...sub, examId: savedExam.id },
      });
      subjectMap[sub.slug] = savedSub.id;
    }
    examMap[examFields.slug] = { id: savedExam.id, subjects: subjectMap };
  }

  // Clear old seeded questions/mockTests/resources only if empty so re-running is safe
  const existingQCount = await prisma.question.count();
  if (existingQCount === 0) {
    const questionsSeed: Array<{
      examSlug: string;
      subjectSlug: string;
      difficulty: Difficulty;
      prompt: string;
      options: string[];
      correctIndex: number;
      explanation: string;
      year?: number;
      tags: string[];
    }> = [
      // CEE
      {
        examSlug: 'cee',
        subjectSlug: 'zoology',
        difficulty: Difficulty.MEDIUM,
        prompt: 'Which chamber of the human heart has the thickest muscular wall?',
        options: ['Right atrium', 'Left atrium', 'Right ventricle', 'Left ventricle'],
        correctIndex: 3,
        explanation:
          'The left ventricle pumps oxygenated blood to the entire systemic circulation against high resistance, so its myocardium is the thickest.',
        year: 2080,
        tags: ['Cardiovascular', 'Human Physiology'],
      },
      {
        examSlug: 'cee',
        subjectSlug: 'botany',
        difficulty: Difficulty.EASY,
        prompt: 'In C4 plants, the primary CO2 acceptor in mesophyll cells is:',
        options: ['RuBP', 'Phosphoenolpyruvate (PEP)', 'Oxaloacetate', 'Malic acid'],
        correctIndex: 1,
        explanation:
          'In the Hatch-Slack (C4) pathway, PEP carboxylase fixes CO2 onto the 3-carbon compound PEP to form oxaloacetate.',
        year: 2079,
        tags: ['Photosynthesis', 'Plant Physiology'],
      },
      {
        examSlug: 'cee',
        subjectSlug: 'chemistry',
        difficulty: Difficulty.MEDIUM,
        prompt: 'Which of the following shows the highest acidic strength in aqueous solution?',
        options: ['Acetic acid', 'Chloroacetic acid', 'Dichloroacetic acid', 'Trichloroacetic acid'],
        correctIndex: 3,
        explanation:
          'Three electron-withdrawing chlorine atoms exert a strong -I effect, stabilizing the trichloroacetate conjugate base.',
        year: 2080,
        tags: ['Organic Chemistry', 'Acids'],
      },
      {
        examSlug: 'cee',
        subjectSlug: 'physics',
        difficulty: Difficulty.HARD,
        prompt: 'If the kinetic energy of a body increases by 300%, its linear momentum increases by:',
        options: ['50%', '100%', '150%', '200%'],
        correctIndex: 1,
        explanation:
          'p = sqrt(2mK). When K becomes 4K (300% increase), p becomes 2p, which is a 100% increase.',
        year: 2078,
        tags: ['Mechanics', 'Momentum'],
      },
      {
        examSlug: 'cee',
        subjectSlug: 'mat',
        difficulty: Difficulty.EASY,
        prompt: 'Find the missing term in the series: 2, 6, 12, 20, 30, ?',
        options: ['38', '40', '42', '44'],
        correctIndex: 2,
        explanation: 'Differences are +4, +6, +8, +10, +12. So 30 + 12 = 42.',
        tags: ['Number Series', 'MAT'],
      },

      // IOE
      {
        examSlug: 'ioe',
        subjectSlug: 'mathematics',
        difficulty: Difficulty.MEDIUM,
        prompt: 'The value of lim(x -> 0) (sin 5x) / (tan 3x) is:',
        options: ['3/5', '5/3', '1', '0'],
        correctIndex: 1,
        explanation:
          'Using standard limits lim(x->0) sin(ax)/ax = 1 and tan(bx)/bx = 1, the ratio simplifies to 5/3.',
        year: 2080,
        tags: ['Calculus', 'Limits'],
      },
      {
        examSlug: 'ioe',
        subjectSlug: 'mathematics',
        difficulty: Difficulty.HARD,
        prompt: 'If A and B are square matrices of order 3 such that |A| = 2 and |B| = 3, then |2AB| equals:',
        options: ['12', '24', '48', '96'],
        correctIndex: 2,
        explanation: '|kM| = k^n |M| for an n×n matrix. Here n = 3, so |2AB| = 2^3 × |A| × |B| = 8 × 2 × 3 = 48.',
        year: 2079,
        tags: ['Matrices', 'Determinants'],
      },
      {
        examSlug: 'ioe',
        subjectSlug: 'physics',
        difficulty: Difficulty.MEDIUM,
        prompt: 'A projectile is fired at 45° with speed u. What is the ratio of maximum height to horizontal range?',
        options: ['1:2', '1:4', '1:1', '2:1'],
        correctIndex: 1,
        explanation: 'At 45°, H = u^2/(4g) and R = u^2/g, so H : R = 1 : 4.',
        year: 2080,
        tags: ['Kinematics', 'Projectile'],
      },
      {
        examSlug: 'ioe',
        subjectSlug: 'chemistry',
        difficulty: Difficulty.EASY,
        prompt: 'What is the hybridization of the central carbon atom in ethyne (C2H2)?',
        options: ['sp3', 'sp2', 'sp', 'dsp2'],
        correctIndex: 2,
        explanation: 'Each carbon in ethyne forms 2 sigma bonds and 2 pi bonds, corresponding to sp hybridization.',
        tags: ['Chemical Bonding'],
      },
      {
        examSlug: 'ioe',
        subjectSlug: 'english',
        difficulty: Difficulty.EASY,
        prompt: 'Choose the word with the correct stress pattern or meaning: "Ephemeral" means:',
        options: ['Lasting forever', 'Short-lived', 'Extremely loud', 'Mysterious'],
        correctIndex: 1,
        explanation: 'Ephemeral describes things that last for a very short time.',
        tags: ['Vocabulary'],
      },

      // IOST
      {
        examSlug: 'iost',
        subjectSlug: 'mathematics',
        difficulty: Difficulty.MEDIUM,
        prompt: 'How many subsets does a set with 5 elements have?',
        options: ['10', '25', '32', '64'],
        correctIndex: 2,
        explanation: 'The power set of a set with n elements has 2^n subsets. For n = 5, 2^5 = 32.',
        tags: ['Set Theory'],
      },
      {
        examSlug: 'iost',
        subjectSlug: 'computer',
        difficulty: Difficulty.EASY,
        prompt: 'Which logic gate produces a HIGH (1) output only when both inputs are different?',
        options: ['AND', 'OR', 'NAND', 'XOR'],
        correctIndex: 3,
        explanation: 'The Exclusive-OR (XOR) gate outputs 1 when inputs differ (0,1 or 1,0) and 0 when they are identical.',
        year: 2080,
        tags: ['Digital Logic', 'BSc CSIT'],
      },
      {
        examSlug: 'iost',
        subjectSlug: 'physics',
        difficulty: Difficulty.MEDIUM,
        prompt: 'In an n-type semiconductor, the majority charge carriers are:',
        options: ['Holes', 'Electrons', 'Positrons', 'Protons'],
        correctIndex: 1,
        explanation: 'Pentavalent doping donates free electrons, making electrons the majority carriers.',
        tags: ['Semiconductors'],
      },
      {
        examSlug: 'iost',
        subjectSlug: 'chemistry',
        difficulty: Difficulty.EASY,
        prompt: 'The pH of a neutral aqueous solution at 25°C is:',
        options: ['0', '5', '7', '14'],
        correctIndex: 2,
        explanation: 'At 25°C, [H+] = 10^-7 M in pure water, giving pH = 7.',
        tags: ['Ionic Equilibrium'],
      },

      // CMAT
      {
        examSlug: 'cmat',
        subjectSlug: 'verbal',
        difficulty: Difficulty.EASY,
        prompt: 'Select the synonym for "PRAGMATIC":',
        options: ['Idealistic', 'Practical', 'Stubborn', 'Vague'],
        correctIndex: 1,
        explanation: 'Pragmatic means dealing with things sensibly and realistically in a practical way.',
        tags: ['Synonyms', 'Verbal'],
      },
      {
        examSlug: 'cmat',
        subjectSlug: 'quantitative',
        difficulty: Difficulty.MEDIUM,
        prompt: 'If the price of a book increases by 25%, by what percent should consumption decrease so expenditure stays the same?',
        options: ['15%', '20%', '25%', '30%'],
        correctIndex: 1,
        explanation: 'Required reduction = (25 / (100 + 25)) × 100 = (25 / 125) × 100 = 20%.',
        tags: ['Percentages', 'Arithmetic'],
      },
      {
        examSlug: 'cmat',
        subjectSlug: 'logical',
        difficulty: Difficulty.MEDIUM,
        prompt: 'If "CAT" is coded as 24 and "DOG" is coded as 26, how is "BAT" coded?',
        options: ['21', '22', '23', '24'],
        correctIndex: 2,
        explanation: 'Sum of alphabetical positions: C(3)+A(1)+T(20)=24; D(4)+O(15)+G(7)=26; B(2)+A(1)+T(20)=23.',
        tags: ['Coding-Decoding'],
      },
      {
        examSlug: 'cmat',
        subjectSlug: 'awareness',
        difficulty: Difficulty.EASY,
        prompt: 'Which institution serves as the central bank of Nepal?',
        options: ['Rastriya Banijya Bank', 'Nepal Bank Limited', 'Nepal Rastra Bank', 'Nabil Bank'],
        correctIndex: 2,
        explanation: 'Nepal Rastra Bank (established 1956) is the central bank of Nepal.',
        tags: ['Nepal Economy', 'Banking'],
      },

      // Nursing
      {
        examSlug: 'nursing',
        subjectSlug: 'anatomy',
        difficulty: Difficulty.EASY,
        prompt: 'What is the normal resting heart rate range for a healthy adult?',
        options: ['40–55 bpm', '60–100 bpm', '110–130 bpm', '140–160 bpm'],
        correctIndex: 1,
        explanation: 'Normal adult resting heart rate ranges between 60 and 100 beats per minute.',
        tags: ['Vital Signs', 'Anatomy'],
      },
      {
        examSlug: 'nursing',
        subjectSlug: 'biology',
        difficulty: Difficulty.MEDIUM,
        prompt: 'Which vitamin deficiency causes scurvy?',
        options: ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'],
        correctIndex: 2,
        explanation: 'Vitamin C (ascorbic acid) is required for collagen synthesis; its deficiency leads to scurvy.',
        tags: ['Nutrition', 'Deficiency Diseases'],
      },
      {
        examSlug: 'nursing',
        subjectSlug: 'chemistry',
        difficulty: Difficulty.EASY,
        prompt: 'Normal saline (0.9% NaCl) used in IV therapy is:',
        options: ['Hypertonic', 'Hypotonic', 'Isotonic', 'Saturated'],
        correctIndex: 2,
        explanation: '0.9% w/v NaCl has the same osmolarity as human blood plasma, making it isotonic.',
        tags: ['Solutions', 'Clinical Chemistry'],
      },
      {
        examSlug: 'nursing',
        subjectSlug: 'english',
        difficulty: Difficulty.EASY,
        prompt: 'Which medical prefix refers to the liver?',
        options: ['Nephro-', 'Cardio-', 'Hepato-', 'Pulmo-'],
        correctIndex: 2,
        explanation: 'Hepato- (from Greek hepar) refers to the liver, e.g. hepatitis.',
        tags: ['Medical Terminology'],
      },
    ];

    const createdQuestionsByExam: Record<string, string[]> = {};
    for (const q of questionsSeed) {
      const examInfo = examMap[q.examSlug];
      const subjectId = examInfo.subjects[q.subjectSlug];
      const created = await prisma.question.create({
        data: {
          examId: examInfo.id,
          subjectId,
          difficulty: q.difficulty,
          prompt: q.prompt,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
          year: q.year,
          tags: q.tags,
        },
      });
      if (!createdQuestionsByExam[q.examSlug]) createdQuestionsByExam[q.examSlug] = [];
      createdQuestionsByExam[q.examSlug].push(created.id);
    }

    // Create Mock Tests for each exam
    const mockTestsSeed = [
      {
        examSlug: 'cee',
        title: 'CEE Model Set #1 — Full Syllabus Sprint',
        description: 'High-yield MEC pattern questions across Zoology, Botany, Chemistry, Physics, and MAT.',
        durationMinutes: 15,
        totalMarks: 5,
        difficulty: Difficulty.MEDIUM,
        isFeatured: true,
      },
      {
        examSlug: 'ioe',
        title: 'IOE Pulchowk Prep — Model Set #1',
        description: 'Computer-based TU IOE simulation focusing on Calculus, Mechanics & Chemistry.',
        durationMinutes: 15,
        totalMarks: 5,
        difficulty: Difficulty.MEDIUM,
        isFeatured: true,
      },
      {
        examSlug: 'iost',
        title: 'IOST BSc CSIT Entrance — Practice Set #1',
        description: 'Curated TU IOST questions covering Digital Logic, Sets, Semiconductors & Chemistry.',
        durationMinutes: 12,
        totalMarks: 4,
        difficulty: Difficulty.EASY,
        isFeatured: true,
      },
      {
        examSlug: 'cmat',
        title: 'TU CMAT Aptitude Mock #1',
        description: 'Timed 4-section CMAT challenge: Verbal, Quantitative, Logical & General Awareness.',
        durationMinutes: 12,
        totalMarks: 4,
        difficulty: Difficulty.MEDIUM,
        isFeatured: true,
      },
      {
        examSlug: 'nursing',
        title: 'BSc / PCL Nursing Entrance Mock #1',
        description: 'Essential nursing entrance mock covering Anatomy, Nutrition, Solutions & Terminology.',
        durationMinutes: 12,
        totalMarks: 4,
        difficulty: Difficulty.EASY,
        isFeatured: true,
      },
    ];

    for (const mt of mockTestsSeed) {
      const qIds = createdQuestionsByExam[mt.examSlug] ?? [];
      const createdMt = await prisma.mockTest.create({
        data: {
          examId: examMap[mt.examSlug].id,
          title: mt.title,
          description: mt.description,
          durationMinutes: mt.durationMinutes,
          totalMarks: mt.totalMarks,
          difficulty: mt.difficulty,
          isFeatured: mt.isFeatured,
        },
      });
      for (let i = 0; i < qIds.length; i++) {
        await prisma.mockTestQuestion.create({
          data: {
            mockTestId: createdMt.id,
            questionId: qIds[i],
            orderIndex: i + 1,
          },
        });
      }
    }

    // Create Study Resources
    const resourcesSeed = [
      {
        examSlug: 'cee',
        subjectSlug: 'zoology',
        title: 'Human Heart & Cardiac Cycle — Rapid Revision Notes',
        summary: 'Concise MEC-focused breakdown of heart chambers, valves, ECG waves, and cardiac output formulas.',
        type: ResourceType.NOTES,
        readMinutes: 7,
        isFeatured: true,
        contentMarkdown: `# Human Heart & Cardiac Cycle\n\n- **Thickest chamber:** Left ventricle (pumps blood into systemic aorta).\n- **Pacemaker:** SA Node located in the right atrium.\n- **Cardiac Output:** \`CO = Stroke Volume × Heart Rate\` (~5 L/min).\n- **ECG Waves:** P (atrial depolarization), QRS (ventricular depolarization), T (ventricular repolarization).`,
      },
      {
        examSlug: 'ioe',
        subjectSlug: 'mathematics',
        title: 'IOE Calculus & Limits Formula Sheet',
        summary: 'All standard trigonometric, logarithmic, and L’Hôpital shortcuts tested in TU IOE.',
        type: ResourceType.FORMULA_SHEET,
        readMinutes: 6,
        isFeatured: true,
        contentMarkdown: `# IOE Calculus & Limits Formula Sheet\n\n- \`lim(x→0) sin(ax)/bx = a/b\`\n- \`lim(x→0) tan(ax)/bx = a/b\`\n- \`lim(x→0) (1 + x)^(1/x) = e\`\n- \`|kA| = k^n |A|\` for an \`n×n\` square matrix.`,
      },
      {
        examSlug: 'iost',
        subjectSlug: 'computer',
        title: 'Boolean Algebra & Logic Gates Cheat Sheet',
        summary: 'Truth tables, De Morgan’s laws, and universal gates for BSc CSIT entrance.',
        type: ResourceType.FORMULA_SHEET,
        readMinutes: 5,
        isFeatured: true,
        contentMarkdown: `# Logic Gates & Boolean Algebra\n\n- **Universal Gates:** NAND and NOR.\n- **XOR:** Outputs 1 when inputs are unequal (\`A ⊕ B = A'B + AB'\`).\n- **De Morgan's Laws:** \`(A + B)' = A'·B'\` and \`(A·B)' = A' + B'\`.`,
      },
      {
        examSlug: 'cmat',
        subjectSlug: 'quantitative',
        title: 'CMAT Quantitative Shortcuts: Percentages & Profit/Loss',
        summary: 'Solve percentage change, successive discount, and ratio problems in under 30 seconds.',
        type: ResourceType.NOTES,
        readMinutes: 8,
        isFeatured: true,
        contentMarkdown: `# CMAT Quantitative Shortcuts\n\n- **Price-Consumption Rule:** If price rises by \`R%\`, reduce consumption by \`[R / (100 + R)] × 100%\`.\n- **Successive Change:** \`a + b + (ab)/100\`.`,
      },
      {
        examSlug: 'nursing',
        subjectSlug: 'anatomy',
        title: 'Vital Signs & Clinical Normal Ranges Guide',
        summary: 'Must-know normal physiological values, IV fluids, and medical prefixes for Nursing exams.',
        type: ResourceType.SYLLABUS,
        readMinutes: 6,
        isFeatured: true,
        contentMarkdown: `# Vital Signs & Clinical Reference\n\n- **Heart Rate:** 60–100 bpm\n- **Blood Pressure:** 120/80 mmHg\n- **Respiratory Rate:** 12–20 breaths/min\n- **Normal Saline:** 0.9% NaCl (Isotonic)`,
      },
    ];

    for (const res of resourcesSeed) {
      await prisma.studyResource.create({
        data: {
          examId: examMap[res.examSlug].id,
          subjectId: examMap[res.examSlug].subjects[res.subjectSlug],
          title: res.title,
          summary: res.summary,
          type: res.type,
          readMinutes: res.readMinutes,
          isFeatured: res.isFeatured,
          contentMarkdown: res.contentMarkdown,
        },
      });
    }

    // Seed sample performance attempts for demo student
    await prisma.testAttempt.createMany({
      data: [
        {
          userId: demoUser.id,
          examId: examMap['ioe'].id,
          mode: 'MOCK',
          score: 4.9,
          totalMarks: 5,
          correctCount: 5,
          wrongCount: 0,
          skippedCount: 0,
          accuracy: 100,
          timeSpentSeconds: 320,
          answers: {},
        },
        {
          userId: demoUser.id,
          examId: examMap['iost'].id,
          mode: 'PRACTICE',
          score: 3,
          totalMarks: 4,
          correctCount: 3,
          wrongCount: 1,
          skippedCount: 0,
          accuracy: 75,
          timeSpentSeconds: 210,
          answers: {},
        },
      ],
    });
  }

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
