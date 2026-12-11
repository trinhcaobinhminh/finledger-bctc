import type {
  AnnotatedStatementItem,
  GuideChapter,
  QuizQuestion,
} from './types';

export const GUIDE_CHAPTERS: GuideChapter[] = [
  {
    id: 'ch1-ban-do-bctc',
    number: 1,
    title: 'Bản đồ 4 bộ BCTC & Cách liên kết dòng tiền',
    subtitle:
      'Hiểu bức tranh tổng thể của một doanh nghiệp trước khi đi vào từng dòng số liệu',
    readingMinutes: 7,
    keyEquation:
      'LNST (KQKD) → Lợi nhuận giữ lại (BCĐKT) + Điều chỉnh tiền mặt (LCTT) + Chi tiết pháp lý (Thuyết minh)',
    diagramType: 'flow4',
    sections: [
      {
        heading: '1. Bộ tứ Báo cáo Tài chính: Ảnh chụp X-quang và Cuốn phim',
        body: 'Một bộ Báo cáo Tài chính (BCTC) chuẩn theo Thông tư 200/2014/TT-BTC (VAS) tại Việt Nam hay chuẩn US GAAP tại Mỹ luôn gồm 4 phần gắn chặt với nhau như một cơ thể sống. Sai lầm phổ biến nhất của người mới là chỉ nhìn dòng Lợi nhuận sau thuế mà bỏ qua 3 mảnh ghép còn lại.',
        bullets: [
          'Bảng Cân đối Kế toán (BCĐKT — Balance Sheet): Là tấm ảnh chụp X-quang tại đúng 24h ngày cuối kỳ (31/03, 30/06, 30/09, 31/12). Nó trả lời: Doanh nghiệp đang có bao nhiêu tài sản và lấy tiền từ nợ vay hay vốn cổ đông?',
          'Báo cáo Kết quả Kinh doanh (KQKD — Income Statement): Là cuốn phim quay trong suốt một khoảng thời gian (1 quý hoặc 1 năm). Nó cho biết: Bán được bao nhiêu hàng, tốn bao nhiêu chi phí, cuối cùng còn lãi hay lỗ?',
          'Báo cáo Lưu chuyển Tiền tệ (LCTT — Cash Flow Statement): Là sao kê tài khoản ngân hàng được phân loại theo mục đích. Nó kiểm chứng: Lợi nhuận trên giấy có thực sự biến thành tiền tươi trong két sắt không?',
          'Thuyết minh BCTC (Notes): Là bản giải trình chi tiết từng con số lớn — nơi ẩn chứa thông tin về lãi suất vay, nợ xấu, danh tính khách hàng lớn, dự án đang xây dở và giao dịch với công ty liên quan.',
        ],
        callout: {
          type: 'tip',
          title: 'Quy tắc vàng của kế toán kiểm toán',
          text: 'KQKD nói về doanh thu và chi phí kế toán (có thể bán chịu); LCTT nói về tiền thực thu thực chi; BCĐKT lưu giữ phần tài sản và nghĩa vụ còn lại sau khi cuốn phim kết thúc.',
        },
      },
      {
        heading: '2. Ba sợi dây liên kết sống còn giữa 4 báo cáo',
        body: 'Bốn báo cáo không đứng độc lập. Mỗi giao dịch kinh doanh đều chạm ít nhất hai báo cáo. Khi cầm một bộ BCTC mới trên tay, bạn có thể tự kiểm tra tính khớp nối chỉ qua 3 điểm neo sau:',
        bullets: [
          'Điểm neo 1 (KQKD → BCĐKT): Lợi nhuận sau thuế (Mã 60 trên KQKD), sau khi trừ phần cổ tức tiền mặt đã chia, sẽ chảy thẳng vào mục Lợi nhuận sau thuế chưa phân phối (Mã 421) thuộc Vốn chủ sở hữu trên BCĐKT.',
          'Điểm neo 2 (KQKD → LCTT → BCĐKT): Dòng đầu tiên của LCTT (theo phương pháp gián tiếp) chính là Lợi nhuận trước thuế (Mã 50 trên KQKD). Sau khi cộng/trừ các khoản không bằng tiền và biến động vốn lưu động, dòng cuối cùng của LCTT — Tiền và tương đương tiền cuối kỳ (Mã 70) — phải bằng tuyệt đối 100% số Tiền và tương đương tiền (Mã 110) trên BCĐKT.',
          'Điểm neo 3 (LCTT ↔ BCĐKT ↔ KQKD): Khi công ty chi tiền mua máy móc (CapEx trên LCTT), Nguyên giá Tài sản cố định trên BCĐKT tăng lên. Mỗi quý sau đó, phần Khấu hao (KQKD) vừa làm giảm lợi nhuận, vừa làm tăng Khấu hao lũy kế (BCĐKT), nhưng được cộng ngược lại vào LCTT vì không làm mất tiền mặt ngay lúc trích khấu hao.',
        ],
        callout: {
          type: 'example',
          title: 'Ví dụ thực tế với doanh nghiệp bán lẻ hoặc sản xuất',
          text: 'Giả sử công ty bán lô hàng 100 tỷ đồng nhưng cho khách nợ 6 tháng (giá vốn 70 tỷ). KQKD lập tức ghi nhận Doanh thu 100 tỷ và Lãi gộp 30 tỷ. Tuy nhiên, trên BCĐKT, Phải thu khách hàng tăng thêm 100 tỷ; còn trên LCTT, dòng tiền từ hoạt động kinh doanh âm đúng 70 tỷ tiền vốn bỏ ra nhập hàng trước đó.',
        },
      },
      {
        heading: '3. Kế toán dồn tích (Accrual) vs Tiền thực nhận (Cash)',
        body: 'Theo chuẩn kế toán hiện đại (cả VAS lẫn US GAAP/IFRS), doanh thu được ghi nhận khi chuyển giao quyền sở hữu/rủi ro hàng hóa cho người mua, KHÔNG phải lúc tiền về tài khoản. Chi phí cũng được ghi nhận tương ứng với kỳ tạo ra doanh thu, dù có thể công ty đã trả tiền từ trước hoặc chưa thanh toán cho nhà cung cấp.',
        bullets: [
          'Cơ chế dồn tích giúp phản ánh đúng hiệu quả kinh doanh theo từng quý, tránh tình trạng tháng nào ký hợp đồng lớn thì lãi đột biến còn tháng sau lỗ nặng.',
          'Mặt trái của kế toán dồn tích là doanh nghiệp có thể ghi nhận doanh thu sớm (bán chịu dễ dãi cho đại lý) hoặc trì hoãn chi phí (treo chi phí dở dang trên BCĐKT) khiến lợi nhuận nhìn đẹp hơn thực tế.',
          'Đó là lý do nhà đầu tư chuyên nghiệp luôn đặt Báo cáo Lưu chuyển Tiền tệ ngay bên cạnh Báo cáo Kết quả Kinh doanh để đối chiếu.',
        ],
      },
      {
        heading: '4. Đọc song song BCTC Việt Nam (VAS) và Mỹ (US GAAP / SEC)',
        body: 'Trên FinLedger, bạn theo dõi cả cổ phiếu HOSE theo chuẩn VAS và các tập đoàn Mỹ nộp hồ sơ lên SEC (10-Q hàng quý, 10-K hàng năm). Nắm 4 khác biệt sau sẽ giúp bạn không bị bỡ ngỡ khi so sánh:',
        bullets: [
          'Đơn vị & Ngôn ngữ: BCTC Việt Nam thường tính bằng VND hoặc tỷ VND, theo thứ tự Tài sản ngắn hạn trước — Tài sản dài hạn sau. BCTC Mỹ tính bằng triệu USD và cũng xếp tài sản theo tính thanh khoản giảm dần.',
          'Kỳ tài chính (Fiscal Year): Ở Việt Nam hầu hết kết thúc năm vào 31/12. Tại Mỹ, nhiều hãng công nghệ lệch pha: Apple kết thúc năm tài chính cuối tháng 9, NVIDIA cuối tháng 1, Microsoft cuối tháng 6.',
          'Báo cáo LCTT quý (YTD vs Standalone): BCTC SEC 10-Q thường trình bày dòng tiền lũy kế từ đầu năm (YTD) và trong báo cáo hợp nhất ở VN đôi khi cũng trình bày số lũy kế 6 tháng/9 tháng. Luôn kiểm tra tiêu đề cột là "Quý này" hay "Lũy kế đầu năm" (FinLedger đã tách sẵn thành từng quý độc lập).',
          'Lợi thế thương mại (Goodwill): Theo VAS, Goodwill từ M&A bị phân bổ trừ dần vào chi phí quản lý tối đa trong 10 năm; còn theo US GAAP không khấu hao định kỳ mà kiểm tra suy giảm giá trị (Impairment) hàng năm.',
        ],
      },
    ],
  },
  {
    id: 'ch2-bang-can-doi-ke-toan',
    number: 2,
    title: 'Giải phẫu Bảng Cân đối Kế toán & Từng thuộc tính',
    subtitle:
      'Doanh nghiệp đang nắm giữ tài sản gì, chất lượng thật ra sao và tiền lấy từ nguồn nào?',
    readingMinutes: 9,
    keyEquation: 'Tổng Tài sản (Mã 270) = Nợ phải trả (Mã 300) + Vốn chủ sở hữu (Mã 400)',
    diagramType: 'balance_eq',
    sections: [
      {
        heading: '1. Phương trình bất biến và bản chất đòn bẩy tài chính',
        body: 'Hãy tưởng tượng bạn mua một căn nhà giá 5 tỷ đồng bằng 2 tỷ tiền tiết kiệm và 3 tỷ vay ngân hàng. Tổng Tài sản của bạn là 5 tỷ; Nợ phải trả là 3 tỷ; Vốn chủ sở hữu là 2 tỷ. Phương trình Tài sản = Nợ + Vốn chủ sở hữu luôn cân bằng tuyệt đối mọi giây phút.',
        bullets: [
          'Cột Tài sản cho biết "Tiền đang nằm ở đâu": nằm trong két sắt, đang kẹt ở hóa đơn chưa đòi được, nằm trong kho hàng, hay đã đúc thành nhà xưởng máy móc.',
          'Cột Nguồn vốn cho biết "Tiền từ đâu ra": mượn tạm nhà cung cấp/khách hàng (không mất lãi), vay ngân hàng/trái phiếu (có lãi suất và ngày đáo hạn), hay tiền cổ đông góp + lãi tích lũy nhiều năm.',
          'Tỷ lệ Nợ vay trên Vốn chủ sở hữu giống như độ cao của đòn bẩy: khi thị trường thuận lợi, vay nợ giúp khuếch đại ROE; khi lãi suất tăng hoặc doanh thu sụt giảm, nợ vay trở thành gánh nặng đè bẹp lợi nhuận.',
        ],
      },
      {
        heading: '2. Tài sản ngắn hạn (Mã 100): Vòng tuần hoàn tiền trong 12 tháng',
        body: 'Tài sản ngắn hạn là những tài sản dự kiến chuyển thành tiền hoặc tiêu thụ hết trong vòng 1 năm (hoặc một chu kỳ kinh doanh bình thường). Người đọc BCTC cần soi kỹ 4 lớp tài sản này:',
        bullets: [
          'Tiền và các khoản tương đương tiền (Mã 110) + Đầu tư tài chính ngắn hạn (Mã 120): Bao gồm tiền gửi ngân hàng không kỳ hạn, dưới 3 tháng (Mã 110) và tiền gửi tiết kiệm kỳ hạn 3–12 tháng (Mã 123). Khi định giá, phải cộng cả hai khoản này mới ra tổng lượng tiền mặt thực sự của doanh nghiệp.',
          'Các khoản phải thu ngắn hạn (Mã 130): Tiền hàng đã bán nhưng khách chưa trả (Mã 131), tiền trả trước cho người bán (Mã 132) và Phải thu khác (Mã 136). Hãy cảnh giác nếu Phải thu tăng nhanh hơn Doanh thu hoặc mục "Phải thu khác" phình to bất thường.',
          'Hàng tồn kho (Mã 140): Với công ty sản xuất là nguyên liệu + bán thành phẩm + thành phẩm; với công ty Bất động sản, 80–90% hàng tồn kho chính là giá trị quỹ đất và chi phí xây dựng dự án đang triển khai.',
          'Dự phòng giảm giá (số âm): Khoản dự phòng phải thu khó đòi và dự phòng giảm giá hàng tồn kho nằm ngay dưới dòng gốc, phản ánh mức độ thận trọng của ban lãnh đạo.',
        ],
        callout: {
          type: 'warn',
          title: 'Cẩn trọng với "Phải thu khác" và Tạm ứng lớn',
          text: 'Trên sàn chứng khoán Việt Nam, mục Phải thu ngắn hạn/dài hạn khác (Mã 136 / 216) thường là nơi ẩn nấp của các khoản cho vay ngầm, hợp tác đầu tư với công ty sân sau hoặc tiền rút ra khỏi doanh nghiệp mà chưa giải trình rõ.',
        },
      },
      {
        heading: '3. Tài sản dài hạn (Mã 200): Động cơ tăng trưởng nhiều năm',
        body: 'Đây là phần vốn bị "khóa chặt" dài hạn để tạo ra năng lực sản xuất và lợi thế cạnh tranh trong nhiều năm tới:',
        bullets: [
          'Tài sản cố định hữu hình (Mã 221): Nhà máy, dây chuyền, cửa hàng, tàu biển... luôn đi kèm hai dòng: Nguyên giá (giá mua ban đầu) và Giá trị hao mòn lũy kế. Nếu Giá trị còn lại chỉ còn 20–30% Nguyên giá mà công ty vẫn tạo ra doanh thu đều đặn, nghĩa là nhà máy đã gần hết khấu hao — biên lợi nhuận sắp bật tăng mạnh hoặc công ty sắp bước vào chu kỳ tái đầu tư lớn.',
          'Tài sản dở dang dài hạn (Mã 240 — đặc biệt Chi phí XDCB dở dang Mã 242): Là những nhà máy, tổ hợp đang xây chưa đưa vào vận hành. Đây là chỉ báo sớm cho tăng trưởng 1–3 năm tới (ví dụ khu liên hợp thép, nhà máy điện, khu công nghiệp đang san lấp), nhưng cũng tiềm ẩn rủi ro đội vốn nếu tiến độ kéo dài.',
          'Đầu tư tài chính dài hạn (Mã 250): Góp vốn vào công ty liên doanh liên kết (sở hữu 20–50%) hoặc đầu tư cổ phiếu dài hạn. Cổ tức và phần lãi từ công ty liên kết sẽ tác động trực tiếp lên lợi nhuận hàng năm.',
        ],
      },
      {
        heading: '4. Nợ phải trả (Mã 300): Phân biệt rạch ròi "Nợ tốt" và "Nợ vay chịu lãi"',
        body: 'Nhiều nhà đầu tư mới thấy Hệ số Nợ phải trả / Vốn chủ sở hữu cao là vội vàng loại bỏ cổ phiếu. Đây là sai lầm rất lớn nếu không tách biệt hai bản chất nợ hoàn toàn trái ngược:',
        bullets: [
          'Nợ chiếm dụng không lãi suất (Good Liabilities): Gồm Phải trả người bán (Mã 311 — mua hàng trả chậm), Người mua trả tiền trước (Mã 312 — khách đặt cọc mua nhà, mua phần mềm/dự án trước), Doanh thu chưa thực hiện (Mã 318/338). Doanh nghiệp nào có khoản này càng lớn chứng tỏ vị thế đàm phán rất mạnh, dùng tiền của đối tác để kinh doanh miễn phí.',
          'Nợ vay chịu lãi (Interest-Bearing Debt): Gồm Vay ngắn hạn (Mã 320) và Vay dài hạn (Mã 338 — bao gồm trái phiếu doanh nghiệp). Đây mới là khoản nợ tạo áp lực trả gốc và lãi vay hàng quý. Khi tính chỉ số Đòn bẩy (D/E) chuẩn phân tích tài chính, ta lấy Tổng nợ vay chịu lãi chia cho Vốn chủ sở hữu.',
        ],
        callout: {
          type: 'tip',
          title: 'Công thức kiểm tra "Tiền mặt ròng" (Net Cash)',
          text: 'Tiền mặt ròng = (Tiền & TĐ tiền + Tiền gửi ngắn hạn) − (Vay ngắn hạn + Vay dài hạn). Nếu Tiền mặt ròng dương lớn, doanh nghiệp gần như miễn nhiễm rủi ro phá sản khi lãi suất tăng.',
        },
      },
      {
        heading: '5. Vốn chủ sở hữu (Mã 400): Phần thực sự thuộc về cổ đông',
        body: 'Vốn chủ sở hữu là phần tài sản còn lại sau khi bán hết tài sản và trả sạch mọi khoản nợ. Trên sàn Việt Nam, mỗi cổ phiếu có mệnh giá sổ sách cố định là 10.000 đồng:',
        bullets: [
          'Vốn góp của chủ sở hữu (Mã 411): Lấy giá trị dòng này chia cho 10.000đ sẽ ra số lượng cổ phiếu đã phát hành (đơn vị cổ phiếu). So sánh Vốn góp qua các năm cho biết công ty có thường xuyên in thêm giấy phát hành pha loãng hay không.',
          'Thặng dư vốn cổ phần (Mã 412): Phần tiền chênh lệch thu được khi công ty bán cổ phiếu ra công chúng với giá cao hơn mệnh giá 10.000đ.',
          'Lợi nhuận sau thuế chưa phân phối (Mã 421): Kho dự trữ lãi ròng tích lũy qua nhiều năm chưa chia cổ tức tiền mặt. Giá trị sổ sách trên mỗi cổ phiếu (BVPS) được tính bằng (Vốn chủ sở hữu công ty mẹ) chia cho Số lượng cổ phiếu đang lưu hành.',
          'Lợi ích cổ đông không kiểm soát (NCI — Mã 429): Phần vốn thuộc về cổ đông nhỏ tại các công ty con mà công ty mẹ không sở hữu 100%. Khi tính P/B hay ROE của cổ đông công ty mẹ, luôn loại trừ phần NCI này.',
        ],
      },
    ],
  },
  {
    id: 'ch3-ket-qua-kinh-doanh',
    number: 3,
    title: 'Giải phẫu Báo cáo Kết quả Kinh doanh — Thác lợi nhuận',
    subtitle:
      'Từ 100 đồng doanh thu, doanh nghiệp kiểm soát chi phí thế nào để giữ lại từng đồng lãi ròng?',
    readingMinutes: 8,
    keyEquation:
      'Doanh thu thuần − Giá vốn = Lợi nhuận gộp − (CPBH + CPQL) = EBIT − Lãi vay − Thuế = LNST',
    diagramType: 'income_waterfall',
    sections: [
      {
        heading: '1. Cấu trúc thác nước 5 tầng từ Doanh thu đến Lợi nhuận ròng',
        body: 'Hãy hình dung Báo cáo Kết quả Kinh doanh như một dòng thác chảy từ trên cao xuống qua 5 bậc lọc. Ở mỗi bậc, một phần chi phí rơi ra ngoài, phần còn lại tiếp tục chảy xuống dưới. Nhìn vào độ dốc của dòng thác giúp bạn nhận diện ngay đâu là khâu mạnh hay yếu của doanh nghiệp.',
        bullets: [
          'Tầng 1 — Doanh thu thuần (Mã 10): Tổng tiền bán hàng thực tế sau khi trừ hàng bán bị trả lại và chiết khấu thương mại.',
          'Tầng 2 — Lợi nhuận gộp (Mã 20 = Doanh thu thuần − Giá vốn hàng bán Mã 11): Cho thấy lợi nhuận thuần túy từ sản xuất hoặc cung cấp dịch vụ trước khi tính chi phí bộ máy.',
          'Tầng 3 — Lợi nhuận thuần từ hoạt động kinh doanh cốt lõi (EBIT xấp xỉ): Lấy Lợi nhuận gộp trừ Chi phí bán hàng (Mã 25) và Chi phí quản lý doanh nghiệp (Mã 26).',
          'Tầng 4 — Hoạt động tài chính & Khác: Cộng Doanh thu tài chính (lãi tiền gửi, lãi tỷ giá — Mã 21), trừ Chi phí tài chính (lãi vay, lỗ tỷ giá — Mã 22/23) và cộng/trừ Lợi nhuận khác (Mã 40).',
          'Tầng 5 — Lợi nhuận sau thuế của cổ đông công ty mẹ (Mã 61): Phần lợi nhuận cuối cùng thực sự thuộc về người nắm giữ cổ phiếu trên sàn.',
        ],
      },
      {
        heading: '2. Biên lợi nhuận gộp (Gross Margin): Thước đo "Hào kinh tế"',
        body: 'Biên lợi nhuận gộp (= Lợi nhuận gộp / Doanh thu thuần) là chỉ số đầu tiên Warren Buffett và các quỹ đầu tư kiểm tra. Nó đo lường quyền lực định giá của doanh nghiệp trước khách hàng và nhà cung cấp.',
        bullets: [
          'Doanh nghiệp có thương hiệu mạnh, phần mềm độc quyền hoặc công nghệ lõi thường duy trì Biên gộp 35%–75% và rất ổn định qua các năm (như doanh nghiệp phần mềm, sữa thương hiệu, hóa chất đặc chủng).',
          'Ngành thương mại bán lẻ cạnh tranh khốc liệt thường có Biên gộp mỏng (10%–20%) nên sống nhờ tốc độ quay vòng hàng tồn kho và kiểm soát chi phí vận hành.',
          'Nếu Biên gộp đột ngột sụt giảm 3–5 điểm phần trăm qua hai quý liên tiếp, cần lập tức kiểm tra: giá nguyên liệu đầu vào tăng, công ty phải giảm giá xả hàng tồn kho, hay đối thủ đang đánh phá thị phần?',
        ],
      },
      {
        heading: '3. Chi phí bán hàng (BH), Quản lý (QLDN) & Chi phí tài chính',
        body: 'Một sản phẩm bán lãi gộp cao nhưng nếu phải đốt quá nhiều tiền quảng cáo, hoa hồng hay nuôi bộ máy cồng kềnh thì cổ đông vẫn không được hưởng lợi:',
        bullets: [
          'Đòn bẩy hoạt động (Operating Leverage): Khi Doanh thu tăng 20% mà (Chi phí bán hàng + Chi phí quản lý) chỉ tăng 8%, biên lợi nhuận hoạt động sẽ nở rộng rất nhanh. Ngược lại, trong giai đoạn suy giảm, các chi phí cố định này kéo lợi nhuận lao dốc mạnh hơn tốc độ giảm doanh thu.',
          'Chi phí lãi vay (Mã 23): Nằm trong Chi phí tài chính. Hãy lấy EBIT chia cho Chi phí lãi vay (Hệ số thanh toán lãi vay — ICR). Nếu ICR < 2 lần, công ty đang làm việc chủ yếu để trả lãi cho ngân hàng.',
          'Chênh lệch tỷ giá: Các doanh nghiệp nhập khẩu nguyên liệu, hàng không, điện khí hay vay nợ ngoại tệ (USD/JPY/EUR) thường ghi nhận lãi/lỗ chênh lệch tỷ giá rất lớn ở mục Tài chính khi tỷ giá biến động mạnh.',
        ],
      },
      {
        heading: '4. Cạm bẫy "Lợi nhuận khác" (One-off) và Bẫy P/E ảo',
        body: 'Dòng Lợi nhuận khác (Mã 40) phản ánh các khoản không đến từ hoạt động kinh doanh thường xuyên: bán thanh lý nhà xưởng, bán đất, tiền bồi thường hợp đồng, hoặc đánh giá lại tài sản khi sáp nhập.',
        callout: {
          type: 'warn',
          title: 'Vì sao cổ phiếu P/E = 4 lần đôi khi lại cực đắt?',
          text: 'Nếu một công ty lãi cốt lõi chỉ 20 tỷ/năm nhưng quý vừa rồi bán một mảnh đất ghi nhận Lợi nhuận khác 300 tỷ, tổng LNST vọt lên 320 tỷ khiến P/E bị kéo xuống chỉ còn 4–5 lần. Năm sau không còn đất để bán, lợi nhuận rơi về 20 tỷ và cổ phiếu có thể giảm rất sâu. Luôn loại trừ lãi bất thường (one-off) khi định giá!',
        },
      },
      {
        heading: '5. So sánh YoY (Cùng kỳ) thay vì QoQ để tránh bẫy mùa vụ',
        body: 'Hầu hết các doanh nghiệp đều có tính mùa vụ rất mạnh: bán lẻ, bánh kẹo, trang sức bùng nổ vào Quý 1 & Quý 4 (mùa Tết/lễ hội); thủy điện phụ thuộc mùa mưa; bất động sản thường dồn bàn giao vào Quý 4.',
        bullets: [
          'Doanh thu Quý 1 giảm 20% so với Quý 4 liền trước (QoQ) là chuyện hoàn toàn bình thường với một hãng bán lẻ, không phải dấu hiệu khủng hoảng.',
          'Hãy luôn so sánh Quý này năm nay với chính Quý này năm ngoái (YoY — Year over Year) để nhìn thấy xu hướng tăng trưởng thực chất.',
          'Đồng thời ghép 4 quý gần nhất lại (TTM — Trailing 12 Months) để tính toán EPS, P/E và ROE chuẩn xác quanh năm.',
        ],
      },
    ],
  },
  {
    id: 'ch4-luu-chuyen-tien-te',
    number: 4,
    title: 'Giải phẫu Báo cáo Lưu chuyển Tiền tệ & 8 giai đoạn doanh nghiệp',
    subtitle:
      'Lợi nhuận là ý kiến kế toán, còn dòng tiền là sự thật không thể ngụy tạo',
    readingMinutes: 9,
    keyEquation:
      'Dòng tiền tự do (FCF) = Lưu chuyển tiền từ HĐKD (CFO) − Chi phí đầu tư TSCĐ (CapEx)',
    diagramType: 'cashflow_lifecycle',
    sections: [
      {
        heading: '1. Ba dòng chảy tiền tệ: CFO, CFI và CFF',
        body: 'Báo cáo Lưu chuyển Tiền tệ tách toàn bộ tiền ra/vào tài khoản doanh nghiệp thành 3 ngăn độc lập, giúp bạn nhìn rõ doanh nghiệp tự kiếm tiền bằng năng lực kinh doanh hay sống nhờ đi vay và bán tài sản:',
        bullets: [
          'Ngăn 1 — Lưu chuyển tiền từ Hoạt động kinh doanh (CFO — Mã 20): Tiền thực thu từ bán hàng trừ tiền thực chi trả nguyên liệu, lương nhân viên, thuế và lãi vay. Đây là "nhịp tim" quan trọng nhất: doanh nghiệp khỏe mạnh bắt buộc phải có CFO dương ổn định trong dài hạn.',
          'Ngăn 2 — Lưu chuyển tiền từ Hoạt động đầu tư (CFI — Mã 30): Tiền chi mua sắm máy móc nhà xưởng (CapEx — mang dấu âm), chi gửi tiết kiệm/mua trái phiếu, hoặc tiền thu về từ thanh lý tài sản/thu lãi tiền gửi & cổ tức nhận được (mang dấu dương). Công ty đang mở rộng quy mô thường có CFI âm.',
          'Ngăn 3 — Lưu chuyển tiền từ Hoạt động tài chính (CFF — Mã 40): Tiền thu từ đi vay/phát hành cổ phiếu (dương), trừ đi tiền trả nợ gốc vay và tiền trả cổ tức cho cổ đông (âm).',
        ],
      },
      {
        heading: '2. Hiểu Phương pháp Gián tiếp trong 60 giây',
        body: 'Phần lớn doanh nghiệp niêm yết lập mục CFO theo phương pháp gián tiếp: bắt đầu từ Lợi nhuận trước thuế rồi điều chỉnh lại những khoản kế toán không tạo ra hoặc không làm mất tiền mặt:',
        bullets: [
          'Cộng lại Khấu hao TSCĐ (Mã 02): Khấu hao đã bị trừ vào lợi nhuận nhưng không hề có đồng tiền nào chảy ra khỏi két sắt trong quý đó, nên phải cộng trả lại.',
          'Điều chỉnh Phải thu tăng/giảm (Mã 09): Phải thu tăng (+) nghĩa là hàng đã bán mà tiền chưa về → phải TRỪ đi khỏi dòng tiền.',
          'Điều chỉnh Hàng tồn kho tăng/giảm (Mã 10): Tồn kho tăng (+) nghĩa là phải bỏ tiền mua thêm hàng chất trong kho → phải TRỪ đi khỏi dòng tiền.',
          'Điều chỉnh Phải trả tăng/giảm (Mã 11): Phải trả tăng (+) nghĩa là mua hàng nhưng chưa phải trả tiền → giữ lại được tiền mặt → CỘNG thêm vào dòng tiền.',
        ],
        callout: {
          type: 'example',
          title: 'Kiểm tra chất lượng lợi nhuận bằng tỷ lệ CFO / LNST',
          text: 'Nếu một doanh nghiệp ổn định có tổng LNST 4 quý gần nhất là 1.000 tỷ và CFO đạt 1.150 tỷ (CFO/LNST = 1.15x), chất lượng lợi nhuận cực kỳ xuất sắc. Ngược lại, nếu báo lãi 1.000 tỷ mà CFO âm liên tiếp nhiều năm, phần lớn "lãi" đó đang nằm kẹt ở khoản phải thu hoặc hàng tồn kho.',
        },
      },
      {
        heading: '3. Dòng tiền tự do (FCF): Số tiền thực sự thuộc về chủ sở hữu',
        body: 'Kiếm được CFO lớn chưa đủ, nếu toàn bộ số tiền kiếm được năm nào cũng phải đổ ngược hết vào việc mua máy móc mới để giữ thị phần thì cổ đông chẳng còn gì để chia cổ tức hay mua lại cổ phiếu.',
        bullets: [
          'Công thức: FCF = CFO − |CapEx| (trong đó CapEx là mục "Tiền chi để mua sắm, xây dựng TSCĐ và tài sản dài hạn khác" — Mã 21 phần II).',
          'Doanh nghiệp có FCF dương bền vững là những "cỗ máy in tiền": vừa đủ tiền trả nợ, vừa trả cổ tức tiền mặt đều đặn, vừa dư vốn mở rộng tự thân mà không cần xin thêm tiền cổ đông.',
          'Lưu ý chu kỳ đầu tư: Trong giai đoạn xây siêu dự án (như nhà máy mới), CapEx tăng vọt khiến FCF tạm âm là điều tích cực nếu dự án đó có hiệu suất sinh lời cao khi chạy hết công suất.',
        ],
      },
      {
        heading: '4. Ma trận 8 giai đoạn vòng đời doanh nghiệp theo dấu (+ / −)',
        body: 'Chỉ bằng cách ghép dấu (+) hay (−) của bộ ba (CFO, CFI, CFF), bạn có thể chẩn đoán chính xác doanh nghiệp đang ở giai đoạn nào trong vòng đời mà chưa cần đọc một chữ thuyết minh nào:',
        bullets: [
          '1. Khởi nghiệp / Mở rộng nóng (−, −, +): Kinh doanh chưa có tiền, đầu tư mạnh, phải gọi vốn hoặc vay nợ bù đắp.',
          '2. Tăng trưởng khỏe mạnh (+, −, +): Hoạt động chính đã tự sinh tiền, tiếp tục đầu tư mở rộng công suất và vay thêm đòn bẩy hợp lý để tăng tốc.',
          '3. Bò sữa trưởng thành — Lý tưởng nhất (+, −, −): Kinh doanh tạo dòng tiền dồi dào, vừa đủ tiền tái đầu tư/nâng cấp, phần dư dùng trả bớt nợ vay và chia cổ tức tiền mặt đều đặn.',
          '4. Bò sữa thu hẹp / Thanh lý bớt tài sản (+, +, −): Kinh doanh vẫn có tiền, không mở rộng thêm mà bán bớt tài sản/thu hồi vốn đầu tư để trả nợ và chia cổ tức.',
          '5. Tích trữ / Chuẩn bị thương vụ lớn (+, +, +): Hiếm gặp — vừa sinh tiền, vừa bán tài sản và huy động thêm vốn.',
          '6. Khó khăn tạm thời có chống lưng (−, −, −): Kinh doanh và đầu tư đều âm, sống bằng lượng tiền mặt khổng lồ tích lũy từ các năm trước.',
          '7. Tái cấu trúc / Bán tài sản trả nợ (−, +, −): Báo động vàng — kinh doanh hụt tiền nên phải bán bớt tài sản để trả nợ vay.',
          '8. Khủng hoảng thanh khoản (−, +, +): Báo động đỏ — kinh doanh mất tiền, phải bán tài sản lẫn đi vay gấp để duy trì sự sống.',
        ],
      },
    ],
  },
  {
    id: 'ch5-thuyet-minh-canh-bao-do',
    number: 5,
    title: 'Đọc Thuyết minh & 12 Cảnh báo Đỏ thực chiến tại Việt Nam',
    subtitle:
      'Những thủ thuật làm đẹp số liệu phổ biến trên sàn HOSE/HNX/UPCoM và cách nhận diện trong 5 phút',
    readingMinutes: 10,
    keyEquation:
      'Rủi ro cổ phiếu = Bất thường trên Bảng chính + Bằng chứng ẩn trong Thuyết minh',
    diagramType: 'red_flags',
    sections: [
      {
        heading: '1. Sáu mục trong Thuyết minh BCTC buộc phải mở đọc đầu tiên',
        body: 'Thuyết minh BCTC thường dài 30–60 trang khiến người mới ngại đọc. Thực tế bạn không cần đọc từ trang đầu đến trang cuối, chỉ cần nhảy thẳng tới đúng 6 mục trọng yếu sau:',
        bullets: [
          'Ý kiến của Kiểm toán viên (nằm ở trang đầu báo cáo bán niên soát xét & báo cáo năm): Kiểm tra xem có chữ "Chấp nhận toàn phần" hay bị "Ngoại trừ" / "Nhấn mạnh vấn đề".',
          'Chi tiết Tiền gửi & Đầu tư tài chính: Xem tiền nằm ở ngân hàng nào, lãi suất bao nhiêu, có bị cầm cố làm tài sản đảm bảo hay không, hoặc có mua trái phiếu doanh nghiệp lạ hay không.',
          'Chi tiết Phải thu & Tuổi nợ xấu: Khách hàng nào đang nợ lớn nhất? Nợ quá hạn bao lâu và tỷ lệ trích lập dự phòng có đủ không?',
          'Chi tiết Chi phí XDCB dở dang & Hàng tồn kho: Liệt kê rõ tên từng dự án đang xây, mức độ tiến triển qua từng quý và giá trị tồn kho chậm luân chuyển.',
          'Cơ cấu Vay & Trái phiếu: Ai là chủ nợ, lãi suất vay bao nhiêu %/năm, lịch đáo hạn trong 12 tháng tới có vượt quá lượng tiền mặt hiện có không.',
          'Giao dịch với các Bên liên quan (Related Parties): Ban lãnh đạo có bán hàng, mua tài sản hay cho công ty riêng của người nhà vay tiền với điều kiện bất thường hay không.',
        ],
      },
      {
        heading: '2. Nhóm Cảnh báo Đỏ 1–6: Bóp méo Doanh thu & Chất lượng Lợi nhuận',
        body: 'Đây là 6 dấu hiệu kinh điển của việc "xào nấu" lợi nhuận trên BCTC trước khi giá cổ phiếu sụt giảm:',
        bullets: [
          'Cảnh báo 1 — Lãi ròng tăng đều nhưng CFO âm liên tục 4–8 quý: Lợi nhuận chỉ nằm trên giấy (bán chịu hoặc đẩy hàng qua kênh phân phối), tiền thật không về công ty.',
          'Cảnh báo 2 — Phải thu khách hàng tăng nhanh gấp đôi tốc độ tăng Doanh thu: Dấu hiệu nới lỏng tín dụng bán chịu hoặc ghi nhận doanh thu ảo cuối quý để đạt KPI.',
          'Cảnh báo 3 — Hàng tồn kho phình to bất thường kèm Biên gộp giảm: Hàng ế ẩm không bán được, hoặc cố tình sản xuất thừa để phân bổ chi phí cố định vào hàng tồn kho nhằm giảm giá vốn hàng bán trong kỳ.',
          'Cảnh báo 4 — Vốn hóa chi phí quá mức vào XDCB dở dang: Thay vì hạch toán chi phí sửa chữa, chi phí lãi vay vào KQKD làm giảm lãi, công ty nhét chúng vào Tài sản dở dang trên BCĐKT để làm đẹp lợi nhuận ngắn hạn.',
          'Cảnh báo 5 — Dùng Lợi nhuận khác / Chuyển nhượng vốn cho bên liên quan để né lỗ: Kinh doanh cốt lõi lỗ nặng nhưng cuối quý bán cổ phần công ty con cho một pháp nhân liên quan để kịp báo lãi dương.',
          'Cảnh báo 6 — Thay đổi đột ngột thời gian khấu hao hoặc cách trích lập dự phòng: Kéo dài khấu hao nhà máy từ 10 năm lên 20 năm giúp lợi nhuận lập tức tăng vọt mà công ty chẳng hề bán thêm được một sản phẩm nào.',
        ],
      },
      {
        heading: '3. Nhóm Cảnh báo Đỏ 7–12: Đòn bẩy, Quản trị & Kiểm toán',
        body: 'Ngay cả khi KQKD trông có vẻ lành mạnh, 6 rủi ro cấu trúc và quản trị sau vẫn có thể khiến cổ đông nhỏ lẻ mất trắng:',
        bullets: [
          'Cảnh báo 7 — Dùng Vay ngắn hạn để tài trợ Tài sản dài hạn: Vốn lưu động ròng âm nặng, tạo nguy cơ đứt gãy thanh khoản nếu ngân hàng siết hạn mức tín dụng.',
          'Cảnh báo 8 — Phải thu khác, Trả trước người bán và Ủy thác đầu tư chiếm trên 15–20% Tổng tài sản: Kênh rút ruột hoặc đảo nợ phổ biến nhất tại các doanh nghiệp quản trị kém.',
          'Cảnh báo 9 — Báo cáo kiểm toán có đoạn "Nhấn mạnh nghi ngờ khả năng hoạt động liên tục" hoặc "Ý kiến ngoại trừ": Không bao giờ bỏ qua đoạn văn này.',
          'Cảnh báo 10 — Đột ngột thay công ty kiểm toán từ nhóm Big4 sang một công ty kiểm toán nhỏ ít tên tuổi mà không có lý do đấu thầu minh bạch.',
          'Cảnh báo 11 — Số liệu BCTC Quý 4 tự lập lệch hàng chục đến hàng trăm tỷ so với BCTC Năm đã kiểm toán sau đó vài tháng: Phản ánh hệ thống kiểm soát nội bộ yếu hoặc cố tình trì hoãn ghi nhận lỗ.',
          'Cảnh báo 12 — Phát hành tăng vốn, ESOP liên tục cho cổ đông nội bộ nhưng Tiền mặt không tích lũy và EPS bị pha loãng: Lợi ích chảy về nhóm phát hành thay vì cổ đông nắm giữ dài hạn.',
        ],
        callout: {
          type: 'warn',
          title: 'Nguyên tắc 2 lỗi đỏ là bỏ qua',
          text: 'Thị trường có hơn 1.600 mã cổ phiếu Việt Nam và hàng nghìn mã quốc tế. Khi gặp doanh nghiệp vướng từ 2 cảnh báo đỏ trở lên mà không có giải trình thuyết phục trong Thuyết minh, lựa chọn khôn ngoan nhất là đóng tab và chuyển sang doanh nghiệp minh bạch hơn.',
        },
      },
    ],
  },
  {
    id: 'ch6-quy-trinh-15-phut',
    number: 6,
    title: 'Quy trình 15 phút đọc BCTC hàng ngày cho nhà đầu tư',
    subtitle:
      'Bộ lọc 5 bước biến hàng trăm trang số liệu thành kết luận dứt khoát: Theo dõi, Định giá hay Loại bỏ',
    readingMinutes: 7,
    keyEquation:
      'Sàng lọc vệ sinh (3p) → Động lực tăng trưởng (3p) → Bảng cân đối (4p) → Tiền thật (3p) → Ngành & Định giá (2p)',
    diagramType: 'routine_15m',
    sections: [
      {
        heading: 'Phút 0–3 (Bước 1): Soát lỗi vệ sinh và Ý kiến kiểm toán',
        body: 'Trước khi xem doanh nghiệp lãi bao nhiêu, hãy dành 3 phút loại nhanh các cổ phiếu có vấn đề về tính trung thực của số liệu:',
        bullets: [
          'Kiểm tra xem đang xem Báo cáo Hợp nhất (Consolidated) hay Báo cáo Công ty mẹ — luôn ưu tiên Hợp nhất để thấy toàn bộ công ty con.',
          'Với BCTC soát xét/kiểm toán, đọc ngay trang Ý kiến kiểm toán: phải là "Chấp nhận toàn phần".',
          'Nhìn nhanh chuỗi 6 quý gần nhất trên FinLedger để xem Doanh thu và Biên lợi nhuận gộp có bị biến động thất thường hay xuất hiện khoản Lợi nhuận khác đột biến.',
        ],
      },
      {
        heading: 'Phút 3–6 (Bước 2): Động cơ doanh thu & So sánh YoY',
        body: 'Đặt câu hỏi: Doanh nghiệp kiếm tiền từ sản phẩm nào và động cơ tăng trưởng hiện tại có bền vững không?',
        bullets: [
          'Kiểm tra tăng trưởng Doanh thu thuần YoY và Lợi nhuận sau thuế YoY trong quý mới nhất.',
          'So sánh tốc độ tăng Lợi nhuận so với tốc độ tăng Doanh thu: Lợi nhuận tăng nhanh hơn Doanh thu nhờ cải thiện Biên gộp hay cắt giảm được chi phí tài chính/SG&A là tín hiệu rất tích cực.',
          'Đọc mục Tài sản dở dang dài hạn hoặc Người mua trả tiền trước để đoán xem quý tới còn "của để dành" hay không.',
        ],
      },
      {
        heading: 'Phút 6–10 (Bước 3): Sức khỏe Bảng cân đối & Đòn bẩy',
        body: 'Một cổ phiếu tốt trước hết phải không chết trong giông bão lãi suất và suy thoái:',
        bullets: [
          'Tính nhanh Tiền mặt ròng = (Tiền + Tiền gửi ngắn hạn) − Tổng nợ vay. Nếu Nợ vay ròng lớn, kiểm tra tỷ lệ Nợ vay / VCSH (D/E < 1.0x thường an toàn với nhóm phi tài chính) và Hệ số thanh toán lãi vay (ICR > 3x).',
          'Kiểm tra Khả năng thanh toán hiện hành (Current Ratio > 1.2x).',
          'Soi tỷ trọng Phải thu và Hàng tồn kho trên Tổng tài sản so với các quý trước: nếu không phình to vô lý thì bảng cân đối đạt chuẩn.',
        ],
      },
      {
        heading: 'Phút 10–13 (Bước 4): Kiểm chứng bằng Dòng tiền thật (LCTT)',
        body: 'Xác minh xem lợi nhuận kế toán trên KQKD có chuyển hóa thành tiền thật hay không:',
        bullets: [
          'Lấy tổng CFO 4 quý gần nhất chia cho tổng LNST 4 quý gần nhất: lý tưởng nhất là từ 0.8x đến 1.3x (ngoại trừ doanh nghiệp BĐS hoặc Ngân hàng có đặc thù hạch toán riêng).',
          'Quan sát Dòng tiền đầu tư (CapEx) xem công ty đang giai đoạn thu hoạch bò sữa hay đang dồn tiền mở nhà máy mới.',
          'Xem mục Cổ tức tiền mặt đã trả trong CFF: cổ tức tiền mặt đều đặn nhiều năm là bằng chứng khó làm giả nhất về sức khỏe dòng tiền thật.',
        ],
      },
      {
        heading: 'Phút 13–15 (Bước 5): Soi chỉ số đặc thù ngành & Định giá',
        body: 'Mỗi ngành có một "tử huyệt" riêng (xem tab Đọc theo 8 Ngành). Sau khi doanh nghiệp vượt qua 4 vòng lọc chất lượng, mới chuyển sang định giá:',
        bullets: [
          'Nhóm tăng trưởng/công nghệ/tiêu dùng: Kết hợp P/E, PEG, EV/EBITDA và ROE bền vững.',
          'Nhóm tài chính (Ngân hàng, Chứng khoán) hoặc chu kỳ nặng tài sản (Thép, BĐS): Soi P/B gắn với ROE, kèm NIM/NPL/LLR (Ngân hàng) hoặc Dư nợ Margin/VCSH (Chứng khoán).',
          'Ghi vào sổ tay 3 gạch đầu dòng: (1) Luận điểm đầu tư cốt lõi là gì? (2) Chỉ số nào cần theo dõi ở quý tới? (3) Điều gì xảy ra sẽ chứng minh mình đã sai?',
        ],
        callout: {
          type: 'tip',
          title: 'Thói quen tạo nên lợi thế kép',
          text: 'Mỗi ngày chỉ cần đọc kỹ 1 doanh nghiệp theo đúng quy trình 15 phút này và tích vào Checklist ở trang Hôm nay. Sau 1 tháng, bạn đã nắm trong tay bản đồ tài chính của toàn bộ các doanh nghiệp đầu ngành trên sàn.',
        },
      },
    ],
  },
];

