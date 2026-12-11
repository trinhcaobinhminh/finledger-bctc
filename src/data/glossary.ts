import type { GlossaryCategory, GlossaryTerm } from './types';

export const GLOSSARY_CATEGORY_LABELS: Record<GlossaryCategory, string> = {
  valuation: 'Định giá cổ phiếu',
  profitability: 'Hiệu quả & Biên lợi nhuận',
  solvency: 'Sức khỏe tài chính & Đòn bẩy',
  cashflow: 'Dòng tiền & Vốn lưu động',
  sector_special: 'Chỉ số đặc thù ngành',
  market_trading: 'Thị trường & Giao dịch',
};

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  // ===================== 1. VALUATION (11 TERMS) =====================
  {
    id: 'pe',
    term: 'P/E (Hệ số Giá / Lợi nhuận mỗi cổ phần)',
    termEn: 'Price-to-Earnings Ratio',
    shortCode: 'P/E',
    category: 'valuation',
    summary:
      'Số năm nhà đầu tư cần chờ để thu hồi vốn nếu doanh nghiệp giữ nguyên mức lợi nhuận hiện tại.',
    deepExplain:
      'P/E là thước đo định giá phổ biến nhất trên thị trường chứng khoán, cho biết thị trường đang sẵn sàng trả bao nhiêu đồng cho 1 đồng lợi nhuận ròng mà doanh nghiệp tạo ra trong 4 quý gần nhất (TTM). P/E cao có thể do kỳ vọng tăng trưởng mạnh hoặc cổ phiếu đang đắt; P/E thấp có thể là cơ hội hời hoặc cảnh báo lợi nhuận sắp suy giảm.',
    analogy:
      'Bạn mua lại một quán cà phê giá 1 tỷ đồng, mỗi năm quán lãi ròng 200 triệu đồng thì P/E = 1 tỷ / 200 triệu = 5 lần (5 năm hoàn vốn nếu lãi không đổi).',
    formula: 'P/E = Thị giá cổ phiếu / EPS (4 quý gần nhất)',
    exampleVi:
      'Cổ phiếu FPT có thị giá 135.000đ và EPS 4 quý gần nhất đạt 5.400đ → P/E = 135.000 / 5.400 = 25,0 lần.',
    benchmarkGood: '8x – 15x (giá trị / ổn định); 15x – 25x (tăng trưởng chất lượng cao)',
    benchmarkWarn: '> 35x không kèm tăng trưởng cao, hoặc < 4x do lãi bán tài sản 1 lần',
    sectorNote:
      'Không dùng P/E đơn thuần cho nhóm Bất động sản hoặc Thép chu kỳ tại đỉnh lợi nhuận vì dễ rơi vào bẫy P/E ảo.',
    calculatorId: 'valuation',
  },
  {
    id: 'forward-pe',
    term: 'Forward P/E (P/E dự phóng)',
    termEn: 'Forward Price-to-Earnings',
    shortCode: 'Fwd P/E',
    category: 'valuation',
    summary:
      'Định giá cổ phiếu dựa trên lợi nhuận ước tính trong 12 tháng tới thay vì lợi nhuận quá khứ.',
    deepExplain:
      'Giá cổ phiếu luôn phản ánh tương lai. Với những doanh nghiệp sắp đưa nhà máy mới vào vận hành hoặc vừa thoát đáy chu kỳ, P/E quá khứ (Trailing P/E) trông rất cao nhưng Forward P/E lại rất hấp dẫn nếu lợi nhuận năm tới tăng trưởng mạnh.',
    analogy:
      'Thay vì đánh giá giá thuê căn hộ dựa trên tiền thuê năm ngoái khi đường trước nhà đang sửa, bạn định giá dựa trên tiền thuê năm tới khi tuyến metro vừa khai trương.',
    formula: 'Forward P/E = Thị giá hiện tại / EPS dự phóng 4 quý tới',
    exampleVi:
      'Doanh nghiệp thép hiện có Trailing P/E = 28x sau năm khó khăn, nhưng năm tới nhà máy mới chạy nâng EPS lên gấp 3 → Forward P/E chỉ còn 9,3x.',
    benchmarkGood: 'Thấp hơn đáng kể so với Trailing P/E nhờ tăng trưởng lợi nhuận thực chất',
    benchmarkWarn: 'Dựa vào dự phóng quá lạc quan không có cơ sở từ hợp đồng/công suất',
    calculatorId: 'valuation',
  },
  {
    id: 'pb',
    term: 'P/B (Hệ số Giá / Giá trị sổ sách)',
    termEn: 'Price-to-Book Ratio',
    shortCode: 'P/B',
    category: 'valuation',
    summary:
      'Thước đo số lần nhà đầu tư đang trả cao hơn (hoặc thấp hơn) giá trị tài sản ròng kế toán của công ty.',
    deepExplain:
      'P/B so sánh giá thị trường với Giá trị sổ sách trên mỗi cổ phiếu (BVPS). Chỉ số này đặc biệt hữu dụng với các ngành có tài sản tài chính ghi nhận gần với giá trị thị trường như Ngân hàng, Chứng khoán, Bảo hiểm hoặc các doanh nghiệp nặng tài sản ở đáy chu kỳ.',
    analogy:
      'Mua lại một tiệm vàng có tổng số vàng ròng trừ hết nợ trị giá 10 tỷ đồng với giá 13 tỷ đồng → P/B = 1,3 lần.',
    formula: 'P/B = Thị giá cổ phiếu / BVPS = Vốn hóa / Vốn chủ sở hữu công ty mẹ',
    exampleVi:
      'Ngân hàng ACB có BVPS = 18.500đ và thị giá = 25.900đ → P/B = 25.900 / 18.500 = 1,40 lần.',
    benchmarkGood: '0,9x – 1,8x (khi đi kèm ROE bền vững 15–22%)',
    benchmarkWarn: 'P/B < 0,7x kèm ROE âm/lỗ kéo dài (bẫy giá trị) hoặc P/B > 3,0x ở ngân hàng',
    sectorNote:
      'Không có nhiều ý nghĩa với Big Tech Mỹ (AAPL, MSFT, NVDA) do họ chi R&D thẳng vào chi phí và mua lại cổ phiếu quỹ làm sổ sách nhỏ đi.',
    calculatorId: 'valuation',
  },
  {
    id: 'eps',
    term: 'EPS (Lợi nhuận trên mỗi cổ phần)',
    termEn: 'Earnings Per Share',
    shortCode: 'EPS',
    category: 'valuation',
    summary:
      'Phần lợi nhuận sau thuế thực sự tạo ra trên mỗi 1 cổ phiếu đang lưu hành trong kỳ.',
    deepExplain:
      'EPS phản ánh sức kiếm tiền trên từng cổ phần sau khi đã tính tác động của việc tăng vốn hay pha loãng cổ phiếu. Doanh nghiệp có tổng lợi nhuận tăng 20% nhưng phát hành thêm 30% cổ phiếu mới thì EPS thực chất bị sụt giảm, gây thiệt hại cho cổ đông hiện hữu.',
    analogy:
      'Chiếc bánh pizza lợi nhuận lớn hơn nhưng lại cắt thêm nhiều miếng hơn (phát hành cổ phiếu mới) thì phần bánh mỗi người nhận được (EPS) có thể lại bé đi.',
    formula: 'EPS = (LNST cổ đông công ty mẹ − Quỹ khen thưởng phúc lợi) / Số CP lưu hành bình quân',
    exampleVi:
      'Công ty lãi ròng 1.200 tỷ đồng, có 400 triệu cổ phiếu lưu hành → EPS = 1.200 tỷ / 400 triệu = 3.000đ/cổ phiếu.',
    benchmarkGood: 'EPS tăng trưởng đều 15–25%/năm liên tục nhiều năm',
    benchmarkWarn: 'LNST tăng nhưng EPS đi ngang hoặc giảm do pha loãng cổ phiếu',
    sectorNote:
      'Ở Việt Nam, doanh nghiệp hay trích 5–10% LNST vào Quỹ khen thưởng phúc lợi; cần trừ khoản này khi tính EPS chuẩn.',
    calculatorId: 'valuation',
  },
  {
    id: 'bvps',
    term: 'BVPS (Giá trị sổ sách mỗi cổ phần)',
    termEn: 'Book Value Per Share',
    shortCode: 'BVPS',
    category: 'valuation',
    summary:
      'Số tiền tài sản ròng kế toán còn lại trên mỗi cổ phiếu nếu công ty bán toàn bộ tài sản và trả sạch nợ.',
    deepExplain:
      'BVPS đo lường giá trị tích lũy thuộc về cổ đông công ty mẹ trên Bảng Cân đối Kế toán. Với doanh nghiệp khỏe mạnh, BVPS tăng đều qua các năm nhờ giữ lại lợi nhuận sau thuế chưa phân phối để tái đầu tư.',
    analogy:
      'Nếu giải thể một doanh nghiệp, bán hết tài sản theo đúng giá ghi trên sổ sách và trả sạch nợ ngân hàng, số tiền chia đều cho mỗi cổ phiếu chính là BVPS.',
    formula: 'BVPS = Vốn chủ sở hữu (trừ Lợi ích CĐ không kiểm soát) / Số CP đang lưu hành',
    exampleVi:
      'Vốn chủ sở hữu công ty mẹ đạt 20.000 tỷ đồng, có 1 tỷ cổ phiếu lưu hành → BVPS = 20.000đ/cổ phiếu.',
    benchmarkGood: 'Tăng trưởng kép 12–20%/năm cùng với cổ tức tiền mặt đều đặn',
    benchmarkWarn: 'BVPS sụt giảm do lỗ lũy kế hoặc chỉ tăng nhờ phát hành giá cao nhưng ROE thấp',
    calculatorId: 'valuation',
  },
  {
    id: 'peg',
    term: 'Chỉ số PEG (P/E so với Tốc độ tăng trưởng)',
    termEn: 'Price/Earnings-to-Growth Ratio',
    shortCode: 'PEG',
    category: 'valuation',
    summary:
      'Kết nối mức giá hiện tại (P/E) với tốc độ tăng trưởng lợi nhuận (g) để xem cổ phiếu tăng trưởng có bị đắt không.',
    deepExplain:
      'Chỉ số do huyền thoại Peter Lynch phổ biến: một cổ phiếu có P/E = 25x nhưng lợi nhuận tăng trưởng đều 25%/năm (PEG = 1,0) thường rẻ hơn một cổ phiếu P/E = 15x nhưng tăng trưởng chỉ 5%/năm (PEG = 3,0).',
    analogy:
      'So sánh giá hai cầu thủ trẻ: cầu thủ đắt gấp đôi nhưng tốc độ tiến bộ nhanh gấp 4 lần vẫn là món hời.',
    formula: 'PEG = P/E / Tốc độ tăng trưởng EPS kỳ vọng 3–5 năm (% bỏ ký hiệu %)',
    exampleVi:
      'Cổ phiếu công nghệ giao dịch ở P/E = 22x với tốc độ tăng trưởng EPS dài hạn 20%/năm → PEG = 22 / 20 = 1,1 lần.',
    benchmarkGood: 'PEG ≤ 1,0x (rất hấp dẫn); 1,0x – 1,5x (hợp lý cho doanh nghiệp đầu ngành)',
    benchmarkWarn: 'PEG > 2,5x (giá cổ phiếu đã phản ánh quá xa kỳ vọng tương lai)',
    calculatorId: 'valuation',
  },
  {
    id: 'ev',
    term: 'EV (Giá trị doanh nghiệp — Enterprise Value)',
    termEn: 'Enterprise Value',
    shortCode: 'EV',
    category: 'valuation',
    summary:
      'Tổng số tiền thực tế phải bỏ ra để mua đứt toàn bộ doanh nghiệp (bao gồm cả gánh nợ và được hưởng lượng tiền mặt sẵn có).',
    deepExplain:
      'Vốn hóa thị trường (Market Cap) chỉ phản ánh giá trị phần vốn cổ đông. Nếu hai công ty có cùng Vốn hóa 10.000 tỷ nhưng công ty A giữ 3.000 tỷ tiền mặt không nợ, còn công ty B gánh 5.000 tỷ nợ vay, thì mua đứt công ty A thực chất chỉ tốn 7.000 tỷ, còn mua B tốn tới 15.000 tỷ.',
    analogy:
      'Bạn mua một chiếc xe giá 500 triệu (Vốn hóa), nhưng trong cốp xe có sẵn 100 triệu tiền mặt và đi kèm khoản nợ trả góp chưa trả 200 triệu → Chi phí thực bạn phải bỏ ra (EV) là 500 + 200 − 100 = 600 triệu.',
    formula: 'EV = Vốn hóa thị trường + Tổng nợ vay chịu lãi − Tiền & Tiền gửi ngắn hạn',
    exampleVi:
      'Vốn hóa 30.000 tỷ + Tổng nợ vay 8.000 tỷ − Tiền & Tiền gửi 12.000 tỷ → EV = 26.000 tỷ đồng.',
    benchmarkGood: 'EV < Vốn hóa chứng tỏ doanh nghiệp đang dư Tiền mặt ròng',
    benchmarkWarn: 'EV gấp đôi Vốn hóa trở lên do gánh nợ vay nặng nề',
  },
  {
    id: 'ev-ebitda',
    term: 'EV/EBITDA',
    termEn: 'Enterprise Value to EBITDA',
    shortCode: 'EV/EBITDA',
    category: 'valuation',
    summary:
      'Hệ số định giá không bị bóp méo bởi cấu trúc nợ vay, thuế suất và chính sách khấu hao khác nhau giữa các công ty.',
    deepExplain:
      'EV/EBITDA đặc biệt xuất sắc khi định giá các ngành thâm dụng tài sản cố định như Thép, Điện, Cảng biển, Viễn thông hoặc so sánh công ty giữa các quốc gia (Việt Nam vs Mỹ) vốn có chính sách thuế và khấu hao khác nhau.',
    analogy:
      'Đo giá mua trọn gói một nhà máy (EV) so với tổng dòng tiền mặt vận hành trước khấu hao mà nhà máy đó tạo ra mỗi năm (EBITDA).',
    formula: 'EV/EBITDA = Giá trị doanh nghiệp (EV) / EBITDA 4 quý gần nhất',
    exampleVi:
      'Doanh nghiệp cảng biển có EV = 16.000 tỷ, EBITDA 4 quý đạt 2.000 tỷ → EV/EBITDA = 8,0 lần.',
    benchmarkGood: '5,0x – 9,5x cho sản xuất/hạ tầng giữa chu kỳ',
    benchmarkWarn: '> 15x đối với ngành tăng trưởng chậm hoặc thâm dụng vốn bảo trì lớn',
  },
  {
    id: 'ps',
    term: 'P/S (Hệ số Giá / Doanh thu)',
    termEn: 'Price-to-Sales Ratio',
    shortCode: 'P/S',
    category: 'valuation',
    summary:
      'So sánh Vốn hóa thị trường với Tổng doanh thu thuần — hữu ích cho doanh nghiệp công nghệ hoặc bán lẻ đang mở rộng chưa tối ưu lợi nhuận.',
    deepExplain:
      'Khi công ty công nghệ hay bán lẻ đang dồn toàn bộ lợi nhuận gộp tái đầu tư mở rộng tệp khách hàng khiến LNST tạm thời mỏng hoặc âm, P/E không dùng được. Khi đó P/S kết hợp với Biên lợi nhuận gộp giúp đánh giá mức độ hợp lý của định giá.',
    analogy:
      'Định giá một chuỗi siêu thị mới mở dựa trên tổng doanh số bán hàng hàng năm thay vì phần lãi nhỏ còn lại sau khi chi mạnh tiền mở chi nhánh.',
    formula: 'P/S = Vốn hóa thị trường / Doanh thu thuần 4 quý gần nhất',
    exampleVi:
      'Chuỗi bán lẻ có vốn hóa 90.000 tỷ và doanh thu thuần 130.000 tỷ → P/S = 0,69 lần.',
    benchmarkGood: '0,4x – 1,5x (Bán lẻ); 3x – 8x (Phần mềm SaaS biên gộp > 70%)',
    benchmarkWarn: 'P/S > 10x cho công ty có biên gộp thấp dưới 25%',
  },
  {
    id: 'market-cap',
    term: 'Vốn hóa thị trường (Market Cap)',
    termEn: 'Market Capitalization',
    shortCode: 'Market Cap',
    category: 'valuation',
    summary:
      'Tổng giá trị thị trường của 100% số cổ phiếu đang lưu hành của doanh nghiệp tại một thời điểm.',
    deepExplain:
      'Vốn hóa phân loại quy mô doanh nghiệp thành Large-cap (Bluechip đầu ngành), Mid-cap (vừa) và Small-cap (nhỏ). Lưu ý đừng nhầm giữa "giá cổ phiếu cao hay thấp" với "công ty đắt hay rẻ": một cổ phiếu giá 100.000đ nhưng chỉ có 10 triệu cổ phiếu thì vốn hóa chỉ 1.000 tỷ (rất nhỏ), nhỏ hơn nhiều so với cổ phiếu giá 20.000đ nhưng có 5 tỷ cổ phiếu (vốn hóa 100.000 tỷ).',
    analogy:
      'Giá của cả chiếc bánh kem = Giá mỗi lát cắt × Tổng số lát cắt được chia ra.',
    formula: 'Vốn hóa thị trường = Thị giá 1 cổ phiếu × Tổng số cổ phiếu đang lưu hành',
    exampleVi:
      'VCB có 5,589 tỷ cổ phiếu lưu hành nhân thị giá 92.000đ ≈ 514.200 tỷ đồng vốn hóa.',
    benchmarkGood: 'Large-cap thanh khoản cao và minh bạch phù hợp làm nền tảng danh mục',
    benchmarkWarn: 'Small-cap vốn hóa < 500 tỷ dễ bị thao túng thanh khoản',
  },
  {
    id: 'rnav',
    term: 'RNAV (Giá trị tài sản ròng điều chỉnh)',
    termEn: 'Revalued Net Asset Value',
    shortCode: 'RNAV',
    category: 'valuation',
    summary:
      'Giá trị sổ sách được định giá lại theo giá thị trường hiện tại của các quỹ đất, dự án BĐS hoặc khoản đầu tư tài chính.',
    deepExplain:
      'Theo kế toán VAS, quỹ đất mua cách đây 10 năm vẫn ghi nhận trên BCĐKT theo giá vốn lịch sử rất thấp dù giá đất thị trường đã tăng nhiều lần. Các quỹ đầu tư ước tính dòng tiền tương lai của từng dự án cộng tiền mặt trừ nợ vay để ra RNAV thực sự của công ty Bất động sản.',
    analogy:
      'Ngôi nhà bạn mua 2 tỷ từ năm 2012 vẫn ghi trong sổ là 2 tỷ (Book Value), nhưng giá thị trường hiện tại sau khi trừ tiền sửa chữa và nợ thế chấp là 7 tỷ (RNAV).',
    formula: 'RNAV = Giá trị thị trường các dự án + Tiền & Đầu tư tài chính − Tổng nợ vay',
    exampleVi:
      'Công ty BĐS có vốn hóa 15.000 tỷ, tổng RNAV ước tính thận trọng 22.000 tỷ → đang giao dịch ở mức chiết khấu 32% so với RNAV.',
    benchmarkGood: 'Thị giá chiết khấu 25–45% so với RNAV thận trọng (có pháp lý sạch)',
    benchmarkWarn: 'Ước tính RNAV quá tay trên các quỹ đất chưa đền bù giải tỏa',
    sectorNote: 'Là thước đo cốt lõi bên cạnh P/B cho ngành Bất động sản và Tập đoàn đầu tư hạ tầng.',
  },

  // ===================== 2. PROFITABILITY (10 TERMS) =====================
  {
    id: 'roe',
    term: 'ROE (Tỷ suất sinh lời trên Vốn chủ sở hữu)',
    termEn: 'Return on Equity',
    shortCode: 'ROE',
    category: 'profitability',
    summary:
      'Đo lường hiệu suất tạo ra lợi nhuận ròng trên mỗi 100 đồng vốn tự có của cổ đông — chỉ số yêu thích nhất của Warren Buffett.',
    deepExplain:
      'ROE cho biết ban lãnh đạo giỏi đến đâu trong việc sinh lời từ đồng vốn cổ đông góp vào và giữ lại. Nếu doanh nghiệp duy trì ROE = 20%/năm liên tục và giữ lại toàn bộ lợi nhuận để tái đầu tư với cùng hiệu suất, giá trị nội tại công ty sẽ tăng theo cấp số nhân ~20%/năm.',
    analogy:
      'Bạn bỏ 1 tỷ đồng vốn tự có mở cửa hàng, cuối năm lãi ròng 220 triệu đồng → ROE = 22%/năm, cao gấp 3–4 lần gửi tiết kiệm ngân hàng.',
    formula: 'ROE = (Lợi nhuận sau thuế 4 quý / Vốn chủ sở hữu bình quân) × 100%',
    exampleVi:
      'Công ty có VCSH bình quân 25.000 tỷ và LNST 4 quý 5.500 tỷ → ROE = 22,0%.',
    benchmarkGood: '≥ 15% bền vững qua nhiều năm (xuất sắc: 20% – 35%+)',
    benchmarkWarn: '< 10% (kém hiệu quả) hoặc ROE cao vọt chỉ vì vay nợ cực lớn (D/E > 3x)',
    calculatorId: 'dupont',
  },
  {
    id: 'roa',
    term: 'ROA (Tỷ suất sinh lời trên Tổng tài sản)',
    termEn: 'Return on Assets',
    shortCode: 'ROA',
    category: 'profitability',
    summary:
      'Đo lường khả năng sinh lời trên toàn bộ khối tài sản mà doanh nghiệp đang vận hành (bao gồm cả vốn chủ lẫn nợ vay).',
    deepExplain:
      'Nếu ROE có thể được thổi phồng bằng cách đi vay nợ thật nhiều, thì ROA lại lột trần hiệu quả sử dụng tài sản thuần túy. So sánh cặp đôi ROA và ROE giúp bạn phân biệt ngay một công ty kiếm tiền nhờ năng lực vận hành giỏi hay nhờ liều lĩnh dùng đòn bẩy nợ.',
    analogy:
      'Hai tài xế chạy cùng một dòng xe trị giá 1 tỷ (Tổng tài sản): người tạo ra 150 triệu/năm (ROA 15%) rõ ràng giỏi hơn người chỉ tạo ra 30 triệu/năm (ROA 3%), bất kể ai vay ngân hàng mua xe nhiều hơn.',
    formula: 'ROA = (Lợi nhuận sau thuế 4 quý / Tổng tài sản bình quân) × 100%',
    exampleVi:
      'Doanh nghiệp phi tài chính có Tổng tài sản 40.000 tỷ và LNST 4.800 tỷ → ROA = 12,0%.',
    benchmarkGood: '≥ 8% – 15%+ (phi tài chính); ≥ 1,4% – 2,2%+ (Ngân hàng)',
    benchmarkWarn: '< 3% (phi tài chính) hoặc < 0,7% (Ngân hàng)',
    sectorNote:
      'Ngân hàng luôn có ROA rất thấp (1–2,2%) do đặc thù huy động tiền gửi làm đòn bẩy tài sản lớn gấp 10–14 lần vốn chủ.',
    calculatorId: 'dupont',
  },
  {
    id: 'dupont',
    term: 'Mô hình DuPont (Phân tích 3 nhân tố của ROE)',
    termEn: 'DuPont Analysis',
    shortCode: 'DuPont',
    category: 'profitability',
    summary:
      'Tách ROE thành 3 động cơ rõ rệt: Biên lợi nhuận ròng × Vòng quay tài sản × Đòn bẩy tài chính.',
    deepExplain:
      'Thay vì nhìn ROE như một con số đơn lẻ, DuPont cho thấy CON ĐƯỜNG tạo ra ROE: (1) Bán hàng lãi dày (Biên ròng cao — kiểu phần mềm/xa xỉ); (2) Quay vòng hàng nhanh (Vòng quay tài sản cao — kiểu bán lẻ/siêu thị); hay (3) Dùng nhiều nợ (Đòn bẩy cao — kiểu ngân hàng/BĐS).',
    analogy:
      'Cùng đạt mục tiêu kiếm 300 triệu/năm, một nhà hàng hạng sang nhờ lãi cao từng món (Biên ròng), một quán cơm bình dân nhờ bán nghìn suất/ngày (Vòng quay), còn một người buôn đất nhờ vay vốn lớn (Đòn bẩy).',
    formula: 'ROE = (LNST / Doanh thu) × (Doanh thu / Tổng tài sản) × (Tổng tài sản / VCSH)',
    exampleVi:
      'Biên ròng 10% × Vòng quay tài sản 1,5 lần × Đòn bẩy 1,6 lần → ROE = 10% × 1,5 × 1,6 = 24%.',
    benchmarkGood: 'ROE cao đến từ Biên ròng hoặc Vòng quay tài sản cải thiện dần',
    benchmarkWarn: 'ROE tăng hoàn toàn do Đòn bẩy tài chính tăng vọt trong khi Biên ròng giảm',
    calculatorId: 'dupont',
  },
  {
    id: 'roic',
    term: 'ROIC (Tỷ suất sinh lời trên Vốn đầu tư)',
    termEn: 'Return on Invested Capital',
    shortCode: 'ROIC',
    category: 'profitability',
    summary:
      'Thước đo chuẩn mực nhất hiệu suất sinh lời trên cả vốn chủ sở hữu lẫn nợ vay thực sự dùng cho kinh doanh (loại trừ tiền mặt nhàn rỗi).',
    deepExplain:
      'ROIC là chỉ số tối thượng của Charlie Munger. Nếu một doanh nghiệp có ROIC đạt 22% trong khi chi phí vốn (WACC) chỉ khoảng 10%, mỗi đồng vốn tái đầu tư vào công việc kinh doanh sẽ tạo ra giá trị gia tăng khổng lồ cho cổ đông dài hạn.',
    analogy:
      'Đo xem trên mỗi 100 đồng tiền vốn thực tế (cả tiền nhà lẫn tiền vay ngân hàng) đổ vào xây máy móc nhà xưởng, sau khi trừ thuế công ty thu về được bao nhiêu đồng lãi vận hành mỗi năm.',
    formula: 'ROIC = NOPAT / (Tổng nợ vay + Vốn chủ sở hữu − Tiền & Tiền gửi ngắn hạn)',
    exampleVi:
      'Công ty có EBIT sau thuế (NOPAT) 3.000 tỷ trên lượng vốn đầu tư ròng 12.500 tỷ → ROIC = 24,0%.',
    benchmarkGood: '≥ 15% – 25%+ ổn định qua nhiều năm',
    benchmarkWarn: 'ROIC < 8% (thấp hơn chi phí vốn vay ngân hàng — càng mở rộng càng phá hủy giá trị)',
  },
  {
    id: 'gross-margin',
    term: 'Biên lợi nhuận gộp (Gross Margin)',
    termEn: 'Gross Profit Margin',
    shortCode: 'Biên gộp',
    category: 'profitability',
    summary:
      'Phần trăm doanh thu còn lại sau khi trừ trực tiếp giá vốn sản xuất hoặc nhập hàng hóa.',
    deepExplain:
      'Biên lợi nhuận gộp phản ánh sức mạnh thương hiệu, công nghệ độc quyền và quyền lực định giá trước khách hàng. Biên gộp cao và ổn định giúp doanh nghiệp có vùng đệm lớn để vượt qua giai đoạn chi phí vận hành hoặc lãi vay tăng cao.',
    analogy:
      'Bán một ly trà sữa giá 50.000đ, tiền trà, sữa, ly hết 15.000đ → Lãi gộp 35.000đ, tức Biên lợi nhuận gộp = 70%.',
    formula: 'Biên gộp (%) = (Lợi nhuận gộp / Doanh thu thuần) × 100%',
    exampleVi:
      'Doanh thu thuần 10.000 tỷ, Giá vốn 6.200 tỷ → Lãi gộp 3.800 tỷ → Biên gộp = 38,0%.',
    benchmarkGood: '30% – 75% (Phần mềm, FMCG, Cảng biển); 18% – 28% (Bán lẻ, Sản xuất tốt)',
    benchmarkWarn: 'Giảm liên tục ≥ 3 điểm phần trăm qua các quý do giảm giá xả hàng',
    calculatorId: 'margins',
  },
  {
    id: 'ebit-margin',
    term: 'Biên lợi nhuận hoạt động (EBIT Margin)',
    termEn: 'Operating Profit Margin',
    shortCode: 'Biên EBIT',
    category: 'profitability',
    summary:
      'Phần trăm doanh thu thực sự biến thành lợi nhuận kinh doanh cốt lõi sau khi trừ cả giá vốn lẫn chi phí bán hàng và quản lý.',
    deepExplain:
      'Biên EBIT đánh giá toàn diện cả lợi thế sản xuất lẫn sự tinh gọn của bộ máy bán hàng và quản lý văn phòng, đồng thời chưa bị nhiễu bởi cách doanh nghiệp vay nợ nhiều hay ít.',
    analogy:
      'Sau khi trừ cả tiền nguyên liệu làm trà sữa lẫn tiền thuê mặt bằng, lương nhân viên pha chế và quảng cáo, trên 100 đồng doanh thu còn lại bao nhiêu đồng lãi vận hành quán.',
    formula: 'Biên EBIT (%) = (EBIT / Doanh thu thuần) × 100%',
    exampleVi:
      'Doanh thu 20.000 tỷ, Lãi gộp 6.000 tỷ, CP bán hàng & QLDN 2.800 tỷ → EBIT 3.200 tỷ → Biên EBIT = 16,0%.',
    benchmarkGood: '12% – 25% (Sản xuất/CNTT tốt); 25% – 45% (Big Tech phần mềm/bán dẫn)',
    benchmarkWarn: '< 5% (dễ chuyển sang lỗ ròng khi chi phí lãi vay tăng)',
    calculatorId: 'margins',
  },
  {
    id: 'net-margin',
    term: 'Biên lợi nhuận ròng (Biên ròng)',
    termEn: 'Net Profit Margin',
    shortCode: 'Biên ròng',
    category: 'profitability',
    summary:
      'Con số cuối cùng: từ 100 đồng doanh thu, doanh nghiệp thực sự giữ lại được bao nhiêu đồng lợi nhuận sau thuế.',
    deepExplain:
      'Biên ròng kết hợp hiệu quả kinh doanh cốt lõi, gánh nặng chi phí tài chính (lãi vay, tỷ giá), thu nhập khác và thuế TNDN. Theo dõi chênh lệch giữa Biên gộp và Biên ròng cho biết tiền có bị "rò rỉ" quá nhiều ở khâu quảng cáo hay trả lãi vay không.',
    analogy:
      'Doanh thu cuối tháng của cửa hàng đạt 100 triệu, sau khi trả tiền hàng, nhân viên, mặt bằng, lãi ngân hàng và thuế còn đút túi 12 triệu → Biên ròng = 12%.',
    formula: 'Biên ròng (%) = (Lợi nhuận sau thuế / Doanh thu thuần) × 100%',
    exampleVi:
      'Doanh thu thuần 15.000 tỷ, LNST 2.100 tỷ → Biên ròng = 14,0%.',
    benchmarkGood: '≥ 10% – 25% (tùy ngành); Bán lẻ điện máy đạt 3% – 6% đã rất tốt',
    benchmarkWarn: '< 2% hoặc trồi sụt thất thường do phụ thuộc lợi nhuận khác',
    calculatorId: 'margins',
  },
  {
    id: 'ebit',
    term: 'EBIT (Lợi nhuận trước lãi vay và thuế)',
    termEn: 'Earnings Before Interest and Taxes',
    shortCode: 'EBIT',
    category: 'profitability',
    summary:
      'Lợi nhuận thuần từ hoạt động sản xuất kinh doanh cốt lõi trước khi tính đến gánh nặng trả lãi vay và thuế thu nhập.',
    deepExplain:
      'EBIT (tương đương Lợi nhuận thuần từ HĐKD cộng ngược Chi phí lãi vay và loại bỏ thu nhập tài chính/bất thường) là mẫu số chuẩn để đánh giá sức khỏe trả lãi vay (ICR) và hiệu quả vận hành lõi của công ty.',
    analogy:
      'Lãi làm ra từ bản thân cửa hàng trước khi tính xem chủ quán có phải đi vay ngân hàng đóng lãi hay đóng thuế thu nhập bao nhiêu.',
    formula: 'EBIT = Lợi nhuận trước thuế + Chi phí lãi vay (hoặc Lãi gộp − CPBH − CPQLDN)',
    exampleVi:
      'Công ty báo LNTT 2.200 tỷ và đã trả Chi phí lãi vay 300 tỷ → EBIT ≈ 2.500 tỷ đồng.',
    benchmarkGood: 'Tăng trưởng đều cùng doanh thu và lớn gấp ≥ 3–4 lần chi phí lãi vay',
    benchmarkWarn: 'EBIT < Chi phí lãi vay (hoạt động cốt lõi không đủ trả lãi ngân hàng)',
  },
  {
    id: 'ebitda',
    term: 'EBITDA (Lợi nhuận trước lãi vay, thuế & khấu hao)',
    termEn: 'Earnings Before Interest, Taxes, Depreciation & Amortization',
    shortCode: 'EBITDA',
    category: 'profitability',
    summary:
      'Thước đo dòng tiền vận hành xấp xỉ trước khi trừ khấu hao tài sản cố định, lãi vay và thuế.',
    deepExplain:
      'EBITDA cộng lại Khấu hao (vốn không làm mất tiền mặt trong kỳ) vào EBIT. Nó rất phổ biến trong định giá các ngành đầu tư hạ tầng nặng (nhà máy thép, điện, cảng biển, viễn thông), nhưng không được nhầm EBITDA với FCF vì máy móc vẫn hỏng dần và cần tiền tái đầu tư.',
    analogy:
      'Tổng tiền mặt một chiếc xe khách thu về sau khi trừ tiền xăng và lương tài xế, nhưng chưa trừ tiền tiết kiệm để 5 năm nữa mua xe mới thay thế.',
    formula: 'EBITDA = EBIT + Khấu hao Tài sản cố định & Lợi thế thương mại',
    exampleVi:
      'EBIT 4.000 tỷ + Khấu hao trong kỳ 1.800 tỷ → EBITDA = 5.800 tỷ đồng.',
    benchmarkGood: 'Biên EBITDA ổn định cao (> 20–35% với sản xuất/hạ tầng)',
    benchmarkWarn: 'Dùng EBITDA che giấu lỗ thực tế ở công ty có máy móc nhanh lỗi thời phải thay liên tục',
  },
  {
    id: 'operating-leverage',
    term: 'Đòn bẩy hoạt động (Operating Leverage)',
    termEn: 'Operating Leverage',
    shortCode: 'OL',
    category: 'profitability',
    summary:
      'Hiệu ứng khuếch đại lợi nhuận khi doanh thu tăng vượt điểm hòa vốn ở doanh nghiệp có chi phí cố định lớn.',
    deepExplain:
      'Một nhà máy thép, nhà máy điện hay công ty phần mềm SaaS có chi phí cố định (khấu hao, lương kỹ sư nền tảng) gần như không đổi. Khi sản lượng vượt điểm hòa vốn, mỗi đơn vị doanh thu tăng thêm hầu như chảy thẳng xuống Lợi nhuận ròng — khiến lợi nhuận tăng gấp 3–5 lần tốc độ tăng doanh thu.',
    analogy:
      'Chuyến bay có chi phí cố định 100 triệu cho 100 ghế (hòa vốn ở ghế thứ 80). Từ khách thứ 81 trở đi, hầu hết tiền vé đều biến thành lợi nhuận ròng; nhưng nếu chỉ bán được 50 ghế thì lỗ nặng.',
    formula: 'Độ lớn Đòn bẩy hoạt động = % Thay đổi EBIT / % Thay đổi Doanh thu',
    exampleVi:
      'Hãng phần mềm doanh thu tăng 20%, chi phí cố định giữ nguyên giúp EBIT tăng tới 45%.',
    benchmarkGood: 'Phát huy mạnh mẽ trong pha mở rộng doanh thu và lấp đầy công suất mới',
    benchmarkWarn: 'Trở thành "con dao hai lưỡi" kéo lợi nhuận rơi tự do khi doanh thu sụt giảm',
  },

  // ===================== 3. SOLVENCY & LEVERAGE (10 TERMS) =====================
  {
    id: 'debt-to-equity',
    term: 'Hệ số Nợ vay / Vốn chủ sở hữu (D/E)',
    termEn: 'Debt-to-Equity Ratio',
    shortCode: 'D/E',
    category: 'solvency',
    summary:
      'Đo lường tỷ lệ giữa nợ vay chịu lãi so với vốn tự có của cổ đông để đánh giá mức độ an toàn cấu trúc vốn.',
    deepExplain:
      'Trong phân tích thực chiến, chỉ nên đưa "Nợ vay ngắn hạn + Nợ vay dài hạn chịu lãi" vào tử số thay vì toàn bộ Nợ phải trả (vốn gồm cả Phải trả người bán và Người mua trả tiền trước miễn phí). D/E càng cao thì rủi ro tài chính khi lãi suất tăng hoặc suy thoái càng lớn.',
    analogy:
      'Nếu bạn có 1 tỷ vốn tự có và vay ngân hàng 500 triệu làm ăn thì D/E = 0,5x (rất ung dung); nếu vay tới 3 tỷ thì D/E = 3,0x (chỉ cần kinh doanh trục trặc nhẹ là mất cân đối).',
    formula: 'D/E = (Vay ngắn hạn + Vay dài hạn) / Vốn chủ sở hữu',
    exampleVi:
      'Doanh nghiệp có Vay ngắn hạn 2.000 tỷ, Vay dài hạn 4.000 tỷ và VCSH 12.000 tỷ → D/E = 6.000 / 12.000 = 0,50 lần.',
    benchmarkGood: '< 0,6x – 0,8x (phi tài chính rất an toàn)',
    benchmarkWarn: '> 1,5x (công nghiệp/BĐS) kèm dòng tiền yếu',
    sectorNote:
      'Không áp dụng công thức D/E thông thường cho Ngân hàng và Bảo hiểm vì tiền gửi khách hàng/dự phòng phí là nguyên liệu kinh doanh cốt lõi.',
  },
  {
    id: 'net-debt-ebitda',
    term: 'Nợ vay ròng / EBITDA',
    termEn: 'Net Debt to EBITDA',
    shortCode: 'Net Debt/EBITDA',
    category: 'solvency',
    summary:
      'Cho biết doanh nghiệp cần bao nhiêu năm tạo EBITDA để trả sạch toàn bộ nợ vay ròng hiện tại.',
    deepExplain:
      'Các tổ chức xếp hạng tín nhiệm quốc tế coi Nợ ròng / EBITDA là chuẩn mực đánh giá khả năng trả nợ dài hạn. Nó gắn trực tiếp quy mô nợ (trừ đi tiền mặt có sẵn) với năng lực kiếm tiền thực tế của doanh nghiệp thay vì chỉ nhìn vốn sổ sách.',
    analogy:
      'Bạn nợ ròng 600 triệu sau khi trừ tiền tiết kiệm, mỗi năm làm ra thu nhập gộp trước khấu hao 200 triệu → Cần 3 năm làm việc toàn lực để trả hết nợ.',
    formula: 'Nợ ròng / EBITDA = (Tổng nợ vay − Tiền & Tiền gửi ngắn hạn) / EBITDA 4 quý',
    exampleVi:
      'Nợ vay 10.000 tỷ, Tiền mặt 3.000 tỷ → Nợ ròng 7.000 tỷ; EBITDA 3.500 tỷ/năm → Net Debt / EBITDA = 2,0 năm.',
    benchmarkGood: '< 2,0x (hoặc số âm khi công ty dư Tiền mặt ròng)',
    benchmarkWarn: '> 3,5x – 4,0x (áp lực trả nợ lớn, dễ bị hạ bậc tín nhiệm)',
  },
  {
    id: 'current-ratio',
    term: 'Hệ số thanh toán hiện hành (Current Ratio)',
    termEn: 'Current Ratio',
    shortCode: 'Current Ratio',
    category: 'solvency',
    summary:
      'So sánh Tài sản ngắn hạn với Nợ ngắn hạn để kiểm tra khả năng trả hết các nghĩa vụ trong 12 tháng tới.',
    deepExplain:
      'Current Ratio < 1,0x cảnh báo doanh nghiệp có thể đang dùng nợ ngắn hạn tài trợ cho tài sản dài hạn, dễ rơi vào thiếu hụt thanh khoản đột ngột nếu ngân hàng không cho đảo nợ. Tuy nhiên nếu quá cao (> 4–5x) do ứ đọng hàng tồn kho hoặc phải thu khó đòi thì cũng không hẳn là tốt.',
    analogy:
      'Tổng tiền mặt, hàng hóa và hóa đơn sắp thu trong năm nay có đủ lớn để trả các khoản nợ đến hạn trong 12 tháng tới hay không.',
    formula: 'Current Ratio = Tài sản ngắn hạn (Mã 100) / Nợ ngắn hạn (Mã 310)',
    exampleVi:
      'Tài sản ngắn hạn 18.000 tỷ, Nợ ngắn hạn 10.000 tỷ → Current Ratio = 1,80 lần.',
    benchmarkGood: '1,3x – 2,5x',
    benchmarkWarn: '< 1,0x (nguy cơ mất cân đối thanh khoản ngắn hạn)',
  },
  {
    id: 'quick-ratio',
    term: 'Hệ số thanh toán nhanh (Quick Ratio)',
    termEn: 'Quick Ratio / Acid-Test Ratio',
    shortCode: 'Quick Ratio',
    category: 'solvency',
    summary:
      'Phép thử thanh khoản khắt khe hơn Current Ratio bằng cách loại bỏ Hàng tồn kho ra khỏi Tài sản ngắn hạn.',
    deepExplain:
      'Trong khủng hoảng, Hàng tồn kho (như quỹ đất BĐS hoặc hàng thời trang lỗi mốt) rất khó bán nhanh thành tiền mặt ngay. Quick Ratio đo khả năng trả nợ ngắn hạn chỉ bằng Tiền, Tiền gửi và Phải thu ngắn hạn.',
    analogy:
      'Khi cần trả gấp khoản nợ trong tuần này mà chưa kịp bán hết hàng trong kho, lượng tiền mặt và khoản sắp thu có đủ gánh vác không?',
    formula: 'Quick Ratio = (Tài sản ngắn hạn − Hàng tồn kho) / Nợ ngắn hạn',
    exampleVi:
      'Tài sản ngắn hạn 18.000 tỷ, Hàng tồn kho 7.000 tỷ, Nợ ngắn hạn 10.000 tỷ → Quick Ratio = (18.000 − 7.000) / 10.000 = 1,10 lần.',
    benchmarkGood: '≥ 1,0x',
    benchmarkWarn: '< 0,6x (quá phụ thuộc vào việc bán nhanh hàng tồn kho để trả nợ)',
  },
  {
    id: 'icr',
    term: 'Hệ số thanh toán lãi vay (ICR)',
    termEn: 'Interest Coverage Ratio',
    shortCode: 'ICR',
    category: 'solvency',
    summary:
      'Đo xem lợi nhuận kinh doanh (EBIT) lớn gấp bao nhiêu lần chi phí lãi vay phải trả mỗi kỳ.',
    deepExplain:
      'Lãi vay là chi phí cứng không thể khất nợ dù doanh nghiệp có bán được hàng hay không. ICR cho bạn biết biên độ an toàn trước rủi ro lãi suất: ICR = 1,2x nghĩa là công ty gần như làm thuê cho ngân hàng.',
    analogy:
      'Thu nhập hàng tháng của bạn là 40 triệu, tiền trả lãi vay mua nhà là 8 triệu → Hệ số thanh toán lãi vay = 5 lần (dễ thở).',
    formula: 'ICR = EBIT 4 quý / Chi phí lãi vay 4 quý',
    exampleVi:
      'EBIT 4 quý đạt 3.600 tỷ, Chi phí lãi vay 600 tỷ → ICR = 6,0 lần.',
    benchmarkGood: '≥ 4,0x (rất an toàn > 8,0x)',
    benchmarkWarn: '< 2,0x (rủi ro phá sản hoặc lỗ nặng nếu lãi suất tăng)',
  },
  {
    id: 'net-cash',
    term: 'Tiền mặt ròng (Net Cash)',
    termEn: 'Net Cash',
    shortCode: 'Net Cash',
    category: 'solvency',
    summary:
      'Phần tiền mặt & tiền gửi còn dư dả sau khi lấy toàn bộ tiền mặt trừ hết mọi khoản nợ vay chịu lãi.',
    deepExplain:
      'Doanh nghiệp có Tiền mặt ròng dương lớn vừa miễn nhiễm với bão lãi suất, vừa nhận lãi tiền gửi ổn định hàng quý, đồng thời có đủ "đạn dược" để thâu tóm đối thủ hoặc chia cổ tức cao trong giai đoạn kinh tế khó khăn.',
    analogy:
      'Bạn có 500 triệu gửi tiết kiệm trong ngân hàng và chỉ nợ 100 triệu → Tiền mặt ròng là +400 triệu đồng.',
    formula: 'Tiền mặt ròng = (Tiền & TĐ tiền + Đầu tư TC ngắn hạn) − (Vay ngắn hạn + Vay dài hạn)',
    exampleVi:
      'FPT hoặc GAS thường nắm giữ hàng chục nghìn tỷ tiền gửi vượt xa tổng dư nợ vay, tạo trạng thái Tiền mặt ròng dương lớn.',
    benchmarkGood: 'Tiền mặt ròng > 0 (đặc biệt hấp dẫn nếu chiếm > 20–30% Vốn hóa)',
    benchmarkWarn: 'Nợ vay ròng quá lớn gấp nhiều lần dòng tiền CFO hàng năm',
  },
  {
    id: 'financial-leverage',
    term: 'Đòn bẩy tài chính (Financial Leverage)',
    termEn: 'Equity Multiplier / Financial Leverage',
    shortCode: 'TS/VCSH',
    category: 'solvency',
    summary:
      'Tỷ số giữa Tổng tài sản và Vốn chủ sở hữu — nhân tố thứ ba trong mô hình DuPont phản ánh mức độ dùng vốn bên ngoài.',
    deepExplain:
      'Đòn bẩy tài chính giống như kính lúp phóng đại: khi lợi suất sinh lời tài sản (ROA) cao hơn lãi suất vay, đòn bẩy giúp khuếch đại ROE lên gấp bội; nhưng khi kinh doanh đi xuống, đòn bẩy cũng phóng đại tốc độ lỗ của vốn chủ sở hữu.',
    analogy:
      'Cầm 1 tỷ tự có đi buôn bất động sản: nếu dùng đòn bẩy 2x (mua lô đất 2 tỷ) và đất tăng 20%, bạn lãi 40% trên vốn tự có; nhưng nếu đất giảm 20%, bạn mất 40% vốn.',
    formula: 'Đòn bẩy tài chính = Tổng tài sản / Vốn chủ sở hữu',
    exampleVi:
      'Tổng tài sản 30.000 tỷ, VCSH 15.000 tỷ → Đòn bẩy tài chính = 2,0 lần.',
    benchmarkGood: '1,3x – 2,2x (nhóm phi tài chính lành mạnh)',
    benchmarkWarn: '> 3,5x (nhóm phi tài chính — ngoại trừ doanh nghiệp có nhiều tiền khách trả trước)',
    calculatorId: 'dupont',
  },
  {
    id: 'goodwill',
    term: 'Lợi thế thương mại (Goodwill)',
    termEn: 'Goodwill',
    shortCode: 'Goodwill',
    category: 'solvency',
    summary:
      'Phần tiền chênh lệch trả cao hơn giá trị tài sản ròng hợp lý khi doanh nghiệp đi mua lại (M&A) một công ty khác.',
    deepExplain:
      'Lưu ý khác biệt quan trọng: theo chuẩn VAS Việt Nam, Lợi thế thương mại bị phân bổ trừ dần vào chi phí quản lý doanh nghiệp trong tối đa 10 năm; còn theo chuẩn US GAAP, Goodwill nằm yên trên BCĐKT cho tới khi hoạt động kinh doanh suy yếu mới phải trích lập giảm giá (Impairment) một cục.',
    analogy:
      'Mua lại một tiệm phở có nồi niêu bàn ghế trị giá 200 triệu với giá 1 tỷ vì thương hiệu đông khách → 800 triệu trả thêm cho thương hiệu là Lợi thế thương mại.',
    formula: 'Goodwill = Giá mua công ty con − Giá trị hợp lý tài sản thuần nhận về',
    exampleVi:
      'Một tập đoàn chi 2.500 tỷ mua lại chuỗi bán lẻ có tài sản ròng 1.500 tỷ → Ghi nhận 1.000 tỷ Goodwill, mỗi năm phân bổ 100 tỷ vào chi phí (VAS).',
    benchmarkGood: 'Chiếm < 10–15% Vốn chủ sở hữu và mảng M&A tạo dòng tiền vượt kỳ vọng',
    benchmarkWarn: 'Goodwill chiếm > 35–50% VCSH sau các thương vụ M&A đắt đỏ không sinh lời',
  },
  {
    id: 'nci',
    term: 'Lợi ích cổ đông không kiểm soát (NCI)',
    termEn: 'Non-Controlling Interest / Minority Interest',
    shortCode: 'NCI',
    category: 'solvency',
    summary:
      'Phần tài sản và lợi nhuận tại các công ty con không thuộc về cổ đông công ty mẹ mà thuộc về các cổ đông góp vốn khác.',
    deepExplain:
      'Khi công ty mẹ sở hữu 60% công ty con, chuẩn kế toán bắt buộc hợp nhất 100% doanh thu, tài sản và lợi nhuận của công ty con vào BCTC hợp nhất rồi tách riêng 40% còn lại vào dòng NCI. Khi tính EPS, P/E hay BVPS, phải luôn lấy phần "thuộc về cổ đông công ty mẹ".',
    analogy:
      'Bạn góp 60% vốn mở siêu thị cùng đối tác (40%). Doanh thu cả siêu thị là 10 tỷ, lãi 1 tỷ — nhưng phần lãi thực sự của riêng bạn chỉ là 600 triệu, còn 400 triệu là NCI.',
    formula: 'LNST công ty mẹ = Tổng LNST hợp nhất − Lợi ích cổ đông không kiểm soát',
    exampleVi:
      'BCTC hợp nhất báo LNST 5.000 tỷ nhưng NCI hưởng 1.200 tỷ → Cổ đông công ty mẹ chỉ được hưởng 3.800 tỷ để tính EPS.',
    benchmarkGood: 'Tỷ lệ NCI thấp và minh bạch tại các công ty con trọng yếu',
    benchmarkWarn: 'Công ty mẹ nắm tỷ lệ thấp tại các "gà đẻ trứng vàng" khiến lợi nhuận hợp nhất bị chia sẻ phần lớn ra ngoài',
  },
  {
    id: 'equity-capital',
    term: 'Vốn chủ sở hữu & Thặng dư vốn cổ phần',
    termEn: 'Shareholders’ Equity & Share Premium',
    shortCode: 'VCSH',
    category: 'solvency',
    summary:
      'Tấm đệm tài chính cuối cùng thuộc về cổ đông — bao gồm vốn góp mệnh giá, tiền bán cổ phần giá cao và lãi tích lũy qua nhiều năm.',
    deepExplain:
      'Trên BCTC Việt Nam, mỗi cổ phiếu luôn có mệnh giá cố định 10.000đ ghi vào "Vốn góp của chủ sở hữu" (Mã 411). Nếu công ty phát hành tăng vốn bán được giá 25.000đ/cp, 10.000đ vào Vốn góp và 15.000đ chênh lệch chảy vào "Thặng dư vốn cổ phần" (Mã 412).',
    analogy:
      'Số tiền vốn thực sự bạn bỏ ra làm ăn cộng với tiền lãi chưa rút ra tiêu qua các năm — là cái phao bảo vệ doanh nghiệp trước thua lỗ.',
    formula: 'Vốn chủ sở hữu = Tổng Tài sản − Tổng Nợ phải trả',
    exampleVi:
      'Công ty có 100 triệu cổ phiếu → Vốn góp = 1.000 tỷ; cộng Thặng dư 500 tỷ và LNST chưa phân phối 2.500 tỷ → VCSH = 4.000 tỷ.',
    benchmarkGood: 'VCSH tăng trưởng đều chủ yếu từ LNST chưa phân phối tích lũy tự thân',
    benchmarkWarn: 'Lợi nhuận sau thuế chưa phân phối âm kéo dài (lỗ lũy kế ăn mòn vốn góp)',
  },

  // ===================== 4. CASH FLOW & WORKING CAPITAL (10 TERMS) =====================
  {
    id: 'cfo',
    term: 'CFO (Lưu chuyển tiền từ Hoạt động kinh doanh)',
    termEn: 'Operating Cash Flow',
    shortCode: 'CFO',
    category: 'cashflow',
    summary:
      'Lượng tiền mặt thực tế chảy vào két sắt từ việc bán hàng hóa/dịch vụ cốt lõi sau khi trừ tiền mua hàng, lương, thuế và lãi vay.',
    deepExplain:
      'CFO là chỉ số khó làm giả nhất trên toàn bộ BCTC. Một doanh nghiệp có thể ghi nhận doanh thu và lãi kế toán bằng cách bán chịu cho khách hàng, nhưng CFO sẽ lập tức vạch trần nếu tiền thật không về tài khoản ngân hàng.',
    analogy:
      'Cuối tháng mở két sắt kiểm tra xem tiền bán hàng thực thu trừ hết tiền nhập hàng, lương nhân viên và điện nước còn dôi ra bao nhiêu tiền mặt.',
    formula: 'CFO = LNTT + Khấu hao ± Biến động Vốn lưu động − Thuế & Lãi vay đã nộp',
    exampleVi:
      'Công ty báo LNST 2.000 tỷ, Khấu hao 800 tỷ và kiểm soát tốt công nợ giúp CFO đạt +2.650 tỷ đồng.',
    benchmarkGood: 'CFO dương ổn định qua các năm và tương đương hoặc cao hơn LNST',
    benchmarkWarn: 'CFO âm liên tục 3–4 năm trong khi báo cáo KQKD vẫn lãi lớn',
  },
  {
    id: 'cfi',
    term: 'CFI (Lưu chuyển tiền từ Hoạt động đầu tư)',
    termEn: 'Investing Cash Flow',
    shortCode: 'CFI',
    category: 'cashflow',
    summary:
      'Dòng tiền chi ra để xây nhà máy/mua máy móc (CapEx), gửi tiết kiệm dài hơn 3 tháng hoặc thu tiền từ thanh lý tài sản & nhận cổ tức.',
    deepExplain:
      'Ở các doanh nghiệp khỏe mạnh đang mở rộng công suất, CFI thường mang DẤU ÂM vì công ty dùng tiền mặt kiếm được (CFO) để xây dựng nhà xưởng mới hoặc gửi ngân hàng sinh lãi. Ngược lại, CFI dương liên tục có thể do công ty phải bán tháo nhà máy/công ty con để cứu dòng tiền.',
    analogy:
      'Số tiền bạn rút ra để mua thêm máy móc mở chi nhánh thứ hai (CFI âm) hoặc tiền thu về khi bán bớt căn nhà cũ (CFI dương).',
    formula: 'CFI = (−) Chi mua sắm TSCĐ + (−) Chi gửi tiết kiệm/cho vay + Thu thanh lý & Lãi/Cổ tức nhận được',
    exampleVi:
      'HPG chi 18.000 tỷ xây khu liên hợp mới trong năm làm CFI âm 17.200 tỷ — đầu tư mở rộng năng lực tương lai.',
    benchmarkGood: 'CFI âm vừa phải tài trợ bằng CFO nội tại cho các dự án mở rộng hiệu quả',
    benchmarkWarn: 'CFI dương lớn liên tiếp do bán tài sản cốt lõi để bù lỗ kinh doanh',
  },
  {
    id: 'cff',
    term: 'CFF (Lưu chuyển tiền từ Hoạt động tài chính)',
    termEn: 'Financing Cash Flow',
    shortCode: 'CFF',
    category: 'cashflow',
    summary:
      'Dòng tiền giao dịch với chủ nợ và cổ đông: đi vay, phát hành cổ phiếu (dương) và trả nợ gốc, trả cổ tức tiền mặt, mua cổ phiếu quỹ (âm).',
    deepExplain:
      'CFF âm ở các tập đoàn trưởng thành như VNM, FPT hay AAPL là dấu hiệu rất tích cực: họ không cần vay thêm hay xin tiền cổ đông, mà dùng tiền thừa để trả bớt nợ gốc và chia cổ tức/mua lại cổ phiếu cho cổ đông.',
    analogy:
      'Tiền bạn vay thêm ngân hàng đầu năm (CFF dương), trừ đi tiền bạn trả nợ gốc cuối năm và chia lãi cho các cổ đông góp vốn (CFF âm).',
    formula: 'CFF = Tiền phát hành CP & Đi vay mới − Tiền trả nợ gốc vay − Cổ tức tiền mặt đã trả',
    exampleVi:
      'Doanh nghiệp trả bớt 1.500 tỷ nợ vay và chia 1.200 tỷ cổ tức tiền mặt → CFF = −2.700 tỷ đồng.',
    benchmarkGood: 'CFF âm đều đặn do trả nợ và chia cổ tức tiền mặt từ nguồn CFO dồi dào',
    benchmarkWarn: 'CFF dương lớn liên tục để bù đắp cho CFO âm (lấy nợ mới nuôi hoạt động lỗ)',
  },
  {
    id: 'fcf',
    term: 'FCF (Dòng tiền tự do — Free Cash Flow)',
    termEn: 'Free Cash Flow',
    shortCode: 'FCF',
    category: 'cashflow',
    summary:
      'Lượng tiền mặt thuần dôi dư thực sự sau khi doanh nghiệp đã chi đủ vốn để duy trì và mở rộng máy móc tài sản cố định.',
    deepExplain:
      'FCF chính là thước đo dòng tiền thật trong định giá chiết khấu dòng tiền (DCF). Doanh nghiệp có FCF cao và tăng trưởng bền vững có thể tự do tăng cổ tức tiền mặt, mua lại cổ phiếu quỹ hoặc trả sạch nợ mà không phụ thuộc vào ngân hàng.',
    analogy:
      'Sau khi quán ăn thu tiền mặt cả năm (CFO) và trừ tiền mua sắm sửa chữa bếp núc mới (CapEx), phần tiền sạch còn lại chủ quán muốn rút về tiêu hay gửi tiết kiệm chính là FCF.',
    formula: 'FCF = Lưu chuyển tiền từ HĐKD (CFO) − Chi đầu tư TSCĐ (CapEx)',
    exampleVi:
      'Công ty công nghệ tạo CFO 8.000 tỷ và chỉ tốn CapEx 2.000 tỷ → FCF = 6.000 tỷ đồng tiền mặt tự do mỗi năm.',
    benchmarkGood: 'FCF > 0 bền vững và Tỷ suất FCF (FCF / Vốn hóa) ≥ 5% – 8%+',
    benchmarkWarn: 'FCF âm nhiều năm liền do ngốn CapEx khổng lồ nhưng không thu hồi được tiền',
    calculatorId: 'margins',
  },
  {
    id: 'cfo-to-net-income',
    term: 'Tỷ lệ CFO / Lợi nhuận sau thuế',
    termEn: 'Cash Conversion Ratio (CFO / Net Income)',
    shortCode: 'CFO/LNST',
    category: 'cashflow',
    summary:
      'Bộ lọc phát hiện "lãi giấy": kiểm tra xem 1 đồng lợi nhuận kế toán trên KQKD tạo ra được bao nhiêu đồng tiền thật.',
    deepExplain:
      'Do có cộng lại khấu hao, một doanh nghiệp khỏe mạnh thường có tổng CFO 4 quý lớn hơn hoặc xấp xỉ LNST (tỷ lệ ≥ 0,8x – 1,3x). Nếu LNST báo lãi hàng nghìn tỷ nhưng tỷ lệ CFO/LNST dưới 0,3x hoặc âm liên tiếp 2–3 năm, gần như chắc chắn lợi nhuận đang bị kẹt trong Phải thu hoặc Hàng tồn kho.',
    analogy:
      'Sổ sách báo tháng này bạn lời 100 triệu, nhưng mở tài khoản ngân hàng chỉ thấy về thêm 15 triệu (tỷ lệ 0,15x) vì 85 triệu kia khách đang nợ.',
    formula: 'CFO / LNST = Lưu chuyển tiền thuần từ HĐKD (4 quý) / Lợi nhuận sau thuế (4 quý)',
    exampleVi:
      'Doanh nghiệp tiêu dùng có CFO 4 quý đạt 4.400 tỷ trên LNST 3.800 tỷ → CFO / LNST = 1,16 lần (chất lượng lợi nhuận cao).',
    benchmarkGood: '≥ 0,8x – 1,3x (tính trung bình 4 quý để loại biến động theo quý)',
    benchmarkWarn: '< 0,5x hoặc âm kéo dài nhiều năm (ngoại trừ BĐS đang giai đoạn làm dự án)',
    calculatorId: 'margins',
  },
  {
    id: 'capex',
    term: 'CapEx (Chi phí đầu tư Tài sản cố định)',
    termEn: 'Capital Expenditures',
    shortCode: 'CapEx',
    category: 'cashflow',
    summary:
      'Khoản tiền thực chi để mua sắm máy móc, xây dựng nhà máy mới, cửa hàng hoặc nâng cấp hạ tầng dài hạn.',
    deepExplain:
      'CapEx nằm ở phần Lưu chuyển tiền từ Hoạt động đầu tư (Mã 21 phần II) trên Báo cáo LCTT dưới dạng số âm. Cần phân biệt giữa Maintenance CapEx (chi phí bảo trì máy cũ để giữ nguyên doanh thu) và Growth CapEx (xây nhà máy mới tăng năng lực sản xuất).',
    analogy:
      'Mua chiếc xe tải mới để mở rộng thêm tuyến giao hàng là Growth CapEx; thay lốp và đại tu động cơ cho xe cũ chạy tiếp là Maintenance CapEx.',
    formula: 'CapEx = Tiền chi để mua sắm, xây dựng TSCĐ và tài sản dài hạn khác (trên LCTT)',
    exampleVi:
      'Doanh nghiệp chi 3.200 tỷ nâng cấp dây chuyền sản xuất mới trong năm (Mã 21 phần II ghi −3.200 tỷ).',
    benchmarkGood: 'CapEx thấp trên doanh thu (Asset-light) hoặc CapEx mở rộng mang lại ROIC cao',
    benchmarkWarn: 'Đốt CapEx khổng lồ liên tục nhiều năm chỉ để giữ doanh thu không bị giảm',
  },
  {
    id: 'working-capital',
    term: 'Vốn lưu động ròng (NWC)',
    termEn: 'Net Working Capital',
    shortCode: 'NWC',
    category: 'cashflow',
    summary:
      'Lượng vốn ngắn hạn cần thiết để xoay vòng hoạt động mua hàng — tồn kho — bán hàng — thu tiền hàng ngày.',
    deepExplain:
      'Thông thường Vốn lưu động ròng dương (= Tài sản ngắn hạn hoạt động − Nợ ngắn hạn hoạt động) nghĩa là doanh nghiệp phải tự ứng vốn để tài trợ cho hàng tồn kho và công nợ khách hàng. Các "siêu sao bán lẻ" có thể giữ NWC âm nhờ thu tiền mặt ngay và trả chậm nhà cung cấp.',
    analogy:
      'Số tiền mặt bạn phải để sẵn làm "vốn quay vòng" trong quầy hàng mỗi ngày để nhập hàng trước khi khách hàng thanh toán lại.',
    formula: 'NWC hoạt động = (Phải thu ngắn hạn + Hàng tồn kho) − Phải trả người bán & Người mua trả trước',
    exampleVi:
      'Phải thu 4.000 tỷ + Tồn kho 6.000 tỷ − Phải trả nhà cung cấp 7.000 tỷ → NWC = 3.000 tỷ đồng.',
    benchmarkGood: 'Ổn định hoặc giảm dần trên mỗi đồng doanh thu (tối ưu vốn lưu động)',
    benchmarkWarn: 'NWC tăng vọt do bị khách hàng chiếm dụng vốn hoặc tồn kho ứ đọng',
  },
  {
    id: 'ccc',
    term: 'Chu kỳ chuyển đổi tiền mặt (CCC)',
    termEn: 'Cash Conversion Cycle',
    shortCode: 'CCC',
    category: 'cashflow',
    summary:
      'Số ngày kể từ lúc doanh nghiệp chi tiền trả nhà cung cấp cho tới khi thu được tiền mặt từ người mua hàng cuối cùng.',
    deepExplain:
      'CCC càng ngắn thì doanh nghiệp xoay vòng vốn càng nhanh và càng cần ít vốn vay lưu động. Những tập đoàn bán lẻ hàng đầu thế giới như Amazon có CCC âm (−20 đến −30 ngày): họ thu tiền khách hàng trước và 3 tuần sau mới trả tiền cho nhà cung cấp.',
    analogy:
      'Bạn nhập hàng về bán trong 15 ngày (DIO), cho khách nợ 10 ngày (DSO), nhưng được chủ sỉ cho nợ tới 35 ngày (DPO) → Chu kỳ tiền mặt = 15 + 10 − 35 = −10 ngày (dư dùng tiền miễn phí!).',
    formula: 'CCC = Số ngày tồn kho (DIO) + Số ngày phải thu (DSO) − Số ngày phải trả (DPO)',
    exampleVi:
      'DIO 45 ngày + DSO 20 ngày − DPO 35 ngày → CCC = 30 ngày.',
    benchmarkGood: '< 45 ngày (tốt) hoặc âm (siêu tối ưu vốn ở bán lẻ)',
    benchmarkWarn: 'CCC kéo dài thêm > 20–30 ngày qua các năm chứng tỏ quyền đàm phán yếu đi',
  },
  {
    id: 'dso-dio',
    term: 'Số ngày phải thu (DSO) & Số ngày tồn kho (DIO)',
    termEn: 'Days Sales Outstanding & Days Inventory Outstanding',
    shortCode: 'DSO / DIO',
    category: 'cashflow',
    summary:
      'Đo số ngày trung bình để đòi tiền khách hàng sau khi xuất hóa đơn (DSO) và số ngày bán hết một vòng hàng trong kho (DIO).',
    deepExplain:
      'Hai chỉ số cảnh báo sớm rủi ro chất lượng doanh thu và hàng ế. Nếu DSO nhảy vọt từ 30 ngày lên 75 ngày, doanh nghiệp đang phải nới lỏng bán chịu để giữ doanh số. Nếu DIO nhảy vọt kèm biên gộp giảm, kho hàng đang gặp vấn đề tiêu thụ.',
    analogy:
      'Hàng nằm trong kho bao nhiêu ngày thì xuất được (DIO) và giao hàng xong bao nhiêu ngày mới cầm được tiền từ khách (DSO).',
    formula: 'DSO = (Phải thu bình quân / Doanh thu 4 quý) × 365 | DIO = (Tồn kho bình quân / Giá vốn) × 365',
    exampleVi:
      'Công ty bán lẻ có DSO = 8 ngày (thu tiền ngay) và DIO = 42 ngày (hàng xoay hơn 8 vòng/năm).',
    benchmarkGood: 'Ổn định hoặc xu hướng giảm dần theo quy mô',
    benchmarkWarn: 'DSO hoặc DIO tăng đột ngột > 30% so với cùng kỳ năm trước',
  },
  {
    id: 'depreciation',
    term: 'Khấu hao Tài sản cố định (D&A)',
    termEn: 'Depreciation & Amortization',
    shortCode: 'D&A',
    category: 'cashflow',
    summary:
      'Phân bổ dần chi phí mua sắm nhà máy, máy móc vào KQKD theo từng năm sử dụng — là chi phí kế toán không làm chảy tiền mặt ra ngoài.',
    deepExplain:
      'Tiền thật đã chảy ra một lần vào lúc trả tiền xây nhà máy (CapEx). Những năm sau đó, mỗi quý kế toán trừ một phần khấu hao trên KQKD nhưng lại cộng trả lại vào CFO trên LCTT. Khi nhà máy hết khấu hao hoàn toàn nhưng vẫn chạy tốt, lợi nhuận kế toán sẽ bật tăng mạnh.',
    analogy:
      'Mua chiếc laptop 30 triệu dùng 3 năm: tiền đã mất 30 triệu lúc mua, nhưng mỗi năm bạn tự hạch toán chi phí hao mòn 10 triệu vào sổ sách chi tiêu.',
    formula: 'Khấu hao đường thẳng năm = Nguyên giá TSCĐ / Số năm sử dụng hữu ích',
    exampleVi:
      'Nhà máy thủy điện nguyên giá 4.000 tỷ khấu hao trong 20 năm → Mỗi năm khấu hao 200 tỷ (50 tỷ/quý).',
    benchmarkGood: 'Chính sách khấu hao thận trọng (nhanh hơn hoặc đúng tuổi thọ thực của máy)',
    benchmarkWarn: 'Đột ngột kéo dài thời gian khấu hao từ 10 lên 20 năm để tạo lãi kế toán giả',
  },

  // ===================== 5. SECTOR-SPECIALIZED (11 TERMS) =====================
  {
    id: 'nim',
    term: 'NIM (Biên lãi ròng ngân hàng)',
    termEn: 'Net Interest Margin',
    shortCode: 'NIM',
    category: 'sector_special',
    summary:
      'Chênh lệch giữa lãi suất đầu ra (cho vay, trái phiếu) và chi phí vốn huy động đầu vào của ngân hàng.',
    deepExplain:
      'NIM chính là "Biên lợi nhuận gộp" của ngành ngân hàng. Một ngân hàng có CASA cao (vốn vào rẻ) và tập trung cho vay bán lẻ/SME lãi suất tốt sẽ sở hữu NIM vượt trội 4,0–5,2%, giúp hấp thụ tốt chi phí dự phòng nợ xấu mà vẫn duy trì ROE cao.',
    analogy:
      'Bạn huy động tiết kiệm bình quân lãi suất 4,5%/năm rồi cho vay ra bình quân 8,5%/năm → Chênh lệch biên lãi ròng (NIM) khoảng 4,0%.',
    formula: 'NIM = Thu nhập lãi thuần 4 quý / Tài sản sinh lời bình quân',
    exampleVi:
      'Ngân hàng có Tài sản sinh lời bình quân 1.000.000 tỷ và Thu nhập lãi thuần 42.000 tỷ/năm → NIM = 4,20%.',
    benchmarkGood: '3,2% – 5,2% (tùy mô hình ngân hàng bán buôn hay bán lẻ)',
    benchmarkWarn: '< 2,4% hoặc giảm sâu liên tục do cạnh tranh lãi suất cho vay / thoái lãi nợ xấu',
    sectorNote: 'Áp dụng riêng cho ngành Ngân hàng (VCB, TCB, MBB, ACB, JPM).',
  },
  {
    id: 'casa',
    term: 'CASA (Tỷ lệ tiền gửi không kỳ hạn)',
    termEn: 'Current Account Savings Account',
    shortCode: 'CASA',
    category: 'sector_special',
    summary:
      'Tỷ trọng tiền gửi thanh toán không kỳ hạn (lãi suất chỉ ~0,1–0,5%/năm) trên tổng tiền gửi khách hàng tại ngân hàng.',
    deepExplain:
      'CASA là vũ khí cạnh tranh tối thượng của ngân hàng hiện đại. Tiền gửi không kỳ hạn càng nhiều, ngân hàng càng có vốn đầu vào siêu rẻ để vừa giữ NIM cao vừa cho khách hàng doanh nghiệp đầu ngành vay với lãi suất ưu đãi nhằm thu hút tệp khách hàng chất lượng.',
    analogy:
      'Số tiền nằm thường trực trong ví thanh toán hàng ngày của hàng triệu khách hàng trên app ngân hàng, gần như miễn phí cho ngân hàng sử dụng.',
    formula: 'CASA (%) = (Tiền gửi không kỳ hạn + Tiền gửi ký quỹ) / Tổng tiền gửi khách hàng',
    exampleVi:
      'TCB hoặc MBB có tỷ lệ CASA duy trì quanh 35–42%, giúp giá vốn đầu vào rẻ hơn nhiều so với ngân hàng phụ thuộc tiền gửi kỳ hạn.',
    benchmarkGood: '25% – 45%+',
    benchmarkWarn: '< 14% (phải chạy đua tăng lãi suất tiết kiệm để giữ thanh khoản)',
    sectorNote: 'Tra cứu chi tiết trong mục Tiền gửi của khách hàng ở Thuyết minh BCTC Ngân hàng.',
  },
  {
    id: 'npl',
    term: 'Nợ xấu (NPL — Nhóm 3, 4, 5)',
    termEn: 'Non-Performing Loans',
    shortCode: 'NPL',
    category: 'sector_special',
    summary:
      'Tỷ lệ các khoản cho vay quá hạn trả gốc/lãi từ trên 90 ngày trở lên (Nhóm 3: Dưới tiêu chuẩn, Nhóm 4: Nghi ngờ, Nhóm 5: Có khả năng mất vốn).',
    deepExplain:
      'Ngân hàng là ngành kinh doanh đòn bẩy 10–14 lần nên chỉ cần tỷ lệ nợ xấu tăng thêm 2–3% có thể ăn mòn phần lớn lợi nhuận cả năm. Ngoài NPL nội bảng (Nhóm 3–5), nhà đầu tư cần soi thêm Nợ nhóm 2 (quá hạn 10–90 ngày) vì đây là nguồn hình thành nợ xấu tương lai.',
    analogy:
      'Trên 100 đồng ngân hàng đem cho vay, có bao nhiêu đồng khách hàng đã quá hạn thanh toán trên 3 tháng và có nguy cơ quỵt nợ.',
    formula: 'NPL (%) = (Nợ nhóm 3 + Nợ nhóm 4 + Nợ nhóm 5) / Tổng dư nợ cho vay khách hàng',
    exampleVi:
      'Tổng dư nợ cho vay 800.000 tỷ, tổng nợ nhóm 3–5 là 9.600 tỷ → Tỷ lệ nợ xấu NPL = 1,20%.',
    benchmarkGood: '< 1,5% (nhóm ngân hàng quản trị rủi ro chuẩn mực thường < 1,2%)',
    benchmarkWarn: '> 2,5% hoặc Nợ nhóm 2 tăng nhanh bất thường',
    sectorNote: 'Số liệu phân loại 5 nhóm nợ luôn nằm trong Thuyết minh Cho vay khách hàng của BCTC Ngân hàng.',
  },
  {
    id: 'llr',
    term: 'Tỷ lệ bao phủ nợ xấu (LLR)',
    termEn: 'Loan Loss Reserve Coverage Ratio',
    shortCode: 'LLR',
    category: 'sector_special',
    summary:
      'Số tiền dự phòng ngân hàng đã chủ động trích để dành sẵn so với tổng quy mô nợ xấu hiện tại.',
    deepExplain:
      'LLR = 150% nghĩa là với mỗi 100 đồng nợ xấu, ngân hàng đã chủ động bỏ riêng 150 đồng quỹ dự phòng để bù đắp ngay cả khi thu hồi được rất ít từ tài sản đảm bảo. Đây là "của để dành" giúp ngân hàng ổn định lợi nhuận khi kinh tế biến động.',
    analogy:
      'Nếu bạn có 100 triệu tiền cho bạn bè vay có nguy cơ mất, bạn đã tự trích lập sẵn một cái hũ dự phòng 140 triệu để không ảnh hưởng tới chi tiêu năm tới.',
    formula: 'LLR (%) = Quỹ dự phòng rủi ro cho vay khách hàng / Tổng nợ xấu (Nhóm 3–5)',
    exampleVi:
      'Quỹ dự phòng rủi ro 24.000 tỷ, Tổng nợ xấu 12.000 tỷ → LLR = 200%.',
    benchmarkGood: '≥ 100% – 250%+',
    benchmarkWarn: '< 65% (bộ đệm mỏng, áp lực phải trích lập nặng vào KQKD các quý tới)',
    sectorNote: 'Áp dụng chuyên biệt cho Ngân hàng.',
  },
  {
    id: 'cir',
    term: 'CIR (Tỷ lệ Chi phí / Thu nhập ngân hàng)',
    termEn: 'Cost-to-Income Ratio',
    shortCode: 'CIR',
    category: 'sector_special',
    summary:
      'Đo lường ngân hàng tốn bao nhiêu đồng chi phí vận hành (lương, công nghệ, thuê chi nhánh) để thu về 100 đồng tổng thu nhập.',
    deepExplain:
      'Ngân hàng nào chuyển đổi số tốt, thu hút giao dịch trên app di động thay vì mở quá nhiều phòng giao dịch truyền thống cồng kềnh sẽ hạ được CIR xuống dưới 32–36%, giúp phần lớn thu nhập chảy xuống lợi nhuận trước dự phòng.',
    analogy:
      'Quán bán được 100 triệu tiền thu nhập hoạt động mà tốn 32 triệu tiền lương nhân viên, thuê mặt bằng, hệ thống máy tính → CIR = 32%.',
    formula: 'CIR (%) = Chi phí hoạt động (OPEX) / Tổng thu nhập hoạt động (TOI)',
    exampleVi:
      'TOI đạt 50.000 tỷ, Chi phí hoạt động 16.500 tỷ → CIR = 33,0%.',
    benchmarkGood: '28% – 38%',
    benchmarkWarn: '> 48% – 55% (bộ máy vận hành kém hiệu quả)',
    sectorNote: 'Dùng thay thế cho tỷ lệ SG&A/Doanh thu trong phân tích Ngân hàng.',
  },
  {
    id: 'ldr',
    term: 'LDR (Tỷ lệ Cho vay / Huy động)',
    termEn: 'Loan-to-Deposit Ratio',
    shortCode: 'LDR',
    category: 'sector_special',
    summary:
      'Đo mức độ ngân hàng đem tiền huy động được đi cho vay lại — cân bằng giữa tối ưu sinh lời và dự trữ thanh khoản.',
    deepExplain:
      'LDR quá thấp (< 70%) nghĩa là ngân hàng ôm nhiều tiền gửi nhưng không cho vay được, làm giảm NIM; ngược lại LDR quá cao (> 100% hoặc chạm trần NHNN 85% theo công thức quy đổi) báo hiệu thanh khoản căng thẳng, buộc phải đẩy lãi suất huy động lên cao.',
    analogy:
      'Trong 100 đồng khách hàng gửi vào ngân hàng, ngân hàng đem cho vay lại bao nhiêu đồng và giữ lại bao nhiêu đồng dự phòng rút tiền.',
    formula: 'LDR thuần (%) = Cho vay khách hàng / Tiền gửi của khách hàng',
    exampleVi:
      'Cho vay khách hàng 680.000 tỷ / Tiền gửi khách hàng 720.000 tỷ → LDR thuần = 94,4% (Lưu ý trần NHNN theo Thông tư 22 tính gộp thêm giấy tờ có giá ở mức 85%).',
    benchmarkGood: '75% – 95% (LDR thuần trên BCĐKT)',
    benchmarkWarn: '> 105% (quá phụ thuộc vào vay liên ngân hàng ngắn hạn)',
  },
  {
    id: 'car',
    term: 'CAR (Hệ số an toàn vốn tối thiểu)',
    termEn: 'Capital Adequacy Ratio',
    shortCode: 'CAR',
    category: 'sector_special',
    summary:
      'Tỷ lệ giữa Vốn tự có của ngân hàng (Vốn cấp 1 + Cấp 2) trên Tổng tài sản có rủi ro — "tấm khiên" chống đỡ khủng hoảng.',
    deepExplain:
      'Theo chuẩn Basel II/Thông tư 41 của NHNN, ngân hàng phải duy trì CAR tối thiểu 8%. Ngân hàng có bộ đệm vốn dày (CAR 12–15%) không chỉ an toàn hơn trước sốc nợ xấu mà còn thường được NHNN cấp hạn mức (room) tăng trưởng tín dụng cao hơn mỗi năm.',
    analogy:
      'Quy định bắt buộc tài xế ngân hàng phải mang theo túi khí dày tương xứng với tốc độ chạy xe (quy mô tài sản rủi ro).',
    formula: 'CAR (%) = (Vốn cấp 1 + Vốn cấp 2) / Tổng tài sản tính theo hệ số rủi ro (RWA)',
    exampleVi:
      'Ngân hàng áp dụng Basel II đạt CAR hợp nhất 13,8% (vượt xa ngưỡng tối thiểu 8% của NHNN).',
    benchmarkGood: '11% – 15%+ (chuẩn Basel II)',
    benchmarkWarn: 'Sát ngưỡng tối thiểu 8%–9% (hạn chế room tín dụng và sắp cần tăng vốn)',
  },
  {
    id: 'customer-advances',
    term: 'Người mua trả tiền trước (Của để dành BĐS & Dự án)',
    termEn: 'Customer Advances / Unearned Revenue',
    shortCode: 'Mã 312',
    category: 'sector_special',
    summary:
      'Tiền khách hàng đã đóng trước để mua căn hộ, đặt hợp đồng CNTT hoặc xây lắp nhưng doanh nghiệp chưa bàn giao để hạch toán doanh thu.',
    deepExplain:
      'Là "chỉ báo sớm" quyền lực nhất trong ngành Bất động sản dân cư (VHM, NLG) và Công nghệ/Xây lắp. Do chuẩn VAS chỉ cho ghi nhận Doanh thu khi bàn giao nhà, khoản mục này tăng vọt chính là doanh thu và lợi nhuận tương lai gần như chắc chắn cho 2–6 quý sắp tới.',
    analogy:
      'Khách hàng đã chuyển cọc 500 triệu đặt làm trước đơn hàng, tiệm đã cầm tiền mặt nhưng chưa tới ngày giao hàng nên chưa ghi nhận doanh thu vào sổ tháng này.',
    formula: 'Tra cứu trực tiếp dòng "Người mua trả tiền trước ngắn hạn & dài hạn" trên BCĐKT',
    exampleVi:
      'Doanh nghiệp BĐS có Người mua trả tiền trước tăng từ 6.000 tỷ lên 18.000 tỷ sau 2 quý mở bán dự án mới → Bảo chứng cho chu kỳ bàn giao bùng nổ năm sau.',
    benchmarkGood: 'Tăng đều qua các quý mở bán dự án mới và bằng 0,5x–1,5x doanh thu năm',
    benchmarkWarn: 'Sụt giảm liên tiếp nhiều quý mà không có dự án mới gối đầu',
  },
  {
    id: 'fvtpl-afs',
    term: 'Danh mục Tự doanh FVTPL & AFS (Chứng khoán)',
    termEn: 'FVTPL & Available-for-Sale Financial Assets',
    shortCode: 'FVTPL / AFS',
    category: 'sector_special',
    summary:
      'Hai ngăn phân loại tài sản tự doanh của Công ty Chứng khoán quyết định trực tiếp độ "nhạy" lợi nhuận theo biến động VN-Index.',
    deepExplain:
      'Theo Thông tư 334/2016/TT-BTC, mọi khoản lãi/lỗ đánh giá lại theo giá thị trường của danh mục FVTPL cuối quý đều hạch toán thẳng vào KQKD dù chưa bán; trong khi danh mục AFS hạch toán tạm vào Vốn chủ sở hữu và chỉ chảy vào KQKD khi chốt bán thực sự.',
    analogy:
      'FVTPL giống như bạn cộng ngay tiền lời/lỗ cổ phiếu trên bảng điện tử hàng ngày vào thu nhập tháng này; còn AFS là chỉ khi nào bán rút tiền về mới ghi nhận lời/lỗ.',
    formula: 'Kiểm tra tỷ trọng Cổ phiếu trong FVTPL & Chênh lệch đánh giá lại AFS trong Thuyết minh',
    exampleVi:
      'CTCK nắm giữ 3.000 tỷ cổ phiếu trong FVTPL: nếu danh mục tăng 15% trong quý, KQKD lập tức ghi thêm 450 tỷ lãi đánh giá lại dù chưa bán cổ nào.',
    benchmarkGood: 'FVTPL ưu tiên giữ Trái phiếu / Chứng chỉ tiền gửi an toàn thanh khoản cao',
    benchmarkWarn: 'Tỷ trọng Cổ phiếu tự doanh FVTPL > 60% VCSH khiến lợi nhuận biến động mạnh',
  },
  {
    id: 'margin-to-equity',
    term: 'Tỷ lệ Dư nợ Margin / Vốn chủ sở hữu (CTCK)',
    termEn: 'Margin Lending to Equity Ratio',
    shortCode: 'Margin/VCSH',
    category: 'sector_special',
    summary:
      'Thước đo sức chứa tăng trưởng cho vay ký quỹ của Công ty Chứng khoán so với trần pháp lý tối đa 200% tại Việt Nam.',
    deepExplain:
      'Theo quy định của UBCKNN, tổng dư nợ cho vay giao dịch ký quỹ của một CTCK không được vượt quá 200% (2 lần) Vốn chủ sở hữu. Khi tỷ lệ này tiến sát 170–190%, CTCK bắt buộc phải tăng vốn điều lệ nếu muốn tiếp tục mở rộng thị phần cho vay Margin.',
    analogy:
      'Hạn mức tối đa ngân hàng cho phép cửa hàng chứng khoán được cấp tín dụng ký quỹ là gấp đôi số vốn tự có trong két sắt.',
    formula: 'Margin / VCSH = Các khoản cho vay (BCĐKT CTCK) / Vốn chủ sở hữu',
    exampleVi:
      'CTCK có Dư nợ cho vay 18.000 tỷ trên Vốn chủ sở hữu 15.000 tỷ → Tỷ lệ = 120% (còn dư địa tăng thêm 12.000 tỷ Margin nữa trước khi chạm trần 200%).',
    benchmarkGood: '80% – 150% (hiệu quả cao và vẫn còn dư địa tăng trưởng)',
    benchmarkWarn: '> 185% (sắp kịch trần, dễ có đợt phát hành tăng vốn pha loãng cổ phiếu)',
  },
  {
    id: 'combined-ratio',
    term: 'Tỷ lệ kết hợp & Float (Ngành Bảo hiểm)',
    termEn: 'Combined Ratio & Insurance Float',
    shortCode: 'Combined Ratio',
    category: 'sector_special',
    summary:
      'Combined Ratio dưới 100% chứng tỏ nghiệp vụ bán bảo hiểm tự có lãi — biến lượng tiền phí thu trước (Float) thành nguồn vốn đầu tư miễn phí.',
    deepExplain:
      'Đây là bí quyết làm giàu kinh điển của Warren Buffett tại Berkshire Hathaway (BRK-B). Khi Combined Ratio = 94%, công ty bảo hiểm không những không mất chi phí vốn cho lượng tiền Float khổng lồ giữ hộ khách hàng mà còn lãi thêm 6% trên phí bảo hiểm, cộng toàn bộ lợi nhuận đầu tư Float vào trái phiếu và cổ phiếu.',
    analogy:
      'Bạn giữ hộ tiền quỹ chung 100 tỷ cho khách trong nhiều năm trước khi phải chi bồi thường, và nhờ quản lý rủi ro tốt nên không mất lãi suất mà còn có dư 5 tỷ tiền công.',
    formula: 'Combined Ratio (%) = (Chi phí bồi thường + Chi phí khai thác & QLDN) / Phí bảo hiểm thuần',
    exampleVi:
      'Doanh nghiệp bảo hiểm thu 10.000 tỷ phí, chi bồi thường 5.500 tỷ và chi vận hành 3.800 tỷ → Combined Ratio = 93% (lãi nghiệp vụ 7%).',
    benchmarkGood: '< 95% đều đặn',
    benchmarkWarn: '> 102% kéo dài (bán bảo hiểm lỗ, sống nhờ lãi tiền gửi ngân hàng)',
  },

  // ===================== 6. MARKET & TRADING (10 TERMS) =====================
  {
    id: 'compound-interest',
    term: 'Lãi kép (Compound Interest / Compounding)',
    termEn: 'Compounding',
    shortCode: 'Lãi kép',
    category: 'market_trading',
    summary:
      'Cơ chế "tiền đẻ ra tiền, lãi mẹ đẻ lãi con" giúp tài sản tăng theo cấp số nhân khi kiên trì tái đầu tư trong thời gian dài.',
    deepExplain:
      'Trên thị trường chứng khoán, lãi kép vận hành qua hai kênh: (1) Doanh nghiệp giữ lại lợi nhuận và tái đầu tư với ROE cao (như 20%/năm); (2) Nhà đầu tư dùng cổ tức nhận được mua thêm chính cổ phiếu tốt đó. Quy tắc 72 cho phép nhẩm nhanh số năm nhân đôi tài sản: 72 chia cho lãi suất (%/năm).',
    analogy:
      'Hòn tuyết lăn từ đỉnh đồi: ban đầu rất nhỏ nhưng càng lăn quãng đường dài càng cuốn theo nhiều tuyết hơn, tốc độ to lên nhanh chóng mặt ở những năm cuối.',
    formula: 'Giá trị tương lai FV = Vốn gốc × (1 + r)^n + Đóng góp định kỳ × [((1 + r)^n − 1) / r]',
    exampleVi:
      'Đầu tư đều đặn 10 triệu/tháng với tỷ suất sinh lời kép 15%/năm: sau 10 năm bạn có ~2,75 tỷ (vốn góp 1,2 tỷ), sau 20 năm vọt lên ~14,9 tỷ đồng!',
    benchmarkGood: 'Tăng trưởng kép 12–18%/năm bền vững trong 10–20 năm vượt xa lạm phát',
    benchmarkWarn: 'Chạy theo cam kết "lãi 30–50%/tháng" phi thực tế hoặc bỏ cuộc giữa chừng',
    calculatorId: 'compound',
  },
  {
    id: 'dividend-yield',
    term: 'Tỷ suất cổ tức (Dividend Yield)',
    termEn: 'Dividend Yield',
    shortCode: 'Div Yield',
    category: 'market_trading',
    summary:
      'Tỷ suất sinh lời tiền mặt hàng năm từ cổ tức so với giá bỏ ra mua cổ phiếu — tương tự lãi suất gửi tiết kiệm ngân hàng.',
    deepExplain:
      'Tỷ suất cổ tức cao và đều đặn (trả bằng tiền mặt từ nguồn CFO/FCF thực chất) tạo nên chiếc sàn đỡ giá vững chắc cho cổ phiếu ở nhóm Điện, Nước, Khí, Cảng biển và Tiêu dùng trưởng thành. Lưu ý không nhầm cổ tức tiền mặt với chia tách cổ phiếu.',
    analogy:
      'Mua một căn nhà cho thuê giá 3 tỷ, mỗi năm thu tiền thuê sạch 180 triệu → Tỷ suất cổ tức (lợi suất cho thuê) = 6%/năm.',
    formula: 'Tỷ suất cổ tức (%) = (Cổ tức tiền mặt 12 tháng / Thị giá cổ phiếu) × 100%',
    exampleVi:
      'Cổ phiếu giá 40.000đ chia cổ tức tiền mặt 2.800đ/năm → Dividend Yield = 7,0%/năm.',
    benchmarkGood: '4,5% – 8,0%+ bền vững từ FCF (cao hơn hoặc ngang lãi suất tiết kiệm)',
    benchmarkWarn: '> 12% bất thường (thường do công ty bán tài sản chia một lần hoặc giá cổ phiếu đang rơi mạnh vì kết quả sắp xấu đi)',
    calculatorId: 'compound',
  },
  {
    id: 'payout-ratio',
    term: 'Tỷ lệ chi trả cổ tức (Payout Ratio)',
    termEn: 'Dividend Payout Ratio',
    shortCode: 'Payout',
    category: 'market_trading',
    summary:
      'Phần trăm lợi nhuận ròng được doanh nghiệp rút ra chia cổ tức tiền mặt cho cổ đông thay vì giữ lại tái đầu tư.',
    deepExplain:
      'Công ty đang ở giai đoạn tăng trưởng nhanh (ROE > 25%) thường chỉ nên chia cổ tức 20–40% để giữ vốn tái đầu tư tạo lãi kép mạnh hơn; còn công ty hạ tầng trưởng thành ít cơ hội mở rộng mới có thể chia 60–80% lợi nhuận cho cổ đông.',
    analogy:
      'Năm nay cửa hàng lãi 1 tỷ: rút 400 triệu chia tiền mặt cho cổ đông (Payout 40%), giữ lại 600 triệu để mở rộng bếp và mua thêm thiết bị.',
    formula: 'Payout Ratio (%) = (Tổng cổ tức tiền mặt chi trả / Lợi nhuận sau thuế) × 100%',
    exampleVi:
      'EPS đạt 5.000đ và công ty chia cổ tức tiền mặt 2.000đ → Payout Ratio = 40%.',
    benchmarkGood: '20–50% (tăng trưởng); 50–80% (tiện ích/phòng thủ ổn định)',
    benchmarkWarn: '> 100% kéo dài (phải ăn vào tiền tích lũy cũ hoặc đi vay để trả cổ tức)',
    calculatorId: 'compound',
  },
  {
    id: 'cash-vs-stock-dividend',
    term: 'Cổ tức tiền mặt vs Cổ tức cổ phiếu',
    termEn: 'Cash Dividend vs Stock Dividend',
    shortCode: 'Cổ tức',
    category: 'market_trading',
    summary:
      'Cổ tức tiền mặt trả tiền thật vào tài khoản chứng khoán; cổ tức cổ phiếu thực chất chỉ là chia nhỏ chiếc bánh đang có.',
    deepExplain:
      'Tại ngày GDKHQ, giá cổ phiếu đều bị điều chỉnh kỹ thuật giảm tương ứng. Điểm khác biệt cốt tử: chia cổ tức tiền mặt chứng minh công ty thực sự có tiền mặt dư trong két sắt (khó làm giả); còn trả cổ tức bằng cổ phiếu không làm mất một đồng tiền mặt nào của công ty, chỉ chuyển kế toán từ "LNST chưa phân phối" sang "Vốn góp" — chỉ tốt khi công ty giữ tiền lại tái đầu tư với ROE cao.',
    analogy:
      'Tiền mặt là bạn được nhận thêm tiền thuê nhà; cổ tức cổ phiếu 20% giống như đổi 5 tờ 100 ngàn thành 6 tờ ~83 ngàn — tổng giá trị lúc chia không hề tự nhiên tăng thêm.',
    formula: 'Giá điều chỉnh tại GDKHQ = (Giá đóng cửa trước − Cổ tức tiền) / (1 + Tỷ lệ CP thưởng)',
    exampleVi:
      'Cổ phiếu giá 30.000đ trả cổ tức tiền mặt 2.000đ → Giá tham chiếu ngày GDKHQ còn 28.000đ, và bạn nhận 2.000đ tiền mặt về tài khoản.',
    benchmarkGood: 'Duy trì cổ tức tiền mặt đều đặn hàng năm song song giữ lại phần lợi nhuận sinh lời cao',
    benchmarkWarn: 'Liên tục chia cổ tức bằng cổ phiếu 30–50%/năm nhưng không bao giờ trả tiền mặt và CFO yếu',
  },
  {
    id: 'margin-of-safety',
    term: 'Biên an toàn (Margin of Safety)',
    termEn: 'Margin of Safety',
    shortCode: 'MoS',
    category: 'market_trading',
    summary:
      'Khoảng chiết khấu giữa giá bạn bỏ ra mua cổ phiếu so với giá trị nội tại ước tính thận trọng — nguyên tắc số 1 của Benjamin Graham.',
    deepExplain:
      'Mọi dự báo tài chính tương lai đều có sai số và rủi ro bất ngờ (lãi suất, tỷ giá, cạnh tranh). Mua một doanh nghiệp trị giá hợp lý 100.000đ ở mức giá 65.000–75.000đ tạo ra Biên an toàn 25–35% giúp bảo vệ vốn kể cả khi kịch bản kinh doanh chỉ đạt mức trung bình.',
    analogy:
      'Xây cây cầu chịu tải trọng 30 tấn nhưng chỉ cho phép xe tối đa 15 tấn đi qua — 15 tấn dư ra chính là Biên an toàn chống sập cầu.',
    formula: 'Biên an toàn (%) = (Giá trị nội tại ước tính − Thị giá hiện tại) / Giá trị nội tại ước tính',
    exampleVi:
      'Định giá thận trọng cổ phiếu là 50.000đ, nhà đầu tư kiên nhẫn chờ mua ở 35.000đ → Biên an toàn = 30%.',
    benchmarkGood: '25% – 40% với cổ phiếu giá trị/chu kỳ; 15% – 25% với doanh nghiệp siêu chất lượng',
    benchmarkWarn: 'Mua đuổi cổ phiếu khi không còn biên an toàn (thậm chí đắt hơn giá trị nội tại)',
  },
  {
    id: 'dilution-esop',
    term: 'Pha loãng cổ phiếu & ESOP',
    termEn: 'Share Dilution & Employee Stock Ownership Plan',
    shortCode: 'Dilution',
    category: 'market_trading',
    summary:
      'Sự suy giảm tỷ lệ sở hữu và EPS của cổ đông hiện hữu khi doanh nghiệp phát hành thêm cổ phiếu mới (riêng lẻ, ESOP hoặc trái phiếu chuyển đổi).',
    deepExplain:
      'Phát hành ESOP cho nhân sự chủ chốt (1–1,5%/năm) gắn với mục tiêu tăng trưởng lợi nhuận cao có thể chấp nhận được để giữ chân nhân tài. Nhưng phát hành riêng lẻ giá rẻ, phát hành ESOP 5%/năm không điều kiện hoặc phát hành liên tục không tạo ra ROIC tương xứng là hình thức chuyển tài sản từ cổ đông nhỏ lẻ sang người nội bộ.',
    analogy:
      'Bạn sở hữu 10% công ty có 100 triệu cổ phiếu; nếu công ty in thêm 100 triệu cổ phiếu mới bán cho người khác mà hiệu quả tăng trưởng không theo kịp, phần sở hữu của bạn bị co lại còn 5%.',
    formula: 'Tỷ lệ pha loãng (%) = Số CP phát hành thêm / Tổng số CP lưu hành sau phát hành',
    exampleVi:
      'Một công ty công nghệ phát hành ESOP 1,2%/năm nhưng tăng trưởng lợi nhuận ròng đều 22%/năm thì cổ đông vẫn hưởng lợi ròng rất lớn.',
    benchmarkGood: 'Số lượng cổ phiếu ổn định (hoặc giảm nhờ mua lại cổ phiếu quỹ), ESOP < 1,5%/năm gắn KPI cao',
    benchmarkWarn: 'Tăng vốn liên tục 20–50%/năm trong khi ROE đi lùi và không trả cổ tức tiền mặt',
  },
  {
    id: 'yoy-qoq',
    term: 'Tăng trưởng YoY (Cùng kỳ) & QoQ (Liền trước)',
    termEn: 'Year-over-Year & Quarter-over-Quarter',
    shortCode: 'YoY / QoQ',
    category: 'market_trading',
    summary:
      'YoY so sánh với cùng quý năm ngoái để khử yếu tố mùa vụ; QoQ so sánh với quý ngay liền trước để bắt nhịp đảo chiều ngắn hạn.',
    deepExplain:
      'Không bao giờ chỉ nhìn QoQ cho các ngành có tính mùa vụ mạnh (Bán lẻ, Trang sức, Thủy điện, BĐS, Hàng tiêu dùng) vì Quý 4 luôn cao hơn Quý 1 năm sau. Kết hợp YoY để thấy xu hướng thật hàng năm và QoQ để nhận diện điểm uốn phục hồi sớm của ngành chu kỳ (như Thép, Chứng khoán).',
    analogy:
      'Doanh thu tiệm bánh trung thu tháng 9 so với tháng 8 (QoQ) đương nhiên tăng vọt; muốn biết tiệm có đông khách hơn năm ngoái không phải so tháng 9 năm nay với tháng 9 năm ngoái (YoY).',
    formula: 'YoY (%) = (Quý t − Quý cùng kỳ năm trước) / |Quý cùng kỳ năm trước| × 100%',
    exampleVi:
      'Doanh thu Q3/2026 đạt 12.000 tỷ so với Q3/2025 đạt 10.000 tỷ → Tăng trưởng YoY = +20,0%.',
    benchmarkGood: 'Tăng trưởng doanh thu và LNST YoY đồng thuận ≥ 15% trở lên',
    benchmarkWarn: 'Doanh thu YoY giảm liên tiếp nhiều quý kèm Biên gộp co hẹp',
  },
  {
    id: 'ttm',
    term: 'TTM (Trailing 12 Months — 4 quý gần nhất)',
    termEn: 'Trailing 12 Months',
    shortCode: 'TTM',
    category: 'market_trading',
    summary:
      'Cộng gộp số liệu KQKD hoặc LCTT của 4 quý liên tiếp gần nhất để luôn có bức tranh tròn 12 tháng cập nhật mọi thời điểm trong năm.',
    deepExplain:
      'Nếu đang ở tháng 11, số liệu BCTC Năm tài chính trước đã cũ tới gần 1 năm. Cộng 4 quý gần nhất (ví dụ Q4/2025 + Q1/2026 + Q2/2026 + Q3/2026) giúp loại bỏ mùa vụ và phản ánh chính xác nhất sức kiếm tiền hiện tại khi tính P/E, ROE, EV/EBITDA.',
    analogy:
      'Thay vì đợi hết ngày 31/12 mới tổng kết doanh thu cả năm, bạn luôn cộng 12 tháng gần nhất trôi qua để biết năng lực kiếm tiền hiện tại của cửa hàng.',
    formula: 'TTM = Quý gần nhất + 3 quý liền trước đó (áp dụng cho KQKD & LCTT, không cộng số dư BCĐKT)',
    exampleVi:
      'FinLedger tự động cộng 4 quý gần nhất từ dữ liệu HOSE & SEC để tính EPS TTM, P/E, ROE và CFO/LNST chuẩn xác nhất.',
    benchmarkGood: 'TTM tăng dần đều qua từng quý (động lực tăng trưởng bền vững)',
    benchmarkWarn: 'Cộng nhầm số liệu Bảng Cân đối Kế toán (vốn là số dư tại thời điểm) theo TTM',
  },
  {
    id: 'ex-dividend-date',
    term: 'Ngày giao dịch không hưởng quyền (GDKHQ)',
    termEn: 'Ex-Dividend Date',
    shortCode: 'GDKHQ',
    category: 'market_trading',
    summary:
      'Ngày bắt đầu mua cổ phiếu vào sẽ KHÔNG còn tên trong danh sách nhận cổ tức, cổ phiếu thưởng hoặc quyền mua phát hành thêm đợt đó.',
    deepExplain:
      'Muốn nhận cổ tức tiền mặt hoặc quyền tham dự Đại hội cổ đông, nhà đầu tư phải mua và nắm giữ cổ phiếu muộn nhất vào ngày làm việc LIỀN TRƯỚC ngày GDKHQ (theo quy chế thanh toán T+2 tại Việt Nam). Tại phiên sáng ngày GDKHQ, Sở giao dịch sẽ tự động điều chỉnh giảm giá tham chiếu tương ứng với phần quyền lợi đã chia.',
    analogy:
      'Hết hạn chốt danh sách hành khách lên tàu nhận quà: ai mua vé từ ngày hôm nay trở đi sẽ không nhận phần quà cũ nên giá vé được trừ tương ứng phần quà đó.',
    formula: 'Mua muộn nhất trước 15h00 ngày làm việc liền trước ngày GDKHQ để được hưởng quyền',
    exampleVi:
      'Công ty chốt ngày GDKHQ chia cổ tức tiền mặt 1.500đ là thứ Năm; bạn phải mua cổ phiếu chậm nhất trong phiên thứ Tư.',
    benchmarkGood: 'Theo dõi lịch trả cổ tức và tính toán lại giá vốn điều chỉnh sau ngày GDKHQ',
    benchmarkWarn: 'Đua mua trước ngày GDKHQ chỉ để "ăn cổ tức" vì giá tham chiếu sẽ bị trừ tương ứng và cổ tức tiền mặt chịu thuế TNCN 5% tại VN',
  },
  {
    id: 'audit-opinion',
    term: 'Ý kiến Kiểm toán (Chấp nhận toàn phần vs Ngoại trừ)',
    termEn: 'Auditor’s Opinion',
    shortCode: 'Kiểm toán',
    category: 'market_trading',
    summary:
      'Kết luận độc lập của công ty kiểm toán về tính trung thực và hợp lý của bộ BCTC soát xét bán niên và kiểm toán cả năm.',
    deepExplain:
      'Tại Việt Nam, BCTC Quý tự lập không bắt buộc kiểm toán, nhưng BCTC Bán niên (Q2) phải có Soát xét và BCTC Năm phải Kiểm toán đầy đủ. Có 4 mức độ từ an toàn tới cực nguy hiểm: (1) Chấp nhận toàn phần (an toàn); (2) Chấp nhận toàn phần có đoạn Nhấn mạnh vấn đề; (3) Ý kiến Ngoại trừ (kiểm toán không đồng ý/không xác minh được một khoản mục lớn); (4) Từ chối đưa ra ý kiến hoặc Ý kiến trái ngược (rất nguy hiểm).',
    analogy:
      'Kiểm toán viên giống như bác sĩ độc lập xác nhận bảng xét nghiệm sức khỏe tài chính của công ty có trung thực hay đang giấu bệnh.',
    formula: 'Luôn kiểm tra trang 2–4 của BCTC Bán niên soát xét và BCTC Năm kiểm toán',
    exampleVi:
      'Nếu báo cáo năm có câu "Ngoại trừ khả năng thu hồi khoản phải thu 800 tỷ" hoặc "Nghi ngờ khả năng hoạt động liên tục", nhà đầu tư nên tránh xa.',
    benchmarkGood: 'Ý kiến "Chấp nhận toàn phần" từ các hãng kiểm toán uy tín (Big4 hoặc top đầu)',
    benchmarkWarn: 'Ý kiến Ngoại trừ, Từ chối ý kiến, hoặc công ty đột ngột đổi kiểm toán viên vào phút chót',
  },
];
