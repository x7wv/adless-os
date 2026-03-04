// ═══════════════════════════════════════════════
// SHOWS & ANIME DATA
// ═══════════════════════════════════════════════
const SHOWS = [
  {
    title:'South Park',img:'https://upload.wikimedia.org/wikipedia/en/5/59/South_Park.png',
    seasons:[
      {name:'Pilots',img:'https://www.sling.com/whatson/entertainment/animation/media_10ac90be9a4010ad5553034af903ad659fad96df8.jpg?width=1200&format=pjpg&optimize=medium',episodes:[
        {title:'Jesus vs. Frosty',url:'https://drive.google.com/file/d/1wQt39GBY_xlsC-1OM095hHTZc2e3Hwti/preview'},
        {title:'Jesus vs. Santa',url:'https://drive.google.com/file/d/1r6Q7qENTnGZG7BeU_sJtNHhnCJwN1zAG/preview'},
        {title:'The Unaired Pilot',url:'https://drive.google.com/file/d/1ld1Dc2Mf1gJrQUpEEOSB4bFysJfFir80/preview'}
      ]},
      {name:'Season 1',img:'https://www.sling.com/whatson/entertainment/animation/media_10ac90be9a4010ad5553034af903ad659fad96df8.jpg?width=1200&format=pjpg&optimize=medium',episodes:[
        {title:"Cartman Gets an Anal Probe",url:'https://drive.google.com/file/d/1z9D2z36uRaKPVzA6adfMsr3vDgRoRL4e/preview'},
        {title:'Weight Gain 4000',url:'https://drive.google.com/file/d/13uEDz-xD_mVygP2gLQOsvn1x1XRn5Z_T/preview'},
        {title:'Volcano',url:'https://drive.google.com/file/d/1g_RYiGjBWNnfGcKUolc-IRrqUMZT9hx-/preview'},
        {title:"Big Gay Al's Big Gay Boat Ride",url:'https://drive.google.com/file/d/1nSW4LUNBH1Idkx4cv5lv__bY5ZlK0fqJ/preview'},
        {title:'An Elephant Makes Love to a Pig',url:'https://drive.google.com/file/d/1rjeZCvcGI8w__X29uFChkP7V8QwDMXOK/preview'},
        {title:'Death',url:'https://drive.google.com/file/d/1tdFCEmtS_oRvn-ZLktUU1KHXjuc-gsuW/preview'},
        {title:'Pinkeye',url:'https://drive.google.com/file/d/13VG3rUGLJpASJa_1TN9oPyBo11S6L_kR/preview'},
        {title:"Starvin' Marvin",url:'https://drive.google.com/file/d/14jmlzRYjKWV1I8uAM0b20FeJnHIpe4lr/preview'},
        {title:'Mr. Hankey, the Christmas Poo',url:'https://drive.google.com/file/d/1lseKSk2Ivob-z9CYKL93hb0W8DK_aCZo/preview'},
        {title:'Damien',url:'https://drive.google.com/file/d/1MKA1w3Lm5vMsDFAitlhFanud8bX_TaSD/preview'},
        {title:"Tom's Rhinoplasty",url:'https://drive.google.com/file/d/1VVunOY9r6ZX4NBIl1JAFnFNDJowc1c0H/preview'},
        {title:'Mecha-Streisand',url:'https://drive.google.com/file/d/1fdd-3dWLCtcEQqfiTHswUlVTGT21ytD1/preview'},
        {title:"Cartman's Mom is a Dirty Slut",url:'https://drive.google.com/file/d/1y4LUMC8LCUPWPIzUr5LPxcSjehpC9wFL/preview'}
      ]}
    ]
  },
  {
    title:'Legends of Chamberlain Heights',img:'https://images.justwatch.com/backdrop/16476583/s640/legends-of-chamberlain-heights',
    seasons:[
      {name:'Season 1',img:'https://i.ytimg.com/vi/Arf_gU2eesg/maxresdefault.jpg',episodes:[
        {title:'Jamallies',url:'https://drive.google.com/file/d/1FjbFbW3QH4p57tJ9Ds3ASC6I5rQB3sKT/preview'},
        {title:'Child Please',url:'https://drive.google.com/file/d/1mq2P4tj_PP6LP3CZfoIuJCrTcdanCo9o/preview'},
        {title:'Come Out to Play',url:'https://drive.google.com/file/d/1J1tbb8lW28a62LM9I1iDkVtCC0dM2IKM/preview'},
        {title:'Inspired by Isis',url:'https://drive.google.com/file/d/1xYk8DkQxhP28Y0iTtCyxPI8n2-wmRzdZ/preview'},
        {title:'The Legend of Tupaquia',url:'https://drive.google.com/file/d/1J-vLP-3z8sz0I_X1Wyp8mMmTtdcr6VEi/preview'},
        {title:'Class President',url:'https://drive.google.com/file/d/12fhBFP3gyDB5wO-1-B5dpiuZJVMe5gDY/preview'},
        {title:'Cane and Disabled',url:'https://drive.google.com/file/d/10OFFm8E0P2FXWphbw2UqU5cA_S_T9AAv/preview'},
        {title:'End of Days',url:'https://drive.google.com/file/d/1h7weCXsQ78j4a22Uj2cYt-3fWUTm4v1z/preview'},
        {title:'More than a Videogame',url:'https://drive.google.com/file/d/1pPvoFgTlLrTqQttpuINMhzfRsdpoh14C/preview'},
        {title:'25th Hour',url:'https://drive.google.com/file/d/1WlolKpCcZXnrIZ3bzQwPMpZNPd5jeY58/preview'}
      ]}
    ]
  },
  {
    title:'Death Note',img:'https://m.media-amazon.com/images/I/61k3qe5zitL._AC_UF894,1000_QL80_.jpg',
    seasons:[
      {name:'Season 1',img:'https://m.media-amazon.com/images/I/61k3qe5zitL._AC_UF894,1000_QL80_.jpg',episodes:
        ["1K105qCMt6ZfvmL5C93gVFqhIyTUOa-Pd","1WM8EsBaHfsPUX-dTJaWBWX36sB-TBSGh","1urqp5FB98tPtfwbHLm1uNKuQEkmARpJK","1m317hzYib_At1EFS30cI_KUEIVhvs4Kf","1QPyCQWXXD_fpLMvYMvJJaZyUqOD7Xp6_","1RjLVjMuoGMvchl3bH2ApeUMvD9g36syh","1G8ojkjTllEmQifBl6Sm9KgpuBv_jrs1x","1zcxf4GiC--tRE38SdVek92XNnh1yRrAb","1p6vaJjEJRLJvvKmNddymbPDHwzvtwkY3","1rwyQb5zpWNvgfLDVDrUuKn03aXqGmgS7","1sdus11t1EvVMv300QIfCMv6EtX2WxaRw","1RLEuL8aqVSgNryoy-tIATLF94WyYpqM5","1QwFnYn-m2t3QP44ztOH8vODm-NNk2gVy","1tbFLHq3sGTi79sJv77xMglzlLkWiVDF5","1OkdFJpDMd8iKzfBwtCW08DKEeHBM5F7A","1s4uYyO5Y7l7JoHn2NQttoDBUfvLQaaH0","1i76OExrUlztOWZdeCIuQTgMLjtTgXGDp","1B6OFquNnGZZIbJqBvbpqq3o2VzOOltlt","1CLjLog7ZJabUiILKS-KPzil0U5A1Hkui","1ZzH44zPaWlE5QsNlZ4dQeuwkG_l68u5k","1SogVvJoENVKskhgSFp7IdRUT5Q9Hdj0C","1SF7hZ_yOj-94V1Z_gOxmu5D5YgiAO-YB","1sSRMJWQz4W4hn2Iwf1GrtaNHJRtzWDge","14S1rJn0Tm4CAuV1_d-kZXhr3CiG4pAtE","1l1uucyr_IgGrzBU2C-2oTWhpb-l5RaXQ","1D6wIPLcB-icS8o7iJPXww4EqBd9E7m6O","1xc6AxJztA11JUH8vKxvDTD2TV8eCC1tv","1pNwQvCDs2Jda-fv4_d0dHQncX_MfvRpD","1uT3zoLTON-rAvyzPheDTxIIcep-Jx7Is","1UItK1v18ivuoicbxz-1VnbMi7Vh1IifI","1whMYOykC2se0PUyggrPmKd78NaD36EJU","1Gf6FdZR29AxRLL0-hBapITJv2jBgO0Ex","1iQpQaWZHzVuKkQpRvDnwdvGgqNPIOaWv","1kdZ7yWX1JSin3uFhHKT-kth38dws4J0B","1OG49KoxrL47vq5l55u95SKlQhazjQ6RY","1G32eo8AnULmkizmUz_6XERkEErXgiPF8","1Jd2eEtz2kK2jNwqwoiZyO_6USL0ibm9r"]
        .map((id,i)=>({title:'Episode '+(i+1),url:`https://drive.google.com/file/d/${id}/preview`}))
      }
    ]
  },
  {
    title:'Invincible',img:'https://m.media-amazon.com/images/I/71A4CV+GciL._AC_UF894,1000_QL80_.jpg',
    seasons:[
      {name:'Season 1',img:'https://m.media-amazon.com/images/I/71A4CV+GciL._AC_UF894,1000_QL80_.jpg',episodes:[
        {title:"It's About Time",url:'https://drive.google.com/file/d/19iBD4LWH0kL5kmdWz5HGMtQk9VUFCY0B/preview'},
        {title:'Here Goes Nothing',url:'https://drive.google.com/file/d/1NX4ggLN3xufKl1RTfJFqscXLQo28Sjoo/preview'},
        {title:"Who You Calling Ugly?",url:'https://drive.google.com/file/d/1k0XoE97ebTZQIxWSeIbUuukWGHRhgoLg/preview'},
        {title:"That Actually Hurt",url:'https://drive.google.com/file/d/1KONmjVdobgu6QEEHtgN8viDiTX9cxG5Y/preview'},
        {title:"We Need to Talk",url:'https://drive.google.com/file/d/1mlO3fFTvsmHeJ28kP79r28v_VpKj26Iz/preview'},
        {title:'Where I Really Come From',url:'https://drive.google.com/file/d/1GMXFaYwDC_QujDjOQVXLn3PQ2qLwVNXH/preview'}
      ]},
      {name:'Season 2',img:'https://m.media-amazon.com/images/I/71A4CV+GciL._AC_UF894,1000_QL80_.jpg',episodes:[
        {title:'A Lesson For Your Next Life',url:'https://drive.google.com/file/d/1MVfbtAh0Uv-EKwyafE-hAU3nRvDGuJYS/preview'},
        {title:'In About Six Hours...',url:'https://drive.google.com/file/d/120WaQ6r2qGIcyycoGbFkneEffbFyPg9C/preview'},
        {title:"It's Been A While",url:'https://drive.google.com/file/d/1AVz5vwFbGXBcHDeB-PdcmOMh1YyfGFBx/preview'}
      ]}
    ]
  },
  {
    title:'Wednesday',img:'https://m.media-amazon.com/images/M/MV5BMDE1NjNmZjgtZTg0OC00NjkxLWEzYzItMDNkMTc3YjgxZWQyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
    seasons:[
      {name:'Season 1',img:'https://m.media-amazon.com/images/M/MV5BMDE1NjNmZjgtZTg0OC00NjkxLWEzYzItMDNkMTc3YjgxZWQyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',episodes:[
        {title:"Wednesday's Child Is Full of Woe",url:'https://drive.google.com/file/d/1GD7dmbbwf0tgmc_0Bt6Rq4qXV7KSTCMD/preview'},
        {title:'Woe Is the Loneliest Number',url:'https://drive.google.com/file/d/1uq1jm6pM1e1QcAFVcepLeTEzUsSRaa9E/preview'},
        {title:'Friend or Woe',url:'https://drive.google.com/file/d/1Sv4hMQIoO3CZ7WbzuXOWa5c_NTv6wSLM/preview'},
        {title:'Woe What a Night',url:'https://drive.google.com/file/d/1uw2PCLsJ0DjfGi_-_VERVsqyY_hhkzQ6/preview'},
        {title:'You Reap What You Woe',url:'https://drive.google.com/file/d/1HbBi8TcyeRkBvqBk5xSO9PSL3l7ZqNwE/preview'},
        {title:'A Murder of Woes',url:'https://drive.google.com/file/d/13-JQKH6qDYi9tBMY1v_mHnfh_sMDDNxS/preview'}
      ]}
    ]
  },
  {
    title:'Sakamoto Days',img:'https://m.media-amazon.com/images/M/MV5BNTM4MmZiNjEtOGY0MC00MGM0LTkxZjEtODUxMmJmZWEwOWU3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
    seasons:[
      {name:'Season 1',img:'https://m.media-amazon.com/images/M/MV5BNTM4MmZiNjEtOGY0MC00MGM0LTkxZjEtODUxMmJmZWEwOWU3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',episodes:[
        {title:'The Greatest Hitman',url:'https://drive.google.com/file/d/1iouyFvGPLQQG390X1yxpYOnfZCFlk5rI/preview'},
        {title:"Shin's Misfortune",url:'https://drive.google.com/file/d/1lAE_nJje_Mssglei0Hml1qlINGiTnETj/preview'},
        {title:'The Quiet Life',url:'https://drive.google.com/file/d/15xW8LtrA2Sf7nKWAmBfdPSY3dDNtdCx7/preview'},
        {title:'The Order',url:'https://drive.google.com/file/d/15KAJ3X2-YNXFEEY8mlqcG9Bt5bjldsFH/preview'}
      ]}
    ]
  },
  {
    title:'Cobra Kai',img:'https://m.media-amazon.com/images/M/MV5BMjQwNzM0ODcyNV5BMl5BanBnXkFtZTgwMTU5MDU2NzM@._V1_.jpg',
    seasons:[
      {name:'Season 1',img:'https://m.media-amazon.com/images/M/MV5BMjQwNzM0ODcyNV5BMl5BanBnXkFtZTgwMTU5MDU2NzM@._V1_.jpg',episodes:[
        {title:'Ace Degenerate',url:'https://drive.google.com/file/d/1creJ_0fa7pU0Y--FQEiJLMoAOjehXOGK/preview'},
        {title:'Strike First',url:'https://drive.google.com/file/d/1xFxMrl46i_e13CBHMiAiyhHtaj4_YiL_/preview'},
        {title:'Esqueleto',url:'https://drive.google.com/file/d/1iwEfqnbTiJWny1z5PGKfRwE7cvGPGE2w/preview'},
        {title:'Cobra Kai Never Dies',url:'https://drive.google.com/file/d/1P5eP81RSciD-ak0uo6yg1ENGF0CGpVJN/preview'},
        {title:'Mercy',url:'https://drive.google.com/file/d/19uOsaq1o7g_HR5Ige8sCE3O4Lq3zqFzp/preview'}
      ]}
    ]
  },
  {
    title:'One-Punch Man',img:'https://m.media-amazon.com/images/I/81s5qTz80SL._UF1000,1000_QL80_.jpg',
    seasons:[
      {name:'Season 1',img:'https://m.media-amazon.com/images/I/81s5qTz80SL._UF1000,1000_QL80_.jpg',episodes:[
        {title:'The Strongest Man',url:'https://drive.google.com/file/d/1DarTqiJ4GWvKnkuDGEixFjh3iFJjMJ7B/preview'},
        {title:'The Lone Cyborg',url:'https://drive.google.com/file/d/1LknLsS1zJMFiFHgIcnbFsFJaYtA_g0kE/preview'},
        {title:'The Obsessive Scientist',url:'https://drive.google.com/file/d/1IIFirlsBKtVs2XPGUiVlQc0wnSz0SaeK/preview'}
      ]}
    ]
  }
];