export const ANNOTATED_STATEMENT_ITEMS: AnnotatedStatementItem[] = [
  // ======================== 7 BALANCE SHEET (BS) ITEMS ========================
  {
    id: 'bs-110-cash',
    statement: 'BS',
    code: '110',
    nameVi: 'Tiền và các khoản tương đương tiền',
    nameEn: 'Cash and cash equivalents',
    sampleValue: '14.280 tỷ VND',
    plainExplain:
      'Tiền mặt tại quỹ, tiền gửi ngân hàng không kỳ hạn và các khoản tiền gửi ngắn hạn có kỳ hạn gốc dưới 3 tháng, có thể rút ra sử dụng ngay lập tức.',
    goodSign:
      'Duy trì tỷ lệ hợp lý (thường kết hợp thêm Mã 123 Tiền gửi 3–12 tháng) giúp doanh nghiệp chủ động trả nợ đến hạn, chớp cơ hội M&A giá rẻ và chia cổ tức tiền mặt đều đặn.',
    redFlag:
      'Lượng tiền mặt trên sổ sách rất lớn hàng nghìn tỷ nhưng doanh nghiệp vẫn phải đi vay ngắn hạn lãi suất cao liên tục, hoặc chưa từng trả cổ tức tiền mặt — cần kiểm tra lại trong Thuyết minh xem tiền có bị phong tỏa hay "tiền ảo cuối quý" không.',
    linkedTo: 'Bắt buộc bằng chính xác dòng Tiền và tương đương tiền cuối kỳ (Mã 70) trên Báo cáo LCTT.',
  },
  {
    id: 'bs-131-receivables',
    statement: 'BS',
    code: '131',
    nameVi: 'Phải thu ngắn hạn của khách hàng',
    nameEn: 'Short-term trade receivables',
    sampleValue: '9.450 tỷ VND',
    plainExplain:
      'Số tiền mà khách hàng đã mua hàng hoặc sử dụng dịch vụ của doanh nghiệp nhưng chưa thanh toán tại ngày chốt báo cáo.',
    goodSign:
      'Tăng trưởng cùng nhịp hoặc chậm hơn tốc độ tăng Doanh thu thuần; số ngày thu tiền bình quân (DSO) ổn định hoặc giảm dần qua các quý; tỷ lệ nợ quá hạn thấp.',
    redFlag:
      'Phải thu tăng vọt nhanh gấp nhiều lần tốc độ tăng Doanh thu hoặc tập trung quá lớn vào một vài bên liên quan — dấu hiệu bán chịu để "bơm" doanh thu hoặc khách hàng gặp khó khăn mất khả năng thanh toán.',
    linkedTo: 'Tăng Phải thu làm giảm dòng tiền vào tại mục điều chỉnh Vốn lưu động (Mã 09) trên LCTT.',
  },
  {
    id: 'bs-140-inventory',
    statement: 'BS',
    code: '140',
    nameVi: 'Hàng tồn kho',
    nameEn: 'Inventories',
    sampleValue: '28.600 tỷ VND',
    plainExplain:
      'Tổng giá trị nguyên vật liệu, hàng đang sản xuất dở dang, thành phẩm chờ bán (với sản xuất/bán lẻ) hoặc giá trị quỹ đất và chi phí xây dựng dự án chưa bàn giao (với BĐS).',
    goodSign:
      'Số ngày quay vòng hàng tồn kho (DIO) ổn định theo mùa vụ; tăng tồn kho nguyên liệu giá rẻ đúng chu kỳ trước khi giá hàng hóa phục hồi, hoặc tồn kho dự án BĐS sạch pháp lý sắp mở bán.',
    redFlag:
      'Hàng tồn kho tăng nhanh trong khi Doanh thu đi ngang hoặc giảm, kèm Biên lợi nhuận gộp co hẹp — hàng bị ế đọng, lỗi thời (đặc biệt nguy hiểm với công nghệ/bán lẻ) hoặc phải trích lập dự phòng giảm giá lớn.',
    linkedTo: 'Biến động Hàng tồn kho ảnh hưởng trực tiếp tới Mã 10 trên LCTT và chuyển thành Giá vốn (Mã 11) trên KQKD khi bán ra.',
  },
  {
    id: 'bs-221-ppe',
    statement: 'BS',
    code: '221',
    nameVi: 'Tài sản cố định hữu hình',
    nameEn: 'Tangible fixed assets (Net PP&E)',
    sampleValue: '46.120 tỷ VND',
    plainExplain:
      'Giá trị còn lại của nhà xưởng, máy móc, dây chuyền sản xuất, hạ tầng kho bãi (= Nguyên giá trừ Giá trị hao mòn lũy kế). Đây là tư liệu sản xuất cốt lõi của các công ty công nghiệp và hạ tầng.',
    goodSign:
      'Doanh thu tạo ra trên mỗi đồng TSCĐ (Vòng quay TSCĐ) cải thiện dần; khi nhà máy dần hết khấu hao mà công suất vẫn chạy tốt, chi phí khấu hao giảm giúp biên lãi ròng tăng mạnh.',
    redFlag:
      'TSCĐ mới đưa vào vận hành nhưng Doanh thu không tăng tương ứng (chạy dưới công suất thiết kế), khiến gánh nặng khấu hao và lãi vay kéo lùi lợi nhuận; hoặc kéo dài tuổi thọ khấu hao bất thường để giảm chi phí trên KQKD.',
    linkedTo: 'Nhận chi phí đầu tư từ CapEx (Mã 21 LCTT) và tạo ra Khấu hao hàng kỳ (cộng lại ở Mã 02 LCTT).',
  },
  {
    id: 'bs-312-advances',
    statement: 'BS',
    code: '312',
    nameVi: 'Người mua trả tiền trước ngắn hạn',
    nameEn: 'Short-term advances from customers',
    sampleValue: '18.900 tỷ VND',
    plainExplain:
      'Tiền khách hàng đã đặt cọc hoặc thanh toán trước theo tiến độ (mua căn hộ, ký hợp đồng dự án công nghệ/xây lắp) nhưng doanh nghiệp chưa bàn giao nên chưa được phép ghi nhận thành Doanh thu.',
    goodSign:
      'Đây là "nợ tốt" không mất lãi suất và là "lương khô" đảm bảo doanh thu tương lai cực kỳ chắc chắn. Đặc biệt quan trọng khi phân tích Bất động sản và Xây lắp/CNTT.',
    redFlag:
      'Khoản mục này sụt giảm mạnh liên tiếp nhiều quý mà không có dự án/hợp đồng gối đầu mới — báo hiệu doanh thu các quý tới có nguy cơ hụt hơi nghiêm trọng.',
    linkedTo: 'Tăng lên giúp tăng CFO ngay lập tức trên LCTT; khi bàn giao sẽ chuyển hóa thành Doanh thu thuần (Mã 10) trên KQKD.',
  },
  {
    id: 'bs-320-debt',
    statement: 'BS',
    code: '320 / 338',
    nameVi: 'Vay và nợ thuê tài chính (Ngắn & Dài hạn)',
    nameEn: 'Short-term & Long-term interest-bearing debt',
    sampleValue: '24.300 tỷ VND',
    plainExplain:
      'Tổng số nợ vay ngân hàng, phát hành trái phiếu và nợ thuê tài chính mà doanh nghiệp phải trả gốc và lãi định kỳ. Cần luôn tách riêng phần nợ vay chịu lãi này khỏi tổng Nợ phải trả.',
    goodSign:
      'Tỷ lệ Tổng nợ vay / Vốn chủ sở hữu (D/E) ở mức kiểm soát (< 0.8x–1.0x tùy ngành), nợ dài hạn được dùng đúng để tài trợ tài sản dài hạn, lãi suất vay hợp lý và dòng tiền đủ trả nợ.',
    redFlag:
      'Nợ vay ngắn hạn phình to để tài trợ cho dự án dài hạn hoặc bù lỗ hoạt động; nợ trái phiếu sắp đáo hạn lớn hơn nhiều so với Tiền mặt hiện có; hoặc chi phí lãi vay ăn mòn hơn 50% EBIT.',
    linkedTo: 'Phát sinh Chi phí lãi vay (Mã 23 KQKD) và dòng tiền Đi vay / Trả nợ gốc (Mã 33, 34 trên LCTT).',
  },
  {
    id: 'bs-410-equity',
    statement: 'BS',
    code: '410',
    nameVi: 'Vốn chủ sở hữu',
    nameEn: 'Shareholders’ equity',
    sampleValue: '58.400 tỷ VND',
    plainExplain:
      'Phần tài sản ròng thực sự thuộc về cổ đông sau khi lấy Tổng Tài sản trừ hết Tổng Nợ phải trả; gồm Vốn góp (mệnh giá 10.000đ/cp ở VN), Thặng dư vốn cổ phần, Các quỹ và LNST chưa phân phối.',
    goodSign:
      'Vốn chủ sở hữu tăng trưởng bền vững chủ yếu nhờ LNST chưa phân phối tích lũy từ lợi nhuận làm ra (ROE cao duy trì trên 15–20%), thay vì liên tục phát hành giấy thu tiền cổ đông.',
    redFlag:
      'Vốn chủ sở hữu phình to do phát hành tăng vốn ồ ạt hoặc đánh giá lại tài sản trong khi LNST chưa phân phối âm (lỗ lũy kế) hoặc ROE tụt dốc mạnh.',
    linkedTo: 'Tăng thêm từ LNST (Mã 60 KQKD) và giảm đi khi chi trả cổ tức tiền mặt (Mã 36 LCTT).',
  },

  // ======================== 6 INCOME STATEMENT (IS) ITEMS ========================
  {
    id: 'is-10-revenue',
    statement: 'IS',
    code: '10',
    nameVi: 'Doanh thu thuần về bán hàng và cung cấp dịch vụ',
    nameEn: 'Net revenue',
    sampleValue: '36.750 tỷ VND',
    plainExplain:
      'Tổng doanh thu thực tế ghi nhận trong kỳ sau khi đã trừ đi các khoản chiết khấu thương mại, giảm giá hàng bán và hàng bán bị trả lại.',
    goodSign:
      'Tăng trưởng đều đặn qua các năm theo cả sản lượng lẫn giá bán; đa dạng hóa nhóm khách hàng, không phụ thuộc vào một vài hợp đồng nội bộ.',
    redFlag:
      'Doanh thu tăng vọt đúng vào quý cuối năm nhưng đi kèm Phải thu tăng mạnh tương ứng, hoặc có tỷ trọng lớn doanh thu bán cho công ty liên quan trong hệ sinh thái chủ tịch.',
    linkedTo: 'Điểm xuất phát của KQKD; so sánh trực tiếp với Phải thu khách hàng (Mã 131 BCĐKT) để kiểm tra chất lượng thu tiền.',
  },
  {
    id: 'is-11-cogs',
    statement: 'IS',
    code: '11',
    nameVi: 'Giá vốn hàng bán',
    nameEn: 'Cost of goods sold (COGS)',
    sampleValue: '25.900 tỷ VND',
    plainExplain:
      'Toàn bộ chi phí trực tiếp cấu thành nên sản phẩm hoặc dịch vụ đã bán trong kỳ (nguyên vật liệu, nhân công trực tiếp, điện nước nhà máy, khấu hao dây chuyền sản xuất).',
    goodSign:
      'Tốc độ tăng Giá vốn chậm hơn tốc độ tăng Doanh thu thuần nhờ lợi thế quy mô, tối ưu quy trình sản xuất hoặc tự chủ nguồn nguyên vật liệu đầu vào.',
    redFlag:
      'Giá vốn tăng vọt đột biến do biến động giá nguyên liệu mà doanh nghiệp không chuyển được sang giá bán cho khách hàng, khiến biên gộp bị ép mỏng nhanh chóng.',
    linkedTo: 'Trừ ra từ Hàng tồn kho (Mã 140 BCĐKT) khi sản phẩm hoàn tất bàn giao cho người mua.',
  },
  {
    id: 'is-20-gross-profit',
    statement: 'IS',
    code: '20',
    nameVi: 'Lợi nhuận gộp về bán hàng và cung cấp dịch vụ',
    nameEn: 'Gross profit',
    sampleValue: '10.850 tỷ VND',
    plainExplain:
      'Phần tiền còn lại sau khi lấy Doanh thu thuần trừ Giá vốn hàng bán — đây là nguồn nuôi sống bộ máy bán hàng, quản lý, trả lãi vay và tạo lãi ròng.',
    goodSign:
      'Biên lợi nhuận gộp (= Mã 20 / Mã 10) duy trì ở mức cao hơn trung bình ngành hoặc mở rộng đều đặn qua các năm chứng tỏ thương hiệu và lợi thế cạnh tranh vững chắc.',
    redFlag:
      'Biên lợi nhuận gộp thu hẹp liên tục nhiều quý liền dù doanh thu vẫn tăng — tín hiệu doanh nghiệp đang phải giảm giá khuyến mãi để giữ thị phần.',
    linkedTo: 'Là nền tảng tạo nên EBIT; thay đổi 1% Biên gộp thường tác động rất mạnh tới LNST.',
  },
  {
    id: 'is-22-finance-cost',
    statement: 'IS',
    code: '21 / 22',
    nameVi: 'Doanh thu & Chi phí hoạt động tài chính (gồm Lãi vay Mã 23)',
    nameEn: 'Financial income & Financial expenses (incl. Interest expense)',
    sampleValue: 'Thu 480 / Chi 710 tỷ VND',
    plainExplain:
      'Ghi nhận lãi tiền gửi ngân hàng, cổ tức nhận được, lãi/lỗ chênh lệch tỷ giá và đặc biệt là Chi phí lãi vay (Mã 23) phải trả trong kỳ.',
    goodSign:
      'Doanh thu tài chính (lãi tiền gửi) lớn hơn Chi phí lãi vay — doanh nghiệp đang ở trạng thái "lấy tiền gửi đẻ ra tiền" với bảng cân đối dư tiền mặt ròng.',
    redFlag:
      'Chi phí lãi vay tăng vọt và chiếm tỷ trọng lớn trong Lợi nhuận gộp; hoặc xuất hiện khoản lỗ tài chính bất thường do đầu tư cổ phiếu ngắn hạn và biến động tỷ giá ngoại tệ.',
    linkedTo: 'Phản ánh trực tiếp quy mô Tiền gửi (Mã 110/123) và Nợ vay (Mã 320/338) trên BCĐKT.',
  },
  {
    id: 'is-25-sga',
    statement: 'IS',
    code: '25 / 26',
    nameVi: 'Chi phí bán hàng & Chi phí quản lý doanh nghiệp (SG&A)',
    nameEn: 'Selling, general & administrative expenses',
    sampleValue: '5.120 tỷ VND',
    plainExplain:
      'Chi phí vận hành ngoài nhà máy: lương bộ phận văn phòng/quản lý, tiếp thị, quảng cáo, hoa hồng đại lý, thuê mặt bằng cửa hàng và trích lập dự phòng nợ khó đòi.',
    goodSign:
      'Tỷ lệ SG&A / Doanh thu giảm dần khi quy mô công ty lớn lên, thể hiện hiệu quả quản trị và đòn bẩy hoạt động (Operating Leverage).',
    redFlag:
      'Chi phí bán hàng phình to mạnh hơn tăng trưởng doanh thu (đốt tiền khuyến mãi mua doanh thu) hoặc Chi phí quản lý tăng bất thường do trích lập dự phòng nợ xấu hay phân bổ chi phí ẩn.',
    linkedTo: 'Giảm trực tiếp Lợi nhuận thuần từ hoạt động kinh doanh (Mã 30) trước khi tính thuế.',
  },
  {
    id: 'is-60-net-income',
    statement: 'IS',
    code: '60 / 61',
    nameVi: 'Lợi nhuận sau thuế TNDN (và Lợi ích cổ đông công ty mẹ)',
    nameEn: 'Net income / Profit after tax',
    sampleValue: '4.420 tỷ VND',
    plainExplain:
      'Con số "đáy bảng" sau khi đã trừ mọi chi phí sản xuất, vận hành, lãi vay và thuế TNDN. Trong báo cáo hợp nhất, cổ đông cần nhìn dòng Lợi nhuận sau thuế của cổ đông công ty mẹ (Mã 61).',
    goodSign:
      'Tăng trưởng đều YoY đi kèm dòng tiền CFO tương xứng (CFO/LNST ≥ 0.8x), đến từ hoạt động kinh doanh cốt lõi chứ không nhờ bán tài sản một lần.',
    redFlag:
      'LNST tăng vọt chỉ nhờ mục Lợi nhuận khác (bán đất, hoàn nhập dự phòng) trong khi Lợi nhuận cốt lõi giảm hoặc âm, hoặc CFO âm sâu kéo dài.',
    linkedTo: 'Chảy vào Vốn chủ sở hữu (Mã 421 BCĐKT) và là cơ sở tính EPS, P/E, ROE.',
  },

  // ======================== 5 CASH FLOW (CF) ITEMS ========================
  {
    id: 'cf-02-da',
    statement: 'CF',
    code: '02',
    nameVi: 'Khấu hao Tài sản cố định & Bất động sản đầu tư',
    nameEn: 'Depreciation & Amortization (D&A)',
    sampleValue: '1.840 tỷ VND',
    plainExplain:
      'Khoản chi phí phi tiền mặt đã bị trừ khỏi Lợi nhuận trước đó để phản ánh sự hao mòn máy móc, nên được cộng trả lại khi tính dòng tiền thực tế tại Báo cáo LCTT.',
    goodSign:
      'Giúp nhà đầu tư nhìn thấy sức mạnh tạo tiền thật (EBITDA = EBIT + Khấu hao) của các doanh nghiệp thâm dụng tài sản như cảng biển, điện, nước, thép.',
    redFlag:
      'Doanh nghiệp báo CFO dương hoàn toàn nhờ khoản cộng lại Khấu hao lớn trong khi Lợi nhuận trước thuế liên tục lỗ nặng và máy móc sắp đến hạn phải đại tu tốn kém.',
    linkedTo: 'Cộng ngược lại từ chi phí đã trừ trong Giá vốn/SG&A (KQKD) và làm tăng Hao mòn lũy kế (BCĐKT).',
  },
  {
    id: 'cf-09-wc',
    statement: 'CF',
    code: '09–11',
    nameVi: 'Biến động Vốn lưu động (Phải thu, Tồn kho, Phải trả)',
    nameEn: 'Changes in working capital',
    sampleValue: '-1.320 tỷ VND',
    plainExplain:
      'Đo lường phần tiền mặt bị hút thêm vào (dấu âm) hoặc được giải phóng ra (dấu dương) do sự thay đổi của Phải thu khách hàng, Hàng tồn kho và Phải trả nhà cung cấp trong kỳ.',
    goodSign:
      'Vốn lưu động âm nhẹ khi doanh nghiệp mở rộng quy mô doanh thu nhanh, hoặc dương nhờ thu hồi tốt công nợ và tối ưu tồn kho.',
    redFlag:
      'Biến động Vốn lưu động âm cực lớn liên tục nhiều quý do Phải thu và Tồn kho tăng vọt không phanh — hút cạn toàn bộ tiền lãi kiếm được của công ty.',
    linkedTo: 'Phản ánh chênh lệch giữa số đầu kỳ và cuối kỳ của Mã 130, 140 và 310 trên BCĐKT.',
  },
  {
    id: 'cf-20-cfo',
    statement: 'CF',
    code: '20',
    nameVi: 'Lưu chuyển tiền thuần từ hoạt động kinh doanh (CFO)',
    nameEn: 'Net cash flow from operating activities (CFO)',
    sampleValue: '5.180 tỷ VND',
    plainExplain:
      'Tổng lượng tiền tươi thực sự chảy vào két sắt từ việc bán hàng hóa và dịch vụ cốt lõi sau khi đã trả lương, mua hàng, nộp thuế và trả lãi vay.',
    goodSign:
      'CFO dương bền vững qua nhiều năm và tỷ lệ CFO / LNST trung bình đạt từ 0.8x–1.3x trở lên — bằng chứng thép xác nhận lợi nhuận là thật.',
    redFlag:
      'CFO âm nhiều năm liên tiếp trong khi KQKD vẫn báo lãi đều đặn; doanh nghiệp phải liên tục đi vay hoặc bán tài sản để duy trì hoạt động.',
    linkedTo: 'Lấy CFO trừ đi CapEx (Mã 21 phần II) sẽ ra Dòng tiền tự do (FCF).',
  },
  {
    id: 'cf-21-capex',
    statement: 'CF',
    code: '21 (II)',
    nameVi: 'Tiền chi mua sắm, xây dựng TSCĐ (CapEx)',
    nameEn: 'Capital expenditures (CapEx)',
    sampleValue: '-2.150 tỷ VND',
    plainExplain:
      'Khoản tiền thực chi trong kỳ để xây nhà máy mới, mua sắm máy móc, mở rộng cửa hàng hoặc đầu tư hạ tầng dài hạn nhằm duy trì và mở rộng năng lực kinh doanh.',
    goodSign:
      'CapEx thấp so với CFO đối với doanh nghiệp công nghệ/tiêu dùng đã ổn định (tạo FCF khổng lồ); hoặc CapEx tăng có kỷ luật vào các dự án sinh lời cao có đầu ra rõ ràng.',
    redFlag:
      'Công ty phải liên tục đổ CapEx khổng lồ hàng năm chỉ để duy trì doanh thu cũ mà không tạo ra tăng trưởng lợi nhuận (bẫy thâm dụng vốn).',
    linkedTo: 'Góp phần làm tăng Nguyên giá TSCĐ (Mã 222) hoặc XDCB dở dang (Mã 242) trên BCĐKT.',
  },
  {
    id: 'cf-40-cff',
    statement: 'CF',
    code: '40',
    nameVi: 'Lưu chuyển tiền thuần từ hoạt động tài chính (CFF)',
    nameEn: 'Net cash flow from financing activities (CFF)',
    sampleValue: '-2.600 tỷ VND',
    plainExplain:
      'Tổng hợp các dòng tiền giao dịch với chủ nợ và cổ đông: Tiền thu từ phát hành cổ phiếu, đi vay mới (dương) trừ đi tiền trả nợ gốc vay và cổ tức tiền mặt đã chia (âm).',
    goodSign:
      'CFF âm ở các doanh nghiệp trưởng thành vì công ty tự làm ra tiền (CFO lớn), không cần vay thêm mà dùng tiền dư trả bớt nợ gốc (Mã 34) và chia cổ tức tiền mặt (Mã 36) cho cổ đông.',
    redFlag:
      'CFF liên tục dương lớn năm này qua năm khác để bù đắp cho CFO âm — doanh nghiệp đang sống nhờ nợ mới đắp nợ cũ hoặc in thêm cổ phiếu pha loãng cổ đông.',
    linkedTo: 'Đối chiếu trực tiếp với biến động Nợ vay (Mã 320/338) và Vốn góp/Cổ tức trên BCĐKT.',
  },
];

