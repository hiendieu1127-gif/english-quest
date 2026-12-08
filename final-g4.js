// ============================================================
// Grade 4 — Đề kiểm tra cuối học kỳ 1:  final-g4.html?de=1 (thêm đề: thêm vào EXAMS + nút trong final-g4.html + thẻ trong lessons-g4.html)
//
// Dùng chung cách chạy với midterm-g4.js (bài KIỂM TRA: làm một lần, không báo đúng/sai từng câu, nộp xong chấm điểm /10).
// Mỗi phần (Question 1, 2…) là một tab đánh số; section-lock.js mở khoá lần lượt.
// Mỗi phần chỉ có MỘT thẻ "Xong rồi!" (không có phần nhỏ) nên không cần data-part-done.
// Lưu lên Dashboard: unitId "g4-final<số đề>", section "exercises".
// Listening: file ghi âm ở thư mục gốc, tên g4-final<đề>-listen-<n>.wav (hoặc .mp3), nghe tối đa 2 lần, KHÔNG có giọng đọc máy thay thế.
// Ảnh: img/g4-final<đề>-*.jpg (cắt từ đề cô Hiền gửi).
// item.optPics: đáp án là tranh (A, B, C, D) thay cho chữ.
// ============================================================

const EXAMS = {
  // Đề 1: "THE FIRST SEMESTER TEST – English 4" (An Thang Primary School) + đáp án kèm theo. 28 câu.
  1: {
    parts: [
      {
        key: "number", roman: "Q1", name: "Listen and number", type: "mcq",
        instruction: "Bấm 🔊 để nghe (mỗi đoạn nghe được 2 lần), rồi chọn tranh đúng A, B, C hoặc D.",
        items: [
          { q: "Đoạn 1 nói về tranh nào?", audio: "g4-final1-listen-1", optPics: ["img/g4-final1-num-a.jpg", "img/g4-final1-num-b.jpg", "img/g4-final1-num-c.jpg", "img/g4-final1-num-d.jpg"], options: ["ride a horse", "do housework", "school", "English book"], answer: 1 },
          { q: "Đoạn 2 nói về tranh nào?", audio: "g4-final1-listen-2", optPics: ["img/g4-final1-num-a.jpg", "img/g4-final1-num-b.jpg", "img/g4-final1-num-c.jpg", "img/g4-final1-num-d.jpg"], options: ["ride a horse", "do housework", "school", "English book"], answer: 2 },
          { q: "Đoạn 3 nói về tranh nào?", audio: "g4-final1-listen-3", optPics: ["img/g4-final1-num-a.jpg", "img/g4-final1-num-b.jpg", "img/g4-final1-num-c.jpg", "img/g4-final1-num-d.jpg"], options: ["ride a horse", "do housework", "school", "English book"], answer: 0 },
          { q: "Đoạn 4 nói về tranh nào?", audio: "g4-final1-listen-4", optPics: ["img/g4-final1-num-a.jpg", "img/g4-final1-num-b.jpg", "img/g4-final1-num-c.jpg", "img/g4-final1-num-d.jpg"], options: ["ride a horse", "do housework", "school", "English book"], answer: 3 },
        ],
      },
      {
        key: "tick", roman: "Q2", name: "Listen and tick", type: "mcq",
        instruction: "Bấm 🔊 để nghe (mỗi câu nghe được 2 lần), rồi chọn tranh đúng A, B hoặc C.",
        items: [
          { q: "Nghe và chọn tranh đúng.", audio: "g4-final1-listen-5", optPics: ["img/g4-final1-tick-1a.jpg", "img/g4-final1-tick-1b.jpg", "img/g4-final1-tick-1c.jpg"], options: ["Malaysia", "Singapore", "Australia"], answer: 0 },
          { q: "Nghe và chọn tranh đúng.", audio: "g4-final1-listen-6", optPics: ["img/g4-final1-tick-2a.jpg", "img/g4-final1-tick-2b.jpg", "img/g4-final1-tick-2c.jpg"], options: ["Saturday 8", "Friday 7", "Wednesday 5"], answer: 2 },
          { q: "Nghe và chọn tranh đúng.", audio: "g4-final1-listen-7", optPics: ["img/g4-final1-tick-3a.jpg", "img/g4-final1-tick-3b.jpg", "img/g4-final1-tick-3c.jpg"], options: ["March 5", "January 15", "February 4"], answer: 1 },
          { q: "Nghe và chọn tranh đúng.", audio: "g4-final1-listen-8", optPics: ["img/g4-final1-tick-4a.jpg", "img/g4-final1-tick-4b.jpg", "img/g4-final1-tick-4c.jpg"], options: ["teach", "draw", "play the guitar"], answer: 1 },
        ],
      },
      {
        key: "tc", roman: "Q3", name: "Listen and tick (✓) or cross (✗)", type: "mcq",
        instruction: "Bấm 🔊 để nghe (mỗi câu nghe được 2 lần). Tranh ĐÚNG với bài nghe → chọn ✓, SAI → chọn ✗.",
        items: [
          { pic: "img/g4-final1-tc-1.jpg", q: "Tranh này đúng hay sai?", audio: "g4-final1-listen-9", options: ["✓ Đúng", "✗ Sai"], answer: 1 },
          { pic: "img/g4-final1-tc-2.jpg", q: "Tranh này đúng hay sai?", audio: "g4-final1-listen-10", options: ["✓ Đúng", "✗ Sai"], answer: 0 },
          { pic: "img/g4-final1-tc-3.jpg", q: "Tranh này đúng hay sai?", audio: "g4-final1-listen-11", options: ["✓ Đúng", "✗ Sai"], answer: 1 },
          { pic: "img/g4-final1-tc-4.jpg", q: "Tranh này đúng hay sai?", audio: "g4-final1-listen-12", options: ["✓ Đúng", "✗ Sai"], answer: 0 },
        ],
      },
      {
        key: "match", roman: "Q4", name: "Read and match", type: "match",
        instruction: "Đọc câu hỏi và chọn câu trả lời phù hợp.",
        answersList: ["At seven o'clock.", "Hi, Akiko. Nice to meet you, too.", "I have it on Tuesdays and Fridays.", "I'm from Japan."],
        items: [
          { q: "Hello, Linda. Nice to meet you.", answer: 1 },
          { q: "Where are you from?", answer: 3 },
          { q: "What time do you go to school?", answer: 0 },
          { q: "When do you have English?", answer: 2 },
        ],
      },
      {
        key: "gap", roman: "Q5", name: "Fill in each gap with a suitable word", type: "type",
        instruction: "Đọc đoạn văn rồi gõ MỘT từ vào chỗ trống.",
        title: "Our school",
        passage: "Our school is big. It is in the village. There are three buildings and a garden at our school. The garden has many trees and flowers. There is a big playground. We can play football, badminton and volleyball there.",
        items: [
          { q: "Our school is in the ___.", accept: ["village"], explain: "It is in the village." },
          { q: "There are ___ buildings at our school.", accept: ["three", "3"], explain: "There are three buildings…" },
          { q: "There is a ___ with many trees and flowers.", accept: ["garden"], explain: "The garden has many trees and flowers." },
          { q: "We can play sports in the ___.", accept: ["playground"], explain: "There is a big playground. We can play football, badminton and volleyball there." },
        ],
      },
      {
        key: "write", roman: "Q6", name: "Look at the pictures and write the words", type: "type",
        instruction: "Nhìn tranh rồi gõ từ còn thiếu.",
        items: [
          { pic: "img/g4-final1-write-1.jpg", q: "What's your favourite subject? – It's ___.", accept: ["Music"], explain: "Bạn gái đang hát → Music." },
          { pic: "img/g4-final1-write-2.jpg", q: "___ your birthday? – It's in April.", accept: ["When's", "When is"], explain: "Hỏi sinh nhật khi nào: When's your birthday?" },
          { pic: "img/g4-final1-write-3.jpg", q: "Where are you from? – I'm from ___.", accept: ["Australia"], explain: "Bạn cầm cờ Úc, phía sau là nhà hát Opera Sydney → Australia." },
          { pic: "img/g4-final1-write-4.jpg", q: "What do you want to eat? – I want some ___.", accept: ["grapes"], explain: "Đĩa nho → grapes (some + danh từ số nhiều)." },
        ],
      },
      {
        key: "order", roman: "Q7", name: "Order the words to make sentences", type: "order",
        instruction: "Chạm vào các từ theo đúng thứ tự để tạo thành câu.",
        items: [
          { given: ["play", "can", "guitar", "I", "the"], end: ".", answer: ["I", "can", "play", "the", "guitar"] },
          { given: ["from", "I", "Britain", "am"], end: ".", answer: ["I", "am", "from", "Britain"] },
          { given: ["birthday", "is", "My", "November", "in"], end: ".", answer: ["My", "birthday", "is", "in", "November"] },
          { given: ["have", "at", "I", "six", "breakfast", "thirty"], end: ".", answer: ["I", "have", "breakfast", "at", "six", "thirty"] },
        ],
      },
    ],
  },
  // Đề 2: "Bài kiểm tra cuối học kì I – Tiếng Anh 4" (Trường Tiểu học Đại Hà) + đáp án kèm theo. 29 câu tính điểm.
  // Question 9 (Answer the questions) là câu tự trả lời → để ở phần tự viết, không tính điểm.
  2: {
    parts: [
      {
        key: "tick", roman: "Q1", name: "Listen and tick", type: "mcq",
        instruction: "Bấm 🔊 để nghe (mỗi câu nghe được 2 lần), rồi chọn tranh đúng A hoặc B.",
        items: [
          { q: "Nghe và chọn tranh đúng.", audio: "g4-final2-listen-1", optPics: ["img/g4-final2-tick-1a.jpg", "img/g4-final2-tick-1b.jpg"], options: ["Sydney", "Bangkok"], answer: 1, explain: "Where were you last week, Sue? – I was in Bangkok." },
          { q: "Nghe và chọn tranh đúng.", audio: "g4-final2-listen-2", optPics: ["img/g4-final2-tick-2a.jpg", "img/g4-final2-tick-2b.jpg"], options: ["London", "Tokyo"], answer: 0, explain: "Were you in Tokyo last month, Anna? – No, I wasn't. I was in London." },
        ],
      },
      {
        key: "number", roman: "Q2", name: "Listen and number", type: "mcq",
        instruction: "Bấm 🔊 để nghe (mỗi đoạn nghe được 2 lần), rồi chọn tranh đúng A, B, C hoặc D.",
        items: [
          { q: "Đoạn 1 nói về tranh nào?", audio: "g4-final2-listen-3", optPics: ["img/g4-final2-num-a.jpg", "img/g4-final2-num-b.jpg", "img/g4-final2-num-c.jpg", "img/g4-final2-num-d.jpg"], options: ["draw", "school", "music", "campsite"], answer: 2, explain: "What subjects do you have today? – We have music." },
          { q: "Đoạn 2 nói về tranh nào?", audio: "g4-final2-listen-4", optPics: ["img/g4-final2-num-a.jpg", "img/g4-final2-num-b.jpg", "img/g4-final2-num-c.jpg", "img/g4-final2-num-d.jpg"], options: ["draw", "school", "music", "campsite"], answer: 0, explain: "Can she draw? – Yes, she can." },
          { q: "Đoạn 3 nói về tranh nào?", audio: "g4-final2-listen-5", optPics: ["img/g4-final2-num-a.jpg", "img/g4-final2-num-b.jpg", "img/g4-final2-num-c.jpg", "img/g4-final2-num-d.jpg"], options: ["draw", "school", "music", "campsite"], answer: 3, explain: "Were you on the beach last weekend? – No, I wasn't. I was at the campsite with my family." },
          { q: "Đoạn 4 nói về tranh nào?", audio: "g4-final2-listen-6", optPics: ["img/g4-final2-num-a.jpg", "img/g4-final2-num-b.jpg", "img/g4-final2-num-c.jpg", "img/g4-final2-num-d.jpg"], options: ["draw", "school", "music", "campsite"], answer: 1, explain: "Where's your school? – It's in the city." },
        ],
      },
      {
        key: "choose", roman: "Q3", name: "Listen and choose the best answers", type: "mcq",
        instruction: "Bấm 🔊 để nghe (mỗi câu nghe được 2 lần), rồi chọn A, B hoặc C.",
        items: [
          { q: "When's your birthday? – It's in ___.", audio: "g4-final2-listen-7", options: ["September", "October", "November"], answer: 0, explain: "It's in September." },
          { q: "Where's your school? – It's in the ___.", audio: "g4-final2-listen-8", options: ["village", "town", "mountains"], answer: 2, explain: "It's in the mountains." },
          { q: "Why do you like ___? – Because I want to be a painter.", audio: "g4-final2-listen-9", options: ["music", "English", "art"], answer: 2, explain: "Why do you like art? – Because I want to be a painter." },
          { q: "Were you at the ___ last weekend? – Yes, I was.", audio: "g4-final2-listen-10", options: ["zoo", "campsite", "beach"], answer: 1, explain: "Were you at the campsite last weekend? – Yes, I was." },
        ],
      },
      {
        key: "read", roman: "Q4", name: "Read and choose A, B or C", type: "mcq",
        instruction: "Nhìn tranh, đọc câu hỏi và chọn câu trả lời đúng A, B hoặc C.",
        items: [
          { pic: "img/g4-final2-read-1.jpg", q: "What time do you have lunch?", options: ["I have lunch at twelve fifteen.", "I have lunch at twelve thirty.", "I have lunch at twelve o'clock."], answer: 1, explain: "Kim dài chỉ số 6, kim ngắn ở giữa 12 và 1 → twelve thirty (12 giờ 30)." },
          { pic: "img/g4-final2-read-2.jpg", q: "Where were you last month?", options: ["I was in Tokyo.", "I were in Tokyo.", "I was on Tokyo."], answer: 0, explain: "I đi với was; in + tên thành phố → I was in Tokyo." },
          { pic: "img/g4-final2-read-3.jpg", q: "Is your sports day in July?", options: ["No, it is.", "Yes, it is.", "No, it isn't."], answer: 2, explain: "Lịch ghi JUNE (tháng 6), không phải July → No, it isn't." },
          { pic: "img/g4-final2-read-4.jpg", q: "How many gardens are there at your school?", options: ["There are one.", "There is one gardens.", "There is one."], answer: 2, explain: "Một khu vườn → There is one." },
        ],
      },
      {
        key: "fill", roman: "Q5", name: "Read and complete", type: "passage",
        instruction: "Chọn từ trong khung điền vào mỗi chỗ trống.",
        title: "Sarah",
        box: ["art", "computer rooms", "Japan", "garden"],
        passage: "Hello, my name is Sarah. I am ten years old. I'm from {1}. I study in a school in London. There is a big {2} at my school. My favourite subject is {3}. I also like computers a lot! There are two {4} where we learn IT every Wednesday. After school, I often go for a walk in the park with my friends.",
        items: [
          { blank: 1, options: ["art", "computer rooms", "Japan", "garden"], answer: 2, explain: "I'm from + tên nước → Japan." },
          { blank: 2, options: ["art", "computer rooms", "Japan", "garden"], answer: 3, explain: "There is a big garden: có một khu vườn lớn (a + danh từ số ít)." },
          { blank: 3, options: ["art", "computer rooms", "Japan", "garden"], answer: 0, explain: "My favourite subject is art: môn học yêu thích là Mĩ thuật." },
          { blank: 4, options: ["art", "computer rooms", "Japan", "garden"], answer: 1, explain: "two computer rooms (số nhiều) — nơi học IT." },
        ],
      },
      {
        key: "tf", roman: "Q6", name: "Read and tick True or False", type: "passage",
        instruction: "Đọc đoạn văn, chọn True (đúng) hoặc False (sai).",
        title: "Jack",
        passage: "This is Jack. He is my best friend. He is from Australia. He has been in Thailand for two years. He has two older brothers. They all live in a big house in Bangkok. Jack and his brothers go to the beach in the summer. They play beach ball or go swimming. Jack is very strong and he can swim fast.",
        items: [
          { q: "Jack is from Thailand.", options: ["True", "False"], answer: 1, explain: "He is from Australia. (Jack chỉ sống ở Thái Lan.)" },
          { q: "Jack goes to the beach in the summer.", options: ["True", "False"], answer: 0, explain: "Jack and his brothers go to the beach in the summer." },
          { q: "Jack isn't strong.", options: ["True", "False"], answer: 1, explain: "Jack is very strong." },
          { q: "Jack can swim fast.", options: ["True", "False"], answer: 0, explain: "…he can swim fast." },
        ],
      },
      {
        key: "write", roman: "Q7", name: "Look and write", type: "type",
        instruction: "Nhìn tranh rồi gõ từ còn thiếu.",
        items: [
          { pic: "img/g4-final2-write-1.jpg", q: "I'm from ___.", accept: ["Viet Nam", "Vietnam"], explain: "Bạn gái cầm cờ đỏ sao vàng → Viet Nam." },
          { pic: "img/g4-final2-write-2.jpg", q: "In Britain, it's ___ o'clock.", accept: ["one", "1"], explain: "Đồng hồ ở London chỉ 1:00 → one o'clock." },
          { pic: "img/g4-final2-write-3.jpg", q: "I have ___ today.", accept: ["English"], explain: "Sách Tiếng Anh 4 → English." },
        ],
      },
      {
        key: "order", roman: "Q8", name: "Order the words to make sentences", type: "order",
        instruction: "Chạm vào các từ theo đúng thứ tự để tạo thành câu.",
        items: [
          { given: ["is", "time", "it", "What"], end: "?", answer: ["What", "time", "is", "it"] },
          { given: ["one", "There", "at", "is", "my school", "computer room"], end: ".", answer: ["There", "is", "one", "computer room", "at", "my school"] },
          { given: ["chips", "want", "I", "to eat", "some"], end: ".", answer: ["I", "want", "to eat", "some", "chips"] },
          { given: ["sports day", "in", "Our", "November", "is"], end: ".", answer: ["Our", "sports day", "is", "in", "November"] },
        ],
      },
    ],
    writing: {
      label: "Question 9",
      title: "Answer the questions.",
      intro: "Trả lời các câu hỏi sau về em:",
      questions: ["Can you ride a bike?", "Where's your school?", "What's your favourite subject?"],
      sample: "1. Yes, I can. / No, I can't.\n2. It's in the village. (It's in the town. / It's in the city.)\n3. It's English. / My favourite subject is English.",
    },
  },
  // Đề 3: "The first term test – English 4" (Lap Le Primary School) + đáp án kèm theo. 32 câu.
  // Listening Task 3: cô Hiền chọn soạn 4 câu MỚI (khác đề gốc, để không trùng Đề 2 Question 3), file g4-final3-listen-9..12.
  3: {
    parts: [
      {
        key: "number", roman: "L1", name: "Listen and number", type: "mcq",
        instruction: "Bấm 🔊 để nghe (mỗi đoạn nghe được 2 lần), rồi chọn tranh đúng A, B, C hoặc D.",
        items: [
          { q: "Đoạn 1 nói về tranh nào?", audio: "g4-final3-listen-1", optPics: ["img/g4-final3-num-a.jpg", "img/g4-final3-num-b.jpg", "img/g4-final3-num-c.jpg", "img/g4-final3-num-d.jpg"], options: ["go to school", "maths", "beach", "juice"], answer: 3 },
          { q: "Đoạn 2 nói về tranh nào?", audio: "g4-final3-listen-2", optPics: ["img/g4-final3-num-a.jpg", "img/g4-final3-num-b.jpg", "img/g4-final3-num-c.jpg", "img/g4-final3-num-d.jpg"], options: ["go to school", "maths", "beach", "juice"], answer: 2 },
          { q: "Đoạn 3 nói về tranh nào?", audio: "g4-final3-listen-3", optPics: ["img/g4-final3-num-a.jpg", "img/g4-final3-num-b.jpg", "img/g4-final3-num-c.jpg", "img/g4-final3-num-d.jpg"], options: ["go to school", "maths", "beach", "juice"], answer: 1 },
          { q: "Đoạn 4 nói về tranh nào?", audio: "g4-final3-listen-4", optPics: ["img/g4-final3-num-a.jpg", "img/g4-final3-num-b.jpg", "img/g4-final3-num-c.jpg", "img/g4-final3-num-d.jpg"], options: ["go to school", "maths", "beach", "juice"], answer: 0 },
        ],
      },
      {
        key: "line", roman: "L2", name: "Listen and draw a line", type: "mcq",
        instruction: "Bấm 🔊 để nghe (mỗi câu nghe được 2 lần). Bạn này thích môn nào? Chọn tranh đúng A, B, C hoặc D.",
        items: [
          { pic: "img/g4-final3-kid-1.jpg", q: "Mai", audio: "g4-final3-listen-5", optPics: ["img/g4-final3-sub-a.jpg", "img/g4-final3-sub-b.jpg", "img/g4-final3-sub-c.jpg", "img/g4-final3-sub-d.jpg"], options: ["Maths", "English", "IT", "PE"], answer: 1 },
          { pic: "img/g4-final3-kid-2.jpg", q: "Huy", audio: "g4-final3-listen-6", optPics: ["img/g4-final3-sub-a.jpg", "img/g4-final3-sub-b.jpg", "img/g4-final3-sub-c.jpg", "img/g4-final3-sub-d.jpg"], options: ["Maths", "English", "IT", "PE"], answer: 3 },
          { pic: "img/g4-final3-kid-3.jpg", q: "Phong", audio: "g4-final3-listen-7", optPics: ["img/g4-final3-sub-a.jpg", "img/g4-final3-sub-b.jpg", "img/g4-final3-sub-c.jpg", "img/g4-final3-sub-d.jpg"], options: ["Maths", "English", "IT", "PE"], answer: 2 },
          { pic: "img/g4-final3-kid-4.jpg", q: "Lan", audio: "g4-final3-listen-8", optPics: ["img/g4-final3-sub-a.jpg", "img/g4-final3-sub-b.jpg", "img/g4-final3-sub-c.jpg", "img/g4-final3-sub-d.jpg"], options: ["Maths", "English", "IT", "PE"], answer: 0 },
        ],
      },
      {
        key: "complete", roman: "L3", name: "Listen and complete", type: "type",
        instruction: "Bấm 🔊 để nghe (mỗi câu nghe được 2 lần), rồi gõ MỘT từ còn thiếu.",
        items: [
          { q: "Where's Linda from? – She's from ___.", audio: "g4-final3-listen-9", accept: ["Singapore"], explain: "Where's Linda from? – She's from Singapore." },
          { q: "What time do you get up? – I get up at ___ o'clock.", audio: "g4-final3-listen-10", accept: ["six", "6"], explain: "What time do you get up? – I get up at six o'clock." },
          { q: "What do you do on Sundays? – I ___ my grandparents.", audio: "g4-final3-listen-11", accept: ["visit"], explain: "What do you do on Sundays? – I visit my grandparents." },
          { q: "Where were you last weekend? – I was at the ___.", audio: "g4-final3-listen-12", accept: ["zoo"], explain: "Where were you last weekend? – I was at the zoo." },
        ],
      },
      {
        key: "circle", roman: "R1", name: "Read and circle", type: "mcq",
        instruction: "Nhìn tranh, đọc câu hỏi và chọn câu trả lời đúng A, B hoặc C.",
        items: [
          { pic: "img/g4-final3-read-1.jpg", q: "What do you do on Wednesdays?", options: ["I do housework.", "I study at school.", "I ride a bike."], answer: 2, explain: "Bạn gái đang đạp xe → I ride a bike." },
          { pic: "img/g4-final3-read-2.jpg", q: "Where's your house?", options: ["It's in the city.", "It's in the village.", "It's in the mountains."], answer: 1, explain: "Tranh là làng quê, đường đất, nhà nhỏ → It's in the village." },
          { pic: "img/g4-final3-read-3.jpg", q: "What subjects do you have today?", options: ["I have Vietnamese.", "I have maths.", "I have science."], answer: 2, explain: "Bạn đang làm thí nghiệm → science (Khoa học)." },
          { pic: "img/g4-final3-read-4.jpg", q: "How many playgrounds are there at your school?", options: ["There are one.", "There is one playgrounds.", "There is one."], answer: 2, explain: "Một sân chơi → There is one." },
        ],
      },
      {
        key: "dialogue", roman: "R2", name: "Read and complete", type: "passage",
        instruction: "Chọn từ trong khung điền vào mỗi chỗ trống.",
        title: "Trang and Nam",
        box: ["today", "Music", "favourite", "Monday"],
        passage: "Trang: What day is it {1}, Nam?\nNam: It's {2}.\nTrang: What subjects do you have today?\nNam: I have Maths, Science, English and {3}.\nTrang: What's your {4} subject?\nNam: It's Art.",
        items: [
          { blank: 1, options: ["today", "Music", "favourite", "Monday"], answer: 0, explain: "What day is it today? – Hôm nay là thứ mấy?" },
          { blank: 2, options: ["today", "Music", "favourite", "Monday"], answer: 3, explain: "Trả lời thứ trong tuần: It's Monday." },
          { blank: 3, options: ["today", "Music", "favourite", "Monday"], answer: 1, explain: "Liệt kê các môn học: Maths, Science, English and Music." },
          { blank: 4, options: ["today", "Music", "favourite", "Monday"], answer: 2, explain: "What's your favourite subject? – Môn học yêu thích của bạn là gì?" },
        ],
      },
      {
        key: "tf", roman: "R3", name: "Read and tick True or False", type: "passage",
        instruction: "Đọc đoạn văn, chọn True (đúng) hoặc False (sai). Ví dụ: “Rosy Primary School is his school's name.” → True.",
        title: "John",
        passage: "Hi, everyone. I am John. I am from England. I study at Rosy Primary School in Oxford Street. Science is my favourite subject because I can learn about a lot of things around me. I have Science on Tuesdays and Fridays. Today is Wednesday and I have Maths, PE and Music. Tomorrow is Thursday and I have IT, Art and English. After school, I do homework at home.",
        items: [
          { q: "His school is in Cambridge Street.", options: ["True", "False"], answer: 1, explain: "Trường ở Oxford Street, không phải Cambridge Street." },
          { q: "He has Maths, IT and Music on Wednesdays.", options: ["True", "False"], answer: 1, explain: "Thứ Tư John học Maths, PE and Music (không có IT)." },
          { q: "He has IT, Art and Vietnamese on Thursdays.", options: ["True", "False"], answer: 1, explain: "Thứ Năm John học IT, Art and English (không có Vietnamese)." },
          { q: "He likes studying Science.", options: ["True", "False"], answer: 0, explain: "Science is my favourite subject." },
        ],
      },
      {
        key: "question", roman: "W1", name: "Look and write questions for the answers", type: "type",
        instruction: "Nhìn tranh và câu trả lời, gõ CẢ CÂU HỎI. Ví dụ: When's your sports day? – It's in October.",
        placeholder: "Gõ cả câu hỏi…",
        items: [
          { pic: "img/g4-final3-q-1.jpg", q: "___? – Because I want to be an English teacher.", accept: ["Why do you like English", "Why do you like English subject"], explain: "Hỏi lí do thích môn học: Why do you like English?" },
          { pic: "img/g4-final3-q-2.jpg", q: "___? – I want some chips.", accept: ["What do you want to eat", "What would you like to eat"], explain: "Hỏi muốn ăn gì: What do you want to eat?" },
          { pic: "img/g4-final3-q-3.jpg", q: "___? – I was on the beach yesterday.", accept: ["Where were you yesterday"], explain: "Hỏi hôm qua ở đâu: Where were you yesterday?" },
        ],
      },
      {
        key: "order", roman: "W2", name: "Make sentences", type: "order",
        instruction: "Chạm vào các từ theo đúng thứ tự để tạo thành câu. Ví dụ: school / Where / your / is → Where is your school?",
        items: [
          { given: ["in", "school", "My", "is", "the village"], end: ".", answer: ["My", "school", "is", "in", "the village"] },
          { given: ["many", "at", "school", "buildings", "How", "your", "there", "are"], end: "?", answer: ["How", "many", "buildings", "are", "there", "at", "your", "school"] },
          { given: ["you", "were", "Where", "summer", "last"], end: "?", answer: ["Where", "were", "you", "last", "summer"] },
        ],
      },
      {
        key: "letter", roman: "W3", name: "Write the missing letters", type: "type",
        instruction: "Nhìn tranh, điền chữ còn thiếu rồi gõ CẢ TỪ cho đủ. Ví dụ: ri_e a hor_e → ride a horse.",
        placeholder: "Gõ cả từ cho đủ chữ…",
        items: [
          { pic: "img/g4-final3-letter-1.jpg", q: "Ma _ a _ si _", accept: ["Malaysia"], explain: "Cờ Malaysia → Ma-l-a-y-si-a: Malaysia." },
          { pic: "img/g4-final3-letter-2.jpg", q: "ha _ e  brea _ fa _ t", accept: ["have breakfast"], explain: "Bạn đang ăn sáng → have breakfast." },
        ],
      },
    ],
  },
  // Đề 4: "Kiểm tra định kì cuối học kì I – Tiếng Anh 4" (Trường Tiểu học Ngũ Đoan) + đáp án kèm theo. 29 câu tính điểm.
  // Câu IX (Answer the questions) là câu tự trả lời → để ở phần tự viết, không tính điểm.
  4: {
    parts: [
      {
        key: "circle", roman: "I", name: "Listen and circle", type: "mcq",
        instruction: "Bấm 🔊 để nghe (mỗi câu nghe được 2 lần), rồi chọn A, B hoặc C.",
        items: [
          { q: "Where's he from? – He's from ___.", audio: "g4-final4-listen-1", options: ["Thailand", "Malaysia", "Japan"], answer: 1 },
          { q: "When's your birthday? – It's in ___.", audio: "g4-final4-listen-2", options: ["February", "January", "October"], answer: 0 },
        ],
      },
      {
        key: "number", roman: "II", name: "Listen and number", type: "mcq",
        instruction: "Bấm 🔊 để nghe (mỗi đoạn nghe được 2 lần), rồi chọn tranh đúng A, B, C hoặc D.",
        items: [
          { q: "Đoạn 1 nói về tranh nào?", audio: "g4-final4-listen-3", optPics: ["img/g4-final4-num-a.jpg", "img/g4-final4-num-b.jpg", "img/g4-final4-num-c.jpg", "img/g4-final4-num-d.jpg"], options: ["jam and juice", "art and music", "May", "9:15 pm"], answer: 3 },
          { q: "Đoạn 2 nói về tranh nào?", audio: "g4-final4-listen-4", optPics: ["img/g4-final4-num-a.jpg", "img/g4-final4-num-b.jpg", "img/g4-final4-num-c.jpg", "img/g4-final4-num-d.jpg"], options: ["jam and juice", "art and music", "May", "9:15 pm"], answer: 0 },
          { q: "Đoạn 3 nói về tranh nào?", audio: "g4-final4-listen-5", optPics: ["img/g4-final4-num-a.jpg", "img/g4-final4-num-b.jpg", "img/g4-final4-num-c.jpg", "img/g4-final4-num-d.jpg"], options: ["jam and juice", "art and music", "May", "9:15 pm"], answer: 1 },
          { q: "Đoạn 4 nói về tranh nào?", audio: "g4-final4-listen-6", optPics: ["img/g4-final4-num-a.jpg", "img/g4-final4-num-b.jpg", "img/g4-final4-num-c.jpg", "img/g4-final4-num-d.jpg"], options: ["jam and juice", "art and music", "May", "9:15 pm"], answer: 2 },
        ],
      },
      {
        key: "tc", roman: "III", name: "Listen and tick (✓) or cross (✗)", type: "mcq",
        instruction: "Bấm 🔊 để nghe (mỗi câu nghe được 2 lần). Tranh ĐÚNG với bài nghe → chọn ✓, SAI → chọn ✗.",
        items: [
          { pic: "img/g4-final4-tc-1.jpg", q: "Tranh này đúng hay sai?", audio: "g4-final4-listen-7", options: ["✓ Đúng", "✗ Sai"], answer: 1 },
          { pic: "img/g4-final4-tc-2.jpg", q: "Tranh này đúng hay sai?", audio: "g4-final4-listen-8", options: ["✓ Đúng", "✗ Sai"], answer: 0 },
          { pic: "img/g4-final4-tc-3.jpg", q: "Tranh này đúng hay sai?", audio: "g4-final4-listen-9", options: ["✓ Đúng", "✗ Sai"], answer: 1 },
          { pic: "img/g4-final4-tc-4.jpg", q: "Tranh này đúng hay sai?", audio: "g4-final4-listen-10", options: ["✓ Đúng", "✗ Sai"], answer: 0 },
        ],
      },
      {
        key: "fill", roman: "IV", name: "Read and complete", type: "passage",
        instruction: "Chọn từ trong khung điền vào mỗi chỗ trống.",
        title: "Minh",
        box: ["have", "Fridays", "maths", "on"],
        passage: "My name is Minh. I go to school from Mondays to {1}. I have Vietnamese and {2} every school day. I {3} English on Mondays, Thursdays and Fridays. I have science on Wednesdays and Thursdays. I have music {4} Tuesdays. I like music very much.",
        items: [
          { blank: 1, options: ["have", "Fridays", "maths", "on"], answer: 1, explain: "from Mondays to Fridays: từ thứ Hai đến thứ Sáu." },
          { blank: 2, options: ["have", "Fridays", "maths", "on"], answer: 2, explain: "Vietnamese and maths: tiếng Việt và Toán (hai môn học)." },
          { blank: 3, options: ["have", "Fridays", "maths", "on"], answer: 0, explain: "I have English…: em có môn tiếng Anh vào…" },
          { blank: 4, options: ["have", "Fridays", "maths", "on"], answer: 3, explain: "on + thứ trong tuần → on Tuesdays." },
        ],
      },
      {
        key: "match", roman: "V", name: "Read and match", type: "match",
        instruction: "Đọc câu hỏi và chọn câu trả lời phù hợp.",
        answersList: ["Because I want to be a painter.", "No, I wasn't.", "There is one.", "Yes, it is."],
        items: [
          { q: "How many computer rooms are there at your school?", answer: 2, explain: "How many…? – There is one." },
          { q: "Were you at the zoo last weekend?", answer: 1, explain: "Were you…? – No, I wasn't." },
          { q: "Why do you like art?", answer: 0, explain: "Why…? – Because I want to be a painter." },
          { q: "Is your sports day in June?", answer: 3, explain: "Is your sports day…? – Yes, it is." },
        ],
      },
      {
        key: "tf", roman: "VI", name: "Read and write T (True) or F (False)", type: "passage",
        instruction: "Đọc đoạn văn, chọn True (đúng) hoặc False (sai).",
        title: "Our sports day",
        passage: "Our sports day is in November. It is in the school playground. There are many pupils and teachers. We play different sports and games. The boys play badminton. The girls play football. The teachers play basketball. It is a lot of fun!",
        items: [
          { q: "The sports day is in November.", options: ["True", "False"], answer: 0, explain: "Our sports day is in November." },
          { q: "The sports day is in the school gym.", options: ["True", "False"], answer: 1, explain: "Ngày hội thể thao ở sân trường (school playground), không phải phòng thể dục (gym)." },
          { q: "The boys play badminton.", options: ["True", "False"], answer: 0, explain: "The boys play badminton." },
          { q: "The girls play basketball.", options: ["True", "False"], answer: 1, explain: "Các bạn nữ chơi football; basketball là các thầy cô chơi." },
        ],
      },
      {
        key: "write", roman: "VII", name: "Look and write", type: "type",
        instruction: "Nhìn tranh, điền chữ còn thiếu rồi gõ CẢ TỪ cho đủ.",
        placeholder: "Gõ cả từ cho đủ chữ…",
        items: [
          { pic: "img/g4-final4-write-1.jpg", q: "Ma _ _ _ _ _ _", accept: ["Malaysia"], explain: "Cờ Malaysia → Malaysia." },
          { pic: "img/g4-final4-write-2.jpg", q: "c _ _ _", accept: ["city"], explain: "Trường giữa nhiều nhà cao tầng → city (thành phố)." },
          { pic: "img/g4-final4-write-3.jpg", q: "c _ _ _ _", accept: ["chips"], explain: "Đĩa khoai tây chiên → chips." },
        ],
      },
      {
        key: "order", roman: "VIII", name: "Order the words to make sentences", type: "order",
        instruction: "Chạm vào các từ theo đúng thứ tự để tạo thành câu.",
        items: [
          { given: ["to", "What", "do", "want", "you", "eat"], end: "?", answer: ["What", "do", "you", "want", "to", "eat"] },
          { given: ["The sports day", "in", "is", "November"], end: ".", answer: ["The sports day", "is", "in", "November"] },
          { given: ["were", "Where", "last summer", "you"], end: "?", answer: ["Where", "were", "you", "last summer"] },
          { given: ["six", "I", "get up", "at", "o'clock"], end: ".", answer: ["I", "get up", "at", "six", "o'clock"] },
        ],
      },
    ],
    writing: {
      label: "IX",
      title: "Answer the questions.",
      intro: "Trả lời các câu hỏi sau về em:",
      questions: ["Can you roller skate?", "When's your birthday?", "What's your favourite subject?"],
      sample: "1. Yes, I can. / No, I can't.\n2. It's in May. (tháng sinh của em)\n3. It's English. / My favourite subject is English.",
    },
  },
  // Đề 5: đề "THE FIRST SEMESTER TEST – English 4" (cô Hiền gửi ảnh, không kèm đáp án → đáp án + kịch bản nghe tự soạn). 25 câu tính điểm.
  // Đề gốc đánh số Task 1, 2, 4, 5… (thiếu Task 3) → ở đây đánh lại T1–T7. Task 9 (Answer the questions) là câu tự trả lời → phần tự viết, không tính điểm.
  5: {
    parts: [
      {
        key: "tick", roman: "T1", name: "Listen and tick", type: "mcq",
        instruction: "Bấm 🔊 để nghe (mỗi câu nghe được 2 lần), rồi chọn tranh đúng A, B hoặc C.",
        items: [
          { q: "Nghe và chọn tranh đúng.", audio: "g4-final5-listen-1", optPics: ["img/g4-final5-tick-1a.jpg", "img/g4-final5-tick-1b.jpg", "img/g4-final5-tick-1c.jpg"], options: ["mountains", "beach", "campsite"], answer: 2, explain: "Mai, were you in the mountains last weekend? – No, I wasn't. – Were you on the beach? – No, I wasn't. I was at the campsite." },
          { q: "Nghe và chọn tranh đúng.", audio: "g4-final5-listen-2", optPics: ["img/g4-final5-tick-2a.jpg", "img/g4-final5-tick-2b.jpg", "img/g4-final5-tick-2c.jpg"], options: ["Wednesday", "Monday", "Tuesday"], answer: 1, explain: "Do you have Art on Wednesdays, Nam? – No, I don't. I have Music on Wednesdays. I have Art on Mondays. (Thứ Hai)" },
        ],
      },
      {
        key: "number", roman: "T2", name: "Listen and number", type: "mcq",
        instruction: "Bấm 🔊 để nghe (mỗi đoạn nghe được 2 lần), rồi chọn tranh đúng A, B, C hoặc D.",
        items: [
          { q: "Đoạn 1 nói về tranh nào?", audio: "g4-final5-listen-3", optPics: ["img/g4-final5-num-a.jpg", "img/g4-final5-num-b.jpg", "img/g4-final5-num-c.jpg", "img/g4-final5-num-d.jpg"], options: ["four thirty", "January", "run", "America"], answer: 1, explain: "Is your birthday in June? – No, it isn't. It's in January." },
          { q: "Đoạn 2 nói về tranh nào?", audio: "g4-final5-listen-4", optPics: ["img/g4-final5-num-a.jpg", "img/g4-final5-num-b.jpg", "img/g4-final5-num-c.jpg", "img/g4-final5-num-d.jpg"], options: ["four thirty", "January", "run", "America"], answer: 3, explain: "Is she from Britain? – No, she isn't. She's from America." },
          { q: "Đoạn 3 nói về tranh nào?", audio: "g4-final5-listen-5", optPics: ["img/g4-final5-num-a.jpg", "img/g4-final5-num-b.jpg", "img/g4-final5-num-c.jpg", "img/g4-final5-num-d.jpg"], options: ["four thirty", "January", "run", "America"], answer: 0, explain: "Is it four o'clock? – No, it isn't. It's four thirty." },
          { q: "Đoạn 4 nói về tranh nào?", audio: "g4-final5-listen-6", optPics: ["img/g4-final5-num-a.jpg", "img/g4-final5-num-b.jpg", "img/g4-final5-num-c.jpg", "img/g4-final5-num-d.jpg"], options: ["four thirty", "January", "run", "America"], answer: 2, explain: "Can you swim? – No, I can't. But I can run very fast." },
        ],
      },
      {
        key: "circle", roman: "T3", name: "Read and circle", type: "mcq",
        instruction: "Đọc câu và chọn đáp án đúng A, B hoặc C.",
        items: [
          { q: "What do you want to eat? – I want some ___.", options: ["lemonade", "water", "chips"], answer: 2, explain: "eat (ăn) → chips; lemonade và water là đồ uống (drink)." },
          { q: "My favourite subject is ___, because I want to be a singer.", options: ["Music", "Art", "English"], answer: 0, explain: "Muốn làm ca sĩ (singer) → thích môn Music." },
          { q: "I go to school ___ seven o'clock.", options: ["in", "on", "at"], answer: 2, explain: "at + giờ: at seven o'clock." },
          { q: "Can you ride a bike? – ___", options: ["Yes, I can.", "No, I can.", "Yes, I can't."], answer: 0, explain: "Yes, I can. / No, I can't. (Yes đi với can, No đi với can't)" },
        ],
      },
      {
        key: "fill", roman: "T4", name: "Read and complete", type: "passage",
        instruction: "Chọn từ trong khung điền vào mỗi chỗ trống.",
        title: "Minh",
        box: ["village", "music", "Monday", "Art"],
        passage: "Hi. My name is Minh. I study at Nguyen Du Primary School. My school is in the {1}. Today is {2}. I have {3}, English and Maths today. My favourite subject is {4} because I want to be a painter.",
        items: [
          { blank: 1, options: ["village", "music", "Monday", "Art"], answer: 0, explain: "My school is in the village: trường ở làng quê." },
          { blank: 2, options: ["village", "music", "Monday", "Art"], answer: 2, explain: "Today is Monday: hôm nay là thứ Hai." },
          { blank: 3, options: ["village", "music", "Monday", "Art"], answer: 1, explain: "Liệt kê các môn học: music, English and Maths." },
          { blank: 4, options: ["village", "music", "Monday", "Art"], answer: 3, explain: "Muốn làm họa sĩ (painter) → thích môn Art." },
        ],
      },
      {
        key: "tf", roman: "T5", name: "Read and tick True or False", type: "passage",
        instruction: "Đọc đoạn văn, chọn True (đúng) hoặc False (sai).",
        title: "Bao Chau",
        passage: "Hello everyone. My name is Bao Chau. I am nine years old. I can ride a bike but I can't draw a picture. I have many friends. This is Mai. She can play the piano but she can't play the guitar. That is Quan. He can draw a picture but he can't swim. This is Luna. She is eight years old. She can sing and dance very well. That is Kien. He can roller skate. We have a lot of fun at school.",
        items: [
          { q: "Bao Chau can ride a bike.", options: ["True", "False"], answer: 0, explain: "I can ride a bike…" },
          { q: "Mai can play the piano.", options: ["True", "False"], answer: 0, explain: "She can play the piano…" },
          { q: "Quan can draw a picture, but he can't swim.", options: ["True", "False"], answer: 0, explain: "He can draw a picture but he can't swim." },
          { q: "Luna can't sing and dance.", options: ["True", "False"], answer: 1, explain: "Luna can sing and dance very well." },
        ],
      },
      {
        key: "write", roman: "T6", name: "Look at the pictures and the letters. Write the words", type: "type",
        instruction: "Nhìn tranh, sắp xếp lại các chữ cái thành từ đúng rồi gõ từ đó. Ví dụ: cingoko → cooking.",
        placeholder: "Gõ từ đúng…",
        items: [
          { pic: "img/g4-final5-write-1.jpg", q: "niraBit", accept: ["Britain"], explain: "Cờ Anh → Britain." },
          { pic: "img/g4-final5-write-2.jpg", q: "naledemo", accept: ["lemonade"], explain: "Ly nước chanh → lemonade." },
          { pic: "img/g4-final5-write-3.jpg", q: "icseenc", accept: ["science"], explain: "Sách Khoa học 4 → science." },
        ],
      },
      {
        key: "order", roman: "T7", name: "Order the words", type: "order",
        instruction: "Chạm vào các từ theo đúng thứ tự để tạo thành câu.",
        items: [
          { given: ["is", "Japan", "She", "from"], end: ".", answer: ["She", "is", "from", "Japan"] },
          { given: ["you", "have", "time", "do", "What", "breakfast"], end: "?", answer: ["What", "time", "do", "you", "have", "breakfast"] },
          { given: ["are", "There", "my school", "three", "music rooms", "at"], end: ".", answer: ["There", "are", "three", "music rooms", "at", "my school"] },
          { given: ["have", "from", "I", "Mondays", "Fridays", "Vietnamese", "to"], end: ".", answer: ["I", "have", "Vietnamese", "from", "Mondays", "to", "Fridays"] },
        ],
      },
    ],
    writing: {
      label: "Task 8",
      title: "Answer the questions.",
      intro: "Trả lời các câu hỏi sau về em:",
      questions: ["Where is your school?", "How many gardens are there at your school?", "What do you do on Saturdays?"],
      sample: "1. It's in the village. (It's in the town. / It's in the city.)\n2. There is one. / There are two.\n3. I play football. / I visit my grandparents.",
    },
  },
  // Đề 6: "THE FIRST SEMESTER TEST – English Grade 4" (Phuc Le Primary School), không kèm đáp án → đáp án + kịch bản nghe tự soạn. 32 câu.
  // Các câu ví dụ (0) trong đề gốc không đưa vào. Task 6 (trả lời theo tranh) có đáp án xác định → làm thành điền từ có tính điểm.
  6: {
    parts: [
      {
        key: "tick", roman: "T1", name: "Listen and tick the correct picture", type: "mcq",
        instruction: "Bấm 🔊 để nghe (mỗi câu nghe được 2 lần), rồi chọn tranh đúng A, B hoặc C.",
        items: [
          { q: "Nghe và chọn tranh đúng.", audio: "g4-final6-listen-1", optPics: ["img/g4-final6-tick-1a.jpg", "img/g4-final6-tick-1b.jpg", "img/g4-final6-tick-1c.jpg"], options: ["city", "mountains", "village"], answer: 1, explain: "Is your school in the city, Linda? – No, it isn't. It's in the mountains." },
          { q: "Nghe và chọn tranh đúng.", audio: "g4-final6-listen-2", optPics: ["img/g4-final6-tick-2a.jpg", "img/g4-final6-tick-2b.jpg", "img/g4-final6-tick-2c.jpg"], options: ["swim", "cook", "read"], answer: 0, explain: "Can you cook, Bill? – No, I can't. But I can swim." },
          { q: "Nghe và chọn tranh đúng.", audio: "g4-final6-listen-3", optPics: ["img/g4-final6-tick-3a.jpg", "img/g4-final6-tick-3b.jpg", "img/g4-final6-tick-3c.jpg"], options: ["IT", "Science", "Art"], answer: 2, explain: "Is your favourite subject Science? – No, it isn't. I like IT, but my favourite subject is Art." },
          { q: "Nghe và chọn tranh đúng.", audio: "g4-final6-listen-4", optPics: ["img/g4-final6-tick-4a.jpg", "img/g4-final6-tick-4b.jpg", "img/g4-final6-tick-4c.jpg"], options: ["Monday", "Wednesday", "Friday"], answer: 1, explain: "Is it Monday today? – No, it isn't. It's Wednesday. (Thứ Tư)" },
        ],
      },
      {
        key: "tfl", roman: "T2", name: "Listen and tick True (T) or False (F)", type: "mcq",
        instruction: "Bấm 🔊 để nghe (mỗi câu nghe được 2 lần), rồi chọn True (đúng) hoặc False (sai). Ví dụ: “Today is Monday.” → False.",
        items: [
          { q: "Nam has Maths, English and Music.", audio: "g4-final6-listen-5", options: ["True", "False"], answer: 0, explain: "Do you have Art today, Nam? – No, I don't. I have Maths, English and Music." },
          { q: "English is his favourite subject.", audio: "g4-final6-listen-6", options: ["True", "False"], answer: 1, explain: "Is English your favourite subject, Nam? – No, it isn't. I like English, but my favourite subject is Maths." },
          { q: "He wants to be a maths teacher.", audio: "g4-final6-listen-7", options: ["True", "False"], answer: 0, explain: "Do you want to be an English teacher? – No, I don't. I want to be a maths teacher." },
          { q: "He has maths from Monday to Friday.", audio: "g4-final6-listen-8", options: ["True", "False"], answer: 1, explain: "Do you have Maths every day, Nam? – No, I don't. I have it on Mondays, Wednesdays and Fridays." },
        ],
      },
      {
        key: "match", roman: "T3", name: "Read and match the questions with the answers", type: "match",
        instruction: "Đọc câu hỏi và chọn câu trả lời phù hợp. Ví dụ: When's your sports day? → D. It's in July.",
        answersList: ["No, she can't.", "Yes, he likes drawing.", "I was at home.", "It's in July.", "It's in the city."],
        items: [
          { q: "Where were you yesterday?", answer: 2, explain: "Where were you…? – I was at home." },
          { q: "Can she roller skate?", answer: 0, explain: "Can she…? – No, she can't." },
          { q: "Where's your school?", answer: 4, explain: "Where's your school? – It's in the city." },
          { q: "Can he draw a picture?", answer: 1, explain: "Can he draw a picture? – Yes, he likes drawing." },
        ],
      },
      {
        key: "choose", roman: "T4", name: "Choose the correct words to complete the sentences", type: "mcq",
        instruction: "Chọn từ đúng A, B hoặc C. Ví dụ: What day ___ it today? → B. is",
        items: [
          { q: "I go to the zoo ___ Sunday.", options: ["at", "in", "on"], answer: 2, explain: "on + thứ trong tuần: on Sunday." },
          { q: "My school is ___ the mountains.", options: ["on", "at", "in"], answer: 2, explain: "in the mountains: ở vùng núi." },
          { q: "I can ___ in the street.", options: ["skate", "skates", "skating"], answer: 0, explain: "can + động từ nguyên mẫu: I can skate." },
          { q: "I ___ English on Mondays.", options: ["have", "do", "sing"], answer: 0, explain: "have + môn học: I have English." },
        ],
      },
      {
        key: "tf", roman: "T5", name: "Read the passage and tick True or False", type: "passage",
        instruction: "Đọc đoạn văn, chọn True (đúng) hoặc False (sai). Ví dụ: “Rosy Primary School is his school's name.” → True.",
        title: "John",
        passage: "Hi, everyone. I am John. I am from England. I study at Rosy Primary School in Oxford Street. Science is my favourite subject because I can learn about a lot of things around me. I have Science on Tuesday and Friday. Today is Wednesday and I have Maths, PE and Music. Tomorrow is Thursday and I have IT, Art and English. After school, I do homework at home.",
        items: [
          { q: "His school is in Cambridge Street.", options: ["True", "False"], answer: 1, explain: "Trường ở Oxford Street, không phải Cambridge Street." },
          { q: "He has Science on Tuesday and Friday.", options: ["True", "False"], answer: 0, explain: "I have Science on Tuesday and Friday." },
          { q: "He has Maths, IT and Music on Wednesday.", options: ["True", "False"], answer: 1, explain: "Thứ Tư John học Maths, PE and Music (không có IT)." },
          { q: "He has IT, Art and Vietnamese on Thursday.", options: ["True", "False"], answer: 1, explain: "Thứ Năm John học IT, Art and English (không có Vietnamese)." },
        ],
      },
      {
        key: "answer", roman: "T6", name: "Look at the pictures and answer the questions", type: "type",
        instruction: "Nhìn tranh rồi gõ từ còn thiếu trong câu trả lời.",
        items: [
          { pic: "img/g4-final6-ans-1.jpg", q: "Where are you from? – I'm from ___.", accept: ["Britain", "the UK", "UK", "England", "the United Kingdom"], explain: "Cờ Anh → I'm from Britain." },
          { pic: "img/g4-final6-ans-2.jpg", q: "What subjects do you have today? – I have ___.", accept: ["Science and English", "English and Science"], explain: "Sách Khoa học và Tiếng Anh → I have Science and English." },
          { pic: "img/g4-final6-ans-3.jpg", q: "What day is it today? – It's ___.", accept: ["Wednesday"], explain: "Thứ 4 → Wednesday." },
          { pic: "img/g4-final6-ans-4.jpg", q: "When's your birthday? – It's in ___.", accept: ["June"], explain: "Tháng 6 → June." },
          { pic: "img/g4-final6-ans-5.jpg", q: "Where were you yesterday? – I was on the ___.", accept: ["beach"], explain: "Bãi biển → I was on the beach." },
          { pic: "img/g4-final6-ans-6.jpg", q: "What can he do? – He can play the ___.", accept: ["guitar"], explain: "Bạn nam cầm đàn ghi-ta → He can play the guitar." },
        ],
      },
      {
        key: "order", roman: "T7", name: "Reorder the words to make correct sentences", type: "order",
        instruction: "Chạm vào các từ theo đúng thứ tự để tạo thành câu.",
        items: [
          { given: ["school", "is", "My", "countryside", "in", "the"], end: ".", answer: ["My", "school", "is", "in", "the", "countryside"] },
          { given: ["subjects", "do", "Monday", "have", "morning", "you", "What", "on"], end: "?", answer: ["What", "subjects", "do", "you", "have", "on", "Monday", "morning"] },
          { given: ["have", "I", "Music", "don't", "Fridays", "on"], end: ".", answer: ["I", "don't", "have", "Music", "on", "Fridays"] },
          { given: ["Sports Day", "When", "your", "is"], end: "?", answer: ["When", "is", "your", "Sports Day"] },
          { given: ["was", "She", "in Sydney", "last summer"], end: ".", answer: ["She", "was", "in Sydney", "last summer"] },
          { given: ["do", "have", "What", "today", "subjects", "you"], end: "?", answer: ["What", "subjects", "do", "you", "have", "today"] },
        ],
      },
    ],
  },
};


