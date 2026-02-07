import { Specialization } from '@/types';

export const specializations: Specialization[] = [
  {
    id: 'onkologia',
    namePL: 'Onkologia',
    nameEN: 'Oncology',
    description: 'Diagnostyka i leczenie nowotworów złośliwych, chemioterapia, radioterapia i immunoterapia',
    articleCount: 245,
    subscribed: true,
    featuredTopic: 'Nowe terapie celowane w leczeniu raka płuca',
    colors: {
      primary: '#E11D48',      /* Rose 600 */
      secondary: '#BE123C',    /* Rose 700 */
      light: '#FFE4E6',        /* Rose 100 */
      gradient: 'from-rose-500 to-rose-600'
    },
    stats: {
      articles: 156,
      reports: 67,
      cases: 22
    }
  },
  {
    id: 'kardiologia',
    namePL: 'Kardiologia',
    nameEN: 'Cardiology',
    description: 'Choroby serca i naczyń, interwencje kardiologiczne, rehabilitacja kardiologiczna',
    articleCount: 312,
    subscribed: true,
    featuredTopic: 'Wytyczne ESC 2024 w leczeniu niewydolności serca',
    colors: {
      primary: '#DC2626',      /* Red 600 */
      secondary: '#B91C1C',    /* Red 700 */
      light: '#FEE2E2',        /* Red 100 */
      gradient: 'from-red-500 to-red-600'
    },
    stats: {
      articles: 189,
      reports: 98,
      cases: 25
    }
  },
  {
    id: 'diabetologia',
    namePL: 'Diabetologia',
    nameEN: 'Diabetology',
    description: 'Leczenie cukrzycy typu 1 i 2, powikłania cukrzycowe, nowe leki hipoglikemizujące',
    articleCount: 198,
    subscribed: false,
    featuredTopic: 'Agonisty GLP-1 w leczeniu otyłości i cukrzycy',
    colors: {
      primary: '#F59E0B',      /* Amber 500 */
      secondary: '#D97706',    /* Amber 600 */
      light: '#FEF3C7',        /* Amber 100 */
      gradient: 'from-amber-500 to-amber-600'
    },
    stats: {
      articles: 134,
      reports: 45,
      cases: 19
    }
  },
  {
    id: 'neurologia',
    namePL: 'Neurologia',
    nameEN: 'Neurology',
    description: 'Choroby układu nerwowego, udary mózgu, choroby neurodegeneracyjne, epilepsja',
    articleCount: 267,
    subscribed: true,
    featuredTopic: 'Nowe leki w leczeniu choroby Alzheimera',
    colors: {
      primary: '#9333EA',      /* Purple 600 */
      secondary: '#7C3AED',    /* Purple 700 */
      light: '#F3E8FF',        /* Purple 100 */
      gradient: 'from-purple-500 to-purple-600'
    },
    stats: {
      articles: 167,
      reports: 72,
      cases: 28
    }
  },
  {
    id: 'pulmonologia',
    namePL: 'Pulmonologia',
    nameEN: 'Pulmonology',
    description: 'Choroby płuc i dróg oddechowych, POChP, astma, rak płuca',
    articleCount: 178,
    subscribed: false,
    featuredTopic: 'Biologiczne leczenie ciężkiej astmy',
    colors: {
      primary: '#0EA5E9',      /* Sky 500 */
      secondary: '#0284C7',    /* Sky 600 */
      light: '#E0F2FE',        /* Sky 100 */
      gradient: 'from-sky-500 to-sky-600'
    },
    stats: {
      articles: 112,
      reports: 48,
      cases: 18
    }
  },
  {
    id: 'reumatologia',
    namePL: 'Reumatologia',
    nameEN: 'Rheumatology',
    description: 'Choroby układu ruchu, choroby autoimmunologiczne, zapalenia stawów',
    articleCount: 156,
    subscribed: false,
    featuredTopic: 'Terapie biologiczne w RZS',
    colors: {
      primary: '#2563EB',      /* Blue 600 */
      secondary: '#1D4ED8',    /* Blue 700 */
      light: '#DBEAFE',        /* Blue 100 */
      gradient: 'from-blue-500 to-blue-600'
    },
    stats: {
      articles: 98,
      reports: 42,
      cases: 16
    }
  },
  {
    id: 'gastroenterologia',
    namePL: 'Gastroenterologia',
    nameEN: 'Gastroenterology',
    description: 'Choroby układu pokarmowego, wątroby, dróg żółciowych i trzustki',
    articleCount: 223,
    subscribed: true,
    featuredTopic: 'Leczenie NABP - nowe wytyczne',
    colors: {
      primary: '#14B8A6',      /* Teal 500 */
      secondary: '#0D9488',    /* Teal 600 */
      light: '#CCFBF1',        /* Teal 100 */
      gradient: 'from-teal-500 to-teal-600'
    },
    stats: {
      articles: 145,
      reports: 58,
      cases: 20
    }
  },
  {
    id: 'dermatologia',
    namePL: 'Dermatologia',
    nameEN: 'Dermatology',
    description: 'Choroby skóry, włosów i paznokci, choroby przenoszone drogą płciową',
    articleCount: 134,
    subscribed: false,
    featuredTopic: 'Leczenie biologiczne łuszczycy',
    colors: {
      primary: '#EC4899',      /* Pink 500 */
      secondary: '#DB2777',    /* Pink 600 */
      light: '#FCE7F3',        /* Pink 100 */
      gradient: 'from-pink-500 to-pink-600'
    },
    stats: {
      articles: 87,
      reports: 32,
      cases: 15
    }
  },
  {
    id: 'psychiatria',
    namePL: 'Psychiatria',
    nameEN: 'Psychiatry',
    description: 'Choroby psychiczne, zaburzenia nastroju, psychozy, uzależnienia',
    articleCount: 189,
    subscribed: false,
    featuredTopic: 'Psychoterapia w leczeniu depresji',
    colors: {
      primary: '#6366F1',      /* Indigo 500 */
      secondary: '#4F46E5',    /* Indigo 600 */
      light: '#E0E7FF',        /* Indigo 100 */
      gradient: 'from-indigo-500 to-indigo-600'
    },
    stats: {
      articles: 123,
      reports: 48,
      cases: 18
    }
  },
  {
    id: 'endokrynologia',
    namePL: 'Endokrynologia',
    nameEN: 'Endocrinology',
    description: 'Choroby gruczołów wydzielania wewnętrznego, zaburzenia hormonalne',
    articleCount: 145,
    subscribed: false,
    featuredTopic: 'Leczenie niedoczynności tarczycy',
    colors: {
      primary: '#10B981',      /* Emerald 500 */
      secondary: '#059669',    /* Emerald 600 */
      light: '#D1FAE5',        /* Emerald 100 */
      gradient: 'from-emerald-500 to-emerald-600'
    },
    stats: {
      articles: 95,
      reports: 36,
      cases: 14
    }
  },
  {
    id: 'infekcjologia',
    namePL: 'Infekcjologia',
    nameEN: 'Infectious Diseases',
    description: 'Choroby zakaźne, antybiotykoterapia, szczepienia, choroby tropikalne',
    articleCount: 234,
    subscribed: true,
    featuredTopic: 'Post-COVID - długoterminowe powikłania',
    colors: {
      primary: '#F97316',      /* Orange 500 */
      secondary: '#EA580C',    /* Orange 600 */
      light: '#FFEDD5',        /* Orange 100 */
      gradient: 'from-orange-500 to-orange-600'
    },
    stats: {
      articles: 156,
      reports: 62,
      cases: 16
    }
  },
  {
    id: 'hematologia',
    namePL: 'Hematologia',
    nameEN: 'Hematology',
    description: 'Choroby krwi i układu krwiotwórczego, niedokrwistości, białaczki',
    articleCount: 167,
    subscribed: false,
    featuredTopic: 'Nowe terapie w białaczce',
    colors: {
      primary: '#8B5CF6',      /* Violet 500 */
      secondary: '#7C3AED',    /* Violet 600 */
      light: '#EDE9FE',        /* Violet 100 */
      gradient: 'from-violet-500 to-violet-600'
    },
    stats: {
      articles: 108,
      reports: 44,
      cases: 15
    }
  },
  {
    id: 'nefrologia',
    namePL: 'Nefrologia',
    nameEN: 'Nephrology',
    description: 'Choroby nerek, dializoterapia, transplantacja nerek, nadciśnienie',
    articleCount: 142,
    subscribed: false,
    featuredTopic: 'SGLT2 inhibitory w ochronze nerek',
    colors: {
      primary: '#06B6D4',      /* Cyan 500 */
      secondary: '#0891B2',    /* Cyan 600 */
      light: '#CFFAFE',        /* Cyan 100 */
      gradient: 'from-cyan-500 to-cyan-600'
    },
    stats: {
      articles: 92,
      reports: 38,
      cases: 12
    }
  },
  {
    id: 'anestezjologia',
    namePL: 'Anestezjologia',
    nameEN: 'Anesthesiology',
    description: 'Znieczulenie, leczenie bólu, intensywna terapia',
    articleCount: 189,
    subscribed: false,
    featuredTopic: 'Nowe leki w znieczuleniu ogólnym',
    colors: {
      primary: '#475569',      /* Slate 600 */
      secondary: '#334155',    /* Slate 700 */
      light: '#F1F5F9',        /* Slate 100 */
      gradient: 'from-slate-500 to-slate-600'
    },
    stats: {
      articles: 124,
      reports: 52,
      cases: 13
    }
  },
  {
    id: 'alergologia',
    namePL: 'Alergologia',
    nameEN: 'Allergology',
    description: 'Choroby alergiczne, odczyny alergiczne, immunoterapia',
    articleCount: 112,
    subscribed: false,
    featuredTopic: 'OIT w leczeniu alergii pokarmowych',
    colors: {
      primary: '#84CC16',      /* Lime 500 */
      secondary: '#65A30D',    /* Lime 600 */
      light: '#ECFCCB',        /* Lime 100 */
      gradient: 'from-lime-500 to-lime-600'
    },
    stats: {
      articles: 72,
      reports: 28,
      cases: 12
    }
  },
  {
    id: 'urologia',
    namePL: 'Urologia',
    nameEN: 'Urology',
    description: 'Choroby układu moczowego i płciowego, kamica nerkowa, rak prostaty',
    articleCount: 178,
    subscribed: false,
    featuredTopic: 'Minimally inwazyjne leczenie kamicy',
    colors: {
      primary: '#D946EF',      /* Fuchsia 500 */
      secondary: '#C026D3',    /* Fuchsia 600 */
      light: '#FAE8FF',        /* Fuchsia 100 */
      gradient: 'from-fuchsia-500 to-fuchsia-600'
    },
    stats: {
      articles: 118,
      reports: 42,
      cases: 18
    }
  },
  {
    id: 'oftalmologia',
    namePL: 'Oftalmologia',
    nameEN: 'Ophthalmology',
    description: 'Choroby oczu, zaburzenia widzenia, chirurgia oka',
    articleCount: 156,
    subscribed: false,
    featuredTopic: 'Nowe techniki w operacji zaćmy',
    colors: {
      primary: '#78716C',      /* Stone 500 */
      secondary: '#57534E',    /* Stone 600 */
      light: '#F5F5F4',        /* Stone 100 */
      gradient: 'from-stone-500 to-stone-600'
    },
    stats: {
      articles: 102,
      reports: 38,
      cases: 16
    }
  },
  {
    id: 'ginekologia',
    namePL: 'Ginekologia',
    nameEN: 'Gynecology',
    description: 'Choroby układu rozrodczego kobiet, położnictwo, endokrynologia rozrodcza',
    articleCount: 234,
    subscribed: true,
    featuredTopic: 'HPV - nowe strategie profilaktyki',
    colors: {
      primary: '#F43F5E',      /* Rose 500 */
      secondary: '#E11D48',    /* Rose 600 */
      light: '#FFE4E6',        /* Rose 100 */
      gradient: 'from-rose-400 to-rose-500'
    },
    stats: {
      articles: 156,
      reports: 58,
      cases: 20
    }
  },
  {
    id: 'ortopedia',
    namePL: 'Ortopedia',
    nameEN: 'Orthopedics',
    description: 'Choroby układu kostno-stawowego, urazy, endoprotezoplastyka',
    articleCount: 198,
    subscribed: false,
    featuredTopic: 'Rekonstrukcja więzadła krzyżowego ACL',
    colors: {
      primary: '#71717A',      /* Zinc 500 */
      secondary: '#52525B',    /* Zinc 600 */
      light: '#F4F4F5',        /* Zinc 100 */
      gradient: 'from-zinc-500 to-zinc-600'
    },
    stats: {
      articles: 134,
      reports: 46,
      cases: 18
    }
  },
  {
    id: 'laryngologia',
    namePL: 'Laryngologia',
    nameEN: 'Otolaryngology',
    description: 'Choroby ucha, nosa i gardła, zaburzenia słuchu, głosu',
    articleCount: 134,
    subscribed: false,
    featuredTopic: 'Leczenie polipów nosa',
    colors: {
      primary: '#525252',      /* Neutral 600 */
      secondary: '#404040',    /* Neutral 700 */
      light: '#F5F5F5',        /* Neutral 100 */
      gradient: 'from-neutral-500 to-neutral-600'
    },
    stats: {
      articles: 88,
      reports: 32,
      cases: 14
    }
  }
];
