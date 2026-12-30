import type { LessonTopic, WeeklyQuiz } from '../types';

export interface SubjectLessonTemplate {
  id: string;
  subject: string;
  gradeLevel: string;
  description: string;
  accent: string;
  lesson: LessonTopic;
  quiz: WeeklyQuiz;
}

export const SUBJECT_TEMPLATES: SubjectLessonTemplate[] = [
  {
    id: 'tpl-ap-citizenship',
    subject: 'Araling Panlipunan',
    gradeLevel: 'JHS / SHS',
    description: 'Pagkamamamayan, karapatan, at aktibong pakikilahok sa barangay.',
    accent: '#38bdf8',
    lesson: {
      id: 'tpl-lesson-ap',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 1',
      title: 'Aktibong Pagkamamamayan at Pakikilahok',
      competency_code: 'AP-Q1-LC1',
      key_terms: 'Pagkamamamayan, Karapatan, Tungkulin, Pakikilahok, Bayanihan',
      content:
        '• Ang mabuting mamamayan ay hindi lang sumusunod sa batas kundi nakikilahok din.\n• May tungkulin tayo sa pamilya, paaralan, at barangay.\n• Ang aktibong pakikilahok ay susi sa pag-unlad ng komunidad.',
      is_unlocked: false,
      sort_order: 1,
      slides: [
        {
          id: 'ap-s1',
          template: 'concept',
          title: 'Ano ang Aktibong Pagkamamamayan?',
          subtitle: 'Pangunahing Konsepto',
          bullets: [
            'Hindi lang ito dokumento o ID; ito ay gawa at malasakit sa kapwa.',
            'Kasama rito ang pagsunod sa batas at pagbabantay sa tama.',
            'Nagsisimula ito sa simpleng disiplina sa bahay at paaralan.'
          ]
        },
        {
          id: 'ap-s2',
          template: 'organizer',
          title: 'Concept Map: Tungkulin ng Mamamayan',
          subtitle: 'Visual Organizer',
          organizer_center: 'Aktibong Mamamayan',
          organizer_nodes: [
            { label: 'Batas', detail: 'Sumunod at magtaguyod ng kaayusan.' },
            { label: 'Komunidad', detail: 'Makilahok sa clean-up at bayanihan.' },
            { label: 'Katotohanan', detail: 'Iwasan ang fake news at maging mapanuri.' },
            { label: 'Pagboto', detail: 'Pumili ng lider na may integridad.' }
          ]
        },
        {
          id: 'ap-s3',
          template: 'comparison',
          title: 'Pasibo vs. Aktibo',
          subtitle: 'Pagkakaiba',
          comparison_left: {
            heading: 'Pasibong Mamamayan',
            points: ['Umaasa lang sa gobyerno', 'Walang pakialam sa balita', 'Hindi nakikilahok sa proyekto']
          },
          comparison_right: {
            heading: 'Aktibong Mamamayan',
            points: ['Nakikipagtulungan sa solusyon', 'Mapanuri sa impormasyon', 'Nakikialam para sa kabutihan']
          }
        },
        {
          id: 'ap-s4',
          template: 'callout',
          title: 'Tandaan Ito',
          subtitle: 'Mahalagang Aral',
          callout_text: 'Ang pagbabago ng bansa ay nagsisimula kapag ang bawat kabataan ay pumipiling kumilos nang may malasakit at integridad.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap',
      week_label: 'Week 1',
      title: 'Quiz: Aktibong Pagkamamamayan',
      competency_code: 'AP-Q1-LC1',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap-q1',
          question_text: 'Alin sa mga sumusunod ang pinakamalinaw na halimbawa ng aktibong pagkamamamayan?',
          options: ['Pagbabalewala sa pulong ng barangay', 'Paglahok sa clean-up drive ng komunidad', 'Pagkalat ng hindi beripikadong balita', 'Pag-asa lamang sa tulong ng iba'],
          correct_index: 1,
          stat_tag: 'pagkilos',
          explanation: 'Ang boluntaryong paglahok sa mga proyekto ng komunidad ay direktang pagpapakita ng aktibong pakikilahok.'
        },
        {
          id: 'ap-q2',
          question_text: 'Bakit mahalaga ang pagiging mapanuri sa impormasyon sa social media?',
          options: ['Upang dumami ang followers', 'Upang maiwasan ang fake news at maling desisyon', 'Upang mabilis makipagtalo', 'Upang makakuha ng maraming likes'],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: 'Ang mapanuring pag-iisip ay nagpoprotekta sa mamamayan laban sa disimpormasyon.'
        },
        {
          id: 'ap-q3',
          question_text: 'Ano ang pangunahing katangian ng pasibong mamamayan?',
          options: ['Nagtatanong at nagbabantay', 'Tumutulong sa bayanihan', 'Walang pakialam sa nangyayari sa paligid', 'Sumusunod sa batas at nagbibigay ng mungkahi'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: 'Ang pasibong mamamayan ay hindi nakikilahok o walang pakialam sa usaping pambayan.'
        },
        {
          id: 'ap-q4',
          question_text: 'Saan nagsisimula ang responsableng pagkamamamayan?',
          options: ['Kapag naging politiko na', 'Sa pamilya, paaralan, at pang-araw-araw na disiplina', 'Kapag may malaking pondo lang', 'Sa ibang bansa lamang'],
          correct_index: 1,
          stat_tag: 'pakikiisa',
          explanation: 'Sa bahay at paaralan unang nahuhubog ang mabubuting gawi at pagpapahalaga.'
        },
        {
          id: 'ap-q5',
          question_text: 'Ano ang dapat isaalang-alang sa pagpili ng lider?',
          options: ['Integridad at kakayahang maglingkod', 'Sikat lang sa online', 'Nagbibigay ng malaking pera', 'Magaling lang mangako'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: 'Ang mabuting pamumuno ay nakabatay sa katapatan, integridad, at tunay na serbisyo.'
        }
      ]
    }
  },
  {
    id: 'tpl-science-photosynthesis',
    subject: 'Science',
    gradeLevel: 'Grade 7–9',
    description: 'How plants convert sunlight, water, and CO₂ into glucose and oxygen.',
    accent: '#34d399',
    lesson: {
      id: 'tpl-lesson-sci',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 2',
      title: 'Photosynthesis: How Plants Make Food',
      competency_code: 'SCI-BIO-1',
      key_terms: 'Chloroplast, Chlorophyll, Sunlight, Glucose, Oxygen, Stomata',
      content:
        '• Photosynthesis occurs inside chloroplasts using chlorophyll.\n• Plants take in water, carbon dioxide, and sunlight.\n• Output: glucose (food) and oxygen released into the air.',
      is_unlocked: false,
      sort_order: 2,
      slides: [
        {
          id: 'sci-s1',
          template: 'concept',
          title: 'What Is Photosynthesis?',
          subtitle: 'Life Energy Basics',
          bullets: [
            'Process plants use to turn light energy into chemical energy (food).',
            'Happens mainly inside leaf cells called chloroplasts.',
            'Green pigment chlorophyll captures sunlight.'
          ]
        },
        {
          id: 'sci-s2',
          template: 'organizer',
          title: 'Concept Map: Inputs & Outputs',
          subtitle: 'Visual Summary',
          organizer_center: 'Photosynthesis',
          organizer_nodes: [
            { label: 'Sunlight', detail: 'Energy source captured by chlorophyll.' },
            { label: 'Water (H₂O)', detail: 'Absorbed by roots from the soil.' },
            { label: 'CO₂', detail: 'Enters leaves through tiny stomata.' },
            { label: 'Outputs', detail: 'Produces glucose (food) + oxygen (O₂).' }
          ]
        },
        {
          id: 'sci-s3',
          template: 'steps',
          title: '4 Simple Steps',
          subtitle: 'Process Flow',
          bullets: [
            'Roots absorb water and transport it up to the leaves.',
            'Stomata open to take in carbon dioxide from the air.',
            'Chlorophyll traps sunlight to power the reaction.',
            'Leaves produce glucose for energy and release oxygen.'
          ]
        },
        {
          id: 'sci-s4',
          template: 'callout',
          title: 'Why It Matters',
          subtitle: 'Real-World Connection',
          callout_text: 'Without photosynthesis, Earth would lose both its main food supply and the oxygen humans and animals need to breathe.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-sci',
      week_label: 'Week 2',
      title: 'Quiz: Photosynthesis Basics',
      competency_code: 'SCI-BIO-1',
      xp_per_question: 10,
      questions: [
        {
          id: 'sci-q1',
          question_text: 'Which cell organelle is the main site of photosynthesis?',
          options: ['Nucleus', 'Chloroplast', 'Ribosome', 'Cell wall'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Chloroplasts contain chlorophyll, which absorbs sunlight for photosynthesis.'
        },
        {
          id: 'sci-q2',
          question_text: 'What gas do plants take in through stomata for photosynthesis?',
          options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: 'Carbon dioxide (CO₂) enters the leaf through stomata.'
        },
        {
          id: 'sci-q3',
          question_text: 'What are the two main products of photosynthesis?',
          options: ['Water and salt', 'Glucose and oxygen', 'CO₂ and soil', 'Starch and nitrogen'],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: 'Plants synthesize glucose for energy and release oxygen as a byproduct.'
        },
        {
          id: 'sci-q4',
          question_text: 'What gives leaves their green color and captures sunlight?',
          options: ['Chlorophyll', 'Keratin', 'Hemoglobin', 'Glucose'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: 'Chlorophyll absorbs red/blue light and reflects green light.'
        },
        {
          id: 'sci-q5',
          question_text: 'What would likely happen to a plant placed in total darkness for a week?',
          options: ['It produces more oxygen', 'It stops photosynthesis and weakens', 'It grows twice as fast', 'It creates extra chlorophyll'],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: 'Sunlight provides the energy required to drive photosynthesis.'
        }
      ]
    }
  },
  {
    id: 'tpl-math-linear',
    subject: 'Mathematics',
    gradeLevel: 'Grade 8–9',
    description: 'Understanding slope, y-intercept, and y = mx + b in real life.',
    accent: '#fbbf24',
    lesson: {
      id: 'tpl-lesson-math',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 3',
      title: 'Linear Equations & Slope (y = mx + b)',
      competency_code: 'MATH-ALG-1',
      key_terms: 'Slope (m), Y-intercept (b), Linear Equation, Rate of Change',
      content:
        '• A linear equation forms a straight line when graphed.\n• Formula: y = mx + b where m is slope and b is starting value.\n• Real-life example: tricycle fare = base fare + per-km charge.',
      is_unlocked: false,
      sort_order: 3,
      slides: [
        {
          id: 'math-s1',
          template: 'concept',
          title: 'The Slope-Intercept Form',
          subtitle: 'y = mx + b',
          bullets: [
            'm = slope (how fast y changes for every 1 unit of x).',
            'b = y-intercept (starting value when x = 0).',
            'Graph always forms a straight line.'
          ]
        },
        {
          id: 'math-s2',
          template: 'organizer',
          title: 'Concept Map: Parts of y = mx + b',
          subtitle: 'Visual Breakdown',
          organizer_center: 'y = mx + b',
          organizer_nodes: [
            { label: 'm (Slope)', detail: 'Rise over run; rate of change.' },
            { label: 'b (Start)', detail: 'Point where line crosses y-axis.' },
            { label: 'x (Input)', detail: 'Independent variable (e.g. hours/km).' },
            { label: 'y (Output)', detail: 'Dependent result (e.g. total cost).' }
          ]
        },
        {
          id: 'math-s3',
          template: 'callout',
          title: 'Real-Life Example',
          subtitle: 'Fare Problem',
          callout_text: 'If a ride costs ₱15 base fare plus ₱5 per km: y = 5x + 15. For a 4 km trip, y = 5(4) + 15 = ₱35.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-math',
      week_label: 'Week 3',
      title: 'Quiz: Linear Equations & Slope',
      competency_code: 'MATH-ALG-1',
      xp_per_question: 10,
      questions: [
        {
          id: 'math-q1',
          question_text: 'In the equation y = 3x + 7, what is the slope (m)?',
          options: ['7', '3', '10', '3x'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'In y = mx + b, m is the coefficient multiplying x, which is 3.'
        },
        {
          id: 'math-q2',
          question_text: 'In y = 2x + 5, what is the y-intercept (starting value)?',
          options: ['2', '5', '7', '0'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'When x = 0, y = 5, so the y-intercept b is 5.'
        },
        {
          id: 'math-q3',
          question_text: 'A fare costs ₱15 base plus ₱5 per km (y = 5x + 15). How much is a 3 km ride?',
          options: ['₱20', '₱25', '₱30', '₱35'],
          correct_index: 2,
          stat_tag: 'pagsusuri',
          explanation: '5(3) + 15 = 15 + 15 = ₱30.'
        },
        {
          id: 'math-q4',
          question_text: 'What shape does the graph of any linear equation form?',
          options: ['Circle', 'Curved wave', 'Straight line', 'Triangle'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: 'Linear equations have a constant rate of change, forming a straight line.'
        },
        {
          id: 'math-q5',
          question_text: 'If a line goes UP from left to right, its slope is:',
          options: ['Positive', 'Negative', 'Zero', 'Undefined'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: 'An upward trend from left to right indicates a positive rate of change.'
        }
      ]
    }
  },
  {
    id: 'tpl-english-cer',
    subject: 'English',
    gradeLevel: 'Grade 7–10',
    description: 'Building strong persuasive arguments using Claim, Evidence, and Reasoning.',
    accent: '#c084fc',
    lesson: {
      id: 'tpl-lesson-eng',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 4',
      title: 'Claim, Evidence & Reasoning (CER)',
      competency_code: 'ENG-WR-1',
      key_terms: 'Claim, Evidence, Reasoning, Persuasion, Credible Source',
      content:
        '• Claim: Your clear main position or answer.\n• Evidence: Facts, data, or quotes supporting the claim.\n• Reasoning: Explains HOW the evidence proves the claim.',
      is_unlocked: false,
      sort_order: 4,
      slides: [
        {
          id: 'eng-s1',
          template: 'concept',
          title: 'Why Strong Arguments Matter',
          subtitle: 'Persuasive Writing',
          bullets: [
            'Opinions alone rarely convince readers.',
            'Strong writing pairs a clear stand with proof.',
            'The CER framework works for essays, debates, and speeches.'
          ]
        },
        {
          id: 'eng-s2',
          template: 'organizer',
          title: 'Concept Map: The CER Framework',
          subtitle: '3 Pillars of Argument',
          organizer_center: 'Strong Argument',
          organizer_nodes: [
            { label: 'Claim', detail: 'Clear, debatable statement of your stand.' },
            { label: 'Evidence', detail: 'Verified facts, stats, or real examples.' },
            { label: 'Reasoning', detail: 'Connects the evidence back to your claim.' }
          ]
        },
        {
          id: 'eng-s3',
          template: 'callout',
          title: 'Quick Tip',
          subtitle: 'Editing Check',
          callout_text: 'After writing a paragraph, ask: "Did I explain HOW my fact proves my point?" If not, add 1–2 sentences of reasoning.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-eng',
      week_label: 'Week 4',
      title: 'Quiz: Claim, Evidence & Reasoning',
      competency_code: 'ENG-WR-1',
      xp_per_question: 10,
      questions: [
        {
          id: 'eng-q1',
          question_text: 'Which part of CER states your main position or answer?',
          options: ['Evidence', 'Claim', 'Reasoning', 'Conclusion'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'A claim is the clear, debatable point you are trying to prove.'
        },
        {
          id: 'eng-q2',
          question_text: '"According to a 2025 school survey, 82% of students sleep better without phones at night." This is:',
          options: ['Evidence', 'Claim', 'Opinion', 'Greeting'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: 'Survey data is concrete evidence supporting a claim.'
        },
        {
          id: 'eng-q3',
          question_text: 'What is the main job of Reasoning?',
          options: ['To repeat the title', 'To explain how the evidence supports the claim', 'To add random jokes', 'To list unrelated quotes'],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: 'Reasoning bridges the gap between your evidence and your claim.'
        },
        {
          id: 'eng-q4',
          question_text: 'Which source is MOST credible for academic evidence?',
          options: ['Anonymous meme page', 'Peer-reviewed journal or official report', 'Rumor in a group chat', 'Clickbait video title'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Official reports and peer-reviewed sources undergo verification.'
        },
        {
          id: 'eng-q5',
          question_text: 'Which sentence is the strongest Claim?',
          options: ['Schools exist.', 'Schools should add 20-minute reading breaks daily to boost comprehension.', 'I like lunch.', 'Books have pages.'],
          correct_index: 1,
          stat_tag: 'pagkilos',
          explanation: 'A strong claim is specific, clear, and arguable.'
        }
      ]
    }
  },
  {
    id: 'tpl-filipino-teksto',
    subject: 'Filipino',
    gradeLevel: 'JHS',
    description: 'Pagkilala sa pagkakaiba ng katotohanan (fact) at opinyon sa pagbasa.',
    accent: '#fb7185',
    lesson: {
      id: 'tpl-lesson-fil',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 5',
      title: 'Katotohanan vs. Opinyon sa Pagbasa',
      competency_code: 'FIL-PB-1',
      key_terms: 'Katotohanan, Opinyon, Ebidensya, Mapanuring Pagbasa',
      content:
        '• Katotohanan: napatutunayan gamit ang datos o opisyal na tala.\n• Opinyon: personal na pananaw, damdamin, o palagay.\n• Palatandaan ng opinyon: "sa tingin ko", "para sa akin", "dapat".',
      is_unlocked: false,
      sort_order: 5,
      slides: [
        {
          id: 'fil-s1',
          template: 'comparison',
          title: 'Katotohanan vs. Opinyon',
          subtitle: 'Mapanuring Pagbasa',
          comparison_left: {
            heading: 'Katotohanan (Fact)',
            points: ['May malinaw na ebidensya', 'Napatutunayan ng lahat', 'Hindi nagbabago ayon sa damdamin']
          },
          comparison_right: {
            heading: 'Opinyon',
            points: ['Sariling pananaw o damdamin', 'Maaaring magkaiba bawat tao', 'Gumagamit ng "para sa akin"']
          }
        },
        {
          id: 'fil-s2',
          template: 'callout',
          title: 'Tip sa Pagbasa',
          subtitle: 'Huwag Magpalinlang',
          callout_text: 'Bago mag-share ng post online, itanong muna: "Ito ba ay may ebidensyang katotohanan, o opinyon lang ng nagsulat?"'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-fil',
      week_label: 'Week 5',
      title: 'Quiz: Katotohanan vs. Opinyon',
      competency_code: 'FIL-PB-1',
      xp_per_question: 10,
      questions: [
        {
          id: 'fil-q1',
          question_text: 'Aling pahayag ang isang KATOTOHANAN?',
          options: ['Masarap ang adobo kaysa sinigang.', 'Ang Pilipinas ay may tatlong pangunahing pulo: Luzon, Visayas, at Mindanao.', 'Dapat walang pasok tuwing Biyernes.', 'Pinakamagaling ang kulay asul.'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Ang heograpikal na impormasyon ay napatutunayan at hindi nakabatay sa personal na panlasa.'
        },
        {
          id: 'fil-q2',
          question_text: 'Aling salita ang karaniwang palatandaan ng OPINYON?',
          options: ['Ayon sa datos', 'Sa tingin ko', 'Itinala ng PSA', 'Noong 1898'],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: 'Ang "sa tingin ko" ay nagpapahiwatig ng personal na pananaw.'
        },
        {
          id: 'fil-q3',
          question_text: 'Bakit mahalagang matukoy ang katotohanan at opinyon?',
          options: ['Para makaiwas sa panlilinlang at maling balita', 'Para laging manalo sa chat', 'Para hindi na magbasa ng libro', 'Para magsulat ng mahabang essay'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: 'Nakakatulong ito sa tamang paghatol at responsableng pagbabahagi ng impormasyon.'
        },
        {
          id: 'fil-q4',
          question_text: '"Para sa akin, pinakamaganda ang paglalakad sa umaga." Ito ay:',
          options: ['Katotohanan', 'Opinyon', 'Ulat panahon', 'Batas'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Nakabatay ito sa pansariling karanasan at kagustuhan.'
        },
        {
          id: 'fil-q5',
          question_text: 'Ano ang dapat hanapin upang mapatunayan ang isang katotohanan?',
          options: ['Maraming emoji', 'Sari-saring hula', 'Mapagkakatiwalaang datos o sanggunian', 'Malakas na boses'],
          correct_index: 2,
          stat_tag: 'pagkilos',
          explanation: 'Ang mapagkakatiwalaang sanggunian ang batayan ng totoong impormasyon.'
        }
      ]
    }
  },
  {
    id: 'tpl-esp-integrity',
    subject: 'EsP / Values Ed',
    gradeLevel: 'JHS',
    description: 'Paggawa ng tamang pasya gamit ang konsensya at integridad.',
    accent: '#60a5fa',
    lesson: {
      id: 'tpl-lesson-esp',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 6',
      title: 'Integridad at Tamang Pagpapasya',
      competency_code: 'ESP-Q1-1',
      key_terms: 'Integridad, Konsensya, Pananagutan, Katapatan',
      content:
        '• Integridad: paggawa ng tama kahit walang nakakakita.\n• Bago magdesisyon, timbangin ang epekto nito sa sarili at kapwa.\n• Ang pananagutan ay pagtanggap sa bunga ng ating mga kilos.',
      is_unlocked: false,
      sort_order: 6,
      slides: [
        {
          id: 'esp-s1',
          template: 'concept',
          title: 'Ano ang Integridad?',
          subtitle: 'Huwaran ng Kabataan',
          bullets: [
            'Paggawa ng tama kahit walang nakakakita.',
            'Pagiging tapat sa salita at sa gawa.',
            'Pagtanggap ng pananagutan kapag nagkamali.'
          ]
        },
        {
          id: 'esp-s2',
          template: 'steps',
          title: '3 Tanong Bago Magpasya',
          subtitle: 'Gabay sa Tama',
          bullets: [
            'Tama at tapat ba ito ayon sa aking konsensya?',
            'Makakabuti ba ito sa kapwa o makakasakit?',
            'Handa ba akong panagutan ang magiging bunga?'
          ]
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-esp',
      week_label: 'Week 6',
      title: 'Quiz: Integridad at Pagpapasya',
      competency_code: 'ESP-Q1-1',
      xp_per_question: 10,
      questions: [
        {
          id: 'esp-q1',
          question_text: 'Ano ang pinakamagandang kahulugan ng integridad?',
          options: ['Pagpapakitang-tao sa harap ng guro', 'Paggawa ng tama kahit walang nakakakita', 'Pag-iwas sa lahat ng responsibilidad', 'Pagsisinungaling para hindi mapagalitan'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Ang integridad ay katapatan at tamang gawa maging sa pribadong oras.'
        },
        {
          id: 'esp-q2',
          question_text: 'Nakapulot ka ng wallet sa canteen. Ano ang tamang gawin?',
          options: ['Kunin ang pera at itapon ang wallet', 'Ibalik ito sa lost-and-found o guro', 'Itago hanggang walang maghanap', 'Ibigay sa kaibigan'],
          correct_index: 1,
          stat_tag: 'pagkilos',
          explanation: 'Ang pagsasauli ng hindi sa iyo ay tunay na katapatan.'
        },
        {
          id: 'esp-q3',
          question_text: 'Ano ang ibig sabihin ng pananagutan?',
          options: ['Paninisi sa iba', 'Pagtanggap sa bunga ng sariling desisyon', 'Pagtakas sa problema', 'Pagtatago ng mali'],
          correct_index: 1,
          stat_tag: 'pakikiisa',
          explanation: 'Ang may pananagutan ay umaako at nagwawasto ng sariling kilos.'
        },
        {
          id: 'esp-q4',
          question_text: 'Alin ang makakatulong bago gumawa ng mabigat na desisyon?',
          options: ['Magmadali nang hindi nag-iisip', 'Timbangin ang epekto sa sarili at kapwa', 'Sundin agad ang peer pressure', 'Magalit agad'],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: 'Ang maingat na pagtimbang ay nagbubunga ng mas makataong pasya.'
        },
        {
          id: 'esp-q5',
          question_text: 'Kapag may nakita kang nandadaya sa pagsusulit, ano ang pinakamainam na layunin?',
          options: ['Gayahin siya', 'Panatilihin ang patas at tapat na kultura sa klase', 'Pagtawanan siya sa online', 'Magalit sa lahat ng kaklase'],
          correct_index: 1,
          stat_tag: 'pakikiisa',
          explanation: 'Ang katapatan ay nagbibigay ng patas na pagkakataon sa bawat mag-aaral.'
        }
      ]
    }
  },
  {
    id: 'tpl-ict-cyber',
    subject: 'TLE / ICT',
    gradeLevel: 'JHS / SHS',
    description: 'Staying safe online: strong passwords, phishing detection, and digital footprint.',
    accent: '#2dd4bf',
    lesson: {
      id: 'tpl-lesson-ict',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 7',
      title: 'Digital Safety & Phishing Awareness',
      competency_code: 'ICT-SEC-1',
      key_terms: 'Phishing, 2FA, Password Hygiene, Digital Footprint',
      content:
        '• Use long, unique passwords + enable Two-Factor Authentication (2FA).\n• Watch out for phishing links promising free prizes or urgent lockouts.\n• Everything you post shapes your permanent digital footprint.',
      is_unlocked: false,
      sort_order: 7,
      slides: [
        {
          id: 'ict-s1',
          template: 'organizer',
          title: 'Concept Map: Online Safety Shield',
          subtitle: '4 Core Habits',
          organizer_center: 'Stay Safe Online',
          organizer_nodes: [
            { label: 'Passwords', detail: 'Use long, unique passphrases.' },
            { label: '2FA', detail: 'Add a second verification code.' },
            { label: 'Anti-Phishing', detail: 'Never click suspicious urgent links.' },
            { label: 'Privacy', detail: 'Think before posting personal info.' }
          ]
        },
        {
          id: 'ict-s2',
          template: 'callout',
          title: 'Golden Rule',
          subtitle: 'Think First',
          callout_text: 'No legitimate bank, school, or app will ever ask for your password or OTP via SMS or random chat.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ict',
      week_label: 'Week 7',
      title: 'Quiz: Digital Safety & Cyber Hygiene',
      competency_code: 'ICT-SEC-1',
      xp_per_question: 10,
      questions: [
        {
          id: 'ict-q1',
          question_text: 'What is "phishing"?',
          options: ['Updating your antivirus', 'Tricking people into sharing passwords/info via fake messages', 'Backing up photos', 'Coding a website'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Phishing uses fake urgent messages or links to steal sensitive data.'
        },
        {
          id: 'ict-q2',
          question_text: 'Which password is the strongest?',
          options: ['12345678', 'password', 'juan2010', 'Blue!Mango_Walks#42'],
          correct_index: 3,
          stat_tag: 'pagsusuri',
          explanation: 'Long passphrases combining words, symbols, and numbers resist guessing.'
        },
        {
          id: 'ict-q3',
          question_text: 'Why should you NEVER share your OTP code?',
          options: ['It gives others direct access to your account', 'It slows down Wi-Fi', 'It changes your wallpaper', 'It deletes your apps'],
          correct_index: 0,
          stat_tag: 'pagkilos',
          explanation: 'One-Time Passwords verify your identity and protect your account.'
        },
        {
          id: 'ict-q4',
          question_text: 'What is a digital footprint?',
          options: ['The size of your phone', 'The trail of data/posts you leave online', 'Your Wi-Fi password', 'A gaming controller'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Posts, comments, and activity can remain searchable for years.'
        },
        {
          id: 'ict-q5',
          question_text: 'What does 2FA stand for?',
          options: ['Two-Factor Authentication', 'Two-File Access', 'Tech Fast App', 'Total File Archive'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '2FA adds an extra security check beyond your password.'
        }
      ]
    }
  },
  {
    id: 'tpl-mapeh-wellness',
    subject: 'MAPEH (Health)',
    gradeLevel: 'JHS',
    description: 'Recognizing stress signals and building healthy coping habits.',
    accent: '#f472b6',
    lesson: {
      id: 'tpl-lesson-mapeh',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 8',
      title: 'Stress Management & Mental Wellness',
      competency_code: 'HLTH-MW-1',
      key_terms: 'Eustress, Distress, Coping Skills, Sleep, Support Network',
      content:
        '• Not all stress is bad: eustress motivates us; distress overwhelms us.\n• Healthy habits: sleep, exercise, talking to trusted people, time management.\n• Asking for help is a sign of strength.',
      is_unlocked: false,
      sort_order: 8,
      slides: [
        {
          id: 'mh-s1',
          template: 'comparison',
          title: 'Eustress vs. Distress',
          subtitle: 'Understanding Stress',
          comparison_left: {
            heading: 'Eustress (Positive)',
            points: ['Motivates focus', 'Helps meet goals', 'Feels exciting or manageable']
          },
          comparison_right: {
            heading: 'Distress (Negative)',
            points: ['Feels overwhelming', 'Drains energy & sleep', 'Needs healthy coping or support']
          }
        },
        {
          id: 'mh-s2',
          template: 'steps',
          title: 'Quick Reset Routine',
          subtitle: 'When Overwhelmed',
          bullets: [
            'Pause and take 4 slow, deep breaths.',
            'Break big tasks into one small next step.',
            'Drink water, stretch, and rest your eyes.',
            'Talk to a friend, parent, or counselor.'
          ]
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-mapeh',
      week_label: 'Week 8',
      title: 'Quiz: Stress & Mental Wellness',
      competency_code: 'HLTH-MW-1',
      xp_per_question: 10,
      questions: [
        {
          id: 'mh-q1',
          question_text: 'What is "eustress"?',
          options: ['Severe burnout', 'Positive stress that motivates you', 'Lack of sleep', 'Ignoring your problems'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Eustress gives helpful energy before events like games or performances.'
        },
        {
          id: 'mh-q2',
          question_text: 'Which is a HEALTHY coping strategy?',
          options: ['Skipping sleep all night', 'Bottling everything up', 'Taking short breaks and talking to someone trusted', 'Doom-scrolling for 5 hours'],
          correct_index: 2,
          stat_tag: 'pagkilos',
          explanation: 'Rest and social support help regulate stress safely.'
        },
        {
          id: 'mh-q3',
          question_text: 'How much sleep do teens generally need each night?',
          options: ['3–4 hours', '5 hours', '8–10 hours', '14 hours'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: 'Quality sleep restores mood, memory, and physical health.'
        },
        {
          id: 'mh-q4',
          question_text: 'Breaking a huge project into tiny steps helps reduce:',
          options: ['Overwhelm', 'Learning', 'Focus', 'Memory'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: 'Small, clear actions make demanding tasks feel manageable.'
        },
        {
          id: 'mh-q5',
          question_text: 'If stress feels too heavy to handle alone, the best step is:',
          options: ['Hide it forever', 'Reach out to a trusted adult or guidance counselor', 'Blame yourself', 'Quit everything immediately'],
          correct_index: 1,
          stat_tag: 'pakikiisa',
          explanation: 'Seeking support early is healthy and courageous.'
        }
      ]
    }
  },
  {
    id: 'tpl-drrm-climate',
    subject: 'Contemporary Issues',
    gradeLevel: 'Grade 10',
    description: 'Typhoon readiness, Go-Bag essentials, and local disaster preparedness.',
    accent: '#fb923c',
    lesson: {
      id: 'tpl-lesson-drrm',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 9',
      title: 'Disaster Preparedness & Go-Bag Guide',
      competency_code: 'DRRM-Q1-1',
      key_terms: 'Hazard, Preparedness, Go-Bag, Evacuation, Resilience',
      content:
        '• Prepare BEFORE disasters strike: know evacuation routes & emergency numbers.\n• A 72-hour Go-Bag includes water, ready-to-eat food, flashlight, first aid, and IDs.\n• Follow official PAGASA and LGU advisories.',
      is_unlocked: false,
      sort_order: 9,
      slides: [
        {
          id: 'drrm-s1',
          template: 'organizer',
          title: 'Concept Map: Emergency Go-Bag',
          subtitle: '72-Hour Essentials',
          organizer_center: 'Go-Bag',
          organizer_nodes: [
            { label: 'Water & Food', detail: 'Drinking water & easy-open meals.' },
            { label: 'Light & Info', detail: 'Flashlight, batteries, whistle.' },
            { label: 'First Aid', detail: 'Bandages, medicine, alcohol.' },
            { label: 'Documents', detail: 'Waterproof pouch for IDs & contacts.' }
          ]
        },
        {
          id: 'drrm-s2',
          template: 'callout',
          title: 'Preparedness Saves Lives',
          subtitle: 'Stay Alert',
          callout_text: 'Always verify storm signals and flood warnings from official sources like PAGASA and your barangay DRRMO.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-drrm',
      week_label: 'Week 9',
      title: 'Quiz: Disaster Preparedness (DRRM)',
      competency_code: 'DRRM-Q1-1',
      xp_per_question: 10,
      questions: [
        {
          id: 'drrm-q1',
          question_text: 'Which agency issues official typhoon warnings in the Philippines?',
          options: ['PAGASA', 'MMDA', 'LTO', 'DOF'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: 'PAGASA monitors weather disturbances and issues tropical cyclone signals.'
        },
        {
          id: 'drrm-q2',
          question_text: 'How many hours of supplies should an emergency Go-Bag ideally cover?',
          options: ['6 hours', '12 hours', '72 hours (3 days)', '1 hour'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '72 hours of water, food, and essentials sustains a family while aid arrives.'
        },
        {
          id: 'drrm-q3',
          question_text: 'Why is a whistle useful inside a Go-Bag?',
          options: ['For parties', 'To signal rescuers without losing your voice', 'To scare birds', 'As a toy'],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: 'A whistle carries far and conserves energy during emergencies.'
        },
        {
          id: 'drrm-q4',
          question_text: 'When should families plan their evacuation route?',
          options: ['During peak flooding', 'Before any disaster happens', 'After the storm passes', 'Never'],
          correct_index: 1,
          stat_tag: 'pagkilos',
          explanation: 'Advance planning prevents panic when seconds count.'
        },
        {
          id: 'drrm-q5',
          question_text: 'What should you do with important IDs in a Go-Bag?',
          options: ['Leave them loose at the bottom', 'Seal them in a waterproof pouch', 'Mail them away', 'Forget them'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'A waterproof pouch keeps key records intact during rain or flooding.'
        }
      ]
    }
  },
  {
    id: 'tpl-econ-budget',
    subject: 'Economics / TLE',
    gradeLevel: 'JHS / SHS',
    description: 'Needs vs. wants, opportunity cost, and smart student budgeting.',
    accent: '#4ade80',
    lesson: {
      id: 'tpl-lesson-econ',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 10',
      title: 'Smart Budgeting: Needs vs. Wants',
      competency_code: 'ECON-BUD-1',
      key_terms: 'Needs, Wants, Opportunity Cost, Budget, Savings',
      content:
        '• Needs are essentials (food, fare, school supplies); wants are optional.\n• Opportunity cost is the value of the next best choice you give up.\n• Simple rule: Save first, cover needs second, spend on wants last.',
      is_unlocked: false,
      sort_order: 10,
      slides: [
        {
          id: 'econ-s1',
          template: 'comparison',
          title: 'Needs vs. Wants',
          subtitle: 'Smart Spending',
          comparison_left: {
            heading: 'Needs (Pangangailangan)',
            points: ['Food & drinking water', 'School supplies & fare', 'Health & hygiene essentials']
          },
          comparison_right: {
            heading: 'Wants (Kagustuhan)',
            points: ['Trendy gadgets or skins', 'Daily expensive milk tea', 'Impulse online orders']
          }
        },
        {
          id: 'econ-s2',
          template: 'steps',
          title: 'Simple Student Budget Plan',
          subtitle: 'Allowance Habit',
          bullets: [
            'Set aside savings first (even 10–20%).',
            'Pay for daily needs (fare, lunch, school items).',
            'Only use what remains for wants.'
          ]
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-econ',
      week_label: 'Week 10',
      title: 'Quiz: Smart Budgeting & Economics',
      competency_code: 'ECON-BUD-1',
      xp_per_question: 10,
      questions: [
        {
          id: 'econ-q1',
          question_text: 'Which of the following is a NEED for a student?',
          options: ['Limited-edition game skin', 'Daily milk tea', 'Transportation fare to school', 'Extra phone case'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: 'School transport directly supports basic education access.'
        },
        {
          id: 'econ-q2',
          question_text: 'What is "opportunity cost"?',
          options: ['A discount coupon', 'The next best option you give up when making a choice', 'A store receipt', 'Free delivery'],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: 'Every financial choice involves giving up an alternative use of that money.'
        },
        {
          id: 'econ-q3',
          question_text: 'Which budgeting habit builds savings most reliably?',
          options: ['Save whatever is left at the end of the week', 'Set aside savings first before buying wants', 'Borrow from friends every day', 'Spend allowance on Monday'],
          correct_index: 1,
          stat_tag: 'pagkilos',
          explanation: 'Paying yourself first guarantees consistent saving.'
        },
        {
          id: 'econ-q4',
          question_text: 'If you have ₱100 and spend ₱100 on snacks instead of saving for a notebook, you face:',
          options: ['Free money', 'A trade-off and opportunity cost', 'Inflation', 'A refund'],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: 'Spending the ₱100 means giving up the notebook.'
        },
        {
          id: 'econ-q5',
          question_text: 'Why is tracking small daily expenses useful?',
          options: ['It reveals hidden spending leaks', 'It makes prices go down', 'It takes away lunch', 'It stops exams'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: 'Small repeated purchases add up quickly over a month.'
        }
      ]
    }
  }
];
