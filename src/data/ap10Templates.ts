import type { SubjectLessonTemplate } from './subjectTemplates';

/*
 * Araling Panlipunan 10: 10 lessons, each with 13-14 slides and a 10-item quiz
 * (items 1-5 LOTS, 6-10 HOTS). Follows the same rules as ap9Templates.ts: 10+ slides,
 * exactly 10 items, pictures in public/lessons, and quiz week labels starting with the
 * subject so they never clash with AP 9.
 *
 * Refresh yearly: OFW cash remittances in Lesson 5 (2020-2025, BSP). Recheck when laws
 * change: voting ages, RA 11032 processing days, and freedom of information rules.
 */
export const AP10_TEMPLATES: SubjectLessonTemplate[] = [
  {
    id: 'tpl-ap10-l1-ligal',
    subject: 'Araling Panlipunan 10',
    gradeLevel: 'Grade 10',
    description: 'Konsepto ng pagkamamamayan, jus sanguinis, jus soli, naturalisasyon, expatriation, at dual citizenship.',
    accent: '#818cf8',
    lesson: {
      id: 'tpl-lesson-ap10-1',
      module_id: 'template',
      quarter: 3,
      week_label: 'Linggo 1',
      title: 'Konsepto at Ligal na Pananaw ng Pagkamamamayan',
      key_terms: 'Pagkamamamayan, Jus Sanguinis, Jus Soli, Naturalisasyon, Expatriation, Dual Citizenship',
      content: '• Ang pagkamamamayan (citizenship) ay ligal na ugnayan ng tao at estado na may kalakip na karapatan at tungkulin.\n• Sinusunod ng Pilipinas ang jus sanguinis: Pilipino ang anak kung Pilipino ang ama o ina, saanman siya ipinanganak. Ang jus soli naman ay batay sa lugar ng kapanganakan at sinusunod ng ilang ibang bansa.\n• Ang naturalisasyon ay ligal na proseso upang maging mamamayan ang isang dayuhan.\n• Ang expatriation ay pagtalikod o pagkawala ng pagkamamamayan. Ang dual citizenship ay pagiging mamamayan ng dalawang bansa nang sabay.\n• Sa RA 9225 (2003), maaaring mabawi o mapanatili ng natural-born na Pilipino ang pagkamamamayan kahit naging mamamayan na siya ng ibang bansa.',
      is_unlocked: false,
      sort_order: 1,
      slides: [
        {
          id: 'ap10-1-s1',
          template: 'concept',
          title: 'Ano ang Nagpapatunay na Pilipino Ka?',
          subtitle: 'Simulan Natin',
          bullets: [
            'Birth certificate ba? Apelyido? Wika? Kulay ng balat? Isipin muna bago magpatuloy.',
            'Layunin 1: Maipaliwanag ang ligal na kahulugan ng pagkamamamayan.',
            'Layunin 2: Maihambing ang jus sanguinis at jus soli.',
            'Layunin 3: Masuri ang mga sitwasyon ng naturalisasyon, expatriation, at dual citizenship.'
          ]
        },
        {
          id: 'ap10-1-s2',
          template: 'concept',
          title: 'Ano ang Pagkamamamayan?',
          subtitle: 'Ligal na Pananaw',
          bullets: [
            'Ligal na ugnayan ito ng tao at ng estado. Pinoprotektahan ka ng estado, at may tungkulin ka rito.',
            'Nakasaad sa Artikulo IV ng Saligang Batas ng 1987 kung sino ang mga mamamayang Pilipino.',
            'Natural-born ang tawag sa Pilipino na mula pagsilang, nang walang kailangang gawin para makuha ito.'
          ]
        },
        {
          id: 'ap10-1-s3',
          template: 'flashcards',
          title: 'Flashcards: Mga Ligal na Salita',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'Jus Sanguinis', back: 'Pagkamamamayang batay sa dugo o pagkamamamayan ng magulang.' },
            { front: 'Jus Soli', back: 'Pagkamamamayang batay sa lugar ng kapanganakan.' },
            { front: 'Naturalisasyon', back: 'Ligal na proseso upang maging mamamayan ang isang dayuhan.' },
            { front: 'Expatriation', back: 'Pagtalikod o pagkawala ng pagkamamamayan.' },
            { front: 'Dual Citizenship', back: 'Pagiging mamamayan ng dalawang bansa nang sabay.' },
            { front: 'Natural-Born', back: 'Mamamayan na mula pagsilang, walang kailangang gawin.' }
          ],
          glossary: [
            { front: 'Estado', back: 'Bansang may mamamayan, teritoryo, pamahalaan, at soberanya.' },
            { front: 'Saligang Batas', back: 'Pinakamataas na batas ng bansa. Tinatawag ding Konstitusyon.' },
            { front: 'Embahada', back: 'Tanggapan ng isang bansa sa ibang bansa.' },
            { front: 'Foundling', back: 'Batang inabandona na hindi kilala ang mga magulang.' },
            { front: 'Soberanya', back: 'Kapangyarihan ng estado na pamahalaan ang sarili.' }
          ]
        },
        {
          id: 'ap10-1-s4',
          template: 'venn',
          title: 'Venn: Jus Sanguinis at Jus Soli',
          subtitle: 'Dugo o Lupa?',
          comparison_left: {
            heading: 'Jus Sanguinis',
            points: [
              'Batay sa pagkamamamayan ng ama o ina',
              'Sinusunod ng Pilipinas',
              'Pilipino ang anak kahit ipinanganak sa ibang bansa'
            ]
          },
          comparison_right: {
            heading: 'Jus Soli',
            points: [
              'Batay sa lugar ng kapanganakan',
              'Sinusunod sa Estados Unidos at Canada, na may ilang eksepsiyon',
              'Hindi tinitingnan ang pagkamamamayan ng magulang'
            ]
          },
          comparison_both: ['Nakukuha mula sa pagsilang', 'Kinikilala ng batas ng estado', 'May kalakip na karapatan at tungkulin']
        },
        {
          id: 'ap10-1-s5',
          template: 'hotspot',
          title: 'Basahin ang Birth Certificate ni Marco',
          subtitle: 'Hanapin ang mga Patunay',
          image_data: '/lessons/ap10-sertipiko.svg',
          image_caption: 'Halimbawang sertipiko ng kapanganakan',
          hotspots: [
            { x: 6, y: 29, label: 'Pangalan', detail: 'Karapatan ng bawat bata ang magkaroon ng pangalan at pagkamamamayan.' },
            {
              x: 94,
              y: 41,
              label: 'Lugar ng kapanganakan',
              detail: 'Sa bansang may jus soli, maaaring maging mamamayan siya roon dahil dito siya ipinanganak.'
            },
            { x: 6, y: 56, label: 'Ama at ina', detail: 'Pilipino ang mga magulang, kaya Pilipino siya ayon sa jus sanguinis.' },
            {
              x: 94,
              y: 76,
              label: 'Rehistro',
              detail: 'Iniuulat sa embahada ng Pilipinas ang kapanganakan upang may opisyal na tala.'
            }
          ]
        },
        {
          id: 'ap10-1-s6',
          template: 'organizer',
          title: 'Concept Map: Sino ang Mamamayang Pilipino?',
          subtitle: 'Artikulo IV, Saligang Batas ng 1987',
          organizer_center: 'Mamamayang Pilipino',
          organizer_nodes: [
            { label: 'Noong 1987', detail: 'Mga Pilipino na nang pagtibayin ang Saligang Batas.' },
            { label: 'Ama o Ina', detail: 'Ang mga may amang Pilipino o inang Pilipino.' },
            { label: 'Pumili', detail: 'Ipinanganak bago Enero 17, 1973, may inang Pilipino, at pumiling maging Pilipino.' },
            { label: 'Naturalisado', detail: 'Mga dayuhang dumaan sa proseso ng batas.' }
          ]
        },
        {
          id: 'ap10-1-s7',
          template: 'timeline',
          title: 'Paano Nagbago ang Batas?',
          subtitle: 'I-drag ang Kasaysayan',
          timeline_events: [
            {
              when: '1935',
              title: 'Saligang Batas ng 1935',
              detail: 'Kung ina lang ang Pilipino at dayuhan ang ama, kailangan pang pumili ng anak pagsapit ng hustong gulang.'
            },
            {
              when: '1973',
              title: 'Pantay ang ama at ina',
              detail: 'Mula Enero 17, 1973, sapat na ang isa sa dalawang magulang ay Pilipino.'
            },
            {
              when: '1987',
              title: 'Kasalukuyang Saligang Batas',
              detail: 'Pinanatili ang jus sanguinis sa pamamagitan ng ama o ina.'
            },
            {
              when: '2003',
              title: 'RA 9225',
              detail: 'Maaaring mabawi ng mga natural-born na Pilipino ang pagkamamamayan kahit naging mamamayan na sila ng ibang bansa.'
            },
            {
              when: '2022',
              title: 'RA 11767',
              detail: 'Itinuturing na natural-born na Pilipino ang mga foundling na natagpuan sa Pilipinas.'
            }
          ]
        },
        {
          id: 'ap10-1-s8',
          template: 'sorter',
          title: 'Laro: Anong Konsepto Ito?',
          subtitle: 'Uriin ang Sitwasyon',
          sorter_buckets: ['Jus Sanguinis', 'Jus Soli', 'Naturalisasyon', 'Expatriation'],
          sorter_items: [
            {
              bucket: 0,
              text: 'Ipinanganak si Ana sa Saudi Arabia. Pilipino ang kaniyang ina at ama.',
              why: 'Dugo ng magulang ang batayan.'
            },
            {
              bucket: 2,
              text: 'Dumaan sa korte ang isang guro mula sa India upang maging Pilipino.',
              why: 'Ligal na proseso ito para sa dayuhan.'
            },
            {
              bucket: 1,
              text: 'Naging mamamayan ng Canada si Leo dahil doon siya ipinanganak.',
              why: 'Lugar ng kapanganakan ang batayan.'
            },
            { bucket: 3, text: 'Pormal na tinalikuran ni Rosa ang pagkamamamayan niya.', why: 'Kusang pagtalikod ito.' },
            {
              bucket: 0,
              text: 'Dayuhan ang ama ni Kim, ngunit Pilipino ang ina niya. Pilipino si Kim.',
              why: 'Sapat na ang isa sa mga magulang ay Pilipino.'
            }
          ]
        },
        {
          id: 'ap10-1-s9',
          template: 'steps',
          title: 'Suriin ang Kaso ni Marco',
          subtitle: 'Hakbang-hakbang na Pagsusuri',
          bullets: [
            'Mga datos: ipinanganak sa Estados Unidos si Marco. Parehong Pilipino ang magulang niya.',
            'Batas ng Pilipinas: jus sanguinis. Pilipino ang magulang, kaya natural-born na Pilipino siya.',
            'Batas ng Estados Unidos: jus soli. Doon siya ipinanganak, kaya mamamayan din siya roon.',
            'Konklusyon: may dual citizenship siya mula pagsilang, kahit wala siyang inaplayan.'
          ],
          reveal: true
        },
        {
          id: 'ap10-1-s10',
          template: 'comparison',
          title: 'Dual Citizenship vs. Dual Allegiance',
          subtitle: 'Magkaiba ang Dalawa',
          comparison_left: {
            heading: 'Dual Citizenship',
            points: [
              'Katayuang maaaring mangyari dahil sa batas ng dalawang bansa',
              'Hindi kailangang pinili ng tao',
              'Pinapayagan sa ilalim ng batas'
            ]
          },
          comparison_right: {
            heading: 'Dual Allegiance',
            points: [
              'Aktibong pagpapakita ng katapatan sa dalawang estado',
              'May kusang pagkilos ang tao',
              'Ayon sa Saligang Batas, taliwas ito sa pambansang interes'
            ]
          }
        },
        {
          id: 'ap10-1-s11',
          template: 'scenario',
          title: 'Si Lola Remy at ang Dalawang Pasaporte',
          subtitle: 'Magpasya',
          scenario_text: 'Natural-born na Pilipino si Lola Remy. Naging mamamayan siya ng Canada noong 1995. Gusto niyang umuwi, magnegosyo, at bumoto sa Pilipinas. Ano ang pinakamabuting payo?',
          scenario_choices: [
            {
              text: 'Sabihing hindi na siya puwedeng maging Pilipino kailanman.',
              feedback: 'Hindi ito totoo. May batas para sa mga natural-born na Pilipinong naging mamamayan ng ibang bansa.'
            },
            {
              text: 'Mag-apply para mabawi ang pagkamamamayang Pilipino sa ilalim ng RA 9225.',
              feedback: 'Tama. Manunumpa siya ng katapatan sa Republika at maibabalik ang mga karapatan niya, ayon sa mga kondisyon ng batas.',
              is_best: true
            },
            {
              text: 'Dumaan sa naturalisasyon gaya ng sinumang dayuhan.',
              feedback: 'Mas mahaba at hindi angkop. Para ito sa mga dayuhang hindi dating natural-born na Pilipino.'
            }
          ]
        },
        {
          id: 'ap10-1-s12',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'Isang sanggol ang iniwan sa harap ng ospital sa Cebu. Walang nakakakilala sa magulang niya. Ano ang pagkamamamayan niya ayon sa batas ngayon?',
          scenario_choices: [
            {
              text: 'Wala siyang pagkamamamayan hangga’t hindi nakikita ang magulang.',
              feedback: 'Iyan mismo ang iniiwasan ng batas: ang maging stateless ang bata.'
            },
            {
              text: 'Dayuhan siya hangga’t hindi naaampon.',
              feedback: 'Hindi kailangang maampon muna bago kilalanin ang pagkamamamayan niya.'
            },
            {
              text: 'Itinuturing siyang natural-born na Pilipino.',
              feedback: 'Tama. Iyan ang itinakda ng RA 11767 para sa mga foundling.',
              is_best: true
            }
          ]
        },
        {
          id: 'ap10-1-s13',
          template: 'callout',
          title: 'Pangunahing Aral',
          subtitle: 'Tandaan',
          callout_text: 'Hindi lang papel ang pagkamamamayan. Ugnayan ito: may bansang nagpoprotekta sa iyo, at may bansang umaasa sa iyo.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap10-1',
      week_label: 'AP 10 • Linggo 1',
      title: 'Quiz: AP 10 Linggo 1 — Konsepto at Ligal na Pananaw ng Pagkamamamayan',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap10-1-q1',
          question_text: 'Ano ang tawag sa ligal na ugnayan ng isang tao at ng estado na may kalakip na karapatan at tungkulin?',
          options: ['Naturalisasyon', 'Pagkamamamayan', 'Soberanya', 'Migrasyon'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Ang pagkamamamayan ay ugnayang may proteksiyon mula sa estado at pananagutan mula sa tao.'
        },
        {
          id: 'ap10-1-q2',
          question_text: 'Aling prinsipyo ang sinusunod ng Pilipinas sa pagtukoy ng pagkamamamayan?',
          options: ['Jus soli', 'Expatriation', 'Dual allegiance', 'Jus sanguinis'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Batay ito sa pagkamamamayan ng ama o ina, hindi sa lugar ng kapanganakan.'
        },
        {
          id: 'ap10-1-q3',
          question_text: 'Ano ang tawag sa ligal na proseso upang maging mamamayan ang isang dayuhan?',
          options: ['Naturalisasyon', 'Expatriation', 'Repatriation', 'Registration'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] May mga kondisyon at hakbang ang batas para sa naturalisasyon.'
        },
        {
          id: 'ap10-1-q4',
          question_text: 'Aling bahagi ng Saligang Batas ng 1987 ang nagsasaad kung sino ang mga mamamayang Pilipino?',
          options: ['Artikulo I', 'Artikulo III', 'Artikulo IV', 'Artikulo XIII'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Pagkamamamayan ang paksa ng Artikulo IV; Bill of Rights naman ang Artikulo III.'
        },
        {
          id: 'ap10-1-q5',
          question_text: 'Ano ang tawag sa pagtalikod o pagkawala ng pagkamamamayan?',
          options: ['Expatriation', 'Naturalisasyon', 'Immigration', 'Dual citizenship'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Halimbawa nito ang pormal na pagtalikod sa pagkamamamayan.'
        },
        {
          id: 'ap10-1-q6',
          question_text: 'Ipinanganak si Mia sa bansang may jus soli. Pilipino ang kaniyang ina at dayuhan ang ama. Ano ang pinakawastong konklusyon?',
          options: [
            'Mamamayan lamang siya ng bansang sinilangan niya',
            'Pilipino lamang siya dahil mas matimbang ang ina',
            'Wala siyang pagkamamamayan hanggang mag-18 siya',
            'Maaari siyang maging mamamayan ng dalawang bansa'
          ],
          correct_index: 3,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Nagtatagpo ang jus soli ng lugar at ang jus sanguinis sa pamamagitan ng ina.'
        },
        {
          id: 'ap10-1-q7',
          question_text: 'Isang doktor mula sa Korea ang matagal nang naninirahan sa Pilipinas at nais maging Pilipino. Wala siyang magulang na Pilipino. Ano ang angkop na proseso?',
          options: [
            'Pagbawi ng pagkamamamayan sa RA 9225',
            'Naturalisasyon ayon sa batas',
            'Pagrehistro bilang foundling sa korte',
            'Pagkuha lamang ng barangay certificate'
          ],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Para sa mga dayuhan ang naturalisasyon; ang RA 9225 ay para sa dating natural-born na Pilipino.'
        },
        {
          id: 'ap10-1-q8',
          question_text: 'Bakit mahalagang iparehistro agad ang kapanganakan ng bata?',
          options: [
            'Doon pa lamang siya nagkakaroon ng karapatan bilang isang tao',
            'Awtomatiko siyang nagiging mamamayan ng dalawang bansa',
            'May opisyal na patunay siya ng pagkakakilanlan at pagkamamamayan',
            'Hindi na niya kailangang tumupad ng tungkulin sa estado'
          ],
          correct_index: 2,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Kailangan ang rehistro sa paaralan, pasaporte, at iba pang serbisyo.'
        },
        {
          id: 'ap10-1-q9',
          question_text: 'Sinabi ng kaklase mo: "Hindi tunay na Pilipino si Kim kasi dayuhan ang tatay niya." Ano ang pinakamabuting tugon?',
          options: [
            'Sumang-ayon dahil ama ang batayan ng pagkamamamayan',
            'Ipaliwanag na sapat sa batas na Pilipino ang ina niya',
            'Hilingin kay Kim na ipakita ang pasaporte niya sa klase',
            'Manahimik dahil walang kinalaman ang batas sa usapan'
          ],
          correct_index: 1,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] Mula Enero 17, 1973, ama o ina ang batayan, kaya pantay ang dalawa.'
        },
        {
          id: 'ap10-1-q10',
          question_text: 'Tutulungan mo ang pinsan mong ipinanganak sa Japan ng mga magulang na Pilipino. Ano ang unang dapat gawin para sa mga dokumento niya?',
          options: [
            'Mag-apply ng naturalisasyon sa korte sa Maynila',
            'Hintaying mag-18 siya bago gumawa ng anuman',
            'Talikuran muna ang anumang ibang pagkamamamayan',
            'Iulat ang kapanganakan sa embahada ng Pilipinas'
          ],
          correct_index: 3,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Pilipino na siya ayon sa jus sanguinis; kailangan lang ang opisyal na tala.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap10-l2-aktibo',
    subject: 'Araling Panlipunan 10',
    gradeLevel: 'Grade 10',
    description: 'Lumawak na pananaw ng pagkamamamayan, bolunterismo, mapanagutang pagpapasya, at kabutihang panlahat.',
    accent: '#34d399',
    lesson: {
      id: 'tpl-lesson-ap10-2',
      module_id: 'template',
      quarter: 3,
      week_label: 'Linggo 2',
      title: 'Lumawak na Pananaw at Katangian ng Aktibong Mamamayan',
      key_terms: 'Lumawak na Pananaw, Aktibong Mamamayan, Bolunterismo, Kabutihang Panlahat, Mapanagutang Pagpapasya',
      content: '• Sa lumawak na pananaw, ang pagkamamamayan ay hindi lamang dokumento kundi aktibong pakikilahok sa lipunan.\n• Kasama rito ang paggigiit ng karapatan at pagtupad ng tungkulin para sa kabutihang panlahat.\n• Katangian ng aktibong mamamayan: nakikiisa, makabayan, mapanuri, at may pananagutan.\n• Ang bolunterismo ay kusang-loob na paglilingkod nang walang hinihintay na bayad.\n• Sa mapanagutang pagpapasya, tinitimbang ang epekto ng kilos sa kapwa bago kumilos.',
      is_unlocked: false,
      sort_order: 2,
      slides: [
        {
          id: 'ap10-2-s1',
          template: 'concept',
          title: 'May Pasaporte, Pero May Pakialam Ba?',
          subtitle: 'Simulan Natin',
          bullets: [
            'Dalawang magkapitbahay: pareho silang Pilipino sa papel. Ang isa, tumutulong sa barangay. Ang isa, puro reklamo. Pareho ba sila ng pagkamamamayan?',
            'Layunin 1: Maipaliwanag ang lumawak na pananaw ng pagkamamamayan.',
            'Layunin 2: Matukoy ang mga katangian ng aktibong mamamayan.',
            'Layunin 3: Makapagpasya para sa kabutihang panlahat.'
          ]
        },
        {
          id: 'ap10-2-s2',
          template: 'concept',
          title: 'Higit Pa sa Pasaporte',
          subtitle: 'Lumawak na Pananaw',
          bullets: [
            'Ang pagkamamamayan ay nakikita sa gawa: pakikilahok, pagtulong, at pagtatanong.',
            'Kasama rito ang paggigiit ng karapatan, hindi lamang ang pagsunod sa batas.',
            'Layunin nito ang kabutihang panlahat, o ang ikabubuti ng lahat at hindi ng iilan.'
          ]
        },
        {
          id: 'ap10-2-s3',
          template: 'flashcards',
          title: 'Flashcards: Wika ng Aktibong Mamamayan',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'Bolunterismo', back: 'Kusang-loob na paglilingkod nang walang hinihintay na bayad.' },
            { front: 'Kabutihang Panlahat', back: 'Kalagayang nakabubuti sa lahat, hindi lamang sa iilan.' },
            { front: 'Mapanuri', back: 'Nagtatanong at tumitingin sa ebidensiya bago maniwala.' },
            { front: 'Makabayan', back: 'Nagmamalasakit sa bansa at sa kapwa Pilipino sa gawa.' },
            { front: 'Pananagutan', back: 'Kahandaang harapin ang bunga ng sariling kilos.' },
            { front: 'Bayanihan', back: 'Sama-samang pagtutulungan ng pamayanan.' }
          ],
          glossary: [
            { front: 'Pansibiko', back: 'May kinalaman sa buhay at tungkulin bilang mamamayan.' },
            { front: 'SSLG', back: 'Supreme Secondary Learner Government, ang pamahalaan ng mga mag-aaral.' },
            { front: 'Pamayanan', back: 'Mga taong magkakasamang naninirahan at nag-uugnayan sa isang lugar.' },
            { front: 'Demokrasya', back: 'Pamahalaang nagmumula sa mamamayan ang kapangyarihan.' }
          ]
        },
        {
          id: 'ap10-2-s4',
          template: 'venn',
          title: 'Venn: Ligal at Lumawak na Pananaw',
          subtitle: 'Ano ang Pareho?',
          comparison_left: {
            heading: 'Ligal',
            points: ['Dokumento at katayuan ang tinitingnan', 'Nakabatay sa Saligang Batas at mga batas', 'Tanong: Mamamayan ka ba?']
          },
          comparison_right: {
            heading: 'Lumawak',
            points: [
              'Gawa at pakikilahok ang tinitingnan',
              'Kabutihang panlahat ang layunin',
              'Tanong: Ano ang ginagawa mo bilang mamamayan?'
            ]
          },
          comparison_both: ['May karapatan at tungkulin', 'Mahalaga sa maayos na lipunan', 'Nag-uugnay sa tao at sa bansa']
        },
        {
          id: 'ap10-2-s5',
          template: 'beforeafter',
          title: 'Isang Parke, Dalawang Kuwento',
          subtitle: 'I-drag para Makita ang Bolunterismo',
          before_image: '/lessons/ap10-parke-bago.svg',
          after_image: '/lessons/ap10-parke-pagkatapos.svg',
          before_label: 'Walang kumikilos',
          after_label: 'May bayanihan',
          callout_text: 'Walang bagong batas at walang malaking pondo. Ano ang nagpabago sa parke?'
        },
        {
          id: 'ap10-2-s6',
          template: 'hotspot',
          title: 'Sino-sino ang Aktibong Mamamayan?',
          subtitle: 'I-tap ang Bawat Gawain',
          image_data: '/lessons/ap10-parke-pagkatapos.svg',
          image_caption: 'Parkeng inaalagaan ng mga boluntaryo',
          hotspots: [
            { x: 24, y: 72, label: 'Pagtatanim', detail: 'Pangangalaga sa kalikasan para sa susunod na henerasyon.' },
            { x: 36, y: 62, label: 'Libreng pagtuturo', detail: 'Ibinabahagi ang oras at kaalaman nang walang bayad.' },
            { x: 80, y: 64, label: 'Paghihiwalay ng basura', detail: 'Maliit na disiplina araw-araw na may malaking epekto.' },
            { x: 90, y: 27, label: 'Iskedyul sa karatula', detail: 'Nagtatagal ang bolunterismo kapag may plano at pananagutan.' }
          ]
        },
        {
          id: 'ap10-2-s7',
          template: 'organizer',
          title: 'Concept Map: Aktibong Mamamayan',
          subtitle: 'Apat na Katangian',
          organizer_center: 'Aktibong Mamamayan',
          organizer_nodes: [
            { label: 'Nakikiisa', detail: 'Lumalahok sa gawain ng paaralan at barangay.' },
            { label: 'Makabayan', detail: 'Ipinakikita ang malasakit sa bansa sa pamamagitan ng gawa.' },
            { label: 'Mapanuri', detail: 'Sinusuri ang isyu bago pumanig o magbahagi.' },
            { label: 'May Pananagutan', detail: 'Tinutupad ang pangako at inaako ang pagkakamali.' }
          ]
        },
        {
          id: 'ap10-2-s8',
          template: 'timeline',
          title: 'Lakas ng Maraming Kamay',
          subtitle: 'Bawat Boluntaryo: 3 Oras sa Isang Sabado',
          timeline_events: [
            {
              when: '1 tao',
              title: 'Nagsimula ang isa',
              detail: 'Nalinis mo ang harap ng bahay ninyo. Maliit, pero may nakakita.',
              value: '3 oras'
            },
            { when: '5 tao', title: 'Sumama ang barkada', detail: 'Nalinis na ang buong kanto.', value: '15 oras' },
            {
              when: '20 tao',
              title: 'Sumali ang klase',
              detail: 'Kaya na ang parke at ang kanal sa tabi nito.',
              value: '60 oras'
            },
            {
              when: '50 tao',
              title: 'Sumama ang mga magulang',
              detail: 'May nagtanim, nagpinta, at nagluto pa ng meryenda.',
              value: '150 oras'
            },
            {
              when: '100 tao',
              title: 'Buong barangay',
              detail: 'Katumbas ito ng mahigit 37 araw ng trabaho ng isang taong nagtatrabaho ng 8 oras bawat araw.',
              value: '300 oras'
            }
          ]
        },
        {
          id: 'ap10-2-s9',
          template: 'sorter',
          title: 'Laro: Para sa Sarili o Para sa Lahat?',
          subtitle: 'Anong Interes ang Nangingibabaw?',
          sorter_buckets: ['Pansariling Interes', 'Kabutihang Panlahat'],
          sorter_items: [
            { bucket: 1, text: 'Water refill station para sa buong paaralan', why: 'Lahat ay makikinabang dito.' },
            {
              bucket: 0,
              text: 'Mamahaling jacket para lang sa mga opisyal ng SSLG',
              why: 'Iilan lang ang makikinabang sa pondo ng lahat.'
            },
            { bucket: 1, text: 'Pag-uulat ng sirang poste sa barangay', why: 'Kaligtasan ng lahat ang layunin.' },
            { bucket: 0, text: 'Pagsingit sa pila dahil kakilala ang guwardiya', why: 'Napeperhuwisyo ang iba.' },
            {
              bucket: 1,
              text: 'Libreng tutorial para sa mga batang hirap magbasa',
              why: 'Tumutulong ito sa kinabukasan ng pamayanan.'
            },
            {
              bucket: 0,
              text: 'Pagparada sa bangketa dahil malapit sa bahay',
              why: 'Ginhawa ng isa, panganib sa mga naglalakad.'
            }
          ]
        },
        {
          id: 'ap10-2-s10',
          template: 'steps',
          title: 'Mapanagutang Pagpapasya',
          subtitle: '4 na Tanong Bago Kumilos',
          bullets: [
            'Ano ang totoong nangyayari? Alamin muna ang datos.',
            'Sino ang maaapektuhan, lalo na ang mga hindi naririnig?',
            'Ano ang mga pagpipilian, at ano ang bunga ng bawat isa?',
            'Kaya ko bang ipagtanggol sa harap ng lahat ang pasya ko?'
          ]
        },
        {
          id: 'ap10-2-s11',
          template: 'scenario',
          title: 'Ang ₱20,000 ng SSLG',
          subtitle: 'Magpasya',
          scenario_text: 'May ₱20,000 ang SSLG. Gusto ng mga opisyal ng team-building sa resort. Samantala, sira ang tatlong gripo at walang sabon sa mga CR. Ikaw ang presidente. Ano ang gagawin mo?',
          scenario_choices: [
            {
              text: 'Ituloy ang resort dahil pinaghirapan naman ng mga opisyal.',
              feedback: 'Pondo ito ng lahat ng mag-aaral. Mawawala ang tiwala nila kapag iilan lang ang nakinabang.'
            },
            {
              text: 'Ayusin ang mga gripo, bumili ng sabon, at ipaskil ang resibo ng gastos.',
              feedback: 'Kabutihang panlahat ang inuna mo, at ipinakita mo pa kung saan napunta ang pera.',
              is_best: true
            },
            {
              text: 'Itago muna ang pera hanggang sa susunod na taon.',
              feedback: 'Ligtas ang pondo, pero tuloy ang problema sa kalinisan at kalusugan ngayon.'
            }
          ]
        },
        {
          id: 'ap10-2-s12',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'Sinusunod ni Dan ang lahat ng batas, pero hindi siya kailanman dumadalo, tumutulong, o nagtatanong tungkol sa pamayanan. Ano ang pinakatumpak na paglalarawan?',
          scenario_choices: [
            {
              text: 'Mabuti ang pagsunod niya, pero kulang pa sa aktibong pakikilahok.',
              feedback: 'Tama. Simula ang pagsunod sa batas; ang lumawak na pananaw ay humihingi ng pagkilos.',
              is_best: true
            },
            {
              text: 'Siya ang pinakamataas na halimbawa ng aktibong mamamayan.',
              feedback: 'Ang aktibong mamamayan ay hindi lang umiiwas sa mali, gumagawa rin ng mabuti.'
            },
            {
              text: 'Hindi siya mamamayan ayon sa batas.',
              feedback: 'Mamamayan pa rin siya sa ligal na pananaw. Ang usapan dito ay kung gaano siya kaaktibo.'
            }
          ]
        },
        {
          id: 'ap10-2-s13',
          template: 'callout',
          title: 'Hamong Pansibiko',
          subtitle: 'Pagnilayan',
          callout_text: 'Hindi mo kailangang hintaying maging opisyal para makatulong. Pumili ng isang maliit na problema sa paligid mo ngayong linggo, at simulan ang solusyon.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap10-2',
      week_label: 'AP 10 • Linggo 2',
      title: 'Quiz: AP 10 Linggo 2 — Lumawak na Pananaw at Katangian ng Aktibong Mamamayan',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap10-2-q1',
          question_text: 'Ano ang tawag sa kusang-loob na paglilingkod nang walang hinihintay na bayad?',
          options: ['Nasyonalismo', 'Konsumerismo', 'Bolunterismo', 'Indibidwalismo'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Boluntaryo ang tawag sa taong kusang naglilingkod.'
        },
        {
          id: 'ap10-2-q2',
          question_text: 'Ano ang pangunahing tinitingnan sa lumawak na pananaw ng pagkamamamayan?',
          options: [
            'Aktibong pakikilahok sa lipunan',
            'Hawak na pasaporte at mga sertipiko',
            'Haba ng paninirahan sa isang bansa',
            'Katayuan ng pamilya sa pamayanan'
          ],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Gawa ang sukatan sa lumawak na pananaw, hindi lamang dokumento.'
        },
        {
          id: 'ap10-2-q3',
          question_text: 'Ano ang tawag sa kalagayang nakabubuti sa lahat at hindi lamang sa iilan?',
          options: ['Pansariling interes', 'Kabutihang panlahat', 'Karapatang statutory', 'Pribadong pag-aari'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Common good ang katumbas nito sa Ingles.'
        },
        {
          id: 'ap10-2-q4',
          question_text: 'Anong katangian ang ipinakikita ng mamamayang tumitingin muna sa ebidensiya bago maniwala?',
          options: ['Masunurin', 'Matipid', 'Mapagbigay', 'Mapanuri'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Ang mapanuring mamamayan ay hindi basta naniniwala sa sabi-sabi.'
        },
        {
          id: 'ap10-2-q5',
          question_text: 'Ano ang unang dapat gawin sa mapanagutang pagpapasya?',
          options: [
            'Sundin ang opinyon ng karamihan',
            'Alamin ang totoong nangyayari',
            'Pumili ng pinakamadaling paraan',
            'Hintaying may ibang magpasya'
          ],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Nagsisimula sa tamang datos ang mahusay na pasya.'
        },
        {
          id: 'ap10-2-q6',
          question_text: 'Bakit hindi sapat ang pagsunod sa batas upang matawag na aktibong mamamayan?',
          options: [
            'Madalas na mali ang mga batas kaya dapat itong suwayin',
            'Para lamang sa mga opisyal ang pagsunod sa mga batas',
            'May mga suliraning nangangailangan ng kusang pagkilos',
            'Nawawala ang karapatan kapag laging sumusunod sa batas'
          ],
          correct_index: 2,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Nagsisimula sa pagsunod, ngunit kailangan ding makilahok at tumulong.'
        },
        {
          id: 'ap10-2-q7',
          question_text: 'May pondo ang klase para sa isang proyekto. Aling panukala ang pinakanagpapakita ng kabutihang panlahat?',
          options: [
            'Bentilador para sa silid na ginagamit ng lahat ng seksiyon',
            'Medalya para sa limang pinakamataas na estudyante sa klase',
            'Bagong cellphone para sa presidente upang madaling makontak',
            'Salo-salo para lamang sa mga nakapagbayad ng ambagan'
          ],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Pinakamarami ang nakikinabang, kahit ang hindi kabilang sa klase.'
        },
        {
          id: 'ap10-2-q8',
          question_text: 'Napansin mong madalas bumaha sa daan papuntang paaralan dahil barado ang kanal. Ano ang pinakaaktibong tugon?',
          options: [
            'Maghanap ng ibang daan at hayaan na ang mga kapitbahay na magreklamo',
            'Mag-post ng galit na komento at hintayin kung sino ang sasagot dito',
            'Sabihin sa mga kaklase na huwag na munang pumasok tuwing umuulan',
            'Ipagbigay-alam sa barangay at mag-alok na tumulong sa paglilinis'
          ],
          correct_index: 3,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Pinagsasama nito ang pakikipag-ugnayan sa pamahalaan at sariling pagkilos.'
        },
        {
          id: 'ap10-2-q9',
          question_text: 'Paano pinatitibay ng bolunterismo ang demokrasya?',
          options: [
            'Nababawasan ang pangangailangan na bumoto at makilahok sa mga halalan',
            'Napapalitan ng mga boluntaryo ang lahat ng opisyal ng pamahalaan',
            'Nagiging sapilitan para sa bawat mamamayan ang lahat ng uri ng serbisyo',
            'Natututo ang mga tao na magtiwala at lumutas ng problema nang magkakasama'
          ],
          correct_index: 3,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] Tiwala at ugnayan ng mga tao ang pundasyon ng demokratikong lipunan.'
        },
        {
          id: 'ap10-2-q10',
          question_text: 'Nangako si Liza na pamumunuan ang clean-up drive ngunit nakalimutan niya ito. Alin ang nagpapakita ng pananagutan?',
          options: [
            'Sinabing kasalanan ng mga kasama na hindi siya pinaalalahanan',
            'Umamin, humingi ng paumanhin, at nagtakda ng bagong petsa',
            'Nagkunwaring kinansela ito ng paaralan dahil sa masamang panahon',
            'Umalis sa samahan para hindi na siya matanong tungkol dito'
          ],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Inaako ng may pananagutan ang pagkakamali at gumagawa ng paraan para itama ito.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap10-l3-karapatan',
    subject: 'Araling Panlipunan 10',
    gradeLevel: 'Grade 10',
    description: 'Universal Declaration of Human Rights (UDHR), Bill of Rights, at natural, constitutional, at statutory rights.',
    accent: '#38bdf8',
    lesson: {
      id: 'tpl-lesson-ap10-3',
      module_id: 'template',
      quarter: 3,
      week_label: 'Linggo 3',
      title: 'Konsepto, Batayan, at Uri ng Karapatang Pantao',
      key_terms: 'Karapatang Pantao, UDHR, Bill of Rights, Natural Rights, Constitutional Rights, Statutory Rights',
      content: '• Ang karapatang pantao ay taglay ng bawat tao mula pagsilang, anuman ang lahi, kasarian, relihiyon, o katayuan.\n• Ang UDHR (1948) ang pandaigdigang pamantayan; ang Bill of Rights ay nasa Artikulo III ng Saligang Batas ng 1987.\n• Natural rights: likas sa tao. Constitutional rights: nasa Saligang Batas. Statutory rights: itinakda ng batas ng Kongreso.\n• Saklaw ng mga karapatan ang sibil at politikal, at ang pang-ekonomiya, panlipunan, at pangkultura.\n• May kalakip na tungkuling igalang ang karapatan ng iba.',
      is_unlocked: false,
      sort_order: 3,
      slides: [
        {
          id: 'ap10-3-s1',
          template: 'concept',
          title: 'Paano Kung Mawala Ito Bukas?',
          subtitle: 'Simulan Natin',
          bullets: [
            'Gumising ka isang araw: bawal nang magsalita, pumasok sa paaralan, o magsimba. Alin ang una mong ipaglalaban?',
            'Layunin 1: Maipaliwanag ang kahulugan at batayan ng karapatang pantao.',
            'Layunin 2: Mauri ang natural, constitutional, at statutory rights.',
            'Layunin 3: Masuri ang mga karapatan sa araw-araw na sitwasyon.'
          ]
        },
        {
          id: 'ap10-3-s2',
          template: 'concept',
          title: 'Ano ang Karapatang Pantao?',
          subtitle: 'Nakaugat sa Dignidad',
          bullets: [
            'Mga karapatang taglay ng bawat tao dahil siya ay tao. Hindi ito regalo ng pamahalaan.',
            'Para ito sa lahat: bata o matanda, mayaman o mahirap, mamamayan o dayuhan.',
            'Kaakibat nito ang tungkuling igalang ang parehong karapatan ng iba.'
          ]
        },
        {
          id: 'ap10-3-s3',
          template: 'flashcards',
          title: 'Flashcards: Mga Batayan at Uri',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'Dignidad', back: 'Likas na halaga ng bawat tao na dapat igalang.' },
            { front: 'UDHR', back: 'Universal Declaration of Human Rights, pinagtibay ng United Nations noong 1948.' },
            { front: 'Bill of Rights', back: 'Artikulo III ng Saligang Batas ng 1987.' },
            { front: 'Natural Rights', back: 'Karapatang likas sa tao kahit walang batas na nagsasabi, tulad ng mabuhay.' },
            { front: 'Constitutional Rights', back: 'Karapatang nakasulat at protektado ng Saligang Batas.' },
            { front: 'Statutory Rights', back: 'Karapatang itinakda ng batas ng Kongreso at maaaring baguhin ng bagong batas.' }
          ],
          glossary: [
            { front: 'United Nations', back: 'Samahan ng mga bansa para sa kapayapaan at pagtutulungan.' },
            { front: 'Due Process', back: 'Makatarungang proseso bago alisin ang buhay, kalayaan, o ari-arian.' },
            { front: 'Kongreso', back: 'Senado at Kamara de Representantes, ang gumagawa ng batas.' },
            {
              front: 'Diskriminasyon',
              back: 'Hindi patas na pagtrato dahil sa lahi, kasarian, relihiyon, kapansanan, o katayuan.'
            },
            { front: 'Saligang Batas', back: 'Pinakamataas na batas ng bansa. Tinatawag ding Konstitusyon.' }
          ]
        },
        {
          id: 'ap10-3-s4',
          template: 'venn',
          title: 'Venn: UDHR at Bill of Rights',
          subtitle: 'Ano ang Pareho?',
          comparison_left: { heading: 'UDHR', points: ['Pandaigdigang pamantayan', 'Pinagtibay ng United Nations noong 1948', 'May 30 artikulo'] },
          comparison_right: {
            heading: 'Bill of Rights',
            points: [
              'Nasa Saligang Batas ng Pilipinas',
              'Maipapatupad ng mga korte sa bansa',
              'Nililimitahan ang kapangyarihan ng pamahalaan'
            ]
          },
          comparison_both: [
            'Pinoprotektahan ang dignidad ng tao',
            'Kinikilala ang kalayaan sa pananalita at relihiyon',
            'Para sa lahat, walang itinatangi'
          ]
        },
        {
          id: 'ap10-3-s5',
          template: 'hotspot',
          title: 'Nasaan ang Karapatan sa Plaza?',
          subtitle: 'I-tap ang Bawat Lugar',
          image_data: '/lessons/ap10-plaza.svg',
          image_caption: 'Plaza na may simbahan, moske, paaralan, health center, at mga tao',
          hotspots: [
            {
              x: 16,
              y: 60,
              label: 'Simbahan at moske',
              detail: 'Kalayaan sa relihiyon. Walang maaaring pilitin o pagbawalang manampalataya.'
            },
            { x: 57, y: 61, label: 'Paaralan', detail: 'Karapatan sa edukasyon, isa sa mga karapatang panlipunan.' },
            { x: 87, y: 61, label: 'Health center', detail: 'Karapatan sa kalusugan.' },
            { x: 43, y: 75, label: 'Nagsasalita sa mikropono', detail: 'Kalayaan sa pananalita at mapayapang pagtitipon.' },
            { x: 78, y: 90, label: 'Nagtitinda', detail: 'Karapatang maghanapbuhay nang marangal.' }
          ]
        },
        {
          id: 'ap10-3-s6',
          template: 'organizer',
          title: 'Concept Map: Uri Ayon sa Pinagmulan',
          subtitle: 'Saan Nanggagaling?',
          organizer_center: 'Uri ng Karapatan',
          organizer_nodes: [
            { label: 'Natural', detail: 'Likas sa tao: mabuhay, lumaya, at magkaroon ng ari-arian.' },
            { label: 'Constitutional', detail: 'Nakasulat sa Saligang Batas: due process, pananalita, relihiyon.' },
            { label: 'Statutory', detail: 'Galing sa batas ng Kongreso: 13th month pay, diskuwento ng senior.' },
            { label: 'Dignidad', detail: 'Ang pinag-uugatan ng lahat.' }
          ]
        },
        {
          id: 'ap10-3-s7',
          template: 'sorter',
          title: 'Laro: Anong Uri ng Karapatan?',
          subtitle: 'Uriin ang Halimbawa',
          sorter_buckets: ['Constitutional', 'Statutory'],
          sorter_items: [
            { bucket: 0, text: 'Kalayaan sa pananalita', why: 'Nasa Artikulo III ng Saligang Batas.' },
            { bucket: 1, text: '20% na diskuwento ng mga senior citizen', why: 'Itinakda ito ng batas ng Kongreso.' },
            { bucket: 0, text: 'Karapatan sa due process', why: 'Unang seksiyon ito ng Bill of Rights.' },
            { bucket: 1, text: 'Mga benepisyo ng solo parent', why: 'Galing ito sa isang Republic Act.' },
            { bucket: 1, text: '13th month pay ng mga manggagawa', why: 'Itinakda ng batas, hindi ng Bill of Rights.' },
            { bucket: 0, text: 'Kalayaang pumili ng relihiyon', why: 'Protektado ito ng Bill of Rights.' }
          ]
        },
        {
          id: 'ap10-3-s8',
          template: 'timeline',
          title: 'Mahabang Laban Para sa Karapatan',
          subtitle: 'I-drag ang Kasaysayan',
          timeline_events: [
            { when: '1215', title: 'Magna Carta', detail: 'Sa England, nilimitahan nito ang kapangyarihan ng hari.' },
            {
              when: '1789',
              title: 'Declaration of the Rights of Man',
              detail: 'Sa France, ipinahayag na ang mga tao ay isinilang na malaya at pantay sa karapatan.'
            },
            {
              when: '1791',
              title: 'US Bill of Rights',
              detail: 'Idinagdag sa Konstitusyon ng Estados Unidos ang proteksiyon sa mga kalayaan.'
            },
            {
              when: '1948',
              title: 'UDHR',
              detail: 'Pagkatapos ng Ikalawang Digmaang Pandaigdig, nagkaisa ang mga bansa sa iisang pamantayan.'
            },
            {
              when: '1987',
              title: 'Bill of Rights ng Pilipinas',
              detail: 'Muling pinagtibay ang mga kalayaan pagkatapos ng Martial Law.'
            }
          ]
        },
        {
          id: 'ap10-3-s9',
          template: 'comparison',
          title: 'Dalawang Malawak na Kategorya',
          subtitle: 'Kalayaan at Kabuhayan',
          comparison_left: {
            heading: 'Sibil at Politikal',
            points: ['Mabuhay, magsalita, at manampalataya', 'Bumoto at lumahok sa pamahalaan', 'Makatarungang paglilitis']
          },
          comparison_right: {
            heading: 'Pang-ekonomiya, Panlipunan, Pangkultura',
            points: ['Edukasyon at kalusugan', 'Marangal na trabaho at sapat na pagkain', 'Sariling wika at kultura']
          }
        },
        {
          id: 'ap10-3-s10',
          template: 'steps',
          title: 'Suriin: May Karapatan Bang Nalabag?',
          subtitle: 'Kaso ni Jomar',
          bullets: [
            'Ang sitwasyon: pinagbintangan si Jomar ng pagnanakaw at agad pinatalsik sa paaralan nang hindi pinakinggan.',
            'Anong karapatan? Due process: dapat alam niya ang bintang at may pagkakataon siyang magpaliwanag.',
            'Saan nakasaad? Sa Artikulo III ng Saligang Batas at sa mga patakaran ng DepEd sa disiplina.',
            'Ano ang dapat gawin? Humingi ng pulong kasama ang magulang, guidance, at punong-guro.'
          ],
          reveal: true
        },
        {
          id: 'ap10-3-s11',
          template: 'scenario',
          title: 'Ang Limitasyon ng Kalayaan',
          subtitle: 'Magpasya',
          scenario_text: 'Nag-post ang kaklase mo ng gawa-gawang kuwento na nandaya raw sa exam si Ella. Nang sitahin, sinabi niya: "Freedom of speech ito!" Ano ang pinakamabuting tugon?',
          scenario_choices: [
            {
              text: 'Tama siya, lahat ng sasabihin ay protektado.',
              feedback: 'May hangganan ang kalayaan kapag nakasisira sa karapatan at dangal ng iba.'
            },
            {
              text: 'Alisin sa lahat ng estudyante ang karapatang mag-post.',
              feedback: 'Sobra ito. Napaparusahan ang marami dahil sa mali ng isa.'
            },
            {
              text: 'Ipaalalang may pananagutan ang malayang pananalita, at hilinging burahin at itama ang post.',
              feedback: 'Kalayaan at pananagutan ay magkasama. Napoprotektahan din ang dangal ni Ella.',
              is_best: true
            }
          ]
        },
        {
          id: 'ap10-3-s12',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'Gusto ng isang grupo na tanggalan ng karapatang mag-aral ang mga anak ng dayuhan sa bayan. Aling prinsipyo ang nilalabag?',
          scenario_choices: [
            {
              text: 'Para sa lahat ang karapatang pantao, mamamayan man o hindi.',
              feedback: 'Tama. Sa pagiging tao nakabatay ang karapatang pantao.',
              is_best: true
            },
            {
              text: 'Para lamang sa mga rehistradong botante ang mga karapatan.',
              feedback: 'Pagboto lang ang may ganiyang kondisyon, hindi ang edukasyon o dignidad.'
            },
            {
              text: 'Maaaring alisin ang karapatan kung gusto ng nakararami.',
              feedback: 'Pinoprotektahan ng karapatan ang minorya laban sa nakararami.'
            }
          ]
        },
        {
          id: 'ap10-3-s13',
          template: 'callout',
          title: 'Tandaan',
          subtitle: 'Pantay na Dignidad',
          callout_text: 'Hindi pribilehiyo ang karapatang pantao. Taglay mo ito, at taglay rin ito ng taong hindi mo kasundo.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap10-3',
      week_label: 'AP 10 • Linggo 3',
      title: 'Quiz: AP 10 Linggo 3 — Konsepto, Batayan, at Uri ng Karapatang Pantao',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap10-3-q1',
          question_text: 'Aling dokumento ng United Nations ang pandaigdigang pamantayan ng karapatang pantao?',
          options: [
            'Universal Declaration of Human Rights',
            'Declaration of the Rights of Man',
            'Treaty of Paris ng taong 1898',
            'ASEAN Economic Community Blueprint'
          ],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Pinagtibay ang UDHR noong Disyembre 10, 1948.'
        },
        {
          id: 'ap10-3-q2',
          question_text: 'Saan matatagpuan ang Bill of Rights ng Pilipinas?',
          options: ['Artikulo IV ng Saligang Batas', 'Unang aklat ng Labor Code', 'Artikulo III ng Saligang Batas', 'Preamble ng UDHR'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Pagkamamamayan naman ang paksa ng Artikulo IV.'
        },
        {
          id: 'ap10-3-q3',
          question_text: 'Ano ang tawag sa mga karapatang itinakda ng batas ng Kongreso?',
          options: ['Natural rights', 'Constitutional rights', 'Sovereign rights', 'Statutory rights'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Maaari itong dagdagan o baguhin ng bagong batas.'
        },
        {
          id: 'ap10-3-q4',
          question_text: 'Ano ang pinag-uugatan ng lahat ng karapatang pantao?',
          options: ['Yaman ng pamilya', 'Dignidad ng tao', 'Edad ng mamamayan', 'Laki ng bansa'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Taglay ng bawat tao ang dignidad mula pagsilang.'
        },
        {
          id: 'ap10-3-q5',
          question_text: 'Saang kategorya kabilang ang karapatan sa edukasyon at kalusugan?',
          options: [
            'Sibil at politikal na karapatan lamang',
            'Karapatan ng akusado sa paglilitis',
            'Karapatan ng mga dayuhang turista',
            'Pang-ekonomiya, panlipunan, at pangkultura'
          ],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Tungkol ang mga ito sa maayos at marangal na pamumuhay.'
        },
        {
          id: 'ap10-3-q6',
          question_text: 'Nagpasa ang Kongreso ng batas na nagbibigay ng dagdag na leave sa mga solo parent. Anong uri ng karapatan ito at bakit?',
          options: [
            'Statutory, dahil galing ito sa batas ng Kongreso',
            'Natural, dahil taglay ito ng lahat mula pagsilang',
            'Constitutional, dahil nasa Artikulo III ito',
            'Politikal, dahil tungkol ito sa pagboto'
          ],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Batas ng Kongreso ang lumikha ng benepisyo.'
        },
        {
          id: 'ap10-3-q7',
          question_text: 'May UDHR na. Bakit mahalaga pa rin ang Bill of Rights?',
          options: [
            'Pinapalitan nito ang lahat ng pandaigdigang kasunduan',
            'Para lamang ito sa mga opisyal ng pamahalaan',
            'Maipapatupad ito ng mga korte sa loob ng Pilipinas',
            'Inaalis nito ang mga tungkulin ng mamamayan'
          ],
          correct_index: 2,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Nagbibigay ito ng tiyak na proteksiyong maaaring ipaglaban sa korte.'
        },
        {
          id: 'ap10-3-q8',
          question_text: 'Inalis sa honor roll si Ben dahil sa relihiyon niya. Aling karapatan ang pinakadirektang nalabag?',
          options: [
            'Kalayaan sa paglalakbay at paninirahan',
            'Kalayaan sa relihiyon at pantay na pagtrato',
            'Karapatan laban sa sapilitang paggawa',
            'Karapatang magkaroon ng ari-arian'
          ],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Hindi maaaring maging batayan ng parusa ang pananampalataya.'
        },
        {
          id: 'ap10-3-q9',
          question_text: 'Pinagbintangan ang kaibigan mo ng pandaraya at pinarusahan agad nang hindi pinakinggan. Ano ang pinakaangkop na tulong?',
          options: [
            'Samahan siyang humingi ng maayos na pagdinig',
            'Ipagkalat online ang pangalan ng guro niya',
            'Payuhan siyang tanggapin na lang ang parusa',
            'Hikayatin ang klase na huwag nang pumasok'
          ],
          correct_index: 0,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Karapatan niya ang due process: malaman ang bintang at makapagpaliwanag.'
        },
        {
          id: 'ap10-3-q10',
          question_text: 'Aling kilos ang nagpapakita ng balanse ng karapatan at tungkulin sa pagpapahayag?',
          options: [
            'Sabihin ang anumang naisin kahit walang katotohanan',
            'Manahimik na lamang upang walang masaktan kailanman',
            'Pumuna gamit ang totoong datos at magalang na salita',
            'Gumamit ng pekeng account upang hindi managot dito'
          ],
          correct_index: 2,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] Malaya kang magpahayag, ngunit may pananagutan ka sa katotohanan at sa kapwa.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap10-l4-pangangalaga',
    subject: 'Araling Panlipunan 10',
    gradeLevel: 'Grade 10',
    description: 'Human rights advocacy, CHR, human rights defenders, katarungang panlipunan, at rule of law.',
    accent: '#fb7185',
    lesson: {
      id: 'tpl-lesson-ap10-4',
      module_id: 'template',
      quarter: 3,
      week_label: 'Linggo 4',
      title: 'Pangangalaga sa Karapatang Pantao sa Mga Isyung Panlipunan',
      key_terms: 'Human Rights Advocacy, CHR, Human Rights Defenders, Katarungang Panlipunan, Accountability, Rule of Law',
      content: '• Nagiging totoo ang karapatan kapag ipinagtatanggol at isinasabuhay.\n• Ang Commission on Human Rights (CHR) ay malayang tanggapang nagsisiyasat sa mga paglabag sa karapatang pantao. Hindi ito korte.\n• Ang human rights defenders ay mga taong mapayapang nagtatanggol sa karapatan ng iba.\n• Katarungang panlipunan: patas na pagkakataon, lalo na para sa mga bulnerableng sektor.\n• May mga batas para sa mga bata, kababaihan, katutubo, at may kapansanan.',
      is_unlocked: false,
      sort_order: 4,
      slides: [
        {
          id: 'ap10-4-s1',
          template: 'concept',
          title: 'May Batas Na, Bakit May Inaapi Pa?',
          subtitle: 'Simulan Natin',
          bullets: [
            'May batas laban sa bullying. May nakita ka na bang na-bully ngayong taon? Ano ang kulang?',
            'Layunin 1: Maipaliwanag ang papel ng CHR at ng mga human rights defender.',
            'Layunin 2: Matukoy ang mga bulnerableng sektor at ang mga batas para sa kanila.',
            'Layunin 3: Magawa ang tamang hakbang kapag may nakitang paglabag.'
          ]
        },
        {
          id: 'ap10-4-s2',
          template: 'concept',
          title: 'Mula Batas Tungong Gawa',
          subtitle: 'Human Rights Advocacy',
          bullets: [
            'Ang adbokasiya ay pagkilos upang maipaalam, maipagtanggol, at mapabuti ang karapatan ng tao.',
            'Magagawa ito ng lahat: estudyante, guro, mamamahayag, abogado, at samahan.',
            'Mas mabisa ito kapag may datos, mapayapa, at kasama ang mismong mga apektado.'
          ]
        },
        {
          id: 'ap10-4-s3',
          template: 'flashcards',
          title: 'Flashcards: Mga Tagapagtanggol',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'CHR', back: 'Commission on Human Rights: malayang tanggapang nagsisiyasat sa mga paglabag.' },
            { front: 'Human Rights Defender', back: 'Taong mapayapang nagtatanggol sa karapatan ng iba.' },
            { front: 'Katarungang Panlipunan', back: 'Patas na pagkakataon at pagbabahagi, lalo na para sa mahihirap.' },
            { front: 'Accountability', back: 'Pananagutan sa ginawa o hindi ginawa.' },
            { front: 'Rule of Law', back: 'Walang sinuman ang mas mataas sa batas.' },
            { front: 'Bulnerableng Sektor', back: 'Mga grupong mas madaling maabuso o mapabayaan.' }
          ],
          glossary: [
            { front: 'Adbokasiya', back: 'Pagsusulong ng isang layunin para sa ikabubuti ng lipunan.' },
            { front: 'Ebidensiya', back: 'Patunay tulad ng larawan, petsa, dokumento, o testigo.' },
            { front: 'Katutubo', back: 'Mga pangkat na may sariling kultura at lupaing ninuno.' },
            { front: 'PWD', back: 'Person with disability: taong may kapansanan.' },
            {
              front: 'Diskriminasyon',
              back: 'Hindi patas na pagtrato dahil sa lahi, kasarian, relihiyon, kapansanan, o katayuan.'
            },
            { front: 'Ramp', back: 'Daanang pahilig para sa wheelchair at iba pa.' }
          ]
        },
        {
          id: 'ap10-4-s4',
          template: 'organizer',
          title: 'Concept Map: Sino ang Mas Nangangailangan ng Proteksiyon?',
          subtitle: 'Mga Bulnerableng Sektor',
          organizer_center: 'Bulnerableng Sektor',
          organizer_nodes: [
            { label: 'Kabataan', detail: 'Ligtas na paglaki, pag-aaral, at proteksiyon sa pang-aabuso.' },
            { label: 'Kababaihan', detail: 'Pantay na oportunidad at kaligtasan sa bahay, trabaho, at kalye.' },
            { label: 'Katutubo', detail: 'Paggalang sa kultura at lupaing ninuno.' },
            { label: 'May Kapansanan', detail: 'Akses sa gusali, paaralan, at hanapbuhay.' }
          ]
        },
        {
          id: 'ap10-4-s5',
          template: 'beforeafter',
          title: 'Paaralan Para Kanino?',
          subtitle: 'I-drag para Makita ang Pagbabago',
          before_image: '/lessons/ap10-paaralan-bago.svg',
          after_image: '/lessons/ap10-paaralan-pagkatapos.svg',
          before_label: 'May naiiwan',
          after_label: 'Para sa lahat',
          callout_text: 'Pareho ang gusali. Sino ang dating hindi makapasok o natatakot pumasok?'
        },
        {
          id: 'ap10-4-s6',
          template: 'hotspot',
          title: 'Hanapin ang Katarungang Panlipunan',
          subtitle: 'I-tap ang mga Pagbabago',
          image_data: '/lessons/ap10-paaralan-pagkatapos.svg',
          image_caption: 'Paaralang may ramp, guidance desk, at mga poster laban sa bullying',
          hotspots: [
            { x: 92, y: 80, label: 'Ramp', detail: 'Makakapasok na ang mga naka-wheelchair. Hindi ito pabor; karapatan ito.' },
            {
              x: 33.5,
              y: 33,
              label: 'Poster laban sa bullying',
              detail: 'Alam ng lahat ang patakaran at kung saan magsusumbong.'
            },
            { x: 18, y: 71, label: 'Guidance desk', detail: 'May ligtas na lugar para makipag-usap nang walang takot.' },
            { x: 50, y: 72, label: 'Estudyanteng katutubo', detail: 'Malaya niyang naipakikita ang kaniyang kultura.' }
          ]
        },
        {
          id: 'ap10-4-s7',
          template: 'timeline',
          title: 'Mga Batas na Nagpoprotekta',
          subtitle: 'I-drag ang Kasaysayan',
          timeline_events: [
            {
              when: '1992',
              title: 'Mga bata at may kapansanan',
              detail: 'RA 7610 laban sa pang-aabuso sa bata, at RA 7277 o Magna Carta for Disabled Persons.'
            },
            {
              when: '1997',
              title: 'Mga katutubo',
              detail: 'Kinilala ng RA 8371 (IPRA) ang karapatan nila sa lupaing ninuno at kultura.'
            },
            {
              when: '2004',
              title: 'Kababaihan at kanilang anak',
              detail: 'Pinarurusahan ng RA 9262 ang karahasan laban sa kababaihan at kanilang mga anak.'
            },
            {
              when: '2013',
              title: 'Mga estudyante',
              detail: 'Inaatasan ng RA 10627 ang mga paaralan na magkaroon ng patakaran laban sa bullying.'
            },
            {
              when: '2019',
              title: 'Ligtas na kalye at online',
              detail: 'Pinarurusahan ng RA 11313 (Safe Spaces Act) ang panghaharas sa publiko, trabaho, paaralan, at internet.'
            }
          ]
        },
        {
          id: 'ap10-4-s8',
          template: 'comparison',
          title: 'Katarungang Panlipunan vs. Diskriminasyon',
          subtitle: 'Ano ang Epekto sa Tao?',
          comparison_left: {
            heading: 'Katarungang Panlipunan',
            points: [
              'May dagdag na suporta ang may mas malaking hadlang',
              'Naririnig ang boses ng mga apektado',
              'Lumalakas ang tiwala sa isa’t isa'
            ]
          },
          comparison_right: {
            heading: 'Diskriminasyon',
            points: [
              'Hinuhusgahan ang tao batay sa pinanggalingan',
              'Napagkakaitan ng trabaho, serbisyo, o paggalang',
              'Nagdudulot ng takot at hidwaan'
            ]
          }
        },
        {
          id: 'ap10-4-s9',
          template: 'sorter',
          title: 'Laro: Kanino Lalapit?',
          subtitle: 'Itugma ang Sitwasyon',
          sorter_buckets: ['Guidance / Paaralan', 'Barangay / Pulis', 'CHR'],
          sorter_items: [
            {
              bucket: 0,
              text: 'Paulit-ulit na tinutukso ang kaklase mo sa loob ng silid-aralan',
              why: 'Paaralan ang unang dapat kumilos sa bullying.'
            },
            {
              bucket: 1,
              text: 'Sinasaktan ng asawa ang kapitbahay ninyo',
              why: 'May VAW Desk ang barangay, at may Women and Children Protection Desk ang pulisya.'
            },
            {
              bucket: 2,
              text: 'Inaabuso umano ng mga awtoridad ang mga nakakulong',
              why: 'Nagsisiyasat ang CHR sa ganitong paglabag.'
            },
            {
              bucket: 0,
              text: 'May kumakalat na nakasasakit na group chat ng klase',
              why: 'Saklaw din ng patakaran ng paaralan ang cyberbullying.'
            },
            {
              bucket: 1,
              text: 'May batang iniwang mag-isa at sugatan sa bahay',
              why: 'Kailangan ng agarang tulong; may Barangay Council for the Protection of Children din.'
            }
          ]
        },
        {
          id: 'ap10-4-s10',
          template: 'steps',
          title: 'Ano ang Gagawin Kapag May Paglabag?',
          subtitle: '4 na Hakbang',
          bullets: [
            'Kaligtasan muna. Ilayo ang biktima sa panganib at tumawag sa 911 kung may agarang banta.',
            'Itala ang nangyari: petsa, oras, lugar, at mga nakakita. Huwag i-post ang mukha ng biktima.',
            'Magsumbong sa mapagkakatiwalaang nakatatanda at sa tamang tanggapan.',
            'Samahan at pakinggan ang biktima. Huwag siyang sisihin.'
          ],
          reveal: true
        },
        {
          id: 'ap10-4-s11',
          template: 'scenario',
          title: 'Ang Video sa Group Chat',
          subtitle: 'Magpasya',
          scenario_text: 'May nag-send ng video ng isang Grade 7 na pinagtatawanan dahil sa pananalita niya. Tawa nang tawa ang lahat sa group chat. Ano ang gagawin mo?',
          scenario_choices: [
            {
              text: 'Mag-react ng tawa para hindi ka mapag-initan.',
              feedback: 'Nakadaragdag ito sa sakit ng biktima at nagpapalakas ng loob ng nambu-bully.'
            },
            { text: 'Umalis sa group chat at kalimutan ito.', feedback: 'Nakaiwas ka, pero nag-iisa pa rin ang biktima.' },
            {
              text: 'Huwag i-share, sabihing mali ito, kausapin ang biktima, at ipaalam sa guidance.',
              feedback: 'Ipinagtanggol mo ang dignidad niya at sinunod ang tamang proseso. Isa kang human rights defender.',
              is_best: true
            }
          ]
        },
        {
          id: 'ap10-4-s12',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'Sinabi ng isang post: "Kayang magpakulong ng CHR ng mga lumalabag sa karapatan." Tama ba ito?',
          scenario_choices: [
            { text: 'Oo, dahil korte ang CHR.', feedback: 'Hindi ito korte. Ang korte ang humahatol at nagpapataw ng parusa.' },
            {
              text: 'Hindi; nagsisiyasat at nagrerekomenda ang CHR, at korte ang humahatol.',
              feedback: 'Tama. Mahalagang alam kung ano ang kaya at hindi kaya ng bawat tanggapan.',
              is_best: true
            },
            {
              text: 'Oo, kung may pahintulot ng barangay.',
              feedback: 'Walang kapangyarihan ang barangay na gawing korte ang CHR.'
            }
          ]
        },
        {
          id: 'ap10-4-s13',
          template: 'callout',
          title: 'Diwa ng Katarungan',
          subtitle: 'Tandaan',
          callout_text: 'Ang karapatan ay parang ilaw: may silbi lang kapag may nagbubukas. Maging isa sa mga nagbubukas nito para sa mga hindi naririnig.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap10-4',
      week_label: 'AP 10 • Linggo 4',
      title: 'Quiz: AP 10 Linggo 4 — Pangangalaga sa Karapatang Pantao sa Mga Isyung Panlipunan',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap10-4-q1',
          question_text: 'Aling malayang tanggapan ang nagsisiyasat sa mga paglabag sa karapatang pantao sa Pilipinas?',
          options: ['Commission on Elections', 'Commission on Audit', 'Civil Service Commission', 'Commission on Human Rights'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Itinatag ang CHR sa ilalim ng Saligang Batas ng 1987.'
        },
        {
          id: 'ap10-4-q2',
          question_text: 'Ano ang tawag sa prinsipyong walang sinuman ang mas mataas sa batas?',
          options: ['Majority rule', 'Rule of law', 'Checks and balances', 'Separation of powers'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Saklaw ng batas ang lahat, opisyal man o karaniwang mamamayan.'
        },
        {
          id: 'ap10-4-q3',
          question_text: 'Ano ang tawag sa mga taong mapayapang nagtatanggol sa karapatan ng iba?',
          options: ['Civil registrars', 'Public prosecutors', 'Human rights defenders', 'Foreign diplomats'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Maaaring estudyante, mamamahayag, abogado, o sinumang mamamayan.'
        },
        {
          id: 'ap10-4-q4',
          question_text: 'Aling konsepto ang tumutukoy sa patas na pagkakataon, lalo na para sa mga bulnerableng sektor?',
          options: ['Katarungang panlipunan', 'Pambansang soberanya', 'Malayang kalakalan', 'Karapatang politikal'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Social justice ang katumbas nito sa Ingles.'
        },
        {
          id: 'ap10-4-q5',
          question_text: 'Aling batas ang nag-aatas sa mga paaralan na magkaroon ng patakaran laban sa bullying?',
          options: ['RA 8371', 'RA 9262', 'RA 10627', 'RA 9225'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Ito ang Anti-Bullying Act of 2013.'
        },
        {
          id: 'ap10-4-q6',
          question_text: 'Nagpatayo ang paaralan ng ramp kahit dalawa lang ang estudyanteng naka-wheelchair. Bakit ito makatarungan?',
          options: [
            'Mas mura ito kaysa magpagawa ng bagong hagdanan',
            'Inaalis nito ang hadlang upang pantay silang makapag-aral',
            'Higit na mahalaga sila kaysa sa ibang mga estudyante',
            'Kailangan ito upang manalo ang paaralan sa paligsahan'
          ],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Ang katarungang panlipunan ay pagbibigay ng suporta ayon sa pangangailangan.'
        },
        {
          id: 'ap10-4-q7',
          question_text: 'May magagandang batas ngunit tuloy ang mga paglabag. Ano ang pinakamalamang na kulang?',
          options: [
            'Mas mahahabang pangalan para sa bawat batas',
            'Mas kaunting karapatan para sa mga mamamayan',
            'Mas mahigpit na pagbabawal sa pagsusumbong',
            'Pagpapatupad, pananagutan, at kaalaman ng mga tao'
          ],
          correct_index: 3,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Hindi kumikilos mag-isa ang batas; kailangan ang institusyon at mamamayan.'
        },
        {
          id: 'ap10-4-q8',
          question_text: 'Nakita mong may sinasaktang bata sa kapitbahay ninyo ngayon mismo. Ano ang una mong gagawin?',
          options: [
            'Humingi agad ng tulong sa nakatatanda, barangay, o 911',
            'Kunan ng video at i-post upang mapahiya ang nananakit',
            'Hintayin munang matapos ang linggo bago magsumbong',
            'Kausapin nang mag-isa ang nananakit sa loob ng bahay'
          ],
          correct_index: 0,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Kaligtasan ng bata at ng sarili mo ang una, kaya humingi ng tulong sa may kakayahan.'
        },
        {
          id: 'ap10-4-q9',
          question_text: 'Nais ng klase na tumulong sa mga katutubong estudyanteng bagong lipat. Alin ang pinakamagalang na paraan?',
          options: [
            'Ipasuot sa buong klase ang kanilang damit para sa biro',
            'Tanungin sila kung anong tulong ang kailangan nila',
            'Magpasya para sa kanila nang hindi sila kinakausap',
            'Hilingin sa kanilang itago muna ang kanilang kultura'
          ],
          correct_index: 1,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] Nagsisimula ang paggalang sa pakikinig sa mismong apektado.'
        },
        {
          id: 'ap10-4-q10',
          question_text: 'Nagsiyasat ang CHR at may nakitang paglabag ng isang opisyal. Ano ang karaniwang susunod upang mapanagot siya?',
          options: [
            'Magrerekomenda ito, at dadaan ang kaso sa tamang korte',
            'Ang CHR mismo ang maghahatol at magpapakulong sa kaniya',
            'Mawawalan ng bisa ang lahat ng utos ng naturang opisyal',
            'Boboto ang buong barangay kung siya ay may kasalanan'
          ],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Pagsisiyasat at rekomendasyon ang tungkulin ng CHR; korte ang humahatol.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap10-l5-global',
    subject: 'Araling Panlipunan 10',
    gradeLevel: 'Grade 10',
    description: 'Globalisasyon, pandaigdigang pagkamamamayan, statelessness, OFWs, brain drain, at kultural na pagkakakilanlan.',
    accent: '#f59e0b',
    lesson: {
      id: 'tpl-lesson-ap10-5',
      module_id: 'template',
      quarter: 3,
      week_label: 'Linggo 5',
      title: 'Mga Isyu sa Pagkakakilanlan, Pagkamamamayan, at Globalisasyon',
      key_terms: 'Globalisasyon, Global Citizenship, Statelessness, OFWs, Brain Drain, Kultural na Pagkakakilanlan',
      content: '• Ang globalisasyon ay lumalalim na ugnayan ng mga bansa sa kalakalan, teknolohiya, kultura, at paggalaw ng tao.\n• Global citizenship: malasakit at pananagutan sa buong sangkatauhan, habang nananatiling Pilipino.\n• Statelessness: walang bansang kumikilala sa isang tao bilang mamamayan.\n• Malaki ang ambag ng mga OFW: $35.63 bilyong cash remittances noong 2025, o 7.3% ng GDP (BSP). May kapalit itong brain drain at pagkakalayo ng pamilya.\n• Mahalagang pangalagaan ang wika at kultura sa gitna ng impluwensiyang banyaga.',
      is_unlocked: false,
      sort_order: 5,
      slides: [
        {
          id: 'ap10-5-s1',
          template: 'concept',
          title: 'Pilipino sa Buong Mundo',
          subtitle: 'Simulan Natin',
          bullets: [
            'K-drama sa gabi, sapatos mula sa Vietnam, tiyahin sa Dubai. Ilang bansa ang bahagi ng araw mo?',
            'Layunin 1: Maipaliwanag ang epekto ng globalisasyon sa pagkakakilanlan at pagkamamamayan.',
            'Layunin 2: Masuri ang mga ambag at hamon ng migrasyon.',
            'Layunin 3: Maipakita kung paano maging global citizen na Pilipino pa rin.'
          ]
        },
        {
          id: 'ap10-5-s2',
          template: 'concept',
          title: 'Ano ang Global Citizenship?',
          subtitle: 'Malasakit na Walang Hangganan',
          bullets: [
            'Pagkilala na konektado ang mga kilos natin sa buhay ng mga tao sa ibang bansa.',
            'Hindi nito pinapalitan ang pagiging Pilipino. Dinaragdagan nito ang saklaw ng malasakit mo.',
            'Halimbawa: pagbabawas ng plastik, paggalang sa ibang kultura, at pagtulong sa mga biktima ng sakuna.'
          ]
        },
        {
          id: 'ap10-5-s3',
          template: 'flashcards',
          title: 'Flashcards: Salita ng Mundo',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'Globalisasyon', back: 'Lumalalim na ugnayan ng mga bansa sa kalakalan, teknolohiya, kultura, at tao.' },
            { front: 'Stateless', back: 'Taong walang bansang kumikilala bilang mamamayan.' },
            { front: 'Brain Drain', back: 'Pag-alis ng maraming propesyonal upang magtrabaho sa ibang bansa.' },
            { front: 'Remittance', back: 'Perang ipinadadala ng nagtatrabaho sa ibang bansa sa pamilya.' },
            { front: 'Migrasyon', back: 'Paglipat ng tao mula sa isang lugar patungo sa iba.' },
            { front: 'Identidad', back: 'Mga katangiang nagpapakilala kung sino ka, tulad ng wika at kultura.' }
          ],
          glossary: [
            { front: 'OFW', back: 'Overseas Filipino Worker: Pilipinong nagtatrabaho sa ibang bansa.' },
            { front: 'GDP', back: 'Halaga ng lahat ng natapos na produkto at serbisyong nagawa sa loob ng bansa.' },
            { front: 'Refugee', back: 'Taong tumakas sa bansa dahil sa digmaan o pag-uusig.' },
            { front: 'DMW', back: 'Department of Migrant Workers: ahensiya para sa mga OFW.' },
            { front: 'Stereotype', back: 'Labis na pinasimpleng paniniwala tungkol sa isang grupo.' }
          ]
        },
        {
          id: 'ap10-5-s4',
          template: 'hotspot',
          title: 'Sa Paliparan: Mga Kuwento ng Migrasyon',
          subtitle: 'I-tap ang Bawat Tagpo',
          image_data: '/lessons/ap10-paliparan.svg',
          image_caption: 'Paliparan na may OFW, pamilya, immigration, at balikbayan box',
          hotspots: [
            {
              x: 50,
              y: 13,
              label: 'Eroplano',
              detail: 'Mas mabilis ang paggalaw ng tao, produkto, at ideya sa panahon ng globalisasyon.'
            },
            {
              x: 83,
              y: 62,
              label: 'Immigration',
              detail: 'Pasaporte ang patunay ng pagkamamamayan. Hindi ito makukuha ng taong stateless.'
            },
            { x: 39.5, y: 65, label: 'OFW na paalis', detail: 'Hanap niya ang mas mataas na kita para sa pamilya.' },
            { x: 14, y: 60, label: 'Naiwang pamilya', detail: 'Pagkakalayo ang isa sa pinakamabigat na kapalit.' },
            { x: 58, y: 71, label: 'Balikbayan box', detail: 'Tanda ng ugnayan at pagkakakilanlang Pilipino saanman sa mundo.' }
          ]
        },
        {
          id: 'ap10-5-s5',
          template: 'timeline',
          title: 'Padala ng mga Pilipino sa Ibang Bansa',
          subtitle: 'Cash Remittances Bawat Taon (BSP)',
          timeline_events: [
            {
              when: '2020',
              title: 'Panahon ng pandemya',
              detail: 'Bahagyang bumaba ang padala dahil maraming OFW ang nawalan ng trabaho.',
              value: '$29.9 bilyon'
            },
            { when: '2021', title: 'Pagbangon', detail: 'Lampas na sa antas bago ang pandemya.', value: '$31.4 bilyon' },
            {
              when: '2023',
              title: 'Patuloy na paglago',
              detail: 'Ginagamit ang padala sa pagkain, matrikula, at bahay.',
              value: '$33.5 bilyon'
            },
            {
              when: '2024',
              title: 'Bagong rekord',
              detail: 'Nakatutulong din ito sa pagpapatatag ng piso.',
              value: '$34.5 bilyon'
            },
            {
              when: '2025',
              title: 'Pinakamataas pa',
              detail: 'Katumbas ng 7.3% ng GDP. Sa likod ng bawat dolyar ay may pamilyang magkakalayo.',
              value: '$35.6 bilyon'
            }
          ]
        },
        {
          id: 'ap10-5-s6',
          template: 'comparison',
          title: 'Ambag vs. Hamon ng Migrasyon',
          subtitle: 'Dalawang Mukha',
          comparison_left: {
            heading: 'Mga Ambag',
            points: ['Kita para sa pamilya at ekonomiya', 'Bagong kasanayan at karanasan', 'Nakikilala ang husay ng Pilipino']
          },
          comparison_right: {
            heading: 'Mga Hamon',
            points: ['Brain drain sa ospital at paaralan', 'Pagkakalayo ng pamilya', 'Panganib ng pang-aabuso at illegal recruitment']
          }
        },
        {
          id: 'ap10-5-s7',
          template: 'concept',
          title: 'Ano ang Statelessness?',
          subtitle: 'Tao na Walang Bansa',
          bullets: [
            'Walang estadong kumikilala sa kanila. Madalas, mahirap makapag-aral, magtrabaho, o magpagamot.',
            'Mga sanhi: digmaan, diskriminasyon sa batas, pagkawala ng rehistro ng kapanganakan, o pagbabago ng hangganan.',
            'Noong 2022, sumali ang Pilipinas sa 1961 Convention on the Reduction of Statelessness.'
          ]
        },
        {
          id: 'ap10-5-s8',
          template: 'organizer',
          title: 'Concept Map: Pagkakakilanlan sa Gitna ng Globalisasyon',
          subtitle: 'Ano ang Nagpapanatili sa Atin?',
          organizer_center: 'Identidad na Pilipino',
          organizer_nodes: [
            { label: 'Wika', detail: 'Filipino at mga katutubong wika sa bahay at online.' },
            { label: 'Kultura', detail: 'Pagkain, musika, sayaw, at tradisyon.' },
            { label: 'Kasaysayan', detail: 'Pag-alam sa pinagmulan at mga aral nito.' },
            { label: 'Pagpapahalaga', detail: 'Bayanihan, paggalang, at malasakit sa pamilya.' }
          ]
        },
        {
          id: 'ap10-5-s9',
          template: 'sorter',
          title: 'Laro: Anong Isyu Ito?',
          subtitle: 'Uriin ang Sitwasyon',
          sorter_buckets: ['Brain Drain', 'Statelessness', 'Global Citizenship'],
          sorter_items: [
            {
              bucket: 0,
              text: 'Kulang ang nars sa ospital ng lalawigan dahil nasa ibang bansa na ang marami',
              why: 'Nauubusan ng propesyonal ang bansa.'
            },
            {
              bucket: 1,
              text: 'Hindi makapag-enrol si Amir dahil walang bansang kumikilala sa kaniya',
              why: 'Walang pagkamamamayan, walang dokumento.'
            },
            {
              bucket: 2,
              text: 'Nag-ipon ang klase para sa mga biktima ng lindol sa ibang bansa',
              why: 'Malasakit ito sa sangkatauhan.'
            },
            {
              bucket: 0,
              text: 'Lumipat sa Singapore ang tatlong pinakamahusay na guro sa agham',
              why: 'Kaalaman at kasanayan ang nawawala.'
            },
            {
              bucket: 2,
              text: 'Nagbawas ng plastik ang barangay para sa karagatang pinagsasaluhan ng mga bansa',
              why: 'Lokal na kilos na may pandaigdigang epekto.'
            }
          ]
        },
        {
          id: 'ap10-5-s10',
          template: 'steps',
          title: 'Kuwentahin Natin: Ang Padala ni Ate Joy',
          subtitle: 'Halimbawang Numero Lamang',
          bullets: [
            'Nagpapadala si Ate Joy ng $400 bawat buwan mula sa Dubai.',
            'Kung ₱55 ang isang dolyar: $400 × ₱55 = ₱22,000 bawat buwan.',
            'Kung maging ₱58: $400 × ₱58 = ₱23,200. May dagdag na ₱1,200.',
            'Pero kapag humina ang piso, maaari ring tumaas ang presyo ng imported na bilihin.'
          ],
          reveal: true
        },
        {
          id: 'ap10-5-s11',
          template: 'scenario',
          title: 'Aalis o Mananatili?',
          subtitle: 'Magpasya',
          scenario_text: 'Nars si Kuya Paolo sa ospital ng lalawigan. Inalok siya ng trabaho sa Germany na apat na beses ang sahod. Kulang ang nars sa ospital nila. Ano ang pinakamakatarungang tugon ng pamahalaan?',
          scenario_choices: [
            {
              text: 'Pagbawalan ang lahat ng nars na umalis ng bansa.',
              feedback: 'Nilalabag nito ang karapatang maglakbay, at hindi nalulutas ang mababang sahod.'
            },
            {
              text: 'Pagandahin ang sahod at kondisyon dito, at protektahan ang mga pipiliing umalis.',
              feedback: 'Iginagalang nito ang pagpili ng tao habang binabawasan ang dahilan ng brain drain.',
              is_best: true
            },
            {
              text: 'Hayaan na lang dahil may remittance naman.',
              feedback: 'Hindi mapapalitan ng pera ang nars na kailangan ng maysakit ngayon.'
            }
          ]
        },
        {
          id: 'ap10-5-s12',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'Mahilig si Trina sa anime at K-pop. Sinabi ng tito niya na hindi na siya tunay na Pilipino. Ano ang pinakabalanseng sagot?',
          scenario_choices: [
            {
              text: 'Maaari siyang humanga sa ibang kultura habang isinasabuhay ang sarili niyang kultura.',
              feedback: 'Tama. Ang pagiging bukas ay hindi pagtalikod.',
              is_best: true
            },
            {
              text: 'Dapat niyang itigil ang lahat ng banyaga.',
              feedback: 'Mahirap at hindi kailangan. Matagal nang nakikipagpalitan ng kultura ang mga Pilipino.'
            },
            {
              text: 'Wala nang halaga ang sariling kultura ngayon.',
              feedback: 'Ang sariling wika at kultura ang nagbibigay ng ugat at pagkakakilanlan.'
            }
          ]
        },
        {
          id: 'ap10-5-s13',
          template: 'callout',
          title: 'Pangunahing Aral',
          subtitle: 'Ugat at Pakpak',
          callout_text: 'Ang kultura mo ang ugat mo; ang mundo ang lilipadan mo. Kailangan mo ang dalawa.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap10-5',
      week_label: 'AP 10 • Linggo 5',
      title: 'Quiz: AP 10 Linggo 5 — Mga Isyu sa Pagkakakilanlan, Pagkamamamayan, at Globalisasyon',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap10-5-q1',
          question_text: 'Ano ang tawag sa lumalalim na ugnayan ng mga bansa sa kalakalan, teknolohiya, at kultura?',
          options: ['Kolonisasyon', 'Globalisasyon', 'Urbanisasyon', 'Naturalisasyon'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Mas mabilis ang daloy ng tao, produkto, at ideya dahil dito.'
        },
        {
          id: 'ap10-5-q2',
          question_text: 'Ano ang tawag sa taong walang bansang kumikilala bilang mamamayan?',
          options: ['Expatriate', 'Dual citizen', 'Stateless', 'Naturalisado'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Madalas silang nahihirapang makakuha ng dokumento at serbisyo.'
        },
        {
          id: 'ap10-5-q3',
          question_text: 'Ano ang tawag sa pag-alis ng maraming propesyonal upang magtrabaho sa ibang bansa?',
          options: ['Brain drain', 'Remittance', 'Outsourcing', 'Deportation'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Nababawasan ang mga dalubhasa sa loob ng bansa.'
        },
        {
          id: 'ap10-5-q4',
          question_text: 'Ano ang tawag sa perang ipinadadala ng mga OFW sa kanilang pamilya?',
          options: ['Taripa', 'Subsidyo', 'Dibidendo', 'Remittance'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Umabot sa $35.63 bilyon ang cash remittances noong 2025 ayon sa BSP.'
        },
        {
          id: 'ap10-5-q5',
          question_text: 'Ano ang kahulugan ng global citizenship?',
          options: [
            'Pagkakaroon ng pasaporte ng maraming bansa',
            'Pagtalikod sa pagkamamamayan ng sariling bansa',
            'Pagtira sa ibang bansa nang higit sa sampung taon',
            'Malasakit at pananagutan sa buong sangkatauhan'
          ],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Pananaw at gawa ito, hindi ligal na katayuan.'
        },
        {
          id: 'ap10-5-q6',
          question_text: 'Bakit malaking banta sa karapatan ang pagiging stateless?',
          options: [
            'Nagkakaroon siya ng napakaraming tungkulin sa lahat ng mga bansa',
            'Walang estadong obligadong magbigay sa kaniya ng dokumento at proteksiyon',
            'Kailangan niyang magbayad ng buwis sa dalawang bansa nang sabay',
            'Hindi na siya itinuturing na tao ayon sa karapatang pantao ng UN'
          ],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Taglay pa rin niya ang karapatan bilang tao, ngunit mahirap itong maipatupad.'
        },
        {
          id: 'ap10-5-q7',
          question_text: 'Nagpapadala si Ate ng $300 bawat buwan. Mula ₱55, naging ₱58 ang dolyar. Magkano ang nadagdag sa natatanggap ng pamilya?',
          options: ['₱900', '₱300', '₱1,740', '₱17,400'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] ₱3 ang dagdag bawat dolyar: $300 × ₱3 = ₱900.'
        },
        {
          id: 'ap10-5-q8',
          question_text: 'Aling patakaran ang makababawas sa brain drain nang hindi nilalabag ang karapatang maglakbay?',
          options: [
            'Pagbabawal sa pagkuha ng pasaporte ng mga nars at guro',
            'Pagpapataw ng multa sa mga pamilyang may kamag-anak na OFW',
            'Mas mataas na sahod at maayos na kondisyon sa trabaho',
            'Pagsasara ng mga kursong in-demand sa ibang mga bansa'
          ],
          correct_index: 2,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Tinutugunan nito ang dahilan ng pag-alis habang iginagalang ang kalayaan.'
        },
        {
          id: 'ap10-5-q9',
          question_text: 'May nag-alok sa pinsan mo ng trabaho sa ibang bansa: walang kontrata, tourist visa lang, at kailangang magbayad agad. Ano ang dapat gawin?',
          options: [
            'Magbayad agad bago maubos ang mga bakanteng puwesto',
            'Umalis na muna at ayusin ang mga papeles pagdating doon',
            'Ipasuri muna sa DMW kung lisensiyado ang recruiter',
            'Mangutang para makuha ang mas murang halaga ng alok'
          ],
          correct_index: 2,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Palatandaan ito ng illegal recruitment, na maaaring mauwi sa pang-aabuso.'
        },
        {
          id: 'ap10-5-q10',
          question_text: 'May bagong kaklaseng refugee mula sa ibang bansa. Alin ang pinakamahusay na halimbawa ng global citizenship?',
          options: [
            'Hayaan siyang mag-isa dahil aalis din naman siya sa huli',
            'Hilingin sa kaniyang kalimutan ang wika at tradisyon niya',
            'Tawagin siya ayon sa bansa niya sa halip na sa pangalan niya',
            'Tulungan siyang makibagay at matuto rin mula sa kultura niya'
          ],
          correct_index: 3,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] Paggalang at pagtutulungan ang diwa ng global citizenship.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap10-l6-hamon',
    subject: 'Araling Panlipunan 10',
    gradeLevel: 'Grade 10',
    description: 'Digital citizenship, misinformation vs disinformation, political apathy, kahirapan, at media literacy.',
    accent: '#ec4899',
    lesson: {
      id: 'tpl-lesson-ap10-6',
      module_id: 'template',
      quarter: 3,
      week_label: 'Linggo 6',
      title: 'Mga Hamon sa Pagkamamamayan sa Makabagong Panahon',
      key_terms: 'Digital Citizenship, Misinformation, Disinformation, Political Apathy, Media and Information Literacy',
      content: '• Digital citizenship: mapanagutan, ligtas, at etikal na paggamit ng teknolohiya.\n• Misinformation: maling impormasyong ibinahagi nang walang intensiyong manlinlang. Disinformation: sadyang panlilinlang.\n• Political apathy: kawalan ng pakialam sa mga usaping panlipunan at pampolitika.\n• Hadlang din ang kahirapan: mas mahirap makilahok kung kulang sa pagkain, oras, internet, o edukasyon.\n• Media and information literacy: suriin ang pinagmulan, petsa, at ebidensiya bago maniwala at magbahagi.',
      is_unlocked: false,
      sort_order: 6,
      slides: [
        {
          id: 'ap10-6-s1',
          template: 'concept',
          title: 'Na-share Mo na Ba ang Mali?',
          subtitle: 'Simulan Natin',
          bullets: [
            'Balikan ang huling tatlong bagay na na-share mo online. Tiningnan mo ba kung sino ang orihinal na nag-post at kung kailan?',
            'Layunin 1: Maipaliwanag ang digital citizenship.',
            'Layunin 2: Maihambing ang misinformation at disinformation.',
            'Layunin 3: Masuri ang isang post bago maniwala at magbahagi.'
          ]
        },
        {
          id: 'ap10-6-s2',
          template: 'concept',
          title: 'Ano ang Digital Citizenship?',
          subtitle: 'Mamamayan Ka Rin Online',
          bullets: [
            'Mapanagutan, ligtas, at etikal na paggamit ng internet at teknolohiya.',
            'May karapatan ka online: privacy, pananalita, at impormasyon. May tungkulin ka rin: katotohanan, paggalang, at pag-iingat.',
            'Totoo ang epekto ng kilos online: maaaring masira ang pangalan, kaligtasan, o halalan.'
          ]
        },
        {
          id: 'ap10-6-s3',
          template: 'flashcards',
          title: 'Flashcards: Salita ng Online na Mundo',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'Misinformation', back: 'Maling impormasyong ibinahagi nang walang intensiyong manlinlang.' },
            { front: 'Disinformation', back: 'Maling impormasyong sadyang ginawa upang manlinlang.' },
            { front: 'Political Apathy', back: 'Kawalan ng pakialam sa mga usaping panlipunan at pampolitika.' },
            { front: 'Media Literacy', back: 'Kakayahang suriin ang mga mensahe at pinagmulan nito.' },
            { front: 'Deepfake', back: 'Video o audio na pineke gamit ang AI para magmukhang totoo.' },
            { front: 'Clickbait', back: 'Nakakagulat na pamagat na ginawa para mag-click ka.' }
          ],
          glossary: [
            { front: 'Algorithm', back: 'Mga tuntuning nagpapasya kung ano ang lalabas sa feed mo.' },
            { front: 'Privacy', back: 'Karapatang kontrolin kung sino ang makaaalam ng personal mong impormasyon.' },
            { front: 'Troll', back: 'Account na sadyang nanggugulo o nagpapakalat ng galit.' },
            { front: 'LGU', back: 'Local government unit: lalawigan, lungsod, bayan, o barangay.' },
            { front: 'Headline', back: 'Pamagat ng balita.' }
          ]
        },
        {
          id: 'ap10-6-s4',
          template: 'venn',
          title: 'Venn: Misinformation at Disinformation',
          subtitle: 'Ano ang Pareho?',
          comparison_left: {
            heading: 'Misinformation',
            points: ['Walang intensiyong manlinlang', 'Madalas dahil hindi nagsuri', 'Hal. lumang litrato ng baha na inakalang bago']
          },
          comparison_right: {
            heading: 'Disinformation',
            points: [
              'Sadyang ginawa upang manlinlang',
              'May layunin: pera, kapangyarihan, o paninira',
              'Hal. pinekeng video ng isang tao'
            ]
          },
          comparison_both: ['Mali o nakalilinlang ang impormasyon', 'Maaaring makapinsala sa tao', 'Kumakalat dahil sa pag-share']
        },
        {
          id: 'ap10-6-s5',
          template: 'beforeafter',
          title: 'Alin ang Paniniwalaan Mo?',
          subtitle: 'I-drag para Ihambing',
          before_image: '/lessons/ap10-post-peke.svg',
          after_image: '/lessons/ap10-post-tama.svg',
          before_label: 'Kahina-hinala',
          after_label: 'Maaasahan',
          callout_text: 'Parehong tungkol sa klase bukas. Ano-ano ang limang pagkakaiba na nakita mo?'
        },
        {
          id: 'ap10-6-s6',
          template: 'hotspot',
          title: 'Hanapin ang Red Flags',
          subtitle: 'Suriin ang Post na Ito',
          image_data: '/lessons/ap10-post-peke.svg',
          image_caption: 'Halimbawang post na may maling impormasyon',
          hotspots: [
            {
              x: 91,
              y: 10.5,
              label: 'Sino ang nag-post?',
              detail: 'Walang beripikasyon at bagong gawa ang page. Hindi ito opisyal na account ng LGU o paaralan.'
            },
            {
              x: 91,
              y: 24,
              label: 'Sigaw at takot',
              detail: 'Puro malalaking titik at "bago burahin". Ginagamit ang emosyon para hindi ka mag-isip.'
            },
            {
              x: 91,
              y: 47,
              label: 'Lumang larawan',
              detail: '2019 pa ang kuha. I-reverse image search para malaman ang pinagmulan.'
            },
            { x: 91, y: 72, label: 'Walang pinagmulan', detail: '"Sabi ng kakilala" ay hindi ebidensiya.' },
            { x: 91, y: 85.7, label: 'Libo-libong shares', detail: 'Hindi patunay ng katotohanan ang dami ng nag-share.' }
          ]
        },
        {
          id: 'ap10-6-s7',
          template: 'timeline',
          title: 'Gaano Kabilis Kumalat ang Kasinungalingan?',
          subtitle: 'Kung Bawat Isa ay Mag-share sa 5 Tao',
          timeline_events: [
            { when: 'Ikaw', title: 'Isang pindot', detail: 'Ibinahagi mo ang post sa limang kaibigan.', value: '5 tao' },
            {
              when: 'Ikalawang hakbang',
              title: 'Ibinahagi rin nila',
              detail: 'Hindi na nila alam kung saan ito nanggaling.',
              value: '25 tao'
            },
            { when: 'Ikatlo', title: 'Umabot sa ibang paaralan', detail: 'May naniwala na at may nagalit na.', value: '125 tao' },
            { when: 'Ikaapat', title: 'Umabot sa mga magulang', detail: 'May hindi na pumasok dahil dito.', value: '625 tao' },
            {
              when: 'Ikalima',
              title: 'Buong bayan',
              detail: 'Kung ikaw ang tumigil sa simula, hindi na sana nakarating dito.',
              value: '3,125 tao'
            }
          ]
        },
        {
          id: 'ap10-6-s8',
          template: 'steps',
          title: 'Suriin Bago I-share',
          subtitle: '4 na Hakbang',
          bullets: [
            'Huminto. Nagulat, natakot, o nagalit ka ba? Iyan ang oras para magdahan-dahan.',
            'Alamin ang pinagmulan. Opisyal ba ang account? Sino ang sumulat?',
            'Ihambing. May nag-ulat bang iba pang mapagkakatiwalaang source? Ano ang petsa?',
            'Magpasya. Kung hindi tiyak, huwag i-share. Kung nagkamali ka, itama ito sa publiko.'
          ],
          reveal: true
        },
        {
          id: 'ap10-6-s9',
          template: 'sorter',
          title: 'Laro: Misinformation o Disinformation?',
          subtitle: 'May Intensiyon Ba?',
          sorter_buckets: ['Misinformation', 'Disinformation'],
          sorter_items: [
            {
              bucket: 0,
              text: 'Ibinahagi ni Lola ang maling lunas sa ubo dahil akala niya ay totoo',
              why: 'Gusto lang niyang tumulong.'
            },
            { bucket: 1, text: 'May gumawa ng pekeng screenshot para siraan ang isang guro', why: 'Sadyang paninira ito.' },
            {
              bucket: 0,
              text: 'Nag-post si Ben ng lumang larawan ng bagyo nang hindi tiningnan ang petsa',
              why: 'Hindi niya sinadyang manlinlang.'
            },
            { bucket: 1, text: 'Binayaran ang grupo para magkalat ng pekeng balita', why: 'May pera at layunin sa likod nito.' },
            { bucket: 1, text: 'Ginawang deepfake ang boses ng isang opisyal para makapanloko', why: 'Sadyang pineke ang boses.' },
            {
              bucket: 0,
              text: 'Mali ang naintindihan ni Ana sa anunsiyo at naikuwento niya ito',
              why: 'Pagkakamali sa pag-unawa ito.'
            }
          ]
        },
        {
          id: 'ap10-6-s10',
          template: 'organizer',
          title: 'Concept Map: Bakit Nawawalan ng Pakialam ang Tao?',
          subtitle: 'Ugat ng Political Apathy',
          organizer_center: 'Political Apathy',
          organizer_nodes: [
            { label: 'Kawalan ng Tiwala', detail: '"Pare-pareho lang naman sila."' },
            { label: 'Kahirapan', detail: 'Inuuna ang pagkain at trabaho kaysa pulong.' },
            { label: 'Kulang sa Kaalaman', detail: 'Hindi alam kung paano at saan lalahok.' },
            { label: 'Pagod sa Balita', detail: 'Labis na negatibong balita araw-araw.' }
          ]
        },
        {
          id: 'ap10-6-s11',
          template: 'scenario',
          title: '"Wala Namang Magbabago"',
          subtitle: 'Magpasya',
          scenario_text: 'Niyaya mo ang barkada na dumalo sa pulong ng kabataan sa barangay. Sabi ni Migs: "Sayang oras. Wala namang magbabago." Ano ang pinakamabisang tugon?',
          scenario_choices: [
            { text: '"Oo nga, huwag na lang."', feedback: 'Kapag walang dumalo, iilan ang magpapasya para sa inyong lahat.' },
            {
              text: '"Ang tamad mo naman!"',
              feedback: 'Lalo lang siyang lalayo. Hindi panghihiya ang gamot sa kawalan ng pag-asa.'
            },
            {
              text: '"Subukan natin: isang hiling lang, ilaw sa basketball court. Samahan mo ako."',
              feedback: 'Maliit at malinaw na layunin ang nagpapakita na may magagawa ang pakikilahok.',
              is_best: true
            }
          ]
        },
        {
          id: 'ap10-6-s12',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'Nakatanggap ka ng mensahe: "WALANG PASOK BUKAS! Galing sa DepEd!" Walang link at walang pirma. Ano ang una mong gagawin?',
          scenario_choices: [
            {
              text: 'I-forward agad sa GC ng klase para handa ang lahat.',
              feedback: 'Kung mali ito, marami ang hindi papasok dahil sa iyo.'
            },
            {
              text: 'Tingnan ang opisyal na page ng paaralan, LGU, o DepEd.',
              feedback: 'Tama. Ilang segundo lang ito, pero maraming tao ang napoprotektahan.',
              is_best: true
            },
            {
              text: 'Maniwala dahil malalaking titik ang ginamit.',
              feedback: 'Madalas na gamit ng pekeng balita ang malalaking titik at pagmamadali.'
            }
          ]
        },
        {
          id: 'ap10-6-s13',
          template: 'callout',
          title: 'Digital na Pananagutan',
          subtitle: 'Paalala',
          callout_text: 'Isang pindot ang simula ng kasinungalingan. Isang paghinto mo lang ang kailangan para maputol ito.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap10-6',
      week_label: 'AP 10 • Linggo 6',
      title: 'Quiz: AP 10 Linggo 6 — Mga Hamon sa Pagkamamamayan sa Makabagong Panahon',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap10-6-q1',
          question_text: 'Ano ang tawag sa mapanagutan at etikal na paggamit ng teknolohiya at internet?',
          options: ['Digital citizenship', 'Digital marketing', 'Cloud computing', 'Data mining'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Saklaw nito ang karapatan, kaligtasan, at tungkulin online.'
        },
        {
          id: 'ap10-6-q2',
          question_text: 'Ano ang tawag sa maling impormasyong sadyang ginawa upang manlinlang?',
          options: ['Misinformation', 'Miscommunication', 'Misinterpretation', 'Disinformation'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Intensiyon ang pagkakaiba nito sa misinformation.'
        },
        {
          id: 'ap10-6-q3',
          question_text: 'Ano ang tawag sa kawalan ng pakialam sa mga usaping panlipunan at pampolitika?',
          options: ['Political dynasty', 'Civic engagement', 'Political apathy', 'Public service'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Humihina ang demokrasya kapag walang nakikilahok.'
        },
        {
          id: 'ap10-6-q4',
          question_text: 'Ano ang tawag sa video o audio na pineke gamit ang AI upang magmukhang totoo?',
          options: ['Clickbait', 'Deepfake', 'Hashtag', 'Livestream'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Kaya mahalagang hanapin ang orihinal na pinagmulan.'
        },
        {
          id: 'ap10-6-q5',
          question_text: 'Aling kakayahan ang tumutulong sa pagsusuri ng pinagmulan at katotohanan ng mensahe?',
          options: [
            'Graphic design at video editing',
            'Media and information literacy',
            'Mabilis na pag-type at pagbasa',
            'Pagkakaroon ng maraming followers'
          ],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Tinuturuan nito ang tao na magtanong bago maniwala.'
        },
        {
          id: 'ap10-6-q6',
          question_text: 'Nag-share si Tita ng lumang larawan ng lindol dahil akala niya ay ngayon nangyari. Ano ito at bakit?',
          options: [
            'Disinformation, dahil mali ang kaniyang ibinahagi',
            'Deepfake, dahil hindi kuha ngayon ang larawan',
            'Misinformation, dahil hindi niya sinadyang manlinlang',
            'Political apathy, dahil hindi siya nagsaliksik'
          ],
          correct_index: 2,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Ang intensiyon ang nagtatakda kung misinformation o disinformation.'
        },
        {
          id: 'ap10-6-q7',
          question_text: 'Kung bawat isa ay magbabahagi sa 5 tao, ilan ang bagong makatatanggap sa ikatlong hakbang?',
          options: ['125', '15', '25', '625'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] 5 × 5 × 5 = 125.'
        },
        {
          id: 'ap10-6-q8',
          question_text: 'Bakit mas mahirap makilahok sa mga usaping panlipunan ang mga pamilyang lubhang naghihirap?',
          options: [
            'Inaalis ng batas ang karapatan nilang dumalo sa mga pulong',
            'Wala silang mga suliraning kailangang ipaabot sa pamahalaan',
            'Mas marami silang oras upang magsaliksik ng mga isyu online',
            'Nauubos ang oras at lakas nila sa pangunahing pangangailangan'
          ],
          correct_index: 3,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Kaya bahagi ng pagpapalakas ng demokrasya ang paglaban sa kahirapan.'
        },
        {
          id: 'ap10-6-q9',
          question_text: 'Napansin mong mali ang naibahagi mo kahapon at marami nang nag-react. Ano ang pinakamapanagutang gawin?',
          options: [
            'Burahin nang tahimik at umasang walang nakapansin',
            'Itama ito sa publiko at ipaliwanag ang tamang impormasyon',
            'Hayaan na lang dahil luma na ang post bukas',
            'Sabihing na-hack ang account mo kahit hindi totoo'
          ],
          correct_index: 1,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Naabot na ng mali ang marami, kaya dapat ding umabot ang pagtatama.'
        },
        {
          id: 'ap10-6-q10',
          question_text: 'Nais ng SSLG na labanan ang fake news sa paaralan. Aling proyekto ang may pinakamatagal na epekto?',
          options: [
            'Pagbabawal sa lahat ng estudyante na gumamit ng internet',
            'Pagpapaskil ng mga pangalan ng nagkamaling mag-share',
            'Isang araw na pag-post ng salitang "Huwag maniwala"',
            'Buwanang workshop kung paano magsuri ng balita'
          ],
          correct_index: 3,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] Kasanayan ang naiiwan sa mga estudyante kahit tapos na ang proyekto.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap10-l7-politikal',
    subject: 'Araling Panlipunan 10',
    gradeLevel: 'Grade 10',
    description: 'Pagboto (suffrage), matalinong pagboto, inisyatiba, referendum, partidong politikal, protesta, at petisyon.',
    accent: '#22d3ee',
    lesson: {
      id: 'tpl-lesson-ap10-7',
      module_id: 'template',
      quarter: 3,
      week_label: 'Linggo 7',
      title: 'Politikal na Pakikilahok ng Mamamayan',
      key_terms: 'Pagboto (Suffrage), Matalinong Pagboto, Inisyatiba, Referendum, Partidong Politikal, Petisyon',
      content: '• Ang suffrage ay karapatang bumoto ng mga mamamayang hindi bababa sa 18 taong gulang at nakatutugon sa mga kondisyon ng batas.\n• Sa Sangguniang Kabataan, maaaring bumoto ang mga rehistradong kabataang 15 hanggang 30 taong gulang.\n• Matalinong pagboto: suriin ang kakayahan, integridad, plataporma, at track record.\n• Inisyatiba: mamamayan ang nagmumungkahi ng batas. Referendum: mamamayan ang nag-aapruba o tumatanggi sa batas.\n• Lehitimong paraan din ang petisyon, mapayapang pagtitipon, at pagsali sa partido o samahan.',
      is_unlocked: false,
      sort_order: 7,
      slides: [
        {
          id: 'ap10-7-s1',
          template: 'concept',
          title: '15 Ka na Ba? May Boto Ka na',
          subtitle: 'Simulan Natin',
          bullets: [
            'Alam mo bang maaaring magparehistro para sa halalan ng Sangguniang Kabataan ang mga 15 taong gulang?',
            'Layunin 1: Maipaliwanag ang iba’t ibang paraan ng politikal na pakikilahok.',
            'Layunin 2: Makapagsuri ng kandidato gamit ang malinaw na pamantayan.',
            'Layunin 3: Maihambing ang inisyatiba at referendum.'
          ]
        },
        {
          id: 'ap10-7-s2',
          template: 'concept',
          title: 'Ano ang Suffrage?',
          subtitle: 'Karapatan at Tungkulin',
          bullets: [
            'Karapatang bumoto ng mga mamamayang hindi bababa sa 18 taong gulang, nakatira sa Pilipinas nang isang taon at sa lugar ng pagboboto nang anim na buwan.',
            'Hindi kailangang marunong bumasa o may ari-arian para makaboto.',
            'Sa SK, bumoboto ang mga rehistradong miyembro ng Katipunan ng Kabataan, edad 15 hanggang 30.'
          ]
        },
        {
          id: 'ap10-7-s3',
          template: 'flashcards',
          title: 'Flashcards: Wika ng Halalan',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'Suffrage', back: 'Karapatang bumoto.' },
            { front: 'Plataporma', back: 'Mga plano at prayoridad ng kandidato o partido.' },
            { front: 'Inisyatiba', back: 'Kapangyarihan ng mamamayan na magmungkahi ng batas.' },
            { front: 'Referendum', back: 'Pagboto ng mamamayan kung aaprubahan o tatanggihan ang isang batas.' },
            { front: 'Petisyon', back: 'Nakasulat na kahilingan na may mga lagda.' },
            { front: 'Comelec', back: 'Commission on Elections, nangangasiwa sa halalan.' }
          ],
          glossary: [
            { front: 'Track Record', back: 'Mga nagawa na ng isang tao sa nakaraan.' },
            { front: 'Partidong Politikal', back: 'Samahang may magkakatulad na adhikain na nagpapatakbo ng mga kandidato.' },
            { front: 'Katipunan ng Kabataan', back: 'Kabataang 15 hanggang 30 taong gulang na nakarehistro sa barangay.' },
            { front: 'Ordinansa', back: 'Batas na ginawa ng lokal na sanggunian.' },
            { front: 'Vote Buying', back: 'Pagbibigay ng pera o pabor kapalit ng boto. Ilegal ito, pati ang pagtanggap.' }
          ]
        },
        {
          id: 'ap10-7-s4',
          template: 'organizer',
          title: 'Concept Map: Mga Paraan ng Pakikilahok',
          subtitle: 'Higit Pa sa Araw ng Halalan',
          organizer_center: 'Politikal na Pakikilahok',
          organizer_nodes: [
            { label: 'Pagboto', detail: 'Pagpili ng mga pinuno.' },
            { label: 'Inisyatiba at Referendum', detail: 'Direktang pakikibahagi sa paggawa ng batas.' },
            { label: 'Petisyon at Pagtitipon', detail: 'Mapayapang pagpapaabot ng hinaing.' },
            { label: 'Partido at Samahan', detail: 'Sama-samang pagsulong ng plataporma.' }
          ]
        },
        {
          id: 'ap10-7-s5',
          template: 'hotspot',
          title: 'Suriin ang Polyeto ng Kandidato',
          subtitle: 'Hanapin ang Matibay at ang Mahina',
          image_data: '/lessons/ap10-polyeto.svg',
          image_caption: 'Halimbawang polyeto ng kandidatong kathang-isip',
          hotspots: [
            {
              x: 6,
              y: 34,
              label: 'Pangakong walang plano',
              detail: '"Libre ang lahat!" Saan kukunin ang pondo? Walang paliwanag.'
            },
            {
              x: 94,
              y: 47.5,
              label: 'Malinaw na plataporma',
              detail: 'May bilang, panahon, at pagkukunan ng pondo. Masusukat mo kung natupad.'
            },
            { x: 6, y: 59.5, label: 'Karanasan', detail: 'Mainam, pero alamin kung ano ang talagang nagawa niya roon.' },
            { x: 94, y: 72, label: 'Sikat na endorser', detail: 'Hindi patunay ng kakayahan ang kasikatan.' },
            {
              x: 6,
              y: 86,
              label: 'May kapalit na pera',
              detail: 'Palatandaan ito ng vote buying. Ilegal ang magbigay at tumanggap.'
            }
          ]
        },
        {
          id: 'ap10-7-s6',
          template: 'timeline',
          title: 'Sino ang Puwedeng Bumoto Noon at Ngayon?',
          subtitle: 'I-drag ang Kasaysayan',
          timeline_events: [
            {
              when: '1907',
              title: 'Iilan lamang',
              detail: 'Sa halalan para sa Philippine Assembly, mga lalaking may ari-arian, pinag-aralan, o dating posisyon lang ang bumoto.'
            },
            {
              when: '1937',
              title: 'Kababaihan',
              detail: 'Sa isang plebisito, napagtagumpayan ng kababaihang Pilipino ang karapatang bumoto.'
            },
            {
              when: '1973',
              title: 'Kabataang 18',
              detail: 'Ibinaba ng Saligang Batas ng 1973 ang edad ng pagboto mula 21 tungong 18.'
            },
            { when: '2003', title: 'Mga nasa ibang bansa', detail: 'Pinayagan ng RA 9189 ang overseas voting.' },
            { when: '2016', title: 'SK: 15 hanggang 30', detail: 'Pinalawak ng RA 10742 ang edad ng mga bumoboto sa SK.' }
          ]
        },
        {
          id: 'ap10-7-s7',
          template: 'comparison',
          title: 'Inisyatiba vs. Referendum',
          subtitle: 'Sino ang Nagsisimula?',
          comparison_left: {
            heading: 'Inisyatiba',
            points: [
              'Mamamayan ang nagmumungkahi ng batas o ordinansa',
              'Nangongolekta ng mga lagda',
              '"May gusto kaming idagdag na batas."'
            ]
          },
          comparison_right: {
            heading: 'Referendum',
            points: [
              'May batas o ordinansa nang pinagbobotohan',
              'Aaprubahan o tatanggihan ito ng mamamayan',
              '"Sang-ayon ba tayo sa batas na ito?"'
            ]
          }
        },
        {
          id: 'ap10-7-s8',
          template: 'steps',
          title: 'Kuwentahin Natin: Ilang Lagda ang Kailangan?',
          subtitle: 'Inisyatiba sa Barangay (RA 6735)',
          bullets: [
            'Gusto ninyong magmungkahi ng ordinansa para sa ligtas na tawiran.',
            'Kailangan ang lagda ng hindi bababa sa 10% ng mga rehistradong botante ng barangay.',
            'May 2,400 na rehistradong botante: 2,400 × 0.10 = 240.',
            '240 na lagda ang pinakamababang kailangan. Mga botante lang ang maaaring pumirma, pero maaari kang tumulong magpaliwanag.'
          ],
          reveal: true
        },
        {
          id: 'ap10-7-s9',
          template: 'sorter',
          title: 'Laro: Lehitimo o Hindi?',
          subtitle: 'Uriin ang Kilos',
          sorter_buckets: ['Lehitimong Pakikilahok', 'Labag sa Batas'],
          sorter_items: [
            { bucket: 0, text: 'Pagsulat ng petisyon para sa streetlight', why: 'Karapatan ang humiling sa pamahalaan.' },
            { bucket: 1, text: 'Pagtanggap ng ₱500 kapalit ng boto', why: 'Ilegal ang magbigay at tumanggap.' },
            { bucket: 0, text: 'Mapayapang rally sa plaza', why: 'Protektado ito ng Saligang Batas.' },
            { bucket: 1, text: 'Pagsira sa campaign poster ng kalaban', why: 'Labag ito at hindi makatarungan.' },
            { bucket: 0, text: 'Pagdalo sa debate ng mga kandidato', why: 'Mahusay na paraan ng pagsusuri.' },
            { bucket: 1, text: 'Pagboto gamit ang pangalan ng iba', why: 'Pandaraya ito sa halalan.' }
          ]
        },
        {
          id: 'ap10-7-s10',
          template: 'steps',
          title: 'Gumawa ng Scorecard',
          subtitle: 'Paano Maging Matalinong Botante?',
          bullets: [
            'Isulat ang tatlong pinakamahalagang isyu sa inyong pamayanan.',
            'Alamin ang plataporma ng bawat kandidato sa mga isyung iyon.',
            'Suriin ang track record at integridad gamit ang hindi bababa sa dalawang mapagkakatiwalaang source.',
            'Bigyan ng puntos ang bawat isa gamit ang parehong pamantayan, kahit paborito mo.'
          ]
        },
        {
          id: 'ap10-7-s11',
          template: 'scenario',
          title: 'May Sobre sa Mesa',
          subtitle: 'Magpasya',
          scenario_text: 'Dalawang araw bago ang halalan, may nag-abot ng ₱1,000 sa nanay mo. Sabi niya: "Tanggapin natin, pero iba ang iboboto ko." Ano ang pinakamabuting sabihin?',
          scenario_choices: [
            {
              text: '"Sige po, sayang naman."',
              feedback: 'Ilegal din ang pagtanggap. Binabawi ng ganitong pulitiko ang ginastos kapag nanalo.'
            },
            {
              text: '"Tanggihan po natin at i-report sa Comelec. Mas mahal ang tatlong taong maling serbisyo."',
              feedback: 'Napoprotektahan mo ang pamilya sa kaso at ang halaga ng boto ninyo.',
              is_best: true
            },
            { text: '"Kunin natin pati ang sa kabilang kandidato."', feedback: 'Dalawang beses lang nitong lalabagin ang batas.' }
          ]
        },
        {
          id: 'ap10-7-s12',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'Grade 10 ka, 15 taong gulang. Alin ang maaari mo nang gawin?',
          scenario_choices: [
            { text: 'Tumakbo bilang kagawad ng SK', feedback: 'Kailangang 18 hanggang 24 taong gulang ang mga opisyal ng SK.' },
            { text: 'Bumoto para sa Pangulo', feedback: 'Kailangang hindi bababa sa 18 taong gulang.' },
            {
              text: 'Magparehistro bilang botante ng SK at dumalo sa Katipunan ng Kabataan',
              feedback: 'Tama, kung nakatira ka na sa barangay nang anim na buwan. Alamin sa Comelec ang iskedyul ng rehistrasyon.',
              is_best: true
            }
          ]
        },
        {
          id: 'ap10-7-s13',
          template: 'callout',
          title: 'Kapangyarihan ng Boto',
          subtitle: 'Tandaan',
          callout_text: 'Isang araw lang ang halalan; ilang taon ang bunga. Simulan ngayon ang ugaling magtanong, magsuri, at makilahok.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap10-7',
      week_label: 'AP 10 • Linggo 7',
      title: 'Quiz: AP 10 Linggo 7 — Politikal na Pakikilahok ng Mamamayan',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap10-7-q1',
          question_text: 'Ano ang tawag sa karapatang bumoto?',
          options: ['Referendum', 'Petisyon', 'Suffrage', 'Plataporma'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Nakasaad ito sa Artikulo V ng Saligang Batas.'
        },
        {
          id: 'ap10-7-q2',
          question_text: 'Ano ang pinakamababang edad ng botante sa pambansang halalan?',
          options: ['15', '18', '21', '16'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Sa SK naman, 15 hanggang 30 taong gulang ang maaaring bumoto.'
        },
        {
          id: 'ap10-7-q3',
          question_text: 'Ano ang tawag sa kapangyarihan ng mamamayan na direktang magmungkahi ng batas?',
          options: ['Referendum', 'Impeachment', 'Recall', 'Inisyatiba'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Nagsisimula ito sa pangongolekta ng mga lagda.'
        },
        {
          id: 'ap10-7-q4',
          question_text: 'Aling ahensiya ang nangangasiwa sa mga halalan sa Pilipinas?',
          options: ['Comelec', 'CHR', 'COA', 'DILG'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Commission on Elections ang buong pangalan nito.'
        },
        {
          id: 'ap10-7-q5',
          question_text: 'Ano ang tawag sa mga plano at prayoridad na inilalahad ng isang kandidato?',
          options: ['Plataporma', 'Ordinansa', 'Petisyon', 'Balota'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Ito ang batayan kung ano ang gagawin niya kapag nanalo.'
        },
        {
          id: 'ap10-7-q6',
          question_text: 'May 3,000 rehistradong botante ang barangay. Ilang lagda ang kailangan para sa inisyatiba kung 10% ang hinihingi?',
          options: ['30', '150', '300', '1,000'],
          correct_index: 2,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] 3,000 × 0.10 = 300 na lagda.'
        },
        {
          id: 'ap10-7-q7',
          question_text: 'Aling pahayag ng kandidato ang pinakamadaling masukat kung natupad?',
          options: [
            '"Bibigyan ko kayo ng mas magandang kinabukasan"',
            '"Dalawang health center sa loob ng tatlong taon"',
            '"Ako ang tunay na may malasakit sa mahihirap"',
            '"Babaguhin ko ang lahat sa unang araw ko pa lang"'
          ],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] May tiyak na bilang at panahon, kaya masusubaybayan.'
        },
        {
          id: 'ap10-7-q8',
          question_text: 'Bakit nakapipinsala ang vote buying kahit iba ang ibinoto ng tumanggap?',
          options: [
            'Labag ito sa batas at ginagawang paninda ang boto',
            'Nababawasan nito ang bilang ng mga presinto',
            'Nawawalan ng bisa ang lahat ng boto sa buong bansa',
            'Napapahaba nito ang oras ng pagbibilang ng balota'
          ],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Parehong may pananagutan ang nagbigay at tumanggap.'
        },
        {
          id: 'ap10-7-q9',
          question_text: 'Walang ilaw ang daan papuntang paaralan. Aling hakbang ang pinakamabisa at lehitimo?',
          options: [
            'Harangan ang kalsada hanggang sa may dumating na opisyal',
            'Mag-post ng paninira laban sa kapitan gamit ang pekeng account',
            'Hintayin ang susunod na halalan bago magsabi ng hinaing',
            'Magpasa ng petisyong may mga lagda at datos sa sanggunian'
          ],
          correct_index: 3,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Mas malakas ang kahilingang may datos at suporta ng pamayanan.'
        },
        {
          id: 'ap10-7-q10',
          question_text: 'Magkaiba ang sinusuportahang kandidato ng magkakaibigan. Ano ang pinakamabuting paraan ng pag-uusap?',
          options: [
            'Iwasan nang magkita hanggang matapos ang halalan',
            'Pilitin ang lahat na sumunod sa pipiliin ng karamihan',
            'Ihambing ang plataporma gamit ang parehong pamantayan',
            'Pagtawanan ang kandidatong mababa sa mga survey'
          ],
          correct_index: 2,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] Maaaring magkaiba ng pasya habang iginagalang ang isa’t isa.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap10-l8-civil',
    subject: 'Araling Panlipunan 10',
    gradeLevel: 'Grade 10',
    description: 'Civil society, NGOs vs POs, grassroots mobilization, advocacy, fiscalizing, at community organizing.',
    accent: '#10b981',
    lesson: {
      id: 'tpl-lesson-ap10-8',
      module_id: 'template',
      quarter: 3,
      week_label: 'Linggo 8',
      title: 'Papel ng Civil Society, NGOs, at People’s Organizations',
      key_terms: 'Civil Society, NGOs, People’s Organizations (POs), Grassroots Mobilization, Advocacy, Fiscalizing',
      content: '• Ang civil society ay mga samahang itinatag ng mamamayan, hiwalay sa pamahalaan at sa mga negosyong kumikita.\n• NGO: pribadong samahang naglilingkod sa iba. PO: samahan ng mga mismong kasapi ng isang sektor o pamayanan.\n• Mga papel: pag-oorganisa, pagpapakilos mula sa ibaba, adbokasiya, at pagbabantay sa pondo (fiscalizing).\n• Kinikilala ng Saligang Batas ng 1987 ang papel ng mga samahang ito.\n• Empowerment ang bunga: may boses at kakayahan ang pamayanan.',
      is_unlocked: false,
      sort_order: 8,
      slides: [
        {
          id: 'ap10-8-s1',
          template: 'concept',
          title: 'Nang Magsama-sama ang mga Kapitbahay',
          subtitle: 'Simulan Natin',
          bullets: [
            'Isang mangingisda ang nagreklamo: walang nangyari. Limampung mangingisda ang nag-organisa: nakipag-usap ang mayor. Ano ang nagbago?',
            'Layunin 1: Maipaliwanag ang kahulugan ng civil society.',
            'Layunin 2: Maihambing ang NGO at PO.',
            'Layunin 3: Masuri kung paano nakapagdudulot ng pagbabago ang mga samahan.'
          ]
        },
        {
          id: 'ap10-8-s2',
          template: 'concept',
          title: 'Ano ang Civil Society?',
          subtitle: 'Ikatlong Sektor ng Lipunan',
          bullets: [
            'Mga samahang itinatag ng mamamayan, hiwalay sa pamahalaan at sa mga negosyong kumikita.',
            'Kabilang dito ang mga NGO, PO, kooperatiba, samahang pansimbahan, at samahan ng kabataan.',
            'Tulay ito sa pagitan ng mamamayan at pamahalaan: naglilingkod, nagmumungkahi, at nagbabantay.'
          ]
        },
        {
          id: 'ap10-8-s3',
          template: 'flashcards',
          title: 'Flashcards: Salita ng Samahan',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'NGO', back: 'Non-governmental organization: pribadong samahang naglilingkod sa iba.' },
            { front: 'PO', back: 'People’s organization: samahan ng mismong mga kasapi ng isang sektor.' },
            { front: 'Adbokasiya', back: 'Pagsusulong ng patakaran o pagbabago para sa ikabubuti ng lipunan.' },
            { front: 'Fiscalizing', back: 'Pagbabantay kung wasto ang paggamit ng pondo ng bayan.' },
            { front: 'Grassroots', back: 'Mula sa karaniwang mamamayan, hindi mula sa itaas.' },
            { front: 'Empowerment', back: 'Pagkakaroon ng boses, kakayahan, at kapangyarihang magpasya.' }
          ],
          glossary: [
            { front: 'Kooperatiba', back: 'Samahang pag-aari ng mga kasapi na sama-samang kumikita at nagpapasya.' },
            { front: 'Sektor', back: 'Pangkat ng mga taong may magkakatulad na gawain o kalagayan.' },
            { front: 'Bakawan', back: 'Punong tumutubo sa baybayin na humaharang sa alon at tirahan ng isda.' },
            { front: 'Boluntaryo', back: 'Taong kusang naglilingkod nang walang bayad.' },
            { front: 'Adhikain', back: 'Layuning nais makamit.' }
          ]
        },
        {
          id: 'ap10-8-s4',
          template: 'venn',
          title: 'Venn: NGO at PO',
          subtitle: 'Ano ang Pareho?',
          comparison_left: {
            heading: 'NGO',
            points: [
              'Naglilingkod sa iba, kahit hindi kasapi',
              'Madalas may propesyonal na kawani at donor',
              'Hal. samahang nagbibigay ng libreng gamutan'
            ]
          },
          comparison_right: {
            heading: 'PO',
            points: [
              'Kasapi mismo ang nakikinabang',
              'Magkakatulad ang hanapbuhay o pamayanan',
              'Hal. samahan ng mangingisda o magsasaka'
            ]
          },
          comparison_both: [
            'Hindi bahagi ng pamahalaan',
            'Para sa kabutihang panlahat, hindi para sa tubo',
            'Kinikilala ng Saligang Batas ng 1987'
          ]
        },
        {
          id: 'ap10-8-s5',
          template: 'beforeafter',
          title: 'Ang Baybayin ng San Roque',
          subtitle: 'I-drag para Makita ang Ginawa ng Samahan',
          before_image: '/lessons/ap10-baybayin-bago.svg',
          after_image: '/lessons/ap10-baybayin-pagkatapos.svg',
          before_label: 'Noon',
          after_label: 'Pagkalipas ng 5 taon',
          callout_text: 'Kathang-isip ang lugar, pero ganito ang nangyayari kapag may samahan. Ano-ano ang nagbago sa dagat at sa mga tao?'
        },
        {
          id: 'ap10-8-s6',
          template: 'hotspot',
          title: 'Sino ang Gumagawa Nito?',
          subtitle: 'I-tap ang Bawat Gawain',
          image_data: '/lessons/ap10-baybayin-pagkatapos.svg',
          image_caption: 'Baybaying may bakawan, samahan ng mangingisda, at medical mission',
          hotspots: [
            {
              x: 20,
              y: 34,
              label: 'Pagtatanim ng bakawan',
              detail: 'Community organizing: sama-samang pangangalaga ng pamayanan.'
            },
            {
              x: 70,
              y: 56,
              label: 'Pulong ng mangingisda',
              detail: 'People’s organization: sila mismo ang kasapi at nagpapasya.'
            },
            { x: 84, y: 57, label: 'Libreng gamutan', detail: 'NGO: naglilingkod sa pamayanan kahit hindi sila tagaroon.' },
            { x: 60, y: 21, label: 'Mas maraming bangka', detail: 'Bunga ng mas malusog na dagat at maayos na patakaran.' }
          ]
        },
        {
          id: 'ap10-8-s7',
          template: 'organizer',
          title: 'Concept Map: 4 na Papel ng Civil Society',
          subtitle: 'Tungo sa Empowerment',
          organizer_center: 'Civil Society',
          organizer_nodes: [
            { label: 'Pag-oorganisa', detail: 'Binubuo at pinatatatag ang samahan.' },
            { label: 'Pagpapakilos', detail: 'Hinihikayat ang mga karaniwang tao na lumahok.' },
            { label: 'Adbokasiya', detail: 'Nagmumungkahi ng mas mabuting patakaran.' },
            { label: 'Fiscalizing', detail: 'Binabantayan ang pondo at proyekto.' }
          ]
        },
        {
          id: 'ap10-8-s8',
          template: 'sorter',
          title: 'Laro: NGO o PO?',
          subtitle: 'Uriin ang Samahan',
          sorter_buckets: ['NGO', 'PO'],
          sorter_items: [
            { bucket: 1, text: 'Samahan ng mga magsasaka sa isang barangay', why: 'Sila mismo ang kasapi at nakikinabang.' },
            {
              bucket: 0,
              text: 'Grupo ng mga doktor na nagbibigay ng libreng gamutan sa iba’t ibang bayan',
              why: 'Naglilingkod sila sa iba.'
            },
            { bucket: 1, text: 'Asosasyon ng mga tricycle driver', why: 'Iisa ang hanapbuhay ng mga kasapi.' },
            {
              bucket: 0,
              text: 'Samahang nagpapatayo ng mga silid-aralan gamit ang donasyon',
              why: 'Mga paaralan at bata ang nakikinabang.'
            },
            { bucket: 1, text: 'Samahan ng kababaihang naghahabi sa isang pamayanan', why: 'Kasapi ang gumagawa at nagpapasya.' },
            {
              bucket: 0,
              text: 'Organisasyong nagtuturo ng karapatan ng bata sa buong lalawigan',
              why: 'Serbisyo at adbokasiya ito para sa iba.'
            }
          ]
        },
        {
          id: 'ap10-8-s9',
          template: 'timeline',
          title: 'Civil Society sa Kasaysayan',
          subtitle: 'I-drag ang mga Pangyayari',
          timeline_events: [
            {
              when: '1986',
              title: 'People Power',
              detail: 'Milyon-milyong mamamayan, simbahan, at samahan ang mapayapang nagtipon sa EDSA.'
            },
            {
              when: '1987',
              title: 'Nasa Saligang Batas na',
              detail: 'Kinilala ang papel ng mga NGO at samahan ng mamamayan sa kaunlaran.'
            },
            {
              when: '1991',
              title: 'May upuan sa lokal na konseho',
              detail: 'Sa Local Government Code, kabilang ang mga NGO at PO sa mga lokal na lupon tulad ng development council.'
            },
            {
              when: '2021',
              title: 'Community pantry',
              detail: 'Sa gitna ng pandemya, lumaganap ang mga mesang may libreng pagkain: magbigay ayon sa kakayahan, kumuha ayon sa pangangailangan.'
            }
          ]
        },
        {
          id: 'ap10-8-s10',
          template: 'steps',
          title: 'Kuwentahin Natin: Bantay-Pondo',
          subtitle: 'Halimbawa ng Fiscalizing',
          bullets: [
            'Ayon sa plano, 200 metro ng daan ang gagawin sa halagang ₱2,000,000.',
            'Dapat na halaga bawat metro: ₱2,000,000 ÷ 200 = ₱10,000.',
            'Sinukat ng samahan ang natapos: 150 metro lang.',
            'Kulang ng 50 metro × ₱10,000 = ₱500,000. May batayan na silang humingi ng paliwanag.'
          ],
          reveal: true
        },
        {
          id: 'ap10-8-s11',
          template: 'scenario',
          title: 'Ang Pinapaupahang Court',
          subtitle: 'Magpasya',
          scenario_text: 'Nawalan ng laruan ang mga bata dahil ginawang paradahan ang basketball court ng barangay. Galit ang mga kabataan. Ikaw ang lider nila. Ano ang gagawin mo?',
          scenario_choices: [
            { text: 'Butasan ang gulong ng mga nakaparada.', feedback: 'Krimen ito, at mawawala ang simpatiya ng mga tao.' },
            {
              text: 'Mag-post ng reklamo at umasang may makapansin.',
              feedback: 'Maaaring makatulong, pero walang malinaw na kahilingan at kausap.'
            },
            {
              text: 'Mag-organisa, magtala ng datos, at magharap ng panukalang iskedyul sa barangay.',
              feedback: 'Ginamit mo ang pag-oorganisa at adbokasiya: may datos, may solusyon, at may boses ang lahat.',
              is_best: true
            }
          ]
        },
        {
          id: 'ap10-8-s12',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'Sabi ni Tatay: "Tapos na ang halalan, bahala na ang mga nanalo." Bakit kailangan pa ring kumilos ang civil society?',
          scenario_choices: [
            {
              text: 'Dahil sila ang papalit sa lahat ng opisyal.',
              feedback: 'Katuwang at tagabantay sila, hindi kapalit ng pamahalaan.'
            },
            {
              text: 'Dahil kailangang bantayan at tulungan ang pamahalaan araw-araw.',
              feedback: 'Tama. Nagpapatuloy ang pakikilahok pagkatapos ng halalan.',
              is_best: true
            },
            {
              text: 'Dahil bawal nang magsalita ang mga karaniwang tao pagkatapos ng halalan.',
              feedback: 'May karapatan ang lahat na magpahayag sa anumang araw.'
            }
          ]
        },
        {
          id: 'ap10-8-s13',
          template: 'callout',
          title: 'Lakas ng Sama-sama',
          subtitle: 'Tandaan',
          callout_text: 'Mahina ang isang patpat, matibay ang isang bigkis. Anong samahan sa paaralan o barangay ang maaari mong salihan o simulan?'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap10-8',
      week_label: 'AP 10 • Linggo 8',
      title: 'Quiz: AP 10 Linggo 8 — Papel ng Civil Society, NGOs, at People’s Organizations',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap10-8-q1',
          question_text: 'Ano ang tawag sa mga samahang itinatag ng mamamayan, hiwalay sa pamahalaan at negosyo?',
          options: ['Civil service', 'Civil registry', 'Civil code', 'Civil society'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Kabilang dito ang mga NGO at PO.'
        },
        {
          id: 'ap10-8-q2',
          question_text: 'Ano ang tawag sa samahang binubuo ng mismong mga kasapi ng isang sektor, tulad ng mga mangingisda?',
          options: ['People’s organization', 'Political party', 'Private corporation', 'Government agency'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Sila mismo ang nagpapasya at nakikinabang.'
        },
        {
          id: 'ap10-8-q3',
          question_text: 'Ano ang tawag sa pagbabantay kung wasto ang paggamit ng pondo ng bayan?',
          options: ['Fundraising', 'Fiscalizing', 'Franchising', 'Lobbying'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Tinitiyak nito na napupunta sa tama ang pera ng bayan.'
        },
        {
          id: 'ap10-8-q4',
          question_text: 'Ano ang ibig sabihin ng grassroots mobilization?',
          options: [
            'Pagtatanim ng damo sa mga bakanteng lote',
            'Utos ng pambansang pamahalaan sa mga lalawigan',
            'Pagkilos na nagmumula sa karaniwang mamamayan',
            'Pangangampanya ng mga kilalang artista'
          ],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Mula sa ibaba ang lakas nito.'
        },
        {
          id: 'ap10-8-q5',
          question_text: 'Ano ang tawag sa pagsusulong ng patakaran para sa ikabubuti ng lipunan?',
          options: ['Burukrasya', 'Adbokasiya', 'Monopolyo', 'Diplomasya'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Halimbawa, pagmumungkahi ng ordinansa laban sa polusyon.'
        },
        {
          id: 'ap10-8-q6',
          question_text: 'Nagtayo ng kooperatiba ang mga nagtitinda sa palengke upang makabili ng mas murang paninda. Anong uri ng samahan ito at bakit?',
          options: [
            'NGO, dahil tumutulong sila sa mga hindi kasapi',
            'Ahensiya ng pamahalaan, dahil nasa palengke ito',
            'Partido, dahil marami silang miyembrong botante',
            'PO, dahil ang mga kasapi mismo ang nakikinabang'
          ],
          correct_index: 3,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Iisa ang hanapbuhay at interes ng mga kasapi.'
        },
        {
          id: 'ap10-8-q7',
          question_text: 'Plano: 100 metro ng drainage sa ₱1,500,000. Ayon sa sukat, 80 metro lang ang nagawa. Magkano ang katumbas ng kulang?',
          options: ['₱150,000', '₱1,200,000', '₱300,000', '₱20,000'],
          correct_index: 2,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] ₱15,000 bawat metro × 20 metro = ₱300,000.'
        },
        {
          id: 'ap10-8-q8',
          question_text: 'Paano nagdudulot ng empowerment ang community organizing?',
          options: [
            'Natututo ang pamayanan na tukuyin at lutasin ang sariling problema',
            'Ibinibigay ng pinuno ang lahat ng kailangan kaya wala nang kikilos',
            'Nagkakaroon ng iisang taong nagpapasya para sa buong samahan',
            'Nababawasan ang bilang ng mga taong kailangang dumalo sa pulong'
          ],
          correct_index: 0,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] May boses at kakayahan ang mga tao, hindi lamang tumatanggap ng tulong.'
        },
        {
          id: 'ap10-8-q9',
          question_text: 'Nais ng mga kabataan ng skate park. Aling unang hakbang ang pinakamabisa?',
          options: [
            'Gumawa ng rampa sa gitna ng kalsada nang walang paalam',
            'Bumuo ng grupo at alamin kung ilan ang gagamit nito',
            'Hintaying may politikong mag-alok nito bago ang halalan',
            'Ipagbawal muna ang ibang laro sa lahat ng bakanteng lugar'
          ],
          correct_index: 1,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Mas malakas ang panukalang may samahan at datos.'
        },
        {
          id: 'ap10-8-q10',
          question_text: 'Bakit mahalagang hiwalay sa pamahalaan ang mga samahang nagbabantay sa pondo?',
          options: [
            'Malaya silang pumuna nang walang takot na mawalan ng puwesto',
            'Mas mataas ang sahod nila kaysa sa mga halal na opisyal',
            'Hindi sila saklaw ng anumang batas ng Pilipinas',
            'Sila ang may huling pasya sa lahat ng proyekto'
          ],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Kailangan ang kalayaan upang maging tapat ang pagsusuri.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap10-l9-governance',
    subject: 'Araling Panlipunan 10',
    gradeLevel: 'Grade 10',
    description: 'Transparency, accountability, rule of law, responsiveness, equity and inclusiveness, at efficiency.',
    accent: '#0ea5e9',
    lesson: {
      id: 'tpl-lesson-ap10-9',
      module_id: 'template',
      quarter: 3,
      week_label: 'Linggo 9',
      title: 'Konsepto at Prinsipyo ng Mabuting Pamamahala (Good Governance)',
      key_terms: 'Good Governance, Transparency, Accountability, Rule of Law, Responsiveness, Equity, Efficiency',
      content: '• Ang mabuting pamamahala ay tapat, maayos, at epektibong paggamit ng kapangyarihan at yaman ng bayan.\n• Transparency: bukas ang impormasyon. Accountability: may nananagot.\n• Rule of law: pantay ang batas sa lahat. Responsiveness: maagap ang tugon.\n• Equity and inclusiveness: walang naiiwan. Effectiveness and efficiency: tamang resulta sa wastong gastos at oras.\n• Sa RA 11032, may takdang araw ang mga transaksiyon: 3, 7, o 20 araw ng trabaho.',
      is_unlocked: false,
      sort_order: 9,
      slides: [
        {
          id: 'ap10-9-s1',
          template: 'concept',
          title: 'Gaano Katagal ang Pila?',
          subtitle: 'Simulan Natin',
          bullets: [
            'Kumuha ka na ba ng dokumento sa munisipyo o barangay? Isang oras ba, isang araw, o "balik ka na lang bukas"?',
            'Layunin 1: Maipaliwanag ang mga prinsipyo ng mabuting pamamahala.',
            'Layunin 2: Makilala ang mga ito sa totoong sitwasyon.',
            'Layunin 3: Masuri ang serbisyo ng sariling barangay o paaralan.'
          ]
        },
        {
          id: 'ap10-9-s2',
          template: 'concept',
          title: 'Ano ang Mabuting Pamamahala?',
          subtitle: 'Good Governance',
          bullets: [
            'Tapat, maayos, at epektibong paggamit ng kapangyarihan at yaman ng bayan.',
            'Hindi lang ito tungkol sa mababait na pinuno. Tungkol ito sa maayos na sistema kahit magpalit ng pinuno.',
            'Ayon sa Saligang Batas: "Public office is a public trust." Ipinagkatiwala lamang ang puwesto.'
          ]
        },
        {
          id: 'ap10-9-s3',
          template: 'flashcards',
          title: 'Flashcards: Mga Prinsipyo',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'Transparency', back: 'Bukas at madaling makita ang impormasyon at pondo.' },
            { front: 'Accountability', back: 'May nananagot sa kilos, pasya, at pagkukulang.' },
            { front: 'Rule of Law', back: 'Pantay ang batas sa lahat, mahirap man o makapangyarihan.' },
            { front: 'Responsiveness', back: 'Maagap na pagtugon sa pangangailangan ng tao.' },
            { front: 'Equity', back: 'Dagdag na suporta sa mas nangangailangan upang maging patas.' },
            { front: 'Efficiency', back: 'Pinakamabuting resulta sa tamang gastos at oras.' }
          ],
          glossary: [
            { front: 'Citizen’s Charter', back: 'Paskil ng mga serbisyo, hakbang, bayad, at tagal ng bawat transaksiyon.' },
            { front: 'Badyet', back: 'Plano kung saan kukunin at gagastusin ang pera.' },
            { front: 'Red Tape', back: 'Labis at pabalik-balik na proseso sa mga tanggapan.' },
            { front: 'PWD', back: 'Person with disability: taong may kapansanan.' },
            { front: 'Inclusiveness', back: 'Pagtiyak na kasama ang lahat ng sektor.' },
            { front: 'COA', back: 'Commission on Audit: sumusuri sa paggastos ng pamahalaan.' }
          ]
        },
        {
          id: 'ap10-9-s4',
          template: 'venn',
          title: 'Venn: Transparency at Accountability',
          subtitle: 'Kambal na Prinsipyo',
          comparison_left: {
            heading: 'Transparency',
            points: ['Ipinakikita ang impormasyon', 'Tanong: Alam ba ng tao ang nangyayari?', 'Hal. nakapaskil na badyet']
          },
          comparison_right: {
            heading: 'Accountability',
            points: ['May nananagot sa resulta', 'Tanong: Ano ang mangyayari kapag may mali?', 'Hal. imbestigasyon at parusa']
          },
          comparison_both: ['Nagpapatibay ng tiwala', 'Panlaban sa katiwalian', 'Hindi kumpleto ang isa kung wala ang isa pa']
        },
        {
          id: 'ap10-9-s5',
          template: 'beforeafter',
          title: 'Dalawang Barangay Hall',
          subtitle: 'I-drag para Ihambing ang Serbisyo',
          before_image: '/lessons/ap10-barangay-bago.svg',
          after_image: '/lessons/ap10-barangay-pagkatapos.svg',
          before_label: 'Mahina',
          after_label: 'Mabuti',
          callout_text: 'Kung ikaw ang senior citizen o nanay na may sanggol, saan mo gugustuhing pumila? Bakit?'
        },
        {
          id: 'ap10-9-s6',
          template: 'hotspot',
          title: 'Hanapin ang mga Prinsipyo',
          subtitle: 'I-tap ang Bawat Bahagi',
          image_data: '/lessons/ap10-barangay-pagkatapos.svg',
          image_caption: 'Barangay hall na may transparency board at priority lane',
          hotspots: [
            { x: 28, y: 33, label: 'Transparency board', detail: 'Nakapaskil ang badyet at proyekto. Transparency.' },
            {
              x: 73,
              y: 20,
              label: 'Citizen’s Charter',
              detail: 'Malinaw ang hakbang, bayad, at tagal. Efficiency at accountability.'
            },
            { x: 94, y: 60, label: 'Priority lane', detail: 'Para sa senior, PWD, at buntis. Equity at inclusiveness.' },
            { x: 93, y: 42, label: 'Kahon ng mungkahi', detail: 'Dito naririnig ang mamamayan. Responsiveness.' }
          ]
        },
        {
          id: 'ap10-9-s7',
          template: 'organizer',
          title: 'Concept Map: Mabuting Pamamahala',
          subtitle: 'Pagsama-samahin ang mga Prinsipyo',
          organizer_center: 'Good Governance',
          organizer_nodes: [
            { label: 'Bukas at Nananagot', detail: 'Transparency at accountability.' },
            { label: 'Pantay sa Batas', detail: 'Rule of law.' },
            { label: 'Maagap', detail: 'Responsiveness.' },
            { label: 'Patas at Mahusay', detail: 'Equity, inclusiveness, at efficiency.' }
          ]
        },
        {
          id: 'ap10-9-s8',
          template: 'timeline',
          title: 'Ilang Araw Dapat ang Transaksiyon?',
          subtitle: 'Takda ng RA 11032 sa Araw ng Trabaho',
          timeline_events: [
            {
              when: 'Simple',
              title: 'Hal. barangay clearance o sertipiko',
              detail: 'Kaunti ang kailangang suriin, kaya mabilis dapat.',
              value: '3 araw'
            },
            {
              when: 'Complex',
              title: 'Hal. mga aplikasyong may ebalwasyon',
              detail: 'Kailangan ng mas maraming pagsusuri ng opisina.',
              value: '7 araw'
            },
            {
              when: 'Highly Technical',
              title: 'Hal. mga proyektong may teknikal na pag-aaral',
              detail: 'Kailangan ng eksperto. Kapag lampas na, maaaring magreklamo sa ARTA.',
              value: '20 araw'
            }
          ]
        },
        {
          id: 'ap10-9-s9',
          template: 'sorter',
          title: 'Laro: Anong Prinsipyo Ito?',
          subtitle: 'Uriin ang Sitwasyon',
          sorter_buckets: ['Transparency', 'Accountability', 'Responsiveness', 'Equity'],
          sorter_items: [
            {
              bucket: 0,
              text: 'Nakapaskil sa pader ang halaga at kontratista ng proyekto',
              why: 'Bukas sa lahat ang impormasyon.'
            },
            { bucket: 2, text: 'Dumating ang rescue team sa loob ng isang oras mula sa pagbaha', why: 'Maagap ang tugon.' },
            { bucket: 1, text: 'Sinuspinde ang opisyal na nagwaldas ng pondo', why: 'May nananagot sa pagkakamali.' },
            {
              bucket: 3,
              text: 'May libreng sakay para sa mga estudyante mula sa malalayong sitio',
              why: 'Mas malaking suporta sa may mas malaking hadlang.'
            },
            { bucket: 0, text: 'Naka-livestream ang sesyon ng sangguniang bayan', why: 'Nakikita ng publiko ang pagpapasya.' },
            {
              bucket: 2,
              text: 'Nasagot sa loob ng tatlong araw ang reklamo tungkol sa basura',
              why: 'Mabilis na pagkilos sa hinaing.'
            }
          ]
        },
        {
          id: 'ap10-9-s10',
          template: 'steps',
          title: 'Kuwentahin Natin: Alin ang Mas Mahusay?',
          subtitle: 'Dalawang Feeding Program',
          bullets: [
            'Programa A: ₱100,000 para sa 400 bata. ₱100,000 ÷ 400 = ₱250 bawat bata.',
            'Programa B: ₱90,000 para sa 300 bata. ₱90,000 ÷ 300 = ₱300 bawat bata.',
            'Mas efficient ang A dahil mas mababa ang gastos bawat bata.',
            'Pero itanong din: masustansiya ba ang pagkain, at naabot ba ang pinakagutom? Diyan papasok ang effectiveness at equity.'
          ],
          reveal: true
        },
        {
          id: 'ap10-9-s11',
          template: 'steps',
          title: 'I-rate ang Inyong Barangay',
          subtitle: 'Scorecard ng Mamamayan (1 hanggang 5)',
          bullets: [
            'Nakapaskil at nababasa ba ang badyet at mga proyekto?',
            'May malinaw bang proseso sa reklamo, at may sumasagot ba?',
            'Pantay ba ang trato sa kilala at hindi kilala?',
            'Madali bang makakuha ng serbisyo ang senior, PWD, at mahihirap?'
          ]
        },
        {
          id: 'ap10-9-s12',
          template: 'scenario',
          title: '"Kilala Ko si Kap"',
          subtitle: 'Magpasya',
          scenario_text: 'Empleyado ka sa munisipyo. Dalawampu ang nasa pila. Dumating ang kaibigan ng mayor at gustong mauna. Walang emergency. Ano ang gagawin mo?',
          scenario_choices: [
            {
              text: 'Paunahin siya para walang gulo.',
              feedback: 'Nalalabag ang rule of law at nawawala ang tiwala ng dalawampung naghihintay.'
            },
            {
              text: 'Magalang na ipaliwanag na pantay ang pila, at ituro ang priority lane kung kuwalipikado siya.',
              feedback: 'Pinaiiral mo ang parehong tuntunin sa lahat nang may paggalang.',
              is_best: true
            },
            {
              text: 'Isara ang bintana at magpahinga muna.',
              feedback: 'Hindi nalutas ang problema, at lalo pang naantala ang lahat.'
            }
          ]
        },
        {
          id: 'ap10-9-s13',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'Ipinaskil ng bayan ang lahat ng gastos. May nakitang dobleng bayad, pero walang nag-imbestiga. Ano ang kulang?',
          scenario_choices: [
            { text: 'Transparency', feedback: 'Mayroon na nito, dahil nakita ng publiko ang gastos.' },
            { text: 'Accountability', feedback: 'Tama. Alam na ang mali, pero walang nananagot.', is_best: true },
            { text: 'Inclusiveness', feedback: 'Mahalaga ito, pero hindi ito ang problema sa sitwasyon.' }
          ]
        },
        {
          id: 'ap10-9-s14',
          template: 'callout',
          title: 'Pamantayan ng Paglilingkod',
          subtitle: 'Tandaan',
          callout_text: 'Hindi utang na loob ang mabuting serbisyo. Karapatan ito ng mamamayan at tungkulin ng naglilingkod.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap10-9',
      week_label: 'AP 10 • Linggo 9',
      title: 'Quiz: AP 10 Linggo 9 — Konsepto at Prinsipyo ng Mabuting Pamamahala (Good Governance)',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap10-9-q1',
          question_text: 'Aling prinsipyo ang tumutukoy sa pagiging bukas ng impormasyon at pondo sa publiko?',
          options: ['Accountability', 'Transparency', 'Responsiveness', 'Efficiency'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Nakikita ng mamamayan kung saan napupunta ang pera.'
        },
        {
          id: 'ap10-9-q2',
          question_text: 'Aling prinsipyo ang tumutukoy sa pananagutan ng opisyal sa kaniyang kilos at pasya?',
          options: ['Accountability', 'Inclusiveness', 'Transparency', 'Efficiency'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] May kahihinatnan ang pagkukulang o pang-aabuso.'
        },
        {
          id: 'ap10-9-q3',
          question_text: 'Ano ang tawag sa paskil ng mga serbisyo, hakbang, bayad, at tagal ng transaksiyon?',
          options: ['Bill of Rights', 'Official Gazette', 'Audit Report', 'Citizen’s Charter'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Inaatasan ng batas ang mga tanggapan na magkaroon nito.'
        },
        {
          id: 'ap10-9-q4',
          question_text: 'Ayon sa RA 11032, ilang araw ng trabaho ang pinakamatagal para sa simpleng transaksiyon?',
          options: ['7', '15', '3', '20'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] 3 araw sa simple, 7 sa complex, at 20 sa highly technical.'
        },
        {
          id: 'ap10-9-q5',
          question_text: 'Ano ang tawag sa pagbibigay ng dagdag na suporta sa mas nangangailangan upang maging patas?',
          options: ['Austerity', 'Autonomy', 'Equity', 'Majority'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Magkakaiba ang hadlang ng tao, kaya magkakaiba rin ang suportang kailangan.'
        },
        {
          id: 'ap10-9-q6',
          question_text: 'Programa A: ₱60,000 para sa 200 bata. Programa B: ₱60,000 para sa 240 bata. Alin ang mas efficient kung pareho ang kalidad?',
          options: [
            'Programa B, ₱250 bawat bata',
            'Programa A, ₱300 bawat bata',
            'Programa A, ₱200 bawat bata',
            'Pareho, dahil iisa ang badyet'
          ],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] ₱60,000 ÷ 240 = ₱250, mas mababa kaysa ₱300 bawat bata.'
        },
        {
          id: 'ap10-9-q7',
          question_text: 'Nahuling lumabag sa batas-trapiko ang isang opisyal at pinagmulta gaya ng karaniwang drayber. Aling prinsipyo ang umiral?',
          options: ['Responsiveness', 'Inclusiveness', 'Efficiency', 'Rule of law'],
          correct_index: 3,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Pantay ang batas anuman ang posisyon.'
        },
        {
          id: 'ap10-9-q8',
          question_text: 'Nakapaskil ang badyet ngunit teknikal na Ingles ang gamit at napakaliit ng sulat. Ano ang pinakamabuting puna?',
          options: [
            'Sapat na ito dahil natupad na ang pagpapaskil ng badyet',
            'Hindi ito tunay na transparent kung hindi maunawaan ng tao',
            'Dapat alisin na lang upang hindi na malito ang mga tao',
            'Problema lamang ito ng mga hindi nagtapos ng kolehiyo'
          ],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Ang layunin ng transparency ay maunawaan, hindi lamang maipakita.'
        },
        {
          id: 'ap10-9-q9',
          question_text: 'Lampas 10 araw na ang hinihingi mong barangay certificate at walang paliwanag. Ano ang tamang hakbang?',
          options: [
            'Magbigay ng pampadulas sa empleyado upang mapabilis ang proseso ng papeles',
            'Sumigaw sa opisina hanggang sa ibigay sa iyo ang hinihinging sertipiko',
            'Magalang na magtanong gamit ang Citizen’s Charter at magreklamo kung kailangan',
            'Gumawa ng sariling sertipiko at pirmahan na lamang ito sa pangalan ng kapitan'
          ],
          correct_index: 2,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] May takdang araw ang batas, at may karapatan kang humingi ng paliwanag.'
        },
        {
          id: 'ap10-9-q10',
          question_text: 'Magpaplano ang barangay ng bagong parke. Paano maipakikita ang inclusiveness?',
          options: [
            'Ipaubaya ang disenyo sa pinakamayamang pamilya sa barangay',
            'Konsultahin ang kabataan, senior, at PWD bago gawin ang disenyo',
            'Gayahin ang parke ng ibang bayan upang mas mabilis matapos',
            'Itanong lamang sa mga dumalo sa nakaraang kampanya ng kapitan'
          ],
          correct_index: 1,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] Ang gagamit ang dapat may boses sa pagpaplano.'
        }
      ]
    }
  },
  {
    id: 'tpl-ap10-l10-pamamahala',
    subject: 'Araling Panlipunan 10',
    gradeLevel: 'Grade 10',
    description: 'Katiwalian, participatory governance, Freedom of Information (FOI), whistleblowing, at civic vigilance.',
    accent: '#f97316',
    lesson: {
      id: 'tpl-lesson-ap10-10',
      module_id: 'template',
      quarter: 3,
      week_label: 'Linggo 10',
      title: 'Papel ng Mamamayan sa Pagpapanatili ng Mabuting Pamamahala',
      key_terms: 'Katiwalian (Corruption), Participatory Governance, FOI, Whistleblowing, Civic Vigilance',
      content: '• Katiwalian: pag-abuso sa kapangyarihan para sa pansariling pakinabang, tulad ng panunuhol, kickback, at paglustay.\n• Participatory governance: kasama ang mamamayan sa pagpaplano, badyet, at pagbabantay.\n• FOI: paghingi ng impormasyon sa pamahalaan. Saklaw ng EO 2 (2016) ang mga tanggapan ng ehekutibo; magtanong sa LGU kung may sarili itong ordinansa.\n• Whistleblowing: pag-uulat ng katiwalian batay sa ebidensiya sa tamang tanggapan.\n• Civic vigilance: patuloy na pagbabantay, hindi lang tuwing may iskandalo.',
      is_unlocked: false,
      sort_order: 10,
      slides: [
        {
          id: 'ap10-10-s1',
          template: 'concept',
          title: 'Ikaw ang May-ari ng Kalsadang Iyan',
          subtitle: 'Simulan Natin',
          bullets: [
            'Buwis ang nagbayad sa kalsada, paaralan, at health center. Kung ikaw ang nagbayad, hindi ba dapat alam mo kung tama ang pagkagawa?',
            'Layunin 1: Maipaliwanag ang epekto ng katiwalian sa serbisyo.',
            'Layunin 2: Magamit ang mga kasangkapan ng mapagbantay na mamamayan.',
            'Layunin 3: Makabuo ng panukala para sa sariling pamayanan.'
          ]
        },
        {
          id: 'ap10-10-s2',
          template: 'concept',
          title: 'Ano ang Katiwalian?',
          subtitle: 'Nakaw na Serbisyo',
          bullets: [
            'Pag-abuso sa ipinagkatiwalang kapangyarihan para sa pansariling pakinabang.',
            'Mga anyo: panunuhol, kickback, ghost project, paglustay ng pondo, at pagpabor sa kamag-anak.',
            'Nangyayari rin ito sa maliit na antas: pandaraya sa ambagan o pagpapalusot kapalit ng pabor.'
          ]
        },
        {
          id: 'ap10-10-s3',
          template: 'flashcards',
          title: 'Flashcards: Mga Kasangkapan at Katiwalian',
          subtitle: 'I-tap para Baligtarin',
          flashcards: [
            { front: 'Kickback', back: 'Lihim na porsiyentong ibinabalik sa opisyal mula sa bayad sa proyekto.' },
            { front: 'Ghost Project', back: 'Proyektong binayaran pero hindi naman ginawa.' },
            { front: 'FOI', back: 'Freedom of Information: paghingi ng impormasyon sa pamahalaan.' },
            { front: 'Whistleblower', back: 'Taong naglalantad ng katiwalian batay sa nalalaman niya.' },
            { front: 'Participatory Governance', back: 'Kasama ang mamamayan sa pagpaplano, badyet, at pagbabantay.' },
            { front: 'Ombudsman', back: 'Tanggapang nag-iimbestiga at nagsasampa ng kaso laban sa mga tiwaling opisyal.' }
          ],
          glossary: [
            { front: 'COA', back: 'Commission on Audit: sumusuri sa paggastos ng pamahalaan.' },
            { front: 'Bidding', back: 'Patas na paligsahan ng mga kontratista para sa isang proyekto.' },
            {
              front: 'Barangay Assembly',
              back: 'Pulong ng mga residente na ginaganap nang hindi bababa sa dalawang beses sa isang taon.'
            },
            { front: 'Ehekutibo', back: 'Sangay ng pamahalaan na pinamumunuan ng Pangulo.' },
            { front: 'LGU', back: 'Local government unit: lalawigan, lungsod, bayan, o barangay.' },
            { front: 'Ebidensiya', back: 'Patunay tulad ng larawan, petsa, dokumento, o testigo.' }
          ]
        },
        {
          id: 'ap10-10-s4',
          template: 'organizer',
          title: 'Concept Map: 4 na Kasangkapan ng Mamamayan',
          subtitle: 'Panlaban sa Katiwalian',
          organizer_center: 'Mapagbantay na Mamamayan',
          organizer_nodes: [
            { label: 'Lumahok', detail: 'Dumalo sa barangay assembly at konsultasyon sa badyet.' },
            { label: 'Magtanong', detail: 'Gumamit ng FOI at ng transparency board.' },
            { label: 'Mag-ulat', detail: 'Magsumbong sa tamang tanggapan batay sa ebidensiya.' },
            { label: 'Magmungkahi', detail: 'Gumawa ng panukalang may datos at solusyon.' }
          ]
        },
        {
          id: 'ap10-10-s5',
          template: 'hotspot',
          title: 'Basahin ang Karatula ng Proyekto',
          subtitle: 'Ano ang Dapat Mong Bantayan?',
          image_data: '/lessons/ap10-proyekto.svg',
          image_caption: 'Halimbawang karatula ng proyekto ng barangay',
          hotspots: [
            { x: 7.5, y: 22, label: 'Pangalan at lugar', detail: 'Tiyaking may proyektong ganito at nasa tamang lugar.' },
            { x: 62, y: 33, label: 'Halaga', detail: 'Magkano ang inilaan? Ihambing sa laki at uri ng ginagawa.' },
            { x: 7.5, y: 42.5, label: 'Kontratista', detail: 'Sino ang gumagawa? Dumaan ba sa bidding?' },
            { x: 64, y: 52, label: 'Simula at tapos', detail: 'Lampas na ba sa takdang petsa? Bakit?' },
            {
              x: 73.5,
              y: 64,
              label: 'Ang mamamayan',
              detail: 'Ikaw ang tagabantay. Kumuha ng litrato at petsa mula sa pampubliko at ligtas na lugar.'
            }
          ]
        },
        {
          id: 'ap10-10-s6',
          template: 'timeline',
          title: 'Magkano ang Natitira Para sa Bayan?',
          subtitle: 'Proyektong ₱5,000,000 (Halimbawa Lamang)',
          timeline_events: [
            {
              when: '0% nawala',
              title: 'Tapat na proyekto',
              detail: 'Limang silid-aralan na tig-₱1 milyon ang naitayo.',
              value: '₱5,000,000'
            },
            {
              when: '20% nawala',
              title: 'May kickback',
              detail: 'Apat na silid na lang. Isang klase ang walang silid.',
              value: '₱4,000,000'
            },
            {
              when: '40% nawala',
              title: 'Mas malaking nakaw',
              detail: 'Tatlong silid na lang para sa limang klase.',
              value: '₱3,000,000'
            },
            {
              when: '60% nawala',
              title: 'Halos ubos na',
              detail: 'Dalawang silid, at murang materyales pa ang ginamit.',
              value: '₱2,000,000'
            }
          ]
        },
        {
          id: 'ap10-10-s7',
          template: 'timeline',
          title: 'Saan Puwedeng Magbantay?',
          subtitle: 'Buhay ng Isang Proyekto',
          timeline_events: [
            {
              when: 'Pagpaplano',
              title: 'Ano ba talaga ang kailangan?',
              detail: 'Dumalo sa barangay assembly at sabihin ang prayoridad ng pamayanan.'
            },
            {
              when: 'Pagbabadyet',
              title: 'Magkano at saan kukunin?',
              detail: 'Tingnan kung nasa badyet ang proyekto at makatwiran ang halaga.'
            },
            {
              when: 'Bidding',
              title: 'Sino ang gagawa?',
              detail: 'Maaaring may mga kinatawan ng civil society bilang tagamasid.'
            },
            { when: 'Paggawa', title: 'Tama ba ang ginagawa?', detail: 'Ihambing ang aktuwal na gawa sa karatula at plano.' },
            {
              when: 'Pagtatapos',
              title: 'Gumagana ba?',
              detail: 'Suriin ang kalidad. Basahin ang ulat ng COA at iulat ang depekto.'
            }
          ]
        },
        {
          id: 'ap10-10-s8',
          template: 'comparison',
          title: 'Whistleblowing vs. Tsismis',
          subtitle: 'Magkaiba ang Dalawa',
          comparison_left: {
            heading: 'Whistleblowing',
            points: ['May ebidensiya at detalye', 'Iniuulat sa tamang tanggapan', 'Layunin: itama ang mali']
          },
          comparison_right: {
            heading: 'Tsismis',
            points: ['"Sabi nila" lang ang batayan', 'Ikinakalat kahit kanino', 'Maaaring makasira sa inosente']
          }
        },
        {
          id: 'ap10-10-s9',
          template: 'sorter',
          title: 'Laro: Saan Lalapit?',
          subtitle: 'Itugma ang Sitwasyon',
          sorter_buckets: ['FOI / Transparency Board', '8888 / ARTA', 'Ombudsman'],
          sorter_items: [
            { bucket: 0, text: 'Gusto mong malaman ang halaga ng bagong covered court', why: 'Impormasyon ang kailangan mo.' },
            {
              bucket: 1,
              text: 'Tatlong linggo nang nakabinbin ang simpleng permit ng nanay mo',
              why: 'Reklamo ito sa mabagal na serbisyo.'
            },
            { bucket: 2, text: 'May mga dokumento kang nagpapakita ng ghost project', why: 'Seryosong kaso ng katiwalian ito.' },
            {
              bucket: 0,
              text: 'Nais ng klase ang kopya ng ulat tungkol sa pondo ng kabataan',
              why: 'Humiling muna ng impormasyon.'
            },
            { bucket: 1, text: 'Pinabalik-balik ka sa limang bintana para sa iisang papel', why: 'Red tape ito.' },
            {
              bucket: 2,
              text: 'May resibong nagpapakita ng suhol sa isang opisyal',
              why: 'Kailangan ng pormal na imbestigasyon.'
            }
          ]
        },
        {
          id: 'ap10-10-s10',
          template: 'steps',
          title: 'Sumulat ng Magandang FOI Request',
          subtitle: 'Hakbang-hakbang',
          bullets: [
            'Maging tiyak: "Kopya ng kontrata at badyet ng covered court sa Barangay Mabini, 2026."',
            'Sabihin ang layunin: "Para sa proyekto ng klase sa Araling Panlipunan 10."',
            'Ipadala sa tamang tanggapan. Para sa mga tanggapan ng ehekutibo, may foi.gov.ph; sa LGU, magtanong sa munisipyo.',
            'Itala ang petsa ng pagpapadala at i-follow up nang magalang. Magpatulong sa guro o magulang.'
          ],
          reveal: true
        },
        {
          id: 'ap10-10-s11',
          template: 'scenario',
          title: 'Ang Tulay na May Bitak',
          subtitle: 'Magpasya',
          scenario_text: 'Anim na buwan pa lang ang tulay, may malalaking bitak na. Sabi ng karatula, ₱8 milyon ang halaga. Ano ang pinakamabuting gawin ng klase ninyo?',
          scenario_choices: [
            {
              text: 'Mag-post na magnanakaw ang mayor.',
              feedback: 'Walang patunay. Maaari kayong makasira ng pangalan at makasuhan.'
            },
            {
              text: 'Magdokumento mula sa ligtas na lugar, humingi ng kontrata, at mag-ulat sa engineering office at COA.',
              feedback: 'May datos, sumusunod sa proseso, at inuuna ang kaligtasan. Ito ang civic vigilance.',
              is_best: true
            },
            { text: 'Iwasan na lang ang tulay.', feedback: 'Ligtas kayo, pero nanganganib pa rin ang iba.' }
          ]
        },
        {
          id: 'ap10-10-s12',
          template: 'scenario',
          title: 'Mabilis na Check',
          subtitle: 'Subukan ang Sarili',
          scenario_text: 'May ₱50,000 na pondo ang samahan ng kabataan. Aling paraan ang pinakamahusay na panlaban sa katiwalian?',
          scenario_choices: [
            {
              text: 'Isang tao lang ang hahawak para mabilis.',
              feedback: 'Walang nagbabantay, kaya madaling magkamali o mang-abuso.'
            },
            {
              text: 'Ibahagi ang ulat kapag may nagtanong lang.',
              feedback: 'Dapat bukas ang impormasyon kahit walang nagtatanong.'
            },
            {
              text: 'Dalawa ang pipirma sa bawat gastos, at buwanang ipapaskil ang mga resibo.',
              feedback: 'Tama. May kontrol at transparency, kaya protektado rin ang mga tapat na opisyal.',
              is_best: true
            }
          ]
        },
        {
          id: 'ap10-10-s13',
          template: 'callout',
          title: 'Buod ng Araling Panlipunan 10',
          subtitle: 'Mapanagutang Mamamayan',
          callout_text: 'Alamin ang karapatan mo. Gampanan ang tungkulin mo. Bantayan ang pondo ninyo. Mula sa silid-aralan, nagsisimula ang pamahalaang tapat.'
        }
      ]
    },
    quiz: {
      id: 'tpl-quiz-ap10-10',
      week_label: 'AP 10 • Linggo 10',
      title: 'Quiz: AP 10 Linggo 10 — Papel ng Mamamayan sa Pagpapanatili ng Mabuting Pamamahala',
      xp_per_question: 10,
      questions: [
        {
          id: 'ap10-10-q1',
          question_text: 'Ano ang tawag sa pag-abuso sa kapangyarihan para sa pansariling pakinabang?',
          options: ['Burukrasya', 'Soberanya', 'Katiwalian', 'Desentralisasyon'],
          correct_index: 2,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Kabilang dito ang panunuhol, kickback, at paglustay ng pondo.'
        },
        {
          id: 'ap10-10-q2',
          question_text: 'Ano ang tawag sa proyektong binayaran ngunit hindi naman ginawa?',
          options: ['Pilot project', 'Joint venture', 'Public bidding', 'Ghost project'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Nawawala ang pera nang walang napapakinabangan ang tao.'
        },
        {
          id: 'ap10-10-q3',
          question_text: 'Ano ang tawag sa pamamahalang kasama ang mamamayan sa pagpaplano at pagbabadyet?',
          options: ['Centralized planning', 'Participatory governance', 'Martial law', 'Executive privilege'],
          correct_index: 1,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Halimbawa nito ang konsultasyon at barangay assembly.'
        },
        {
          id: 'ap10-10-q4',
          question_text: 'Aling tanggapan ang nag-iimbestiga at nagsasampa ng kaso laban sa mga tiwaling opisyal?',
          options: ['Ombudsman', 'Comelec', 'PAGASA', 'TESDA'],
          correct_index: 0,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] COA naman ang nagsusuri ng paggastos ng pamahalaan.'
        },
        {
          id: 'ap10-10-q5',
          question_text: 'Ano ang tawag sa taong naglalantad ng katiwalian batay sa kaniyang nalalaman?',
          options: ['Lobbyist', 'Endorser', 'Contractor', 'Whistleblower'],
          correct_index: 3,
          stat_tag: 'kaalaman',
          explanation: '[LOTS] Mahalaga ang ebidensiya at ang tamang tanggapan sa pag-uulat.'
        },
        {
          id: 'ap10-10-q6',
          question_text: 'Nawala sa katiwalian ang 30% ng ₱4,000,000 na pondo sa gamot. Magkano ang natira para sa mga pasyente?',
          options: ['₱2,800,000', '₱1,200,000', '₱3,700,000', '₱3,000,000'],
          correct_index: 0,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] 30% ng ₱4,000,000 ay ₱1,200,000; ₱2,800,000 ang natitira.'
        },
        {
          id: 'ap10-10-q7',
          question_text: 'Paano naiiba ang whistleblowing sa pagkakalat ng tsismis?',
          options: [
            'Mas mabilis itong kumalat sa social media kaysa balita',
            'May ebidensiya ito at iniuulat sa tamang tanggapan',
            'Ginagawa lamang ito ng mga opisyal laban sa kalaban',
            'Hindi na kailangan ng katotohanan basta may layunin'
          ],
          correct_index: 1,
          stat_tag: 'pagsusuri',
          explanation: '[HOTS] Ang layunin nito ay itama ang mali, hindi manira.'
        },
        {
          id: 'ap10-10-q8',
          question_text: 'Mas maliit ang natapos na covered court kaysa nakasaad sa karatula. Ano ang pinakaangkop na unang hakbang?',
          options: [
            'Akusahan agad ang kontratista sa harap ng mga tao',
            'Sirain ang bahaging mali upang mapansin ng lahat',
            'Kumuha ng opisyal na datos at ihambing sa aktuwal na gawa',
            'Tumahimik dahil mga inhinyero lang ang may karapatan'
          ],
          correct_index: 2,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Datos ang batayan ng mapanagutang pag-uulat.'
        },
        {
          id: 'ap10-10-q9',
          question_text: 'Kakaunti ang dumadalo sa barangay assembly. Aling panukala ang pinakamakapagpaparami ng lumalahok?',
          options: [
            'Pagmultahin ang lahat ng hindi makadalo kahit may trabaho o may sakit',
            'Gawin itong lihim upang ang mga interesado lamang ang makaalam nito',
            'Bawasan ito hanggang sa isang pulong na lamang tuwing ikatlong taon',
            'Idaos ito sa araw na walang trabaho at ipaalam nang maaga ang paksa'
          ],
          correct_index: 3,
          stat_tag: 'pakikiisa',
          explanation: '[HOTS] Tinutugunan nito ang karaniwang hadlang: oras at kaalaman.'
        },
        {
          id: 'ap10-10-q10',
          question_text: 'Aling panukala ng klase ang pinakahanda nang iharap sa barangay?',
          options: [
            'May listahan ng mga reklamo at pangalan ng mga sinisisi',
            'May problema, datos, solusyon, halaga, at taong mamamahala',
            'May magandang pamagat ngunit walang tiyak na gagawin',
            'May malaking badyet ngunit walang paliwanag ang gastos'
          ],
          correct_index: 1,
          stat_tag: 'pagkilos',
          explanation: '[HOTS] Mas madaling aprubahan at bantayan ang malinaw na panukala.'
        }
      ]
    }
  }
];
