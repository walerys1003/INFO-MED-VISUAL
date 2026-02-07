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
      primary: 'rose-600',
      secondary: 'rose-700',
      light: 'rose-50',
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
      primary: 'red-600',
      secondary: 'red-700',
      light: 'red-50',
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
      primary: 'amber-600',
      secondary: 'amber-700',
      light: 'amber-50',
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
      primary: 'purple-600',
      secondary: 'purple-700',
      light: 'purple-50',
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
      primary: 'sky-600',
      secondary: 'sky-700',
      light: 'sky-50',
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
      primary: 'blue-600',
      secondary: 'blue-700',
      light: 'blue-50',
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
      primary: 'teal-600',
      secondary: 'teal-700',
      light: 'teal-50',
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
      primary: 'pink-600',
      secondary: 'pink-700',
      light: 'pink-50',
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
      primary: 'indigo-600',
      secondary: 'indigo-700',
      light: 'indigo-50',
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
      primary: 'emerald-600',
      secondary: 'emerald-700',
      light: 'emerald-50',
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
      primary: 'orange-600',
      secondary: 'orange-700',
      light: 'orange-50',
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
      primary: 'violet-600',
      secondary: 'violet-700',
      light: 'violet-50',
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
      primary: 'cyan-600',
      secondary: 'cyan-700',
      light: 'cyan-50',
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
      primary: 'slate-600',
      secondary: 'slate-700',
      light: 'slate-50',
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
      primary: 'lime-600',
      secondary: 'lime-700',
      light: 'lime-50',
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
      primary: 'fuchsia-600',
      secondary: 'fuchsia-700',
      light: 'fuchsia-50',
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
      primary: 'stone-600',
      secondary: 'stone-700',
      light: 'stone-50',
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
      primary: 'rose-500',
      secondary: 'rose-600',
      light: 'rose-50',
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
      primary: 'zinc-600',
      secondary: 'zinc-700',
      light: 'zinc-50',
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
      primary: 'neutral-600',
      secondary: 'neutral-700',
      light: 'neutral-50',
      gradient: 'from-neutral-500 to-neutral-600'
    },
    stats: {
      articles: 88,
      reports: 32,
      cases: 14
    }
  }
];