const EXAM_NUM = EXAMS[parseInt(new URLSearchParams(location.search).get("de"), 10)] ? parseInt(new URLSearchParams(location.search).get("de"), 10) : 1;
const EXAM = EXAMS[EXAM_NUM];
const UNIT_ID = "g4-final" + EXAM_NUM;
const UNIT_LABEL = `Khối 4 · Cuối HK1: Đề ${EXAM_NUM}`;

const POINT = 10 / EXAM.parts.reduce((t, p) => t + p.items.length, 0); // tổng 10 điểm chia đều cho các câu

// ============================================================
// Results saving — mỗi câu chỉ làm MỘT lần (bài kiểm tra, không có vòng làm lại)
// ============================================================
let eqStudent = "";
let eqAnswers = {};
let eqRetries = [];
let saveQueue = Promise.resolve();

function eqTotalItems() {
  return EXAM.parts.reduce((t, p) => t + p.items.length, 0);
}

function eqRecordAndSave(key, question, studentAnswer, correctAnswer, correct) {
  if (window.EQSectionLock && window.EQSectionLock.isReviewing()) return;
  if (eqAnswers[key]) return; // đã nộp câu này rồi — không sửa lại
  eqAnswers[key] = { question, studentAnswer, correctAnswer, correct };
  if (!window.EQResults || !eqStudent) return;
  const values = Object.values(eqAnswers);
  const payload = {
    student: eqStudent,
    unitId: UNIT_ID,
    unitLabel: UNIT_LABEL,
    section: "exercises",
    correct: values.filter(a => a.correct).length,
    total: eqTotalItems(),
    answers: values,
    retries: [],
  };
  saveQueue = saveQueue.then(() => window.EQResults.saveResult(payload).catch(() => {}));
}

