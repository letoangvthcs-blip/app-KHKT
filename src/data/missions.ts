import { CareerMission } from '../types';

/**
 * 5 KỊCH BẢN TRẢI NGHIỆM NGHỀ NGHIỆP MÔ PHỎNG CHUYÊN SÂU (MODULE 07)
 * Dành riêng cho học sinh THCS (lớp 8-9, độ tuổi 14-15)
 * 
 * NGUYÊN TẮC THIẾT KẾ:
 * - Không chấm điểm thi hay phạt điểm.
 * - Mỗi lựa chọn đều mang tính phản hồi sư phạm (pedagogical rationale): giải thích góc nhìn,
 *   tư duy xử lý tình huống và phẩm chất nghề nghiệp thực tế.
 * - Khơi gợi sự tự quan sát cảm xúc và năng lực tự học của học sinh.
 * - Ngôn ngữ chuẩn mực, trong sáng, thân thiện và giàu tính giáo dục hướng nghiệp.
 */

export const CAREER_MISSIONS: CareerMission[] = [
  // =========================================================================
  // 1. KỸ THUẬT VIÊN CÔNG NGHỆ THÔNG TIN (R - I - C)
  // =========================================================================
  {
    missionId: 'mission_it_technician',
    careerId: 'career_it_technician',
    careerName: 'Kỹ thuật viên công nghệ thông tin',
    title: 'Xử lý sự cố mạng & Thiết lập thiết bị học tập số',
    environment: 'Phòng thực hành Tin học & Phòng họp hội đồng trường THCS',
    description: 'Em đóng vai kỹ thuật viên công nghệ thông tin tại trường học: khoanh vùng sự cố mạng phòng máy trước giờ thực hành, ứng phó mã độc cảnh báo an toàn số, và hỗ trợ giáo viên kết nối thiết bị trình chiếu thông suốt.',
    overview: {
      roleName: 'Kỹ thuật viên hỗ trợ CNTT học đường',
      challenge: 'Đảm bảo hệ thống máy tính, đường truyền mạng và thiết bị trình chiếu vận hành an toàn, thông suốt cho hơn 40 học sinh và thầy cô.',
      learningPoints: [
        'Rèn luyện tư duy phân tích sự cố theo từng tầng (troubleshooting logic).',
        'Nắm vững nguyên tắc an toàn thông tin và bảo vệ dữ liệu trường học.',
        'Kỹ năng giao tiếp và hướng dẫn người khác sử dụng thiết bị công nghệ nhẹ nhàng, thấu hiểu.'
      ],
      typicalTools: ['Thiết bị chuyển mạch Switch/Router', 'Cáp mạng RJ45 & kìm bấm', 'Phần mềm chẩn đoán hệ thống', 'Đầu chuyển đổi HDMI/VGA']
    },
    steps: [
      {
        id: 'step_it_1',
        title: 'Bước 1: Khoanh vùng sự cố mạng trước giờ thực hành',
        situation: 'Còn đúng 15 phút trước giờ kiểm tra thực hành Tin học lớp 9, toàn bộ 10 máy tính ở dãy B không thể truy cập vào máy chủ nộp bài của trường, trong khi 10 máy ở dãy A vẫn kết nối bình thường. Các bạn học sinh đang rất sốt ruột.',
        question: 'Là kỹ thuật viên, em sẽ thực hiện bước kiểm tra kỹ thuật nào đầu tiên để khoanh vùng nguyên nhân?',
        contextHint: 'Khi nhiều máy cùng dãy gặp sự cố cùng một lúc, hãy nghĩ đến điểm kết nối chung gần nhất của cụm máy đó.',
        options: [
          {
            id: 'opt_it_1a',
            text: 'Kiểm tra ngay đèn tín hiệu cổng Switch nhánh cấp mạng cho dãy B và dây cáp nối từ Switch chính về dãy.',
            rationale: 'Rất chính xác! Đây là tư duy xử lý sự cố có hệ thống (troubleshooting). Khi cả dãy máy cùng mất mạng, nguyên nhân lớn nhất nằm ở thiết bị phân phối mạng chung của dãy chứ không phải do từng máy riêng lẻ.'
          },
          {
            id: 'opt_it_1b',
            text: 'Cài đặt lại toàn bộ hệ điều hành Windows cho cả 10 máy tính ở dãy B.',
            rationale: 'Phương án này mất rất nhiều thời gian (nhiều tiếng đồng hồ) và chẩn đoán sai phạm vi. Cả 10 máy không thể đột ngột hỏng phần mềm cùng một phút.'
          },
          {
            id: 'opt_it_1c',
            text: 'Thông báo hủy buổi thực hành và chuyển cả lớp sang giờ tự học lý thuyết.',
            rationale: 'Từ bỏ quá sớm khi chưa hề kiểm tra các điểm nút kỹ thuật cơ bản làm gián đoạn kế hoạch học tập của học sinh và thầy cô.'
          }
        ]
      },
      {
        id: 'step_it_2',
        title: 'Bước 2: Ứng phó tình huống cảnh báo mã độc từ USB',
        situation: 'Một bạn học sinh cắm USB cá nhân vào máy A03 để lấy bài tập nhóm. Màn hình lập tức hiện cửa sổ đỏ của phần mềm bảo mật: "Phát hiện tập tin autorun nghi vấn mã độc đang cố can thiệp vào registry hệ thống".',
        question: 'Em sẽ xử lý tình huống an toàn thông tin này như thế nào?',
        contextHint: 'Nguyên tắc bảo vệ an toàn số: ngăn chặn lây lan trước, bảo vệ thiết bị và giải thích nguyên tắc cho người dùng.',
        options: [
          {
            id: 'opt_it_2a',
            text: 'Tạm ngắt kết nối mạng máy A03, dùng phần mềm bảo mật quét và cách ly tệp độc hại trên USB, sau đó hướng dẫn bạn thói quen quét virus trước khi mở tệp lạ.',
            rationale: 'Hành động chuyên nghiệp và chuẩn mực an toàn thông tin: cách ly kịp thời để tránh mã độc lây sang toàn trường, đồng thời giúp học sinh nâng cao nhận thức an toàn số.'
          },
          {
            id: 'opt_it_2b',
            text: 'Bấm nút "Tắt cảnh báo và cho phép chạy" để bạn kịp giờ nộp bài tập.',
            rationale: 'Rủi ro an ninh mạng rất cao. Một tệp mã độc có thể làm mất dữ liệu của cả phòng máy hoặc chiếm quyền điều khiển hệ thống nội bộ.'
          },
          {
            id: 'opt_it_2c',
            text: 'Rút phích cắm điện máy tính đột ngột rồi tịch thu chiếc USB của học sinh.',
            rationale: 'Rút nguồn điện đột ngột có thể làm hỏng ổ cứng hoặc mất dữ liệu của hệ điều hành, đồng thời cách xử sự thiếu tính giáo dục và tôn trọng học sinh.'
          }
        ]
      },
      {
        id: 'step_it_3',
        title: 'Bước 3: Hỗ trợ giáo viên kết nối thiết bị trình chiếu hội thảo',
        situation: 'Cô giáo chuẩn bị báo cáo chuyên đề trước hội đồng trường nhưng cắm laptop vào máy chiếu chỉ thấy màn hình xanh báo "No Signal" (Không có tín hiệu), chỉ còn 5 phút là buổi họp bắt đầu.',
        question: 'Em sẽ kiểm tra theo thứ tự ưu tiên nào để khắc phục nhanh nhất?',
        contextHint: 'Kiểm tra nhanh từ giao diện phần mềm (tổ hợp phím xuất màn hình) rồi đến tiếp xúc dây cáp vật lý.',
        options: [
          {
            id: 'opt_it_3a',
            text: 'Nhấn tổ hợp phím Win + P (hoặc cài đặt Duplicate/Extend trên máy), kiểm tra cắm chặt hai đầu cáp HDMI/VGA và chuyển đúng cổng Source trên máy chiếu.',
            rationale: 'Chính xác! Hơn 90% trường hợp "No Signal" xuất phát từ việc máy tính chưa bật chế độ chia sẻ màn hình ngoài hoặc cổng cáp cắm lỏng/chọn sai ngõ vào (HDMI1/HDMI2).'
          },
          {
            id: 'opt_it_3b',
            text: 'Dùng tua-vít tháo bóng đèn máy chiếu trên trần nhà xuống để kiểm tra dây tóc.',
            rationale: 'Rất nguy hiểm vì bóng đèn máy chiếu đang cắm điện tỏa nhiệt cực nóng, và việc tháo rời không cần thiết khi máy chiếu vẫn lên nguồn bình thường.'
          },
          {
            id: 'opt_it_3c',
            text: 'Khuyên cô giáo hoãn buổi họp và in toàn bộ bài trình chiếu ra giấy phát cho từng người.',
            rationale: 'Gây lãng phí lớn và thiếu sự chủ động, trong khi lỗi hiển thị thường chỉ cần 30 giây kiểm tra đúng cách là khắc phục được.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // 2. GIÁO VIÊN (S - A - E)
  // =========================================================================
  {
    missionId: 'mission_teacher',
    careerId: 'career_teacher',
    careerName: 'Giáo viên',
    title: 'Thiết kế tiết học trải nghiệm & Điều phối tranh luận tích cực',
    environment: 'Phòng học trải nghiệm đổi mới sáng tạo khối 9',
    description: 'Thử sức trong vai trò giáo viên: thiết kế hoạt động khởi động lôi cuốn vào tiết học cuối buổi chiều, điều phối một tình huống tranh luận học thuật sôi nổi, và khích lệ một bạn học sinh rụt rè tự tin tỏa sáng.',
    overview: {
      roleName: 'Giáo viên THCS truyền cảm hứng',
      challenge: 'Tổ chức không gian học tập tích cực, giúp người học chuyển từ tiếp thu thụ động sang tự chủ khám phá và tranh luận văn minh.',
      learningPoints: [
        'Kỹ năng lắng nghe thấu cảm và đặt câu hỏi gợi mở tư duy.',
        'Nghệ thuật điều phối thảo luận nhóm tôn trọng ý kiến đa chiều.',
        'Sự kiên nhẫn và niềm tin vào khả năng phát triển của mỗi học sinh.'
      ],
      typicalTools: ['Kế hoạch bài dạy (Giáo án tương tác)', 'Học liệu số & video trực quan', 'Bảng phụ thảo luận nhóm', 'Phiếu phản tư học tập']
    },
    steps: [
      {
        id: 'step_teach_1',
        title: 'Bước 1: Lựa chọn hoạt động khởi động (Warm-up) tạo cảm hứng',
        situation: 'Tiết học Khoa học tự nhiên bắt đầu vào tiết 5 buổi chiều. Các bạn học sinh vừa xong giờ thể dục nên có phần thấm mệt và uể oải. Bài học hôm nay là "Năng lượng tái tạo và Tương lai xanh của Trái Đất".',
        question: 'Em sẽ chọn cách mở đầu nào để đánh thức năng lượng và khơi gợi trí tò mò của cả lớp?',
        contextHint: 'Hoạt động khởi động tốt cần gắn liền với hình ảnh trực quan, kích thích giác quan và liên hệ trực tiếp với đời sống.',
        options: [
          {
            id: 'opt_teach_1a',
            text: 'Chiếu một video ngắn 45 giây quay cảnh cánh đồng điện gió Bạc Liêu từ trên cao, kèm câu đố vui: "Nếu một cánh quạt này quay 1 vòng, bóng đèn phòng học chúng ta sáng được bao lâu?".',
            rationale: 'Lựa chọn tuyệt vời! Hình ảnh trực quan ấn tượng và câu hỏi đố vui thực tế sẽ kích hoạt sự tò mò tức thì, giúp học sinh quên đi mệt mỏi và háo hức tìm lời giải.'
          },
          {
            id: 'opt_teach_1b',
            text: 'Yêu cầu cả lớp lập tức mở sách giáo khoa trang 92 và chép lại toàn bộ 4 công thức tính năng lượng vào vở trong yên lặng.',
            rationale: 'Cách tiếp cận truyền thống đơn thuần áp đặt kiến thức khiến học sinh thêm phần buồn ngủ và cảm thấy môn học khô khan, xa cách.'
          },
          {
            id: 'opt_teach_1c',
            text: 'Kiểm tra miệng bất ngờ và gọi những bạn trông uể oải nhất lên bảng để trừ điểm thi đua.',
            rationale: 'Phương pháp gây áp lực sợ hãi phá vỡ tâm lý an toàn trong lớp học, khiến học sinh lo lắng thay vì hứng thú học tập.'
          }
        ]
      },
      {
        id: 'step_teach_2',
        title: 'Bước 2: Điều phối khi hai nhóm học sinh tranh luận gay gắt',
        situation: 'Trong phần thảo luận nhóm, Nhóm 1 khẳng định: "Việt Nam chỉ nên đầu tư điện mặt trời vì nắng nhiều". Nhóm 2 phản bác quyết liệt: "Điện gió mới là tối ưu, điện mặt trời tốn đất và khó xử lý tấm pin hỏng!". Không khí tranh cãi bắt đầu có phần gay gắt.',
        question: 'Là người giáo viên điều phối, em sẽ dẫn dắt tình huống này như thế nào?',
        contextHint: 'Mục tiêu của thảo luận không phải là tìm ra ai thắng ai thua, mà là rèn luyện tư duy phản biện đa chiều và khả năng lắng nghe.',
        options: [
          {
            id: 'opt_teach_2a',
            text: 'Khen ngợi cả hai nhóm vì có góc nhìn rất thực tế, mời mỗi nhóm liệt kê 1 điểm mạnh nhất của nhóm bạn và cùng thảo luận giải pháp "kết hợp đa dạng các nguồn năng lượng".',
            rationale: 'Sư phạm xuất sắc! Em đã biến một cuộc cãi vã thành bài học về tư duy hệ thống, dạy học sinh biết trân trọng góc nhìn của người khác và hướng tới giải pháp toàn diện.'
          },
          {
            id: 'opt_teach_2b',
            text: 'Yêu cầu cả hai nhóm dừng ngay lập tức và tuyên bố Nhóm 1 đúng, coi như vấn đề đã giải quyết xong.',
            rationale: 'Dập tắt cơ hội rèn luyện tư duy phản biện của học sinh, làm Nhóm 2 ấm ức và biến người học thành kẻ nghe theo thụ động.'
          },
          {
            id: 'opt_teach_2c',
            text: 'Để các bạn tiếp tục tranh cãi tự do đến hết giờ để tự giải quyết.',
            rationale: 'Thiếu vai trò điều phối định hướng của người thầy, có thể dẫn đến việc học sinh chuyển từ tranh luận học thuật sang công kích cá nhân.'
          }
        ]
      },
      {
        id: 'step_teach_3',
        title: 'Bước 3: Động viên học sinh rụt rè tự tin chia sẻ ý tưởng',
        situation: 'Em nhận thấy bạn Minh – một học sinh vốn trầm tính – đã tự vẽ một sơ đồ mô hình nhà nổi dùng năng lượng sóng biển rất độc đáo trong vở, nhưng bạn rụt rè không dám giơ tay phát biểu.',
        question: 'Em sẽ tạo cơ hội như thế nào để Minh cảm thấy an tâm và tự tin chia sẻ?',
        contextHint: 'Khích lệ từng bước nhỏ trong vùng an toàn tâm lý giúp học sinh nhút nhát xây dựng sự tự tin bền vững.',
        options: [
          {
            id: 'opt_teach_3a',
            text: 'Đến bên cạnh bạn khen ngợi riêng hình vẽ, hỏi nhỏ: "Thầy/Cô thấy ý tưởng này rất sáng tạo, lát nữa thầy/cô mời Minh chia sẻ 1 điểm thú vị nhất về chiếc phao năng lượng nhé?".',
            rationale: 'Cách ứng xử đầy tinh tế và thấu cảm. Việc chuẩn bị tâm lý trước và giới hạn nhiệm vụ nhỏ giúp học sinh vượt qua sự e ngại mà không cảm thấy bị ép buộc.'
          },
          {
            id: 'opt_teach_3b',
            text: 'Bất ngờ cầm micro chỉ thẳng vào Minh, yêu cầu bạn đứng bật dậy và nói thật to trước toàn trường.',
            rationale: 'Tạo cú sốc tâm lý khiến học sinh càng hoảng loạn, sợ hãi đám đông và có thể thu mình lại trong những buổi học sau.'
          },
          {
            id: 'opt_teach_3c',
            text: 'Bỏ qua bạn và chỉ tiếp tục gọi những học sinh bạo dạn nhất phát biểu để tiết dạy diễn ra trôi chảy.',
            rationale: 'Vô tình bỏ quên những học sinh cần được nâng đỡ, khiến các em có cảm giác năng lực và ý tưởng của mình không được trân trọng.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // 3. NHÂN VIÊN Y TẾ CƠ SỞ (S - I - C)
  // =========================================================================
  {
    missionId: 'mission_community_health_worker',
    careerId: 'career_community_health_worker',
    careerName: 'Nhân viên y tế cơ sở',
    title: 'Sơ cấp cứu an toàn & Tuyên truyền vệ sinh học đường',
    environment: 'Phòng y tế trường học & Khu vực sinh hoạt chung',
    description: 'Thực hành các kỹ năng của nhân viên y tế học đường: tiếp đón và trấn an bạn học sinh bị ngã, xử lý vết trầy xước theo đúng quy chuẩn vô khuẩn y khoa, và thiết kế thông điệp phòng bệnh theo mùa dễ nhớ.',
    overview: {
      roleName: 'Nhân viên y tế chăm sóc sức khỏe ban đầu',
      challenge: 'Thao tác kỹ thuật chính xác, đảm bảo vô khuẩn, bình tĩnh xử trí các chấn thương học đường và lan tỏa lối sống lành mạnh.',
      learningPoints: [
        'Tuân thủ nghiêm ngặt quy trình vệ sinh và vô trùng y tế cơ bản.',
        'Sự điềm tĩnh, ân cần và khả năng trấn an tâm lý người bệnh.',
        'Kỹ năng truyền thông sức khỏe cộng đồng bằng ngôn ngữ giản dị, thực tế.'
      ],
      typicalTools: ['Nước muối sinh lý NaCl 0.9%', 'Gạc vô trùng & băng y tế thông thoáng', 'Găng tay y tế một lần', 'Sổ nhật ký theo dõi sức khỏe học sinh']
    },
    steps: [
      {
        id: 'step_med_1',
        title: 'Bước 1: Tiếp nhận và đánh giá sơ bộ chấn thương',
        situation: 'Giờ ra chơi, bạn Nam hớt hải bước vào phòng y tế với đầu gối rớm máu do vấp ngã khi đá bóng ngoài sân xi măng. Nam trông rất hoảng hốt, mắt rơm rớm nước mắt và run rẩy.',
        question: 'Là nhân viên y tế trực, thao tác tiếp đón đầu tiên của em là gì?',
        contextHint: 'Trong y tế ban đầu, sự an tâm tâm lý và việc đeo bảo hộ cá nhân (vô khuẩn) luôn là ưu tiên hàng đầu trước khi chạm vào vết thương hở.',
        options: [
          {
            id: 'opt_med_1a',
            text: 'Mời Nam ngồi vào ghế tựa sạch sẽ, nói lời ân cần trấn an: "Em ngồi nghỉ nhé, cô/thầy kiểm tra vết thương cho, không sao đâu", sau đó sát khuẩn tay và đeo găng y tế sạch.',
            rationale: 'Chuẩn mực đạo đức y tế và quy tắc an toàn! Xoa dịu tâm lý giúp học sinh bớt hoảng loạn, đồng thời đeo găng tay bảo vệ cả người bệnh lẫn nhân viên y tế khỏi nguy cơ lây nhiễm chéo.'
          },
          {
            id: 'opt_med_1b',
            text: 'Lập tức cầm băng gạc dán đè thật chặt lên vết thương mà chưa sát khuẩn tay hay rửa sạch đất cát bám ở đầu gối.',
            rationale: 'Rất nguy hiểm! Dán băng khi chưa làm sạch cát bẩn sẽ giữ lại vi khuẩn và bụi đất bên dưới vết thương, làm tăng nguy cơ nhiễm trùng và hoại tử mô nông.'
          },
          {
            id: 'opt_med_1c',
            text: 'Trách mắng bạn vì tội mải chạy nhảy nghịch ngợm rồi bảo bạn tự xuống vòi nước rửa chân.',
            rationale: 'Vi phạm quy tắc ứng xử y đức, gây tổn thương tâm lý và bỏ mặc người bệnh tự xử lý vết thương không đúng kỹ thuật.'
          }
        ]
      },
      {
        id: 'step_med_2',
        title: 'Bước 2: Quy trình làm sạch và chăm sóc vết thương trầy xước ngoài da',
        situation: 'Sau khi quan sát, vết thương chỉ là trầy xước ngoài da, có một vài hạt cát nhỏ bám ở mép, khớp gối cử động bình thường, không có dấu hiệu gãy xương hay tổn thương dây chằng.',
        question: 'Em sẽ tiến hành rửa và băng vết thương như thế nào?',
        contextHint: 'Dùng dung dịch dịu nhẹ để rửa trôi dị vật từ trung tâm ra ngoài, tránh làm tổn thương các tế bào mô non mới hình thành.',
        options: [
          {
            id: 'opt_med_2a',
            text: 'Rửa nhẹ nhàng bằng nước muối sinh lý 0.9% từ giữa vết thương lan ra ngoài mép để loại bỏ cát bụi, thấm khô bằng gạc vô trùng rồi dán băng urgo thoáng khí.',
            rationale: 'Tuyệt đối chính xác! Nước muối sinh lý giữ ẩm tự nhiên và không gây xót rát hay hủy hoại tế bào lành, giúp vết thương mau liền sẹo nhất.'
          },
          {
            id: 'opt_med_2b',
            text: 'Đổ cồn 90 độ hoặc dung dịch oxy già đặc trực tiếp vào vết xước rớm máu thật nhiều lần.',
            rationale: 'Cồn nồng độ cao và oxy già đặc phá hủy các tế bào biểu mô non lành, gây cảm giác đau buốt dữ dội và khiến vết thương lâu lành hơn bình thường.'
          },
          {
            id: 'opt_med_2c',
            text: 'Nghiền nát một viên thuốc kháng sinh rắc thẳng lên vết xước rồi quấn băng kín mít.',
            rationale: 'Vi phạm nguyên tắc dùng thuốc: rắc kháng sinh bột tại chỗ có thể gây dị ứng nặng, nguy cơ kháng kháng sinh và tạo ổ vi khuẩn yếm khí.'
          }
        ]
      },
      {
        id: 'step_med_3',
        title: 'Bước 3: Xây dựng thông điệp phòng bệnh theo mùa cho toàn trường',
        situation: 'Vào mùa mưa giao mùa, địa phương xuất hiện nhiều ca sốt xuất huyết. Ban giám hiệu giao cho phòng y tế chuẩn bị 3 thông điệp hành động nhanh để phát thanh trong giờ chào cờ thứ Hai.',
        question: 'Thông điệp nào thiết thực, cụ thể và học sinh THCS có thể trực tiếp làm ngay?',
        contextHint: 'Truyền thông sức khỏe cho học sinh cần hành động ngắn gọn, dễ nhớ, dễ làm và gắn liền với khuôn viên trường lớp.',
        options: [
          {
            id: 'opt_med_3a',
            text: 'Khẩu hiệu 3 Không: "Không để nước đọng trong lọ hoa/chậu cây - Không vứt rác đọng nước quanh lớp - Tích cực lật úp vật chứa và mặc đồ dài tay khi trời tối".',
            rationale: 'Rất thuyết phục và thực tế! Thông điệp hành động trực tiếp giúp học sinh nhận thức được việc diệt bọ gậy, lăng quăng là giải pháp gốc rễ phòng sốt xuất huyết mà chính các em có thể làm được.'
          },
          {
            id: 'opt_med_3b',
            text: 'Đọc bài thuyết trình y học 30 phút về cấu trúc bộ gen ARN của virus Dengue và cơ chế xuất huyết nội tạng.',
            rationale: 'Quá học thuật và lý thuyết, không đem lại hướng dẫn hành động cụ thể cho học sinh trong việc phòng bệnh tại lớp.'
          },
          {
            id: 'opt_med_3c',
            text: 'Khuyên tất cả các bạn học sinh ngồi im trong lớp đóng kín cửa cả ngày, không ra sân tập thể dục hay chơi đùa.',
            rationale: 'Biện pháp tiêu cực hạn chế vận động thể chất lành mạnh của học sinh mà không giải quyết được nguồn sinh sôi của muỗi.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // 4. KỸ THUẬT VIÊN TRỒNG TRỌT (R - I)
  // =========================================================================
  {
    missionId: 'mission_crop_technician',
    careerId: 'career_crop_technician',
    careerName: 'Kỹ thuật viên trồng trọt',
    title: 'Chăm sóc vườn rau công nghệ cao & Kiểm soát sinh học',
    environment: 'Vườn thực nghiệm nông nghiệp thông minh THCS (Nhà màng có cảm biến IoT)',
    description: 'Trải nghiệm công việc nông nghiệp hiện đại: theo dõi độ ẩm và tiểu khí hậu nhà màng, phát hiện sớm dấu hiệu nấm bệnh dưới mặt lá qua kính lúp, và áp dụng giải pháp sinh học an toàn không độc hại.',
    overview: {
      roleName: 'Kỹ thuật viên nông nghiệp công nghệ cao',
      challenge: 'Kiểm soát tiểu khí hậu, dinh dưỡng và sâu bệnh để thu hoạch rau củ sạch, an toàn cho sức khỏe mà không phụ thuộc thuốc hóa học.',
      learningPoints: [
        'Kỹ năng quan sát tỉ mỉ biểu hiện của sinh vật và môi trường sống.',
        'Ứng dụng công nghệ cảm biến và dữ liệu vào chăm sóc cây trồng.',
        'Tư duy bảo vệ sinh thái và quản lý dịch hại tổng hợp (IPM).'
      ],
      typicalTools: ['Cảm biến đo độ ẩm đất & nhiệt độ', 'Bút đo pH và nồng độ dinh dưỡng EC', 'Kính lúp kiểm tra sâu bệnh', 'Chế phẩm sinh học đối kháng Trichoderma']
    },
    steps: [
      {
        id: 'step_crop_1',
        title: 'Bước 1: Phân tích chỉ số cảm biến tiểu khí hậu trong nhà màng',
        situation: 'Đầu giờ sáng tại vườn rau thủy canh và nhà màng của trường, màn hình cảm biến IoT báo: Độ ẩm không khí 93%, nhiệt độ 29°C kéo dài liên tục từ đêm qua. Lá rau có giọt nước đọng dày đặc.',
        question: 'Là kỹ thuật viên theo dõi vườn cây, em sẽ đưa ra nhận định và hành động nào trước tiên?',
        contextHint: 'Độ ẩm quá cao kết hợp nhiệt độ ấm là điều kiện lý tưởng để các loại bào tử nấm bệnh bùng phát.',
        options: [
          {
            id: 'opt_crop_1a',
            text: 'Nhận định độ ẩm bão hòa có nguy cơ cao bùng phát nấm lá; lập tức bật hệ thống quạt thông gió đối lưu và mở hé rèm mái thông khí tự nhiên.',
            rationale: 'Chính xác! Điều tiết vi khí hậu chủ động là kỹ năng cốt lõi của nông nghiệp công nghệ cao. Lưu thông không khí giúp làm khô bề mặt lá, ngăn chặn bào tử nấm nảy mầm.'
          },
          {
            id: 'opt_crop_1b',
            text: 'Tiếp tục bật máy phun sương tưới thêm nước đẫm luống rau cho độ ẩm đạt 100%.',
            rationale: 'Sai lầm nghiêm trọng! Khiến độ ẩm ứ đọng tột cùng, dẫn đến thối rễ, ngộp oxy rễ và bùng phát dịch bệnh trên toàn bộ vườn rau.'
          },
          {
            id: 'opt_crop_1c',
            text: 'Ngắt toàn bộ nguồn điện của nhà màng và đóng kín tất cả các cửa để giữ nhiệt.',
            rationale: 'Biến nhà màng thành một "nồi hấp" kín gió và ẩm ướt, khiến cây rau bị úng thối nhanh chóng chỉ sau một ngày.'
          }
        ]
      },
      {
        id: 'step_crop_2',
        title: 'Bước 2: Nhận diện biểu hiện bệnh lá và lựa chọn giải pháp sinh học',
        situation: 'Khi kiểm tra luống cà chua bi đang kỳ ra hoa, em dùng kính lúp quan sát thấy mặt dưới một số lá xuất hiện lớp bụi phấn trắng li ti, mép lá hơi xoăn lại.',
        question: 'Em phân tích và chọn phương án xử lý nào theo quy chuẩn nông nghiệp an toàn?',
        contextHint: 'Quy tắc quản lý dịch hại an toàn (IPM): cách ly nguồn lây, dùng biện pháp sinh học lành tính, tránh hóa chất độc hại.',
        options: [
          {
            id: 'opt_crop_2a',
            text: 'Chẩn đoán dấu hiệu ban đầu của bệnh phấn trắng; nhẹ nhàng tỉa bỏ các lá bị nhiễm mang đi tiêu hủy, sau đó phun dung dịch nấm đối kháng sinh học Trichoderma hoặc dầu neem thảo mộc.',
            rationale: 'Quyết định chuyên môn xuất sắc! Biện pháp canh tác kết hợp sinh học bảo vệ môi trường, không để lại tồn dư độc hại và bảo vệ sự an toàn cho bữa ăn học đường.'
          },
          {
            id: 'opt_crop_2b',
            text: 'Mua ngay chai thuốc trừ sâu hóa học có độc tính cao về pha đậm đặc gấp đôi rồi phun kín luống cà chua.',
            rationale: 'Vi phạm nghiêm trọng quy chuẩn an toàn thực phẩm, tiêu diệt cả côn trùng thụ phấn có ích và có thể gây ngộ độc cho người sử dụng.'
          },
          {
            id: 'opt_crop_2c',
            text: 'Nhổ bỏ vứt đi toàn bộ cả vườn cà chua mà không cần kiểm tra thêm.',
            rationale: 'Hành động vội vàng gây lãng phí công sức lớn, trong khi bệnh ở giai đoạn chớm nở hoàn toàn có thể khống chế bằng chế phẩm sinh học.'
          }
        ]
      },
      {
        id: 'step_crop_3',
        title: 'Bước 3: Ghi chép nhật ký nông nghiệp và kiểm soát thu hoạch',
        situation: 'Luống xà lách thủy canh dự kiến sẽ được thu hoạch cho bếp ăn trường học sau 7 ngày nữa. Hôm nay cần tiến hành cân chỉnh dung dịch dinh dưỡng.',
        question: 'Thói quen làm việc nào thể hiện sự tỉ mỉ, khoa học của kỹ thuật viên trồng trọt?',
        contextHint: 'Nông nghiệp chính xác dựa trên số liệu đo đạc (EC, pH) và nhật ký ghi chép cách ly trước thu hoạch.',
        options: [
          {
            id: 'opt_crop_3a',
            text: 'Đo kiểm chỉ số pH (5.8 - 6.2) và nồng độ dinh dưỡng EC bằng bút đo chuẩn, ghi chép nhật ký sinh trưởng hàng ngày và giảm nồng độ đạm trước thu hoạch để đảm bảo an toàn nitrat.',
            rationale: 'Sự cẩn trọng mẫu mực của một kỹ thuật viên nông nghiệp hiện đại! Số liệu chính xác và kiểm soát thời gian cách ly là bảo chứng cho chất lượng nông sản an toàn.'
          },
          {
            id: 'opt_crop_3b',
            text: 'Chỉ nhìn màu lá bằng mắt ước lượng đại khái, không cần đo đạc hay ghi chép sổ sách nào.',
            rationale: 'Thiếu tính khoa học, dễ dẫn đến việc pha dung dịch quá đậm gây cháy rễ hoặc quá loãng khiến cây còi cọc mà không rõ nguyên nhân.'
          },
          {
            id: 'opt_crop_3c',
            text: 'Bơm thật nhiều phân bón đạm hóa học vào nước trước ngày hái 1 ngày để lá phồng to bóng bẩy.',
            rationale: 'Khiến rau tích tụ lượng nitrat dư thừa vượt ngưỡng an toàn, gây hại cho sức khỏe người ăn.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // 5. HƯỚNG DẪN VIÊN DU LỊCH (S - E - A)
  // =========================================================================
  {
    missionId: 'mission_tour_guide',
    careerId: 'career_tour_guide',
    careerName: 'Hướng dẫn viên du lịch',
    title: 'Dẫn đoàn tour di sản văn hóa làng nghề truyền thống',
    environment: 'Khu di tích văn hóa & Không gian làng nghề thủ công gốm sứ',
    description: 'Đóng vai người dẫn đường và truyền cảm hứng: chào đón đoàn khách học sinh năng động, phổ biến quy tắc an toàn trước khi vào xưởng lò nung, thuyết minh truyền tải nét đẹp di sản, và xử lý khéo léo một tình huống sơ suất.',
    overview: {
      roleName: 'Hướng dẫn viên du lịch văn hóa & trải nghiệm',
      challenge: 'Quản lý an toàn cho đoàn khách, kết nối cảm xúc giữa con người với văn hóa di sản và xử lý tình huống phát sinh văn minh.',
      learningPoints: [
        'Kỹ năng nói trước đám đông và truyền cảm hứng bằng câu chuyện sống động.',
        'Sự chu đáo trong việc điều phối thời gian và an toàn đoàn thể.',
        'Khả năng xử lý khủng hoảng/sự cố bằng sự thấu cảm và trách nhiệm.'
      ],
      typicalTools: ['Micro hướng dẫn cầm tay', 'Lịch trình tour chi tiết & sơ đồ điểm đến', 'Bộ sơ cấp cứu di động', 'Thẻ đeo nhận diện thành viên đoàn']
    },
    steps: [
      {
        id: 'step_tour_1',
        title: 'Bước 1: Chào đón đoàn và phổ biến thông điệp an toàn di sản',
        situation: 'Đoàn khách gồm 25 bạn học sinh lớp 8 vừa bước xuống xe trước cổng làng nghề gốm sứ truyền thống. Không khí rất huyên náo, một số bạn tò mò muốn chạy ngay vào các xưởng gốm nung lửa.',
        question: 'Là người hướng dẫn viên phụ trách đoàn, em sẽ mở đầu như thế nào để vừa giữ không khí hào hứng vừa đảm bảo an toàn?',
        contextHint: 'Một mở đầu ấn tượng kết hợp sự niềm nở, tạo trò chơi gắn kết và thông điệp an toàn ngắn gọn, dễ nhớ.',
        options: [
          {
            id: 'opt_tour_1a',
            text: 'Tươi cười chào đón, tập hợp cả đoàn dưới bóng cây mát, tổ chức trò chơi hô khẩu hiệu gắn kết và phổ biến 3 quy tắc "Đi theo hàng - Giữ khoảng cách với lò nung nóng - Trân trọng sản phẩm mộc của nghệ nhân".',
            rationale: 'Kỹ năng quản lý đoàn xuất sắc! Sự nhiệt tình tạo niềm tin ngay từ phút đầu, đồng thời việc thỏa thuận quy tắc an toàn trước khi di chuyển giúp phòng ngừa 100% các tai nạn bỏng hay vỡ đồ.'
          },
          {
            id: 'opt_tour_1b',
            text: 'Dùng loa cầm tay quát lớn yêu cầu mọi người đứng yên nghiêm trang, đe dọa ai tách hàng sẽ bị phạt tiền.',
            rationale: 'Tạo không khí căng thẳng, nặng nề, làm mất đi niềm vui khám phá trải nghiệm của một chuyến đi dã ngoại.'
          },
          {
            id: 'opt_tour_1c',
            text: 'Để các bạn tự do chạy đi các hướng tùy thích, hẹn nhau 4 tiếng sau quay lại xe về.',
            rationale: 'Bỏ mặc trách nhiệm an toàn của người dẫn đoàn. Các xưởng thủ công có nhiều lò nung nhiệt độ cao và mảnh gốm vỡ rất nguy hiểm cho học sinh tự do.'
          }
        ]
      },
      {
        id: 'step_tour_2',
        title: 'Bước 2: Thuyết minh truyền cảm hứng tại bàn xoay gốm thủ công',
        situation: 'Cả đoàn dừng chân bên nghệ nhân lớn tuổi đang vuốt chiếc bình hoa trên bàn xoay. Các bạn học sinh tò mò: "Làm thế nào mà cục đất sét vô tri có thể biến thành chiếc bình đẹp như vậy ạ?".',
        question: 'Em sẽ thuyết minh như thế nào để các bạn trân trọng giá trị lao động của nghệ nhân?',
        contextHint: 'Thuyết minh hay là kết hợp kiến thức văn hóa với câu chuyện con người, khơi gợi xúc cảm và mời gọi trải nghiệm thực tế.',
        options: [
          {
            id: 'opt_tour_2a',
            text: 'Kể câu chuyện về sự nhẫn nại của đôi bàn tay người thợ qua 4 bước "Nhào đất - Chuốt gốm - Vẽ men - Nung lửa", giải thích ý nghĩa họa tiết truyền thống và mời một bạn thử chạm tay vào đất cùng nghệ nhân.',
            rationale: 'Nghệ thuật dẫn chuyện tuyệt vời! Em đã biến một bài thuyết minh thành trải nghiệm cảm xúc đa giác quan, giúp các bạn thấu hiểu sự vất vả và tài hoa của người lao động.'
          },
          {
            id: 'opt_tour_2b',
            text: 'Mở cuốn tài liệu dày ra và đọc lại từng câu từng chữ về các mốc niên đại thế kỷ XVI bằng một giọng đều đều không cảm xúc.',
            rationale: 'Cách thuyết minh khô cứng khiến học sinh nhanh chóng chán nản, mất tập trung và không cảm nhận được vẻ đẹp sống động của làng nghề.'
          },
          {
            id: 'opt_tour_2c',
            text: 'Nói vội 2 câu ngắn rồi giục cả đoàn đi nhanh sang quầy bán quà lưu niệm để mua đồ.',
            rationale: 'Làm mất đi giá trị giáo dục cốt lõi của chuyến tham quan văn hóa, biến hành trình thành chuyến đi mua sắm vội vã.'
          }
        ]
      },
      {
        id: 'step_tour_3',
        title: 'Bước 3: Xử lý tình huống sơ suất làm vỡ một phôi gốm mộc',
        situation: 'Khi di chuyển qua lối đi hẹp, một bạn học sinh mải chụp ảnh đã vô tình va phải kệ gỗ làm rơi vỡ một phôi gốm mộc chưa nung của xưởng. Bạn học sinh hoảng sợ bật khóc, lo lắng bị bắt đền.',
        question: 'Là hướng dẫn viên, em sẽ xử lý tình huống bất ngờ này ra sao?',
        contextHint: 'Ưu tiên trấn an tâm lý học sinh, kiểm tra an toàn thân thể và cùng bạn nhận lỗi chân thành, văn minh với chủ xưởng.',
        options: [
          {
            id: 'opt_tour_3a',
            text: 'Nhẹ nhàng đỡ bạn dậy kiểm tra xem có bị trầy xước không, lau nước mắt và an ủi bạn, sau đó cùng bạn đến gặp bác nghệ nhân xin lỗi chân thành và xin phép gửi chi phí bù đắp phôi đất.',
            rationale: 'Cách xử lý đầy bản lĩnh, nhân văn và trách nhiệm! Em đã bảo vệ an toàn tâm lý cho học sinh, đồng thời dạy các em bài học sâu sắc về sự dũng cảm dám nhận lỗi và văn hóa ứng xử tử tế.'
          },
          {
            id: 'opt_tour_3b',
            text: 'Quát mắng bạn trước mặt cả lớp, phạt bạn đứng một góc và tuyên bố bạn phải tự chịu trách nhiệm một mình.',
            rationale: 'Làm tổn thương tâm lý học sinh sâu sắc, phá vỡ tinh thần đoàn kết và làm căng thẳng thêm sự việc.'
          },
          {
            id: 'opt_tour_3c',
            text: 'Giục bạn nhanh chóng giấu mảnh gốm vỡ vào góc rồi dắt cả đoàn chạy thật nhanh sang xưởng khác để trốn.',
            rationale: 'Hành vi thiếu trung thực, vi phạm nghiêm trọng đạo đức nghề nghiệp và nêu một tấm gương xấu về sự trốn tránh trách nhiệm cho học sinh.'
          }
        ]
      }
    ]
  }
];

/**
 * Tra cứu nhiệm vụ theo missionId
 */
export function getMissionById(missionId: string): CareerMission | undefined {
  return CAREER_MISSIONS.find(m => m.missionId === missionId);
}

/**
 * Tra cứu nhiệm vụ theo careerId
 */
export function getMissionByCareerId(careerId: string): CareerMission | undefined {
  return CAREER_MISSIONS.find(m => m.careerId === careerId);
}

/**
 * Lấy toàn bộ danh sách 5 nhiệm vụ mô phỏng ưu tiên
 */
export function getAllMissions(): CareerMission[] {
  return CAREER_MISSIONS;
}
