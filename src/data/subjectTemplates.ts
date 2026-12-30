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
  // ==================== 10 CORE PRE-LOADED SUBJECT TEMPLATES ====================
  {
    id: 'tpl-ap-citizenship',
    subject: 'Araling Panlipunan',
    gradeLevel: 'JHS / SHS',
    description: 'Pagkamamamayan, karapatan, at aktibong pakikilahok sa barangay at bansa.',
    accent: '#38bdf8',
    lesson: {
      id: 'tpl-lesson-ap',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 1',
      title: 'Aktibong Pagkamamamayan at Pakikilahok',
      competency_code: 'AP-Q1-LC1',
      key_terms: 'Pagkamamamayan, Karapatan, Tungkulin, Pakikilahok, Bayanihan, Integridad',
      content:
        '• Ang pagkamamamayan ay hindi lamang legal na dokumento kundi aktibong malasakit at pakikilahok sa komunidad.\n• May apat na haligi ang aktibong mamamayan: pagsunod sa batas, pakikilahok sa komunidad, mapanuring pag-iisip, at responsableng pagboto.\n• Ang pasibong mamamayan ay umaasa lamang sa iba; ang aktibo ay nakikipagtulungan sa solusyon.\n• Apat na hakbang sa pakikilahok: alamin ang isyu, suriin ang katotohanan, makipagtulungan sa barangay o paaralan, at panatilihin ang integridad.',
      is_unlocked: false,
      sort_order: 1,
      slides: [
        {
          id: 'ap-s1',
          template: 'concept',
          title: 'Ano ang Aktibong Pagkamamamayan?',
          subtitle: 'Pangunahing Konsepto',
          bullets: [
            'Hindi lang ito ID, pasaporte, o tirahan; ito ay gawa at malasakit para sa kabutihang panlahat.',
            'Kasama rito ang pagsunod sa batas, pagbabayad ng tamang buwis, at paggalang sa karapatan ng kapwa.',
            'Nagsisimula ito sa simpleng disiplina sa bahay, paaralan, at barangay (hal. tamang pagtatapon ng basura).'
          ]
        },
        {
          id: 'ap-s2',
          template: 'organizer',
          title: 'Concept Map: Apat na Haligi ng Mamamayan',
          subtitle: 'Visual Organizer',
          organizer_center: 'Aktibong Mamamayan',
          organizer_nodes: [
            { label: 'Batas at Kaayusan', detail: 'Sumunod sa patakaran at igalang ang karapatan ng iba.' },
            { label: 'Komunidad', detail: 'Makilahok sa clean-up drive, bayanihan, at proyekto ng SK.' },
            { label: 'Katotohanan', detail: 'Maging mapanuri at iwasan ang pagkalat ng fake news.' },
            { label: 'Pagboto', detail: 'Pumili ng lider batay sa plataporma, track record, at integridad.' }
          ]
        },
        {
          id: 'ap-s3',
          template: 'comparison',
          title: 'Pasibo vs. Aktibong Mamamayan',
          subtitle: 'Paghahambing',
          comparison_left: {
            heading: 'Pasibong Mamamayan',
            points: [
              'Umaasa lang sa gobyerno at nagrereklamo nang walang mungkahi',
              'Walang pakialam sa balita o pulong ng barangay',
              'Nagpapadala sa tsismis o hindi beripikadong post',
              'Bumuboto batay lang sa kasikatan o panandaliang bigay'
            ]
          },
          comparison_right: {
            heading: 'Aktibong Mamamayan',
            points: [
              'Nakikipagtulungan sa solusyon at nagbibigay ng puna nang magalang',
              'Nakikilahok sa gawain ng paaralan, SK, at komunidad',
              'Sinusuri muna ang sanggunian bago mag-share ng impormasyon',
              'Pumipili ng lider na tapat, may kakayahan, at may pananagutan'
            ]
          }
        },
        {
          id: 'ap-s4',
          template: 'steps',
          title: '4 na Hakbang sa Pakikilahok ng Kabataan',
          subtitle: 'Gabay sa Pagkilos',
          bullets: [
            'Tukuyin ang isang totoong suliranin sa paaralan o barangay (hal. baha, kalinisan, trapiko).',
            'Maghanap ng beripikadong datos at makinig sa pananaw ng mga apektadong residente.',
            'Makipag-ugnayan sa SSLG, Sangguniang Kabataan, o opisyal ng barangay para sa solusyon.',
            'Kumilos nang tuloy-tuloy at itala ang epekto upang maipagpatuloy ng iba.'
          ]
        },
        {
          id: 'ap-s5',
          template: 'callout',
          title: 'Tandaan Ito',
          subtitle: 'Mahalagang Aral',
          callout_text:
            'Ang tunay na pagbabago ng bansa ay nagsisimula kapag ang bawat kabataan ay pumipiling kumilos nang may malasakit, katotohanan, at integridad—hindi lang sa araw ng halalan kundi araw-araw.'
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
    description: 'How plants convert sunlight, water, and CO₂ into glucose and oxygen, compared with respiration.',
    accent: '#34d399',
    lesson: {
      id: 'tpl-lesson-sci',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 2',
      title: 'Photosynthesis: How Plants Make Food',
      competency_code: 'SCI-BIO-1',
      key_terms: 'Chloroplast, Chlorophyll, Sunlight, Glucose, Oxygen, Stomata, Cellular Respiration',
      content:
        '• Photosynthesis occurs inside chloroplasts using chlorophyll.\n• Inputs: water (H₂O), carbon dioxide (CO₂), and light energy.\n• Outputs: glucose (C₆H₁₂O₆) for energy and oxygen (O₂) released into the air.\n• Comparison: Photosynthesis builds food and releases O₂; cellular respiration breaks down food to release ATP and CO₂.\n• Equation: 6CO₂ + 6H₂O + Light → C₆H₁₂O₆ + 6O₂.',
      is_unlocked: false,
      sort_order: 2,
      slides: [
        {
          id: 'sci-s1',
          template: 'concept',
          title: 'What Is Photosynthesis?',
          subtitle: 'Life Energy Basics',
          bullets: [
            'Process plants, algae, and some bacteria use to turn light energy into chemical energy (glucose).',
            'Happens mainly inside leaf cell organelles called chloroplasts.',
            'Green pigment chlorophyll captures red and blue sunlight and reflects green light.'
          ]
        },
        {
          id: 'sci-s2',
          template: 'organizer',
          title: 'Concept Map: Inputs & Outputs',
          subtitle: 'Visual Summary',
          organizer_center: 'Photosynthesis',
          organizer_nodes: [
            { label: 'Sunlight', detail: 'Energy source captured by chlorophyll in leaves.' },
            { label: 'Water (H₂O)', detail: 'Absorbed by roots and carried upward by xylem.' },
            { label: 'Carbon Dioxide (CO₂)', detail: 'Enters leaves through microscopic pores called stomata.' },
            { label: 'Glucose & O₂', detail: 'Food stored by the plant + oxygen released into air.' }
          ]
        },
        {
          id: 'sci-s3',
          template: 'comparison',
          title: 'Photosynthesis vs. Cellular Respiration',
          subtitle: 'Compare Two Key Processes',
          comparison_left: {
            heading: 'Photosynthesis',
            points: [
              'Happens in chloroplasts (plants/algae)',
              'Needs sunlight, CO₂, and water',
              'Produces glucose and oxygen',
              'Stores light energy as food'
            ]
          },
          comparison_right: {
            heading: 'Cellular Respiration',
            points: [
              'Happens in mitochondria (plants & animals)',
              'Needs glucose and oxygen',
              'Releases CO₂, water, and ATP energy',
              'Breaks down food for cell work'
            ]
          }
        },
        {
          id: 'sci-s4',
          template: 'steps',
          title: '4 Simple Steps in the Leaf',
          subtitle: 'Process Flow',
          bullets: [
            'Roots absorb water from the soil and transport it up the stem to the leaves.',
            'Stomata open on the underside of the leaf to take in carbon dioxide (CO₂).',
            'Chlorophyll traps sunlight to power the chemical reaction inside chloroplasts.',
            'Leaves synthesize glucose for growth and release oxygen (O₂) into the atmosphere.'
          ]
        },
        {
          id: 'sci-s5',
          template: 'callout',
          title: 'Why It Matters',
          subtitle: 'Balanced Equation & Real Life',
          callout_text:
            '6CO₂ + 6H₂O + Light → C₆H₁₂O₆ + 6O₂. Protecting trees and mangroves keeps both Earth’s oxygen supply and food webs alive.'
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
    description: 'Understanding slope, y-intercept, positive vs. negative slopes, and graphing y = mx + b.',
    accent: '#fbbf24',
    lesson: {
      id: 'tpl-lesson-math',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 3',
      title: 'Linear Equations & Slope (y = mx + b)',
      competency_code: 'MATH-ALG-1',
      key_terms: 'Slope (m), Y-intercept (b), Linear Equation, Rate of Change, Rise over Run',
      content:
        '• A linear equation forms a straight line when graphed with a constant rate of change.\n• Slope-intercept form: y = mx + b, where m is slope (rise/run) and b is starting value (y-intercept).\n• Positive slope rises left-to-right (e.g., savings growing); negative slope falls left-to-right (e.g., battery draining).\n• Graphing steps: plot b on y-axis, use slope m = rise/run to find the next point, then draw a straight line.\n• Example: tricycle fare y = 5x + 15 → for 4 km, y = 5(4) + 15 = ₱35.',
      is_unlocked: false,
      sort_order: 3,
      slides: [
        {
          id: 'math-s1',
          template: 'concept',
          title: 'The Slope-Intercept Form',
          subtitle: 'y = mx + b',
          bullets: [
            'm = slope (how fast y changes for every 1 unit increase in x).',
            'b = y-intercept (starting value where the line crosses the y-axis, when x = 0).',
            'Because the rate of change stays constant, the graph is always a straight line.'
          ]
        },
        {
          id: 'math-s2',
          template: 'organizer',
          title: 'Concept Map: Parts of y = mx + b',
          subtitle: 'Visual Breakdown',
          organizer_center: 'y = mx + b',
          organizer_nodes: [
            { label: 'm (Slope)', detail: 'Rise over run: (y₂ − y₁) / (x₂ − x₁).' },
            { label: 'b (Y-Intercept)', detail: 'Starting point (0, b) on the y-axis.' },
            { label: 'x (Input)', detail: 'Independent variable (e.g., km traveled or hours).' },
            { label: 'y (Output)', detail: 'Dependent result (e.g., total fare or earnings).' }
          ]
        },
        {
          id: 'math-s3',
          template: 'comparison',
          title: 'Positive Slope vs. Negative Slope',
          subtitle: 'Read the Line Direction',
          comparison_left: {
            heading: 'Positive Slope (m > 0)',
            points: [
              'Line goes UP from left to right',
              'As x increases, y increases',
              'Example: weekly savings account growing',
              'Example: y = 2x + 10'
            ]
          },
          comparison_right: {
            heading: 'Negative Slope (m < 0)',
            points: [
              'Line goes DOWN from left to right',
              'As x increases, y decreases',
              'Example: phone battery draining per hour',
              'Example: y = −10x + 100'
            ]
          }
        },
        {
          id: 'math-s4',
          template: 'steps',
          title: '4 Steps to Graph y = 2x + 3',
          subtitle: 'Graphing Procedure',
          bullets: [
            'Identify the y-intercept b = 3 and plot the starting point (0, 3).',
            'Write the slope as a fraction: m = 2 = 2/1 (rise 2, run 1).',
            'From (0, 3), move UP 2 units and RIGHT 1 unit to plot (1, 5).',
            'Draw a straight line through both points with arrows on each end.'
          ]
        },
        {
          id: 'math-s5',
          template: 'callout',
          title: 'Real-Life Example',
          subtitle: 'Tricycle Fare Problem',
          callout_text:
            'If a ride charges ₱15 base fare plus ₱5 per km: y = 5x + 15. For a 4 km trip, y = 5(4) + 15 = ₱35.'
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
      key_terms: 'Claim, Evidence, Reasoning, Persuasion, Credible Source, Counterclaim',
      content:
        '• Strong persuasive writing pairs a clear, arguable stand with verified proof.\n• Claim: your main position or answer. Evidence: facts, data, or official quotes. Reasoning: explains HOW the evidence proves the claim.\n• Weak vs. Strong argument: opinions alone fail to persuade; CER paragraphs cite credible sources and explain the logical link.\n• Writing steps: state a clear claim, add 1–2 credible facts, connect them with reasoning, and conclude clearly.',
      is_unlocked: false,
      sort_order: 4,
      slides: [
        {
          id: 'eng-s1',
          template: 'concept',
          title: 'Why Strong Arguments Matter',
          subtitle: 'Persuasive Writing Basics',
          bullets: [
            'Personal opinions alone rarely convince skeptical readers or judges.',
            'Strong writing pairs a clear, arguable stand with verified proof.',
            'The CER framework works for essays, debates, science reports, and speeches.'
          ]
        },
        {
          id: 'eng-s2',
          template: 'organizer',
          title: 'Concept Map: The CER Framework',
          subtitle: '3 Pillars of Argument',
          organizer_center: 'Strong Argument',
          organizer_nodes: [
            { label: 'Claim', detail: 'Clear, specific, and debatable statement of your stand.' },
            { label: 'Evidence', detail: 'Verified facts, stats, or quotes from credible sources.' },
            { label: 'Reasoning', detail: 'Explains the logical link showing how facts prove the claim.' },
            { label: 'Source Check', detail: 'Use official reports, journals, or verified experts.' }
          ]
        },
        {
          id: 'eng-s3',
          template: 'comparison',
          title: 'Weak Opinion vs. Strong CER Argument',
          subtitle: 'Spot the Difference',
          comparison_left: {
            heading: 'Weak Opinion',
            points: [
              '"Phones are bad because I think so."',
              'No data, survey, or expert source cited',
              'Uses vague or emotional wording',
              'Easy for readers to dismiss'
            ]
          },
          comparison_right: {
            heading: 'Strong CER Argument',
            points: [
              '"Schools should encourage phone-free study breaks."',
              'Cites survey showing better focus and sleep',
              'Explains how fewer distractions boost learning',
              'Persuasive, logical, and verifiable'
            ]
          }
        },
        {
          id: 'eng-s4',
          template: 'steps',
          title: '4 Steps to Write a CER Paragraph',
          subtitle: 'Writing Guide',
          bullets: [
            'State your Claim directly in one clear, arguable topic sentence.',
            'Insert credible Evidence (statistics, research findings, or real examples).',
            'Write 1–2 sentences of Reasoning explaining HOW the evidence supports your claim.',
            'Proofread for clarity, neutral tone, and proper source attribution.'
          ]
        },
        {
          id: 'eng-s5',
          template: 'callout',
          title: 'Quick Editing Check',
          subtitle: 'Test Your Reasoning',
          callout_text:
            'After drafting a paragraph, ask: "Did I explain HOW my fact proves my point?" If not, add one sentence starting with "This shows that..."'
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
    description: 'Pagkilala sa pagkakaiba ng katotohanan (fact) at opinyon sa mapanuring pagbasa.',
    accent: '#fb7185',
    lesson: {
      id: 'tpl-lesson-fil',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 5',
      title: 'Katotohanan vs. Opinyon sa Pagbasa',
      competency_code: 'FIL-PB-1',
      key_terms: 'Katotohanan, Opinyon, Ebidensya, Sanggunian, Mapanuring Pagbasa',
      content:
        '• Mahalaga ang mapanuring pagbasa upang hindi malinlang ng maling balita o personal na pagkiling.\n• Katotohanan: napatutunayan gamit ang datos, petsa, o opisyal na tala.\n• Opinyon: personal na pananaw, damdamin, o palagay (gamit ng "sa tingin ko", "para sa akin", "dapat").\n• Apat na hakbang sa pagsuri ng pahayag: hanapin ang palatandaan, alamin ang sanggunian, ihambing sa ibang ulat, at magpasya nang responsable.',
      is_unlocked: false,
      sort_order: 5,
      slides: [
        {
          id: 'fil-s1',
          template: 'concept',
          title: 'Bakit Mahalaga ang Mapanuring Pagbasa?',
          subtitle: 'Panimulang Konsepto',
          bullets: [
            'Araw-araw tayong nakakabasa ng balita, post, at komento sa social media.',
            'Hindi lahat ng nakasulat nang nakakakumbinsi ay awtomatikong totoo.',
            'Ang pagkilala sa katotohanan at opinyon ay panangga laban sa fake news.'
          ]
        },
        {
          id: 'fil-s2',
          template: 'organizer',
          title: 'Concept Map: Pagsusuri ng Teksto',
          subtitle: 'Mga Batayan',
          organizer_center: 'Pahayag sa Teksto',
          organizer_nodes: [
            { label: 'Datos', detail: 'May numero, petsa, o estadistikang mapapatunayan.' },
            { label: 'Sanggunian', detail: 'Nagmula sa PSA, PAGASA, DOH, o eksperto.' },
            { label: 'Panlasa', detail: 'Nagpapahayag ng "masarap", "maganda", o "pinakamabuti".' },
            { label: 'Palatandaan', detail: 'Salitang tulad ng "sa tingin ko" o "dapat".' }
          ]
        },
        {
          id: 'fil-s3',
          template: 'comparison',
          title: 'Katotohanan vs. Opinyon',
          subtitle: 'Paghahambing',
          comparison_left: {
            heading: 'Katotohanan (Fact)',
            points: [
              'May malinaw at konkretong ebidensya',
              'Napatutunayan ng iba’t ibang tao',
              'Hindi nagbabago ayon sa damdamin',
              'Hal: "May tatlong pangunahing pulo ang Pilipinas."'
            ]
          },
          comparison_right: {
            heading: 'Opinyon',
            points: [
              'Sariling pananaw, damdamin, o palagay',
              'Maaaring magkaiba-iba bawat tao',
              'Gumagamit ng "para sa akin" o "dapat"',
              'Hal: "Pinakamasarap ang sinigang sa lahat ng ulam."'
            ]
          }
        },
        {
          id: 'fil-s4',
          template: 'steps',
          title: '4 na Hakbang Bago Mag-Share',
          subtitle: 'Check-Before-Share',
          bullets: [
            'Basahin ang buong artikulo—huwag lang ang pamagat o caption.',
            'Hanapin kung may salitang pahiwatig ng opinyon o personal na pagkiling.',
            'Suriin kung sino ang pinagmulan ng datos at kailan ito inilathala.',
            'Ihambing sa isa pang mapagkakatiwalaang balita bago ibahagi.'
          ]
        },
        {
          id: 'fil-s5',
          template: 'callout',
          title: 'Tip sa Pagbasa',
          subtitle: 'Huwag Magpalinlang',
          callout_text:
            'Bago mag-share ng post online, itanong muna: "Ito ba ay may ebidensyang katotohanan, o opinyon lang ng nagsulat?"'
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
    description: 'Paggawa ng tamang pasya gamit ang konsensya, integridad, at pananagutan.',
    accent: '#60a5fa',
    lesson: {
      id: 'tpl-lesson-esp',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 6',
      title: 'Integridad at Tamang Pagpapasya',
      competency_code: 'ESP-Q1-1',
      key_terms: 'Integridad, Konsensya, Pananagutan, Katapatan, Pagpapahalaga',
      content:
        '• Integridad: paggawa ng tama kahit walang nakakakita at pagiging tugma ng salita sa gawa.\n• Apat na elemento ng mabuting pagpapasya: konsensya, katapatan, malasakit, at pananagutan.\n• Pagpapakitang-tao vs. Tunay na Integridad: ang una ay nakabatay sa takot mapagalitan; ang ikalawa ay nakabatay sa prinsipyo.\n• Bago magdesisyon, itanong: tama ba ito, makabubuti ba sa kapwa, at handa ko bang panagutan?',
      is_unlocked: false,
      sort_order: 6,
      slides: [
        {
          id: 'esp-s1',
          template: 'concept',
          title: 'Ano ang Integridad?',
          subtitle: 'Huwaran ng Kabataan',
          bullets: [
            'Paggawa ng tama kahit walang CCTV, guro, o nakakakita.',
            'Pagiging tapat at tugma ng iyong salita sa iyong pang-araw-araw na gawa.',
            'Pag-amin at pagwawasto kapag nagkamali sa halip na manisi ng iba.'
          ]
        },
        {
          id: 'esp-s2',
          template: 'organizer',
          title: 'Concept Map: Gabay sa Mabuting Pagpapasya',
          subtitle: '4 na Pundasyon',
          organizer_center: 'Tamang Pasya',
          organizer_nodes: [
            { label: 'Konsensya', detail: 'Panloob na gabay na kumikilala sa tama at mali.' },
            { label: 'Katapatan', detail: 'Nagsasabi ng totoo at hindi nandadaya.' },
            { label: 'Malasakit', detail: 'Isinasaalang-alang ang kapakanan ng kapwa.' },
            { label: 'Pananagutan', detail: 'Handang tanggapin ang bunga ng sariling pasya.' }
          ]
        },
        {
          id: 'esp-s3',
          template: 'comparison',
          title: 'Pakitang-Tao vs. Tunay na Integridad',
          subtitle: 'Paghahambing',
          comparison_left: {
            heading: 'Pakitang-Tao',
            points: [
              'Sumusunod lang kapag may nakatingin na guro',
              'Natatakot lang mahuli, hindi sa paggawa ng mali',
              'Nagtatago o naninisi kapag nagkamali',
              'Madaling madala ng peer pressure'
            ]
          },
          comparison_right: {
            heading: 'Tunay na Integridad',
            points: [
              'Tapat at responsable kahit mag-isa lang',
              'Pinipili ang tama dahil ito ang makabubuti',
              'Umaako ng mali at humihingi ng tawad',
              'Matatag sa prinsipyo kahit iba ang uso'
            ]
          }
        },
        {
          id: 'esp-s4',
          template: 'steps',
          title: '3 Tanong Bago Magpasya',
          subtitle: 'Gabay sa Tama',
          bullets: [
            'Tama at tapat ba ito ayon sa aking konsensya at mga patakaran?',
            'Makakabuti ba ito sa aking kapwa o may masasaktan o maloloko?',
            'Handa ba akong panagutan nang bukal sa loob ang magiging bunga nito?'
          ]
        },
        {
          id: 'esp-s5',
          template: 'callout',
          title: 'Hamon sa Araw-Araw',
          subtitle: 'Tandaan Ito',
          callout_text:
            'Ang reputasyon ay kung ano ang iniisip ng iba tungkol sa iyo; ang integridad ay kung sino ka kapag walang nakakakita.'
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
    description: 'Staying safe online: strong passwords, phishing detection, 2FA, and digital footprint.',
    accent: '#2dd4bf',
    lesson: {
      id: 'tpl-lesson-ict',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 7',
      title: 'Digital Safety & Phishing Awareness',
      competency_code: 'ICT-SEC-1',
      key_terms: 'Phishing, 2FA, OTP, Passphrase, Digital Footprint, Cyber Hygiene',
      content:
        '• Good cyber hygiene protects your personal data, money, and school accounts.\n• 4 core habits: unique passphrases, Two-Factor Authentication (2FA), anti-phishing checks, and careful posting.\n• Spot legitimate messages vs. phishing: scammers use urgent threats, misspelled links, and ask for OTPs.\n• If you receive a suspicious link: pause, inspect the sender/URL, verify directly on the official app, and report/block.',
      is_unlocked: false,
      sort_order: 7,
      slides: [
        {
          id: 'ict-s1',
          template: 'concept',
          title: 'Why Digital Safety Matters',
          subtitle: 'Cyber Hygiene Basics',
          bullets: [
            'Most online account hacks happen through trickery (social engineering), not movie-style hacking.',
            'Your digital footprint—posts, comments, and leaked data—can stay searchable for years.',
            'Simple daily habits keep your accounts, GCash/e-wallets, and school profiles protected.'
          ]
        },
        {
          id: 'ict-s2',
          template: 'organizer',
          title: 'Concept Map: Online Safety Shield',
          subtitle: '4 Core Habits',
          organizer_center: 'Stay Safe Online',
          organizer_nodes: [
            { label: 'Passphrases', detail: 'Long, unique mix of words, numbers, and symbols.' },
            { label: '2FA / OTP', detail: 'Extra verification code beyond your password.' },
            { label: 'Anti-Phishing', detail: 'Never click suspicious urgent links or free-prize traps.' },
            { label: 'Privacy', detail: 'Avoid posting IDs, home address, or daily schedules publicly.' }
          ]
        },
        {
          id: 'ict-s3',
          template: 'comparison',
          title: 'Legitimate Notice vs. Phishing Scam',
          subtitle: 'Spot the Red Flags',
          comparison_left: {
            heading: 'Legitimate Notice',
            points: [
              'Uses an official, correctly spelled domain',
              'Never asks for your password or OTP via chat/SMS',
              'Gives clear, calm instructions inside the real app',
              'Addresses you properly'
            ]
          },
          comparison_right: {
            heading: 'Phishing Scam',
            points: [
              'Misspelled links (e.g., "freeprize-login.xyz")',
              'Creates panic: "Account locked in 1 hour!"',
              'Demands your password, PIN, or OTP code',
              'Promises unrealistic free cash or game skins'
            ]
          }
        },
        {
          id: 'ict-s4',
          template: 'steps',
          title: '4 Steps When You Spot a Suspicious Link',
          subtitle: 'Response Protocol',
          bullets: [
            'STOP—do not click the link or reply with personal info.',
            'CHECK the sender’s email, phone number, and exact website spelling.',
            'VERIFY directly by opening the official app or asking a parent/teacher.',
            'BLOCK and report the scam message so others stay safe too.'
          ]
        },
        {
          id: 'ict-s5',
          template: 'callout',
          title: 'Golden Rule of Online Security',
          subtitle: 'Protect Your OTP',
          callout_text:
            'No legitimate bank, e-wallet, school, or social media app will ever ask for your password or OTP via SMS or random chat.'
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
    description: 'Recognizing stress signals, distinguishing eustress vs. distress, and building healthy coping habits.',
    accent: '#f472b6',
    lesson: {
      id: 'tpl-lesson-mapeh',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 8',
      title: 'Stress Management & Mental Wellness',
      competency_code: 'HLTH-MW-1',
      key_terms: 'Eustress, Distress, Coping Skills, Sleep, Support Network, Triggers',
      content:
        '• Stress is your body’s natural response to challenges, deadlines, or big changes.\n• Not all stress is harmful: eustress motivates performance; distress overwhelms energy and focus.\n• 4 pillars of mental wellness: 8–10 hours of sleep, movement, time management, and a trusted support network.\n• Quick reset routine: deep breathing, break big tasks into one small step, hydrate/stretch, and talk to someone trusted.',
      is_unlocked: false,
      sort_order: 8,
      slides: [
        {
          id: 'mh-s1',
          template: 'concept',
          title: 'Understanding Stress Signals',
          subtitle: 'Body & Mind Check',
          bullets: [
            'Stress is the body’s natural alarm system when facing demands or changes.',
            'Physical signs include headaches, tense shoulders, fast heartbeat, and poor sleep.',
            'Emotional signs include irritability, constant worry, or trouble concentrating.'
          ]
        },
        {
          id: 'mh-s2',
          template: 'organizer',
          title: 'Concept Map: Pillars of Teen Wellness',
          subtitle: 'Protective Habits',
          organizer_center: 'Mental Wellness',
          organizer_nodes: [
            { label: 'Sleep (8–10 hrs)', detail: 'Restores memory, mood, and immune strength.' },
            { label: 'Movement', detail: 'Walking, sports, or stretching releases tension.' },
            { label: 'Planning', detail: 'Break big deadlines into small daily chunks.' },
            { label: 'Support', detail: 'Family, friends, teachers, or guidance counselors.' }
          ]
        },
        {
          id: 'mh-s3',
          template: 'comparison',
          title: 'Eustress vs. Distress',
          subtitle: 'Two Kinds of Stress',
          comparison_left: {
            heading: 'Eustress (Positive)',
            points: [
              'Motivates focus and preparation',
              'Feels exciting or manageable',
              'Short-term and boosts performance',
              'Ex: nerves before a stage play or game'
            ]
          },
          comparison_right: {
            heading: 'Distress (Negative)',
            points: [
              'Feels overwhelming or draining',
              'Harms sleep, focus, and mood',
              'Builds up if ignored for weeks',
              'Ex: burnout from nonstop pressure'
            ]
          }
        },
        {
          id: 'mh-s4',
          template: 'steps',
          title: '4-Step Quick Reset Routine',
          subtitle: 'When Feeling Overwhelmed',
          bullets: [
            'Pause and take 4 slow, deep breaths (inhale 4 sec, exhale 4 sec).',
            'Pick just ONE small next step instead of worrying about everything.',
            'Drink water, stretch your shoulders, and step away from screens for 5 minutes.',
            'Talk to a trusted friend, parent, teacher, or guidance counselor.'
          ]
        },
        {
          id: 'mh-s5',
          template: 'callout',
          title: 'Remember This',
          subtitle: 'Strength in Support',
          callout_text:
            'Asking for help when stress feels too heavy is never weakness—it is a smart, courageous way to take care of yourself.'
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
    description: 'Typhoon readiness, hazard vs. disaster, Go-Bag essentials, and local DRRM response.',
    accent: '#fb923c',
    lesson: {
      id: 'tpl-lesson-drrm',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 9',
      title: 'Disaster Preparedness & Go-Bag Guide',
      competency_code: 'DRRM-Q1-1',
      key_terms: 'Hazard, Vulnerability, Disaster, Go-Bag, Evacuation, Resilience, PAGASA',
      content:
        '• The Philippines lies along the Pacific Ring of Fire and Typhoon Belt, making advance readiness essential.\n• Hazard vs. Disaster: a hazard is a potential threat (typhoon, quake); it becomes a disaster when it hits a vulnerable, unprepared community.\n• 72-hour Go-Bag essentials: water/food, flashlight & whistle, first aid kit, and waterproof pouch for IDs/contacts.\n• Steps: know local hazards, prepare family plan, monitor PAGASA/LGU advisories, and evacuate early when ordered.',
      is_unlocked: false,
      sort_order: 9,
      slides: [
        {
          id: 'drrm-s1',
          template: 'concept',
          title: 'Why Preparedness Matters in the Philippines',
          subtitle: 'DRRM Foundations',
          bullets: [
            'Our country experiences an average of ~20 typhoons yearly plus earthquakes and floods.',
            'Resilience means planning BEFORE emergencies strike—not scrambling during peak danger.',
            'Every family member should know the nearest evacuation center and emergency hotlines.'
          ]
        },
        {
          id: 'drrm-s2',
          template: 'organizer',
          title: 'Concept Map: 72-Hour Emergency Go-Bag',
          subtitle: 'Essential Contents',
          organizer_center: 'Go-Bag (3 Days)',
          organizer_nodes: [
            { label: 'Water & Food', detail: 'Drinking water & easy-open, non-perishable meals.' },
            { label: 'Light & Signal', detail: 'Flashlight, extra batteries, powerbank, whistle.' },
            { label: 'First Aid', detail: 'Bandages, antiseptic, personal medicines, masks.' },
            { label: 'Key Documents', detail: 'Waterproof pouch for IDs, cash, and contact list.' }
          ]
        },
        {
          id: 'drrm-s3',
          template: 'comparison',
          title: 'Hazard vs. Disaster',
          subtitle: 'Know the Difference',
          comparison_left: {
            heading: 'Hazard (Panganib)',
            points: [
              'Natural or human-made event that may cause harm',
              'Examples: typhoon, earthquake, heavy rain, fire',
              'Always present in nature',
              'Can be monitored early by PAGASA/PHIVOLCS'
            ]
          },
          comparison_right: {
            heading: 'Disaster (Sakuna)',
            points: [
              'Happens when a hazard overwhelms a community',
              'Causes loss of life, homes, or livelihood',
              'Much worse when people are unprepared',
              'Risk drops sharply with drills and early action'
            ]
          }
        },
        {
          id: 'drrm-s4',
          template: 'steps',
          title: '4 Steps of Family Typhoon Readiness',
          subtitle: 'Before • During • After',
          bullets: [
            'Prepare your 72-hour Go-Bag and charge devices/powerbanks before the storm arrives.',
            'Check official PAGASA tropical cyclone signals and barangay DRRMO advisories.',
            'Secure loose roof items, store drinking water, and evacuate early if in a flood zone.',
            'After the storm, avoid downed power lines and wait for official clearance to return.'
          ]
        },
        {
          id: 'drrm-s5',
          template: 'callout',
          title: 'Preparedness Saves Lives',
          subtitle: 'Stay Verified & Alert',
          callout_text:
            'Always follow official advisories from PAGASA, PHIVOLCS, and your barangay DRRMO—never rely on unverified viral posts during emergencies.'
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
    description: 'Needs vs. wants, opportunity cost, allowance allocation, and smart student saving habits.',
    accent: '#4ade80',
    lesson: {
      id: 'tpl-lesson-econ',
      module_id: 'template',
      quarter: 1,
      week_label: 'Week 10',
      title: 'Smart Budgeting: Needs vs. Wants',
      competency_code: 'ECON-BUD-1',
      key_terms: 'Needs, Wants, Opportunity Cost, Trade-Off, Budget, Savings, 50-30-20 Rule',
      content:
        '• Because allowance and money are limited, every spending choice involves a trade-off and opportunity cost.\n• 4 pillars of student finance: track income, prioritize needs, automate savings first, and delay impulse wants.\n• Needs (food, fare, school items) keep you healthy and learning; wants (trendy items, milk tea, skins) are optional.\n• Simple rule: Save first (even 10–20%), pay needs second, enjoy remaining wants guilt-free.',
      is_unlocked: false,
      sort_order: 10,
      slides: [
        {
          id: 'econ-s1',
          template: 'concept',
          title: 'Why Budgeting Matters Early',
          subtitle: 'Personal Finance Basics',
          bullets: [
            'Money is always limited—even small daily impulse spends add up fast over a month.',
            'Every purchase has an opportunity cost: the next best option you gave up.',
            'Good money habits built as a student stay useful for life.'
          ]
        },
        {
          id: 'econ-s2',
          template: 'organizer',
          title: 'Concept Map: Student Money Flow',
          subtitle: 'Where Your Allowance Goes',
          organizer_center: 'Weekly Allowance',
          organizer_nodes: [
            { label: 'Savings (20%)', detail: 'Pay yourself first for goals or emergencies.' },
            { label: 'Needs (50–60%)', detail: 'Fare, healthy lunch, notebook, printouts.' },
            { label: 'Wants (20–30%)', detail: 'Treats, games, or outings after needs are met.' },
            { label: 'Tracking', detail: 'Write down spending to catch hidden money leaks.' }
          ]
        },
        {
          id: 'econ-s3',
          template: 'comparison',
          title: 'Needs vs. Wants',
          subtitle: 'Smart Spending Check',
          comparison_left: {
            heading: 'Needs (Pangangailangan)',
            points: [
              'Daily fare to and from school',
              'Nutritious lunch & drinking water',
              'Required school supplies & hygiene items',
              'Essential for health, safety, and learning'
            ]
          },
          comparison_right: {
            heading: 'Wants (Kagustuhan)',
            points: [
              'Limited-edition game skins or accessories',
              'Daily expensive milk tea or trendy snacks',
              'Impulse "budol" online checkout orders',
              'Nice to have, but life continues without them'
            ]
          }
        },
        {
          id: 'econ-s4',
          template: 'steps',
          title: '4 Steps to Build a Weekly Budget',
          subtitle: 'Pay Yourself First',
          bullets: [
            'List your total weekly allowance (or part-time earnings).',
            'Set aside savings FIRST—even ₱10 to ₱20 a day builds real momentum.',
            'Cover fixed school needs (fare, lunch, supplies) next.',
            'Use only what remains for wants, and pause 24 hours before impulse buys.'
          ]
        },
        {
          id: 'econ-s5',
          template: 'callout',
          title: 'Golden Savings Rule',
          subtitle: 'Simple Formula',
          callout_text:
            'Don’t save what is left after spending—spend what is left after saving. Example: ₱50 saved weekly becomes ₱2,600 in a year!'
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
  },

  // ==================== GRADE 9 ARALING PANLIPUNAN: PATAKARANG PISKAL AT SEKTOR NG PAMBANSANG EKONOMIYA (10 LESSONS) ====================
  {
    id: 'tpl-ap9-l1-piskal',
    subject: 'Araling Panlipunan 9',
    gradeLevel: 'Grade 9',
    description: 'Linggo 1: Patakarang Piskal (Expansionary vs. Contractionary), Direct vs. Indirect Tax, at papel ng BIR at BOC.',
    accent: '#0ea5e9',
    lesson: {
      id: 'tpl-lesson-ap9-1',
      module_id: 'template',
      quarter: 2,
      week_label: 'Linggo 1',
      title: 'Aralin 1: Patakarang Piskal at Pagbubuwis',
      competency_code: 'AP9MSP-IVg-15',
      key_terms: 'Patakarang Piskal, Expansionary, Contractionary, Direct Tax, Indirect Tax, VAT, Excise Tax, BIR, BOC',
      content:
        '• Ang patakarang piskal ay ang paggamit ng pamahalaan sa paggastos (government spending) at pagbubuwis (taxation) upang impluwensiyahan at patatagin ang takbo ng ekonomiya.\n• Layunin nito: mapanatili ang katatagan ng presyo, mapataas ang empleyo, at pasiglahin ang paglago ng produksyon.\n• Dalawang anyo: Expansionary Fiscal Policy (kapag matamlay/recession: dagdag gastos, bawas buwis) at Contractionary Fiscal Policy (kapag mataas ang inflation: bawas gastos, taas buwis).\n• Ang pagbubuwis ang pangunahing kita ng pamahalaan para sa edukasyon, kalusugan, seguridad, at imprastraktura.\n• Uri ng buwis: Tuwirang buwis (Direct Tax, hal. income tax) at Di-tuwirang buwis (Indirect Tax, hal. VAT at excise tax).\n• BIR: naniningil ng lokal na buwis; BOC: namamahala sa buwis sa inaangkat na kalakal (tariffs).',
      is_unlocked: false,
      sort_order: 11,
      slides: [
        {
          id: 'ap9-1-s1',
          template: 'concept',
          title: 'Ano ang Patakarang Piskal?',
          subtitle: 'Linggo 1 • Pundasyon ng Ekonomiya',
          bullets: [
            'Paggamit ng pamahalaan sa paggastos (government spending) at pagbubuwis (taxation) upang impluwensiyahan at patatagin ang pangkalahatang ekonomiya.',
            'Pangunahing layunin: katatagan ng presyo, mas mataas na antas ng empleyo, at masiglang paglago ng produksyon.',
            'Dito nakabatay ang pambansang badyet na tumutustos sa edukasyon, kalusugan, seguridad, at imprastraktura.'
          ]
        },
        {
          id: 'ap9-1-s2',
          template: 'comparison',
          title: 'Expansionary vs. Contractionary Fiscal Policy',
          subtitle: 'Dalawang Pamamaraan ng Pamahalaan',
          comparison_left: {
            heading: 'Expansionary Fiscal Policy',
            points: [
              'Ipinatutupad kapag mahina o matamlay ang ekonomiya (recession)',
              'Pinatataas ang paggastos sa imprastraktura at serbisyong panlipunan',
              'Binabawasan ang buwis upang lumaki ang salaping umiikot',
              'Epekto: tumataas ang demand at nadaragdagan ang trabaho'
            ]
          },
          comparison_right: {
            heading: 'Contractionary Fiscal Policy',
            points: [
              'Ginagamit kapag sobrang sigla ng ekonomiya at mataas ang inflation',
              'Binabawasan ang paggastos ng pamahalaan',
              'Itinataas ang buwis upang pigilan ang labis na paggasta',
              'Epekto: napapanatili sa katamtamang antas ang presyo ng bilihin'
            ]
          }
        },
        {
          id: 'ap9-1-s3',
          template: 'organizer',
          title: 'Concept Map: Sistema ng Pagbubuwis',
          subtitle: 'Pinagkukunan ng Kita ng Estado',
          organizer_center: 'Pagbubuwis (Taxation)',
          organizer_nodes: [
            { label: 'Direct Tax', detail: 'Direktang binabayaran ng pinatawan (hal. income tax).' },
            { label: 'Indirect Tax', detail: 'Ipinapataw sa produkto/serbisyo at ipinapasa sa konsyumer (VAT, excise tax).' },
            { label: 'BIR', detail: 'Bureau of Internal Revenue — naniningil ng mga lokal na buwis.' },
            { label: 'BOC', detail: 'Bureau of Customs — namamahala sa buwis sa inaangkat (tariffs).' }
          ]
        },
        {
          id: 'ap9-1-s4',
          template: 'comparison',
          title: 'Tuwirang Buwis vs. Di-Tuwirang Buwis',
          subtitle: 'Sino ang Direktang Nagbabayad?',
          comparison_left: {
            heading: 'Tuwirang Buwis (Direct Tax)',
            points: [
              'Direktang binabayaran ng taong o negosyong pinatawan nito',
              'Hindi madaling ipasa sa ibang tao',
              'Hal: Income Tax ng mga empleyado at korporasyon'
            ]
          },
          comparison_right: {
            heading: 'Di-Tuwirang Buwis (Indirect Tax)',
            points: [
              'Ipinapataw sa mga produkto at serbisyo',
              'Karaniwang ipinapasa sa mga konsyumer sa presyo ng bilihin',
              'Hal: Value-Added Tax (VAT) at Excise Tax'
            ]
          }
        },
        {
          id: 'ap9-1-s5',
          template: 'steps',
          title: '4 na Hakbang: Paano Gumagana ang Buwis sa Bayan',
          subtitle: 'Mula Koleksiyon Hanggang Serbisyo',
          bullets: [
            'Naniningil ang BIR ng lokal na buwis at ang BOC ng taripa sa inaangkat na kalakal.',
            'Pinagsasama-sama ang kita (revenue) upang mabuo ang pambansang badyet.',
            'Inilalaan ng pamahalaan ang pondo sa paaralan, ospital, seguridad, at kalsada.',
            'Sinusuri kung kailangan ng expansionary o contractionary na hakbang ayon sa kalagayan ng presyo at trabaho.'
          ]
        },
        {
          id: 'ap9-1-s6',
          template: 'callout',
          title: 'Mahalagang Aral',
          subtitle: 'Buod ng Linggo 1',
          callout_text:
            'Ang maayos at makatarungang sistema ng pagbubuwis ang pundasyon ng pambansang badyet—dito nakasalalay ang kakayahan ng pamahalaang tugunan ang pangangailangan ng mamamayan.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-1',
      week_label: 'Linggo 1',
      title: 'Quiz: AP 9 Linggo 1 — Patakarang Piskal at Pagbubuwis',
      competency_code: 'AP9MSP-IVg-15',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-1-q1',
          question_text: 'Anong dalawang instrumento ang ginagamit ng pamahalaan sa patakarang piskal?',
          options: ['Interest rate at reserve requirement', 'Paggastos ng pamahalaan at pagbubuwis', 'Export at import quota', 'Presyo at sahod lamang'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Nakatuon ang patakarang piskal sa government spending (paggastos) at taxation (pagbubuwis).'
        },
        {
          id: 'ap9-1-q2',
          question_text: 'Kailan ipinatutupad ang EXPANSIONARY Fiscal Policy?',
          options: ['Kapag sobrang bilis ang inflation', 'Kapag mahina o matamlay ang ekonomiya (recession)', 'Kapag labis ang paggasta ng tao', 'Kapag sarado ang mga bangko'],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: 'Ginagamit ito sa panahon ng recession upang pasiglahin ang demand at dagdagan ang trabaho.'
        },
        {
          id: 'ap9-1-q3',
          question_text: 'Alin ang halimbawa ng DI-TUWIRANG BUWIS (indirect tax)?',
          options: ['Income tax', 'Value-Added Tax (VAT)', 'Buwis sa lupa ng nagmamay-ari', 'Personal tax deduction'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Ang VAT at excise tax ay ipinapataw sa produkto/serbisyo at ipinapasa sa konsyumer.'
        },
        {
          id: 'ap9-1-q4',
          question_text: 'Aling ahensya ang namamahala sa paniningil ng buwis sa mga inaangkat na kalakal (tariffs)?',
          options: ['Bureau of Customs (BOC)', 'Bureau of Internal Revenue (BIR)', 'Bangko Sentral ng Pilipinas', 'DTI'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: 'Ang BOC ang nangangasiwa sa taripa at buwis sa imports, habang ang BIR naman sa lokal na buwis.'
        },
        {
          id: 'ap9-1-q5',
          question_text: 'Kapag mataas ang inflation, ano ang ginagawa sa Contractionary Fiscal Policy?',
          options: ['Dinadagdagan ang gastos at binabawasan ang buwis', 'Binabawasan ang paggastos at itinataas ang buwis', 'Tinatanggal ang VAT', 'Pinabababa ang interest rate'],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: 'Layunin nitong pabagalin ang labis na paggasta upang mapanatiling katamtaman ang presyo.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap9-l2-pananalapi',
    subject: 'Araling Panlipunan 9',
    gradeLevel: 'Grade 9',
    description: 'Linggo 2: Patakarang Pananalapi (BSP), Expansionary vs. Contractionary, at mga instrumento (OMO, RRR, Rediscounting).',
    accent: '#0284c7',
    lesson: {
      id: 'tpl-lesson-ap9-2',
      module_id: 'template',
      quarter: 2,
      week_label: 'Linggo 2',
      title: 'Aralin 2: Patakarang Pananalapi (BSP)',
      competency_code: 'AP9MSP-IVh-17',
      key_terms: 'Patakarang Pananalapi, BSP, Money Supply, Interest Rate, Open Market Operations, Reserve Requirement Ratio, Rediscounting Rate',
      content:
        '• Ang patakarang pananalapi (monetary policy) ay ang pamamahala sa dami ng salaping umiikot (money supply) at antas ng interes (interest rate).\n• Ang Bangko Sentral ng Pilipinas (BSP) ang pangunahing ahensyang nagpapatupad nito upang mapanatili ang katatagan ng presyo (price stability) at matatag na sistemang pinansyal.\n• Expansionary Monetary Policy: pinabababa ang interest rate at reserve requirement ratio kapag mabagal ang paglago ng ekonomiya.\n• Contractionary Monetary Policy: itinataas ang interest rate at reserve requirement ratio kapag mataas ang implasyon.\n• Mga instrumento ng BSP: Open Market Operations (pagbili/pagbebenta ng government securities), Reserve Requirement Ratio, at Rediscounting Rate.',
      is_unlocked: false,
      sort_order: 12,
      slides: [
        {
          id: 'ap9-2-s1',
          template: 'concept',
          title: 'Ano ang Patakarang Pananalapi?',
          subtitle: 'Linggo 2 • Papel ng BSP',
          bullets: [
            'Pamamahala sa dami ng salaping umiikot sa ekonomiya (money supply) at sa antas ng interes (interest rate).',
            'Pinangangasiwaan ng Bangko Sentral ng Pilipinas (BSP).',
            'Layunin: katatagan ng presyo (price stability), matatag na sistemang pinansyal, at tuloy-tuloy na paglago ng ekonomiya.'
          ]
        },
        {
          id: 'ap9-2-s2',
          template: 'comparison',
          title: 'Patakarang Piskal vs. Patakarang Pananalapi',
          subtitle: 'Dalawang Haligi ng Katatagan',
          comparison_left: {
            heading: 'Patakarang Piskal',
            points: [
              'Nakatuon sa pambansang badyet at buwis',
              'Instrumento: paggastos ng gobyerno at pagbubuwis',
              'Pinatatakbo ng Ehekutibo/Kongreso (BIR, BOC, DBM)'
            ]
          },
          comparison_right: {
            heading: 'Patakarang Pananalapi',
            points: [
              'Nakatuon sa money supply at interest rate',
              'Instrumento: OMO, Reserve Requirement, Rediscounting',
              'Pinamamahalaan ng Bangko Sentral ng Pilipinas (BSP)'
            ]
          }
        },
        {
          id: 'ap9-2-s3',
          template: 'comparison',
          title: 'Expansionary vs. Contractionary Monetary Policy',
          subtitle: 'Tugon sa Takbo ng Ekonomiya',
          comparison_left: {
            heading: 'Expansionary (Mabagal ang Paglago)',
            points: [
              'Dinaragdagan ng BSP ang suplay ng salapi',
              'Pinabababa ang interest rate at reserve requirement ratio',
              'Naghihikayat sa tao at negosyante na mangutang at mamuhunan'
            ]
          },
          comparison_right: {
            heading: 'Contractionary (Mataas ang Implasyon)',
            points: [
              'Nililimitahan ng BSP ang salaping umiikot',
              'Itinataas ang interest rate at reserve requirement ratio',
              'Pinababagal ang labis na paggasta upang manatiling abot-kaya ang presyo'
            ]
          }
        },
        {
          id: 'ap9-2-s4',
          template: 'organizer',
          title: 'Concept Map: 3 Instrumento ng BSP',
          subtitle: 'Mga Kagamitan sa Monetary Policy',
          organizer_center: 'Instrumento ng BSP',
          organizer_nodes: [
            { label: 'Open Market Operations', detail: 'Pagbili at pagbebenta ng government securities upang kontrolin ang salapi.' },
            { label: 'Reserve Requirement Ratio', detail: 'Bahagi ng deposito na kailangang itabi ng mga bangko.' },
            { label: 'Rediscounting Rate', detail: 'Interes sa pautang ng BSP sa mga bangko.' },
            { label: 'Price Stability', detail: 'Pangunahing bunga kapag tama ang dami ng salaping umiikot.' }
          ]
        },
        {
          id: 'ap9-2-s5',
          template: 'steps',
          title: 'Paano Pinababagal ng Mataas na Interes ang Inflation?',
          subtitle: 'Sunod-sunod na Epekto',
          bullets: [
            'Mabilis na tumataas ang presyo ng mga bilihin (inflation).',
            'Itinataas ng BSP ang interest rate at reserve requirement ratio.',
            'Nagiging mas mahal mangutang at mas kaakit-akit mag-impok sa bangko.',
            'Bumabagal ang labis na paggasta kaya humuhupa ang pagtaas ng presyo.'
          ]
        },
        {
          id: 'ap9-2-s6',
          template: 'callout',
          title: 'Mahalagang Aral',
          subtitle: 'Buod ng Linggo 2',
          callout_text:
            'Ang maayos na ugnayan ng patakarang piskal (badyet at buwis) at patakarang pananalapi (salapi at interes ng BSP) ang pundasyon ng isang matatag na ekonomiya.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-2',
      week_label: 'Linggo 2',
      title: 'Quiz: AP 9 Linggo 2 — Patakarang Pananalapi',
      competency_code: 'AP9MSP-IVh-17',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-2-q1',
          question_text: 'Aling ahensya ang pangunahing nagpapatupad ng patakarang pananalapi sa Pilipinas?',
          options: ['Department of Trade and Industry', 'Bangko Sentral ng Pilipinas (BSP)', 'Bureau of Customs', 'Bureau of Internal Revenue'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Ang BSP ang namamahala sa money supply, interest rate, at katatagan ng presyo.'
        },
        {
          id: 'ap9-2-q2',
          question_text: 'Ano ang ginagawa ng BSP sa Reserve Requirement Ratio kapag may mataas na implasyon?',
          options: ['Pinabababa ito', 'Itinataas ito upang limitahan ang salaping umiikot', 'Tinatanggal ito', 'Ipinapasa sa BOC'],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: 'Mas malaking reserba sa bangko = mas kaunting salaping maipapautang = bumabagal ang inflation.'
        },
        {
          id: 'ap9-2-q3',
          question_text: 'Ano ang tawag sa pagbili at pagbebenta ng government securities ng BSP?',
          options: ['Open Market Operations', 'Rediscounting Rate', 'Taxation', 'Price Ceiling'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: 'Ang Open Market Operations ang isa sa pangunahing instrumento ng patakarang pananalapi.'
        },
        {
          id: 'ap9-2-q4',
          question_text: 'Aling patakaran ang naghihikayat na mangutang at mamuhunan sa pamamagitan ng pagpapababa ng interest rate?',
          options: ['Contractionary Monetary Policy', 'Expansionary Monetary Policy', 'Contractionary Fiscal Policy', 'Tariff Policy'],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: 'Isinasagawa ito kapag mabagal ang paglago ng ekonomiya upang pasiglahin ang negosyo at trabaho.'
        },
        {
          id: 'ap9-2-q5',
          question_text: 'Ano ang "Rediscounting Rate"?',
          options: ['Buwis sa online shopping', 'Interes sa pautang ng BSP sa mga bangko', 'Diskwento sa palengke', 'Halaga ng piso laban sa dolyar'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Kapag nanghiram ang komersyal na bangko sa BSP, nagbabayad sila ng rediscounting rate.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap9-l3-pagiimpok',
    subject: 'Araling Panlipunan 9',
    gradeLevel: 'Grade 9',
    description: 'Linggo 3: Pag-iimpok (Saving), Pamumuhunan (Investment), ugnayan sa bangko, at Financial Literacy.',
    accent: '#6366f1',
    lesson: {
      id: 'tpl-lesson-ap9-3',
      module_id: 'template',
      quarter: 2,
      week_label: 'Linggo 3',
      title: 'Aralin 3: Pag-iimpok, Pamumuhunan & Financial Literacy',
      competency_code: 'AP9MSP-IVc-6',
      key_terms: 'Pag-iimpok, Pamumuhunan, Financial Literacy, Interes, Implasyon, Investment Scam, Bangko',
      content:
        '• Ang pag-iimpok (saving) ay ang bahagi ng kita na hindi agad ginagastos kundi itinatabi para sa hinaharap, emergency, o pangmatagalang layunin.\n• Kapag inilagay ang ipon sa mga bangko, hindi ito natutulog—ipinatutupad itong pautang sa mga negosyante para sa bagong proyekto at trabaho.\n• Ang pamumuhunan (investment) ay paggamit ng salapi o kapital sa mga gawaing pang-ekonomiya na magdudulot ng dagdag na kita, produksyon, at trabaho.\n• Financial literacy: kaalaman at kasanayan sa badyet, pag-iwas sa labis na utang, pag-unawa sa interes at implasyon, pagkilala sa pangangailangan vs. kagustuhan, at pag-iingat laban sa investment scam.',
      is_unlocked: false,
      sort_order: 13,
      slides: [
        {
          id: 'ap9-3-s1',
          template: 'concept',
          title: 'Bakit Nagsisimula sa Pamilya ang Katatagan?',
          subtitle: 'Linggo 3 • Matalinong Pinansyal',
          bullets: [
            'Ang katatagan ng ekonomiya ng bansa ay nakasalalay sa matalinong desisyong pampinansyal ng bawat pamilya at indibidwal.',
            'Ang pag-iimpok (saving) ay bahagi ng kita na itinatabi para sa emergency at pangmatagalang layunin.',
            'Hindi ito "natutulog" sa bangko—nagsisilbi itong pondo upang umikot at lumikha ng negosyo at trabaho.'
          ]
        },
        {
          id: 'ap9-3-s2',
          template: 'steps',
          title: 'Paano Nagiging Trabaho ang Ipon Mo?',
          subtitle: 'Daloy ng Ipon at Pamumuhunan',
          bullets: [
            'Nag-iimpok ang mamamayan ng bahagi ng kita sa pormal na bangko.',
            'Pinagsasama-sama ng bangko ang mga deposito upang maging pondong pautang.',
            'Hinihiram ito ng mga negosyante upang magpalawak ng negosyo o magtayo ng bagong proyekto (pamumuhunan).',
            'Lumalaki ang produksyon, nadaragdagan ang trabaho, at sumisigla ang buong ekonomiya.'
          ]
        },
        {
          id: 'ap9-3-s3',
          template: 'comparison',
          title: 'Pag-iimpok (Saving) vs. Pamumuhunan (Investment)',
          subtitle: 'Pagkakaiba at Ugnayan',
          comparison_left: {
            heading: 'Pag-iimpok (Saving)',
            points: [
              'Bahagi ng kita na hindi agad ginagastos',
              'Nakalaan para sa emergency o malapit na layunin',
              'Karaniwang inilalagay sa savings account o bangko',
              'Mas mababa ang panganib ngunit mas mababa rin ang tubo'
            ]
          },
          comparison_right: {
            heading: 'Pamumuhunan (Investment)',
            points: [
              'Paggamit ng kapital sa gawaing pang-ekonomiya',
              'Layuning lumikha ng dagdag na kita, produksyon, at trabaho',
              'Hal: pagtatayo ng negosyo, makinarya, o lehitimong pondo',
              'May mas malaking potensyal na kita pero may kaakibat na risk'
            ]
          }
        },
        {
          id: 'ap9-3-s4',
          template: 'organizer',
          title: 'Concept Map: Haligi ng Financial Literacy',
          subtitle: 'Mahahalagang Kasanayan',
          organizer_center: 'Financial Literacy',
          organizer_nodes: [
            { label: 'Badyet', detail: 'Pagtatakda ng plano at pagkilala sa pangangailangan vs. kagustuhan.' },
            { label: 'Iwas Utang', detail: 'Pag-iwas sa labis na pangungutang na hindi kayang bayaran.' },
            { label: 'Interes & Implasyon', detail: 'Pag-unawa kung paano naaapektuhan ng presyo ang halaga ng ipon.' },
            { label: 'Iwas Scam', detail: 'Maging mapanuri laban sa pekeng investment scam na sobrang taas ng pangako.' }
          ]
        },
        {
          id: 'ap9-3-s5',
          template: 'concept',
          title: 'Red Flags ng Investment Scam',
          subtitle: 'Protektahan ang Iyong Ipon',
          bullets: [
            'Nangangako ng "guaranteed" at sobrang laking kita sa maikling panahon nang walang panganib.',
            'Nagmamadali kang magbayad agad bago ka pa makapagsuri o makapagtanong.',
            'Walang malinaw na rehistro o lisensya mula sa opisyal na ahensya.'
          ]
        },
        {
          id: 'ap9-3-s6',
          template: 'callout',
          title: 'Mahalagang Aral',
          subtitle: 'Buod ng Linggo 3',
          callout_text:
            'Ang mamamayang may mataas na financial literacy ay hindi lamang pinoprotektahan ang sariling kinabukasan kundi pinalalakas din ang sistemang pinansyal ng buong bansa.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-3',
      week_label: 'Linggo 3',
      title: 'Quiz: AP 9 Linggo 3 — Pag-iimpok at Financial Literacy',
      competency_code: 'AP9MSP-IVc-6',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-3-q1',
          question_text: 'Ano ang mangyayari sa ipon kapag inilagay ito sa mga pormal na bangko?',
          options: ['Natutulog lang ito at nawawala', 'Ipinapautang ito sa mga negosyante upang magamit sa pamumuhunan', 'Tinataasan nito ang presyo ng bigas agad', 'Binubura ito tuwing buwan'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Ginagamit ng bangko ang mga deposito bilang kapital na pautang para sa negosyo at proyekto.'
        },
        {
          id: 'ap9-3-q2',
          question_text: 'Ano ang tawag sa paggamit ng salapi o kapital upang lumikha ng karagdagang kita, produksyon, at trabaho?',
          options: ['Pagkonsumo', 'Pamumuhunan (Investment)', 'Taxation', 'Panic buying'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Ang investment ay nagpapalago ng kapital at nagdudulot ng trabaho sa ekonomiya.'
        },
        {
          id: 'ap9-3-q3',
          question_text: 'Alin sa mga sumusunod ang bahagi ng pagkakaroon ng financial literacy?',
          options: ['Pagpapadala sa investment scam', 'Paggawa ng makatotohanang badyet at pag-iwas sa labis na utang', 'Pagbili ng lahat ng kagustuhan agad', 'Hindi pag-unawa sa interes'],
          correct_index: 1,
          stat_tag: 'pagkilos',
          explanation: 'Ang matalinong pamamahala ng salapi ay sumasaklaw sa badyet, tamang utang, at pag-iingat sa scam.'
        },
        {
          id: 'ap9-3-q4',
          question_text: 'May nag-alok ng "doble agad ang pera mo sa loob ng 3 araw, zero risk!" Ano ang dapat gawin?',
          options: ['Ibigay agad ang lahat ng ipon', 'Maging mapanuri dahil palatandaan ito ng investment scam', 'Mangutang para madagdagan ang ibibigay', 'I-share agad sa buong barangay'],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: 'Ang pangakong malaking kita nang walang panganib sa maikling panahon ay klasikong senyales ng scam.'
        },
        {
          id: 'ap9-3-q5',
          question_text: 'Bakit nakatutulong sa buong bansa kapag malaki ang ipon ng mamamayan?',
          options: ['Mas lumalaki ang pondong maaaring ipuhunan ng negosyo at pamahalaan', 'Nagsasara ang mga bangko', 'Bumababa ang bilang ng trabaho', 'Nagiging ilegal ang pag-iimpok'],
          correct_index: 0,
          stat_tag: 'pakikiisa',
          explanation: 'Ang mataas na ipon ay nagpapalakas sa kapital na magagamit sa pagpapaunlad ng bansa.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap9-l4-kaunlaran',
    subject: 'Araling Panlipunan 9',
    gradeLevel: 'Grade 9',
    description: 'Linggo 4: Economic Growth (GDP/GNI) vs. Economic Development (HDI) at Ambisyon Natin 2040.',
    accent: '#8b5cf6',
    lesson: {
      id: 'tpl-lesson-ap9-4',
      module_id: 'template',
      quarter: 2,
      week_label: 'Linggo 4',
      title: 'Aralin 4: Pambansang Kaunlaran & Ambisyon Natin 2040',
      competency_code: 'AP9MSP-IVa-2',
      key_terms: 'Economic Growth, Economic Development, GDP, GNI, HDI, Ambisyon Natin 2040, Matatag, Maginhawa, Panatag, PDP',
      content:
        '• Paglago ng ekonomiya (Economic Growth): pagtaas ng pangkalahatang produksyon at kita (nasusukat ng GDP at GNI).\n• Pambansang kaunlaran (Economic Development): mas malawak — bukod sa kita, sinasaklaw ang edukasyon, life expectancy, mas mababang kahirapan, pagkakapantay-pantay, at kalikasan (nasusukat ng HDI).\n• Ambisyon Natin 2040: pangmatagalang bisyon ng Pilipinas tungo sa lipunang "Matatag, Maginhawa, at Panatag na Buhay" pagsapit ng 2040.\n• Naisasakatuparan ito sa pamamagitan ng Philippine Development Plans (PDP), pamumuhunan sa imprastraktura at human capital, at pakikiisa ng lahat.',
      is_unlocked: false,
      sort_order: 14,
      slides: [
        {
          id: 'ap9-4-s1',
          template: 'comparison',
          title: 'Paglago (Growth) vs. Kaunlaran (Development)',
          subtitle: 'Linggo 4 • Dalawang Magkaibang Konsepto',
          comparison_left: {
            heading: 'Economic Growth (Paglago)',
            points: [
              'Pagtaas ng pangkalahatang produksyon at kita ng bansa',
              'Nakatuon sa numero at dami ng produkto',
              'Panukat: Gross Domestic Product (GDP) at GNI',
              'Kailangan ngunit hindi sapat na batayan mag-isa'
            ]
          },
          comparison_right: {
            heading: 'Economic Development (Kaunlaran)',
            points: [
              'Pagbuti ng kalidad ng pamumuhay ng bawat mamamayan',
              'Saklaw ang edukasyon, kalusugan, at pagkakapantay-pantay',
              'May pagbaba ng kahirapan at pangangalaga sa kalikasan',
              'Panukat: Human Development Index (HDI)'
            ]
          }
        },
        {
          id: 'ap9-4-s2',
          template: 'concept',
          title: 'Ano ang Human Development Index (HDI)?',
          subtitle: 'Mas Malalim na Panukat',
          bullets: [
            'Hindi lamang kita ang tinitingnan upang sukatin ang tunay na antas ng kaunlaran ng bansa.',
            'Sinusuri nito ang mas maayos na edukasyon, mas mahabang buhay (life expectancy), at antas ng pamumuhay.',
            'Kasama ring binabantayan ang pagbaba ng kahirapan at pangangalaga sa kapaligiran.'
          ]
        },
        {
          id: 'ap9-4-s3',
          template: 'organizer',
          title: 'Concept Map: Ambisyon Natin 2040',
          subtitle: 'Pangmatagalang Bisyon ng Pilipinas',
          organizer_center: 'Ambisyon Natin 2040',
          organizer_nodes: [
            { label: 'Matatag', detail: 'Matibay na ugnayan ng pamilya, sapat na oras, aktibo sa pamayanan.' },
            { label: 'Maginhawa', detail: 'Malaya sa kahirapan at gutom, maayos na tahanan, sapat na kita.' },
            { label: 'Panatag', detail: 'May seguridad, sapat na ipon, protektado sa sakit at kalamidad.' },
            { label: 'PDP', detail: 'Philippine Development Plans na nagsasakatuparan ng bisyon.' }
          ]
        },
        {
          id: 'ap9-4-s4',
          template: 'concept',
          title: 'Tatlong Haligi ng Buhay na Inaasam',
          subtitle: 'Matatag • Maginhawa • Panatag',
          bullets: [
            'Matatag: magkasama at nagtutulungan ang pamilya at pamayanan.',
            'Maginhawa: madaling nakakukuha ng pangunahing serbisyo at malayo sa gutom.',
            'Panatag: may ipon at proteksyon laban sa sakit, sakuna, at kawalan ng hanapbuhay.'
          ]
        },
        {
          id: 'ap9-4-s5',
          template: 'steps',
          title: 'Paano Naisasakatuparan ang Ambisyon Natin 2040?',
          subtitle: 'Mga Hakbang Tungo sa 2040',
          bullets: [
            'Pagbuo at pagsunod sa magkakasunod na Philippine Development Plans (PDP).',
            'Pamumuhunan sa imprastraktura upang mapabilis ang transportasyon at serbisyo.',
            'Pamumuhunan sa human capital tulad ng edukasyon, kalusugan, at kasanayan.',
            'Aktibong pakikiisa ng pamahalaan, pribadong sektor, at bawat mamamayang Pilipino.'
          ]
        },
        {
          id: 'ap9-4-s6',
          template: 'callout',
          title: 'Mahalagang Aral',
          subtitle: 'Buod ng Linggo 4',
          callout_text:
            'Ang tunay na kaunlaran ay hindi lang nasusukat sa laki ng GDP kundi sa kung may Matatag, Maginhawa, at Panatag na buhay ang bawat pamilyang Pilipino.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-4',
      week_label: 'Linggo 4',
      title: 'Quiz: AP 9 Linggo 4 — Pambansang Kaunlaran',
      competency_code: 'AP9MSP-IVa-2',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-4-q1',
          question_text: 'Aling panukat ang tumitingin sa edukasyon, life expectancy, at antas ng pamumuhay bukod sa kita?',
          options: ['Human Development Index (HDI)', 'VAT', 'Reserve Requirement Ratio', 'Price Ceiling'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: 'Ginagamit ang HDI upang suriin ang tunay na kalidad ng pamumuhay o economic development.'
        },
        {
          id: 'ap9-4-q2',
          question_text: 'Ano ang tatlong salitang naglalarawan sa bisyon ng Ambisyon Natin 2040?',
          options: ['Mabilis, Malaki, Mayaman', 'Matatag, Maginhawa, at Panatag na Buhay', 'Malaya, Malakas, Makabago', 'Mura, Maganda, Maayos'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Layunin ng Ambisyon Natin 2040 ang Matatag, Maginhawa, at Panatag na buhay para sa lahat.'
        },
        {
          id: 'ap9-4-q3',
          question_text: 'Sa Ambisyon Natin 2040, ano ang ibig sabihin ng "Panatag"?',
          options: ['May seguridad, sapat na ipon, at protektado sa sakit, kalamidad, at kawalan ng trabaho', 'Laging naglalakbay', 'Walang pamahalaan', 'Puro luho ang binibili'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: 'Ang pagiging panatag ay tumutukoy sa seguridad sa sarili at sa hinaharap.'
        },
        {
          id: 'ap9-4-q4',
          question_text: 'Ano ang pagkakaiba ng Economic Growth sa Economic Development?',
          options: ['Walang pagkakaiba', 'Ang Growth ay nakatuon sa GDP/GNI; ang Development ay sa kabuuang kalidad ng buhay', 'Ang Growth ay sa kalusugan lang', 'Ang Development ay sa presyo lang'],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: 'Mas malawak ang kaunlaran dahil saklaw nito ang kapakanan ng mamamayan at kalikasan.'
        },
        {
          id: 'ap9-4-q5',
          question_text: 'Aling plano ang nagsasakatuparan ng Ambisyon Natin 2040 sa bawat termino?',
          options: ['Philippine Development Plans (PDP)', 'Open Market Operations', 'BMBE Law', 'Excise Tax'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: 'Ang magkakasunod na Philippine Development Plans ang nagsisilbing roadmap tungo sa 2040.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap9-l5-agrikultura',
    subject: 'Araling Panlipunan 9',
    gradeLevel: 'Grade 9',
    description: 'Linggo 5: Sektor ng Agrikultura — 4 na sub-sektor, mga hamon sa kanayunan, at mga patakarang sumusuporta.',
    accent: '#22c55e',
    lesson: {
      id: 'tpl-lesson-ap9-5',
      module_id: 'template',
      quarter: 2,
      week_label: 'Linggo 5',
      title: 'Aralin 5: Sektor ng Agrikultura',
      competency_code: 'AP9MSP-IVc-6',
      key_terms: 'Agrikultura, Paghahalaman, Paghahayupan, Pangingisda, Paggugubat, Repormang Agraryo, Farm-to-Market Roads, Crop Insurance',
      content:
        '• Ang sektor ng agrikultura ang pangunahing pinagmumulan ng pagkain at hilaw na materyales para sa iba pang sektor.\n• Apat na sub-sektor: Paghahalaman (crops), Paghahayupan (livestock), Pangingisda (fisheries), at Paggugubat (forestry).\n• Mga hamon: kakulangan sa teknolohiya at irigasyon, mataas na gastos sa pataba at binhi, mababang kita ng magsasaka/mangingisda, pagkasira ng kalikasan, at bagyo/tagtuyot (climate change).\n• Mga patakarang sumusuporta: repormang agraryo, modernisasyon ng sakahan, pautang at crop insurance, at farm-to-market roads.',
      is_unlocked: false,
      sort_order: 15,
      slides: [
        {
          id: 'ap9-5-s1',
          template: 'concept',
          title: 'Bakit Mahalaga ang Sektor ng Agrikultura?',
          subtitle: 'Linggo 5 • Pinagmumulan ng Buhay',
          bullets: [
            'Pangunahing pinagmumulan ng pagkain ng bansa at ng mga hilaw na materyales para sa sektor ng industriya.',
            'Nagbibigay ng hanapbuhay sa malaking bahagi ng lakas-paggawa sa kanayunan.',
            'Pinagmumulan din ng mga produktong iniluluwas (export) ng Pilipinas sa ibang bansa.'
          ]
        },
        {
          id: 'ap9-5-s2',
          template: 'organizer',
          title: 'Concept Map: 4 na Sub-sektor ng Agrikultura',
          subtitle: 'Mga Sangay ng Produksyon',
          organizer_center: 'Agrikultura',
          organizer_nodes: [
            { label: 'Paghahalaman (Crops)', detail: 'Pagtatanim ng palay, mais, gulay, niyog, at prutas.' },
            { label: 'Paghahayupan (Livestock)', detail: 'Pag-aalaga ng baboy, baka, manok, at iba pang hayop.' },
            { label: 'Pangingisda (Fisheries)', detail: 'Paghuli at pag-aalaga ng isda at yamang-dagat.' },
            { label: 'Paggugubat (Forestry)', detail: 'Wastong pangangalaga at paggamit ng yamang-gubat.' }
          ]
        },
        {
          id: 'ap9-5-s3',
          template: 'comparison',
          title: 'Mga Hamon vs. Mga Patakarang Tugon',
          subtitle: 'Suliranin at Solusyon',
          comparison_left: {
            heading: 'Mga Kinakaharap na Hamon',
            points: [
              'Kakulangan sa makabagong teknolohiya at irigasyon',
              'Mataas na gastos sa pataba, binhi, at kagamitan',
              'Mababang kita ng magsasaka at mangingisda',
              'Pagkasira ng kalikasan, bagyo, at tagtuyot (climate change)'
            ]
          },
          comparison_right: {
            heading: 'Mga Patakarang Sumusuporta',
            points: [
              'Modernisasyon ng sakahan at pagtatayo ng irigasyon',
              'Pagbibigay ng pautang at crop insurance',
              'Pagpapatupad ng repormang agraryo',
              'Pagpapabuti ng mga farm-to-market roads'
            ]
          }
        },
        {
          id: 'ap9-5-s4',
          template: 'steps',
          title: '4 na Hakbang Upang Palakasin ang Sakahan',
          subtitle: 'Mula Bukid Hanggang Palengke',
          bullets: [
            'Magbigay ng akses sa makabagong binhi, pataba, at irigasyon.',
            'Protektahan ang ani gamit ang crop insurance laban sa bagyo at tagtuyot.',
            'Magtayo ng maayos na farm-to-market roads upang bumaba ang gastos sa pagdadala ng ani.',
            'Tiyakin ang patas na presyo at suporta sa mga kooperatiba ng magsasaka.'
          ]
        },
        {
          id: 'ap9-5-s5',
          template: 'concept',
          title: 'Epekto ng Climate Change sa Agrikultura',
          subtitle: 'Kailangan ng Kahandaan',
          bullets: [
            'Ang malalakas na bagyo ay sumisira sa palayan, bangka, at mga palaisdaan.',
            'Ang matinding tagtuyot (El Niño) ay nagpapababa ng ani at nagpapataas ng presyo ng pagkain.',
            'Dahil dito, mahalaga ang pangangalaga sa kalikasan at mabilis na ayuda sa panahon ng sakuna.'
          ]
        },
        {
          id: 'ap9-5-s6',
          template: 'callout',
          title: 'Mahalagang Aral',
          subtitle: 'Buod ng Linggo 5',
          callout_text:
            'Kung malakas ang sektor ng agrikultura, mas sigurado ang suplay ng pagkain ng bansa at mas gumiginhawa ang buhay ng mga magsasaka at mangingisda.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-5',
      week_label: 'Linggo 5',
      title: 'Quiz: AP 9 Linggo 5 — Sektor ng Agrikultura',
      competency_code: 'AP9MSP-IVc-6',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-5-q1',
          question_text: 'Alin sa mga sumusunod ang HINDI sub-sektor ng agrikultura?',
          options: ['Paghahalaman', 'Pangingisda', 'Pagmamanupaktura', 'Paggugubat'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: 'Ang pagmamanupaktura ay kabilang sa sektor ng industriya.'
        },
        {
          id: 'ap9-5-q2',
          question_text: 'Bakit mahalaga ang mga farm-to-market roads para sa mga magsasaka?',
          options: ['Upang mas mabilis at mas mura nilang madala ang ani sa pamilihan', 'Upang dumami ang bagyo', 'Upang tumaas ang presyo ng pataba', 'Upang hindi na magtanim'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: 'Pinapababa ng maayos na kalsada ang pagkasira ng ani at gastos sa transportasyon.'
        },
        {
          id: 'ap9-5-q3',
          question_text: 'Anong programa ang tumutulong magbigay ng proteksyong pinansyal sa magsasaka kapag nasira ng bagyo ang ani?',
          options: ['Crop insurance', 'Open Market Operations', 'VAT', 'Tariff'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: 'Nakatutulong ang crop insurance upang makabangon muli ang magsasaka pagkatapos ng kalamidad.'
        },
        {
          id: 'ap9-5-q4',
          question_text: 'Ano ang pangunahing ambag ng agrikultura sa sektor ng industriya?',
          options: ['Hilaw na materyales', 'Mga bangko', 'Call center', 'Mga batas'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: 'Ipinoproseso ng industriya ang hilaw na materyales mula sa agrikultura tungo sa tapos na produkto.'
        },
        {
          id: 'ap9-5-q5',
          question_text: 'Alin ang isa sa mga pangunahing hamong dulot ng climate change sa agrikultura?',
          options: ['Madalas na bagyo at tagtuyot', 'Sobrang daming irigasyon', 'Mababang gastos sa binhi', 'Walang limitasyong ani'],
          correct_index: 0,
          stat_tag: 'pakikiisa',
          explanation: 'Nagdudulot ang climate change ng matinding pinsala sa mga sakahan at palaisdaan.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap9-l6-industriya',
    subject: 'Araling Panlipunan 9',
    gradeLevel: 'Grade 9',
    description: 'Linggo 6: Sektor ng Industriya — Pagmimina, Pagmamanupaktura, Konstruksiyon, Utilities, at suporta sa MSMEs.',
    accent: '#f59e0b',
    lesson: {
      id: 'tpl-lesson-ap9-6',
      module_id: 'template',
      quarter: 2,
      week_label: 'Linggo 6',
      title: 'Aralin 6: Sektor ng Industriya',
      competency_code: 'AP9MSP-IVe-10',
      key_terms: 'Industriya, Pagmimina, Pagmamanupaktura, Konstruksiyon, Utilities, MSMEs, Finished Goods',
      content:
        '• Ang sektor ng industriya ang nagpoproseso sa mga hilaw na materyales mula sa agrikultura at kalikasan upang gawing mga tapos na produkto (finished goods) na may mas mataas na halaga.\n• Apat na sub-sektor: Pagmimina (mining), Pagmamanupaktura (manufacturing), Konstruksiyon (construction), at Utilities (tubig, kuryente, at gas).\n• Nagbubukas ito ng maraming trabaho, nagpapalakas sa kita ng bansa, at nagsusulong ng inobasyon at imprastraktura.\n• Mga patakaran: paghikayat sa lokal at dayuhang mamumuhunan, pagpapababa ng gastos sa kuryente at logistika, suporta sa MSMEs, at pagpapataas ng kalidad ng gawang-Pilipino.',
      is_unlocked: false,
      sort_order: 16,
      slides: [
        {
          id: 'ap9-6-s1',
          template: 'concept',
          title: 'Papel ng Sektor ng Industriya',
          subtitle: 'Linggo 6 • Paglikha ng Mas Mataas na Halaga',
          bullets: [
            'Pinoproseso ang mga hilaw na materyales mula sa agrikultura at kalikasan upang gawing mga tapos na produkto (finished goods).',
            'Nagbubukas ng maraming trabaho at nagpapalakas sa kita ng pambansang ekonomiya.',
            'Nagsusulong ng makabagong teknolohiya, inobasyon, at matibay na imprastraktura.'
          ]
        },
        {
          id: 'ap9-6-s2',
          template: 'organizer',
          title: 'Concept Map: 4 na Sub-sektor ng Industriya',
          subtitle: 'Pangunahing Gawain',
          organizer_center: 'Sektor ng Industriya',
          organizer_nodes: [
            { label: 'Pagmimina', detail: 'Pagkuha at pagproseso ng mga mineral mula sa kalikasan.' },
            { label: 'Pagmamanupaktura', detail: 'Paggawa ng mga tapos na produkto sa pabrika.' },
            { label: 'Konstruksiyon', detail: 'Pagtatayo ng kalsada, tulay, bahay, at gusali.' },
            { label: 'Utilities', detail: 'Pagsuplay ng tubig, kuryente, at gas para sa publiko.' }
          ]
        },
        {
          id: 'ap9-6-s3',
          template: 'comparison',
          title: 'Agrikultura vs. Industriya',
          subtitle: 'Magkatuwang na Sektor',
          comparison_left: {
            heading: 'Sektor ng Agrikultura',
            points: [
              'Pinagmumulan ng pagkain at hilaw na materyales',
              'Hal: niyog, tubo, kahoy, palay',
              'Nakasalalay sa lupa, dagat, at klima'
            ]
          },
          comparison_right: {
            heading: 'Sektor ng Industriya',
            points: [
              'Pinoproseso ito tungo sa finished goods',
              'Hal: langis ng niyog, asukal, muwebles, de-lata',
              'Mas mataas ang dagdag na halaga (value-added)'
            ]
          }
        },
        {
          id: 'ap9-6-s4',
          template: 'steps',
          title: '4 na Hakbang Upang Mapalakas ang Industriya',
          subtitle: 'Mga Patakarang Pang-ekonomiya',
          bullets: [
            'Hikayatin ang lokal at dayuhang mamumuhunan na magtayo ng pabrika at negosyo.',
            'Pababain ang gastos sa kuryente at logistika upang bumaba ang presyo ng produksyon.',
            'Suportahan ang mga Micro, Small, and Medium Enterprises (MSMEs).',
            'Pataasin ang kalidad ng produktong gawang-Pilipino para sa pandaigdigang pamilihan.'
          ]
        },
        {
          id: 'ap9-6-s5',
          template: 'concept',
          title: 'Bakit Mahalaga ang mga MSMEs?',
          subtitle: 'Maliliit ngunit Malakas',
          bullets: [
            'Bumubuo ang MSMEs ng malaking bahagi ng mga negosyo at trabaho sa iba’t ibang bayan.',
            'Kapag tinulungan sila sa pautang, pagsasanay, at merkado, mabilis umunlad ang lokal na komunidad.',
            'Nagbibigay din sila ng oportunidad sa mga bagong entrepreneur na Pilipino.'
          ]
        },
        {
          id: 'ap9-6-s6',
          template: 'callout',
          title: 'Mahalagang Aral',
          subtitle: 'Buod ng Linggo 6',
          callout_text:
            'Kapag pinoproseso natin sa sariling bansa ang ating mga hilaw na materyales, mas malaki ang kita, mas marami ang trabaho, at mas matibay ang ekonomiya.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-6',
      week_label: 'Linggo 6',
      title: 'Quiz: AP 9 Linggo 6 — Sektor ng Industriya',
      competency_code: 'AP9MSP-IVe-10',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-6-q1',
          question_text: 'Anong sub-sektor ng industriya ang tumutukoy sa suplay ng tubig, kuryente, at gas?',
          options: ['Pagmimina', 'Konstruksiyon', 'Utilities', 'Paghahalaman'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: 'Ang utilities ay nagkakaloob ng mahahalagang serbisyo tulad ng kuryente, tubig, at gas.'
        },
        {
          id: 'ap9-6-q2',
          question_text: 'Ano ang pangunahing ginagawa ng sektor ng pagmamanupaktura?',
          options: ['Nagtatanim ng palay', 'Pinoproseso ang hilaw na materyales upang gawing tapos na produkto', 'Naniningil ng taripa', 'Nagpapautang ng pera'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Dinadagdagan ng manufacturing ang halaga ng hilaw na materyales sa pamamagitan ng pagproseso.'
        },
        {
          id: 'ap9-6-q3',
          question_text: 'Ano ang ibig sabihin ng MSMEs?',
          options: ['Micro, Small, and Medium Enterprises', 'Modern Science and Math Education', 'Monetary System of Market Economy', 'Mining Service Management Entities'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: 'Mahalaga ang MSMEs dahil malaking bahagi ng trabaho ay nililikha ng maliliit at katamtamang negosyo.'
        },
        {
          id: 'ap9-6-q4',
          question_text: 'Bakit kailangang pababain ang gastos sa kuryente at logistika?',
          options: ['Upang maging mas mapagkumpitensya ang produktong Pilipino', 'Upang magsara ang mga pabrika', 'Upang dumami ang hoarding', 'Upang mabawasan ang export'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: 'Ang mas mababang gastos sa produksyon ay tumutulong sa mga lokal na negosyo na makipagsabayan.'
        },
        {
          id: 'ap9-6-q5',
          question_text: 'Ang pagtatayo ng tulay, paaralan, at bagong kalsada ay kabilang sa sub-sektor na:',
          options: ['Pagmimina', 'Konstruksiyon', 'Paggugubat', 'Pananalapi'],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: 'Ang konstruksiyon ay responsable sa paggawa ng mga gusali at imprastraktura.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap9-l7-paglilingkod',
    subject: 'Araling Panlipunan 9',
    gradeLevel: 'Grade 9',
    description: 'Linggo 7: Sektor ng Paglilingkod (Service Sector) — pinakamalaking ambag sa GDP, IT-BPM, TESDA, at Labor Code.',
    accent: '#ec4899',
    lesson: {
      id: 'tpl-lesson-ap9-7',
      module_id: 'template',
      quarter: 2,
      week_label: 'Linggo 7',
      title: 'Aralin 7: Sektor ng Paglilingkod (Service Sector)',
      competency_code: 'AP9MSP-IVf-13',
      key_terms: 'Sektor ng Paglilingkod, Kalakalan, Pananalapi, Real Estate, Turismo, IT-BPM, Labor Code, TESDA',
      content:
        '• Ang sektor ng paglilingkod ay nagkakaloob ng iba’t ibang serbisyo sa halip na mga pisikal na produkto.\n• Kabilang dito: transportasyon, komunikasyon, at imbakan; kalakalan (wholesale & retail); pananalapi (bangko & insurance); paupahang bahay at real estate; serbisyo ng pamahalaan; at pribadong paglilingkod (edukasyon, kalusugan, turismo, at IT-BPM).\n• Ito ang may pinakamalaking ambag sa GDP at sa paglikha ng trabaho sa Pilipinas.\n• Mga patakaran: batas sa proteksyon ng manggagawa, Labor Code, pagsasanay sa TESDA, digital infrastructure, at insentibo para sa turismo at IT-BPM.',
      is_unlocked: false,
      sort_order: 17,
      slides: [
        {
          id: 'ap9-7-s1',
          template: 'concept',
          title: 'Ano ang Sektor ng Paglilingkod?',
          subtitle: 'Linggo 7 • Pinakamalaking Ambag sa GDP',
          bullets: [
            'Nagkakaloob ng serbisyo sa halip na mga pisikal na produkto.',
            'Sa kasalukuyan, ito ang may pinakamalaking ambag sa GDP at paglikha ng trabaho sa Pilipinas.',
            'Ito ang nag-uugnay sa mga prodyuser at konsyumer at nagpapabilis sa takbo ng komersiyo.'
          ]
        },
        {
          id: 'ap9-7-s2',
          template: 'organizer',
          title: 'Concept Map: Mga Bahagi ng Service Sector',
          subtitle: 'Malawak na Saklaw',
          organizer_center: 'Paglilingkod',
          organizer_nodes: [
            { label: 'Transport & Komunikasyon', detail: 'Paghatid ng tao, kalakal, imbakan, at internet.' },
            { label: 'Kalakalan & Pananalapi', detail: 'Wholesale/retail trade, bangko, insurance, real estate.' },
            { label: 'Pampubliko & Pribado', detail: 'Pamahalaan, edukasyon, kalusugan, at ospital.' },
            { label: 'Turismo & IT-BPM', detail: 'Travel, hospitality, at Business Process Management.' }
          ]
        },
        {
          id: 'ap9-7-s3',
          template: 'comparison',
          title: 'Industriya vs. Sektor ng Paglilingkod',
          subtitle: 'Produkto vs. Serbisyo',
          comparison_left: {
            heading: 'Sektor ng Industriya',
            points: [
              'Gumagawa ng pisikal at nahahawakang produkto',
              'Hal: sapatos, bahay, kuryente, de-latang pagkain',
              'Nakatuon sa pabrika, makina, at raw materials'
            ]
          },
          comparison_right: {
            heading: 'Sektor ng Paglilingkod',
            points: [
              'Nagbibigay ng kasanayan, oras, at serbisyo',
              'Hal: pagtuturo, pag-aalaga ng pasyente, pagmamaneho, IT-BPM',
              'Nakatuon sa human capital at digital connectivity'
            ]
          }
        },
        {
          id: 'ap9-7-s4',
          template: 'steps',
          title: '4 na Patakaran na Sumusuporta sa Manggagawa',
          subtitle: 'Proteksyon at Kahusayan',
          bullets: [
            'Ipatupad ang mga batas sa proteksyon ng manggagawa at ang Labor Code.',
            'Magbigay ng patuloy na pagsasanay at sertipikasyon sa pamamagitan ng TESDA.',
            'Paunlarin ang digital infrastructure upang mapabilis ang internet at serbisyong online.',
            'Magkaloob ng insentibo para sa paglago ng turismo at industriya ng IT-BPM.'
          ]
        },
        {
          id: 'ap9-7-s5',
          template: 'concept',
          title: 'IT-BPM at Turismo Bilang Lakas ng Pilipinas',
          subtitle: 'Oportunidad para sa Kabataan',
          bullets: [
            'Malakas ang Pilipinas sa IT-BPM dahil sa husay ng mga Pilipino sa komunikasyon, teknolohiya, at serbisyo.',
            'Ang turismo ay nagdudulot ng trabaho sa hotel, restawran, transportasyon, at lokal na gabay.',
            'Mahalaga ang edukasyon at patuloy na pag-aaral ng kasanayan upang makasabay sa pagbabago.'
          ]
        },
        {
          id: 'ap9-7-s6',
          template: 'callout',
          title: 'Mahalagang Aral',
          subtitle: 'Buod ng Linggo 7',
          callout_text:
            'Ang mga guro, nars, drayber, tindera, at IT-BPM worker ang nagpapatakbo ng araw-araw na buhay—sila ang puso ng sektor ng paglilingkod.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-7',
      week_label: 'Linggo 7',
      title: 'Quiz: AP 9 Linggo 7 — Sektor ng Paglilingkod',
      competency_code: 'AP9MSP-IVf-13',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-7-q1',
          question_text: 'Aling sektor ang may pinakamalaking ambag sa GDP at paglikha ng trabaho sa Pilipinas sa kasalukuyan?',
          options: ['Agrikultura', 'Industriya', 'Sektor ng Paglilingkod', 'Impormal na sektor lamang'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: 'Ang sektor ng paglilingkod (kasama ang kalakalan, pananalapi, at IT-BPM) ang pinakamalaki sa GDP ng bansa.'
        },
        {
          id: 'ap9-7-q2',
          question_text: 'Aling ahensya ang nagbibigay ng teknikal-bokasyonal na pagsasanay sa mga manggagawa?',
          options: ['TESDA', 'BOC', 'BSP', 'PAGASA'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: 'Pinapaunlad ng TESDA ang kasanayan ng mga manggagawa upang maging handa sa trabaho.'
        },
        {
          id: 'ap9-7-q3',
          question_text: 'Alin sa mga sumusunod ang kabilang sa sektor ng paglilingkod?',
          options: ['Pagmimina ng ginto', 'Pag-aalaga ng baboy', 'Serbisyong IT-BPM at pagbabangko', 'Pagtatanim ng palay'],
          correct_index: 2,
          stat_tag: 'pagsusuri',
          explanation: 'Nagkakaloob ng serbisyo ang IT-BPM at pananalapi, hindi pisikal na produkto.'
        },
        {
          id: 'ap9-7-q4',
          question_text: 'Anong batas ang pangunahing nangangalaga sa karapatan at kapakanan ng mga manggagawa?',
          options: ['Labor Code', 'Consumer Act', 'Price Freeze', 'Open Market Law'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: 'Ang Labor Code ang nagtatakda ng makatarungang pamantayan at proteksyon sa paggawa.'
        },
        {
          id: 'ap9-7-q5',
          question_text: 'Bakit mahalaga ang digital infrastructure sa sektor ng paglilingkod?',
          options: ['Pinapabilis nito ang komunikasyon, komersiyo, at industriya ng IT-BPM', 'Pinapahinto nito ang turismo', 'Pinapababa nito ang kalidad ng serbisyo', 'Pinapalitan nito ang lahat ng batas'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: 'Kailangan ng mabilis at maaasahang koneksyon upang sumigla ang makabagong serbisyo.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap9-l8-impormal',
    subject: 'Araling Panlipunan 9',
    gradeLevel: 'Grade 9',
    description: 'Linggo 8: Impormal na Sektor (Underground Economy) — katangian, dahilan ng pagpasok, tulong, at mga limitasyon.',
    accent: '#f43f5e',
    lesson: {
      id: 'tpl-lesson-ap9-8',
      module_id: 'template',
      quarter: 2,
      week_label: 'Linggo 8',
      title: 'Aralin 8: Impormal na Sektor (Underground Economy)',
      competency_code: 'AP9MSP-IVg-15',
      key_terms: 'Impormal na Sektor, Underground Economy, Di-Rehistrado, Street Vendor, Habal-habal, Social Protection',
      content:
        '• Ang impormal na sektor (underground economy) ay mga gawaing pang-ekonomiya na hindi nakarehistro sa pamahalaan, hindi nagbabayad ng buwis, at hindi kabilang sa opisyal na GDP.\n• Halimbawa: street vendor, maliliit na tindahang walang permit, driver ng habal-habal o di-rehistradong transportasyon.\n• Dahilan ng pagpasok: kakulangan ng pormal na trabaho, mababang edukasyon/kasanayan, mataas na gastos sa pagpaparehistro, at pangangailangang kumita agad.\n• Pakinabang: mabilis na nakababawas sa gutom at kawalan ng hanapbuhay.\n• Limitasyon: walang SSS/PhilHealth o seguridad sa trabaho, bawas na buwis para sa pamahalaan, at panganib sa kaligtasan/kalidad.',
      is_unlocked: false,
      sort_order: 18,
      slides: [
        {
          id: 'ap9-8-s1',
          template: 'concept',
          title: 'Ano ang Impormal na Sektor?',
          subtitle: 'Linggo 8 • Underground Economy',
          bullets: [
            'Mga gawaing pang-ekonomiya na hindi nakarehistro sa pamahalaan.',
            'Hindi nagbabayad ng buwis at hindi kabilang sa opisyal na tala ng pambansang kita (GDP).',
            'Halimbawa: mga street vendor, maliliit na tindahang walang permit, at di-rehistradong transportasyon (habal-habal).'
          ]
        },
        {
          id: 'ap9-8-s2',
          template: 'organizer',
          title: 'Concept Map: Bakit Pumapasok ang Tao Dito?',
          subtitle: 'Pangunahing Dahilan',
          organizer_center: 'Impormal na Sektor',
          organizer_nodes: [
            { label: 'Kulang na Trabaho', detail: 'Kakulangan ng pormal na hanapbuhay sa merkado.' },
            { label: 'Kasanayan/Edukasyon', detail: 'Mababang antas ng pormal na edukasyon o training.' },
            { label: 'Gastos sa Rehistro', detail: 'Mataas o kumplikadong proseso ng pagpaparehistro.' },
            { label: 'Agarang Kita', detail: 'Pangangailangang kumita agad para sa pang-araw-araw na pagkain.' }
          ]
        },
        {
          id: 'ap9-8-s3',
          template: 'comparison',
          title: 'Tulong vs. Limitasyon ng Impormal na Sektor',
          subtitle: 'Dalawang Mukha Nito',
          comparison_left: {
            heading: 'Naitutulong Nito',
            points: [
              'Agarang nakababawas sa gutom ng maraming pamilya',
              'Nagbibigay ng kabuhayan kapag kulang ang pormal na trabaho',
              'Mabilis simulan nang may maliit na puhunan'
            ]
          },
          comparison_right: {
            heading: 'Mga Limitasyon at Panganib',
            points: [
              'Walang benepisyo o seguridad sa trabaho (SSS, PhilHealth)',
              'Nawawalan ng potensyal na kita sa buwis ang pamahalaan',
              'May panganib sa kaligtasan o kalidad ng ilang produkto/serbisyo'
            ]
          }
        },
        {
          id: 'ap9-8-s4',
          template: 'comparison',
          title: 'Pormal vs. Impormal na Sektor',
          subtitle: 'Pagkakaiba sa Katayuan',
          comparison_left: {
            heading: 'Pormal na Sektor',
            points: [
              'Nakarehistro sa DTI, SEC, BIR, o LGU',
              'Kabilang sa opisyal na GDP ng bansa',
              'May kontrata at benepisyo (SSS, PhilHealth, Pag-IBIG)'
            ]
          },
          comparison_right: {
            heading: 'Impormal na Sektor',
            points: [
              'Walang opisyal na permit o rehistro',
              'Hindi naitatala sa opisyal na GDP',
              'Walang pormal na proteksyon kung magkasakit o maaksidente'
            ]
          }
        },
        {
          id: 'ap9-8-s5',
          template: 'steps',
          title: 'Epekto sa Buong Ekonomiya',
          subtitle: 'Suriin ang Kadena',
          bullets: [
            'Maraming pamilya ang umaasa sa impormal na kita upang mabuhay.',
            'Dahil walang rehistro, walang pormal na benepisyo kung magkasakit ang manggagawa.',
            'Nabawasan din ang nakokolektang buwis para sa ospital, paaralan, at kalsada.',
            'Kailangan ng mga programang tutulong sa kanila nang makatao at unti-unti.'
          ]
        },
        {
          id: 'ap9-8-s6',
          template: 'callout',
          title: 'Mahalagang Aral',
          subtitle: 'Buod ng Linggo 8',
          callout_text:
            'Karamihan sa nasa impormal na sektor ay masisipag na Pilipinong nais lang kumita nang marangal—kaya mahalagang maunawaan sila at hindi basta husgahan.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-8',
      week_label: 'Linggo 8',
      title: 'Quiz: AP 9 Linggo 8 — Impormal na Sektor',
      competency_code: 'AP9MSP-IVg-15',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-8-q1',
          question_text: 'Ano ang pangunahing katangian ng impormal na sektor (underground economy)?',
          options: ['Laging nakarehistro sa BIR', 'Hindi nakarehistro, hindi nagbabayad ng buwis, at wala sa opisyal na GDP', 'Pinatatakbo lang ng mga bangko', 'Lahat ay may SSS at PhilHealth'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Ang mga gawain dito ay nasa labas ng opisyal na talaan at regulasyon ng pamahalaan.'
        },
        {
          id: 'ap9-8-q2',
          question_text: 'Alin sa mga sumusunod ang halimbawa ng impormal na sektor?',
          options: ['Malaking bangko', 'Habal-habal driver o tindahang walang permit', 'Kagawaran ng Edukasyon', 'Rehistradong pabrika'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Ang mga di-rehistradong hanapbuhay at street vending ay kabilang sa impormal na sektor.'
        },
        {
          id: 'ap9-8-q3',
          question_text: 'Alin ang isa sa mga pangunahing dahilan ng pagpasok ng Pilipino sa impormal na sektor?',
          options: ['Kakulangan ng pormal na trabaho at pangangailangang kumita agad', 'Sobrang daming bakanteng mataas na sahod', 'Libreng pagpaparehistro sa lahat ng mall', 'Bawal magtrabaho sa opisina'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: 'Marami ang pumapasok dito upang mabilis na matugunan ang pang-araw-araw na pagkain ng pamilya.'
        },
        {
          id: 'ap9-8-q4',
          question_text: 'Ano ang malaking panganib para sa mga manggagawa sa impormal na sektor?',
          options: ['Walang pormal na benepisyo tulad ng SSS at PhilHealth', 'Sobrang taas ng buwis na binabayaran', 'Sapilitang promosyon', 'Sobra-sobrang insurance'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: 'Wala silang pormal na social protection kung magkasakit, maaksidente, o mawalan ng kita.'
        },
        {
          id: 'ap9-8-q5',
          question_text: 'Ano ang epekto ng malaking impormal na sektor sa kita ng pamahalaan?',
          options: ['Nawawalan ng potensyal na kita sa buwis', 'Dumodoble ang pondo ng gobyerno', 'Wala itong epekto', 'Bumababa ang utang ng bansa'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: 'Dahil hindi nakarehistro, hindi nasisingil ang buwis na magagamit sana sa serbisyong publiko.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap9-l9-suporta-impormal',
    subject: 'Araling Panlipunan 9',
    gradeLevel: 'Grade 9',
    description: 'Linggo 9: Mga Patakaran at Programa upang matulungan ang impormal na sektor (BMBE Law, microfinance, training, social protection).',
    accent: '#f97316',
    lesson: {
      id: 'tpl-lesson-ap9-9',
      module_id: 'template',
      quarter: 2,
      week_label: 'Linggo 9',
      title: 'Aralin 9: Mga Programa para sa Impormal na Sektor',
      competency_code: 'AP9MSP-IVh-16',
      key_terms: 'BMBE Law, Microfinance, Livelihood Program, Social Protection, Pagsasapormal, SSS, PhilHealth',
      content:
        '• Layunin ng pamahalaan HINDI ang sugpuin ang impormal na sektor kundi tulungan silang unti-unting pumasok sa pormal na ekonomiya.\n• Barangay Micro Business Enterprises (BMBE) Law: pinadadali ang proseso ng pagpaparehistro at nagbibigay ng insentibo sa napakaliit na negosyo.\n• Microfinance at Livelihood Programs: pautang na may maliit na puhunan at suporta sa pangkabuhayan.\n• Libreng pagsasanay pangkabuhayan upang tumaas ang kasanayan at kita.\n• Pagpapalawak ng saklaw ng social protection (tulad ng SSS at PhilHealth) para sa mga manggagawang impormal.',
      is_unlocked: false,
      sort_order: 19,
      slides: [
        {
          id: 'ap9-9-s1',
          template: 'concept',
          title: 'Sugpuin o Tulungan?',
          subtitle: 'Linggo 9 • Direksyon ng Pamahalaan',
          bullets: [
            'Hindi layunin ng pamahalaan na basta sugpuin o alisan ng kabuhayan ang mga nasa impormal na sektor.',
            'Ang tamang tugon ay tulungan silang unti-unting pumasok sa pormal na ekonomiya.',
            'Kapag naging pormal sila, ligtas ang mamimili, protektado ang manggagawa, at mas malakas ang ekonomiya.'
          ]
        },
        {
          id: 'ap9-9-s2',
          template: 'organizer',
          title: 'Concept Map: 4 na Programang Sumusuporta',
          subtitle: 'Tulay Tungo sa Pormal na Ekonomiya',
          organizer_center: 'Suporta sa Impormal',
          organizer_nodes: [
            { label: 'BMBE Law', detail: 'Barangay Micro Business Enterprises — mas madaling rehistro at insentibo.' },
            { label: 'Microfinance', detail: 'Pautang at livelihood programs para sa maliit na puhunan.' },
            { label: 'Libreng Pagsasanay', detail: 'Training pangkabuhayan upang mapataas ang kasanayan.' },
            { label: 'Social Protection', detail: 'Pagpapalawak ng SSS at PhilHealth sa manggagawang impormal.' }
          ]
        },
        {
          id: 'ap9-9-s3',
          template: 'comparison',
          title: 'Parusahan vs. Isapormal (Formalize)',
          subtitle: 'Paghahambing ng Patakaran',
          comparison_left: {
            heading: 'Kung Basta Susugpuin Lang',
            points: [
              'Mawawalan ng agarang pagkain at kita ang maraming pamilya',
              'Lalala ang kahirapan at kawalan ng hanapbuhay',
              'Hindi nalulutas ang ugat ng problema'
            ]
          },
          comparison_right: {
            heading: 'Kung Tutulungang Pumasok sa Pormal',
            points: [
              'Mas ligtas at maayos ang kalidad ng produkto',
              'May access ang manggagawa sa SSS, PhilHealth, at pautang',
              'Lumalago ang maliliit na negosyo tungo sa MSMEs'
            ]
          }
        },
        {
          id: 'ap9-9-s4',
          template: 'steps',
          title: '4 na Hakbang Tungo sa Pagsasapormal',
          subtitle: 'Mula Street Vendor Tungo sa Rehistradong Negosyo',
          bullets: [
            'Dumalo sa libreng pagsasanay pangkabuhayan at financial literacy.',
            'Magparehistro gamit ang mas pinadaling proseso ng BMBE Law sa barangay/LGU.',
            'Gumamit ng lehitimong microfinance upang palakihin ang puhunan at kagamitan.',
            'Magpatala sa SSS at PhilHealth para sa seguridad ng sarili at pamilya.'
          ]
        },
        {
          id: 'ap9-9-s5',
          template: 'concept',
          title: 'Kahalagahan ng BMBE Law',
          subtitle: 'Barangay Micro Business Enterprises',
          bullets: [
            'Sadyang nilikha upang bawasan ang pabigat ng kumplikadong papeles sa napakaliit na negosyo.',
            'Hinihikayat nito ang maliliit na negosyante na maging legal at rehistrado.',
            'Nagbubukas ng pinto sa suporta, pautang, at mas malawak na pamilihan.'
          ]
        },
        {
          id: 'ap9-9-s6',
          template: 'callout',
          title: 'Mahalagang Aral',
          subtitle: 'Buod ng Linggo 9',
          callout_text:
            'Kapag binigyan ng training, puhunan, madaling rehistro, at social protection ang impormal na sektor, umaangat hindi lang sila kundi ang buong bansa.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-9',
      week_label: 'Linggo 9',
      title: 'Quiz: AP 9 Linggo 9 — Programa para sa Impormal na Sektor',
      competency_code: 'AP9MSP-IVh-16',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-9-q1',
          question_text: 'Ano ang pangunahing layunin ng pamahalaan para sa impormal na sektor?',
          options: ['Basta sugpuin at ipagbawal lahat', 'Tulungan silang unti-unting pumasok sa pormal na ekonomiya', 'Hayaan lang nang walang programa', 'Taasan nang doble ang multa'],
          correct_index: 1,
          stat_tag: 'pakikiisa',
          explanation: 'Mas makatao at epektibo ang pagtulong upang sila ay maging rehistrado at protektado.'
        },
        {
          id: 'ap9-9-q2',
          question_text: 'Ano ang kahulugan ng BMBE Law?',
          options: ['Barangay Micro Business Enterprises Law', 'Bangko Monetary Budget Act', 'Basic Market Benefit Engine', 'Bureau of Maritime Business'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: 'Pinadadali ng BMBE Law ang pagpaparehistro at pagbibigay ng suporta sa napakaliit na negosyo.'
        },
        {
          id: 'ap9-9-q3',
          question_text: 'Aling programa ang nagbibigay ng pautang para sa maliit na puhunan at pangkabuhayan?',
          options: ['Microfinance at livelihood programs', 'Open Market Operations', 'Price Freeze', 'Quota'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: 'Nakatutulong ang microfinance sa maliliit na negosyante na mapalago ang kanilang kabuhayan.'
        },
        {
          id: 'ap9-9-q4',
          question_text: 'Bakit mahalaga ang pagpapalawak ng social protection tulad ng SSS at PhilHealth?',
          options: ['Upang may seguridad ang manggagawa kung magkasakit o tumanda', 'Upang bawasan ang ipon ng bangko', 'Upang ipagbawal ang negosyo', 'Upang tumaas ang inflation'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: 'Ang social protection ay nagbibigay ng proteksyon sa pamilya sa oras ng pangangailangan.'
        },
        {
          id: 'ap9-9-q5',
          question_text: 'Paano nakatutulong ang libreng pagsasanay pangkabuhayan?',
          options: ['Pinapataas nito ang kasanayan at kakayahang kumita ng mas maayos', 'Pinapahirapan nito ang mamimili', 'Pinapababa nito ang kalidad ng produkto', 'Tinatanggal nito ang MSMEs'],
          correct_index: 0,
          stat_tag: 'pagkilos',
          explanation: 'Ang dagdag na kasanayan ay nagbubukas ng mas magandang oportunidad sa trabaho at negosyo.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap9-l10-panlabas',
    subject: 'Araling Panlipunan 9',
    gradeLevel: 'Grade 9',
    description: 'Linggo 10: Kalakalang Panlabas (Export vs. Import), WTO, ASEAN, APEC, taripa at kota, at sintesis ng yunit.',
    accent: '#14b8a6',
    lesson: {
      id: 'tpl-lesson-ap9-10',
      module_id: 'template',
      quarter: 2,
      week_label: 'Linggo 10',
      title: 'Aralin 10: Ugnayan at Patakarang Panlabas',
      competency_code: 'AP9MSP-IVi-19',
      key_terms: 'Kalakalang Panlabas, Export, Import, Taripa, Kota (Quota), WTO, ASEAN, APEC',
      content:
        '• Walang bansa ang kayang tumayo nang mag-isa dahil sa hindi pantay na distribusyon ng likas na yaman, kapital, at teknolohiya.\n• Kalakalang panlabas: Export (pagluluwas ng produktong labis o mahusay nating nagagawa) at Import (pag-aangkat ng produktong kulang o wala sa bansa).\n• Mga pandaigdigan at rehiyonal na samahan: World Trade Organization (WTO), Association of Southeast Asian Nations (ASEAN), at Asia-Pacific Economic Cooperation (APEC).\n• Layunin ng kasunduang pangkalakalan: bawasan ang hadlang tulad ng mataas na taripa at kota (quota) upang lumawak ang pamilihan, pumasok ang dayuhang pamumuhunan, at makalipat ang teknolohiya.\n• Balanse: kailangan ding protektahan ang lokal na magsasaka at industriya laban sa sobrang kompetisyon ng murang produktong inaangkat.',
      is_unlocked: false,
      sort_order: 20,
      slides: [
        {
          id: 'ap9-10-s1',
          template: 'concept',
          title: 'Bakit Kailangan ng Kalakalang Panlabas?',
          subtitle: 'Linggo 10 • Walang Bansang Nag-iisa',
          bullets: [
            'Hindi pantay ang distribusyon ng likas na yaman, kapital, at teknolohiya sa iba’t ibang bansa.',
            'Nakikipagkalakalan ang Pilipinas upang makuha ang kulang at maibenta ang produktong mahusay nating nagagawa.',
            'Pinamamahalaan ito ng mga patakarang panlabas at kasunduang pangkalakalan.'
          ]
        },
        {
          id: 'ap9-10-s2',
          template: 'comparison',
          title: 'Export vs. Import',
          subtitle: 'Dalawang Daloy ng Kalakalan',
          comparison_left: {
            heading: 'Export (Pagluluwas)',
            points: [
              'Pagbebenta sa ibang bansa ng mga produktong Pilipino',
              'Mga produktong labis o mahusay nating nagagawa',
              'Nagdadala ng kita at mas malawak na pamilihan'
            ]
          },
          comparison_right: {
            heading: 'Import (Pag-aangkat)',
            points: [
              'Pagbili ng mga produkto mula sa ibang bansa',
              'Mga produktong kulang o wala sa ating bansa',
              'Nagdadala ng teknolohiya, kapital, at mas maraming pagpipilian'
            ]
          }
        },
        {
          id: 'ap9-10-s3',
          template: 'organizer',
          title: 'Concept Map: Mga Samahang Pangkalakalan',
          subtitle: 'Pakikiisa ng Pilipinas',
          organizer_center: 'Ugnayang Panlabas',
          organizer_nodes: [
            { label: 'WTO', detail: 'World Trade Organization — pandaigdigang tuntunin sa kalakalan.' },
            { label: 'ASEAN', detail: 'Association of Southeast Asian Nations — rehiyonal na kooperasyon.' },
            { label: 'APEC', detail: 'Asia-Pacific Economic Cooperation — malayang kalakalan sa Asia-Pacific.' },
            { label: 'Taripa & Kota', detail: 'Mga hadlang (buwis at limitasyon sa dami) na pinabababa sa kasunduan.' }
          ]
        },
        {
          id: 'ap9-10-s4',
          template: 'comparison',
          title: 'Bukas na Kalakalan vs. Proteksyon sa Lokal',
          subtitle: 'Kailangan ng Balanse',
          comparison_left: {
            heading: 'Benepisyo ng Bukas na Kalakalan',
            points: [
              'Mas malawak na pamilihan para sa produktong Pilipino',
              'Pagpasok ng dayuhang pamumuhunan (investments)',
              'Paglipat ng makabagong teknolohiya'
            ]
          },
          comparison_right: {
            heading: 'Kailangan ng Proteksyon',
            points: [
              'Pinoprotektahan ang lokal na magsasaka at industriya',
              'Hinaharap ang labis na kompetisyon ng murang imports',
              'Pinananatili ang kabuhayan sa loob ng bansa'
            ]
          }
        },
        {
          id: 'ap9-10-s5',
          template: 'steps',
          title: 'Sintesis: 4 na Haligi ng Maunlad na Bansa',
          subtitle: 'Pagbabalik-tanaw sa Yunit',
          bullets: [
            'Matalinong patakarang piskal (buwis at badyet) at patakarang pananalapi (BSP).',
            'Matatag na pag-iimpok, pamumuhunan, at mataas na financial literacy ng bawat pamilya.',
            'Malakas na agrikultura, industriya, paglilingkod, at suporta sa impormal na sektor.',
            'Patas na kalakalang panlabas na nagbabalanse sa oportunidad at proteksyon ng lokal na sektor.'
          ]
        },
        {
          id: 'ap9-10-s6',
          template: 'callout',
          title: 'Buod ng Buong Yunit',
          subtitle: 'Ambisyon Natin 2040',
          callout_text:
            'Kapag nagtutulungan ang pamahalaan, mamamayan, at lahat ng sektor ng ekonomiya, makakamit ng Pilipinas ang isang tunay na Matatag, Maginhawa, at Panatag na kinabukasan.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-10',
      week_label: 'Linggo 10',
      title: 'Quiz: AP 9 Linggo 10 — Kalakalang Panlabas',
      competency_code: 'AP9MSP-IVi-19',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-10-q1',
          question_text: 'Bakit nakikipagkalakalan ang Pilipinas sa ibang bansa?',
          options: ['Dahil hindi pantay ang distribusyon ng likas na yaman, kapital, at teknolohiya', 'Dahil bawal gumawa ng lokal na produkto', 'Dahil walang agrikultura sa bansa', 'Upang isara ang lahat ng pamilihan'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: 'Walang bansa ang kayang magbigay nang mag-isa ng lahat ng pangangailangan nito.'
        },
        {
          id: 'ap9-10-q2',
          question_text: 'Ano ang tawag sa pagluluwas ng mga produktong Pilipino patungo sa ibang bansa?',
          options: ['Import', 'Export', 'Taripa', 'Kota'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: 'Ang export ay pagbebenta ng lokal na produkto sa pandaigdigang pamilihan.'
        },
        {
          id: 'ap9-10-q3',
          question_text: 'Alin sa mga sumusunod ang HINDI samahang pangkalakalan na nabanggit sa aralin?',
          options: ['WTO', 'ASEAN', 'APEC', 'PAGASA'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: 'Ang PAGASA ay ahensya sa panahon; ang WTO, ASEAN, at APEC ay mga samahang pangkalakalan.'
        },
        {
          id: 'ap9-10-q4',
          question_text: 'Ano ang layunin ng pagbabawas sa taripa at kota (quota) sa mga kasunduang pangkalakalan?',
          options: ['Palawakin ang pamilihan, hikayat ng pamumuhunan, at paglipat ng teknolohiya', 'Pigilan ang lahat ng export', 'Itigil ang pag-unlad ng ekonomiya', 'Dagdagin ang hadlang sa kalakalan'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: 'Pinadadali nito ang palitan ng kalakal at pamumuhunan sa pagitan ng mga bansa.'
        },
        {
          id: 'ap9-10-q5',
          question_text: 'Bakit kailangang balansehin ng pamahalaan ang kalakalang panlabas?',
          options: ['Upang maprotektahan ang lokal na magsasaka at industriya laban sa labis na murang inaangkat', 'Upang itigil ang edukasyon', 'Upang alisin ang VAT', 'Upang mawala ang pag-iimpok'],
          correct_index: 0,
          stat_tag: 'pakikiisa',
          explanation: 'Mahalagang protektahan ang lokal na kabuhayan habang nakikinabang sa pandaigdigang kalakalan.'
        }
      ]
    }
  }
];