// ============================================================
// Helpers
// ============================================================
const LETTERS = ["A", "B", "C", "D", "E"];
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function shuffleNotSame(arr) {
  if (arr.length < 2) return arr.slice();
  let out = shuffle(arr), guard = 0;
  while (out.every((x, i) => x === arr[i]) && guard++ < 20) out = shuffle(arr);
  return out;
}
function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
// "[j]am" → j gạch chân + in đậm (phần Odd one out)
function underlined(s) {
  return escapeHtml(s).replace(/\[([^\]]+)\]/g, "<u><b>$1</b></u>");
}
function plain(s) {
  return String(s).replace(/[\[\]]/g, "");
}
function fmt(n) {
  return String(Math.round(n * 100) / 100).replace(".", ",");
}
// "0,5" / "0,625" when exact, otherwise "≈ 0,43"
function pointLabel() {
  const exact = Math.round(POINT * 1000) / 1000;
  return Math.abs(exact - POINT) < 1e-9 ? String(exact).replace(".", ",") : "≈ " + fmt(POINT);
}
function renderDots(current, total) {
  let dots = "";
  for (let i = 0; i < total; i++) dots += `<span class="runner-dot ${i < current ? "done" : i === current ? "current" : ""}"></span>`;
  return `<div class="runner-dots">${dots}</div>`;
}
function optionsHtml(options, oneCol, pics) {
  if (pics) return `<div class="mt-pic-options" style="margin-top:12px;">
    ${pics.map((src, idx) => `<button type="button" class="mcq-option mt-pic-option" data-idx="${idx}"><span class="mcq-letter">${LETTERS[idx]}</span><img src="${src}" alt="${escapeHtml(options[idx] || "")}"></button>`).join("")}
  </div>`;
  return `<div class="${oneCol ? "q-options" : "mcq-options"}" style="margin-top:12px;">
    ${options.map((o, idx) => `<button type="button" class="mcq-option" data-idx="${idx}"><span class="mcq-letter">${LETTERS[idx]}</span>${underlined(o)}</button>`).join("")}
  </div>`;
}
// Tap an option = chọn (đổi được cho tới khi bấm "Câu tiếp theo"); no right/wrong shown during the test
// Tiếng "đúng rồi" quen thuộc — kêu cho MỌI lựa chọn (đúng lẫn sai), nên không lộ đáp án
function pickSound() {
  window.EQSound && window.EQSound.correct();
}
function bindPick(host, onPick) {
  host.querySelectorAll(".mcq-option").forEach(b => b.addEventListener("click", () => {
    pickSound();
    host.querySelectorAll(".mcq-option").forEach(x => x.classList.toggle("mt-picked", x === b));
    onPick(Number(b.dataset.idx));
  }));
}

