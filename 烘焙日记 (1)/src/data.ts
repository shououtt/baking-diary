import { Recipe, Post, Achievement } from "./types";

export const initialRecipes: Recipe[] = [
  {
    id: "r1",
    title: "熔岩黑巧克力蛋糕",
    difficulty: "中等难度",
    time: "45分钟",
    intro: "经典法式甜点，内芯如丝绒般顺滑，浓郁的巧克力在舌尖绽放...",
    description: "一块刚烤好的热巧克力火山，用勺子一戳，浓滑香甜的巧克力浆瞬间奔涌而出。浓郁的可可香气瞬间弥漫，搭配新鲜桑葚或红梅，冰热交融，极致治愈。",
    category: "蛋糕",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDesKIeEVmcFKMw-jkTQA6HwLywbtaFVwp_X6PP9VOw5tbZiduAZU6UzZpb3yVESMTtpFUhDWgPh61os_X3h-8lBm92LdYUz2n10M5hoxyiuL1nmqb7c4-8qAH3iGz43CSc7qHgUObYdgRbmEO_6v5lkKGzx28WnIQE2uXJm9uNAPqNzaeQDawtaG_nCDfXarv92RPhwQ_SQg2y0Kik7hBqKZetCC9gLbN1L6KolWxtyMwucVZ1AmL8T3N-qOOlxlDh-Sa26decK4OL",
    liked: true,
    likesCount: "1.2k",
    rating: "4.8",
    calories: "280kcal/个",
    ingredients: [
      { name: "黑巧克力 (70%可可)", amount: "100g" },
      { name: "无盐黄油", amount: "80g" },
      { name: "全蛋", amount: "2个" },
      { name: "细砂糖", amount: "30g" },
      { name: "低筋面粉", amount: "30g" }
    ],
    steps: [
      {
        stepNumber: 1,
        title: "融化巧克力与黄油",
        content: "将黑巧克力与黄油切小块放入耐热碗，隔热水（50-60度）搅拌至完全融化顺滑，放置备用。",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCh7UoICJtzSWvwYiBA5GpG3dtN4tWNG-xmZrlawK3doe3SD-2K96KMo0pkfxHHkPtTp6-uea8DHcZF5We6xKrB01h8elWoReLKnHShjVoHWLKJYPITQofIuB_90eQ43jxSVBsPi7sqvz63ijP-eGCsANeTThGgc0paRGB71KIHxULJBXKRDOT0_kotIxda2ahzFzXEujF_DtuMEItrx_5KktqBnm4Ug6nA_mq_GNICDu2u_AJM8YF8znTgj8gvkr6Rbzk2TJWxk_zF"
      },
      {
        stepNumber: 2,
        title: "打发鸡蛋与混合",
        content: "全蛋与细砂糖混合，用电动打蛋器搅打至微微发白。加入巧克力黄油液，用刮刀切拌均匀。",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhrYCiLHtS5IR1kbWPEJRUO4EQR3mYX8rD0661Ns0IHjzYnDrnaWRw9entG1OYEL6_D-Par9BsAoZxVsyjFifosegRxWFzMZiqj6x-3A59DWAm5swdoZUqNaVBV0hDK-t5eaFoxrfmPKwpu7fpJP7E6RsM4iZ7txXUoSGhARw4qERT4NiBGhqh8mldOMGuK1tkicTfBKjxXcwjHRkKhb6R88BnAewI7Lhk43eGimWNCILG_OfILEJXXofsfqAnx_nGKXZ5sqlvzdfv"
      }
    ]
  },
  {
    id: "r2",
    title: "草莓云朵纸杯蛋糕",
    difficulty: "简单",
    time: "30分钟",
    intro: "轻盈的蛋糕胚搭配特制草莓乳酪霜，每一口都是春天的味道。",
    description: "宛如把粉粉嫩嫩的果香云朵顶在指尖。细腻蓬松的香草纸杯蛋糕上，旋转盛开着粉色草莓乳酪玫瑰，再点缀半个多汁的新鲜草莓，粉白相间，视觉与味蕾的双重享受。",
    category: "蛋糕",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDyy459laLXshebI6iiacFUTtjZplhlaDXOCQDcuFp8syCtzuIwrsZcOcs_TIZaMvr-ifYlfdZU8dsVE7B3-Syq0V7i-hzOSaBgCS9SYng_rBk0o0-3h1uY1JO5nJylSpKTVs0wjF8iNI3TI33JjxjPnzRrgJX28FjaSzXShqkFBjw3RNC76Y1Md1WPbrC7kkPABud8DwdNizYUXHOmSfFN8zYxeS7jDyudKOlBqhhoNgHwbW3PcjUdBxk1Re_zPCCuJY9212tkPVEY",
    liked: true,
    likesCount: "890",
    rating: "4.9",
    calories: "190kcal/个",
    ingredients: [
      { name: "低筋面粉", amount: "100g" },
      { name: "细砂糖", amount: "50g" },
      { name: "无盐黄油 (融化)", amount: "40g" },
      { name: "淡奶油", amount: "60g" },
      { name: "鸡蛋", amount: "2个" },
      { name: "草莓果酱", amount: "30g" }
    ],
    steps: [
      {
        stepNumber: 1,
        title: "搅拌面糊",
        content: "鸡蛋打散，加入融化的黄油和淡奶油搅拌均匀。面粉过筛加入，用刮刀轻拌均匀，最后灌入纸杯至8分满。",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCh7UoICJtzSWvwYiBA5GpG3dtN4tWNG-xmZrlawK3doe3SD-2K96KMo0pkfxHHkPtTp6-uea8DHcZF5We6xKrB01h8elWoReLKnHShjVoHWLKJYPITQofIuB_90eQ43jxSVBsPi7sqvz63ijP-eGCsANeTThGgc0paRGB71KIHxULJBXKRDOT0_kotIxda2ahzFzXEujF_DtuMEItrx_5KktqBnm4Ug6nA_mq_GNICDu2u_AJM8YF8znTgj8gvkr6Rbzk2TJWxk_zF"
      }
    ]
  },
  {
    id: "r3",
    title: "天然酵母乡村欧包",
    difficulty: "专家级",
    time: "18小时",
    intro: "经历长时间低温发酵，成就焦香酥脆的外壳与湿润柔韧的组织。",
    description: "采用自养鲁邦种，不含人工改良剂。利用缓慢的长时间低温发酵让面筋自然舒展、生成绝妙的甜香和微酸，麦香古朴，组织湿润且富含迷人蜂窝气孔。",
    category: "面包",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5_2pdb8ugQ4LFe_NQFWk6Xb_d-zQTRMV1PPhsPiLskyPsnYgK_lRjQqJ7hEM0I8sACwabIX_4d9t2_4mnmXJauhjUgR4DBa81JX-HSiZfhGhXZ9HCdui-NGLW_OGqqHmL3BJHOtwq9TDCz20BGgJcVh30z4lFVEqajPpx1oqFsMNV5EgCHlPGeb-JZZYFvlm1UV6L2yxfsnBi3O1WHdKlqJtpNFMCtLS_ehbbI__q-6dvDztj6L_-KnqPOIn81Jv_g2yVukhRiIkG",
    liked: false,
    likesCount: "520",
    rating: "4.7",
    calories: "150kcal/100g",
    ingredients: [
      { name: "高筋面包粉", amount: "300g" },
      { name: "天然酵母种 (鲁邦种)", amount: "60g" },
      { name: "海盐", amount: "6g" },
      { name: "冰水", amount: "210g" }
    ],
    steps: [
      {
        stepNumber: 1,
        title: "水解与揉面",
        content: "将面包粉与水搅拌混合无干粉状态，静置水解45分钟。加入鲁邦种，揉合均匀后再加入海盐，用折叠拉伸法揉出薄透且柔韧的面膜。",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDExFAF_cEq1rxJni0sl3WS7TZpc0OsB5YtjAMevEzmsJKd12rpNmFsG3mYkXnjdaT13SdIHdZfRJllvKFzBn7bSbcLMg0oFb_6SgILcJR5keBe1XE3ySB4QemSilGh151xte6YiWXvdWEoM12aHI-p8E8QV4dpL36ot4xdel2waxbXuG7pc1O5sM7Bxt1YGTuE4Kf5nu8uH6hgxD0bmKjkUSJU0T4FueoBvdl-CHiAn5rmUIZ2H-_p-VuePFXlV6YypNJKT41vlYrP"
      }
    ]
  },
  {
    id: "r4",
    title: "静冈抹茶曲奇",
    difficulty: "简单",
    time: "45分钟",
    intro: "“像置身于静冈茶园般的清新治愈，每一口都是温柔的微苦与回甘。”",
    description: "选用醇厚的日本静冈宇治抹茶粉揉合天然优质乳脂黄油。入口酥沙细腻，淡淡清苦被奶香微妙化解，茶香如缕慢慢包围，回味清甜绵长，令人欲罢不能。",
    category: "饼干",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYmWSbfdprrxl7g6vS6VD1L5FjUHeIcXICNSGUmZn-KScVAJEmv32iH5Sqbhl85G3GeM-7tvPDSRv0fd0p7HL5HoPJWsH56_IGl3SaOl02ImnN3GLwOKOLOSFb6xBnyh1mkNGscQx24s-3rricKMcWfg-izORax633rW5bAAXObU-Tj5b4a_PQC0omeKMuooy7iloE8dpo-xNzHfSzskRdp4gk_jfqZqj1AsQbN79DxmeNDS026M23-_ws4O1D70eT00PrxFxMjwhb",
    liked: true,
    likesCount: "2.4k",
    rating: "4.9",
    calories: "180kcal/枚",
    ingredients: [
      { name: "无盐黄油 (室温软化)", amount: "80g" },
      { name: "糖粉", amount: "45g" },
      { name: "低筋面粉", amount: "115g" },
      { name: "静冈抹茶粉", amount: "10g" },
      { name: "淡奶油", amount: "15g" }
    ],
    steps: [
      {
        stepNumber: 1,
        title: "软化与搅打",
        content: "黄油切小块室温软化至手指能轻易戳出洞的状态。加入糖粉，先用刮刀拌匀防止飞溅，再用电动打蛋器中速打发至颜色变浅、体积略微膨大。",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCh7UoICJtzSWvwYiBA5GpG3dtN4tWNG-xmZrlawK3doe3SD-2K96KMo0pkfxHHkPtTp6-uea8DHcZF5We6xKrB01h8elWoReLKnHShjVoHWLKJYPITQofIuB_90eQ43jxSVBsPi7sqvz63ijP-eGCsANeTThGgc0paRGB71KIHxULJBXKRDOT0_kotIxda2ahzFzXEujF_DtuMEItrx_5KktqBnm4Ug6nA_mq_GNICDu2u_AJM8YF8znTgj8gvkr6Rbzk2TJWxk_zF"
      },
      {
        stepNumber: 2,
        title: "粉类过筛",
        content: "低筋面粉与抹茶粉混合后，分两次过筛加入黄油糊中。用切拌的手法混合至无干粉状态，切记不要过度搅拌以免面团起筋。",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhrYCiLHtS5IR1kbWPEJRUO4EQR3mYX8rD0661Ns0IHjzYnDrnaWRw9entG1OYEL6_D-Par9BsAoZxVsyjFifosegRxWFzMZiqj6x-3A59DWAm5swdoZUqNaVBV0hDK-t5eaFoxrfmPKwpu7fpJP7E6RsM4iZ7txXUoSGhARw4qERT4NiBGhqh8mldOMGuK1tkicTfBKjxXcwjHRkKhb6R88BnAewI7Lhk43eGimWNCILG_OfILEJXXofsfqAnx_nGKXZ5sqlvzdfv"
      },
      {
        stepNumber: 3,
        title: "定型与烘烤",
        content: "面团分成15g左右的小球，搓圆压扁。放入预热好的烤箱，上火160度，下火150度，烘烤15-18分钟。注意观察颜色，不要烤过头导致抹茶变黄。",
        image: ""
      }
    ]
  },
  {
    id: "r5",
    title: "法式春日马卡龙",
    difficulty: "困难",
    time: "2小时",
    intro: "高级法式少女下午茶，表皮光滑无暇，蕾丝裙边完美精致。",
    description: "被称为‘少女的酥胸’的极致点心。对马法温湿度有着苛刻要求，出炉带有美丽的褶皱裙边，外脆内湿柔，一口咬下春意融融。",
    category: "饼干",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfl74L6Ethgr30Lbk-GcyES4gbHdkzPNZ5Mb0LJK5h5L-EZkFZ7btPfdmxPji3ZDXsPDeBzN09oo8J_jnyyL-0mGG7gn7zKQ5_C3BWdbeS-xIMXrfsh5C6zaeCuAkPp6PuNw0vnS9F2LgulY5FTx60fu67xwxB8tvmwEm7kqd4HQJ5d-jF_HxinVWyqycG1JcAthqrLDsGD5-WBuFggCOC-DKId944VwWSYRc0w8fl4ygzmhna0ROBy8wC7sB7MSiRfttvtsIp32Pk",
    liked: false,
    likesCount: "1.1k",
    rating: "4.9",
    calories: "85kcal/个",
    ingredients: [
      { name: "杏仁粉", amount: "50g" },
      { name: "糖粉", amount: "50g" },
      { name: "蛋白", amount: "40g" },
      { name: "细砂糖", amount: "40g" },
      { name: "食用色素", amount: "微量" }
    ],
    steps: [
      {
        stepNumber: 1,
        title: "混合研磨过滤",
        content: "杏仁粉与糖粉混合，用料理机深度打磨2分钟，再用超细网筛过筛两遍成蓬松细腻杏仁粉末。",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhrYCiLHtS5IR1kbWPEJRUO4EQR3mYX8rD0661Ns0IHjzYnDrnaWRw9entG1OYEL6_D-Par9BsAoZxVsyjFifosegRxWFzMZiqj6x-3A59DWAm5swdoZUqNaVBV0hDK-t5eaFoxrfmPKwpu7fpJP7E6RsM4iZ7txXUoSGhARw4qERT4NiBGhqh8mldOMGuK1tkicTfBKjxXcwjHRkKhb6R88BnAewI7Lhk43eGimWNCILG_OfILEJXXofsfqAnx_nGKXZ5sqlvzdfv"
      }
    ]
  },
  {
    id: "r6",
    title: "黄油可颂",
    difficulty: "进阶",
    time: "4小时",
    intro: "层次分明，香气四溢的顶级法式起酥，金黄油亮，咬下渣落如雨。",
    description: "多层开酥工艺带来的香脆。内里湿润蜂窝眼显著，乳脂在冷热酥度转换中融化。麦香与顶尖发酵黄油的强烈配合。",
    category: "面包",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-jDmHG6mz7takKVdnQaqIPrB-j41SIwl9cYo0K-Rj_YiVZbJ9RtKlkqA9zsdtizQyhYoBL-EH6YLOqiMkE_eFEDnxyjtvwwZeb94cf__pyyucMI-Cf-4TsZInmqRfuXHS0Ct9bxEgF1gbw7XIKbN8_3-G_nsXmkRFiK8Q8Ev55pLqmKhhcY726rBf6dzZqFNelyAe4yVRfXXOleNPPiqKtKWpDYquqGkENSYOHvDns0Ez7ah0r2hSe81xQVsMyHEJanSQ1l6jSBCO",
    liked: false,
    likesCount: "856",
    rating: "4.8",
    calories: "320kcal/个",
    ingredients: [
      { name: "高筋面粉", amount: "200g" },
      { name: "片状裹入黄油", amount: "100g" },
      { name: "酵母", amount: "4g" },
      { name: "牛奶", amount: "120g" }
    ],
    steps: []
  },
  {
    id: "r7",
    title: "蓝莓自由开放派",
    difficulty: "新苗",
    time: "50分钟",
    intro: "无需高深技巧，美貌与美味并存的手工果酱挞，纯天然果糖多重浸润。",
    description: "最原汁原味的自然派点心。薄脆焦褐感边缘裹挟着成百上千爆浆蓝莓。淋入少许青拧果汁，酸甜可口，烤盘流动的果色极其治愈。",
    category: "蛋糕",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtLByf968UJE-ylPz7pCkVhAiVcuL52Q_jD2oi4C0droiu20dzInS2ATdMd_aqLZR-1xcfjCbbY-PKDOoC1j3s_rWasqQRJ8XOHroSJFNSUhfqkIC1I-imIQE0JVVdMR-5qdX1UB-P9lEz2sCOEzVJhD1w7K-GVBsJlCBqdQHvOvtEuL9FdKuLnLMS-Lof3Rw8bd03CRrGQd91c_g6JiaTTRaXHujxB182nUSeNY0-7ZLxq6zC26soedD_Ei25gnihJvUGVS1CuiXu",
    liked: true,
    likesCount: "430",
    rating: "4.8",
    calories: "210kcal/块",
    ingredients: [
      { name: "低筋面粉", amount: "120g" },
      { name: "黄油 (冰冷切丁)", amount: "60g" },
      { name: "新鲜蓝莓", amount: "220g" },
      { name: "细砂糖", amount: "20g" }
    ],
    steps: []
  }
];

