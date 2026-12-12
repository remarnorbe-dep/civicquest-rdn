import type {
  CurriculumModule,
  ReviewerTopic,
  SpecialTask,
  WeeklyQuiz
} from '../types';

export const SEED_MODULES: CurriculumModule[] = [
  {
    id: 'q1-m1',
    quarter: 1,
    week_label: 'Week 1–2',
    title: 'Active Citizenship, Suffrage & Philippine Elections',
    competency_code: 'Q1 LC 1–2',
    summary:
      'Examine the meaning of active citizenship, legal qualifications of a Filipino citizen, suffrage, and how electoral systems and political parties shape governance.',
    task_prompt:
      'Voter Empowerment Brief: Identify one barrier young Filipino voters face in your barangay and propose a concrete solution to promote informed voting.',
    xp_reward: 150,
    stat_focus: 'kaalaman',
    allow_image: false,
    is_unlocked: true,
    sort_order: 1
  },
  {
    id: 'q1-m2',
    quarter: 1,
    week_label: 'Week 3–4',
    title: 'Bill of Rights & The 9 Constitutional Responsibilities',
    competency_code: 'Q1 LC 3',
    summary:
      'Analyze human rights, social justice, and the 9 duties under the 1987 Constitution: Defend the State, Obey the Law, Pay Taxes, Participate in Democracy, Promote Common Good, Respect Rights, Protect Environment, Practice Integrity, and Render Civic Service.',
    task_prompt:
      'Constitutional Duty Audit: Pick 2 of the 9 Constitutional Responsibilities and document real examples of how SHS students practice them this week.',
    xp_reward: 180,
    stat_focus: 'kaalaman',
    allow_image: true,
    is_unlocked: false,
    sort_order: 2
  },
  {
    id: 'q1-m3',
    quarter: 1,
    week_label: 'Week 5–6',
    title: 'Civil Society, Social Movements & Solidarity',
    competency_code: 'Q1 LC 4–6',
    summary:
      'Assess how CSOs, NGOs, social movements, and non-movements deepen democracy outside formal government, and practice volunteerism, community organizing, and solidarity.',
    task_prompt:
      'CSO Spotlight: Profile one local NGO, youth group, or cooperative in your municipality/province and explain how it builds solidarity.',
    xp_reward: 200,
    stat_focus: 'pakikiisa',
    allow_image: true,
    is_unlocked: false,
    sort_order: 3
  },
  {
    id: 'q1-m4',
    quarter: 1,
    week_label: 'Week 7–8',
    title: 'Community PESTLE Analysis & Advocacy Campaign',
    competency_code: 'Q1 LC 7–8 & Perf. Std.',
    summary:
      'Conduct a Political, Economic, Social, Technological, Legal, and Environmental (PESTLE) scan of your community and launch a student Advocacy Campaign.',
    task_prompt:
      'PESTLE & Advocacy Pitch: List your top community issue across at least 3 PESTLE factors and submit your Advocacy Campaign poster or slogan.',
    xp_reward: 250,
    stat_focus: 'pagsusuri',
    allow_image: true,
    is_unlocked: false,
    sort_order: 4
  },
  {
    id: 'q2-m1',
    quarter: 2,
    week_label: 'Week 9–10',
    title: 'Participatory Methodologies & Local Partnerships',
    competency_code: 'Q2 LC 1',
    summary:
      'Compare cross-disciplinary approaches to community involvement and establish ethical partnerships with SSLG, Sangguniang Kabataan (SK), or barangay leaders.',
    task_prompt:
      'Stakeholder Map: Identify 2 local partner groups (e.g., SK Council, Barangay Health Workers, PTA) and define their role in your initiative.',
    xp_reward: 200,
    stat_focus: 'pakikiisa',
    allow_image: false,
    is_unlocked: false,
    sort_order: 5
  },
  {
    id: 'q2-m2',
    quarter: 2,
    week_label: 'Week 11–12',
    title: 'Community Profiling, Mapping & Needs Assessment',
    competency_code: 'Q2 LC 2',
    summary:
      'Use participatory diagnostic tools to map community assets, vulnerabilities, and baseline needs before designing an intervention.',
    task_prompt:
      'Field Diagnostic Log: Summarize 3 key findings from your barangay/school needs assessment survey or hazard/resource map.',
    xp_reward: 220,
    stat_focus: 'pagsusuri',
    allow_image: true,
    is_unlocked: false,
    sort_order: 6
  },
  {
    id: 'q2-m3',
    quarter: 2,
    week_label: 'Week 13–14',
    title: 'Resource Mobilization & Community Action Plan',
    competency_code: 'Q2 LC 3',
    summary:
      'Draft a participatory Community Action Plan complete with timeline, mobilized local resources, and a clear evaluation rubric.',
    task_prompt:
      'Action Plan Blueprint: Submit your initiative title, target beneficiaries, timeline, resource list, and 3 success indicators.',
    xp_reward: 250,
    stat_focus: 'pagkilos',
    allow_image: false,
    is_unlocked: false,
    sort_order: 7
  },
  {
    id: 'q2-m4',
    quarter: 2,
    week_label: 'Week 15–16',
    title: 'Field Practicum Implementation & Impact Reflection',
    competency_code: 'Q2 LC 4–6 & Perf. Std.',
    summary:
      'Execute your Community Action Initiative (environmental, health, livelihood, or disaster resilience), evaluate results via rubric, and reflect on civic growth.',
    task_prompt:
      'Practicum After-Action Report: Document your completed fieldwork outcomes, upload photo proof, and share your key civic reflection.',
    xp_reward: 350,
    stat_focus: 'pagkilos',
    allow_image: true,
    is_unlocked: false,
    sort_order: 8
  }
];

