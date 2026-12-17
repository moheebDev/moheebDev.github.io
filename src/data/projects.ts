export type Category = 'Government' | 'AI' | 'Social' | 'Marketplace' | 'Streaming' | 'Lifestyle';

export type Project = {
  name: string;
  description: string;
  category: Category;
  image?: string;
  icon?: string;
  screenshots?: string[];
  banner?: string;
  role?: string;
  playStore?: string;
  appStore?: string;
  website?: string;
};

export const categories: Category[] = [
  'Government',
  'AI',
  'Social',
  'Marketplace',
  'Streaming',
  'Lifestyle',
];

export const projects: Project[] = [
  {
    name: 'WeatherWalay',
    description:
      'Weather app for Pakistan with forecasts, severe weather alerts, air quality data and widgets.',
    category: 'Lifestyle',
    banner: 'https://play-lh.googleusercontent.com/LQ_G3Ybrs_LFOqxFLTOUXyxCx_QeCkDB-q_EKNnLzrxeO8_FlVRSgvz6vYpv7KNySZYEAmk0OkkfByOo3Q6Xwg=w1024-rw',
    icon: 'https://play-lh.googleusercontent.com/MG_DFnN_qlIsdv8QzPfGiQEaPSHhzCndocG-i0qXoKKQRbhiarbjocWOIWwWtQhpwr-BygMpmajj54kWmM_S=s160-rw',
    screenshots: [
      'https://play-lh.googleusercontent.com/c65RIR85tpFsBC1wynHzIbOC0Q4-BV_hsh-br5YqR0fW-A8GAni-yg07qH95Av8f0F7QR7mKe4ZTkvxoP7ABew=h640-rw',
      'https://play-lh.googleusercontent.com/uR5l1phGeltzKVFf4qzczR426mrepWSO3XuC_Pms_EgXTkh4fIohY1NfnfqEe-Fz7a6RAN-PwuQElWZCDea4tOY=h640-rw',
      'https://play-lh.googleusercontent.com/bcQQezeVh3NgudAIr-4QtkUBELW6nsNpeE2tzEJF1JyaRackIcV-7kAkR0RK_n1vqc_B2E2FVUU3WcCFWGN-_g=h640-rw',
    ],
    playStore:
      'https://play.google.com/store/apps/details?id=com.weatherwalay.pakweather.weathertoday',
  },
  {
    name: 'SSPA App, Government of Sindh',
    role: 'Team Lead and backend contributor',
    description:
      'Records beneficiary data and health facility visits for a conditional cash transfer programme.',
    category: 'Government',
    banner: 'https://play-lh.googleusercontent.com/JPFilS1FaG89elqqyqq5cFF1VEGJq20lOfYIUO-jF9rApBgTjEU414B-IbCkCB1-gocmjLlvAftGbye4Iqu9=w1024-rw',
    icon: 'https://play-lh.googleusercontent.com/tppoTXwSfUTYis3U6TwsT5D8UAinGx-adlYxl-w6NiO2cgWX7k15O5bzcTD_BzaKiZ2JoEgdipUqMmoorRb_=s160-rw',
    screenshots: [
      'https://play-lh.googleusercontent.com/UIGT9De4HqGRW5A0DT4TyVpFomdBrHn0yC0kh39ipeO14p19XTZaBYV_PVBi2qJb_IACHlZZtFFF7oI2wjaIYQ=h640-rw',
      'https://play-lh.googleusercontent.com/VvM4PoSnLCiS3mNKt4wLoO8VFRjJ3imQZlJgSTV78zO5XdOxZMwH9L13WITyItrRBVJEcdZWJnay1_ACrsx871M=h640-rw',
      'https://play-lh.googleusercontent.com/XdEFO-cWN7skQLQ-Z1nOVWZoRJJpLu0k0IUg7oUNj5QFAwi5v5GtTX0JW1DZvS2CdpMImGibLfTTSzKHEV-w-d4=h640-rw',
    ],
    playStore: 'https://play.google.com/store/apps/details?id=pk.gos.spsu.mobileApp',
  },
  {
    name: 'PDMA Sindh',
    description:
      'Public disaster management app with alerts, resource maps, useful contacts and relief updates.',
    category: 'Government',
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f5/ac/aa/f5acaa36-852f-cf28-2c41-8a9b9d8e3925/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg',
    screenshots: [
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/70/a4/bf/70a4bf79-2210-e04b-ae4b-2248e5cbfc4a/00_hero_duo_tilt-1206x2622.jpg/320x480bb.jpg',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b4/2a/6f/b42a6fec-77ed-77fc-77f1-89eef2f38440/01_alerts-1206x2622.jpg/320x480bb.jpg',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/51/1b/e1/511be131-9baf-50e0-8bff-6c5b1db44c7d/02_videos-1206x2622.jpg/320x480bb.jpg',
    ],
    appStore: 'https://apps.apple.com/pk/app/pdma-sindh/id6832603876',
  },
  {
    name: 'Unique Live',
    description: 'Live streaming platform with real-time audience interaction.',
    category: 'Streaming',
    image: 'uniq_live.jpeg',
    playStore: 'https://play.google.com/store/apps/details?id=com.unique.uniquelive',
  },
  {
    name: 'EasyHadya',
    description: 'App for sending meals to Hajj and Umrah pilgrims.',
    category: 'Marketplace',
    banner:
      'https://play-lh.googleusercontent.com/f2hkQQHB7cjFjgTYuxIetHdeYuT4BTzsRUMOy5F1tsSf6ZE_dFIlQps0f6vme6w9fd3SshtkXXTS6qxr6bbdjhk=w1024-rw',
    icon: 'https://play-lh.googleusercontent.com/QFMEfZ7Fhl9eHoM-8ROSbHyAIAnMLPAXJO9lEcuSxi0Qt5D76WLvuFtX4MMExI_SxrOnqKhwEJZ_PFHcdUrxiQ=s160-rw',
    screenshots: [
      'https://play-lh.googleusercontent.com/riC6PvXuW1ujp3IiU6Ts-G36MzG0e0EpjXQpYlILLmCHxyNb9ZGHN2RUwJeahLDlZ97fKrZcxmwNuqoFX34=h640-rw',
      'https://play-lh.googleusercontent.com/h9xvAL8xIF8KUQ2z05r7Zh08jRgsTQPJIfUWKC83KHAhhPVZF78EOVfaIbLvP6B82LJaM1T4hr4ptDpieN8ZExc=h640-rw',
      'https://play-lh.googleusercontent.com/DGdZILlytGBxgvPjA6jotSdFOjcL0Q2DanGuJUIdvuDf2oZIV1ImoHAT6L0vFk7IY_GqPI6OniQZVmebowSvhoQ=h640-rw',
    ],
    playStore: 'https://play.google.com/store/apps/details?id=com.hadya.app',
    appStore: 'https://apps.apple.com/us/app/easyhadya/id6754081982',
  },
  {
    name: 'Evoke AI: AI Photo & PDF Tools',
    description:
      'AI photo editing and PDF tools, including background removal and image enhancement.',
    category: 'AI',
    banner: 'https://play-lh.googleusercontent.com/FP6IbZs398ZzppRwK6KT0nDwYz3dvvLsrXOG1AbCtJvVlFIXrPmI3t0YGr2TgbBXNcBNJDdXHDIwA0cKnUC_Yg=w1024-rw',
    icon: 'https://play-lh.googleusercontent.com/o3CN6vmV52iY3QJ41wnBrwrQahdaGTo8yAgJDEvrkF9qvxdqJiymnbyurwG1EQz7ScK4d9Oul1NOjzA1NlcyVZE=s160-rw',
    screenshots: [
      'https://play-lh.googleusercontent.com/O4JtE_2g3JLwH_T7gKbhG6DLNSzc34ekEIEsjTvJPWmO7JXKbipeMv66OyaweVVscECOsARWEX6QcK-wCvtYaQ=h640-rw',
      'https://play-lh.googleusercontent.com/b25Byn6exukKyha2RHVoNApJ496NulngSFOPQ94eZyKWX-goe4_vqTI-JrIfWx4G0WN8T0jfAfLjb3JBlPqBDjM=h640-rw',
      'https://play-lh.googleusercontent.com/9CN2vANVhBNI0x-mIzFsLCdyiYuF5J5bFFNbUXCQHGFWiZFqTHRR728Bwa2G-wUwQrWqGRC7W2ACHQ0sfcxV=h640-rw',
    ],
    playStore: 'https://play.google.com/store/apps/details?id=com.bgremover.tools',
    appStore: 'https://apps.apple.com/pk/app/evoke-ai-ai-photo-pdf-tools/id6751753667',
  },
  {
    name: 'ONE | ون',
    description:
      'Lifestyle app for shopping, service bookings, food and grocery orders and live order tracking.',
    category: 'Lifestyle',
    image: 'one_app.png',
    appStore: 'https://apps.apple.com/pk/app/one-%D9%88%D9%86/id1611570672',
  },
  {
    name: 'SheDrives',
    description: 'Women-only ride-sharing app with verified drivers, live tracking and SOS.',
    category: 'Lifestyle',
    banner: 'https://play-lh.googleusercontent.com/KQjyz-YtAgd8ZcmoQiDELmKEcWbmSGq-2t4xw4GeX03HOW0W3iniRyyhmttx-guODkBmLt4W7b8XecQCCCGjoCM=w1024-rw',
    icon: 'https://play-lh.googleusercontent.com/CSpHYoKMaKKzuJ6kJ-oL4kUfm9zK6Wjd_cv7RCE9_Q--rf5xQ9Q_qOakcSozEs0TUQ-ZYe07yT8xMExBgkotjQ=s160-rw',
    screenshots: [
      'https://play-lh.googleusercontent.com/nC48cjY7zUVGNPMoNdd9Fkp-eShgsDg4upCg8NmC2EDi9LLG4UfTlwOaUuBvq8GGgXcWYPNUtBJyLue097KU6Ug=h640-rw',
      'https://play-lh.googleusercontent.com/tFFps1v8gdeHJ4LxwGkYHpcWkNmQOr-vUxCmQFsxEDoJ5fFI0c0wFTS8hGobtmKQvzxTz7w18DzpH8bxU46-=h640-rw',
      'https://play-lh.googleusercontent.com/4btmpZwmlGLYcP_eT2aCs6v7-vaFOOo7M2eAUpCOWMkdQ970XYnZ7NtwKIyHv9ACmnU8DBAeXQqWMFxwMkvMOg=h640-rw',
    ],
    playStore: 'https://play.google.com/store/apps/details?id=com.mtech.sdrives',
    appStore: 'https://apps.apple.com/pk/app/shedrives/id6670424505',
  },
  {
    name: 'Inlinker',
    description:
      'Connects brands with content creators and influencers, with AI search, direct messaging and secure payments.',
    category: 'AI',
    banner: 'https://play-lh.googleusercontent.com/j0PPZOaQ708Des-p25Fv6z4zqaKx1BMAPIwsw9D6R3ZWB1tKT3nKe6o9Jq6Wi1a_0WlSNyhXsDFUWR6iPkC3=w1024-rw',
    icon: 'https://play-lh.googleusercontent.com/auVRF30UgUMQRM3snslhjSs6Tl9k8Y5eclWTHOYgnHCdU0wEbB_DoH7vs0BMjfRQ_a6PrciZuXxoZ6LrVOUI=s160-rw',
    screenshots: [
      'https://play-lh.googleusercontent.com/ISSSLGbxrGjI-IeAYxzBewCFyktiCTe60839MijQWTpZkVEeXkxxqexLd8DIwFd1pojNSrCk6MR6yb6TVYMwG7I=h640-rw',
      'https://play-lh.googleusercontent.com/Lp8wyG1SGxkSVHw1tXyQ5hZUGHZUJ4CJOVp0K3AISJr9zK5Nazm-M8B0bvt6F3HXcJh49pCUH1n6DGqm4lL_ZeI=h640-rw',
      'https://play-lh.googleusercontent.com/KIlPMX4PVTQgWpvrmU2QDG_FZDRrVVnJkvdGwk4zxN5TmeneexOAJfivWVGVOfgWsiqzOYd6DI-N501GeFC2gQ=h640-rw',
    ],
    playStore: 'https://play.google.com/store/apps/details?id=com.arure.inlinker',
    appStore: 'https://apps.apple.com/pk/app/inlinker/id6757296583',
  },
  {
    name: 'ONE Biz | ون بز',
    description:
      'Business platform for selling products, services, bookings and tickets, with inventory and order notifications.',
    category: 'Marketplace',
    image: 'one_biz.png',
    appStore: 'https://apps.apple.com/pk/app/one-biz-%D9%88%D9%86-%D8%A8%D8%B2/id1611895396',
  },
  {
    name: 'EasyMarriage',
    description: 'Matchmaking app with compatibility matching, chat rooms and voice and video chat.',
    category: 'Social',
    banner: 'https://play-lh.googleusercontent.com/5YzAz478Jkz4yEnzp3Xt26r5Ee1rfEDwNT8JznVWaiCHwEbTMergbQPOgqnC18__yhmU3sJcme4r27ZKumNdZ_g=w1024-rw',
    icon: 'https://play-lh.googleusercontent.com/D56H7Dg5bOUKrUowL-EcJ6pscVawaZM-dI7BoBk1PwGVqieDPUysqfC0WY4JPypWSfesR5oFq8YnRFh1ttLPAA=s160-rw',
    screenshots: [
      'https://play-lh.googleusercontent.com/ltJWDXNHcldafhZMdWUaWUgSGOvIWKXgaeJYdTvKjUSqBBzoqpr8inq5Q_IVORPd1EHDfd37jYRrNbM1EvmmDA=h640-rw',
      'https://play-lh.googleusercontent.com/sZiceUI4zoV2aB7hsSuBjzV8vXQpCVAVzjxBiMdG9pq5-wjgP7lLCq-ipuCfA8xpCPm1beX2BSadsJTyKOj3=h640-rw',
      'https://play-lh.googleusercontent.com/Y5WH1seyj8qRohOrK9nv4IY81_RX5Ss-zv-0lNP7m61NK0tgGqL7adWH2rsUhuIgqhwydWYIW8zDnO1wEyri3g=h640-rw',
    ],
    playStore: 'https://play.google.com/store/apps/details?id=com.easy_marriage.app',
  },
  {
    name: 'Servisca',
    description:
      'Services marketplace where customers post tasks, receive bids and hire professionals.',
    category: 'Marketplace',
    banner: 'https://play-lh.googleusercontent.com/PRRLJuWJvkJp6SyRNpnJ4M7DkKafcdC_fyDi8Xcae5-Raw9QsvdzdKcuOm8XOnRt2MLWIwkjfgyRmSeUdkU8jA=w1024-rw',
    icon: 'https://play-lh.googleusercontent.com/s7vNqG97TnEsuwT9iHZEkFANud9Uil-nA0nAtwoYjeujO_JsK9QGWYEj9J8L-Rqv_ZtDvobk5aQ4vVXZSJbR=s160-rw',
    screenshots: [
      'https://play-lh.googleusercontent.com/-Gys0HqAuSeGNhTc7MM4ZQW5BpuSNHrNNIsG1irxwYq88m1AZz-2bhLsysQy8Pa2RChLA9RW-6ySyqzlUONu=h640-rw',
      'https://play-lh.googleusercontent.com/cIB-9_lyZxydqnXQT5S3gF76gSOLzmPBjYXyNjcAmSPMCjb0JSyjEroCzzAoVIxC5s36Re-x0bOde2fQ51V_oA=h640-rw',
      'https://play-lh.googleusercontent.com/i1b0qcYrw8S4zYz7m6j1A97QXw8cUPZ-SiyPrVS1EX6bPwLHJYxFKmJv9cACZo-fUsP4sef0UYfcF0OO8sThKnU=h640-rw',
    ],
    playStore: 'https://play.google.com/store/apps/details?id=com.facilcod.app',
    appStore: 'https://apps.apple.com/pk/app/servisca/id6756672141',
  },
  {
    name: 'Hashtag Expert AI',
    description: 'AI app that helps users find hashtags for Instagram and TikTok.',
    category: 'AI',
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/27/df/54/27df545d-bab2-2774-380a-ee964c7ad1c5/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/512x512bb.jpg',
    screenshots: [
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ed/5a/3f/ed5a3f09-1c1f-a3a6-fce4-073b430c4ee2/Screenshot_2026-01-20_at_12.58.51_U202fAM.png/320x480bb.jpg',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a4/99/66/a4996669-f16a-06e0-e156-5e119cb8b313/Screenshot_2026-01-20_at_1.05.41_U202fAM.png/320x480bb.jpg',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/7e/93/5d/7e935d55-1625-7279-a267-28de732b2764/Screenshot_2026-01-20_at_1.11.02_U202fAM.png/320x480bb.jpg',
    ],
    appStore: 'https://apps.apple.com/pk/app/hashtag-expert-ai/id6758021359',
  },
  {
    name: 'InfluraX',
    description:
      'Book custom video messages from influencers and creators, and connect talent with brands on demand.',
    category: 'Social',
    banner:
      'https://play-lh.googleusercontent.com/Xro0qq3ymO15aLlkZ87bbUcss6wFMSY0zaaJr-3C21TJDJyEal0dSKGuxK2YzJeUFlT8cCYsrVmJVdUWtkLw=w1024-rw',
    icon: 'https://play-lh.googleusercontent.com/hJN2QJFccRdEDKvudTTRmBHw1WYwvs-yL-zQ5ODQus0zfOIMdg0ZHAeJ1j5TA2zfrz7PyTnADlXVUrdUzZ_Q=s160-rw',
    screenshots: [
      'https://play-lh.googleusercontent.com/kGEolKC9QhbO5MeMt7E_YLNNZV3GOJFPkY6P1atoQ_H5PH0SS3A8dZwMfsxofkHWxXCheEKHPQH9wyPjQ5H7-mU=h640-rw',
      'https://play-lh.googleusercontent.com/BbeKM61J2W5cbFe_iRFc3gpPy-ZQkJ73BbAtudn9JVQzJ841CU_Y9ImqPpXuCxMWzgh1Tzz1uOpInsoq1HFB1A=h640-rw',
      'https://play-lh.googleusercontent.com/yd8mxG04BKMC2bym6drvpxR2UamNH8PlmvWl1fOg5iTwKouy0rlSeN2fb2x1rTEp4a_9hndDMzLx65gqKXkI=h640-rw',
    ],
    playStore: 'https://play.google.com/store/apps/details?id=com.app.influrax',
    appStore: 'https://apps.apple.com/us/app/influrax/id6801126126',
  },
  {
    name: 'Monyta: Budget & Money Tracker',
    description:
      'Personal finance app for tracking income and expenses, budgets with spending limits, savings goals, bills and recurring payments, with multi-currency support.',
    category: 'Lifestyle',
    banner: 'https://play-lh.googleusercontent.com/hZLXKlna6p9a5b9km0Dq3A1Vf77JFXulREYBeD7eqyDvHCDb5MwHdl5U61UbAFPY3RTJ8mgZEiE6k8OitP2C=w1024-rw',
    icon: 'https://play-lh.googleusercontent.com/jJ4fdhiKZNtCf4OyY-3SlfSed-K4hAVQ3VFwU__azslHLFmzapKcBqRjWnLxzCei4LynW_0wRJU8oFSydZS5mXs=s160-rw',
    screenshots: [
      'https://play-lh.googleusercontent.com/cOP8uUJE9f7bD6-ZpppM7uh_XUhUaA3YIautiNszJqFOrTGe6rqbQypqotUGlXPIRQ2yTnyFDYsh0HTvds24=h640-rw',
      'https://play-lh.googleusercontent.com/XYj0OntqCLUN7h50wCUJ2QcmEzI5UOU88z9LRc74H56vuu1Z1kWs1piUXAJ3a1vMWXfK6k8f21m6bb12p2hl=h640-rw',
      'https://play-lh.googleusercontent.com/AswtQ1NC0becR7S0R2CO6M47mnNS1MpqqjaambcHm1hZTfOUjtSvPIKSQ4ykgzs2G46oPCcAyBbx_3jsCKpTuQ=h640-rw',
    ],
    playStore: 'https://play.google.com/store/apps/details?id=com.app.monytaPersonal',
  },
  {
    name: 'Snap Budget',
    description:
      'Personal finance app to track spending and income, set savings goals and category limits, with charts, reminders, PIN lock and local backup.',
    category: 'Lifestyle',
    banner: 'https://play-lh.googleusercontent.com/IZBIT1E9Duqbm-kKx9Po_dbK36L4GTxeisFuHadSti50fmLhbYKl05vqV5FVXh2RJgoUVoieyVNKVi5Ulik1nQ=w1024-rw',
    icon: 'https://play-lh.googleusercontent.com/GUADJ9shnUZx-1CkpylCuNUsiDg4v0f8gDw5YGMH7URMgTGb7SmZn1HD9-7_AqF4kbeAYP5KsoUJgyRhY621=s160-rw',
    screenshots: [
      'https://play-lh.googleusercontent.com/uPRO_Zt9o3zNYoNdSfDiK6xkgogM4IfuCg41JHCdmoHHTi9mVKnidlJ0Mjg7jAVMVcXTPHDXEQID8bZzsp4D=h640-rw',
      'https://play-lh.googleusercontent.com/ZDVQ8VU0ldOeHgp2ZvI_cDBTrDH7rpxcgqtfDuHY4kHlzhKAnCGDqCTKug6hKQV-J-pjJwgtGUkvjj6ehaINmQ=h640-rw',
      'https://play-lh.googleusercontent.com/OY_qATZLMaYWJHPKJCBUuISMY7jbcov-EW7_kuWY5zm_1vCnEYHuRG18fby4wTIfnCLMcJxvNLmF306hfe3X=h640-rw',
    ],
    playStore: 'https://play.google.com/store/apps/details?id=com.ibad.snapbudget',
  },
  {
    name: 'Skylink TV',
    description: 'IPTV streaming app for verified Skylink customers.',
    category: 'Streaming',
    banner: 'https://www.skylink.in/opengraph-image-12o0cb?b17d2e84530d3d73',
    image: 'skylink.webp',
  },
  {
    name: 'DapUp',
    description: 'Location-based social app with mutual contacts, group chat and real-time maps.',
    category: 'Social',
    banner: 'https://play-lh.googleusercontent.com/yerOJw_kcTiQVvvMTKnGLE7soJFX47zSWgKuljccMoSS1rIUONy38sM9BhqEQOkRN6fTIYM-NWG7AVS2PeoELQw=w1024-rw',
    icon: 'https://play-lh.googleusercontent.com/ukL3SqosPJC1Fn53OU7UWpmzxp3oK4GpcSRoTFcPZILON1vVbUkqDvI_1QWAlaFBtSmHBeE_Fw3GZcimUv3mlg=s160-rw',
    screenshots: [
      'https://play-lh.googleusercontent.com/aP0Uqd15aby6AzjPsKXxkc6oRwW1WamvAFwAZJ3mT64PkvqMp-x9Gydlu-BAfi4lu8whrNHbftorpF_AHAhn7g=h640-rw',
      'https://play-lh.googleusercontent.com/HGLkbf4QrUaiPvzfsyGVR2Yl2yy9DZ1igazen8nhxFQi3zAFJJBnoujW-tBjmGQQhuB0aMpmI6pbYqa1TNZB=h640-rw',
      'https://play-lh.googleusercontent.com/EWotPkFkBRDkWodv7leAV0Tx1l1Ps4yw3ud-2khLwTz3om2qlvhadhN6XUMQZiYiflAbDyAIFNEbTf1g2alqGV4=h640-rw',
    ],
    playStore: 'https://play.google.com/store/apps/details?id=com.arure.dapup',
    appStore: 'https://apps.apple.com/pk/app/dapup/id6745735586',
  },
  {
    name: 'Insaf App',
    description:
      'Legal services platform to find lawyers, track cases, share documents and manage appointments.',
    category: 'Marketplace',
    banner: 'https://play-lh.googleusercontent.com/BQ_Bk4RHX0LQ9kGMTPaNC3tpCM0htxf7vdzYeZydBweIakKUbzjYpMggyxZpqym1jUOxWGN7ZjAUy9qJg59FFQ=w1024-rw',
    icon: 'https://play-lh.googleusercontent.com/rVbtUG5QX_Vc-muUioX6y_gvgznixAw5U5qhv7kO8jZIuYPYKZIAdsr9GBcSAoL2sNHGcyuTYMBvyMEn5A5o=s160-rw',
    screenshots: [
      'https://play-lh.googleusercontent.com/ucMQQdB2cHVIK4d_aFyBz2_DW4x9aWqMtBMxHh1AMpMjYb-jv8VYagaNsjc-7lrg6db1UfPO2FP8JdDnzTNh9w=h640-rw',
      'https://play-lh.googleusercontent.com/EPofCrSXYbDJOUh9v0udw8v6Ms7c8t5RX3-AW-k3ZaRxycDeFfKtVTpNUmJ1wi1PjV4vn3bYVi_k_t1satwEQ-4=h640-rw',
      'https://play-lh.googleusercontent.com/ueU0ENGfv-jcI6UzfVkuvCfnnbTTyWkX4kfNHhGY4cOOlVIRczMFm1lpq2_ZL_jH8qmBcdWx-67mkyf9O6sz=h640-rw',
    ],
    playStore: 'https://play.google.com/store/apps/details?id=com.dukoSolutions.insafApp',
    appStore: 'https://apps.apple.com/pk/app/insaf/id6737982796',
  },
  {
    name: 'Vira',
    description:
      'AI app for social growth — profile audits, viral captions and hooks, and hashtag intelligence for TikTok, Instagram and Facebook.',
    category: 'AI',
    banner: 'vira_banner.jpg',
    icon: 'vira_logo.png',
    website: 'https://www.virahashtags.com/',
  },
  {
    name: 'GarageFlow POS',
    description:
      'Auto repair shop software for estimates, digital inspections, repair orders, inventory and counter POS checkout.',
    category: 'Marketplace',
    banner: 'garageflow_banner.png',
    icon: 'garageflow_logo.png',
    website: 'https://garageflowpos.com/',
  },
];
