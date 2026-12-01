// ============================================================
// Vocabulary (Khối 7) — interactive learning path
// Same engine as vocabulary.js (Grade 5) — only VOCAB_UNITS_G7 data
// and the localStorage key differ, so Grade 7 progress never mixes
// with Grade 5 progress.
//
// NOTE: uses `var` (not `const`) so this becomes a real `window`
// property — teacher-dashboard.js auto-discovers every grade's
// catalog this way, matching the VOCAB_UNITS_G<N> naming pattern.
// ============================================================

var VOCAB_UNITS_G7 = [
  {
    id: "g7-unit1",
    number: 1,
    title: "Hobbies",
    subtitle: "Global Success 7 · New Vocabulary",
    words: [
      // Tap Pairs — from slides 2 & 3 (13 words)
      { id: "g7u1-go-upstairs", en: "go upstairs", vi: "đi lên lầu", stages: ["tap-pairs"] },
      { id: "g7u1-make-it-yourself", en: "make it yourself", vi: "tự làm lấy", stages: ["tap-pairs"] },
      { id: "g7u1-doll", en: "doll", vi: "búp bê", stages: ["tap-pairs"] },
      { id: "g7u1-dollhouse", en: "dollhouse", vi: "nhà búp bê", stages: ["tap-pairs"] },
      { id: "g7u1-build", en: "build", vi: "xây dựng", stages: ["tap-pairs"] },
      { id: "g7u1-cardboard", en: "cardboard", vi: "bìa giấy cứng", stages: ["tap-pairs"] },
      { id: "g7u1-glue", en: "glue", vi: "keo dán", stages: ["tap-pairs"] },
      { id: "g7u1-creativity", en: "creativity", vi: "sự sáng tạo", stages: ["tap-pairs"] },
      { id: "g7u1-horse-riding", en: "horse riding", vi: "cưỡi ngựa", stages: ["tap-pairs"] },
      { id: "g7u1-rather", en: "rather", vi: "khá", stages: ["tap-pairs"] },
      { id: "g7u1-unusual", en: "unusual", vi: "hiếm, lạ thường", stages: ["tap-pairs"] },
      { id: "g7u1-common", en: "common", vi: "phổ biến", stages: ["tap-pairs"] },
      { id: "g7u1-would-love-to", en: "would love to", vi: "yêu thích làm cái gì đó", stages: ["tap-pairs"] },

      // Picture Matching — from slides 4 & 5 (11 words)
      { id: "g7u1-making-models", en: "making models", vi: "làm mô hình", icon: "img/vocab-g7-u1-making-models.jpg", stages: ["picture-matching"] },
      { id: "g7u1-riding-a-horse", en: "riding a horse", vi: "cưỡi ngựa", icon: "img/vocab-g7-u1-riding-a-horse.jpg", stages: ["picture-matching"] },
      { id: "g7u1-collecting-coins", en: "collecting coins", vi: "sưu tập đồng tiền xu", icon: "img/vocab-g7-u1-collecting-coins.jpg", stages: ["picture-matching"] },
      { id: "g7u1-gardening", en: "gardening", vi: "làm vườn", icon: "img/vocab-g7-u1-gardening.jpg", stages: ["picture-matching", "multiple-choice", "missing-word"], example: "My grandmother loves gardening every weekend.", blank: "gardening", viFull: "Bà tôi thích làm vườn vào mỗi cuối tuần.", viBlanked: "Bà tôi thích ___ vào mỗi cuối tuần." },
      { id: "g7u1-building-dollhouses", en: "building dollhouses", vi: "làm nhà búp bê", icon: "img/vocab-g7-u1-building-dollhouses.jpg", stages: ["picture-matching"] },
      { id: "g7u1-collecting-teddy-bears", en: "collecting teddy bears", vi: "sưu tập gấu bông", icon: "img/vocab-g7-u1-collecting-teddy-bears.jpg", stages: ["picture-matching"] },
      { id: "g7u1-go-jogging", en: "go jogging", vi: "đi chạy bộ", icon: "img/vocab-g7-u1-go-jogging.jpg", stages: ["picture-matching"] },
      { id: "g7u1-go-swimming", en: "go swimming", vi: "đi bơi", icon: "img/vocab-g7-u1-go-swimming.jpg", stages: ["picture-matching"] },
      { id: "g7u1-do-judo", en: "do judo", vi: "tập judo", icon: "img/vocab-g7-u1-do-judo.jpg", stages: ["picture-matching"] },
      { id: "g7u1-do-yoga", en: "do yoga", vi: "tập yoga", icon: "img/vocab-g7-u1-do-yoga.jpg", stages: ["picture-matching"] },
      { id: "g7u1-collect-dolls", en: "collect dolls", vi: "sưu tập búp bê", icon: "img/vocab-g7-u1-collect-dolls.jpg", stages: ["picture-matching"] },

      // Multiple Choice / Missing Word / Sentence Shuffle — from slides 6, 7 & 8
      { id: "g7u1-divide-into", en: "divide something into something", vi: "phân chia cái gì thành...", example: "We divided the garden into four small parts.", blank: "divided", stages: ["multiple-choice", "missing-word"], viFull: "Chúng tôi chia khu vườn thành bốn phần nhỏ.", viBlanked: "Chúng tôi ___ khu vườn thành bốn phần nhỏ." },
      { id: "g7u1-belong-to", en: "belong to somebody or something", vi: "thuộc về cái gì/ai", example: "This part of the garden belongs to me.", blank: "belongs to", stages: ["multiple-choice", "missing-word"], viFull: "Phần vườn này thuộc về tôi.", viBlanked: "Phần vườn này ___ tôi." },
      { id: "g7u1-outdoor-activity", en: "outdoor activity", vi: "hoạt động ngoài trời", example: "Gardening is a fun outdoor activity.", blank: "outdoor activity", stages: ["multiple-choice", "missing-word"], viFull: "Làm vườn là một hoạt động ngoài trời thú vị.", viBlanked: "Làm vườn là một ___ thú vị." },
      { id: "g7u1-even-for", en: "even for", vi: "thậm chí đối với", example: "This job is hard, even for adults.", blank: "even for", stages: ["multiple-choice", "missing-word"], viFull: "Công việc này khó, thậm chí đối với người lớn.", viBlanked: "Công việc này khó, ___ người lớn." },
      { id: "g7u1-insect", en: "insect", vi: "côn trùng", example: "We found many insects in the garden.", blank: "insects", stages: ["multiple-choice", "missing-word"], viFull: "Chúng tôi tìm thấy nhiều côn trùng trong vườn.", viBlanked: "Chúng tôi tìm thấy nhiều ___ trong vườn." },
      { id: "g7u1-bug", en: "bug", vi: "bọ", example: "A small bug was sitting on a leaf.", blank: "bug", stages: ["multiple-choice"], viFull: "Một con bọ nhỏ đang đậu trên một chiếc lá.", viBlanked: "Một con ___ nhỏ đang đậu trên một chiếc lá." },
      { id: "g7u1-learn-to", en: "learn to", vi: "học cách làm...", example: "Gardening helps children learn to take care of plants.", blank: "learn to", stages: ["multiple-choice"], viFull: "Làm vườn giúp trẻ em học cách chăm sóc cây cối.", viBlanked: "Làm vườn giúp trẻ em ___ chăm sóc cây cối." },
      { id: "g7u1-patient", en: "patient", vi: "kiên nhẫn", example: "You need to be patient when you grow plants.", blank: "patient", stages: ["multiple-choice"], viFull: "Bạn cần kiên nhẫn khi trồng cây.", viBlanked: "Bạn cần ___ khi trồng cây." },
      { id: "g7u1-take-on-responsibility", en: "take on responsibility", vi: "đảm nhận trách nhiệm", example: "Each child had to take on responsibility for a small garden.", blank: "take on responsibility", stages: ["multiple-choice", "sentence-shuffle"], viFull: "Mỗi đứa trẻ phải đảm nhận trách nhiệm với một khu vườn nhỏ.", viBlanked: "Mỗi đứa trẻ phải ___ với một khu vườn nhỏ.", chunks: ["Each child", "had to", "take on responsibility", "for a small garden."] },
      { id: "g7u1-grow-to", en: "grow to", vi: "phát triển thành", example: "A small seed can grow to become a big tree.", blank: "grow to", stages: ["multiple-choice", "sentence-shuffle"], viFull: "Một hạt giống nhỏ có thể phát triển thành một cây to.", viBlanked: "Một hạt giống nhỏ có thể ___ một cây to.", chunks: ["A small seed", "can grow to", "become a big tree."] },
      { id: "g7u1-maturity", en: "maturity", vi: "trưởng thành", example: "It takes months for a plant to reach maturity.", blank: "maturity", stages: ["multiple-choice", "sentence-shuffle"], viFull: "Phải mất nhiều tháng để một cái cây trưởng thành.", viBlanked: "Phải mất nhiều tháng để một cái cây đạt đến ___.", chunks: ["It takes months", "for a plant", "to reach maturity."] },
      { id: "g7u1-water", en: "water", vi: "tưới nước", example: "We watered the plants every morning.", blank: "watered", stages: ["multiple-choice", "sentence-shuffle"], viFull: "Chúng tôi tưới cây mỗi sáng.", viBlanked: "Chúng tôi ___ cây mỗi sáng.", chunks: ["We watered", "the plants", "every morning."] },
      { id: "g7u1-die", en: "die", vi: "chết", example: "The plant died because nobody watered it.", blank: "died", stages: ["multiple-choice", "sentence-shuffle"], viFull: "Cái cây đã chết vì không ai tưới nó.", viBlanked: "Cái cây đã ___ vì không ai tưới nó.", chunks: ["The plant died", "because nobody", "watered it."] },
      { id: "g7u1-valuable-lesson", en: "valuable lesson", vi: "bài học giá trị", example: "Gardening taught me a valuable lesson.", blank: "valuable lesson", stages: ["multiple-choice", "sentence-shuffle"], viFull: "Làm vườn đã dạy tôi một bài học giá trị.", viBlanked: "Làm vườn đã dạy tôi một ___.", chunks: ["Gardening taught me", "a valuable lesson."] },
      { id: "g7u1-responsibility", en: "responsibility", vi: "trách nhiệm", example: "Taking care of a garden is a big responsibility.", blank: "responsibility", stages: ["multiple-choice"], viFull: "Chăm sóc một khu vườn là một trách nhiệm lớn.", viBlanked: "Chăm sóc một khu vườn là một ___ lớn." },
      { id: "g7u1-join-in", en: "join in", vi: "tham gia vào", example: "Would you like to join in our garden club?", blank: "join in", stages: ["multiple-choice"], viFull: "Bạn có muốn tham gia câu lạc bộ làm vườn của chúng tôi không?", viBlanked: "Bạn có muốn ___ câu lạc bộ làm vườn của chúng tôi không?" },
      { id: "g7u1-love-ving", en: "love doing something", vi: "yêu thích làm cái gì", example: "I love gardening every weekend.", blank: "love gardening", stages: ["multiple-choice"], viFull: "Tôi thích làm vườn vào mỗi cuối tuần.", viBlanked: "Tôi ___ vào mỗi cuối tuần." },
    ],
  },
  {
    id: "g7-unit2",
    number: 2,
    title: "Healthy Living",
    subtitle: "Global Success 7 · New Vocabulary",
    words: [
      // Tap Pairs (13 words)
      { id: "g7u2-picture", en: "picture", vi: "ảnh, bức tranh", stages: ["tap-pairs"] },
      { id: "g7u2-boat", en: "boat", vi: "chèo thuyền", stages: ["tap-pairs"] },
      { id: "g7u2-neighbourhood", en: "neighbourhood", vi: "khu phố", stages: ["tap-pairs"] },
      { id: "g7u2-outdoor-activities", en: "outdoor activities", vi: "hoạt động ngoài trời", stages: ["tap-pairs", "sentence-shuffle"], example: "Outdoor activities are good for you.", viFull: "Các hoạt động ngoài trời tốt cho bạn.", chunks: ["Outdoor activities", "are", "good for you."] },
      { id: "g7u2-good-for", en: "good for something", vi: "tốt cho...", stages: ["tap-pairs"] },
      { id: "g7u2-go-cycling", en: "go cycling", vi: "đi đạp xe đạp", stages: ["tap-pairs"] },
      { id: "g7u2-countryside", en: "countryside", vi: "vùng nông thôn", stages: ["tap-pairs"] },
      { id: "g7u2-fresh-air", en: "fresh air", vi: "không khí trong lành", stages: ["tap-pairs"] },
      { id: "g7u2-a-lot-of", en: "a lot of", vi: "nhiều", stages: ["tap-pairs"] },
      { id: "g7u2-bring", en: "bring", vi: "mang, đem", stages: ["tap-pairs"] },
      { id: "g7u2-join-somebody", en: "join somebody", vi: "tham gia cùng với ai", stages: ["tap-pairs"] },
      { id: "g7u2-at-noon", en: "at noon", vi: "vào buổi trưa", stages: ["tap-pairs"] },
      { id: "g7u2-get-sunburn", en: "get sunburn", vi: "bị cháy nắng", stages: ["tap-pairs"] },

      // Picture Matching (8 words) — ảnh do cô Hiền gửi
      { id: "g7u2-lip-balm", en: "lip balm", vi: "son dưỡng môi", icon: "img/vocab-g7-u2-lip-balm.jpg", stages: ["picture-matching"] },
      { id: "g7u2-chapped-lips", en: "chapped lips", vi: "môi khô nẻ, nứt nẻ", icon: "img/vocab-g7-u2-chapped-lips.jpg", stages: ["picture-matching"] },
      { id: "g7u2-suncream", en: "suncream", vi: "kem chống nắng", icon: "img/vocab-g7-u2-suncream.jpg", stages: ["picture-matching"] },
      { id: "g7u2-lunch-box", en: "lunch box", vi: "hộp cơm trưa", icon: "img/vocab-g7-u2-lunch-box.jpg", stages: ["picture-matching"] },
      { id: "g7u2-boating", en: "boating", vi: "chèo thuyền", icon: "img/vocab-g7-u2-boating.jpg", stages: ["picture-matching"] },
      { id: "g7u2-cycling", en: "cycling", vi: "đạp xe đạp", icon: "img/vocab-g7-u2-cycling.jpg", stages: ["picture-matching"] },
      { id: "g7u2-red-spots", en: "red spots", vi: "các đốm đỏ", icon: "img/vocab-g7-u2-red-spots.jpg", stages: ["picture-matching"] },
      { id: "g7u2-coloured-vegetables", en: "coloured vegetables", vi: "rau củ có màu sắc", icon: "img/vocab-g7-u2-coloured-vegetables.jpg", stages: ["picture-matching"] },

      // Multiple Choice (10 words)
      { id: "g7u2-dim-light", en: "dim light", vi: "ánh sáng mờ", stages: ["multiple-choice"] },
      { id: "g7u2-keep-fit", en: "keep fit", vi: "giữ dáng", stages: ["multiple-choice"] },
      { id: "g7u2-enough-sleep", en: "enough sleep", vi: "ngủ đủ", stages: ["multiple-choice", "sentence-shuffle"], example: "You should get enough sleep.", viFull: "Bạn nên ngủ đủ giấc.", chunks: ["You should", "get", "enough sleep."] },
      { id: "g7u2-less", en: "less", vi: "ít", stages: ["multiple-choice"] },
      { id: "g7u2-wash-your-face", en: "wash your face", vi: "rửa mặt", stages: ["multiple-choice", "sentence-shuffle"], example: "Wash your face twice a day.", viFull: "Hãy rửa mặt một ngày hai lần.", chunks: ["Wash your face", "twice a day."] },
      { id: "g7u2-special-soap", en: "special soap", vi: "xà phòng đặc biệt", stages: ["multiple-choice"] },
      { id: "g7u2-twice-a-day", en: "twice a day", vi: "1 ngày 2 lần", stages: ["multiple-choice"] },
      { id: "g7u2-pop-spots", en: "pop spots", vi: "nặn mụn", stages: ["multiple-choice"] },
      { id: "g7u2-common", en: "common", vi: "phổ biến, xuất hiện thường xuyên", stages: ["multiple-choice", "sentence-shuffle"], example: "This problem is very common.", viFull: "Vấn đề này rất phổ biến.", chunks: ["This problem", "is", "very common."] },
      { id: "g7u2-id-love-to", en: "I'd love to", vi: "tôi muốn...", stages: ["multiple-choice", "sentence-shuffle"], example: "I'd love to go cycling in the countryside.", viFull: "Tôi muốn đi đạp xe ở vùng nông thôn.", chunks: ["I'd love to", "go cycling", "in the countryside."] },

      // Missing Word (6 sentences)
      { id: "g7u2-see-sb-ving", en: "see somebody doing something", vi: "nhìn thấy ai đó làm cái gì đó", example: "I see a lot of people exercising in the park.", blank: "exercising", stages: ["missing-word"], viFull: "Tôi thấy rất nhiều người đang tập thể dục trong công viên.", viBlanked: "Tôi thấy rất nhiều người đang ___ trong công viên." },
      { id: "g7u2-popular", en: "popular", vi: "phổ biến, được nhiều người ưa thích", example: "This café is very popular.", blank: "popular", stages: ["missing-word"], viFull: "Quán cà phê này rất được nhiều người ưa thích.", viBlanked: "Quán cà phê này rất ___." },
      { id: "g7u2-sound-adj", en: "sound + adjective", vi: "nghe có vẻ", example: "It sounds interesting.", blank: "sounds", stages: ["missing-word"], viFull: "Nghe có vẻ thú vị.", viBlanked: "___ thú vị." },
      { id: "g7u2-get-sunburn-ex", en: "get sunburn", vi: "bị cháy nắng", example: "Put on suncream, or you will get sunburn.", blank: "get sunburn", stages: ["missing-word"], viFull: "Hãy thoa kem chống nắng, nếu không bạn sẽ bị cháy nắng.", viBlanked: "Hãy thoa kem chống nắng, nếu không bạn sẽ ___." },
      { id: "g7u2-good-for-ex", en: "good for something", vi: "tốt cho...", example: "Cycling is good for your health.", blank: "good for", stages: ["missing-word"], viFull: "Đạp xe tốt cho sức khỏe của bạn.", viBlanked: "Đạp xe ___ sức khỏe của bạn." },
      { id: "g7u2-bring-ex", en: "bring", vi: "mang, đem", example: "Don't forget to bring a lunch box.", blank: "bring", stages: ["missing-word"], viFull: "Đừng quên mang theo hộp cơm trưa.", viBlanked: "Đừng quên ___ theo hộp cơm trưa." },
    ],
  },
  {
    id: "g7-unit3",
    number: 3,
    title: "Community Service",
    subtitle: "Global Success 7 · New Vocabulary",
    words: [
      // Tap Pairs (8 words)
      { id: "g7u3-are-you-back", en: "Are you back in Hanoi?", vi: "Bạn quay trở về Hà Nội à?", stages: ["tap-pairs"] },
      { id: "g7u3-come-back", en: "come back", vi: "quay trở lại", stages: ["tap-pairs"] },
      { id: "g7u3-meet-up", en: "meet up", vi: "gặp gỡ", stages: ["tap-pairs"] },
      { id: "g7u3-wait", en: "wait", vi: "chờ đợi", stages: ["tap-pairs"] },
      { id: "g7u3-club", en: "club", vi: "câu lạc bộ", stages: ["tap-pairs"] },
      { id: "g7u3-litter", en: "litter", vi: "rác", stages: ["tap-pairs"] },
      { id: "g7u3-plant", en: "plant", vi: "trồng", stages: ["tap-pairs"] },
      { id: "g7u3-teach-taught", en: "teach – taught", vi: "dạy (V2: taught)", stages: ["tap-pairs"] },

      // Picture Matching (8 words) — ảnh do cô Hiền gửi
      { id: "g7u3-board-game", en: "a board game", vi: "trò chơi cờ bàn", icon: "img/vocab-g7-u3-board-game.jpg", stages: ["picture-matching"] },
      { id: "g7u3-pick-up-litter", en: "pick up litter", vi: "nhặt rác", icon: "img/vocab-g7-u3-pick-up-litter.jpg", stages: ["picture-matching"] },
      { id: "g7u3-school-garden", en: "school garden", vi: "khu vườn ở trong trường học", icon: "img/vocab-g7-u3-school-garden.jpg", stages: ["picture-matching", "multiple-choice"] },
      { id: "g7u3-nursing-home", en: "a nursing home", vi: "viện dưỡng lão", icon: "img/vocab-g7-u3-nursing-home.jpg", stages: ["picture-matching"] },
      { id: "g7u3-homeless-children", en: "homeless children", vi: "trẻ em vô gia cư", icon: "img/vocab-g7-u3-homeless-children.jpg", stages: ["picture-matching"] },
      { id: "g7u3-recycle-plastic-bottles", en: "recycle plastic bottles", vi: "tái chế chai nhựa", icon: "img/vocab-g7-u3-recycle-plastic-bottles.jpg", stages: ["picture-matching"] },
      { id: "g7u3-donate-clothes", en: "donate clothes", vi: "quyên góp quần áo", icon: "img/vocab-g7-u3-donate-clothes.jpg", stages: ["picture-matching"] },
      { id: "g7u3-water-plants", en: "water plants", vi: "tưới cây", icon: "img/vocab-g7-u3-water-plants.jpg", stages: ["picture-matching"] },

      // Multiple Choice (8 words: school garden above + 7 below) — 4 of them also used in Sentence Shuffle
      { id: "g7u3-community-activities", en: "community activities", vi: "các hoạt động cộng đồng", stages: ["multiple-choice", "sentence-shuffle"], example: "Our club joins many community activities.", viFull: "Câu lạc bộ của chúng tôi tham gia nhiều hoạt động cộng đồng.", chunks: ["Our club", "joins", "many", "community activities."] },
      { id: "g7u3-pick-up", en: "pick up", vi: "nhặt lên, cầm lên", stages: ["multiple-choice"] },
      { id: "g7u3-fantastic", en: "fantastic", vi: "tuyệt vời", stages: ["multiple-choice", "sentence-shuffle"], example: "The school garden looks fantastic.", viFull: "Khu vườn trường trông thật tuyệt vời.", chunks: ["The school garden", "looks", "fantastic."] },
      { id: "g7u3-donate", en: "donate", vi: "quyên góp", stages: ["multiple-choice", "sentence-shuffle"], example: "We donated clothes to a nursing home.", viFull: "Chúng tôi đã quyên góp quần áo cho một viện dưỡng lão.", chunks: ["We", "donated clothes", "to", "a nursing home."] },
      { id: "g7u3-lets-v", en: "Let's + V", vi: "hãy cùng nhau...", stages: ["multiple-choice", "sentence-shuffle"], example: "Let's pick up litter in the park.", viFull: "Hãy cùng nhau nhặt rác trong công viên.", chunks: ["Let's", "pick up litter", "in the park."] },
      { id: "g7u3-exchange-for", en: "exchange something for something", vi: "đổi cái gì để lấy cái gì", stages: ["multiple-choice"] },
      { id: "g7u3-clean-the-playground", en: "clean the playground", vi: "dọn dẹp sân chơi", stages: ["multiple-choice"] },

      // Missing Word (5 sentences)
      { id: "g7u3-come-back-ex", en: "come back", vi: "quay trở lại", example: "When will you come back to Hanoi?", blank: "come back", stages: ["missing-word"], viFull: "Khi nào bạn quay trở lại Hà Nội?", viBlanked: "Khi nào bạn ___ Hà Nội?" },
      { id: "g7u3-meet-up-ex", en: "meet up", vi: "gặp gỡ", example: "Let's meet up at the park this Sunday.", blank: "meet up", stages: ["missing-word"], viFull: "Chủ nhật này chúng ta hãy gặp nhau ở công viên nhé.", viBlanked: "Chủ nhật này chúng ta hãy ___ ở công viên nhé." },
      { id: "g7u3-wait-ex", en: "wait", vi: "chờ đợi", example: "Please wait for me at the school gate.", blank: "wait", stages: ["missing-word"], viFull: "Hãy chờ tôi ở cổng trường nhé.", viBlanked: "Hãy ___ tôi ở cổng trường nhé." },
      { id: "g7u3-plant-ex", en: "plant", vi: "trồng", example: "We planted trees in the school garden last summer.", blank: "planted", stages: ["missing-word"], viFull: "Chúng tôi đã trồng cây trong vườn trường vào mùa hè năm ngoái.", viBlanked: "Chúng tôi đã ___ cây trong vườn trường vào mùa hè năm ngoái." },
      { id: "g7u3-taught-ex", en: "teach – taught", vi: "dạy", example: "Last year, we taught English to homeless children.", blank: "taught", stages: ["missing-word"], viFull: "Năm ngoái, chúng tôi đã dạy tiếng Anh cho trẻ em vô gia cư.", viBlanked: "Năm ngoái, chúng tôi đã ___ tiếng Anh cho trẻ em vô gia cư." },
    ],
  },
  {
    id: "g7-unit4",
    number: 4,
    title: "Music And Arts",
    subtitle: "Global Success 7 · New Vocabulary",
    words: [
      // Tap Pairs (10 words) — from teacher Hien's slides
      { id: "g7u4-classical-music", en: "classical music", vi: "nhạc cổ điển", stages: ["tap-pairs"] },
      { id: "g7u4-play-the-piano", en: "play the piano", vi: "chơi đàn piano", stages: ["tap-pairs"] },
      { id: "g7u4-spare-time", en: "in my spare time", vi: "vào thời gian rảnh của tôi", stages: ["tap-pairs"] },
      { id: "g7u4-instrument", en: "instrument", vi: "nhạc cụ", stages: ["tap-pairs"] },
      { id: "g7u4-hobby", en: "hobby", vi: "sở thích", stages: ["tap-pairs"] },
      { id: "g7u4-take-photos", en: "take photos", vi: "chụp ảnh", stages: ["tap-pairs"] },
      { id: "g7u4-landscape", en: "landscape", vi: "phong cảnh", stages: ["tap-pairs"] },
      { id: "g7u4-share", en: "share", vi: "chia sẻ", stages: ["tap-pairs"] },
      { id: "g7u4-impressive", en: "impressive", vi: "ấn tượng", stages: ["tap-pairs"] },
      { id: "g7u4-object", en: "object", vi: "đồ vật, hiện vật", stages: ["tap-pairs"] },

      // Picture Matching (8 words) — ảnh do cô Hiền gửi
      { id: "g7u4-paintbrush", en: "paintbrush", vi: "cọ vẽ", icon: "img/vocab-g7-u4-paintbrush.jpg", stages: ["picture-matching"] },
      { id: "g7u4-camera", en: "camera", vi: "máy ảnh", icon: "img/vocab-g7-u4-camera.jpg", stages: ["picture-matching"] },
      { id: "g7u4-painting", en: "painting", vi: "bức tranh", icon: "img/vocab-g7-u4-painting.jpg", stages: ["picture-matching"] },
      { id: "g7u4-musical-instruments", en: "musical instruments", vi: "nhạc cụ", icon: "img/vocab-g7-u4-musical-instruments.jpg", stages: ["picture-matching"] },
      { id: "g7u4-water-puppet-show", en: "water puppet show", vi: "múa rối nước", icon: "img/vocab-g7-u4-water-puppet-show.jpg", stages: ["picture-matching"] },
      { id: "g7u4-art-gallery", en: "art gallery", vi: "phòng trưng bày nghệ thuật", icon: "img/vocab-g7-u4-art-gallery.jpg", stages: ["picture-matching"] },
      { id: "g7u4-concert-hall", en: "concert hall", vi: "phòng hòa nhạc", icon: "img/vocab-g7-u4-concert-hall.jpg", stages: ["picture-matching"] },
      { id: "g7u4-actress", en: "actress", vi: "nữ diễn viên", icon: "img/vocab-g7-u4-actress.jpg", stages: ["picture-matching"] },

      // Multiple Choice (11 words) — the 4 marked sentence-shuffle are also used there
      { id: "g7u4-artist", en: "artist", vi: "nghệ sĩ, họa sĩ", stages: ["multiple-choice"] },
      { id: "g7u4-composer", en: "composer", vi: "nhà soạn nhạc", stages: ["multiple-choice"] },
      { id: "g7u4-musician", en: "musician", vi: "nhạc sĩ, nhạc công", stages: ["multiple-choice", "sentence-shuffle"], example: "My uncle is a famous musician.", chunks: ["My uncle", "is", "a famous", "musician."], viHint: "My uncle = chú tôi · musician = nhạc sĩ", viFull: "Chú tôi là một nhạc sĩ nổi tiếng." },
      { id: "g7u4-painter", en: "painter", vi: "họa sĩ", stages: ["multiple-choice"] },
      { id: "g7u4-puppet-theatre", en: "puppet theatre", vi: "nhà hát múa rối", stages: ["multiple-choice"] },
      { id: "g7u4-music-festival", en: "music festival", vi: "lễ hội âm nhạc", stages: ["multiple-choice", "sentence-shuffle"], example: "We went to a music festival last summer.", chunks: ["We", "went", "to a music festival", "last summer."], viHint: "went = đã đi · last summer = mùa hè năm ngoái", viFull: "Mùa hè năm ngoái chúng tôi đã đi lễ hội âm nhạc." },
      { id: "g7u4-for-pleasure", en: "for pleasure", vi: "để giải trí, cho vui", stages: ["multiple-choice", "sentence-shuffle"], example: "I paint for pleasure at weekends.", chunks: ["I", "paint", "for pleasure", "at weekends."], viHint: "paint = vẽ tranh · at weekends = vào cuối tuần", viFull: "Tôi vẽ tranh cho vui vào cuối tuần." },
      { id: "g7u4-id-prefer-to", en: "I'd prefer to + V", vi: "tôi thích ... hơn", stages: ["multiple-choice", "sentence-shuffle"], example: "I'd prefer to go to the art gallery.", chunks: ["I'd prefer to", "go", "to", "the art gallery."], viHint: "go = đi · the art gallery = phòng trưng bày nghệ thuật", viFull: "Tôi thích đi phòng trưng bày nghệ thuật hơn." },
      { id: "g7u4-exhibit", en: "exhibit", vi: "triển lãm", stages: ["multiple-choice"] },
      { id: "g7u4-sculpture", en: "sculpture", vi: "tác phẩm điêu khắc", stages: ["multiple-choice"] },
      { id: "g7u4-foreign-tourist", en: "foreign tourist", vi: "khách du lịch nước ngoài", stages: ["multiple-choice"] },

      // Missing Word (5 sentences)
      { id: "g7u4-different-from-ex", en: "different from", vi: "khác với", example: "Rock music is different from classical music.", blank: "different from", stages: ["missing-word"], viFull: "Nhạc rock khác với nhạc cổ điển.", viBlanked: "Nhạc rock ___ nhạc cổ điển." },
      { id: "g7u4-not-as-fun-as-ex", en: "not as fun as", vi: "không vui bằng", example: "Watching TV is not as fun as playing the piano.", blank: "not as fun as", stages: ["missing-word"], viFull: "Xem TV không vui bằng chơi đàn piano.", viBlanked: "Xem TV ___ chơi đàn piano." },
      { id: "g7u4-share-ex", en: "share", vi: "chia sẻ", example: "I want to share my photos with my friends.", blank: "share", stages: ["missing-word"], viFull: "Tôi muốn chia sẻ ảnh của mình với bạn bè.", viBlanked: "Tôi muốn ___ ảnh của mình với bạn bè." },
      { id: "g7u4-take-photos-ex", en: "take photos", vi: "chụp ảnh", example: "My dad likes to take photos of landscapes.", blank: "take photos", stages: ["missing-word"], viFull: "Bố tôi thích chụp ảnh phong cảnh.", viBlanked: "Bố tôi thích ___ phong cảnh." },
      { id: "g7u4-hobby-ex", en: "hobby", vi: "sở thích", example: "Painting is my favourite hobby.", blank: "hobby", stages: ["missing-word"], viFull: "Vẽ tranh là sở thích yêu thích của tôi.", viBlanked: "Vẽ tranh là ___ yêu thích của tôi." },

      // Sentence Shuffle — 4 more sentences (contain / display / valuable / visited)
      { id: "g7u4-contain", en: "contain", vi: "chứa", stages: ["sentence-shuffle"], example: "This museum contains many old objects.", chunks: ["This museum", "contains", "many", "old objects."], viHint: "contains = chứa · old objects = đồ vật cổ", viFull: "Bảo tàng này chứa nhiều đồ vật cổ." },
      { id: "g7u4-display", en: "display", vi: "trưng bày", stages: ["sentence-shuffle"], example: "The gallery displays paintings by young artists.", chunks: ["The gallery", "displays", "paintings", "by young artists."], viHint: "displays = trưng bày · young artists = họa sĩ trẻ", viFull: "Phòng tranh trưng bày tranh của các họa sĩ trẻ." },
      { id: "g7u4-valuable", en: "valuable", vi: "có giá trị", stages: ["sentence-shuffle"], example: "These sculptures are very valuable.", chunks: ["These sculptures", "are", "very", "valuable."], viHint: "sculptures = tác phẩm điêu khắc · valuable = có giá trị", viFull: "Những tác phẩm điêu khắc này rất có giá trị." },
      { id: "g7u4-visited", en: "visited", vi: "được ghé thăm", stages: ["sentence-shuffle"], example: "Many foreign tourists visited the art museum last year.", chunks: ["Many foreign tourists", "visited", "the art museum", "last year."], viHint: "visited = đã ghé thăm · last year = năm ngoái", viFull: "Năm ngoái, nhiều khách du lịch nước ngoài đã ghé thăm bảo tàng nghệ thuật." },
    ],
  },
  {
    id: "g7-unit5",
    number: 5,
    title: "Food And Drink",
    subtitle: "Global Success 7 · New Vocabulary",
    words: [
      // Tap Pairs (12 words) — from teacher Hien's slides
      { id: "g7u5-what-can-i-get-you", en: "What can I get you?", vi: "Bạn muốn dùng gì?", stages: ["tap-pairs"] },
      { id: "g7u5-an-order-of", en: "an order of ...", vi: "một phần (món) ...", stages: ["tap-pairs"] },
      { id: "g7u5-can", en: "can", vi: "lon", stages: ["tap-pairs"] },
      { id: "g7u5-menu", en: "menu", vi: "thực đơn", stages: ["tap-pairs"] },
      { id: "g7u5-right-back", en: "I'll be right back.", vi: "Tôi sẽ quay lại ngay.", stages: ["tap-pairs"] },
      { id: "g7u5-lemonade", en: "lemonade", vi: "nước chanh", stages: ["tap-pairs"] },
      { id: "g7u5-mineral-water", en: "mineral water", vi: "nước khoáng", stages: ["tap-pairs"] },
      { id: "g7u5-winter-melon-juice", en: "winter melon juice", vi: "nước bí đao", stages: ["tap-pairs"] },
      { id: "g7u5-late-night", en: "late night", vi: "đêm khuya", stages: ["tap-pairs"] },
      { id: "g7u5-bone", en: "bone", vi: "xương", stages: ["tap-pairs"] },
      { id: "g7u5-snack", en: "snack", vi: "bữa ăn nhẹ", stages: ["tap-pairs"] },
      { id: "g7u5-taste", en: "taste", vi: "hương vị", stages: ["tap-pairs"] },

      // Picture Matching (15 words) — ảnh do cô Hiền gửi
      { id: "g7u5-salt", en: "a teaspoon of salt", vi: "một thìa cà phê muối", icon: "img/vocab-g7-u5-salt.jpg", stages: ["picture-matching"] },
      { id: "g7u5-milk", en: "400 millilitres of milk", vi: "400 mi-li-lít sữa", icon: "img/vocab-g7-u5-milk.jpg", stages: ["picture-matching"] },
      { id: "g7u5-beef", en: "a kilo of beef", vi: "một ký thịt bò", icon: "img/vocab-g7-u5-beef.jpg", stages: ["picture-matching"] },
      { id: "g7u5-water", en: "a litre of water", vi: "một lít nước", icon: "img/vocab-g7-u5-water.jpg", stages: ["picture-matching"] },
      { id: "g7u5-sugar", en: "a tablespoon of sugar", vi: "một thìa canh đường", icon: "img/vocab-g7-u5-sugar.jpg", stages: ["picture-matching"] },
      { id: "g7u5-flour", en: "200 grams of flour", vi: "200 gam bột mì", icon: "img/vocab-g7-u5-flour.jpg", stages: ["picture-matching"] },
      { id: "g7u5-spring-rolls", en: "spring rolls", vi: "nem rán, chả giò", icon: "img/vocab-g7-u5-spring-rolls.jpg", stages: ["picture-matching"] },
      { id: "g7u5-omelette", en: "omelette", vi: "trứng tráng", icon: "img/vocab-g7-u5-omelette.jpg", stages: ["picture-matching"] },
      { id: "g7u5-pancakes", en: "pancakes", vi: "bánh kếp", icon: "img/vocab-g7-u5-pancakes.jpg", stages: ["picture-matching"] },
      { id: "g7u5-butter", en: "butter", vi: "bơ", icon: "img/vocab-g7-u5-butter.jpg", stages: ["picture-matching"] },
      { id: "g7u5-onions", en: "onions", vi: "hành tây", icon: "img/vocab-g7-u5-onions.jpg", stages: ["picture-matching"] },
      { id: "g7u5-pepper", en: "pepper", vi: "hạt tiêu", icon: "img/vocab-g7-u5-pepper.jpg", stages: ["picture-matching"] },
      { id: "g7u5-sticky-rice", en: "sticky rice", vi: "gạo nếp, xôi", icon: "img/vocab-g7-u5-sticky-rice.jpg", stages: ["picture-matching"] },
      { id: "g7u5-broken-rice", en: "broken rice", vi: "cơm tấm", icon: "img/vocab-g7-u5-broken-rice.jpg", stages: ["picture-matching"] },
      { id: "g7u5-grilled-pork", en: "grilled pork", vi: "thịt (heo) nướng", icon: "img/vocab-g7-u5-grilled-pork.jpg", stages: ["picture-matching"] },

      // Multiple Choice (9 words)
      { id: "g7u5-pork", en: "pork", vi: "thịt lợn, thịt heo", stages: ["multiple-choice"] },
      { id: "g7u5-fish-sauce", en: "fish sauce", vi: "nước mắm", stages: ["multiple-choice"] },
      { id: "g7u5-roast-chicken", en: "roast chicken", vi: "gà quay", stages: ["multiple-choice"] },
      { id: "g7u5-fried-vegetables", en: "fried vegetables", vi: "rau xào", stages: ["multiple-choice"] },
      { id: "g7u5-fried-tofu", en: "fried tofu", vi: "đậu phụ rán, đậu hũ chiên", stages: ["multiple-choice"] },
      { id: "g7u5-shrimp", en: "shrimp", vi: "tôm", stages: ["multiple-choice"] },
      { id: "g7u5-rice-noodles", en: "rice noodles", vi: "bánh phở, sợi phở", stages: ["multiple-choice"] },
      { id: "g7u5-best-kind-of-rice", en: "the best kind of rice", vi: "loại gạo ngon nhất", stages: ["multiple-choice"] },
      { id: "g7u5-potatoes", en: "potatoes", vi: "khoai tây", stages: ["multiple-choice"] },

      // Missing Word (8 sentences)
      { id: "g7u5-main-ex", en: "main", vi: "chính", example: "Beef and chicken are the main ingredients.", blank: "main", stages: ["missing-word"], viFull: "Thịt bò và thịt gà là những nguyên liệu chính.", viBlanked: "Thịt bò và thịt gà là những nguyên liệu ___." },
      { id: "g7u5-slice-ex", en: "slice", vi: "lát", example: "Put a slice of beef on the noodles.", blank: "slice", stages: ["missing-word"], viFull: "Đặt một lát thịt bò lên trên bánh phở.", viBlanked: "Đặt một ___ thịt bò lên trên bánh phở." },
      { id: "g7u5-common-ex", en: "common", vi: "phổ biến", example: "Pho is a common dish in Viet Nam.", blank: "common", stages: ["missing-word"], viFull: "Phở là một món ăn phổ biến ở Việt Nam.", viBlanked: "Phở là một món ăn ___ ở Việt Nam." },
      { id: "g7u5-big-pot-ex", en: "big pot", vi: "nồi lớn", example: "Cook the bones in a big pot.", blank: "big pot", stages: ["missing-word"], viFull: "Nấu xương trong một nồi lớn.", viBlanked: "Nấu xương trong một ___." },
      { id: "g7u5-thin-slices-ex", en: "cut into thin slices", vi: "thái thành lát mỏng", example: "The beef is cut into thin slices.", blank: "cut into thin slices", stages: ["missing-word"], viFull: "Thịt bò được thái thành lát mỏng.", viBlanked: "Thịt bò được ___." },
      { id: "g7u5-broth-ex", en: "broth", vi: "nước dùng", example: "The broth of pho is made from beef bones.", blank: "broth", stages: ["missing-word"], viFull: "Nước dùng của phở được làm từ xương bò.", viBlanked: "___ của phở được làm từ xương bò." },
      { id: "g7u5-stewing-ex", en: "stewing", vi: "hầm, ninh", example: "My mum is stewing the beef with potatoes.", blank: "stewing", stages: ["missing-word"], viFull: "Mẹ tôi đang hầm thịt bò với khoai tây.", viBlanked: "Mẹ tôi đang ___ thịt bò với khoai tây." },
      { id: "g7u5-boneless-ex", en: "boneless", vi: "không xương", example: "I'd like some boneless chicken, please.", blank: "boneless", stages: ["missing-word"], viFull: "Cho tôi một ít thịt gà không xương nhé.", viBlanked: "Cho tôi một ít thịt gà ___ nhé." },

      // Sentence Shuffle (4 sentences) — viHint translates about half the chunks
      { id: "g7u5-all-times", en: "at all times of the day", vi: "vào mọi thời điểm trong ngày", stages: ["sentence-shuffle"], example: "People eat pho at all times of the day.", chunks: ["People", "eat pho", "at all times", "of the day."], viHint: "eat pho = ăn phở · at all times = vào mọi lúc", viFull: "Mọi người ăn phở vào mọi thời điểm trong ngày." },
      { id: "g7u5-order-of", en: "an order of", vi: "một phần", stages: ["sentence-shuffle"], example: "I'd like an order of spring rolls, please.", chunks: ["I'd like", "an order of", "spring rolls,", "please."], viHint: "I'd like = tôi muốn · spring rolls = nem rán", viFull: "Cho tôi một phần nem rán nhé." },
      { id: "g7u5-can-of", en: "a can of", vi: "một lon", stages: ["sentence-shuffle"], example: "Can I have a can of lemonade, please?", chunks: ["Can I have", "a can of", "lemonade,", "please?"], viHint: "a can of = một lon · lemonade = nước chanh", viFull: "Cho tôi một lon nước chanh được không?" },
      { id: "g7u5-right-back-menu", en: "I'll be right back", vi: "tôi sẽ quay lại ngay", stages: ["sentence-shuffle"], example: "I'll be right back with the menu for you.", chunks: ["I'll be right back", "with", "the menu", "for you."], viHint: "the menu = thực đơn · for you = cho bạn", viFull: "Tôi sẽ quay lại ngay với thực đơn cho bạn." },
    ],
  },
];


