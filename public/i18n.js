(() => {
  const STORE_KEY = 'echoes_lang';
  const cacheEn = new Map();
  const cacheCapEn = new Map();
  const cacheAttrsEn = new Map();
  const englishTitle = document.title;
  const ATTR_VI = {
  "Under the Radar site navigation": "Điều hướng trang Under the Radar",
  "Under the Radar - Invisible, yet Invincible. Home": "Under the Radar - Trang chủ",
  "Publication sections": "Các chuyên mục",
  "Rewind article navigation": "Điều hướng bài chuyên đề Nhìn lại",
  "Rewind Feature: Echoes of Nghệ An": "Bài chuyên đề Nhìn lại: Âm vang Nghệ An",
  "Language switcher": "Chọn ngôn ngữ",
  "Last edited timestamp": "Thời gian cập nhật gần nhất",
  "Echoes of Nghệ An: The Untold Fight for Ví Giặm": "Âm vang Nghệ An: Cuộc giữ gìn thầm lặng cho Ví Giặm",
  "Fourteen-second recording from a Ví Giặm club rehearsal": "Bản thu 14 giây từ buổi tập câu lạc bộ Ví Giặm",
  "Play opening Ví Giặm field recording": "Phát bản thu Ví Giặm mở đầu",
  "Seek opening field recording": "Tua bản thu mở đầu",
  "Documentary photography stack from Vinh Phú Club and Nghệ An": "Bộ ảnh tư liệu câu lạc bộ Vinh Phú và Nghệ An",
  "Chapter quick navigation": "Điều hướng nhanh các chương",
  "Echoes of Nghệ An longform documentary": "Phóng sự dài Âm vang Nghệ An",
  "Echoes of Nghệ An documentary film": "Phim tài liệu Âm vang Nghệ An",
  "Interview clip: Lê Tiến Huy discussing why reaching younger listeners is difficult": "Phỏng vấn Lê Tiến Huy về khó khăn khi tiếp cận người trẻ",
  "Filmstrip navigation controls": "Điều khiển dải ảnh",
  "Previous plate": "Ảnh trước",
  "Next plate": "Ảnh tiếp theo",
  "Three stages of learning Ví Giặm": "Ba bước học Ví Giặm",
  "Step 1: Artisan explaining song meaning and homeland context before singing": "Bước 1: Nghệ nhân giải thích ý nghĩa và bối cảnh quê hương trước khi hát",
  "Step 2: Studying printed lyric sheets and vocal inflections": "Bước 2: Học lời in sẵn và cách luyến láy",
  "Step 3: Chorus singing and Artisan Trần Văn Hồng pausing the room to correct a sustained phrase": "Bước 3: Hát đồng thanh và sửa cách ngân câu cùng Nghệ nhân Trần Văn Hồng",
  "Wide collective singing clip": "Đoạn phim toàn cảnh hát đồng thanh",
  "Eighteen-second lead phrase by Trần Văn Hồng": "Câu hát dẫn 18 giây của Trần Văn Hồng",
  "Eighteen seconds of group singing for sing-along practice": "Bản đồng ca 18 giây để luyện hát theo",
  "Play back your recorded Ví Giặm take": "Nghe lại bản thu Ví Giặm của bạn",
  "Practice session atmosphere in Vinh Phú Ward": "Không khí buổi tập tại phường Vinh Phú",
  "Interview with Lê Tiến Huy about travel expenses and personal resources": "Phỏng vấn Lê Tiến Huy về chi phí đi lại và nguồn lực cá nhân",
  "Children singing Ví Giặm indoors at Thái Hòa Primary School while Trần Văn Hồng cues the rhythm": "Học sinh Tiểu học Thái Hòa hát Ví Giặm theo nhịp dẫn của Trần Văn Hồng",
  "Trần Văn Hồng teaching two children Ví Giặm rhythm at home": "Trần Văn Hồng dạy hai em nhỏ giữ nhịp Ví Giặm tại nhà",
  "Thái Hòa Primary School photo highlights": "Ảnh hoạt động Trường Tiểu học Thái Hòa",
  "Documentary photograph viewer": "Trình xem ảnh phóng sự",
  "Close photograph viewer": "Đóng trình xem ảnh",
  "Previous photograph": "Ảnh trước",
  "Next photograph": "Ảnh tiếp theo",
  "Field notes navigation": "Điều hướng ghi chép thực địa",
  "Field notes sections": "Các mục ghi chép thực địa",
  "Under the Radar logo": "Biểu trưng Under the Radar",
  "Wide view inside the Vinh Phú Ward Ví Giặm club rehearsal hall": "Toàn cảnh hội trường tập hát Ví Giặm phường Vinh Phú",
  "Meritorious Artisan Trần Văn Hồng holding a microphone in his white polo shirt": "Nghệ nhân Ưu tú Trần Văn Hồng mặc áo trắng cầm micro",
  "Major and Meritorious Artisan Lê Tiến Huy in his black jacket during field interview": "Thiếu tá, Nghệ nhân Ưu tú Lê Tiến Huy mặc áo đen trong buổi phỏng vấn",
  "Meritorious Artisan Trần Văn Hồng smiling as two primary school girls hold printed sheets": "Nghệ nhân Ưu tú Trần Văn Hồng mỉm cười bên hai nữ sinh cầm tờ lời hát",
  "Artisan Trần Văn Hồng facing rows of seated club singers with lyric sheets": "Nghệ nhân Trần Văn Hồng đứng trước các hàng hội viên cầm lời hát",
  "Club singers reading lyrics in a full neighbourhood meeting room": "Hội viên đọc lời hát trong hội trường đông người",
  "Women club singers reading sheets and singing joyfully around a table": "Các nữ hội viên vui vẻ đọc lời và hát quanh bàn",
  "Close angle along the rehearsal table with glasses of tea, fruit, and lyric sheets": "Góc cận bàn tập hát với chén trà, trái cây và tờ lời",
  "Club singers looking forward while spare chairs remain stacked along the back wall": "Hội viên hướng về phía trước, ghế dự phòng xếp dọc tường sau",
  "Major and Meritorious Artisan Lê Tiến Huy in black puffer jacket": "Thiếu tá, Nghệ nhân Ưu tú Lê Tiến Huy mặc áo phao đen",
  "Meritorious Artisan Trần Văn Hồng in white polo shirt holding a wireless microphone": "Nghệ nhân Ưu tú Trần Văn Hồng mặc áo trắng cầm micro không dây",
  "Trần Văn Hồng in white shirt leaning over printed sheets with young learners": "Trần Văn Hồng mặc áo trắng cùng người trẻ xem lời hát in sẵn",
  "Trần Văn Hồng standing with microphone in front of seated residents": "Trần Văn Hồng cầm micro đứng trước các hội viên",
  "Young students seated with Trần Văn Hồng at the wooden rehearsal table reading lyric sheets": "Sinh viên cùng Trần Văn Hồng đọc lời hát tại bàn gỗ",
  "Club elders in bright traditional attire holding lyric sheets facing front": "Các hội viên cao tuổi mặc trang phục truyền thống rực rỡ cầm lời hát",
  "Student reporting team smiling beside Major Lê Tiến Huy outdoors after interviews": "Nhóm phóng viên sinh viên chụp cùng Thiếu tá Lê Tiến Huy sau phỏng vấn",
  "Panoramic view of Vinh Phú Ví Giặm club hall packed with singers": "Toàn cảnh hội trường câu lạc bộ Ví Giặm Vinh Phú đông người hát",
  "Club instructor conducting in front of the entire seated chorus": "Người hướng dẫn bắt nhịp trước dàn đồng ca",
  "Artisan Trần Văn Hồng in white polo shirt singing into a microphone onstage before seated club elders": "Nghệ nhân Trần Văn Hồng mặc áo trắng hát vào micro trên sân khấu",
  "Trần Văn Hồng seated next to visiting college learners pointing at lyric sheets": "Trần Văn Hồng chỉ lời hát cho sinh viên ngồi bên cạnh",
  "Student interviewer with gimbal talking to Lê Tiến Huy over glasses of tea": "Phóng viên sinh viên cầm thiết bị chống rung trò chuyện với Lê Tiến Huy bên chén trà",
  "Artisan Lê Tiến Huy smiling attentively during the daytime rehearsal session": "Nghệ nhân Lê Tiến Huy chăm chú mỉm cười trong buổi tập ban ngày",
  "Front row singers focused intently on lyric papers": "Các hội viên hàng đầu tập trung vào tờ lời hát",
  "Trần Văn Hồng sorting lyric sheets across the club table": "Trần Văn Hồng sắp xếp lời hát trên bàn câu lạc bộ",
  "Close-up of hands holding a printed Ví Giặm lyric sheet": "Cận cảnh đôi tay cầm tờ lời Ví Giặm",
  "Wide shot of the entire Vinh Phú club singing in unison": "Toàn cảnh câu lạc bộ Vinh Phú hát đồng thanh",
  "Trần Văn Hồng handing sheet papers to club singers across the table": "Trần Văn Hồng chuyền lời hát cho hội viên qua bàn",
  "Artisan Trần Văn Hồng singing intently into microphone beside club members": "Nghệ nhân Trần Văn Hồng hát vào micro bên các hội viên",
  "Printed lyric sheet titled Bác về thăm quê hương by NNƯT Trần Văn Hồng": "Tờ lời Bác về thăm quê hương do Nghệ nhân Ưu tú Trần Văn Hồng soạn",
  "Second photographed page of Ví Giặm rehearsal lyrics dated 18/9/2024": "Trang lời Ví Giặm thứ hai ghi ngày 18/9/2024",
  "Trần Văn Hồng conducting club singers in front rows": "Trần Văn Hồng bắt nhịp cho hội viên hàng đầu",
  "Elders smiling and singing around wooden rehearsal tables": "Các hội viên cao tuổi mỉm cười và hát quanh bàn gỗ",
  "Artisan Trần Văn Hồng introducing song background at Vinh Phú podium": "Nghệ nhân Trần Văn Hồng giới thiệu bối cảnh câu hát tại bục hội trường Vinh Phú",
  "Reporter interviewing Major Lê Tiến Huy indoors at a wooden table": "Phóng viên phỏng vấn Thiếu tá Lê Tiến Huy bên bàn gỗ",
  "Young students standing in Vinh Phú hall after rehearsal": "Sinh viên đứng trong hội trường Vinh Phú sau buổi tập",
  "Major Lê Tiến Huy smiling attentively during a club rehearsal": "Thiếu tá Lê Tiến Huy chăm chú mỉm cười trong buổi tập",
  "Trần Văn Hồng leaning down holding a microphone for two young schoolgirls": "Trần Văn Hồng cúi xuống đưa micro cho hai nữ sinh",
  "Students seated across the Thái Hòa school courtyard facing the green stage banner": "Học sinh ngồi khắp sân trường Thái Hòa hướng về sân khấu",
  "Primary school children holding lyric pages while Trần Văn Hồng conducts indoor choir": "Học sinh tiểu học cầm tờ lời khi Trần Văn Hồng dẫn dàn đồng ca trong hội trường",
  "Wide view returning to the Vinh Phú club room in song": "Toàn cảnh trở lại phòng tập Vinh Phú đang vang tiếng hát",
  "Student reporting team in Nghệ An holding equipment before field sessions": "Nhóm phóng viên sinh viên tại Nghệ An cầm thiết bị trước buổi tác nghiệp",
  "English (UK)": "Tiếng Anh (Anh)",
  "Tiếng Việt": "Tiếng Việt",
  "Bác về thăm quê hương - Synchronized Lyrics & Karaoke Player": "Bác về thăm quê hương - Trình phát lời đồng bộ và hát theo nhạc",
  "Vinh Phú Ward Ví Giặm Folk Singing Club gathers inside a neighbourhood meeting hall, holding printed sheets as Meritorious Artisan Trần Văn Hồng leads the melody.": "CLB Dân ca Ví Giặm phường Vinh Phú tụ họp tại hội trường khu dân cư, cầm lời in sẵn và hát theo Nghệ nhân Ưu tú Trần Văn Hồng.",
  "Meritorious Artisan Trần Văn Hồng - longtime artisan and composer preserving and teaching Ví, Giặm Nghệ Tĩnh - speaking to the club floor.": "Nghệ nhân Ưu tú Trần Văn Hồng, người lâu năm bảo tồn, sáng tác và truyền dạy Ví, Giặm Nghệ Tĩnh, trò chuyện với các hội viên.",
  "Major (Professional Serviceman) & Meritorious Artisan Lê Tiến Huy (born 1974, Đô Lương, Nghệ An) - professional soldier dedicated to preserving and teaching Ví, Giặm.": "Thiếu tá QNCN, Nghệ nhân Ưu tú Lê Tiến Huy (sinh năm 1974, Đô Lương, Nghệ An), quân nhân chuyên nghiệp gắn bó với bảo tồn và truyền dạy Ví, Giặm.",
  "At Thái Hòa Primary School, Trần Văn Hồng leans down to guide young pupils as they step up to sing Ví Giặm into the microphone.": "Tại Trường Tiểu học Thái Hòa, Trần Văn Hồng cúi xuống hướng dẫn từng em nhỏ hát Ví Giặm vào micro.",
  "Trần Văn Hồng standing before rows of club members at Vinh Phú Ward during an evening rehearsal session.": "Trần Văn Hồng đứng trước các hàng hội viên trong buổi tập tối tại phường Vinh Phú.",
  "View from the rear table looking across the Vinh Phú rehearsal hall toward the stage banner.": "Góc nhìn từ bàn cuối hội trường Vinh Phú hướng về phông sân khấu.",
  "Senior members share warm expressions and follow melodies word for word across long wooden tables.": "Các hội viên cao tuổi vui vẻ theo từng câu hát dọc những dãy bàn gỗ.",
  "Glasses of iced tea, plates of tangerines, and hand-copied verses sit between singers along the front wooden table.": "Chén trà đá, đĩa quýt và lời hát chép tay đặt giữa các hội viên dọc bàn đầu.",
  "Looking toward the rear corner of the Vinh Phú hall where stacked extra chairs sit beneath wall motto banners.": "Góc cuối hội trường Vinh Phú với những chồng ghế dự phòng dưới khẩu hiệu trên tường.",
  "Major (Professional Serviceman) & Meritorious Artisan Lê Tiến Huy (born 1974, Đô Lương, Nghệ An) during his morning interview.": "Thiếu tá QNCN, Nghệ nhân Ưu tú Lê Tiến Huy (sinh năm 1974, Đô Lương, Nghệ An) trong buổi phỏng vấn sáng.",
  "Meritorious Artisan Trần Văn Hồng leading the evening session in Vinh Phú Ward, guiding singers of all ages.": "Nghệ nhân Ưu tú Trần Văn Hồng dẫn buổi tập tối tại phường Vinh Phú, hướng dẫn người hát ở nhiều độ tuổi.",
  "Trần Văn Hồng leans in closely at the table to guide visiting university students through every line and beat of Ví Giặm.": "Trần Văn Hồng ghé sát bàn, hướng dẫn sinh viên từng câu chữ và nhịp hát Ví Giặm.",
  "Standing beside the hall backdrop, Trần Văn Hồng explains rhythm and breath before launching the chorus.": "Đứng bên phông hội trường, Trần Văn Hồng giải thích nhịp và cách lấy hơi trước khi bắt vào đồng ca.",
  "Visiting student learners sit alongside Trần Văn Hồng and senior club members during the Vinh Phú rehearsal.": "Sinh viên ngồi cạnh Trần Văn Hồng và các hội viên cao tuổi trong buổi tập tại Vinh Phú.",
  "Two generations across the rehearsal room: club elders in scarlet and green share the hall as teachers lead from the front.": "Hai thế hệ cùng tập hát: các hội viên cao tuổi mặc áo đỏ, xanh hướng về người dẫn ở phía trước.",
  "Student reporters standing beside Major Lê Tiến Huy during daytime field documentation in Nghệ An.": "Nhóm phóng viên sinh viên đứng bên Thiếu tá Lê Tiến Huy trong buổi tác nghiệp ban ngày tại Nghệ An.",
  "Plate 01 - The Vinh Phú club room seen from the rear tables, packed shoulder-to-shoulder as every participant holds printed lyrics.": "Ảnh 01 - Góc nhìn từ bàn cuối phòng tập Vinh Phú đông kín người, ai cũng cầm lời hát in sẵn.",
  "Plate 02 - Standing beside the front tables, the instructor counts every phrase with open hand gestures so no voice rushes the beat.": "Ảnh 02 - Đứng cạnh bàn đầu, người hướng dẫn dùng cử chỉ bàn tay đếm từng câu để không ai hát vội nhịp.",
  "Plate 03 - Meritorious Artisan Trần Văn Hồng stands onstage with a wireless microphone to lead the club’s collective ví opening phrase.": "Ảnh 03 - Nghệ nhân Ưu tú Trần Văn Hồng đứng trên sân khấu, cầm micro không dây hát dẫn câu ví mở đầu cho cả phòng.",
  "Plate 04 - Up close at the front desk, Artisan Trần Văn Hồng sits between student visitors to trace dialect stresses word by word.": "Ảnh 04 - Ở bàn đầu, Trần Văn Hồng ngồi giữa các sinh viên, chỉ cách nhấn giọng địa phương từng chữ.",
  "Plate 05 - Earlier that day, Major Lê Tiến Huy met with student reporters across tea glasses to recount decades balancing military life and heritage teaching.": "Ảnh 05 - Buổi sáng cùng ngày, Thiếu tá Lê Tiến Huy gặp nhóm phóng viên sinh viên bên chén trà, kể chuyện nhiều năm cân bằng nhiệm vụ quân ngũ và truyền dạy di sản.",
  "Plate 06 - Listening intently during practice, Lê Tiến Huy observes how newer voices shape each traditional inflection.": "Ảnh 06 - Chăm chú lắng nghe trong buổi tập, Lê Tiến Huy quan sát cách người mới học thể hiện từng luyến láy truyền thống.",
  "Plate 07 - Along the front bench, club elders follow printed sheets line by line without instrumental backing track.": "Ảnh 07 - Dọc bàn đầu, các hội viên cao tuổi theo từng dòng lời in, không có nhạc đệm.",
  "Plate 08 - Between takes, Trần Văn Hồng reviews loose lyric sheets with club organizers beside a glass teapot.": "Ảnh 08 - Giữa các lượt ghi hình, Trần Văn Hồng cùng người tổ chức xem lại tờ lời hát bên ấm trà thủy tinh.",
  "Plate 09 - Fingers trace accented ‘ơ’ bridge syllables printed directly onto the verse sheet so learners know where to extend a breath.": "Ảnh 09 - Ngón tay chỉ chữ “ơ” đệm hơi in trong lời để người học biết chỗ kéo dài hơi thở.",
  "Plate 10 - By evening’s close, dozens of club singers fill the neighborhood hall in sustained unison.": "Ảnh 10 - Cuối buổi tối, hàng chục hội viên hòa giọng ngân vang khắp hội trường khu dân cư.",
  "Plate 11 - Artisan Trần Văn Hồng passes newly printed lyric copies directly across the front bench tea service.": "Ảnh 11 - Nghệ nhân Trần Văn Hồng chuyền tận tay những tờ lời mới in qua bàn trà hàng đầu.",
  "Plate 12 - Open-hand timing cues connect lead vocal phrasing with club elders in red velvet.": "Ảnh 12 - Cử chỉ bàn tay nối nhịp câu hát dẫn với dàn hội viên cao tuổi mặc áo nhung đỏ.",
  "Sheet 01: Printed lyric sheet for 'Bác về thăm quê hương', authored by NNƯT Trần Văn Hồng with explicit 'ơ' breathing cues printed right inside the verse.": "Bản in 01: Lời Bác về thăm quê hương do Nghệ nhân Ưu tú Trần Văn Hồng soạn, có chữ “ơ” đánh dấu chỗ đệm hơi ngay trong câu hát.",
  "Sheet 02: Continuation lyric page dated 18 September 2024, mixing Giặm meter with regional verses sung at community gatherings.": "Bản in 02: Trang lời tiếp theo ghi ngày 18/9/2024, kết hợp nhịp giặm và các câu hát địa phương trong sinh hoạt cộng đồng.",
  "Trần Văn Hồng counting tempo in front of the entire seated Vinh Phú rehearsal room.": "Trần Văn Hồng đếm nhịp trước cả phòng tập Vinh Phú.",
  "Club members share smiles and follow melodic turns line by line across wooden benches.": "Các hội viên mỉm cười, theo từng câu luyến láy dọc những dãy bàn gỗ.",
  "Before a phrase begins, Trần Văn Hồng sets the emotional setting for the singers.": "Trước khi cất giọng, Trần Văn Hồng giúp người hát hình dung bối cảnh cảm xúc của câu ca.",
  "Student interviewers speak with Lê Tiến Huy over glasses of tea about balancing military duty and community club instruction.": "Phóng viên sinh viên trò chuyện với Lê Tiến Huy bên chén trà về nhiệm vụ quân ngũ và việc truyền dạy tại câu lạc bộ.",
  "After evening rehearsal, student visitors stand beside club hosts in the hall before locking up.": "Sau buổi tập tối, sinh viên chụp cùng người đón tiếp tại hội trường trước lúc đóng cửa.",
  "Thiếu tá QNCN Lê Tiến Huy listening attentively during rehearsal practice to help young learners refine dialect intonation.": "Thiếu tá QNCN Lê Tiến Huy chăm chú lắng nghe trong buổi tập để giúp người trẻ sửa ngữ điệu địa phương.",
  "Artisan Trần Văn Hồng smiles and leans down with a microphone so two primary school girls at Thái Hòa can sing their lines clearly.": "Nghệ nhân Trần Văn Hồng mỉm cười, cúi xuống đưa micro để hai nữ sinh Tiểu học Thái Hòa hát rõ từng câu.",
  "Hundreds of primary students sit in orderly courtyard rows under shade trees facing the outdoor Ví Giặm stage.": "Hàng trăm học sinh tiểu học ngồi thành hàng dưới bóng cây, hướng về sân khấu Ví Giặm ngoài trời.",
  "Under a bright Dong Son drum mural inside the Thái Hòa hall, Artisan Trần Văn Hồng conducts primary school boys and girls line by line.": "Dưới bức tranh trống đồng Đông Sơn trong hội trường Thái Hòa, Nghệ nhân Trần Văn Hồng dẫn các em học sinh hát từng câu.",
  "Back at Vinh Phú Ward: evening rehearsal closes as dozens of older residents hold one final chorus together.": "Trở lại phường Vinh Phú: buổi tập tối khép lại bằng câu đồng ca cuối cùng của hàng chục hội viên cao tuổi."
};

  const VI = {
    // Shared publication and fallback controls
    "ui.skip": "Đến nội dung chính",
    "ui.skipNotes": "Đến ghi chép thực địa",
    "ui.motto": "Lặng thầm hiện diện, bền bỉ vươn lên.",
    "ui.home": "Trang chủ",
    "ui.rewind": "Nhìn lại",
    "ui.human": "Con người",
    "ui.culture": "Văn hóa",
    "ui.food": "Ẩm thực",
    "ui.business": "Kinh doanh",
    "ui.about": "Về chúng tôi",
    "ui.subscribe": "Đăng ký",
    "ui.brand": "Âm vang Nghệ An",
    "ui.openFilm": "Mở phim đầy đủ",
    "ui.openLead": "Mở bản hát dẫn",
    "ui.openChorus": "Mở bản đồng ca",
    "ui.previous": "← Ảnh trước",
    "ui.next": "Ảnh tiếp →",

    // Publication & Article Header
    'nav.open': '<span>00</span> Mở đầu',
    'nav.stakes': '<span>01</span> Thách thức',
    'nav.hall': '<span>02</span> Hội trường',
    'nav.method': '<span>03</span> Phương pháp',
    'nav.practice': '<span>04</span> Thử hát',
    'nav.work': '<span>05</span> Phía sau',
    'nav.next': '<span>06</span> Thế hệ mới',
    'nav.notes': 'Ghi chép thực địa <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>',
    'nav.backFeature': '← Quay lại bài báo',
    'badge.feature': 'Bài chuyên đề Nhìn lại',
    'meta.edited': 'Cập nhật lúc',
    'meta.time': '18 Thg 12 2026 · 00:01 ICT',

    // Hero
    'hero.eyebrow': 'Phường Vinh Phú, Nghệ An · Di sản UNESCO 2014',
    'hero.title': '<span class="title-line"><span>Âm vang</span></span><span class="title-line"><span lang="vi"><em>Nghệ An</em></span></span>',
    'hero.sub': 'Cuộc giữ gìn thầm lặng cho <span lang="vi">Ví Giặm</span>',
    'hero.sapo': 'Phía sau những sân khấu lễ hội rực rỡ ánh đèn, các nghệ nhân địa phương và những người yêu dân ca vẫn lặng lẽ đối mặt với bài toán truyền lửa Ví Giặm sang thế hệ trẻ.',
    'hero.listenKicker': 'Nghe trước khi đọc tiếp',
    'hero.listenLabel': 'Nghe tiếng hát tại hội trường Vinh Phú',
    'hero.cta': 'Bắt đầu đọc <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14m-6-6 6 6 6-6"/></svg>',
    'hero.meta': '7 Bản thu thực địa · 30+ Ảnh tư liệu',
    'hero.c1': '<span>01</span> Hội trường tập hát Vinh Phú',
    'hero.c2': '<span>02</span> Nghệ nhân Trần Văn Hồng',
    'hero.c3': '<span>03</span> Nghệ nhân Lê Tiến Huy',
    'hero.c4': '<span>04</span> Truyền dạy ở Tiểu học Thái Hòa',
    'idx.1': '<em>01</em><span>Thách thức: Hai nghệ nhân &amp; Giới trẻ</span>',
    'idx.2': '<em>02</em><span>Dải ảnh: 12 khoảnh khắc tại hội trường</span>',
    'idx.3': '<em>03</em><span>Lớp học: 3 bước truyền dạy &amp; luyến láy</span>',
    'idx.4': '<em>04</em><span>Tương lai: Trường Thái Hòa &amp; Khảo sát</span>',

    // Full documentary
    'doc.eyebrow': 'Xem phim · 6:03',
    'doc.title': 'Bên trong thế giới <em>Ví Giặm</em>',
    'doc.intro': 'Xem trọn bộ phim, từ những cảnh sinh hoạt tại hội trường đến cuộc trò chuyện với các nghệ nhân đang gìn giữ và truyền dạy những làn điệu quê hương.',
    'doc.caption': 'Phim đầy đủ · 6 phút 3 giây · Âm thanh gốc',

    // Prologue
    'pro.eyebrow': 'Mở đầu · Phòng tập hát',
    'pro.title': 'Một căn phòng <em>đầy tiếng hát</em>',
    'pro.lead': 'Bên trong hội trường sinh hoạt của Câu lạc bộ Dân ca Ví Giặm phường Vinh Phú, người dân địa phương tụ họp đều đặn để tập lại những làn điệu quê hương. Gắn kết bởi niềm say mê dân ca, phần lớn thành viên đã bước qua tuổi trung niên và cao tuổi, chỉ có lác đác vài gương mặt trẻ.',
    'pro.p2': 'Bắt nguồn từ những câu hò lao động sông nước Nghệ An – Hà Tĩnh dọc dòng sông Lam, <em>Ví</em> (hát tự do giàu chất trữ tình) và <em>Giặm</em> (nói – hát nhịp nhàng) đã được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại năm 2014.',
    'pro.stat1': 'Năm UNESCO ghi danh Dân ca Ví, Giặm Nghệ Tĩnh (Quyết định 9.COM/10.46)',
    'pro.stat2num': 'Hơn 10 năm',
    'pro.stat2': 'Sau vinh danh, khán giả lễ hội vẫn vỗ tay nồng nhiệt, nhưng những hàng ghế tập ở phường chủ yếu vẫn là mái đầu bạc',
    'pro.q': 'Hơn một thập kỷ sau khi được UNESCO vinh danh, một câu hỏi day dứt vẫn hiện hữu bên từng dãy bàn gỗ: làm thế nào để truyền lại tình yêu ấy cho thế hệ mai sau?',
    'pro.f1': '<span class="fig-tag">HÌNH 01</span> Các hội viên trung niên và cao tuổi cầm tờ lời in sẵn khi buổi tập tối tại Vinh Phú bắt đầu.',
    'pro.f2': '<span class="fig-tag">HÌNH 02</span> Từng dãy ghế đều cầm tập lời in rời để cùng giữ nhịp chung cả phòng.',
    'pro.f3': '<span class="fig-tag">HÌNH 03</span> Hàng xóm láng giềng biến buổi tối ngày thường thành ký ức âm nhạc sống động.',
    'pro.f4': '<span class="fig-tag">HÌNH 04</span> Chén nước chè, đĩa quýt và những trang lời sờn góc đặt dọc bàn gỗ.',
    'pro.f5': '<span class="fig-tag">HÌNH 05</span> Những hàng ghế dư xếp dọc tường cuối phòng lặng lẽ nhắc về khoảng trống thế hệ.',

    // Chapter 1: Stakes
    'stk.eyebrow': 'Chương 01 · Thách thức',
    'stk.title': 'Chạm tới thế hệ <em>trẻ hôm nay</em>',
    'stk.intro': 'Với nhiều thành viên câu lạc bộ, Ví Giặm là sợi dây bền chặt gắn với cội nguồn quê hương. Thế nhưng giữa đời sống quân ngũ, hội trường khu dân cư và sức hút âm nhạc hiện đại, việc khơi dậy niềm say mê ấy nơi người trẻ là hành trình đầy thử thách.',
    'huy.kicker': 'Quân nhân chuyên nghiệp &amp; Bảo tồn · Sinh năm 1974, Đô Lương, Nghệ An',
    'huy.role': 'Thiếu tá QNCN, Nghệ nhân Ưu tú',
    'huy.bio': 'Là quân nhân chuyên nghiệp gắn bó với việc bảo tồn và truyền dạy dân ca Ví, Giặm Nghệ Tĩnh, chú Huy ngấm từng câu hát từ lời ru của bà và mẹ từ thuở nhỏ. Ngoài giờ làm nhiệm vụ - với khoản trợ cấp nghệ nhân nhà nước 1 triệu đồng mỗi tháng, nhiều khi chẳng đủ tiền xăng - chú vẫn đi khắp các câu lạc bộ, thôn xóm và đơn vị bộ đội để truyền dạy.',
    'huy.quote': '<p>“Để giới trẻ thực sự yêu thích và đam mê thể loại dân ca quê hương như Ví Giặm rất khó. Điều đó đòi hỏi những người truyền dạy, lan tỏa như chúng tôi phải không ngừng tìm cách mới để các em biết, yêu và chạm tới từng làn điệu.”</p><footer> - Nghệ nhân Ưu tú Lê Tiến Huy</footer>',
    'huy.vidCap': 'Trích phỏng vấn thực địa (0:24 · Có phụ đề): Nghệ nhân Lê Tiến Huy chia sẻ cách tiếp cận để chinh phục người trẻ.',
    'huy.fig': '<span class="fig-tag">HÌNH 06</span> Thiếu tá QNCN, Nghệ nhân Ưu tú Lê Tiến Huy',

    'hong.kicker': 'Nghệ nhân, Tác giả &amp; Người truyền lửa · Nghệ Tĩnh',
    'hong.role': 'Nghệ nhân Ưu tú - Tác giả soạn lời &amp; Chủ nhiệm dẫn hát',
    'hong.bio': 'Là nghệ nhân gắn bó lâu năm với việc bảo tồn, sáng tác lời mới và truyền dạy dân ca Ví, Giặm Nghệ Tĩnh. Tại phường Vinh Phú, chú trực tiếp điều phối buổi tập từ dãy bàn đầu - uốn nắn từng người cao tuổi lẫn sinh viên ghé thăm - đồng thời soạn các tổ khúc như <cite lang="vi">Bác về thăm quê hương</cite> và đưa Ví Giặm vào học đường.',
    'hong.quote': '<p>“Từ chữ ‘ơi’ cuối cùng ấy, các bác không được vội quay lại ngay - giữ chữ ‘lớn’ ngân cho đều để cả phòng cùng lắng vào đúng nốt.”</p><footer> - Nghệ nhân Ưu tú Trần Văn Hồng, hướng dẫn tại Vinh Phú (<a href="#classroom">xem băng tập Bước 03</a>)</footer>',
    'hong.repLabel': 'Tác phẩm truyền dạy tiêu biểu',
    'hong.repText': 'Tác giả lời tổ khúc <cite lang="vi">Bác về thăm quê hương</cite> (<a href="#sing-along">nghe và hát theo lời bên dưới</a>), trực tiếp đánh dấu chỗ đệm hơi lên từng tờ giấy tập hát.',
    'hong.sub1': 'Cầm tay chỉ từng chữ, từng nhịp cùng các bạn sinh viên ở dãy bàn đầu.',
    'hong.sub2': 'Kể bối cảnh cảm xúc của câu hát trước khi bắt vào nốt đầu.',
    'hong.tvLabel': 'Phóng sự truyền hình',
    'hong.tvLink': 'Đài PT-TH Nghệ An: Nghệ nhân Ưu tú Trần Văn Hồng trao truyền câu Ví, Giặm ↗',
    'hong.fig': '<span class="fig-tag">HÌNH 07</span> Nghệ nhân Ưu tú Trần Văn Hồng',

    'lrn.eyebrow': 'Góc nhìn người trẻ · Ghi chép thực địa',
    'lrn.quote': '<p>“Giới trẻ hiện nay tiếp xúc nhiều với nhạc hiện đại hơn, trong khi cơ hội trải nghiệm Ví Giặm lại còn hạn chế. Nếu được giới thiệu theo cách gần gũi và sáng tạo hơn, tôi tin sẽ có thêm nhiều bạn trẻ yêu thích bộ môn này.”</p><footer> - Cựu học viên Ví Giặm, hiện đang theo học tại Nhạc viện TP.HCM</footer>',
    'lrn.context': 'Với cả hai thế hệ, thách thức nằm ở việc đưa làn điệu truyền thống đến gần hơn với nhịp sống thường ngày, để Ví Giặm thực sự thân quen với người trẻ thay vì chỉ vang lên trên sân khấu lễ nghi.',
    'lrn.f8': '<span class="fig-tag">HÌNH 08</span> Các sinh viên ngồi đọc lời hát Ví Giặm bên cạnh Nghệ nhân Trần Văn Hồng và hội viên Vinh Phú.',
    'lrn.f9': '<span class="fig-tag">HÌNH 09</span> Hai thế hệ hiếm hoi cùng tập trong một buổi tối, dù phần lớn ghế vẫn thuộc về người lớn tuổi.',
    'lrn.f10': '<span class="fig-tag">HÌNH 10</span> Nhóm phóng viên sinh viên chụp cùng Thiếu tá QNCN, Nghệ nhân Ưu tú Lê Tiến Huy sau buổi phỏng vấn.',

    // Filmstrip
    'film.eyebrow': 'Phóng sự ảnh · Phường Vinh Phú',
    'film.title': 'Bên trong hội trường <em>tập hát</em>',
    'film.intro': 'Cuộn qua mười hai khoảnh khắc thực địa trong buổi sinh hoạt, từ lúc phát giấy in lời đến lúc uốn nắn từng chữ và đồng thanh cuối buổi.',
    'p1': '<span class="plate-idx">ẢNH 01</span> Cả phòng tập hợp đông đủ sau giờ làm, hướng lên phía nghệ nhân dẫn.',
    'p2': '<span class="plate-idx">ẢNH 02</span> Bắt nhịp và điều tiết hơi thở dọc ba dãy bàn gỗ dài.',
    'p3': '<span class="plate-idx">ẢNH 03</span> Nghệ nhân Trần Văn Hồng hát dẫn câu ví mở đầu trước khi cả phòng hòa giọng.',
    'p4': '<span class="plate-idx">ẢNH 04</span> Kèm sát từng chữ: chỉ từng nốt nhấn nhá cho các bạn trẻ mới học.',
    'p5': '<span class="plate-idx">ẢNH 05</span> Cuộc trò chuyện buổi sáng: Nghệ nhân Lê Tiến Huy kể về hành trình tự lo kinh phí giữ nghề.',
    'p6': '<span class="plate-idx">ẢNH 06</span> Lắng nghe tinh tế từng thanh sắc phân biệt cái chất Ví Giặm thật.',
    'p7': '<span class="plate-idx">ẢNH 07</span> Ánh mắt chăm chú vào trang lời in, ghi nhớ cách ngân truyền khẩu không cần khuông nhạc.',
    'p8': '<span class="plate-idx">ẢNH 08</span> Sắp xếp thứ tự từng bài hát trên chồng giấy tập hát đặt cạnh ấm trà.',
    'p9': '<span class="plate-idx">ẢNH 09</span> Những chữ “ơ” đánh dấu hơi đệm giữ nhịp truyền khẩu chính xác.',
    'p10': '<span class="plate-idx">ẢNH 10</span> Toàn hội trường đồng thanh khi màn đêm buông xuống.',
    'p11': '<span class="plate-idx">ẢNH 11</span> Trao tận tay những trang lời mới in dọc dãy bàn gỗ.',
    'p12': '<span class="plate-idx">ẢNH 12</span> Cử chỉ tay dẫn nhịp hòa quyện hơi thở giữa người dẫn và dàn đồng ca.',

    // Chapter 2: Classroom
    'cls.eyebrow': 'Chương 02 · Bên trong lớp học',
    'cls.title': 'Ba bước để thành <em>một câu hát</em>',
    'cls.intro': 'Tại câu lạc bộ dân ca phường Vinh Phú, học Ví Giặm không chỉ dừng lại ở việc thuộc lời. Đằng sau giai điệu tưởng như mộc mạc là phương pháp truyền khẩu chặt chẽ kết hợp giữa câu chuyện bối cảnh, phát âm Xứ Nghệ và hơi thở đồng thanh.',
    'tab1.t': 'Hiểu câu chuyện trước',
    'tab1.s': 'Trước khi cất một nốt nhạc',
    'tab2.t': 'Lời ca &amp; Luyến láy',
    'tab2.s': 'Nhấn nhá · Tông giọng · Luyến láy',
    'tab3.t': 'Hòa giọng đồng thanh',
    'tab3.s': 'Hát chung &amp; nắn từng nhịp',
    's1.cap': '<strong>Băng thực địa (0:14 · Âm thanh hội trường):</strong> Nói chuyện qua micro trước giờ hát để cả phòng thấm bối cảnh cảm xúc của câu ca.',
    's1.tag': 'Bước 01 · Kể chuyện trước khi lấy tông',
    's1.h': 'Cảm nhận hồn cốt câu hát trước',
    's1.p': 'Trước khi cất giọng, người học tìm hiểu hoàn cảnh và tình cảm gửi gắm trong mỗi câu ca - từ nét dí dỏm sinh hoạt làng quê đến mái nhà tranh mộc mạc của Bác Hồ. Nghệ nhân luôn nhắc người hát phải hình dung ra cảnh sắc quê nhà trong tâm trí trước khi thành tiếng.',
    's1.boxLabel': 'Ghi nhận tại buổi tập',
    's1.boxP': 'Trong một đoạn ghi lại giữa buổi sinh hoạt, Nghệ nhân Trần Văn Hồng dặn cả phòng lý do phải hiểu trước khi hát: hát về quê hương chỉ có hồn khi cảm nhận “bằng cả tấm lòng”, bởi từng câu chữ gợi lại chính mảnh sân, hàng râm bụt và con đường năm cũ.',
    's2.cap': '<strong>Băng thực địa (0:14 · Âm thanh thật):</strong> Nghệ nhân Trần Văn Hồng hát mẫu theo bản giấy để tách riêng chỗ đệm hơi và luyến láy mà ký âm Tây phương dễ bỏ sót.',
    's2.tag': 'Bước 02 · Giải phẫu thanh sắc Xứ Nghệ',
    's2.h': 'Soi từng dấu nhấn thanh điệu',
    's2.p': 'Dựa trên lời in sẵn, người học rèn cách <em>nhấn nhá</em>, <em>tông giọng</em> và <em>luyến láy</em> dưới sự hướng dẫn sát sao của nghệ nhân - nhất là độ chuẩn của thanh hỏi, thanh nặng đặc trưng vùng Nghệ Tĩnh.',
    's3.cap': '<strong>Âm thanh thực địa (0:17 · Phụ đề):</strong> Khi cả dàn đồng ca hát tới chữ kết, Nghệ nhân Trần Văn Hồng cho dừng ngay lập tức để sửa cách ngân chữ <span lang="vi">“ơi”</span>.',
    's3.tag': 'Bước 03 · Giữ hơi, nhịp &amp; hòa thanh',
    's3.h': 'Dừng ngay giữa bài tới khi cả phòng đều nhịp',
    's3.p': 'Các hội viên cùng hòa giọng, liên tục tạm ngừng để chỉnh lại cách lấy hơi, nhả chữ và độ ngân. Như băng ghi lại trực tiếp, nghệ nhân lập tức ngắt phòng khi hát lướt qua chữ <span lang="vi">“lớn ơi”</span> để giữ âm ngân cân bằng cho hàng chục giọng hát cùng lúc.',
    's3.wide': '<strong>Góc toàn cảnh (0:15 · Âm thanh thật):</strong> Cả hội trường đồng thanh sau khi được nắn xong chỗ luyến.',
    'meth.h': 'Gõ nhịp bằng bát chén &amp; tiếng cười giữ lớp',
    'meth.p1': 'Với người từng theo học, thử thách lớn nhất là làm chủ độ ngân, phát âm chuẩn âm vần và truyền tải cảm xúc, đòi hỏi sự kiên nhẫn tập luyện thường xuyên. Để buổi học không nặng nề, nghệ nhân linh hoạt gõ nhịp bằng miệng hay chính những chiếc cốc, chén, bát sứ trên bàn nước, xen kẽ câu ví giặm dí dỏm giúp mọi người hào hứng tiếp thu.',
    'meth.p2': 'Qua từng câu đối đáp vừa thanh vừa hài, người học không chỉ nhớ đúng nhịp mà còn giữ được sự ấm áp, chân chất của đời sống đôi bờ sông Lam.',
    'meth.sh1': '<span class="fig-tag">BẢN IN 01</span> <cite lang="vi">Bác về thăm quê hương</cite> - chú ý các chữ <span lang="vi">“ơ”</span> đệm hơi được in sẵn trong lời.',
    'meth.sh2': '<span class="fig-tag">BẢN IN 02</span> Trang lời tập hát ngày 18/9/2024 chuyền tay nhau dọc bàn.',

    // Interactive Studio
    'prc.eyebrow': 'Phòng thực hành · Tương tác',
    'prc.title': 'Hòa giọng cùng <em>phòng tập</em>',
    'prc.intro': 'Đọc về nghệ thuật truyền khẩu mới chỉ đi được nửa chặng đường. Hãy nghe câu hát dẫn của Nghệ nhân Trần Văn Hồng, nhìn đường sóng của dàn đồng ca bên dưới, rồi tự ghi âm 30 giây thử giọng ngay trên trình duyệt.',
    'st1.idx': 'Trạm 01',
    'st1.h': 'Nghe câu dẫn &amp; hát theo dàn đồng ca',
    'st1.t1': 'Câu hát dẫn - <cite lang="vi">Bác về thăm quê hương</cite>',
    'st1.s1': 'Soạn lời: Nghệ nhân Ưu tú Trần Văn Hồng · 0:18',
    'st1.gloss': 'Hãy để ý cách chữ <span lang="vi">“ơ”</span> đóng vai trò cầu nối hơi thở, giúp giọng hát đủ không gian vút lên và thả xuống đúng thanh điệu.',
    'st1.t2': 'Hát đồng thanh - Hòa nhịp cùng CLB Vinh Phú',
    'st1.s2': 'Bản thu tập thể đồng thanh · 0:18',
    'st1.viz': 'Đường biên độ hòa thanh chuyển động theo tiếng hát dàn đồng ca',
    'st2.idx': 'Trạm 02',
    'st2.h': 'Tự thu âm câu hát của bạn',
    'st2.lead': 'Bấm Ghi âm, bật bản thu đồng thanh bên cạnh (khuyên dùng tai nghe để giữ bản thu sạch) và thử giữ chuẩn chỗ đệm hơi <span lang="vi">“ơ”</span>. Ghi tối đa 30 giây.',
    'st2.priv': 'Bản ghi âm chỉ lưu cục bộ trong tab trình duyệt này cho đến khi bạn bấm Lưu âm thanh.',
    'st2.rec': 'Bắt đầu ghi âm',
    'st2.save': '<svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v14m-6-6 6 6 6-6"/></svg> Lưu âm thanh',
    'st2.discard': 'Xóa bản thu',
    'stu.p1': 'Bắt nhịp mở màn cho cả dãy bàn đồng thanh.',
    'stu.p2': 'Niềm vui hòa giọng biến buổi tối phường phố thành ngày hội ký ức.',
    'stu.p3': 'Lời dẫn chuyện bên bục micro trước lúc cất giọng.',

    // Chapter 3: Behind the Curtain
    'sac.eyebrow': 'Chương 03 · Phía sau sân khấu',
    'sac.title': 'Những hy sinh <em>thầm lặng</em>',
    'sac.p1': 'Để duy trì hoạt động một câu lạc bộ dân ca đòi hỏi nhiều hơn niềm đam mê chung. Những buổi tập định kỳ, lớp giảng dạy và các đêm diễn đòi hỏi vô vàn thời gian chuẩn bị, kết nối và chi phí tự túc.',
    'sac.p2': 'Với Thiếu tá QNCN Lê Tiến Huy, bên cạnh nhiệm vụ quân ngũ thường nhật, trách nhiệm bảo tồn di sản liên tục kéo dài ngoài giờ công tác. Như chú chia sẻ, khoản trợ cấp hàng tháng nhà nước dành cho nghệ nhân chỉ vỏn vẹn <strong>1 triệu VNĐ</strong> - nhiều tuần cao điểm thậm chí còn chưa đủ tiền xăng xe đi lại giữa các lớp và điểm diễn.',
    'sac.quote': '<p>“Để bảo tồn, giữ gìn và lan tỏa được dân ca Ví Giặm thì bản thân chúng tôi phải đi rất nhiều nơi để truyền dạy, hướng dẫn tập luyện. Thời gian công tác bận rộn nên rất hạn chế, mà kinh phí đi lại và tổ chức sinh hoạt lại là trở ngại lớn. Phần nhiều chúng tôi tự bỏ sức mình và gia đình hỗ trợ thêm.”</p><footer> - Nghệ nhân Ưu tú Lê Tiến Huy</footer>',
    'sac.boxL': 'Thực tế hiện trường · Chế độ hàng tháng',
    'sac.boxP': 'Mức trợ cấp nghệ nhân được Nghệ nhân Lê Tiến Huy chia sẻ: <strong>1 triệu VNĐ / tháng</strong> - nhiều khi vừa hết tiền xăng xe di chuyển chưa kể kinh phí trang phục, loa đài hay giấy in lời hát.',
    'sac.p3': 'Từ việc nghiên cứu chủ đề, sáng tác ca từ mới, dàn dựng đội hình đến tự mua sắm đạo cụ, phần công sức nặng nhọc nhất hiếm khi lộ diện dưới ánh đèn sân khấu. Nhiều khi tập luyện dưới mưa nắng hay giá rét khiến người làm nghề thoáng mệt mỏi, nhưng hễ tiết mục cất lên trọn vẹn, họ lại tiếp tục gắn bó.',
    'sac.vc': 'Phỏng vấn hiện trường (0:19 · Có phụ đề): Lê Tiến Huy nói về tự túc kinh phí đi lại và duy trì sinh hoạt.',
    'sac.f11': '<span class="fig-tag">HÌNH 11</span> Những giờ ngoài ca trực dành cho việc kết nối sinh hoạt CLB.',
    'sac.f12': '<span class="fig-tag">HÌNH 12</span> Các bạn trẻ hỗ trợ sắp xếp hội trường cuối buổi tập.',
    'sac.f13': '<span class="fig-tag">HÌNH 13</span> Lắng nghe tỉ mỉ từng thanh sắc trong buổi tập ban ngày.',

    // Chapter 4: Next Verse & Thai Hoa
    'nxt.eyebrow': 'Chương 04 · Câu hát tiếp theo',
    'nxt.title': 'Ai sẽ hát tiếp <em>những câu sau?</em>',
    'nxt.intro': 'Dẫu đối mặt gánh nặng tài chính và sự cạnh tranh của giải trí hiện đại, những mầm nối tiếp thế hệ vẫn nảy nở ở nơi người nghệ nhân bước ra khỏi phòng tập người lớn để đến thẳng sân trường tiểu học và phòng khách gia đình.',
    'sch.tag': 'Hoạt động truyền dạy học đường · Trường Tiểu học Thái Hòa',
    'sch.h': 'Đưa Ví Giặm vào sân trường &amp; góc nhà',
    'sch.p': 'Các thước phim và hình ảnh ghi lại tại <strong>Trường Tiểu học Thái Hòa</strong> cho thấy Nghệ nhân Ưu tú <strong>Trần Văn Hồng</strong> đứng giữa sân trường ngập nắng, cúi người đưa micro cho từng em nhỏ khăn quàng đỏ và hướng dẫn các lớp tập theo dãy bàn gỗ cùng thầy cô - bổ sung thêm những buổi tập vỗ tay trên ghế sofa cùng các em nhỏ.',
    'sch.outL': 'Bài báo liên quan bên ngoài',
    'sch.outP': 'Một bài đăng khác của <strong>Trường Tiểu học Long Sơn</strong> cũng ghi nhận mô hình câu lạc bộ dân ca học đường tại Nghệ An, cho thấy sức lan tỏa tự thân khắp các trường học trong tỉnh.',
    'sch.outA': 'Mở bài viết CLB Long Sơn ↗',
    'sch.v1': '<strong>Sinh hoạt nội bộ trường (0:24 · Có âm thanh &amp; phụ đề):</strong> Học sinh Trường Tiểu học Thái Hòa đồng thanh trong khi Nghệ nhân Trần Văn Hồng gõ và ngân giữ nhịp.',
    'sch.v2': '<strong>Luyện nhóm nhỏ (0:19 · Có âm thanh &amp; phụ đề):</strong> Vỗ tay theo phách rộn ràng điệu <span lang="vi">Giặm Đức Sơn</span> cùng hai em nhỏ.',
    'sch.f14': '<span class="fig-tag">HÌNH 14</span> Cúi xuống ngang tầm mắt nâng micro cho hai em học sinh cất giọng.',
    'sch.f15': '<span class="fig-tag">HÌNH 15</span> Toàn sân trường tiểu học lắng nghe buổi sinh hoạt âm nhạc dân gian.',
    'sch.f16': '<span class="fig-tag">HÌNH 16</span> Hướng dẫn học sinh từng câu bên trong hội trường rực nắng.',
    'cls.f17': '<span class="fig-tag">HÌNH 17</span> Trở lại hội trường phường Vinh Phú lúc tối muộn - phần lớn hàng ghế vẫn do các hội viên lớn tuổi lấp đầy.',
    'cls.q': '<p>“Mình yêu những giai điệu dân ca mộc mạc, gần gũi của quê hương. Việc học Ví Giặm giúp mình hiểu sâu hơn văn hóa Nghệ An và góp phần gìn giữ truyền thống ấy.”</p><footer> - Cựu học viên Ví Giặm, hiện đang học tại Nhạc viện TP.HCM</footer>',
    'cls.p1': 'Có những học viên đã theo con đường âm nhạc chuyên nghiệp, nhiều em đạt giải thưởng tại các hội diễn văn nghệ. Thế nhưng trở lại căn phòng sinh hoạt tại phường Vinh Phú, đa số ghế ngồi vẫn dành cho lớp người cao tuổi. Ai sẽ ngồi tiếp vào những chỗ trống ấy trong những năm tới vẫn còn bỏ ngỏ.',
    'cls.p2': 'Dù vậy, với mỗi gương mặt trẻ kịp tìm thấy sự đồng điệu cùng làn điệu quê nhà - dù trong câu lạc bộ khu dân cư, sân trường Thái Hòa hay một góc phòng khách - truyền thống ấy lại có thêm một tiếng hát.',
    'cls.coda': 'Câu hát tiếp theo của Ví Giặm vẫn đang được viết tiếp.',

    // Spotify Full Song section
    'sng.eyebrow': 'Trọn vẹn tác phẩm · Hát theo lời',
    'sng.intro': 'Mời bạn thưởng thức trọn bộ tổ khúc <cite lang="vi">Bác về thăm quê hương</cite> do Nghệ nhân Ưu tú <strong>Trần Văn Hồng</strong> soạn lời (<span lang="vi">Ví</span> &amp; <span lang="vi">Giặm Đức Sơn</span>). Theo dõi từng chữ đổi màu trực tiếp theo nhịp hát, chuyển đổi giữa Bản gốc và Karaoke nhạc không lời để luyện tập từng câu.',

    // Poll & Footer
    'pol.eyebrow': 'Ý kiến bạn đọc',
    'pol.title': 'Câu hát tiếp theo nên bắt đầu <em>từ đâu?</em>',
    'pol.intro': 'Sau khi nghe các bản thu từ phường Vinh Phú và nhìn cách nghệ nhân đưa làn điệu vào lớp học, theo bạn hướng tiếp cận nào giúp Ví Giặm chạm tới nhiều người trẻ nhất?',
    'pol.leg': 'Điều gì giúp nhiều bạn trẻ biết và yêu Ví Giặm hơn?',
    'pol.o1': 'Đưa câu lạc bộ dân ca vào trường học và sinh hoạt thanh thiếu niên',
    'pol.o2': 'Mở rộng các buổi tập cộng đồng cởi mở chào đón người mới học',
    'pol.o3': 'Kể chuyện hiện đại qua bản thu dễ nghe và phim tài liệu ngắn',
    'pol.btn': 'Gửi bình chọn',
    'pol.note': 'Lưu cục bộ trên trình duyệt của bạn.',
    'pol.r1': 'Trường học &amp; thanh thiếu niên',
    'pol.r2': 'Buổi tập cộng đồng',
    'pol.r3': 'Bản thu &amp; phim ngắn',
    'pol.hint': 'Bạn có thể chọn phương án khác và bấm Gửi bình chọn bất cứ lúc nào để cập nhật.',
    'end.rep': '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h3.5l2-5 3 10 3-14 3 17 2-8H22"/></svg> Nghe lại đoạn mở đầu',
    'end.notes': 'Đọc toàn bộ bản ghi phỏng vấn &amp; kịch bản phim →',
    'end.top': '↑ Về đầu trang',
    'ft.sub': 'Bài báo Đa phương tiện · Nghệ An, Việt Nam',
    'ft.notes': 'Ghi chép thực địa &amp; nguồn tư liệu ↗',

    // Field Notes Page
    'fn.eyebrow': 'Hồ sơ phóng viên · Âm vang Nghệ An',
    'fn.title': 'Ghi chép thực địa <em>&amp; Nguồn tư liệu</em>',
    'fn.sub': 'Toàn văn hỏi đáp phỏng vấn thực địa đã biên tập, đề cương phim tài liệu 1:55, hồ sơ danh tính nhân vật và các nguồn đối chiếu chính thức cho chuyên đề.',
    'fn.s1': '01 Bản ghi phỏng vấn',
    'fn.s2': '02 Nhân vật &amp; Danh tính',
    'fn.s3': '03 Đề cương phim (1:55)',
    'fn.s4': '04 Nguồn tham khảo',
    'fn.s5': '05 Nhóm thực hiện',
    'fn.h1': 'Ghi chú phỏng vấn thực địa',
    'fn.p1': 'Nội dung hỏi đáp đã biên tập từ chuyến điền dã tại Nghệ An (nguyên văn theo hồ sơ báo cáo gốc).',
    'fn.h2': 'Nhân vật &amp; Danh tính xác thực',
    'fn.id1t': 'Thiếu tá QNCN, Nghệ nhân Ưu tú Lê Tiến Huy',
    'fn.id1b': 'Sinh năm 1974, huyện Đô Lương, Nghệ An. Quân nhân chuyên nghiệp gắn bó với việc bảo tồn và truyền dạy dân ca Ví, Giặm Nghệ Tĩnh. Xuất hiện với áo phao đen trong phỏng vấn buổi sáng; chia sẻ mức phụ cấp nghệ nhân nhà nước 1 triệu VNĐ/tháng thường chưa đủ tiền xăng đi dạy.',
    'fn.id2t': 'Nghệ nhân Ưu tú Trần Văn Hồng',
    'fn.id2b': 'Nghệ nhân gắn bó lâu năm với việc bảo tồn, sáng tác (bao gồm tổ khúc <cite lang="vi">Bác về thăm quê hương</cite>) và truyền dạy dân ca Ví, Giặm Nghệ Tĩnh. Dẫn dắt các buổi tập tối tại Vinh Phú, truyền dạy cho học sinh Tiểu học Thái Hòa và kèm nhóm nhỏ vỗ nhịp.',
    'fn.id3t': 'Cựu học viên Ví Giặm (Nhạc viện TP.HCM)',
    'fn.id3b': 'Trích dẫn nguyên văn từ ghi chép viết tay của nhóm thực hiện; không gán nhầm ảnh chân dung của nhân vật khác.',
    'fn.h3': 'Đề cương phim (1:55)',
    'fn.p3': 'Cấu trúc kịch bản phim tài liệu ngắn 1:55 đi kèm tuyến bài đa phương tiện.',
    'fn.fm1': '<span class="outline-time">00:00–00:18</span> Hội trường tập hát',
    'fn.fm1l': '<li>0:00–0:04: Toàn cảnh CLB Dân ca Ví Giặm phường Vinh Phú hát đồng thanh.</li><li>0:04–0:10: Lia máy qua các hội viên lớn tuổi cắt sang hàng ghế trống cạnh cửa.</li><li>0:10–0:18: Ngoại cảnh Vinh Phú chuyển sang tư liệu sân khấu lễ hội.</li>',
    'fn.fm2': '<span class="outline-time">00:18–00:40</span> Chạm tới thế hệ trẻ',
    'fn.fm2l': '<li>Phỏng vấn nêu bật khó khăn bảo tồn trước sức hút giải trí hiện đại.</li>',
    'fn.fm3': '<span class="outline-time">00:40–01:10</span> Ba bước thành câu hát',
    'fn.fm3l': '<li>Bước 1 Hiểu bối cảnh trước khi hát, Bước 2 Học lời in sẵn kèm nhấn nhá / luyến láy, Bước 3 Đồng thanh và sửa trực tiếp tại phòng.</li>',
    'fn.fm4': '<span class="outline-time">01:10–01:35</span> Phía sau mỗi đêm diễn',
    'fn.fm4l': '<li>Sổ ghi chép lời hát, tự túc kinh phí đi lại và chia sẻ thẳng thắn của nghệ nhân.</li>',
    'fn.fm5': '<span class="outline-time">01:35–01:55</span> Câu hỏi bỏ ngỏ',
    'fn.fm5l': '<li>Thu dọn tập lời bên dãy ghế trống cuối buổi; tiếng hát đồng ca khép lại phần danh đề.</li>',
    'fn.h4': 'Nguồn đối chiếu &amp; Xem thêm',
    'fn.src1': '<span>UNESCO</span> Quyết định 9.COM/10.46 - Ghi danh Dân ca Ví, Giặm Nghệ Tĩnh (2014) ↗',
    'fn.src2': '<span>Đài PT-TH Nghệ An</span> Phóng sự về Nghệ nhân Ưu tú Trần Văn Hồng truyền dạy câu hát ↗',
    'fn.src3': '<span>Tiểu học Long Sơn</span> Ghi nhận hoạt động CLB dân ca học đường tại Nghệ An ↗',
    'fn.h5': 'Nhóm phóng viên &amp; Ghi nhận tư liệu',
    'fn.p5': 'Nhóm sinh viên báo chí tác nghiệp tại Nghệ An. Ảnh, phim, phụ đề và âm thanh đều lấy trực tiếp từ các buổi ghi hình tại phường Vinh Phú và Trường Tiểu học Thái Hòa.',
    'fn.ftRet': 'Quay lại bài chính ↗',

    'fn.qa1s': '1. Cách chọn bài và truyền dạy cho từng đối tượng',
    'fn.qa1q': '<strong>Câu hỏi:</strong> Có thể chia sẻ hoạt động chính trong quá trình truyền dạy dân ca ví dặm của chú không?',
    'fn.qa1a': 'Đối với từng đối tượng như học sinh, lực lượng vũ trang hay các nghệ nhân ở câu lạc bộ, chú hiểu kỹ và nắm bắt đặc điểm từng nhóm để chọn bài dạy cho phù hợp. Thứ hai, trong quá trình truyền dạy, nếu làn điệu du dương, tình cảm quá thì đôi khi có người dễ buồn ngủ, nên chú tìm cách đưa yếu tố dí dỏm, ví dặm vào những chỗ vừa thanh vừa dí dỏm để người học dễ hiểu, hứng thú hơn. Ví dụ khi truyền dạy cho bộ đội hoặc tình huống trêu ghẹo vui nhộn giữa các bạn trẻ, cách lồng ghép ví dặm dí dỏm giúp câu chuyện sinh động và dễ đi vào lòng người.',
    'fn.qa2s': '2. Giá trị dân ca ví dặm và đặc thù kỹ thuật',
    'fn.qa2q': '<strong>Câu hỏi:</strong> (Xoay quanh nét riêng của ví dặm và phong cách truyền dạy)',
    'fn.qa2a': 'Dân ca ví dặm cũng giống như dân ca quan họ, là di sản văn hóa phản ánh thực tế đời sống chân chất, mộc mạc, sâu lắng của nhân dân, từ đó tạo nên truyền thống văn hóa và nhiều danh nhân của vùng đất. Ví dặm nhìn tưởng dễ nhưng không dễ vì hát phải có độ ngân, luyến láy, đúng âm vần và thanh sắc (như dấu hỏi, dấu nặng, phân biệt âm/vần, cách phát âm chuẩn). Nếu không phân tích, truyền dạy rõ ràng để cả người hát, người nghe và người thực hành hiểu đúng âm vần, thanh sắc và rõ lời thì khó đạt được cái chất của ví dặm.',
    'fn.qa3s': '3. Động lực gắn bó và sự quan tâm của giới trẻ',
    'fn.qa3q': '<strong>Câu hỏi:</strong> Động lực lớn nhất nào khiến chú tiếp tục công việc truyền dạy ví dặm suốt nhiều năm qua?',
    'fn.qa3a': 'Khi được Nhà nước trao danh hiệu và di sản được vinh danh là di sản văn hóa phi vật thể (năm 2014), chú có thêm trách nhiệm và động lực để truyền dạy, lan tỏa đến cộng đồng. Về sự quan tâm của giới trẻ: học sinh, thanh niên, chiến sĩ trẻ ở các trường học, đơn vị hay các cuộc thi tìm kiếm tài năng đều rất thích và đam mê nếu người dạy biết khơi nguồn sáng tạo, tìm tòi cách tiếp cận phù hợp thay vì áp đặt khuôn mẫu máy móc.',
    'fn.qa4s': '4. Bí quyết truyền dạy, giữ nhịp và truyền tải cảm xúc',
    'fn.qa4q': '<strong>Câu hỏi:</strong> Trong quá trình giảng dạy, chú có kỹ thuật hay bí quyết nào để người học dễ tiếp thu và hiểu được ý nghĩa, tình cảm trong từng câu hát?',
    'fn.qa4a': 'Để người học dễ vào nhịp, chú dùng cách đơn giản như gõ nhịp bằng miệng hoặc gõ bằng các vật dụng quen thuộc hằng ngày (cốc, chén, bát...) để họ dễ bắt nhịp và vào câu hát chuẩn xác. Về cảm xúc, tùy nội dung phản ánh mà thể hiện: tình cảm bạn bè, lứa đôi thì hát vui nhộn, thoải mái; còn hát về Bác Hồ, ngày thương binh liệt sĩ, cha mẹ, ông bà, những người có công thì phải giữ sự trang nghiêm, lắng đọng và sâu lắng.',
    'fn.qa5s': '5. Sự chuẩn bị, tâm huyết và khó khăn thực tế',
    'fn.qa5q1': '<strong>Câu hỏi:</strong> Ngoài thời gian trực tiếp giảng dạy, chú có phải chuẩn bị thêm, tự bỏ thời gian hay kinh phí cá nhân không?',
    'fn.qa5a1': 'Trước khi đi dạy, chú thường nghiên cứu đối tượng và chọn chủ đề phù hợp theo từng thời điểm (ví dụ chủ đề tháng 5, tháng 7...), tự sáng tạo thêm làn điệu vui nhộn để gắn với thực tế buổi học. Chú sẵn sàng bỏ thêm thời gian ngồi lại hướng dẫn, vận động sinh hoạt câu lạc bộ và hỗ trợ thêm phần tinh thần, vật chất trong khả năng để khuyến khích người học và giữ gìn di sản.',
    'fn.qa5q2': '<strong>Câu hỏi:</strong> Suốt hàng chục năm qua, có lúc nào chú mệt mỏi hoặc khó khăn đến mức muốn từ bỏ việc truyền dạy không?',
    'fn.qa5a2': 'Có những lúc làm chương trình lớn, đưa nhiều nghệ nhân đi tập luyện, biểu diễn qua mưa gió, nắng rét, tốn kém trang phục, đạo cụ, âm nhạc và kinh phí thì cũng có cảm giác nản tức thời. Nhưng qua chương trình rồi lại thấy vui, nhẹ nhàng, không suy nghĩ nhiều và tiếp tục gắn bó.',
    'fn.qa6s': '6. Kỷ niệm đáng nhớ với học viên',
    'fn.qa6q': '<strong>Câu hỏi:</strong> Trong suốt quá trình dạy học, có kỷ niệm nào về học viên khiến chú nhớ mãi không?',
    'fn.qa6a': 'Có nhiều kỷ niệm vui khi học viên hát sai theo cách riêng khiến người dạy bật cười, nhưng cũng có những kỷ niệm sâu sắc như ôn luyện cho học viên thi đỗ vào trường văn hóa nghệ thuật chuyên ngành dân ca ví dặm, hay những tình cảm, sự trân trọng của phụ huynh và học viên dành cho người truyền dạy.'
  };

  // Bind the remaining article blocks before caching their English originals.
  // Translate leaf content only so interactive buttons and media keep their listeners.
  function bindTranslations() {
    const bindings = {
  ".school-video-card:nth-child(1) figcaption": "sch.v1",
  ".school-video-card:nth-child(2) figcaption": "sch.v2",
  "#classroom .section-header .eyebrow": "cls.eyebrow",
  "#classroom-title": "cls.title",
  "#classroom .section-intro": "cls.intro",
  ".method-prose h3": "meth.h",
  ".method-prose p:nth-of-type(1)": "meth.p1",
  ".method-prose p:nth-of-type(2)": "meth.p2",
  ".method-visual-pair figure:nth-child(1) figcaption": "meth.sh1",
  ".method-visual-pair figure:nth-child(2) figcaption": "meth.sh2",
  "#practice .section-header .eyebrow": "prc.eyebrow",
  "#practice-title": "prc.title",
  "#practice .section-intro": "prc.intro",
  ".studio-station:nth-child(1) .station-idx": "st1.idx",
  ".studio-station:nth-child(1) .station-header h3": "st1.h",
  "[data-studio-audio=\"lead\"] .track-top strong": "st1.t1",
  "[data-studio-audio=\"lead\"] .track-top span": "st1.s1",
  ".lyric-gloss": "st1.gloss",
  "[data-studio-audio=\"chorus\"] .track-top strong": "st1.t2",
  "[data-studio-audio=\"chorus\"] .track-top span": "st1.s2",
  ".viz-hint": "st1.viz",
  "[data-recorder] .station-idx": "st2.idx",
  "[data-recorder] .station-header h3": "st2.h",
  "#record-note": "st2.lead",
  ".privacy-note": "st2.priv",
  ".record-button span": "st2.rec",
  ".take-save": "st2.save",
  ".take-discard": "st2.discard",
  "#sacrifices .eyebrow": "sac.eyebrow",
  "#sacrifices-title": "sac.title",
  ".sacrifices-copy > p:nth-of-type(2)": "sac.p1",
  ".sacrifices-copy > p:nth-of-type(3)": "sac.p2",
  ".sacrifices-copy > p:nth-of-type(4)": "sac.p3",
  ".sacrifices-copy blockquote": "sac.quote",
  ".stipend-callout .callout-label": "sac.boxL",
  ".stipend-callout p": "sac.boxP",
  "#sacrifices .video-feature figcaption": "sac.vc",
  "#next-verse .section-header .eyebrow": "nxt.eyebrow",
  "#next-title": "nxt.title",
  "#next-verse .section-intro": "nxt.intro",
  ".school-feature-head .panel-tag": "sch.tag",
  ".school-feature-head h3": "sch.h",
  ".school-feature-head > div > p:not(.panel-tag)": "sch.p",
  ".outside-box .callout-label": "sch.outL",
  ".outside-box p": "sch.outP",
  ".outside-box a": "sch.outA",
  ".closing-panoramic figcaption": "cls.f17",
  ".closing-synthesis blockquote": "cls.q",
  ".closing-text p:nth-child(1)": "cls.p1",
  ".closing-text p:nth-child(2)": "cls.p2",
  ".final-coda": "cls.coda",
  "#sing-along .eyebrow": "sng.eyebrow",
  "#sing-along .section-intro": "sng.intro",
  ".poll-intro .eyebrow": "pol.eyebrow",
  "#poll-title": "pol.title",
  ".poll-intro > p:not(.eyebrow)": "pol.intro",
  "[data-poll] legend": "pol.leg",
  ".poll-submit": "pol.btn",
  ".poll-note": "pol.note",
  ".poll-hint": "pol.hint",
  ".story-end [data-reprise]": "end.rep",
  ".story-end a[href=\"field-notes.html\"]": "end.notes",
  ".story-end a:last-child": "end.top",
  ".site-foot p": "ft.sub",
  ".site-foot a[href=\"field-notes.html\"]": "ft.notes",
  "#tab-step-1 strong": "tab1.t",
  "#tab-step-1 small": "tab1.s",
  "#panel-step-1 .media-caption": "s1.cap",
  "#panel-step-1 .panel-tag": "s1.tag",
  "#panel-step-1 .step-detail h3": "s1.h",
  "#panel-step-1 .step-detail > p:not(.panel-tag)": "s1.p",
  ".studio-photo-banner figure:nth-child(1) figcaption": "stu.p1",
  ".sacrifices-strip figure:nth-child(1) figcaption": "sac.f11",
  ".school-mosaic figure:nth-child(1) figcaption": "sch.f14",
  ".poll-choice:nth-of-type(1) span": "pol.o1",
  ".result-row:nth-child(1) .result-label span": "pol.r1",
  "#tab-step-2 strong": "tab2.t",
  "#tab-step-2 small": "tab2.s",
  "#panel-step-2 .media-caption": "s2.cap",
  "#panel-step-2 .panel-tag": "s2.tag",
  "#panel-step-2 .step-detail h3": "s2.h",
  "#panel-step-2 .step-detail > p:not(.panel-tag)": "s2.p",
  ".studio-photo-banner figure:nth-child(2) figcaption": "stu.p2",
  ".sacrifices-strip figure:nth-child(2) figcaption": "sac.f12",
  ".school-mosaic figure:nth-child(2) figcaption": "sch.f15",
  ".poll-choice:nth-of-type(2) span": "pol.o2",
  ".result-row:nth-child(2) .result-label span": "pol.r2",
  "#tab-step-3 strong": "tab3.t",
  "#tab-step-3 small": "tab3.s",
  "#panel-step-3 .media-caption": "s3.cap",
  "#panel-step-3 .panel-tag": "s3.tag",
  "#panel-step-3 .step-detail h3": "s3.h",
  "#panel-step-3 .step-detail > p:not(.panel-tag)": "s3.p",
  ".studio-photo-banner figure:nth-child(3) figcaption": "stu.p3",
  ".sacrifices-strip figure:nth-child(3) figcaption": "sac.f13",
  ".school-mosaic figure:nth-child(3) figcaption": "sch.f16",
  ".poll-choice:nth-of-type(3) span": "pol.o3",
  ".result-row:nth-child(3) .result-label span": "pol.r3",
  "#panel-step-1 .callout-label": "s1.boxLabel",
  "#panel-step-1 .field-callout p": "s1.boxP",
  ".secondary-clip-row > span": "s3.wide"
};
    Object.entries(bindings).forEach(([selector, key]) => {
      document.querySelectorAll(selector).forEach(el => { el.dataset.t = key; });
    });
    const shared = {
  "Skip to main story": "ui.skip",
  "Skip to notes": "ui.skipNotes",
  "Invisible, yet Invincible.": "ui.motto",
  "Home": "ui.home",
  "Rewind": "ui.rewind",
  "Human": "ui.human",
  "Culture": "ui.culture",
  "Food": "ui.food",
  "Business": "ui.business",
  "About Us": "ui.about",
  "Subscribe": "ui.subscribe",
  "Echoes of Nghệ An": "ui.brand",
  "Open the full film": "ui.openFilm",
  "Open lead audio": "ui.openLead",
  "Open chorus audio": "ui.openChorus",
  "← Previous": "ui.previous",
  "Next →": "ui.next"
};
    document.querySelectorAll('.pub-nav a, .pub-subscribe, .pub-brand > span, .brand-name, .skip, .lightbox-nav button, #documentary video a, [data-studio-audio] audio a').forEach(el => {
      const key = shared[el.textContent.trim()];
      if (key && !el.dataset.t) el.dataset.t = key;
    });
  }

  let current = 'en';
  try {
    const saved = localStorage.getItem(STORE_KEY);
    if (saved === 'vi' || saved === 'en') current = saved;
  } catch (_) {}

  function applyLang(lang) {
    current = lang === 'vi' ? 'vi' : 'en';
    try { localStorage.setItem(STORE_KEY, current); } catch (_) {}
    document.documentElement.lang = current;
    document.title = current === 'vi'
      ? (document.body.classList.contains('notes-page') ? 'Ghi chép thực địa & Nguồn tư liệu | Under the Radar' : 'Âm vang Nghệ An: Cuộc giữ gìn thầm lặng cho Ví Giặm | Under the Radar')
      : englishTitle;

    document.querySelectorAll('[data-t]').forEach(el => {
      const key = el.dataset.t;
      if (!cacheEn.has(el)) cacheEn.set(el, el.innerHTML);
      if (current === 'en') {
        el.innerHTML = cacheEn.get(el);
      } else if (Object.hasOwn(VI, key)) {
        el.innerHTML = VI[key];
      }
    });

    document.querySelectorAll('[aria-label], [alt], [title], [data-caption]').forEach(el => {
      if (!cacheAttrsEn.has(el)) {
        cacheAttrsEn.set(el, Object.fromEntries(['aria-label', 'alt', 'title', 'data-caption']
          .filter(attr => el.hasAttribute(attr)).map(attr => [attr, el.getAttribute(attr)])));
      }
      Object.entries(cacheAttrsEn.get(el)).forEach(([attr, english]) => {
        el.setAttribute(attr, current === 'vi' ? (ATTR_VI[english] || english) : english);
      });
    });
    document.querySelectorAll('track[srclang="en"]').forEach(track => {
      track.label = current === 'vi' ? 'Tiếng Anh' : 'English captions';
    });
    document.querySelectorAll('video').forEach(video => {
      for (const track of video.textTracks) track.mode = track.language === current ? 'showing' : 'disabled';
    });

    document.querySelectorAll('[data-t-cap]').forEach(el => {
      if (!cacheCapEn.has(el)) cacheCapEn.set(el, el.getAttribute('data-caption') || '');
      el.setAttribute('data-caption', current === 'vi' ? el.dataset.tCap : cacheCapEn.get(el));
    });

    document.querySelectorAll('[data-lang-pick]').forEach(btn => {
      const match = btn.dataset.langPick === current;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-pressed', String(match));
    });

    const frame = document.getElementById('song-iframe');
    if (frame?.contentWindow) {
      frame.contentWindow.postMessage({ type: 'echoes-lang', lang: current }, '*');
    }

    document.dispatchEvent(new CustomEvent('echoes:lang', { detail: { lang: current } }));
  }

  window.getEchoesLang = () => current;
  window.setEchoesLang = applyLang;

  document.addEventListener('DOMContentLoaded', () => {
    bindTranslations();
    document.querySelectorAll('[data-lang-pick]').forEach(btn => {
      btn.addEventListener('click', () => applyLang(btn.dataset.langPick));
    });
    const frame = document.getElementById('song-iframe');
    frame?.addEventListener('load', () => {
      frame.contentWindow?.postMessage({ type: 'echoes-lang', lang: current }, '*');
    });
    applyLang(current);
  });
})();
