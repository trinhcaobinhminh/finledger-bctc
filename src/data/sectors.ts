import type { SectorPlaybook } from './types';

export const SECTOR_PLAYBOOKS: SectorPlaybook[] = [
  {
    key: 'banking',
    nameVi: 'Ngân hàng & Tổ chức tín dụng',
    nameEn: 'Banking & Credit Institutions',
    tagline:
      'Kinh doanh tiền tệ trên bảng cân đối đòn bẩy cao — Sống còn nằm ở NIM, CASA và chất lượng tài sản',
    businessModel:
      'Ngân hàng huy động vốn giá rẻ từ tiền gửi của dân cư, doanh nghiệp và phát hành giấy tờ có giá, sau đó cho vay lại hoặc đầu tư trái phiếu với lãi suất cao hơn. Ngoài phần chênh lệch lãi suất (NII), ngân hàng hiện đại thu phí dịch vụ thanh toán, thẻ, bảo hiểm (Bancassurance), ngoại hối và quản lý gia sản.',
    accountingNote:
      'Theo Thông tư 49/2014/TT-NHNN (VAS), BCTC Ngân hàng KHÔNG chia Tài sản ngắn/dài hạn và KHÔNG có Giá vốn hàng bán. Tiền gửi của khách hàng nằm bên Nợ phải trả (nguồn vốn), còn Cho vay khách hàng nằm bên Tài sản. Lợi nhuận báo cáo chịu chi phối rất mạnh bởi mức độ chủ động trích lập Dự phòng rủi ro tín dụng của ban lãnh đạo.',
    coreAttributes: [
      {
        name: 'Thu nhập lãi thuần (NII)',
        statement: 'KQKD',
        whyItMatters:
          'Là nguồn thu xương sống chiếm 70–85% tổng thu nhập hoạt động (TOI), phản ánh quy mô tăng trưởng tín dụng và khả năng giữ biên lãi (NIM).',
        watchOut:
          'Cần đối chiếu với "Lãi dự thu" trên BCĐKT: nếu NII tăng mạnh nhưng Lãi và phí phải thu phình to bất thường, có nguy cơ ngân hàng đang ghi nhận lãi ảo từ nợ xấu chưa thu được tiền.',
      },
      {
        name: 'Tiền gửi không kỳ hạn (CASA)',
        statement: 'Thuyết minh',
        whyItMatters:
          'Nguồn vốn giá siêu rẻ (lãi suất chỉ 0.1–0.5%/năm). Ngân hàng có CASA cao vừa hạ giá vốn đầu vào, vừa chứng tỏ hệ sinh thái số thu hút người dùng giao dịch hàng ngày.',
        watchOut:
          'Trong giai đoạn lãi suất tiền gửi có kỳ hạn tăng vọt, khách hàng dễ rút CASA chuyển sang gửi tiết kiệm kỳ hạn làm chi phí vốn (COF) của ngân hàng tăng nhanh.',
      },
      {
        name: 'Cho vay khách hàng & Tăng trưởng tín dụng',
        statement: 'BCĐKT',
        whyItMatters:
          'Động cơ tạo tài sản sinh lời chính. Cơ cấu cho vay (bán lẻ, SME, doanh nghiệp lớn, BĐS hay sản xuất) quyết định trực tiếp mức độ rủi ro chu kỳ.',
        watchOut:
          'Tăng trưởng tín dụng quá nóng (>20–25%/năm) thường đi kèm rủi ro nới lỏng chuẩn thẩm định và phát sinh nợ xấu trễ sau 12–18 tháng.',
      },
      {
        name: 'Phân loại Nợ nhóm 2 đến Nhóm 5',
        statement: 'Thuyết minh',
        whyItMatters:
          'Tiết lộ chất lượng thật của danh mục cho vay. Đặc biệt Nợ nhóm 2 (nợ cần chú ý, quá hạn 10–90 ngày) là chỉ báo sớm cho làn sóng nợ xấu (Nhóm 3–5) trong các quý tiếp theo.',
        watchOut:
          'Ngoài cho vay khách hàng, cần kiểm tra thêm lượng Trái phiếu doanh nghiệp ngân hàng đang nắm giữ trong mục Chứng khoán đầu tư vì đây cũng là nguồn ẩn chứa rủi ro tín dụng.',
      },
      {
        name: 'Chi phí dự phòng rủi ro tín dụng & LLR',
        statement: 'KQKD',
        whyItMatters:
          'Là "bộ đệm" hấp thụ tổn thất khi khách hàng mất khả năng trả nợ. Ngân hàng trích lập dự phòng dày (LLR > 100%) có dư địa hoàn nhập tạo tăng trưởng lợi nhuận khi kinh tế hồi phục.',
        watchOut:
          'Cẩn trọng khi ngân hàng báo lãi tăng nhờ đột ngột giảm tỷ lệ trích lập dự phòng trong khi nợ xấu thực tế vẫn đang đi lên.',
      },
      {
        name: 'Chi phí hoạt động (OPEX) & Thu nhập ngoài lãi',
        statement: 'KQKD',
        whyItMatters:
          'Đo lường hiệu quả số hóa và đa dạng hóa nguồn thu (phí thanh toán, ngoại hối, thu hồi nợ đã xóa) giảm phụ thuộc vào tín dụng thuần.',
        watchOut:
          'Thu nhập phí tăng đột biến nhờ ký hợp đồng độc quyền bảo hiểm (Bancassurance) một lần sẽ không lặp lại ở các năm sau.',
      },
    ],
    keyMetrics: [
      {
        metric: 'NIM (Biên lãi ròng)',
        formula: 'Thu nhập lãi thuần 4 quý / Tài sản sinh lời bình quân',
        healthyRange: '3.2% – 5.2% (VN); 2.5% – 3.5% (Mỹ)',
        warningRange: '< 2.4% hoặc giảm > 0.6% YoY',
      },
      {
        metric: 'Tỷ lệ CASA',
        formula: 'Tiền gửi không kỳ hạn / Tổng tiền gửi khách hàng',
        healthyRange: '22% – 45%+',
        warningRange: '< 14% (chi phí huy động đắt)',
      },
      {
        metric: 'Tỷ lệ nợ xấu (NPL)',
        formula: '(Nợ nhóm 3 + 4 + 5) / Tổng dư nợ cho vay',
        healthyRange: '< 1.5% (tốt nhất < 1.2%)',
        warningRange: '> 2.5% hoặc Nhóm 2 tăng vọt',
      },
      {
        metric: 'Bao phủ nợ xấu (LLR)',
        formula: 'Quỹ dự phòng rủi ro tín dụng / Tổng nợ xấu (Nhóm 3–5)',
        healthyRange: '100% – 250%+',
        warningRange: '< 65% (bộ đệm mỏng)',
      },
      {
        metric: 'CIR (Chi phí / Thu nhập)',
        formula: 'Chi phí hoạt động / Tổng thu nhập hoạt động (TOI)',
        healthyRange: '28% – 38%',
        warningRange: '> 48% (bộ máy cồng kềnh)',
      },
      {
        metric: 'ROE & Định giá P/B',
        formula: 'LNST / VCSH bình quân; so sánh tương quan với P/B',
        healthyRange: 'ROE 17% – 24%; P/B tương xứng ROE',
        warningRange: 'ROE < 12% nhưng P/B > 1.8x',
      },
    ],
    commonTraps: [
      'Chỉ nhìn P/E thấp của ngân hàng mà bỏ qua P/B, tỷ lệ nợ xấu thực (kể cả nợ nhóm 2 và trái phiếu VAMC/doanh nghiệp) cùng bộ đệm dự phòng LLR.',
      'Tin vào lợi nhuận quý tăng mạnh khi ngân hàng rút ruột quỹ dự phòng (giảm LLR xuống thấp) để làm đẹp con số cuối bảng.',
      'Bỏ qua tốc độ tăng "Lãi và phí phải thu" trên BCĐKT — dấu hiệu kinh điển của việc hạch toán lãi trên các khoản vay thực chất đang gặp khó khăn.',
      'Đánh giá sai rủi ro tập trung: một ngân hàng có CAR sát ngưỡng tối thiểu (~8–9%) và cho vay quá nhiều vào một nhóm dự án BĐS sẽ dễ bị tổn thương khi chu kỳ đảo chiều.',
    ],
    exampleTickers: ['VCB', 'TCB', 'MBB', 'ACB', 'JPM'],
  },
  {
    key: 'manufacturing',
    nameVi: 'Sản xuất & Vật liệu cơ bản',
    nameEn: 'Manufacturing & Basic Materials',
    tagline:
      'Thâm dụng vốn cố định và chịu tính chu kỳ — Chiến thắng nhờ lợi thế quy mô và mở rộng công suất đúng thời điểm',
    businessModel:
      'Doanh nghiệp nhập nguyên liệu đầu vào (quặng sắt, than cốc, quặng apatit, hóa chất cơ bản...), vận hành tổ hợp nhà máy quy mô lớn để chế biến thành vật liệu công nghiệp (thép xây dựng, HRC, phốt pho vàng, phân bón) và bán cho các ngành hạ nguồn trong nước lẫn xuất khẩu.',
    accountingNote:
      'Hạch toán chuẩn Thông tư 200 (VAS). Đặc trưng lớn nhất là tỷ trọng Tài sản cố định hữu hình và Chi phí xây dựng cơ bản dở dang (XDCB) rất cao, dẫn đến Khấu hao và Lãi vay là chi phí cố định nặng nề. Khi sản lượng vượt điểm hòa vốn, đòn bẩy hoạt động khiến lợi nhuận tăng gấp bội theo chu kỳ giá hàng hóa.',
    coreAttributes: [
      {
        name: 'Chi phí xây dựng cơ bản dở dang (XDCB — Mã 242)',
        statement: 'BCĐKT',
        whyItMatters:
          'Là "động cơ tăng trưởng tương lai": cho biết quy mô nhà máy mới sắp đi vào hoạt động (ví dụ tổ hợp thép hay dây chuyền hóa chất mới) giúp tăng công suất thêm 30–100%.',
        watchOut:
          'Theo dõi sát thời điểm XDCB kết chuyển sang TSCĐ hữu hình — ngay quý đầu vận hành nhà máy mới, chi phí khấu hao và lãi vay (hết được vốn hóa) sẽ lập tức đè lên KQKD nếu chưa đạt công suất tối ưu.',
      },
      {
        name: 'Biên lợi nhuận gộp & Chênh lệch giá bán–nguyên liệu',
        statement: 'KQKD',
        whyItMatters:
          'Phản ánh ngay độ nhạy của doanh nghiệp với giá hàng hóa thế giới và lợi thế công nghệ tự chủ nguyên liệu (lò cao khép kín, tự chủ mỏ khai thác).',
        watchOut:
          'Khi chu kỳ đi xuống, doanh nghiệp tồn kho nguyên liệu giá cao phải trích lập dự phòng giảm giá hàng tồn kho làm Biên gộp rơi rất nhanh.',
      },
      {
        name: 'Hàng tồn kho (Mã 140)',
        statement: 'BCĐKT',
        whyItMatters:
          'Với ngành thép hoặc hóa chất, giữ được lượng tồn kho nguyên liệu giá rẻ ở đáy chu kỳ sẽ tạo ra biên lợi nhuận đột phá khi giá đầu ra phục hồi.',
        watchOut:
          'Tồn kho thành phẩm tăng vọt ở vùng đỉnh giá hàng hóa là rủi ro lớn: nếu giá đảo chiều giảm, công ty chịu lỗ kép cả sản lượng lẫn trích lập dự phòng.',
      },
      {
        name: 'Khấu hao TSCĐ & Dòng tiền thuần HĐKD (CFO)',
        statement: 'LCTT',
        whyItMatters:
          'Các đại gia sản xuất tạo ra lượng Khấu hao khổng lồ hàng nghìn tỷ mỗi năm; ngay cả khi lợi nhuận kế toán mỏng ở đáy chu kỳ, CFO vẫn có thể dương rất mạnh để trả nợ.',
        watchOut:
          'Đừng nhầm lẫn CFO cao tạm thời do bán xả hàng tồn kho thu tiền về với sự phục hồi bền vững của lợi nhuận.',
      },
      {
        name: 'Cơ cấu Nợ vay dài hạn & Rủi ro tỷ giá',
        statement: 'BCĐKT',
        whyItMatters:
          'Đầu tư nhà máy đòi hỏi vốn lớn nên Nợ vay/VCSH thường tăng trong giai đoạn xây dựng và giảm nhanh khi nhà máy chạy hết công suất thu tiền về.',
        watchOut:
          'Kiểm tra xem doanh nghiệp có vay ngoại tệ lớn để nhập máy móc/nguyên liệu không và doanh thu xuất khẩu có đủ bù đắp rủi ro tỷ giá (Natural Hedge) hay không.',
      },
    ],
    keyMetrics: [
      {
        metric: 'Biên lợi nhuận gộp',
        formula: 'Lợi nhuận gộp / Doanh thu thuần',
        healthyRange: '16% – 38% (tùy thép vs hóa chất đặc chủng)',
        warningRange: '< 8% (cạnh tranh giá khốc liệt)',
      },
      {
        metric: 'Số ngày tồn kho (DIO)',
        formula: '(Hàng tồn kho bình quân / Giá vốn 4 quý) × 365',
        healthyRange: '45 – 95 ngày',
        warningRange: '> 140 ngày và tiếp tục tăng',
      },
      {
        metric: 'Nợ vay ròng / EBITDA',
        formula: '(Tổng nợ vay − Tiền mặt & Tiền gửi) / EBITDA 4 quý',
        healthyRange: '< 2.0x (âm tiền mặt càng an toàn)',
        warningRange: '> 4.0x ở pha đi xuống chu kỳ',
      },
      {
        metric: 'ROIC (Sinh lời vốn đầu tư)',
        formula: 'EBIT × (1 − Thuế suất) / (VCSH + Nợ vay − Tiền)',
        healthyRange: '14% – 30%+ trung bình cả chu kỳ',
        warningRange: '< 8% (thấp hơn chi phí vốn)',
      },
      {
        metric: 'EV / EBITDA',
        formula: '(Vốn hóa + Nợ vay − Tiền) / EBITDA 4 quý',
        healthyRange: '5x – 9x (giữa chu kỳ)',
        warningRange: 'Mua tại đỉnh lợi nhuận khi EV/EBITDA giả rẻ < 4x',
      },
      {
        metric: 'CFO / Lợi nhuận sau thuế',
        formula: 'CFO 4 quý / LNST 4 quý',
        healthyRange: '≥ 1.0x nhờ cộng lại khấu hao lớn',
        warningRange: '< 0.6x kéo dài nhiều quý',
      },
    ],
    commonTraps: [
      'Bẫy P/E chu kỳ kinh điển: P/E trông siêu rẻ (3–5x) đúng lúc giá hàng hóa đạt đỉnh và lợi nhuận đạt cực đại, trong khi thực tế là điểm đảo chiều đi xuống; ngược lại, P/E cực cao ở đáy chu kỳ lại thường là cơ hội tích lũy.',
      'Bỏ qua áp lực chuyển từ "vốn hóa lãi vay" sang "ghi nhận chi phí lãi vay & khấu hao" khi nhà máy mới chính thức chạy thử nghiệm.',
      'Đầu tư vào doanh nghiệp gia công thương mại thuần túy không có lợi thế chi phí đầu vào, dễ bị bóp nghẹt biên lợi nhuận khi giá thế giới biến động.',
      'Không kiểm tra tỷ lệ tự chủ điện/nước/nguyên liệu và thuế phòng vệ thương mại (chống bán phá giá) tại các thị trường xuất khẩu.',
    ],
    exampleTickers: ['HPG', 'DGC'],
  },
  {
    key: 'consumer_retail',
    nameVi: 'Tiêu dùng & Bán lẻ',
    nameEn: 'Consumer Staples & Retail',
    tagline:
      'Tốc độ vòng quay vốn lưu động, sức mạnh thương hiệu và hiệu quả trên từng mét vuông điểm bán',
    businessModel:
      'Gồm hai nhánh bổ trợ: Hàng tiêu dùng thiết yếu (FMCG: sữa, thực phẩm, đồ uống) sở hữu thương hiệu mạnh với biên lợi nhuận cao và ổn định; và Bán lẻ hiện đại (điện máy, bách hóa, trang sức, thương mại điện tử) kiếm tiền nhờ mở rộng mạng lưới điểm bán, tối ưu chuỗi cung ứng và tăng tốc vòng quay hàng tồn kho.',
    accountingNote:
      'Hạch toán theo chuẩn Thông tư 200 (hoặc US GAAP với AMZN). Nhóm bán lẻ có giá vốn chiếm tỷ trọng rất cao (70–85% doanh thu) và chi phí bán hàng (thuê mặt bằng, nhân sự cửa hàng, vận chuyển) là yếu tố quyết định thắng thua. Ở bán lẻ xuất sắc, Phải trả người bán thường lớn hơn Hàng tồn kho giúp tạo chu kỳ tiền mặt âm (dùng vốn nhà cung cấp để mở rộng).',
    coreAttributes: [
      {
        name: 'Biên lợi nhuận gộp (Mã 20)',
        statement: 'KQKD',
        whyItMatters:
          'Cho thấy sức mạnh định giá của thương hiệu FMCG hoặc cơ cấu sản phẩm giá trị cao (như trang sức thiết kế vs vàng miếng, hàng nhãn riêng vs hàng phổ thông).',
        watchOut:
          'Cuộc chiến giá rẻ (Price War) giữa các chuỗi bán lẻ sẽ bào mòn trực tiếp Biên gộp xuống dưới mức hòa vốn hoạt động.',
      },
      {
        name: 'Chi phí bán hàng / Doanh thu',
        statement: 'KQKD',
        whyItMatters:
          'Phản ánh hiệu suất vận hành từng cửa hàng (thuê mặt bằng, lương nhân viên, marketing). Chuỗi bán lẻ mở rộng thành công khi tỷ lệ này giảm dần hoặc giữ ổn định nhờ doanh thu mỗi cửa hàng tăng.',
        watchOut:
          'Nếu công ty đóng bớt cửa hàng lỗ mà Chi phí bán hàng vẫn tăng, hoặc phải đốt tiền khuyến mãi ồ ạt để giữ tăng trưởng doanh thu.',
      },
      {
        name: 'Hàng tồn kho & Tốc độ quay vòng',
        statement: 'BCĐKT',
        whyItMatters:
          'Trong bán lẻ điện tử/thời trang/thực phẩm tươi sống, hàng tồn kho là "cơm áo gạo tiền" nhưng cũng là rủi ro lỗi thời và hư hỏng cao nhất.',
        watchOut:
          'Tồn kho tăng nhanh hơn doanh thu là tín hiệu sớm buộc chuỗi phải giảm giá xả hàng trong quý kế tiếp.',
      },
      {
        name: 'Phải trả người bán & Chu kỳ tiền mặt (CCC)',
        statement: 'BCĐKT',
        whyItMatters:
          'Chuỗi bán lẻ lớn thu tiền mặt ngay của khách hàng nhưng được trả chậm nhà cung cấp 30–60 ngày — tạo ra lượng tiền mặt tự do khổng lồ tài trợ cho mở rộng.',
        watchOut:
          'Nếu Phải trả người bán giảm đột ngột kèm tin đồn bị nhà cung cấp siết công nợ, rủi ro thanh khoản đang hình thành.',
      },
      {
        name: 'Thuyết minh doanh thu theo chuỗi & Tăng trưởng cửa hàng cũ (SSSG)',
        statement: 'Thuyết minh',
        whyItMatters:
          'Tách bạch doanh thu tăng do "mở thêm cửa hàng mới" hay do "cửa hàng hiện hữu bán đắt hàng hơn" (SSSG). Chỉ khi SSSG dương bền vững thì mô hình bán lẻ mới thực sự khỏe.',
        watchOut:
          'Cửa hàng mới mở dày đặc làm tổng doanh thu tăng nhưng doanh thu trung bình mỗi cửa hàng lại giảm (hiện tượng tự ăn thịt thị phần — cannibalization).',
      },
    ],
    keyMetrics: [
      {
        metric: 'Biên lợi nhuận gộp',
        formula: 'Lợi nhuận gộp / Doanh thu thuần',
        healthyRange: '35–55% (FMCG); 18–26% (Bán lẻ); 45%+ (E-com + Cloud)',
        warningRange: '< 14% (bán lẻ cạnh tranh thuần giá)',
      },
      {
        metric: 'Biên lợi nhuận ròng (Net Margin)',
        formula: 'LNST / Doanh thu thuần',
        healthyRange: '12–22% (FMCG); 3.5–7.5% (Bán lẻ)',
        warningRange: '< 1.5% (dễ lỗ khi sức mua giảm nhẹ)',
      },
      {
        metric: 'Số ngày quay vòng tồn kho (DIO)',
        formula: '(Hàng tồn kho bình quân / Giá vốn 4 quý) × 365',
        healthyRange: '25 – 65 ngày (trang sức cao hơn 120–160 ngày)',
        warningRange: 'Tăng liên tục > 30% so với trung bình lịch sử',
      },
      {
        metric: 'ROE',
        formula: 'LNST 4 quý / Vốn chủ sở hữu bình quân',
        healthyRange: '18% – 35%+',
        warningRange: '< 12% hoặc phụ thuộc vào vay nợ quá cao',
      },
      {
        metric: 'Tỷ lệ CFO / LNST',
        formula: 'CFO 4 quý / LNST 4 quý',
        healthyRange: '1.0x – 1.5x (thu tiền mặt trực tiếp từ người tiêu dùng)',
        warningRange: '< 0.7x (hàng kẹt trong kho hoặc đại lý nợ)',
      },
      {
        metric: 'Tỷ suất cổ tức & FCF Yield',
        formula: 'Cổ tức tiền mặt / Giá; FCF / Vốn hóa',
        healthyRange: 'Cổ tức 3–6% (FMCG bão hòa) hoặc tái đầu tư ROE > 20%',
        warningRange: 'Chia cổ tức bằng đi vay nợ mới',
      },
    ],
    commonTraps: [
      'Nhầm lẫn giữa tăng trưởng bằng "đốt tiền mở ồ ạt hàng trăm cửa hàng" với hiệu quả kinh doanh thực chất của từng cửa hàng (Unit Economics).',
      'Đánh giá sai cấu trúc hàng tồn kho của ngành bán lẻ trang sức (vàng nguyên liệu/trang sức giữ giá) so với bán lẻ điện thoại/laptop (mất giá rất nhanh theo đời máy mới).',
      'Bỏ qua gánh nặng Lợi thế thương mại (Goodwill) và Chi phí lãi vay sau các thương vụ M&A thâu tóm chuỗi tiêu dùng quy mô lớn.',
      'Quên yếu tố mùa vụ Tết/lễ hội: lấy số Quý 4 nhân 4 để ước tính cả năm dẫn đến định giá sai lệch nghiêm trọng.',
    ],
    exampleTickers: ['VNM', 'MSN', 'MWG', 'PNJ', 'AMZN'],
  },
  {
    key: 'technology',
    nameVi: 'Công nghệ, Phần mềm & Bán dẫn',
    nameEn: 'Technology, Software & Semiconductors',
    tagline:
      'Tài sản nhẹ, biên lợi nhuận cao và dòng tiền tự do (FCF) dồi dào nhờ lợi thế trí tuệ & hiệu ứng mạng lưới',
    businessModel:
      'Cung cấp dịch vụ xuất khẩu phần mềm/chuyển đổi số, viễn thông băng thông rộng (FPT), hệ sinh thái phần cứng–dịch vụ (AAPL), phần mềm doanh nghiệp & điện toán đám mây (MSFT), chip AI (NVDA) hoặc nền tảng quảng cáo kỹ thuật số (GOOGL, META). Động lực dài hạn đến từ doanh thu định kỳ (Recurring Revenue), bản quyền sở hữu trí tuệ và quy mô R&D.',
    accountingNote:
      'Tại Việt Nam (FPT - VAS), giá vốn phần mềm chủ yếu là lương kỹ sư CNTT và khấu hao hạ tầng trung tâm dữ liệu/cáp quang. Tại Mỹ (US GAAP), chi phí Nghiên cứu & Phát triển (R&D) thường hạch toán thẳng vào chi phí hoạt động trong kỳ thay vì vốn hóa thành tài sản, làm tài sản sổ sách (BVPS) trông rất nhỏ so với giá trị thật — vì vậy P/B gần như vô nghĩa với nhóm Big Tech, thay bằng P/E, EV/EBITDA và FCF Yield.',
    coreAttributes: [
      {
        name: 'Tốc độ tăng trưởng Doanh thu thuần & Backlog',
        statement: 'KQKD',
        whyItMatters:
          'Với công ty công nghệ, khả năng mở rộng thị phần toàn cầu và tốc độ tăng trưởng doanh thu mảng lõi (Cloud, AI, Xuất khẩu phần mềm) là thước đo sống còn.',
        watchOut:
          'Nếu tăng trưởng mảng cốt lõi chậm lại về một chữ số trong khi định giá P/E đang ở vùng cao > 30x, giá cổ phiếu dễ bị định giá lại (derating).',
      },
      {
        name: 'Biên lợi nhuận gộp & Biên EBIT',
        statement: 'KQKD',
        whyItMatters:
          'Phần mềm và bán dẫn thiết kế có chi phí cận biên gần bằng 0 cho mỗi người dùng mới, giúp Biên gộp đạt 50–75% và Biên EBIT đạt 25–45%.',
        watchOut:
          'Theo dõi tác động của CapEx hạ tầng AI/Data Center làm chi phí khấu hao tăng mạnh trong các năm tới lên Biên lợi nhuận gộp.',
      },
      {
        name: 'Dòng tiền tự do (FCF = CFO − CapEx)',
        statement: 'LCTT',
        whyItMatters:
          'Thước đo chân thực nhất sức mạnh tạo tiền của tập đoàn công nghệ sau khi trừ chi phí đầu tư máy chủ, hạ tầng viễn thông hoặc trung tâm dữ liệu AI.',
        watchOut:
          'Tại Mỹ, lưu ý khoản "Stock-based Compensation" (SBC — thưởng cổ phiếu cho nhân viên) được cộng lại vào CFO nhưng thực chất gây pha loãng cổ đông; cần trừ hoặc kiểm tra chi phí mua lại cổ phiếu bù pha loãng.',
      },
      {
        name: 'Doanh thu chưa thực hiện (Deferred Revenue / Người mua trả tiền trước)',
        statement: 'BCĐKT',
        whyItMatters:
          'Tiền khách hàng trả trước cho gói thuê bao phần mềm hoặc hợp đồng bảo trì 1–3 năm — báo trước dòng doanh thu chắc chắn sẽ chảy vào KQKD các quý tới.',
        watchOut:
          'Deferred Revenue giảm tốc trong khi doanh thu hiện tại vẫn tăng cho thấy hợp đồng ký mới đang chậm lại.',
      },
      {
        name: 'Tiền mặt ròng (Net Cash)',
        statement: 'BCĐKT',
        whyItMatters:
          'Các công ty công nghệ đầu ngành thường nắm giữ hàng chục nghìn tỷ VND đến hàng chục tỷ USD tiền mặt ròng, giúp tự tài trợ R&D, thâu tóm công ty AI và mua lại cổ phiếu.',
        watchOut:
          'Kiểm tra xem công ty có đốt tiền mặt vào các mảng ngoài lõi kém hiệu quả hay giữ kỷ luật phân bổ vốn tốt.',
      },
    ],
    keyMetrics: [
      {
        metric: 'Biên lợi nhuận gộp',
        formula: 'Lợi nhuận gộp / Doanh thu thuần',
        healthyRange: '36–45% (IT Outsourcing); 60–78% (SaaS / Chip thiết kế)',
        warningRange: 'Giảm liên tục > 3 điểm % do mất lợi thế công nghệ',
      },
      {
        metric: 'Biên lợi nhuận hoạt động (EBIT Margin)',
        formula: 'EBIT / Doanh thu thuần',
        healthyRange: '16–22% (VN Tech); 28–55% (US Big Tech)',
        warningRange: '< 10% (biên mỏng như gia công phần cứng thuần)',
      },
      {
        metric: 'ROE & ROIC',
        formula: 'LNST / VCSH bình quân',
        healthyRange: '22% – 45%+ bền vững',
        warningRange: '< 14% với công ty công nghệ trưởng thành',
      },
      {
        metric: 'CFO / LNST & Biên FCF',
        formula: 'CFO / LNST; (CFO − CapEx) / Doanh thu',
        healthyRange: 'CFO/LNST ≥ 1.0x; Biên FCF 15–35%',
        warningRange: 'CapEx phình to ăn sạch toàn bộ CFO dài hạn',
      },
      {
        metric: 'Tăng trưởng Doanh thu & LNST YoY',
        formula: '(Quý này − Cùng kỳ năm trước) / Cùng kỳ năm trước',
        healthyRange: '15% – 35%+ ổn định',
        warningRange: '< 5% trong khi cổ phiếu đang giao dịch P/E > 28x',
      },
      {
        metric: 'P/E & Tỷ số PEG',
        formula: 'P/E chia cho tốc độ tăng trưởng EPS dự phóng (%)',
        healthyRange: 'PEG 1.0x – 1.8x (hợp lý cho chất lượng cao)',
        warningRange: 'PEG > 2.8x (trả giá quá đắt cho kỳ vọng)',
      },
    ],
    commonTraps: [
      'Dùng P/B để chê cổ phiếu công nghệ đắt (nhiều hãng công nghệ Mỹ mua lại cổ phiếu quỹ làm VCSH sổ sách cực nhỏ khiến P/B lên 10–40x dù định giá P/E và FCF vẫn hợp lý).',
      'Bỏ qua tốc độ pha loãng cổ phiếu do phát hành ESOP / Stock-based Compensation quá dày tại một số công ty phần mềm.',
      'Nhầm lẫn doanh nghiệp phân phối bán lẻ thiết bị điện tử thuần túy với doanh nghiệp sở hữu công nghệ lõi và doanh thu định kỳ.',
      'Đầu tư theo sóng câu chuyện AI/Bán dẫn mà không kiểm tra tỷ lệ CapEx tăng vọt có tạo ra doanh thu thực sự tương xứng trong 4–6 quý hay không.',
    ],
    exampleTickers: ['FPT', 'AAPL', 'MSFT', 'NVDA', 'GOOGL', 'META'],
  },
  {
    key: 'real_estate',
    nameVi: 'Bất động sản dân cư & Khu công nghiệp',
    nameEn: 'Real Estate Development',
    tagline:
      'Lệch pha cực lớn giữa dòng tiền thu trước và thời điểm hạch toán doanh thu bàn giao — Sống còn nhờ quỹ đất sạch và cơ cấu nợ',
    businessModel:
      'Doanh nghiệp thu gom quỹ đất, hoàn thiện pháp lý, đầu tư hạ tầng và xây dựng sản phẩm (nhà phố, căn hộ, đất nền hoặc hạ tầng khu công nghiệp cho thuê). Khách hàng thường đóng tiền theo tiến độ thi công trong 1–3 năm trước khi nhận bàn giao nhà.',
    accountingNote:
      'Đây là ngành DỄ HIỂU NHẦM NHẤT trên KQKD. Theo chuẩn kế toán Việt Nam (VAS), doanh nghiệp BĐS chỉ được ghi nhận Doanh thu và Giá vốn tại thời điểm BÀN GIAO thực tế bất động sản cho người mua — không ghi nhận theo tiến độ thu tiền! Do đó, một công ty bán hàng cực chạy hôm nay có thể báo lãi KQKD rất thấp trong năm xây dựng, nhưng số tiền thu được đang nằm chờ sẵn ở mục "Người mua trả tiền trước" trên BCĐKT.',
    coreAttributes: [
      {
        name: 'Người mua trả tiền trước ngắn/dài hạn (Mã 312)',
        statement: 'BCĐKT',
        whyItMatters:
          'Chỉ số dẫn dắt quan trọng nhất toàn ngành! Nó đo chính xác giá trị tiền khách hàng đã xuống cọc mua dự án và sắp chuyển hóa thành Doanh thu bàn giao trong 2–6 quý tới.',
        watchOut:
          'Nếu khoản mục này sụt giảm nhiều quý liên tiếp nghĩa là dự án cũ đã bàn giao gần xong mà chưa mở bán được dự án gối đầu mới.',
      },
      {
        name: 'Hàng tồn kho (Mã 140) & Chi tiết từng dự án',
        statement: 'Thuyết minh',
        whyItMatters:
          'Trong BĐS, Hàng tồn kho (chiếm 40–70% tổng tài sản) chính là giá trị quỹ đất và chi phí xây dựng các dự án đang triển khai. Phải mở Thuyết minh để xem rõ tên dự án nào chiếm tỷ trọng lớn nhất và đã đủ pháp lý bán hàng chưa.',
        watchOut:
          'Tồn kho nằm bất động hàng nghìn tỷ qua 5–7 năm không tăng không giảm thường là dự án vướng pháp lý hoặc đền bù giải phóng mặt bằng bế tắc.',
      },
      {
        name: 'Nợ vay ngắn/dài hạn & Lịch đáo hạn trái phiếu',
        statement: 'BCĐKT',
        whyItMatters:
          'BĐS dùng đòn bẩy cao để làm dự án. Cần so sánh Lượng tiền mặt hiện có + Dòng tiền thu theo tiến độ với Nợ vay và trái phiếu đến hạn trong 12 tháng tới.',
        watchOut:
          'Cảnh giác tối đa khi Nợ vay ngắn hạn + Trái phiếu đáo hạn vượt xa Tiền mặt và tốc độ bán hàng (Presales) đang đóng băng.',
      },
      {
        name: 'Các khoản Phải thu khác & Hợp tác kinh doanh (BCC)',
        statement: 'BCĐKT',
        whyItMatters:
          'Nhiều doanh nghiệp góp vốn phát triển dự án qua hợp đồng hợp tác kinh doanh (BCC) hoặc mua bán sáp nhập quỹ đất.',
        watchOut:
          'Đây cũng là nơi dễ phát sinh rủi ro chuyển tiền sang công ty sân sau của ban lãnh đạo mà không có dự án thực tế hoặc không thu hồi được vốn.',
      },
      {
        name: 'Doanh thu chưa thực hiện dài hạn (BĐS Khu công nghiệp)',
        statement: 'BCĐKT',
        whyItMatters:
          'Với BĐS Khu công nghiệp nhận tiền thuê đất một lần cho 40–50 năm, nếu chọn phân bổ đều theo năm thì lượng tiền thu về nằm hết ở mục Doanh thu chưa thực hiện dài hạn — nguồn thu cực kỳ an toàn.',
        watchOut:
          'So sánh chính sách hạch toán một lần vs phân bổ 50 năm giữa các doanh nghiệp KCN trước khi so sánh P/E.',
      },
    ],
    keyMetrics: [
      {
        metric: 'Người mua trả tiền trước / Doanh thu năm',
        formula: 'Người mua trả tiền trước / Doanh thu thuần 4 quý',
        healthyRange: '0.5x – 1.5x+ (bảo đảm gối đầu mạnh)',
        warningRange: '< 0.2x (cạn dự án bàn giao sắp tới)',
      },
      {
        metric: 'Nợ vay ròng / Vốn chủ sở hữu',
        formula: '(Tổng nợ vay − Tiền mặt & Tiền gửi) / VCSH',
        healthyRange: '< 0.6x (rất an toàn) đến 0.8x',
        warningRange: '> 1.2x (áp lực lãi vay và đáo hạn lớn)',
      },
      {
        metric: 'Khả năng thanh toán hiện hành',
        formula: 'Tài sản ngắn hạn / Nợ ngắn hạn',
        healthyRange: '1.5x – 2.5x',
        warningRange: '< 1.0x (nguy cơ mất thanh khoản)',
      },
      {
        metric: 'Biên lợi nhuận gộp dự án',
        formula: 'Lợi nhuận gộp / Doanh thu thuần',
        healthyRange: '30% – 55% (nhờ quỹ đất giá vốn rẻ)',
        warningRange: '< 18% (giá vốn đất cao hoặc phải chiết khấu xả hàng)',
      },
      {
        metric: 'Tiền mặt / Nợ vay ngắn hạn',
        formula: '(Tiền + Tiền gửi ngắn hạn) / Vay ngắn hạn',
        healthyRange: '≥ 0.8x – 1.2x',
        warningRange: '< 0.3x khi thị trường tín dụng thắt chặt',
      },
      {
        metric: 'Định giá P/B & Chiết khấu RNAV',
        formula: 'Vốn hóa / VCSH và Vốn hóa / Giá trị tài sản ròng thị trường',
        healthyRange: 'P/B 0.8x – 1.8x tùy chất lượng quỹ đất & ROE',
        warningRange: 'Mua đuổi khi P/B > 3.0x lúc chu kỳ nóng sốt',
      },
    ],
    commonTraps: [
      'Định giá BĐS bằng P/E đơn thuần: một công ty sắp bàn giao đại dự án có thể có P/E = 50x trước bàn giao và bỗng rơi về P/E = 5x ngay sau quý bàn giao xong — hoàn toàn đánh lừa người nhìn P/E.',
      'Lợi nhuận quý tăng vọt nhờ "Doanh thu tài chính" từ việc bán cổ phần dự án cho đối tác/công ty liên quan mà không thực sự thu được tiền mặt về (chuyển thành Phải thu khác).',
      'Bỏ qua chi phí lãi vay đang được "vốn hóa" thẳng vào Hàng tồn kho dự án — khiến KQKD trông vẫn có lãi nhẹ dù thực tế công ty đang gánh lãi vay hàng nghìn tỷ mỗi năm.',
      'Đếm quỹ đất "trên giấy" (chưa đền bù, chưa có quyết định giao đất, chưa đóng tiền sử dụng đất) ngang hàng với quỹ đất sạch đã có giấy phép xây dựng.',
    ],
    exampleTickers: ['VHM', 'NLG'],
  },
  {
    key: 'securities',
    nameVi: 'Chứng khoán & Ngân hàng đầu tư',
    nameEn: 'Securities & Brokerage',
    tagline:
      'Cổ phiếu mang hệ số Beta cao gắn chặt với thanh khoản thị trường — Ba động cơ thu nhập: Môi giới, Cho vay Margin và Tự doanh FVTPL',
    businessModel:
      'Công ty chứng khoán (CTCK) hoạt động dựa trên 4 trụ cột: (1) Cho vay ký quỹ (Margin) và ứng trước tiền bán cho nhà đầu tư; (2) Môi giới giao dịch cổ phiếu/phái sinh thu phí; (3) Tự doanh (FVTPL, AFS, HTM) đầu tư trực tiếp cổ phiếu, trái phiếu, chứng chỉ tiền gửi; (4) Tư vấn phát hành (IB) và bảo lãnh trái phiếu.',
    accountingNote:
      'Theo Thông tư 210/2014/TT-BTC và 334/2016/TT-BTC, BCTC CTCK cực kỳ đặc thù: Toàn bộ khoản chênh lệch tăng/giảm giá thị trường của danh mục tài sản tài chính ghi nhận qua lãi/lỗ (FVTPL) cuối mỗi quý đều ĐƯỢC HẠCH TOÁN THẲNG VÀO KQKD dù CTCK chưa bán cổ phiếu đó ra! Ngược lại, danh mục Tài sản sẵn sàng để bán (AFS) chỉ ghi lãi/lỗ tạm tính vào Vốn chủ sở hữu cho tới khi chốt bán.',
    coreAttributes: [
      {
        name: 'Các khoản cho vay (Dư nợ Margin & Ứng trước)',
        statement: 'BCĐKT',
        whyItMatters:
          'Là "con gà đẻ trứng vàng" ổn định và biên lãi cao nhất của CTCK: vay ngân hàng lãi suất thấp hơn và cho nhà đầu tư vay lại ở mức 10–14%/năm.',
        watchOut:
          'Luôn kiểm tra tỷ lệ Dư nợ Margin / Vốn chủ sở hữu (trần pháp lý ở Việt Nam là tối đa 2.0x = 200% VCSH). Khi chạm trần, CTCK buộc phải phát hành tăng vốn nếu muốn mở rộng tiếp.',
      },
      {
        name: 'Tài sản tài chính FVTPL (Tự doanh)',
        statement: 'BCĐKT',
        whyItMatters:
          'Chiếm tỷ trọng lớn trên bảng cân đối. Phải mở Thuyết minh để bóc tách xem FVTPL đang giữ Trái phiếu / Chứng chỉ tiền gửi an toàn hay giữ Cổ phiếu niêm yết/OTC biến động mạnh.',
        watchOut:
          'Khi thị trường chứng khoán giảm mạnh cuối quý, khoản đánh giá lại FVTPL có thể khiến lợi nhuận quý của CTCK bốc hơi hoặc báo lỗ nặng ngay trên giấy.',
      },
      {
        name: 'Tài sản tài chính AFS (Sẵn sàng để bán)',
        statement: 'BCĐKT',
        whyItMatters:
          'Là "của để dành" ẩn giấu: chênh lệch tăng giá của danh mục AFS nằm ở Vốn chủ sở hữu và sẽ bật thành lợi nhuận trên KQKD ngay quý nào CTCK quyết định bán chốt lời.',
        watchOut:
          'Kiểm tra xem danh mục AFS có chứa trái phiếu doanh nghiệp chậm trả hoặc cổ phiếu kém thanh khoản bị định giá cao hơn thị trường không.',
      },
      {
        name: 'Doanh thu môi giới vs Chi phí môi giới',
        statement: 'KQKD',
        whyItMatters:
          'Cho thấy vị thế cạnh tranh thị phần (top 10 HOSE) và biên lãi ròng của mảng môi giới sau cuộc đua "Zero Fee" (miễn phí giao dịch).',
        watchOut:
          'Nhiều CTCK giữ thị phần cao nhờ giảm phí về gần 0% nhưng chi phí hoa hồng môi giới và công nghệ lớn khiến mảng môi giới thuần lỗ nhẹ, chỉ lấy khách để thu lãi Margin.',
      },
      {
        name: 'Vay ngắn hạn & Năng lực huy động vốn ngoại',
        statement: 'BCĐKT',
        whyItMatters:
          'CTCK có uy tín vay được nguồn vốn hợp vốn (Syndicated Loan) USD/VND lãi suất rẻ từ ngân hàng nước ngoài sẽ có chênh lệch lãi suất cho vay Margin vượt trội.',
        watchOut:
          'Nợ vay ngắn hạn cao đột biến đi kèm thanh khoản thị trường sụt giảm mạnh làm giảm hiệu suất sử dụng vốn vay.',
      },
    ],
    keyMetrics: [
      {
        metric: 'Dư nợ cho vay Margin / VCSH',
        formula: 'Các khoản cho vay (Margin) / Vốn chủ sở hữu',
        healthyRange: '80% – 150% (còn dư địa tăng trưởng)',
        warningRange: 'Gần sát trần pháp lý 200% (sắp cần tăng vốn)',
      },
      {
        metric: 'Tỷ trọng FVTPL Cổ phiếu / VCSH',
        formula: 'Cổ phiếu tự doanh FVTPL / Vốn chủ sở hữu',
        healthyRange: '< 25% (ít biến động theo thị trường)',
        warningRange: '> 60% (lợi nhuận lên xuống như đánh bạc theo VN-Index)',
      },
      {
        metric: 'Biên lãi cho vay Margin (ước tính)',
        formula: 'Lãi từ các khoản cho vay 4 quý / Dư nợ cho vay bình quân',
        healthyRange: '9.5% – 13.0%',
        warningRange: '< 8.0% (cạnh tranh hạ lãi suất giữ khách)',
      },
      {
        metric: 'ROE',
        formula: 'LNST 4 quý / Vốn chủ sở hữu bình quân',
        healthyRange: '14% – 24% ở năm thanh khoản bình thường–tích cực',
        warningRange: '< 8% kéo dài dù thị trường sôi động',
      },
      {
        metric: 'Định giá P/B',
        formula: 'Giá cổ phiếu / Giá trị sổ sách (BVPS)',
        healthyRange: '1.1x – 1.8x (tích lũy tốt khi P/B < 1.3x vùng đáy thanh khoản)',
        warningRange: '> 2.8x tại vùng đỉnh hưng phấn thanh khoản',
      },
      {
        metric: 'Tỷ lệ An toàn tài chính (Vốn khả dụng)',
        formula: 'Theo báo cáo an toàn tài chính UBCKNN định kỳ',
        healthyRange: '> 300% (ngưỡng pháp lý tối thiểu 180%)',
        warningRange: '< 220%',
      },
    ],
    commonTraps: [
      'Mua cổ phiếu CTCK khi P/E trông thấp nhất tại đỉnh sóng tăng thị trường (khi thanh khoản kỷ lục và tự doanh FVTPL lãi đột biến không bền vững).',
      'Quên tính tác động pha loãng sau các đợt phát hành quyền mua 1:1 hoặc phát hành riêng lẻ liên tục để nâng vốn chủ sở hữu cấp Margin.',
      'Nhầm lẫn giữa lãi thực từ hoạt động dịch vụ/Margin (bền vững) với lãi chưa thực hiện từ đánh giá lại FVTPL cuối quý (dễ đảo chiều ngay quý sau).',
      'Bỏ qua rủi ro danh mục trái phiếu doanh nghiệp (nhất là trái phiếu BĐS chưa niêm yết) mà một số CTCK nắm giữ trong mục FVTPL, AFS hoặc Phải thu bảo lãnh.',
    ],
    exampleTickers: ['SSI', 'VCI'],
  },
  {
    key: 'energy_utilities',
    nameVi: 'Năng lượng, Điện & Hạ tầng Tiện ích',
    nameEn: 'Energy & Utilities',
    tagline:
      'Pháo đài phòng thủ với dòng tiền ổn định, biên EBITDA cao và cổ tức tiền mặt đều đặn nhiều năm',
    businessModel:
      'Khai thác và phân phối khí đốt thiên nhiên (GAS), phát điện (thủy điện, điện gió, điện mặt trời, điện khí), cấp nước sạch và cơ điện lạnh (REE). Doanh thu dựa trên nhu cầu thiết yếu của nền kinh tế và các hợp đồng mua bán dài hạn (PPA) với EVN hoặc khách hàng công nghiệp.',
    accountingNote:
      'Hạch toán chuẩn Thông tư 200. Tài sản cố định (đường ống dẫn khí, đập thủy điện, tua-bin gió, nhà máy nước) chiếm phần lớn bảng cân đối và có vòng đời 20–40 năm. Nhà máy chạy ổn định sau vài năm đầu thường tạo ra CFO lớn hơn rất nhiều so với Lợi nhuận sau thuế nhờ khoản Khấu hao cộng lại hàng năm.',
    coreAttributes: [
      {
        name: 'Biên EBITDA & Biên lợi nhuận hoạt động',
        statement: 'KQKD',
        whyItMatters:
          'Loại bỏ sự khác biệt về tuổi đời khấu hao giữa các nhà máy để nhìn thẳng vào năng lực tạo tiền vận hành thực sự trên mỗi kWh điện hay m3 khí bán ra.',
        watchOut:
          'Với nhiệt điện khí hoặc phân phối khí, theo dõi biến động giá dầu Brent/FO thế giới vì giá bán khí thường neo theo rổ giá dầu.',
      },
      {
        name: 'Khấu hao TSCĐ & Chi phí XDCB dở dang',
        statement: 'LCTT',
        whyItMatters:
          'Khi một nhà máy thủy điện hay đường ống khí hết khấu hao mà vẫn vận hành trơn tru, chi phí khấu hao giảm về gần 0 giúp lợi nhuận nhảy vọt mạnh mẽ.',
        watchOut:
          'XDCB dở dang kéo dài quá lâu do chậm giải phóng mặt bằng hoặc vướng cơ chế giá điện (FIT / khung giá chuyển tiếp) sẽ giam vốn và tăng lãi vay.',
      },
      {
        name: 'Lãi/Lỗ chênh lệch tỷ giá & Nợ vay ngoại tệ',
        statement: 'KQKD',
        whyItMatters:
          'Nhiều dự án điện lớn vay vốn bằng USD, JPY hoặc EUR. Khi tỷ giá VND biến động 3–5%, khoản đánh giá lại nợ vay ngoại tệ cuối kỳ tạo ra biến động lớn trên dòng Chi phí tài chính.',
        watchOut:
          'Phân biệt giữa "lỗ tỷ giá chưa thực hiện" (đánh giá lại gốc vay dài hạn — không mất tiền ngay) với sức khỏe tạo tiền thực tế từ CFO.',
      },
      {
        name: 'Phải thu từ khách hàng lớn (như EVN) & Thời gian thu tiền',
        statement: 'BCĐKT',
        whyItMatters:
          'Đo lường tốc độ thanh toán tiền điện/khí thực tế từ bên mua độc quyền hoặc khách hàng công nghiệp lớn.',
        watchOut:
          'Phải thu tăng nhanh hơn Doanh thu dẫn đến doanh nghiệp điện dù có lãi trên giấy vẫn phải đi vay ngắn hạn để bù vốn lưu động.',
      },
      {
        name: 'Lợi nhuận từ công ty liên doanh liên kết & Cổ tức nhận về',
        statement: 'Thuyết minh',
        whyItMatters:
          'Các tập đoàn hạ tầng đa ngành (như REE) nắm giữ cổ phần tại hàng loạt nhà máy điện, nước sạch — đóng góp dòng cổ tức tiền mặt cực kỳ ổn định.',
        watchOut:
          'Kiểm tra xem phần "Lãi từ công ty liên kết" ghi nhận trên KQKD có thực sự chảy về dưới dạng "Cổ tức, lợi nhuận được chia" trong mục CFI trên LCTT hay không.',
      },
    ],
    keyMetrics: [
      {
        metric: 'Biên EBITDA',
        formula: '(EBIT + Khấu hao) / Doanh thu thuần',
        healthyRange: '22% – 65% (Thủy điện & Nước rất cao; Khí 18–25%)',
        warningRange: '< 12% (chi phí nhiên liệu đắt, biên mỏng)',
      },
      {
        metric: 'Tỷ lệ CFO / LNST',
        formula: 'CFO 4 quý / LNST 4 quý',
        healthyRange: '1.1x – 1.8x (thu tiền đều cộng thêm khấu hao)',
        warningRange: '< 0.7x (bị khách hàng chậm thanh toán tiền điện/khí)',
      },
      {
        metric: 'Nợ vay ròng / EBITDA',
        formula: '(Tổng nợ vay − Tiền & Tiền gửi) / EBITDA 4 quý',
        healthyRange: '< 2.5x (hoặc dư tiền mặt ròng như GAS)',
        warningRange: '> 4.5x khi lãi suất vay tăng cao',
      },
      {
        metric: 'Hệ số thanh toán lãi vay (ICR)',
        formula: 'EBIT 4 quý / Chi phí lãi vay 4 quý',
        healthyRange: '> 4.0x',
        warningRange: '< 1.8x (dễ hụt hơi ở pha khô hạn El Nino)',
      },
      {
        metric: 'Tỷ suất cổ tức tiền mặt (Dividend Yield)',
        formula: 'Cổ tức tiền mặt 12 tháng / Thị giá cổ phiếu',
        healthyRange: '4.5% – 8.0%+ đều đặn nhiều năm',
        warningRange: 'Phải đi vay thêm để giữ cổ tức',
      },
      {
        metric: 'EV / EBITDA',
        formula: '(Vốn hóa + Nợ vay − Tiền) / EBITDA 4 quý',
        healthyRange: '6.0x – 9.5x',
        warningRange: '> 13x trong khi không có dự án mới mở rộng',
      },
    ],
    commonTraps: [
      'Bỏ qua chu kỳ thời tiết El Nino / La Nina: mua cổ phiếu thủy điện ngay sau năm mưa thuận gió hòa (lợi nhuận kỷ lục) khi bước sang pha khô hạn El Nino.',
      'Hoảng loạn bán tháo vì khoản "lỗ tỷ giá chưa thực hiện cuối quý" trên KQKD dù dòng tiền CFO thực tế và cổ tức tiền mặt của nhà máy điện không hề suy giảm.',
      'Đếm công suất MW dự án năng lượng tái tạo trên giấy mà không kiểm tra tỷ lệ cắt giảm công suất (curtailment) hoặc giá bán điện chuyển tiếp thực tế.',
      'Đánh đồng công ty sở hữu hạ tầng độc quyền tự nhiên (cảng khí, cấp nước, thủy điện) với công ty thương mại mua đi bán lại xăng dầu/nhiên liệu biên mỏng.',
    ],
    exampleTickers: ['GAS', 'REE'],
  },
  {
    key: 'logistics_insurance',
    nameVi: 'Logistics, Cảng biển & Bảo hiểm',
    nameEn: 'Logistics, Ports & Insurance',
    tagline:
      'Hưởng lợi từ dòng chảy thương mại toàn cầu hoặc sức mạnh "tiền nổi" (Float) tạo đòn bẩy đầu tư không chi phí',
    businessModel:
      'Nhóm kết hợp hai mô hình thu tiền mặt xuất sắc: (1) Khai thác cảng biển nước sâu, vận tải container, kho bãi logistics (GMD) thu phí dịch vụ hạ tầng trên mỗi TEU hàng hóa xuất nhập khẩu; (2) Bảo hiểm & Tập đoàn đầu tư (BRK-B) thu phí bảo hiểm trả trước của khách hàng rồi dùng lượng "tiền nổi" (Float) khổng lồ đó đầu tư sinh lời dài hạn trước khi phải chi trả bồi thường.',
    accountingNote:
      'Với Cảng biển/Logistics (VAS), hạ tầng cầu cảng, cần cẩu và đội tàu nằm ở TSCĐ hữu hình và Tài sản XDCB dở dang; nhiều cảng liên doanh lớn (như Gemalink của GMD) không hợp nhất doanh thu mà hạch toán một dòng vào "Lãi từ công ty liên doanh, liên kết". Với Bảo hiểm (US GAAP / VAS), theo dõi sát Dự phòng nghiệp vụ bảo hiểm (Float) trên BCĐKT và Tỷ lệ kết hợp (Combined Ratio) trên KQKD để xem mảng bảo hiểm có lãi tự thân (Underwriting Profit) hay không.',
    coreAttributes: [
      {
        name: 'Hiệu suất tài sản cảng / Công suất mới mở rộng',
        statement: 'BCĐKT',
        whyItMatters:
          'Cảng biển có vị trí luồng lạch sâu tự nhiên gần như là độc quyền địa phương; mở rộng giai đoạn mới (Nam Đình Vũ, Gemalink) giúp tăng sản lượng container rõ rệt.',
        watchOut:
          'Nếu cảng đối thủ trong cùng khu vực mở thêm công suất lớn gây dư cung, giá cước xếp dỡ có thể bị cạnh tranh giảm giá.',
      },
      {
        name: 'Lãi từ công ty liên doanh, liên kết (Cảng liên doanh / Đầu tư)',
        statement: 'KQKD',
        whyItMatters:
          'Khi công ty nắm 20–50% tại cảng nước sâu hoặc doanh nghiệp vận hành liên kết, toàn bộ lợi nhuận tăng trưởng bùng nổ của liên doanh sẽ chảy trực tiếp vào dòng này.',
        watchOut:
          'Cần kiểm tra trên LCTT xem công ty liên doanh đã chia cổ tức tiền mặt về công ty mẹ chưa hay vẫn đang giữ lại trả nợ gốc xây cảng.',
      },
      {
        name: 'Dự phòng nghiệp vụ bảo hiểm (Float) & Danh mục đầu tư',
        statement: 'BCĐKT',
        whyItMatters:
          'Trong bảo hiểm, "Float" là lượng tiền phí thu trước của khách hàng chưa đến hạn bồi thường — nếu công ty định phí tốt (Combined Ratio < 100%), đây là nguồn vốn đòn bẩy miễn phí tuyệt vời như Berkshire Hathaway.',
        watchOut:
          'Với US GAAP (BRK-B), biến động giá cổ phiếu chưa bán trong danh mục đầu tư bị ép hạch toán thẳng vào LNST hàng quý gây nhiễu cực mạnh — phải nhìn Operating Earnings (Lợi nhuận hoạt động) thay vì Net Income thuần túy.',
      },
      {
        name: 'Biên lợi nhuận gộp mảng cốt lõi & Kiểm soát chi phí bồi thường',
        statement: 'KQKD',
        whyItMatters:
          'Cảng biển sở hữu hạ tầng có Biên gộp 38–50%, cao hơn hẳn giao nhận vận tải thuần túy; còn Bảo hiểm khỏe mạnh duy trì Combined Ratio ổn định dưới 95%.',
        watchOut:
          'Chi phí nhiên liệu, thuê tàu tăng vọt hoặc thiên tai/bão lớn bất thường đẩy tỷ lệ bồi thường tăng vọt trong một năm.',
      },
      {
        name: 'Lưu chuyển tiền từ HĐKD (CFO) & FCF',
        statement: 'LCTT',
        whyItMatters:
          'Cả cảng biển lẫn bảo hiểm đều thu tiền rất nhanh, ít tồn kho và ít bị chiếm dụng vốn, tạo dòng CFO đều đặn đáng tin cậy.',
        watchOut:
          'Kiểm tra xem CapEx mở rộng cảng/đội tàu mới có vượt quá dòng tiền tạo ra khiến công ty phải tăng nợ vay mạnh hay không.',
      },
    ],
    keyMetrics: [
      {
        metric: 'Biên lợi nhuận gộp (Cảng & Logistics)',
        formula: 'Lợi nhuận gộp / Doanh thu thuần',
        healthyRange: '35% – 50% (Khai thác cảng); 15–25% (Logistics tích hợp)',
        warningRange: '< 12% (chỉ làm đại lý giao nhận biên mỏng)',
      },
      {
        metric: 'Tỷ lệ kết hợp (Combined Ratio — Bảo hiểm)',
        formula: '(Chi phí bồi thường + Chi phí hoạt động) / Phí bảo hiểm thuần',
        healthyRange: '< 95% (kinh doanh bảo hiểm tự có lãi)',
        warningRange: '> 102% (lỗ nghiệp vụ, sống phụ thuộc lãi tiền gửi)',
      },
      {
        metric: 'Tỷ lệ CFO / LNST cốt lõi',
        formula: 'CFO 4 quý / LNST (loại trừ lãi đánh giá lại cổ phiếu/one-off)',
        healthyRange: '1.0x – 1.5x',
        warningRange: '< 0.7x kéo dài',
      },
      {
        metric: 'ROIC & ROE',
        formula: 'LNST hoạt động / Vốn chủ sở hữu bình quân',
        healthyRange: '14% – 22% ổn định',
        warningRange: '< 9% (hiệu quả sử dụng hạ tầng/vốn thấp)',
      },
      {
        metric: 'Nợ vay ròng / EBITDA',
        formula: '(Tổng nợ vay − Tiền & Tiền gửi) / EBITDA 4 quý',
        healthyRange: '< 2.0x (hoặc dư tiền mặt ròng)',
        warningRange: '> 4.0x khi kim ngạch xuất nhập khẩu chững lại',
      },
      {
        metric: 'P/B (Bảo hiểm/Holding) & EV/EBITDA (Cảng)',
        formula: 'Vốn hóa / VCSH; EV / EBITDA 4 quý',
        healthyRange: 'P/B 1.2x – 1.6x (BRK-B); EV/EBITDA 8x – 12x (Cảng)',
        warningRange: 'EV/EBITDA > 17x khi tăng trưởng sản lượng chậm lại',
      },
    ],
    commonTraps: [
      'Nhìn nhầm LNST của Berkshire Hathaway (BRK-B) hoặc công ty bảo hiểm khi thị trường chứng khoán biến động: chuẩn US GAAP bắt buộc cộng/trừ lãi lỗ chưa bán của danh mục cổ phiếu vào LNST, làm P/E bị méo nặng.',
      'Đánh đồng công ty sở hữu hạ tầng cảng biển nước sâu (có hào kinh tế địa lý, biên gộp 40%+) với doanh nghiệp vận tải biển thuê tàu giao ngay biến động cực mạnh theo giá cước BDI/SCFI.',
      'Quên cộng giá trị phần góp vốn tại cảng liên doanh lớn (như Gemalink) khi định giá EV/EBITDA vì lợi nhuận liên doanh nằm dưới dòng EBIT trong chuẩn VAS.',
      'Trong ngành bảo hiểm, chạy theo tăng trưởng doanh thu phí nhanh bằng cách hạ tiêu chuẩn thẩm định rủi ro — dẫn tới làn sóng lỗ bồi thường sau 1–2 năm.',
    ],
    exampleTickers: ['GMD', 'BRK-B'],
  },
];