// ============================================================
// Runner: one pass, each question answered once, "Câu tiếp theo →" commits the answer
// ============================================================
function runPart(host, part, onComplete) {
  const items = part.items;
  let i = 0;
  function show() {
    const item = items[i];
    let getRec = null;
    const last = i === items.length - 1;
    host.innerHTML = "";
    const body = document.createElement("div");
    host.appendChild(body);
    const nav = document.createElement("div");
    nav.style.marginTop = "16px";
    nav.innerHTML = `<button type="button" class="btn btn-primary btn-sm" disabled>${last ? "Nộp phần này ✓" : "Câu tiếp theo →"}</button>`;
    host.appendChild(nav);
    const nextBtn = nav.querySelector("button");
    RENDERERS[part.type](body, item, {
      top: renderDots(i, items.length),
      ready(fn) { getRec = fn; nextBtn.disabled = !fn; },
    });
    nextBtn.addEventListener("click", () => {
      if (!getRec) return;
      const rec = getRec();
      eqRecordAndSave(item.id, rec.question, rec.studentAnswer, rec.correctAnswer, rec.correct);
      i++;
      if (i < items.length) { show(); host.scrollIntoView({ behavior: "smooth", block: "start" }); }
      else onComplete();
    });
  }
  show();
}

// ============================================================
// Choose the correct answer (A–D / A–B): question line (q) + optional answer line (a), one has ___
// ============================================================
// Listening: play the uploaded file (item.audio); if it is missing, the browser voice reads the script. At most 2 times per question
const LISTEN_MAX = 2;
const listenUsed = {}; // item id -> times played
function listenHtml(item) {
  return item.listen || item.audio ? `<button type="button" class="q-listen-btn" id="q-listen">🔊 Nghe</button>` : "";
}
function bindListen(host, item) {
  const btn = host.querySelector("#q-listen");
  if (!btn) return;
  const label = () => {
    const left = LISTEN_MAX - (listenUsed[item.id] || 0);
    btn.textContent = left > 0 ? `🔊 Nghe (còn ${left} lượt)` : "🔇 Đã nghe đủ 2 lần";
    btn.disabled = left <= 0;
  };
  label();
  btn.addEventListener("click", () => {
    if ((listenUsed[item.id] || 0) >= LISTEN_MAX) return;
    listenUsed[item.id] = (listenUsed[item.id] || 0) + 1;
    btn.disabled = true;
    btn.textContent = "🔊 Đang đọc…";
    const speakScript = () => {
      if (!item.listen) { // no file and no script: don't use up a play
        listenUsed[item.id]--;
        btn.disabled = false;
        btn.textContent = "⚠️ Chưa có file nghe — báo cô nhé";
        return;
      }
      const lines = item.listen.slice();
      (function next() {
        if (!lines.length) { label(); return; }
        window.EQSpeak.speak(lines.shift(), () => setTimeout(next, 500));
      })();
    };
    if (!item.audio) return speakScript();
    // try <name>.wav, then <name>.mp3, then fall back to the browser voice
    const exts = [".wav", ".mp3"];
    (function tryFile() {
      if (!exts.length) return speakScript();
      const a = new Audio(item.audio + exts.shift());
      let failed = false;
      const fail = () => { if (!failed) { failed = true; tryFile(); } };
      a.addEventListener("ended", label);
      a.addEventListener("error", fail);
      a.play().catch(fail);
    })();
  });
}

