/* ChartLab — curated compare pages for commonly confused patterns */
(function(){
  const PAIRS=[
    {
      names:['Inverted Hammer','Shooting Star'],
      title:'Cùng bóng trên dài — khác vị trí, khác hàm ý.',
      key:'Điểm phân biệt quyết định là prior trend: sau nhịp giảm nghiêng về Inverted Hammer; sau nhịp tăng nghiêng về Shooting Star.',
      rows:[
        ['Hình dạng','Thân nhỏ gần đáy range, upper shadow dài','Thân nhỏ gần đáy range, upper shadow dài'],
        ['Context','Sau downtrend / gần support','Sau uptrend / gần resistance'],
        ['Hàm ý','Potential bullish reversal','Potential bearish reversal'],
        ['Xác nhận','Bullish follow-through, mạnh hơn khi vượt High','Bearish follow-through, mạnh hơn khi phá Low'],
        ['Sai khi','Giá phá Low và tạo đáy thấp hơn','Giá vượt High và tiếp tục tạo đỉnh mới']
      ]
    },
    {
      names:['Doji','Spinning Top'],
      title:'Đều là lưỡng lự — khác nhau ở kích thước real body.',
      key:'Doji có Open và Close gần như trùng nhau; Spinning Top vẫn có một real body nhỏ nhưng nhìn thấy rõ.',
      rows:[
        ['Real body','Gần như bằng 0 / Open ≈ Close','Nhỏ nhưng vẫn hữu hình'],
        ['Shadows','Có thể ngắn hoặc dài','Thường có shadow hai phía'],
        ['Ý nghĩa','Neutral / indecision','Neutral / indecision'],
        ['Context','Càng đáng chú ý ở trend extreme/key level','Càng đáng chú ý ở trend extreme/consolidation'],
        ['Xác nhận','Breakout khỏi range theo context','Breakout/follow-through theo context']
      ]
    },
    {
      names:['Piercing Pattern','Dark Cloud Cover'],
      title:'Hai mẫu đối xứng — một ở đáy, một ở đỉnh.',
      key:'Piercing là bullish reversal sau downtrend; Dark Cloud Cover là bearish reversal sau uptrend. Cả hai đều đọc độ xuyên sâu vào real body nến đầu.',
      rows:[
        ['Nến đầu','Nến giảm dài','Nến tăng dài'],
        ['Nến hai','Nến tăng mở dưới giá thấp nhất của nến đầu rồi hồi sâu','Nến giảm mở trên giá cao nhất của nến đầu rồi giảm sâu'],
        ['Mốc quan trọng','Giá đóng cửa nến hai nằm trên điểm giữa nhưng dưới giá mở cửa của nến đầu','Giá đóng cửa nến hai nằm dưới điểm giữa nhưng trên giá mở cửa của nến đầu'],
        ['Context','Downtrend','Uptrend'],
        ['Xác nhận','Tăng tiếp / phá kháng cự','Giảm tiếp / phá hỗ trợ']
      ]
    },
    {
      names:['Morning Star','Evening Star'],
      title:'Cùng cấu trúc ba nến, nhưng trái ngược về bối cảnh và hướng đảo chiều.',
      key:'Morning Star hình thành sau downtrend và nghiêng bullish; Evening Star hình thành sau uptrend và nghiêng bearish.',
      rows:[
        ['Nến 1','Giảm dài','Tăng dài'],
        ['Nến 2','Nến thân nhỏ có khoảng trống dưới thân nến đầu','Nến thân nhỏ có khoảng trống trên thân nến đầu'],
        ['Nến 3','Tăng, đóng trên điểm giữa thân nến đầu','Giảm, đóng dưới điểm giữa thân nến đầu'],
        ['Context','Downtrend','Uptrend'],
        ['Invalidation','Phá đáy star','Vượt đỉnh star']
      ]
    },
    {
      names:['Dragonfly Doji','Gravestone Doji'],
      title:'Một từ chối giá thấp — một từ chối giá cao.',
      key:'Dragonfly có thân Doji gần High và lower shadow dài; Gravestone có thân Doji gần Low và upper shadow dài. Cả hai đều context-dependent.',
      rows:[
        ['Vị trí Open≈Close','Gần High','Gần Low'],
        ['Shadow nổi bật','Lower shadow dài','Upper shadow dài'],
        ['Context đáng chú ý','Sau decline / tại support','Sau advance / tại resistance'],
        ['Cách đọc','Lower-price rejection','Upper-price rejection'],
        ['Lưu ý','Không tự báo hiệu tăng giá nếu thiếu bối cảnh','Không tự báo hiệu giảm giá nếu thiếu bối cảnh']
      ]
    },
    {
      names:['Harami Pattern','Engulfing Pattern'],
      title:'Một mẫu co vào — một mẫu bao phủ ra ngoài.',
      key:'Harami cho thấy real body nến hai co vào trong thân nến một; Engulfing cho thấy real body nến hai trái màu bao phủ thân nến một.',
      rows:[
        ['Quan hệ body','Nến 2 nằm trong body nến 1','Body nến 2 bao phủ body nến 1'],
        ['Momentum','Co lại / cảnh báo thay đổi','Chuyển quyền kiểm soát mạnh hơn'],
        ['Màu nến 2','Màu nến thứ hai không bắt buộc trái màu','Trái màu với nến 1'],
        ['Tín hiệu','Reversal warning','Reversal candidate'],
        ['Xác nhận','Breakout khỏi thân/range theo hướng đảo chiều','Follow-through theo hướng Engulfing']
      ]
    }
  ];
  window.CHARTLAB_CURATED_COMPARE_DEFS=PAIRS;

  function findByName(name){ return (window.CHARTLAB_PATTERNS||window.patterns||[]).find(p=>p.name===name); }
  function pairRoute(a,b){ return '#/compare/'+a.id+'/'+b.id; }
  function esc(s=''){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}

  function resolved(){
    return PAIRS.map(x=>{
      const a=findByName(x.names[0]), b=findByName(x.names[1]);
      return a&&b?{...x,a,b}:null;
    }).filter(Boolean);
  }

  function compareDiagram(p){return learningDiagram(p.id,'hero');}
  function viCompareText(s=''){return (window.CHARTLAB_VI_FIRST?.translateText(s,{start:true}) || String(s)).trim();}
  function cleanCompareVi(p){
    const en=String(p?.name||'').trim();
    let vi=String(p?.viName||'').trim();
    if(!vi) return '';
    return vi;
  }

  function content(x){
    const {a,b}=x;
    return `
      <div class="compare-v2 curated-compare">
        <div class="breadcrumb">
          <button class="link-button" data-nav="/pattern/${a.id}">${esc(a.name)}</button><span>›</span>
          <b>So sánh với ${esc(b.name)}</b>
        </div>
        <section class="compare-v2-hero">
          <span class="kicker">SO SÁNH MẪU HÌNH</span>
          <h1><span>${esc(a.name)}</span> <i>vs</i> <span>${esc(b.name)}</span></h1>
          <p>${esc(viCompareText(x.title))}</p>
        </section>
        <section class="compare-v2-cards">
          <article class="compare-v2-card">
            <div class="compare-v2-head"><span class="compare-v2-tag">${a.candles} nến · ${esc(viCompareText(a.signalType||''))}</span><h2>${esc(a.name)}</h2><h3>${esc(cleanCompareVi(a))}</h3></div>
            <div class="compare-v2-candle">${compareDiagram(a)}</div>
            <p><b>Bối cảnh:</b> ${esc(viCompareText(a.context||'Phụ thuộc bối cảnh'))}.</p>
          </article>
          <article class="compare-v2-card">
            <div class="compare-v2-head"><span class="compare-v2-tag">${b.candles} nến · ${esc(viCompareText(b.signalType||''))}</span><h2>${esc(b.name)}</h2><h3>${esc(cleanCompareVi(b))}</h3></div>
            <div class="compare-v2-candle">${compareDiagram(b)}</div>
            <p><b>Bối cảnh:</b> ${esc(viCompareText(b.context||'Phụ thuộc bối cảnh'))}.</p>
          </article>
        </section>
        <section class="compare-v2-key"><span class="kicker">KHÁC BIỆT CỐT LÕI</span><h2>${esc(viCompareText(x.key))}</h2></section>
        <section class="compare-v2-table">
          <div class="compare-v2-row header"><span>Tiêu chí</span><span>${esc(a.name)}</span><span>${esc(b.name)}</span></div>
          ${x.rows.map(r=>`<div class="compare-v2-row"><b>${esc(viCompareText(r[0]))}</b><span>${esc(viCompareText(r[1]))}</span><span>${esc(viCompareText(r[2]))}</span></div>`).join('')}
        </section>
        <section class="rule-box lesson-v2-rule">
          <span>NGUYÊN TẮC CHARTLAB</span>
          <h3>Đừng chọn mẫu chỉ vì hình giống nhau.</h3>
          <p>Ưu tiên theo thứ tự: hình dạng → xu hướng trước đó → vùng giá quan trọng → xác nhận. Nếu ảnh biểu đồ thiếu bối cảnh, chưa nên cố chọn một tên mẫu.</p>
        </section>
        <div class="compare-v2-actions">
          <button class="secondary" data-nav="/pattern/${a.id}">← ${esc(a.name)}</button>
          <button class="secondary" data-nav="/pattern/${b.id}">${esc(b.name)} →</button>
        </div>
      </div>`;
  }

  const originalComparePage=comparePage;
  comparePage=function curatedComparePage(idA,idB){
    const candidate=resolved().find(p=>(p.a.id===idA&&p.b.id===idB)||(p.b.id===idA&&p.a.id===idB));
    if(!candidate)return originalComparePage(idA,idB);
    const x=candidate.a.id===idA?candidate:{...candidate,a:candidate.b,b:candidate.a,rows:candidate.rows.map(r=>[r[0],r[2],r[1]])};
    return pageWrap(content(x));
  };
  function exposePairs(){
    window.CHARTLAB_CURATED_COMPARE_PAIRS=resolved().map(x=>({a:x.a.id,b:x.b.id,names:x.names}));
  }
  exposePairs();
})();
