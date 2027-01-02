import type { SubjectLessonTemplate } from './subjectTemplates';

/*
 * Araling Panlipunan 9: 10 lessons, each with 12-15 slides and a 10-item quiz
 * (items 1-5 LOTS, 6-10 HOTS). Keep every lesson at 10+ slides and exactly 10 items.
 *
 * Quiz week_label starts with "AP 9" because the app identifies a quiz by its week
 * label. A plain "Linggo 1" would clash with AP 10, and students who finished one
 * would be locked out of the other.
 *
 * Pictures live in public/lessons, so they work offline. Card terms and "glossary" words
 * become tappable definitions everywhere in the lesson.
 *
 * Statistics to refresh yearly: GDP shares (2025, PSA/BSP), employment shares
 * (October 2026, PSA), and MSME shares (2023, DTI/PSA).
 */
export const AP9_TEMPLATES: SubjectLessonTemplate[] = [
  {
    id: 'tpl-ap9-l1-piskal',
    subject: 'Araling Panlipunan 9',
    gradeLevel: 'Grade 9',
    description: 'Linggo 1: Patakarang Piskal (Expansionary vs. Contractionary), Direct vs. Indirect Tax, at papel ng BIR at BOC.',
    accent: '#0ea5e9',
    lesson: {
      id: 'tpl-lesson-ap9-1',
      module_id: 'template',
      quarter: 3,
      week_label: 'Linggo 1',
      title: 'Aralin 1: Patakarang Piskal at Pagbubuwis',
      key_terms: 'Patakarang Piskal, Expansionary, Contractionary, Direct Tax, Indirect Tax, VAT, Excise Tax, BIR, BOC',
      content: '• Ang patakarang piskal ay ang paggamit ng pamahalaan sa paggastos at pagbubuwis upang patatagin ang ekonomiya.\n• Expansionary: dagdag gastos o bawas buwis kapag matamlay ang ekonomiya. Contractionary: bawas gastos o taas buwis kapag mataas ang inflation.\n• Budget deficit kapag mas malaki ang gastusin kaysa kita; budget surplus kapag mas malaki ang kita.\n• Tuwirang buwis (hal. income tax) ay pasan mismo ng pinatawan; di-tuwirang buwis (hal. VAT at excise tax) ay naipapasa sa mamimili.\n• BIR ang naniningil ng mga panloob na buwis; BOC ang naniningil ng taripa sa inaangkat na kalakal.',
      is_unlocked: false,
      sort_order: 1,
      slides: [
        {
          id: 'ap9-1-s1',
          template: 'concept',
          title: 'Ang Buwis sa Resibo Mo',
          subtitle: 'Linggo 1 • Simulan Natin',
          bullets: [
            'Tingnan ang resibo ng huli mong binili. Malamang na may nakasulat na VAT. Nagbabayad ka na pala ng buwis kahit estudyante ka pa.',
            'Layunin 1: Maipaliwanag kung paano ginagamit ng pamahalaan ang gastos at buwis para patatagin ang ekonomiya.',
            'Layunin 2: Maihambing ang expansionary at contractionary, at ang tuwiran at di-tuwirang buwis.',
            'Layunin 3: Makapagpasya bilang mamimili at mamamayang may pananagutan.'
          ]
        },
        {
          id: 'ap9-1-s2',
          template: 'concept',
          title: 'Ano ang Patakarang Piskal?',
          subtitle: 'Pundasyon',
          bullets: [
            'Ito ang paggamit ng pamahalaan sa paggastos (government spending) at pagbubuwis (taxation) upang maimpluwensiyahan ang ekonomiya.',
            'Mga layunin: matatag na presyo, mas maraming trabaho, at tuloy-tuloy na paglago ng produksiyon.',
            'Makikita ito sa pambansang badyet: inihahanda ng ehekutibo, pinagtitibay ng Kongreso, at nilalagdaan ng Pangulo.'
          ]
        },
        {
          id: 'ap9-1-s3',
          template: 'hotspot',
          title: 'Basahin ang Resibo',
          subtitle: 'Tuklasin ang Nakatagong Buwis',
          image_data: '/lessons/ap9-resibo.svg',
          image_caption: 'Halimbawang resibo na may VAT',
          hotspots: [
            {
              x: 6,
              y: 23,
              label: 'TIN ng tindahan',
              detail: 'Tax Identification Number. Patunay na nakarehistro sa BIR ang tindahan.'
            },
            { x: 6, y: 44, label: 'Mga binili', detail: 'Presyo ng bawat produkto bago idagdag ang VAT sa halimbawang ito.' },
            { x: 94, y: 59, label: 'Vatable Sales', detail: 'Kabuuang halaga na papatawan ng buwis: ₱700 + ₱200 + ₱100.' },
            { x: 6, y: 66, label: 'VAT', detail: '12% ng ₱1,000. Ito ang di-tuwirang buwis na ikaw ang may pasan.' },
            { x: 94, y: 79, label: 'Kabuuan', detail: 'Ang talagang babayaran mo: presyo kasama ang VAT.' }
          ]
        },
        {
          id: 'ap9-1-s4',
          template: 'flashcards',
          title: 'Flashcards: Mga Salitang Dapat Alam',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'Pambansang Badyet', back: 'Plano ng pamahalaan kung saan kukunin at gagastusin ang pondo sa isang taon.' },
            { front: 'Budget Deficit', back: 'Mas malaki ang gastusin kaysa sa kita ng pamahalaan.' },
            { front: 'Budget Surplus', back: 'Mas malaki ang kita kaysa sa gastusin ng pamahalaan.' },
            { front: 'VAT', back: 'Value-Added Tax: buwis na kasama sa presyo ng maraming produkto at serbisyo.' },
            { front: 'Excise Tax', back: 'Buwis sa piling produkto tulad ng sigarilyo, alak, at petrolyo.' },
            { front: 'Taripa', back: 'Buwis sa mga produktong inaangkat mula sa ibang bansa.' }
          ],
          glossary: [
            { front: 'Demand', back: 'Dami ng produkto o serbisyong gusto at kayang bilhin ng mga tao.' },
            { front: 'Recession', back: 'Panahong humihina ang ekonomiya at maraming nawawalan ng trabaho.' },
            { front: 'Inflation', back: 'Patuloy na pagtaas ng pangkalahatang presyo ng bilihin.' },
            { front: 'Ehekutibo', back: 'Sangay ng pamahalaan na pinamumunuan ng Pangulo.' },
            { front: 'COA', back: 'Commission on Audit: sumusuri sa paggastos ng pamahalaan.' },
            { front: 'Progresibo', back: 'Mas mataas ang porsiyento ng buwis kapag mas malaki ang kita.' },
            { front: 'Imprastruktura', back: 'Mga kalsada, tulay, paaralan, ospital, at iba pang pasilidad ng bayan.' }
          ]
        },
        {
          id: 'ap9-1-s5',
          template: 'comparison',
          title: 'Expansionary vs. Contractionary',
          subtitle: 'Dalawang Direksiyon ng Patakaran',
          comparison_left: {
            heading: 'Expansionary',
            points: [
              'Ginagamit kapag matamlay ang ekonomiya (recession)',
              'Dagdag na paggastos sa imprastruktura at serbisyo',
              'Bawas na buwis para may mas magastos ang tao',
              'Epekto: tumataas ang demand at dumarami ang trabaho'
            ]
          },
          comparison_right: {
            heading: 'Contractionary',
            points: [
              'Ginagamit kapag mabilis ang pagtaas ng presyo (inflation)',
              'Bawas na paggastos ng pamahalaan',
              'Dagdag na buwis para mabawasan ang labis na paggasta',
              'Epekto: bumabagal ang pagtaas ng presyo'
            ]
          }
        },
        {
          id: 'ap9-1-s6',
          template: 'organizer',
          title: 'Concept Map: Sistema ng Pagbubuwis',
          subtitle: 'Saan Galing ang Kita ng Estado?',
          organizer_center: 'Pagbubuwis',
          organizer_nodes: [
            { label: 'Direct Tax', detail: 'Pasan mismo ng taong pinatawan, tulad ng income tax.' },
            { label: 'Indirect Tax', detail: 'Naipapasa sa mamimili sa presyo, tulad ng VAT at excise tax.' },
            { label: 'BIR', detail: 'Bureau of Internal Revenue: naniningil ng mga panloob na buwis.' },
            { label: 'BOC', detail: 'Bureau of Customs: naniningil ng taripa sa inaangkat.' }
          ]
        },
        {
          id: 'ap9-1-s7',
          template: 'sorter',
          title: 'Laro: Tuwiran o Di-Tuwiran?',
          subtitle: 'Uriin ang Buwis',
          sorter_buckets: ['Tuwirang Buwis', 'Di-Tuwirang Buwis'],
          sorter_items: [
            { bucket: 0, text: 'Income tax na kinakaltas sa sahod ng isang guro', why: 'Ang kumikita mismo ang may pasan nito.' },
            {
              bucket: 1,
              text: 'VAT na kasama sa presyo ng sapatos',
              why: 'Tindahan ang nagreremit, pero mamimili ang may pasan.'
            },
            {
              bucket: 1,
              text: 'Excise tax sa isang litro ng gasolina',
              why: 'Naipapasa ito sa presyong binabayaran sa gas station.'
            },
            { bucket: 0, text: 'Buwis sa kita ng isang korporasyon', why: 'Direktang ipinapataw sa kinita ng kompanya.' },
            {
              bucket: 0,
              text: 'Real property tax na binabayaran ng may-ari ng lupa',
              why: 'Sa mismong may-ari ng ari-arian ito sinisingil.'
            },
            {
              bucket: 1,
              text: 'Taripa na idinagdag sa presyo ng imported na laruan',
              why: 'Ipinapasa ito ng importer sa presyo ng produkto.'
            }
          ]
        },
        {
          id: 'ap9-1-s8',
          template: 'steps',
          title: 'Kuwentahin Natin: Magkano ang VAT?',
          subtitle: 'Halimbawa Gamit ang 12% na VAT',
          bullets: [
            'Presyo ng sapatos bago ang VAT: ₱1,000.',
            'Kunin ang 12%: ₱1,000 × 0.12 = ₱120.',
            'Idagdag sa presyo: ₱1,000 + ₱120 = ₱1,120 ang babayaran mo.',
            'Ireremit ng tindahan ang VAT sa BIR, kaya ikaw ang may pasan kahit hindi ikaw ang pumunta sa BIR.'
          ],
          reveal: true
        },
        {
          id: 'ap9-1-s9',
          template: 'timeline',
          title: 'Ang Paglalakbay ng Pambansang Badyet',
          subtitle: 'I-drag ang Apat na Yugto',
          timeline_events: [
            {
              when: 'Yugto 1',
              title: 'Paghahanda',
              detail: 'Humihingi ng panukala ang Department of Budget and Management (DBM) sa bawat ahensiya. Isinusumite ng Pangulo ang buong plano sa Kongreso.'
            },
            {
              when: 'Yugto 2',
              title: 'Pagpapatibay',
              detail: 'Tinatalakay ng Kamara at Senado ang plano. Kapag nilagdaan ng Pangulo, nagiging batas ito: ang General Appropriations Act.'
            },
            {
              when: 'Yugto 3',
              title: 'Pagpapatupad',
              detail: 'Inilalabas ang pondo para sa paaralan, ospital, kalsada, ayuda, at seguridad.'
            },
            {
              when: 'Yugto 4',
              title: 'Pananagutan',
              detail: 'Sinusuri ng COA kung wasto ang paggastos. Dito rin nagbabantay ang mamamayan.'
            }
          ]
        },
        {
          id: 'ap9-1-s10',
          template: 'concept',
          title: 'Pantay ba ang Bigat ng Buwis?',
          subtitle: 'Suriin',
          bullets: [
            'Si Ana ay kumikita ng ₱10,000 at si Ben ng ₱40,000. Pareho silang nagbayad ng ₱120 na VAT.',
            'Kay Ana, 1.2% ito ng kita. Kay Ben, 0.3% lang. Mas mabigat ang parehong halaga sa mas maliit ang kita.',
            'Kaya may mga buwis na progresibo, tulad ng income tax: mas mataas ang porsiyento kapag mas malaki ang kita.'
          ]
        },
        {
          id: 'ap9-1-s11',
          template: 'scenario',
          title: 'Ikaw ang Kalihim: Humihina ang Ekonomiya',
          subtitle: 'Magpasya',
          scenario_text: 'Nagsara ang maraming negosyo matapos ang isang krisis. Dumami ang walang trabaho at halos walang bumibili sa mga pamilihan. Ano ang irerekomenda mo sa Pangulo?',
          scenario_choices: [
            {
              text: 'Itaas ang buwis para lumaki agad ang kita ng pamahalaan.',
              feedback: 'Lalong mababawasan ang pera ng tao at hihina pa ang benta ng mga negosyo.'
            },
            {
              text: 'Magpatayo ng mga paaralan at kalsada, at magbigay ng pansamantalang bawas-buwis.',
              feedback: 'Lumilikha ito ng trabaho at nagdadagdag ng perang magagastos. Ito ang expansionary fiscal policy. Bantayan lang ang paglaki ng deficit.',
              is_best: true
            },
            {
              text: 'Itigil muna ang lahat ng proyekto para makatipid.',
              feedback: 'Mas maraming mawawalan ng trabaho. Mas angkop ang pagtitipid kapag sobra ang init ng ekonomiya.'
            }
          ]
        },
        {
          id: 'ap9-1-s12',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'Mabilis na tumataas ang presyo ng bilihin dahil sobra ang paggasta sa ekonomiya. Aling hakbang ang contractionary fiscal policy?',
          scenario_choices: [
            {
              text: 'Pagbawas sa gastusin ng pamahalaan',
              feedback: 'Tama ang direksiyon: nababawasan ang kabuuang demand kaya bumabagal ang pagtaas ng presyo.',
              is_best: true
            },
            {
              text: 'Pamimigay ng dagdag na ayuda sa lahat',
              feedback: 'Dadagdagan nito ang paggasta, kaya maaaring lalo pang tumaas ang presyo.'
            },
            {
              text: 'Pagbaba ng interest rate',
              feedback: 'Patakarang pananalapi ito ng BSP, at nagpapasigla pa ito ng paggasta.'
            }
          ]
        },
        {
          id: 'ap9-1-s13',
          template: 'callout',
          title: 'Mahalagang Aral',
          subtitle: 'Buod ng Linggo 1',
          callout_text: 'Ang bawat pisong buwis ay ambag mo sa bayan. Humingi ng resibo, alamin kung saan napupunta ang pondo, at maningil ng tapat na serbisyo.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-1',
      week_label: 'AP 9 • Linggo 1',
      title: 'Quiz: AP 9 Linggo 1 — Patakarang Piskal at Pagbubuwis',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-1-q1',
          question_text: 'Alin ang dalawang pangunahing instrumento ng patakarang piskal?',
          options: [
            'Interest rate at reserve requirement',
            'Paggastos ng pamahalaan at pagbubuwis',
            'Palitan ng piso at taripa ng ibang bansa',
            'Pag-iimpok at pamumuhunan ng pamilya'
          ],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Sa gastos at buwis kumikilos ang pamahalaan sa patakarang piskal.'
        },
        {
          id: 'ap9-1-q2',
          question_text: 'Anong buwis ang ipinapataw sa mga piling produkto tulad ng sigarilyo, alak, at petrolyo?',
          options: ['Income tax', 'Real property tax', 'Donor’s tax', 'Excise tax'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Ang excise tax ay para sa piling produkto at karaniwang naipapasa sa presyo.'
        },
        {
          id: 'ap9-1-q3',
          question_text: 'Aling ahensiya ang naniningil ng taripa sa mga produktong galing sa ibang bansa?',
          options: ['Bureau of Customs', 'Bureau of Internal Revenue', 'Bangko Sentral ng Pilipinas', 'Department of Trade and Industry'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] BOC ang nangangasiwa sa taripa; BIR naman sa mga panloob na buwis.'
        },
        {
          id: 'ap9-1-q4',
          question_text: 'Ano ang tawag kapag mas malaki ang gastusin ng pamahalaan kaysa sa kinita nito?',
          options: ['Budget surplus', 'Balanced budget', 'Budget deficit', 'Tax exemption'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Deficit ang tawag sa kakulangan; karaniwang pinupunan ito ng pangungutang.'
        },
        {
          id: 'ap9-1-q5',
          question_text: 'Kailan karaniwang ipinatutupad ang expansionary fiscal policy?',
          options: [
            'Kapag matamlay ang ekonomiya at maraming walang trabaho',
            'Kapag sobra ang demand at mabilis ang pagtaas ng presyo',
            'Kapag labis ang salaping umiikot sa mga pamilihan',
            'Kapag nais pabagalin ng pamahalaan ang paggasta ng tao'
          ],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Layunin nitong pasiglahin ang demand at lumikha ng trabaho.'
        },
        {
          id: 'ap9-1-q6',
          question_text: 'Ang bag ay nagkakahalaga ng ₱500 bago ang 12% VAT. Magkano ang kabuuang babayaran?',
          options: ['₱512', '₱506', '₱620', '₱560'],
          correct_index: 3,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] ₱500 × 0.12 = ₱60, kaya ₱500 + ₱60 = ₱560.'
        },
        {
          id: 'ap9-1-q7',
          question_text: 'Parehong nagbayad ng ₱120 VAT sina Ana na kumikita ng ₱10,000 at Ben na kumikita ng ₱40,000. Ano ang tamang hinuha?',
          options: [
            'Mas mabigat ito kay Ben dahil mas malaki ang kabuuang kita niya',
            'Mas mabigat ito kay Ana dahil mas malaking bahagi ito ng kita niya',
            'Magkasimbigat ito sa dalawa dahil pareho ang halagang binayaran nila',
            'Walang may pasan nito sa dalawa dahil tindahan ang nagreremit sa BIR'
          ],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Ang ₱120 ay 1.2% ng kita ni Ana ngunit 0.3% lamang ng kay Ben.'
        },
        {
          id: 'ap9-1-q8',
          question_text: 'Mataas na ang inflation, ngunit dinagdagan pa ng pamahalaan ang gastos at binawasan ang buwis. Ano ang malamang na epekto?',
          options: [
            'Agad na bababa ang presyo dahil mas mura ang buwis',
            'Hihinto ang paggalaw ng presyo sa lahat ng pamilihan',
            'Lalong tataas ang demand at ang presyo ng bilihin',
            'Mababawasan ang perang ginagastos ng mga mamimili'
          ],
          correct_index: 2,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Expansionary ang hakbang na ito, kaya lalo nitong paiinitin ang demand.'
        },
        {
          id: 'ap9-1-q9',
          question_text: 'Napansin mong hindi nagbibigay ng resibo ang isang tindahan. Ano ang pinakaangkop mong gawin?',
          options: [
            'Hayaan na lamang dahil hindi naman ito problema ng mamimili',
            'Magalang na humingi ng resibo bilang patunay ng naitalang benta',
            'Humingi ng tawad sa presyo kapalit ng hindi pagkuha ng resibo',
            'I-post agad ang may-ari sa social media nang hindi nagtatanong'
          ],
          correct_index: 1,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Tumutulong ang resibo para maitala ang benta at mabayaran ang tamang buwis.'
        },
        {
          id: 'ap9-1-q10',
          question_text: 'May ₱1 milyong pondo ang barangay. Aling paggamit ang pinakamakabubuti sa nakararami at may pananagutan?',
          options: [
            'Magdaos ng engrandeng pista at ilihim ang natirang pondo',
            'Ipamahagi ang pera sa mga kamag-anak ng mga opisyal',
            'Itago ang pondo at huwag ipaalam kung para saan ito',
            'Ayusin ang health center at ipaskil ang buong ulat ng gastos'
          ],
          correct_index: 3,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] Serbisyong pangmarami at bukas na ulat ang tanda ng maayos na paggamit ng buwis.'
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
      quarter: 3,
      week_label: 'Linggo 2',
      title: 'Aralin 2: Patakarang Pananalapi (BSP)',
      key_terms: 'Patakarang Pananalapi, BSP, Money Supply, Interest Rate, Open Market Operations, Reserve Requirement Ratio, Rediscounting Rate',
      content: '• Ang patakarang pananalapi ay ang pamamahala ng Bangko Sentral ng Pilipinas (BSP) sa dami ng salapi at antas ng interes.\n• Pangunahing layunin nito ang matatag na presyo (price stability).\n• Expansionary: mas mababang interes at mas maraming salapi kapag mabagal ang ekonomiya.\n• Contractionary: mas mataas na interes at mas kaunting salapi kapag mataas ang inflation.\n• Mga instrumento: open market operations, reserve requirement ratio, at rediscounting rate.',
      is_unlocked: false,
      sort_order: 2,
      slides: [
        {
          id: 'ap9-2-s1',
          template: 'concept',
          title: 'Bakit Hindi na Lang Mag-imprenta ng Maraming Pera?',
          subtitle: 'Linggo 2 • Simulan Natin',
          bullets: [
            'Isipin: dumoble ang pera ng lahat, pero pareho pa rin ang dami ng bigas sa palengke. Ano ang mangyayari sa presyo?',
            'Layunin 1: Maipaliwanag ang papel ng BSP sa pagpapanatili ng matatag na presyo.',
            'Layunin 2: Masuri ang epekto ng pagtaas at pagbaba ng interest rate.',
            'Layunin 3: Maiugnay ang desisyon ng BSP sa utang, ipon, at presyo sa bahay ninyo.'
          ]
        },
        {
          id: 'ap9-2-s2',
          template: 'concept',
          title: 'Ano ang Patakarang Pananalapi?',
          subtitle: 'Papel ng BSP',
          bullets: [
            'Ito ang pamamahala sa dami ng salaping umiikot (money supply) at sa antas ng interes (interest rate).',
            'Bangko Sentral ng Pilipinas (BSP) ang nagpapatupad nito sa pamamagitan ng Monetary Board.',
            'Pangunahing layunin ang price stability: hindi masyadong mabilis ang pagtaas ng presyo para mapagplanuhan ng pamilya at negosyo.'
          ]
        },
        {
          id: 'ap9-2-s3',
          template: 'flashcards',
          title: 'Flashcards: Wika ng Bangko Sentral',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'Money Supply', back: 'Kabuuang dami ng salaping umiikot sa ekonomiya.' },
            { front: 'Interest Rate', back: 'Halaga ng pangungutang at gantimpala sa pag-iimpok, nakasulat bilang porsiyento.' },
            { front: 'Inflation', back: 'Patuloy na pagtaas ng pangkalahatang antas ng presyo.' },
            { front: 'Open Market Operations', back: 'Pagbili o pagbebenta ng BSP ng government securities.' },
            { front: 'Reserve Requirement', back: 'Bahagi ng deposito na dapat itabi ng bangko at hindi maaaring ipautang.' },
            { front: 'Rediscounting Rate', back: 'Interes na sinisingil ng BSP kapag nangungutang dito ang mga bangko.' }
          ],
          glossary: [
            { front: 'Demand', back: 'Dami ng produkto o serbisyong gusto at kayang bilhin ng mga tao.' },
            { front: 'Government Securities', back: 'Kasulatan ng utang ng pamahalaan na binibili ng mga bangko at mamumuhunan.' },
            { front: 'Monetary Board', back: 'Lupong nagpapasya sa mga patakaran ng BSP.' },
            { front: 'Price Stability', back: 'Kalagayang mabagal at napagpaplanuhan ang pagtaas ng presyo.' },
            { front: 'Mamuhunan', back: 'Maglagay ng pera sa negosyo o ari-arian upang kumita.' },
            { front: 'Sirkulasyon', back: 'Pag-ikot ng pera sa mga tao, bangko, at negosyo.' }
          ]
        },
        {
          id: 'ap9-2-s4',
          template: 'venn',
          title: 'Venn: Piskal at Pananalapi',
          subtitle: 'Ano ang Pareho?',
          comparison_left: {
            heading: 'Piskal',
            points: ['Pinamamahalaan ng ehekutibo at Kongreso', 'Gastos at buwis ang kasangkapan', 'Halimbawa: pagpapatayo ng tulay']
          },
          comparison_right: {
            heading: 'Pananalapi',
            points: [
              'Pinamamahalaan ng Bangko Sentral ng Pilipinas',
              'Interes at dami ng salapi ang kasangkapan',
              'Halimbawa: pagtaas ng interest rate'
            ]
          },
          comparison_both: [
            'Nais patatagin ang presyo at ekonomiya',
            'May anyong expansionary at contractionary',
            'Ramdam ng bawat pamilya ang epekto'
          ]
        },
        {
          id: 'ap9-2-s5',
          template: 'sorter',
          title: 'Laro: Piskal o Pananalapi?',
          subtitle: 'Sino ang Kumikilos?',
          sorter_buckets: ['Piskal', 'Pananalapi'],
          sorter_items: [
            { bucket: 1, text: 'Ibinaba ng BSP ang interest rate', why: 'Interes ang galaw, at BSP ang may hawak nito.' },
            {
              bucket: 0,
              text: 'Nagpatayo ng mga bagong silid-aralan gamit ang pambansang badyet',
              why: 'Paggastos ito ng pamahalaan.'
            },
            { bucket: 0, text: 'Itinaas ng batas ang buwis sa sigarilyo', why: 'Pagbubuwis ito, kaya piskal.' },
            { bucket: 1, text: 'Bumili ang BSP ng government securities', why: 'Open market operations ito.' },
            { bucket: 1, text: 'Binago ang bahagi ng depositong dapat itabi ng mga bangko', why: 'Reserve requirement ito.' },
            { bucket: 0, text: 'Naglaan ng pondo para sa ayuda sa mga nasalanta', why: 'Galing ito sa badyet ng pamahalaan.' }
          ]
        },
        {
          id: 'ap9-2-s6',
          template: 'comparison',
          title: 'Expansionary vs. Contractionary Monetary Policy',
          subtitle: 'Tugon ng BSP',
          comparison_left: {
            heading: 'Expansionary',
            points: [
              'Kapag mabagal ang ekonomiya',
              'Ibinababa ang interest rate at reserve requirement',
              'Bumibili ng securities para dumami ang salapi',
              'Epekto: mas madaling umutang at mamuhunan'
            ]
          },
          comparison_right: {
            heading: 'Contractionary',
            points: [
              'Kapag mataas ang inflation',
              'Itinataas ang interest rate at reserve requirement',
              'Nagbebenta ng securities para mabawasan ang salapi',
              'Epekto: bumabagal ang paggasta at pagtaas ng presyo'
            ]
          }
        },
        {
          id: 'ap9-2-s7',
          template: 'organizer',
          title: 'Concept Map: Mga Kasangkapan ng BSP',
          subtitle: 'Paano Kinokontrol ang Salapi?',
          organizer_center: 'Instrumento ng BSP',
          organizer_nodes: [
            { label: 'Open Market Operations', detail: 'Bumili ng securities: dagdag salapi. Magbenta: bawas salapi.' },
            { label: 'Reserve Requirement', detail: 'Mas mataas na reserba, mas kaunting maipapautang.' },
            { label: 'Rediscounting Rate', detail: 'Mas mataas na rate, mas mahal umutang ang bangko sa BSP.' },
            { label: 'Policy Interest Rate', detail: 'Batayang interes na sinusundan ng mga bangko.' }
          ]
        },
        {
          id: 'ap9-2-s8',
          template: 'steps',
          title: 'Kuwentahin Natin: Reserba ng Bangko',
          subtitle: 'Halimbawang Numero Lamang',
          bullets: [
            'May ₱1,000,000 na deposito ang isang bangko.',
            'Kung 10% ang reserve requirement: itatabi ang ₱100,000 at maipapautang ang ₱900,000.',
            'Kung itataas ito sa 20%: itatabi ang ₱200,000 at ₱800,000 na lang ang maipapautang.',
            'Nabawasan ng ₱100,000 ang maaaring umikot, kaya bumabagal ang paggasta.'
          ],
          reveal: true
        },
        {
          id: 'ap9-2-s9',
          template: 'steps',
          title: 'Domino Effect: Kapag Tumaas ang Interes',
          subtitle: 'Sunod-sunod na Epekto',
          bullets: [
            'Mabilis ang pagtaas ng presyo, kaya itinataas ng BSP ang interest rate.',
            'Sumusunod ang mga bangko: tumataas ang interes sa utang para sa bahay, kotse, at negosyo.',
            'Mas marami ang nag-iimpok at nagpapaliban ng malalaking gastos.',
            'Humihina ang demand, kaya unti-unting bumabagal ang pagtaas ng presyo.'
          ],
          reveal: true
        },
        {
          id: 'ap9-2-s10',
          template: 'timeline',
          title: 'Paano Kung Tumaas ang Interes?',
          subtitle: 'Utang na ₱100,000, Bayad sa Isang Taon',
          timeline_events: [
            {
              when: '4%',
              title: 'Murang umutang',
              detail: 'Maraming nagbubukas ng negosyo at bumibili ng bahay. Sumisigla ang ekonomiya.',
              value: '₱4,000'
            },
            {
              when: '6%',
              title: 'Katamtaman',
              detail: 'Umuutang pa rin ang mga tao, pero mas pinag-iisipan nila ito.',
              value: '₱6,000'
            },
            { when: '8%', title: 'Nagiging mabigat', detail: 'Nagpapaliban ng pagpapalawak ang ilang negosyo.', value: '₱8,000' },
            {
              when: '10%',
              title: 'Mahal umutang',
              detail: 'Mas marami ang nag-iipon kaysa gumagastos. Bumabagal ang demand.',
              value: '₱10,000'
            },
            {
              when: '12%',
              title: 'Napakamahal',
              detail: 'Bumabagal ang inflation, pero maaaring humina rin ang trabaho.',
              value: '₱12,000'
            }
          ]
        },
        {
          id: 'ap9-2-s11',
          template: 'hotspot',
          title: 'Bago Pumirma: Basahin ang Kasunduan',
          subtitle: 'Tuklasin ang Bahagi ng Utang',
          image_data: '/lessons/ap9-kontrata.svg',
          image_caption: 'Halimbawang kasunduan sa utang',
          hotspots: [
            { x: 6, y: 31, label: 'Principal', detail: 'Ang halagang talagang natanggap mo: ₱100,000.' },
            {
              x: 94,
              y: 39,
              label: 'Interes',
              detail: 'Bayad sa paghiram. Itanong kung bawat buwan o bawat taon. Malaki ang pagkakaiba.'
            },
            { x: 6, y: 50, label: 'Tagal', detail: 'Mas mahaba ang panahon, mas malaki ang kabuuang interes.' },
            { x: 94, y: 59, label: 'Multa', detail: 'Dagdag na bayad kapag nahuli. Madalas itong hindi napapansin.' },
            { x: 6, y: 72, label: 'Kabuuan', detail: 'Ito ang pinakamahalagang tanong: magkano lahat ang babayaran ko?' }
          ]
        },
        {
          id: 'ap9-2-s12',
          template: 'scenario',
          title: 'Ikaw ang Gobernador ng BSP',
          subtitle: 'Magpasya',
          scenario_text: 'Dalawang taon nang mabagal ang ekonomiya. Mababa ang inflation, maraming pabrika ang hindi gumagana, at ayaw mangutang ng mga negosyante dahil mahal ang interes. Ano ang gagawin mo?',
          scenario_choices: [
            {
              text: 'Ibaba ang interest rate.',
              feedback: 'Magiging mas murang mangutang para magbukas ng negosyo at magdagdag ng manggagawa. Ligtas ito dahil mababa pa ang inflation.',
              is_best: true
            },
            {
              text: 'Itaas ang reserve requirement.',
              feedback: 'Mababawasan ang pondong maipapautang, kaya lalong babagal ang ekonomiya.'
            },
            {
              text: 'Magbenta ng maraming government securities.',
              feedback: 'Kukunin nito ang salapi mula sa sirkulasyon. Pang-kontra ito sa inflation, hindi sa pagbagal.'
            }
          ]
        },
        {
          id: 'ap9-2-s13',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'Uutang ng ₱100,000 si Aling Rosa para sa karinderya, bayad sa loob ng isang taon. Itinaas ng bangko ang simpleng interes mula 6% hanggang 10%. Ano ang epekto?',
          scenario_choices: [
            {
              text: 'Bababa ng ₱4,000 ang babayaran niyang interes.',
              feedback: 'Baligtad. Kapag tumaas ang porsiyento, tumataas din ang interes.'
            },
            {
              text: 'Walang magbabago dahil pareho ang inutang.',
              feedback: 'Pareho ang puhunan, pero nagbago ang halaga ng pangungutang.'
            },
            {
              text: 'Madaragdagan ng ₱4,000 ang interes niya.',
              feedback: 'Mula ₱6,000 ay magiging ₱10,000. Kaya may mga negosyanteng nagpapaliban ng utang kapag mataas ang interes.',
              is_best: true
            }
          ]
        },
        {
          id: 'ap9-2-s14',
          template: 'callout',
          title: 'Mahalagang Aral',
          subtitle: 'Buod ng Linggo 2',
          callout_text: 'Kapag nagbago ang interes sa BSP, umaabot ang epekto sa utang, ipon, at presyo sa hapag ninyo. Mas matalinong magpasya ang pamilyang nakauunawa nito.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-2',
      week_label: 'AP 9 • Linggo 2',
      title: 'Quiz: AP 9 Linggo 2 — Patakarang Pananalapi',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-2-q1',
          question_text: 'Aling institusyon ang nagpapatupad ng patakarang pananalapi sa Pilipinas?',
          options: ['Bureau of Internal Revenue', 'Department of Finance', 'Bangko Sentral ng Pilipinas', 'Commission on Audit'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] BSP ang namamahala sa salapi, interes, at katatagan ng presyo.'
        },
        {
          id: 'ap9-2-q2',
          question_text: 'Ano ang tawag sa pagbili at pagbebenta ng BSP ng government securities?',
          options: ['Open market operations', 'Rediscounting rate', 'Reserve requirement', 'Deficit spending'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Sa open market operations nadaragdagan o nababawasan ang salaping umiikot.'
        },
        {
          id: 'ap9-2-q3',
          question_text: 'Ano ang tawag sa bahagi ng deposito na dapat itabi ng bangko at hindi maaaring ipautang?',
          options: ['Money supply', 'Reserve requirement', 'Interest rate', 'Price ceiling'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Reserba ito na nagtatakda kung gaano karami ang maipapautang ng bangko.'
        },
        {
          id: 'ap9-2-q4',
          question_text: 'Ano ang rediscounting rate?',
          options: [
            'Buwis na sinisingil ng BIR sa mga tindahang may diskuwento',
            'Halaga ng piso kapag ipinalit sa salapi ng ibang bansa',
            'Porsiyentong ibinabawas ng bangko sa sahod ng empleyado',
            'Interes na sinisingil ng BSP sa mga bangkong umuutang dito'
          ],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Kapag tumaas ito, mas mahal para sa mga bangko ang umutang sa BSP.'
        },
        {
          id: 'ap9-2-q5',
          question_text: 'Ano ang pangunahing layunin ng patakarang pananalapi?',
          options: [
            'Mangolekta ng mas maraming buwis',
            'Mapanatiling matatag ang presyo',
            'Magtakda ng presyo sa palengke',
            'Magtayo ng mga kalsada at tulay'
          ],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Price stability ang pangunahing tungkulin ng BSP.'
        },
        {
          id: 'ap9-2-q6',
          question_text: 'May ₱2,000,000 na deposito ang isang bangko at 10% ang reserve requirement. Magkano ang maaari nitong ipautang?',
          options: ['₱200,000', '₱1,900,000', '₱1,800,000', '₱2,200,000'],
          correct_index: 2,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] 10% ng ₱2,000,000 ay ₱200,000 na reserba; ₱1,800,000 ang natitira.'
        },
        {
          id: 'ap9-2-q7',
          question_text: 'Nagbenta ng maraming government securities ang BSP. Ano ang malamang na layunin nito?',
          options: [
            'Bawasan ang salaping umiikot upang bumagal ang inflation',
            'Dagdagan ang salaping umiikot upang sumigla ang paggasta',
            'Pondohan ang mga bagong proyekto ng mga pamahalaang lokal',
            'Pababain ang interes upang mas marami ang mangutang'
          ],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Ang ibinayad ng bumili ay napupunta sa BSP, kaya nababawasan ang salapi sa sirkulasyon.'
        },
        {
          id: 'ap9-2-q8',
          question_text: 'Bakit maaaring tumaas ang presyo kung mag-iimprenta ng napakaraming pera nang hindi dumarami ang produkto?',
          options: [
            'Mas kaunti ang magnanais bumili dahil marami na ang may pera',
            'Mawawalan ng halaga ang mga produktong gawa sa ating bansa',
            'Mapipilitan ang mga pabrika na ihinto ang lahat ng produksiyon',
            'Mas maraming pera ang hahabol sa parehong dami ng produkto'
          ],
          correct_index: 3,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Kapag tumaas ang demand ngunit hindi ang suplay, tumataas ang presyo.'
        },
        {
          id: 'ap9-2-q9',
          question_text: 'Inanunsiyo ng BSP ang pagtaas ng interest rate. Alin ang pinakamatalinong tugon ng pamilyang balak umutang para sa bagong TV?',
          options: [
            'Umutang agad sa kahit sino kahit hindi alam ang interes',
            'Umutang ng mas malaki para masulit ang mataas na interes',
            'Ilabas ang lahat ng ipon at itigil ang pagbabadyet',
            'Ipagpaliban ang utang at pag-ipunan muna ang TV'
          ],
          correct_index: 3,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Mas mahal umutang kapag mataas ang interes, at hindi pangunahing pangangailangan ang TV.'
        },
        {
          id: 'ap9-2-q10',
          question_text: 'Mataas ang inflation. Paano magtutulungan ang pamahalaan at BSP upang hindi magkasalungat ang kanilang hakbang?',
          options: [
            'Magtataas ng interes ang BSP habang lalong gagasta ang pamahalaan',
            'Magtataas ng interes ang BSP habang nagtitipid ang pamahalaan',
            'Magbababa ng interes ang BSP habang magbabawas ng buwis ang pamahalaan',
            'Magbababa ng interes ang BSP habang magdaragdag ng ayuda ang pamahalaan'
          ],
          correct_index: 1,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] Parehong contractionary ang dalawang hakbang, kaya nagkakatulong sa pagpapabagal ng inflation.'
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
      quarter: 3,
      week_label: 'Linggo 3',
      title: 'Aralin 3: Pag-iimpok, Pamumuhunan & Financial Literacy',
      key_terms: 'Pag-iimpok, Pamumuhunan, Financial Literacy, Interes, Implasyon, Investment Scam, Bangko',
      content: '• Ang pag-iimpok ay bahagi ng kita na itinatabi para sa hinaharap o emergency.\n• Ipinapautang ng bangko ang mga deposito sa mga negosyante, kaya nagiging puhunan at trabaho ang ipon.\n• Ang pamumuhunan ay paggamit ng salapi upang lumikha ng dagdag na kita, produksiyon, at trabaho. May kaakibat itong panganib.\n• Financial literacy: pagbabadyet, pag-iwas sa labis na utang, pag-unawa sa interes at implasyon, at pag-iingat sa scam.\n• Insured ng PDIC ang deposito sa bangko hanggang ₱1 milyon bawat depositor, bawat bangko.',
      is_unlocked: false,
      sort_order: 3,
      slides: [
        {
          id: 'ap9-3-s1',
          template: 'concept',
          title: 'Saan Napunta ang Baon Mo?',
          subtitle: 'Linggo 3 • Simulan Natin',
          bullets: [
            'Alalahanin ang baon mo noong nakaraang linggo. Magkano ang natira? Kung wala, saan ito napunta?',
            'Layunin 1: Maipaliwanag kung paano nagiging negosyo at trabaho ang ipon.',
            'Layunin 2: Maihambing ang pag-iimpok at pamumuhunan.',
            'Layunin 3: Makagawa ng simpleng badyet at makilala ang investment scam.'
          ]
        },
        {
          id: 'ap9-3-s2',
          template: 'concept',
          title: 'Ano ang Pag-iimpok?',
          subtitle: 'Unang Hakbang sa Katatagan',
          bullets: [
            'Ito ang bahagi ng kita na hindi ginagastos ngayon kundi itinatabi para sa emergency o pangarap.',
            'Mas mabisa ang "ipon muna bago gastos": Kita − Ipon = Pera para sa gastusin.',
            'Kapag nasa bangko, kumikita ito ng interes at protektado ng PDIC hanggang ₱1 milyon bawat depositor, bawat bangko.'
          ]
        },
        {
          id: 'ap9-3-s3',
          template: 'flashcards',
          title: 'Flashcards: Salitang Pampinansiyal',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'Badyet', back: 'Plano kung paano hahatiin ang kita sa gastusin at ipon.' },
            { front: 'Emergency Fund', back: 'Perang nakalaan lamang sa biglaang pangangailangan, tulad ng sakit.' },
            { front: 'Interes', back: 'Dagdag na bayad sa umuutang o dagdag na kita ng nag-iimpok.' },
            { front: 'Puhunan', back: 'Salapi o kagamitang ginagamit upang kumita o makalikha ng produkto.' },
            { front: 'Risk', back: 'Posibilidad na mabawasan o mawala ang perang inilagay mo.' },
            { front: 'PDIC', back: 'Ahensiyang nagbibigay-seguro sa deposito kapag nagsara ang bangko.' }
          ],
          glossary: [
            { front: 'SEC', back: 'Securities and Exchange Commission: nagrerehistro ng kompanya at nagbabantay sa investment.' },
            { front: 'Stocks', back: 'Bahagi ng pagmamay-ari sa isang kompanya. Tumataas at bumababa ang halaga.' },
            { front: 'Deposito', back: 'Perang inilagay sa bangko.' },
            { front: 'Implasyon', back: 'Patuloy na pagtaas ng pangkalahatang presyo. Tinatawag ding inflation.' },
            { front: 'Red Flag', back: 'Palatandaan na may mali o mapanganib.' },
            { front: 'Paluwagan', back: 'Samahang nag-aambagan at salitan sa pagtanggap ng naipong pera.' }
          ]
        },
        {
          id: 'ap9-3-s4',
          template: 'steps',
          title: 'Paano Nagiging Trabaho ang Ipon Mo?',
          subtitle: 'Daloy ng Salapi',
          bullets: [
            'Nagdedeposito ang mga pamilya sa bangko.',
            'Pinagsasama ng bangko ang mga deposito at ipinapautang ang bahagi nito.',
            'Ginagamit ito ng negosyante para bumili ng makina o magbukas ng bagong sangay.',
            'Nadaragdagan ang produksiyon at trabaho, at nagbabayad ng interes ang negosyante sa bangko.'
          ]
        },
        {
          id: 'ap9-3-s5',
          template: 'venn',
          title: 'Venn: Ipon at Puhunan',
          subtitle: 'Ano ang Pareho?',
          comparison_left: { heading: 'Pag-iimpok', points: ['Para sa emergency at malapit na layunin', 'Madaling kunin', 'Mababa ang panganib'] },
          comparison_right: {
            heading: 'Pamumuhunan',
            points: ['Para sa pangmatagalang layunin', 'Maaaring malugi', 'Mas malaki ang posibleng kita, pero hindi garantisado']
          },
          comparison_both: [
            'Nagtatabi ng pera para sa hinaharap',
            'Nangangailangan ng disiplina at plano',
            'Nakatutulong sa negosyo at trabaho sa bansa'
          ]
        },
        {
          id: 'ap9-3-s6',
          template: 'timeline',
          title: 'Panoorin Lumaki ang ₱20 Bawat Araw',
          subtitle: 'Limang Araw sa Isang Linggo',
          timeline_events: [
            {
              when: 'Linggo 1',
              title: 'Simula pa lang',
              detail: '₱20 × 5 araw. Parang maliit, pero nabubuo na ang ugali.',
              value: '₱100'
            },
            {
              when: 'Linggo 5',
              title: 'May pambili na',
              detail: 'Kaya mo na ang ilang gamit sa proyekto nang hindi humihingi.',
              value: '₱500'
            },
            {
              when: 'Linggo 20',
              title: 'Kalahati ng pasukan',
              detail: '₱100 × 20 linggo. May panimula ka nang emergency fund.',
              value: '₱2,000'
            },
            { when: 'Linggo 30', title: 'Malapit na', detail: 'Huwag galawin maliban kung talagang kailangan.', value: '₱3,000' },
            {
              when: 'Linggo 40',
              title: 'Tapos ang pasukan',
              detail: 'Lahat ng ito ay galing sa ₱20 na hindi mo ginastos.',
              value: '₱4,000'
            }
          ]
        },
        {
          id: 'ap9-3-s7',
          template: 'sorter',
          title: 'Laro: Pangangailangan o Kagustuhan?',
          subtitle: 'Unahin ang Mahalaga',
          sorter_buckets: ['Pangangailangan', 'Kagustuhan'],
          sorter_items: [
            { bucket: 0, text: 'Pamasahe papunta sa paaralan', why: 'Hindi ka makapapasok kung wala ito.' },
            {
              bucket: 1,
              text: 'Pinakabagong modelo ng cellphone kahit gumagana pa ang luma',
              why: 'Masarap magkaroon, pero maaaring ipagpaliban.'
            },
            { bucket: 0, text: 'Gamot ng lola para sa altapresyon', why: 'Nakasalalay dito ang kalusugan niya.' },
            { bucket: 1, text: 'Skin sa online game', why: 'Pang-aliw ito at walang mawawala kung hindi mabili.' },
            { bucket: 0, text: 'Bigas at ulam para sa linggo', why: 'Pagkain ang isa sa mga batayang pangangailangan.' },
            { bucket: 1, text: 'Milk tea tuwing uwian', why: 'Puwedeng paminsan-minsan, pero hindi kailangan araw-araw.' }
          ]
        },
        {
          id: 'ap9-3-s8',
          template: 'concept',
          title: 'Ang Tahimik na Kalaban: Implasyon',
          subtitle: 'Suriin',
          bullets: [
            'May ₱10,000 kang ipon na kumikita ng 2% sa isang taon. Magiging ₱10,200 ito.',
            'Kung tumaas ng 4% ang presyo, ang dating ₱10,000 na bilihin ay ₱10,400 na.',
            'Lumaki ang pera mo, pero kumonti ang kaya nitong bilhin. Kaya pinag-aaralan din ang pamumuhunan para sa pangmatagalang layunin.'
          ]
        },
        {
          id: 'ap9-3-s9',
          template: 'hotspot',
          title: 'Hanapin ang Red Flags',
          subtitle: 'Suriin ang Mensaheng Ito',
          image_data: '/lessons/ap9-scam-chat.svg',
          image_caption: 'Halimbawang mensahe ng investment scam',
          hotspots: [
            {
              x: 86,
              y: 24,
              label: 'Garantisadong kita',
              detail: 'Triple sa pitong araw at walang talo? Walang tunay na investment ang ganito.'
            },
            {
              x: 86,
              y: 41,
              label: 'Minamadali ka',
              detail: 'Tinatakot kang maubusan para hindi ka makapag-isip o makapagtanong.'
            },
            {
              x: 86,
              y: 56,
              label: 'Kailangang mag-recruit',
              detail: 'Galing sa bagong sasali ang ibinabayad sa nauna. Babagsak ito kapag wala nang sumali.'
            },
            {
              x: 86,
              y: 70,
              label: '"Rehistrado sa SEC"',
              detail: 'Hindi ito sapat. Dapat may hiwalay na lisensiyang mag-alok ng investment.'
            },
            {
              x: 34,
              y: 83,
              label: 'Ang pinakamabuting tugon',
              detail: 'Huminto muna. I-check sa SEC at kausapin ang magulang bago magpadala ng pera.'
            }
          ]
        },
        {
          id: 'ap9-3-s10',
          template: 'scenario',
          title: 'Ang Alok ng Pinsan Mo',
          subtitle: 'Magpasya',
          scenario_text: 'Nag-message ang pinsan mo: "Mag-invest ka ng ₱1,000, magiging ₱3,000 sa loob ng pitong araw. Kumita na ako! Mag-recruit ka pa ng dalawa." Ano ang gagawin mo?',
          scenario_choices: [
            {
              text: 'Sumali agad dahil kamag-anak naman ang nag-alok.',
              feedback: 'Madalas ding biktima ang nag-aalok. Kumikita ang nauna mula sa pera ng bagong sumasali, hanggang sa bumagsak ito.'
            },
            {
              text: 'Magsimula sa ₱500 lang para makita kung totoo.',
              feedback: 'Ganito nakukuha ang tiwala. Maaaring bayaran ka sa una para maglabas ka ng mas malaki.'
            },
            {
              text: 'Huwag magpadala ng pera; i-check sa SEC at balaan ang pinsan.',
              feedback: 'Triple sa pitong araw at kailangang mag-recruit: dalawang malinaw na red flag. Nailigtas mo ang pera mo at baka pati ang sa kaniya.',
              is_best: true
            }
          ]
        },
        {
          id: 'ap9-3-s11',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'May ₱5,000 si Liza para sa posibleng gastos sa ospital ng nanay niya sa susunod na buwan. Saan ito pinakaangkop ilagay?',
          scenario_choices: [
            {
              text: 'Sa savings account ng bangko',
              feedback: 'Madaling makuha at mababa ang panganib. Iyan ang kailangan ng emergency fund.',
              is_best: true
            },
            {
              text: 'Sa stocks ng isang kompanya',
              feedback: 'Maaaring bumaba ang halaga nito sa mismong araw na kailangan mo ang pera.'
            },
            {
              text: 'Sa paluwagan ng hindi kakilala online',
              feedback: 'Walang seguro at maaaring tumakbo ang humahawak ng pera.'
            }
          ]
        },
        {
          id: 'ap9-3-s12',
          template: 'callout',
          title: 'Mahalagang Aral',
          subtitle: 'Buod ng Linggo 3',
          callout_text: 'Hindi kailangang malaki ang kita para magsimula. Magbadyet, mag-ipon muna bago gumastos, at magtanong muna bago maglabas ng pera.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-3',
      week_label: 'AP 9 • Linggo 3',
      title: 'Quiz: AP 9 Linggo 3 — Pag-iimpok at Financial Literacy',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-3-q1',
          question_text: 'Ano ang tawag sa bahagi ng kita na itinatabi para sa hinaharap o emergency?',
          options: ['Pag-iimpok', 'Pagkonsumo', 'Pangungutang', 'Pagbubuwis'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Pag-iimpok ang pagtatabi ng bahagi ng kita sa halip na gastusin agad.'
        },
        {
          id: 'ap9-3-q2',
          question_text: 'Ano ang karaniwang ginagawa ng bangko sa mga deposito?',
          options: [
            'Itinatago ang kabuuan nito hanggang bawiin ng may-ari',
            'Ibinabayad ang kabuuan nito bilang buwis sa pamahalaan',
            'Ipinapautang ang bahagi nito sa mga negosyo at tao',
            'Ipinamimigay ang bahagi nito bilang ayuda sa barangay'
          ],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Nagtatabi ang bangko ng reserba at ipinapautang ang iba.'
        },
        {
          id: 'ap9-3-q3',
          question_text: 'Ano ang tawag sa paggamit ng salapi o kapital upang lumikha ng dagdag na kita at produksiyon?',
          options: ['Pagkonsumo', 'Implasyon', 'Donasyon', 'Pamumuhunan'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Halimbawa nito ang pagbili ng makina para sa panaderya.'
        },
        {
          id: 'ap9-3-q4',
          question_text: 'Aling ahensiya ang nagbibigay-seguro sa deposito kapag nagsara ang isang bangko?',
          options: ['TESDA', 'PDIC', 'PAGASA', 'PhilHealth'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Philippine Deposit Insurance Corporation ang nagsisiguro hanggang ₱1 milyon bawat depositor, bawat bangko.'
        },
        {
          id: 'ap9-3-q5',
          question_text: 'Alin ang pangunahing palatandaan ng investment scam?',
          options: [
            'Malinaw na paliwanag ng posibleng pagkalugi',
            'Lisensiyang mapatutunayan sa SEC',
            'Sapat na panahon para magtanong at magsuri',
            'Garantisadong malaking kita sa maikling panahon'
          ],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Walang lehitimong pamumuhunan ang may garantisadong napakalaking kita na walang panganib.'
        },
        {
          id: 'ap9-3-q6',
          question_text: 'Nagtatabi si Carlo ng ₱20 bawat araw, limang araw sa isang linggo. Magkano ang ipon niya pagkatapos ng 10 linggo?',
          options: ['₱1,000', '₱200', '₱500', '₱1,400'],
          correct_index: 0,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] ₱20 × 5 araw × 10 linggo = ₱1,000.'
        },
        {
          id: 'ap9-3-q7',
          question_text: 'Tumubo ng 2% ang ipon mo ngunit tumaas ng 4% ang presyo ng bilihin. Ano ang nangyari sa kakayahang bumili ng ipon mo?',
          options: [
            'Tumaas ito dahil kumita ng interes ang pera',
            'Nanatili ito dahil hindi ginalaw ang ipon',
            'Bumaba ito kahit lumaki ang halaga ng pera',
            'Dumoble ito dahil parehong tumaas ang dalawa'
          ],
          correct_index: 2,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Mas mabilis ang pagtaas ng presyo kaysa sa paglaki ng ipon.'
        },
        {
          id: 'ap9-3-q8',
          question_text: 'May ₱10,000 si Mang Tonyo para sa biglaang gastos sa kalusugan. Aling desisyon ang pinakaangkop?',
          options: [
            'Ilagay lahat sa stocks para mabilis lumaki',
            'Ilagay sa savings account na madaling makuha',
            'Ipautang sa kakilala nang walang kasulatan',
            'Ibili ng bagong cellphone habang may pera pa'
          ],
          correct_index: 1,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Ang emergency fund ay dapat ligtas at madaling makuha.'
        },
        {
          id: 'ap9-3-q9',
          question_text: 'Paano nakatutulong sa komunidad ang maraming pamilyang nag-iimpok sa bangko?',
          options: [
            'Lumalaki ang pondong mauutang ng maliliit na negosyo',
            'Nababawasan ang perang magagamit sa pagtatayo ng negosyo',
            'Nawawalan ng dahilan ang mga tao na magtrabaho pa',
            'Awtomatikong bumababa ang presyo ng lahat ng bilihin'
          ],
          correct_index: 0,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] Ang deposito ng marami ay nagiging puhunan na lumilikha ng trabaho.'
        },
        {
          id: 'ap9-3-q10',
          question_text: 'Sinabi ng isang kompanya: "Rehistrado kami sa SEC kaya ligtas mag-invest." Ano ang dapat mo pang suriin?',
          options: [
            'Kung marami itong followers at magagandang review online',
            'Kung may sikat na artista na nag-eendorso ng kompanya',
            'Kung may hiwalay itong lisensiya na mag-alok ng investment',
            'Kung malaki at maganda ang opisina nito sa lungsod'
          ],
          correct_index: 2,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Pagkakakilanlan lamang ang rehistro; iba ang pahintulot na tumanggap ng puhunan mula sa publiko.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap9-l4-kaunlaran',
    subject: 'Araling Panlipunan 9',
    gradeLevel: 'Grade 9',
    description: 'Linggo 4: Economic Growth (GDP/GNI) vs. Economic Development (HDI) at AmBisyon Natin 2040.',
    accent: '#8b5cf6',
    lesson: {
      id: 'tpl-lesson-ap9-4',
      module_id: 'template',
      quarter: 3,
      week_label: 'Linggo 4',
      title: 'Aralin 4: Pambansang Kaunlaran & AmBisyon Natin 2040',
      key_terms: 'Economic Growth, Economic Development, GDP, GNI, HDI, AmBisyon Natin 2040, Matatag, Maginhawa, Panatag, PDP',
      content: '• Economic growth: pagtaas ng produksiyon at kita ng bansa, sinusukat ng GDP at GNI.\n• Economic development: pagbuti ng kalidad ng buhay, kasama ang edukasyon, kalusugan, pagkakapantay-pantay, at kalikasan.\n• Sinusukat ng HDI ang kalusugan, edukasyon, at antas ng pamumuhay.\n• AmBisyon Natin 2040: pangmatagalang bisyon ng "Matatag, Maginhawa, at Panatag na Buhay" para sa lahat ng Pilipino.\n• Isinasakatuparan ito sa pamamagitan ng mga Philippine Development Plan (PDP).',
      is_unlocked: false,
      sort_order: 4,
      slides: [
        {
          id: 'ap9-4-s1',
          template: 'concept',
          title: 'Mas Mayaman, Mas Maunlad?',
          subtitle: 'Linggo 4 • Simulan Natin',
          bullets: [
            'May mall na sa bayan ninyo, pero kulang pa rin ang doktor at silid-aralan. Maunlad na ba ito?',
            'Layunin 1: Maipaliwanag ang pagkakaiba ng paglago (growth) at kaunlaran (development).',
            'Layunin 2: Magamit ang GDP, GNI, at HDI sa pagsusuri ng kalagayan ng bansa.',
            'Layunin 3: Maiugnay ang sariling pangarap sa AmBisyon Natin 2040.'
          ]
        },
        {
          id: 'ap9-4-s2',
          template: 'comparison',
          title: 'Paglago (Growth) vs. Kaunlaran (Development)',
          subtitle: 'Dalawang Magkaibang Konsepto',
          comparison_left: {
            heading: 'Economic Growth',
            points: [
              'Pagtaas ng produksiyon at kita',
              'Dami o bilang ang tinitingnan',
              'Panukat: GDP at GNI',
              'Halimbawa: dumami ang pabrika at benta'
            ]
          },
          comparison_right: {
            heading: 'Economic Development',
            points: [
              'Pagbuti ng kalidad ng buhay',
              'Tao ang tinitingnan, hindi lang kita',
              'Panukat: HDI at antas ng kahirapan',
              'Halimbawa: mas marami ang nakapag-aral at malusog'
            ]
          }
        },
        {
          id: 'ap9-4-s3',
          template: 'beforeafter',
          title: 'Isang Bayan, Dalawang Larawan',
          subtitle: 'I-drag para Makita ang Kaunlaran',
          before_image: '/lessons/ap9-bayan-bago.svg',
          after_image: '/lessons/ap9-bayan-pagkatapos.svg',
          before_label: 'Kulang sa serbisyo',
          after_label: 'May kaunlaran',
          callout_text: 'Ano-ano ang nagbago? Alin sa mga ito ang hindi makikita kung GDP lang ang titingnan?'
        },
        {
          id: 'ap9-4-s4',
          template: 'flashcards',
          title: 'Flashcards: Mga Panukat',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'GDP', back: 'Halaga ng lahat ng natapos na produkto at serbisyong nagawa sa loob ng bansa.' },
            { front: 'GNI', back: 'Kita ng mga residente ng bansa, kasama ang kinita nila mula sa ibang bansa.' },
            { front: 'GDP per Capita', back: 'GDP na hinati sa bilang ng populasyon.' },
            { front: 'HDI', back: 'Panukat ng kalusugan, edukasyon, at antas ng pamumuhay.' },
            { front: 'Life Expectancy', back: 'Inaasahang haba ng buhay ng isang ipinanganak ngayon.' },
            { front: 'PDP', back: 'Philippine Development Plan: gabay ng bawat administrasyon sa kaunlaran.' }
          ],
          glossary: [
            { front: 'AmBisyon Natin 2040', back: 'Pangmatagalang bisyon ng buhay na gusto ng mga Pilipino sa taong 2040.' },
            { front: 'Populasyon', back: 'Bilang ng mga taong nakatira sa isang lugar.' },
            { front: 'Residente', back: 'Taong naninirahan o may pangunahing ugnayang pang-ekonomiya sa bansa.' },
            { front: 'Administrasyon', back: 'Pamahalaang pinamumunuan ng nakaupong Pangulo.' },
            { front: 'Survey', back: 'Pagtatanong sa maraming tao upang makakuha ng datos.' },
            { front: 'Export', back: 'Produktong ibinebenta sa ibang bansa.' }
          ]
        },
        {
          id: 'ap9-4-s5',
          template: 'steps',
          title: 'Kuwentahin Natin: Growth Rate',
          subtitle: 'Halimbawang Numero Lamang',
          bullets: [
            'GDP noong nakaraang taon: ₱20 trilyon. GDP ngayong taon: ₱21 trilyon.',
            'Kunin ang pagbabago: ₱21T − ₱20T = ₱1T.',
            'Hatiin sa dating GDP: ₱1T ÷ ₱20T = 0.05.',
            'I-multiply sa 100: lumago ng 5% ang ekonomiya.'
          ],
          reveal: true
        },
        {
          id: 'ap9-4-s6',
          template: 'organizer',
          title: 'Concept Map: Tatlong Sangkap ng HDI',
          subtitle: 'Higit Pa sa Kita',
          organizer_center: 'Human Development Index',
          organizer_nodes: [
            { label: 'Kalusugan', detail: 'Life expectancy o haba ng buhay.' },
            { label: 'Edukasyon', detail: 'Taon ng pag-aaral ng matatanda at inaasahang taon para sa mga bata.' },
            { label: 'Antas ng Pamumuhay', detail: 'GNI per capita o kita bawat tao.' },
            { label: 'Hindi Kasama', detail: 'Hindi direktang sinusukat ang polusyon o agwat ng mayaman at mahirap.' }
          ]
        },
        {
          id: 'ap9-4-s7',
          template: 'hotspot',
          title: 'Hanapin ang HDI sa Bayan',
          subtitle: 'I-tap ang mga Palatandaan',
          image_data: '/lessons/ap9-bayan-pagkatapos.svg',
          image_caption: 'Bayang may paaralan, klinika, daan, at maayos na bahay',
          hotspots: [
            { x: 22, y: 40, label: 'Edukasyon', detail: 'Mas malapit at mas maayos na paaralan, mas maraming taon ng pag-aaral.' },
            { x: 51, y: 34, label: 'Kalusugan', detail: 'Kapag may klinika, naaagapan ang sakit at humahaba ang buhay.' },
            { x: 80, y: 55, label: 'Antas ng pamumuhay', detail: 'Maayos na tirahan at sapat na kita para sa pamilya.' },
            {
              x: 33,
              y: 83,
              label: 'Daan',
              detail: 'Hindi direktang bahagi ng HDI, pero daan ito papunta sa trabaho, paaralan, at ospital.'
            }
          ]
        },
        {
          id: 'ap9-4-s8',
          template: 'sorter',
          title: 'Laro: Growth o Development?',
          subtitle: 'Uriin ang Balita',
          sorter_buckets: ['Growth', 'Development'],
          sorter_items: [
            { bucket: 0, text: 'Tumaas ng 5% ang GDP ngayong taon', why: 'Produksiyon ang nadagdagan.' },
            {
              bucket: 1,
              text: 'Dumami ang batang nakapagtatapos ng senior high school',
              why: 'Kalidad ng buhay at kakayahan ng tao ang bumuti.'
            },
            { bucket: 1, text: 'Humaba ang inaasahang buhay ng mga Pilipino', why: 'Kalusugan ang sinusukat.' },
            { bucket: 0, text: 'Lumaki ang halaga ng produksiyon ng mga pabrika', why: 'Dami ng produkto ang tinutukoy.' },
            { bucket: 1, text: 'Bumaba ang bilang ng pamilyang nagugutom', why: 'Direktang pagbuti ito ng pamumuhay.' },
            {
              bucket: 0,
              text: 'Tumaas ang kabuuang kita ng bansa mula sa export',
              why: 'Kita ang tumaas; hindi pa tiyak kung sino ang nakinabang.'
            }
          ]
        },
        {
          id: 'ap9-4-s9',
          template: 'concept',
          title: 'Ano ang AmBisyon Natin 2040?',
          subtitle: 'Pangmatagalang Bisyon ng Pilipino',
          bullets: [
            'Bisyon ito ng buhay na gusto ng mga Pilipino pagsapit ng 2040, binuo mula sa mga konsultasyon at pambansang survey.',
            'Pinagtibay ito noong 2016 bilang gabay sa pagpaplano, anumang administrasyon ang nakaupo.',
            'Buod nito: "Matatag, Maginhawa, at Panatag na Buhay" para sa lahat.'
          ]
        },
        {
          id: 'ap9-4-s10',
          template: 'organizer',
          title: 'Concept Map: Ang Buhay na Inaasam',
          subtitle: 'Tatlong Haligi',
          organizer_center: 'AmBisyon Natin 2040',
          organizer_nodes: [
            { label: 'Matatag', detail: 'Buo ang pamilya, may oras sa isa’t isa, at aktibo sa pamayanan.' },
            { label: 'Maginhawa', detail: 'Malaya sa gutom at kahirapan, may sariling tahanan at sapat na kita.' },
            { label: 'Panatag', detail: 'May ipon at proteksiyon sa sakit, sakuna, at kawalan ng trabaho.' },
            { label: 'Para sa Lahat', detail: 'Walang Pilipinong mahirap o napag-iiwanan.' }
          ]
        },
        {
          id: 'ap9-4-s11',
          template: 'timeline',
          title: 'Daan Patungong 2040',
          subtitle: 'I-drag ang Kasaysayan at Hinaharap',
          timeline_events: [
            {
              when: '2015',
              title: 'Pakikinig sa mamamayan',
              detail: 'Nagsagawa ng mga konsultasyon at pambansang survey tungkol sa buhay na gusto ng mga Pilipino.'
            },
            {
              when: '2016',
              title: 'Opisyal na bisyon',
              detail: 'Pinagtibay ang AmBisyon Natin 2040 bilang gabay sa pagpaplano sa pamamagitan ng Executive Order No. 5.'
            },
            { when: '2017–2022', title: 'Unang plano', detail: 'Ang PDP 2017–2022 ang unang planong nakaayon sa bisyon.' },
            {
              when: '2023–2028',
              title: 'Kasalukuyang plano',
              detail: 'Nakatuon ang PDP 2023–2028 sa trabaho, mas matatag na presyo, at pagbawas ng kahirapan.'
            },
            {
              when: '2040',
              title: 'Ikaw iyon!',
              detail: 'Nasa hustong gulang ka na. Anong trabaho, pamilya, at pamayanan ang mayroon ka?'
            }
          ]
        },
        {
          id: 'ap9-4-s12',
          template: 'scenario',
          title: 'Ikaw ang Mayor: Isang Proyekto Lang ang Kaya',
          subtitle: 'Magpasya',
          scenario_text: 'May pondo ang bayan para sa isang proyekto. Maraming bata ang humihinto sa pag-aaral dahil malayo ang paaralan at walang ligtas na daan. Alin ang pipiliin mo para sa tunay na kaunlaran?',
          scenario_choices: [
            {
              text: 'Malaking arko at fountain sa plaza',
              feedback: 'Maganda sa litrato at gagasta ang pamahalaan, pero hindi nito nalulutas ang problema ng mga bata.'
            },
            {
              text: 'Ligtas na daan at school bus papunta sa paaralan',
              feedback: 'Mas marami ang makapapasok. Edukasyon ang isa sa mga sangkap ng HDI, kaya pangmatagalan ang epekto.',
              is_best: true
            },
            {
              text: 'Libreng concert para sumigla ang turismo',
              feedback: 'Maaaring tumaas ang benta sa isang gabi, pero panandalian lang ang epekto.'
            }
          ]
        },
        {
          id: 'ap9-4-s13',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'Mas mataas ang GDP ng Bansa A. Sa Bansa B, mas mababa ang GDP pero mas mahaba ang buhay at halos lahat ay nakapagtapos. Ano ang pinakamaingat na konklusyon?',
          scenario_choices: [
            {
              text: 'Mas maunlad ang Bansa A dahil mas malaki ang GDP.',
              feedback: 'Produksiyon lang ang sinasabi ng GDP. Hindi nito ipinakikita kung paano namumuhay ang mga tao.'
            },
            {
              text: 'Hindi sapat ang GDP; mas mabuti ang ilang aspekto ng buhay sa Bansa B.',
              feedback: 'Tama. Kailangang tingnan ang iba’t ibang panukat bago humusga kung sino ang mas maunlad.',
              is_best: true
            },
            {
              text: 'Walang kuwenta ang GDP sa pagsusuri.',
              feedback: 'Mahalaga pa rin ito. Kailangan ang kita para pondohan ang serbisyo, pero hindi ito sapat mag-isa.'
            }
          ]
        },
        {
          id: 'ap9-4-s14',
          template: 'callout',
          title: 'Mahalagang Aral',
          subtitle: 'Buod ng Linggo 4',
          callout_text: 'Maunlad ang bansa kapag ramdam ito sa bawat tahanan: may pagkain, nakapag-aaral ang mga bata, at panatag ang pamilya. Ano ang ambag mo sa 2040?'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-4',
      week_label: 'AP 9 • Linggo 4',
      title: 'Quiz: AP 9 Linggo 4 — Pambansang Kaunlaran',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-4-q1',
          question_text: 'Ano ang sinusukat ng Gross Domestic Product (GDP)?',
          options: [
            'Bilang ng mamamayang nakapagtapos ng pag-aaral sa buong bansa',
            'Kabuuang ipon ng lahat ng pamilya sa mga bangko sa bansa',
            'Dami ng salaping ipinadadala ng mga Pilipino mula sa ibang bansa',
            'Halaga ng natapos na produkto at serbisyong nagawa sa loob ng bansa'
          ],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] GDP ang halaga ng produksiyon sa loob ng teritoryo ng bansa.'
        },
        {
          id: 'ap9-4-q2',
          question_text: 'Alin ang tatlong sangkap ng Human Development Index (HDI)?',
          options: [
            'Turismo, kalakalan, at industriya',
            'Kalusugan, edukasyon, at antas ng pamumuhay',
            'Presyo, sahod, at buwis',
            'Populasyon, lupa, at klima'
          ],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Ito ang batayan ng HDI: haba ng buhay, pag-aaral, at kita bawat tao.'
        },
        {
          id: 'ap9-4-q3',
          question_text: 'Ano ang buhay na inilalarawan ng AmBisyon Natin 2040?',
          options: [
            'Malaya, Mayaman, at Makabago',
            'Masaya, Malusog, at Matalino',
            'Matatag, Maginhawa, at Panatag',
            'Mabilis, Maunlad, at Moderno'
          ],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Ito ang opisyal na paglalarawan ng bisyon para sa taong 2040.'
        },
        {
          id: 'ap9-4-q4',
          question_text: 'Aling dokumento ang nagsisilbing gabay ng bawat administrasyon sa pagpapaunlad ng bansa?',
          options: [
            'Philippine Development Plan',
            'General Appropriations Act',
            'Labor Code of the Philippines',
            'Consumer Act of the Philippines'
          ],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Nakaayon ang PDP sa pangmatagalang bisyon ng AmBisyon Natin 2040.'
        },
        {
          id: 'ap9-4-q5',
          question_text: 'Sa AmBisyon Natin 2040, aling haligi ang tumutukoy sa pagkakaroon ng ipon at proteksiyon sa sakit at sakuna?',
          options: ['Matatag', 'Maginhawa', 'Panatag', 'Masagana'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Ang panatag na buhay ay may kahandaan at seguridad para sa hinaharap.'
        },
        {
          id: 'ap9-4-q6',
          question_text: 'Mula ₱10 trilyon, naging ₱10.6 trilyon ang GDP ng isang bansa. Ilang porsiyento ang paglago?',
          options: ['0.6%', '6%', '10.6%', '16%'],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] (10.6 − 10) ÷ 10 × 100 = 6%.'
        },
        {
          id: 'ap9-4-q7',
          question_text: 'Lumago ang GDP ngunit dumami rin ang mahihirap. Ano ang pinakamalamang na paliwanag?',
          options: [
            'Mali ang kuwenta dahil laging sabay bumubuti ang dalawa',
            'Bumaba ang halaga ng mga produktong nagawa sa bansa',
            'Walang kaugnayan ang kita ng bansa sa buhay ng tao',
            'Iilan lamang ang nakinabang sa paglago ng ekonomiya'
          ],
          correct_index: 3,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Hindi ipinakikita ng GDP kung paano nahahati ang kita.'
        },
        {
          id: 'ap9-4-q8',
          question_text: 'Kumikita sa Dubai ang isang Pilipinang nars na residente pa rin ng Pilipinas. Saan higit na naipakikita ang kinikita niya roon?',
          options: ['Sa GNI ng Pilipinas', 'Sa GDP ng Pilipinas', 'Sa HDI ng Dubai lamang', 'Sa badyet ng lokal na pamahalaan'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Isinasama ng GNI ang kita ng mga residente mula sa labas ng bansa; ang GDP ay para sa nagawa sa loob.'
        },
        {
          id: 'ap9-4-q9',
          question_text: 'Aling proyekto ng SSLG ang pinakaakma sa layuning "Maginhawa" na buhay para sa komunidad?',
          options: [
            'Paligsahan sa pinakamagarang kasuotan tuwing buwan',
            'Gulayan na nagbibigay ng pagkain sa mga kapos na pamilya',
            'Pagpapalit ng kulay ng mga dingding sa opisina',
            'Pagbili ng mamahaling tropeo para sa mga opisyal'
          ],
          correct_index: 1,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] Ang maginhawang buhay ay malaya sa gutom at kahirapan.'
        },
        {
          id: 'ap9-4-q10',
          question_text: 'Nais mong makatulong sa kaunlaran bilang estudyante sa Grade 9. Alin ang may pinakamatagal na epekto?',
          options: [
            'Magtapos ng pag-aaral at magturo sa nakababatang bata',
            'Maghintay na lamang ng bagong programa ng pamahalaan',
            'Mag-post ng reklamo online nang walang mungkahing solusyon',
            'Huminto sa pag-aaral para makabili agad ng mga gusto'
          ],
          correct_index: 0,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Edukasyon at kasanayan ang nagpapalakas sa kakayahan ng tao at ng bansa.'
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
      quarter: 3,
      week_label: 'Linggo 5',
      title: 'Aralin 5: Sektor ng Agrikultura',
      key_terms: 'Agrikultura, Paghahalaman, Paghahayupan, Pangingisda, Paggugubat, Repormang Agraryo, Farm-to-Market Roads, Crop Insurance',
      content: '• Ang agrikultura ang pinagmumulan ng pagkain at hilaw na materyales ng bansa.\n• Apat na sub-sektor: paghahalaman, paghahayupan, pangingisda, at paggugubat.\n• Mga 9% ng GDP ang galing dito (2025), ngunit halos 1 sa bawat 5 manggagawa ang umaasa rito (Oktubre 2026).\n• Mga hamon: kulang na irigasyon at teknolohiya, mahal na binhi at pataba, mababang kita, at epekto ng climate change.\n• Mga tugon: repormang agraryo, modernisasyon, pautang, crop insurance, at farm-to-market roads.',
      is_unlocked: false,
      sort_order: 5,
      slides: [
        {
          id: 'ap9-5-s1',
          template: 'concept',
          title: 'Sino ang Nasa Likod ng Kanin Mo?',
          subtitle: 'Linggo 5 • Simulan Natin',
          bullets: [
            'Bago umabot sa plato mo ang kanin, ilang tao kaya ang humawak dito? Magsimula sa magsasaka.',
            'Layunin 1: Matukoy ang apat na sub-sektor ng agrikultura at ang ambag ng bawat isa.',
            'Layunin 2: Masuri kung bakit marami pa ring magsasaka ang mahirap.',
            'Layunin 3: Makapagmungkahi ng tugon na makatutulong sa magsasaka at mangingisda.'
          ]
        },
        {
          id: 'ap9-5-s2',
          template: 'concept',
          title: 'Bakit Mahalaga ang Agrikultura?',
          subtitle: 'Pinagmumulan ng Buhay',
          bullets: [
            'Dito galing ang pagkain ng bansa at ang hilaw na materyales ng mga pabrika.',
            'Nagbibigay ito ng hanapbuhay sa kanayunan at ng mga produktong iniluluwas, tulad ng niyog at saging.',
            'Mga 9% lang ng GDP ang ambag nito (2025), pero halos 1 sa bawat 5 may trabaho ang nasa sektor na ito (Oktubre 2026). Datos ng PSA.'
          ]
        },
        {
          id: 'ap9-5-s3',
          template: 'organizer',
          title: 'Concept Map: 4 na Sub-sektor',
          subtitle: 'Mga Sangay ng Produksiyon',
          organizer_center: 'Agrikultura',
          organizer_nodes: [
            { label: 'Paghahalaman', detail: 'Palay, mais, niyog, tubo, gulay, at prutas.' },
            { label: 'Paghahayupan', detail: 'Baboy, baka, kambing, manok, at itik.' },
            { label: 'Pangingisda', detail: 'Huli sa dagat at ilog, at alaga sa palaisdaan.' },
            { label: 'Paggugubat', detail: 'Kahoy, rattan, at iba pang yamang-gubat na dapat pangalagaan.' }
          ]
        },
        {
          id: 'ap9-5-s4',
          template: 'hotspot',
          title: 'Mapa: Saan Galing ang Pagkain Natin?',
          subtitle: 'I-tap ang Bawat Lugar',
          image_data: '/lessons/ap9-mapa-agrikultura.svg',
          image_caption: 'Mapa ng Pilipinas na may mga kilalang lugar ng agrikultura',
          hotspots: [
            {
              x: 37.2,
              y: 25.3,
              label: 'Nueva Ecija: palay',
              detail: 'Tinatawag na rice granary ng Pilipinas dahil sa lawak ng mga palayan nito.'
            },
            {
              x: 28.3,
              y: 19.6,
              label: 'Pangasinan: bangus',
              detail: 'Kilala sa bangus, lalo na ang Dagupan. Kabilang ito sa pangingisda.'
            },
            {
              x: 51.7,
              y: 58.9,
              label: 'Negros Occidental: tubo',
              detail: 'Galing sa tubo ang asukal na ginagamit sa bahay at pabrika.'
            },
            { x: 65.5, y: 74, label: 'Bukidnon: pinya', detail: 'Nasa Northern Mindanao, ang rehiyong nangunguna sa pinya.' },
            {
              x: 73.8,
              y: 80.5,
              label: 'Davao: saging',
              detail: 'Nangunguna ang rehiyon sa saging. Marami rito ang iniluluwas sa ibang bansa.'
            },
            { x: 25.9, y: 92, label: 'Tawi-Tawi: seaweed', detail: 'Ginagamit ang seaweed sa pagkain, gamot, at kosmetiko.' }
          ]
        },
        {
          id: 'ap9-5-s5',
          template: 'flashcards',
          title: 'Flashcards: Salita ng Sakahan',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            {
              front: 'Repormang Agraryo',
              back: 'Pamamahagi ng lupa sa mga magsasakang walang sariling lupang sinasaka, kasama ang suporta.'
            },
            { front: 'Irigasyon', back: 'Sistema ng pagpapatubig sa sakahan kahit tag-init.' },
            { front: 'Crop Insurance', back: 'Segurong nagbabayad kapag nasira ang pananim dahil sa kalamidad o peste.' },
            { front: 'Farm-to-Market Road', back: 'Kalsadang nagdurugtong sa sakahan at pamilihan.' },
            { front: 'Middleman', back: 'Bumibili sa magsasaka at nagbebenta sa susunod na mamimili.' },
            { front: 'Kooperatiba', back: 'Samahang pag-aari ng mga kasapi na sama-samang bumibili at nagbebenta.' }
          ],
          glossary: [
            { front: 'El Niño', back: 'Kalagayan ng klima na karaniwang nagdudulot ng tagtuyot sa Pilipinas.' },
            { front: 'Kopra', back: 'Pinatuyong laman ng niyog na pinagkukunan ng langis.' },
            { front: 'Aquaculture', back: 'Pag-aalaga ng isda at iba pang yamang-tubig.' },
            { front: 'Bakawan', back: 'Punong tumutubo sa baybayin na humaharang sa alon at tirahan ng isda.' },
            { front: 'Trader', back: 'Negosyanteng bumibili ng ani at nagbebenta nito sa iba.' },
            { front: 'Suplay', back: 'Dami ng produktong handang ibenta.' },
            { front: 'Share Tenancy', back: 'Lumang sistema kung saan hinahati ang ani sa magsasaka at may-ari ng lupa.' }
          ]
        },
        {
          id: 'ap9-5-s6',
          template: 'sorter',
          title: 'Laro: Anong Sub-sektor Ito?',
          subtitle: 'Uriin ang Gawain',
          sorter_buckets: ['Paghahalaman', 'Paghahayupan', 'Pangingisda', 'Paggugubat'],
          sorter_items: [
            { bucket: 0, text: 'Nag-aani ng palay si Mang Ruben sa Nueva Ecija', why: 'Pagtatanim ng palay ito.' },
            { bucket: 2, text: 'Nag-aalaga ng bangus sa palaisdaan sa Dagupan', why: 'Kasama sa pangingisda ang aquaculture.' },
            { bucket: 1, text: 'Nagpaparami ng manok para sa karne at itlog', why: 'Pag-aalaga ito ng hayop.' },
            { bucket: 3, text: 'Nangunguha ng rattan nang may pahintulot', why: 'Produkto ito ng gubat.' },
            { bucket: 0, text: 'Nagtatanim ng niyog para sa kopra', why: 'Pananim ang niyog.' },
            { bucket: 2, text: 'Nag-aalaga ng seaweed sa Tawi-Tawi', why: 'Yamang-dagat ito na kabilang sa pangingisda.' }
          ]
        },
        {
          id: 'ap9-5-s7',
          template: 'comparison',
          title: 'Mga Hamon vs. Mga Tugon',
          subtitle: 'Suliranin at Solusyon',
          comparison_left: {
            heading: 'Mga Hamon',
            points: [
              'Kulang na irigasyon at makinarya',
              'Mahal na binhi, pataba, at krudo',
              'Mababang bili sa ani',
              'Bagyo, tagtuyot, at peste'
            ]
          },
          comparison_right: {
            heading: 'Mga Tugon',
            points: [
              'Patubig at modernong kagamitan',
              'Pautang na mababa ang interes at tulong sa binhi',
              'Kooperatiba at direktang bentahan',
              'Crop insurance at binhing matibay sa klima'
            ]
          }
        },
        {
          id: 'ap9-5-s8',
          template: 'timeline',
          title: 'Kasaysayan ng Repormang Agraryo',
          subtitle: 'Mula Kasama Hanggang May-ari',
          timeline_events: [
            {
              when: '1963',
              title: 'Agricultural Land Reform Code',
              detail: 'Sa ilalim ng RA 3844, tinapos ng batas ang share tenancy, ang hatian ng ani ng magsasaka at may-ari ng lupa.'
            },
            {
              when: '1972',
              title: 'Presidential Decree No. 27',
              detail: 'Nakatuon sa mga nagsasaka ng palay at mais na walang sariling lupa.'
            },
            {
              when: '1988',
              title: 'Comprehensive Agrarian Reform Law',
              detail: 'Pinalawak ng RA 6657 ang saklaw ng reporma sa iba pang lupang agrikultural.'
            },
            {
              when: '2009',
              title: 'Pagpapalawig ng programa',
              detail: 'Pinalawig ng RA 9700 ang pamamahagi ng lupa at pinalakas ang suporta sa mga magsasaka.'
            },
            {
              when: '2023',
              title: 'New Agrarian Emancipation Act',
              detail: 'Pinatawad ng RA 11953 ang utang ng mga benepisyaryo para sa lupang ipinagkaloob sa kanila.'
            }
          ]
        },
        {
          id: 'ap9-5-s9',
          template: 'beforeafter',
          title: 'Ang Daan Papuntang Palengke',
          subtitle: 'I-drag para Ihambing',
          before_image: '/lessons/ap9-daan-bago.svg',
          after_image: '/lessons/ap9-daan-pagkatapos.svg',
          before_label: 'Baku-bakong daan',
          after_label: 'Farm-to-market road',
          callout_text: 'Tingnan ang ani, ang trak, at ang mukha ng magsasaka. Paano binago ng kalsada ang kita niya?'
        },
        {
          id: 'ap9-5-s10',
          template: 'steps',
          title: 'Kuwentahin Natin: Ang Halaga ng Maayos na Daan',
          subtitle: 'Halimbawang Numero Lamang',
          bullets: [
            'May 1,000 kilong kamatis si Mang Ruben na mabibili sa ₱20 bawat kilo: ₱20,000 ang inaasahan niya.',
            'Dahil baku-bako ang daan, nasira ang 20% o 200 kilo.',
            '800 kilo na lang ang naibenta: 800 × ₱20 = ₱16,000.',
            '₱4,000 ang nawala. Malaking tulong ang isang farm-to-market road.'
          ],
          reveal: true
        },
        {
          id: 'ap9-5-s11',
          template: 'concept',
          title: 'Climate Change sa Bukid at Dagat',
          subtitle: 'Bakit Kailangan ang Kahandaan?',
          bullets: [
            'Sinisira ng malalakas na bagyo ang palayan, bangka, at palaisdaan.',
            'Kapag El Niño, kulang ang tubig, bumababa ang ani, at maaaring tumaas ang presyo ng pagkain.',
            'Tugon: binhing matibay sa baha o tagtuyot, tamang iskedyul ng pagtatanim, at pangangalaga sa gubat at bakawan.'
          ]
        },
        {
          id: 'ap9-5-s12',
          template: 'timeline',
          title: 'Sundan ang Presyo ng Kamatis',
          subtitle: 'Halimbawang Presyo Bawat Kilo',
          timeline_events: [
            {
              when: 'Bukid',
              title: 'Magsasaka',
              detail: 'Siya ang nagtanim at sumalo sa panganib ng bagyo at peste.',
              value: '₱20'
            },
            { when: 'Biyahe', title: 'Trader', detail: 'Bumili ng ani, nagbayad ng krudo, at nagdala sa lungsod.', value: '₱35' },
            {
              when: 'Bagsakan',
              title: 'Wholesaler',
              detail: 'Nag-imbak at nagbenta nang maramihan sa mga tindera.',
              value: '₱45'
            },
            {
              when: 'Palengke',
              title: 'Mamimili',
              detail: 'Ikaw ang nagbayad ng pinakamataas na presyo. Kapag direkta ang bentahan, mas malaki ang napupunta sa magsasaka.',
              value: '₱60'
            }
          ]
        },
        {
          id: 'ap9-5-s13',
          template: 'scenario',
          title: 'Pulong ng mga Magsasaka',
          subtitle: 'Magpasya',
          scenario_text: 'Sobra ang ani ng repolyo sa inyong bayan. ₱5 bawat kilo lang ang alok ng trader, mas mababa pa sa puhunan. Kapitan ka ng barangay. Ano ang itutulong mo?',
          scenario_choices: [
            {
              text: 'Sabihan silang itapon na lang ang ani.',
              feedback: 'Nasayang ang pagkain at pagod, at mananatili ang utang nila.'
            },
            {
              text: 'Ipagbawal sa kanila ang pagtatanim sa susunod na taon.',
              feedback: 'Mawawalan sila ng hanapbuhay, at maaaring magkulang naman ang suplay.'
            },
            {
              text: 'Tulungan silang bumuo ng kooperatiba at ikonekta sa mga pamilihan at paaralan.',
              feedback: 'Mas malakas silang makipag-usap sa presyo kapag sama-sama, at may direktang mabebentahan.',
              is_best: true
            }
          ]
        },
        {
          id: 'ap9-5-s14',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'Maliit ang ambag ng agrikultura sa GDP pero malaki ang bahagi nito sa bilang ng manggagawa. Ano ang ipinahihiwatig nito?',
          scenario_choices: [
            {
              text: 'Mababa ang karaniwang kita o produksiyon ng bawat manggagawa rito.',
              feedback: 'Tama. Kaya mahalaga ang makinarya, patubig, at mas maayos na presyo.',
              is_best: true
            },
            {
              text: 'Kaunti lang ang umaasa sa agrikultura.',
              feedback: 'Baligtad. Marami ang umaasa rito, halos isa sa bawat limang may trabaho.'
            },
            {
              text: 'Hindi na kailangan ang sektor na ito.',
              feedback: 'Dito galing ang pagkain at hilaw na materyales. Hindi lang GDP ang sukatan ng halaga.'
            }
          ]
        },
        {
          id: 'ap9-5-s15',
          template: 'callout',
          title: 'Mahalagang Aral',
          subtitle: 'Buod ng Linggo 5',
          callout_text: 'Walang pagkain kung walang magsasaka at mangingisda. Bumili ng lokal, huwag magsayang ng pagkain, at suportahan ang patas na presyo para sa kanila.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-5',
      week_label: 'AP 9 • Linggo 5',
      title: 'Quiz: AP 9 Linggo 5 — Sektor ng Agrikultura',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-5-q1',
          question_text: 'Alin ang HINDI sub-sektor ng agrikultura?',
          options: ['Paghahayupan', 'Pagmamanupaktura', 'Pangingisda', 'Paggugubat'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Kabilang ang pagmamanupaktura sa sektor ng industriya.'
        },
        {
          id: 'ap9-5-q2',
          question_text: 'Saang sub-sektor kabilang ang pag-aalaga ng bangus sa palaisdaan?',
          options: ['Paghahalaman', 'Paghahayupan', 'Pangingisda', 'Paggugubat'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Bahagi ng pangingisda ang aquaculture o pag-aalaga ng isda.'
        },
        {
          id: 'ap9-5-q3',
          question_text: 'Ano ang tawag sa segurong tumutulong kapag nasira ng kalamidad ang pananim?',
          options: ['Crop insurance', 'Excise tax', 'Microfinance', 'Rediscounting'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Binabayaran ng crop insurance ang bahagi ng pagkalugi ng magsasaka.'
        },
        {
          id: 'ap9-5-q4',
          question_text: 'Ano ang layunin ng repormang agraryo?',
          options: [
            'Mailipat ang lahat ng sakahan sa mga dayuhang kompanya',
            'Mapalitan ng mga subdibisyon ang mga bukid sa lalawigan',
            'Mapataas ang buwis ng maliliit na magsasaka sa kanayunan',
            'Maipamahagi ang lupa sa mga magsasakang walang sariling lupa'
          ],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Kasama rin dito ang suporta para maging produktibo ang lupa.'
        },
        {
          id: 'ap9-5-q5',
          question_text: 'Ano ang pangunahing ambag ng agrikultura sa sektor ng industriya?',
          options: ['Serbisyong pinansiyal', 'Makinarya at piyesa', 'Koneksiyon sa internet', 'Hilaw na materyales'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Halimbawa, niyog para sa langis at tubo para sa asukal.'
        },
        {
          id: 'ap9-5-q6',
          question_text: 'May 500 kilong gulay na ₱30 bawat kilo. Nasira ang 10% dahil sa baku-bakong daan. Magkano ang nawalang benta?',
          options: ['₱150', '₱1,500', '₱3,000', '₱13,500'],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] 10% ng 500 kilo ay 50 kilo; 50 × ₱30 = ₱1,500.'
        },
        {
          id: 'ap9-5-q7',
          question_text: 'Ilang buwang tagtuyot ang nagpababa sa ani ng palay. Ano ang malamang na mangyari kung hindi nagbago ang demand?',
          options: [
            'Tataas ang presyo ng bigas dahil kumonti ang suplay',
            'Bababa ang presyo ng bigas dahil kumonti ang suplay',
            'Mananatili ang presyo dahil pareho ang dami ng mamimili',
            'Lalaki ang kita ng lahat ng magsasaka sa buong bansa'
          ],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Kapag bumaba ang suplay at hindi ang demand, tumataas ang presyo.'
        },
        {
          id: 'ap9-5-q8',
          question_text: 'Bakit mas may lakas ang mga magsasaka kapag bumuo ng kooperatiba?',
          options: [
            'Hindi na nila kailangang magtanim at mag-ani bawat taon',
            'Nawawala ang lahat ng panganib mula sa bagyo at peste',
            'Sama-sama silang nakikipagkasundo sa presyo at puhunan',
            'Nagiging pag-aari ng pamahalaan ang lahat ng ani nila'
          ],
          correct_index: 2,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] Mas malaking dami ng ani ang nagbibigay sa kanila ng mas matibay na posisyon.'
        },
        {
          id: 'ap9-5-q9',
          question_text: 'Nais tumulong ng klase ninyo sa mga magsasaka sa bayan. Alin ang pinakapraktikal at direktang tulong?',
          options: [
            'Himukin ang mga pamilya na bumili lamang ng imported',
            'Mag-post ng litrato ng bukid at hindi na sundan ito',
            'Mag-organisa ng bentahan ng lokal na gulay sa paaralan',
            'Hilingin sa mga magsasaka na ipamigay ang kanilang ani'
          ],
          correct_index: 2,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] May direktang kita ang magsasaka at may sariwang pagkain ang paaralan.'
        },
        {
          id: 'ap9-5-q10',
          question_text: 'Mga 9% ng GDP ngunit halos 20% ng manggagawa ang nasa agrikultura. Aling patakaran ang pinakatuwirang tugon dito?',
          options: [
            'Dagdag na buwis sa binhi at pataba para lumaki ang kita ng estado',
            'Pagsasara ng mga sakahan para lumipat ang lahat sa lungsod',
            'Pagbabawal sa pagbebenta ng ani sa labas ng sariling bayan',
            'Makinarya at patubig para tumaas ang ani ng bawat manggagawa'
          ],
          correct_index: 3,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Mababang produktibidad bawat manggagawa ang problema, kaya kagamitan at patubig ang tugon.'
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
      quarter: 3,
      week_label: 'Linggo 6',
      title: 'Aralin 6: Sektor ng Industriya',
      key_terms: 'Industriya, Pagmimina, Pagmamanupaktura, Konstruksiyon, Utilities, MSMEs, Finished Goods, Value-Added',
      content: '• Pinoproseso ng industriya ang hilaw na materyales upang maging tapos na produkto na mas mataas ang halaga.\n• Apat na sub-sektor: pagmimina, pagmamanupaktura, konstruksiyon, at utilities.\n• Mga 27% ng GDP ng Pilipinas ang galing sa industriya (2025).\n• Halos lahat ng negosyo sa bansa ay MSME (99.6%), at sila ang nagbibigay ng mga dalawa sa bawat tatlong trabaho sa mga establisimyento (2023).\n• Mga tugon: mas murang kuryente at logistika, puhunan at pagsasanay sa MSMEs, at mas mataas na kalidad ng gawang-Pilipino.',
      is_unlocked: false,
      sort_order: 6,
      slides: [
        {
          id: 'ap9-6-s1',
          template: 'concept',
          title: 'Ang Paglalakbay ng Isang Upuan',
          subtitle: 'Linggo 6 • Simulan Natin',
          bullets: [
            'Tingnan ang inuupuan mo. Dati itong puno, bakal, o plastik. Sino ang nagpabago nito?',
            'Layunin 1: Matukoy ang apat na sub-sektor ng industriya.',
            'Layunin 2: Maipaliwanag kung paano nadaragdagan ang halaga ng hilaw na materyales.',
            'Layunin 3: Masuri kung paano matutulungan ang maliliit na negosyo sa inyong lugar.'
          ]
        },
        {
          id: 'ap9-6-s2',
          template: 'concept',
          title: 'Ano ang Sektor ng Industriya?',
          subtitle: 'Mula Hilaw Tungong Yari',
          bullets: [
            'Pinoproseso nito ang hilaw na materyales mula sa bukid, dagat, gubat, at minahan upang maging tapos na produkto.',
            'Nagtatayo rin ito ng mga gusali at kalsada, at naghahatid ng kuryente at tubig.',
            'Mga 27% ng GDP ang ambag nito (2025), at mga 18% ng may trabaho ang narito (Oktubre 2026). Datos ng PSA.'
          ]
        },
        {
          id: 'ap9-6-s3',
          template: 'organizer',
          title: 'Concept Map: 4 na Sub-sektor',
          subtitle: 'Pangunahing Gawain',
          organizer_center: 'Sektor ng Industriya',
          organizer_nodes: [
            { label: 'Pagmimina', detail: 'Pagkuha ng mineral tulad ng nikel, tanso, at ginto.' },
            { label: 'Pagmamanupaktura', detail: 'Paggawa ng produkto sa pabrika o pagawaan.' },
            { label: 'Konstruksiyon', detail: 'Pagtatayo ng bahay, tulay, kalsada, at gusali.' },
            { label: 'Utilities', detail: 'Paghahatid ng kuryente, tubig, at gas.' }
          ]
        },
        {
          id: 'ap9-6-s4',
          template: 'hotspot',
          title: 'Mapa: Saan Ginagawa ang mga Ito?',
          subtitle: 'I-tap ang Bawat Lugar',
          image_data: '/lessons/ap9-mapa-industriya.svg',
          image_caption: 'Mapa ng Pilipinas na may mga kilalang lugar ng industriya',
          hotspots: [
            {
              x: 32.8,
              y: 7.5,
              label: 'Ilocos Norte: kuryente mula sa hangin',
              detail: 'Utilities. Malalakas ang hangin sa baybayin nito kaya may malalaking windmill.'
            },
            {
              x: 37.2,
              y: 33.5,
              label: 'Laguna: electronics',
              detail: 'Pagmamanupaktura. May mga pabrika rito ng piyesa para sa computer at cellphone.'
            },
            {
              x: 57.2,
              y: 57.6,
              label: 'Cebu: muwebles at barko',
              detail: 'Pagmamanupaktura. Kilala sa muwebles at paggawa ng barko.'
            },
            { x: 71, y: 64.6, label: 'Surigao: nikel', detail: 'Pagmimina. Ginagamit ang nikel sa stainless steel at baterya.' },
            {
              x: 43.8,
              y: 79.7,
              label: 'Zamboanga: sardinas',
              detail: 'Pagmamanupaktura. Dito ginagawa ang malaking bahagi ng de-latang sardinas ng bansa.'
            }
          ]
        },
        {
          id: 'ap9-6-s5',
          template: 'flashcards',
          title: 'Flashcards: Salita ng Pabrika',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'Hilaw na Materyales', back: 'Mga bagay mula sa kalikasan na hindi pa napoproseso.' },
            { front: 'Finished Goods', back: 'Mga produktong tapos na at handa nang ibenta.' },
            { front: 'Value-Added', back: 'Halagang nadaragdag sa produkto sa bawat yugto ng paggawa.' },
            { front: 'MSMEs', back: 'Micro, Small, and Medium Enterprises: maliliit at katamtamang negosyo.' },
            { front: 'Logistika', back: 'Pag-iimbak at paghahatid ng materyales at produkto.' },
            { front: 'Inobasyon', back: 'Bagong ideya o paraan na nagpapabuti sa produkto o paggawa.' }
          ],
          glossary: [
            { front: 'Nikel', back: 'Metal na ginagamit sa stainless steel at mga baterya.' },
            { front: 'Puhunan', back: 'Salapi o kagamitang ginagamit upang magnegosyo.' },
            { front: 'Imported', back: 'Galing sa ibang bansa.' },
            { front: 'Kopra', back: 'Pinatuyong laman ng niyog na pinagkukunan ng langis.' },
            { front: 'Konsultasyon', back: 'Pagpupulong upang marinig ang opinyon ng mga apektado.' },
            { front: 'Establisimyento', back: 'Lugar ng negosyo tulad ng tindahan, pabrika, o opisina.' }
          ]
        },
        {
          id: 'ap9-6-s6',
          template: 'venn',
          title: 'Venn: Agrikultura at Industriya',
          subtitle: 'Ano ang Pareho?',
          comparison_left: {
            heading: 'Agrikultura',
            points: ['Nagbibigay ng hilaw na materyales', 'Umaasa sa lupa, tubig, at klima', 'Hal. niyog, tubo, isda']
          },
          comparison_right: {
            heading: 'Industriya',
            points: ['Nagpoproseso ng hilaw na materyales', 'Umaasa sa makina, kuryente, at kasanayan', 'Hal. langis, asukal, sardinas']
          },
          comparison_both: ['Lumilikha ng trabaho at produkto', 'Kailangan ng puhunan at teknolohiya', 'Umaasa sa isa’t isa']
        },
        {
          id: 'ap9-6-s7',
          template: 'sorter',
          title: 'Laro: Anong Sub-sektor Ito?',
          subtitle: 'Uriin ang Gawain',
          sorter_buckets: ['Pagmimina', 'Pagmamanupaktura', 'Konstruksiyon', 'Utilities'],
          sorter_items: [
            {
              bucket: 1,
              text: 'Paggawa ng sardinas sa lata sa Zamboanga',
              why: 'Pinoproseso ang isda upang maging tapos na produkto.'
            },
            {
              bucket: 2,
              text: 'Pagtatayo ng tulay sa pagitan ng dalawang barangay',
              why: 'Konstruksiyon ang paggawa ng imprastruktura.'
            },
            { bucket: 0, text: 'Pagkuha ng nikel sa Surigao', why: 'Mineral ang kinukuha mula sa lupa.' },
            { bucket: 3, text: 'Paghahatid ng malinis na tubig sa mga bahay', why: 'Serbisyong utility ang tubig.' },
            { bucket: 1, text: 'Pananahi ng uniporme sa pagawaan sa Taytay', why: 'Ginagawang damit ang tela.' },
            { bucket: 3, text: 'Pagbuo ng kuryente mula sa hangin sa Ilocos Norte', why: 'Kuryente ang produkto nito.' }
          ]
        },
        {
          id: 'ap9-6-s8',
          template: 'steps',
          title: 'Kuwentahin Natin: Value-Added',
          subtitle: 'Halimbawang Numero Lamang',
          bullets: [
            'Bumili ang karpintero ng kahoy na nagkakahalaga ng ₱500.',
            'Ginamitan niya ito ng husay, oras, at kagamitan para gawing upuan.',
            'Naibenta ang upuan sa ₱2,000.',
            'Value-added: ₱2,000 − ₱500 = ₱1,500. Kung kahoy lang ang ibinenta, hindi kikitain ang ₱1,500 sa inyong lugar.'
          ],
          reveal: true
        },
        {
          id: 'ap9-6-s9',
          template: 'timeline',
          title: 'Mula Niyog Hanggang Sabon',
          subtitle: 'Halaga sa Bawat Yugto (Halimbawa Lamang)',
          timeline_events: [
            {
              when: 'Yugto 1',
              title: 'Buong niyog',
              detail: 'Ibinenta nang hilaw. Kaunti ang hakbang at kaunti ang trabaho.',
              value: '₱15'
            },
            { when: 'Yugto 2', title: 'Kopra', detail: 'Biniyak at pinatuyo. May dagdag na trabaho sa bukid.', value: '₱25' },
            {
              when: 'Yugto 3',
              title: 'Langis ng niyog',
              detail: 'Piniga at sinala sa pabrika. Kailangan na ng makina at kuryente.',
              value: '₱45'
            },
            {
              when: 'Yugto 4',
              title: 'Sabon',
              detail: 'May disenyo, tatak, at pakete. Dito pinakamalaki ang nadagdag na halaga.',
              value: '₱80'
            }
          ]
        },
        {
          id: 'ap9-6-s10',
          template: 'concept',
          title: 'Maliliit ngunit Malakas: Ang MSMEs',
          subtitle: 'Datos ng DTI at PSA, 2023',
          bullets: [
            '99.6% ng mga rehistradong establisimyento sa bansa ay MSME, mula panaderya hanggang talyer.',
            'Sila ang nagbibigay ng mga 67% ng trabaho sa mga establisimyento, o mga dalawa sa bawat tatlo.',
            'Kailangan nila ng abot-kayang puhunan, pagsasanay, at mas malawak na pamilihan para lumago.'
          ]
        },
        {
          id: 'ap9-6-s11',
          template: 'comparison',
          title: 'Mga Hamon vs. Mga Tugon',
          subtitle: 'Paano Mapalalakas ang Industriya?',
          comparison_left: {
            heading: 'Mga Hamon',
            points: [
              'Mahal na kuryente at transportasyon',
              'Kulang na puhunan at makabagong makina',
              'Kompetisyon ng murang imported',
              'Polusyon at pinsala sa kalikasan'
            ]
          },
          comparison_right: {
            heading: 'Mga Tugon',
            points: [
              'Mas maayos na enerhiya, kalsada, at daungan',
              'Pautang at pagsasanay para sa MSMEs',
              'Pagpapahusay ng kalidad at disenyo',
              'Mahigpit na pamantayan sa kapaligiran'
            ]
          }
        },
        {
          id: 'ap9-6-s12',
          template: 'scenario',
          title: 'Minahan sa Inyong Bayan',
          subtitle: 'Magpasya',
          scenario_text: 'May kompanyang gustong magmina malapit sa ilog ng inyong bayan. Nangako ito ng 300 trabaho. Nangangamba ang mga mangingisda na madumihan ang tubig. Miyembro ka ng sangguniang bayan. Ano ang gagawin mo?',
          scenario_choices: [
            {
              text: 'Aprubahan agad dahil kailangan ang trabaho.',
              feedback: 'Kung masira ang ilog, maaaring mas marami ang mawalan ng hanapbuhay kaysa sa mabigyan ng trabaho.'
            },
            {
              text: 'Humingi ng pag-aaral sa epekto sa kalikasan at magdaos ng konsultasyon bago bumoto.',
              feedback: 'Napakikinggan ang lahat at may batayang datos ang desisyon. Ito ang responsableng pag-unlad.',
              is_best: true
            },
            {
              text: 'Tanggihan nang walang pag-aaral o usapan.',
              feedback: 'Maaaring tama ang kutob mo, pero kailangan ng ebidensiya at ng boses ng komunidad.'
            }
          ]
        },
        {
          id: 'ap9-6-s13',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'Ang Bayan X ay nagbebenta ng sariwang mangga. Ang Bayan Y ay gumagawa ng dried mango mula sa sariling ani. Aling bayan ang malamang na mas maraming trabahong nalilikha sa bawat kilo ng mangga?',
          scenario_choices: [
            {
              text: 'Bayan X, dahil mas mabilis itong nagbebenta',
              feedback: 'Mas mabilis nga, pero kaunti ang hakbang at kaunti ang kailangang manggagawa.'
            },
            {
              text: 'Pareho lang, dahil pareho silang mangga',
              feedback: 'Magkaiba ang dami ng trabaho: may nagbabalat, nagpapatuyo, at nag-eempake sa Bayan Y.'
            },
            {
              text: 'Bayan Y, dahil pinoproseso pa nito ang mangga',
              feedback: 'Bawat hakbang ng pagpoproseso ay nagdaragdag ng halaga at ng trabaho.',
              is_best: true
            }
          ]
        },
        {
          id: 'ap9-6-s14',
          template: 'callout',
          title: 'Mahalagang Aral',
          subtitle: 'Buod ng Linggo 6',
          callout_text: 'Kapag dito pinoproseso ang sarili nating hilaw na materyales, dito rin naiiwan ang trabaho at kita. Tangkilikin ang gawang-Pilipino at pangalagaan ang kalikasang pinagkukunan nito.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-6',
      week_label: 'AP 9 • Linggo 6',
      title: 'Quiz: AP 9 Linggo 6 — Sektor ng Industriya',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-6-q1',
          question_text: 'Ano ang pangunahing gawain ng sektor ng industriya?',
          options: [
            'Gawing tapos na produkto ang hilaw na materyales',
            'Magtanim at mag-ani ng mga pangunahing pagkain',
            'Mangolekta ng buwis mula sa mga inaangkat na kalakal',
            'Magbigay ng serbisyong pinansiyal sa mga pamilya'
          ],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Pagpoproseso ang nagdaragdag ng halaga sa hilaw na materyales.'
        },
        {
          id: 'ap9-6-q2',
          question_text: 'Aling sub-sektor ang naghahatid ng kuryente, tubig, at gas?',
          options: ['Pagmimina', 'Konstruksiyon', 'Pagmamanupaktura', 'Utilities'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Utilities ang tawag sa mga batayang serbisyong ito.'
        },
        {
          id: 'ap9-6-q3',
          question_text: 'Ano ang ibig sabihin ng MSMEs?',
          options: [
            'Mining, Steel, and Manufacturing Estates',
            'Market Sales and Monetary Exchanges',
            'Micro, Small, and Medium Enterprises',
            'Major Service and Merchant Enterprises'
          ],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Maliliit at katamtamang negosyo ang bumubuo sa halos lahat ng establisimyento sa bansa.'
        },
        {
          id: 'ap9-6-q4',
          question_text: 'Ano ang tawag sa halagang nadaragdag sa produkto habang pinoproseso ito?',
          options: ['Excise tax', 'Value-added', 'Overhead', 'Interes'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Halimbawa, ang kahoy na ginawang upuan ay may mas mataas na halaga.'
        },
        {
          id: 'ap9-6-q5',
          question_text: 'Ang pagtatayo ng paaralan at tulay ay kabilang sa aling sub-sektor?',
          options: ['Utilities', 'Konstruksiyon', 'Pagmimina', 'Pagmamanupaktura'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Konstruksiyon ang gumagawa ng mga gusali at imprastruktura.'
        },
        {
          id: 'ap9-6-q6',
          question_text: 'Bumili ang panadero ng sangkap na ₱800 at naibenta ang tinapay sa kabuuang ₱2,300. Magkano ang value-added?',
          options: ['₱800', '₱2,300', '₱1,500', '₱3,100'],
          correct_index: 2,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] ₱2,300 − ₱800 = ₱1,500 ang halagang nadagdag.'
        },
        {
          id: 'ap9-6-q7',
          question_text: 'Bakit mas kapaki-pakinabang sa bansa na magluwas ng langis ng niyog kaysa kopra lamang?',
          options: [
            'Mas mataas ang halaga nito at may trabahong nalilikha sa pagpoproseso',
            'Mas mabigat ito kaya mas malaki ang bayad sa paghahatid sa ibang bansa',
            'Hindi na kailangan ng mga magniniyog kapag may pabrika na ng langis',
            'Wala nang bumibili ng kopra sa kahit saang pamilihan sa buong mundo'
          ],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Ang pagpoproseso sa loob ng bansa ay nagdaragdag ng kita at trabaho.'
        },
        {
          id: 'ap9-6-q8',
          question_text: 'Tumaas ang singil sa kuryente. Ano ang malamang na epekto nito sa mga pabrika?',
          options: [
            'Bababa ang gastos sa produksiyon at dadami ang manggagawa',
            'Walang magiging epekto dahil hindi ito hilaw na materyales',
            'Mapapalitan agad ng ibang bansa ang lahat ng kanilang makina',
            'Tataas ang gastos sa produksiyon at maaaring tumaas ang presyo'
          ],
          correct_index: 3,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Kuryente ang nagpapatakbo sa makina, kaya bahagi ito ng gastos sa bawat produkto.'
        },
        {
          id: 'ap9-6-q9',
          question_text: 'May planong pabrika sa tabi ng ilog ng barangay. Alin ang pinakamakatarungang unang hakbang?',
          options: [
            'Simulan agad ang pagtatayo bago pa magreklamo ang iba',
            'Pag-aralan ang epekto at konsultahin ang mga residente',
            'Pumili ng mga residenteng pabor at sila lamang ang tanungin',
            'Ipaubaya ang buong pasya sa kompanyang magtatayo nito'
          ],
          correct_index: 1,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] Kailangang timbangin ang trabaho, kalusugan, at kalikasan kasama ang mga apektado.'
        },
        {
          id: 'ap9-6-q10',
          question_text: 'Gumagawa ng bag mula sa bayong ang kapitbahay mo ngunit mahina ang benta. Aling tulong ang pinakamakapagpapalago sa negosyo niya?',
          options: [
            'Payuhan siyang magsara at mag-angkat na lang ng bag',
            'Hikayatin siyang babaan ang kalidad para makatipid',
            'Hilingin sa kaniyang ipamigay ang lahat ng paninda',
            'Tulungan siyang pagandahin ang disenyo at magbenta online'
          ],
          correct_index: 3,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Kalidad, disenyo, at mas malawak na pamilihan ang nagpapalago sa MSME.'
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
      quarter: 3,
      week_label: 'Linggo 7',
      title: 'Aralin 7: Sektor ng Paglilingkod (Service Sector)',
      key_terms: 'Sektor ng Paglilingkod, Kalakalan, Pananalapi, Real Estate, Turismo, IT-BPM, Labor Code, TESDA',
      content: '• Ang sektor ng paglilingkod ay nagbibigay ng serbisyo sa halip na pisikal na produkto.\n• Kabilang dito ang kalakalan, transportasyon, komunikasyon, pananalapi, real estate, edukasyon, kalusugan, turismo, at IT-BPM.\n• Ito ang pinakamalaki: mga 64% ng GDP (2025) at mga 63% ng may trabaho (Oktubre 2026).\n• Pinoprotektahan ng Labor Code ang mga manggagawa; TESDA ang nagsasanay sa teknikal na kasanayan.\n• Mga hamon: mababang sahod, kontraktuwalisasyon, paglabas ng mga propesyonal, at epekto ng AI at automation.',
      is_unlocked: false,
      sort_order: 7,
      slides: [
        {
          id: 'ap9-7-s1',
          template: 'concept',
          title: 'Ilang Serbisyo ang Ginamit Mo Ngayon?',
          subtitle: 'Linggo 7 • Simulan Natin',
          bullets: [
            'Sumakay ka ba ng jeep, nag-load, bumili sa tindahan, o nakinig sa guro? Serbisyo ang lahat ng iyan.',
            'Layunin 1: Matukoy ang mga bahagi ng sektor ng paglilingkod.',
            'Layunin 2: Maipaliwanag kung bakit ito ang pinakamalaking sektor sa bansa.',
            'Layunin 3: Malaman ang mga karapatan ng manggagawa at ang mga kasanayang kailangan mo sa hinaharap.'
          ]
        },
        {
          id: 'ap9-7-s2',
          template: 'concept',
          title: 'Ano ang Sektor ng Paglilingkod?',
          subtitle: 'Serbisyo, Hindi Produkto',
          bullets: [
            'Kasanayan, oras, at kaalaman ang ibinebenta rito sa halip na pisikal na produkto.',
            'Ito ang pinakamalaking sektor: mga 64% ng GDP (2025) at mga 63% ng may trabaho (Oktubre 2026). Datos ng PSA.',
            'Ito ang nag-uugnay sa bukid, pabrika, at mamimili sa pamamagitan ng transportasyon, kalakalan, at bangko.'
          ]
        },
        {
          id: 'ap9-7-s3',
          template: 'organizer',
          title: 'Concept Map: Mga Bahagi ng Service Sector',
          subtitle: 'Malawak na Saklaw',
          organizer_center: 'Paglilingkod',
          organizer_nodes: [
            { label: 'Kalakalan & Transportasyon', detail: 'Tindahan, palengke, jeep, barko, at delivery.' },
            { label: 'Pananalapi & Real Estate', detail: 'Bangko, insurance, at pagpapaupa.' },
            { label: 'Publiko & Propesyonal', detail: 'Guro, nars, pulis, inhinyero, at kawani ng pamahalaan.' },
            { label: 'Turismo & IT-BPM', detail: 'Hotel, tour guide, call center, at software.' }
          ]
        },
        {
          id: 'ap9-7-s4',
          template: 'venn',
          title: 'Venn: Industriya at Paglilingkod',
          subtitle: 'Ano ang Pareho?',
          comparison_left: { heading: 'Industriya', points: ['Nahahawakan ang ginagawa', 'Puwedeng iimbak bago ibenta', 'Hal. sapatos, de-lata'] },
          comparison_right: {
            heading: 'Paglilingkod',
            points: ['Nararanasan o napakikinabangan', 'Ginagawa habang ibinibigay', 'Hal. pagtuturo, paggupit']
          },
          comparison_both: [
            'Kumikita at lumilikha ng trabaho',
            'Protektado ng Labor Code ang mga empleyado',
            'Kailangan ng kasanayan at teknolohiya'
          ]
        },
        {
          id: 'ap9-7-s5',
          template: 'sorter',
          title: 'Laro: Produkto o Serbisyo?',
          subtitle: 'Aling Sektor?',
          sorter_buckets: ['Industriya', 'Paglilingkod'],
          sorter_items: [
            { bucket: 1, text: 'Paggupit ng buhok sa barberya', why: 'Kasanayan at oras ng barbero ang binabayaran.' },
            { bucket: 0, text: 'Paggawa ng sapatos sa Marikina', why: 'Nahahawakan ang produkto.' },
            { bucket: 1, text: 'Paghahatid ng pagkain ng isang rider', why: 'Serbisyong transportasyon ito.' },
            { bucket: 1, text: 'Pagsagot sa tawag ng kostumer sa call center', why: 'Bahagi ito ng IT-BPM.' },
            {
              bucket: 0,
              text: 'Pagpapatayo ng bagong ospital',
              why: 'Konstruksiyon ang pagtatayo; serbisyo na kapag ginagamot ang pasyente.'
            },
            { bucket: 1, text: 'Pagpapautang ng bangko sa maliit na negosyo', why: 'Serbisyong pinansiyal ito.' }
          ]
        },
        {
          id: 'ap9-7-s6',
          template: 'flashcards',
          title: 'Flashcards: Karapatan at Kasanayan',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'Labor Code', back: 'Pangunahing batas na nangangalaga sa karapatan ng mga manggagawa.' },
            { front: 'DOLE', back: 'Department of Labor and Employment: dito lumalapit kapag may paglabag sa paggawa.' },
            { front: 'TESDA', back: 'Ahensiya para sa teknikal at bokasyonal na pagsasanay.' },
            { front: '13th Month Pay', back: 'Dagdag na bayad sa manggagawa na ibinibigay bago matapos ang taon.' },
            { front: 'IT-BPM', back: 'Information Technology and Business Process Management, tulad ng call center at software.' },
            { front: 'Brain Drain', back: 'Pag-alis ng mga propesyonal upang magtrabaho sa ibang bansa.' }
          ],
          glossary: [
            { front: 'Automation', back: 'Paggamit ng makina o software sa gawaing dating tao ang gumagawa.' },
            { front: 'Overtime', back: 'Trabahong lampas sa walong oras sa isang araw.' },
            { front: 'Portfolio', back: 'Koleksiyon ng mga proyekto at sertipikong nagpapakita ng kakayahan mo.' },
            { front: 'Employer', back: 'Tao o kompanyang nagpapatrabaho at nagpapasahod.' },
            { front: 'Insurance', back: 'Kasunduang magbabayad kapag may sakit, aksidente, o pagkawala.' }
          ]
        },
        {
          id: 'ap9-7-s7',
          template: 'timeline',
          title: 'Mga Batas para sa Manggagawa',
          subtitle: 'I-drag ang Kasaysayan',
          timeline_events: [
            {
              when: '1974',
              title: 'Labor Code',
              detail: 'Tinipon ng PD 442 ang mga batas tungkol sa sahod, oras, at kondisyon ng paggawa.'
            },
            { when: '1975', title: '13th Month Pay', detail: 'Itinakda ng PD 851 ang dagdag na bayad bago matapos ang taon.' },
            {
              when: '1994',
              title: 'TESDA',
              detail: 'Itinatag ng RA 7796 ang ahensiya para sa teknikal at bokasyonal na pagsasanay.'
            },
            {
              when: '1995',
              title: 'Proteksiyon sa OFW',
              detail: 'Pinagtibay ang RA 8042 para sa kapakanan ng mga migranteng manggagawa.'
            },
            {
              when: '2018',
              title: 'Telecommuting Act',
              detail: 'Kinilala ng RA 11165 ang trabahong ginagawa sa labas ng opisina gamit ang teknolohiya.'
            }
          ]
        },
        {
          id: 'ap9-7-s8',
          template: 'steps',
          title: 'Kuwentahin Natin: Overtime Pay',
          subtitle: 'Karaniwang Araw ng Trabaho',
          bullets: [
            'Halimbawa: ₱800 ang sahod ni Jen sa 8 oras. ₱800 ÷ 8 = ₱100 bawat oras.',
            'May dagdag na 25% ang overtime sa karaniwang araw: ₱100 × 1.25 = ₱125 bawat oras.',
            'Nag-overtime siya ng 2 oras: ₱125 × 2 = ₱250.',
            'Kabuuan sa araw na iyon: ₱800 + ₱250 = ₱1,050.'
          ],
          reveal: true
        },
        {
          id: 'ap9-7-s9',
          template: 'hotspot',
          title: 'Basahin ang Payslip ni Jen',
          subtitle: 'Alamin Kung Saan Napupunta ang Sahod',
          image_data: '/lessons/ap9-payslip.svg',
          image_caption: 'Halimbawang payslip',
          hotspots: [
            { x: 6, y: 29, label: 'Basic pay', detail: 'Arawang sahod na pinarami sa bilang ng araw na pumasok: ₱800 × 21.' },
            { x: 94, y: 35, label: 'Overtime', detail: 'Karapatan niya ito. ₱125 bawat oras × 2 oras.' },
            {
              x: 6,
              y: 56.5,
              label: 'SSS',
              detail: 'Hulog para sa pensiyon, pagkakasakit, at panganganak. May bahagi rin ang employer.'
            },
            { x: 94, y: 62.5, label: 'PhilHealth', detail: 'Tulong sa gastos sa ospital. Kahati niya ang employer.' },
            { x: 6, y: 68.5, label: 'Pag-IBIG', detail: 'Ipon at pautang para sa bahay.' },
            { x: 94, y: 80, label: 'Net pay', detail: 'Ang talagang maiuuwi: kabuuang kita bawasan ng mga kaltas.' }
          ]
        },
        {
          id: 'ap9-7-s10',
          template: 'comparison',
          title: 'Lakas at Hamon ng Sektor',
          subtitle: 'Dalawang Panig',
          comparison_left: {
            heading: 'Mga Lakas',
            points: [
              'Maraming trabaho sa iba’t ibang kasanayan',
              'Husay ng Pilipino sa komunikasyon at pag-aalaga',
              'Turismo na tumutulong sa mga lalawigan',
              'Lumalagong digital na trabaho'
            ]
          },
          comparison_right: {
            heading: 'Mga Hamon',
            points: [
              'Mababang sahod at hindi regular na trabaho',
              'Pag-alis ng mga nars at guro',
              'AI at automation sa ilang gawain',
              'Mabagal na internet sa ilang lugar'
            ]
          }
        },
        {
          id: 'ap9-7-s11',
          template: 'steps',
          title: 'Humanda sa Trabaho ng Hinaharap',
          subtitle: 'Plano para sa Grade 9',
          bullets: [
            'Alamin ang hilig mo: pag-aalaga, pagtuturo, pagluluto, teknolohiya, o pagbebenta.',
            'Piliin ang angkop na landas sa senior high school o kursong TESDA.',
            'Sanayin ang mga kasanayang mahirap palitan ng makina: malasakit, pakikipag-usap, at paglutas ng problema.',
            'Bumuo ng portfolio: proyekto, sertipiko, at karanasan sa paglilingkod sa komunidad.'
          ]
        },
        {
          id: 'ap9-7-s12',
          template: 'scenario',
          title: 'Ang Unang Trabaho ni Kuya Jay',
          subtitle: 'Magpasya',
          scenario_text: 'Kahera si Kuya Jay sa isang kainan. Sampung oras siyang pinagtatrabaho araw-araw pero walong oras lang ang bayad. Natatakot siyang magreklamo. Ano ang ipapayo mo?',
          scenario_choices: [
            {
              text: 'Tiisin na lang para hindi mawalan ng trabaho.',
              feedback: 'Magpapatuloy ang paglabag, at pati mga kasama niya ay maaapektuhan.'
            },
            {
              text: 'Itala ang oras, kausapin nang maayos ang may-ari, at lumapit sa DOLE kung walang aksiyon.',
              feedback: 'May ebidensiya siya at sumusunod sa tamang proseso. Karapatan niya ang bayad sa overtime.',
              is_best: true
            },
            {
              text: 'Kumuha ng pera sa kaha bilang kabayaran.',
              feedback: 'Krimen ito, at mawawala ang lakas ng lehitimo niyang reklamo.'
            }
          ]
        },
        {
          id: 'ap9-7-s13',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'Isang call center ang gumamit ng AI para sumagot sa mga simpleng tanong. Ano ang pinakamabuting tugon ng mga empleyado at kompanya?',
          scenario_choices: [
            {
              text: 'Magsanay para sa mas komplikadong gawain na kailangan ng malasakit at pagpapasya.',
              feedback: 'Nagagamit ang teknolohiya habang napananatili ang trabaho ng tao.',
              is_best: true
            },
            {
              text: 'Ipagbawal ang lahat ng computer sa opisina.',
              feedback: 'Hindi ito makatotohanan, at mahuhuli ang kompanya sa kompetisyon.'
            },
            {
              text: 'Huminto sa pag-aaral dahil papalitan din ng AI ang lahat.',
              feedback: 'Nagbabago ang mga trabaho, kaya lalong mahalaga ang pag-aaral.'
            }
          ]
        },
        {
          id: 'ap9-7-s14',
          template: 'callout',
          title: 'Mahalagang Aral',
          subtitle: 'Buod ng Linggo 7',
          callout_text: 'Guro, nars, drayber, tindera, rider: sila ang nagpapatakbo ng araw-araw nating buhay. Igalang ang bawat trabaho at alamin ang karapatan ng bawat manggagawa.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-7',
      week_label: 'AP 9 • Linggo 7',
      title: 'Quiz: AP 9 Linggo 7 — Sektor ng Paglilingkod',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-7-q1',
          question_text: 'Aling sektor ang may pinakamalaking ambag sa GDP ng Pilipinas?',
          options: ['Agrikultura', 'Industriya', 'Paglilingkod', 'Pagmimina'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Mahigit kalahati ng GDP ang galing sa sektor ng paglilingkod.'
        },
        {
          id: 'ap9-7-q2',
          question_text: 'Aling ahensiya ang nagbibigay ng teknikal at bokasyonal na pagsasanay?',
          options: ['PDIC', 'TESDA', 'PAGASA', 'BOC'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Technical Education and Skills Development Authority ang buong pangalan nito.'
        },
        {
          id: 'ap9-7-q3',
          question_text: 'Alin ang pangunahing batas na nangangalaga sa karapatan ng mga manggagawa?',
          options: ['Consumer Act', 'Local Government Code', 'National Building Code', 'Labor Code'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Nakasaad dito ang mga pamantayan sa sahod, oras, at kondisyon ng paggawa.'
        },
        {
          id: 'ap9-7-q4',
          question_text: 'Alin ang kabilang sa sektor ng paglilingkod?',
          options: [
            'Pagtuturo sa pampublikong paaralan',
            'Pag-aani ng palay sa bukirin',
            'Paggawa ng sardinas sa pabrika',
            'Pagkuha ng nikel sa minahan'
          ],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Serbisyo at hindi pisikal na produkto ang ibinibigay ng guro.'
        },
        {
          id: 'ap9-7-q5',
          question_text: 'Ano ang tawag sa pag-alis ng maraming propesyonal upang magtrabaho sa ibang bansa?',
          options: ['Brain drain', 'Outsourcing', 'Automation', 'Inflation'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Nababawasan ang mga dalubhasang naglilingkod sa loob ng bansa.'
        },
        {
          id: 'ap9-7-q6',
          question_text: '₱120 bawat oras ang sahod ni Leo at may dagdag na 25% ang overtime. Magkano ang bayad sa 3 oras na overtime?',
          options: ['₱360', '₱385', '₱450', '₱540'],
          correct_index: 2,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] ₱120 × 1.25 = ₱150 bawat oras; ₱150 × 3 = ₱450.'
        },
        {
          id: 'ap9-7-q7',
          question_text: 'Maraming nars ang nangingibang-bansa. Ano ang pinakamalaking pangmatagalang epekto nito sa Pilipinas?',
          options: [
            'Pagdami ng mga nars na walang mapasukang ospital',
            'Kakulangan ng tagapag-alaga sa mga lokal na ospital',
            'Paghinto ng lahat ng pagpapadala ng pera sa bansa',
            'Pagbaba ng bilang ng mga nag-aaral sa kolehiyo'
          ],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] May remittance na pumapasok, ngunit nauubusan ng dalubhasa ang mga ospital.'
        },
        {
          id: 'ap9-7-q8',
          question_text: 'Hindi binabayaran ang overtime ng ate mo. Ano ang pinakaangkop na unang hakbang?',
          options: [
            'Itala ang oras ng trabaho at kausapin nang maayos ang employer',
            'Huwag nang pumasok at hindi na magpaalam sa pinagtatrabahuhan',
            'Ipahiya agad online ang may-ari bago pa alamin ang lahat ng detalye',
            'Kumuha ng paninda na kasinghalaga ng hindi naibayad na sahod'
          ],
          correct_index: 0,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Ang talaan ang magiging ebidensiya kung kailangang dumulog sa DOLE.'
        },
        {
          id: 'ap9-7-q9',
          question_text: 'Nagkaroon ng maayos na internet ang isang islang bayan. Aling pagbabago sa paglilingkod ang pinakamalamang na idulot nito?',
          options: [
            'Pagdami ng huling isda ng mga mangingisda sa laot',
            'Pagkawala ng lahat ng tindahan at kainan sa bayan',
            'Pagtaas ng dami ng mineral na nakukuha sa minahan',
            'Online booking ng mga turista at trabahong remote'
          ],
          correct_index: 3,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Nagbubukas ang digital na koneksiyon ng bagong pamilihan at hanapbuhay.'
        },
        {
          id: 'ap9-7-q10',
          question_text: 'Paano maipakikita ng klase ang paggalang sa mga manggagawa sa sektor ng paglilingkod sa paaralan?',
          options: [
            'Iwan ang kalat dahil may binabayaran naman para maglinis ng mga silid',
            'Batiin lamang ang mga guro dahil mas mataas ang kanilang katungkulan',
            'Panatilihing malinis ang silid at pasalamatan ang mga janitor at guwardiya',
            'Utusan ang mga guwardiya na gawin ang mga proyekto ng mga estudyante'
          ],
          correct_index: 2,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] May dangal ang bawat trabaho at nakikita ang paggalang sa kilos.'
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
      quarter: 3,
      week_label: 'Linggo 8',
      title: 'Aralin 8: Impormal na Sektor (Underground Economy)',
      key_terms: 'Impormal na Sektor, Underground Economy, Di-Rehistrado, Street Vendor, Habal-habal, Social Protection',
      content: '• Ang impormal na sektor ay mga gawaing pang-ekonomiya na hindi nakarehistro sa pamahalaan at hindi ganap na naitatala sa GDP.\n• Halimbawa: street vendor, maliit na tindahang walang permit, at di-rehistradong habal-habal.\n• Mga dahilan: kulang na pormal na trabaho, kulang na puhunan o kasanayan, mahirap na proseso ng pagpaparehistro, at agarang pangangailangan.\n• Nakatutulong ito sa kabuhayan, ngunit walang kasiguruhan sa trabaho at mahirap bantayan ang kaligtasan at kalidad.\n• Hindi lahat ng impormal ay krimen; magkaiba ang walang permit at ang pagbebenta ng ilegal na produkto.',
      is_unlocked: false,
      sort_order: 8,
      slides: [
        {
          id: 'ap9-8-s1',
          template: 'concept',
          title: 'Si Aling Nena at ang Kariton ng Fishball',
          subtitle: 'Linggo 8 • Simulan Natin',
          bullets: [
            'Labinlimang taon nang nagtitinda si Aling Nena sa labas ng paaralan. Walang permit, walang resibo, pero napagtapos niya ang dalawang anak.',
            'Layunin 1: Maipaliwanag ang katangian ng impormal na sektor.',
            'Layunin 2: Masuri kung bakit dito pumapasok ang maraming Pilipino.',
            'Layunin 3: Matimbang ang naitutulong at ang mga panganib nito nang may malasakit.'
          ]
        },
        {
          id: 'ap9-8-s2',
          template: 'concept',
          title: 'Ano ang Impormal na Sektor?',
          subtitle: 'Tinatawag ding Underground Economy',
          bullets: [
            'Mga gawaing pang-ekonomiya na hindi nakarehistro sa pamahalaan.',
            'Karaniwang walang buwis sa kita, walang resibo, at hindi ganap na naitatala sa GDP.',
            'Halimbawa: street vendor, labandera, di-rehistradong habal-habal, at online seller na walang rehistro.'
          ]
        },
        {
          id: 'ap9-8-s3',
          template: 'hotspot',
          title: 'Suriin ang Kariton ni Aling Nena',
          subtitle: 'I-tap para Tuklasin',
          image_data: '/lessons/ap9-kariton.svg',
          image_caption: 'Kariton ng fishball sa labas ng paaralan',
          hotspots: [
            {
              x: 50,
              y: 17,
              label: 'Walang permit',
              detail: 'Walang nakasabit na permit. Hindi alam ng pamahalaan na may negosyo rito.'
            },
            {
              x: 50,
              y: 61,
              label: 'Abot-kayang pagkain',
              detail: 'Murang meryenda para sa mga estudyante. Ito ang ambag niya sa komunidad.'
            },
            {
              x: 26,
              y: 76,
              label: 'Lata ng kita',
              detail: 'Dito napupunta ang benta. Walang resibo, kaya walang opisyal na tala.'
            },
            { x: 72, y: 73, label: 'Tangke ng gas', detail: 'May panganib kung walang nagsusuri ng kaligtasan.' },
            {
              x: 84,
              y: 56,
              label: 'Si Aling Nena',
              detail: 'Walang sick leave at walang employer na kahati sa SSS. Kapag nagkasakit siya, walang kita.'
            }
          ]
        },
        {
          id: 'ap9-8-s4',
          template: 'organizer',
          title: 'Concept Map: Bakit Dito Pumapasok ang Tao?',
          subtitle: 'Mga Pangunahing Dahilan',
          organizer_center: 'Impormal na Sektor',
          organizer_nodes: [
            { label: 'Kulang na Trabaho', detail: 'Walang sapat na pormal na trabaho sa lugar.' },
            { label: 'Kulang na Kasanayan', detail: 'Hindi nakapagtapos o walang sertipiko.' },
            { label: 'Hirap Magparehistro', detail: 'Maraming papeles, gastos, at pila.' },
            { label: 'Agarang Kita', detail: 'Kailangang may pambili ng pagkain ngayong araw.' }
          ]
        },
        {
          id: 'ap9-8-s5',
          template: 'venn',
          title: 'Venn: Pormal at Impormal',
          subtitle: 'Ano ang Pareho?',
          comparison_left: {
            heading: 'Pormal',
            points: [
              'May rehistro at permit',
              'Nagbibigay ng resibo at nagbabayad ng buwis sa kita',
              'May employer na kahati sa hulog sa SSS at PhilHealth'
            ]
          },
          comparison_right: {
            heading: 'Impormal',
            points: ['Walang rehistro o permit', 'Walang resibo at opisyal na tala', 'Kailangang magkusa ang manggagawa sa hulog']
          },
          comparison_both: [
            'Marangal na hanapbuhay para sa pamilya',
            'Nagbibigay ng produkto at serbisyo sa komunidad',
            'Nagbabayad ng VAT sa mga binibiling gamit'
          ]
        },
        {
          id: 'ap9-8-s6',
          template: 'sorter',
          title: 'Laro: Pormal o Impormal?',
          subtitle: 'Uriin ang Hanapbuhay',
          sorter_buckets: ['Pormal', 'Impormal'],
          sorter_items: [
            { bucket: 1, text: 'Nagtitinda ng fishball sa kariton nang walang permit', why: 'Walang rehistro ang hanapbuhay.' },
            { bucket: 0, text: 'Guro sa pampublikong paaralan', why: 'May appointment, benepisyo, at nakatalang sahod.' },
            { bucket: 0, text: 'Sari-sari store na may DTI at mayor’s permit', why: 'Maliit man, rehistrado ito.' },
            {
              bucket: 1,
              text: 'Habal-habal na hindi rehistrado bilang pampasahero',
              why: 'Walang opisyal na pahintulot na magsakay.'
            },
            {
              bucket: 1,
              text: 'Labandera na binabayaran nang arawan at walang kontrata',
              why: 'Walang kasulatan at benepisyo mula sa employer.'
            },
            { bucket: 0, text: 'Cashier sa supermarket na may payslip', why: 'May kontrata at naitatala ang kita.' }
          ]
        },
        {
          id: 'ap9-8-s7',
          template: 'flashcards',
          title: 'Flashcards: Unawain ang mga Salita',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'Rehistro', back: 'Opisyal na pagtatala ng negosyo sa pamahalaan.' },
            { front: 'Mayor’s Permit', back: 'Pahintulot ng lungsod o bayan na magnegosyo.' },
            { front: 'Social Protection', back: 'Mga programang tumutulong kapag nagkasakit, tumanda, o nawalan ng kita.' },
            { front: 'Arawang Kita', back: 'Kitang nakadepende sa araw-araw na benta o trabaho.' },
            { front: 'Regulasyon', back: 'Mga tuntunin para sa kaligtasan at patas na negosyo.' },
            { front: 'Underemployed', back: 'May trabaho ngunit naghahanap pa ng dagdag na oras o trabaho.' }
          ],
          glossary: [
            { front: 'GDP', back: 'Halaga ng lahat ng natapos na produkto at serbisyong nagawa sa loob ng bansa.' },
            { front: 'VAT', back: 'Buwis na kasama sa presyo ng maraming produkto at serbisyo.' },
            { front: 'Puhunan', back: 'Salapi o kagamitang ginagamit upang magnegosyo.' },
            { front: 'Employer', back: 'Tao o kompanyang nagpapatrabaho at nagpapasahod.' },
            { front: 'Sick Leave', back: 'Araw na may bayad kahit hindi pumasok dahil may sakit.' },
            { front: 'LGU', back: 'Local government unit: lalawigan, lungsod, bayan, o barangay.' }
          ]
        },
        {
          id: 'ap9-8-s8',
          template: 'timeline',
          title: 'Isang Araw ni Aling Nena',
          subtitle: 'Magkano ang Hawak Niyang Pera?',
          timeline_events: [
            { when: '4:00 AM', title: 'Gising na', detail: 'Dala ang puhunan, papunta na siya sa palengke.', value: '₱1,000' },
            {
              when: '5:00 AM',
              title: 'Namili ng sangkap',
              detail: 'Gumastos ng ₱800 sa fishball, mantika, at sarsa.',
              value: '₱200'
            },
            {
              when: '12:00 NN',
              title: 'Unang bugso',
              detail: 'Recess at tanghalian. Nabawi na ang bahagi ng puhunan.',
              value: '₱700'
            },
            { when: '5:00 PM', title: 'Uwian', detail: 'Pinakamalakas ang benta kapag labasan.', value: '₱1,400' },
            {
              when: '7:00 PM',
              title: 'Bilangan',
              detail: 'Ibabalik ang ₱1,000 na puhunan para bukas. Ito ang natirang kita sa 15 oras.',
              value: '₱400'
            }
          ]
        },
        {
          id: 'ap9-8-s9',
          template: 'comparison',
          title: 'Tulong vs. Panganib',
          subtitle: 'Dalawang Mukha ng Impormal na Sektor',
          comparison_left: {
            heading: 'Naitutulong',
            points: [
              'Agarang pambili ng pagkain',
              'Hanapbuhay kahit maliit ang puhunan',
              'Murang produkto at serbisyo sa komunidad',
              'Nagtuturo ng diskarte sa negosyo'
            ]
          },
          comparison_right: {
            heading: 'Mga Panganib',
            points: [
              'Walang kita kapag nagkasakit',
              'Maaaring mapaalis o makumpiska ang paninda',
              'Mahirap bantayan ang kalinisan at kaligtasan',
              'Nababawasan ang buwis para sa serbisyo'
            ]
          }
        },
        {
          id: 'ap9-8-s10',
          template: 'concept',
          title: 'Impormal ba o Ilegal?',
          subtitle: 'Mag-ingat sa Paghusga',
          bullets: [
            'Walang permit, legal ang paninda: impormal, tulad ng gulay sa bangketa. Kailangan ng tulong para maging rehistrado.',
            'Ilegal ang mismong paninda o gawain, tulad ng pekeng gamot o pirated na produkto: krimen ito, may permit man o wala.',
            'Kahit ang impormal na manininda ay may ambag: nagbabayad din sila ng VAT sa mga binibili nilang sangkap at gamit.'
          ]
        },
        {
          id: 'ap9-8-s11',
          template: 'steps',
          title: 'Kuwentahin Natin: Kapag Nagkasakit si Aling Nena',
          subtitle: 'Halimbawang Numero Lamang',
          bullets: [
            'Kumikita siya ng ₱400 bawat araw, anim na araw sa isang linggo: ₱2,400.',
            'Nagkasakit siya ng dalawang linggo: ₱2,400 × 2 = ₱4,800 na nawalang kita.',
            'Wala siyang sick leave, at may gastos pa sa gamot.',
            'Kaya mahalaga ang ipon at ang boluntaryong paghulog sa SSS para may matatakbuhan.'
          ],
          reveal: true
        },
        {
          id: 'ap9-8-s12',
          template: 'scenario',
          title: 'Clearing Operation sa Bangketa',
          subtitle: 'Magpasya',
          scenario_text: 'Hindi na makadaan ang mga estudyante at naka-wheelchair dahil sa mga vendor sa bangketa. Dalawampung pamilya ang umaasa sa pagtitinda roon. Ikaw ang punong barangay. Ano ang gagawin mo?',
          scenario_choices: [
            {
              text: 'Maghanap ng lugar at oras para sa kanila, at tulungan silang kumuha ng permit.',
              feedback: 'Ligtas ang daan at tuloy ang kabuhayan. Unti-unti rin silang nagiging pormal.',
              is_best: true
            },
            {
              text: 'Kumpiskahin ang lahat ng paninda ngayong araw.',
              feedback: 'Luluwag ang daan, pero mawawalan ng pagkain ang mga pamilya at malamang na bumalik din sila.'
            },
            {
              text: 'Hayaan na lang sila roon.',
              feedback: 'Mananatiling delikado ang daan, lalo na para sa mga bata at may kapansanan.'
            }
          ]
        },
        {
          id: 'ap9-8-s13',
          template: 'beforeafter',
          title: 'Bangketa Para sa Lahat',
          subtitle: 'I-drag para Makita ang Solusyon',
          before_image: '/lessons/ap9-bangketa-bago.svg',
          after_image: '/lessons/ap9-bangketa-pagkatapos.svg',
          before_label: 'Magulo',
          after_label: 'Maayos',
          callout_text: 'Nasaan ang mga estudyante at ang naka-wheelchair sa bawat larawan? May nawalan ba ng hanapbuhay?'
        },
        {
          id: 'ap9-8-s14',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'Nagbebenta ng lutong ulam online ang kaklase mo. Lumalaki na ang benta pero hindi pa siya rehistrado. Ano ang pinakamabuting payo?',
          scenario_choices: [
            {
              text: 'Itago ang negosyo para hindi mabuwisan.',
              feedback: 'Maaari siyang magmulta, at mahihirapan siyang lumaki o makautang ng puhunan.'
            },
            {
              text: 'Tumigil na dahil bawal ang magnegosyo nang maliit.',
              feedback: 'Hindi bawal ang maliit na negosyo. Kailangan lang itong iparehistro.'
            },
            {
              text: 'Magtanong sa Negosyo Center ng DTI kasama ang magulang tungkol sa pagpaparehistro.',
              feedback: 'Libre ang magtanong doon, at may mga programa para sa napakaliliit na negosyo.',
              is_best: true
            }
          ]
        },
        {
          id: 'ap9-8-s15',
          template: 'callout',
          title: 'Mahalagang Aral',
          subtitle: 'Buod ng Linggo 8',
          callout_text: 'Sa likod ng bawat kariton ay may pamilyang binubuhay. Unawain muna bago humusga, at hanapan ng paraan para maging ligtas at protektado ang kanilang hanapbuhay.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-8',
      week_label: 'AP 9 • Linggo 8',
      title: 'Quiz: AP 9 Linggo 8 — Impormal na Sektor',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-8-q1',
          question_text: 'Ano ang pangunahing katangian ng impormal na sektor?',
          options: [
            'Pag-aari ng malalaking korporasyon ang mga negosyo rito',
            'May kumpletong permit at resibo ang lahat ng tindahan dito',
            'Nagmumula sa ibang bansa ang lahat ng produktong ibinebenta',
            'Hindi nakarehistro sa pamahalaan ang mga gawain dito'
          ],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Nasa labas ng opisyal na talaan at regulasyon ang mga gawaing ito.'
        },
        {
          id: 'ap9-8-q2',
          question_text: 'Alin ang halimbawa ng hanapbuhay sa impormal na sektor?',
          options: [
            'Vendor ng gulay na walang permit',
            'Nars sa pampublikong ospital',
            'Teller sa komersiyal na bangko',
            'Inhinyero sa rehistradong kompanya'
          ],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Walang rehistro o permit ang hanapbuhay ng vendor.'
        },
        {
          id: 'ap9-8-q3',
          question_text: 'Ano ang isa pang tawag sa impormal na sektor?',
          options: ['Market economy', 'Underground economy', 'Command economy', 'Global economy'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Tinatawag itong underground dahil hindi ito lubos na nakikita sa opisyal na tala.'
        },
        {
          id: 'ap9-8-q4',
          question_text: 'Alin ang karaniwang dahilan ng pagpasok sa impormal na sektor?',
          options: [
            'Mataas na sahod at kumpletong benepisyo',
            'Utos ng batas sa lahat ng nagtapos',
            'Kakulangan ng pormal na trabaho sa lugar',
            'Labis na dami ng bakanteng trabaho'
          ],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Marami ang napipilitang gumawa ng sariling hanapbuhay upang may makain.'
        },
        {
          id: 'ap9-8-q5',
          question_text: 'Ano ang tawag sa mga programang tumutulong kapag ang manggagawa ay nagkasakit, tumanda, o nawalan ng kita?',
          options: ['Free trade', 'Social protection', 'Open market', 'Price control'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Halimbawa nito ang SSS at PhilHealth.'
        },
        {
          id: 'ap9-8-q6',
          question_text: '₱500 bawat araw ang kita ng isang vendor. Limang araw siyang hindi nakapagtinda dahil sa bagyo. Ano ang tamang pagsusuri?',
          options: [
            'Nawalan siya ng ₱500 dahil isang araw lamang ang binibilang',
            'Walang nawala sa kaniya dahil may bayad ang mga araw na iyon',
            'Kumita siya ng ₱2,500 dahil hindi siya gumastos sa paninda',
            'Nawalan siya ng ₱2,500 at walang employer na papalit dito'
          ],
          correct_index: 3,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] ₱500 × 5 = ₱2,500, at walang paid leave sa ganitong hanapbuhay.'
        },
        {
          id: 'ap9-8-q7',
          question_text: 'Alin sa mga ito ang ILEGAL at hindi lamang impormal?',
          options: [
            'Pagtitinda ng kakanin nang walang permit',
            'Paglalabada sa bahay ng mga kapitbahay',
            'Pagbebenta ng pekeng gamot sa palengke',
            'Pagbebenta ng sariling gulay sa bangketa'
          ],
          correct_index: 2,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Ilegal ang mismong produkto at mapanganib ito sa kalusugan.'
        },
        {
          id: 'ap9-8-q8',
          question_text: 'Ano ang malamang na mangyari kung napakalaki ng bahagi ng ekonomiya na hindi naitatala?',
          options: [
            'Hindi tugma sa tunay na kalagayan ang plano at badyet ng bansa',
            'Mas magiging eksakto ang lahat ng datos na hawak ng pamahalaan',
            'Awtomatikong magkakaroon ng benepisyo ang lahat ng manggagawa',
            'Mawawala ang pangangailangan sa mga ospital at mga paaralan'
          ],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Nakabatay ang pagpaplano sa datos, at kulang din ang nakokolektang buwis.'
        },
        {
          id: 'ap9-8-q9',
          question_text: 'Aling patakaran para sa mga vendor ang parehong makatao at maayos?',
          options: [
            'Kumpiskahin ang paninda at pagmultahin sila nang walang babala',
            'Maglaan ng ligtas na puwesto at pasimplehin ang pagkuha ng permit',
            'Hayaan silang magtinda sa gitna ng kalsada kahit may trapiko',
            'Ipagbawal ang lahat ng pagtitinda sa loob ng buong lungsod'
          ],
          correct_index: 1,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] Natutugunan nito ang kaligtasan ng publiko at ang kabuhayan ng mga pamilya.'
        },
        {
          id: 'ap9-8-q10',
          question_text: 'Bibili ka ng pagkain sa isang vendor sa tabi ng kalsada. Alin ang pinakaresponsableng gawin?',
          options: [
            'Tingnan ang kalinisan at magbayad nang tama at magalang',
            'Tawaran nang husto dahil wala naman siyang permit',
            'Kunan siya ng video para pagtawanan sa social media',
            'Bumili kahit halatang sira na ang pagkaing itinitinda'
          ],
          correct_index: 0,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Napangangalagaan mo ang kalusugan mo at ang dangal ng naghahanapbuhay.'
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
      quarter: 3,
      week_label: 'Linggo 9',
      title: 'Aralin 9: Mga Programa para sa Impormal na Sektor',
      key_terms: 'BMBE Law, Microfinance, Livelihood Program, Social Protection, Pagsasapormal, SSS, PhilHealth, Negosyo Center',
      content: '• Layunin ng pamahalaan na tulungan ang impormal na sektor na unti-unting maging pormal, hindi basta sugpuin.\n• BMBE Law (RA 9178): para sa negosyong may kabuuang ari-arian na hindi hihigit sa ₱3 milyon, hindi kasama ang lupa; may income tax exemption sa kita ng negosyo.\n• Sa DTI Negosyo Center kumukuha ng BMBE Certificate of Authority. Libre ito at may bisa nang dalawang taon.\n• Microfinance at livelihood programs: maliit na puhunan at suporta sa kabuhayan.\n• TESDA para sa kasanayan; SSS at PhilHealth para sa proteksiyon ng manggagawa.',
      is_unlocked: false,
      sort_order: 9,
      slides: [
        {
          id: 'ap9-9-s1',
          template: 'concept',
          title: 'Mula Kariton Tungong Karinderya',
          subtitle: 'Linggo 9 • Simulan Natin',
          bullets: [
            'Balikan si Aling Nena. Gusto na niyang magbukas ng maliit na karinderya. Ano ang kailangan niya: pera, permit, kasanayan, o proteksiyon?',
            'Layunin 1: Matukoy ang mga programang tumutulong sa impormal na sektor.',
            'Layunin 2: Maipaliwanag ang mga benepisyo sa ilalim ng BMBE Law.',
            'Layunin 3: Makapagplano ng mga hakbang tungo sa rehistradong negosyo.'
          ]
        },
        {
          id: 'ap9-9-s2',
          template: 'comparison',
          title: 'Sugpuin o Tulungan?',
          subtitle: 'Dalawang Paraan ng Pagtugon',
          comparison_left: {
            heading: 'Kung Susugpuin Lang',
            points: ['Mawawalan ng kita ang mga pamilya', 'Babalik sila sa ibang kalye', 'Hindi nalulutas ang ugat ng problema']
          },
          comparison_right: {
            heading: 'Kung Tutulungang Maging Pormal',
            points: [
              'Mas ligtas ang produkto at mamimili',
              'May akses sa pautang at benepisyo',
              'Lumalago ang negosyo at ang buwis ng bayan'
            ]
          }
        },
        {
          id: 'ap9-9-s3',
          template: 'beforeafter',
          title: 'Mula Kariton Tungong Karinderya',
          subtitle: 'I-drag ang Pagbabago',
          before_image: '/lessons/ap9-kariton.svg',
          after_image: '/lessons/ap9-karinderya.svg',
          before_label: 'Impormal',
          after_label: 'Rehistrado',
          callout_text: 'Ano ang idinagdag ng pagpaparehistro? Ano ang nanatili kay Aling Nena?'
        },
        {
          id: 'ap9-9-s4',
          template: 'organizer',
          title: 'Concept Map: 4 na Uri ng Tulong',
          subtitle: 'Tulay Tungong Pormal na Ekonomiya',
          organizer_center: 'Suporta sa Impormal',
          organizer_nodes: [
            { label: 'BMBE Law', detail: 'Mas magaan na patakaran at insentibo sa napakaliit na negosyo.' },
            { label: 'Microfinance', detail: 'Maliit na pautang para sa puhunan.' },
            { label: 'Pagsasanay', detail: 'Libreng kurso sa TESDA at seminar sa Negosyo Center.' },
            { label: 'Social Protection', detail: 'SSS at PhilHealth para sa manggagawang walang employer.' }
          ]
        },
        {
          id: 'ap9-9-s5',
          template: 'concept',
          title: 'Kilalanin ang BMBE Law',
          subtitle: 'Republic Act No. 9178',
          bullets: [
            'Para sa negosyong may kabuuang ari-arian na hindi hihigit sa ₱3 milyon, hindi kasama ang halaga ng lupa.',
            'Benepisyo: exempted sa income tax ang kita mula sa operasyon ng negosyo.',
            'Kumukuha ng Certificate of Authority sa DTI Negosyo Center. Libre ito, may bisa nang dalawang taon, at puwedeng i-renew.'
          ]
        },
        {
          id: 'ap9-9-s6',
          template: 'timeline',
          title: 'Mga Batas na Tumutulong',
          subtitle: 'I-drag ang Kasaysayan',
          timeline_events: [
            { when: '2002', title: 'BMBE Law', detail: 'Binigyan ng RA 9178 ng insentibo ang napakaliliit na negosyo.' },
            {
              when: '2014',
              title: 'Go Negosyo Act',
              detail: 'Itinatag ng RA 10644 ang mga Negosyo Center para tulungan ang mga MSME.'
            },
            {
              when: '2017',
              title: 'Libreng tech-voc',
              detail: 'Pinalawak ng RA 10931 ang libreng pagsasanay sa mga kursong teknikal at bokasyonal.'
            },
            {
              when: '2019',
              title: 'Mas malawak na proteksiyon',
              detail: 'Nilagdaan ang bagong Social Security Act (RA 11199) at Universal Health Care Act (RA 11223).'
            }
          ]
        },
        {
          id: 'ap9-9-s7',
          template: 'flashcards',
          title: 'Flashcards: Mga Katuwang sa Pagnenegosyo',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'Negosyo Center', back: 'Tanggapan ng DTI na tumutulong sa rehistro, payo, at pagsasanay.' },
            { front: 'Certificate of Authority', back: 'Patunay na kinikilala ang negosyo bilang BMBE.' },
            { front: 'Microfinance', back: 'Maliit na pautang para sa mga hindi madaling makautang sa bangko.' },
            { front: 'Livelihood Program', back: 'Tulong na kagamitan, puhunan, o pagsasanay para sa kabuhayan.' },
            { front: 'Self-Employed Member', back: 'Kasapi ng SSS na siya mismo ang naghuhulog.' },
            { front: 'Pagsasapormal', back: 'Pagpaparehistro at pagsunod sa mga tuntunin ng negosyo.' }
          ],
          glossary: [
            { front: 'MSME', back: 'Micro, small, at medium enterprises: maliliit at katamtamang negosyo.' },
            { front: 'Exempted', back: 'Hindi saklaw; hindi kailangang magbayad o sumunod sa partikular na tuntunin.' },
            { front: 'Insentibo', back: 'Benepisyong ibinibigay upang hikayatin ang isang gawain.' },
            { front: '5-6', back: 'Impormal na pautang: bawat ₱5 na inutang, ₱6 ang ibabalik.' },
            { front: 'TESDA', back: 'Ahensiya para sa teknikal at bokasyonal na pagsasanay.' },
            { front: 'Minimum Wage', back: 'Pinakamababang sahod na itinakda para sa mga manggagawa.' },
            { front: 'Puhunan', back: 'Salapi o kagamitang ginagamit upang magnegosyo.' }
          ]
        },
        {
          id: 'ap9-9-s8',
          template: 'steps',
          title: 'Roadmap: Paano Magparehistro?',
          subtitle: 'Para sa Negosyong Iisa ang May-ari',
          bullets: [
            'Irehistro ang pangalan ng negosyo sa DTI.',
            'Kumuha ng barangay clearance at mayor’s permit sa lungsod o bayan.',
            'Magparehistro sa BIR para makapagbigay ng resibo o invoice.',
            'Mag-apply ng BMBE Certificate of Authority sa pinakamalapit na Negosyo Center.',
            'Magpatala sa SSS at PhilHealth para sa sarili at sa mga katulong sa negosyo.'
          ]
        },
        {
          id: 'ap9-9-s9',
          template: 'hotspot',
          title: 'Ano ang Nasa Rehistradong Karinderya?',
          subtitle: 'I-tap para Tuklasin',
          image_data: '/lessons/ap9-karinderya.svg',
          image_caption: 'Karinderyang may permit, resibo, at ligtas na kusina',
          hotspots: [
            {
              x: 14,
              y: 45,
              label: 'Mga sertipiko',
              detail: 'Rehistro sa DTI, mayor’s permit, at BMBE Certificate of Authority. Nakasabit para makita ng lahat.'
            },
            { x: 73, y: 27, label: 'Malinaw na presyo', detail: 'Alam ng mamimili ang babayaran bago umorder.' },
            { x: 57, y: 48, label: 'Resibo', detail: 'Naitatala ang benta. Patunay ito kapag uutang ng puhunan.' },
            { x: 89, y: 45, label: 'Hugasan ng kamay', detail: 'Kailangan sa kalinisan at kaligtasan ng pagkain.' },
            {
              x: 90,
              y: 70,
              label: 'Fire extinguisher',
              detail: 'Bahagi ng kaligtasan ng negosyo, mga empleyado, at mga kumakain.'
            }
          ]
        },
        {
          id: 'ap9-9-s10',
          template: 'sorter',
          title: 'Laro: Anong Tulong ang Kailangan?',
          subtitle: 'Itugma ang Sitwasyon',
          sorter_buckets: ['BMBE / Rehistro', 'Microfinance', 'Pagsasanay', 'Social Protection'],
          sorter_items: [
            {
              bucket: 1,
              text: 'Kailangan ni Mang Ben ng ₱5,000 pambili ng gamit sa talyer',
              why: 'Maliit na puhunan ang kailangan niya.'
            },
            { bucket: 2, text: 'Gustong matuto ni Lorna ng pagbe-bake', why: 'May mga libreng kurso sa TESDA.' },
            {
              bucket: 0,
              text: 'Gusto ni Aling Nena ng income tax exemption para sa maliit niyang karinderya',
              why: 'Insentibo ito ng BMBE.'
            },
            {
              bucket: 3,
              text: 'Nag-aalala si Kuya Dan kung saan kukuha ng panggastos kapag tumanda',
              why: 'May pensiyon ang mga kwalipikadong kasapi ng SSS.'
            },
            {
              bucket: 3,
              text: 'Kailangang maospital ang isang tricycle driver',
              why: 'Tumutulong ang PhilHealth sa gastos sa ospital.'
            },
            {
              bucket: 2,
              text: 'Hindi alam ng online seller kung paano magtala ng kita at gastos',
              why: 'May seminar sa Negosyo Center para dito.'
            }
          ]
        },
        {
          id: 'ap9-9-s11',
          template: 'steps',
          title: 'Kuwentahin Natin: 5-6 o Microfinance?',
          subtitle: 'Halimbawang Numero Lamang',
          bullets: [
            'Umutang si Mang Ben ng ₱5,000 sa "5-6": bawat ₱5 na inutang, ₱6 ang ibabalik.',
            '₱5,000 ÷ 5 × 6 = ₱6,000 ang babayaran. ₱1,000 ang tubo.',
            'Kung ₱300 lang ang kabuuang singil ng isang lehitimong microfinance, ₱5,300 ang babayaran.',
            'Matitipid niya ang ₱700. Laging itanong ang kabuuang babayaran bago umutang.'
          ],
          reveal: true
        },
        {
          id: 'ap9-9-s12',
          template: 'concept',
          title: 'Hindi Perpekto: Ano pa ang Kulang?',
          subtitle: 'Suriin ang mga Programa',
          bullets: [
            'Marami ang hindi nakaaalam na may ganitong programa o malayo sa tanggapan.',
            'Takot ang iba na lumaki ang gastos kapag rehistrado na.',
            'Hindi sakop ng Minimum Wage Law ang mga BMBE. Tulong ito sa may-ari, pero dapat bantayan ang kapakanan ng mga empleyado, na may karapatan pa rin sa SSS at benepisyong pangkalusugan.'
          ]
        },
        {
          id: 'ap9-9-s13',
          template: 'scenario',
          title: 'Ikaw ang Tagapayo sa Negosyo Center',
          subtitle: 'Magpasya',
          scenario_text: 'Dumating si Aling Nena. May ₱15,000 siyang ipon, mahusay magluto, at wala pang rehistro. Inalok siya ng 5-6 na ₱50,000 para sa malaking puwesto. Ano ang ipapayo mo?',
          scenario_choices: [
            {
              text: 'Tanggapin ang ₱50,000 para malaki agad ang simula.',
              feedback: '₱60,000 ang babayaran niya. Kung humina ang benta, mababaon siya sa utang.'
            },
            {
              text: 'Magsimula sa maliit gamit ang ipon, magparehistro, at mag-apply bilang BMBE.',
              feedback: 'Mababa ang panganib, legal ang negosyo, at may insentibo. Puwede siyang lumaki paunti-unti.',
              is_best: true
            },
            {
              text: 'Manatili na lang sa kariton habambuhay.',
              feedback: 'Ligtas sa utang, pero mananatili siyang walang proteksiyon at limitado ang kita.'
            }
          ]
        },
        {
          id: 'ap9-9-s14',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'Sinabi ng isang vendor: "Ayaw kong magparehistro kasi mabubuwisan lang ako." Ano ang pinakawastong sagot?',
          scenario_choices: [
            {
              text: '"Tama ka, walang pakinabang ang rehistro."',
              feedback: 'May pakinabang: pautang, mas maraming kliyente, at proteksiyon.'
            },
            {
              text: '"Kung kwalipikado ka bilang BMBE, exempted sa income tax ang kita ng negosyo mo."',
              feedback: 'Tama. Kaya mahalagang maipaalam ang programa sa maliliit na negosyante.',
              is_best: true
            },
            {
              text: '"Wala nang kahit anong babayaran kapag rehistrado."',
              feedback: 'May ilang bayarin pa rin, tulad ng permit. Income tax mula sa operasyon ang saklaw ng exemption.'
            }
          ]
        },
        {
          id: 'ap9-9-s15',
          template: 'callout',
          title: 'Mahalagang Aral',
          subtitle: 'Buod ng Linggo 9',
          callout_text: 'Kaalaman ang unang tulong. Kung may kakilala kang maliit na negosyante, ikuwento mo sa kaniya ang Negosyo Center at ang BMBE. Baka iyon ang simula ng pag-angat nila.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-9',
      week_label: 'AP 9 • Linggo 9',
      title: 'Quiz: AP 9 Linggo 9 — Programa para sa Impormal na Sektor',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-9-q1',
          question_text: 'Ano ang ibig sabihin ng BMBE?',
          options: [
            'Bangko para sa Micro Business Entrepreneurs',
            'Barangay Micro Business Enterprise',
            'Bureau of Market and Business Enterprises',
            'Basic Market Benefits for Employees'
          ],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Ito ang napakaliliit na negosyong sakop ng Republic Act No. 9178.'
        },
        {
          id: 'ap9-9-q2',
          question_text: 'Hanggang magkano ang kabuuang ari-arian ng negosyo, hindi kasama ang lupa, para maging BMBE?',
          options: ['₱3 milyon', '₱300 libo', '₱15 milyon', '₱100 milyon'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Hindi dapat humigit sa ₱3 milyon ang kabuuang ari-arian, hindi kasama ang halaga ng lupa.'
        },
        {
          id: 'ap9-9-q3',
          question_text: 'Saan nag-a-apply ng BMBE Certificate of Authority?',
          options: ['Sa Bangko Sentral ng Pilipinas', 'Sa Bureau of Customs', 'Sa Commission on Audit', 'Sa DTI Negosyo Center'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Ang DTI, sa pamamagitan ng Negosyo Center, ang nagbibigay ng sertipiko.'
        },
        {
          id: 'ap9-9-q4',
          question_text: 'Ano ang tawag sa maliit na pautang para sa mga hindi madaling makautang sa bangko?',
          options: ['Crop insurance', 'Foreign aid', 'Microfinance', 'Time deposit'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Nagbibigay ito ng puhunan sa maliliit na negosyante.'
        },
        {
          id: 'ap9-9-q5',
          question_text: 'Ano ang pangunahing layunin ng pamahalaan para sa impormal na sektor?',
          options: [
            'Ipasara ang lahat ng maliliit na tindahan',
            'Ilipat ang lahat ng vendor sa ibang bansa',
            'Tulungan itong unti-unting maging pormal',
            'Panatilihin itong walang anumang tala'
          ],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Nais itong bigyan ng proteksiyon at pagkakataong lumago.'
        },
        {
          id: 'ap9-9-q6',
          question_text: 'Umutang ng ₱3,000 sa "5-6" ang isang vendor. Magkano ang kabuuang babayaran niya?',
          options: ['₱3,600', '₱3,060', '₱3,300', '₱5,600'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] ₱3,000 ÷ 5 × 6 = ₱3,600, kaya ₱600 ang tubo.'
        },
        {
          id: 'ap9-9-q7',
          question_text: 'Bakit maituturing na may pakinabang at limitasyon ang hindi pagsakop ng Minimum Wage Law sa mga BMBE?',
          options: [
            'Tumataas ang sahod ngunit nawawalan ng kita ang pamahalaang lokal',
            'Dumarami ang papeles ngunit mas mabilis na lumalaki ang negosyo',
            'Nababawasan ang benta ngunit mas dumarami ang mga mamimili',
            'Gumagaan ang gastos ng may-ari ngunit maaaring bumaba ang sahod'
          ],
          correct_index: 3,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Nakatutulong ito sa maliit na negosyo, ngunit kailangang bantayan ang kapakanan ng empleyado.'
        },
        {
          id: 'ap9-9-q8',
          question_text: 'May ₱10,000 kang ipon at nais magsimula ng maliit na negosyo ng kakanin kasama ang magulang mo. Alin ang pinakamatalinong simula?',
          options: [
            'Umutang ng malaking halaga sa 5-6 para makaupa agad ng puwesto',
            'Subukan ang maliit na benta at alamin ang proseso ng pagpaparehistro',
            'Gastusin ang buong ipon sa karatula bago pa subukan ang paninda',
            'Magtinda nang palihim at iwasang magtala ng kita at mga gastos'
          ],
          correct_index: 1,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Mababa ang panganib habang natututo, at inihahanda ang negosyo na maging legal.'
        },
        {
          id: 'ap9-9-q9',
          question_text: 'Maraming programa ang pamahalaan ngunit kaunti ang vendor na nag-a-apply. Aling solusyon ang tumutugon sa kakulangan ng impormasyon?',
          options: [
            'Dagdagan ang mga kailangang papeles sa pagpaparehistro',
            'Pagmultahin agad ang lahat ng hindi pa nakarehistro',
            'Magdala ng help desk sa mga palengke at barangay',
            'Ilathala lamang ang mga tuntunin sa wikang banyaga'
          ],
          correct_index: 2,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Mas maraming makaaalam kapag ang tanggapan ang lumapit sa kanila.'
        },
        {
          id: 'ap9-9-q10',
          question_text: 'Aling proyekto ng klase ang direktang makatutulong sa mga vendor na malapit sa paaralan?',
          options: [
            'Gumawa ng listahan ng mga vendor na dapat paalisin sa lugar',
            'Gumawa ng simpleng gabay sa Filipino tungkol sa pagpaparehistro',
            'Magdaos ng botohan kung sino ang may pinakamurang paninda',
            'Humingi ng libreng pagkain kapalit ng pag-endorso sa klase'
          ],
          correct_index: 1,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] Nagagamit ang natutuhan upang maabot ng iba ang tulong ng pamahalaan.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap9-l10-panlabas',
    subject: 'Araling Panlipunan 9',
    gradeLevel: 'Grade 9',
    description: 'Linggo 10: Kalakalang Panlabas (Export vs. Import), WTO, ASEAN, APEC, RCEP, taripa at kota, at sintesis ng yunit.',
    accent: '#14b8a6',
    lesson: {
      id: 'tpl-lesson-ap9-10',
      module_id: 'template',
      quarter: 3,
      week_label: 'Linggo 10',
      title: 'Aralin 10: Ugnayan at Patakarang Panlabas',
      key_terms: 'Kalakalang Panlabas, Export, Import, Taripa, Kota (Quota), Balance of Trade, WTO, ASEAN, APEC, RCEP',
      content: '• Nakikipagkalakalan ang mga bansa dahil hindi pantay ang likas na yaman, kapital, kasanayan, at teknolohiya.\n• Export: pagluluwas ng produkto at serbisyo. Import: pag-aangkat mula sa ibang bansa.\n• Balance of trade = export − import. Surplus kapag positibo; deficit kapag negatibo.\n• Taripa: buwis sa inaangkat. Kota: limitasyon sa dami ng inaangkat.\n• Kasapi ang Pilipinas sa WTO, ASEAN, at APEC, at sa kasunduang RCEP na nagkabisa sa bansa noong Hunyo 2, 2023.',
      is_unlocked: false,
      sort_order: 10,
      slides: [
        {
          id: 'ap9-10-s1',
          template: 'concept',
          title: 'Ilang Bansa ang Nasa Bag Mo?',
          subtitle: 'Linggo 10 • Simulan Natin',
          bullets: [
            'Tingnan ang label ng cellphone, sapatos, at ballpen mo. Saan ginawa ang bawat isa?',
            'Layunin 1: Maipaliwanag kung bakit nakikipagkalakalan ang mga bansa.',
            'Layunin 2: Masuri ang epekto ng taripa, kota, at palitan ng piso.',
            'Layunin 3: Mapag-ugnay ang lahat ng aralin sa yunit tungo sa pambansang kaunlaran.'
          ]
        },
        {
          id: 'ap9-10-s2',
          template: 'concept',
          title: 'Bakit Kailangan ang Kalakalang Panlabas?',
          subtitle: 'Walang Bansang Nag-iisa',
          bullets: [
            'Hindi pantay ang likas na yaman, kapital, kasanayan, at teknolohiya ng mga bansa.',
            'Mas mabuting gawin ng isang bansa ang kaya nitong gawin sa mas mababang halaga, at bilhin ang iba. Ito ang diwa ng comparative advantage.',
            'Iniluluwas ng Pilipinas ang mga electronic product, saging, at produktong niyog; inaangkat nito ang petrolyo, makinarya, at trigo.'
          ]
        },
        {
          id: 'ap9-10-s3',
          template: 'comparison',
          title: 'Export vs. Import',
          subtitle: 'Dalawang Daloy ng Kalakalan',
          comparison_left: {
            heading: 'Export (Pagluluwas)',
            points: ['Ibinebenta natin sa ibang bansa', 'Nagpapasok ng dolyar at kita', 'Nagbibigay ng trabaho sa mga gumagawa rito']
          },
          comparison_right: {
            heading: 'Import (Pag-aangkat)',
            points: [
              'Binibili natin sa ibang bansa',
              'Pinupunan ang kulang o wala sa atin',
              'Nagdadala ng teknolohiya at mas maraming pagpipilian'
            ]
          }
        },
        {
          id: 'ap9-10-s4',
          template: 'hotspot',
          title: 'Tuklasin ang Pantalan',
          subtitle: 'Pintuan ng Kalakalan',
          image_data: '/lessons/ap9-pantalan.svg',
          image_caption: 'Pantalan na may barko, container, customs, at mga kalakal',
          hotspots: [
            {
              x: 33,
              y: 49,
              label: 'Barko at container',
              detail: 'Dito isinasakay ang karamihan ng kalakal sa pagitan ng mga bansa.'
            },
            { x: 90, y: 45, label: 'Bureau of Customs', detail: 'Sinusuri ang mga produkto at naniningil ng taripa.' },
            { x: 12, y: 77, label: 'Saging: export', detail: 'Galing sa Mindanao at ipinadadala sa ibang bansa.' },
            { x: 27.5, y: 78, label: 'Chips: export', detail: 'Electronic products ang pinakamalaking export ng Pilipinas.' },
            {
              x: 87,
              y: 80,
              label: 'Langis: import',
              detail: 'Binibili natin sa ibang bansa. Kapag tumaas ang presyo, maaaring tumaas ang pamasahe.'
            }
          ]
        },
        {
          id: 'ap9-10-s5',
          template: 'flashcards',
          title: 'Flashcards: Salita ng Kalakalan',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'Balance of Trade', back: 'Halaga ng export bawasan ng halaga ng import.' },
            { front: 'Trade Deficit', back: 'Mas malaki ang import kaysa export.' },
            { front: 'Trade Surplus', back: 'Mas malaki ang export kaysa import.' },
            { front: 'Taripa', back: 'Buwis sa produktong inaangkat.' },
            { front: 'Kota', back: 'Takdang limitasyon sa dami ng produktong maaaring iangkat.' },
            { front: 'Exchange Rate', back: 'Halaga ng piso kapag ipinalit sa salapi ng ibang bansa.' }
          ],
          glossary: [
            {
              front: 'Comparative Advantage',
              back: 'Kakayahang gumawa ng produkto nang mas mababa ang isinasakripisyo kaysa sa ibang bansa.'
            },
            { front: 'OFW', back: 'Overseas Filipino Worker: Pilipinong nagtatrabaho sa ibang bansa.' },
            { front: 'Exporter', back: 'Negosyanteng nagbebenta sa ibang bansa.' },
            { front: 'Importer', back: 'Negosyanteng bumibili mula sa ibang bansa.' },
            { front: 'Semiconductor', back: 'Maliit na piyesang nagpapagana sa cellphone, computer, at iba pa.' },
            { front: 'Suplay', back: 'Dami ng produktong handang ibenta.' },
            { front: 'Puhunan', back: 'Salapi o kagamitang ginagamit upang magnegosyo.' }
          ]
        },
        {
          id: 'ap9-10-s6',
          template: 'sorter',
          title: 'Laro: Export o Import?',
          subtitle: 'Mula sa Pananaw ng Pilipinas',
          sorter_buckets: ['Export', 'Import'],
          sorter_items: [
            { bucket: 0, text: 'Saging mula Davao na ibinenta sa Japan', why: 'Palabas ng bansa ang produkto.' },
            { bucket: 1, text: 'Petrolyong binili mula sa Gitnang Silangan', why: 'Papasok sa bansa ang produkto.' },
            {
              bucket: 0,
              text: 'Serbisyo ng call center sa Cebu para sa kompanya sa Amerika',
              why: 'Serbisyo ang iniluluwas, at dayuhan ang nagbabayad.'
            },
            {
              bucket: 1,
              text: 'Trigong ginagamit sa paggawa ng pandesal',
              why: 'Halos lahat ng trigo natin ay galing sa ibang bansa.'
            },
            {
              bucket: 0,
              text: 'Semiconductor na ginawa sa Laguna at ipinadala sa ibang bansa',
              why: 'Kabilang ito sa pinakamalalaking export ng bansa.'
            },
            { bucket: 1, text: 'Mga bagong tren na binili mula sa Japan', why: 'Makinarya ito na hindi pa ginagawa rito.' }
          ]
        },
        {
          id: 'ap9-10-s7',
          template: 'organizer',
          title: 'Concept Map: Mga Samahan at Kasunduan',
          subtitle: 'Kasama ang Pilipinas',
          organizer_center: 'Ugnayang Pangkalakalan',
          organizer_nodes: [
            { label: 'WTO', detail: 'World Trade Organization: pandaigdigang tuntunin at paglutas ng alitan sa kalakalan.' },
            { label: 'ASEAN', detail: 'Samahan ng mga bansa sa Timog-Silangang Asya, itinatag noong 1967.' },
            { label: 'APEC', detail: 'Pagtutulungan ng mga ekonomiya sa Asia-Pacific.' },
            { label: 'RCEP', detail: 'Kasunduang malayang kalakalan ng ASEAN at limang katuwang na bansa.' }
          ]
        },
        {
          id: 'ap9-10-s8',
          template: 'timeline',
          title: 'Pilipinas sa Kalakalang Pandaigdig',
          subtitle: 'I-drag ang Kasaysayan',
          timeline_events: [
            { when: '1967', title: 'ASEAN', detail: 'Itinatag sa Bangkok ng limang bansa, kasama ang Pilipinas.' },
            { when: '1989', title: 'APEC', detail: 'Nagsimula ang pagtutulungan ng mga ekonomiya sa Asia-Pacific.' },
            { when: '1995', title: 'WTO', detail: 'Nagsimula ang World Trade Organization, at kasapi ang Pilipinas mula noon.' },
            {
              when: '2023',
              title: 'RCEP',
              detail: 'Nagkabisa sa Pilipinas ang malaking kasunduan sa malayang kalakalan noong Hunyo 2.'
            },
            { when: '2025', title: 'Lumaki ang ASEAN', detail: 'Naging ika-11 kasapi ang Timor-Leste.' }
          ]
        },
        {
          id: 'ap9-10-s9',
          template: 'timeline',
          title: 'Paano Kung Tumaas ang Taripa?',
          subtitle: 'Imported na Sapatos na ₱1,000 • Lokal: ₱1,150',
          timeline_events: [
            {
              when: '0%',
              title: 'Walang taripa',
              detail: 'Mas mura ng ₱150 ang imported. Mahihirapan ang lokal na sapatero.',
              value: '₱1,000'
            },
            {
              when: '10%',
              title: 'Mababang taripa',
              detail: '₱1,000 + ₱100. Mas mura pa rin ang imported, pero ₱50 na lang ang agwat.',
              value: '₱1,100'
            },
            {
              when: '20%',
              title: 'Mas mura na ang lokal',
              detail: '₱1,000 + ₱200. Protektado ang lokal, pero mas mataas ang presyo sa mamimili.',
              value: '₱1,200'
            },
            {
              when: '30%',
              title: 'Mataas na taripa',
              detail: '₱1,000 + ₱300. Kaunti ang aangkat, at maaaring gumanti ng taripa ang ibang bansa.',
              value: '₱1,300'
            }
          ]
        },
        {
          id: 'ap9-10-s10',
          template: 'comparison',
          title: 'Bukas na Kalakalan vs. Proteksiyon',
          subtitle: 'Kailangan ng Balanse',
          comparison_left: {
            heading: 'Bukas na Kalakalan',
            points: [
              'Mas mura at mas marami ang pagpipilian',
              'Mas malawak ang pamilihan ng ating produkto',
              'Pumapasok ang puhunan at teknolohiya'
            ]
          },
          comparison_right: {
            heading: 'Proteksiyon',
            points: [
              'Nabibigyan ng panahong lumakas ang lokal',
              'Napoprotektahan ang magsasaka at manggagawa',
              'May kasiguruhan sa pagkain sa panahon ng krisis'
            ]
          }
        },
        {
          id: 'ap9-10-s11',
          template: 'concept',
          title: 'Kapag Humina ang Piso',
          subtitle: 'Sino ang Panalo, Sino ang Talo?',
          bullets: [
            'Halimbawa: mula ₱50 naging ₱60 ang isang dolyar. Ang produktong $10 ay mula ₱500 naging ₱600.',
            'Nahihirapan: bumibili ng imported, tulad ng petrolyo, kaya maaaring tumaas ang pamasahe.',
            'Nakikinabang: exporter at pamilya ng OFW, dahil mas maraming piso ang katumbas ng dolyar nila.'
          ]
        },
        {
          id: 'ap9-10-s12',
          template: 'scenario',
          title: 'Ikaw ang Kalihim ng Kalakalan',
          subtitle: 'Magpasya',
          scenario_text: 'Bumaha ng murang imported na sibuyas habang anihan. Natutuwa ang mga mamimili, pero nalulugi ang mga magsasaka. Ano ang irerekomenda mo?',
          scenario_choices: [
            {
              text: 'Ipagbawal ang lahat ng import habambuhay.',
              feedback: 'Kapag nagkulang ang ani, tataas nang husto ang presyo. Maaari ring gumanti ang ibang bansa.'
            },
            {
              text: 'Hayaan ang import anumang oras at dami.',
              feedback: 'Mura ngayon, pero kapag tumigil sa pagtatanim ang mga magsasaka, aasa tayo sa iba.'
            },
            {
              text: 'Limitahan ang import tuwing anihan at tulungan ang mga magsasaka sa imbakan.',
              feedback: 'Napoprotektahan ang magsasaka kapag marami ang ani, at may suplay pa rin kapag kulang.',
              is_best: true
            }
          ]
        },
        {
          id: 'ap9-10-s13',
          template: 'steps',
          title: 'Pagbubuo: Ikonekta ang 10 Aralin',
          subtitle: 'Sintesis ng Yunit',
          bullets: [
            'Patakarang piskal at pananalapi: pinatatatag ang presyo at trabaho.',
            'Ipon at pamumuhunan: pinanggagalingan ng puhunan ng mga negosyo.',
            'Agrikultura, industriya, paglilingkod, at impormal na sektor: lumilikha ng produkto, serbisyo, at hanapbuhay.',
            'Kalakalang panlabas: nagbubukas ng mas malaking pamilihan.',
            'Kapag maayos ang lahat, mas malapit tayo sa Matatag, Maginhawa, at Panatag na Buhay.'
          ]
        },
        {
          id: 'ap9-10-s14',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'Nagluwas ang isang bansa ng ₱800 bilyon at nag-angkat ng ₱1 trilyon. Ano ang kalagayan ng balance of trade nito?',
          scenario_choices: [
            {
              text: 'Trade deficit na ₱200 bilyon',
              feedback: '₱800B − ₱1,000B = −₱200B. Mas malaki ang inangkat kaysa iniluwas.',
              is_best: true
            },
            {
              text: 'Trade surplus na ₱200 bilyon',
              feedback: 'Surplus lang kapag mas malaki ang export. Baligtad ang kaso rito.'
            },
            { text: 'Balanse ang kalakalan', feedback: 'Balanse lamang kung magkapareho ang halaga ng export at import.' }
          ]
        },
        {
          id: 'ap9-10-s15',
          template: 'callout',
          title: 'Buod ng Buong Yunit',
          subtitle: 'Mula sa Iyo Hanggang sa Mundo',
          callout_text: 'Nagsisimula ang pambansang ekonomiya sa maliliit na pasya: ang resibong hiningi mo, ang perang inipon mo, ang produktong Pilipinong binili mo. Mag-aaral ka man, bahagi ka na ng pagbabago.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap9-10',
      week_label: 'AP 9 • Linggo 10',
      title: 'Quiz: AP 9 Linggo 10 — Kalakalang Panlabas',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap9-10-q1',
          question_text: 'Ano ang tawag sa pagbebenta ng produktong Pilipino sa ibang bansa?',
          options: ['Import', 'Kota', 'Export', 'Taripa'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Export ang pagluluwas; import naman ang pag-aangkat.'
        },
        {
          id: 'ap9-10-q2',
          question_text: 'Ano ang tawag sa takdang limitasyon sa dami ng produktong maaaring iangkat?',
          options: ['Taripa', 'Subsidyo', 'Surplus', 'Kota'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Dami ang nililimitahan ng kota; presyo ang naaapektuhan ng taripa.'
        },
        {
          id: 'ap9-10-q3',
          question_text: 'Aling samahan ang nangangasiwa sa pandaigdigang tuntunin sa kalakalan?',
          options: ['WHO', 'WTO', 'UNESCO', 'Interpol'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] World Trade Organization ang buong pangalan nito.'
        },
        {
          id: 'ap9-10-q4',
          question_text: 'Alin ang rehiyonal na samahan ng mga bansa sa Timog-Silangang Asya?',
          options: ['ASEAN', 'European Union', 'NATO', 'African Union'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Kabilang ang Pilipinas sa mga bansang nagtatag ng ASEAN noong 1967.'
        },
        {
          id: 'ap9-10-q5',
          question_text: 'Ano ang pangunahing dahilan ng pakikipagkalakalan ng mga bansa?',
          options: [
            'Ipinagbabawal ng batas ang paggawa ng sariling mga produkto',
            'Magkakapareho ang produktong nagagawa sa lahat ng mga bansa',
            'Nais ng bawat bansa na maubos agad ang sarili nitong salapi',
            'Hindi pantay ang yaman, kasanayan, at teknolohiya ng bawat isa'
          ],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Napupunan ng kalakalan ang wala o kulang sa isang bansa.'
        },
        {
          id: 'ap9-10-q6',
          question_text: 'Nagluwas ang Bansa Z ng ₱600 bilyon at nag-angkat ng ₱750 bilyon. Ano ang balance of trade nito?',
          options: ['Deficit na ₱150 bilyon', 'Surplus na ₱150 bilyon', 'Deficit na ₱750 bilyon', 'Surplus na ₱600 bilyon'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] ₱600B − ₱750B = −₱150B, kaya deficit.'
        },
        {
          id: 'ap9-10-q7',
          question_text: 'Ang imported na bag ay ₱800 at pinatawan ng 25% na taripa. Ang katulad na lokal na bag ay ₱950. Ano ang epekto?',
          options: [
            'Magiging mas mura ang imported na bag nang ₱150',
            'Magiging mas mura ang lokal na bag nang ₱50',
            'Magiging magkapareho ang presyo ng dalawang bag',
            'Magiging mas mahal ang lokal na bag nang ₱200'
          ],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] ₱800 + ₱200 = ₱1,000, kaya mas mura ang lokal na ₱950.'
        },
        {
          id: 'ap9-10-q8',
          question_text: 'Mula ₱50, naging ₱60 ang katumbas ng isang dolyar. Sino ang pinakamalamang na makinabang?',
          options: [
            'Negosyanteng nag-aangkat ng mga makina mula sa ibang bansa',
            'Drayber na gumagamit ng imported na langis sa pamamasada',
            'Pamilyang tumatanggap ng dolyar mula sa kamag-anak na OFW',
            'Estudyanteng bumibili ng aklat na may presyo sa dolyar'
          ],
          correct_index: 2,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Mas maraming piso ang katumbas ng bawat dolyar na natatanggap nila.'
        },
        {
          id: 'ap9-10-q9',
          question_text: 'Aling patakaran ang pinakabalanse para sa mamimili at sa lokal na magsasaka?',
          options: [
            'Mag-angkat ng pinakamarami tuwing panahon ng anihan',
            'Ihinto ang pag-aangkat kahit may matinding kakulangan',
            'Alisin ang lahat ng tulong sa mga lokal na magsasaka',
            'Mag-angkat lamang kapag kulang ang lokal na ani'
          ],
          correct_index: 3,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] May sapat na suplay ang mamimili at hindi nababagsakan ng presyo ang magsasaka.'
        },
        {
          id: 'ap9-10-q10',
          question_text: 'Bilang mamimili, paano mo masusuportahan ang lokal na industriya nang may mapanuring pag-iisip?',
          options: [
            'Bilhin ang anumang imported dahil tiyak na mas maganda ang kalidad',
            'Piliin ang lokal kapag maayos ang kalidad at makatwiran ang presyo',
            'Bilhin ang anumang lokal kahit mapanganib o sira ang produkto',
            'Iwasang tumingin sa label at bumili ayon sa sikat na patalastas'
          ],
          correct_index: 1,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Nakatutulong ito sa trabaho sa bansa habang hinihikayat ang mahusay na kalidad.'
        }
      ]
    }
  }
];