function renderMcqItem(host, item, ctx) {
  const blank = `<span class="q-blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>`;
  const line = s => escapeHtml(s).replace("___", blank);
  host.innerHTML = `
    ${ctx.top}
    ${listenHtml(item)}
    ${item.pic ? `<img class="q-pic mt-pic" src="${item.pic}" alt="">` : ""}
    <p class="q-stem">${item.num}. ${line(item.q)}</p>
    ${item.a ? `<p class="q-stem mt-answer-line">${line(item.a)}</p>` : ""}
    ${optionsHtml(item.options, false, item.optPics)}`;
  const right = item.options[item.answer];
  const full = s => (s.includes("___") ? s.replace("___", right) : s);
  const question = item.optPics ? `${item.part.name} — câu ${item.num}` : (full(item.q) + (item.a ? " " + full(item.a) : "")).trim();
  bindListen(host, item);
  bindPick(host, chosen => ctx.ready(() => ({
    question,
    studentAnswer: `${LETTERS[chosen]}. ${item.options[chosen]}`,
    correctAnswer: `${LETTERS[item.answer]}. ${right}`,
    correct: chosen === item.answer,
  })));
}

// ============================================================
// Listen and complete — type the missing word (case, curly quotes and spaces ignored)
// ============================================================
function renderTypeItem(host, item, ctx) {
  const norm = t => String(t).toLowerCase().replace(/[‘’]/g, "'").replace(/[?.!,]+$/, "").replace(/\s+/g, " ").trim();
  const blank = `<span class="q-blank" id="q-blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>`;
  host.innerHTML = `
    ${ctx.top}
    ${listenHtml(item)}
    ${item.part.passage ? `<div class="book-dialogue"><div style="font-weight:800;text-align:center;margin-bottom:4px;">${escapeHtml(item.part.title || "")}</div>${escapeHtml(item.part.passage)}</div>` : ""}
    ${item.pic ? `<img class="q-pic mt-pic" src="${item.pic}" alt="">` : ""}
    <p class="q-stem">${item.num}. ${escapeHtml(item.q).replace("___", blank)}</p>
    <input type="text" class="mt-fix-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${escapeHtml(item.part.placeholder || "Gõ từ còn thiếu…")}">`;
  bindListen(host, item);
  const input = host.querySelector(".mt-fix-input");
  const blankEl = host.querySelector("#q-blank");
  input.addEventListener("input", () => {
    const typed = input.value.trim();
    if (blankEl) blankEl.textContent = typed || "\u00a0\u00a0\u00a0\u00a0\u00a0";
    if (!typed) return ctx.ready(null);
    ctx.ready(() => ({
      question: item.q.includes("___") ? item.q.replace("___", item.accept[0]) : `${item.q} → ${item.accept[0]}`,
      studentAnswer: typed,
      correctAnswer: item.accept[0],
      correct: item.accept.some(a => norm(a) === norm(typed)),
    }));
  });
}

