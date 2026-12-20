// ALGORA — darslar va savollar bazasi
// Savol turlari: "choice" (variant tanlash), "blocks" (bo'sh joyni to'ldirish), "fix" (kodni tuzatish)
const UNITS = [
  {
    id: 1, title: "Python asoslari", desc: "print() funksiyasi va izohlar", color: "#0ea5e9",
    lessons: [
      {
        id: "u1l1", title: "Salom, Python!",
        intro: "Python'da ekranga biror narsa chiqarish uchun print() funksiyasidan foydalanamiz. Matn qo'shtirnoq ichida yoziladi.",
        questions: [
          { type: "choice", prompt: "Bu kod ekranga nimani chiqaradi?", code: `print("Salom, dunyo!")`,
            options: [`Salom, dunyo!`, `"Salom, dunyo!"`, `print`, `Xatolik`], answer: 0,
            explain: "print() qo'shtirnoq ichidagi matnni qo'shtirnoqlarsiz chiqaradi." },
          { type: "blocks", prompt: "Ekranga «Assalomu alaykum» matnini chiqaring", code: `___("Assalomu alaykum")`,
            blocks: ["echo", "print", "write"], answer: ["print"],
            explain: "Python'da ekranga chiqarish funksiyasi — print." },
          { type: "fix", prompt: "Kodda qavs yopilmagan. Xatoni tuzating!", code: `print("Python"`,
            answers: [`print("Python")`],
            explain: "Har bir ochilgan qavs albatta yopilishi kerak: print(\"Python\")" }
        ]
      },
      {
        id: "u1l2", title: "Izohlar",
        intro: "# belgisidan keyin yozilgan matn — izoh. Python uni bajarmaydi, u faqat dasturchilar uchun eslatma.",
        questions: [
          { type: "choice", prompt: "Bu kod ekranga nimani chiqaradi?", code: `# print("A")\nprint("B")`,
            options: [`B`, `A`, `A B`, `Hech narsa`], answer: 0,
            explain: "Birinchi qator izoh, shuning uchun faqat B chiqadi." },
          { type: "choice", prompt: "Python'da bir qatorli izoh qaysi belgi bilan boshlanadi?",
            options: [`//`, `#`, `--`, `/*`], answer: 1,
            explain: "Python'da izohlar # belgisi bilan boshlanadi." },
          { type: "choice", prompt: "Natijani toping:", code: `print(2 + 3)`,
            options: [`2 + 3`, `23`, `5`, `Xatolik`], answer: 2,
            explain: "Qo'shtirnoqsiz yozilgan sonlar hisoblanadi: 2 + 3 = 5." }
        ]
      }
    ]
  },
  {
    id: 2, title: "O'zgaruvchilar va turlar", desc: "int, str, float, bool", color: "#10b981",
    lessons: [
      {
        id: "u2l1", title: "O'zgaruvchilar",
        intro: "O'zgaruvchi — qiymat saqlanadigan «quti». Masalan: yosh = 20. Python katta-kichik harflarni farqlaydi!",
        questions: [
          { type: "choice", prompt: "Ekranga nima chiqadi?", code: `x = 5\nx = x + 2\nprint(x)`,
            options: [`5`, `7`, `x + 2`, `52`], answer: 1,
            explain: "x avval 5 edi, keyin unga 2 qo'shildi va 7 bo'ldi." },
          { type: "blocks", prompt: "Ism o'zgaruvchisining qiymatini chiqaring", code: `ism = "Ali"\nprint(___)`,
            blocks: [`"ism"`, `ism`, `Ali`], answer: ["ism"],
            explain: "O'zgaruvchi nomi qo'shtirnoqsiz yoziladi, aks holda u oddiy matnga aylanadi." },
          { type: "fix", prompt: "Xatoni toping: o'zgaruvchi nomi noto'g'ri yozilgan", code: `yosh = 20\nprint(Yosh)`,
            answers: [`yosh = 20\nprint(yosh)`, `Yosh = 20\nprint(Yosh)`],
            explain: "yosh va Yosh — ikki xil nom. Python katta-kichik harfni farqlaydi." }
        ]
      },
      {
        id: "u2l2", title: "Ma'lumot turlari",
        intro: "Asosiy turlar: int (butun son), float (o'nli son), str (matn) va bool (True yoki False).",
        questions: [
          { type: "choice", prompt: "type(3.14) qaysi turni qaytaradi?", code: `print(type(3.14))`,
            options: [`int`, `str`, `bool`, `float`], answer: 3,
            explain: "Nuqtali son — float turi." },
          { type: "choice", prompt: "Natijani toping:", code: `print("5" + "3")`,
            options: [`8`, `53`, `"5" + "3"`, `Xatolik`], answer: 1,
            explain: "Bu ikkita matn (str). Matnlar qo'shilganda bir-biriga ulanadi: 53." },
          { type: "blocks", prompt: "\"12\" matnini butun songa aylantiring", code: `son = ___("12")\nprint(son + 1)`,
            blocks: ["str", "float", "int"], answer: ["int"],
            explain: "int() matnni butun songa aylantiradi, natija: 13." },
          { type: "choice", prompt: "Ekranga nima chiqadi?", code: `print(10 > 3)`,
            options: [`True`, `False`, `10`, `7`], answer: 0,
            explain: "Taqqoslash natijasi bool turida bo'ladi. 10 soni 3 dan katta, shuning uchun True." }
        ]
      }
    ]
  },
  {
    id: 3, title: "Shart operatorlari", desc: "if, elif, else", color: "#8b5cf6",
    lessons: [
      {
        id: "u3l1", title: "if va else",
        intro: "if shart to'g'ri bo'lsa kodni bajaradi, else esa aks holatda ishlaydi. Shartdan keyin ikki nuqta (:) va 4 bo'sh joyli chekinish shart!",
        questions: [
          { type: "choice", prompt: "Ekranga nima chiqadi?", code: `x = 8\nif x > 5:\n    print("katta")\nelse:\n    print("kichik")`,
            options: [`kichik`, `katta`, `8`, `katta kichik`], answer: 1,
            explain: "8 > 5 sharti to'g'ri, shuning uchun if bloki bajariladi." },
          { type: "blocks", prompt: "Yosh 18 yoki undan katta bo'lsa xabar chiqaring", code: `if yosh ___ 18:\n    print("Siz kattasiz")`,
            blocks: ["=", ">=", "=>"], answer: [">="],
            explain: ">= — «katta yoki teng» degani. = esa qiymat berish uchun ishlatiladi." },
          { type: "fix", prompt: "Shartdan keyin nimadir yetishmayapti. Tuzating!", code: `x = 4\nif x > 3\n    print(x)`,
            answers: [`x = 4\nif x > 3:\n    print(x)`],
            explain: "if satri doim ikki nuqta (:) bilan tugaydi." }
        ]
      },
      {
        id: "u3l2", title: "elif zanjiri",
        intro: "Bir nechta shartni tekshirish uchun elif ishlatiladi. Python shartlarni yuqoridan pastga tekshiradi.",
        questions: [
          { type: "choice", prompt: "Ekranga nima chiqadi?", code: `ball = 75\nif ball >= 90:\n    print("A")\nelif ball >= 70:\n    print("B")\nelse:\n    print("C")`,
            options: [`A`, `B`, `C`, `B C`], answer: 1,
            explain: "75 >= 90 noto'g'ri, 75 >= 70 to'g'ri, shuning uchun B chiqadi." },
          { type: "blocks", prompt: "Kalit so'zlarni to'g'ri tartibda joylang", code: `___ son > 0:\n    print("musbat")\n___ son < 0:\n    print("manfiy")\n___:\n    print("nol")`,
            blocks: ["else", "when", "if", "elif"], answer: ["if", "elif", "else"],
            explain: "Tartib doim shunday: if → elif → else." },
          { type: "choice", prompt: "Ekranga nima chiqadi?", code: `t = 30\nif t > 25:\n    print("Issiq")\nelif t > 15:\n    print("Iliq")`,
            options: [`Issiq`, `Iliq`, `Issiq Iliq`, `Hech narsa`], answer: 0,
            explain: "Birinchi to'g'ri shart bajarilgach, qolganlari tekshirilmaydi." }
        ]
      }
    ]
  },
  {
    id: 4, title: "Sikllar", desc: "for va while", color: "#f59e0b",
    lessons: [
      {
        id: "u4l1", title: "for sikli",
        intro: "for sikli amalni bir necha marta takrorlaydi. range(3) 0, 1 va 2 sonlarini beradi.",
        questions: [
          { type: "choice", prompt: "Nima chiqadi? (natijalar bitta qatorda ko'rsatilgan)", code: `for i in range(3):\n    print(i)`,
            options: [`1 2 3`, `0 1 2`, `0 1 2 3`, `3`], answer: 1,
            explain: "range(3) 0 dan boshlanadi va 3 ning o'zini olmaydi." },
          { type: "blocks", prompt: "5 marta takrorlanadigan sikl yozing", code: `for i in ___(5):\n    print("Algora")`,
            blocks: ["len", "range", "list"], answer: ["range"],
            explain: "range(5) siklni 5 marta aylantiradi." },
          { type: "choice", prompt: "Ekranga nima chiqadi?", code: `s = 0\nfor i in range(1, 4):\n    s += i\nprint(s)`,
            options: [`10`, `4`, `6`, `3`], answer: 2,
            explain: "range(1, 4) 1, 2, 3 ni beradi: 1 + 2 + 3 = 6." }
        ]
      },
      {
        id: "u4l2", title: "while sikli",
        intro: "while sikli shart to'g'ri bo'lguncha ishlaydi. break buyrug'i siklni darhol to'xtatadi.",
        questions: [
          { type: "choice", prompt: "Nima chiqadi? (natijalar bitta qatorda ko'rsatilgan)", code: `n = 3\nwhile n > 0:\n    print(n)\n    n -= 1`,
            options: [`3 2 1`, `1 2 3`, `3 2 1 0`, `Cheksiz sikl`], answer: 0,
            explain: "n har safar 1 ga kamayadi va 0 bo'lganda sikl to'xtaydi." },
          { type: "fix", prompt: "while satrida xato bor. Tuzating!", code: `i = 0\nwhile i < 5\n    i += 1`,
            answers: [`i = 0\nwhile i < 5:\n    i += 1`, `i = 0\nwhile i < 5:\n    i = i + 1`],
            explain: "while ham if kabi ikki nuqta (:) bilan tugaydi." },
          { type: "choice", prompt: "Nima chiqadi? (natijalar bitta qatorda ko'rsatilgan)", code: `for i in range(10):\n    if i == 3:\n        break\n    print(i)`,
            options: [`0 1 2 3`, `3`, `0 1 2`, `0 dan 9 gacha`], answer: 2,
            explain: "i 3 ga teng bo'lganda break siklni to'xtatadi, shuning uchun 3 chiqmaydi." }
        ]
      }
    ]
  },
  {
    id: 5, title: "Ro'yxatlar va funksiyalar", desc: "list va def", color: "#ec4899",
    lessons: [
      {
        id: "u5l1", title: "Ro'yxatlar",
        intro: "Ro'yxat (list) bir nechta qiymatni saqlaydi: [1, 2, 3]. Elementlar tartib raqami (indeks) 0 dan boshlanadi!",
        questions: [
          { type: "choice", prompt: "Ekranga nima chiqadi?", code: `mevalar = ["olma", "nok", "uzum"]\nprint(mevalar[1])`,
            options: [`olma`, `nok`, `uzum`, `Xatolik`], answer: 1,
            explain: "Indeks 0 dan boshlanadi: [0] = olma, [1] = nok." },
          { type: "blocks", prompt: "Ro'yxat oxiriga \"anor\" qo'shing", code: `mevalar = ["olma"]\nmevalar.___("anor")`,
            blocks: ["add", "push", "append"], answer: ["append"],
            explain: "append() ro'yxat oxiriga yangi element qo'shadi." },
          { type: "choice", prompt: "Ekranga nima chiqadi?", code: `print(len([4, 8, 15, 16]))`,
            options: [`16`, `43`, `4`, `3`], answer: 2,
            explain: "len() elementlar sonini qaytaradi. Ro'yxatda 4 ta element bor." }
        ]
      },
      {
        id: "u5l2", title: "Funksiyalar",
        intro: "Funksiya — qayta ishlatiladigan kod bo'lagi. U def bilan yaratiladi, natijani esa return qaytaradi.",
        questions: [
          { type: "blocks", prompt: "salom nomli funksiya yarating", code: `___ salom():\n    print("Salom!")`,
            blocks: ["function", "def", "func"], answer: ["def"],
            explain: "Python'da funksiya def kalit so'zi bilan e'lon qilinadi." },
          { type: "choice", prompt: "Ekranga nima chiqadi?", code: `def kvadrat(x):\n    return x * x\n\nprint(kvadrat(4))`,
            options: [`8`, `16`, `44`, `x * x`], answer: 1,
            explain: "kvadrat(4) = 4 * 4 = 16." },
          { type: "fix", prompt: "Funksiya e'lonida xato bor. Tuzating!", code: `def qosh(a, b)\n    return a + b`,
            answers: [`def qosh(a, b):\n    return a + b`],
            explain: "def satri ham ikki nuqta (:) bilan tugashi shart." }
        ]
      }
    ]
  }
];