export const initialPosts: Post[] = [
  {
    id: "p1",
    userAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuATTepv6jrJ-EmNW0smJ303xKhpQwNWLMtogsNx2y25mJjKYRQcRT5VPpl5ixJDShVtNnROedP6cWqrmECtZD25VrtIphLq7T8GwFrhbahXITvIb1jXB_S-yOqxlM_e9mhn_64KJ_m4urmq6tGyquzXpEbE9gPTu91CS5I3NOnFLF3tt7IfWSPujrzK6XqBMP8ywuDBbyRxvVBfSK49rV42GIH7JBbDyR52yJOGp-r8rvodQHs5HpjJIMrFcPZjxVAH3y_BIgNerhzn",
    username: "苏苏的烤箱",
    timeAgo: "2小时前",
    content: "今天尝试了草莓流心塔，果然草莓和奶油是绝配！周末的午后，厨房里满是甜甜的味道，这就是我的疗愈时刻。🍓✨",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAGPjWEicKcjXB9K6yx82YGJdmpaMPD8FF5agbC9CIEpTq_UO5GCIKGEZRwFFe71mhpfZLqwD5mTFki8CenBMburji_aGV7JezEosWK_JxWIS6e41TXqmx8XQ-DJd7n-Nx1fjdE7ZYSg1BzeNuPjMZn5iQQ1aWZMoRFQguM6vERQqd3ybriNkZEXmO3ISlkqFLgjcx8kc5sMwvN-Q60UMjRpI_VN8YwbLWsmyuFLCj0O2TymcnIB7a7-usSBA9iib3krJj5NeKVJ9po",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuANLo7IH93vo5r9GIiF5PCRXM9bzXomL5Qb7Av5tPM4gRG9fhw96a9XHYkPekjXdh8TwXSPuT938HlKnXoSLilF68WBe8axqxukCkGcdzC0nYyn9uPsqw-IIQM7eDybvtF1piT95Az9m5KIcXHTN4n_nhGT5zMlsfpll4-IUzSvu_vNvrWnnSpwAgd0UGp7bbyZtle-M7byBH-8TF1iEYahnrlKp53t9KwRbWkA9Amj2Qox9ELr401E_01L9DbTIX4B4nXjd4oH1ms8",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD1YzUW-8VKonysBScWm70OBhqaIhKmWEiAP-cs0YzdYTno_jJdl_mkanjUFuyfpxkkWa_pgPlCIgGJtYn2IWj_8sVvqosgLV_5It5gzzjOBxogjyN0WmrZbtyHF87CkoRZts9dKViubxXUeKKK7aj_ynbemGGicvmuKz0_VOuG0nXhiBH2RACQweUv-bVkSJwYf5PnYy1-OCWv2eiEuVLosLqMrZmZOFmmm5UKJr8Dwd8Lj35MEYqjF008Km7mr04wnr1Y_u6kF2a9"
    ],
    tags: ["BakingLife", "草莓控", "下午茶"],
    likes: 1204,
    commentsCount: 48,
    likedByByMe: true
  },
  {
    id: "p2",
    userAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBpJJwC90j8pt5q8zVGZJ9RzosFS-4CK_Pnvo6HjVguPfuZXVjfsr2MYny3GB6sQpDL9JzQdvc99yQ5daotNyxSOjRo_FOOMSCfaXWPTAkSRO8uwnPRyuq2kITL6nUrs3-uJTgI-wvX_lufyZi5iKWP4bI7N2rNuu4jrQ94Y6TJU199RikvKvJhNOu_RNMvpTK-GGDX9ZCmqOxjiQ9oJLzNvmX8Ar3MkRL6fjx8gx2HESPD2Td0gNeFLkHZOzmQslu6bUfOdRMPQtSP",
    username: "小王爱烘焙",
    timeAgo: "5小时前",
    content: "第一次做出这么漂亮的编织网格！樱桃派的味道出乎意料的好。原汁原味的烘培，治愈了我整整一周的焦虑情绪。🍒 #烘焙挑战 #樱桃派",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCT_Cn8d62tuzvhStG8bYWnHeiofYAvFeDAeK48h0LOQFiGd6Bxj4ZDBikl0a3JaMW7dyEAhznxUG9dya2LGTr5vQIlp7HLDcPDgcQnbPhpb3EsPXXOX74n0Hh27pPB9Vtn7fmePTw_t6k52R33dOX4HPyP3YxNDX3Jom4osBp8ClC3H-z1Q6WKmDF4I7ctxiDkpR7HK-BBH93qYZDP1SG92PfYqam3n9oMuGAKOCTWL251ksLEFB-IF1uV6-GJKLjMwCFYMQNQczSd"
    ],
    tags: ["烘焙挑战", "樱桃派", "手作之美"],
    likes: 856,
    commentsCount: 12,
    likedByByMe: false
  },
  {
    id: "p3",
    userAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBE7O-U5qXMkGmuPrulWtBAPx_uBhUJDqBxXXRIlMeL7broKYP8Yy3PzhBP2WnMNmNveCju-EX9TVaFhXQSh5XWmM0V5XKTtNN_BsWluQyXF6vBSVLaZnpsw7KdmggOdpf2EPJ3RgTwlVpyL7ME_BOWtEb9TW-d0o-MhxJ3PsBSu-r7CgWoOxj42LXNJAiPMaieMw7FfA5CwtlI3PDdy3uwOjOBc945vsCkVFVgWlJ1m8-clZVDz2NNVNzM3FiUhz7T-W8KagM5Jg8F",
    username: "小艾的甜点屋",
    timeAgo: "2天前",
    content: "周末的第一炉酸种面包🥖。今天早上五点就起床了，就是为了等待这炉面包出炉的香气。这次尝试了延长低温冷藏发酵时间，气孔看起来比上次更饱满完美了。撕开的一刻麦香在静谧空气里回旋，真是满足极了！",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD5_2pdb8ugQ4LFe_NQFWk6Xb_d-zQTRMV1PPhsPiLskyPsnYgK_lRjQqJ7hEM0I8sACwabIX_4d9t2_4mnmXJauhjUgR4DBa81JX-HSiZfhGhXZ9HCdui-NGLW_OGqqHmL3BJHOtwq9TDCz20BGgJcVh30z4lFVEqajPpx1oqFsMNV5EgCHlPGeb-JZZYFvlm1UV6L2yxfsnBi3O1WHdKlqJtpNFMCtLS_ehbbI__q-6dvDztj6L_-KnqPOIn81Jv_g2yVukhRiIkG",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCL2pPWBlX_cqb2zJShv2vxxYXrWN4j9wuVy9yRQ11smEk8xzH6um2qOEjywjRumoOTz6gQwQvhsr05ojBWB_wY4ubhQRfAkl3PgPspA3o1ts6fXbji2KlPKLezvCmU-w6a3XMruNv61rIdud-Vvt7UtghLIsIP3MnfOHJ9E1uW96TE6gd98iiwcT58bn4ZsVHFVOwrt7RLetWBjc21ChP6Sv-UVgouPWrhoiqJ1Z7-h6zmX1kgd4fO4LXEaTg3ZUz4_GCpTVtXHPSV"
    ],
    tags: ["硬欧包", "天然酵母", "静怡生活"],
    likes: 520,
    commentsCount: 88,
    likedByByMe: false
  }
];