export const SEED_REVIEWERS: ReviewerTopic[] = [
  {
    id: 'rev-1',
    module_id: 'q1-m1',
    quarter: 1,
    week_label: 'Week 1–2',
    title: 'Reviewer 1: Citizenship, Suffrage & Elections',
    competency_code: 'Q1 LC 1–2',
    key_terms: 'Jus Soli, Jus Sanguinis, Suffrage (Art. V), Political Parties, Active Citizenship',
    content:
      '• Citizenship defines legal membership in a political community with reciprocal rights and duties.\n• Under Article IV of the 1987 Philippine Constitution, Filipino citizenship follows Jus Sanguinis (by blood).\n• Active Citizenship goes beyond holding an ID—it means staying informed, participating in public discourse, and holding leaders accountable.\n• Suffrage (Article V) is both a constitutional right and a civic duty exercised by citizens at least 18 years old without literacy or property barriers.\n• Political parties aggregate citizen interests, field candidates, and offer policy platforms in a multiparty democracy.',
    is_unlocked: true,
    sort_order: 1
  },
  {
    id: 'rev-2',
    module_id: 'q1-m2',
    quarter: 1,
    week_label: 'Week 3–4',
    title: 'Reviewer 2: Bill of Rights & 9 Constitutional Duties',
    competency_code: 'Q1 LC 3',
    key_terms: 'Bill of Rights (Art. III), Social Justice (Art. XIII), 9 Constitutional Responsibilities',
    content:
      '• The Bill of Rights (Article III) protects citizens from state abuse (due process, equal protection, freedom of speech, peaceful assembly).\n• Social Justice (Article XIII) prioritizes human dignity and reducing economic, social, and political inequalities.\n• The 9 Constitutional Responsibilities of Filipino Citizens:\n  1. Defend the State (Art. II, Sec. 4)\n  2. Obey the Law\n  3. Pay Taxes (Art. VI, Sec. 28)\n  4. Participate in Democratic Processes (Art. V)\n  5. Promote the Common Good (Art. II, Sec. 1 & 27)\n  6. Respect the Rights of Others (Art. III)\n  7. Protect the Environment (Art. II, Sec. 16)\n  8. Practice Honesty and Integrity (Art. XI)\n  9. Render Civic Service',
    is_unlocked: false,
    sort_order: 2
  },
  {
    id: 'rev-3',
    module_id: 'q1-m3',
    quarter: 1,
    week_label: 'Week 5–6',
    title: 'Reviewer 3: Civil Society, Movements & Solidarity',
    competency_code: 'Q1 LC 4–6',
    key_terms: 'CSOs, NGOs, Social Movements, Non-Movements, Volunteerism, Solidarity',
    content:
      '• Civil Society Organizations (CSOs) are voluntary, non-state groups (NGOs, cooperatives, people’s organizations, youth groups) working for public welfare.\n• Social Movements are sustained collective campaigns pushing for policy or social reform outside formal office.\n• Non-Movements refer to quiet, everyday collective practices by ordinary citizens that gradually reshape public norms.\n• Forms of Community Engagement: Volunteerism, community organizing, participatory governance, advocacy movements, and public consultations.\n• Core Principles: Inclusivity, local empowerment, and multi-sector collaboration.',
    is_unlocked: false,
    sort_order: 3
  },
  {
    id: 'rev-4',
    module_id: 'q1-m4',
    quarter: 1,
    week_label: 'Week 7–8',
    title: 'Reviewer 4: PESTLE Analysis & Advocacy Campaigns',
    competency_code: 'Q1 LC 7–8',
    key_terms: 'PESTLE Framework, Grassroots Movements, Youth-Led & Barangay Initiatives',
    content:
      '• PESTLE Analysis diagnoses community issues across 6 lenses:\n  - Political: local ordinances, governance, leadership\n  - Economic: livelihood, employment, inflation, poverty\n  - Social: health, education, youth welfare, gender equality\n  - Technological: digital divide, connectivity, disaster warning tech\n  - Legal: labor laws, environmental compliance, child protection\n  - Environmental: waste management, flooding, coastal & forest protection\n• Four Types of Initiatives: Grassroots movements, NGO initiatives, Youth-led initiatives (SSLG, SK), and Barangay-based programs.',
    is_unlocked: false,
    sort_order: 4
  },
  {
    id: 'rev-5',
    module_id: 'q2-m1',
    quarter: 2,
    week_label: 'Week 9–10',
    title: 'Reviewer 5: Participatory Approaches & Partnerships',
    competency_code: 'Q2 LC 1',
    key_terms: 'Participatory Action, Stakeholder Analysis, MOA/Partnership Building',
    content:
      '• Top-down projects fail when communities are treated as passive recipients.\n• Participatory methodologies treat residents as co-researchers and co-implementers.\n• Effective local partnerships align student groups with Barangay Councils, Sangguniang Kabataan (SK), rural health units, and local NGOs through clear roles and shared goals.',
    is_unlocked: false,
    sort_order: 5
  },
  {
    id: 'rev-6',
    module_id: 'q2-m2',
    quarter: 2,
    week_label: 'Week 11–12',
    title: 'Reviewer 6: Community Profiling, Mapping & Needs Assessment',
    competency_code: 'Q2 LC 2',
    key_terms: 'Community Profile, Social/Hazard Mapping, Baseline Needs Assessment',
    content:
      '• Community Profiling gathers demographic, economic, and institutional baseline data.\n• Community Mapping visually plots local resources (schools, clinics, water sources) alongside vulnerabilities (flood zones, unlit streets).\n• Needs Assessment prioritizes the most urgent community gaps using surveys, focus group discussions (FGDs), and key informant interviews.',
    is_unlocked: false,
    sort_order: 6
  },
  {
    id: 'rev-7',
    module_id: 'q2-m3',
    quarter: 2,
    week_label: 'Week 13–14',
    title: 'Reviewer 7: Resource Mobilization & Action Planning',
    competency_code: 'Q2 LC 3',
    key_terms: 'Community Action Plan (CAP), Resource Mobilization, Evaluation Rubric',
    content:
      '• A Community Action Plan (CAP) specifies Objectives, Target Beneficiaries, Activities, Timeline, Responsible Persons, Budget/Resources, and Success Indicators.\n• Resource Mobilization taps both financial and non-financial assets (volunteers, venues, donated seedlings, local expertise).\n• Evaluation Rubrics must be established before implementation to measure participation, output quality, and sustainability.',
    is_unlocked: false,
    sort_order: 7
  },
  {
    id: 'rev-8',
    module_id: 'q2-m4',
    quarter: 2,
    week_label: 'Week 15–16',
    title: 'Reviewer 8: Field Practicum Execution & Reflection',
    competency_code: 'Q2 LC 4–6',
    key_terms: 'Field Practicum, Impact Evaluation, Structured Civic Reflection',
    content:
      '• Core Action Sectors: Environmental advocacy (clean-ups, reforestation), health campaigns, livelihood skills training, and disaster risk reduction/resilience.\n• Post-Implementation Evaluation compares actual outcomes against baseline targets and rubric criteria.\n• Structured Reflection connects field experience back to human rights, social justice, gender equality, and lifelong active citizenship.',
    is_unlocked: false,
    sort_order: 8
  }
];

