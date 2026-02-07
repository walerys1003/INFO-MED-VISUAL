import { MedicalContent } from '@/types';

export const articles: MedicalContent[] = [
  // Onkologia
  {
    id: 'onk-001',
    title: 'Nowe terapie celowane w leczeniu raka płuca - przegląd 2024',
    specializationId: 'onkologia',
    type: 'article',
    summary: 'Kompleksowy przegląd najnowszych terapii celowanych w leczeniu niedrobnokomórkowego raka płuca, w tym inhibitory EGFR, ALK, ROS1 i nowe cząsteczki.',
    publicationDate: '2024-01-15',
    source: 'Journal of Clinical Oncology',
    isPremium: true,
    evidenceLevel: 'A',
    author: 'Prof. dr hab. Anna Kowalska',
    patron: 'Prof. dr hab. Jan Nowak',
    readingTime: '8 min'
  },
  {
    id: 'onk-002',
    title: 'Immunoterapia w raku trzustki - przełom czy stagnacja?',
    specializationId: 'onkologia',
    type: 'ai-report',
    summary: 'Analiza skuteczności różnych protokołów immunoterapeutycznych w leczeniu raka trzustki na podstawie 47 badań klinicznych z lat 2020-2024.',
    publicationDate: '2024-01-10',
    source: 'AI Analysis',
    isPremium: true,
    evidenceLevel: 'B',
    author: 'System INFO MED AI',
    readingTime: '12 min'
  },
  {
    id: 'onk-003',
    title: 'Przypadek kliniczny: Niespodziewana odpowiedź na leczenie u pacjentki z rakiem piersi',
    specializationId: 'onkologia',
    type: 'clinical-case',
    summary: '62-letnia pacjentka z zaawansowanym rakiem piersi TR-negatywnym. Analiza przypadku i decyzje terapeutyczne.',
    publicationDate: '2024-01-08',
    source: 'Clinical Cases Database',
    isPremium: false,
    evidenceLevel: 'C',
    author: 'Dr n. med. Piotr Wiśniewski',
    readingTime: '15 min'
  },
  
  // Kardiologia
  {
    id: 'kard-001',
    title: 'Wytyczne ESC 2024 w leczeniu niewydolności serca',
    specializationId: 'kardiologia',
    type: 'article',
    summary: 'Nowe rekomendacje Europejskiego Towarzystwa Kardiologicznego dotyczące diagnostyki i leczenia niewydolności serca.',
    publicationDate: '2024-01-12',
    source: 'European Heart Journal',
    isPremium: true,
    evidenceLevel: 'A',
    author: 'Prof. dr hab. Marek Zieliński',
    patron: 'Prof. dr hab. Krzysztof Wójcik',
    readingTime: '10 min'
  },
  {
    id: 'kard-002',
    title: 'SGLT2 inhibitory - czy to nowe "golden standard" w kardiologii?',
    specializationId: 'kardiologia',
    type: 'ai-report',
    summary: 'Meta-analiza 89 badań oceniających wpływ inhibitorów SGLT2 na choroby sercowo-naczyniowe u pacjentów z cukrzycą i bez.',
    publicationDate: '2024-01-09',
    source: 'AI Analysis',
    isPremium: true,
    evidenceLevel: 'A',
    author: 'System INFO MED AI',
    readingTime: '14 min'
  },
  {
    id: 'kard-003',
    title: 'Przypadek kliniczny: Młody pacjent z ostrym zespołem wieńcowym',
    specializationId: 'kardiologia',
    type: 'clinical-case',
    summary: '35-letni pacjent zgłaszający ból w klatce piersiowej. Diagnostyka różnicowa i postępowanie.',
    publicationDate: '2024-01-05',
    source: 'Clinical Cases Database',
    isPremium: false,
    evidenceLevel: 'C',
    author: 'Dr n. med. Tomasz Kowalczyk',
    readingTime: '18 min'
  },
  
  // Diabetologia
  {
    id: 'diab-001',
    title: 'Agonisty GLP-1 w leczeniu otyłości - przegląd randomizowanych badań',
    specializationId: 'diabetologia',
    type: 'article',
    summary: 'Systematyczny przegląd i meta-analiza badań oceniających skuteczność agonistów GLP-1 w redukcji masy ciała.',
    publicationDate: '2024-01-14',
    source: 'Diabetes Care',
    isPremium: true,
    evidenceLevel: 'A',
    author: 'Prof. dr hab. Ewa Adamska',
    readingTime: '9 min'
  },
  {
    id: 'diab-002',
    title: 'Technologia CGM w praktyce klinicznej - analiza kosztów i korzyści',
    specializationId: 'diabetologia',
    type: 'ai-report',
    summary: 'Analiza ekonomiczna wdrażania systemów monitorowania glikemii w czasie rzeczywistym w różnych populacjach pacjentów.',
    publicationDate: '2024-01-11',
    source: 'AI Analysis',
    isPremium: false,
    evidenceLevel: 'B',
    author: 'System INFO MED AI',
    readingTime: '11 min'
  },
  
  // Neurologia
  {
    id: 'neur-001',
    title: 'Nowe leki w leczeniu choroby Alzheimera - czy to przełom?',
    specializationId: 'neurologia',
    type: 'article',
    summary: 'Ocena leków przeciwciał monoklonalnych (lecanemab, donanemab) w leczeniu wczesnej choroby Alzheimera.',
    publicationDate: '2024-01-13',
    source: 'Neurology',
    isPremium: true,
    evidenceLevel: 'A',
    author: 'Prof. dr hab. Michał Nowicki',
    patron: 'Prof. dr hab. Barbara Kowalczyk',
    readingTime: '7 min'
  },
  {
    id: 'neur-002',
    title: 'Przypadek kliniczny: Nietypowy przebieg stwardnienia rozsianego',
    specializationId: 'neurologia',
    type: 'clinical-case',
    summary: '28-letnia pacjentka z nietypowymi objawami neurologicznymi. Diagnostyka i decyzje terapeutyczne.',
    publicationDate: '2024-01-06',
    source: 'Clinical Cases Database',
    isPremium: false,
    evidenceLevel: 'C',
    author: 'Dr n. med. Anna Jankowska',
    readingTime: '20 min'
  },
  
  // Pulmonologia
  {
    id: 'pulm-001',
    title: 'Biologiczne leczenie ciężkiej astmy - aktualny stan wiedzy',
    specializationId: 'pulmonologia',
    type: 'article',
    summary: 'Przegląd dostępnych biologicznych leków w leczeniu ciężkiej astmy oskrzelowej ze wskazaniami do ich stosowania.',
    publicationDate: '2024-01-07',
    source: 'European Respiratory Journal',
    isPremium: true,
    evidenceLevel: 'A',
    author: 'Prof. dr hab. Robert Lewandowski',
    readingTime: '8 min'
  },
  {
    id: 'pulm-002',
    title: 'POChP 2024 - nowe wytyczne GOLD',
    specializationId: 'pulmonologia',
    type: 'ai-report',
    summary: 'Zestawienie zmian w wytycznych GOLD 2024 w porównaniu do poprzedniej edycji.',
    publicationDate: '2024-01-04',
    source: 'AI Analysis',
    isPremium: false,
    evidenceLevel: 'A',
    author: 'System INFO MED AI',
    readingTime: '10 min'
  },
  
  // Reumatologia
  {
    id: 'reum-001',
    title: 'Terapie biologiczne w RZS - porównanie skuteczności',
    specializationId: 'reumatologia',
    type: 'ai-report',
    summary: 'Meta-analiza porównująca skuteczność różnych klas terapii biologicznych w reumatoidalnym zapaleniu stawów.',
    publicationDate: '2024-01-16',
    source: 'AI Analysis',
    isPremium: true,
    evidenceLevel: 'A',
    author: 'System INFO MED AI',
    readingTime: '13 min'
  },
  {
    id: 'reum-002',
    title: 'Przypadek kliniczny: Młody pacjent z zapaleniem stawów',
    specializationId: 'reumatologia',
    type: 'clinical-case',
    summary: '22-letni pacjent z bólami stawów i objawami ogólnoustrojowymi. Diagnostyka różnicowa.',
    publicationDate: '2024-01-03',
    source: 'Clinical Cases Database',
    isPremium: false,
    evidenceLevel: 'C',
    author: 'Dr n. med. Katarzyna Szymańska',
    readingTime: '16 min'
  },
  
  // Gastroenterologia
  {
    id: 'gast-001',
    title: 'Leczenie NABP - nowe wytyczne 2024',
    specializationId: 'gastroenterologia',
    type: 'article',
    summary: 'Aktualizacja zaleceń dotyczących diagnostyki i leczenia refluksowej choroby przełyku i zwężenia Barrett\'a.',
    publicationDate: '2024-01-17',
    source: 'Gut',
    isPremium: true,
    evidenceLevel: 'A',
    author: 'Prof. dr hab. Grzegorz Kowalski',
    patron: 'Prof. dr hab. Andrzej Wójcik',
    readingTime: '11 min'
  },
  {
    id: 'gast-002',
    title: 'Przypadek kliniczny: Ostre krwawienie z górnego odcinka przewodu pokarmowego',
    specializationId: 'gastroenterologia',
    type: 'clinical-case',
    summary: '58-letni pacjent z wymiotami krwawymi i objawami wstrząsu. Postępowanie w oddziale ratunkowym.',
    publicationDate: '2024-01-02',
    source: 'Clinical Cases Database',
    isPremium: false,
    evidenceLevel: 'C',
    author: 'Dr n. med. Paweł Nowak',
    readingTime: '22 min'
  },
  
  // Infekcjologia
  {
    id: 'infe-001',
    title: 'Post-COVID - długoterminowe powikłania i strategie leczenia',
    specializationId: 'infekcjologia',
    type: 'article',
    summary: 'Przegląd zjawiska long COVID z uwzględnieniem patofizjologii, objawów i podejść terapeutycznych.',
    publicationDate: '2024-01-18',
    source: 'Lancet Infectious Diseases',
    isPremium: true,
    evidenceLevel: 'A',
    author: 'Prof. dr hab. Magda Zielińska',
    readingTime: '12 min'
  },
  {
    id: 'infe-002',
    title: 'Antybiotykooporność - globalne wyzwanie i perspektywy',
    specializationId: 'infekcjologia',
    type: 'ai-report',
    summary: 'Analiza trendów antybiotykooporności w Europie i na świecie z rekomendacjami dotyczącymi antybiotykoterapii.',
    publicationDate: '2024-01-15',
    source: 'AI Analysis',
    isPremium: true,
    evidenceLevel: 'A',
    author: 'System INFO MED AI',
    readingTime: '15 min'
  },
  
  // Ginekologia
  {
    id: 'gyne-001',
    title: 'HPV - nowe strategie profilaktyki i leczenia',
    specializationId: 'ginekologia',
    type: 'article',
    summary: 'Przegląd aktualnych zaleceń dotyczących szczepień przeciwko HPV oraz nowoczesnych metod leczenia zmian przednowotworowych.',
    publicationDate: '2024-01-19',
    source: 'Journal of Gynecology',
    isPremium: true,
    evidenceLevel: 'A',
    author: 'Prof. dr hab. Joanna Kowalczyk',
    patron: 'Prof. dr hab. Maria Nowicka',
    readingTime: '9 min'
  },
  {
    id: 'gyne-002',
    title: 'Przypadek kliniczny: Nietypowe krwawienie u pacjentki w wieku pomenopauzalnym',
    specializationId: 'ginekologia',
    type: 'clinical-case',
    summary: '64-letnia pacjentka z nagłym krwawieniem z dróg rodnych. Diagnostyka i postępowanie.',
    publicationDate: '2024-01-01',
    source: 'Clinical Cases Database',
    isPremium: false,
    evidenceLevel: 'C',
    author: 'Dr n. med. Anna Nowakowska',
    readingTime: '14 min'
  }
];

export const getArticlesBySpecialization = (specializationId: string): MedicalContent[] => {
  return articles.filter(article => article.specializationId === specializationId);
};

export const getArticlesByType = (type: string): MedicalContent[] => {
  return articles.filter(article => article.type === type);
};
