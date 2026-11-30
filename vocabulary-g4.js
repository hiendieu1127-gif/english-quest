// ============================================================
// Vocabulary (Khối 4) — interactive learning path
// Same engine as vocabulary.js (Grade 5) — only VOCAB_UNITS_G4 data
// and the localStorage key differ, so Grade 4 progress never mixes
// with other grades.
// Deep link: vocabulary-g4.html?unit=g4-unit1 opens that unit directly.
//
// NOTE: VOCAB_UNITS_G4 uses `var` (not `const`) so it becomes a real
// `window` property — teacher-dashboard.js auto-discovers every grade's
// catalog this way. The engine below is wrapped in (function(){ ... })()
// so it never clashes with vocabulary.js / vocabulary-g7.js when the
// Dashboard loads all grades on one page.
// ============================================================

var VOCAB_UNITS_G4 = [
  {
    id: "g4-unit1",
    number: 1,
    title: "My Friends",
    subtitle: "Global Success 4 · New Vocabulary",
    
    words: [
      // Tap Pairs — words, phrases & questions (Lesson 1–3)
      { id: "g4u1-friend", en: "friend", vi: "bạn", group: "words", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u1-new-friend", en: "new friend", vi: "bạn mới", group: "words", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u1-friendly", en: "friendly", vi: "thân thiện", group: "words", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u1-nine-years-old", en: "nine years old", vi: "9 tuổi", group: "words", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u1-q-you", en: "Where are you from?", vi: "Bạn đến từ đâu?", stages: ["tap-pairs"] },
      { id: "g4u1-q-he", en: "Where's he from?", vi: "Cậu ấy đến từ đâu?", stages: ["tap-pairs"] },
      { id: "g4u1-q-she", en: "Where's she from?", vi: "Cô ấy đến từ đâu?", stages: ["tap-pairs"] },
      { id: "g4u1-q-who", en: "Who's that?", vi: "Đó là ai?", stages: ["tap-pairs"] },

      // Picture Matching + Multiple Choice — 8 countries (flag photos)
      { id: "g4u1-viet-nam", en: "Viet Nam", vi: "Việt Nam", group: "countries", icon: "img/vocab-g4-u1-viet-nam.jpg", stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u1-britain", en: "Britain", vi: "nước Anh", group: "countries", icon: "img/vocab-g4-u1-britain.jpg", stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u1-america", en: "America", vi: "nước Mỹ", group: "countries", icon: "img/vocab-g4-u1-america.jpg", stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u1-australia", en: "Australia", vi: "nước Úc", group: "countries", icon: "img/vocab-g4-u1-australia.jpg", stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u1-singapore", en: "Singapore", vi: "Singapore", group: "countries", icon: "img/vocab-g4-u1-singapore.jpg", stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u1-malaysia", en: "Malaysia", vi: "Malaysia", group: "countries", icon: "img/vocab-g4-u1-malaysia.jpg", stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u1-thailand", en: "Thailand", vi: "Thái Lan", group: "countries", icon: "img/vocab-g4-u1-thailand.jpg", stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u1-japan", en: "Japan", vi: "Nhật Bản", group: "countries", icon: "img/vocab-g4-u1-japan.jpg", stages: ["picture-matching", "multiple-choice"] },

      // Missing Word + Sentence Shuffle — question & answer patterns (every blank is different)
      { id: "g4u1-s-where-you", en: "Where are you from?", vi: "Bạn đến từ đâu?", example: "Where are you from?", blank: "you", viFull: "Bạn đến từ đâu?", viBlanked: "___ đến từ đâu?", stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u1-s-im-from", en: "I'm from Viet Nam.", vi: "Mình đến từ Việt Nam.", example: "I'm from Viet Nam.", blank: "Viet Nam", viFull: "Mình đến từ Việt Nam.", viBlanked: "Mình đến từ ___.", chunks: ["I'm", "from", "Viet Nam."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u1-s-where-he", en: "Where's he from?", vi: "Cậu ấy đến từ đâu?", example: "Where's he from?", blank: "from", viFull: "Cậu ấy đến từ đâu?", viBlanked: "Cậu ấy đến ___ đâu?", stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u1-s-hes-from", en: "He's from Singapore.", vi: "Cậu ấy đến từ Singapore.", example: "He's from Singapore.", blank: "Singapore", viFull: "Cậu ấy đến từ Singapore.", viBlanked: "Cậu ấy đến từ ___.", stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u1-s-where-she", en: "Where's she from?", vi: "Cô ấy đến từ đâu?", example: "Where's she from?", blank: "Where's", viFull: "Cô ấy đến từ đâu?", viBlanked: "Cô ấy đến từ ___?", stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u1-s-shes-from", en: "She's from Japan.", vi: "Cô ấy đến từ Nhật Bản.", example: "She's from Japan.", blank: "Japan", viFull: "Cô ấy đến từ Nhật Bản.", viBlanked: "Cô ấy đến từ ___.", stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u1-s-who", en: "Who's that?", vi: "Đó là ai?", example: "Who's that?", blank: "Who's", viFull: "Đó là ai?", viBlanked: "Đó là ___?", stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u1-s-new-friend", en: "It's my new friend.", vi: "Đó là bạn mới của mình.", example: "It's my new friend.", blank: "new", viFull: "Đó là bạn mới của mình.", viBlanked: "Đó là bạn ___ của mình.", stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u1-s-friendly", en: "They are friendly.", vi: "Họ rất thân thiện.", example: "They are friendly.", blank: "friendly", viFull: "Họ rất thân thiện.", viBlanked: "Họ rất ___.", stages: ["missing-word", "sentence-shuffle"] },
    ],
  },
  {
    id: "g4-unit2",
    number: 2,
    title: "Time And Daily Routines",
    subtitle: "Global Success 4 · New Vocabulary",

    words: [
      // Daily routines — Tap Pairs + Multiple Choice (+ Picture Matching when a photo exists)
      { id: "g4u2-get-up", en: "get up", vi: "thức dậy", group: "routines", icon: "img/vocab-g4-u2-get-up.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u2-have-breakfast", en: "have breakfast", vi: "ăn sáng", group: "routines", icon: "img/vocab-g4-u2-have-breakfast.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u2-go-to-school", en: "go to school", vi: "đi học", group: "routines", icon: "img/vocab-g4-u2-go-to-school.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u2-go-to-bed", en: "go to bed", vi: "đi ngủ", group: "routines", icon: "img/vocab-g4-u2-go-to-bed.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u2-have-lunch", en: "have lunch", vi: "ăn trưa", group: "routines", icon: "img/vocab-g4-u2-have-lunch.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u2-have-dinner", en: "have dinner", vi: "ăn tối", group: "routines", icon: "img/vocab-g4-u2-have-dinner.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u2-do-homework", en: "do my homework", vi: "làm bài tập về nhà", group: "routines", icon: "img/vocab-g4-u2-do-my-homework.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u2-clean-teeth", en: "clean my teeth", vi: "đánh răng", group: "routines", icon: "img/vocab-g4-u2-clean-my-teeth.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u2-wash-face", en: "wash my face", vi: "rửa mặt", group: "routines", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u2-q-time", en: "What time is it?", vi: "Mấy giờ rồi?", stages: ["tap-pairs"] },
      { id: "g4u2-break", en: "Let's have a break.", vi: "Mình nghỉ giải lao nhé.", stages: ["tap-pairs"] },

      // Times — the "picture" is a digital clock drawn in code (no image file needed)
      { id: "g4u2-six-oclock", en: "six o'clock", vi: "6 giờ", group: "times", clock: "6:00", ampm: "AM", stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u2-six-fifteen", en: "six fifteen", vi: "6 giờ 15", group: "times", clock: "6:15", ampm: "AM", stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u2-six-thirty", en: "six thirty", vi: "6 giờ 30", group: "times", clock: "6:30", ampm: "PM", stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u2-six-forty-five", en: "six forty-five", vi: "6 giờ 45", group: "times", clock: "6:45", ampm: "PM", stages: ["picture-matching", "multiple-choice"] },

      // Sentences — Missing Word + Sentence Shuffle
      { id: "g4u2-s-time", en: "What time is it?", vi: "Mấy giờ rồi?", example: "What time is it?", blank: "time", viFull: "Mấy giờ rồi?", viBlanked: "Mấy ___ rồi?", chunks: ["What", "time", "is", "it?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u2-s-eight-thirty", en: "It's eight thirty.", vi: "Bây giờ là 8 giờ 30.", example: "It's eight thirty.", blank: "eight thirty", viFull: "Bây giờ là 8 giờ 30.", viBlanked: "Bây giờ là ___.", chunks: ["It's", "eight thirty."], stages: ["missing-word"] },
      { id: "g4u2-s-break", en: "Let's have a break.", vi: "Mình nghỉ giải lao nhé.", example: "Let's have a break.", blank: "break", viFull: "Mình nghỉ giải lao nhé.", viBlanked: "Mình nghỉ ___ nhé.", chunks: ["Let's", "have", "a break."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u2-s-q-get-up", en: "What time do you get up?", vi: "Bạn thức dậy lúc mấy giờ?", example: "What time do you get up?", blank: "get up", viFull: "Bạn thức dậy lúc mấy giờ?", viBlanked: "Bạn ___ lúc mấy giờ?", chunks: ["What time", "do", "you", "get up?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u2-s-get-up", en: "I get up at six o'clock.", vi: "Mình thức dậy lúc 6 giờ.", example: "I get up at six o'clock.", blank: "six o'clock", viFull: "Mình thức dậy lúc 6 giờ.", viBlanked: "Mình thức dậy lúc ___.", chunks: ["I", "get up", "at", "six o'clock."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u2-s-breakfast", en: "I have breakfast at six fifteen.", vi: "Mình ăn sáng lúc 6 giờ 15.", example: "I have breakfast at six fifteen.", blank: "have breakfast", viFull: "Mình ăn sáng lúc 6 giờ 15.", viBlanked: "Mình ___ lúc 6 giờ 15.", chunks: ["I", "have breakfast", "at", "six fifteen."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u2-s-school", en: "I go to school at six thirty.", vi: "Mình đi học lúc 6 giờ 30.", example: "I go to school at six thirty.", blank: "go to school", viFull: "Mình đi học lúc 6 giờ 30.", viBlanked: "Mình ___ lúc 6 giờ 30.", chunks: ["I", "go to school", "at", "six thirty."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u2-s-bed", en: "I go to bed at nine forty-five.", vi: "Mình đi ngủ lúc 9 giờ 45.", example: "I go to bed at nine forty-five.", blank: "go to bed", viFull: "Mình đi ngủ lúc 9 giờ 45.", viBlanked: "Mình ___ lúc 9 giờ 45.", chunks: ["I", "go to bed", "at", "nine forty-five."], stages: ["missing-word", "sentence-shuffle"] },
    ],
  },
  {
    id: "g4-unit3",
    number: 3,
    title: "My Week",
    subtitle: "Global Success 4 · New Vocabulary",

    words: [
      // Days of the week — Picture Matching shows the Vietnamese day and 3 English words to pick from (textMatch, no image needed)
      { id: "g4u3-monday", en: "Monday", vi: "thứ Hai", group: "days", textMatch: true, stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u3-tuesday", en: "Tuesday", vi: "thứ Ba", group: "days", textMatch: true, stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u3-wednesday", en: "Wednesday", vi: "thứ Tư", group: "days", textMatch: true, stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u3-thursday", en: "Thursday", vi: "thứ Năm", group: "days", textMatch: true, stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u3-friday", en: "Friday", vi: "thứ Sáu", group: "days", textMatch: true, stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u3-saturday", en: "Saturday", vi: "thứ Bảy", group: "days", textMatch: true, stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u3-sunday", en: "Sunday", vi: "Chủ nhật", group: "days", textMatch: true, stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u3-today", en: "today", vi: "hôm nay", group: "words", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u3-week", en: "week", vi: "tuần", group: "words", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u3-weekend", en: "at the weekend", vi: "vào cuối tuần", group: "words", stages: ["tap-pairs", "multiple-choice"] },

      // Weekly activities — Tap Pairs + Multiple Choice
      { id: "g4u3-study-school", en: "study at school", vi: "học ở trường", group: "activities", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u3-do-housework", en: "do housework", vi: "làm việc nhà", group: "activities", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u3-listen-music", en: "listen to music", vi: "nghe nhạc", group: "activities", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u3-go-school", en: "go to school", vi: "đi học", group: "activities", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u3-stay-home", en: "stay at home", vi: "ở nhà", group: "activities", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u3-q-day", en: "What day is it today?", vi: "Hôm nay là thứ mấy?", stages: ["tap-pairs"] },
      { id: "g4u3-q-do", en: "What do you do on Mondays?", vi: "Bạn làm gì vào các ngày thứ Hai?", stages: ["tap-pairs"] },

      // Sentences — Missing Word + Sentence Shuffle (every blank is different)
      { id: "g4u3-s-q-day", en: "What day is it today?", vi: "Hôm nay là thứ mấy?", example: "What day is it today?", blank: "day", viFull: "Hôm nay là thứ mấy?", viBlanked: "Hôm nay là ___ mấy?", chunks: ["What", "day", "is it", "today?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u3-s-monday", en: "It's Monday.", vi: "Hôm nay là thứ Hai.", example: "It's Monday.", blank: "Monday", viFull: "Hôm nay là thứ Hai.", viBlanked: "Hôm nay là ___.", chunks: ["It's", "Monday."], stages: ["missing-word"] },
      { id: "g4u3-s-today", en: "Today is Friday.", vi: "Hôm nay là thứ Sáu.", example: "Today is Friday.", blank: "Today", viFull: "Hôm nay là thứ Sáu.", viBlanked: "___ là thứ Sáu.", chunks: ["Today", "is", "Friday."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u3-s-q-do", en: "What do you do on Tuesdays?", vi: "Bạn làm gì vào các ngày thứ Ba?", example: "What do you do on Tuesdays?", blank: "Tuesdays", viFull: "Bạn làm gì vào các ngày thứ Ba?", viBlanked: "Bạn làm gì vào các ngày ___?", chunks: ["What", "do you do", "on", "Tuesdays?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u3-s-study", en: "I study at school.", vi: "Mình học ở trường.", example: "I study at school.", blank: "study", viFull: "Mình học ở trường.", viBlanked: "Mình ___ ở trường.", chunks: ["I", "study", "at school."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u3-s-housework", en: "I do housework on Saturdays.", vi: "Mình làm việc nhà vào các ngày thứ Bảy.", example: "I do housework on Saturdays.", blank: "housework", viFull: "Mình làm việc nhà vào các ngày thứ Bảy.", viBlanked: "Mình làm ___ vào các ngày thứ Bảy.", chunks: ["I", "do housework", "on", "Saturdays."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u3-s-music", en: "I listen to music on Sundays.", vi: "Mình nghe nhạc vào các ngày Chủ nhật.", example: "I listen to music on Sundays.", blank: "listen", viFull: "Mình nghe nhạc vào các ngày Chủ nhật.", viBlanked: "Mình ___ nhạc vào các ngày Chủ nhật.", chunks: ["I", "listen to music", "on", "Sundays."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u3-s-go-school", en: "I go to school from Monday to Friday.", vi: "Mình đi học từ thứ Hai đến thứ Sáu.", example: "I go to school from Monday to Friday.", blank: "go", viFull: "Mình đi học từ thứ Hai đến thứ Sáu.", viBlanked: "Mình ___ học từ thứ Hai đến thứ Sáu.", chunks: ["I", "go to school", "from Monday", "to Friday."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u3-s-weekend", en: "I stay at home at the weekend.", vi: "Mình ở nhà vào cuối tuần.", example: "I stay at home at the weekend.", blank: "weekend", viFull: "Mình ở nhà vào cuối tuần.", viBlanked: "Mình ở nhà vào ___.", chunks: ["I", "stay at home", "at", "the weekend."], stages: ["missing-word", "sentence-shuffle"] },
    ],
  },
  {
    id: "g4-unit4",
    number: 4,
    title: "My Birthday Party",
    subtitle: "Global Success 4 · New Vocabulary",

    words: [
      // Months — Picture Matching shows the Vietnamese month and 3 English words to pick from (textMatch, no image needed)
      { id: "g4u4-january", en: "January", vi: "tháng Một", group: "months", textMatch: true, stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u4-february", en: "February", vi: "tháng Hai", group: "months", textMatch: true, stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u4-march", en: "March", vi: "tháng Ba", group: "months", textMatch: true, stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u4-april", en: "April", vi: "tháng Tư", group: "months", textMatch: true, stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u4-may", en: "May", vi: "tháng Năm", group: "months", textMatch: true, stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u4-june", en: "June", vi: "tháng Sáu", group: "months", textMatch: true, stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u4-july", en: "July", vi: "tháng Bảy", group: "months", textMatch: true, stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u4-august", en: "August", vi: "tháng Tám", group: "months", textMatch: true, stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u4-september", en: "September", vi: "tháng Chín", group: "months", textMatch: true, stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u4-october", en: "October", vi: "tháng Mười", group: "months", textMatch: true, stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u4-november", en: "November", vi: "tháng Mười Một", group: "months", textMatch: true, stages: ["picture-matching", "multiple-choice"] },
      { id: "g4u4-december", en: "December", vi: "tháng Mười Hai", group: "months", textMatch: true, stages: ["picture-matching", "multiple-choice"] },

      // Party food & drinks (photos) + words — Tap Pairs + Picture Matching + Multiple Choice
      { id: "g4u4-chips", en: "some chips", vi: "một ít khoai tây chiên", group: "food", icon: "img/vocab-g4-u4-chips.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u4-grapes", en: "some grapes", vi: "một ít nho", group: "food", icon: "img/vocab-g4-u4-grapes.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u4-jam", en: "some jam", vi: "một ít mứt", group: "food", icon: "img/vocab-g4-u4-jam.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u4-lemonade", en: "some lemonade", vi: "một ít nước chanh", group: "food", icon: "img/vocab-g4-u4-lemonade.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u4-water", en: "some water", vi: "một ít nước", group: "food", icon: "img/vocab-g4-u4-water.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u4-juice", en: "some juice", vi: "một ít nước trái cây", group: "food", icon: "img/vocab-g4-u4-juice.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u4-birthday", en: "birthday", vi: "sinh nhật", group: "words", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u4-party", en: "birthday party", vi: "bữa tiệc sinh nhật", group: "words", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u4-hat", en: "hat", vi: "cái mũ", group: "words", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u4-q-when", en: "When's your birthday?", vi: "Sinh nhật của bạn là khi nào?", stages: ["tap-pairs"] },
      { id: "g4u4-q-eat", en: "What do you want to eat?", vi: "Bạn muốn ăn gì?", stages: ["tap-pairs"] },

      // Sentences — Missing Word + Sentence Shuffle (every blank is different, and no two blanks fit the same sentence)
      { id: "g4u4-s-doing", en: "What are you doing?", vi: "Bạn đang làm gì vậy?", example: "What are you doing?", blank: "doing", viFull: "Bạn đang làm gì vậy?", viBlanked: "Bạn đang ___ gì vậy?", chunks: ["What", "are you", "doing?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u4-s-hat", en: "I'm making a hat for my birthday party.", vi: "Mình đang làm một cái mũ cho bữa tiệc sinh nhật của mình.", example: "I'm making a hat for my birthday party.", blank: "hat", viFull: "Mình đang làm một cái mũ cho bữa tiệc sinh nhật của mình.", viBlanked: "Mình đang làm một cái ___ cho bữa tiệc sinh nhật của mình.", chunks: ["I'm making", "a hat", "for", "my birthday party."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u4-s-when", en: "When's your birthday?", vi: "Sinh nhật của bạn là khi nào?", example: "When's your birthday?", blank: "When's", viFull: "Sinh nhật của bạn là khi nào?", viBlanked: "Sinh nhật của bạn là ___?", chunks: ["When's", "your", "birthday?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u4-s-may", en: "It's in May.", vi: "Vào tháng Năm.", example: "It's in May.", blank: "May", viFull: "Vào tháng Năm.", viBlanked: "Vào ___.", chunks: ["It's", "in", "May."], stages: ["missing-word"] },
      { id: "g4u4-s-january", en: "My birthday's in January.", vi: "Sinh nhật của mình vào tháng Một.", example: "My birthday's in January.", blank: "birthday's", viFull: "Sinh nhật của mình vào tháng Một.", viBlanked: "___ của mình vào tháng Một.", chunks: ["My birthday's", "in", "January."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u4-s-happy", en: "Happy birthday, Lucy!", vi: "Chúc mừng sinh nhật, Lucy!", example: "Happy birthday, Lucy!", blank: "Happy", viFull: "Chúc mừng sinh nhật, Lucy!", viBlanked: "___ sinh nhật, Lucy!", chunks: ["Happy", "birthday,", "Lucy!"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u4-s-eat", en: "What do you want to eat?", vi: "Bạn muốn ăn gì?", example: "What do you want to eat?", blank: "eat", viFull: "Bạn muốn ăn gì?", viBlanked: "Bạn muốn ___ gì?", chunks: ["What", "do you want", "to eat?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u4-s-jam", en: "I want some jam.", vi: "Mình muốn một ít mứt.", example: "I want some jam.", blank: "jam", viFull: "Mình muốn một ít mứt.", viBlanked: "Mình muốn một ít ___.", chunks: ["I", "want", "some jam."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u4-s-drink", en: "What do you want to drink?", vi: "Bạn muốn uống gì?", example: "What do you want to drink?", blank: "What", viFull: "Bạn muốn uống gì?", viBlanked: "Bạn muốn uống ___?", chunks: ["What", "do you want", "to drink?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u4-s-juice", en: "I want some juice.", vi: "Mình muốn một ít nước trái cây.", example: "I want some juice.", blank: "want", viFull: "Mình muốn một ít nước trái cây.", viBlanked: "Mình ___ một ít nước trái cây.", chunks: ["I", "want", "some juice."], stages: ["missing-word", "sentence-shuffle"] },
    ],
  },
  {
    id: "g4-unit5",
    number: 5,
    title: "Things We Can Do",
    subtitle: "Global Success 4 · New Vocabulary",

    words: [
      // Activities with photos — Tap Pairs + Picture Matching + Multiple Choice
      { id: "g4u5-fly-kite", en: "fly a kite", vi: "thả diều", group: "activities", icon: "img/vocab-g4-u5-fly-a-kite.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u5-skip", en: "skip", vi: "nhảy dây", group: "activities", icon: "img/vocab-g4-u5-skip.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u5-ride-bike", en: "ride a bike", vi: "đạp xe", group: "activities", icon: "img/vocab-g4-u5-ride-a-bike.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u5-ride-horse", en: "ride a horse", vi: "cưỡi ngựa", group: "activities", icon: "img/vocab-g4-u5-ride-a-horse.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u5-swim", en: "swim", vi: "bơi", group: "activities", icon: "img/vocab-g4-u5-swim.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u5-play-football", en: "play football", vi: "chơi bóng đá", group: "activities", icon: "img/vocab-g4-u5-play-football.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u5-roller-skate", en: "roller skate", vi: "trượt pa-tanh", group: "activities", icon: "img/vocab-g4-u5-roller-skate.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u5-cook", en: "cook", vi: "nấu ăn", group: "activities", icon: "img/vocab-g4-u5-cook.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },

      // Activities without photos — Tap Pairs + Multiple Choice
      { id: "g4u5-play-piano", en: "play the piano", vi: "chơi đàn piano", group: "activities", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u5-play-guitar", en: "play the guitar", vi: "chơi đàn ghi-ta", group: "activities", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u5-play-badminton", en: "play badminton", vi: "chơi cầu lông", group: "activities", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u5-draw", en: "draw", vi: "vẽ", group: "activities", stages: ["tap-pairs", "multiple-choice"] },
      { id: "g4u5-q-you", en: "Can you ride a bike?", vi: "Bạn có thể đạp xe không?", stages: ["tap-pairs"] },
      { id: "g4u5-q-he", en: "Can he swim?", vi: "Cậu ấy có thể bơi không?", stages: ["tap-pairs"] },

      // Sentences — Missing Word + Sentence Shuffle (every blank is different, and no two blanks fit the same sentence)
      { id: "g4u5-s-kite", en: "I can fly a kite.", vi: "Mình có thể thả diều.", example: "I can fly a kite.", blank: "kite", viFull: "Mình có thể thả diều.", viBlanked: "Mình có thể thả ___.", chunks: ["I", "can", "fly a kite."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u5-s-bike", en: "Can you ride a bike?", vi: "Bạn có thể đạp xe không?", example: "Can you ride a bike?", blank: "ride", viFull: "Bạn có thể đạp xe không?", viBlanked: "Bạn có thể ___ xe không?", chunks: ["Can", "you", "ride", "a bike?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u5-s-yes", en: "Yes, I can.", vi: "Có, mình có thể.", example: "Yes, I can.", blank: "Yes", viFull: "Có, mình có thể.", viBlanked: "___, mình có thể.", stages: ["missing-word"] },
      { id: "g4u5-s-no", en: "No, I can't.", vi: "Không, mình không thể.", example: "No, I can't.", blank: "can't", viFull: "Không, mình không thể.", viBlanked: "Không, mình ___.", stages: ["missing-word"] },
      { id: "g4u5-s-swim", en: "Can he swim?", vi: "Cậu ấy có thể bơi không?", example: "Can he swim?", blank: "he", viFull: "Cậu ấy có thể bơi không?", viBlanked: "___ có thể bơi không?", chunks: ["Can", "he", "swim?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u5-s-cook", en: "No, he can't, but he can cook.", vi: "Không, cậu ấy không thể, nhưng cậu ấy có thể nấu ăn.", example: "No, he can't, but he can cook.", blank: "but", viFull: "Không, cậu ấy không thể, nhưng cậu ấy có thể nấu ăn.", viBlanked: "Không, cậu ấy không thể, ___ cậu ấy có thể nấu ăn.", chunks: ["No,", "he can't,", "but", "he can cook."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u5-s-guitar", en: "I can play the guitar.", vi: "Mình có thể chơi đàn ghi-ta.", example: "I can play the guitar.", blank: "guitar", viFull: "Mình có thể chơi đàn ghi-ta.", viBlanked: "Mình có thể chơi đàn ___.", chunks: ["I", "can", "play", "the guitar."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u5-s-horse", en: "She can ride a horse.", vi: "Cô ấy có thể cưỡi ngựa.", example: "She can ride a horse.", blank: "horse", viFull: "Cô ấy có thể cưỡi ngựa.", viBlanked: "Cô ấy có thể cưỡi ___.", chunks: ["She", "can", "ride", "a horse."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u5-s-badminton", en: "Can she play badminton?", vi: "Cô ấy có thể chơi cầu lông không?", example: "Can she play badminton?", blank: "play", viFull: "Cô ấy có thể chơi cầu lông không?", viBlanked: "Cô ấy có thể ___ cầu lông không?", chunks: ["Can", "she", "play", "badminton?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u5-s-skate", en: "He can roller skate.", vi: "Cậu ấy có thể trượt pa-tanh.", example: "He can roller skate.", blank: "skate", viFull: "Cậu ấy có thể trượt pa-tanh.", viBlanked: "Cậu ấy có thể ___ pa-tanh.", chunks: ["He", "can", "roller skate."], stages: ["missing-word", "sentence-shuffle"] },
    ],
  },
  {
    id: "g4-unit6",
    number: 6,
    title: "Our School Facilities",
    subtitle: "Global Success 4 · New Vocabulary",

    words: [
      // Places & school facilities with photos — Tap Pairs + Picture Matching + Multiple Choice
      { id: "g4u6-mountains", en: "mountains", vi: "vùng núi", group: "places", icon: "img/vocab-g4-u6-mountains.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u6-village", en: "village", vi: "ngôi làng", group: "places", icon: "img/vocab-g4-u6-village.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u6-city", en: "city", vi: "thành phố", group: "places", icon: "img/vocab-g4-u6-city.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u6-town", en: "town", vi: "thị trấn", group: "places", icon: "img/vocab-g4-u6-town.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u6-playground", en: "playground", vi: "sân chơi", group: "facilities", icon: "img/vocab-g4-u6-playground.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u6-computer-room", en: "computer room", vi: "phòng máy tính", group: "facilities", icon: "img/vocab-g4-u6-computer-room.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u6-garden", en: "garden", vi: "khu vườn", group: "facilities", icon: "img/vocab-g4-u6-garden.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u6-building", en: "building", vi: "tòa nhà", group: "facilities", icon: "img/vocab-g4-u6-building.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u6-q-where", en: "Where's your school?", vi: "Trường của bạn ở đâu?", stages: ["tap-pairs"] },
      { id: "g4u6-q-how-many", en: "How many buildings are there at your school?", vi: "Trường bạn có bao nhiêu tòa nhà?", stages: ["tap-pairs"] },

      // Sentences — Missing Word + Sentence Shuffle (every blank is different, and no two blanks fit the same sentence)
      { id: "g4u6-s-where", en: "Where's your school?", vi: "Trường của bạn ở đâu?", example: "Where's your school?", blank: "Where's", viFull: "Trường của bạn ở đâu?", viBlanked: "Trường của bạn ___?", chunks: ["Where's", "your", "school?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u6-s-city", en: "It's in the city.", vi: "Trường mình ở thành phố.", example: "It's in the city.", blank: "city", viFull: "Trường mình ở thành phố.", viBlanked: "Trường mình ở ___.", chunks: ["It's", "in", "the city."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u6-s-mountains", en: "My school is in the mountains.", vi: "Trường mình ở vùng núi.", example: "My school is in the mountains.", blank: "mountains", viFull: "Trường mình ở vùng núi.", viBlanked: "Trường mình ở vùng ___.", chunks: ["My school", "is", "in", "the mountains."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u6-s-village", en: "There are two villages near my school.", vi: "Có hai ngôi làng gần trường mình.", example: "There are two villages near my school.", blank: "villages", viFull: "Có hai ngôi làng gần trường mình.", viBlanked: "Có hai ___ gần trường mình.", chunks: ["There are", "two villages", "near", "my school."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u6-s-how-many", en: "How many buildings are there at your school?", vi: "Trường bạn có bao nhiêu tòa nhà?", example: "How many buildings are there at your school?", blank: "many", viFull: "Trường bạn có bao nhiêu tòa nhà?", viBlanked: "Trường bạn có ___ tòa nhà?", chunks: ["How many", "buildings", "are there", "at your school?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u6-s-one", en: "There is one computer room.", vi: "Có một phòng máy tính.", example: "There is one computer room.", blank: "one", viFull: "Có một phòng máy tính.", viBlanked: "Có ___ phòng máy tính.", chunks: ["There is", "one", "computer room."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u6-s-three", en: "There are three playgrounds.", vi: "Có ba sân chơi.", example: "There are three playgrounds.", blank: "playgrounds", viFull: "Có ba sân chơi.", viBlanked: "Có ba ___.", chunks: ["There are", "three", "playgrounds."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u6-s-garden", en: "There is a big garden at my school.", vi: "Có một khu vườn lớn ở trường mình.", example: "There is a big garden at my school.", blank: "garden", viFull: "Có một khu vườn lớn ở trường mình.", viBlanked: "Có một khu ___ lớn ở trường mình.", chunks: ["There is", "a big garden", "at my school."], stages: ["missing-word", "sentence-shuffle"] },
    ],
  },
  {
    id: "g4-unit7",
    number: 7,
    title: "Our Timetables",
    subtitle: "Global Success 4 · New Vocabulary",

    words: [
      // School subjects with photos — Tap Pairs + Picture Matching + Multiple Choice
      { id: "g4u7-vietnamese", en: "Vietnamese", vi: "môn Tiếng Việt", group: "subjects", icon: "img/vocab-g4-u7-vietnamese.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u7-english", en: "English", vi: "môn Tiếng Anh", group: "subjects", icon: "img/vocab-g4-u7-english.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u7-maths", en: "maths", vi: "môn Toán", group: "subjects", icon: "img/vocab-g4-u7-maths.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u7-science", en: "science", vi: "môn Khoa học", group: "subjects", icon: "img/vocab-g4-u7-science.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u7-art", en: "art", vi: "môn Mĩ thuật", group: "subjects", icon: "img/vocab-g4-u7-art.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u7-music", en: "music", vi: "môn Âm nhạc", group: "subjects", icon: "img/vocab-g4-u7-music.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u7-history-geography", en: "history and geography", vi: "môn Lịch sử và Địa lí", group: "subjects", icon: "img/vocab-g4-u7-history-geography.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u7-q-what", en: "What subjects do you have today?", vi: "Hôm nay bạn có những môn học nào?", stages: ["tap-pairs"] },
      { id: "g4u7-q-when", en: "When do you have maths?", vi: "Khi nào bạn có môn Toán?", stages: ["tap-pairs"] },

      // Sentences — Missing Word + Sentence Shuffle (every blank is different, and no two blanks fit the same sentence)
      { id: "g4u7-s-what", en: "What subjects do you have today?", vi: "Hôm nay bạn có những môn học nào?", example: "What subjects do you have today?", blank: "subjects", viFull: "Hôm nay bạn có những môn học nào?", viBlanked: "Hôm nay bạn có những ___ nào?", chunks: ["What subjects", "do you have", "today?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u7-s-maths", en: "I have Vietnamese and maths.", vi: "Mình có môn Tiếng Việt và môn Toán.", example: "I have Vietnamese and maths.", blank: "Vietnamese", viFull: "Mình có môn Tiếng Việt và môn Toán.", viBlanked: "Mình có môn ___ và môn Toán.", chunks: ["I", "have", "Vietnamese", "and maths."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u7-s-science", en: "I have English and science.", vi: "Mình có môn Tiếng Anh và môn Khoa học.", example: "I have English and science.", blank: "and", viFull: "Mình có môn Tiếng Anh và môn Khoa học.", viBlanked: "Mình có môn Tiếng Anh ___ môn Khoa học.", chunks: ["I", "have", "English", "and science."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u7-s-when", en: "When do you have maths?", vi: "Khi nào bạn có môn Toán?", example: "When do you have maths?", blank: "When", viFull: "Khi nào bạn có môn Toán?", viBlanked: "___ bạn có môn Toán?", chunks: ["When", "do you have", "maths?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u7-s-fridays", en: "I have it on Mondays and Fridays.", vi: "Mình có môn đó vào thứ Hai và thứ Sáu.", example: "I have it on Mondays and Fridays.", blank: "on", viFull: "Mình có môn đó vào thứ Hai và thứ Sáu.", viBlanked: "Mình có môn đó ___ thứ Hai và thứ Sáu.", chunks: ["I have it", "on Mondays", "and Fridays."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u7-s-music", en: "When do you have music?", vi: "Khi nào bạn có môn Âm nhạc?", example: "When do you have music?", blank: "do", viFull: "Khi nào bạn có môn Âm nhạc?", viBlanked: "Khi nào bạn ___ có môn Âm nhạc?", chunks: ["When", "do you have", "music?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u7-s-art", en: "I have art on Thursdays.", vi: "Mình có môn Mĩ thuật vào thứ Năm.", example: "I have art on Thursdays.", blank: "Thursdays", viFull: "Mình có môn Mĩ thuật vào thứ Năm.", viBlanked: "Mình có môn Mĩ thuật vào ___.", chunks: ["I", "have art", "on Thursdays."], stages: ["missing-word", "sentence-shuffle"] },
    ],
  },
  {
    id: "g4-unit8",
    number: 8,
    title: "My Favourite Subjects",
    subtitle: "Global Success 4 · New Vocabulary",

    words: [
      // Subjects + jobs with photos — Tap Pairs + Picture Matching + Multiple Choice
      { id: "g4u8-art", en: "art", vi: "môn Mĩ thuật", group: "subjects", icon: "img/vocab-g4-u7-art.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u8-music", en: "music", vi: "môn Âm nhạc", group: "subjects", icon: "img/vocab-g4-u7-music.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u8-pe", en: "PE", vi: "môn Giáo dục thể chất", group: "subjects", icon: "img/vocab-g4-u8-pe.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u8-it", en: "IT", vi: "môn Tin học", group: "subjects", icon: "img/vocab-g4-u8-it.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u8-english-teacher", en: "an English teacher", vi: "giáo viên tiếng Anh", group: "jobs", icon: "img/vocab-g4-u8-english-teacher.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u8-singer", en: "a singer", vi: "ca sĩ", group: "jobs", icon: "img/vocab-g4-u8-singer.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u8-painter", en: "a painter", vi: "họa sĩ", group: "jobs", icon: "img/vocab-g4-u8-painter.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u8-maths-teacher", en: "a maths teacher", vi: "giáo viên Toán", group: "jobs", icon: "img/vocab-g4-u8-maths-teacher.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u8-q-favourite", en: "What's your favourite subject?", vi: "Môn học yêu thích của bạn là gì?", stages: ["tap-pairs"] },
      { id: "g4u8-q-why", en: "Why do you like English?", vi: "Tại sao bạn thích môn Tiếng Anh?", stages: ["tap-pairs"] },

      // Sentences — Missing Word + Sentence Shuffle (every blank is different, and no two blanks fit the same sentence)
      { id: "g4u8-s-favourite", en: "What's your favourite subject?", vi: "Môn học yêu thích của bạn là gì?", example: "What's your favourite subject?", blank: "favourite", viFull: "Môn học yêu thích của bạn là gì?", viBlanked: "Môn học ___ của bạn là gì?", chunks: ["What's", "your favourite", "subject?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u8-s-its", en: "It's IT.", vi: "Đó là môn Tin học.", example: "It's IT.", blank: "It's", viFull: "Đó là môn Tin học.", viBlanked: "___ môn Tin học.", chunks: ["It's", "IT."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u8-s-why", en: "Why do you like English?", vi: "Tại sao bạn thích môn Tiếng Anh?", example: "Why do you like English?", blank: "Why", viFull: "Tại sao bạn thích môn Tiếng Anh?", viBlanked: "___ bạn thích môn Tiếng Anh?", chunks: ["Why", "do you like", "English?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u8-s-because", en: "Because I want to be an English teacher.", vi: "Vì mình muốn trở thành giáo viên tiếng Anh.", example: "Because I want to be an English teacher.", blank: "Because", viFull: "Vì mình muốn trở thành giáo viên tiếng Anh.", viBlanked: "___ mình muốn trở thành giáo viên tiếng Anh.", chunks: ["Because", "I want", "to be", "an English teacher."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u8-s-singer", en: "I like music because I want to be a singer.", vi: "Mình thích môn Âm nhạc vì mình muốn trở thành ca sĩ.", example: "I like music because I want to be a singer.", blank: "singer", viFull: "Mình thích môn Âm nhạc vì mình muốn trở thành ca sĩ.", viBlanked: "Mình thích môn Âm nhạc vì mình muốn trở thành ___.", chunks: ["I like music", "because", "I want to be", "a singer."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u8-s-painter", en: "I like art because I want to be a painter.", vi: "Mình thích môn Mĩ thuật vì mình muốn trở thành họa sĩ.", example: "I like art because I want to be a painter.", blank: "painter", viFull: "Mình thích môn Mĩ thuật vì mình muốn trở thành họa sĩ.", viBlanked: "Mình thích môn Mĩ thuật vì mình muốn trở thành ___.", chunks: ["I like art", "because", "I want to be", "a painter."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u8-s-be", en: "I want to be a maths teacher.", vi: "Mình muốn trở thành giáo viên Toán.", example: "I want to be a maths teacher.", blank: "be", viFull: "Mình muốn trở thành giáo viên Toán.", viBlanked: "Mình muốn ___ giáo viên Toán.", chunks: ["I want", "to be", "a maths teacher."], stages: ["missing-word", "sentence-shuffle"] },
    ],
  },
  {
    id: "g4-unit9",
    number: 9,
    title: "Our Sports Day",
    subtitle: "Global Success 4 · New Vocabulary",

    words: [
      // Words with photos — Tap Pairs + Picture Matching + Multiple Choice.
      // Two groups so a wrong-picture choice is never confusing: the "sports" photo shows rackets
      // and balls, so it only appears next to sports day / games / a picture — never next to
      // cycling / badminton / football / basketball (distractors come from the same group).
      { id: "g4u9-sports-day", en: "sports day", vi: "ngày hội thể thao", group: "events", icon: "img/vocab-g4-u9-sports-day.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u9-sports", en: "sports", vi: "các môn thể thao", group: "events", icon: "img/vocab-g4-u9-sports.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u9-games", en: "games", vi: "các trò chơi", group: "events", icon: "img/vocab-g4-u9-games.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u9-picture", en: "a picture", vi: "bức tranh, bức ảnh", group: "events", icon: "img/vocab-g4-u9-picture.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u9-cycling", en: "cycling", vi: "đạp xe", group: "sports", icon: "img/vocab-g7-u2-cycling.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u9-badminton", en: "badminton", vi: "môn cầu lông", group: "sports", icon: "img/vocab-g4-u9-badminton.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u9-football", en: "football", vi: "môn bóng đá", group: "sports", icon: "img/vocab-g4-u5-play-football.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u9-basketball", en: "basketball", vi: "môn bóng rổ", group: "sports", icon: "img/vocab-basketball.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u9-q-may", en: "Is your sports day in May?", vi: "Ngày hội thể thao của bạn vào tháng Năm phải không?", stages: ["tap-pairs"] },
      { id: "g4u9-q-when", en: "When's your sports day?", vi: "Ngày hội thể thao của bạn vào khi nào?", stages: ["tap-pairs"] },
      { id: "g4u9-q-that", en: "What's that?", vi: "Đó là gì vậy?", stages: ["tap-pairs"] },

      // Sentences — Missing Word + Sentence Shuffle (every blank is different, and no two blanks fit the same sentence)
      { id: "g4u9-s-is", en: "Is your sports day in May?", vi: "Ngày hội thể thao của bạn vào tháng Năm phải không?", example: "Is your sports day in May?", blank: "Is", viFull: "Ngày hội thể thao của bạn vào tháng Năm phải không?", viBlanked: "Ngày hội thể thao của bạn vào tháng Năm ___?", chunks: ["Is", "your sports day", "in May?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u9-s-yes", en: "Yes, it is.", vi: "Đúng vậy.", example: "Yes, it is.", blank: "Yes", viFull: "Đúng vậy.", viBlanked: "___ vậy.", chunks: ["Yes,", "it is."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u9-s-isnt", en: "No, it isn't. It's in April.", vi: "Không phải. Nó vào tháng Tư.", example: "No, it isn't. It's in April.", blank: "isn't", viFull: "Không phải. Nó vào tháng Tư.", viBlanked: "Không ___. Nó vào tháng Tư.", chunks: ["No,", "it isn't.", "It's", "in April."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u9-s-when", en: "When's your sports day?", vi: "Ngày hội thể thao của bạn vào khi nào?", example: "When's your sports day?", blank: "When's", viFull: "Ngày hội thể thao của bạn vào khi nào?", viBlanked: "Ngày hội thể thao của bạn vào ___?", chunks: ["When's", "your", "sports day?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u9-s-october", en: "It's in October.", vi: "Vào tháng Mười.", example: "It's in October.", blank: "October", viFull: "Vào tháng Mười.", viBlanked: "Vào tháng ___.", chunks: ["It's", "in", "October."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u9-s-picture", en: "It's a picture of our sports day.", vi: "Đó là bức ảnh ngày hội thể thao của chúng mình.", example: "It's a picture of our sports day.", blank: "picture", viFull: "Đó là bức ảnh ngày hội thể thao của chúng mình.", viBlanked: "Đó là ___ ngày hội thể thao của chúng mình.", chunks: ["It's", "a picture", "of", "our sports day."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u9-s-like", en: "I like cycling.", vi: "Mình thích đạp xe.", example: "I like cycling.", blank: "like", viFull: "Mình thích đạp xe.", viBlanked: "Mình ___ đạp xe.", chunks: ["I", "like", "cycling."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u9-s-boys", en: "The boys play badminton.", vi: "Các bạn nam chơi cầu lông.", example: "The boys play badminton.", blank: "boys", viFull: "Các bạn nam chơi cầu lông.", viBlanked: "Các ___ chơi cầu lông.", chunks: ["The boys", "play", "badminton."], stages: ["missing-word", "sentence-shuffle"] },
    ],
  },
  {
    id: "g4-unit10",
    number: 10,
    title: "Our Summer Holidays",
    subtitle: "Global Success 4 · New Vocabulary",

    words: [
      // Words with photos (teacher Hien) — Tap Pairs + Picture Matching + Multiple Choice.
      // Three groups so a wrong-picture choice is never confusing: the Tokyo photo shows Mount Fuji,
      // so it never sits next to "in the mountains" (distractors come from the same group).
      // Meanings exactly as on teacher Hien's slides.
      { id: "g4u10-zoo", en: "at the zoo", vi: "ở sở thú", group: "places", icon: "img/vocab-g4-u10-at-the-zoo.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u10-beach", en: "on the beach", vi: "ở bãi biển", group: "places", icon: "img/vocab-g4-u10-on-the-beach.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u10-campsite", en: "at the campsite", vi: "ở khu cắm trại", group: "places", icon: "img/vocab-g4-u10-at-the-campsite.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u10-countryside", en: "in the countryside", vi: "ở vùng nông thôn", group: "places", icon: "img/vocab-g4-u10-in-the-countryside.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u10-mountains", en: "in the mountains", vi: "ở vùng núi", group: "places", icon: "img/vocab-g4-u10-in-the-mountains.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u10-london", en: "London", vi: "(Anh)", group: "cities", icon: "img/vocab-g4-u10-london.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u10-sydney", en: "Sydney", vi: "(Úc)", group: "cities", icon: "img/vocab-g4-u10-sydney.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u10-tokyo", en: "Tokyo", vi: "Tô-ky-ô (Nhật Bản)", group: "cities", icon: "img/vocab-g4-u10-tokyo.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u10-bangkok", en: "Bangkok", vi: "Băng Cốc (Thái Lan)", group: "cities", icon: "img/vocab-g4-u10-bangkok.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u10-busy", en: "busy", vi: "đông đúc, nhộn nhịp", group: "adjectives", icon: "img/vocab-g4-u10-busy.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u10-beautiful", en: "beautiful", vi: "đẹp", group: "adjectives", icon: "img/vocab-g4-u10-beautiful.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u10-helpful", en: "helpful", vi: "hay giúp đỡ", group: "adjectives", icon: "img/vocab-g5-u3-helpful.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u10-friendly", en: "friendly", vi: "thân thiện", group: "adjectives", icon: "img/vocab-g5-u3-friendly.jpg", stages: ["tap-pairs", "picture-matching", "multiple-choice"] },
      { id: "g4u10-q-beach", en: "Were you on the beach last weekend?", vi: "Cuối tuần trước bạn có ở bãi biển không?", stages: ["tap-pairs"] },
      { id: "g4u10-q-where", en: "Where were you last summer?", vi: "Mùa hè năm ngoái bạn đã ở đâu?", stages: ["tap-pairs"] },

      // Sentences (teacher Hien's slides) — Missing Word + Sentence Shuffle.
      // Every blank is different, and no two blanks fit the same sentence ("was" / "were" can't swap).
      { id: "g4u10-s-weekend", en: "Were you on the beach last weekend?", vi: "Cuối tuần trước bạn có ở bãi biển không?", example: "Were you on the beach last weekend?", blank: "weekend", viFull: "Cuối tuần trước bạn có ở bãi biển không?", viBlanked: "Cuối ___ trước bạn có ở bãi biển không?", chunks: ["Were you", "on the beach", "last weekend?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u10-s-yes", en: "Yes, I was.", vi: "Có, mình có ở đó.", example: "Yes, I was.", blank: "Yes", viFull: "Có, mình có ở đó.", viBlanked: "___, mình có ở đó.", chunks: ["Yes,", "I was."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u10-s-mountains", en: "No, I wasn't. I was in the mountains.", vi: "Không. Mình ở vùng núi.", example: "No, I wasn't. I was in the mountains.", blank: "mountains", viFull: "Không. Mình ở vùng núi.", viBlanked: "Không. Mình ở vùng ___.", chunks: ["No,", "I wasn't.", "I was", "in the mountains."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u10-s-where", en: "Where were you last summer?", vi: "Mùa hè năm ngoái bạn đã ở đâu?", example: "Where were you last summer?", blank: "Where", viFull: "Mùa hè năm ngoái bạn đã ở đâu?", viBlanked: "Mùa hè năm ngoái bạn đã ở ___?", chunks: ["Where", "were you", "last summer?"], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u10-s-tokyo", en: "I was in Tokyo.", vi: "Mình đã ở Tô-ky-ô.", example: "I was in Tokyo.", blank: "Tokyo", viFull: "Mình đã ở Tô-ky-ô.", viBlanked: "Mình đã ở ___.", chunks: ["I was", "in", "Tokyo."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u10-s-holiday", en: "Last summer, I was on holiday in London.", vi: "Mùa hè năm ngoái, mình đi nghỉ ở Luân Đôn.", example: "Last summer, I was on holiday in London.", blank: "holiday", viFull: "Mùa hè năm ngoái, mình đi nghỉ ở Luân Đôn.", viBlanked: "Mùa hè năm ngoái, mình đi ___ ở Luân Đôn.", chunks: ["Last summer,", "I was", "on holiday", "in London."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u10-s-was", en: "The city was busy.", vi: "Thành phố rất nhộn nhịp.", example: "The city was busy.", blank: "was", viFull: "Thành phố rất nhộn nhịp.", viBlanked: "Thành phố ___ rất nhộn nhịp.", chunks: ["The city", "was", "busy."], stages: ["missing-word", "sentence-shuffle"] },
      { id: "g4u10-s-were", en: "The people were friendly.", vi: "Mọi người rất thân thiện.", example: "The people were friendly.", blank: "were", viFull: "Mọi người rất thân thiện.", viBlanked: "Mọi người ___ rất thân thiện.", chunks: ["The people", "were", "friendly."], stages: ["missing-word", "sentence-shuffle"] },
    ],
  },
];

(function () {
const STAGES = [
  { key: "tap-pairs", title: "Tap Pairs", subtitle: "Ghép từ với nghĩa" },
  { key: "picture-matching", title: "Picture Matching", subtitle: "Chọn hình đúng" },
  { key: "multiple-choice", title: "Multiple Choice", subtitle: "Chọn nghĩa đúng" },
  { key: "missing-word", title: "Missing Word", subtitle: "Chọn từ còn thiếu" },
  { key: "sentence-shuffle", title: "Sentence Shuffle", subtitle: "Sắp xếp câu" },
];

const PASS_LS_KEY = "eq_vocab_progress_g4";

// ============================================================
// Pronunciation — tap any English word/sentence to hear it read aloud
// ============================================================
function speakWord(text) {
  // A bare "I" is read by some voices as "capital I" — "aye" sounds right. Display unchanged.
  if (text && text.trim() === "I") text = "aye";
  if (window.EQSpeak) window.EQSpeak.speak(text);
}

// ============================================================
// Progress (localStorage, per word exposure count — mastered at 2+)
// ============================================================
function loadProgress() {
  try { return JSON.parse(localStorage.getItem(PASS_LS_KEY) || "{}"); }
  catch (e) { return {}; }
}
function saveProgress(p) {
  try { localStorage.setItem(PASS_LS_KEY, JSON.stringify(p)); } catch (e) {}
}
function recordExposure(unitId, wordId, wasCorrect) {
  if (!wasCorrect) return;
  const p = loadProgress();
  p[unitId] = p[unitId] || {};
  p[unitId][wordId] = (p[unitId][wordId] || 0) + 1;
  saveProgress(p);
}
function getMasteredCount(unit) {
  const p = loadProgress();
  const unitProgress = p[unit.id] || {};
  return unit.words.filter(w => (unitProgress[w.id] || 0) >= 2).length;
}

// ============================================================
// State
// ============================================================
let currentUnit = null;
let currentStageIdx = 0;
const stageDone = {}; // stageKey -> true
let reviewingStage = false; // current stage was already finished when opened → answers are not saved
let eqStudent = "";
let eqAnswers = {}; // key -> {question, studentAnswer, correctAnswer, correct}
let eqRetries = []; // answers given in retry rounds (Vòng 2, 3…) — scored separately from the first attempt

function eqUnitLabel(unit) {
  return `Unit ${unit.number}: ${unit.title}`;
}

function eqTotalItems(unit) {
  return ["picture-matching", "multiple-choice", "missing-word", "sentence-shuffle"]
    .reduce((sum, key) => sum + buildSequentialItems(key, unit).length, 0);
}

let saveQueue = Promise.resolve();

function eqRecordAndSave(key, question, studentAnswer, correctAnswer, correct) {
  // Review of a stage that was already finished: practice only, the Dashboard keeps the first attempt.
  if (reviewingStage) return;
  // The FIRST attempt is the main score (L1). Answers in retry rounds ("làm lại các câu sai",
  // Vòng 2, 3…) never change it — they are saved separately as the retry score (L2/L3).
  if (eqAnswers[key]) eqRetries.push({ question, studentAnswer, correctAnswer, correct });
  else eqAnswers[key] = { question, studentAnswer, correctAnswer, correct };
  if (!window.EQResults || !eqStudent || !currentUnit) return;
  const values = Object.values(eqAnswers);
  const correctCount = values.filter(a => a.correct).length;
  const payload = {
    student: eqStudent,
    unitId: currentUnit.id,
    unitLabel: eqUnitLabel(currentUnit),
    section: "vocabulary",
    correct: correctCount,
    total: eqTotalItems(currentUnit),
    answers: values,
    retries: eqRetries.slice(),
  };
  saveQueue = saveQueue.then(() => window.EQResults.saveResult(payload).catch(() => {}));
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function sample(arr, n, excludeIdx) {
  const pool = arr.map((_, i) => i).filter(i => i !== excludeIdx);
  return shuffle(pool).slice(0, n);
}
function tokenize(sentence) {
  return sentence.trim().split(/\s+/);
}

// ============================================================
// Rendering: unit select screen
// ============================================================
function renderUnitSelect() {
  const grid = document.getElementById("unit-select-grid");
  if (!grid) return;
  grid.innerHTML = VOCAB_UNITS_G4.map(unit => {
    const mastered = getMasteredCount(unit);
    const total = unit.words.length;
    const pct = Math.round((mastered / total) * 100);
    return `
      <div class="unit-card" data-unit="${unit.id}">
        <div class="unit-card-top">
          <span class="unit-num">${unit.number}</span>
          <div><h3>${unit.title}</h3></div>
        </div>
        <p>${unit.subtitle}</p>
        <div class="progress-bar"><span style="width:${pct}%"></span></div>
        <div class="unit-card-meta">${mastered}/${total} từ đã thuộc</div>
      </div>`;
  }).join("");
  grid.querySelectorAll(".unit-card").forEach(card => {
    card.addEventListener("click", () => openUnit(card.dataset.unit));
  });
}

function openUnit(unitId) {
  currentUnit = VOCAB_UNITS_G4.find(u => u.id === unitId);
  if (!currentUnit) return;
  currentStageIdx = 0;
  reviewingStage = false;
  Object.keys(stageDone).forEach(k => delete stageDone[k]);
  eqAnswers = {};
  eqRetries = [];
  eqStudent = window.EQStudent ? window.EQStudent.ensureName() : "";
  if (window.EQResults && eqStudent) {
    window.EQResults.markInProgress({
      student: eqStudent,
      unitId: currentUnit.id,
      unitLabel: eqUnitLabel(currentUnit),
      section: "vocabulary",
    }).catch(() => {});
  }
  // (the CSS rule for .hidden targets a class that the element doesn't have,
  // so hide the unit cards directly — otherwise they stay visible above the lesson)
  document.getElementById("unit-select-view").style.display = "none";
  document.getElementById("path-view").classList.add("active");
  window.scrollTo(0, 0);
  document.getElementById("path-title").textContent = `Unit ${currentUnit.number}: ${currentUnit.title}`;
  resumeOrStart(currentUnit);
}

// ---- Remembered progress (eq-progress.js): resume at the first unfinished stage ----
function progressId(unit) {
  return `vocabulary__${unit.id}`;
}

function persistProgress() {
  if (!window.EQProgress || !eqStudent || !currentUnit) return;
  window.EQProgress.save(progressId(currentUnit), eqStudent, {
    done: Object.keys(stageDone),
    answers: eqAnswers,
    retries: eqRetries,
  });
}

async function resumeOrStart(unit) {
  if (window.EQProgress && eqStudent) {
    const saved = window.EQProgress.load(progressId(unit), eqStudent);
    renderStepper();
    document.getElementById("runner-host").innerHTML = `<div class="runner-card"><p style="text-align:center;color:var(--ink-soft)">Đang tải bài em đã làm…</p></div>`;
    const dash = await window.EQProgress.checkDashboard(saved, { student: eqStudent, unitId: unit.id, section: "vocabulary" });
    if (currentUnit !== unit) return; // student already left this unit
    const progress = dash.progress;
    if (progress) {
      progress.done.forEach(k => { stageDone[k] = true; });
      eqAnswers = Object.assign({}, progress.answers || {});
      eqRetries = (progress.retries || []).slice();
    }
    if (saved && !dash.savedValid) {
      window.EQProgress.clear(progressId(unit), eqStudent);
    }
    // Already fully answered on the Dashboard (maybe on another device): everything is review.
    if (dash.finished) STAGES.forEach(s => { stageDone[s.key] = true; });
  }
  const next = STAGES.findIndex(s => !stageDone[s.key]);
  if (next === -1) {
    // Everything was already finished — show the "done" screen instead of restarting.
    currentStageIdx = STAGES.length - 1;
    onStageComplete(STAGES[currentStageIdx].key);
  } else {
    renderStage(next);
  }
}

function backToUnits() {
  document.getElementById("unit-select-view").style.display = "";
  document.getElementById("path-view").classList.remove("active");
  renderUnitSelect();
}

function renderStepper() {
  const el = document.getElementById("stage-stepper");
  el.innerHTML = STAGES.map((s, i) => {
    const locked = !isStageUnlocked(i);
    return `
    <button class="stage-pill ${i === currentStageIdx ? "active" : ""} ${stageDone[s.key] ? "done" : ""} ${locked ? "locked" : ""}" data-stage="${i}" ${locked ? 'aria-disabled="true" title="Hoàn thành dạng bài trước để mở khoá"' : ""}>
      <span class="stage-dot">${stageDone[s.key] ? "✓" : locked ? "🔒" : i + 1}</span>${s.title}
    </button>
  `;
  }).join("");
  let note = document.getElementById("review-note");
  if (!note) {
    note = document.createElement("p");
    note.id = "review-note";
    note.className = "review-note";
    el.insertAdjacentElement("afterend", note);
  }
  note.textContent = "🔁 Em đã làm phần này rồi — ôn lại thoải mái, không tính điểm nhé!";
  note.style.display = reviewingStage ? "" : "none";
  el.querySelectorAll(".stage-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.stage);
      if (!isStageUnlocked(idx)) {
        btn.classList.remove("shake");
        void btn.offsetWidth;
        btn.classList.add("shake");
        return;
      }
      renderStage(idx);
    });
  });
}

// Stages unlock in order: a student must finish stage N before opening stage N+1.
function isStageUnlocked(idx) {
  if (window.EQStudent && window.EQStudent.isTeacher && window.EQStudent.isTeacher()) return true;
  return STAGES.slice(0, idx).every(s => stageDone[s.key]);
}

function renderStage(idx) {
  if (!isStageUnlocked(idx)) return;
  currentStageIdx = idx;
  reviewingStage = !!stageDone[STAGES[idx].key];
  renderStepper();
  const stage = STAGES[idx];
  const host = document.getElementById("runner-host");
  if (stage.key === "tap-pairs") {
    renderTapPairs(host, currentUnit, () => onStageComplete(stage.key));
  } else {
    const items = buildSequentialItems(stage.key, currentUnit);
    if (items.length === 0) {
      stageDone[stage.key] = true;
      persistProgress();
      renderStepper();
      const hasNext = idx < STAGES.length - 1;
      host.innerHTML = `<div class="runner-card"><p style="text-align:center;color:var(--ink-soft)">Chưa có dữ liệu phù hợp cho dạng bài này ở Unit này.</p>${hasNext ? `<div class="runner-actions"><button class="btn btn-primary" id="btn-skip-stage">Dạng bài tiếp theo &rarr;</button></div>` : ""}</div>`;
      const skipBtn = document.getElementById("btn-skip-stage");
      if (skipBtn) skipBtn.addEventListener("click", () => renderStage(idx + 1));
      return;
    }
    runSequential(host, stage.key, items, () => onStageComplete(stage.key));
  }
}

function onStageComplete(stageKey) {
  stageDone[stageKey] = true;
  persistProgress();
  renderStepper();
  const host = document.getElementById("runner-host");
  const isLast = currentStageIdx === STAGES.length - 1;
  window.EQMascot && window.EQMascot.show("mascot-box", isLast ? "complete_unit" : "complete_exercise");
  host.innerHTML = `
    <div class="runner-card">
      <div class="stage-complete">
        <div class="badge-circle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
        <h3>Xong rồi!</h3>
        <p>${isLast ? "Em đã hoàn thành hết các bài trong Unit này." : "Sẵn sàng cho dạng bài tiếp theo chưa?"}</p>
        <div class="runner-actions" ${isLast ? 'style="flex-direction:column;align-items:stretch;"' : ""}>
          ${isLast
            ? `${currentUnit.hasExercises === false ? "" : `<button class="btn btn-primary" id="btn-go-exercises" style="width:100%;white-space:normal;">Tiếp tục sang phần Exercise &rarr;</button>`}<button class="btn ${currentUnit.hasExercises === false ? "btn-primary" : "btn-secondary"}" id="btn-back-units" style="width:100%;white-space:normal;">Quay lại danh sách Unit</button>`
            : `<button class="btn btn-primary" id="btn-next-stage">Dạng bài tiếp theo &rarr;</button>`}
        </div>
      </div>
    </div>`;
  const nextBtn = document.getElementById("btn-next-stage");
  if (nextBtn) nextBtn.addEventListener("click", () => renderStage(currentStageIdx + 1));
  const backBtn = document.getElementById("btn-back-units");
  if (backBtn) backBtn.addEventListener("click", backToUnits);
  const goExercisesBtn = document.getElementById("btn-go-exercises");
  if (goExercisesBtn) goExercisesBtn.addEventListener("click", () => {
    window.location.href = `unit${currentUnit.number}-exercises-g4.html`;
  });
}

// Distractors for an item: words from the SAME `group` first (e.g. numbers
// with numbers, this with that), then any other word in the stage pool.
function pickDistractors(pool, idx, n) {
  const g = pool[idx].group || "default";
  const others = pool.map((_, i) => i).filter(i => i !== idx);
  const same = shuffle(others.filter(i => (pool[i].group || "default") === g));
  const rest = shuffle(others.filter(i => (pool[i].group || "default") !== g));
  return same.concat(rest).slice(0, n);
}

// ============================================================
// Build the item list for a sequential (one-at-a-time) stage
// ============================================================
function buildSequentialItems(stageKey, unit) {
  const wordsForStage = unit.words.filter(w => w.stages && w.stages.includes(stageKey));

  if (stageKey === "picture-matching") {
    const pool = wordsForStage.filter(w => w.icon || w.clock || w.textMatch);
    if (pool.length < 2) return [];
    const optCount = Math.min(3, pool.length);
    return pool.map((w, wIdx) => {
      const distractors = pickDistractors(pool, wIdx, optCount - 1).map(di => pool[di]);
      const correctPos = Math.floor(Math.random() * optCount);
      const opts = [];
      let di = 0;
      for (let i = 0; i < optCount; i++) {
        if (i === correctPos) opts.push(w);
        else { opts.push(distractors[di]); di++; }
      }
      return { word: w, opts, correctIdx: correctPos };
    });
  }

  if (stageKey === "multiple-choice") {
    const pool = wordsForStage;
    return shuffle(pool.map((w, i) => {
      const distractors = pickDistractors(pool, i, 2).map(di => pool[di]);
      const correctPos = Math.floor(Math.random() * 3);
      const opts = [];
      let di = 0;
      for (let p = 0; p < 3; p++) {
        if (p === correctPos) opts.push(w.vi);
        else { opts.push(distractors[di].vi); di++; }
      }
      return { word: w, opts, correctIdx: correctPos };
    }));
  }

  if (stageKey === "missing-word") {
    const pool = wordsForStage.filter(w => w.example && w.blank && w.example.toLowerCase().includes(w.blank.toLowerCase()));
    return pool.map((w, i) => {
      const blanked = w.example.replace(new RegExp(w.blank.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), "___");
      const distractors = sample(pool, 2, i).map(di => pool[di].blank);
      const correctPos = Math.floor(Math.random() * 3);
      const opts = [];
      let di = 0;
      for (let p = 0; p < 3; p++) {
        if (p === correctPos) opts.push(w.blank);
        else { opts.push(distractors[di]); di++; }
      }
      return { word: w, sentence: blanked, opts, correctIdx: correctPos };
    });
  }

  if (stageKey === "sentence-shuffle") {
    return wordsForStage.filter(w => w.example).map(w => ({
      word: w,
      tokens: w.chunks && w.chunks.length ? w.chunks.slice() : tokenize(w.example),
      answer: w.example,
    }));
  }

  return [];
}

// ============================================================
// Generic sequential runner (picture-matching / multiple-choice / missing-word / sentence-shuffle)
// ============================================================
function runSequential(host, stageKey, items, onDone) {
  let queue = items;
  let i = 0;
  let wrongQueue = [];
  let round = 1;

  function renderDots() {
    return `<div class="runner-dots">${queue.map((_, idx) => `<span class="runner-dot ${idx < i ? "done" : idx === i ? "current" : ""}"></span>`).join("")}</div>`;
  }

  function renderItem() {
    const item = queue[i];
    let body = "";

    if (stageKey === "picture-matching" && item.word.textMatch) {
      body = `
        <div class="runner-prompt"><div class="prompt-label">Chọn từ đúng</div><div class="prompt-main">${item.word.vi}</div></div>
        <div class="runner-options">
          ${item.opts.map((o, oi) => `<div class="runner-opt" data-idx="${oi}"><span class="opt-letter">${String.fromCharCode(65 + oi)}</span>${o.en}</div>`).join("")}
        </div>`;
    } else if (stageKey === "picture-matching") {
      body = `
        <div class="runner-prompt"><div class="prompt-label">Chọn hình đúng</div><div class="prompt-main prompt-speak" id="prompt-speak">🔊 ${item.word.en}</div></div>
        <div class="runner-pics">
          ${item.opts.map((o, oi) => `<div class="runner-pic-opt" data-idx="${oi}">${o.icon ? `<img src="${o.icon}" alt="${o.en}" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">` : o.clock ? `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#1f2a44;border-radius:12px;color:#7CFFB2;font-family:'Courier New',monospace;font-weight:800;font-size:clamp(20px,6vw,34px);letter-spacing:1px;">${o.clock}<span style="font-size:0.5em;margin-left:3px;">${o.ampm || ""}</span></div>` : ""}</div>`).join("")}
        </div>`;
    } else if (stageKey === "multiple-choice") {
      body = `
        <div class="runner-prompt"><div class="prompt-label">Chọn nghĩa đúng</div><div class="prompt-main prompt-speak" id="prompt-speak">🔊 What does "${item.word.en}" mean?</div></div>
        <div class="runner-options">
          ${item.opts.map((o, oi) => `<div class="runner-opt" data-idx="${oi}"><span class="opt-letter">${String.fromCharCode(65 + oi)}</span>${o}</div>`).join("")}
        </div>`;
    } else if (stageKey === "missing-word") {
      body = `
        <div class="runner-prompt"><div class="prompt-label">Chọn từ còn thiếu</div><div class="prompt-main prompt-sentence prompt-speak" id="prompt-speak">${item.sentence.replace("___", '<span class="blank">&nbsp;</span>')}</div></div>
        <div class="runner-options">
          ${item.opts.map((o, oi) => `<div class="runner-opt" data-idx="${oi}"><span class="opt-letter">${String.fromCharCode(65 + oi)}</span>${o}</div>`).join("")}
        </div>
        ${item.word.viBlanked ? `
        <div class="runner-translate">
          <button class="btn btn-ghost btn-sm" id="btn-translate" type="button">🌐 Dịch</button>
          <div class="translate-text" id="translate-text" style="display:none;margin-top:8px;color:var(--ink-soft);"></div>
        </div>` : ""}`;
    } else if (stageKey === "sentence-shuffle") {
      body = `
        <div class="runner-prompt">
          <div class="prompt-label">Sắp xếp thành câu đúng</div>
          <button class="btn btn-ghost btn-sm" id="btn-hear-sentence" type="button">🔊 Nghe câu</button>
        </div>
        <div class="runner-target" id="shuffle-target"></div>
        <div class="runner-pool" id="shuffle-pool">
          ${shuffle(item.tokens).map((w, wi) => `<span class="runner-chip" data-word="${w.replace(/"/g, "&quot;")}" data-pool-idx="${wi}">${w}</span>`).join("")}
        </div>
        ${item.word.viFull ? `
        <div class="runner-translate">
          <button class="btn btn-ghost btn-sm" id="btn-translate" type="button">🌐 Dịch</button>
          <div class="translate-text" id="translate-text" style="display:none;margin-top:8px;color:var(--ink-soft);"></div>
        </div>` : ""}`;
    }

    host.innerHTML = `
      <div class="runner-card">
        ${round > 1 ? `<div class="prompt-label" style="margin-bottom:6px;">🔁 Làm lại các câu sai — vòng ${round}</div>` : ""}
        ${renderDots()}
        ${body}
        <div class="runner-feedback" id="runner-feedback"></div>
        <div class="runner-actions" id="runner-actions"></div>
      </div>`;

    if (stageKey === "missing-word") {
      // cô Hiền: do NOT read the sentence before the student answers — it would give the answer away.
      // Stop anything still being read from the previous question; the full sentence (answer included)
      // is read only after the student has chosen (see finishAnswer), and the prompt can then be tapped to hear it again.
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      const promptEl = document.getElementById("prompt-speak");
      if (promptEl) {
        promptEl.addEventListener("click", () => {
          if (host.querySelector('.runner-opt[data-locked="1"]')) speakWord(item.word.example);
        });
      }
    }

    if ((stageKey === "picture-matching" && !item.word.textMatch) || stageKey === "multiple-choice") {
      speakWord(item.word.en);
      const promptEl = document.getElementById("prompt-speak");
      if (promptEl) {
        promptEl.style.cursor = "pointer";
        promptEl.addEventListener("click", () => speakWord(item.word.en));
      }
    }

    if (stageKey === "sentence-shuffle") {
      speakWord(item.answer);
      const hearBtn = document.getElementById("btn-hear-sentence");
      if (hearBtn) hearBtn.addEventListener("click", () => speakWord(item.answer));
    }

    const translateBtn = document.getElementById("btn-translate");
    if (translateBtn) {
      translateBtn.addEventListener("click", () => {
        const box = document.getElementById("translate-text");
        box.style.display = "block";
        if (stageKey === "sentence-shuffle") {
          box.textContent = item.word.viFull;
        } else {
          const answered = !!host.querySelector('.runner-opt[data-locked="1"]');
          box.textContent = answered ? item.word.viFull : item.word.viBlanked;
        }
      });
    }

    wireItem(item);
  }

  function revealFullTranslation() {
    const box = document.getElementById("translate-text");
    if (!box) return;
    box.style.display = "block";
    box.textContent = box.dataset.viFull || box.textContent;
  }

  function wireItem(item) {
    const feedback = document.getElementById("runner-feedback");
    const actions = document.getElementById("runner-actions");
    const translateBox = document.getElementById("translate-text");
    if (translateBox && item.word.viFull) translateBox.dataset.viFull = item.word.viFull;

    function finishAnswer(correct) {
      recordExposure(currentUnit.id, item.word.id, correct);
      if (!correct) wrongQueue.push(item);
      feedback.textContent = correct ? "✓ Correct!" : "✗ Chưa đúng — đáp án đúng đã hiện phía trên.";
      feedback.className = "runner-feedback " + (correct ? "ok" : "no");
      if (stageKey === "picture-matching" && item.word.note) {
        const noteEl = document.createElement("div");
        noteEl.style.cssText = "margin-top:6px;font-weight:800;color:var(--ink);";
        noteEl.textContent = `${item.word.en} = ${item.word.note}`;
        feedback.appendChild(noteEl);
      }
      window.EQMascot && window.EQMascot.show("mascot-box", correct ? "correct" : "wrong");
      revealFullTranslation();
      if (stageKey === "missing-word" && item.word.example) {
        speakWord(item.word.example);
        const promptEl = document.getElementById("prompt-speak");
        if (promptEl) { promptEl.style.cursor = "pointer"; promptEl.insertAdjacentText("afterbegin", "🔊 "); }
      }
      const isLastOfQueue = i === queue.length - 1;
      actions.innerHTML = `<button class="btn btn-primary" id="runner-continue">${isLastOfQueue ? "Tiếp tục" : "Câu tiếp theo"}</button>`;
      document.getElementById("runner-continue").addEventListener("click", () => {
        i++;
        if (i >= queue.length) {
          if (wrongQueue.length > 0) {
            queue = wrongQueue;
            wrongQueue = [];
            i = 0;
            round++;
            renderItem();
          } else {
            onDone();
          }
        } else {
          renderItem();
        }
      });
    }

    if (stageKey === "picture-matching" || stageKey === "multiple-choice" || stageKey === "missing-word") {
      const optSelector = stageKey === "picture-matching" && !item.word.textMatch ? ".runner-pic-opt" : ".runner-opt";
      host.querySelectorAll(optSelector).forEach(opt => {
        opt.addEventListener("click", () => {
          if (host.querySelector(`${optSelector}[data-locked="1"]`)) return;
          const chosen = Number(opt.dataset.idx);
          const correct = chosen === item.correctIdx;

          let question, chosenLabel, correctLabel;
          if (stageKey === "picture-matching") {
            question = item.word.textMatch ? `"${item.word.vi}" in English?` : `Picture for "${item.word.en}"`;
            chosenLabel = item.opts[chosen].en;
            correctLabel = item.word.en;
            speakWord(item.opts[chosen].en);
          } else if (stageKey === "multiple-choice") {
            question = `What does "${item.word.en}" mean?`;
            chosenLabel = item.opts[chosen];
            correctLabel = item.opts[item.correctIdx];
          } else {
            question = item.sentence;
            chosenLabel = item.opts[chosen];
            correctLabel = item.opts[item.correctIdx];
          }

          eqRecordAndSave(`${stageKey}-${item.word.id}`, question, chosenLabel, correctLabel, correct);
          window.EQSound && (correct ? window.EQSound.correct() : window.EQSound.wrong());

          host.querySelectorAll(optSelector).forEach(o => o.dataset.locked = "1");
          host.querySelector(`${optSelector}[data-idx="${item.correctIdx}"]`)?.classList.add("correct");
          if (!correct) opt.classList.add("incorrect");

          finishAnswer(correct);
        });
      });
    } else if (stageKey === "sentence-shuffle") {
      const target = document.getElementById("shuffle-target");
      const pool = document.getElementById("shuffle-pool");
      pool.querySelectorAll(".runner-chip").forEach(chip => {
        chip.addEventListener("click", () => {
          if (pool.dataset.locked === "1") return;
          speakWord(chip.dataset.word);
          chip.classList.add("used");
          const clone = document.createElement("span");
          clone.className = "runner-chip";
          clone.textContent = chip.dataset.word;
          clone.addEventListener("click", () => {
            if (pool.dataset.locked === "1") return;
            clone.remove();
            chip.classList.remove("used");
          });
          target.appendChild(clone);
          if (target.children.length === item.tokens.length) {
            pool.dataset.locked = "1";
            const built = Array.from(target.children).map(c => c.textContent).join(" ");
            const norm = s => s.toLowerCase().replace(/[.?!]/g, "").replace(/\s+/g, " ").trim();
            const correct = norm(built) === norm(item.answer);
            eqRecordAndSave(`sentence-shuffle-${item.word.id}`, item.word.vi, built, item.answer, correct);
            window.EQSound && (correct ? window.EQSound.correct() : window.EQSound.wrong());
            if (!correct) {
              const reveal = document.createElement("div");
              reveal.className = "prompt-label";
              reveal.style.marginTop = "8px";
              reveal.textContent = `Đáp án đúng: ${item.answer}`;
              target.insertAdjacentElement("afterend", reveal);
            }
            setTimeout(() => finishAnswer(correct), 400);
          }
        });
      });
    }
  }

  renderItem();
}

// ============================================================
// Tap Pairs (whole board — all pairs on one screen)
// ============================================================
function renderTapPairs(host, unit, onDone) {
  const words = unit.words.filter(w => w.stages && w.stages.includes("tap-pairs"));
  const leftItems = words.map(w => ({ id: w.id, text: w.en }));
  const rightItems = shuffle(words.map(w => ({ id: w.id, text: w.vi })));
  const leftShuffled = shuffle(leftItems);

  host.innerHTML = `
    <div class="runner-card">
      <div class="runner-prompt"><div class="prompt-label">Chạm để ghép cặp đúng</div></div>
      <div class="pairs-board">
        <div class="pairs-col" id="pairs-left"></div>
        <div class="pairs-col" id="pairs-right"></div>
      </div>
      <div class="runner-feedback" id="pairs-feedback"></div>
      <div class="runner-actions" id="pairs-actions"></div>
    </div>`;

  const leftCol = document.getElementById("pairs-left");
  const rightCol = document.getElementById("pairs-right");
  leftCol.innerHTML = leftShuffled.map(x => `<div class="pair-tile" data-id="${x.id}" data-side="l">${x.text}</div>`).join("");
  rightCol.innerHTML = rightItems.map(x => `<div class="pair-tile" data-id="${x.id}" data-side="r">${x.text}</div>`).join("");

  let selectedLeft = null, selectedRight = null;
  let matched = 0;

  function tileClick(e) {
    const tile = e.currentTarget;
    if (tile.classList.contains("matched")) return;
    const side = tile.dataset.side;

    if (side === "l") {
      speakWord(tile.textContent);
      if (selectedLeft) selectedLeft.classList.remove("selected");
      selectedLeft = tile;
      tile.classList.add("selected");
    } else {
      if (selectedRight) selectedRight.classList.remove("selected");
      selectedRight = tile;
      tile.classList.add("selected");
    }

    if (selectedLeft && selectedRight) {
      const isMatch = selectedLeft.dataset.id === selectedRight.dataset.id;
      window.EQSound && (isMatch ? window.EQSound.correct() : window.EQSound.wrong());
      window.EQMascot && window.EQMascot.show("mascot-box", isMatch ? "correct" : "wrong");
      if (isMatch) {
        selectedLeft.classList.remove("selected");
        selectedRight.classList.remove("selected");
        selectedLeft.classList.add("matched");
        selectedRight.classList.add("matched");
        recordExposure(currentUnit.id, selectedLeft.dataset.id, true);
        matched++;
        selectedLeft = null; selectedRight = null;
        if (matched === leftShuffled.length) {
          document.getElementById("pairs-feedback").textContent = "✓ Ghép hết rồi!";
          document.getElementById("pairs-feedback").className = "runner-feedback ok";
          document.getElementById("pairs-actions").innerHTML = `<button class="btn btn-primary" id="pairs-continue">Tiếp tục</button>`;
          document.getElementById("pairs-continue").addEventListener("click", onDone);
        }
      } else {
        const l = selectedLeft, r = selectedRight;
        l.classList.add("shake"); r.classList.add("shake");
        setTimeout(() => {
          l.classList.remove("selected", "shake");
          r.classList.remove("selected", "shake");
        }, 350);
        selectedLeft = null; selectedRight = null;
      }
    }
  }

  host.querySelectorAll(".pair-tile").forEach(t => t.addEventListener("click", tileClick));
}

// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("unit-select-grid")) return; // not on vocabulary page
  renderUnitSelect();
  const wantedUnit = new URLSearchParams(window.location.search).get("unit");
  if (wantedUnit && VOCAB_UNITS_G4.some(u => u.id === wantedUnit)) openUnit(wantedUnit);
  document.getElementById("btn-back-to-units")?.addEventListener("click", (e) => { e.preventDefault(); backToUnits(); });
});
})();