// ============================================================
// Odd one out
// ============================================================
function renderOddItem(host, item, ctx) {
  host.innerHTML = `
    ${ctx.top}
    <p class="q-stem">${item.num}. ${escapeHtml(item.part.prompt || "Từ nào khác loại?")}</p>
    ${optionsHtml(item.options)}`;
  bindPick(host, chosen => ctx.ready(() => ({
    question: "Odd one out: " + item.options.map(plain).join(" / "),
    studentAnswer: `${LETTERS[chosen]}. ${plain(item.options[chosen])}`,
    correctAnswer: `${LETTERS[item.answer]}. ${plain(item.options[item.answer])}`,
    correct: chosen === item.answer,
  })));
}

// ============================================================
// Read and match — question + the same answer list every time
// ============================================================
function renderMatchItem(host, item, ctx) {
  host.innerHTML = `
    ${ctx.top}
    <p class="q-stem">${item.num}. ${escapeHtml(item.q)}</p>
    ${optionsHtml(item.options, true)}`;
  bindPick(host, chosen => ctx.ready(() => ({
    question: item.q,
    studentAnswer: `${LETTERS[chosen]}. ${item.options[chosen]}`,
    correctAnswer: `${LETTERS[item.answer]}. ${item.options[item.answer]}`,
    correct: chosen === item.answer,
  })));
}

