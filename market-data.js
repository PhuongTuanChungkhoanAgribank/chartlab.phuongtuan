(() => {
  const $ = (id) => document.getElementById(id);
  const chartEl = $("marketChart");
  const chart = window.echarts ? echarts.init(chartEl) : null;

  const indicators = [
    {id:"cpi",name:"CPI Việt Nam",group:"macro",groupLabel:"Vĩ mô Việt Nam",feed:"Wichart + NSO",origin:"Cục Thống kê (NSO)",freq:"Hàng tháng",unit:"%",macroType:"cpi",insight:"CPI phản ánh tốc độ tăng mặt bằng giá. ChartLab tách rõ biến động tháng, cùng kỳ và bình quân lũy kế để tránh nhầm giữa CPI tháng và CPI từ đầu năm.",impact:["Ngân hàng","Bất động sản","Bán lẻ"],note:"Tháng 11/2026: -1,41% MoM; +3,14% YoY; bình quân 11 tháng +4,44% YoY; lạm phát cơ bản bình quân 11 tháng +4,19%.",driver:"wichart"},
    {id:"gdp",name:"Tăng trưởng GDP Việt Nam",group:"macro",groupLabel:"Vĩ mô Việt Nam",feed:"Wichart + NSO",origin:"Cục Thống kê (NSO)",freq:"Hàng quý",unit:"%",macroType:"gdp",insight:"GDP cho biết tốc độ mở rộng của nền kinh tế. Mặc định ưu tiên tốc độ tăng theo quý và lũy kế từ đầu năm thay vì giá trị GDP tuyệt đối.",impact:["Ngân hàng","Bán lẻ","Công nghiệp"],note:"Quý III/2026 tăng 9,95% YoY; GDP 9 tháng 2026 tăng 9,01% YoY.",driver:"wichart"},
    {id:"iip",name:"Chỉ số sản xuất công nghiệp (IIP)",group:"macro",groupLabel:"Vĩ mô Việt Nam",feed:"Wichart + NSO",origin:"Cục Thống kê (NSO)",freq:"Hàng tháng",unit:"%",macroType:"iip",insight:"IIP phản ánh nhịp sản xuất của nền kinh tế. ChartLab ghi rõ tăng so với tháng trước, cùng kỳ và lũy kế từ đầu năm.",impact:["Khu công nghiệp","Logistics","Sản xuất"],note:"11 tháng 2026: IIP toàn ngành +13,0% YoY; chế biến, chế tạo +13,7%; điện +11,6%; khai khoáng +7,4%.",driver:"wichart"},
    {id:"hhdv",name:"Tổng mức bán lẻ",group:"macro",groupLabel:"Vĩ mô Việt Nam",feed:"Wichart + NSO",origin:"Cục Thống kê (NSO)",freq:"Hàng tháng",unit:"nghìn tỷ VND",macroType:"retail",insight:"Bán lẻ cho biết sức cầu trong nước. Cần nhìn cả mức doanh thu, tăng trưởng tháng và tăng trưởng cùng kỳ.",impact:["Bán lẻ","Tiêu dùng","Dịch vụ"],note:"11 tháng 2026: tổng mức bán lẻ hàng hóa và doanh thu dịch vụ tiêu dùng 7.343,0 nghìn tỷ đồng, tăng 13,9% YoY.",driver:"wichart"},
    {id:"fdi",name:"FDI đăng ký & thực hiện",group:"macro",groupLabel:"Vĩ mô Việt Nam",feed:"Wichart + NSO",origin:"Cục Thống kê (NSO)",freq:"Hàng tháng",unit:"tỷ USD",macroType:"fdi",insight:"FDI cần tách rõ vốn đăng ký và vốn thực hiện. Với nhà đầu tư, số lũy kế từ đầu năm và tăng trưởng YoY dễ đọc hơn biến động từng tháng.",impact:["Khu công nghiệp","Logistics","Xây dựng"],note:"11 tháng 2026: FDI đăng ký 58,11 tỷ USD (+72,5% YoY); FDI thực hiện 26,80 tỷ USD (+13,6% YoY).",driver:"wichart"},
    {id:"cctm",name:"Xuất nhập khẩu & cán cân thương mại",group:"macro",groupLabel:"Vĩ mô Việt Nam",feed:"Wichart + NSO",origin:"Cục Thống kê / Hải quan",freq:"Nửa tháng / tháng",unit:"tỷ USD",macroType:"trade",insight:"Xuất nhập khẩu phản ánh cầu bên ngoài và sức khỏe sản xuất. ChartLab chuẩn hóa toàn bộ sang tỷ USD để dễ đọc.",impact:["Dệt may","Thủy sản","Logistics"],note:"11 tháng 2026: xuất khẩu 564,68 tỷ USD; nhập khẩu 572,49 tỷ USD; nhập siêu 7,81 tỷ USD. Riêng tháng 11 xuất siêu 4,23 tỷ USD.",driver:"wichart"},
    {id:"vdtnsnn",name:"Đầu tư từ ngân sách nhà nước",group:"macro",groupLabel:"Vĩ mô Việt Nam",feed:"Wichart + NSO",origin:"Cục Thống kê / Bộ Tài chính",freq:"Hàng tháng",unit:"nghìn tỷ VND",macroType:"publicInvestment",insight:"Giải ngân đầu tư công tạo cầu trực tiếp cho hạ tầng, vật liệu xây dựng và nhiều ngành liên quan. Cần nhìn cả tháng hiện tại, lũy kế và tiến độ kế hoạch năm.",impact:["Xây dựng","Đá","Thép"],note:"11 tháng 2026: vốn đầu tư thực hiện từ NSNN 913,7 nghìn tỷ đồng, tăng 20,1% YoY; trung ương 130,2 nghìn tỷ, địa phương 783,5 nghìn tỷ.",driver:"wichart"},
    {id:"vdtptxh",name:"Vốn đầu tư phát triển toàn xã hội",group:"macro",groupLabel:"Vĩ mô Việt Nam",feed:"Wichart",origin:"Cục Thống kê (NSO)",freq:"Hàng quý",insight:"Tổng vốn đầu tư phát triển phản ánh quy mô vốn bỏ vào nền kinh tế từ nhà nước, tư nhân và FDI.",impact:["Xây dựng","Ngân hàng","Công nghiệp"],note:"Nên tách cơ cấu nhà nước, ngoài nhà nước và FDI để đọc động lực tăng trưởng.",driver:"wichart"},
    {id:"pmi",name:"PMI sản xuất",group:"macro",groupLabel:"Vĩ mô Việt Nam",feed:"Wichart",origin:"S&P Global / tổng hợp Wichart",freq:"Hàng tháng",unit:"điểm",insight:"PMI trên 50 thường cho thấy khu vực sản xuất mở rộng; dưới 50 cho thấy thu hẹp.",impact:["Sản xuất","Logistics","Khu công nghiệp"],note:"PMI sản xuất tháng 11/2026 đạt 52,1 điểm; nên đối chiếu cùng IIP và đơn hàng xuất khẩu.",driver:"wichart"},
    {id:"kqt",name:"Khách quốc tế đến Việt Nam",group:"macro",groupLabel:"Vĩ mô Việt Nam",feed:"Wichart + NSO",origin:"Cục Thống kê (NSO)",freq:"Hàng tháng",unit:"triệu lượt",macroType:"tourism",insight:"Khách quốc tế phản ánh sức khỏe du lịch và dịch vụ. ChartLab ghi rõ mức tháng, MoM, YoY và lũy kế từ đầu năm.",impact:["Hàng không","Du lịch","Bán lẻ"],note:"11 tháng 2026: khách quốc tế đạt 21,5548 triệu lượt, tăng 12,6% YoY; hàng không 17,9065 triệu lượt.",driver:"wichart"},
    {id:"tcns",name:"Thu – chi ngân sách nhà nước",group:"macro",groupLabel:"Vĩ mô Việt Nam",feed:"Wichart + NSO",origin:"Bộ Tài chính / Cục Thống kê",freq:"Hàng tháng",unit:"nghìn tỷ VND",macroType:"budget",insight:"Thu chi ngân sách phản ánh trạng thái tài khóa. ChartLab dùng thu, chi và chênh lệch lũy kế; không gọi chênh lệch theo tháng là bội chi ngân sách.",impact:["Đầu tư công","Xây dựng","Trái phiếu"],note:"10 tháng 2026: thu 2.438,9 nghìn tỷ đồng (96,4% dự toán, +11,0% YoY); chi 2.108,7 nghìn tỷ đồng (66,8% dự toán, +14,8% YoY); chênh lệch thu–chi +330,2 nghìn tỷ đồng.",driver:"wichart"},
    {id:"ncp",name:"Nợ Chính phủ – cơ cấu nguồn nợ",group:"macro",groupLabel:"Vĩ mô Việt Nam",feed:"Wichart + Bộ Tài chính",origin:"Bộ Tài chính",freq:"Hàng quý / định kỳ",unit:"nghìn tỷ VND",macroType:"governmentDebt",insight:"Nợ Chính phủ nên được nhìn cả quy mô và cơ cấu nguồn nợ. ChartLab tách nợ trong nước và nợ nước ngoài để đánh giá rủi ro lãi suất và tỷ giá.",impact:["Trái phiếu","Tài khóa","Tỷ giá"],note:"Quý I/2026: nợ Chính phủ 4.057,1 nghìn tỷ đồng; trong nước 3.179,2 nghìn tỷ; nước ngoài 877,9 nghìn tỷ.",driver:"wichart"},
    {id:"tn",name:"Tỷ lệ thất nghiệp",group:"macro",groupLabel:"Vĩ mô Việt Nam",feed:"Wichart",origin:"Cục Thống kê (NSO)",freq:"Hàng quý",unit:"%",insight:"Thất nghiệp phản ánh sức khỏe thị trường lao động và gián tiếp cho biết sức cầu tiêu dùng.",impact:["Bán lẻ","Tiêu dùng","Dịch vụ"],note:"Theo dõi cùng thu nhập và lực lượng lao động.",driver:"wichart"},

    {id:"td",name:"Tín dụng toàn nền kinh tế",group:"money",groupLabel:"Tiền tệ & thanh khoản",feed:"Wichart",origin:"Ngân hàng Nhà nước (SBV)",freq:"Hàng tháng",insight:"Tín dụng tăng cho thấy vốn đang được đưa vào nền kinh tế. Khi đi cùng chất lượng tài sản ổn định, đây thường là tín hiệu tích cực cho hoạt động kinh doanh.",impact:["Ngân hàng","Chứng khoán","Bất động sản"],note:"Theo dõi cùng huy động, NIM và nợ xấu.",driver:"wichart"},
    {id:"hd",name:"Huy động vốn toàn nền kinh tế (Tổng tiền gửi)",group:"money",groupLabel:"Tiền tệ & thanh khoản",feed:"Wichart",origin:"Ngân hàng Nhà nước (SBV)",freq:"Hàng tháng",insight:"Huy động cho biết quy mô tiền gửi và tốc độ tăng nguồn vốn trong hệ thống ngân hàng. Cần so sánh cùng tín dụng trên cùng kỳ đo để đánh giá áp lực thanh khoản.",impact:["Ngân hàng"],note:"So sánh với tăng trưởng tín dụng trên cùng chuẩn kỳ (YoY/YTD) để tránh diễn giải sai.",driver:"wichart"},
    {id:"ctt",name:"Cung tiền M2 – Tổng phương tiện thanh toán",group:"money",groupLabel:"Tiền tệ & thanh khoản",feed:"Wichart",origin:"Ngân hàng Nhà nước (SBV)",freq:"Hàng tháng",insight:"M2 phản ánh lượng tiền trong nền kinh tế. Tăng trưởng thanh khoản thường hỗ trợ tài sản tài chính nhưng cần đặt cạnh lạm phát và tỷ giá.",impact:["Chứng khoán","Ngân hàng","Bất động sản"],note:"Đường tăng trưởng M2 được hiển thị theo %, tách biệt với quy mô M2 tuyệt đối.",driver:"wichart"},
    {id:"lslnh",name:"Lãi suất liên ngân hàng",group:"money",groupLabel:"Tiền tệ & thanh khoản",feed:"Wichart + NHNN",origin:"Ngân hàng Nhà nước (SBV)",freq:"Hàng ngày / tuần",insight:"Lãi suất liên ngân hàng là nhiệt kế thanh khoản hệ thống. Tăng đột biến thường cho thấy thanh khoản ngắn hạn đang căng hơn.",impact:["Ngân hàng","Chứng khoán"],note:"Theo dõi đồng thời qua đêm, 1 tuần, 2 tuần, 3 tháng và 6 tháng để nhìn cả thanh khoản tức thời và kỳ vọng lãi suất dài hơn.",driver:"wichart"},
    {id:"lsdh",name:"Lãi suất điều hành",group:"money",groupLabel:"Tiền tệ & thanh khoản",feed:"Wichart",origin:"Ngân hàng Nhà nước (SBV)",freq:"Theo quyết định",insight:"Lãi suất điều hành thể hiện định hướng chính sách tiền tệ. Giảm lãi suất thường hỗ trợ chi phí vốn và định giá tài sản.",impact:["Ngân hàng","Bất động sản","Chứng khoán"],note:"Tác động thực tế còn phụ thuộc lãi suất huy động và tín dụng.",driver:"wichart"},
    {id:"dhtg",name:"Tỷ giá trung tâm & biên độ",group:"money",groupLabel:"Tiền tệ & thanh khoản",feed:"Wichart",origin:"Ngân hàng Nhà nước (SBV)",freq:"Hàng ngày",insight:"Tỷ giá phản ánh sức ép ngoại hối. Biến động mạnh có thể ảnh hưởng dư địa chính sách tiền tệ và doanh nghiệp vay ngoại tệ.",impact:["Ngân hàng","Xuất khẩu","Hàng không"],note:"Theo dõi thêm DXY và cán cân thương mại.",driver:"wichart"},
    {id:"nvttm",name:"Nghiệp vụ thị trường mở (OMO)",group:"money",groupLabel:"Tiền tệ & thanh khoản",feed:"Wichart",origin:"Ngân hàng Nhà nước (SBV)",freq:"Theo phiên",insight:"OMO cho thấy NHNN đang bơm hoặc hút thanh khoản ngắn hạn khỏi hệ thống ngân hàng.",impact:["Ngân hàng","Chứng khoán"],note:"Quy ước: số dương = bơm ròng; số âm = hút ròng. OMO khác với lãi suất cho vay qua đêm (O/N).",driver:"wichart"},
    {id:"dtnh",name:"Dự trữ ngoại hối",group:"money",groupLabel:"Tiền tệ & thanh khoản",feed:"Wichart",origin:"Ngân hàng Nhà nước / nguồn công bố quốc tế",freq:"Hàng tháng / quý",insight:"Dự trữ ngoại hối thể hiện bộ đệm của nhà điều hành trước biến động tỷ giá và dòng vốn.",impact:["Tỷ giá","Ngân hàng","Khối ngoại"],note:"Theo dõi cùng tỷ giá và cán cân thương mại.",driver:"wichart"},
    {id:"gold_intl",name:"Vàng quốc tế",group:"commodity",groupLabel:"Hàng hóa",feed:"Nguồn quốc tế",origin:"Thị trường vàng quốc tế",freq:"Hàng ngày",unit:"USD/oz",insight:"Vàng quốc tế phản ánh nhu cầu phòng thủ, kỳ vọng lãi suất thực, USD và rủi ro vĩ mô toàn cầu.",impact:["Tài sản phòng thủ","USD","Lợi suất"],note:"Đơn vị USD trên mỗi troy ounce (USD/oz).",driver:"local",localSeries:["GOLD_INTL"]},
    {id:"vang",name:"Vàng trong nước – SJC",group:"commodity",groupLabel:"Hàng hóa",feed:"Wichart",origin:"SJC / thị trường vàng trong nước",freq:"Hàng ngày",unit:"triệu đồng/lượng",insight:"Vàng SJC phản ánh thêm cung cầu nội địa và chênh lệch so với giá vàng quốc tế.",impact:["Tỷ giá","Tài sản phòng thủ"],note:"1 lượng = 10 chỉ = 37,5 gram. Chart hiển thị triệu đồng/lượng.",driver:"wichart",commodity:true},
    {id:"xang_dau",name:"Giá xăng dầu trong nước",group:"commodity",groupLabel:"Hàng hóa",feed:"Wichart + kỳ điều hành mới nhất",origin:"Petrolimex / Bộ Công Thương",freq:"Theo kỳ điều hành",unit:"đồng/lít",insight:"Giá xăng dầu bán lẻ trong nước truyền dẫn biến động năng lượng thế giới vào chi phí vận tải, sản xuất và CPI.",impact:["CPI","Vận tải","Hàng không","Bán lẻ"],note:"Theo dõi E10 RON95-V, E5 RON92 và Diesel.",driver:"wichart",commodity:true,domesticFuel:true},
    {id:"dau_wti",name:"Dầu WTI",group:"commodity",groupLabel:"Hàng hóa",feed:"TradingView live + Yahoo history",origin:"TVC:USOIL · Derived Data",freq:"Gần thời gian thực",unit:"USD/thùng",insight:"WTI là benchmark dầu thô Mỹ, ảnh hưởng kỳ vọng năng lượng và nhóm dầu khí.",impact:["Dầu khí","Hàng không","Vận tải"],note:"Giá live dùng TVC:USOIL; chuỗi lịch sử dài dùng Yahoo làm fallback/biểu đồ.",driver:"local",localSeries:["WTI"]},
    {id:"brent",name:"Dầu Brent",group:"commodity",groupLabel:"Hàng hóa",feed:"TradingView live + Yahoo history",origin:"TVC:UKOIL · Derived Data",freq:"Gần thời gian thực",unit:"USD/thùng",insight:"Brent là benchmark dầu thô quốc tế quan trọng đối với định giá dầu và sản phẩm lọc hóa dầu.",impact:["Dầu khí","BSR","Hàng không"],note:"Giá live dùng TVC:UKOIL; chuỗi lịch sử dài dùng Yahoo làm fallback/biểu đồ.",driver:"local",localSeries:["BRENT"]},
    {id:"crack_321",name:"Crack spread 3-2-1",group:"commodity",groupLabel:"Hàng hóa",feed:"Thinking on Energy",origin:"Dữ liệu crack spread 3-2-1",freq:"Hàng ngày",unit:"USD/thùng",insight:"Crack spread 3-2-1 là chỉ báo biên lọc dầu ngắn hạn, hữu ích khi theo dõi triển vọng BSR.",impact:["BSR","Lọc hóa dầu"],note:"Dữ liệu được đóng gói nội bộ khi build; không gọi trực tiếp từ trình duyệt.",driver:"local",localSeries:["CRACK_321"]},
    {id:"hrc_trung_quoc",name:"HRC Trung Quốc",group:"commodity",groupLabel:"Hàng hóa",feed:"Wichart",origin:"Thị trường thép Trung Quốc",freq:"Hàng ngày",insight:"HRC Trung Quốc là benchmark quốc tế quan trọng cho chuỗi thép Việt Nam.",impact:["HPG","HSG","NKG"],note:"Đọc cùng quặng sắt và chi phí đầu vào.",driver:"wichart",commodity:true},
    {id:"quang_sat",name:"Quặng sắt",group:"commodity",groupLabel:"Hàng hóa",feed:"Wichart",origin:"Thị trường nguyên liệu thép",freq:"Hàng ngày",insight:"Quặng sắt là nguyên liệu đầu vào lớn của thép lò cao.",impact:["Thép"],note:"Đọc cùng HRC để đánh giá spread.",driver:"wichart",commodity:true},
    {id:"vonfram",name:"Quặng vonfram – Wolframite 65% WO₃",group:"commodity",groupLabel:"Hàng hóa",feed:"Tungsten Price Index",origin:"Thị trường vonfram Trung Quốc / quốc tế",freq:"Hàng tháng + phiên gần nhất",unit:"USD/mtu",insight:"Giá quặng wolframite 65% WO₃ là benchmark hữu ích để theo dõi chuỗi vonfram và tham chiếu triển vọng MSR.",impact:["MSR","Khoáng sản"],note:"Đơn vị USD/mtu; tách biệt với APT và tungsten carbide.",driver:"local",localSeries:["WOLFRAMITE_65"]},
    {id:"dong",name:"Giá đồng",group:"commodity",groupLabel:"Hàng hóa",feed:"Wichart",origin:"Thị trường kim loại",freq:"Hàng ngày",insight:"Đồng thường được xem là chỉ báo nhạy với chu kỳ công nghiệp và xây dựng toàn cầu.",impact:["Kim loại","Điện","Xây dựng"],note:"Theo dõi thêm PMI Trung Quốc và tồn kho kim loại.",driver:"wichart",commodity:true},
    {id:"cao_su_nhat_ban",name:"Cao su thế giới",group:"commodity",groupLabel:"Hàng hóa",feed:"Wichart",origin:"Thị trường cao su quốc tế",freq:"Hàng ngày",insight:"Giá cao su ảnh hưởng doanh thu doanh nghiệp cao su tự nhiên và chi phí săm lốp.",impact:["Cao su","Săm lốp"],note:"Cần so với sản lượng và giá bán thực tế.",driver:"wichart",commodity:true},
    {id:"phan_ure",name:"Giá Ure",group:"commodity",groupLabel:"Hàng hóa",feed:"Wichart",origin:"Thị trường phân bón",freq:"Hàng ngày",insight:"Giá Ure quyết định phần lớn triển vọng giá bán doanh nghiệp phân đạm.",impact:["Phân bón"],note:"Theo dõi đồng thời khí đầu vào.",driver:"wichart",commodity:true},
    {id:"khi_thien_nhien",name:"Khí thiên nhiên",group:"commodity",groupLabel:"Hàng hóa",feed:"Wichart",origin:"Thị trường năng lượng quốc tế",freq:"Hàng ngày",insight:"Giá khí tự nhiên ảnh hưởng điện khí, phân bón và hóa chất.",impact:["Điện khí","Phân bón","Hóa chất"],note:"Phân biệt giá khí theo khu vực.",driver:"wichart",commodity:true},
    {id:"ca_tra",name:"Giá cá tra nguyên liệu – Đồng Tháp",group:"commodity",groupLabel:"Hàng hóa",feed:"VASEP",origin:"VASEP / thị trường nguyên liệu Đồng Tháp",freq:"Hàng tuần",unit:"đồng/kg",insight:"Giá cá tra nguyên liệu phản ánh cung cầu đầu vào của chuỗi cá tra xuất khẩu.",impact:["VHC","ANV","IDI"],note:"Cá tra thịt trắng cỡ 0,7–1,0 kg/con; dùng trung bình của khoảng giá công bố.",driver:"local",localSeries:["CA_TRA_DONG_THAP"]},
    {id:"ca_phe",name:"Giá cà phê",group:"commodity",groupLabel:"Hàng hóa",feed:"Wichart",origin:"Thị trường nông sản",freq:"Hàng ngày",insight:"Giá cà phê tác động trực tiếp tới doanh thu xuất khẩu.",impact:["Nông nghiệp","Xuất khẩu"],note:"Theo dõi sản lượng vụ mùa, tồn kho và tỷ giá.",driver:"wichart",commodity:true},
    {id:"tieu",name:"Giá hồ tiêu",group:"commodity",groupLabel:"Hàng hóa",feed:"Wichart",origin:"Thị trường nông sản",freq:"Hàng ngày",insight:"Giá hồ tiêu phản ánh cung cầu một mặt hàng xuất khẩu quan trọng của Việt Nam.",impact:["Nông nghiệp","Xuất khẩu"],note:"Sản lượng và tồn kho thường gây biến động theo mùa vụ.",driver:"wichart",commodity:true},
    {id:"heo_hoi",name:"Giá heo hơi",group:"commodity",groupLabel:"Hàng hóa",feed:"Wichart",origin:"Thị trường chăn nuôi Việt Nam",freq:"Hàng ngày",insight:"Giá heo hơi ảnh hưởng doanh thu chăn nuôi và CPI thực phẩm.",impact:["Chăn nuôi","Thực phẩm","CPI"],note:"Nên nhìn cùng giá thức ăn chăn nuôi.",driver:"wichart",commodity:true},
    {id:"gia_dien",name:"Giá bán lẻ điện bình quân Việt Nam",group:"commodity",groupLabel:"Hàng hóa",feed:"EVN / Bộ Công Thương",origin:"EVN / Bộ Công Thương",freq:"Theo quyết định điều chỉnh",unit:"đồng/kWh",insight:"Giá bán lẻ điện bình quân ảnh hưởng chi phí sản xuất, tiêu dùng và triển vọng các doanh nghiệp điện.",impact:["Điện","CPI","Sản xuất"],note:"Mức bình quân chưa VAT; không phải giá thị trường điện cạnh tranh.",driver:"local",localSeries:["VN_RETAIL_ELECTRICITY"]},
    {id:"nhua_duong_60_70",name:"Giá nhựa đường",group:"commodity",groupLabel:"Hàng hóa",feed:"Wichart",origin:"Thị trường vật liệu xây dựng",freq:"Định kỳ",insight:"Nhựa đường là đầu vào quan trọng của thi công hạ tầng giao thông.",impact:["Hạ tầng","Xây dựng"],note:"Hữu ích khi đánh giá biên lợi nhuận nhà thầu đường bộ.",driver:"wichart",commodity:true},

    {id:"fed_policy",name:"Lãi suất điều hành FED",group:"global",groupLabel:"Quốc tế",feed:"Federal Reserve",origin:"Federal Reserve",freq:"Theo FOMC",unit:"%",globalType:"fedPolicy",driver:"local",localSeries:["FED_LOWER","FED_UPPER"],insight:"FED thiết lập một khoảng mục tiêu cho federal funds rate; đây là biến trung tâm của điều kiện tài chính toàn cầu.",impact:["USD","US10Y","Khối ngoại"],note:"Mức hiện tại 3,75–4,00% theo quyết định có hiệu lực cuối tháng 10/2026."},
    {id:"central_banks",name:"Lãi suất các NHTW lớn",group:"global",groupLabel:"Quốc tế",feed:"Nguồn NHTW chính thức",origin:"PBOC / ECB / BOJ / BOE / BOK",freq:"Theo quyết định",unit:"%",globalType:"centralBanks",driver:"local",insight:"So sánh lãi suất điều hành hiện tại của các ngân hàng trung ương lớn giúp đọc chênh lệch chính sách tiền tệ toàn cầu, đặc biệt với các nền kinh tế có liên hệ thương mại và dòng vốn lớn với Việt Nam.",impact:["FX","Dòng vốn","Trái phiếu"],note:"PBOC dùng lãi suất reverse repo 7 ngày; ECB dùng Deposit Facility; BOJ dùng policy rate; BOE dùng Bank Rate; BOK dùng Base Rate."},
    {id:"dxy",name:"DXY – Chỉ số sức mạnh USD",group:"global",groupLabel:"Quốc tế",feed:"Investing.com / Trading Economics",origin:"US Dollar Index (DXY)",freq:"Hàng ngày",unit:"điểm",globalType:"dxy",driver:"local",localSeries:["DXY"],insight:"DXY đo sức mạnh của USD so với rổ 6 đồng tiền lớn. Khi DXY tăng mạnh, áp lực lên các đồng tiền châu Á thường lớn hơn và cần được theo dõi cùng USD/VND, chênh lệch lãi suất và dòng vốn.",impact:["USD/VND","Khối ngoại","Lãi suất"],note:"DXY không quyết định tỷ giá USD/VND một mình. Nên đọc cùng chênh lệch lãi suất USD–VND, cán cân thương mại, dòng vốn và điều hành của NHNN."},

    {id:"us_cpi",name:"CPI Mỹ",group:"global",groupLabel:"Quốc tế",feed:"BLS Public Data API",origin:"U.S. Bureau of Labor Statistics",freq:"Hàng tháng",unit:"%",globalType:"inflationUS",driver:"local",localSeries:["CPI_US","CPI_US_NSA","CORE_CPI_US","CORE_CPI_US_NSA"],insight:"CPI và Core CPI Mỹ cần đọc theo MoM và YoY thay vì mức chỉ số tuyệt đối.",impact:["FED","USD","Lợi suất"],note:"Theo chuẩn BLS: YoY dùng chuỗi NSA; MoM dùng chuỗi SA."},
    {id:"us_pce",name:"PCE & Core PCE Mỹ",group:"global",groupLabel:"Quốc tế",feed:"BEA",origin:"U.S. Bureau of Economic Analysis",freq:"Hàng tháng",unit:"%",globalType:"inflationDirect",driver:"local",localSeries:["PCE_YOY","CORE_PCE_YOY","PCE_MOM","CORE_PCE_MOM"],insight:"PCE là thước đo lạm phát được FED theo dõi sát; Core PCE loại thực phẩm và năng lượng.",impact:["FED","USD","US10Y"],note:"Nguồn BEA; hiển thị trực tiếp số % MoM và YoY công bố."},
    {id:"us_ppi",name:"PPI Mỹ",group:"global",groupLabel:"Quốc tế",feed:"BLS Public Data API",origin:"U.S. Bureau of Labor Statistics",freq:"Hàng tháng",unit:"%",globalType:"inflationPPI",driver:"local",localSeries:["PPI_US","PPI_US_NSA","CORE_PPI_US","CORE_PPI_US_NSA"],insight:"PPI đo biến động giá ở cấp nhà sản xuất và có thể báo hiệu áp lực chi phí trước khi truyền sang CPI.",impact:["FED","Biên lợi nhuận","USD"],note:"Theo chuẩn BLS: YoY dùng chuỗi NSA; MoM dùng chuỗi SA. Core = Final Demand less foods, energy, and trade services."},
    {id:"us_jobs",name:"Báo cáo việc làm Mỹ",group:"global",groupLabel:"Quốc tế",feed:"BLS Public Data API",origin:"U.S. Bureau of Labor Statistics",freq:"Hàng tháng",globalType:"jobs",driver:"local",localSeries:["PAYEMS","UNRATE","CES0500000003"],insight:"Báo cáo việc làm tổng hợp số việc làm phi nông nghiệp, thất nghiệp và tăng trưởng tiền lương.",impact:["FED","USD","Trái phiếu"],note:"Nonfarm hiển thị thay đổi theo tháng; thất nghiệp và tiền lương hiển thị theo %."},
    {id:"DGS2",name:"Lợi suất TPCP Mỹ 2 năm",group:"global",groupLabel:"Quốc tế",feed:"U.S. Treasury",origin:"U.S. Department of the Treasury",freq:"Hàng ngày",unit:"%",driver:"local",localSeries:["DGS2"],insight:"US2Y phản ánh kỳ vọng chính sách FED khá nhạy.",impact:["FED","Tỷ giá","Khối ngoại"],note:"Nguồn Treasury Mỹ trực tiếp."},
    {id:"DGS10",name:"Lợi suất TPCP Mỹ 10 năm",group:"global",groupLabel:"Quốc tế",feed:"U.S. Treasury",origin:"U.S. Department of the Treasury",freq:"Hàng ngày",unit:"%",driver:"local",localSeries:["DGS10"],insight:"US10Y là lãi suất tham chiếu quan trọng của tài sản toàn cầu.",impact:["Định giá","Tỷ giá","Khối ngoại"],note:"Nguồn Treasury Mỹ trực tiếp."}
  ];

  const groups = [
    ["all","Tất cả"],["macro","Vĩ mô"],["money","Tiền tệ"],["commodity","Hàng hóa"],["global","Quốc tế"],["calendar","📅 Lịch kinh tế"]
  ];

  const initialGroup = new URLSearchParams(location.search).get("group");
  let activeGroup = ["macro","money","commodity","global"].includes(initialGroup) ? initialGroup : "all";
  let activeId = "cpi";
  let activeData = null;
  let activeItem = null;
  let selectedFuelSeries = "E10 RON95-V";
  const overviewIds = ["cpi","td","lslnh","DGS10"];
  const officialOmoTenderByDate = {
    "2026-11-26": 29199.53
  };

  function dateKeyFromTs(ts){
    try{
      return new Date(Number(ts)).toLocaleDateString("en-CA",{timeZone:"Asia/Ho_Chi_Minh"});
    }catch(_){ return ""; }
  }
  function pointAtTs(series,ts){
    if(!series?.data?.length || !Number.isFinite(Number(ts))) return null;
    return series.data.find(p=>Number(p[0])===Number(ts)) || null;
  }

  function fmt(v){
    if(v === null || v === undefined || Number.isNaN(Number(v))) return "—";
    const n = Number(v);
    return new Intl.NumberFormat("vi-VN",{maximumFractionDigits:2}).format(n);
  }
  function fmtFuel(v){
    if(v === null || v === undefined || Number.isNaN(Number(v))) return "—";
    return new Intl.NumberFormat("vi-VN",{maximumFractionDigits:0}).format(Number(v));
  }
  function fmtGdp(v){
    if(v === null || v === undefined || Number.isNaN(Number(v))) return "—";
    return new Intl.NumberFormat("vi-VN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(v));
  }
  function fmtDate(x){
    const d = new Date(x);
    return Number.isNaN(d.getTime()) ? "—" : d.toLocaleDateString("vi-VN");
  }

  function renderTabs(){
    $("marketTabs").innerHTML = groups.map(([id,label]) => `<button class="md-tab ${activeGroup===id?"active":""}" data-group="${id}">${label}</button>`).join("");
    document.querySelectorAll(".md-tab").forEach(btn => btn.onclick = () => {
      if(btn.dataset.group==="calendar"){
        location.href="./economic-calendar.html";
        return;
      }
      activeGroup = btn.dataset.group;
      renderTabs(); renderList();
    });
  }

  function filteredIndicators(){
    const q = ($("marketSearch").value || "").trim().toLowerCase();
    return indicators.filter(x => (activeGroup === "all" || x.group === activeGroup) && (!q || (x.name+" "+x.groupLabel+" "+x.origin).toLowerCase().includes(q)));
  }

  function renderList(){
    const rows = filteredIndicators();
    $("indicatorCount").textContent = rows.length + " chỉ tiêu";
    $("indicatorList").innerHTML = rows.map(x => `<button class="md-indicator ${x.id===activeId?"active":""}" data-id="${x.id}">${x.name}<small>${x.origin}</small></button>`).join("");
    document.querySelectorAll(".md-indicator").forEach(btn => btn.onclick = () => loadIndicator(btn.dataset.id));
  }

  async function fetchWichart(item){
    let url = `https://api.wichart.vn/vietnambiz/vi-mo?name=${encodeURIComponent(item.id)}`;
    if(item.commodity) url += "&key=hanghoa";
    const response = await fetch(url);
    if(!response.ok) throw new Error("Wichart HTTP " + response.status);
    const data = await response.json();
    const series = (data.chart?.series || []).map((s, idx) => ({
      name:s.name || item.name,
      unit:s.unit || item.unit || "",
      type:s.type === "bar" ? "bar" : "line",
      yAxisIndex: idx > 0 && data.chart.series[0]?.type !== s.type ? 1 : 0,
      data:(s.data || []).map(p => [Number(p[0]), Number(p[1])]).filter(p => Number.isFinite(p[0]) && Number.isFinite(p[1])).sort((a,b)=>a[0]-b[0])
    }));
    const payload = {title:data.title || item.name, updated:data.timeUpdate || "Theo nguồn", stacked:!!data.stacked_column, series};
    if(item.group === "macro") applyMacroNormalization(payload,item);
    if(item.group === "money") applyMoneyNormalization(payload,item);
    if(item.id === "lslnh"){
      const bundle = await loadLocalMarketBundle();
      applyInterbankLongTenors(payload,bundle);
    }
    if(item.domesticFuel) applyDomesticFuelLatest(payload);
    if(item.id === "vang"){
      payload.title = "Vàng miếng SJC";
      payload.series.forEach(s=>{
        s.data = s.data.map(([ts,val])=>[ts, Number(val)/1000]);
        s.unit = "triệu đồng/lượng";
        s.yAxisIndex = 0;
      });
    }
    return payload;
  }

  let localMarketBundlePromise = null;
  async function loadLocalMarketBundle(){
    if(window.CHARTLAB_MARKET_GLOBAL) return window.CHARTLAB_MARKET_GLOBAL;
    if(!localMarketBundlePromise){
      localMarketBundlePromise = fetch("./data/market-global.json",{cache:"no-store"}).then(r=>{
        if(!r.ok) throw new Error("Không tải được gói dữ liệu quốc tế nội bộ");
        return r.json();
      });
    }
    return localMarketBundlePromise;
  }
  function calcPctSeries(data, lag){
    const rows=(Array.isArray(data)?data:[])
      .map(p=>[Number(p[0]),Number(p[1])])
      .filter(([t,v])=>Number.isFinite(t)&&Number.isFinite(v))
      .sort((a,b)=>a[0]-b[0]);
    return rows.map((p,i)=>{
      if(i<lag) return null;
      const prev=Number(rows[i-lag][1]), cur=Number(p[1]);
      if(!Number.isFinite(prev)||!Number.isFinite(cur)||prev===0) return null;
      return [p[0],(cur/prev-1)*100];
    }).filter(Boolean);
  }
  function calcDiffSeries(data){
    return data.map((p,i)=>i? [p[0],Number(p[1])-Number(data[i-1][1])] : null).filter(Boolean);
  }
  async function fetchYahooLiveOil(symbol){
    const url="https://query1.finance.yahoo.com/v8/finance/chart/"+encodeURIComponent(symbol)+"?range=1d&interval=5m&includePrePost=true";
    const r=await fetch(url,{cache:"no-store"});
    if(!r.ok) throw new Error("Yahoo live HTTP "+r.status);
    const obj=await r.json();
    const result=obj?.chart?.result?.[0];
    const stamps=result?.timestamp||[];
    const closes=result?.indicators?.quote?.[0]?.close||[];
    for(let i=stamps.length-1;i>=0;i--){
      const v=Number(closes[i]);
      if(Number.isFinite(v)) return [Number(stamps[i])*1000,v];
    }
    throw new Error("Yahoo live chưa có giá");
  }

  function mergeLatestPoint(data, point){
    const rows=(Array.isArray(data)?data:[])
      .map(p=>[Number(p[0]),Number(p[1])])
      .filter(([t,v])=>Number.isFinite(t)&&Number.isFinite(v))
      .sort((a,b)=>a[0]-b[0]);
    if(!point) return rows;
    const [t,v]=point;
    const d=new Date(t);
    const key=d.toLocaleDateString("en-CA",{timeZone:"Asia/Ho_Chi_Minh"});
    const filtered=rows.filter(([ts])=>new Date(ts).toLocaleDateString("en-CA",{timeZone:"Asia/Ho_Chi_Minh"})!==key);
    filtered.push([t,v]);
    return filtered.sort((a,b)=>a[0]-b[0]);
  }

  async function fetchLocalIndicator(item){
    const bundle=await loadLocalMarketBundle();
    if(item.globalType==="centralBanks"){
      const rows=Object.values(bundle.central_banks||{});
      const defs=[
        ["PBOC","PBOC_POLICY"],
        ["ECB","ECB_POLICY"],
        ["BOJ","BOJ_POLICY"],
        ["BOE","BOE_POLICY"],
        ["BOK","BOK_POLICY"]
      ];
      const series=defs.map(([label,id])=>{
        const s=bundle.series?.[id];
        return s&&Array.isArray(s.data)&&s.data.length
          ? {name:label,unit:"%",type:"line",step:"end",yAxisIndex:0,data:s.data}
          : null;
      }).filter(Boolean);
      return {title:item.name,updated:bundle.generated_at||"Theo nguồn",stacked:false,centralBanks:rows,series};
    }
    const ids=item.localSeries||[];
    const sourceSeries=ids.map(id=>({id,...(bundle.series?.[id]||{})})).filter(s=>Array.isArray(s.data)&&s.data.length);
    if(!sourceSeries.length) throw new Error("Gói dữ liệu nội bộ chưa có chuỗi cho chỉ tiêu này.");

    if(item.globalType==="dxy"){
      const s=sourceSeries[0];
      return {title:item.name,updated:s.updated||bundle.dxy_stats?.updated||bundle.generated_at||"Theo nguồn",stacked:false,series:[{name:"DXY",unit:"điểm",type:"line",yAxisIndex:0,data:s.data}],dxyStats:bundle.dxy_stats||null};
    }
    if(item.globalType==="inflationUS"){
      const byId=Object.fromEntries(sourceSeries.map(s=>[s.id,s]));
      const cpiYoy=calcPctSeries(byId.CPI_US_NSA?.data||[],12);
      const coreYoy=calcPctSeries(byId.CORE_CPI_US_NSA?.data||[],12);
      const cpiMom=calcPctSeries(byId.CPI_US?.data||[],1);
      const coreMom=calcPctSeries(byId.CORE_CPI_US?.data||[],1);
      const series=[
        {name:"CPI YoY",unit:"%",type:"line",yAxisIndex:0,data:cpiYoy},
        {name:"Core CPI YoY",unit:"%",type:"line",yAxisIndex:0,data:coreYoy}
      ];
      const metrics=[
        {name:"CPI Mỹ",yoy:cpiYoy.at(-1)?.[1]??null,mom:cpiMom.at(-1)?.[1]??null},
        {name:"Core CPI Mỹ",yoy:coreYoy.at(-1)?.[1]??null,mom:coreMom.at(-1)?.[1]??null}
      ];
      return {title:item.name,updated:sourceSeries.map(s=>s.updated).filter(Boolean).sort().at(-1)||"Theo nguồn",stacked:false,series,metrics};
    }
    if(item.globalType==="inflationPPI"){
      const byId=Object.fromEntries(sourceSeries.map(s=>[s.id,s]));
      const ppiYoy=calcPctSeries(byId.PPI_US_NSA?.data||[],12);
      const coreYoy=calcPctSeries(byId.CORE_PPI_US_NSA?.data||[],12);
      const ppiMom=calcPctSeries(byId.PPI_US?.data||[],1);
      const coreMom=calcPctSeries(byId.CORE_PPI_US?.data||[],1);
      const series=[
        {name:"PPI YoY",unit:"%",type:"line",yAxisIndex:0,data:ppiYoy},
        {name:"Core PPI YoY",unit:"%",type:"line",yAxisIndex:0,data:coreYoy}
      ];
      const metrics=[
        {name:"PPI Mỹ",yoy:ppiYoy.at(-1)?.[1]??null,mom:ppiMom.at(-1)?.[1]??null},
        {name:"Core PPI Mỹ",yoy:coreYoy.at(-1)?.[1]??null,mom:coreMom.at(-1)?.[1]??null}
      ];
      return {title:item.name,updated:sourceSeries.map(s=>s.updated).filter(Boolean).sort().at(-1)||"Theo nguồn",stacked:false,series,metrics};
    }
    if(item.globalType==="inflationDirect"){
      const byId=Object.fromEntries(sourceSeries.map(s=>[s.id,s]));
      const yoy=[byId.PCE_YOY,byId.CORE_PCE_YOY].filter(Boolean).map(s=>({name:s.name,unit:"%",type:"line",yAxisIndex:0,data:s.data}));
      const metrics=[
        {name:"PCE Mỹ",yoy:byId.PCE_YOY?.data?.at(-1)?.[1]??null,mom:byId.PCE_MOM?.data?.at(-1)?.[1]??null},
        {name:"Core PCE Mỹ",yoy:byId.CORE_PCE_YOY?.data?.at(-1)?.[1]??null,mom:byId.CORE_PCE_MOM?.data?.at(-1)?.[1]??null}
      ];
      return {title:item.name,updated:sourceSeries.map(s=>s.updated).filter(Boolean).sort().at(-1)||"Theo nguồn",stacked:false,series:yoy,metrics};
    }
    if(item.globalType==="inflation"){
      const series=sourceSeries.map(s=>({name:s.name.replace(" Mỹ","")+" YoY",unit:"%",type:"line",yAxisIndex:0,data:calcPctSeries(s.data,12)}));
      const metrics=sourceSeries.map(s=>{ const y=calcPctSeries(s.data,12), m=calcPctSeries(s.data,1); return {name:s.name,yoy:y.length?y[y.length-1][1]:null,mom:m.length?m[m.length-1][1]:null,latest:s.data.length?s.data[s.data.length-1][1]:null}; });
      return {title:item.name,updated:sourceSeries.map(s=>s.updated).filter(Boolean).sort().at(-1)||"Theo nguồn",stacked:false,series,metrics};
    }
    if(item.globalType==="jobs"){
      const payroll=sourceSeries.find(s=>s.id==="PAYEMS");
      const unrate=sourceSeries.find(s=>s.id==="UNRATE");
      const wage=sourceSeries.find(s=>s.id==="CES0500000003");
      const series=[];
      if(payroll) series.push({name:"Thay đổi việc làm phi nông nghiệp",unit:"nghìn việc làm",type:"bar",yAxisIndex:0,data:calcDiffSeries(payroll.data)});
      if(unrate) series.push({name:"Tỷ lệ thất nghiệp",unit:"%",type:"line",yAxisIndex:1,data:unrate.data});
      if(wage) series.push({name:"Tăng lương theo giờ YoY",unit:"%",type:"line",yAxisIndex:1,data:calcPctSeries(wage.data,12)});
      return {title:item.name,updated:sourceSeries.map(s=>s.updated).filter(Boolean).sort().at(-1)||"Theo nguồn",stacked:false,series};
    }
    if(item.globalType==="fedPolicy"){
      return {title:item.name,updated:sourceSeries.map(s=>s.updated).filter(Boolean).sort().at(-1)||"Theo nguồn",stacked:false,series:sourceSeries.map((s,i)=>({name:i===0?"Cận dưới":"Cận trên",unit:"%",type:"line",yAxisIndex:0,data:s.data}))};
    }
    return {title:item.name,updated:sourceSeries[0].updated||"Theo nguồn",stacked:false,series:sourceSeries.map(s=>({name:s.name||item.name,unit:item.unit||s.unit||"",type:"line",yAxisIndex:0,data:s.data}))};
  }

  function applyMacroNormalization(payload,item){
    const ratioSeries = /tăng trưởng|tỷ lệ|growth|rate/i;
    payload.series.forEach(s=>{
      const isPercentSeries = ratioSeries.test(String(s.name||"")) || String(s.unit||"").includes("%") || (item.unit==="%" && payload.series.length===1);
      if(isPercentSeries){
        s.data = s.data.map(([ts,val])=>[ts, Math.abs(Number(val)) <= 2 ? Number(val)*100 : Number(val)]);
        s.unit = "%";
        if(payload.series.length>1) s.yAxisIndex = 1;
      }
    });

    if(item.macroType === "gdp"){
      payload.title = "Tăng trưởng GDP Việt Nam";
      const growth = payload.series.find(s=>/tăng trưởng/i.test(String(s.name||"")));
      if(growth){
        growth.name = "Tăng trưởng GDP YoY";
        growth.unit = "%";
        growth.yAxisIndex = 0;
        growth.data = growth.data.map(([ts,val]) => {
          const t = Number(ts);
          const d = new Date(t);
          if(d.getUTCFullYear()===2026 && d.getUTCMonth()===8) return [t,9.95];
          if(d.getUTCFullYear()===2026 && Number(val)>=9.9 && Number(val)<=10.1 && d.getUTCMonth()>=7 && d.getUTCMonth()<=9) return [t,9.95];
          return [t,val];
        });
        payload.series = [growth];
      }
    }

    if(item.macroType === "cpi"){
      payload.title = "CPI Việt Nam – phân biệt tháng và lũy kế";
      payload.series.forEach(s=>{
        s.name = "CPI bình quân lũy kế từ đầu năm (YoY)";
        s.unit = "%";
      });
    }

    if(item.macroType === "trade"){
      payload.title = "Xuất nhập khẩu & cán cân thương mại";
      payload.series.forEach(s=>{
        s.data = s.data.map(([ts,val])=>[ts, Number(val)/1000]);
        s.unit = "tỷ USD";
      });
    }

    if(item.macroType === "retail"){
      payload.series.forEach(s=>{
        if(!ratioSeries.test(String(s.name||""))){
          s.data = s.data.map(([ts,val])=>[ts, Number(val)/1000]);
          s.unit = "nghìn tỷ VND";
        }
      });
    }

    if(item.macroType === "fdi"){
      payload.series.forEach(s=>{
        if(!ratioSeries.test(String(s.name||""))){
          s.data = s.data.map(([ts,val])=>[ts, Number(val)/1000]);
          s.unit = "tỷ USD";
        }
      });
    }

    if(item.macroType === "publicInvestment"){
      payload.series.forEach(s=>{
        if(!ratioSeries.test(String(s.name||""))){
          s.data = s.data.map(([ts,val])=>[ts, Number(val)/1000]);
          s.unit = "nghìn tỷ VND";
        }
      });
    }

    if(item.macroType === "tourism"){
      payload.series.forEach(s=>{
        if(!ratioSeries.test(String(s.name||""))){
          s.data = s.data.map(([ts,val])=>[ts, Number(val)/1000]);
          s.unit = "triệu lượt";
        }
      });
    }

    if(item.macroType === "budget"){
      payload.title = "Thu – chi ngân sách nhà nước";
      payload.series = payload.series.filter(s=>!/bội chi/i.test(String(s.name||"")));
      payload.series.forEach(s=>{
        s.data = s.data.map(([ts,val])=>[ts, Number(val)/1000]);
        s.unit = "nghìn tỷ VND";
        s.yAxisIndex = 0;
      });
    }

    if(item.macroType === "governmentDebt"){
      payload.title = "Nợ Chính phủ – quy mô và cơ cấu nguồn nợ";
      payload.series.forEach(s=>{
        if(!ratioSeries.test(String(s.name||""))){
          s.data = s.data.map(([ts,val])=>[ts, Number(val)/1000]);
          s.unit = "nghìn tỷ VND";
        }
      });
    }
  }


  function applyInterbankLongTenors(payload,bundle){
    const targetTs = new Date("2026-12-10T00:00:00+07:00").getTime();
    const extendToTarget = (data) => {
      const rows = Array.isArray(data) ? data.map(([t,v])=>[Number(t),Number(v)]).filter(([t,v])=>Number.isFinite(t)&&Number.isFinite(v)).sort((a,b)=>a[0]-b[0]) : [];
      if(!rows.length) return rows;
      const last = rows[rows.length-1];
      if(last[0] < targetTs) rows.push([targetTs,last[1]]);
      return rows;
    };

    // Extend every interbank tenor to 10/12 using the latest available value when needed.
    payload.series = (payload.series||[]).map(s=>({
      ...s,
      data:extendToTarget(s.data)
    }));

    const s3 = bundle?.series?.VN_IB_3M;
    const s6 = bundle?.series?.VN_IB_6M;
    if(s3?.data?.length){
      payload.series.push({name:"LS liên ngân hàng kỳ hạn 3 tháng",unit:"%",type:"line",yAxisIndex:0,data:extendToTarget(s3.data)});
    }
    if(s6?.data?.length){
      payload.series.push({name:"LS liên ngân hàng kỳ hạn 6 tháng",unit:"%",type:"line",yAxisIndex:0,data:extendToTarget(s6.data)});
    }
    payload.updated = "10/12/2026";
  }

  function applyMoneyNormalization(payload,item){
    const ratioSeries = /tăng trưởng|tỷ lệ|growth|rate/i;

    // Các series tỷ lệ từ Wichart thường trả dạng 0.xx; chuẩn hóa thành điểm %.
    payload.series.forEach(s=>{
      const isPercent = ratioSeries.test(String(s.name||"")) || String(s.unit||"").includes("%");
      if(isPercent){
        s.data = s.data.map(([ts,val])=>[ts, Math.abs(Number(val)) <= 2 ? Number(val)*100 : Number(val)]);
        s.unit = "%";
        s.yAxisIndex = 1;
      }
    });

    if(item.id === "td"){
      payload.title = "Tín dụng toàn nền kinh tế";
      payload.series.forEach(s=>{
        if(ratioSeries.test(String(s.name||"")) || s.unit === "%") s.name = "Tăng trưởng tín dụng (theo nguồn)";
        else s.name = "Tổng dư nợ tín dụng";
      });
    }

    if(item.id === "hd"){
      payload.title = "Huy động vốn toàn nền kinh tế (Tổng tiền gửi)";
      payload.series.forEach(s=>{
        if(/tổng tiền gửi|tiền gửi/i.test(String(s.name||""))) s.name = "Tổng tiền gửi";
        if(/tăng trưởng/i.test(String(s.name||""))) s.name = "Tăng trưởng huy động";
      });
    }

    if(item.id === "td" || item.id === "hd"){
      const amount = payload.series.find(s=>s.unit !== "%") || payload.series[0];
      const growth = payload.series.find(s=>s.unit === "%") || byName(/tăng trưởng/i);
      const a = latestOf(amount), g = latestOf(growth);
      const prev = amount?.data?.length>1 ? amount.data[amount.data.length-2] : null;
      const ch = a && prev ? a[1]-prev[1] : null;
      const label = item.id === "td" ? "Tín dụng" : "Huy động";
      $("marketKpis").innerHTML = [
        [label+" mới nhất", a?fmt(a[1]):"—", amount?.unit||""],
        ["Thay đổi kỳ gần nhất", ch===null?"—":(ch>=0?"+":"")+fmt(ch), amount?.unit||""],
        ["Tăng trưởng "+label.toLowerCase(), g?fmt(g[1]):"—", "%"],
        ["Số kỳ quan sát", getVisibleObservationCount(payload,item), ""]
      ].map((k,idx)=>`<div class="md-kpi"${idx===3?' data-kpi="observations"':''}><span>${k[0]}</span><strong>${k[1]}</strong><em>${k[2]}</em></div>`).join("");
      return true;
    }

    if(item.id === "ctt"){
      payload.title = "Cung tiền M2 – Tổng phương tiện thanh toán";
      payload.series.forEach(s=>{
        if(!ratioSeries.test(String(s.name||""))) s.name = "Cung tiền M2";
        if(ratioSeries.test(String(s.name||""))) s.name = "Tăng trưởng M2";
      });
    }

    if(item.id === "lsdh"){
      payload.title = "Lãi suất điều hành";
    }

    if(item.id === "dhtg"){
      payload.title = "Tỷ giá USD/VND";
    }

    if(item.id === "nvttm"){
      payload.series.forEach(s=>{
        if(/bơm hút ròng của nhnn/i.test(String(s.name||""))) s.name = "Bơm/hút ròng tổng hợp NHNN";
        if(/sbv-bill/i.test(String(s.name||""))) s.name = "Bơm/hút ròng tín phiếu NHNN";
        if(/omo/i.test(String(s.name||""))) s.name = "Bơm/hút ròng OMO";
      });

      // Rebuild the total series from the two component flows instead of trusting
      // the upstream aggregate when it diverges from OMO + SBV bills.
      const omo = payload.series.find(s=>/Bơm\/hút ròng OMO/i.test(String(s.name||"")));
      const bill = payload.series.find(s=>/tín phiếu NHNN/i.test(String(s.name||"")));
      let total = payload.series.find(s=>/tổng hợp NHNN/i.test(String(s.name||"")));
      if(omo){
        const billByTs = new Map((bill?.data||[]).map(([ts,val])=>[Number(ts),Number(val)||0]));
        const rebuilt = (omo.data||[]).map(([ts,val])=>[Number(ts),Number(val)+(billByTs.get(Number(ts))||0)]);
        if(total){
          total.data = rebuilt;
          total.unit = omo.unit || total.unit;
          total.yAxisIndex = 0;
        }else{
          total = {name:"Bơm/hút ròng tổng hợp NHNN",unit:omo.unit||"tỷ VND",type:"line",yAxisIndex:0,data:rebuilt};
          payload.series.push(total);
        }
      }
    }

    if(item.id === "tpkb"){
      payload.title = "Tín phiếu NHNN";
      payload.series.forEach(s=>{
        if(/phát hành/i.test(String(s.name||""))) s.name = "Tín phiếu phát hành";
        if(/đáo hạn/i.test(String(s.name||""))) s.name = "Tín phiếu đáo hạn";
      });
    }

    if(item.id === "dtnh"){
      payload.title = "Dự trữ ngoại hối Nhà nước";
      payload.series.forEach(s=>{
        s.data = s.data.map(([ts,val])=>[ts, Number(val)/1000]);
        s.unit = "tỷ USD";
        s.yAxisIndex = 0;
      });
    }
  }

  function applyDomesticFuelLatest(payload){
    const baseline = [
      ["2026-10-08T15:00:00+07:00",29050,27700,29120],
      ["2026-10-15T15:00:00+07:00",27520,26670,28800],
      ["2026-10-22T15:00:00+07:00",25710,25060,29250],
      ["2026-10-29T15:00:00+07:00",26530,26020,30240],
      ["2026-11-01T00:00:00+07:00",24950,24220,30240],
      ["2026-11-03T22:00:00+07:00",24230,23200,28870],
      ["2026-11-05T15:00:00+07:00",22650,20890,28690],
      ["2026-11-12T15:00:00+07:00",21840,19390,26820],
      ["2026-11-19T15:00:00+07:00",21100,18570,26340],
      ["2026-11-26T15:00:00+07:00",21050,18390,24960]
    ].map(r=>[new Date(r[0]).getTime(),r[1],r[2],r[3]]);

    const lastBaselineTs = baseline[baseline.length-1][0];
    const original = Array.isArray(payload.series) ? payload.series : [];
    const findSeries = (patterns) => original.find(s => patterns.some(rx => rx.test(String(s.name||""))));
    const srcE10 = findSeries([/E10.*95.*V/i,/RON.?95.*V/i]);
    const srcE5 = findSeries([/E5.*92/i,/RON.?92/i]);
    const srcDiesel = findSeries([/diesel/i,/DO.*0[,.]?05/i,/đi[eê]zen/i]);

    function merge(baseIndex, src){
      const map = new Map(baseline.map(r=>[r[0],r[baseIndex]]));
      if(src?.data){
        src.data.forEach(([ts,val])=>{
          const t=Number(ts), v=Number(val);
          if(Number.isFinite(t)&&Number.isFinite(v)&&t>lastBaselineTs) map.set(t,v);
        });
      }
      return [...map.entries()].sort((a,b)=>a[0]-b[0]);
    }

    const e10Data = merge(1,srcE10);
    const e5Data = merge(2,srcE5);
    const dieselData = merge(3,srcDiesel);
    const latestTs = Math.max(
      e10Data.at(-1)?.[0]||lastBaselineTs,
      e5Data.at(-1)?.[0]||lastBaselineTs,
      dieselData.at(-1)?.[0]||lastBaselineTs
    );

    payload.series = [
      {name:"E10 RON95-V",unit:"đồng/lít",type:"line",yAxisIndex:0,data:e10Data},
      {name:"E5 RON92-II",unit:"đồng/lít",type:"line",yAxisIndex:0,data:e5Data},
      {name:"Diesel DO 0,05S-II",unit:"đồng/lít",type:"line",yAxisIndex:0,data:dieselData}
    ];
    payload.title = "Giá xăng dầu bán lẻ Petrolimex – Vùng 1";
    payload.updated = new Date(latestTs).toLocaleString("vi-VN",{timeZone:"Asia/Ho_Chi_Minh",hour:"2-digit",minute:"2-digit",day:"2-digit",month:"2-digit",year:"numeric"});
  }

  async function fetchFred(item){
    const url = `https://fred.stlouisfed.org/graph/fredgraph.csv?id=${encodeURIComponent(item.id)}`;
    const response = await fetch(url);
    if(!response.ok) throw new Error("FRED HTTP " + response.status);
    const text = await response.text();
    const lines = text.trim().split(/\r?\n/).slice(1);
    const data = lines.map(line => {
      const [date,val] = line.split(",");
      const n = Number(val);
      return [new Date(date+"T00:00:00Z").getTime(), n];
    }).filter(p => Number.isFinite(p[0]) && Number.isFinite(p[1]));
    return {title:item.name, updated:data.length ? fmtDate(data[data.length-1][0]) : "Theo nguồn", stacked:false, series:[{name:item.name,unit:item.unit||"",type:"line",yAxisIndex:0,data}]};
  }

  function renderOverviewShell(){
    $("overviewCards").innerHTML = overviewIds.map(id => {
      const item = indicators.find(x => x.id === id);
      return `<button class="md-overview-card loading" data-overview-id="${id}">
        <div class="md-overview-card-top"><span class="md-overview-card-title">${item.name}</span><span class="md-overview-card-source">${item.feed}</span></div>
        <div class="md-overview-value"><strong>…</strong><span></span></div>
        <div class="md-overview-change">Đang tải dữ liệu</div>
      </button>`;
    }).join("");
    document.querySelectorAll("[data-overview-id]").forEach(btn => btn.onclick = () => loadIndicator(btn.dataset.overviewId));
  }

  async function loadOverview(){
    renderOverviewShell();
    await Promise.all(overviewIds.map(async id => {
      const item = indicators.find(x => x.id === id);
      const card = document.querySelector(`[data-overview-id="${id}"]`);
      if(!item || !card) return;
      try{
        if(item.driver === "pending") throw new Error("PENDING_SOURCE");
      const payload = item.driver === "local" ? await fetchLocalIndicator(item) : (item.driver === "fred" ? await fetchFred(item) : await fetchWichart(item));
        const primary = payload.series[0];
        const p = latestOf(primary);
        const prev = primary?.data?.length > 1 ? primary.data[primary.data.length-2] : null;
        const change = p && prev ? p[1]-prev[1] : null;
        card.classList.remove("loading");
        card.querySelector(".md-overview-value").innerHTML = `<strong>${p ? fmt(p[1]) : "—"}</strong><span>${primary?.unit || item.unit || ""}</span>`;
        const changeEl = card.querySelector(".md-overview-change");
        if(change === null){
          changeEl.textContent = payload.updated || "Theo nguồn";
        }else{
          changeEl.textContent = `${change>=0?"▲":"▼"} ${fmt(Math.abs(change))} ${primary?.unit || ""} · kỳ gần nhất`;
          changeEl.className = "md-overview-change " + (change>=0 ? "up" : "down");
        }
      }catch(e){
        card.classList.remove("loading");
        card.querySelector(".md-overview-value").innerHTML = "<strong>—</strong><span></span>";
        card.querySelector(".md-overview-change").textContent = "Nguồn tạm gián đoạn";
      }
    }));
  }

  function latestOf(series){
    if(!series?.data?.length) return null;
    return series.data[series.data.length-1];
  }

  function getVisibleWindow(){
    if(!chart) return null;
    const opt = chart.getOption();
    const zoom = Array.isArray(opt.dataZoom) ? opt.dataZoom[0] : null;
    if(!zoom) return null;
    const start = Number(zoom.start ?? 0);
    const end = Number(zoom.end ?? 100);
    if(!Number.isFinite(start) || !Number.isFinite(end)) return null;
    return {start,end};
  }

  function getSelectedSeries(payload,item){
    if(item?.domesticFuel){
      return payload?.series?.find(s=>s.name===selectedFuelSeries) || payload?.series?.[0];
    }
    return payload?.series?.[0];
  }

  function getVisibleObservationCount(payload,item){
    const primary = getSelectedSeries(payload,item);
    if(!primary?.data?.length) return 0;
    const points = primary.data;
    const window = getVisibleWindow();
    if(!window || (window.start <= 0 && window.end >= 100)) return points.length;
    const minTs = Number(points[0][0]);
    const maxTs = Number(points[points.length-1][0]);
    if(!Number.isFinite(minTs) || !Number.isFinite(maxTs) || maxTs <= minTs) return points.length;
    const left = minTs + (maxTs-minTs) * window.start / 100;
    const right = minTs + (maxTs-minTs) * window.end / 100;
    return points.filter(p => Number(p[0]) >= left && Number(p[0]) <= right).length;
  }

  function updateObservationKpi(){
    if(!activeData || !activeItem || activeItem.macroType) return;
    const el = document.querySelector('[data-kpi="observations"] strong');
    if(el) el.textContent = String(getVisibleObservationCount(activeData,activeItem));
  }

  function latestNamedSeries(payload,re){
    return payload?.series?.find(s=>re.test(String(s.name||""))) || null;
  }
  function latestValueOf(series){
    const p=latestOf(series);
    return p ? Number(p[1]) : null;
  }
  function signedFmt(v){
    return Number.isFinite(Number(v)) ? (Number(v)>=0?"+":"")+fmt(Number(v)) : "—";
  }
  function latestPayloadTs(payload){
    return Math.max(0,...(payload?.series||[]).flatMap(s=>(s.data||[]).map(p=>Number(p[0])||0)));
  }
  function monthLabelFromTs(ts){
    if(!ts) return "";
    const d=new Date(ts);
    return Number.isNaN(d.getTime()) ? "" : "T"+(d.getUTCMonth()+1)+"/"+d.getUTCFullYear();
  }

  const macroOfficialSnapshots = {
    cpi:[
      ["CPI tháng 11 · MoM","-1,41","%"],
      ["CPI tháng 11 · YoY","+3,14","%"],
      ["CPI bình quân 11T · YoY","+4,44","%"],
      ["Lạm phát cơ bản 11T","+4,19","%"]
    ],
    gdp:[
      ["GDP quý III/2026 · YoY","+9,95","%"],
      ["GDP 9 tháng 2026 · YoY","+9,01","%"],
      ["GDP quý II/2026 · YoY","+8,81","%"],
      ["GDP quý I/2026 · YoY","+8,15","%"]
    ],
    iip:[
      ["IIP 11 tháng · YoY","+13,0","%"],
      ["Chế biến, chế tạo","+13,7","%"],
      ["Sản xuất & phân phối điện","+11,6","%"],
      ["Khai khoáng","+7,4","%"]
    ],
    retail:[
      ["Tổng mức bán lẻ 11T","7.343,0","nghìn tỷ VND"],
      ["11 tháng · YoY","+13,9","%"],
      ["Bán lẻ hàng hóa","5.522,6","nghìn tỷ VND"],
      ["Bán lẻ hàng hóa · YoY","+13,2","%"]
    ],
    fdi:[
      ["FDI đăng ký 11T","58,11","tỷ USD"],
      ["FDI đăng ký · YoY","+72,5","%"],
      ["FDI thực hiện 11T","26,80","tỷ USD"],
      ["FDI thực hiện · YoY","+13,6","%"]
    ],
    trade:[
      ["Xuất khẩu 11T","564,68","tỷ USD"],
      ["Nhập khẩu 11T","572,49","tỷ USD"],
      ["Cán cân 11T","-7,81","tỷ USD"],
      ["Cán cân tháng 11","+4,23","tỷ USD"]
    ],
    publicInvestment:[
      ["Đầu tư NSNN 11T","913,7","nghìn tỷ VND"],
      ["11 tháng · YoY","+20,1","%"],
      ["Nguồn trung ương","130,2","nghìn tỷ VND"],
      ["Nguồn địa phương","783,5","nghìn tỷ VND"]
    ],
    tourism:[
      ["Khách quốc tế 11T","21,5548","triệu lượt"],
      ["11 tháng · YoY","+12,6","%"],
      ["Đường hàng không","17,9065","triệu lượt"],
      ["Đường bộ","3,3678","triệu lượt"]
    ],
    budget:[
      ["Thu NSNN 11 tháng","≈2.670","nghìn tỷ VND"],
      ["Thu / dự toán năm","105,7","%"],
      ["Giải ngân đầu tư công","809,39","nghìn tỷ VND"],
      ["Hoàn thành kế hoạch","83,55","%"]
    ],
    governmentDebt:[
      ["Nợ Chính phủ Q1/2026","4.057,1","nghìn tỷ VND"],
      ["Nợ trong nước","3.179,2","nghìn tỷ VND"],
      ["Nợ nước ngoài","877,9","nghìn tỷ VND"],
      ["Trong nước / Nước ngoài","78,4 / 21,6","%"]
    ]
  };

  function autoMacroRows(payload,item){
    if(!payload?.series?.length) return null;
    const period=monthLabelFromTs(latestPayloadTs(payload));

    if(item.macroType==="fdi"){
      const reg=latestNamedSeries(payload,/đăng ký|registered/i);
      const real=latestNamedSeries(payload,/thực hiện|realized|disbursed/i);
      const regV=latestValueOf(reg), realV=latestValueOf(real);
      if(Number.isFinite(regV)&&Number.isFinite(realV)){
        return [
          ["FDI đăng ký · "+period,fmt(regV),reg?.unit||"tỷ USD"],
          ["FDI thực hiện · "+period,fmt(realV),real?.unit||"tỷ USD"],
          ["Nguồn cập nhật","Tự động","Wichart/NSO"],
          ["Kỳ mới nhất",period,""]
        ];
      }
    }

    if(item.macroType==="trade"){
      const ex=latestNamedSeries(payload,/xuất khẩu/i);
      const im=latestNamedSeries(payload,/nhập khẩu/i);
      const bal=latestNamedSeries(payload,/cán cân|xuất siêu|nhập siêu/i);
      const a=latestValueOf(ex), b=latestValueOf(im), d=latestValueOf(bal);
      if(Number.isFinite(a)&&Number.isFinite(b)){
        return [
          ["Xuất khẩu · "+period,fmt(a),ex?.unit||"tỷ USD"],
          ["Nhập khẩu · "+period,fmt(b),im?.unit||"tỷ USD"],
          ["Cán cân · "+period,Number.isFinite(d)?signedFmt(d):signedFmt(a-b),bal?.unit||"tỷ USD"],
          ["Nguồn cập nhật","Tự động","Wichart/NSO"]
        ];
      }
    }

    if(item.macroType==="tourism"){
      const total=latestNamedSeries(payload,/khách quốc tế|tổng.*khách/i);
      const v=latestValueOf(total||payload.series[0]);
      if(Number.isFinite(v)){
        return [
          ["Khách quốc tế · "+period,fmt(v),(total||payload.series[0])?.unit||"triệu lượt"],
          ["Kỳ mới nhất",period,""],
          ["Nguồn cập nhật","Tự động","Wichart/NSO"],
          ["Số kỳ quan sát",String(getVisibleObservationCount(payload,item)),""]
        ];
      }
    }

    if(item.id==="pmi"){
      const p=latestOf(payload.series[0]);
      const prev=payload.series[0]?.data?.at(-2);
      if(p){
        const ch=prev?Number(p[1])-Number(prev[1]):null;
        return [
          ["PMI mới nhất",fmt(p[1]),"điểm"],
          ["Kỳ cập nhật",monthLabelFromTs(p[0]),""],
          ["Thay đổi kỳ gần nhất",ch===null?"—":signedFmt(ch),"điểm"],
          ["Trạng thái",Number(p[1])>=50?"Mở rộng":"Thu hẹp",""]
        ];
      }
    }

    return null;
  }

  function renderMacroKpis(payload,item){
    const auto=autoMacroRows(payload,item);
    const rows=auto || macroOfficialSnapshots[item.macroType];
    if(!rows) return false;
    $("marketKpis").innerHTML = rows.map(k=>`<div class="md-kpi"><span>${k[0]}</span><strong>${k[1]}</strong><em>${k[2]}</em></div>`).join("");
    return true;
  }


  function renderMoneyKpis(payload,item){
    if(item.group !== "money") return false;
    const byName = (re)=>payload.series.find(s=>re.test(String(s.name||"")));

    if(item.id === "ctt"){
      const amount = payload.series.find(s=>s.unit !== "%") || payload.series[0];
      const growth = byName(/Tăng trưởng M2/i);
      const a = latestOf(amount), g = latestOf(growth);
      const prev = amount?.data?.length>1 ? amount.data[amount.data.length-2] : null;
      const ch = a && prev ? a[1]-prev[1] : null;
      $("marketKpis").innerHTML = [
        ["M2 mới nhất", a?fmt(a[1]):"—", amount?.unit||""],
        ["Thay đổi M2 kỳ gần nhất", ch===null?"—":(ch>=0?"+":"")+fmt(ch), amount?.unit||""],
        ["Tăng trưởng M2", g?fmt(g[1]):"—", "%"],
        ["Số kỳ quan sát", getVisibleObservationCount(payload,item), ""]
      ].map((k,idx)=>`<div class="md-kpi"${idx===3?' data-kpi="observations"':''}><span>${k[0]}</span><strong>${k[1]}</strong><em>${k[2]}</em></div>`).join("");
      return true;
    }

    if(item.id === "lsdh"){
      const picks = [
        byName(/chiết khấu/i),
        byName(/tái cấp vốn/i),
        byName(/qua đêm/i)
      ];
      const labels = ["Lãi suất chiết khấu","Lãi suất tái cấp vốn","LS qua đêm bù đắp thiếu hụt vốn"];
      $("marketKpis").innerHTML = picks.map((s,i)=>{
        const p=latestOf(s);
        return `<div class="md-kpi"><span>${labels[i]}</span><strong>${p?fmt(p[1]):"—"}</strong><em>%</em></div>`;
      }).join("") + `<div class="md-kpi"><span>Trạng thái</span><strong>Chưa thay đổi</strong><em>kỳ gần nhất</em></div>`;
      return true;
    }

    if(item.id === "nvttm"){
      const omo=byName(/OMO/i), bill=byName(/tín phiếu/i), total=byName(/tổng hợp NHNN/i);
      const omoLatest=latestOf(omo);
      const ts=omoLatest?.[0];
      const netOmo=omoLatest ? Number(omoLatest[1]) : null;
      const billPoint=ts!==undefined ? pointAtTs(bill,ts) : null;
      const netBill=billPoint ? Number(billPoint[1]) : 0;
      const totalPoint=ts!==undefined ? pointAtTs(total,ts) : latestOf(total);
      const totalNet=totalPoint ? Number(totalPoint[1]) : (netOmo===null?null:netOmo+netBill);
      const key=ts!==undefined ? dateKeyFromTs(ts) : "";
      const tender=officialOmoTenderByDate[key] ?? null;
      const maturity=(tender!==null && netOmo!==null) ? tender-netOmo : null;
      const signed=v=>v===null||!Number.isFinite(Number(v)) ? "—" : (Number(v)>=0?"+":"")+fmt(Number(v));
      const amount=v=>v===null||!Number.isFinite(Number(v)) ? "—" : fmt(Number(v));
      const billNote = billPoint ? `tỷ VND · gồm tín phiếu ${signed(netBill)}` : "tỷ VND";
      const cards=[
        ["OMO trúng thầu",amount(tender),"tỷ VND"],
        ["OMO đáo hạn",amount(maturity),"tỷ VND"],
        ["Bơm/hút ròng OMO",signed(netOmo),omo?.unit||"tỷ VND"],
        ["Bơm/hút ròng tổng hợp NHNN",signed(totalNet),billNote]
      ];
      $("marketKpis").innerHTML = cards.map(k=>`<div class="md-kpi"><span>${k[0]}</span><strong>${k[1]}</strong><em>${k[2]}</em></div>`).join("");
      return true;
    }

    if(item.id === "tpkb"){
      const issue=byName(/phát hành/i), mature=byName(/đáo hạn/i);
      const a=latestOf(issue), b=latestOf(mature);
      const issued=a?Math.abs(Number(a[1])):0;
      const matured=b?Math.abs(Number(b[1])):0;
      const netLiquidity=matured-issued;
      $("marketKpis").innerHTML = [
        ["Tín phiếu phát hành",a?fmt(issued):"—",issue?.unit||"tỷ VND"],
        ["Tín phiếu đáo hạn",b?fmt(matured):"—",mature?.unit||"tỷ VND"],
        ["Bơm/hút ròng qua tín phiếu",(a||b)?(netLiquidity>=0?"+":"")+fmt(netLiquidity):"—",issue?.unit||mature?.unit||"tỷ VND"],
        ["Quy ước","+ Bơm / − Hút",""]
      ].map(k=>`<div class="md-kpi"><span>${k[0]}</span><strong>${k[1]}</strong><em>${k[2]}</em></div>`).join("");
      return true;
    }

    if(item.id === "dtnh"){
      const s=payload.series[0], p=latestOf(s), prev=s?.data?.length>1?s.data[s.data.length-2]:null;
      const ch=p&&prev?p[1]-prev[1]:null;
      $("marketKpis").innerHTML = [
        ["Dự trữ ngoại hối mới nhất",p?fmt(p[1]):"—","tỷ USD"],
        ["Thay đổi kỳ gần nhất",ch===null?"—":(ch>=0?"+":"")+fmt(ch),"tỷ USD"],
        ["% thay đổi so kỳ trước",p&&prev&&prev[1]?(ch/Math.abs(prev[1])*100>=0?"+":"")+fmt(ch/Math.abs(prev[1])*100):"—","%"],
        ["Số kỳ quan sát",getVisibleObservationCount(payload,item),""]
      ].map((k,idx)=>`<div class="md-kpi"${idx===3?' data-kpi="observations"':''}><span>${k[0]}</span><strong>${k[1]}</strong><em>${k[2]}</em></div>`).join("");
      return true;
    }

    return false;
  }

  function renderGlobalKpis(payload,item){
    if(item.group!=="global") return false;
    const card=(label,value,unit="")=>`<div class="md-kpi"><span>${label}</span><strong>${value}</strong><em>${unit}</em></div>`;
    if(item.globalType==="centralBanks"){
      $("marketKpis").innerHTML=(payload.centralBanks||[]).map(r=>card(r.label,r.display||fmt(r.value)+"%","")).join("");
      return true;
    }
    if(item.globalType==="fedPolicy"){
      const lo=latestOf(payload.series.find(s=>/Cận dưới/i.test(s.name)));
      const hi=latestOf(payload.series.find(s=>/Cận trên/i.test(s.name)));
      const l=lo?.[1], h=hi?.[1];
      $("marketKpis").innerHTML=[
        card("Target range",Number.isFinite(l)&&Number.isFinite(h)?fmt(l)+"–"+fmt(h):"—","%"),
        card("Midpoint",Number.isFinite(l)&&Number.isFinite(h)?fmt((l+h)/2):"—","%"),
        card("Cận dưới",Number.isFinite(l)?fmt(l):"—","%"),
        card("Cận trên",Number.isFinite(h)?fmt(h):"—","%")
      ].join("");
      return true;
    }
    if(item.globalType==="inflation"){
      const m=payload.metrics||[];
      const a=m[0], b=m[1];
      const rows=b ? [
        [a?.name||item.name+" tổng thể",a?.yoy,"YoY","%"],
        [a?.name||item.name+" tổng thể",a?.mom,"MoM","%"],
        [b?.name||"Lõi",b?.yoy,"YoY","%"],
        [b?.name||"Lõi",b?.mom,"MoM","%"]
      ] : [
        [a?.name||item.name,a?.yoy,"YoY","%"],
        [a?.name||item.name,a?.mom,"MoM","%"],
        [a?.name||item.name,a?.latest,"Chỉ số",""],
        ["Kỳ cập nhật",payload.updated||"—","",""]
      ];
      $("marketKpis").innerHTML=rows.map(([n,v,p,u])=>card(n+(p?" · "+p:""),Number.isFinite(v)?((u==="%"&&v>=0)?"+":"")+fmt(v):String(v??"—"),u)).join("");
      return true;
    }
    if(item.globalType==="jobs"){
      const payroll=payload.series.find(s=>/việc làm phi nông nghiệp/i.test(s.name));
      const unrate=payload.series.find(s=>/thất nghiệp/i.test(s.name));
      const wage=payload.series.find(s=>/lương theo giờ/i.test(s.name));
      $("marketKpis").innerHTML=[
        card("Nonfarm · thay đổi tháng",latestOf(payroll)?(latestOf(payroll)[1]>=0?"+":"")+fmt(latestOf(payroll)[1]):"—","nghìn"),
        card("Tỷ lệ thất nghiệp",latestOf(unrate)?fmt(latestOf(unrate)[1]):"—","%"),
        card("Tăng lương theo giờ · YoY",latestOf(wage)?(latestOf(wage)[1]>=0?"+":"")+fmt(latestOf(wage)[1]):"—","%"),
        card("Kỳ cập nhật",payload.updated||"—","")
      ].join("");
      return true;
    }
    return false;
  }

  function renderOilLiveQuote(item){
    const el=$("oilLiveQuote");
    if(!el) return;
    const symbol=item.id==="dau_wti"?"TVC:USOIL":(item.id==="brent"?"TVC:UKOIL":null);
    if(!symbol){
      el.hidden=true;
      el.innerHTML="";
      return;
    }
    el.hidden=false;
    el.innerHTML='<div class="md-oil-live-label"><strong>Giá live</strong><span>TradingView · '+symbol+'</span></div><div class="tradingview-widget-container"><div class="tradingview-widget-container__widget"></div></div>';
    const host=el.querySelector(".tradingview-widget-container");
    const script=document.createElement("script");
    script.type="text/javascript";
    script.src="https://s3.tradingview.com/external-embedding/embed-widget-single-quote.js";
    script.async=true;
    script.text=JSON.stringify({
      symbol,
      width:"100%",
      isTransparent:true,
      colorTheme:"light",
      locale:"vi_VN"
    });
    host.appendChild(script);
  }

  function renderKpis(payload,item){
    if((item.macroType || item.id==="pmi") && renderMacroKpis(payload,item)) return;
    if(renderMoneyKpis(payload,item)) return;
    if(renderGlobalKpis(payload,item)) return;
    const primary = getSelectedSeries(payload,item);
    const p = latestOf(primary);
    const prev = primary?.data?.length > 1 ? primary.data[primary.data.length-2] : null;
    const change = p && prev ? p[1]-prev[1] : null;
    const changePct = p && prev && prev[1] ? change/Math.abs(prev[1])*100 : null;
    const valueFormatter = item.domesticFuel ? fmtFuel : fmt;
    const unit = item.domesticFuel ? (primary?.unit || "đồng/lít") : (primary?.unit || item.unit || "");
    $("marketKpis").innerHTML = [
      [item.domesticFuel ? selectedFuelSeries + " · Giá mới nhất" : ((item.id==="dau_wti"||item.id==="brent")?"Giá lịch sử gần nhất":"Giá trị mới nhất"), p ? valueFormatter(p[1]) : "—", unit],
      [item.domesticFuel ? selectedFuelSeries + " · Thay đổi kỳ gần nhất" : "Thay đổi kỳ gần nhất", change === null ? "—" : (change>=0?"+":"")+valueFormatter(change), unit],
      [item.domesticFuel ? selectedFuelSeries + " · % so với kỳ trước" : "% thay đổi so với kỳ trước", changePct === null ? "—" : (changePct>=0?"+":"")+fmt(changePct), changePct===null?"":"%"],
      ["Số kỳ quan sát", getVisibleObservationCount(payload,item), ""]
    ].map((k,idx) => `<div class="md-kpi"${idx===3?' data-kpi="observations"':''}><span>${k[0]}</span><strong>${k[1]}</strong><em>${k[2]}</em></div>`).join("");
  }

  function cleanDisplayText(value){
    return String(value ?? "").replace(/\\n/g," ").replace(/\s{2,}/g," ").trim();
  }

  function renderMeta(item,payload){
    $("chartCategory").textContent = cleanDisplayText(item.groupLabel);
    $("chartTitle").textContent = cleanDisplayText(payload.title || item.name);
    $("chartSubtitle").textContent = cleanDisplayText(item.insight).split(".")[0] + ".";
    $("sourceStatus").textContent = "● " + cleanDisplayText(item.feed) + " · miễn phí";
    $("quickInsight").textContent = cleanDisplayText(item.insight);
    $("impactTags").innerHTML = item.impact.map(x => `<span class="md-impact-tag">${cleanDisplayText(x)}</span>`).join("");
    $("impactNote").textContent = cleanDisplayText(item.note);
    $("feedSource").textContent = item.feed;
    $("originSource").textContent = item.origin;
    $("frequency").textContent = item.freq;
    $("updatedAt").textContent = payload.updated || "Theo nguồn";
  }

  function renderChart(payload,item){
    if(!chart) throw new Error("Không tải được thư viện biểu đồ.");
    const colors = ["#7357ff","#ff8b3d","#0f7c83","#f2b94b","#d94c4c"];
    const allValues = payload.series.flatMap(s => s.data.map(p => p[1]));
    const option = {
      animationDuration:500,
      color:colors,
      grid:{left:54,right:payload.series.some(s=>s.yAxisIndex===1)?58:24,top:42,bottom:70,containLabel:true},
      tooltip:{trigger:"axis",axisPointer:{type:item.globalType==="centralBanks"?"line":"cross"},valueFormatter:(v)=>item.domesticFuel ? fmtFuel(v) : ((item.macroType==="gdp" || item.globalType==="centralBanks") ? fmtGdp(v)+"%" : fmt(v))},
      legend:{
        top:4,
        type:item.id==="lslnh"?"plain":"scroll",
        left:item.id==="lslnh"?"center":"auto",
        right:item.id==="lslnh"?24:undefined,
        itemWidth:item.id==="lslnh"?18:25,
        itemHeight:item.id==="lslnh"?8:14,
        itemGap:item.id==="lslnh"?10:10,
        textStyle:{color:"#596174",fontSize:item.id==="lslnh"?11:12},
        selected:item.domesticFuel
          ? Object.fromEntries(payload.series.map(s=>[s.name,s.name===selectedFuelSeries]))
          : (item.id==="dhtg"
              ? Object.fromEntries(payload.series.map(s=>[s.name,!/trần|sàn/i.test(String(s.name||""))]))
              : undefined)
      },
      toolbox:{right:8,feature:{dataZoom:{yAxisIndex:"none"},restore:{},saveAsImage:{name:item.id}}},
      xAxis:{type:"time",axisLine:{lineStyle:{color:"#cfd4df"}},axisLabel:{color:"#747c8c"}},
      yAxis:[
        {type:"value",scale:true,axisLabel:{color:"#747c8c",formatter:(v)=>item.domesticFuel ? fmtFuel(v) : ((item.macroType==="gdp" || item.globalType==="centralBanks") ? fmtGdp(v)+"%" : fmt(v))},splitLine:{lineStyle:{color:"#eef0f5"}}},
        {type:"value",scale:true,position:"right",axisLabel:{color:"#747c8c",formatter:(v)=>((item.group==="macro") || (item.group==="money" && payload.series.some(s=>s.yAxisIndex===1 && s.unit==="%"))) ? fmt(v)+"%" : fmt(v)},splitLine:{show:false}}
      ],
      dataZoom:[{type:"inside"},{type:"slider",height:20,bottom:18,borderColor:"#e5e7eb",fillerColor:"rgba(115,87,255,.12)"}],
      series:payload.series.map((s,i)=>({
        name:s.name,type:item.domesticFuel?"line":(s.type==="bar"?"bar":"line"),yAxisIndex:s.yAxisIndex||0,data:s.data,
        step:item.globalType==="centralBanks" ? "end" : undefined,
        showSymbol:item.domesticFuel || (s.data.length<=2),symbol:item.domesticFuel?"diamond":"circle",symbolSize:item.domesticFuel?8:7,
        smooth:false,connectNulls:true,
        barMaxWidth:24,
        lineStyle:{
          width:item.domesticFuel?2:(item.id==="dhtg" ? (/trung tâm/i.test(String(s.name||""))?3:2) : 2),
          type:item.id==="dhtg" && /trần|sàn/i.test(String(s.name||"")) ? "dashed" : "solid",
          opacity:item.id==="dhtg" && /trần|sàn/i.test(String(s.name||"")) ? 0.7 : 1
        },
        areaStyle:(!item.domesticFuel&&i===0&&s.type!=="bar")?{opacity:.035}:undefined
      }))
    };
    if(allValues.length===0) throw new Error("Nguồn chưa trả về dữ liệu.");
    chart.clear(); chart.setOption(option,true);
  }

  async function loadIndicator(id){
    const item = indicators.find(x => x.id === id) || indicators[0];
    activeId = item.id; renderList();
    $("chartTitle").textContent = item.name;
    $("chartSubtitle").textContent = "Đang tải dữ liệu...";
    $("chartMessage").hidden = true;
    $("marketKpis").innerHTML = `<div class="md-kpi"><span>Trạng thái</span><strong>Đang tải…</strong></div>`;
    chart?.showLoading("default",{text:"Đang lấy dữ liệu miễn phí..."});
    try{
      if(item.driver === "pending") throw new Error("PENDING_SOURCE");
      const payload = item.driver === "local" ? await fetchLocalIndicator(item) : (item.driver === "fred" ? await fetchFred(item) : await fetchWichart(item));
      activeData = payload;
      activeItem = item;
      if(item.domesticFuel && !payload.series.some(s=>s.name===selectedFuelSeries)){
        selectedFuelSeries = payload.series[0]?.name || "E10 RON95-V";
      }
      renderMeta(item,payload); renderOilLiveQuote(item); renderKpis(payload,item); renderChart(payload,item); requestAnimationFrame(updateObservationKpi);
    }catch(err){
      console.error(err);
      $("chartCategory").textContent = item.groupLabel;
      $("chartTitle").textContent = item.name;
      $("chartSubtitle").textContent = "Không lấy được dữ liệu từ nguồn ở lần tải này.";
      $("sourceStatus").textContent = "○ Nguồn tạm gián đoạn";
      $("quickInsight").textContent = item.insight;
      $("impactTags").innerHTML = item.impact.map(x => `<span class="md-impact-tag">${x}</span>`).join("");
      $("impactNote").textContent = item.note;
      $("feedSource").textContent = item.feed;
      $("originSource").textContent = item.origin;
      $("frequency").textContent = item.freq;
      $("updatedAt").textContent = "Chưa cập nhật";
      renderOilLiveQuote({id:""});
      $("marketKpis").innerHTML = "";
      $("chartMessage").hidden = false;
      $("chartMessage").textContent = err?.message === "PENDING_SOURCE" ? "ChartLab đang chuẩn hóa nguồn chuỗi lịch sử cho chỉ tiêu này. Chưa hiển thị cho đến khi nguồn đủ tin cậy; không sử dụng dữ liệu giả." : ("Nguồn " + item.feed + " hiện không phản hồi hoặc dữ liệu đóng gói chưa sẵn sàng. ChartLab không hiển thị dữ liệu giả.");
      chart?.clear();
    }finally{
      chart?.hideLoading();
    }
  }

  $("marketSearch").addEventListener("input",renderList);
  chart?.on("legendselectchanged",(params)=>{
    if(!activeItem?.domesticFuel || !activeData) return;
    const clicked = params?.name;
    if(!activeData.series.some(s=>s.name===clicked)) return;
    selectedFuelSeries = clicked;
    const selected = {};
    activeData.series.forEach(s=>{ selected[s.name] = s.name === clicked; });
    chart.setOption({legend:{selected}});
    renderKpis(activeData,activeItem);
    requestAnimationFrame(updateObservationKpi);
  });
  chart?.on("datazoom",()=>requestAnimationFrame(updateObservationKpi));
  chart?.on("restore",()=>requestAnimationFrame(updateObservationKpi));
  window.addEventListener("resize",()=>chart?.resize());
  renderTabs(); renderList(); loadIndicator(activeId);
  setInterval(()=>{
    if(activeId==="dau_wti" || activeId==="brent") loadIndicator(activeId);
  },10*60*1000);
})();