export const GUIDE_QUIZ: QuizQuestion[] = [
  {
    id: 'q1-link-statements',
    chapterNumber: 1,
    question:
      'Khoản mục "Tiền và tương đương tiền cuối kỳ" trên Báo cáo Lưu chuyển Tiền tệ bắt buộc phải khớp với con số nào?',
    options: [
      'Lợi nhuận sau thuế trên Báo cáo Kết quả Kinh doanh',
      'Tiền và các khoản tương đương tiền (Mã 110) trên Bảng Cân đối Kế toán',
      'Vốn chủ sở hữu trên Bảng Cân đối Kế toán',
      'Tổng lưu chuyển tiền từ hoạt động đầu tư trong năm',
    ],
    correctIndex: 1,
    explanation:
      'Đây là điểm neo số 2 giữa các báo cáo: Bảng Cân đối Kế toán cho biết số dư tiền tại ngày chốt kỳ, còn LCTT giải thích quá trình tiền thay đổi từ đầu kỳ đến cuối kỳ nên số cuối kỳ phải bằng tuyệt đối Mã 110 trên BCĐKT.',
  },
  {
    id: 'q2-accrual-vs-cash',
    chapterNumber: 1,
    question:
      'Một công ty giao hàng trị giá 50 tỷ cho đại lý vào ngày 28/12 và cho phép trả chậm 90 ngày. Theo chuẩn kế toán dồn tích (VAS), giao dịch này được ghi nhận thế nào ở năm hiện tại?',
    options: [
      'Chưa ghi nhận gì cả cho tới khi đại lý chuyển khoản vào tháng 3 năm sau',
      'Chỉ ghi nhận vào Báo cáo Lưu chuyển Tiền tệ',
      'Ghi nhận Doanh thu 50 tỷ trên KQKD và tăng Phải thu khách hàng 50 tỷ trên BCĐKT',
      'Ghi nhận trực tiếp vào mục Vốn chủ sở hữu',
    ],
    correctIndex: 2,
    explanation:
      'Theo nguyên tắc dồn tích, doanh thu được ghi nhận khi chuyển giao quyền sở hữu/rủi ro hàng hóa chứ không đợi thu tiền. Do đó KQKD tăng Doanh thu 50 tỷ, BCĐKT tăng Phải thu khách hàng 50 tỷ và dòng tiền CFO chưa tăng đồng nào.',
  },
  {
    id: 'q3-good-liabilities',
    chapterNumber: 2,
    question:
      'Trên Bảng Cân đối Kế toán, khoản mục nào dưới đây được xem là "Nợ chiếm dụng tốt" (không tốn chi phí lãi vay) và thể hiện vị thế mạnh của doanh nghiệp?',
    options: [
      'Vay và nợ thuê tài chính ngắn hạn (Mã 320)',
      'Trái phiếu doanh nghiệp phát hành dài hạn (Mã 338)',
      'Người mua trả tiền trước ngắn hạn (Mã 312)',
      'Phải thu khác dài hạn (Mã 216)',
    ],
    correctIndex: 2,
    explanation:
      'Người mua trả tiền trước (đặt cọc mua nhà, mua phần mềm/dự án trước khi bàn giao) là tiền vốn miễn phí của khách hàng cho doanh nghiệp sử dụng trước, không phát sinh lãi vay và là nguồn doanh thu chắc chắn trong các quý tới.',
  },
  {
    id: 'q4-net-cash',
    chapterNumber: 2,
    question:
      'Doanh nghiệp A có Tiền mặt & Tiền gửi ngắn hạn là 3.500 tỷ, Vay ngắn hạn 1.200 tỷ, Vay dài hạn 800 tỷ và Phải trả người bán 1.000 tỷ. Tiền mặt ròng (Net Cash) của A là bao nhiêu?',
    options: [
      '+1.500 tỷ đồng',
      '+500 tỷ đồng',
      '+2.300 tỷ đồng',
      '-500 tỷ đồng',
    ],
    correctIndex: 0,
    explanation:
      'Tiền mặt ròng = Tổng tiền & tiền gửi ngắn hạn (3.500 tỷ) trừ Tổng nợ vay chịu lãi (1.200 + 800 = 2.000 tỷ) = +1.500 tỷ đồng. Phải trả người bán là nợ chiếm dụng thương mại không chịu lãi nên không trừ khi tính Net Cash.',
  },
  {
    id: 'q5-gross-margin',
    chapterNumber: 3,
    question:
      'Trong Báo cáo Kết quả Kinh doanh, chỉ số nào phản ánh trực tiếp nhất quyền lực định giá và lợi thế chi phí sản xuất ("hào kinh tế") của doanh nghiệp?',
    options: [
      'Doanh thu hoạt động tài chính',
      'Biên lợi nhuận gộp (Lợi nhuận gộp / Doanh thu thuần)',
      'Thu nhập khác từ thanh lý tài sản',
      'Thuế thu nhập doanh nghiệp hoãn lại',
    ],
    correctIndex: 1,
    explanation:
      'Biên lợi nhuận gộp cho biết từ 100 đồng bán hàng, doanh nghiệp giữ lại được bao nhiêu đồng sau khi trừ giá vốn. Doanh nghiệp có thương hiệu mạnh hoặc công nghệ độc quyền thường duy trì Biên gộp cao và ổn định qua nhiều chu kỳ.',
  },
  {
    id: 'q6-one-off-pe',
    chapterNumber: 3,
    question:
      'Cổ phiếu X đang giao dịch ở P/E chỉ 3.8 lần sau khi công ty ghi nhận 500 tỷ lãi từ bán trụ sở đất cũ ở mục "Lợi nhuận khác", trong khi hoạt động sản xuất cốt lõi chỉ lãi 40 tỷ/năm. Nhà đầu tư nên đánh giá thế nào?',
    options: [
      'Mua ngay vì P/E = 3.8 lần là quá rẻ so với thị trường chung',
      'Cẩn trọng bẫy P/E ảo: phải loại bỏ lãi bán tài sản một lần (one-off) để tính P/E chuẩn theo lợi nhuận cốt lõi',
      'Kỳ vọng năm sau công ty sẽ tiếp tục bán trụ sở để giữ P/E thấp',
      'Chỉ cần xem Doanh thu thuần tăng trưởng là đủ',
    ],
    correctIndex: 1,
    explanation:
      'Lợi nhuận từ bán tài sản không lặp lại hàng năm (one-off). Nếu loại bỏ 500 tỷ đột biến để tính trên lãi cốt lõi 40 tỷ/năm, mức P/E thực chất của công ty có thể lên tới 40–50 lần — cực kỳ đắt.',
  },
  {
    id: 'q7-cashflow-lifecycle',
    chapterNumber: 4,
    question:
      'Bộ dấu dòng tiền nào trên Báo cáo Lưu chuyển Tiền tệ mô tả trạng thái "Bò sữa trưởng thành" lý tưởng nhất của một doanh nghiệp?',
    options: [
      'CFO (−), CFI (+), CFF (+)',
      'CFO (−), CFI (−), CFF (+)',
      'CFO (+), CFI (−), CFF (−)',
      'CFO (+), CFI (+), CFF (+)',
    ],
    correctIndex: 2,
    explanation:
      'CFO (+) nghĩa là kinh doanh cốt lõi tạo ra nhiều tiền mặt; CFI (−) nghĩa là công ty vẫn chi đầu tư nâng cấp tài sản hoặc gửi tiền sinh lời; CFF (−) nghĩa là dùng tiền dư để trả bớt nợ vay và chia cổ tức tiền mặt cho cổ đông.',
  },
  {
    id: 'q8-fcf-formula',
    chapterNumber: 4,
    question:
      'Công thức đúng để tính Dòng tiền tự do (Free Cash Flow — FCF) của một doanh nghiệp là gì?',
    options: [
      'FCF = Lợi nhuận sau thuế + Chi phí lãi vay',
      'FCF = Lưu chuyển tiền từ HĐKD (CFO) − Tiền chi đầu tư TSCĐ (CapEx)',
      'FCF = Tiền mặt cuối kỳ − Nợ phải trả người bán',
      'FCF = Doanh thu thuần − Khấu hao tài sản cố định',
    ],
    correctIndex: 1,
    explanation:
      'FCF = CFO − CapEx. Đây là lượng tiền mặt thực sự dôi dư sau khi doanh nghiệp đã chi đủ vốn tái đầu tư duy trì và mở rộng máy móc, sẵn sàng để trả nợ hoặc chia cổ tức cho cổ đông.',
  },
  {
    id: 'q9-red-flags',
    chapterNumber: 5,
    question:
      'Tổ hợp tín hiệu nào sau đây trên BCTC là Cảnh báo Đỏ rõ ràng nhất về rủi ro chất lượng lợi nhuận hoặc ghi nhận doanh thu ảo?',
    options: [
      'CFO > LNST và Doanh nghiệp trả cổ tức tiền mặt đều đặn 5 năm liền',
      'LNST tăng 40%/năm nhưng CFO âm liên tục nhiều quý kèm Phải thu khách hàng & Phải thu khác tăng vọt gấp đôi Doanh thu',
      'Chi phí XDCB dở dang tăng lên trong khi doanh nghiệp đang xây thêm nhà máy mới đã công bố tại ĐHĐCĐ',
      'Cổ phiếu có Biên lợi nhuận gộp tăng nhờ giá nguyên liệu đầu vào giảm',
    ],
    correctIndex: 1,
    explanation:
      'Lợi nhuận tăng mạnh mà tiền mặt từ kinh doanh liên tục âm và Phải thu phình to gấp đôi doanh thu là dấu hiệu điển hình của bán chịu ép doanh số, doanh thu ảo hoặc tiền bị rút qua công ty sân sau.',
  },
  {
    id: 'q10-routine-15m',
    chapterNumber: 6,
    question:
      'Trong quy trình 15 phút đọc BCTC hàng ngày, vì sao nên so sánh kết quả kinh doanh của quý hiện tại với cùng kỳ năm ngoái (YoY) thay vì chỉ so với quý liền trước (QoQ)?',
    options: [
      'Vì số liệu quý liền trước không có trên BCTC',
      'Vì để loại bỏ yếu tố mùa vụ tự nhiên của ngành (như mùa Tết bán lẻ, mùa mưa thủy điện, mùa bàn giao BĐS)',
      'Vì theo chuẩn VAS chỉ được phép tính tăng trưởng YoY',
      'Vì tăng trưởng YoY luôn cho kết quả cao hơn QoQ',
    ],
    correctIndex: 1,
    explanation:
      'Nhiều ngành có tính chu kỳ mùa vụ rất rõ (Quý 4 thường là cao điểm bán lẻ & BĐS, Quý 1 thấp hơn). So sánh YoY (ví dụ Q1/2026 so với Q1/2025) giúp đánh giá công bằng xem doanh nghiệp thực sự đi lên hay đi xuống.',
  },
];
