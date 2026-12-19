/* ТАУАРЛАР ОСЫ ФАЙЛДА. name — атауы, cat — бөлім, sub — түрі, hit: 1 — басты беттегі хит (6 дана). GIFTS — сыйлық бокстар. */
const SHOP = {
 "name": "TRANYOO",
 "delivery": [
  "Бүкіл Қазақстан бойынша 5 000 ₸-ден — тегін жеткізу"
 ],
 "phones": [
  "+7 747 507 03 04"
 ],
 "whatsapp": "77475070304",
 "instagram": ""
};
const CATEGORIES = [
 {
  "id": "audio",
  "name": "Құлаққаптар",
  "icon": "buds",
  "subs": [
   "AirPods көшірмелері",
   "TWS",
   "Мойынға",
   "Спорт",
   "Ұйқыға",
   "Толық өлшемді",
   "Ойын",
   "Сымды"
  ],
  "img": "images/p/76.jpg",
  "note": "«Көшірме» деп жазылған құлаққаптар — Apple өнімі емес, сапалы реплика."
 },
 {
  "id": "iphone",
  "name": "iPhone-ға арналған",
  "icon": "case",
  "subs": [
   "AirPods 4",
   "AirPods 3",
   "AirPods Pro 1",
   "AirPods Pro 2",
   "Сымды",
   "Қап",
   "Адаптер",
   "Пауэрбанк",
   "Кабель"
  ],
  "img": "images/n/tw6.jpg",
  "note": "«Көшірме» деп жазылған құлаққаптар — Apple өнімі емес, сапалы реплика."
 },
 {
  "id": "cases",
  "name": "Қаптар",
  "icon": "case",
  "subs": [
   "iPhone",
   "Samsung",
   "AirPods қабы"
  ],
  "img": "images/n/ring.jpg"
 },
 {
  "id": "watch",
  "name": "Смарт-сағаттар",
  "icon": "watch",
  "subs": [],
  "img": "images/n/watch.jpg"
 },
 {
  "id": "chargers",
  "name": "Адаптерлер",
  "icon": "charger",
  "subs": [
   "iPhone",
   "Samsung",
   "Әмбебап"
  ],
  "img": "images/n/chg.jpg"
 },
 {
  "id": "power",
  "name": "Пауэрбанктер",
  "icon": "power",
  "subs": [
   "Пауэрбанк",
   "Сымсыз зарядтағыш"
  ],
  "img": "images/p/12.jpg"
 },
 {
  "id": "car",
  "name": "Көлікке",
  "icon": "car",
  "subs": [
   "Ұстағыш",
   "Зарядтағыш"
  ],
  "img": "images/p/178.jpg"
 },
 {
  "id": "cables",
  "name": "USB кабельдер",
  "icon": "cable",
  "subs": [],
  "img": "images/p/146.jpg"
 },
 {
  "id": "speakers",
  "name": "Колонкалар",
  "icon": "speaker",
  "subs": [],
  "img": "images/n/spk4.jpg"
 },
 {
  "id": "holders",
  "name": "Ұстағыштар",
  "icon": "holder",
  "subs": [
   "Үстелге",
   "Велосипед / мото"
  ],
  "img": "images/p/188.jpg"
 },
 {
  "id": "hubs",
  "name": "Хаб, HDMI, жад",
  "icon": "hub",
  "subs": [
   "Хаб",
   "HDMI",
   "Жад",
   "Адаптер",
   "AUX кабель"
  ],
  "img": "images/p/204.jpg"
 },
 {
  "id": "tech",
  "name": "Техника",
  "icon": "tech",
  "subs": [
   "Фен",
   "Үтік",
   "Ұстара"
  ],
  "img": "images/n/dryfold.jpg"
 }
];
const PRODUCTS = [
 {
  "cat": "cases",
  "sub": "iPhone",
  "name": "Мөлдір MagSafe қап",
  "img": "images/n/clear.jpg",
  "v": [
   {
    "m": "iPhone 17 Pro Max",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 17 Pro",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 17",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro Max",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 16",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro Max",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 15",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 14 Pro Max",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 14 Pro",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 13 / 14",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 13 Pro",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 12 / 12 Pro",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 11",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "cases",
  "sub": "iPhone",
  "name": "Карбон MagSafe қап",
  "img": "images/n/carbon.jpg",
  "v": [
   {
    "m": "iPhone 17 Pro Max",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 17 Pro",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 17",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro Max",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 16",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro Max",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 15",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 14 Pro Max",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 14 Pro",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 13 / 14",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 13 Pro",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 12 / 12 Pro",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 11",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "cases",
  "sub": "iPhone",
  "name": "Тоқыма (woven) қап",
  "img": "images/n/woven.jpg",
  "v": [
   {
    "m": "iPhone 17 Pro Max",
    "t": "",
    "img": "images/n/woven.jpg",
    "col": []
   },
   {
    "m": "iPhone 17 Pro",
    "t": "",
    "img": "images/n/woven.jpg",
    "col": []
   },
   {
    "m": "iPhone 17",
    "t": "",
    "img": "images/n/woven.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro Max",
    "t": "",
    "img": "images/n/woven.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro",
    "t": "",
    "img": "images/n/woven.jpg",
    "col": []
   },
   {
    "m": "iPhone 16",
    "t": "",
    "img": "images/n/woven.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro Max",
    "t": "",
    "img": "images/n/woven.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro",
    "t": "",
    "img": "images/n/woven.jpg",
    "col": []
   },
   {
    "m": "iPhone 15",
    "t": "",
    "img": "images/n/woven.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "cases",
  "sub": "iPhone",
  "name": "Тұғыры бар MagSafe қап",
  "img": "images/n/ring.jpg",
  "v": [
   {
    "m": "iPhone 17 Pro Max",
    "t": "",
    "img": "images/n/ring.jpg",
    "col": []
   },
   {
    "m": "iPhone 17 Pro",
    "t": "",
    "img": "images/n/ring.jpg",
    "col": []
   },
   {
    "m": "iPhone 17",
    "t": "",
    "img": "images/n/ring.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro Max",
    "t": "",
    "img": "images/n/ring.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro",
    "t": "",
    "img": "images/n/ring.jpg",
    "col": []
   },
   {
    "m": "iPhone 16",
    "t": "",
    "img": "images/n/ring.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro Max",
    "t": "",
    "img": "images/n/ring.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro",
    "t": "",
    "img": "images/n/ring.jpg",
    "col": []
   },
   {
    "m": "iPhone 15",
    "t": "",
    "img": "images/n/ring.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "cases",
  "sub": "iPhone",
  "name": "Жылтыр (glitter) қап",
  "img": "images/n/glitter.jpg",
  "v": [
   {
    "m": "iPhone 17 Pro Max",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 17 Pro",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 17",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro Max",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 16",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro Max",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 15",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 14 Pro Max",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 14 Pro",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 13 / 14",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 13 Pro",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 12 / 12 Pro",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 11",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "cases",
  "sub": "iPhone",
  "name": "Гүлді қап",
  "img": "images/n/floral.jpg",
  "v": [
   {
    "m": "iPhone 17 Pro Max",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 17 Pro",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 17",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro Max",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 16",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro Max",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 15",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 14 Pro Max",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 14 Pro",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 13 / 14",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "cases",
  "sub": "Samsung",
  "name": "Samsung карбон қап",
  "img": "images/n/samsung.jpg",
  "v": [
   {
    "m": "Galaxy S25 Ultra",
    "t": "",
    "img": "images/n/samsung.jpg",
    "col": []
   },
   {
    "m": "Galaxy S23 Ultra",
    "t": "",
    "img": "images/n/samsung.jpg",
    "col": []
   },
   {
    "m": "Galaxy S22 Ultra",
    "t": "",
    "img": "images/n/samsung.jpg",
    "col": []
   },
   {
    "m": "Galaxy A56",
    "t": "",
    "img": "images/n/samsung.jpg",
    "col": []
   },
   {
    "m": "Galaxy A36",
    "t": "",
    "img": "images/n/samsung.jpg",
    "col": []
   },
   {
    "m": "Galaxy A16",
    "t": "",
    "img": "images/n/samsung.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "cases",
  "sub": "Samsung",
  "name": "Футбол дизайнды қап",
  "img": "images/n/football.jpg",
  "v": [
   {
    "m": "Galaxy S25 Ultra",
    "t": "",
    "img": "images/n/football.jpg",
    "col": []
   },
   {
    "m": "Galaxy S23 Ultra",
    "t": "",
    "img": "images/n/football.jpg",
    "col": []
   },
   {
    "m": "Galaxy S22 Ultra",
    "t": "",
    "img": "images/n/football.jpg",
    "col": []
   },
   {
    "m": "Galaxy A56",
    "t": "",
    "img": "images/n/football.jpg",
    "col": []
   },
   {
    "m": "Galaxy A36",
    "t": "",
    "img": "images/n/football.jpg",
    "col": []
   },
   {
    "m": "Galaxy A16",
    "t": "",
    "img": "images/n/football.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro Max",
    "t": "",
    "img": "images/n/football.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro",
    "t": "",
    "img": "images/n/football.jpg",
    "col": []
   },
   {
    "m": "iPhone 16",
    "t": "",
    "img": "images/n/football.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro Max",
    "t": "",
    "img": "images/n/football.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro",
    "t": "",
    "img": "images/n/football.jpg",
    "col": []
   },
   {
    "m": "iPhone 15",
    "t": "",
    "img": "images/n/football.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "cases",
  "sub": "AirPods қабы",
  "name": "AirPods қабы «Шошқа»",
  "img": "images/n/podpig.jpg",
  "v": [
   {
    "m": "AirPods 3",
    "t": "",
    "img": "images/n/podpig.jpg",
    "col": []
   },
   {
    "m": "AirPods 4",
    "t": "",
    "img": "images/n/podpig.jpg",
    "col": []
   },
   {
    "m": "AirPods Pro",
    "t": "",
    "img": "images/n/podpig.jpg",
    "col": []
   },
   {
    "m": "AirPods Pro 2",
    "t": "",
    "img": "images/n/podpig.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "cases",
  "sub": "AirPods қабы",
  "name": "AirPods қабы «Қоян»",
  "img": "images/n/podbunny.jpg",
  "v": [
   {
    "m": "AirPods 3",
    "t": "",
    "img": "images/n/podbunny.jpg",
    "col": []
   },
   {
    "m": "AirPods 4",
    "t": "",
    "img": "images/n/podbunny.jpg",
    "col": []
   },
   {
    "m": "AirPods Pro",
    "t": "",
    "img": "images/n/podbunny.jpg",
    "col": []
   },
   {
    "m": "AirPods Pro 2",
    "t": "",
    "img": "images/n/podbunny.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "tech",
  "sub": "Ұстара",
  "name": "Электр ұстара (FLYCO)",
  "img": "images/n/shaver.jpg",
  "v": [
   {
    "m": "FS922",
    "t": "",
    "img": "images/n/shaver.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "tech",
  "sub": "Үтік",
  "name": "Бу үтігі (SUPOR)",
  "img": "images/n/iron.jpg",
  "v": [
   {
    "m": "SUPOR",
    "t": "",
    "img": "images/n/iron.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "tech",
  "sub": "Үтік",
  "name": "Қол бу үтігі",
  "img": "images/n/steamer.jpg",
  "v": [
   {
    "m": "Қол бу үтігі",
    "t": "",
    "img": "images/n/steamer.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "tech",
  "sub": "Фен",
  "name": "Жиналмалы фен (POREE)",
  "img": "images/n/dryfold.jpg",
  "v": [
   {
    "m": "POREE",
    "t": "",
    "img": "images/n/dryfold.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "tech",
  "sub": "Фен",
  "name": "Кәсіби фен (CONFU)",
  "img": "images/n/dryer.jpg",
  "v": [
   {
    "m": "CONFU",
    "t": "",
    "img": "images/n/dryer.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "Мойынға",
  "name": "Мойынға ілетін спорттық құлаққап",
  "img": "images/p/73.jpg",
  "v": [
   {
    "m": "T-M28",
    "t": "",
    "img": "images/p/73.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "Мойынға",
  "name": "Мойынға ілетін құлаққап, ұзақ жұмыс істейді",
  "img": "images/p/74.jpg",
  "v": [
   {
    "m": "T-M31",
    "t": "",
    "img": "images/p/74.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "TWS",
  "name": "TWS құлаққап, қосымша арқылы бапталады",
  "img": "images/p/75.jpg",
  "v": [
   {
    "m": "T-M01",
    "t": "",
    "img": "images/p/75.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "TWS",
  "name": "ANC шу басатын TWS құлаққап",
  "img": "images/p/76.jpg",
  "v": [
   {
    "m": "T-M2",
    "t": "",
    "img": "images/p/76.jpg",
    "col": []
   },
   {
    "m": "T-M3",
    "t": "",
    "img": "images/p/77.jpg",
    "col": []
   },
   {
    "m": "T-M6",
    "t": "",
    "img": "images/p/79.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "Спорт",
  "name": "Ашық типті (OWS) спорттық құлаққап",
  "img": "images/p/78.jpg",
  "v": [
   {
    "m": "T-M5",
    "t": "",
    "img": "images/p/78.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "Ұйқыға",
  "name": "Ұйқыға арналған мини құлаққап",
  "img": "images/p/80.jpg",
  "v": [
   {
    "m": "T-M29",
    "t": "",
    "img": "images/p/80.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "TWS",
  "name": "TWS сымсыз құлаққап",
  "img": "images/p/81.jpg",
  "v": [
   {
    "m": "T-M30",
    "t": "",
    "img": "images/p/81.jpg",
    "col": []
   },
   {
    "m": "T-M26",
    "t": "",
    "img": "images/p/83.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "T-M27",
    "t": "",
    "img": "images/p/84.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "TWS",
  "name": "Жұқа TWS құлаққап",
  "img": "images/p/82.jpg",
  "v": [
   {
    "m": "T-M25",
    "t": "",
    "img": "images/p/82.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "Толық өлшемді",
  "name": "Bluetooth құлаққап, толық өлшемді",
  "img": "images/p/85.jpg",
  "v": [
   {
    "m": "T-H6",
    "t": "",
    "img": "images/p/85.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "Толық өлшемді",
  "name": "ANC Bluetooth құлаққап, толық өлшемді",
  "img": "images/p/86c.jpg",
  "v": [
   {
    "m": "T-H7",
    "t": "",
    "img": "images/p/86c.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "Сымды",
  "name": "Сымды құлаққап, 3.5 мм",
  "img": "images/p/88.jpg",
  "v": [
   {
    "m": "T-R1",
    "t": "",
    "img": "images/p/88.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "T-R11",
    "t": "",
    "img": "images/p/92.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "R18",
    "t": "",
    "img": "images/p/99.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "R19",
    "t": "",
    "img": "images/p/101.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "Сымды",
  "name": "Стерео құлаққап, 3.5 мм",
  "img": "images/p/89.jpg",
  "v": [
   {
    "m": "T-R4",
    "t": "",
    "img": "images/p/89.jpg",
    "col": [
     "ақ",
     "қара"
    ]
   },
   {
    "m": "T-R8",
    "t": "",
    "img": "images/p/90.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "Сымды",
  "name": "Hi-Fi сымды құлаққап, 3.5 мм",
  "img": "images/p/91.jpg",
  "v": [
   {
    "m": "T-R9",
    "t": "",
    "img": "images/p/91.jpg",
    "col": [
     "ақ",
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "Сымды",
  "name": "Сымды құлаққап, Type-C",
  "img": "images/p/100.jpg",
  "v": [
   {
    "m": "R18C",
    "t": "",
    "img": "images/p/100.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "R19C",
    "t": "",
    "img": "images/p/102.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "Сымды",
  "name": "Сымды құлаққап Type-C, барлық телефонға",
  "img": "images/p/103.jpg",
  "v": [
   {
    "m": "T-K4",
    "t": "",
    "img": "images/p/103.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "Сымды",
  "name": "Сымды құлаққап, Lightning",
  "img": "images/p/104.jpg",
  "v": [
   {
    "m": "T-K5",
    "t": "",
    "img": "images/p/104.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "Ойын",
  "name": "Ойын құлаққабы, RGB жарығы бар",
  "img": "images/p/105.jpg",
  "v": [
   {
    "m": "T-H4",
    "t": "",
    "img": "images/p/105.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "T-H5",
    "t": "",
    "img": "images/p/106.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "AirPods көшірмелері",
  "name": "AirPods 4 ANC көшірмесі",
  "img": "images/n/tw5.jpg",
  "feat": "Ашық тип, шу басу (ANC), Type-C қап",
  "v": [
   {
    "m": "Стандарт",
    "t": "",
    "p": "6 900 ₸",
    "img": "images/n/tw5.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "Жоғары сапа",
    "t": "",
    "p": "12 000 ₸",
    "img": "images/n/tw5.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "AirPods көшірмелері",
  "name": "AirPods 3 көшірмесі",
  "img": "images/n/tw2.jpg",
  "feat": "Ашық тип, MagSafe сымсыз қап",
  "v": [
   {
    "m": "Стандарт",
    "t": "",
    "p": "9 800 ₸",
    "img": "images/n/tw2.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "Original B",
    "t": "",
    "p": "15 800 ₸",
    "img": "images/n/tw2.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "AirPods көшірмелері",
  "name": "AirPods Pro 1 көшірмесі",
  "img": "images/n/tw3.jpg",
  "feat": "Силикон құлақшалы, ANC, MagSafe қап",
  "v": [
   {
    "m": "ANC",
    "t": "",
    "p": "12 000 ₸",
    "img": "images/n/tw3.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "AirPods көшірмелері",
  "name": "AirPods Pro 2 көшірмесі",
  "img": "images/n/tw4.jpg",
  "feat": "Силикон құлақшалы, шу басу (ANC)",
  "v": [
   {
    "m": "ANC",
    "t": "",
    "p": "8 900 ₸",
    "img": "images/n/tw4.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "Стандарт",
    "t": "",
    "p": "9 800 ₸",
    "img": "images/n/tw4.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "ANC Premium",
    "t": "",
    "p": "9 900 ₸",
    "img": "images/n/tw4.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "Original B",
    "t": "",
    "p": "11 500 ₸",
    "img": "images/n/tw6.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "power",
  "sub": "Сымсыз зарядтағыш",
  "name": "Apple Watch сымсыз зарядтағышы, Lightning + Type-C",
  "img": "images/p/26.jpg",
  "v": [
   {
    "m": "T-WF1",
    "t": "5W",
    "img": "images/p/26.jpg",
    "col": [
     "ақ",
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "power",
  "sub": "Сымсыз зарядтағыш",
  "name": "Apple Watch сымсыз зарядтағышы, Type-C",
  "img": "images/p/27.jpg",
  "v": [
   {
    "m": "T-WF2",
    "t": "5W",
    "img": "images/p/27.jpg",
    "col": [
     "ақ",
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "power",
  "sub": "Сымсыз зарядтағыш",
  "name": "3-in-1 сымсыз зарядтағыш: iPhone, сағат, AirPods",
  "img": "images/p/28.jpg",
  "v": [
   {
    "m": "T-WF3",
    "t": "15W",
    "img": "images/p/28.jpg",
    "col": [
     "ақ",
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "chargers",
  "sub": "iPhone",
  "name": "Жылдам адаптер, Type-C",
  "img": "images/p/29.jpg",
  "v": [
   {
    "m": "T-AP2",
    "t": "20W",
    "img": "images/p/29.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "T-EU7",
    "t": "20W",
    "img": "images/p/37.jpg",
    "col": [
     "сұр"
    ]
   }
  ]
 },
 {
  "cat": "chargers",
  "sub": "iPhone",
  "name": "Адаптер + кабель Type-C – Lightning",
  "img": "images/p/30.jpg",
  "v": [
   {
    "m": "T-AP2L",
    "t": "20W",
    "img": "images/p/30.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "chargers",
  "sub": "Samsung",
  "name": "Адаптер + кабель Type-C – Type-C",
  "img": "images/p/31.jpg",
  "v": [
   {
    "m": "T-SA2C",
    "t": "25W",
    "img": "images/p/31.jpg",
    "col": [
     "ақ",
     "қара"
    ]
   },
   {
    "m": "T-SA7C",
    "t": "45W",
    "img": "images/p/32.jpg",
    "col": [
     "ақ",
     "қара"
    ]
   },
   {
    "m": "T-EU6C",
    "t": "25W",
    "img": "images/p/36.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "T-EU7C",
    "t": "20W",
    "img": "images/p/38.jpg",
    "col": [
     "сұр"
    ]
   },
   {
    "m": "T-EU13C",
    "t": "30W",
    "img": "images/p/40.jpg",
    "col": [
     "сұр"
    ]
   }
  ]
 },
 {
  "cat": "chargers",
  "sub": "Әмбебап",
  "name": "Жылдам адаптер",
  "img": "images/p/33.jpg",
  "v": [
   {
    "m": "EU4",
    "t": "22.5W",
    "img": "images/p/33.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "chargers",
  "sub": "iPhone",
  "name": "Адаптер + кабель USB – Lightning",
  "img": "images/p/34.jpg",
  "v": [
   {
    "m": "EU4",
    "t": "22.5W",
    "img": "images/p/34.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "chargers",
  "sub": "Samsung",
  "name": "Адаптер + кабель USB – Type-C",
  "img": "images/p/35.jpg",
  "v": [
   {
    "m": "T-EU6",
    "t": "25W",
    "img": "images/p/35.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "chargers",
  "sub": "Samsung",
  "name": "Жылдам адаптер, USB-A + Type-C",
  "img": "images/p/39.jpg",
  "v": [
   {
    "m": "T-EU13",
    "t": "30W",
    "img": "images/p/39.jpg",
    "col": [
     "сұр"
    ]
   }
  ]
 },
 {
  "cat": "chargers",
  "sub": "Әмбебап",
  "name": "Қуатты адаптер, ноутбукке де",
  "img": "images/p/41.jpg",
  "v": [
   {
    "m": "T-EU8",
    "t": "240W",
    "img": "images/p/41.jpg",
    "col": [
     "сұр"
    ]
   }
  ]
 },
 {
  "cat": "chargers",
  "sub": "Әмбебап",
  "name": "Қуатты адаптер + кабель Type-C – Type-C",
  "img": "images/p/42.jpg",
  "v": [
   {
    "m": "T-EU8C",
    "t": "240W",
    "img": "images/p/42.jpg",
    "col": [
     "сұр"
    ]
   }
  ]
 },
 {
  "cat": "chargers",
  "sub": "Әмбебап",
  "name": "Адаптер, 1 USB",
  "img": "images/p/43.jpg",
  "v": [
   {
    "m": "T-C01",
    "t": "",
    "img": "images/p/43.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "T-C03",
    "t": "",
    "img": "images/p/47.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "chargers",
  "sub": "Әмбебап",
  "name": "Адаптер 1 USB + кабель",
  "img": "images/p/44.jpg",
  "v": [
   {
    "m": "T-C01",
    "t": "",
    "img": "images/p/44.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "T-C03",
    "t": "",
    "img": "images/p/48.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "chargers",
  "sub": "Әмбебап",
  "name": "Адаптер, 2 USB",
  "img": "images/p/45.jpg",
  "v": [
   {
    "m": "T-C02",
    "t": "",
    "img": "images/p/45.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "chargers",
  "sub": "Әмбебап",
  "name": "Адаптер 2 USB + кабель",
  "img": "images/p/46.jpg",
  "v": [
   {
    "m": "T-C02",
    "t": "",
    "img": "images/p/46.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "power",
  "sub": "Пауэрбанк",
  "name": "Пауэрбанк, 2 кабелі бар (Type-C, Lightning)",
  "img": "images/p/5.jpg",
  "v": [
   {
    "m": "T-L1",
    "t": "10 000 mAh · 22.5W",
    "img": "images/p/5.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "power",
  "sub": "Пауэрбанк",
  "name": "PD пауэрбанк, кабельдері кіріктірілген",
  "img": "images/p/6.jpg",
  "v": [
   {
    "m": "T-K14",
    "t": "10 000 mAh · 22.5W",
    "img": "images/p/6.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "T-K15",
    "t": "20 000 mAh · 22.5W",
    "img": "images/p/7.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "power",
  "sub": "Пауэрбанк",
  "name": "Пауэрбанк, кабельдері кіріктірілген",
  "img": "images/p/8.jpg",
  "v": [
   {
    "m": "T-K16",
    "t": "10 000 mAh · 22.5W",
    "img": "images/p/8.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "T-K17",
    "t": "20 000 mAh · 22.5W",
    "img": "images/p/9.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "T-K18",
    "t": "30 000 mAh · 22.5W",
    "img": "images/p/10.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "power",
  "sub": "Пауэрбанк",
  "name": "Пауэрбанк 3-in-1: кабель + зарядтағыш",
  "img": "images/p/11.jpg",
  "v": [
   {
    "m": "T-K20",
    "t": "15 000 mAh · 22.5W",
    "img": "images/p/11.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "power",
  "sub": "Пауэрбанк",
  "name": "Магнитті сымсыз пауэрбанк",
  "img": "images/p/12.jpg",
  "v": [
   {
    "m": "T-F25",
    "t": "10 000 mAh · 20W",
    "img": "images/p/12.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "power",
  "sub": "Пауэрбанк",
  "name": "Магнитті сымсыз пауэрбанк, кабелі бар",
  "img": "images/p/13.jpg",
  "v": [
   {
    "m": "T-F26",
    "t": "10 000 mAh · 22.5W",
    "img": "images/p/13.jpg",
    "col": [
     "қара",
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "power",
  "sub": "Пауэрбанк",
  "name": "4-in-1 пауэрбанк, iPhone-ға",
  "img": "images/p/14.jpg",
  "v": [
   {
    "m": "T-F27",
    "t": "10 000 mAh · 30W",
    "img": "images/p/14.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "power",
  "sub": "Пауэрбанк",
  "name": "Мини пауэрбанк, тұғыры бар",
  "img": "images/p/15.jpg",
  "v": [
   {
    "m": "T-F29",
    "t": "10 000 mAh · 30W",
    "img": "images/p/15.jpg",
    "col": [
     "қара",
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "power",
  "sub": "Пауэрбанк",
  "name": "Пауэрбанк, сандық дисплей",
  "img": "images/p/16.jpg",
  "v": [
   {
    "m": "T-F17",
    "t": "70 000 mAh · 22.5W",
    "img": "images/p/16.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "T-D08",
    "t": "10 000 mAh",
    "img": "images/p/23.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "T-D09",
    "t": "20 000 mAh",
    "img": "images/p/24.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "power",
  "sub": "Пауэрбанк",
  "name": "Пауэрбанк, түрлі түсті жарығы бар",
  "img": "images/p/17.jpg",
  "v": [
   {
    "m": "T-L5",
    "t": "50 000 mAh · 22.5W",
    "img": "images/p/17.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "power",
  "sub": "Пауэрбанк",
  "name": "Үлкен пауэрбанк, 65W кабелімен",
  "img": "images/p/18.jpg",
  "v": [
   {
    "m": "T-L7",
    "t": "70 000 mAh · 65W",
    "img": "images/p/18.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "power",
  "sub": "Пауэрбанк",
  "name": "Үлкен пауэрбанк, ноутбукке",
  "img": "images/p/19.jpg",
  "v": [
   {
    "m": "T-L10",
    "t": "100 000 mAh · 100W",
    "img": "images/p/19.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "power",
  "sub": "Пауэрбанк",
  "name": "Үлкен пауэрбанк, 4 USB",
  "img": "images/p/20.jpg",
  "v": [
   {
    "m": "T-F28",
    "t": "100 000 mAh · 22.5W",
    "img": "images/p/20.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "power",
  "sub": "Пауэрбанк",
  "name": "Пауэрбанк, 4 кабелі бар",
  "img": "images/p/21.jpg",
  "v": [
   {
    "m": "T-D10",
    "t": "10 000 mAh",
    "img": "images/p/21.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "T-D11",
    "t": "20 000 mAh",
    "img": "images/p/22.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "car",
  "sub": "Зарядтағыш",
  "name": "Көлік зарядтағышы, 2 USB",
  "img": "images/p/170.jpg",
  "v": [
   {
    "m": "T-C20",
    "t": "12W",
    "img": "images/p/170.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "car",
  "sub": "Зарядтағыш",
  "name": "Жылдам көлік зарядтағышы",
  "img": "images/p/171.jpg",
  "v": [
   {
    "m": "T-C21",
    "t": "18W",
    "img": "images/p/171.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "car",
  "sub": "Зарядтағыш",
  "name": "Көлік зарядтағышы, USB + Type-C",
  "img": "images/p/172.jpg",
  "v": [
   {
    "m": "T-C22",
    "t": "48W",
    "img": "images/p/172.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "C9",
    "t": "20W",
    "img": "images/p/177.jpg",
    "col": [
     "сұр"
    ]
   }
  ]
 },
 {
  "cat": "car",
  "sub": "Зарядтағыш",
  "name": "Көлік зарядтағышы, созылмалы кабельдері бар",
  "img": "images/p/173.jpg",
  "v": [
   {
    "m": "T-C23",
    "t": "30W",
    "img": "images/p/173.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "car",
  "sub": "Зарядтағыш",
  "name": "Көлік зарядтағышы, 2 Type-C",
  "img": "images/p/174.jpg",
  "v": [
   {
    "m": "T-C24",
    "t": "60W",
    "img": "images/p/174.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "car",
  "sub": "Зарядтағыш",
  "name": "Көлік зарядтағышы, USB + 2 Type-C",
  "img": "images/p/175.jpg",
  "v": [
   {
    "m": "T-C25",
    "t": "78W",
    "img": "images/p/175.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "car",
  "sub": "Зарядтағыш",
  "name": "Металл көлік зарядтағышы, Type-C",
  "img": "images/p/176.jpg",
  "v": [
   {
    "m": "C26",
    "t": "30W",
    "img": "images/p/176.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "car",
  "sub": "Ұстағыш",
  "name": "Магнитті ұстағыш, панельге",
  "img": "images/p/178.jpg",
  "v": [
   {
    "m": "Z7",
    "t": "",
    "img": "images/p/178.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "car",
  "sub": "Ұстағыш",
  "name": "Магнитті ұстағыш, тұғырлы",
  "img": "images/p/179.jpg",
  "v": [
   {
    "m": "Z8",
    "t": "",
    "img": "images/p/179.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "car",
  "sub": "Ұстағыш",
  "name": "Көлік ұстағышы, желдеткішке",
  "img": "images/p/180.jpg",
  "v": [
   {
    "m": "T-Z12",
    "t": "",
    "img": "images/p/180.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "car",
  "sub": "Ұстағыш",
  "name": "Көлік ұстағышы",
  "img": "images/p/182.jpg",
  "v": [
   {
    "m": "T-Z15",
    "t": "",
    "img": "images/p/182.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "car",
  "sub": "Ұстағыш",
  "name": "Көлік ұстағышы, сорғышпен",
  "img": "images/p/183.jpg",
  "v": [
   {
    "m": "T-Z16",
    "t": "",
    "img": "images/p/183.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "car",
  "sub": "Ұстағыш",
  "name": "Магнитті ұстағыш, иілгіш",
  "img": "images/p/184.jpg",
  "v": [
   {
    "m": "T-Z20",
    "t": "",
    "img": "images/p/184.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "car",
  "sub": "Ұстағыш",
  "name": "Мини магнитті ұстағыш",
  "img": "images/p/187.jpg",
  "v": [
   {
    "m": "T-Z23",
    "t": "",
    "img": "images/p/187.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "car",
  "sub": "Ұстағыш",
  "name": "Көлікке телефон нөмірі тақтасы",
  "img": "images/p/189.jpg",
  "v": [
   {
    "m": "T-ZM2",
    "t": "",
    "img": "images/p/189.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "cables",
  "sub": "Көп ұшты",
  "name": "4-in-1 кабель, 2 Type-C шығысы",
  "img": "images/p/108.jpg",
  "v": [
   {
    "m": "T-XS11",
    "t": "100W · 1.2 м",
    "img": "images/p/108.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "cables",
  "sub": "Type-C – Type-C",
  "name": "Металл өрілген кабель, 90°",
  "img": "images/p/116.jpg",
  "v": [
   {
    "m": "CC-3",
    "t": "65W · 1.2 м",
    "img": "images/p/116.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "cables",
  "sub": "Type-C – Type-C",
  "name": "Өрілген кабель, авто өшеді",
  "img": "images/p/120.jpg",
  "v": [
   {
    "m": "CC-5",
    "t": "240W · 1.2 м",
    "img": "images/p/120.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "cables",
  "sub": "Type-C – Type-C",
  "name": "Өрілген кабель, ватт дисплейі бар",
  "img": "images/p/123.jpg",
  "v": [
   {
    "m": "CC-6",
    "t": "100W · 1.2 м",
    "img": "images/p/123.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "cables",
  "sub": "USB – Type-C",
  "name": "Металл өрілген кабель",
  "img": "images/p/132.jpg",
  "v": [
   {
    "m": "T-S4",
    "t": "",
    "img": "images/p/132.jpg",
    "col": [
     "сұр",
     "қара"
    ]
   },
   {
    "m": "T-S15",
    "t": "1 м",
    "img": "images/p/136.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "T-S16V",
    "t": "2 м",
    "img": "images/p/137.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "T-S16C",
    "t": "120W · 2 м",
    "img": "images/p/138.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "cables",
  "sub": "USB – Type-C",
  "name": "6A жуан кабель",
  "img": "images/p/141.jpg",
  "v": [
   {
    "m": "T-S19V",
    "t": "1 м",
    "img": "images/p/141.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "cables",
  "sub": "Type-C – Type-C",
  "name": "PD кабель",
  "img": "images/p/146.jpg",
  "v": [
   {
    "m": "X11",
    "t": "20W · 1.2 м",
    "img": "images/p/146.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "T-P2",
    "t": "65W · 1 м",
    "img": "images/p/156.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "T-P18",
    "t": "65W · 0.25 м",
    "img": "images/p/160.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "cables",
  "sub": "Type-C – Lightning",
  "name": "PD кабель",
  "img": "images/p/147.jpg",
  "v": [
   {
    "m": "X11",
    "t": "20W · 1.2 м",
    "img": "images/p/147.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "T-P1",
    "t": "1 м",
    "img": "images/p/155.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "P3",
    "t": "20W · 1 м",
    "img": "images/p/157.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "T-P18",
    "t": "0.25 м",
    "img": "images/p/159.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "cables",
  "sub": "USB – Lightning",
  "name": "Жылдам кабель",
  "img": "images/p/148.jpg",
  "v": [
   {
    "m": "X11",
    "t": "20W · 1.2 м",
    "img": "images/p/148.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "T-X20V",
    "t": "100W · 1.5 м",
    "img": "images/p/150.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "cables",
  "sub": "Көп ұшты",
  "name": "3-in-1 металл өрілген кабель",
  "img": "images/p/167.jpg",
  "v": [
   {
    "m": "T-XS6",
    "t": "1.2 м",
    "img": "images/p/167.jpg",
    "col": [
     "сұр"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "AUX кабель",
  "name": "AUX кабель 3.5 мм",
  "img": "images/p/50.jpg",
  "v": [
   {
    "m": "T-E2",
    "t": "",
    "img": "images/p/50.jpg",
    "col": [
     "ақ",
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "AUX кабель",
  "name": "AUX кабель 3.5 – 3.5 мм",
  "img": "images/p/51.jpg",
  "v": [
   {
    "m": "T-E3",
    "t": "1 м",
    "img": "images/p/51.jpg",
    "col": [
     "қара",
     "ақ"
    ]
   },
   {
    "m": "T-E4",
    "t": "1.5 м",
    "img": "images/p/52.jpg",
    "col": [
     "қара",
     "ақ"
    ]
   },
   {
    "m": "T-E5",
    "t": "2 м",
    "img": "images/p/53.jpg",
    "col": [
     "қара",
     "ақ"
    ]
   },
   {
    "m": "T-E10",
    "t": "",
    "img": "images/p/58.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "T-E11",
    "t": "",
    "img": "images/p/59.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "T-E12",
    "t": "1 м",
    "img": "images/p/60.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "T-E13",
    "t": "",
    "img": "images/p/61.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Адаптер",
  "name": "Type-C – 3.5 мм адаптер",
  "img": "images/p/54.jpg",
  "v": [
   {
    "m": "T-E6",
    "t": "",
    "img": "images/p/54.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "T-E20",
    "t": "",
    "img": "images/p/68.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Адаптер",
  "name": "Lightning – 3.5 мм адаптер",
  "img": "images/p/55.jpg",
  "v": [
   {
    "m": "T-E7",
    "t": "",
    "img": "images/p/55.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Адаптер",
  "name": "Өрілген Type-C – 3.5 мм адаптер",
  "img": "images/p/56.jpg",
  "v": [
   {
    "m": "T-E8",
    "t": "",
    "img": "images/p/56.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Адаптер",
  "name": "Өрілген Lightning – 3.5 мм адаптер",
  "img": "images/p/57.jpg",
  "v": [
   {
    "m": "T-E9",
    "t": "",
    "img": "images/p/57.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "AUX кабель",
  "name": "AUX кабель Type-C – 3.5 мм",
  "img": "images/p/62.jpg",
  "v": [
   {
    "m": "T-E14",
    "t": "",
    "img": "images/p/62.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "T-E18",
    "t": "",
    "img": "images/p/66.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "AUX кабель",
  "name": "AUX кабель Lightning – 3.5 мм",
  "img": "images/p/63.jpg",
  "v": [
   {
    "m": "T-E15",
    "t": "",
    "img": "images/p/63.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "T-E19",
    "t": "",
    "img": "images/p/67.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Адаптер",
  "name": "Lightning – USB 3.0 адаптер (OTG)",
  "img": "images/p/64.jpg",
  "v": [
   {
    "m": "T-E16",
    "t": "",
    "img": "images/p/64.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Адаптер",
  "name": "Type-C – USB 3.0 адаптер (OTG)",
  "img": "images/p/65.jpg",
  "v": [
   {
    "m": "T-E17",
    "t": "",
    "img": "images/p/65.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Адаптер",
  "name": "USB – 3.5 мм адаптер",
  "img": "images/p/69c.jpg",
  "v": [
   {
    "m": "T-E21",
    "t": "",
    "img": "images/p/69c.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Адаптер",
  "name": "Micro – Type-C мини адаптер",
  "img": "images/p/70c.jpg",
  "v": [
   {
    "m": "T-E22",
    "t": "",
    "img": "images/p/70c.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Адаптер",
  "name": "USB – Type-C адаптер",
  "img": "images/p/71c.jpg",
  "v": [
   {
    "m": "T-E23",
    "t": "",
    "img": "images/p/71c.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "speakers",
  "sub": "",
  "name": "Үстел колонкасы",
  "img": "images/n/spk1.jpg",
  "v": [
   {
    "m": "B3",
    "t": "",
    "img": "images/n/spk1.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "speakers",
  "sub": "",
  "name": "Теледидарға колонка (саундбар)",
  "img": "images/n/spk2.jpg",
  "v": [
   {
    "m": "B11",
    "t": "20W",
    "img": "images/n/spk2.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "speakers",
  "sub": "",
  "name": "Шағын далалық колонка",
  "img": "images/n/spk3.jpg",
  "v": [
   {
    "m": "T-B16",
    "t": "5W",
    "img": "images/n/spk3.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "speakers",
  "sub": "",
  "name": "Екі арналы далалық колонка",
  "img": "images/n/spk4.jpg",
  "v": [
   {
    "m": "B17",
    "t": "30W",
    "img": "images/n/spk4.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "holders",
  "sub": "Велосипед / мото",
  "name": "Велосипед ұстағышы",
  "img": "images/p/181.jpg",
  "v": [
   {
    "m": "T-Z14",
    "t": "",
    "img": "images/p/181.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "T-Z21",
    "t": "",
    "img": "images/p/185.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "holders",
  "sub": "Велосипед / мото",
  "name": "Мотоцикл ұстағышы",
  "img": "images/p/186.jpg",
  "v": [
   {
    "m": "T-Z22",
    "t": "",
    "img": "images/p/186.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "holders",
  "sub": "Үстелге",
  "name": "Жиналмалы үстел ұстағышы",
  "img": "images/p/188.jpg",
  "v": [
   {
    "m": "T-ZM1",
    "t": "",
    "img": "images/p/188.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "T-ZM3",
    "t": "",
    "img": "images/p/190.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "T-ZM4",
    "t": "",
    "img": "images/p/191.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "HDMI",
  "name": "HDMI – HDMI кабель",
  "img": "images/p/193.jpg",
  "v": [
   {
    "m": "G1",
    "t": "1 м",
    "img": "images/p/193.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "G2",
    "t": "2 м",
    "img": "images/p/194.jpg",
    "col": [
     "қара"
    ]
   },
   {
    "m": "G3",
    "t": "3 м",
    "img": "images/p/195.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "HDMI",
  "name": "Type-C – DisplayPort кабель",
  "img": "images/p/196.jpg",
  "v": [
   {
    "m": "T-GT2",
    "t": "2 м",
    "img": "images/p/196.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "HDMI",
  "name": "Type-C – HDMI кабель",
  "img": "images/p/197.jpg",
  "v": [
   {
    "m": "T-GT3",
    "t": "2 м",
    "img": "images/p/197.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Хаб",
  "name": "4-in-1 хаб, Type-C",
  "img": "images/p/198.jpg",
  "v": [
   {
    "m": "HB1",
    "t": "0.2 м",
    "img": "images/p/198.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Хаб",
  "name": "4-in-1 хаб, USB",
  "img": "images/p/199.jpg",
  "v": [
   {
    "m": "HB2",
    "t": "1.2 м",
    "img": "images/p/199.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Хаб",
  "name": "4-in-1 хаб + LAN, Type-C",
  "img": "images/p/200.jpg",
  "v": [
   {
    "m": "HB3",
    "t": "0.2 м",
    "img": "images/p/200.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Хаб",
  "name": "4-in-1 хаб + LAN, USB",
  "img": "images/p/201.jpg",
  "v": [
   {
    "m": "HB4",
    "t": "1.2 м",
    "img": "images/p/201.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Хаб",
  "name": "3-in-1 хаб: HDMI + USB + PD",
  "img": "images/p/202.jpg",
  "v": [
   {
    "m": "HB5",
    "t": "100W",
    "img": "images/p/202.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Хаб",
  "name": "6-in-1 хаб",
  "img": "images/p/203.jpg",
  "v": [
   {
    "m": "HB6",
    "t": "100W",
    "img": "images/p/203.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Хаб",
  "name": "7-in-1 хаб",
  "img": "images/p/204.jpg",
  "v": [
   {
    "m": "HB7",
    "t": "100W",
    "img": "images/p/204.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Хаб",
  "name": "4-in-1 металл хаб, Type-C",
  "img": "images/p/205.jpg",
  "v": [
   {
    "m": "HB8",
    "t": "",
    "img": "images/p/205.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Хаб",
  "name": "4-in-1 металл хаб, USB",
  "img": "images/p/206.jpg",
  "v": [
   {
    "m": "HB9",
    "t": "",
    "img": "images/p/206.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Хаб",
  "name": "Type-C – Ethernet адаптер",
  "img": "images/p/207.jpg",
  "v": [
   {
    "m": "HB10",
    "t": "",
    "img": "images/p/207.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Хаб",
  "name": "4-in-1 хаб, екі ұшты",
  "img": "images/p/208.jpg",
  "v": [
   {
    "m": "HB11",
    "t": "",
    "img": "images/p/208.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Жад",
  "name": "Кард-ридер USB 2.0, SD + TF",
  "img": "images/p/209.jpg",
  "v": [
   {
    "m": "EP1",
    "t": "",
    "img": "images/p/209.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Жад",
  "name": "Кард-ридер USB 3.0, SD + TF",
  "img": "images/p/210.jpg",
  "v": [
   {
    "m": "EP-2",
    "t": "",
    "img": "images/p/210.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Жад",
  "name": "2.5\" диск қорабы",
  "img": "images/p/211.jpg",
  "v": [
   {
    "m": "EP-3",
    "t": "",
    "img": "images/p/211.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Жад",
  "name": "USB флешка",
  "img": "images/p/213.jpg",
  "v": [
   {
    "m": "T-U1",
    "t": "",
    "img": "images/p/213.jpg",
    "col": [
     "сұр"
    ]
   },
   {
    "m": "U6",
    "t": "",
    "img": "images/p/215.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Жад",
  "name": "USB 3.0 флешка",
  "img": "images/p/214.jpg",
  "v": [
   {
    "m": "Q1",
    "t": "",
    "img": "images/p/214.jpg",
    "col": [
     "сұр"
    ]
   }
  ]
 },
 {
  "cat": "hubs",
  "sub": "Жад",
  "name": "Жад картасы microSD",
  "img": "images/p/216.jpg",
  "v": [
   {
    "m": "TF-CARD",
    "t": "4–128 ГБ",
    "img": "images/p/216.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "watch",
  "sub": "",
  "name": "Mefit Plus смарт-сағат",
  "img": "images/n/watch.jpg",
  "v": [
   {
    "m": "ME16 · 2.21″ дисплей",
    "t": "",
    "img": "images/n/watch.jpg",
    "col": []
   },
   {
    "m": "ME13",
    "t": "",
    "img": "images/n/watch.jpg",
    "col": []
   },
   {
    "m": "ME10",
    "t": "",
    "img": "images/n/watch.jpg",
    "col": []
   },
   {
    "m": "ME08",
    "t": "",
    "img": "images/n/watch.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "watch",
  "sub": "",
  "name": "Mefit Plus Ultra смарт-сағат",
  "img": "images/n/ultra.jpg",
  "v": [
   {
    "m": "ME09",
    "t": "",
    "img": "images/n/ultra.jpg",
    "col": []
   },
   {
    "m": "ME03",
    "t": "",
    "img": "images/n/ultra.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "AirPods 4",
  "name": "AirPods 4 ANC көшірмесі — Стандарт",
  "img": "images/n/tw5.jpg",
  "feat": "Ашық тип, шу басу (ANC), Type-C қап",
  "v": [
   {
    "m": "Стандарт",
    "t": "",
    "p": "6 900 ₸",
    "img": "images/n/tw5.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "AirPods 4",
  "name": "AirPods 4 ANC көшірмесі — Жоғары сапа",
  "img": "images/n/tw5.jpg",
  "feat": "Ашық тип, шу басу (ANC), Type-C қап",
  "v": [
   {
    "m": "Жоғары сапа",
    "t": "",
    "p": "12 000 ₸",
    "img": "images/n/tw5.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "hit": 1,
  "cat": "iphone",
  "sub": "AirPods 3",
  "name": "AirPods 3 көшірмесі — Стандарт",
  "img": "images/n/tw2.jpg",
  "feat": "Ашық тип, MagSafe сымсыз қап",
  "v": [
   {
    "m": "Стандарт",
    "t": "",
    "p": "9 800 ₸",
    "img": "images/n/tw2.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "AirPods 3",
  "name": "AirPods 3 көшірмесі — Original B",
  "img": "images/n/tw2.jpg",
  "feat": "Ашық тип, MagSafe сымсыз қап",
  "v": [
   {
    "m": "Original B",
    "t": "",
    "p": "15 800 ₸",
    "img": "images/n/tw2.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "AirPods Pro 1",
  "name": "AirPods Pro 1 көшірмесі",
  "img": "images/n/tw3.jpg",
  "feat": "Силикон құлақшалы, ANC, MagSafe қап",
  "v": [
   {
    "m": "ANC",
    "t": "",
    "p": "12 000 ₸",
    "img": "images/n/tw3.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "hit": 1,
  "cat": "iphone",
  "sub": "AirPods Pro 2",
  "name": "AirPods Pro 2 көшірмесі — ANC",
  "img": "images/n/tw4.jpg",
  "feat": "Силикон құлақшалы, шу басу (ANC)",
  "v": [
   {
    "m": "ANC",
    "t": "",
    "p": "8 900 ₸",
    "img": "images/n/tw4.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "AirPods Pro 2",
  "name": "AirPods Pro 2 көшірмесі — Стандарт",
  "img": "images/n/tw4.jpg",
  "feat": "Силикон құлақшалы, шу басу (ANC)",
  "v": [
   {
    "m": "Стандарт",
    "t": "",
    "p": "9 800 ₸",
    "img": "images/n/tw4.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "AirPods Pro 2",
  "name": "AirPods Pro 2 көшірмесі — ANC Premium",
  "img": "images/n/tw4.jpg",
  "feat": "Силикон құлақшалы, шу басу (ANC)",
  "v": [
   {
    "m": "ANC Premium",
    "t": "",
    "p": "9 900 ₸",
    "img": "images/n/tw4.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "AirPods Pro 2",
  "name": "AirPods Pro 2 көшірмесі — Original B",
  "img": "images/n/tw6.jpg",
  "feat": "Силикон құлақшалы, шу басу (ANC)",
  "v": [
   {
    "m": "Original B",
    "t": "",
    "p": "11 500 ₸",
    "img": "images/n/tw6.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "Сымды",
  "name": "EarPods көшірмесі — Lightning",
  "img": "images/n/ep.jpg",
  "feat": "Сымды құлаққап, микрофоны бар",
  "v": [
   {
    "m": "Lightning",
    "t": "",
    "p": "2 000 ₸",
    "img": "images/n/ep.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "Сымды",
  "name": "EarPods көшірмесі — USB-C",
  "img": "images/n/ep.jpg",
  "feat": "Сымды құлаққап, микрофоны бар",
  "v": [
   {
    "m": "USB-C",
    "t": "",
    "p": "2 000 ₸",
    "img": "images/n/ep.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "Сымды",
  "name": "Сымды құлаққап, Lightning",
  "img": "images/p/104.jpg",
  "v": [
   {
    "m": "T-K5",
    "t": "",
    "img": "images/p/104.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "Сымды",
  "name": "Сымды құлаққап Type-C, барлық телефонға",
  "img": "images/p/103.jpg",
  "v": [
   {
    "m": "T-K4",
    "t": "",
    "img": "images/p/103.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "Қап",
  "name": "Мөлдір MagSafe қап",
  "img": "images/n/clear.jpg",
  "v": [
   {
    "m": "iPhone 17 Pro Max",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 17 Pro",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 17",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro Max",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 16",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro Max",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 15",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 14 Pro Max",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 14 Pro",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 13 / 14",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 13 Pro",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 12 / 12 Pro",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   },
   {
    "m": "iPhone 11",
    "t": "",
    "img": "images/n/clear.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "Қап",
  "name": "Карбон MagSafe қап",
  "img": "images/n/carbon.jpg",
  "v": [
   {
    "m": "iPhone 17 Pro Max",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 17 Pro",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 17",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro Max",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 16",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro Max",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 15",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 14 Pro Max",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 14 Pro",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 13 / 14",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 13 Pro",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 12 / 12 Pro",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   },
   {
    "m": "iPhone 11",
    "t": "",
    "img": "images/n/carbon.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "Қап",
  "name": "Тұғыры бар MagSafe қап",
  "img": "images/n/ring.jpg",
  "v": [
   {
    "m": "iPhone 17 Pro Max",
    "t": "",
    "img": "images/n/ring.jpg",
    "col": []
   },
   {
    "m": "iPhone 17 Pro",
    "t": "",
    "img": "images/n/ring.jpg",
    "col": []
   },
   {
    "m": "iPhone 17",
    "t": "",
    "img": "images/n/ring.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro Max",
    "t": "",
    "img": "images/n/ring.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro",
    "t": "",
    "img": "images/n/ring.jpg",
    "col": []
   },
   {
    "m": "iPhone 16",
    "t": "",
    "img": "images/n/ring.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro Max",
    "t": "",
    "img": "images/n/ring.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro",
    "t": "",
    "img": "images/n/ring.jpg",
    "col": []
   },
   {
    "m": "iPhone 15",
    "t": "",
    "img": "images/n/ring.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "Қап",
  "name": "Жылтыр (glitter) қап",
  "img": "images/n/glitter.jpg",
  "v": [
   {
    "m": "iPhone 17 Pro Max",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 17 Pro",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 17",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro Max",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 16",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro Max",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 15",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 14 Pro Max",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 14 Pro",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 13 / 14",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 13 Pro",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 12 / 12 Pro",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   },
   {
    "m": "iPhone 11",
    "t": "",
    "img": "images/n/glitter.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "Қап",
  "name": "Тоқыма (woven) қап",
  "img": "images/n/woven.jpg",
  "v": [
   {
    "m": "iPhone 17 Pro Max",
    "t": "",
    "img": "images/n/woven.jpg",
    "col": []
   },
   {
    "m": "iPhone 17 Pro",
    "t": "",
    "img": "images/n/woven.jpg",
    "col": []
   },
   {
    "m": "iPhone 17",
    "t": "",
    "img": "images/n/woven.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro Max",
    "t": "",
    "img": "images/n/woven.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro",
    "t": "",
    "img": "images/n/woven.jpg",
    "col": []
   },
   {
    "m": "iPhone 16",
    "t": "",
    "img": "images/n/woven.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro Max",
    "t": "",
    "img": "images/n/woven.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro",
    "t": "",
    "img": "images/n/woven.jpg",
    "col": []
   },
   {
    "m": "iPhone 15",
    "t": "",
    "img": "images/n/woven.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "Қап",
  "name": "Гүлді қап",
  "img": "images/n/floral.jpg",
  "v": [
   {
    "m": "iPhone 17 Pro Max",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 17 Pro",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 17",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro Max",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 16 Pro",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 16",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro Max",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 15 Pro",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 15",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 14 Pro Max",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 14 Pro",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   },
   {
    "m": "iPhone 13 / 14",
    "t": "",
    "img": "images/n/floral.jpg",
    "col": []
   }
  ]
 },
 {
  "hit": 1,
  "cat": "iphone",
  "sub": "Адаптер",
  "name": "Жылдам адаптер, Type-C",
  "img": "images/p/29.jpg",
  "v": [
   {
    "m": "T-AP2",
    "t": "20W",
    "img": "images/p/29.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "T-EU7",
    "t": "20W",
    "img": "images/p/37.jpg",
    "col": [
     "сұр"
    ]
   }
  ]
 },
 {
  "hit": 1,
  "cat": "iphone",
  "sub": "Адаптер",
  "name": "Адаптер + кабель Type-C – Lightning",
  "img": "images/p/30.jpg",
  "v": [
   {
    "m": "T-AP2L",
    "t": "20W",
    "img": "images/p/30.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "Пауэрбанк",
  "name": "Магнитті сымсыз пауэрбанк",
  "img": "images/p/12.jpg",
  "v": [
   {
    "m": "T-F25",
    "t": "10 000 mAh · 20W",
    "img": "images/p/12.jpg",
    "col": []
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "Пауэрбанк",
  "name": "4-in-1 пауэрбанк, iPhone-ға",
  "img": "images/p/14.jpg",
  "v": [
   {
    "m": "T-F27",
    "t": "10 000 mAh · 30W",
    "img": "images/p/14.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "Пауэрбанк",
  "name": "3-in-1 сымсыз зарядтағыш: iPhone, сағат, AirPods",
  "img": "images/p/28.jpg",
  "v": [
   {
    "m": "T-WF3",
    "t": "15W",
    "img": "images/p/28.jpg",
    "col": [
     "ақ",
     "қара"
    ]
   }
  ]
 },
 {
  "hit": 1,
  "cat": "iphone",
  "sub": "Кабель",
  "name": "PD кабель Type-C – Lightning",
  "img": "images/p/147.jpg",
  "v": [
   {
    "m": "X11",
    "t": "20W · 1.2 м",
    "img": "images/p/147.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "T-P1",
    "t": "1 м",
    "img": "images/p/155.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "P3",
    "t": "20W · 1 м",
    "img": "images/p/157.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "T-P18",
    "t": "0.25 м",
    "img": "images/p/159.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "hit": 1,
  "cat": "iphone",
  "sub": "Кабель",
  "name": "PD кабель Type-C – Type-C",
  "img": "images/p/146.jpg",
  "v": [
   {
    "m": "X11",
    "t": "20W · 1.2 м",
    "img": "images/p/146.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "T-P2",
    "t": "65W · 1 м",
    "img": "images/p/156.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "T-P18",
    "t": "65W · 0.25 м",
    "img": "images/p/160.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 },
 {
  "cat": "iphone",
  "sub": "Кабель",
  "name": "Өрілген кабель, авто өшеді",
  "img": "images/p/120.jpg",
  "v": [
   {
    "m": "CC-5",
    "t": "240W · 1.2 м",
    "img": "images/p/120.jpg",
    "col": [
     "қара"
    ]
   }
  ]
 },
 {
  "cat": "audio",
  "sub": "Сымды",
  "name": "EarPods көшірмесі, сымды",
  "img": "images/n/ep.jpg",
  "feat": "Сымды құлаққап, микрофоны бар",
  "v": [
   {
    "m": "Lightning",
    "t": "",
    "p": "2 000 ₸",
    "img": "images/n/ep.jpg",
    "col": [
     "ақ"
    ]
   },
   {
    "m": "USB-C",
    "t": "",
    "p": "2 000 ₸",
    "img": "images/n/ep.jpg",
    "col": [
     "ақ"
    ]
   }
  ]
 }
];
const GIFTS = [
 {
  "id": "G-W2",
  "for": "women",
  "name": "Әйелдерге мини-бокс",
  "img": "images/b/box-w-1.jpg",
  "price": "14 990 ₸",
  "extra": "+ 3 000 ₸ сертификат + ашықхат",
  "items": [
   {
    "name": "TWS құлаққап",
    "img": "images/n/budspro.jpg"
   },
   {
    "name": "Үстел ұстағышы T-ZM4",
    "img": "images/p/188.jpg"
   },
   {
    "name": "Телефон қабы",
    "img": "images/n/floral.jpg"
   }
  ]
 },
 {
  "id": "G-W3",
  "for": "women",
  "name": "Әйелдерге стандарт бокс",
  "img": "images/b/box-w-2.jpg",
  "price": "21 990 ₸",
  "extra": "+ ашықхат",
  "items": [
   {
    "name": "TWS құлаққап",
    "img": "images/n/budspro.jpg"
   },
   {
    "name": "20W адаптер + Type-C – Lightning кабель",
    "img": "images/p/30.jpg"
   },
   {
    "name": "Телефон қабы",
    "img": "images/n/clear.jpg"
   }
  ]
 },
 {
  "id": "G-W1",
  "for": "women",
  "name": "Әйелдерге премиум бокс",
  "img": "images/b/box-w-3.jpg",
  "price": "34 990 ₸",
  "extra": "+ 5 000 ₸ сертификат + ашықхат",
  "items": [
   {
    "name": "TWS құлаққап",
    "img": "images/n/budspro.jpg"
   },
   {
    "name": "Қызғылт магнитті пауэрбанк T-F24, 10 000 mAh",
    "img": "images/p/12.jpg"
   },
   {
    "name": "20W жылдам адаптер",
    "img": "images/n/chg.jpg"
   },
   {
    "name": "Телефон қабы",
    "img": "images/n/glitter.jpg"
   }
  ]
 },
 {
  "id": "G-M2",
  "for": "men",
  "name": "Ер адамдарға мини-бокс",
  "img": "images/b/box-m-1.jpg",
  "price": "14 990 ₸",
  "extra": "+ 3 000 ₸ сертификат + ашықхат",
  "items": [
   {
    "name": "TWS құлаққап",
    "img": "images/n/budspro.jpg"
   },
   {
    "name": "Көлік ұстағышы T-Z18",
    "img": "images/p/180.jpg"
   },
   {
    "name": "Телефон қабы",
    "img": "images/n/carbon.jpg"
   }
  ]
 },
 {
  "id": "G-M3",
  "for": "men",
  "name": "Ер адамдарға стандарт бокс",
  "img": "images/b/box-m-2.jpg",
  "price": "21 990 ₸",
  "extra": "+ ашықхат",
  "items": [
   {
    "name": "TWS құлаққап",
    "img": "images/n/budspro.jpg"
   },
   {
    "name": "20W адаптер + Type-C – Lightning кабель",
    "img": "images/p/30.jpg"
   },
   {
    "name": "Телефон қабы",
    "img": "images/n/carbon.jpg"
   }
  ]
 },
 {
  "id": "G-M1",
  "for": "men",
  "name": "Ер адамдарға премиум бокс",
  "img": "images/b/box-m-3.jpg",
  "price": "29 990 ₸",
  "extra": "+ 5 000 ₸ сертификат + ашықхат",
  "items": [
   {
    "name": "TWS құлаққап",
    "img": "images/n/budspro.jpg"
   },
   {
    "name": "Магнитті пауэрбанк T-F25, 10 000 mAh",
    "img": "images/p/12.jpg"
   },
   {
    "name": "Көлік ұстағышы T-Z18",
    "img": "images/p/180.jpg"
   },
   {
    "name": "Телефон қабы",
    "img": "images/n/carbon.jpg"
   }
  ]
 }
];
