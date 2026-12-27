/* chartlab.phuongtuan — Vietnamese-first lesson terminology
 * Keep English only for proper names / pattern names / source names.
 */
(function chartlabVietnameseFirst(){
  const replacements = [
    // Version / navigation / section labels
    ['REFERENCE LESSON v2.0 · CORE','BÀI HỌC MẪU v2.0 · CỐT LÕI'],
    ['LESSON v2.0 · SINGLE CANDLE','BÀI HỌC v2.0 · NẾN ĐƠN'],
    ['LESSON v2.0 · FOUNDATION','BÀI HỌC v2.0 · NỀN TẢNG'],
    ['SINGLE-CANDLE PATTERNS','MẪU HÌNH NẾN ĐƠN'],
    ['SCHEMATIC · LOWER-PRICE REJECTION','SƠ ĐỒ · TỪ CHỐI VÙNG GIÁ THẤP'],
    ['LOWER-SHADOW REJECTION · TOP CONTEXT','BÓNG DƯỚI DÀI · BỐI CẢNH VÙNG ĐỈNH'],
    ['UPPER-SHADOW TEST · BOTTOM CONTEXT','BÓNG TRÊN DÀI · BỐI CẢNH VÙNG ĐÁY'],
    ['UPPER-PRICE REJECTION · TOP CONTEXT','TỪ CHỐI VÙNG GIÁ CAO · BỐI CẢNH VÙNG ĐỈNH'],
    ['Candlestick Anatomy','Cấu tạo nến'],
    ['Single Candle','Nến đơn'],
    ['LEVEL 01','CẤP ĐỘ 01'],
    ['LEVEL 02','CẤP ĐỘ 02'],
    ['METHODOLOGY','PHƯƠNG PHÁP'],
    ['FAMILY MAP','BẢN ĐỒ NHÓM'],
    ['OUTPUT POLICY','NGUYÊN TẮC ĐẦU RA'],
    ['Quick facts · v2','Thông tin nhanh · v2'],
    ['v2 READY','v2 ĐÃ CẬP NHẬT'],
    ['v2 ready','đã cập nhật v2'],
    ['NEXT','TIẾP THEO'],

    // Core technical labels
    ['Relative Size + Context','Kích thước tương đối + bối cảnh'],
    ['Range → Journey → Close → Context','Biên độ → Diễn biến → Đóng cửa → Bối cảnh'],
    ['Close Location','Vị trí đóng cửa'],
    ['Body / Range','Tỷ lệ thân / biên độ'],
    ['Upper Shadow','Bóng trên'],
    ['Upper shadow','Bóng trên'],
    ['Lower Shadow','Bóng dưới'],
    ['Lower shadow','Bóng dưới'],
    ['Real Body','Thân nến'],
    ['Real body','Thân nến'],
    ['Body color','Màu thân nến'],
    ['Range','Biên độ'],
    ['Geometry','Hình dạng'],
    ['Prior trend','Xu hướng trước đó'],
    ['Location','Vị trí'],
    ['Confirmation','Xác nhận'],
    ['Failure','Thất bại'],
    ['Potential bullish reversal','Khả năng đảo chiều tăng'],
    ['Potential bearish reversal','Khả năng đảo chiều giảm'],
    ['Bullish','Tăng giá'],
    ['Bearish','Giảm giá'],
    ['Neutral','Trung tính'],
    ['Core','Nền tảng'],
    ['Intermediate','Ứng dụng'],
    ['Advanced','Chuyên sâu'],
    ['1 Candle','1 nến'],
    ['Family','Nhóm'],
    ['Bias','Hàm ý'],
    ['Lesson','Bài học'],
    ['Audited','Đã kiểm định'],

    // Family labels
    ['Lower-shadow umbrella','Nhóm bóng dưới dài'],
    ['Upper-shadow rejection','Nhóm bóng trên bị từ chối'],
    ['Indecision','Lưỡng lự'],
    ['Conviction','Động lượng rõ'],

    // Common explanatory English
    ['Pattern Engine','hệ thống nhận diện mẫu hình'],
    ['reference family','nhóm mẫu chuẩn'],
    ['reference lessons','bài học mẫu'],
    ['framework','khung phương pháp'],
    ['pattern recognized','mẫu hình được nhận diện'],
    ['trade recommendation','khuyến nghị giao dịch'],
    ['prior downtrend','xu hướng giảm trước đó'],
    ['prior uptrend','xu hướng tăng trước đó'],
    ['prior decline','nhịp giảm trước đó'],
    ['prior advance','nhịp tăng trước đó'],
    ['preceding downtrend','xu hướng giảm trước đó'],
    ['preceding uptrend','xu hướng tăng trước đó'],
    ['downtrend','xu hướng giảm'],
    ['uptrend','xu hướng tăng'],
    ['trading range','vùng đi ngang'],
    ['selling pressure','áp lực bán'],
    ['support/resistance','hỗ trợ/kháng cự'],
    ['resistance','kháng cự'],
    ['support','hỗ trợ'],
    ['follow-through','diễn biến xác nhận'],
    ['screenshot','ảnh biểu đồ'],
    ['confidence','độ tin cậy'],
    ['classic','kinh điển'],
    ['geometry','hình dạng'],
    ['context','bối cảnh'],
    ['pattern','mẫu hình'],
    ['intrabar','trong phiên'],
    ['demand','lực cầu'],
    ['supply','lực cung'],
    ['rally','nhịp tăng'],

    // Story-flow labels
    ['Sell-off','Phe bán ép giá'],
    ['Recovery','Phục hồi'],
    ['Warning','Cảnh báo'],
    ['Attempt','Thử đẩy giá'],
    ['Give-back','Trả lại một phần mức tăng'],
    ['Potential shift','Dấu hiệu thay đổi'],
    ['Push higher','Đẩy giá lên'],
    ['Rejection','Từ chối giá'],
    ['Vulnerability','Dấu hiệu suy yếu'],

    // Sentences / phrases visible in upgraded lessons
    ['Lower-price rejection xuất hiện sau xu hướng tăng','Giá thấp bị từ chối sau xu hướng tăng'],
    ['upper-shadow rejection','sự từ chối ở vùng giá cao'],
    ['lower-shadow rejection','sự từ chối ở vùng giá thấp'],
    ['umbrella line','dạng nến có bóng dưới dài'],
    ['inverted-hammer-like line','dạng nến gần giống Inverted Hammer'],
    ['bullish reversal','đảo chiều tăng'],
    ['bearish reversal','đảo chiều giảm'],
    ['bullish confirmation','xác nhận tăng'],
    ['bearish confirmation','xác nhận giảm'],
    ['bullish thesis','luận điểm tăng'],
    ['bearish thesis','luận điểm giảm'],
    ['higher high','đỉnh cao hơn'],
    ['lower low','đáy thấp hơn'],
    ['Break Low','Phá đáy nến'],
    ['Break High','Vượt đỉnh nến'],
    ['open cao hơn','mở cửa cao hơn'],
    ['close cao hơn','đóng cửa cao hơn'],
    ['close thấp hơn','đóng cửa thấp hơn'],

    // Formula labels / text (keep compact O/H/L/C notation)
    ['High − max(O,C)','H − max(O,C)'],
    ['min(O,C) − Low','min(O,C) − L'],
    ['High − Low','H − L'],
    ['(Close − Low) / Biên độ','(C − L) / Biên độ'],
    ['|Close − Open|','|C − O|'],

    // Common UI remnants
    ['All','Tất cả'],
    ['Mọi cấp','Mọi cấp'],
    ['Tất cả patterns','Tất cả mẫu hình'],
    ['TA-LIB BOUNDARY','GIỚI HẠN NHẬN DIỆN TỰ ĐỘNG'],
    ['RULE CHO CHART ANALYZER','QUY TẮC CHO BỘ PHÂN TÍCH BIỂU ĐỒ'],
    ['CONFIDENCE POLICY','NGUYÊN TẮC ĐỘ TIN CẬY'],
    ['PAIR STUDY','SO SÁNH CẶP MẪU'],
    ['Pattern recognized ≠ trade recommendation','Nhận diện được mẫu hình ≠ khuyến nghị giao dịch'],
    ['candidate detection','nhận diện mẫu hình nghi vấn'],
    ['candidate pattern','mẫu hình nghi vấn'],
    ['Candidate','Mẫu nghi vấn'],
    ['candidate','mẫu nghi vấn'],
    ['low confidence','độ tin cậy thấp'],
    ['Confidence','Độ tin cậy'],
    ['confidence','độ tin cậy'],
    ['pattern recognition','nhận diện mẫu hình'],
    ['Pattern recognition','Nhận diện mẫu hình'],
    ['reversal thesis','luận điểm đảo chiều'],
    ['Reversal thesis','Luận điểm đảo chiều'],
    ['reversal warning','cảnh báo đảo chiều'],
    ['Reversal warning','Cảnh báo đảo chiều'],
    ['Potential reversal / rejection','Khả năng đảo chiều / từ chối giá'],
    ['Directional / reversal','Định hướng / đảo chiều'],
    ['False breakout / trap','Phá vỡ giả / bẫy giá'],
    ['Reversal / false breakout','Đảo chiều / phá vỡ giả'],
    ['Directional','Định hướng'],
    ['Continuation','Tiếp diễn'],
    ['Reversal','Đảo chiều'],
    ['Low momentum','Động lượng thấp'],
    ['Context-dependent','Phụ thuộc bối cảnh'],
    ['Sharp sentiment shift','Thay đổi tâm lý đột ngột'],
    ['Established trend','Xu hướng đã hình thành rõ'],
    ['Extended trend','Xu hướng kéo dài'],
    ['Trend extreme','Vùng biên của xu hướng'],
    ['At trend extreme','Tại vùng biên của xu hướng'],
    ['After directional trend','Sau một xu hướng tăng hoặc giảm rõ'],
    ['Inside established trend','Trong một xu hướng đã hình thành rõ'],
    ['bottoming zone','vùng tạo đáy'],
    ['high volatility','biến động mạnh'],
    ['key level','vùng giá quan trọng'],
    ['key levels','vùng giá quan trọng'],
    ['breakout','phá vỡ'],
    ['Breakout','Phá vỡ'],
    ['false breakout','phá vỡ giả'],
    ['Follow-through','Diễn biến xác nhận'],
    ['follow-through','diễn biến xác nhận'],
    ['scanner','hệ thống quét'],
    ['Scanner','Hệ thống quét'],
    ['implementation','cách triển khai'],
    ['Implementation','Cách triển khai'],
    ['boundary','giới hạn'],
    ['Boundary','Giới hạn'],
    ['output','kết quả'],
    ['Output','Kết quả'],
    ['policy','nguyên tắc'],
    ['Policy','Nguyên tắc'],
    ['downgrade label','hạ mức kết luận'],
    ['Fallback label','Cách gọi thay thế'],
    ['fallback label','cách gọi thay thế'],
    ['shape/rejection line','hình dạng / nến từ chối giá'],
    ['silhouette','hình dáng bên ngoài'],
    ['relative position','vị trí tương đối'],
    ['relative size','kích thước tương đối'],
    ['Relative size','Kích thước tương đối'],
    ['real bodies','thân nến'],
    ['real body','thân nến'],
    ['Real bodies','Thân nến'],
    ['open','giá mở cửa'],
    ['Open','Giá mở cửa'],
    ['close','giá đóng cửa'],
    ['Close','Giá đóng cửa'],
    ['high','giá cao nhất'],
    ['High','Giá cao nhất'],
    ['low','giá thấp nhất'],
    ['Low','Giá thấp nhất'],
    ['upper shadow','bóng trên'],
    ['lower shadow','bóng dưới'],
    ['shadow','bóng nến'],
    ['Shadow','Bóng nến'],
    ['body','thân nến'],
    ['Body','Thân nến'],
    ['range','biên độ'],
    ['Range','Biên độ'],
    ['prior move','nhịp trước đó'],
    ['prior high','đỉnh trước đó'],
    ['prior low','đáy trước đó'],
    ['advance','nhịp tăng'],
    ['decline','nhịp giảm'],
    ['trend','xu hướng'],
    ['Trend','Xu hướng'],
    ['extreme','vùng biên'],
    ['selling pressure','áp lực bán'],
    ['buyer control','bên mua kiểm soát'],
    ['seller control','bên bán kiểm soát'],
    ['directional control','quyền kiểm soát theo một hướng'],
    ['directional move','chuyển động có hướng'],
    ['directional pressure','áp lực theo một hướng'],
    ['momentum','động lượng'],
    ['Momentum','Động lượng'],
    ['rejection','sự từ chối giá'],
    ['Rejection','Sự từ chối giá'],
    ['upper-price rejection','sự từ chối vùng giá cao'],
    ['lower-price rejection','sự từ chối vùng giá thấp'],
    ['intraday volatility','biến động trong phiên'],
    ['intraday','trong phiên'],
    ['noise','nhiễu'],
    ['sideway','đi ngang'],
    ['sideways','đi ngang'],
    ['compression','co hẹp'],
    ['Compression','Co hẹp'],
    ['gap-up','khoảng trống tăng'],
    ['gap-down','khoảng trống giảm'],
    ['gap','khoảng trống'],
    ['Gap','Khoảng trống'],
    ['midpoint','điểm giữa'],
    ['endpoint','điểm biên'],
    ['reaction candles','các nến điều chỉnh'],
    ['reaction candle','nến điều chỉnh'],
    ['Classic','Kinh điển'],
    ['classic','kinh điển'],
    ['Bullish bias','Thiên hướng tăng'],
    ['Bearish bias','Thiên hướng giảm'],
    ['Both','Hai chiều'],
    ['Neutral / indecision','Trung tính / lưỡng lự'],
    ['Neutral','Trung tính'],
    ['Bullish','Tăng giá'],
    ['Bearish','Giảm giá'],
    ['Quick facts','Thông tin nhanh'],
    ['Source','Nguồn'],
    ['glossary','thuật ngữ'],
    ['function','hàm nhận diện'],
    ['trend extreme','vùng biên của xu hướng'],
    ['directional move','chuyển động gần như một chiều'],
    ['directional conviction','mức độ kiểm soát theo một hướng'],
    ['directional','có hướng rõ ràng'],
    ['bullish or bearish','tăng giá hoặc giảm giá'],
    ['bullish/bearish','tăng giá/giảm giá'],
    ['bullish','tăng giá'],
    ['bearish','giảm giá'],
    ['price rejection','sự từ chối giá'],
    ['rejection line','nến từ chối giá'],
    ['prior trend','xu hướng trước đó'],
    ['prior decline','nhịp giảm trước đó'],
    ['prior advance','nhịp tăng trước đó'],
    ['trading range','vùng đi ngang'],
    ['at trend extreme','tại vùng biên của xu hướng'],
    ['any; stronger at key levels','có thể xuất hiện ở nhiều vị trí; đáng chú ý hơn tại vùng giá quan trọng'],
    ['Chart Analyzer','Bộ phân tích biểu đồ'],
    ['Analyzer','Bộ phân tích biểu đồ']

    ,['cực trị','đỉnh hoặc đáy'],
    ['Invalidation','Khi luận điểm sai'],
    ['At xu hướng vùng biên / biến động mạnh','Tại vùng đỉnh hoặc đáy của xu hướng / biến động mạnh'],
    ['At xu hướng vùng biên','Tại vùng biên của xu hướng'],
    ['At vùng biên','Tại vùng biên'],
    ['tại vùng biên của xu hướng','tại vùng đỉnh hoặc đáy của xu hướng'],
    ['At trend extreme / high volatility','Tại vùng đỉnh hoặc đáy của xu hướng / biến động mạnh'],
    ['Trend extreme / compression','Vùng đỉnh hoặc đáy của xu hướng / co hẹp'],
    ['At trend extreme / consolidation','Tại vùng đỉnh hoặc đáy của xu hướng / đi ngang'],
    ['Trend-dependent','Phụ thuộc xu hướng'],
    ['Mature uptrend','Xu hướng tăng đã kéo dài'],
    ['After expansion / at key levels','Sau nhịp mở rộng biên độ / tại vùng giá quan trọng'],
    ['Any; strongest at breakout/key level','Có thể xuất hiện ở nhiều vị trí; rõ hơn tại vùng phá vỡ hoặc vùng giá quan trọng'],
    ['Any; stronger at breakout','Có thể xuất hiện ở nhiều vị trí; rõ hơn khi phá vỡ'],
    ['Range/compression','Vùng đi ngang/co hẹp'],
    ['Pattern Library','Thư viện mẫu hình'],
    ['Pattern Compare','So sánh mẫu hình'],
    ['Pattern + context','Mẫu hình cùng bối cảnh'],
    ['Chart patterns','mẫu hình giá'],
    ['Price Action','hành vi giá'],
    ['Price & Volume','giá và khối lượng'],
    ['Candlestick Anatomy','cấu tạo nến'],
    ['Candlestick','mẫu nến'],
    ['Candlesticks','mẫu nến'],
    ['Double Candle','nến đôi'],
    ['Triple Candle','ba nến'],
    ['Multi Candle','tổ hợp nhiều nến'],
    ['Wyckoff Method','phương pháp Wyckoff'],
    ['Multi-swing','nhiều nhịp giá'],
    ['Structure','cấu trúc'],
    ['Market Cycle','chu kỳ thị trường'],
    ['Market Structure','cấu trúc thị trường'],
    ['Raw Price','hành vi giá'],
    ['Price-Volume','giá và khối lượng'],
    ['LEARNING PATH','Lộ trình học'],
    ['Learning levels','Cấp độ học'],
    ['Pattern & Setup','Mẫu hình và cách đọc'],
    ['Related Patterns','Mẫu hình liên quan'],
    ['Source traceability','Khả năng đối chiếu nguồn'],
    ['Relative thresholds','Ngưỡng tương đối'],
    ['No forced answer','Không suy đoán khi thiếu dữ liệu'],
    ['Learning = Analyzer rules','Quy tắc học và thực hành thống nhất'],
    ['Versioned audit','Kiểm định có phiên bản'],
    ['Source traceable','Có nguồn tham khảo'],
    ['Methodology','Phương pháp'],
    ['Implementation note','Điểm cần lưu ý'],
    ['Setup','cách đọc'],
    ['Setups','cách đọc'],
    ['Rules','quy tắc'],
    ['Rule','quy tắc'],
    ['Rulebook','bộ quy tắc'],
    ['taxonomy','hệ phân loại'],
    ['baseline','cơ sở tham chiếu'],
    ['source audit','kiểm định nguồn'],
    ['audit','kiểm định'],
    ['catalog','danh mục'],
    ['version hóa','lưu theo phiên bản'],
    ['template','khung nội dung'],
    ['source code','mã nguồn'],
    ['TA-Lib','bộ nhận diện mẫu nến'],
    ['TA-Lib Pattern Recognition','Tài liệu tham chiếu nhận diện mẫu nến'],
    ['chart','biểu đồ'],
    ['charts','biểu đồ'],
    ['click','bấm'],
    ['hover','di chuột'],
    ['upload','tải lên'],
    ['daily','ngày'],
    ['weekly','tuần'],
    ['Check list','danh sách kiểm tra'],
    ['Checklist','danh sách kiểm tra'],
    ['Pattern Engine','Hệ thống nhận diện mẫu hình'],
    ['Foundation','Nền tảng'],
    ['Principle','Nguyên tắc'],
    ['Verified','Đã kiểm định'],
    ['Candle','nến'],
    ['Candles','nến'],
    ['Both','Hai chiều'],
    ['Context-dependent','Phụ thuộc bối cảnh'],
    ['Neutral / indecision','Trung tính / lưỡng lự'],
    ['lower high','đỉnh sau thấp hơn'],
    ['lower highs','các đỉnh sau thấp hơn'],
    ['higher highs','các đỉnh sau cao hơn'],
    ['higher lows','các đáy sau cao hơn'],
    ['lower lows','các đáy sau thấp hơn'],
    ['upper','phía trên'],
    ['lower','phía dưới'],
    ['low-price','giá thấp'],
    ['high-price','giá cao'],
    ['upper/lower','trên/dưới'],
    ['white candle','nến tăng'],
    ['black candle','nến giảm'],
    ['nến trắng','nến tăng'],
    ['nến đen','nến giảm'],
    ['hai nến trắng','hai nến tăng'],
    ['hai nến đen','hai nến giảm'],
    ['nến xanh','nến tăng'],
    ['nến đỏ','nến giảm'],
    ['engulf','bao phủ'],
    ['engulfing','bao phủ'],
    ['penetration','độ xuyên sâu'],
    ['star','nến thân nhỏ'],
    ['false breakout','phá vỡ giả'],
    ['false break','phá vỡ giả'],
    ['false breakdown','phá vỡ giả xuống dưới'],
    ['breakdown','phá vỡ xuống dưới'],
    ['failed breakout','phá vỡ thất bại'],
    ['failed break','phá vỡ thất bại'],
    ['trend confirmation','xác nhận xu hướng'],
    ['non-confirmation','chưa xác nhận'],
    ['non confirmation','chưa xác nhận'],
    ['breakout confirmation','xác nhận phá vỡ'],
    ['bull trap','bẫy mua'],
    ['bear trap','bẫy bán'],
    ['trap','bẫy giá'],
    ['reversal bar','nến đảo chiều'],
    ['repeated rejection','từ chối giá lặp lại'],
    ['impulse','nhịp đẩy'],
    ['pullback','nhịp điều chỉnh'],
    ['retest','kiểm định lại'],
    ['retracement','nhịp điều chỉnh'],
    ['reclaim','lấy lại'],
    ['return','quay lại'],
    ['near','gần'],
    ['support break','phá hỗ trợ'],
    ['neckline break','phá đường cổ'],
    ['neckline breakout','phá đường cổ'],
    ['neckline','đường cổ'],
    ['reasonably equal','tương đối ngang nhau'],
    ['resolution','hướng thoát vùng'],
    ['flagpole','nhịp giá mạnh trước đó'],
    ['pause','nhịp tạm nghỉ'],
    ['leg','nhịp'],
    ['swing','nhịp dao động'],
    ['swings','các nhịp dao động'],
    ['fakey','Fakey'],
    ['mother bar','nến mẹ'],
    ['coiling','co hẹp'],
    ['tolerance','dung sai'],
    ['test','kiểm định'],
    ['timerframe','khung thời gian'],
    ['timeframe','khung thời gian'],
    ['equal-high/low','đỉnh/đáy bằng nhau'],
    ['equal-high','đỉnh bằng nhau'],
    ['equal-low','đáy bằng nhau'],
    ['high volume','khối lượng lớn'],
    ['low volume','khối lượng thấp'],
    ['lighter volume','khối lượng thấp hơn'],
    ['declining volume','khối lượng suy giảm'],
    ['volume expansion','khối lượng tăng'],
    ['volume contraction','khối lượng co hẹp'],
    ['volume spike','đột biến khối lượng'],
    ['volume climax','cao trào khối lượng'],
    ['volume dry-up','khối lượng cạn dần'],
    ['wide spread','biên độ rộng'],
    ['narrow spread','biên độ hẹp'],
    ['spread','biên độ'],
    ['volume','khối lượng'],
    ['participation','mức độ tham gia'],
    ['divergence','phân kỳ'],
    ['volatility','biến động'],
    ['volatility contraction','biến động co hẹp'],
    ['volatility expansion','biến động mở rộng'],
    ['effort vs result','nỗ lực và kết quả'],
    ['effort versus result','nỗ lực và kết quả'],
    ['effort','nỗ lực'],
    ['result','kết quả'],
    ['progress','mức tiến triển'],
    ['price move','nhịp giá'],
    ['price','giá'],
    ['climax','cao trào'],
    ['absorption','hấp thụ'],
    ['exhaustion','kiệt sức'],
    ['warning','cảnh báo'],
    ['direction','hướng'],
    ['healthy pullback','điều chỉnh lành mạnh'],
    ['strong participation','mức độ tham gia cao'],
    ['trend','xu hướng'],
    ['price structure','cấu trúc giá'],
    ['consolidation','vùng đi ngang'],
    ['break','phá vỡ'],
    ['trading range','vùng đi ngang'],
    ['accumulation trading range','vùng tích lũy đi ngang'],
    ['distribution trading range','vùng phân phối đi ngang'],
    ['accumulation phase','giai đoạn tích lũy'],
    ['distribution phase','giai đoạn phân phối'],
    ['accumulation event','sự kiện tích lũy'],
    ['distribution event','sự kiện phân phối'],
    ['wyckoff event','sự kiện Wyckoff'],
    ['accumulation','tích lũy'],
    ['distribution','phân phối'],
    ['re-accumulation','tái tích lũy'],
    ['re-distribution','tái phân phối'],
    ['phase','giai đoạn'],
    ['events','sự kiện'],
    ['event','sự kiện'],
    ['schematics','sơ đồ'],
    ['schematic','sơ đồ'],
    ['markup','giai đoạn tăng giá'],
    ['markdown','giai đoạn giảm giá'],
    ['stopping action','dừng xu hướng cũ'],
    ['building cause','xây nền'],
    ['test of supply','kiểm định cung'],
    ['test of demand','kiểm định cầu'],
    ['demand dominance','cầu chiếm ưu thế'],
    ['supply dominance','cung chiếm ưu thế'],
    ['supply test','kiểm định cung'],
    ['demand confirmation','xác nhận cầu'],
    ['supply confirmation','xác nhận cung'],
    ['automatic response','phản ứng tự nhiên'],
    ['buying pressure','áp lực mua'],
    ['seller exhaustion','lực bán suy yếu'],
    ['confluence','hội tụ tín hiệu'],
    ['liquidity sweep','quét thanh khoản'],
    ['point & figure analysis','phân tích Point & Figure'],
    ['price-volume response','phản ứng giá – khối lượng'],
    ['insufficient','không đủ dữ liệu'],
    ['số nến','Số nến'],
    ['MẪU HÌNHS','MẪU HÌNH'],
    ['BÀI HỌC MẪU · NỀN TẢNG','Bài học mẫu'],
    ['BÀI HỌC MẪU · ỨNG DỤNG','Bài học mẫu'],
    ['BÀI HỌC MẪU · CHUYÊN SÂU','Bài học mẫu']
  ];


  // A single pass; match complete English tokens/phrases only. Never replace inside
  // a proper name (e.g. New High on Declining Volume, Preliminary Supply).
  const catalogs=[window.CHARTLAB_PATTERNS,window.CHARTLAB_PRICE_ACTION,window.CHARTLAB_CHART_PATTERNS,window.CHARTLAB_VOLUME_PRINCIPLES,window.CHARTLAB_WYCKOFF].flatMap(x=>x||[]);
  const properNames=[...new Set(catalogs.map(p=>p.name).concat(['ChartLab','chartlab.phuongtuan','TradingView','Credit Suisse','StockCharts ChartSchool','CMT Association','CandleCharts','Steve Nison','Wyckoff Analytics','Wyckoff Stock Market Institute','PriceAction.com','Point & Figure']))].sort((a,b)=>b.length-a.length);
  const esc=s=>String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  // Javascript regex literals are easier to audit than chained substring replacements.
  const escapeRe=s=>String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const words=new Map();
  for(const [from,to] of replacements) words.set(from.toLowerCase(),to);
  const fromWords=[...words.keys()].sort((a,b)=>b.length-a.length);
  const termRegex=new RegExp('(?<![\\p{L}\\p{N}_])(?:'+fromWords.map(escapeRe).join('|')+')(?![\\p{L}\\p{N}_])','giu');
  const namesRegex=new RegExp('(?<![A-Za-z0-9_])(?:'+properNames.map(escapeRe).join('|')+')(?![A-Za-z0-9_])','g');
  const titleCaseStart=s=>s.replace(/^(\s*)(\p{Ll})/u,(_,a,b)=>a+b.toUpperCase());
  function translateText(value, {protectNames=true, start=false}={}){
    let s=String(value||'');
    const held=[];
    if(protectNames)s=s.replace(namesRegex,m=>'\uE000'+(held.push(m)-1)+'\uE001');
    s=s.replace(termRegex,(m,offset,input)=>{
      const out=words.get(m.toLowerCase());
      if(!out)return m;
      if(m.length>2&&m===m.toUpperCase()&&/[A-Z]/.test(m)) return out.toUpperCase();
      const before=input.slice(0,offset);
      const atStart=!before.trim()||/[.!?]\s*$/.test(before);
      const normalized=out.replace(/^\p{Lu}/u,x=>x.toLocaleLowerCase('vi'));
      return atStart?titleCaseStart(normalized):normalized;
    });
    // UI-only fixed expressions; retain explanatory text, including decimal numbers.
    s=s.replace(/\bLEVEL\s+([0-9]{1,2})\b/gi,'Cấp độ $1')
      .replace(/\bupxu hướng\b/gi,'xu hướng tăng')
      .replace(/\bdownxu hướng\b/gi,'xu hướng giảm')
      .replace(/vùng\s+vùng\s+biên/gi,'vùng biên')
      .replace(/thân nến nến/gi,'thân nến')
      .replace(/bộ phân tích bộ phân tích biểu đồ/gi,'bộ phân tích biểu đồ')
      .replace(/(^|\s)cực trị(?=\s|[,.!?;:]|$)/gi,'$1đỉnh hoặc đáy')
      .replace(/(?:\uE000)(\d+)(?:\uE001)/g,(_,i)=>held[Number(i)]||'');
    if(start)s=titleCaseStart(s);
    return s;
  }
  // Vietnamese secondary titles: keep canonical English names in p.name, supply
  // sentence-case Vietnamese (including descriptive rather than forced translations).
  const viOverrides={
    belthold:'Nến thắt lưng (thân dài, mở gần một đầu biên độ)',
    concealbabyswall:'Mẫu bốn nến giảm, nến cuối bao phủ nến thứ ba',
    mathold:'Mẫu giữ nền',
    '3linestrike':'Mẫu ba nến và cú phản công thứ tư',
    breakaway:'Mẫu thoát khỏi xu hướng',
    risefall3methods:'Ba phương pháp tăng/giảm',
    hikkakemod:'Bẫy giá cải biên',
    advanceblock:'Cụm ba nến tăng suy yếu',
    '3inside':'Ba nến Harami xác nhận tăng/giảm',
    '3outside':'Ba nến bao phủ xác nhận tăng/giảm',
    longleggeddoji:'Doji chân dài',
    doji:'Nến cân bằng (Doji)',
    marubozu:'Nến không bóng hoặc bóng rất ngắn',
    takuri:'Doji có bóng dưới rất dài',
    falsebreakout:'Phá vỡ giả',
    engulfing:'Nến bao phủ (nhấn chìm)',
    harami:'Mẫu nến thai nghén',
    spring:'Bẫy bán dưới hỗ trợ',
    ututad:'Bẫy mua trên kháng cự',
    matchinglow:'Hai nến đóng cửa gần bằng nhau',
    volumeparticipation:'Khối lượng và mức độ tham gia',
    uptrendvolumeconfirmation:'Xác nhận xu hướng tăng bằng khối lượng',
    downtrendvolumeconfirmation:'Xác nhận xu hướng giảm bằng khối lượng',
    newhighvolumedivergence:'Đỉnh mới nhưng khối lượng suy giảm',
    newlowvolumedivergence:'Đáy mới nhưng khối lượng suy giảm',
    breakoutvolumeexpansion:'Phá vỡ đi lên kèm khối lượng tăng',
    breakdownvolumeexpansion:'Phá vỡ đi xuống kèm khối lượng tăng',
    lowvolumebreakout:'Phá vỡ nhưng khối lượng yếu',
    volumecontractionconsolidation:'Khối lượng co lại trong vùng đi ngang',
    healthyretracementlowvolume:'Nhịp điều chỉnh với khối lượng thấp hơn',
    retestlowvolume:'Kiểm định lại với khối lượng thấp hơn',
    widespreadhighvolume:'Biên độ rộng và khối lượng lớn',
    narrowspreadhighvolume:'Khối lượng lớn nhưng giá đi ít',
    volumeclimax:'Cao trào khối lượng / dấu hiệu kiệt sức'
  };
  const keepTitleTerms=new Map(['Doji','Marubozu','Harami','Wyckoff','Fakey','Pin Bar','Spring','Shakeout','UTAD','PS','PSY','SC','BC','AR','ST','SOS','SOW','LPS','LPSY','Tasuki','Hikkake','Kicking','Test','Upthrust'].map(x=>[x.toLowerCase(),x]));
  function sentenceCaseTitle(value){
    let s=String(value||'').toLocaleLowerCase('vi');
    for(const [term,out] of keepTitleTerms){
      const re=new RegExp('(?<![\\p{L}\\p{N}])'+escapeRe(term)+'(?![\\p{L}\\p{N}])','giu');
      s=s.replace(re,out);
    }
    return titleCaseStart(s);
  }
  for(const p of catalogs){
    let vi=viOverrides[p.id]||p.viName||'';
    if(vi.startsWith(p.name+' – ')||vi.startsWith(p.name+' — ')) vi=vi.slice(p.name.length+3);
    p.viName=sentenceCaseTitle(translateText(vi,{protectNames:true}));
  }
  // The textbook Long-legged Doji has two long shadows; do not present the looser
  // recognition rule as the teaching definition.
  const longLegged=catalogs.find(p=>p.id==='longleggeddoji');
  if(longLegged)longLegged.formation='Giá mở cửa và đóng cửa gần nhau; cả bóng trên và bóng dưới đều dài so với thân nến và các nến gần đó. Mẫu phản ánh sự giằng co, chưa xác định hướng giá.';
  const piercing=catalogs.find(p=>p.id==='piercing');
  if(piercing)piercing.formation='Sau nến giảm dài, nến tăng mở dưới giá thấp nhất của nến đầu và đóng trên điểm giữa nhưng dưới giá mở cửa của nến đầu.';
  const darkCloud=catalogs.find(p=>p.id==='darkcloudcover');
  if(darkCloud)darkCloud.formation='Sau nến tăng dài, nến giảm mở trên giá cao nhất của nến đầu và đóng dưới điểm giữa nhưng trên giá mở cửa của nến đầu.';
  const morning=catalogs.find(p=>p.id==='morningstar');
  if(morning)morning.formation='Nến giảm dài, nến thân nhỏ có khoảng trống dưới thân nến đầu, rồi nến tăng đóng trên điểm giữa của thân nến đầu.';
  const evening=catalogs.find(p=>p.id==='eveningstar');
  if(evening)evening.formation='Nến tăng dài, nến thân nhỏ có khoảng trống trên thân nến đầu, rồi nến giảm đóng dưới điểm giữa của thân nến đầu.';
  // Only learning content. Never transform user-entered or generated AI output.
  function run(){
    const route=location.hash.replace(/^#/,'');
    if(/^\/(?:analyzer|history)(?:\/|$)/.test(route))return;
    const root=document.getElementById('app');if(!root)return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){
      const p=n.parentElement;
      if(!p||p.closest('script,style,code,input,textarea,select,.brand,.chartlab-profile-link,.level-card h4,.listing-head h2'))return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }});
    const nodes=[];
    while(walker.nextNode())nodes.push(walker.currentNode);
    for(const node of nodes){
      const p=node.parentElement;
      const original=node.nodeValue||'';
      const next=translateText(original,{start:p.matches('p,h1,h2,h3,h4')&&p.firstChild===node});
      if(next!==original)node.nodeValue=next;
    }
    // Retain names even when another plain word equals a pattern name.
    for(const card of root.querySelectorAll('.pattern-card')){
      const id=card.getAttribute('data-nav')?.split('/').pop(),p=catalogs.find(q=>q.id===id);
      if(!p)continue;
      const title=card.querySelector('.pattern-name h3'),sub=card.querySelector('.pattern-name h4');
      if(title&&title.textContent!==p.name)title.textContent=p.name;
      if(sub&&sub.textContent!==p.viName)sub.textContent=p.viName;
    }
  }
  let pending=false;
  function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;run();});}
  document.addEventListener('DOMContentLoaded',schedule);
  window.addEventListener('hashchange',schedule);
  window.addEventListener('load',schedule);
  const root=document.getElementById('app');
  if(root)new MutationObserver(schedule).observe(root,{childList:true,subtree:true,characterData:true});
  schedule();
  window.CHARTLAB_VI_FIRST={version:'2.0.0',translateText,catalogs,run};
})();