export const SEED_SPECIAL_TASKS: SpecialTask[] = [
  {
    id: 'st-1',
    title: 'Barangay Civic Photojournalism',
    description:
      'Capture a photo of an active community service, clean-up, or youth initiative in your barangay and explain in 2–3 sentences which Constitutional Duty it demonstrates.',
    xp_reward: 60,
    stat_focus: 'pagkilos',
    allow_image: true,
    is_active: true
  },
  {
    id: 'st-2',
    title: 'Fact-Check Civic News Brief',
    description:
      'Summarize one verified local government or youth policy update this week and explain how it affects students in your community.',
    xp_reward: 40,
    stat_focus: 'pagsusuri',
    allow_image: false,
    is_active: true
  }
];

export const SEED_WEEKLY_QUIZ: WeeklyQuiz = {
  id: 'active-weekly-quiz',
  week_label: 'Week 1 • 10-Item Mastery Quiz',
  title: 'Citizenship, Suffrage, Rights & Community Action',
  competency_code: 'Q1 LC 1–8',
  xp_per_question: 10,
  questions: [
    {
      id: 'q1',
      question_text:
        'Which core value of the Strengthened SHS Citizenship & Civic Engagement curriculum ensures residents share in planning and decision-making?',
      options: [
        'Participatory development',
        'Unilateral governance',
        'Commercial privatization',
        'Passive compliance'
      ],
      correct_index: 0,
      stat_tag: 'kaalaman',
      explanation:
        'Participatory development involves community members directly in diagnosing issues and designing solutions.'
    },
    {
      id: 'q2',
      question_text:
        'Under Article V of the 1987 Philippine Constitution, exercising the right of suffrage wisely fulfills which citizen responsibility?',
      options: [
        'Paying import tariffs',
        'Participating in democratic processes',
        'Joining a mandatory political party',
        'Serving in a foreign embassy'
      ],
      correct_index: 1,
      stat_tag: 'kaalaman',
      explanation:
        'Article V pairs the right of suffrage with the responsibility to participate actively in democratic processes.'
    },
    {
      id: 'q3',
      question_text:
        'A student council leads a coastal clean-up and mangrove reforestation drive. Which constitutional responsibility (Art. II, Sec. 16) is practiced?',
      options: [
        'Pay Taxes',
        'Defend the State',
        'Protect the Environment',
        'Practice Honesty and Integrity'
      ],
      correct_index: 2,
      stat_tag: 'pagkilos',
      explanation:
        'Article II, Section 16 affirms the duty to protect and advance the right to a balanced and healthful ecology.'
    },
    {
      id: 'q4',
      question_text:
        'Which diagnostic tool evaluates Political, Economic, Social, Technological, Legal, and Environmental factors affecting a community?',
      options: [
        'SWOT Matrix',
        'PESTLE Analysis',
        'Pareto Chart',
        'Gantt Schedule'
      ],
      correct_index: 1,
      stat_tag: 'pagsusuri',
      explanation:
        'PESTLE analysis examines macro and local conditions across those six specific dimensions.'
    },
    {
      id: 'q5',
      question_text:
        'How do Civil Society Organizations (CSOs) and social movements strengthen Philippine democracy?',
      options: [
        'By replacing courts in constitutional rulings',
        'By enabling citizen advocacy and accountability outside formal state offices',
        'By collecting income taxes for the BIR',
        'By dissolving barangay councils'
      ],
      correct_index: 1,
      stat_tag: 'pakikiisa',
      explanation:
        'CSOs and social movements provide organized avenues for civic participation outside formal government institutions.'
    },
    {
      id: 'q6',
      question_text:
        'Which principle of Filipino citizenship grants nationality based on the citizenship of one or both parents regardless of birthplace?',
      options: ['Jus Soli', 'Jus Sanguinis', 'Naturalization', 'Extradition'],
      correct_index: 1,
      stat_tag: 'kaalaman',
      explanation:
        'The Philippines follows Jus Sanguinis (right of blood) under Article IV of the 1987 Constitution.'
    },
    {
      id: 'q7',
      question_text:
        'Which constitutional responsibility under Article VI, Section 28 requires citizens to contribute fairly to public funds for infrastructure and social services?',
      options: [
        'Defend the State',
        'Respect the Rights of Others',
        'Pay Taxes',
        'Render Civic Service'
      ],
      correct_index: 2,
      stat_tag: 'kaalaman',
      explanation:
        'Paying taxes under Article VI, Section 28 funds public education, health, and community development.'
    },
    {
      id: 'q8',
      question_text:
        'What is the primary goal of conducting Community Profiling and Needs Assessment in Quarter 2?',
      options: [
        'To rank barangays for commercial advertising',
        'To gather baseline evidence on local resources and urgent community gaps before planning action',
        'To replace local barangay officials',
        'To avoid consulting community residents'
      ],
      correct_index: 1,
      stat_tag: 'pagsusuri',
      explanation:
        'Profiling and needs assessment ensure community action plans address verified local needs rather than assumptions.'
    },
    {
      id: 'q9',
      question_text:
        'Which of the following is an example of a Youth-Led Community Action Initiative?',
      options: [
        'A multinational corporation opening a mall',
        'An SSLG and Sangguniang Kabataan literacy and disaster-preparedness campaign',
        'A national tax audit by the Department of Finance',
        'A foreign trade agreement'
      ],
      correct_index: 1,
      stat_tag: 'pakikiisa',
      explanation:
        'Student councils (SSLG) and youth organizations (SK) are prime vehicles for youth-led civic action.'
    },
    {
      id: 'q10',
      question_text:
        'Why must an evaluation rubric be designed before implementing a Community Action Initiative?',
      options: [
        'To establish clear, transparent criteria for measuring community participation and project impact',
        'To prevent community partners from giving feedback',
        'To skip post-implementation reflection',
        'To limit projects to online surveys only'
      ],
      correct_index: 0,
      stat_tag: 'pagkilos',
      explanation:
        'Pre-defined rubrics guide implementation quality and allow objective evaluation of social impact.'
    }
  ]
};