// ============================================================
// Passage / dialogue — fill a blank from the box ({n} in the text) or True/False
// ============================================================
const passagePicked = {}; // "part-blank" -> the word the student chose (shown in later questions)
function renderPassageItem(host, item, ctx) {
  const part = item.part;
  const text = escapeHtml(part.passage).replace(/\{(\d+)\}/g, (m, n) => {
    n = Number(n);
    if (n === 0) return `<u><b>(0) ${escapeHtml(part.example)}</b></u>`;
    if (n === item.blank) return `<b>(${n})</b> <span class="q-blank" id="q-blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>`;
    const f = passagePicked[part.key + "-" + n];
    return f ? `<b>(${n})</b> <span style="color:#5b7cfa;font-weight:800;">${escapeHtml(f)}</span>`
             : `<b>(${n})</b> <span style="color:#aaa;letter-spacing:1px;">______</span>`;
  }).replace(/\n/g, "<br>");
  const boxHtml = part.box ? `<div class="mt-box">${part.box.map(w => `<span class="${part.example && w === part.example ? "used" : ""}">${escapeHtml(w)}</span>`).join("")}</div>` : "";
  const prompt = item.blank ? `Chỗ trống (${item.blank}) điền từ nào?` : `${item.num}. ${escapeHtml(item.q)}`;
  host.innerHTML = `
    ${ctx.top}
    ${boxHtml}
    <div class="book-dialogue"><div style="font-weight:800;text-align:center;margin-bottom:4px;">${escapeHtml(part.title)}</div>${text}</div>
    <p class="q-stem" style="margin-top:12px;">${prompt}</p>
    ${optionsHtml(item.options)}`;
  bindPick(host, chosen => {
    const blankEl = host.querySelector("#q-blank");
    if (blankEl) blankEl.textContent = item.options[chosen];
    ctx.ready(() => {
      if (item.blank) passagePicked[part.key + "-" + item.blank] = item.options[chosen];
      return {
        question: item.blank ? `${part.title} — chỗ trống (${item.blank})` : item.q,
        studentAnswer: item.options[chosen],
        correctAnswer: item.options[item.answer],
        correct: chosen === item.answer,
      };
    });
  });
}

// ============================================================
// Underline and correct the mistakes — tap the wrong word, then pick the correction
// ============================================================
function renderFixItem(host, item, ctx) {
  const words = item.sentence.split(/\s+/);
  const bare = w => w.replace(/[?.!,]$/, "");
  // so sánh không phân biệt hoa/thường, dấu nháy cong/thẳng, khoảng trắng thừa, dấu câu cuối
  const norm = t => String(t).toLowerCase().replace(/[‘’]/g, "'").replace(/[?.!,]+$/, "").replace(/\s+/g, " ").trim();
  host.innerHTML = `
    ${ctx.top}
    <p class="q-stem">${item.num}.</p>
    <div class="mt-fix-sentence">
      ${words.map((w, i) => `<button type="button" class="mt-fix-word" data-i="${i}">${escapeHtml(w)}</button>`).join(" ")}
    </div>
    <p class="q-vi" style="margin-top:10px;">① Chạm vào từ sai &nbsp; ② Gõ từ sửa đúng vào ô dưới:</p>
    <input type="text" class="mt-fix-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ từ đúng…">`;
  const input = host.querySelector(".mt-fix-input");
  let pickedWord = -1;
  function update() {
    const typed = input.value.trim();
    if (pickedWord < 0 || !typed) return ctx.ready(null);
    ctx.ready(() => ({
      question: item.sentence,
      studentAnswer: `${bare(words[pickedWord])} → ${typed}`,
      correctAnswer: `${bare(words[item.wrong])} → ${item.fixTo}`,
      correct: pickedWord === item.wrong && (norm(typed) === norm(item.fixTo) || norm(typed) === norm(item.correct)),
    }));
  }
  host.querySelectorAll(".mt-fix-word").forEach(b => b.addEventListener("click", () => {
    pickSound();
    pickedWord = Number(b.dataset.i);
    host.querySelectorAll(".mt-fix-word").forEach(x => x.classList.toggle("picked", x === b));
    update();
    input.focus();
  }));
  input.addEventListener("input", update);
}

// ============================================================
// Reorder the words — tap words in order; the end mark (? / .) stays at the end
// ============================================================
function renderOrderItem(host, item, ctx) {
  const answerText = item.full || item.answer.join(" ") + item.end;
  const shuffled = shuffleNotSame(item.given.map((en, idx) => ({ en, origIdx: idx })));
  host.innerHTML = `
    ${ctx.top}
    <p class="q-stem">${item.num}. ${escapeHtml(item.given.join(" / "))} / ${item.end}</p>
    <div class="sentence-answer-strip" id="order-strip"></div>
    <div class="sentence-chunks" id="order-pool">
      ${shuffled.map(c => `<div class="sentence-chunk" data-orig="${c.origIdx}">${escapeHtml(c.en)}</div>`).join("")}
    </div>
    <div class="fitb-row" style="margin-top:12px;">
      <button class="btn btn-secondary btn-sm" id="order-reset">Xếp lại từ đầu</button>
    </div>`;
  const strip = host.querySelector("#order-strip");
  const pool = host.querySelector("#order-pool");
  let placed = [];
  function update() {
    if (placed.length < item.given.length) return ctx.ready(null);
    const built = placed.map(c => c.en).join(" ") + item.end;
    const right = placed.map(c => c.en).join(" ") === item.answer.join(" ");
    ctx.ready(() => ({ question: answerText, studentAnswer: built, correctAnswer: answerText, correct: right }));
  }
  function renderStrip() {
    strip.innerHTML = placed.map(p => `<div class="sentence-chunk placed" data-orig="${p.origIdx}" title="Chạm để bỏ ra">${escapeHtml(p.en)}</div>`).join("") +
      `<span class="mt-endmark">${item.end}</span>`;
    strip.querySelectorAll(".sentence-chunk.placed").forEach(el => el.addEventListener("click", () => {
      const origIdx = Number(el.dataset.orig);
      placed = placed.filter(p => p.origIdx !== origIdx);
      const poolEl = pool.querySelector(`.sentence-chunk[data-orig="${origIdx}"]`);
      poolEl && poolEl.classList.remove("used");
      renderStrip();
    }));
    update();
  }
  renderStrip();
  pool.querySelectorAll(".sentence-chunk").forEach(el => el.addEventListener("click", () => {
    if (el.classList.contains("used")) return;
    const origIdx = Number(el.dataset.orig);
    pickSound();
    placed.push({ origIdx, en: item.given[origIdx] });
    el.classList.add("used");
    renderStrip();
  }));
  host.querySelector("#order-reset").addEventListener("click", () => {
    placed = [];
    pool.querySelectorAll(".sentence-chunk").forEach(c => c.classList.remove("used"));
    renderStrip();
  });
}