// Engine wrapped in (function(){ ... })() so it never clashes with the other grades'
// vocabulary files when the Teacher Dashboard loads all of them on one page.
(function () {
const STAGES = [
  { key: "tap-pairs", title: "Tap Pairs", subtitle: "Ghép từ với nghĩa" },
  { key: "picture-matching", title: "Picture Matching", subtitle: "Chọn hình đúng" },
  { key: "multiple-choice", title: "Multiple Choice", subtitle: "Chọn nghĩa đúng" },
  { key: "missing-word", title: "Missing Word", subtitle: "Chọn từ còn thiếu" },
  { key: "sentence-shuffle", title: "Sentence Shuffle", subtitle: "Sắp xếp câu" },
];

const PASS_LS_KEY = "eq_vocab_progress_g7";

// ============================================================
// Pronunciation — tap any English word/sentence to hear it read aloud
// ============================================================
function speakWord(text) {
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
  grid.innerHTML = VOCAB_UNITS_G7.map(unit => {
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
  currentUnit = VOCAB_UNITS_G7.find(u => u.id === unitId);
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
        <p>${isLast ? "Em đã hoàn thành hết phần Vocabulary của Unit này." : "Sẵn sàng cho dạng bài tiếp theo chưa?"}</p>
        <div class="runner-actions" ${isLast ? 'style="flex-direction:column;align-items:stretch;"' : ""}>
          ${isLast
            ? `${currentUnit.hasGrammar === false ? "" : `<button class="btn btn-primary" id="btn-go-grammar" style="width:100%;white-space:normal;">Tiếp tục sang phần Grammar &rarr;</button>`}<button class="btn ${currentUnit.hasGrammar === false ? "btn-primary" : "btn-secondary"}" id="btn-back-units" style="width:100%;white-space:normal;">Quay lại danh sách Unit</button>`
            : `<button class="btn btn-primary" id="btn-next-stage">Dạng bài tiếp theo &rarr;</button>`}
        </div>
      </div>
    </div>`;
  const nextBtn = document.getElementById("btn-next-stage");
  if (nextBtn) nextBtn.addEventListener("click", () => renderStage(currentStageIdx + 1));
  const backBtn = document.getElementById("btn-back-units");
  if (backBtn) backBtn.addEventListener("click", backToUnits);
  const goGrammarBtn = document.getElementById("btn-go-grammar");
  if (goGrammarBtn) goGrammarBtn.addEventListener("click", () => {
    window.location.href = `unit${currentUnit.number}-grammar-g7.html`;
  });
}

// ============================================================
// Build the item list for a sequential (one-at-a-time) stage
// ============================================================
function buildSequentialItems(stageKey, unit) {
  const wordsForStage = unit.words.filter(w => w.stages && w.stages.includes(stageKey));

  if (stageKey === "picture-matching") {
    const pool = wordsForStage.filter(w => w.icon);
    return pool.map(w => {
      const wIdx = pool.indexOf(w);
      const distractorIdx = sample(pool, 3, wIdx);
      const correctPos = Math.floor(Math.random() * 4);
      const opts = [];
      let di = 0;
      for (let i = 0; i < 4; i++) {
        if (i === correctPos) opts.push(w);
        else { opts.push(pool[distractorIdx[di] ?? 0]); di++; }
      }
      return { word: w, opts, correctIdx: correctPos };
    });
  }

  if (stageKey === "multiple-choice") {
    const pool = wordsForStage;
    return shuffle(pool.map((w, i) => {
      const distractors = sample(pool, 2, i).map(di => pool[di]);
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

    if (stageKey === "picture-matching") {
      body = `
        <div class="runner-prompt"><div class="prompt-label">Chọn hình đúng</div><div class="prompt-main prompt-speak" id="prompt-speak">🔊 ${item.word.en}</div></div>
        <div class="runner-pics">
          ${item.opts.map((o, oi) => `<div class="runner-pic-opt" data-idx="${oi}">${o.icon ? `<img src="${o.icon}" alt="${o.en}" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">` : ""}</div>`).join("")}
        </div>`;
    } else if (stageKey === "multiple-choice") {
      body = `
        <div class="runner-prompt"><div class="prompt-label">Chọn nghĩa đúng</div><div class="prompt-main prompt-speak" id="prompt-speak">🔊 What does "${item.word.en}" mean?</div></div>
        <div class="runner-options">
          ${item.opts.map((o, oi) => `<div class="runner-opt" data-idx="${oi}"><span class="opt-letter">${String.fromCharCode(65 + oi)}</span>${o}</div>`).join("")}
        </div>`;
    } else if (stageKey === "missing-word") {
      body = `
        <div class="runner-prompt"><div class="prompt-label">Chọn từ còn thiếu</div><div class="prompt-main prompt-sentence prompt-speak" id="prompt-speak">🔊 ${item.sentence.replace("___", '<span class="blank">&nbsp;</span>')}</div></div>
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

    if (stageKey === "picture-matching" || stageKey === "multiple-choice") {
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
          // viHint (optional): only about half the chunks translated, shown before the sentence is built.
          // The whole-sentence translation (viFull) appears once the student has answered.
          const shuffleDone = document.getElementById("shuffle-pool")?.dataset.locked === "1";
          box.textContent = shuffleDone || !item.word.viHint ? item.word.viFull : item.word.viHint;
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
      window.EQMascot && window.EQMascot.show("mascot-box", correct ? "correct" : "wrong");
      revealFullTranslation();
      if (stageKey === "missing-word" && item.word.example) speakWord(item.word.example);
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
      const optSelector = stageKey === "picture-matching" ? ".runner-pic-opt" : ".runner-opt";
      host.querySelectorAll(optSelector).forEach(opt => {
        opt.addEventListener("click", () => {
          if (host.querySelector(`${optSelector}[data-locked="1"]`)) return;
          const chosen = Number(opt.dataset.idx);
          const correct = chosen === item.correctIdx;

          let question, chosenLabel, correctLabel;
          if (stageKey === "picture-matching") {
            question = `Picture for "${item.word.en}"`;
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
  if (wantedUnit && VOCAB_UNITS_G7.some(u => u.id === wantedUnit)) openUnit(wantedUnit);
  document.getElementById("btn-back-to-units")?.addEventListener("click", (e) => { e.preventDefault(); backToUnits(); });
});
})();