export const initialAchievements: Achievement[] = [
  {
    id: "a1",
    name: "初试啼声",
    description: "在烘焙日记发布首个食谱，获得大家喜爱。",
    iconName: "cake",
    currentProgress: 1,
    totalProgress: 1,
    unlocked: true,
    iconBgColor: "bg-surface-container"
  },
  {
    id: "a2",
    name: "饼干达人",
    description: "尝试并成功完成10种美味饼干食谱。",
    iconName: "cookie",
    currentProgress: 10,
    totalProgress: 10,
    unlocked: true,
    iconBgColor: "bg-primary-fixed"
  },
  {
    id: "a3",
    name: "清新自然",
    description: "坚持100%使用无添加的高品质、天然新鲜食材。",
    iconName: "eco",
    currentProgress: 1,
    totalProgress: 1,
    unlocked: true,
    iconBgColor: "bg-[#E8F5E9]"
  },
  {
    id: "a4",
    name: "时间管理",
    description: "精准完成控制酵母温度和低温发酵过夜的过程。",
    iconName: "timer",
    currentProgress: 1,
    totalProgress: 1,
    unlocked: true,
    iconBgColor: "bg-tertiary-fixed"
  },
  {
    id: "a5",
    name: "奶油霜专家",
    description: "掌握5种不同风味的奶油装饰奶油霜装流心拉花。",
    iconName: "layers",
    currentProgress: 3,
    totalProgress: 5,
    unlocked: false,
    iconBgColor: "bg-[#FFF0F2]",
    xpReward: "+500 XP",
    category: "装饰"
  },
  {
    id: "a6",
    name: "面团雕刻家",
    description: "掌握法式面包起酥、网格编制和刀割割线工艺。",
    iconName: "sculpture",
    currentProgress: 1,
    totalProgress: 3,
    unlocked: false,
    iconBgColor: "bg-[#FFF9C4]",
    xpReward: "+800 XP",
    category: "开酥"
  }
];