const RENDERERS = { type: renderTypeItem, mcq: renderMcqItem, odd: renderOddItem, match: renderMatchItem, passage: renderPassageItem, fix: renderFixItem, order: renderOrderItem };

// ============================================================
// Result: số câu đúng / sai, điểm /10, từng câu em chọn gì – đáp án đúng – giải thích
// ============================================================
function resultHtml() {
  const total = eqTotalItems();
  const answered = Object.keys(eqAnswers).length;
  const right = Object.values(eqAnswers).filter(a => a.correct).length;
  const wrong = answered - right;
  const score = right * POINT;
  const missing = total - answered;
  const rows = EXAM.parts.map(p => `
    <h4 class="mt-res-part">${p.roman}. ${escapeHtml(p.name)}</h4>
    ${p.items.map(it => {
      const a = eqAnswers[it.id];
      if (!a) return `<div class="mt-res-row miss"><b>${it.num}.</b> Chưa làm</div>`;
      return `<div class="mt-res-row ${a.correct ? "ok" : "no"}">
        <div><b>${it.num}.</b> ${a.correct ? "✓" : "✗"} ${escapeHtml(a.question)}</div>
        <div class="mt-res-ans">Em chọn: <b>${escapeHtml(a.studentAnswer)}</b>${a.correct ? "" : ` &nbsp;·&nbsp; Đáp án đúng: <b>${escapeHtml(a.correctAnswer)}</b>`}</div>
        ${it.explain && !a.correct ? `<div class="mt-res-ex">Giải thích: ${escapeHtml(it.explain)}</div>` : ""}
      </div>`;
    }).join("")}`).join("");
  return `
    <div class="mt-result">
      <div class="mt-score-big">${fmt(score)}<span>/10 điểm</span></div>
      <div class="mt-count"><span class="ok">✓ Đúng: ${right} câu</span><span class="no">✗ Sai: ${wrong} câu</span>${missing ? `<span>Chưa làm: ${missing}</span>` : ""}</div>
      <p style="color:#666;font-size:.9rem;margin:6px 0 0;">Tổng ${total} câu · mỗi câu ${pointLabel()} điểm</p>
    </div>
    ${writingHtml()}
    <div class="mt-res-list">${rows}</div>`;
}

// Writing Task 2 — không tính điểm: em tự viết, có thể xem bài tham khảo. Bản nháp chỉ giữ trên máy em.
const WRITING_DRAFT_KEY = "eq-g4-final" + EXAM_NUM + "-writing";
function writingHtml() {
  const w = EXAM.writing;
  if (!w) return "";
  let draft = "";
  try { draft = localStorage.getItem(WRITING_DRAFT_KEY) || ""; } catch (e) {}
  return `
    <div class="runner-card mt-writing" style="margin:0 0 16px;">
      <p class="eq-instruction">${escapeHtml(w.label || "Writing · Task 2")}. ${escapeHtml(w.title)} <span style="font-weight:600;color:#555;">(Không tính điểm — em tự viết nhé.)</span></p>
      <p style="margin:0 0 4px;font-weight:700;">${escapeHtml(w.intro || "Use the questions below to help you:")}</p>
      <ul style="margin:0 0 10px 18px;">${w.questions.map(q => `<li>${escapeHtml(q)}</li>`).join("")}</ul>
      <textarea class="mt-fix-input mt-writing-input" rows="6" style="max-width:100%;resize:vertical;" placeholder="${escapeHtml(w.placeholder || "Viết câu trả lời bằng tiếng Anh…")}">${escapeHtml(draft)}</textarea>
      <button type="button" class="q-listen-btn mt-writing-sample-btn" style="margin-top:10px;">Xem bài viết tham khảo</button>
      <p class="mt-writing-sample book-dialogue" style="display:none;">${escapeHtml(w.sample).replace(/\n/g, "<br>")}</p>
    </div>`;
}
function bindWriting(host) {
  const ta = host.querySelector(".mt-writing-input");
  ta && ta.addEventListener("input", () => { try { localStorage.setItem(WRITING_DRAFT_KEY, ta.value); } catch (e) {} });
  const btn = host.querySelector(".mt-writing-sample-btn");
  btn && btn.addEventListener("click", () => {
    const box = host.querySelector(".mt-writing-sample");
    const open = box.style.display === "none";
    box.style.display = open ? "block" : "none";
    btn.textContent = open ? "Ẩn bài viết tham khảo" : "Xem bài viết tham khảo";
  });
}

function showPartDone(host, part, isLast) {
  window.EQMascot && window.EQMascot.show("mascot-box", isLast ? "complete_unit" : "complete_exercise");
  host.innerHTML = `
    <div class="stage-complete">
      <div class="badge-circle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <h3>Xong rồi!</h3>
      <p>${isLast ? `Em đã làm xong Đề ${EXAM_NUM}. Đây là kết quả của em:` : `Em đã làm xong phần ${part.roman}.`}</p>
      ${isLast ? "" : `<button type="button" class="btn btn-primary section-next-btn" style="margin-top:14px;">Sang phần sau →</button>`}
    </div>
    ${isLast ? resultHtml() : ""}`;
  if (isLast) bindWriting(host);
  const btn = host.querySelector(".section-next-btn");
  btn && btn.addEventListener("click", () => {
    const idx = EXAM.parts.indexOf(part);
    switchPanel("panel-" + EXAM.parts[idx + 1].key);
  });
}

// A part already handed in: bài kiểm tra chỉ làm một lần — show the note (and the result once everything is done)
function showLocked(host) {
  const allDone = EXAM.parts.every(p => p.items.every(it => eqAnswers[it.id]));
  host.innerHTML = `<p class="mt-locked">🔒 Em đã nộp phần này rồi. Bài kiểm tra chỉ làm một lần.</p>` +
    (allDone ? resultHtml() : "");
  if (allDone) bindWriting(host);
}

// ============================================================
// Parts → tabs + panels (built right away, before section-lock.js runs)
// ============================================================
// Each question gets a key unique in the page: "<part key>-<n>" (choose-1, odd-1, order-1, fix-1…)
let runningNum = 0;
EXAM.parts.forEach(part => {
  part.items.forEach((it, idx) => {
    it.id = `${part.key}-${idx + 1}`;
    it.num = EXAM.continuousNum ? ++runningNum : idx + 1;
    it.part = part;
    if (part.type === "match") it.options = part.answersList;
  });
});

(function buildPage() {
  const row = document.getElementById("eq-crumb-row");
  const panels = document.getElementById("mt-panels");
  row.innerHTML = EXAM.parts.map((p, i) =>
    `<button class="eq-crumb" data-target="panel-${p.key}"><span class="eq-crumb-num">${i + 1}</span>${p.roman}. ${escapeHtml(p.name)}</button>`).join("");
  panels.innerHTML = EXAM.parts.map(p => `
    <div class="ex-panel" id="panel-${p.key}">
      <div class="runner-card">
        <p class="eq-instruction">${p.roman}. ${escapeHtml(p.name)}. <span style="font-weight:600;color:#555;">${escapeHtml(p.instruction)}</span></p>
        <div id="${p.key}-wrap"></div>
      </div>
    </div>`).join("");
  document.getElementById("exam-meta").textContent =
    `${eqTotalItems()} câu · mỗi câu ${pointLabel()} điểm · tổng 10 điểm`;
})();

const startedPanels = new Set();
function switchPanel(targetId) {
  document.querySelectorAll(".ex-panel").forEach(p => p.classList.toggle("active", p.id === targetId));
  document.querySelectorAll(".eq-crumb").forEach(c => c.classList.toggle("active", c.dataset.target === targetId));
  const part = EXAM.parts.find(p => "panel-" + p.key === targetId);
  const host = document.getElementById(part.key + "-wrap");
  const handedIn = part.items.every(it => eqAnswers[it.id]);
  if (handedIn || (window.EQSectionLock && window.EQSectionLock.isReviewing())) {
    // keep the result card the student has just reached; otherwise show the lock note
    if (!host.querySelector(".mt-result")) showLocked(host);
  } else if (!startedPanels.has(targetId)) {
    startedPanels.add(targetId);
    const isLast = EXAM.parts[EXAM.parts.length - 1] === part;
    runPart(host, part, () => showPartDone(host, part, isLast));
  }
  const row = document.getElementById("eq-crumb-row");
  window.scrollTo({ top: row.offsetTop - 90, behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", () => {
  document.title = `Đề ${EXAM_NUM} · Kiểm tra cuối HK1 · English Quest`;
  document.getElementById("exam-title").textContent = `Đề kiểm tra cuối học kỳ 1 (Đề ${EXAM_NUM})`;
  document.querySelectorAll(".mt-switch a").forEach(a => a.classList.toggle("active", a.dataset.de === String(EXAM_NUM)));

  eqStudent = window.EQStudent ? window.EQStudent.confirmStudent() : "";
  if (window.EQResults && eqStudent) {
    window.EQResults.markInProgress({ student: eqStudent, unitId: UNIT_ID, unitLabel: UNIT_LABEL, section: "exercises" }).catch(() => {});
  }
  document.querySelectorAll(".eq-crumb").forEach(c => c.addEventListener("click", () => switchPanel(c.dataset.target)));
  // Wait until section-lock.js knows what was already handed in (it opens the next unfinished part itself)
  (function startWhenReady() {
    if (document.body.classList.contains("section-lock-loading")) { setTimeout(startWhenReady, 100); return; }
    if (!document.querySelector(".ex-panel.active")) switchPanel("panel-" + EXAM.parts[0].key);
  })();
});
