import { ClinicalCase } from '@/types';

export const clinicalCases: ClinicalCase[] = [
  {
    id: 'case-001',
    title: '62-letnia pacjentka z zaawansowanym rakiem piersi',
    specializationId: 'onkologia',
    difficulty: 'advanced',
    scenario: '62-letnia pacjentka zgłasza się z guzem w prawej piersi odkrytym podczas samobadania 3 miesiące temu. W badaniu fizykalnym stwierdza się guz o wymiarach 3x4 cm w kwadrancie zewnętrznym górnym, bez powiększonych węzłów chłonnych. Pacjentka ma w wywiadzie cukrzycę typu 2 i nadciśnienie tętnicze.',
    patientData: {
      age: 62,
      sex: 'kobieta',
      bloodPressure: '135/85 mmHg',
      glucose: '126 mg/dL',
      familyHistory: 'Matka - rak piersi w wieku 58 lat',
      menopause: 'tak, 52 lata',
      medications: ['metformina 500mg x2', 'ramipril 5mg x1']
    },
    questions: [
      {
        id: 'q1',
        question: 'Które badanie obrazowe powinno być wykonane w pierwszej kolejności?',
        options: [
          'Mammografia bilateralna',
          'USG piersi',
          'Rezonans magnetyczny piersi',
          'Tomografia komputerowa klatki piersiowej'
        ],
        correctAnswer: 1,
        explanation: 'USG piersi jest badaniem pierwszego rzutu w diagnostyce zmian w piersi, szczególnie u kobiet poniżej 70 roku życia. Pozwala na różnicowanie charakteru zmiany oraz ocenę węzłów chłonnych.',
        points: 10
      },
      {
        id: 'q2',
        question: 'W wyniku biopsji stwierdza się raka przewodowego in situ (DCIS) z naciekaniem. Które stadium w skali TNM jest najbardziej prawdopodobne przy guzie 3x4 cm bez powiększonych węzłów?',
        options: [
          'T1N0M0',
          'T2N0M0',
          'T3N0M0',
          'T1N1M0'
        ],
        correctAnswer: 1,
        explanation: 'Guz o wymiarach 3x4 cm (>2cm, ≤5cm) klasyfikowany jest jako T2. Brak powiększonych węzłów chłonnych = N0. Brak przerzutów odległych = M0. Stadium: T2N0M0.',
        points: 10
      },
      {
        id: 'q3',
        question: 'W badaniu immunohistochemicznym stwierdza się: ER(+), PR(+), HER2(-), Ki-67 15%. Które leczenie systemowe będzie pierwszym wyborem?',
        options: [
          'Chemioterapia adiuwantowa',
          'Hormonoterapia adiuwantowa',
          'Terapia celowana przeciwko HER2',
          'Immunoterapia'
        ],
        correctAnswer: 1,
        explanation: 'Nowotwór ER(+), PR(+), HER2(-) to rak piersi typów luminalnych. Hormonoterapia (np. tamoksyfen lub inhibitory aromatazy) jest leczeniem pierwszego rzutu w tej grupie.',
        points: 10
      },
      {
        id: 'q4',
        question: 'Pacjentka pyta o szanse przeżycia. Które stwierdzenie jest poprawne?',
        options: [
          '5-letnie przeżycie wynosi <50%',
          '5-letnie przeżycie wynosi około 70-80%',
          '5-letnie przeżycie wynosi >90%',
          'Nie można określić bez informacji o mutacjach genetycznych'
        ],
        correctAnswer: 1,
        explanation: 'Dla raka piersi w stadium T2N0M0 (stadium IIA) 5-letnie przeżycie wynosi około 70-80%, przy czym wynik ten zależy od wielu czynników, w tym podtypu molekularnego.',
        points: 10
      },
      {
        id: 'q5',
        question: 'Jaki jest zalecany plan operacyjny dla tej pacjentki?',
        options: [
          'Mastektomia prosta',
          'Mastektomia radykalna z wycięciem węzłów pachowych',
          'Osłonięta mastektomia z natychmiastową rekonstrukcją',
          'Sektorektomia z biopsją węzła wartowniczego'
        ],
        correctAnswer: 2,
        explanation: 'U pacjentki z rakiem piersi ER(+), PR(+), HER2(-), stadium T2N0M0, zalecane jest leczenie zachowujące piersi (osłonięta mastektomia) z natychmiastową rekonstrukcją, jeśli pacjentka wyrazi taką wolę.',
        points: 10
      }
    ],
    estimatedTime: '15 min'
  },
  {
    id: 'case-002',
    title: '35-letni pacjent z ostrym zespołem wieńcowym',
    specializationId: 'kardiologia',
    difficulty: 'intermediate',
    scenario: '35-letni mężczyzna przyjęty na SOR z bólem w klatce piersiowej trwającym od 2 godzin. Ból opisuje jako uciskowy, promieniujący do lewego ramienia i szczęki, nasilający się przy wysiłku. W wywiadzie: palacz 20 paczkolat, ojciec zawał w wieku 45 lat.',
    patientData: {
      age: 35,
      sex: 'mężczyzna',
      bloodPressure: '150/95 mmHg',
      heartRate: '92/min',
      temperature: '36.8°C',
      smoking: '20 paczkolat',
      familyHistory: 'Ojciec - zawał MI w 45 roku życia',
      medications: 'brak'
    },
    questions: [
      {
        id: 'q1',
        question: 'Które badanie laboratoryjne powinno być wykonane w pierwszej kolejności?',
        options: [
          'Morfologia krwi',
          'Troponina sercowa wysokiej czułości',
          'D-dimery',
          'Profil lipidowy'
        ],
        correctAnswer: 1,
        explanation: 'Troponina sercowa wysokiej czułości jest markerem pierwszego rzutu w podejrzeniu ostrym zespole wieńcowym. Pozwala na potwierdzenie lub wykluczenie martwicy mięśnia sercowego.',
        points: 10
      },
      {
        id: 'q2',
        question: 'EKG wykazuje uniesienie odcinka ST w odprowadzeniach V1-V4. Który typ zawału rozpoznajemy?',
        options: [
          'NSTEMI',
          'STEMI przednia ściana',
          'STEMI dolna ściana',
          'STEMI boczna ściana'
        ],
        correctAnswer: 1,
        explanation: 'Uniesienie odcinka ST w odprowadzeniach przednich (V1-V4) wskazuje na zawał ze uniesieniem odcinka STEMI dotyczący przedniej ściany lewej komory.',
        points: 10
      },
      {
        id: 'q3',
        question: 'Które leczenie jest pierwszego rzutu w STEMI?',
        options: [
          'Tromboliza',
          'Pierwotna angioplastyka',
          'Konserwatywne leczenie farmakologiczne',
          'Bypass aortalno-wieńcowy'
        ],
        correctAnswer: 1,
        explanation: 'Pierwotna angioplastyka (PCI) jest metodą wyboru w leczeniu STEMI, jeśli może być wykonana w ciągu 120 minut od pierwszego kontaktu medycznego.',
        points: 10
      },
      {
        id: 'q4',
        question: 'Które leki powinny być podane natychmiast po rozpoznaniu STEMI?',
        options: [
          'Tylko kwas acetylosalicylowy',
          'Kwas acetylosalicylowy i klopidogrel',
          'Kwas acetylosalicylowy, klopidogrel, heparyna, tlen, nitraty',
          'Brak leków przed koronarografią'
        ],
        correctAnswer: 2,
        explanation: 'Standardowe leczenie w STEMI obejmuje podwójną terapię przeciwpłytkową (ASA + klopidogrel), heparynę, tlen (jeśli saturacja <95%), nitraty i leki przeciwbólowe.',
        points: 10
      }
    ],
    estimatedTime: '12 min'
  },
  {
    id: 'case-003',
    title: '28-letnia pacjentka z nietypowymi objawami neurologicznymi',
    specializationId: 'neurologia',
    difficulty: 'advanced',
    scenario: '28-letnia kobieta zgłasza naprzemiennie występujące drętwienie prawej strony twarzy i słabość w prawej kończynie dolnej. Objawy trwają 15-30 minut i ustępują samoistnie. Odnotowano 3 epizody w ciągu ostatniego miesiąca. Nie ma wywiadu rodzinnego chorób neurologicznych.',
    patientData: {
      age: 28,
      sex: 'kobieta',
      bloodPressure: '125/80 mmHg',
      heartRate: '78/min',
      episodes: '3 w ciągu miesiąca',
      duration: '15-30 minut',
      triggers: 'brak wyraźnych',
      comorbidities: 'brak'
    },
    questions: [
      {
        id: 'q1',
        question: 'Które badanie obrazowe jest pierwszego rzutu?',
        options: [
          'Rezonans magnetyczny mózgowia',
          'Tomografia komputerowa mózgowia',
          'Doppler tętnic szyjnych',
          'Elektroencefalografia'
        ],
        correctAnswer: 0,
        explanation: 'MRI mózgowia jest badaniem pierwszego rzutu w diagnostyce przyczynowych napadów neurologicznych, szczególnie u młodych pacjentów, ze względu na wysoką czułość w wykrywaniu zmian demielinizacyjnych.',
        points: 10
      },
      {
        id: 'q2',
        question: 'MRI wykazuje ogniska demielinizacyjne w istocie białej półkul mózgowia. Która choroba jest najbardziej prawdopodobna?',
        options: [
          'Udar mózgu',
          'Guzy mózgu',
          'Stwardnienie rozsiane',
          'Migrena'
        ],
        correctAnswer: 2,
        explanation: 'Ogniska demielinizacyjne w istocie białej, rozsiane w czasie i przestrzeni, u młodej kobiety z objawami neurologicznymi, sugerują rozpoznanie stwardnienia rozsianego (SM).',
        points: 10
      },
      {
        id: 'q3',
        question: 'Które badanie potwierdzi rozpoznanie SM?',
        options: [
          'Powtórzenie MRI po 3 miesiącach',
          'Pobranie płynu mózgowo-rdzeniowego',
          'Potencjały wywołane',
          'Kombinacja powyższych (kryteria McDonald\'s)'
        ],
        correctAnswer: 3,
        explanation: 'Rozpoznanie SM opiera się na kryteriach McDonald\'s, które uwzględniają rozsianie objawów w czasie i przestrzeni, potwierdzone przez MRI, badanie płynu mózgowo-rdzeniowego (obecność pasm oligoklonalnych) i/lub potencjały wywołane.',
        points: 10
      },
      {
        id: 'q4',
        question: 'Które leczenie jest pierwszego rzutu w tej postaci SM?',
        options: [
          'Leczenie objawowe',
          'Interferon beta',
          'Fingolimod',
          'Ocrelizumab'
        ],
        correctAnswer: 1,
        explanation: 'U pacjentów z nawrotowo-remisyjną postacią SM (RRMS), interferon beta jest lekiem pierwszego rzutu, szczególnie u młodych kobiet planujących ciążę.',
        points: 10
      }
    ],
    estimatedTime: '14 min'
  },
  {
    id: 'case-004',
    title: '58-letni pacjent z ostre krwawieniem z górnego odcinka przewodu pokarmowego',
    specializationId: 'gastroenterologia',
    difficulty: 'intermediate',
    scenario: '58-letni pacjent przyjęty na SOR z wymiotami krwawymi i czarnymi stolcami (melena) od 6 godzin. Zgłasza osłabienie, zawroty głowy i duszność przy wysiłku. W wywiadzie: przewlekły ból brzucha, alkoholizm (ok. 60g etanolu/dzień), leki: ibuprofen 400mg okazjonalnie.',
    patientData: {
      age: 58,
      sex: 'mężczyzna',
      bloodPressure: '90/60 mmHg',
      heartRate: '115/min',
      hemoglobin: '8.5 g/dL',
      alcohol: '60g/dzień',
      medications: ['ibuprofen 400mg okazjonalnie'],
      symptoms: ['wymioty krwawiste', 'melena', 'osłabienie', 'duszność']
    },
    questions: [
      {
        id: 'q1',
        question: 'Która skala powinna być użyta do oceny ryzyka?',
        options: [
          'Skala Rockall',
          'Skala Glasgow-Blatchford',
          'Skala APACHE II',
          'Skala SOFA'
        ],
        correctAnswer: 1,
        explanation: 'Skala Glasgow-Blatchford służy do oceny ryzyka interwencji i śmiertelności u pacjentów z krwawieniem z górnego odcinka przewodu pokarmowego w momencie przyjęcia.',
        points: 10
      },
      {
        id: 'q2',
        question: 'Które postępowanie jest pierwszego rzutu?',
        options: [
          'Endoskopia w ciągu 24 godzin',
          'Endoskopia natychmiastowa',
          'Transfuzja krwi przed endoskopią',
          'Leczenie zachowawcze'
        ],
        correctAnswer: 0,
        explanation: 'U pacjentów z krwawieniem z górnego odcinka przewodu pokarmowego, endoskopia powinna być wykonana w ciągu 24 godzin, najlepiej w pierwszych 12 godzinach od przyjęcia.',
        points: 10
      },
      {
        id: 'q3',
        question: 'Endoskopia wykazuje owrzodzenie dwunastnicy z aktywnym krwawieniem (Forrest Ia). Która metoda hemostazy jest pierwszego rzutu?',
        options: [
          'Tylko iniekcja adrenaliny',
          'Iniekcja adrenaliny + klipsowanie',
          'Tylko termokoagulacja',
          'Konserwatywne leczenie'
        ],
        correctAnswer: 1,
        explanation: 'U pacjentów z aktywnym krwawieniem (Forrest Ia), zalecana jest kombinacja iniekcji adrenaliny i mechanicznej hemostazy (klipsowanie lub podwiązanie).',
        points: 10
      },
      {
        id: 'q4',
        question: 'Który lek powinien być podany profilaktycznie do zapobiegania nawrotom krwawienia?',
        options: [
          'Inhibitory pompy protonowej',
          'Antagoniści receptora H2',
          'Sukralfat',
          'Brak profilaktyki'
        ],
        correctAnswer: 0,
        explanation: 'Inhibitory pompy protonowej (IPP) są zalecane do profilaktyki nawrotów krwawienia z owrzodzenia dwunastnicy, szczególnie u pacjentów z czynnikami ryzyka.',
        points: 10
      }
    ],
    estimatedTime: '13 min'
  },
  {
    id: 'case-005',
    title: '64-letnia pacjentka z nagłym krwawieniem z dróg rodnych',
    specializationId: 'ginekologia',
    difficulty: 'intermediate',
    scenario: '64-letnia pacjentka w pomenopauzalnym okresie zgłasza nagłe obfite krwawienie z dróg rodnych trwające od 4 godzin. Ostatnia miesiączka 12 lat temu. Nie stosowała hormonalnej terapii zastępczej. W wywiadzie: nadciśnienie tętnicze, otyłość.',
    patientData: {
      age: 64,
      sex: 'kobieta',
      bloodPressure: '155/95 mmHg',
      heartRate: '88/min',
      menopause: '12 lat temu',
      BMI: '32 kg/m²',
      HRT: 'nie',
      medications: ['ramipril 5mg', 'atorwastatyna 20mg']
    },
    questions: [
      {
        id: 'q1',
        question: 'Które badanie jest pierwszego rzutu?',
        options: [
          'USG przezpochwowe',
          'Histeroskopia',
          'Biopsja endometrium',
          'Tomografia komputerowa miednicy'
        ],
        correctAnswer: 0,
        explanation: 'USG przezpochwowe jest badaniem pierwszego rzutu w diagnostyce krwawienia z dróg rodnych u kobiet pomenopauzalnych. Pozwala na ocenę grubości endometrium.',
        points: 10
      },
      {
        id: 'q2',
        question: 'USG wykazuje pogrubienie endometrium do 14 mm. Które badanie jest konieczne?',
        options: [
          'Kontrolne USG za 3 miesiące',
          'Biopsja endometrium',
          'Histerektomia',
          'Terapia hormonalna'
        ],
        correctAnswer: 1,
        explanation: 'Pogrubienie endometrium >4 mm u kobiet pomenopauzalnych z krwawieniem jest wskazaniem do biopsji diagnostycznej w celu wykluczenia nowotworu.',
        points: 10
      },
      {
        id: 'q3',
        question: 'Wynik biopsji: hiperplazja endometrium bez atypii. Które leczenie jest pierwszego rzutu?',
        options: [
          'Histerektomia',
          'Progestageny ciągłe',
          'Terapia estrogenowo-progestagenowa',
          'Obserwacja'
        ],
        correctAnswer: 1,
        explanation: 'U pacjentek z hiperplazją endometrium bez atypii, leczeniem pierwszego rzutu są progestageny podawane ciągłą drogą doustną lub domaciczną.',
        points: 10
      },
      {
        id: 'q4',
        question: 'Który dodatkowy badanie powinno być wykonane?',
        options: [
          'Marker CA-125',
          'Marker CEA',
          'Badanie histopatologiczne łącznie z oznaczeniem receptorów hormonalnych',
          'Brak dodatkowych badań'
        ],
        correctAnswer: 2,
        explanation: 'U pacjentek z hiperplazją endometrium zalecane jest oznaczenie receptorów estrogenowych i progesteronowych, które mogą przewidzieć odpowiedź na terapię progestagenową.',
        points: 10
      }
    ],
    estimatedTime: '11 min'
  },
  {
    id: 'case-006',
    title: '22-letni pacjent z bólami stawów i objawami ogólnoustrojowymi',
    specializationId: 'reumatologia',
    difficulty: 'basic',
    scenario: '22-letni mężczyzna zgłasza bóle stawów kolanowych i nadgarstków trwające od 6 tygodni. Odnotowano poranną sztywność trwającą około 1 godzinę. Stawy są obrzękłe, bolesne i ograniczone ruchowo. W ostatnim tygodniu wystąpiła gorączka do 38°C i zmęczenie.',
    patientData: {
      age: 22,
      sex: 'mężczyzna',
      temperature: '38.0°C',
      affectedJoints: ['kolana', 'nadgarstki'],
      morningStiffness: '1 godzina',
      duration: '6 tygodni',
      comorbidities: 'brak'
    },
    questions: [
      {
        id: 'q1',
        question: 'Który test laboratoryjny powinien być wykonany w pierwszej kolejności?',
        options: [
          'Morfologia krwi',
          'OB i CRP',
          'Czynnik reumatoidalny i anty-CCP',
          'Wszystkie powyższe'
        ],
        correctAnswer: 3,
        explanation: 'U pacjenta z podejrzeniem choroby reumatycznej należy wykonać morfologię krwi, OB, CRP, czynnik reumatoidalny i anty-CCP jako testy pierwszego rzutu.',
        points: 10
      },
      {
        id: 'q2',
        question: 'Wyniki: RF(+), anty-CCP(+), OB 45 mm/h, CRP 25 mg/L. Które rozpoznanie jest najbardziej prawdopodobne?',
        options: [
          'Reaktywne zapalenie stawów',
          'Reumatoidalne zapalenie stawów',
          'Toczeń rumieniowaty układowy',
          'Dna moczanowa'
        ],
        correctAnswer: 1,
        explanation: 'Obecność czynnika reumatoidalnego i anty-CCP, podwyższone OB i CRP, objawy zapalenia stawów z poranną sztywnością >6 tygodni wskazują na reumatoidalne zapalenie stawów (RZS).',
        points: 10
      },
      {
        id: 'q3',
        question: 'Które leczenie jest pierwszego rzutu w wczesnym RZS?',
        options: [
          'NLPZ',
          'Glikokortykosteroidy',
          'DMARDs (np. metotreksat)',
          'Biologiczne leki modyfikujące'
        ],
        correctAnswer: 2,
        explanation: 'W wczesnym RZS leczeniem pierwszego rzutu są DMARDs (chorobowo modyfikujące leki przeciwreumatyczne), najczęściej metotreksat w monoterapii lub w połączeniu.',
        points: 10
      },
      {
        id: 'q4',
        question: 'Które badanie obrazowe jest zalecane do oceny aktywności choroby?',
        options: [
          'RTG stawów',
          'USG stawów',
          'MRI stawów',
          'Wszystkie powyższe, USG jako pierwsze'
        ],
        correctAnswer: 3,
        explanation: 'USG stawów jest badaniem obrazowym pierwszego rzutu do oceny aktywności RZS, ze względu na wysoką czułość w wykrywaniu zapalenia i niższą radiację niż RTG.',
        points: 10
      }
    ],
    estimatedTime: '10 min'
  },
  {
    id: 'case-007',
    title: '45-letni pacjent z przewlekłą dusznością',
    specializationId: 'pulmonologia',
    difficulty: 'intermediate',
    scenario: '45-letni pacjent z przewlekłą dusznością przy wysiłku z nasileniem w ciągu ostatniego roku. Obecnie ma trudności z wchodzeniem po schodach (1 piętro). Kaszel z obfitą wydzieliną, szczególnie rano. Palacz od 25 lat (25 paczkolat). W wywiadzie: nawracające infekcje dróg oddechowych.',
    patientData: {
      age: 45,
      sex: 'mężczyzna',
      smoking: '25 paczkolat',
      dyspnea: 'NYHA II',
      cough: 'obfita wydzielina',
      recurrentInfections: 'tak',
      medications: 'brak'
    },
    questions: [
      {
        id: 'q1',
        question: 'Które badanie diagnostyczne jest pierwszego rzutu?',
        options: [
          'Spirometria',
          'Tomografia komputerowa klatki piersiowej',
          'Gazometria',
          'Badanie rtg klatki piersiowej'
        ],
        correctAnswer: 0,
        explanation: 'Spirometria jest badaniem pierwszego rzutu w diagnostyce POChP. Pozwala na ocenę obturacji, stopnia zaawansowania choroby i monitorowanie odpowiedzi na leczenie.',
        points: 10
      },
      {
        id: 'q2',
        question: 'Wynik spirometrii: FEV1/FVC = 0.62 (<0.7), FEV1 = 58% pred. Który stopień zaawansowania POChP wg GOLD?',
        options: [
          'Stage 1 - łagodny',
          'Stage 2 - umiarkowany',
          'Stage 3 - ciężki',
          'Stage 4 - bardzo ciężki'
        ],
        correctAnswer: 1,
        explanation: 'FEV1 58% pred. (50-80%) + FEV1/FVC <0.7 oznacza Stage 2 (umiarkowany) w klasyfikacji GOLD.',
        points: 10
      },
      {
        id: 'q3',
        question: 'Które leczenie jest pierwszego rzutu w tym stadium?',
        options: [
          'Krótko działająca terapia rozszerzająca oskrzela (SABA/SAMA)',
          'Długo działająca terapia rozszerzająca oskrzela (LAMA/LABA)',
          'LAMA/LABA + ICS',
          'Tlenoterapia'
        ],
        correctAnswer: 1,
        explanation: 'W Stage 2 POChP, leczeniem pierwszego rzutu są długo działające rozszerzające oskrzela (LAMA lub LABA), preferowane LAMA.',
        points: 10
      },
      {
        id: 'q4',
        question: 'Które zalecenie dotyczące szczepień jest obowiązkowe?',
        options: [
          'Szczepionka przeciwko grypie co roku',
          'Szczepionka pneumokokowa PCV13',
          'Szczepionka pneumokokowa PPSV23',
          'Wszystkie powyższe: grypa co roku, PCV13, PPSV23'
        ],
        correctAnswer: 3,
        explanation: 'U pacjentów z POChP zalecane są szczepienia przeciwko grypie (co roku) i pneumokokom (PCV13, a następnie PPSV23 po 8 tygodniach).',
        points: 10
      }
    ],
    estimatedTime: '12 min'
  },
  {
    id: 'case-008',
    title: '54-letnia pacjentka z noworozpoznaną cukrzycą typu 2',
    specializationId: 'diabetologia',
    difficulty: 'basic',
    scenario: '54-letnia pacjentka z noworozpoznaną cukrzycą typu 2 (HbA1c 7.8%). BMI = 34 kg/m². W wywiadzie: nadciśnienie tętnicze, hiperlipidemia. Obecnie bierze ramipril 5mg i atorwastatynę 20mg. Zgłasza niewielkie zmęczenie i rzadkie bóle głowy.',
    patientData: {
      age: 54,
      sex: 'kobieta',
      BMI: '34 kg/m²',
      HbA1c: '7.8%',
      bloodPressure: '145/90 mmHg',
      comorbidities: ['nadciśnienie tętnicze', 'hiperlipidemia'],
      medications: ['ramipril 5mg', 'atorwastatyna 20mg']
    },
    questions: [
      {
        id: 'q1',
        question: 'Który cel glikemiczny jest zalecany dla tej pacjentki?',
        options: [
          'HbA1c <6.5%',
          'HbA1c <7.0%',
          'HbA1c <7.5%',
          'HbA1c <8.0%'
        ],
        correctAnswer: 1,
        explanation: 'U większości pacjentów z cukrzycą typu 2 celem jest HbA1c <7.0%, co minimalizuje ryzyko powikłań przy zachowaniu bezpieczeństwa przed hipoglikemią.',
        points: 10
      },
      {
        id: 'q2',
        question: 'Który lek hipoglikemizujący jest pierwszego rzutu?',
        options: [
          'Metformina',
          'Sulfonylomoczniki',
          'Inhibitory DPP-4',
          'Agonisty GLP-1'
        ],
        correctAnswer: 0,
        explanation: 'Metformina jest lekiem pierwszego rzutu w cukrzycy typu 2, chyba że jest przeciwwskazana (np. przewlekła niewydolność nerek).',
        points: 10
      },
      {
        id: 'q3',
        question: 'Które dodatkowe badanie jest zalecane?',
        options: [
          'EKG',
          'USG jamy brzusznej',
          'Albuminuria (albumina/creatynina)',
          'Brak dodatkowych badań'
        ],
        correctAnswer: 2,
        explanation: 'U pacjentów z cukrzycą zalecane jest oznaczenie albuminurii (ACR) w celu wczesnego wykrycia nefropatii cukrzycowej.',
        points: 10
      },
      {
        id: 'q4',
        question: 'Jaki jest cel ciśnienia tętniczego dla tej pacjentki?',
        options: [
          '<130/80 mmHg',
          '<140/90 mmHg',
          '<150/90 mmHg',
          '<120/80 mmHg'
        ],
        correctAnswer: 1,
        explanation: 'U pacjentów z cukrzycą celem ciśnienia tętniczego jest <140/90 mmHg, choć u niektórych zalecane są bardziej rygorystyczne cele (<130/80 mmHg).',
        points: 10
      }
    ],
    estimatedTime: '10 min'
  },
  {
    id: 'case-009',
    title: '48-letni pacjent z objawami COVID-19',
    specializationId: 'infekcjologia',
    difficulty: 'basic',
    scenario: '48-letni pacjent zgłasza gorączkę (38.5°C), kaszel, ból gardła i zmęczenie od 4 dni. Test antygenowy COVID-19 pozytywny. W wywiadzie: nadciśnienie tętnicze, otyłość (BMI 32 kg/m²). Szczepiony przeciwko COVID-19 2 dawkami 6 miesięcy temu.',
    patientData: {
      age: 48,
      sex: 'mężczyzna',
      temperature: '38.5°C',
      symptoms: ['gorączka', 'kaszel', 'ból gardła', 'zmęczenie'],
      duration: '4 dni',
      vaccination: '2 dawki',
      BMI: '32 kg/m²',
      comorbidities: ['nadciśnienie tętnicze']
    },
    questions: [
      {
        id: 'q1',
        question: 'Który lek jest zalecany w leczeniu objawowym?',
        options: [
          'Antybiotyk (np. azytromycyna)',
          'NLPZ (np. ibuprofen) lub paracetamol',
          'Kortykosteroidy',
          'Brak leczenia objawowego'
        ],
        correctAnswer: 1,
        explanation: 'W leczeniu objawowym łagodnego COVID-19 zalecane są NLPZ lub paracetamol w celu kontroli gorączki i bólu.',
        points: 10
      },
      {
        id: 'q2',
        question: 'Który lek przeciwwirusowy może być rozważany u tego pacjenta?',
        options: [
          'Remdesivir',
          'Nirmatrelvir/ritonavir (Paxlovid)',
          'Molnupiravir',
          'Żaden z powyższych'
        ],
        correctAnswer: 1,
        explanation: 'U pacjentów z czynnikami ryzyka (otyłość, nadciśnienie) i łagodnym do umiarkowanego COVID-19, Nirmatrelvir/ritonavir może być rozważany w ciągu 5 dni od początku objawów.',
        points: 10
      },
      {
        id: 'q3',
        question: 'Kiedy pacjent powinien zgłosić się do lekarza?',
        options: [
          'Niezależnie od objawów',
          'Przy objawach ciężkich (duszność w spoczynku, ból w klatce piersiowej, dezorientacja)',
          'Po 7 dniach objawów',
          'Tylko jeśli test antygenowy będzie ponownie pozytywny'
        ],
        correctAnswer: 1,
        explanation: 'Pacjent powinien zgłosić się do lekarza przy wystąpieniu objawów ciężkich: duszność w spoczynku, ból w klatce piersiowej, dezorientacja, sinienie.',
        points: 10
      },
      {
        id: 'q4',
        question: 'Jaki jest zalecany czas izolacji?',
        options: [
          '5 dni od początku objawów',
          '7 dni od początku objawów',
          '10 dni od początku objawów',
      '14 dni od początku objawów'
        ],
        correctAnswer: 1,
        explanation: 'Zalecany czas izolacji w łagodnym COVID-19 wynosi 7 dni od początku objawów, pod warunkiem braku gorączki przez 24 godziny i poprawy klinicznej.',
        points: 10
      }
    ],
    estimatedTime: '9 min'
  },
  {
    id: 'case-010',
    title: '32-letnia pacjentka z bólem brzucha i nudnościami',
    specializationId: 'gastroenterologia',
    difficulty: 'basic',
    scenario: '32-letnia pacjentka zgłasza ból brzucha (głównie nadbrzusze), nudności i zgagę trwające od 3 tygodni. Objawy nasilają się po posiłkach. W wywiadzie: stres w pracy, okazjonalne spożywanie alkoholu. Nie przyjmuje regularnie żadnych leków.',
    patientData: {
      age: 32,
      sex: 'kobieta',
      symptoms: ['ból brzucha', 'nudności', 'zgaga'],
      duration: '3 tygodnie',
      triggers: 'po posiłkach',
      medications: 'brak',
      alcohol: 'okazjonalnie'
    },
    questions: [
      {
        id: 'q1',
        question: 'Która choroba jest najbardziej prawdopodobna?',
        options: [
          'Choroba wrzodowa żołądka',
          'Refluksowa choroba przełyku (NABP)',
          'Kamica pęcherzyka żółciowego',
          'Zapalenie trzustki'
        ],
        correctAnswer: 1,
        explanation: 'Ból nadbrzusza, zgaga, nudności nasilające się po posiłkach u młodej kobiety sugerują refluksową chorobę przełyku (NABP).',
        points: 10
      },
      {
        id: 'q2',
        question: 'Który lek jest pierwszego rzutu?',
        options: [
          'Antybiotyki',
          'Inhibitory pompy protonowej',
          'Antybiotyki + IPP',
          'Leki przeciwwymiotne'
        ],
        correctAnswer: 1,
        explanation: 'Inhibitory pompy protonowej (IPP) są lekami pierwszego rzutu w leczeniu NABP, podawane przez 4-8 tygodni.',
        points: 10
      },
      {
        id: 'q3',
        question: 'Kiedy należy rozważyć endoskopię?',
        options: [
          'Natychmiast',
          'Po 4-8 tygodniach terapii IPP przy braku poprawy',
          'Nigdy',
          'Rocznie'
        ],
        correctAnswer: 1,
        explanation: 'Endoskopię należy rozważyć po 4-8 tygodniach terapii IPP przy braku poprawy lub u pacjentów z objawami alarmowymi (dysfagia, utrata masy ciała, krwawienie).',
        points: 10
      },
      {
        id: 'q4',
        question: 'Które zalecenie dotyczące stylu życia jest kluczowe?',
        options: [
          'Unikanie kawy i alkoholu',
          'Jedzenie mniejszych, częstszych posiłków',
          'Unikanie posiłków przed snem',
          'Wszystkie powyższe'
        ],
        correctAnswer: 3,
        explanation: 'Zalecenia stylu życia w NABP obejmują: unikanie kawy, alkoholu, dużych posiłków przed snem, jedzenie mniejszych, częstszych posiłków, utrzymanie prawidłowej masy ciała.',
        points: 10
      }
    ],
    estimatedTime: '8 min'
  }
];

export const getCasesBySpecialization = (specializationId: string): ClinicalCase[] => {
  return clinicalCases.filter(c => c.specializationId === specializationId);
};

export const getCasesByDifficulty = (difficulty: string): ClinicalCase[] => {
  return clinicalCases.filter(c => c.difficulty === difficulty);
};
