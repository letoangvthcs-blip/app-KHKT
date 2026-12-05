import { Career } from '../types';

/**
 * CƠ SỞ DỮ LIỆU 30 NGHỀ NGHIỆP THCS (SOURCE OF TRUTH)
 * 
 * Tuân thủ Project Invariants:
 * - Không có trường lương, thu nhập (salary / income)
 * - Không dự đoán nghề hot hay thiếu nhân lực tương lai
 * - Không có điểm số phù hợp hay tỉ lệ % tương thích
 * - Ngôn ngữ trong sáng, chuẩn mực, phù hợp học sinh lớp 9 (14-15 tuổi)
 */
export const CAREERS_DATABASE: Career[] = [
  // =========================================================================
  // A. KỸ THUẬT – CÔNG NGHỆ (technology_engineering) - 5 nghề
  // =========================================================================
  {
    id: 'career_swe',
    name: 'Kỹ sư phần mềm',
    explorationAreaId: 'technology_engineering',
    relatedRIASEC: ['I', 'R', 'C'],
    summary: 'Kỹ sư phần mềm thiết kế, xây dựng, thử nghiệm và bảo trì các chương trình máy tính hoặc ứng dụng di động. Công việc đòi hỏi việc chuyển đổi các yêu cầu thực tế thành các dòng mã lệnh logic, giải quyết các lỗi kỹ thuật và cộng tác cùng đội nhóm phát triển.',
    typicalActivities: [
      'phân tích yêu cầu chức năng của phần mềm',
      'thiết kế cấu trúc dữ liệu và thuật toán',
      'viết mã lệnh bằng các ngôn ngữ lập trình',
      'thử nghiệm và tìm lỗi trong chương trình',
      'cập nhật và bảo trì các ứng dụng hiện có',
      'trao đổi và phối hợp với các thành viên trong nhóm'
    ],
    workEnvironments: [
      'văn phòng công ty công nghệ',
      'phòng làm việc dự án phần mềm',
      'làm việc linh hoạt từ xa qua máy tính'
    ],
    toolsAndTechnology: ['máy tính cá nhân', 'phần mềm soạn thảo mã nguồn', 'hệ thống quản lý phiên bản Git', 'các công cụ kiểm thử'],
    relatedSchoolSubjects: ['Tin học', 'Toán học', 'Tiếng Anh'],
    skillsToExplore: ['tư duy logic', 'kiên nhẫn giải quyết vấn đề', 'tự học và tra cứu tài liệu', 'làm việc nhóm'],
    educationPathways: ['Sau THCS có thể học THPT hoặc cao đẳng nghề công nghệ thông tin, sau đó học đại học hoặc các khóa kỹ sư phần mềm chuyên sâu.'],
    thingsToConsider: ['thời gian làm việc nhiều trước màn hình máy tính', 'công nghệ thay đổi liên tục đòi hỏi học hỏi suốt đời'],
    explorationActivities: [
      'học thử một ngôn ngữ lập trình kéo thả như Scratch hoặc Python cơ bản',
      'tự tạo một trò chơi đố vui nhỏ trên máy tính',
      'tìm hiểu cách một trang web yêu thích hoạt động sau màn hình'
    ],
    reflectionQuestions: [
      'Em có cảm thấy thích thú khi kiên nhẫn tìm và sửa một lỗi logic không?',
      'Em muốn tạo ra phần mềm phục vụ cho lĩnh vực nào trong đời sống?'
    ],
    version: '1.0'
  },
  {
    id: 'career_it_technician',
    name: 'Kỹ thuật viên công nghệ thông tin',
    explorationAreaId: 'technology_engineering',
    relatedRIASEC: ['R', 'I', 'C'],
    missionPriority: true,
    missionIds: ['mission_it_technician'],
    summary: 'Kỹ thuật viên công nghệ thông tin hỗ trợ cài đặt, kiểm tra, bảo trì và xử lý những sự cố kỹ thuật thường gặp của máy tính, thiết bị và hệ thống công nghệ. Công việc góp phần giữ cho hệ thống số tại trường học, cơ quan và doanh nghiệp hoạt động thông suốt.',
    typicalActivities: [
      'nhận diện các thành phần máy tính và thiết bị mạng',
      'cài đặt hệ điều hành và các ứng dụng cần thiết',
      'kiểm tra và khắc phục sự cố kết nối Internet',
      'thay thế linh kiện phần cứng đơn giản bị hỏng',
      'hướng dẫn người dùng sử dụng thiết bị an toàn',
      'sao lưu và bảo vệ dữ liệu văn phòng'
    ],
    workEnvironments: [
      'phòng thực hành máy tính trường học',
      'trung tâm hỗ trợ kỹ thuật',
      'phòng công nghệ thông tin của các cơ quan, doanh nghiệp'
    ],
    toolsAndTechnology: ['bộ dụng cụ sửa chữa máy tính', 'dụng cụ bấm cáp mạng', 'thiết bị đo thông mạch cáp', 'phần mềm chẩn đoán sự cố'],
    relatedSchoolSubjects: ['Tin học', 'Khoa học tự nhiên (Vật lý)', 'Công nghệ'],
    skillsToExplore: ['thao tác khéo léo với thiết bị', 'tư duy khoanh vùng sự cố', 'giao tiếp và hướng dẫn người khác'],
    educationPathways: ['Sau THCS có thể theo học trung cấp nghề, cao đẳng kỹ thuật tin học hoặc học tiếp THPT rồi học đại học kỹ thuật.'],
    thingsToConsider: ['cần sẵn sàng di chuyển hỗ trợ khi có sự cố khẩn cấp', 'yêu cầu cẩn thận với nguồn điện và linh kiện tinh xảo'],
    explorationActivities: [
      'nhận diện các thành phần bên trong một thùng máy tính cũ',
      'sắp xếp quy trình kiểm tra sự cố khi máy tính không lên nguồn',
      'tìm nguyên nhân máy tính trong phòng thực hành không vào được mạng',
      'phân loại lỗi phần cứng và phần mềm thường gặp',
      'thực hiện một nhiệm vụ hỗ trợ người dùng giả định'
    ],
    reflectionQuestions: [
      'Khi một thiết bị kỹ thuật bị lỗi, em thích tự mày mò sửa hay nhờ người khác?',
      'Em cảm nhận ra sao khi giúp đỡ được người khác giải quyết sự cố máy tính?'
    ],
    version: '1.0'
  },
  {
    id: 'career_electrical_technician',
    name: 'Kỹ thuật viên điện – điện tử',
    explorationAreaId: 'technology_engineering',
    relatedRIASEC: ['R', 'I'],
    summary: 'Kỹ thuật viên điện – điện tử lắp ráp, đo kiểm, vận hành và sửa chữa các mạch điện tử, thiết bị điện gia dụng hoặc hệ thống điện công nghiệp. Công việc kết hợp giữa việc hiểu sơ đồ mạch điện và thao tác cẩn trọng với các dụng cụ cơ điện.',
    typicalActivities: [
      'đọc và hiểu sơ đồ mạch điện cơ bản',
      'sử dụng đồng hồ vạn năng để đo điện áp và thông mạch',
      'hàn và lắp ráp các linh kiện điện tử trên bo mạch',
      'bảo trì các thiết bị chiếu sáng và động cơ điện',
      'rà soát an toàn điện tại nơi làm việc'
    ],
    workEnvironments: [
      'xưởng bảo trì thiết bị',
      'phòng kỹ thuật nhà máy sản xuất',
      'cơ sở bảo hành đồ điện tử'
    ],
    toolsAndTechnology: ['đồng hồ vạn năng', 'mỏ hàn thiếc', 'kìm tuốt dây', 'bộ tô vít cách điện'],
    relatedSchoolSubjects: ['Khoa học tự nhiên (Vật lý - phần điện)', 'Công nghệ', 'Toán học'],
    skillsToExplore: ['thao tác tỉ mỉ', 'ý thức tuân thủ quy chuẩn an toàn', 'đọc hiểu bản vẽ kỹ thuật'],
    educationPathways: ['Sau THCS có thể học trung cấp hoặc cao đẳng nghề điện - điện tử, hoặc học THPT rồi thi đại học khối kỹ thuật.'],
    thingsToConsider: ['an toàn điện là ưu tiên hàng đầu trong mọi thao tác', 'công việc đòi hỏi tính kiên trì với các chi tiết nhỏ'],
    explorationActivities: [
      'lắp ráp một mạch đèn pin đơn giản có công tắc và pin',
      'tìm hiểu các quy tắc sử dụng điện an toàn trong gia đình',
      'quan sát cấu tạo của một ổ cắm điện hoặc phích cắm tháo rời'
    ],
    reflectionQuestions: [
      'Em có thích cảm giác tự tay lắp một mạch điện sáng đèn không?',
      'Em đánh giá mức độ cẩn trọng của mình trong các hoạt động an toàn như thế nào?'
    ],
    version: '1.0'
  },
  {
    id: 'career_civil_engineer',
    name: 'Kỹ sư xây dựng',
    explorationAreaId: 'technology_engineering',
    relatedRIASEC: ['R', 'I', 'C'],
    summary: 'Kỹ sư xây dựng tham gia tính toán kết cấu, lập kế hoạch và giám sát thi công các công trình như nhà ở, cầu đường, trường học và công trình công cộng. Công việc đảm bảo công trình bền vững, đúng thiết kế kỹ thuật và an toàn lao động.',
    typicalActivities: [
      'đọc bản vẽ thiết kế kiến trúc và kết cấu',
      'tính toán khối lượng vật liệu xây dựng cần dùng',
      'giám sát quá trình thi công tại công trường',
      'kiểm tra chất lượng bê tông, sắt thép và vật liệu',
      'lập nhật ký thi công và báo cáo tiến độ'
    ],
    workEnvironments: [
      'văn phòng thiết kế xây dựng',
      'công trường xây dựng thực địa',
      'phòng kiểm định chất lượng công trình'
    ],
    toolsAndTechnology: ['máy thủy bình', 'phần mềm vẽ kỹ thuật CAD', 'thước dây chuyên dụng', 'mũ và đồ bảo hộ lao động'],
    relatedSchoolSubjects: ['Toán học (Hình học không gian)', 'Khoa học tự nhiên (Vật lý)', 'Công nghệ'],
    skillsToExplore: ['tư duy hình học không gian', 'quản lý thời gian', 'chịu được điều kiện ngoài trời'],
    educationPathways: ['Sau THCS học THPT, sau đó theo học đại học hoặc cao đẳng chuyên ngành kỹ thuật xây dựng, cầu đường.'],
    thingsToConsider: ['công việc thường xuyên di chuyển giữa văn phòng và công trường', 'chịu trách nhiệm cao về độ an toàn của công trình'],
    explorationActivities: [
      'dựng một mô hình cây cầu bằng que kem và kiểm tra độ chịu lực',
      'quan sát một công trình đang xây dựng gần nhà và ghi chép các vật liệu chính',
      'tập vẽ mặt bằng đơn giản của phòng học hoặc ngôi nhà của em'
    ],
    reflectionQuestions: [
      'Em có thích việc nhìn một bản vẽ biến thành một công trình thực tế ngoài đời không?',
      'Em có sẵn sàng cho môi trường làm việc kết hợp cả văn phòng lẫn công trường không?'
    ],
    version: '1.0'
  },
  {
    id: 'career_equipment_repairer',
    name: 'Kỹ thuật viên sửa chữa thiết bị',
    explorationAreaId: 'technology_engineering',
    relatedRIASEC: ['R', 'I'],
    summary: 'Kỹ thuật viên sửa chữa thiết bị chẩn đoán nguyên nhân hỏng hóc, vệ sinh, thay thế chi tiết và phục hồi hoạt động của các thiết bị máy móc cơ khí hoặc gia dụng. Công việc đòi hỏi kỹ năng quan sát thực tế và sử dụng thuần thục các dụng cụ cầm tay.',
    typicalActivities: [
      'tiếp nhận thiết bị và hỏi thông tin biểu hiện lỗi',
      'tháo rời các bộ phận để kiểm tra hao mòn',
      'vệ sinh và tra dầu mỡ bảo dưỡng cơ cấu truyền động',
      'thay thế các linh kiện bị nứt vỡ hoặc biến dạng',
      'chạy thử thiết bị và bàn giao cho người dùng'
    ],
    workEnvironments: [
      'xưởng sửa chữa cơ khí',
      'trung tâm dịch vụ khách hàng',
      'cơ sở bảo dưỡng máy móc'
    ],
    toolsAndTechnology: ['bộ cờ lê mỏ lết', 'dụng cụ kẹp ê-tô', 'dầu nhờn bảo dưỡng', 'thiết bị kiểm tra cơ khí'],
    relatedSchoolSubjects: ['Công nghệ', 'Khoa học tự nhiên (Vật lý)'],
    skillsToExplore: ['thao tác cơ khí khéo léo', 'tính cẩn thận', 'tò mò tìm hiểu cơ chế chuyển động'],
    educationPathways: ['Sau THCS có thể học trung cấp nghề sửa chữa máy móc hoặc tiếp tục học THPT và học nghề kỹ thuật cơ khí.'],
    thingsToConsider: ['môi trường có thể tiếp xúc dầu mỡ và bụi kỹ thuật', 'đòi hỏi tính kiên trì thử nghiệm nhiều lần'],
    explorationActivities: [
      'tự tra dầu xích xe đạp và chỉnh lại phanh xe bị lệch',
      'tháo lắp một chiếc quạt điện cũ để vệ sinh bụi bẩn cùng người lớn',
      'học cách phân loại các loại ốc vít và cờ lê thông dụng'
    ],
    reflectionQuestions: [
      'Cảm giác làm cho một đồ vật hỏng hoạt động trở lại mang lại cho em điều gì?',
      'Em có ngại việc bàn tay tiếp xúc với dầu mỡ hay dụng cụ cơ khí không?'
    ],
    version: '1.0'
  },

  // =========================================================================
  // B. KHOA HỌC – NGHIÊN CỨU (science_research) - 3 nghề
  // =========================================================================
  {
    id: 'career_scientific_researcher',
    name: 'Nhân viên nghiên cứu khoa học',
    explorationAreaId: 'science_research',
    relatedRIASEC: ['I', 'R'],
    summary: 'Nhân viên nghiên cứu khoa học thực hiện các khảo sát, thu thập mẫu vật, tiến hành thử nghiệm và ghi nhận số liệu để khám phá các hiện tượng tự nhiên hoặc tìm ra tri thức mới. Công việc đòi hỏi phương pháp làm việc có hệ thống, khách quan và dựa trên bằng chứng.',
    typicalActivities: [
      'đọc tài liệu khoa học để tìm hiểu các phát hiện trước đó',
      'xây dựng giả thuyết và kế hoạch thí nghiệm',
      'thu thập số liệu từ quan sát thực tế hoặc phòng thí nghiệm',
      'phân tích dữ liệu bằng biểu đồ và thống kê',
      'viết báo cáo khoa học mô tả kết quả nghiên cứu'
    ],
    workEnvironments: [
      'viện nghiên cứu khoa học',
      'phòng thí nghiệm đại học',
      'các trạm quan trắc thực địa tự nhiên'
    ],
    toolsAndTechnology: ['kính hiển vi', 'máy đo phổ', 'phần mềm xử lý thống kê', 'sổ tay ghi chép nghiên cứu'],
    relatedSchoolSubjects: ['Khoa học tự nhiên (Vật lý, Hóa học, Sinh học)', 'Toán học', 'Địa lý'],
    skillsToExplore: ['tư duy phản biện', 'tính kiên nhẫn', 'ghi chép trung thực', 'đặt câu hỏi vì sao'],
    educationPathways: ['Sau THCS học THPT, sau đó học đại học và sau đại học các ngành khoa học tự nhiên, khoa học ứng dụng.'],
    thingsToConsider: ['nghiên cứu khoa học đòi hỏi thời gian dài để kiểm chứng kết quả', 'cần sẵn sàng chấp nhận giả thuyết ban đầu có thể sai'],
    explorationActivities: [
      'theo dõi sự nảy mầm của hạt giống dưới các điều kiện ánh sáng khác nhau và lập bảng số liệu',
      'tìm đọc một bài báo về phát hiện khoa học mới trên tạp chí tuổi học trò',
      'thực hiện một thí nghiệm kiểm tra độ pH của nước chanh và nước xà phòng'
    ],
    reflectionQuestions: [
      'Em có thích cảm giác là người đầu tiên tìm ra câu trả lời cho một hiện tượng bí ẩn không?',
      'Em xử lý ra sao khi một thử nghiệm không ra kết quả như mình dự đoán?'
    ],
    version: '1.0'
  },
  {
    id: 'career_lab_technician',
    name: 'Kỹ thuật viên phòng thí nghiệm',
    explorationAreaId: 'science_research',
    relatedRIASEC: ['I', 'R', 'C'],
    summary: 'Kỹ thuật viên phòng thí nghiệm chuẩn bị hóa chất, thiết bị, mẫu thử và thực hiện các quy trình đo kiểm nghiệm theo tiêu chuẩn nghiêm ngặt. Công việc hỗ trợ đắc lực cho các nghiên cứu khoa học, y tế hoặc kiểm soát chất lượng sản phẩm.',
    typicalActivities: [
      'chuẩn bị và hiệu chuẩn các thiết bị đo lường trước khi dùng',
      'pha chế dung dịch và hóa chất theo tỉ lệ quy định',
      'thực hiện các bước thử nghiệm theo quy trình an toàn',
      'ghi chép chính xác kết quả đo vào sổ theo dõi',
      'vệ sinh và tiệt trùng dụng cụ thí nghiệm'
    ],
    workEnvironments: [
      'phòng thí nghiệm trường học',
      'trung tâm kiểm nghiệm chất lượng sản phẩm',
      'phòng xét nghiệm sinh hóa'
    ],
    toolsAndTechnology: ['ống nghiệm', 'pipette đo thể tích', 'cân điện tử phân tích', 'tủ sấy tiệt trùng'],
    relatedSchoolSubjects: ['Khoa học tự nhiên (Hóa học, Sinh học)', 'Toán học'],
    skillsToExplore: ['thao tác tỉ mỉ chính xác', 'tuân thủ quy định an toàn hóa chất', 'quản lý hồ sơ dữ liệu'],
    educationPathways: ['Sau THCS học THPT, sau đó học cao đẳng hoặc đại học chuyên ngành kỹ thuật xét nghiệm, hóa phân tích hoặc công nghệ sinh học.'],
    thingsToConsider: ['quy định an toàn phòng thí nghiệm rất nghiêm ngặt', 'đòi hỏi sự tập trung cao độ để không lẫn lộn mẫu thử'],
    explorationActivities: [
      'quan sát tế bào biểu bì củ hành qua kính hiển vi trong giờ thực hành Sinh học',
      'tập đong đo thể tích chất lỏng chính xác bằng ống đong ở trường',
      'tìm hiểu ý nghĩa các biểu tượng cảnh báo an toàn trên nhãn hóa chất'
    ],
    reflectionQuestions: [
      'Em có thích môi trường làm việc ngăn nắp, sạch sẽ và tuân thủ từng bước chuẩn mực không?',
      'Em thấy mình có đủ kiên nhẫn để lặp lại một phép đo nhiều lần để đảm bảo chính xác không?'
    ],
    version: '1.0'
  },
  {
    id: 'career_data_analyst',
    name: 'Chuyên viên phân tích dữ liệu',
    explorationAreaId: 'science_research',
    relatedRIASEC: ['I', 'C'],
    summary: 'Chuyên viên phân tích dữ liệu thu thập, làm sạch và xử lý các tập hợp số liệu lớn để phát hiện các quy luật, xu hướng và rút ra thông tin hữu ích giúp đưa ra quyết định đúng đắn. Công việc kết hợp giữa tư duy toán học, thống kê và khả năng biểu diễn thông tin trực quan.',
    typicalActivities: [
      'thu thập số liệu từ các bảng khảo sát hoặc hệ thống máy tính',
      'kiểm tra và loại bỏ các dữ liệu trùng lặp hoặc sai sót',
      'tính toán các chỉ số thống kê như trung bình, tỷ lệ',
      'vẽ biểu đồ trực quan để thể hiện xu hướng thay đổi',
      'trình bày ý nghĩa của các con số cho đội nhóm'
    ],
    workEnvironments: [
      'văn phòng làm việc trên máy tính',
      'trung tâm phân tích thị trường',
      'các tổ chức nghiên cứu kinh tế - xã hội'
    ],
    toolsAndTechnology: ['phần mềm bảng tính Excel', 'công cụ tạo biểu đồ PowerBI', 'ngôn ngữ truy vấn dữ liệu SQL', 'máy tính cá nhân'],
    relatedSchoolSubjects: ['Toán học (Xác suất thống kê)', 'Tin học'],
    skillsToExplore: ['tư duy phân tích số liệu', 'tìm kiếm quy luật ẩn', 'trình bày thông tin trực quan'],
    educationPathways: ['Sau THCS học THPT, sau đó học đại học hoặc cao đẳng các ngành Toán ứng dụng, Thống kê, Hệ thống thông tin quản lý.'],
    thingsToConsider: ['công việc chủ yếu làm việc với các bảng số liệu lớn', 'cần tính cẩn trọng vì một con số sai có thể dẫn tới kết luận lệch'],
    explorationActivities: [
      'tổng hợp kết quả bình chọn món ăn yêu thích của các bạn trong lớp vào bảng tính',
      'vẽ biểu đồ cột theo dõi nhiệt độ thời tiết trong 7 ngày liên tiếp',
      'tìm xem điểm chung của 10 cuốn sách được mượn nhiều nhất ở thư viện'
    ],
    reflectionQuestions: [
      'Em có thích nhìn vào một bảng số liệu và tìm ra điều bất ngờ ẩn sau đó không?',
      'Em thích vẽ một biểu đồ đẹp mắt để người khác dễ hiểu thông tin không?'
    ],
    version: '1.0'
  },

  // =========================================================================
  // C. SÁNG TẠO – TRUYỀN THÔNG (creative_media) - 3 nghề
  // =========================================================================
  {
    id: 'career_graphic_designer',
    name: 'Thiết kế đồ họa',
    explorationAreaId: 'creative_media',
    relatedRIASEC: ['A', 'R'],
    summary: 'Nhà thiết kế đồ họa sử dụng màu sắc, hình ảnh, kiểu chữ và bố cục để truyền đạt thông điệp một cách ấn tượng và dễ nhớ. Các sản phẩm bao gồm bìa sách, áp phích tuyên truyền, logo, bao bì sản phẩm và hình ảnh trên mạng xã hội.',
    typicalActivities: [
      'lên ý tưởng phác thảo bố cục bằng bút chì',
      'lựa chọn bảng màu và phông chữ phù hợp với thông điệp',
      'sử dụng phần mềm đồ họa để vẽ và chỉnh sửa hình ảnh',
      'kết hợp văn bản và hình ảnh sao cho hài hòa, dễ đọc',
      'tiếp nhận góp ý và chỉnh sửa sản phẩm hoàn thiện'
    ],
    workEnvironments: [
      'xưởng thiết kế sáng tạo',
      'tòa soạn báo hoặc công ty truyền thông',
      'làm việc tự do qua máy tính tại nhà'
    ],
    toolsAndTechnology: ['máy tính có màn hình màu chuẩn', 'bảng vẽ điện tử kèm bút cảm ứng', 'phần mềm vẽ minh họa và chỉnh ảnh'],
    relatedSchoolSubjects: ['Mỹ thuật', 'Tin học', 'Ngữ văn'],
    skillsToExplore: ['cảm nhận thẩm mỹ về màu sắc', 'tư duy thị giác', 'kỹ năng tiếp nhận ý kiến đóng góp'],
    educationPathways: ['Sau THCS học THPT, sau đó theo học các trường đại học mỹ thuật ứng dụng, cao đẳng thiết kế đồ họa hoặc các viện đào tạo đồ họa.'],
    thingsToConsider: ['sản phẩm cần phục vụ mục đích truyền tải của người dùng, không chỉ sở thích cá nhân', 'cần rèn luyện khả năng quản lý thời hạn giao sản phẩm'],
    explorationActivities: [
      'thiết kế một tấm thiệp chúc mừng sinh nhật cho người bạn bằng phần mềm vẽ',
      'vẽ lại một bìa cuốn sách em yêu thích theo phong cách mới',
      'chụp 5 bức ảnh về góc trường học và sắp xếp thành một khung ảnh nghệ thuật'
    ],
    reflectionQuestions: [
      'Em có hay để ý đến màu sắc và cách sắp xếp chữ trên các biển quảng cáo không?',
      'Em cảm thấy thế nào khi ai đó nhận xét về bức tranh do em vẽ?'
    ],
    version: '1.0'
  },
  {
    id: 'career_content_creator',
    name: 'Sản xuất nội dung số',
    explorationAreaId: 'creative_media',
    relatedRIASEC: ['A', 'E', 'S'],
    summary: 'Người sản xuất nội dung số xây dựng kịch bản, quay video, thu âm và biên tập các nội dung giáo dục, giải trí hoặc chia sẻ đời sống trên các nền tảng số. Công việc đòi hỏi sự nhạy bén với những câu chuyện hấp dẫn và kỹ năng làm việc với thiết bị nghe nhìn.',
    typicalActivities: [
      'tìm kiếm đề tài và viết kịch bản chi tiết cho video',
      'chuẩn bị bối cảnh, ánh sáng và thiết bị ghi hình',
      'thực hiện quay video và thu âm giọng nói rõ ràng',
      'cắt ghép, chèn nhạc nền và phụ đề cho video',
      'tương tác và lắng nghe bình luận từ người xem'
    ],
    workEnvironments: [
      'phòng thu nội dung nhỏ (studio)',
      'quay ngoại cảnh đời thực',
      'phòng dựng video trên máy tính'
    ],
    toolsAndTechnology: ['máy quay phim hoặc điện thoại thông minh', 'micro thu âm cài áo', 'đèn chiếu sáng bối cảnh', 'phần mềm dựng video'],
    relatedSchoolSubjects: ['Ngữ văn', 'Tin học', 'Âm nhạc', 'Giáo dục công dân'],
    skillsToExplore: ['kể chuyện cuốn hút', 'kỹ năng nói trước ống kính', 'biên tập video cơ bản'],
    educationPathways: ['Sau THCS học THPT, sau đó học đại học hoặc cao đẳng ngành truyền thông đa phương tiện, báo chí, điện ảnh truyền hình.'],
    thingsToConsider: ['cần ý thức trách nhiệm đạo đức về tính chính xác và tích cực của nội dung', 'công việc đòi hỏi sự kiên trì ra nội dung đều đặn'],
    explorationActivities: [
      'viết kịch bản 60 giây giới thiệu một cuốn sách hay cho các bạn cùng lớp',
      'thử quay một video ngắn 30 giây hướng dẫn một mẹo học tập đơn giản',
      'tập cắt ghép video và ghép một bài nhạc nền phù hợp'
    ],
    reflectionQuestions: [
      'Em muốn dùng video để chia sẻ điều tốt đẹp gì tới mọi người xung quanh?',
      'Em cảm thấy tự tin hay rụt rè khi nói trước ống kính máy quay?'
    ],
    version: '1.0'
  },
  {
    id: 'career_content_writer',
    name: 'Truyền thông – nội dung',
    explorationAreaId: 'creative_media',
    relatedRIASEC: ['A', 'E', 'S'],
    summary: 'Chuyên viên truyền thông nội dung viết các bài viết, bản tin, thông điệp truyền thông hoặc câu chuyện thương hiệu để cung cấp thông tin hữu ích và gắn kết người đọc. Công việc đòi hỏi vốn từ phong phú, khả năng diễn đạt mạch lạc và hiểu tâm lý người tiếp nhận.',
    typicalActivities: [
      'tìm hiểu chủ đề và đối tượng độc giả trước khi viết',
      'viết bài giới thiệu sự kiện, dự án hoặc thông tin hoạt động',
      'biên tập câu từ sao cho ngắn gọn, dễ hiểu và truyền cảm',
      'lựa chọn hình ảnh minh họa phù hợp với bài viết',
      'theo dõi mức độ quan tâm của độc giả qua lượt đọc và chia sẻ'
    ],
    workEnvironments: [
      'phòng truyền thông của các tổ chức',
      'tòa soạn báo điện tử',
      'văn phòng làm việc sáng tạo'
    ],
    toolsAndTechnology: ['máy tính cá nhân', 'phần mềm soạn thảo văn bản', 'hệ thống quản trị nội dung website'],
    relatedSchoolSubjects: ['Ngữ văn', 'Lịch sử - Địa lý', 'Ngoại ngữ'],
    skillsToExplore: ['diễn đạt ngôn từ mạch lạc', 'lắng nghe và thấu hiểu tâm lý', 'tìm kiếm và xác minh thông tin'],
    educationPathways: ['Sau THCS học THPT, sau đó theo học các ngành Báo chí, Ngôn ngữ học, Quan hệ công chúng hoặc Truyền thông.'],
    thingsToConsider: ['cần thói quen đọc sách và trau dồi vốn từ ngữ mỗi ngày', 'chú ý kiểm tra chính tả và tính trung thực của thông tin'],
    explorationActivities: [
      'viết một bài phóng sự ngắn về một hoạt động ngoại khóa đáng nhớ của lớp',
      'thử tóm tắt một bài báo dài thành một thông điệp 3 câu ngắn gọn',
      'đặt 3 tiêu đề khác nhau cho cùng một câu chuyện học đường'
    ],
    reflectionQuestions: [
      'Em có thích cảm giác tìm được một từ ngữ thật đắt giá để diễn tả suy nghĩ của mình không?',
      'Em làm thế nào để bài viết của mình vừa chân thật vừa lôi cuốn người đọc?'
    ],
    version: '1.0'
  },

  // =========================================================================
  // D. GIÁO DỤC – HỖ TRỢ (education_social) - 4 nghề
  // =========================================================================
  {
    id: 'career_teacher',
    name: 'Giáo viên',
    explorationAreaId: 'education_social',
    relatedRIASEC: ['S', 'A', 'E'],
    missionPriority: true,
    missionIds: ['mission_teacher'],
    summary: 'Giáo viên tổ chức các hoạt động giúp người học tiếp cận kiến thức, rèn kỹ năng và phát triển khả năng tự học. Công việc không chỉ gồm giảng bài mà còn có chuẩn bị nội dung, thiết kế hoạt động, quan sát quá trình học, phản hồi và phối hợp với những người liên quan.',
    typicalActivities: [
      'chuẩn bị nội dung bài học và giáo án chu đáo',
      'thiết kế hoạt động trải nghiệm hoặc thảo luận nhóm',
      'giải thích kiến thức khó bằng các ví dụ gần gũi',
      'đặt câu hỏi gợi mở kích thích học sinh suy nghĩ',
      'quan sát quá trình làm bài và hướng dẫn khi học sinh lúng túng',
      'phản hồi nhận xét để học sinh tiến bộ',
      'phối hợp công việc cùng đồng nghiệp trong tổ chuyên môn',
      'tham gia các hoạt động giáo dục toàn diện của nhà trường'
    ],
    workEnvironments: [
      'trường học và lớp học',
      'phòng sinh hoạt chuyên môn',
      'môi trường học trực tuyến',
      'không gian hoạt động ngoại khóa ngoài trời'
    ],
    toolsAndTechnology: ['máy tính và máy chiếu', 'bảng viết và phấn/bút dạ', 'phần mềm trình chiếu bài giảng', 'nền tảng quản lý học tập'],
    relatedSchoolSubjects: ['Ngữ văn', 'Toán học', 'Giáo dục công dân', 'Khoa học tự nhiên'],
    skillsToExplore: ['giao tiếp và lắng nghe', 'sự kiên nhẫn', 'kỹ năng truyền đạt mạch lạc', 'khả năng tổ chức hoạt động'],
    educationPathways: ['Sau THCS học THPT, sau đó học các trường đại học hoặc cao đẳng sư phạm chuyên ngành, hoặc cử nhân chuyên ngành kèm chứng chỉ nghiệp vụ sư phạm.'],
    thingsToConsider: ['công việc đòi hỏi sự chuẩn bị kỹ lưỡng cả trước và sau giờ lên lớp', 'vai trò làm gương về nhân cách và lối sống trước học sinh'],
    explorationActivities: [
      'thử hướng dẫn một bạn trong lớp giải một bài tập mà bạn chưa hiểu',
      'thiết kế 3 slide trình chiếu tóm tắt một bài học ngắn',
      'quan sát một tiết học và ghi lại các bước giáo viên tổ chức lớp',
      'phỏng vấn một thầy cô giáo về những niềm vui và vất vả trong nghề',
      'xử lý một tình huống giả định khi các bạn trong nhóm tranh luận'
    ],
    reflectionQuestions: [
      'Em cảm thấy thế nào khi bạn mình hiểu ra bài học nhờ lời giải thích của em?',
      'Em nghĩ một người thầy cô giáo tuyệt vời cần có phẩm chất gì nổi bật?'
    ],
    version: '1.0'
  },
  {
    id: 'career_librarian',
    name: 'Nhân viên thư viện',
    explorationAreaId: 'education_social',
    relatedRIASEC: ['C', 'S', 'I'],
    summary: 'Nhân viên thư viện quản lý, phân loại sách báo, tài liệu số và hỗ trợ bạn đọc tra cứu thông tin nhanh chóng, chính xác. Ngoài ra, nhân viên thư viện còn tổ chức các hoạt động khuyến đọc, giới thiệu sách mới và xây dựng không gian tự học thân thiện.',
    typicalActivities: [
      'tiếp nhận và dán mã phân loại cho sách mới về',
      'sắp xếp sách lên giá theo đúng trật tự chuyên mục',
      'hướng dẫn học sinh tra cứu tài liệu trên máy tính',
      'quản lý thủ tục mượn và trả sách hàng ngày',
      'tổ chức các buổi giới thiệu sách hay trong trường'
    ],
    workEnvironments: [
      'thư viện trường học',
      'thư viện tỉnh, thành phố',
      'trung tâm học liệu và thông tin số'
    ],
    toolsAndTechnology: ['phần mềm quản lý thư viện', 'máy quét mã vạch', 'máy tính tra cứu', 'dụng cụ bọc bảo quản sách'],
    relatedSchoolSubjects: ['Ngữ văn', 'Lịch sử', 'Tin học'],
    skillsToExplore: ['tính ngăn nắp khoa học', 'yêu thích sách và tri thức', 'kỹ năng hỗ trợ và lắng nghe'],
    educationPathways: ['Sau THCS học THPT, sau đó học đại học hoặc cao đẳng ngành Thông tin - Thư viện, Văn hóa học.'],
    thingsToConsider: ['môi trường làm việc yên tĩnh nhưng cần sự tận tình với bạn đọc', 'công việc đòi hỏi sự tỉ mỉ khi theo dõi hàng nghìn đầu sách'],
    explorationActivities: [
      'tự sắp xếp lại tủ sách ở nhà theo thứ tự tác giả hoặc chủ đề',
      'giúp thủ thư trường sắp xếp lại các ngăn sách sau giờ ra chơi',
      'viết một bài giới thiệu ngắn về cuốn sách em thích nhất cho bảng tin trường'
    ],
    reflectionQuestions: [
      'Em có thích không gian yên tĩnh và mùi hương của những trang sách mới không?',
      'Em làm thế nào để giúp một bạn tìm được cuốn sách bạn ấy thực sự cần?'
    ],
    version: '1.0'
  },
  {
    id: 'career_youth_worker',
    name: 'Cán bộ hoạt động thanh thiếu niên',
    explorationAreaId: 'education_social',
    relatedRIASEC: ['S', 'E', 'A'],
    summary: 'Cán bộ hoạt động thanh thiếu niên phụ trách thiết kế và tổ chức các phong trào Đoàn - Đội, hoạt động kỹ năng sống, cắm trại và sinh hoạt tập thể cho học sinh. Công việc mang lại nguồn năng lượng tích cực, khích lệ sự gắn kết và phát triển kỹ năng xã hội cho thiếu niên.',
    typicalActivities: [
      'lên kế hoạch tổ chức các hội thi văn nghệ, thể thao trường',
      'điều phối các buổi sinh hoạt Sao, sinh hoạt Đội hàng tuần',
      'hướng dẫn học sinh rèn luyện kỹ năng làm việc nhóm và sinh tồn',
      'tổ chức các chuyến đi thực tế và hoạt động thiện nguyện',
      'lắng nghe tâm tư và động viên các bạn đội viên'
    ],
    workEnvironments: [
      'phòng công tác Đội trường học',
      'nhà văn hóa thiếu nhi',
      'không gian cắm trại và sinh hoạt dã ngoại'
    ],
    toolsAndTechnology: ['loa cầm tay', 'trống Đội', 'cờ hiệu và tài liệu trò chơi kỹ năng', 'thiết bị âm thanh lưu động'],
    relatedSchoolSubjects: ['Giáo dục công dân', 'Âm nhạc', 'Giáo dục thể chất'],
    skillsToExplore: ['khả năng hoạt náo', 'kỹ năng giao tiếp truyền cảm hứng', 'quản lý đám đông'],
    educationPathways: ['Sau THCS học THPT, sau đó theo học Học viện Thanh thiếu niên, các trường sư phạm hoặc văn hóa nghệ thuật.'],
    thingsToConsider: ['công việc đòi hỏi sự nhiệt huyết và di chuyển nhiều ngoài trời', 'cần kỹ năng xử lý các tình huống bất ngờ trong sự kiện đông người'],
    explorationActivities: [
      'xung phong điều phối một trò chơi khởi động trong buổi sinh hoạt lớp',
      'tham gia ban tổ chức một sự kiện thể thao hoặc văn nghệ của trường',
      'học cách thắt các nút dây sinh tồn cơ bản trong hoạt động cắm trại'
    ],
    reflectionQuestions: [
      'Em có thích cảm giác đứng trước đám đông và truyền năng lượng vui vẻ cho mọi người không?',
      'Em làm thế nào để một bạn rụt rè cảm thấy được hòa nhập vào trò chơi chung?'
    ],
    version: '1.0'
  },
  {
    id: 'career_social_worker',
    name: 'Nhân viên công tác xã hội',
    explorationAreaId: 'education_social',
    relatedRIASEC: ['S', 'E'],
    summary: 'Nhân viên công tác xã hội đồng hành, hỗ trợ các cá nhân, trẻ em hoặc gia đình gặp hoàn cảnh khó khăn để giúp họ tiếp cận các nguồn trợ giúp và vượt qua rào cản cuộc sống. Công việc mang đậm tính nhân văn, thấu cảm và kiên trì xây dựng cộng đồng gắn kết.',
    typicalActivities: [
      'thăm hỏi và đánh giá nhu cầu cần hỗ trợ của đối tượng',
      'kết nối gia đình với các dịch vụ y tế, giáo dục hoặc trợ cấp',
      'tư vấn tâm lý ban đầu và khích lệ tinh thần người cần trợ giúp',
      'bảo vệ quyền lợi chính đáng cho trẻ em và người yếu thế',
      'vận động cộng đồng tham gia các chương trình hỗ trợ tương thân tương ái'
    ],
    workEnvironments: [
      'trung tâm bảo trợ xã hội',
      'phòng công tác xã hội bệnh viện hoặc trường học',
      'các tổ chức phi chính phủ và cộng đồng dân cư'
    ],
    toolsAndTechnology: ['hồ sơ quản lý trường hợp', 'máy tính văn phòng', 'phương tiện di chuyển cộng đồng'],
    relatedSchoolSubjects: ['Giáo dục công dân', 'Ngữ văn', 'Lịch sử - Địa lý'],
    skillsToExplore: ['lắng nghe không phán xét', 'sự thấu cảm sâu sắc', 'kỹ năng kết nối mạng lưới trợ giúp'],
    educationPathways: ['Sau THCS học THPT, sau đó học đại học hoặc cao đẳng chuyên ngành Công tác xã hội, Xã hội học, Tâm lý học.'],
    thingsToConsider: ['công việc đòi hỏi sự vững vàng về tâm lý để không bị kiệt sức cảm xúc', 'cần tôn trọng tuyệt đối sự bảo mật của người được hỗ trợ'],
    explorationActivities: [
      'tham gia một buổi quyên góp sách vở cho học sinh vùng khó khăn',
      'lắng nghe một người bạn tâm sự về nỗi buồn và giữ bí mật cho bạn',
      'tìm hiểu các số điện thoại đường dây nóng bảo vệ trẻ em tại Việt Nam (như tổng đài 111)'
    ],
    reflectionQuestions: [
      'Điều gì thôi thúc em muốn chìa tay giúp đỡ một người đang gặp khó khăn?',
      'Em làm thế nào để vừa giúp đỡ người khác vừa giữ được sự bình an trong tâm trí?'
    ],
    version: '1.0'
  },

  // =========================================================================
  // E. SỨC KHỎE CỘNG ĐỒNG (health_community) - 3 nghề
  // =========================================================================
  {
    id: 'career_doctor',
    name: 'Bác sĩ',
    explorationAreaId: 'health_community',
    relatedRIASEC: ['I', 'S'],
    summary: 'Bác sĩ thăm khám, phân tích triệu chứng, chẩn đoán nguyên nhân bệnh lý và đưa ra phác đồ điều trị phù hợp nhằm bảo vệ tính mạng và nâng cao sức khỏe cho người bệnh. Công việc đòi hỏi kiến thức y khoa chuyên sâu, tinh thần trách nhiệm y đức và sự cẩn trọng tối đa.',
    typicalActivities: [
      'thăm hỏi tiền sử bệnh và khám lâm sàng cho bệnh nhân',
      'phân tích các kết quả xét nghiệm và hình ảnh y tế',
      'đưa ra chẩn đoán và giải thích kế hoạch điều trị cho người bệnh',
      'theo dõi sát sao tiến triển phục hồi của bệnh nhân',
      'trao đổi hội chẩn chuyên môn với các bác sĩ đồng nghiệp'
    ],
    workEnvironments: [
      'bệnh viện đa khoa và chuyên khoa',
      'phòng khám đa khoa',
      'trung tâm y tế dự phòng'
    ],
    toolsAndTechnology: ['ống nghe y tế', 'máy đo huyết áp', 'hồ sơ bệnh án điện tử', 'dụng cụ khám lâm sàng'],
    relatedSchoolSubjects: ['Khoa học tự nhiên (Sinh học, Hóa học)', 'Tiếng Anh'],
    skillsToExplore: ['tư duy phân tích nguyên nhân', 'tâm lý bình tĩnh trước tình huống khẩn', 'thấu cảm nỗi đau người khác'],
    educationPathways: ['Sau THCS học THPT, sau đó theo học chương trình bác sĩ y khoa 6 năm tại các trường đại học y dược, tiếp tục đào tạo nội trú hoặc chuyên khoa.'],
    thingsToConsider: ['thời gian đào tạo kéo dài và khối lượng kiến thức học tập rất lớn', 'áp lực trực đêm và trách nhiệm trực tiếp đến sức khỏe con người'],
    explorationActivities: [
      'tìm hiểu cách trái tim con người bơm máu đi khắp cơ thể qua video mô phỏng 3D',
      'học cách đo nhịp tim bằng cách bắt mạch ở cổ tay sau khi vận động',
      'tìm đọc tiểu sử của một danh y Việt Nam (như Tuệ Tĩnh, Hải Thượng Lãn Ông)'
    ],
    reflectionQuestions: [
      'Em có sẵn sàng dành nhiều năm học tập kiên trì để theo đuổi tri thức y học không?',
      'Khi nhìn thấy người khác đau ốm, cảm xúc đầu tiên xuất hiện trong em là gì?'
    ],
    version: '1.0'
  },
  {
    id: 'career_nurse',
    name: 'Điều dưỡng',
    explorationAreaId: 'health_community',
    relatedRIASEC: ['S', 'I', 'C'],
    summary: 'Điều dưỡng viên thực hiện chăm sóc trực tiếp, theo dõi dấu hiệu sinh tồn, hỗ trợ người bệnh dùng thuốc đúng chỉ định và an ủi tinh thần bệnh nhân trong suốt quá trình nằm viện. Công việc là cầu nối quan trọng giữa bác sĩ và người bệnh.',
    typicalActivities: [
      'đo huyết áp, nhiệt độ, nhịp thở của người bệnh hàng ngày',
      'hướng dẫn người bệnh uống thuốc và thực hiện y lệnh an toàn',
      'thay băng, rửa vết thương và chăm sóc vệ sinh y tế',
      'quan sát và báo cáo ngay dấu hiệu bất thường cho bác sĩ',
      'động viên, an ủi người bệnh và người nhà an tâm điều trị'
    ],
    workEnvironments: [
      'các khoa điều trị nội trú bệnh viện',
      'phòng cấp cứu',
      'trung tâm chăm sóc người cao tuổi'
    ],
    toolsAndTechnology: ['nhiệt kế điện tử', 'máy đo nồng độ oxy SpO2', 'bơm tiêm vô khuẩn', 'xe tiêm và hồ sơ theo dõi dấu hiệu sinh tồn'],
    relatedSchoolSubjects: ['Khoa học tự nhiên (Sinh học)', 'Giáo dục công dân'],
    skillsToExplore: ['thao tác nhẹ nhàng khéo léo', 'sự kiên nhẫn và ân cần', 'tính kỷ luật tuân thủ quy trình'],
    educationPathways: ['Sau THCS học THPT, sau đó học đại học hoặc cao đẳng điều dưỡng tại các trường y tế.'],
    thingsToConsider: ['công việc phải trực ca kíp ngày đêm liên tục', 'cần sự ân cần ngay cả khi người bệnh cáu gắt do đau đớn'],
    explorationActivities: [
      'học cách đo nhiệt độ cơ thể bằng nhiệt kế điện tử đúng cách tại nhà',
      'tập dán băng gạc cá nhân gọn gàng, sạch sẽ trên mu bàn tay',
      'tìm hiểu về ý nghĩa ngày Thầy thuốc Việt Nam và biểu tượng chiếc áo blouse trắng'
    ],
    reflectionQuestions: [
      'Em có thích cảm giác chăm sóc cho người thân khi họ bị cảm sốt không?',
      'Em làm thế nào để giữ được nụ cười và sự bình tĩnh khi người khác lo lắng?'
    ],
    version: '1.0'
  },
  {
    id: 'career_community_health_worker',
    name: 'Nhân viên y tế cơ sở',
    explorationAreaId: 'health_community',
    relatedRIASEC: ['S', 'I', 'C'],
    missionPriority: true,
    missionIds: ['mission_community_health_worker'],
    summary: 'Nhân viên y tế cơ sở tham gia các hoạt động chăm sóc sức khỏe ban đầu, hướng dẫn người dân thực hiện những biện pháp chăm sóc sức khỏe phù hợp và phối hợp trong các hoạt động y tế cộng đồng.',
    typicalActivities: [
      'tiếp nhận và thăm hỏi sức khỏe ban đầu của người dân/học sinh',
      'thực hiện các kỹ thuật sơ cứu cơ bản an toàn',
      'hướng dẫn vệ sinh cá nhân, phòng chống bệnh truyền nhiễm',
      'quản lý sổ theo dõi sức khỏe và thuốc thiết yếu tại trạm',
      'tuyên truyền ăn uống sạch sẽ, an toàn vệ sinh thực phẩm'
    ],
    workEnvironments: [
      'trạm y tế xã, phường',
      'phòng y tế trường học',
      'hoạt động chăm sóc sức khỏe lưu động tại thôn bản'
    ],
    toolsAndTechnology: ['tủ thuốc sơ cấp cứu', 'nhiệt kế', 'băng nẹp cố định chấn thương', 'áp phích tuyên truyền phòng dịch'],
    relatedSchoolSubjects: ['Khoa học tự nhiên (Sinh học)', 'Giáo dục thể chất'],
    skillsToExplore: ['kỹ năng sơ cứu cơ bản', 'giao tiếp gần gũi với người dân', 'tính cẩn trọng'],
    educationPathways: ['Sau THCS học THPT, sau đó học cao đẳng y tế hoặc trung cấp y tế, đại học y tế công cộng.'],
    thingsToConsider: ['là tuyến y tế gần dân nhất, trực tiếp ứng phó ban đầu khi có dịch bệnh', 'đòi hỏi sự tận tụy gắn bó với địa phương'],
    explorationActivities: [
      'học thứ tự xử lý một tình huống sơ cứu cơ bản (rửa sạch, sát khuẩn, băng bó)',
      'nhận diện hành động an toàn khi gặp người bị ngất hoặc bong gân',
      'thiết kế thông điệp chăm sóc sức khỏe (như 6 bước rửa tay đúng cách)',
      'tìm hiểu hoạt động của trạm y tế địa phương em',
      'xử lý tình huống giao tiếp với người cần hỗ trợ'
    ],
    reflectionQuestions: [
      'Khi nhìn thấy bạn bị ngã trầy da trong giờ ra chơi, em sẽ phản ứng thế nào?',
      'Em nghĩ trạm y tế cơ sở có vai trò gì quan trọng đối với cuộc sống của bà con?'
    ],
    version: '1.0'
  },

  // =========================================================================
  // F. KINH DOANH – TỔ CHỨC (business_management) - 3 nghề
  // =========================================================================
  {
    id: 'career_salesperson',
    name: 'Nhân viên kinh doanh',
    explorationAreaId: 'business_management',
    relatedRIASEC: ['E', 'S'],
    summary: 'Nhân viên kinh doanh tìm hiểu nhu cầu của khách hàng, giới thiệu các sản phẩm hoặc dịch vụ phù hợp và hỗ trợ hoàn tất các thỏa thuận mua bán. Công việc đòi hỏi sự năng động, khả năng lắng nghe và thuyết phục khéo léo.',
    typicalActivities: [
      'tìm kiếm và liên hệ với các khách hàng tiềm năng',
      'lắng nghe để nắm rõ nhu cầu và mong muốn của khách',
      'giới thiệu tính năng và lợi ích nổi bật của sản phẩm',
      'giải đáp thắc mắc và thỏa thuận về giá cả, điều kiện giao hàng',
      'chăm sóc khách hàng sau khi bán để duy trì mối quan hệ tốt đẹp'
    ],
    workEnvironments: [
      'văn phòng công ty thương mại',
      'gặp gỡ khách hàng tại các cơ sở kinh doanh',
      'làm việc qua điện thoại và họp trực tuyến'
    ],
    toolsAndTechnology: ['điện thoại di động', 'phần mềm quản lý khách hàng CRM', 'tài liệu giới thiệu sản phẩm'],
    relatedSchoolSubjects: ['Toán học', 'Ngữ văn', 'Giáo dục công dân'],
    skillsToExplore: ['kỹ năng thuyết phục', 'lắng nghe tích cực', 'sự kiên trì không nản lòng'],
    educationPathways: ['Sau THCS học THPT, sau đó học đại học hoặc cao đẳng ngành Quản trị kinh doanh, Thương mại, Kinh tế.'],
    thingsToConsider: ['kết quả công việc thường gắn liền với chỉ tiêu doanh số', 'cần sẵn sàng đối diện với những lời từ chối từ khách hàng'],
    explorationActivities: [
      'thử thuyết phục người thân trong nhà cùng tham gia một hoạt động thể dục cuối tuần',
      'giới thiệu một món đồ dùng học tập tốt cho bạn bè và nêu rõ lý do nên dùng',
      'tìm hiểu các bước mua bán tại một hội chợ từ thiện ở trường'
    ],
    reflectionQuestions: [
      'Em làm thế nào để người khác tin tưởng vào lời giới thiệu của mình?',
      'Khi bị từ chối, em thường cảm thấy thất vọng hay tò mò muốn tìm cách tiếp cận khác?'
    ],
    version: '1.0'
  },
  {
    id: 'career_marketer',
    name: 'Nhân viên marketing',
    explorationAreaId: 'business_management',
    relatedRIASEC: ['E', 'A', 'S'],
    summary: 'Nhân viên marketing nghiên cứu xu hướng thị trường, tìm hiểu thói quen của người tiêu dùng và xây dựng các chiến dịch quảng bá hấp dẫn để giúp sản phẩm được nhiều người biết đến và đón nhận.',
    typicalActivities: [
      'khảo sát ý kiến người tiêu dùng về sản phẩm',
      'lên ý tưởng cho các chương trình khuyến mãi và sự kiện ra mắt',
      'phối hợp sản xuất hình ảnh, bài viết và video quảng bá',
      'theo dõi phản hồi của khách hàng trên các kênh truyền thông',
      'đánh giá hiệu quả của chiến dịch tiếp thị'
    ],
    workEnvironments: [
      'phòng marketing của các công ty',
      'công ty dịch vụ quảng cáo chuyên nghiệp (agency)',
      'không gian làm việc sáng tạo mở'
    ],
    toolsAndTechnology: ['máy tính cá nhân', 'công cụ phân tích mạng xã hội', 'phần mềm khảo sát trực tuyến'],
    relatedSchoolSubjects: ['Ngữ văn', 'Toán học', 'Tin học'],
    skillsToExplore: ['tư duy sáng tạo', 'nhạy bén với xu hướng', 'phân tích dữ liệu người dùng'],
    educationPathways: ['Sau THCS học THPT, sau đó học đại học hoặc cao đẳng ngành Marketing, Quản trị thương hiệu, Truyền thông.'],
    thingsToConsider: ['xu hướng thị trường thay đổi rất nhanh chóng', 'sáng tạo cần đi đôi với việc mang lại kết quả thực tế cho doanh nghiệp'],
    explorationActivities: [
      'chọn một sản phẩm quen thuộc và nghĩ ra một câu slogan ấn tượng cho nó',
      'quan sát 3 quảng cáo trên TV và phân tích xem quảng cáo đó nhắm tới đối tượng nào',
      'thực hiện một cuộc khảo sát nhỏ 5 câu hỏi về sở thích đọc truyện của các bạn trong lớp'
    ],
    reflectionQuestions: [
      'Em có hay tò mò vì sao một sản phẩm lại trở nên sốt dẻo và được nhiều bạn trẻ săn đón không?',
      'Em thích phần sáng tạo ý tưởng hay phần đo lường con số hiệu quả hơn?'
    ],
    version: '1.0'
  },
  {
    id: 'career_store_manager',
    name: 'Quản lý cửa hàng',
    explorationAreaId: 'business_management',
    relatedRIASEC: ['E', 'C', 'S'],
    summary: 'Quản lý cửa hàng điều phối mọi hoạt động hàng ngày của một điểm bán lẻ, từ việc trưng bày hàng hóa, quản lý nhân viên, theo dõi thu chi đến việc giải quyết các khiếu nại của khách hàng nhằm đảm bảo cửa hàng hoạt động hiệu quả và thân thiện.',
    typicalActivities: [
      'kiểm tra hàng hóa nhập kho và sắp xếp lên kệ bắt mắt',
      'phân công ca làm việc và hướng dẫn nhân viên bán hàng',
      'theo dõi doanh thu bán hàng và sổ sách thu chi mỗi ngày',
      'lắng nghe và xử lý khéo léo các thắc mắc của khách hàng',
      'đảm bảo cửa hàng luôn sạch sẽ, an toàn và đúng quy định'
    ],
    workEnvironments: [
      'chuỗi cửa hàng tiện lợi hoặc siêu thị',
      'cửa hàng thời trang, sách hoặc đồ gia dụng',
      'quán cà phê hoặc chuỗi nhà hàng ăn uống'
    ],
    toolsAndTechnology: ['máy tính tiền POS', 'máy quét mã vạch', 'phần mềm quản lý tồn kho', 'camera an ninh'],
    relatedSchoolSubjects: ['Toán học', 'Giáo dục công dân', 'Tin học'],
    skillsToExplore: ['kỹ năng điều phối công việc', 'tính ngăn nắp', 'xử lý tình huống giao tiếp'],
    educationPathways: ['Sau THCS học THPT, sau đó học cao đẳng hoặc đại học ngành Quản trị bán lẻ, Quản trị kinh doanh, Kinh tế.'],
    thingsToConsider: ['công việc cần có mặt tại cửa hàng kể cả dịp lễ tết hoặc cuối tuần', 'chịu trách nhiệm trực tiếp về số lượng hàng hóa và doanh thu'],
    explorationActivities: [
      'quan sát cách bố trí các quầy hàng khi đi siêu thị cùng gia đình',
      'thử quản lý quầy bán đồ ăn nhẹ hoặc nước uống trong hội chợ trường',
      'tập ghi chép sổ thu chi tiền tiêu vặt cá nhân trong 2 tuần'
    ],
    reflectionQuestions: [
      'Em có thích cảm giác bao quát và sắp xếp một không gian cửa hàng thật ngăn nắp không?',
      'Em sẽ xử lý thế nào khi một khách hàng bước vào với vẻ mặt không hài lòng?'
    ],
    version: '1.0'
  },

  // =========================================================================
  // G. NÔNG NGHIỆP – MÔI TRƯỜNG (agriculture_environment) - 3 nghề
  // =========================================================================
  {
    id: 'career_crop_technician',
    name: 'Kỹ thuật viên trồng trọt',
    explorationAreaId: 'agriculture_environment',
    relatedRIASEC: ['R', 'I'],
    missionPriority: true,
    missionIds: ['mission_crop_technician'],
    summary: 'Kỹ thuật viên trồng trọt tham gia theo dõi cây trồng, điều kiện môi trường, quá trình sinh trưởng và hỗ trợ lựa chọn các biện pháp chăm sóc phù hợp nhằm nâng cao năng suất và chất lượng nông sản an toàn.',
    typicalActivities: [
      'quan sát biểu hiện sinh trưởng của thân, lá, hoa và rễ cây',
      'kiểm tra độ ẩm đất, nhiệt độ và hệ thống tưới tiêu',
      'xây dựng lịch bón phân và chăm sóc theo từng giai đoạn',
      'nhận diện sớm các dấu hiệu sâu bệnh qua tài liệu hướng dẫn',
      'hướng dẫn người làm vườn áp dụng phương pháp canh tác sạch hữu cơ'
    ],
    workEnvironments: [
      'nhà màng nông nghiệp công nghệ cao',
      'vườn ươm giống cây trồng',
      'nông trường canh tác sinh thái ngoài trời'
    ],
    toolsAndTechnology: ['máy đo pH và độ ẩm đất', 'hệ thống tưới nhỏ giọt tự động', 'kính lúp quang học', 'kéo tỉa cành chuyên dụng'],
    relatedSchoolSubjects: ['Khoa học tự nhiên (Sinh học)', 'Công nghệ', 'Địa lý'],
    skillsToExplore: ['kỹ năng quan sát tỉ mỉ thiên nhiên', 'tính kiên nhẫn', 'áp dụng khoa học kỹ thuật vào thực tiễn'],
    educationPathways: ['Sau THCS học THPT, sau đó học cao đẳng hoặc đại học các ngành Nông nghiệp công nghệ cao, Khoa học cây trồng, Bảo vệ thực vật.'],
    thingsToConsider: ['công việc gắn bó mật thiết với điều kiện thời tiết và chu kỳ tự nhiên', 'đang chuyển đổi mạnh sang công nghệ số và cảm biến thông minh'],
    explorationActivities: [
      'quan sát biểu hiện cây trồng trong chậu ở ban công hoặc sân trường',
      'phân loại dữ liệu cây theo bảng theo dõi sinh trưởng hàng tuần',
      'xây dựng lịch chăm sóc và tưới nước cho một loại cây rau gia vị',
      'tìm hiểu sâu bệnh phổ biến trên cây cà chua từ sách hướng dẫn',
      'thử lập phương án chăm sóc cho một mô hình cây trồng nhỏ'
    ],
    reflectionQuestions: [
      'Em có thấy hào hứng khi tự tay ươm một hạt mầm và nhìn nó lớn lên từng ngày không?',
      'Em nghĩ nông nghiệp công nghệ cao sẽ giúp ích gì cho môi trường sống của chúng ta?'
    ],
    version: '1.0'
  },
  {
    id: 'career_livestock_technician',
    name: 'Kỹ thuật viên chăn nuôi',
    explorationAreaId: 'agriculture_environment',
    relatedRIASEC: ['R', 'I'],
    summary: 'Kỹ thuật viên chăn nuôi theo dõi sức khỏe, dinh dưỡng, điều kiện chuồng trại và quy trình phòng dịch cho vật nuôi tại các trang trại hiện đại. Công việc đảm bảo đàn vật nuôi khỏe mạnh và cung cấp nguồn thực phẩm an toàn.',
    typicalActivities: [
      'kiểm tra khẩu phần dinh dưỡng và nước uống cho vật nuôi',
      'theo dõi biểu hiện hành vi và sức khỏe của đàn vật nuôi',
      'vận hành hệ thống thông gió và làm mát chuồng trại tự động',
      'thực hiện tiêm vắc-xin phòng bệnh theo lịch quy định',
      'ghi chép nhật ký chăn nuôi và quản lý số lượng đàn'
    ],
    workEnvironments: [
      'trang trại chăn nuôi khép kín hiện đại',
      'cơ sở nhân giống vật nuôi',
      'trung tâm nghiên cứu thức ăn gia súc'
    ],
    toolsAndTechnology: ['cân điện tử đo trọng lượng', 'hệ thống cho ăn tự động', 'nhiệt ẩm kế chuồng trại', 'dụng cụ thú y cơ bản'],
    relatedSchoolSubjects: ['Khoa học tự nhiên (Sinh học)', 'Công nghệ'],
    skillsToExplore: ['tình yêu thương động vật', 'quan sát hành vi tinh tế', 'kỷ luật phòng dịch an toàn sinh học'],
    educationPathways: ['Sau THCS học THPT, sau đó học cao đẳng hoặc đại học ngành Chăn nuôi, Thú y, Công nghệ sinh học.'],
    thingsToConsider: ['yêu cầu tuân thủ nghiêm ngặt khử trùng để tránh lây nhiễm dịch bệnh', 'cần chăm sóc vật nuôi kể cả ngày nghỉ cuối tuần'],
    explorationActivities: [
      'tìm hiểu nhu cầu dinh dưỡng hàng ngày của một chú thú cưng (chó, mèo)',
      'tìm hiểu quy trình tiêm vắc-xin cho gà con tại trang trại gia đình',
      'quan sát cách một trang trại thông gió để giữ nhiệt độ ổn định cho vật nuôi'
    ],
    reflectionQuestions: [
      'Em cảm nhận ra sao khi chăm sóc cho một con vật đang yếu ớt trở nên khỏe mạnh?',
      'Em có kiên nhẫn ghi chép lại lượng thức ăn và sự tăng trưởng của vật nuôi không?'
    ],
    version: '1.0'
  },
  {
    id: 'career_environmental_officer',
    name: 'Nhân viên bảo vệ môi trường',
    explorationAreaId: 'agriculture_environment',
    relatedRIASEC: ['I', 'R', 'S'],
    summary: 'Nhân viên bảo vệ môi trường thực hiện quan trắc chất lượng không khí, nước, đất, điều tra các nguồn gây ô nhiễm và tuyên truyền các giải pháp phân loại rác thải, bảo vệ tài nguyên sinh thái tại địa phương.',
    typicalActivities: [
      'lấy mẫu nước sông, hồ hoặc không khí tại các điểm quy định',
      'đo các chỉ số ô nhiễm bằng thiết bị quan trắc môi trường',
      'kiểm tra việc xử lý rác thải tại các khu dân cư và nhà máy',
      'tổ chức các buổi truyền thông về lối sống xanh, giảm rác nhựa',
      'lập báo cáo hiện trạng môi trường định kỳ cho cơ quan chức năng'
    ],
    workEnvironments: [
      'thực địa ngoài trời dọc các sông hồ, rừng cây',
      'phòng phân tích mẫu môi trường',
      'cơ quan quản lý tài nguyên và môi trường'
    ],
    toolsAndTechnology: ['thiết bị đo độ đục và oxy hòa tan trong nước', 'máy đo bụi mịn không khí', 'bộ dụng cụ lấy mẫu thực địa', 'bản đồ vệ tinh GIS'],
    relatedSchoolSubjects: ['Khoa học tự nhiên (Hóa học, Sinh học)', 'Địa lý', 'Giáo dục công dân'],
    skillsToExplore: ['quan sát thực địa', 'ý thức trách nhiệm với thiên nhiên', 'kỹ năng tuyên truyền vận động cộng đồng'],
    educationPathways: ['Sau THCS học THPT, sau đó học đại học hoặc cao đẳng ngành Khoa học môi trường, Quản lý tài nguyên, Kỹ thuật môi trường.'],
    thingsToConsider: ['công việc thường xuyên di chuyển kiểm tra tại các điểm ô nhiễm ngoài trời', 'cần lòng dũng cảm bảo vệ lẽ phải khi phát hiện hành vi xả thải trái phép'],
    explorationActivities: [
      'tham gia một buổi dọn dẹp rác thải tại bờ sông hoặc công viên địa phương',
      'thử nghiệm làm phân bón hữu cơ từ rác thải vỏ rau củ quả tại nhà',
      'đo lượng mưa trong một tuần bằng chai nhựa tự chế'
    ],
    reflectionQuestions: [
      'Em cảm thấy thế nào khi thấy một dòng sông quê hương bị ô nhiễm rác thải?',
      'Em có sẵn sàng trở thành người đi đầu nhắc nhở các bạn phân loại rác đúng cách không?'
    ],
    version: '1.0'
  },

  // =========================================================================
  // H. DU LỊCH – DỊCH VỤ (tourism_service) - 3 nghề
  // =========================================================================
  {
    id: 'career_tour_guide',
    name: 'Hướng dẫn viên du lịch',
    explorationAreaId: 'tourism_service',
    relatedRIASEC: ['S', 'E', 'A'],
    missionPriority: true,
    missionIds: ['mission_tour_guide'],
    summary: 'Hướng dẫn viên du lịch giới thiệu điểm đến, văn hóa và thông tin cần thiết cho du khách, đồng thời hỗ trợ tổ chức hành trình và xử lý các tình huống phát sinh trong quá trình tham quan nhằm đem lại chuyến đi an toàn và giàu ý nghĩa.',
    typicalActivities: [
      'chào đón và cung cấp thông tin lịch trình chi tiết cho du khách',
      'thuyết minh về lịch sử, phong cảnh và nét đẹp văn hóa địa phương',
      'chọn lọc thông tin thú vị phù hợp với từng lứa tuổi khách tham quan',
      'điều phối việc ăn uống, di chuyển và thời gian nghỉ ngơi',
      'xử lý khéo léo các tình huống phát sinh như khách lạc đoàn hoặc say xe',
      'đảm bảo an toàn tuyệt đối cho du khách trong suốt chuyến đi'
    ],
    workEnvironments: [
      'các điểm di tích lịch sử, danh lam thắng cảnh',
      'trên các phương tiện xe du lịch, tàu thủy',
      'làng nghề truyền thống và bảo tàng văn hóa'
    ],
    toolsAndTechnology: ['micro cài áo có loa trợ giảng', 'cờ hiệu nhận diện đoàn khách', 'bộ đồ sơ cứu du lịch', 'điện thoại thông minh'],
    relatedSchoolSubjects: ['Lịch sử - Địa lý', 'Ngoại ngữ', 'Ngữ văn'],
    skillsToExplore: ['thuyết trình truyền cảm', 'kỹ năng giao tiếp niềm nở', 'xử lý tình huống linh hoạt', 'sức khỏe dẻo dai'],
    educationPathways: ['Sau THCS học THPT, sau đó theo học cao đẳng hoặc đại học chuyên ngành Hướng dẫn du lịch, Việt Nam học, Du lịch lữ hành hoặc Ngoại ngữ.'],
    thingsToConsider: ['thời gian làm việc di chuyển liên tục xa nhà trong các kỳ nghỉ', 'cần vốn hiểu biết văn hóa phong phú và khả năng ngoại ngữ tốt'],
    explorationActivities: [
      'tập giới thiệu một di tích lịch sử hoặc một món ăn ngon ở quê hương em cho một người bạn từ xa đến',
      'xây dựng một lịch trình tham quan 1 ngày thú vị tại địa phương em',
      'chọn thông tin phù hợp để kể câu chuyện ngắn về một danh lam thắng cảnh',
      'xử lý một tình huống giao tiếp khi du khách cảm thấy mệt mỏi',
      'thiết kế phần giới thiệu nét đẹp văn hóa truyền thống của địa phương'
    ],
    reflectionQuestions: [
      'Em có thích kể những câu chuyện tự hào về quê hương đất nước cho người khác nghe không?',
      'Em làm thế nào để cả đoàn khách đều cảm thấy vui vẻ và an tâm trong suốt chuyến đi?'
    ],
    version: '1.0'
  },
  {
    id: 'career_customer_service',
    name: 'Nhân viên dịch vụ khách hàng',
    explorationAreaId: 'tourism_service',
    relatedRIASEC: ['S', 'E', 'C'],
    summary: 'Nhân viên dịch vụ khách hàng tiếp nhận thắc mắc, giải đáp thông tin và hỗ trợ xử lý các yêu cầu của khách qua quầy trực tiếp, điện thoại hoặc tin nhắn trực tuyến với thái độ tận tâm, nhã nhặn và kiên nhẫn.',
    typicalActivities: [
      'chào đón và lắng nghe câu hỏi từ khách hàng',
      'tra cứu thông tin quy định trên hệ thống để trả lời chính xác',
      'hướng dẫn khách điền các biểu mẫu và hoàn tất thủ tục',
      'xoa dịu và giải quyết khiếu nại của khách hàng với thái độ lịch sự',
      'ghi nhận ý kiến đóng góp để cải thiện chất lượng dịch vụ'
    ],
    workEnvironments: [
      'quầy lễ tân khách sạn hoặc tòa nhà',
      'trung tâm chăm sóc khách hàng',
      'văn phòng làm việc với tai nghe và máy tính'
    ],
    toolsAndTechnology: ['tai nghe đàm thoại (headset)', 'phần mềm tổng đài và quản lý yêu cầu', 'máy tính văn phòng'],
    relatedSchoolSubjects: ['Ngữ văn', 'Ngoại ngữ', 'Giáo dục công dân'],
    skillsToExplore: ['kỹ năng lắng nghe kiên nhẫn', 'giọng nói rõ ràng nhã nhặn', 'kiểm soát cảm xúc bản thân'],
    educationPathways: ['Sau THCS học THPT, sau đó học cao đẳng hoặc đại học ngành Quản trị dịch vụ, Khách sạn, Quan hệ công chúng.'],
    thingsToConsider: ['công việc thường xuyên phải đối diện với sự thất vọng của khách hàng', 'đòi hỏi giữ được sự lịch thiệp trong mọi hoàn cảnh'],
    explorationActivities: [
      'đóng vai xử lý một tình huống khi một bạn đến mượn đồ dùng nhưng bị hỏng',
      'luyện tập nói lời chào và lời cảm ơn với giọng điệu ấm áp qua gương',
      'quan sát cách nhân viên lễ tân tiếp đón khách tại một khách sạn hoặc bệnh viện'
    ],
    reflectionQuestions: [
      'Em có giữ được sự bình tĩnh khi người đối diện đang có chuyện bực bội không?',
      'Cảm giác làm cho một người từ lo lắng chuyển sang mỉm cười hài lòng mang lại cho em điều gì?'
    ],
    version: '1.0'
  },
  {
    id: 'career_event_planner',
    name: 'Nhân viên tổ chức sự kiện',
    explorationAreaId: 'tourism_service',
    relatedRIASEC: ['E', 'A', 'S'],
    summary: 'Nhân viên tổ chức sự kiện lên ý tưởng kịch bản, chuẩn bị sân khấu, âm thanh, ánh sáng và điều phối toàn bộ các khâu để một chương trình như lễ khai giảng, hội nghị, triển lãm hoặc tiệc mừng diễn ra suôn sẻ và đáng nhớ.',
    typicalActivities: [
      'lên ý tưởng chủ đề và kịch bản chi tiết cho sự kiện',
      'khảo sát địa điểm tổ chức và lên sơ đồ bố trí không gian',
      'liên hệ các nhà cung cấp âm thanh, ánh sáng, hoa và quà tặng',
      'tổng duyệt chương trình và phân công vị trí cho từng người',
      'xử lý linh hoạt các tình huống bất ngờ phát sinh trong giờ diễn'
    ],
    workEnvironments: [
      'trung tâm hội nghị và nhà hát',
      'sân khấu sự kiện ngoài trời',
      'văn phòng công ty truyền thông sự kiện'
    ],
    toolsAndTechnology: ['bộ đàm liên lạc nội bộ', 'kịch bản chạy chương trình (cue sheet)', 'máy tính cá nhân'],
    relatedSchoolSubjects: ['Ngữ văn', 'Âm nhạc', 'Giáo dục công dân'],
    skillsToExplore: ['khả năng tổ chức điều phối', 'tư duy sáng tạo kịch bản', 'chịu được áp lực thời gian'],
    educationPathways: ['Sau THCS học THPT, sau đó học đại học hoặc cao đẳng ngành Quản trị sự kiện, Đạo diễn sân khấu, Truyền thông đa phương tiện.'],
    thingsToConsider: ['áp lực chạy đua với thời gian trước giờ sự kiện bắt đầu', 'cần làm việc nhiều vào các buổi tối hoặc cuối tuần'],
    explorationActivities: [
      'lên kế hoạch chi tiết cho một buổi sinh nhật bất ngờ của người bạn thân',
      'tham gia hỗ trợ kê bàn ghế và chuẩn bị âm thanh cho buổi lễ mít-tinh trường',
      'thiết kế một kịch bản 5 tiết mục văn nghệ chào mừng ngày 20/11 của lớp'
    ],
    reflectionQuestions: [
      'Em có thích cảm giác nhìn một sân khấu sáng đèn và mọi người vỗ tay sau một chương trình không?',
      'Khi một tiết mục bị trục trặc âm thanh, phản xạ đầu tiên của em sẽ là gì?'
    ],
    version: '1.0'
  },

  // =========================================================================
  // I. TỔ CHỨC – NGHIỆP VỤ (administration_operations) - 3 nghề
  // =========================================================================
  {
    id: 'career_administrative_officer',
    name: 'Nhân viên hành chính',
    explorationAreaId: 'administration_operations',
    relatedRIASEC: ['C', 'E'],
    summary: 'Nhân viên hành chính soạn thảo văn bản, quản lý công văn đi đến, lưu trữ hồ sơ con dấu và chuẩn bị phòng họp, vật tư văn phòng nhằm hỗ trợ cơ quan, doanh nghiệp vận hành nền nếp và đúng quy định pháp luật.',
    typicalActivities: [
      'tiếp nhận, phân loại và lưu trữ công văn giấy tờ đi - đến',
      'soạn thảo các thông báo, quyết định theo đúng thể thức văn bản',
      'chuẩn bị phòng họp, nước uống và tài liệu cho các cuộc họp',
      'mua sắm và cấp phát văn phòng phẩm cho các phòng ban',
      'theo dõi lịch làm việc chung của cơ quan'
    ],
    workEnvironments: [
      'văn phòng hành chính trường học',
      'cơ quan nhà nước các cấp',
      'khối văn phòng của các công ty doanh nghiệp'
    ],
    toolsAndTechnology: ['máy tính văn phòng', 'máy in, máy scan và máy photocopy', 'phần mềm quản lý văn bản số'],
    relatedSchoolSubjects: ['Ngữ văn', 'Tin học', 'Lịch sử'],
    skillsToExplore: ['soạn thảo văn bản chuẩn thể thức', 'tính cẩn thận ngăn nắp', 'bảo mật thông tin'],
    educationPathways: ['Sau THCS học THPT, sau đó học đại học hoặc cao đẳng ngành Quản trị văn phòng, Luật, Hành chính học.'],
    thingsToConsider: ['công việc đòi hỏi sự chuẩn chỉ trong từng câu chữ và dấu câu', 'nhiều công việc sự vụ diễn ra đều đặn đòi hỏi tính kiên trì'],
    explorationActivities: [
      'tập soạn một lá đơn xin phép nghỉ học đúng chuẩn thể thức văn bản hành chính',
      'sắp xếp lại các tập tài liệu học tập vào từng tệp hồ sơ có dán nhãn ghi nhớ',
      'giúp thầy cô văn phòng trường photo tài liệu học tập trong giờ ra chơi'
    ],
    reflectionQuestions: [
      'Em có thích cảm giác nhìn một tập hồ sơ được sắp xếp gọn gàng theo thứ tự ngày tháng không?',
      'Em có tính cẩn thận kiểm tra lại lỗi chính tả trước khi nộp bài không?'
    ],
    version: '1.0'
  },
  {
    id: 'career_accountant',
    name: 'Nhân viên kế toán',
    explorationAreaId: 'administration_operations',
    relatedRIASEC: ['C', 'I'],
    summary: 'Nhân viên kế toán ghi chép, kiểm tra tính hợp lệ của các hóa đơn chứng từ, tính toán chi phí, lương thưởng và lập báo cáo tài chính để quản lý dòng tiền của đơn vị một cách minh bạch, chính xác và đúng pháp luật.',
    typicalActivities: [
      'kiểm tra tính hợp lệ của hóa đơn, phiếu thu, phiếu chi',
      'nhập số liệu thu chi hàng ngày vào phần mềm kế toán',
      'tính toán tiền lương và các khoản phụ cấp cho nhân viên',
      'đối chiếu số dư tiền mặt tại quỹ và tài khoản ngân hàng',
      'lập bảng báo cáo quyết toán tài chính định kỳ'
    ],
    workEnvironments: [
      'phòng kế toán tài chính trường học',
      'các doanh nghiệp và ngân hàng',
      'công ty dịch vụ kiểm toán và kế toán'
    ],
    toolsAndTechnology: ['phần mềm kế toán', 'máy tính cầm tay chuyên dụng', 'bảng tính Excel', 'hệ thống ngân hàng điện tử'],
    relatedSchoolSubjects: ['Toán học', 'Tin học'],
    skillsToExplore: ['làm việc chính xác với các con số', 'tính trung thực liêm chính', 'tư duy phân loại quy trình'],
    educationPathways: ['Sau THCS học THPT, sau đó học đại học hoặc cao đẳng ngành Kế toán, Kiểm toán, Tài chính - Ngân hàng.'],
    thingsToConsider: ['trách nhiệm pháp lý rất cao đối với tính trung thực của các con số', 'áp lực công việc cao vào dịp cuối tháng hoặc cuối năm tài chính'],
    explorationActivities: [
      'lập một bảng tính theo dõi quỹ lớp và thu chi các hoạt động văn nghệ',
      'tập kiểm tra đối chiếu hóa đơn mua hàng đi siêu thị với số tiền đã trả',
      'thực hiện bài toán cân đối thu chi tiền mừng tuổi cá nhân'
    ],
    reflectionQuestions: [
      'Em có cảm giác hài lòng khi hai cột số liệu thu và chi cân bằng khớp từng đồng không?',
      'Em coi trọng sự trung thực trong tiền bạc và số liệu như thế nào?'
    ],
    version: '1.0'
  },
  {
    id: 'career_data_management_officer',
    name: 'Nhân viên quản lý dữ liệu',
    explorationAreaId: 'administration_operations',
    relatedRIASEC: ['C', 'I'],
    summary: 'Nhân viên quản lý dữ liệu nhập liệu, rà soát tính chính xác, phân loại cấu trúc và sao lưu các cơ sở dữ liệu số như hồ sơ học sinh, hồ sơ dân cư hay thông tin sản phẩm. Công việc bảo đảm thông tin số luôn sẵn sàng, bảo mật và không bị thất lạc.',
    typicalActivities: [
      'nhập thông tin từ tài liệu giấy vào hệ thống cơ sở dữ liệu số',
      'rà soát và phát hiện các trường dữ liệu bị thiếu hoặc gõ sai',
      'phân loại mã định danh cho từng đối tượng trong hệ thống',
      'thực hiện sao lưu định kỳ để đề phòng sự cố mất dữ liệu',
      'xuất danh sách dữ liệu theo yêu cầu của các phòng ban'
    ],
    workEnvironments: [
      'trung tâm dữ liệu cơ quan',
      'phòng công nghệ thông tin và lưu trữ số',
      'các văn phòng dịch vụ số hóa tài liệu'
    ],
    toolsAndTechnology: ['máy tính cá nhân', 'phần mềm quản trị cơ sở dữ liệu', 'thiết bị lưu trữ ngoài', 'bảng tính dữ liệu'],
    relatedSchoolSubjects: ['Tin học', 'Toán học'],
    skillsToExplore: ['tính tỉ mỉ kiên nhẫn', 'kỹ năng gõ bàn phím chuẩn xác', 'ý thức bảo mật thông tin'],
    educationPathways: ['Sau THCS học THPT, sau đó học cao đẳng hoặc đại học ngành Quản lý thông tin, Hệ thống thông tin, Tin học ứng dụng.'],
    thingsToConsider: ['công việc đòi hỏi sự tập trung cao độ trong thời gian dài trên máy tính', 'tuyệt đối không để lộ dữ liệu riêng tư của người khác'],
    explorationActivities: [
      'tạo một danh bạ điện thoại gồm họ tên và sinh nhật của các bạn trong lớp trên bảng tính',
      'tập gõ bàn phím bằng 10 ngón tay để nâng cao tốc độ nhập liệu chuẩn xác',
      'thực hiện sao lưu các bức ảnh kỷ niệm vào một thư mục an toàn trên máy tính'
    ],
    reflectionQuestions: [
      'Em có kiên trì kiểm tra từng dòng thông tin để đảm bảo không có chữ nào bị sai không?',
      'Em hiểu như thế nào về tầm quan trọng của việc giữ an toàn cho dữ liệu số?'
    ],
    version: '1.0'
  }
];

/**
 * Helper lấy nghề theo id
 */
export function getCareerById(id: string): Career | undefined {
  return CAREERS_DATABASE.find(c => c.id === id);
}

/**
 * Helper lấy nghề liên quan đến các nhóm RIASEC nổi bật
 * Đầu ra: Career[] không có score, không có xếp hạng %.
 */
export function getRelatedCareersByRIASEC(topGroups: string[], limit: number = 8): Career[] {
  if (!topGroups || topGroups.length === 0) {
    return CAREERS_DATABASE.slice(0, limit);
  }

  const topSet = new Set(topGroups);

  // Nghề có ít nhất 1 nhóm liên quan trùng với top groups
  const matching = CAREERS_DATABASE.filter(c => 
    c.relatedRIASEC.some(grp => topSet.has(grp))
  );

  return matching.slice(0, limit);
}