export const initialFlourTips = [
  {
    id: "f1",
    name: "高筋面粉",
    badge: "高筋",
    title: "坚韧与弹性的化身",
    description: "高筋面粉颜色较深，手抓不易成团。它的蛋白质含量高（12.5%+），能产生极强的面筋，提供卓越的网状拉伸力，完美支撑面团膨胀，适合制作需要嚼劲和高韧性支撑的美味面食。",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRW87ivKNBT1T9halN9BpK3nzRlMsz8gwEKI2F6w8A7RiY-BaDSG9xziXGFGv28VFPqcrrMX_7ewHRLdKKqwSy8lJyNDC3eLdYPKDKZ4-dBKPW9qS2caswDiTbSUKxtOHi9G4CGIUmkMYfFRgix7XdyepbylfvcGpXaeR3CwCvQrQS7QC1hGMH7-LuUsELgupqH9m_XHnblm5Odb_qWRcgBiGWdiA5O-2xJtwaAegOvhjuGYbxP6PFwCfsMwOsnL8SGUkjIcBEj8A4",
    tags: ["吐司", "法棍", "贝果", "披萨底"],
    color: "bg-strawberry-jam"
  },
  {
    id: "f2",
    name: "中筋面粉",
    badge: "中筋",
    title: "万能的厨艺基石",
    description: "这是市面上最常见的全能型通用粉，蛋白含量处于中间位置（9.5-11.5%）。它巧妙地融合了松软度与一定程度的弹韧咬劲。不论在烘焙入门期，还是各种家常中式面点制作中，都是不可或缺的全能之王。",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZE1IIPf7UzBYI6sN3jr_y-coHusZEdvMLSfPtFCbUZ0O3HUV1-qPcyX7V_TY3s_sUnbIKvgLMHcI2jCt7oIkEUkvpre0_-JPJDvb5rYzPh9T9cIYJ1YBU_bFky_Xmf1f2sDflOWxYu4FuqqdjVFJCnnO8Kt3noe1Wv15vZlHoXDu5ovBQe4SbRBe2zLG2GbFJDyoViVG6ZkFGogY7h1JwJjrV5SKxrldM2hDmHw4MUOJdktR9_6MxWOrqokuhVgTKQIU4KRb_7pvb",
    tags: ["包子馒头", "饺子皮", "饼干", "麦芬蛋糕"],
    color: "bg-honey-glaze"
  },
  {
    id: "f3",
    name: "低筋面粉",
    badge: "低筋",
    title: "如云朵般的细腻",
    description: "粉末呈瓷白色，捧在手里按压极易贴紧成团。它的谷物蛋白质含量较低（7.0-9.0%），起筋几乎微乎其微。正因为极弱的面筋韧性，可以让水分和油脂完美分散，出炉的糕点呈现轻盈柔软、酥香易融的口感。",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAe9fmIRqbHR_hIzKQuZJm0I6n9gJJ0B5EeKRPUiEz2vchynV4jmg3RO829r0zXduYxQYmWK7ONXptlhOUUjXpM6LNwWK7Z5NBCVwliPlgwtM5hGnvUfCU6cJl2ybJU0ZVTZpRStRKhA3zp_j11T4-KLM3gAJ65_l-TmQQFCfGr3i0nQ_CJ2qYw-kawtyud73KZLnuIRpyuDdalerl6-I6XY6licVkmyN4TZW-XhY-TGAKrGDIkCEFO03appFd1nTWVlUhKixBjH--P",
    tags: ["戚风蛋糕", "大曲奇", "松泡芙", "酥皮点心"],
    color: "bg-[#A5D6A7]"
  }
];
