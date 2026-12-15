// VOLT.UA Product Catalog & Bilingual Data (UK / EN)
const PRODUCTS = [
  {
    id: "volt-phone-16",
    category: "smartphones",
    badge: { uk: "Хіт продажів", en: "Bestseller", type: "hit" },
    icon: "📱",
    price: 38999,
    name: {
      uk: "AetherPhone 16 Pro Titanium",
      en: "AetherPhone 16 Pro Titanium"
    },
    shortDesc: {
      uk: "6.3" LTPO OLED 120 Гц, чип A18 Pro, камера 48 Мп з 5x оптичним зумом.",
      en: "6.3" LTPO OLED 120Hz, A18 Pro chip, 48MP camera with 5x optical zoom."
    },
    fullDesc: {
      uk: "Флагманський смартфон у надміцному титановому корпусі з мінімальними рамками. Підтримує зйомку ProRes 4K, миттєву бездротову зарядку MagCharge та автономність до 29 годин відео.",
      en: "Flagship smartphone crafted in aerospace-grade titanium with ultra-thin bezels. Supports 4K ProRes video, instant MagCharge wireless power, and up to 29 hours of battery life."
    },
    colors: [
      { nameUk: "Натуральний титан", nameEn: "Natural Titanium", hex: "#94A3B8", bg: "radial-gradient(circle, #FFFFFF, #E2E8F0)" },
      { nameUk: "Арктичний синій", nameEn: "Arctic Blue", hex: "#2563EB", bg: "radial-gradient(circle, #FFFFFF, #DBEAFE)" },
      { nameUk: "Графітовий", nameEn: "Graphite", hex: "#1E293B", bg: "radial-gradient(circle, #F1F5F9, #CBD5E1)" }
    ],
    specs: {
      uk: [
        ["Дисплей", "6.3" Super Retina XDR, 120 Гц"],
        ["Процесор", "6-ядерний A18 Pro (3 нм)"],
        ["Пам'ять", "256 ГБ NVMe"],
        ["Камера", "48 Мп + 48 Мп + 12 Мп телефото"],
        ["Захист", "IP68 (до 6 м на 30 хв)"]
      ],
      en: [
        ["Display", "6.3" Super Retina XDR, 120Hz"],
        ["Processor", "6-core A18 Pro (3nm)"],
        ["Storage", "256 GB NVMe"],
        ["Camera", "48MP + 48MP + 12MP Telephoto"],
        ["Protection", "IP68 (up to 6m for 30 mins)"]
      ]
    }
  },
  {
    id: "volt-audio-anc",
    category: "audio",
    badge: { uk: "Новинка", en: "New", type: "new" },
    icon: "🎧",
    price: 11499,
    name: {
      uk: "SonicPulse Studio ANC",
      en: "SonicPulse Studio ANC"
    },
    shortDesc: {
      uk: "Активне шумозаглушення до 45 дБ, Hi-Res LDAC, 50 годин автономної роботи.",
      en: "Active Noise Cancellation up to 45dB, Hi-Res LDAC, 50-hour battery life."
    },
    fullDesc: {
      uk: "Повнорозмірні бездротові навушники з адаптивним еквалайзером та просторовим аудіо. Амбушури з ефектом пам'яті забезпечують комфорт протягом усього робочого дня.",
      en: "Over-ear wireless headphones with adaptive EQ and spatial audio tracking. Memory-foam ear cushions deliver weightless comfort all day long."
    },
    colors: [
      { nameUk: "Сніжно-білий", nameEn: "Snow White", hex: "#F8FAFC", bg: "radial-gradient(circle, #FFFFFF, #EFF6FF)" },
      { nameUk: "М'ятний бриз", nameEn: "Mint Breeze", hex: "#10B981", bg: "radial-gradient(circle, #FFFFFF, #D1FAE5)" },
      { nameUk: "Опівнічний чорний", nameEn: "Midnight Black", hex: "#0F172A", bg: "radial-gradient(circle, #F8FAFC, #CBD5E1)" }
    ],
    specs: {
      uk: [
        ["Драйвери", "40 мм біоцелюлозні"],
        ["Шумозаглушення", "Гібридне ANC до -45 дБ"],
        ["Кодеки", "LDAC, aptX Adaptive, AAC"],
        ["Автономність", "До 50 годин (38 год з ANC)"],
        ["Вага", "248 г"]
      ],
      en: [
        ["Drivers", "40mm Bio-cellulose"],
        ["Noise Cancelling", "Hybrid ANC up to -45dB"],
        ["Codecs", "LDAC, aptX Adaptive, AAC"],
        ["Battery Life", "Up to 50 hrs (38 hrs with ANC)"],
        ["Weight", "248 g"]
      ]
    }
  },
  {
    id: "volt-watch-ultra",
    category: "wearables",
    badge: { uk: "-12%", en: "-12%", type: "sale" },
    icon: "⌚",
    price: 14299,
    name: {
      uk: "ChronoFit Ultra GPS 49mm",
      en: "ChronoFit Ultra GPS 49mm"
    },
    shortDesc: {
      uk: "Сапфірове скло, двочастотний GPS, пульсоксиметр та 14 днів без підзарядки.",
      en: "Sapphire crystal, dual-frequency GPS, SpO2 sensor, and 14-day battery."
    },
    fullDesc: {
      uk: "Смарт-годинник для активного ритму життя та спорту. Точний моніторинг сну, ЕКГ, понад 120 спортивних режимів та яскравий екран 2000 ніт.",
      en: "Smartwatch built for active lifestyles and outdoor endurance. Precision sleep tracking, ECG, 120+ sport modes, and a 2000-nit sunlight-readable display."
    },
    colors: [
      { nameUk: "Сріблястий", nameEn: "Silver", hex: "#CBD5E1", bg: "radial-gradient(circle, #FFFFFF, #E2E8F0)" },
      { nameUk: "Сигнальний корал", nameEn: "Signal Coral", hex: "#F43F5E", bg: "radial-gradient(circle, #FFFFFF, #FFE4E6)" }
    ],
    specs: {
      uk: [
        ["Корпус", "49 мм, титан + сапфірове скло"],
        ["Навігація", "Двочастотний GPS (L1 + L5)"],
        ["Водозахист", "10 ATM (дайвінг до 40 м)"],
        ["Автономність", "До 14 днів у стандартному режимі"],
        ["Датчики", "Пульс, SpO2, температура, барометр"]
      ],
      en: [
        ["Case", "49mm Titanium + Sapphire Crystal"],
        ["Navigation", "Dual-frequency GPS (L1 + L5)"],
        ["Water Resistance", "10 ATM (Diving up to 40m)"],
        ["Battery Life", "Up to 14 days typical use"],
        ["Sensors", "HR, SpO2, Skin Temp, Barometer"]
      ]
    }
  },
  {
    id: "volt-laptop-air",
    category: "laptops",
    badge: { uk: "Вибір редакції", en: "Editor's Pick", type: "new" },
    icon: "💻",
    price: 49500,
    name: {
      uk: "ZenBook Air 14 OLED (16/512 ГБ)",
      en: "ZenBook Air 14 OLED (16/512 GB)"
    },
    shortDesc: {
      uk: "Ультрабук вагою 1.1 кг, 2.8K OLED-екран, 18 годин роботи та миттєве пробудження.",
      en: "1.1 kg ultrabook, 2.8K OLED display, 18-hour battery, and instant wake."
    },
    fullDesc: {
      uk: "Створений для роботи з будь-якої точки Києва чи світу. Безшумне охолодження, клавіатура з м'яким ходом та два порти Thunderbolt 4.",
      en: "Engineered for effortless productivity anywhere in Kyiv or worldwide. Fanless silent cooling, tactile backlit keyboard, and dual Thunderbolt 4 ports."
    },
    colors: [
      { nameUk: "Перлинний білий", nameEn: "Pearl White", hex: "#F1F5F9", bg: "radial-gradient(circle, #FFFFFF, #EFF6FF)" },
      { nameUk: "Небесний блакитний", nameEn: "Sky Blue", hex: "#38BDF8", bg: "radial-gradient(circle, #FFFFFF, #E0F2FE)" }
    ],
    specs: {
      uk: [
        ["Екран", "14" 2.8K OLED, 100% DCI-P3, 120 Гц"],
        ["Процесор", "10-ядерний Neural Engine M-Series"],
        ["ОЗП / SSD", "16 ГБ LPDDR5 / 512 ГБ PCIe 4.0"],
        ["Порти", "2x Thunderbolt 4, MagSafe, Audio Jack"],
        ["Вага", "1.12 кг"]
      ],
      en: [
        ["Display", "14" 2.8K OLED, 100% DCI-P3, 120Hz"],
        ["Processor", "10-core Neural Engine M-Series"],
        ["RAM / SSD", "16 GB LPDDR5 / 512 GB PCIe 4.0"],
        ["Ports", "2x Thunderbolt 4, MagSafe, Audio Jack"],
        ["Weight", "1.12 kg"]
      ]
    }
  },
  {
    id: "volt-home-hub",
    category: "smarthome",
    badge: { uk: "Хіт продажів", en: "Bestseller", type: "hit" },
    icon: "🔊",
    price: 4899,
    name: {
      uk: "AuraHome Mini Hub + Matter",
      en: "AuraHome Mini Hub + Matter"
    },
    shortDesc: {
      uk: "Розумна колонка з об'ємним звуком 360° та центром керування пристроями Matter.",
      en: "Smart speaker with 360° room-filling audio and built-in Matter smart hub."
    },
    fullDesc: {
      uk: "Керуйте освітленням, кліматом та безпекою оселі голосом або зі смартфона. Вбудовані датчики температури та вологості автоматизують комфорт.",
      en: "Control home lighting, climate, and security via voice or smartphone. Built-in temperature and humidity sensors automate daily comfort."
    },
    colors: [
      { nameUk: "Кремовий", nameEn: "Cream", hex: "#FEF3C7", bg: "radial-gradient(circle, #FFFFFF, #FEF3C7)" },
      { nameUk: "Кобальт", nameEn: "Cobalt", hex: "#2563EB", bg: "radial-gradient(circle, #FFFFFF, #DBEAFE)" }
    ],
    specs: {
      uk: [
        ["Звук", "360° хвилевід + неодимовий драйвер"],
        ["Протоколи", "Matter, Thread, Wi-Fi 6, Bluetooth 5.3"],
        ["Мікрофони", "Масив із 4 мікрофонів дальнього поля"],
        ["Датчики", "Температура та вологість повітря"],
        ["Живлення", "USB-C 20W"]
      ],
      en: [
        ["Audio", "360° waveguide + neodymium driver"],
        ["Protocols", "Matter, Thread, Wi-Fi 6, Bluetooth 5.3"],
        ["Microphones", "4-mic far-field array"],
        ["Sensors", "Ambient temperature & humidity"],
        ["Power", "USB-C 20W"]
      ]
    }
  },
  {
    id: "volt-power-bank",
    category: "accessories",
    badge: { uk: "Новинка", en: "New", type: "new" },
    icon: "🔋",
    price: 3499,
    name: {
      uk: "VoltCore GaN 20000 mAh 100W",
      en: "VoltCore GaN 20000 mAh 100W"
    },
    shortDesc: {
      uk: "Потужний павербанк із OLED-дисплеєм для швидкої зарядки ноутбуків і смартфонів.",
      en: "High-output power bank with OLED telemetry display for laptops & phones."
    },
    fullDesc: {
      uk: "Заряджає MacBook Pro або ультрабук на повній швидкості 100 Вт. Кольоровий дисплей показує потужність кожного порту в реальному часі та температуру батареї.",
      en: "Charges a MacBook Pro or ultrabook at full 100W speed. Smart OLED screen displays real-time wattage per port and battery temperature."
    },
    colors: [
      { nameUk: "Срібло", nameEn: "Silver", hex: "#94A3B8", bg: "radial-gradient(circle, #FFFFFF, #E2E8F0)" },
      { nameUk: "Електрик", nameEn: "Electric Blue", hex: "#0284C7", bg: "radial-gradient(circle, #FFFFFF, #E0F2FE)" }
    ],
    specs: {
      uk: [
        ["Ємність", "20 000 мА·год (72 Вт·год, дозволено в літак)"],
        ["Вихідна потужність", "До 100 Вт (USB-C1) + 30 Вт (USB-C2)"],
        ["Екран", "Розумний TFT-дисплей телеметрії"],
        ["Зарядка самого АКБ", "65 Вт (повний заряд за 90 хв)"],
        ["Комплект", "Кабель USB-C 100W (1 м)"]
      ],
      en: [
        ["Capacity", "20,000 mAh (72Wh, airline-safe)"],
        ["Max Output", "100W (USB-C1) + 30W (USB-C2)"],
        ["Display", "Smart TFT telemetry screen"],
        ["Recharge Speed", "65W (0 to 100% in 90 mins)"],
        ["In the Box", "100W USB-C to USB-C cable (1m)"]
      ]
    }
  }
];
