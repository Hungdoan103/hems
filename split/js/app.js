(function(){
      "use strict";

      /* ---------- fine ink-line sense icons ---------- */
      var SENSE_ICONS = {
        sight: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12 C5.5 5.8 9 4 12 4 C15 4 18.5 5.8 21.5 12 C18.5 18.2 15 20 12 20 C9 20 5.5 18.2 2.5 12 Z"/><circle cx="12" cy="12" r="3.4"/><path d="M12 5.4 V3.4 M5.6 7.2 L4.2 5.6 M18.4 7.2 L19.8 5.6"/></svg>',
        hearing: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10.2 C7 6.4 9.2 4 12.2 4 C15.4 4 17.5 6.6 17.5 10 C17.5 12.6 16.2 13.9 15 15.2 C13.9 16.4 13.2 17.4 13.2 18.6 C13.2 20 12.2 21 10.6 21 C8.9 21 7.8 19.8 7.8 18.2"/><path d="M10.2 10.4 C10.2 8.6 11.1 7.6 12.3 7.6 C13.6 7.6 14.5 8.7 14.5 10.1 C14.5 11.9 13.2 12.6 12.4 13.9"/></svg>',
        smell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 C12.6 6 13.8 7.4 13.8 9.6 C13.8 12.4 11.6 14.6 8.9 14.6 C8.2 14.6 7.6 14.4 7 14.1"/><path d="M15.4 5.2 C16.4 7.2 17.6 8.8 17.6 11.2 C17.6 15.4 14.6 18.6 10.4 19.4"/><path d="M5.4 18.8 C7.4 20 9.6 20.6 12 20.4"/></svg>',
        taste: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5 C6.8 7 9.4 6 12 6 C14.6 6 17.2 7 20 9.5 C17.2 12.2 14.7 13.4 12 13.4 C9.3 13.4 6.8 12.2 4 9.5 Z"/><path d="M8.6 13.2 C9.2 16.4 10.4 18.6 12 19.6 C13.6 18.6 14.8 16.4 15.4 13.2"/><path d="M12 14.8 V17.6"/></svg>',
        touch: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21 C7 21 3.8 17.4 3.8 12.6 C3.8 7.6 7.4 3.8 12.2 3.8 C16.8 3.8 20.2 7.2 20.2 11.8 C20.2 15.4 18 18.4 14.6 19.4"/><path d="M12 17.4 C9.4 17.4 7.4 15.3 7.4 12.5 C7.4 9.6 9.3 7.4 12 7.4 C14.5 7.4 16.4 9.3 16.4 11.8 C16.4 13.9 15.2 15.6 13.4 16.3"/><path d="M12 13.8 C11 13.8 10.3 13 10.3 12 C10.3 10.9 11 10.2 12 10.2 C12.9 10.2 13.6 10.9 13.6 11.9"/></svg>'
      };
      var SENSES = [
        { id:"sight",   name:"Sight",   vn:"Nhìn",   element:"Wood",  color:"var(--wood)" },
        { id:"hearing", name:"Hearing", vn:"Nghe",   element:"Water", color:"var(--water)" },
        { id:"smell",   name:"Smell",   vn:"Ngửi",   element:"Metal", color:"var(--metal)" },
        { id:"taste",   name:"Taste",   vn:"Nếm",    element:"Fire",  color:"var(--fire)" },
        { id:"touch",   name:"Touch",   vn:"Chạm",   element:"Earth", color:"var(--earth)" }
      ];
      function senseById(id){ for (var i=0;i<SENSES.length;i++) if (SENSES[i].id===id) return SENSES[i]; return SENSES[0]; }

      /* ---------- Đông Sơn drum (generated star + rings) ---------- */
      function starPoints(cx, cy, spikes, outer, inner){
        var pts = [], step = Math.PI / spikes;
        for (var i=0;i<2*spikes;i++){
          var r = (i%2===0)? outer : inner, a = i*step - Math.PI/2;
          pts.push((cx + r*Math.cos(a)).toFixed(1) + "," + (cy + r*Math.sin(a)).toFixed(1));
        }
        return pts.join(" ");
      }
      function drumSVG(){
        var tris = "";
        for (var i=0;i<24;i++){
          var a1 = (i/24)*Math.PI*2, a2 = ((i+1)/24)*Math.PI*2;
          var x1 = 100 + 84*Math.cos(a1), y1 = 100 + 84*Math.sin(a1);
          var xm = 100 + 74*Math.cos((a1+a2)/2), ym = 100 + 74*Math.sin((a1+a2)/2);
          var x2 = 100 + 84*Math.cos(a2), y2 = 100 + 84*Math.sin(a2);
          tris += '<polygon points="'+x1.toFixed(1)+','+y1.toFixed(1)+' '+xm.toFixed(1)+','+ym.toFixed(1)+' '+x2.toFixed(1)+','+y2.toFixed(1)+'"/>';
        }
        return '<circle cx="100" cy="100" r="96" fill="none" stroke="#8F753A" stroke-width="2"/>'
          + '<circle cx="100" cy="100" r="88" fill="none" stroke="#8F753A" stroke-width="1"/>'
          + '<g fill="none" stroke="#8F753A" stroke-width="1.1">' + tris + '</g>'
          + '<circle cx="100" cy="100" r="70" fill="none" stroke="#8F753A" stroke-width="1.4"/>'
          + '<circle cx="100" cy="100" r="56" fill="none" stroke="#8F753A" stroke-width="1"/>'
          + '<circle cx="100" cy="100" r="34" fill="none" stroke="#8F753A" stroke-width="1.4"/>'
          + '<polygon points="' + starPoints(100,100,12,30,11) + '" fill="#8F753A" opacity="0.85"/>';
      }
      var drums = document.querySelectorAll("[data-drum]");
      for (var d=0; d<drums.length; d++) drums[d].innerHTML = drumSVG();

      /* ---------- region motifs ---------- */
      var MOTIFS = {
        all: '<svg class="motif" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="4.6"/><path d="M12 3.6 V1.8 M12 22.2 V20.4 M3.6 12 H1.8 M22.2 12 H20.4"/></svg>',
        north: '<svg class="motif" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="5.4"/><path d="M12 8.2 L13.1 10.9 L16 11 L13.7 12.8 L14.5 15.6 L12 14 L9.5 15.6 L10.3 12.8 L8 11 L10.9 10.9 Z"/></svg>',
        central: '<svg class="motif" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3.4 H15 M12 3.4 V5.4"/><path d="M7.4 8.2 C8.6 6.2 10.2 5.4 12 5.4 C13.8 5.4 15.4 6.2 16.6 8.2 L15.2 9.6 H8.8 Z"/><path d="M8.8 9.6 V15.4 C8.8 17.4 10.2 18.8 12 18.8 C13.8 18.8 15.2 17.4 15.2 15.4 V9.6"/><path d="M10.4 21 C11.4 20.2 12.6 20.2 13.6 21"/></svg>',
        south: '<svg class="motif" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.4 15.6 C6 13.4 8.6 13.4 11.2 15.6 C13.8 17.8 16.4 17.8 19 15.6"/><path d="M5.4 10.8 H18.6 L16.8 15 H7.2 Z"/><path d="M12 10.8 V6.4 M12 6.4 L16.4 8.4"/></svg>'
      };
      /* ---------- region button artwork — one bold inline SVG per
         region, drawn on a 240×96 canvas and sliced to fill the whole
         button: Đông Sơn drum faces (all), terraces under highland
         peaks (north), Hội An lanterns (central), Mekong waves and
         cargo boats (south). Colours come from the button's --art-*
         variables, so the same drawing turns cream-and-gold on the
         chosen lacquer button and follows the theme. ---------- */
      var REGION_ART = {
        all: '<svg class="region-art" viewBox="0 0 240 96" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'
          + '<circle class="fl" cx="42" cy="48" r="35"/><circle class="fl" cx="198" cy="48" r="35"/>'
          + '<circle class="ln" cx="42" cy="48" r="35"/><circle class="ln" cx="42" cy="48" r="24"/>'
          + '<circle class="ln" cx="198" cy="48" r="35"/><circle class="ln" cx="198" cy="48" r="24"/>'
          + '<polygon class="ac" points="42.0,35.0 43.4,42.7 48.5,36.7 45.9,44.1 53.3,41.5 47.3,46.6 55.0,48.0 47.3,49.4 53.3,54.5 45.9,51.9 48.5,59.3 43.4,53.3 42.0,61.0 40.6,53.3 35.5,59.3 38.1,51.9 30.7,54.5 36.7,49.4 29.0,48.0 36.7,46.6 30.7,41.5 38.1,44.1 35.5,36.7 40.6,42.7"/>'
          + '<polygon class="ac" points="198.0,35.0 199.4,42.7 204.5,36.7 201.9,44.1 209.3,41.5 203.3,46.6 211.0,48.0 203.3,49.4 209.3,54.5 201.9,51.9 204.5,59.3 199.4,53.3 198.0,61.0 196.6,53.3 191.5,59.3 194.1,51.9 186.7,54.5 192.7,49.4 185.0,48.0 192.7,46.6 186.7,41.5 194.1,44.1 191.5,36.7 196.6,42.7"/>'
          + '<path class="ln2" d="M42 4 v8 M42 84 v8 M-2 48 h8 M86 48 h8 M154 48 h8 M234 48 h8 M198 4 v8 M198 84 v8"/>'
          + '<path class="ln2" d="M120 13 l6 7 -6 7 -6 -7 Z M120 69 l6 7 -6 7 -6 -7 Z"/></svg>',
        north: '<svg class="region-art" viewBox="0 0 240 96" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'
          + '<circle class="ln" cx="120" cy="140" r="50"/><circle class="ln" cx="120" cy="140" r="68"/>'
          + '<circle class="ln" cx="120" cy="140" r="86"/><circle class="ln" cx="120" cy="140" r="104"/>'
          + '<circle class="ln" cx="120" cy="140" r="122"/>'
          + '<path class="ln" d="M-4 38 L28 12 L60 38"/><path class="ln" d="M180 38 L212 12 L244 38"/>'
          + '<path class="ln2" d="M16 24 l12 -10 12 10 M198 25 l12 -10 12 10"/>'
          + '<circle class="ac" cx="120" cy="15" r="6.5"/></svg>',
        central: '<svg class="region-art" viewBox="0 0 240 96" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'
          + '<ellipse class="fl" cx="38" cy="44" rx="19" ry="25"/><ellipse class="fl" cx="202" cy="44" rx="19" ry="25"/>'
          + '<ellipse class="fl" cx="120" cy="22" rx="12" ry="12"/>'
          + '<path class="ln2" d="M38 8 V17 M202 8 V17 M120 0 V4"/>'
          + '<path class="ln" d="M27 17 H49 M191 17 H213 M111 4 H129"/>'
          + '<ellipse class="ln" cx="38" cy="44" rx="19" ry="25"/><ellipse class="ln" cx="202" cy="44" rx="19" ry="25"/>'
          + '<ellipse class="ln" cx="120" cy="22" rx="12" ry="12"/>'
          + '<path class="ln2" d="M38 17 V71 M29.5 21 C33 36 33 52 29.5 67 M46.5 21 C43 36 43 52 46.5 67"/>'
          + '<path class="ln2" d="M202 17 V71 M193.5 21 C197 36 197 52 193.5 67 M210.5 21 C207 36 207 52 210.5 67"/>'
          + '<path class="ln2" d="M120 4 V34 M114.5 7 C116.8 16 116.8 25 114.5 31 M125.5 7 C123.2 16 123.2 25 125.5 31"/>'
          + '<path class="ln" d="M27 71 H49 M191 71 H213 M111 34 H129"/>'
          + '<path class="ln2" d="M32 71 v7 M38 71 v9 M44 71 v7 M196 71 v7 M202 71 v9 M208 71 v7 M116 34 v6 M120 34 v8 M124 34 v6"/>'
          + '<circle class="ac" cx="38" cy="44" r="3.2"/><circle class="ac" cx="202" cy="44" r="3.2"/><circle class="ac" cx="120" cy="22" r="2.4"/>'
          + '<circle class="ac" cx="82" cy="18" r="2.4"/><circle class="ac" cx="158" cy="18" r="2.4"/>'
          + '<circle class="ac" cx="82" cy="78" r="2"/><circle class="ac" cx="158" cy="78" r="2"/></svg>',
        south: '<svg class="region-art" viewBox="0 0 240 96" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'
          + '<path class="ln" d="M-6 17 q10 -11 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0"/>'
          + '<path class="ln" d="M-6 83 q10 -11 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0"/>'
          + '<path class="fl" d="M10 46 h62 l-8 11 h-46 Z"/><path class="fl" d="M170 46 h62 l-8 11 h-46 Z"/>'
          + '<path class="ln" d="M10 46 h62 l-8 11 h-46 Z"/><path class="ln" d="M170 46 h62 l-8 11 h-46 Z"/>'
          + '<path class="ln" d="M27 46 C30 32 52 32 55 46"/><path class="ln" d="M187 46 C190 32 212 32 215 46"/>'
          + '<path class="ln2" d="M41 34 v-7 M201 34 v-7"/>'
          + '<path class="ln2" d="M92 68 q9 -9 18 0 t18 0 t18 0"/></svg>'
      };
      var REGIONS = [
        { id:"all", name:"All Vietnam", desc:"One long country, three weathers of the heart — wander the whole road.", count:"12 journeys" },
        { id:"north", name:"North", desc:"A thousand-year capital, festival drums and terraces that climb into cloud.", count:"4 journeys" },
        { id:"central", name:"Central", desc:"Imperial courts, lantern-lit streets and a long, bright coast.", count:"4 journeys" },
        { id:"south", name:"South", desc:"Rivers that carry markets on their backs, garden shade and Tết blossom.", count:"4 journeys" }
      ];

      /* ---------- journeys data ---------- */
      var JOURNEYS = [
        { id:"ho-guom", region:"north", regionName:"North", season:"Autumn", months:"Quanh năm · đẹp nhất buổi sớm", featured:true, img:"assets/img-02.webp", heroCaption:"Tháp Rùa soi bóng trên mặt hồ buổi sớm",
          title:"Hồ Gươm — Một vòng hồ, ngàn năm Thăng Long", lead:"sight", days:"Nửa ngày · khoảng 3 giờ", pace:"Đi bộ vòng hồ, kể chuyện tại chỗ",
          intro:"Hồ Hoàn Kiếm nhỏ thôi — một vòng đi bộ chưa đầy hai cây số — mà là nơi Thăng Long – Hà Nội giữ trái tim mình suốt ngàn năm. Ở đây, một thanh gươm báu được trả lại cho Rùa thần, một ngọn bút đá viết lên trời xanh, một cây cầu đỏ đón nắng sớm, và quanh hồ là phố cổ với những món ăn mà người lần đầu đến Hà Nội, chưa thử thì coi như chưa tới. Cuội mời bạn đi một vòng hồ thật chậm: nghe chuyện trước, rồi để câu chuyện dẫn vào bữa ăn.",
          stops:[
            { name:"Tượng đài Lý Thái Tổ, bờ đông hồ", sense:"sight", img:"assets/img-03.webp", caption:"Tượng đài Lý Thái Tổ bên bờ hồ", headline:"Nơi vòng hồ bắt đầu — người mở đất Thăng Long", hook:"Khởi hành dưới chân tượng vị vua dời đô về Thăng Long năm 1010.", text:"Vòng hồ mở ra dưới chân tượng đài Lý Thái Tổ, vị vua năm 1010 viết Chiếu dời đô và chọn vùng đất rồng bay lên làm kinh đô muôn đời. Tượng đồng cao hơn mười mét, tay cầm chiếu, mắt nhìn về phía hồ — như thể người mở đất vẫn đứng canh cho thành phố hơn một nghìn năm sau. Đứng ở đây buổi sớm, khi quảng trường còn thưa người và mặt hồ còn phẳng như gương, là lúc đẹp nhất để bắt đầu câu chuyện Thăng Long." },
            { name:"Tháp Rùa, giữa hồ", sense:"sight", img:"assets/img-04.webp", caption:"Tháp Rùa trên đảo Rùa, nhìn từ bờ hồ", headline:"Ngọn tháp nhỏ và thanh gươm trả lại cho Rùa thần", hook:"Ngắm ngọn tháp trên đảo Rùa và nghe truyền thuyết hồ mang tên Hoàn Kiếm.", text:"Giữa hồ, trên đảo Rùa cỏ xanh, Tháp Rùa đứng lặng với ba tầng đá rêu phong — xây từ những năm 1880, nhỏ bé mà thành biểu tượng của cả Hà Nội. Tên hồ cũng từ nơi này mà ra: tương truyền sau khi đánh thắng giặc Minh, vua Lê Lợi trả thanh gươm báu cho Rùa thần Kim Quy ngay trên mặt hồ, và hồ Tả Vọng từ đó mang tên Hoàn Kiếm — hồ trả gươm. Hồ còn từng là nhà của những cụ rùa lớn trăm tuổi; cụ rùa cuối cùng rời hồ năm 2016, nay được lưu giữ trong đền Ngọc Sơn, để người đến sau vẫn được nhìn tận mắt nhân chứng của truyền thuyết." },
            { name:"Tháp Bút — Đài Nghiên, cửa đền Ngọc Sơn", sense:"touch", img:"assets/img-05.jpg", caption:"Tháp Bút với ba chữ “Tả thanh thiên” và Đài Nghiên bên cạnh", headline:"Ngọn bút viết lên trời xanh", hook:"Đọc ba chữ “Tả thanh thiên” khắc đỏ trên thân tháp đá.", text:"Trước khi qua cầu vào đền, hãy dừng lại ở Tháp Bút. Năm 1865, nhà nho Nguyễn Siêu cho dựng ngọn tháp đá năm tầng trên nền đá tượng hình núi Ngọc Bội, đỉnh tháp tạc hình ngòi bút lông hướng thẳng lên trời, thân tháp khắc ba chữ đỏ: “Tả thanh thiên” — viết lên trời xanh. Ngay bên cạnh là Đài Nghiên, nghiên mực bằng đá tạc hình nửa quả đào, đặt trên lưng ba chú ếch — bút và nghiên của người sĩ phu, dựng giữa lối vào đền như một lời nhắc: đất này trọng chữ nghĩa trước hết. Người Hà Nội xưa đi thi, đi làm quan, đều ghé qua đây như ghé qua một lời chúc." },
            { name:"Cầu Thê Húc", sense:"sight", img:"assets/img-06.jpg", caption:"Cầu Thê Húc sơn đỏ bắc qua mặt hồ xanh", headline:"Cây cầu đỏ đón ánh nắng đầu tiên", hook:"Đi trên cây cầu gỗ đỏ cong như vành trăng nối bờ hồ với đảo Ngọc.", text:"Cầu Thê Húc sơn đỏ son, cong cong như vành trăng, nối bờ hồ với đảo Ngọc. Tên cầu nghĩa là nơi đậu lại của ánh nắng ban mai — và quả thật, buổi sớm là lúc cầu đẹp nhất, khi nắng đầu ngày rọi xiên qua làn sương, mặt cầu đỏ rực lên trên nền nước xanh ngọc. Cầu gỗ đầu tiên bắc từ năm 1865, cùng thời với Tháp Bút; dáng cầu hôm nay là kết quả của nhiều lần dựng lại, nhưng sắc đỏ trên mặt hồ xanh thì chưa bao giờ đổi — nó là một trong những khung hình được chụp nhiều nhất của Hà Nội." },
            { name:"Đền Ngọc Sơn, đảo Ngọc", sense:"smell", img:"assets/img-07.webp", caption:"Cổng đền Ngọc Sơn nhìn từ cầu Thê Húc", headline:"Ngôi đền trên đảo Ngọc — hương trầm và cụ Rùa", hook:"Vào đền thắp hương, thăm cụ Rùa và nghe chuyện Văn Xương Đế Quân.", text:"Qua cầu là đền Ngọc Sơn, ngôi đền trên đảo Ngọc thờ Văn Xương Đế Quân — vị thần của văn chương và khoa cử — cùng Trần Hưng Đạo, Lã Động Tân và Quan Vũ. Khói hương trong đền quyện với mùi nước hồ theo gió lùa qua cửa, thành một thứ hương rất riêng của buổi sớm Hà Nội. Trong gian nhà bên trái, cụ Rùa của hồ được lưu giữ trang trọng sau lớp kính — thân dài hơn hai mét, gắn với truyền thuyết gươm báu mà bạn vừa nghe ở chặng Tháp Rùa. Ra khỏi đền, đứng ở sân sau nhìn lại mặt hồ, Tháp Rùa hiện ra giữa nước — vòng chuyện của hồ khép lại trọn vẹn." },
            { name:"Nộm bò khô, phố Hồ Hoàn Kiếm", sense:"taste", img:"assets/img-08.jpg", caption:"Những đĩa nộm bò khô và bánh bột lọc ở phố Hồ Hoàn Kiếm", headline:"Ra khỏi đền, rẽ vào con phố ngắn nhất Hà Nội", hook:"Nếm đĩa nộm bò khô giòn, chua, cay ở con phố chỉ dài chừng 50 mét.", text:"Đi hết vòng hồ phía bắc, rẽ vào phố Hồ Hoàn Kiếm — con phố ngắn nhất Hà Nội, chỉ chừng năm chục mét — nơi có hàng nộm bò khô mà người phố cổ ăn từ thuở học trò. Đĩa nộm là đu đủ xanh bào sợi giòn sần sật, thịt bò khô xé miếng, gan và phổi rim, rau thơm, lạc rang, chan thứ nước trộn chua ngọt cay nhẹ. Ăn nộm ở đây phải ngồi ghế nhựa thấp, đĩa đặt trên khay, nghe tiếng kéo cắt bò khô lách cách ngay bên tai — đó là âm thanh của quà chiều Hà Nội, và là món mở đầu hoàn hảo trước khi vòng hồ đi vào bữa chính." },
            { name:"Phố cổ — 36 phố phường", sense:"hearing", img:"assets/img-09.jpg", caption:"Một mâm quà phố cổ: phở, bún chả và rau thơm", headline:"Từ mặt hồ bước vào mê cung 36 phố phường", hook:"Nghe tiếng rao, tiếng bếp và mùi than hoa từ những con phố “Hàng”.", text:"Hồ Gươm và phố cổ là hai nửa của cùng một Hà Nội xưa: hồ là nơi thành phố thở, phố là nơi thành phố sống. Từ bờ hồ bước lên Hàng Đào, Hàng Ngang, Hàng Đường là vào mê cung 36 phố phường, mỗi phố xưa chuyên một mặt hàng — hàng bạc, hàng chiếu, hàng đường — và nhà ống sâu hun hút vẫn giữ nếp buôn bán ấy đến hôm nay. Đi trong phố, hãy đi bằng tai trước: tiếng rao quà sáng, tiếng chan nước dùng, mùi than hoa của hàng bún chả quạt từ đầu ngõ. Bữa ăn của vòng hồ đang chờ ở chính nơi này." }
          ],
          dish:{ name:"Kem Tràng Tiền — cái kết mát lành của vòng hồ", img:"assets/img-10.jpg", caption:"Kem Tràng Tiền — hương vị của Hà Nội từ năm 1958", text:"Vòng hồ khép lại ở số 35 Tràng Tiền, cách bờ hồ vài bước chân, nơi kem Tràng Tiền đã đứng từ năm 1958. Người Hà Nội có một nghi thức rất riêng: mua cây kem cốm hay kem đậu xanh, đứng ngay trước cửa hàng mà ăn, nhìn dòng người qua lại trên phố Tràng Tiền. Sau một buổi sáng đi bộ, nghe chuyện ngàn năm và ăn đủ món phố cổ, cây kem mát lành ấy là dấu chấm hết vừa vặn — ngọt nhẹ, thơm mùi cốm, và đầy ký ức của nhiều thế hệ người Hà Nội." },
          itinerary:[
            { time:"07:30", title:"Gặp nhau ở tượng đài Lý Thái Tổ", text:"Tập trung, nhận vòng đi. Kể mở đầu: Chiếu dời đô 1010 và vì sao Thăng Long chọn đất này. Chụp ảnh đoàn dưới chân tượng khi nắng còn dịu." },
            { time:"08:00", title:"Dạo bờ đông, ngắm Tháp Rùa", text:"Đi chậm dọc bờ hồ, dừng ở điểm nhìn thẳng ra đảo Rùa. Kể truyền thuyết Lê Lợi trả gươm và câu chuyện những cụ rùa của hồ." },
            { time:"08:30", title:"Tháp Bút — Đài Nghiên", text:"Dừng trước cửa đền Ngọc Sơn: đọc “Tả thanh thiên”, kể về Nguyễn Siêu và nếp trọng chữ nghĩa của người Hà Nội xưa." },
            { time:"09:00", title:"Qua cầu Thê Húc vào đền Ngọc Sơn", text:"Đi trên cây cầu đỏ, vào đền thắp hương, thăm gian lưu giữ cụ Rùa. Khoảng 30–40 phút cho chặng này, đi nhẹ, nói khẽ trong đền." },
            { time:"10:00", title:"Nộm bò khô phố Hồ Hoàn Kiếm", text:"Nghỉ chân với món quà giữa buổi: nộm bò khô và bánh bột lọc ở con phố ngắn nhất Hà Nội, ngay sát bờ bắc của hồ." },
            { time:"11:00", title:"Bữa trưa phố cổ: phở và bún chả", text:"Vào phố cổ ăn bữa chính. Người lần đầu đến nên thử một trong hai: phở bò tái nạm nước trong, hoặc bún chả chấm nóng với chả băm nướng than hoa." },
            { time:"12:00", title:"Cà phê trứng Nguyễn Hữu Huân", text:"Khép bữa trưa bằng ly cà phê trứng ở Cà phê Giảng — nơi món này ra đời năm 1946: lớp kem trứng đánh bông béo ngậy trên cà phê nóng, uống bằng thìa trước, nhấp sau." },
            { time:"12:30", title:"Kem Tràng Tiền — kết thúc vòng hồ", text:"Đi bộ ra 35 Tràng Tiền, mỗi người một cây kem, đứng ăn trước cửa hàng như người Hà Nội. Tổng kết vòng đi, lấy dấu hộ chiếu Hồ Gươm cho cả đoàn." }
          ],
          foods:[
            { name:"Phở Hà Nội", where:"Phố cổ · Bát Đàn, Lý Quốc Sư", img:"assets/img-11.jpg", text:"Món mở đầu ngày mới của Hà Nội: bánh phở mềm, nước dùng trong và ngọt từ xương, thịt bò tái nạm, hành hoa và một lát chanh, chút tương ớt. Ăn phở quanh hồ Gươm là ăn trong những hàng đã bán mấy chục năm, bát phở chan tới đâu thơm tới đó." },
            { name:"Nộm bò khô", where:"Phố Hồ Hoàn Kiếm · sát bờ hồ", img:"assets/img-12.jpg", text:"Đu đủ xanh bào sợi, bò khô, lạc rang và nước trộn chua cay — món quà vặt gắn với con phố ngắn nhất Hà Nội và với tuổi học trò của nhiều thế hệ người phố cổ. Giòn, mát, ăn xong vẫn còn thòm thèm." },
            { name:"Bún chả", where:"Phố cổ · Hàng Quạt, Hàng Than", text:"Chả băm và chả miếng nướng trên than hoa, thả vào bát nước chấm đu đủ ấm, ăn cùng bún lá và rau thơm. Mùi than hoa quạt từ đầu ngõ là biển hiệu không cần chữ của món này — ngửi thấy là biết đã đến đúng chỗ." },
            { name:"Cà phê trứng", where:"Nguyễn Hữu Huân · Cà phê Giảng, từ 1946", img:"assets/img-13.jpg", text:"Ra đời trong thời khan hiếm sữa: lòng đỏ trứng đánh bông với đường và sữa đặc thành lớp kem vàng mịn phủ trên cà phê nóng. Ly cà phê đặt trong bát nước nóng cho khỏi nguội — nếm lớp kem trước như ăn một món tráng miệng, rồi mới khuấy xuống cà phê đậm bên dưới." },
            { name:"Kem Tràng Tiền", where:"35 Tràng Tiền · từ 1958", img:"assets/img-14.jpg", text:"Cây kem của ký ức Hà Nội: cốm, đậu xanh, dừa, cacao — và nghi thức đứng ngay trước cửa hàng mà ăn, không bàn ghế. Vòng hồ nào đi qua Tràng Tiền mà không dừng lại, vòng hồ ấy chưa trọn." }
          ],
          presentNotes:[
            "<b>Đi ngược chiều kim đồng hồ</b> từ tượng đài Lý Thái Tổ: chuyện mở đất kể trước, truyền thuyết trả gươm kể giữa hồ, ẩm thực để dành nửa sau — đoàn không bị dồn thông tin.",
            "<b>Bật “Chữ lớn”</b> ở đầu màn hình hành trình khi trình diễn, để người đứng xa vẫn đọc được câu chuyện của chặng đang đứng.",
            "<b>Mỗi chặng dừng 5–7 phút:</b> kể chuyện 3 phút, để mọi người tự ngắm và chụp ảnh 2 phút, rồi mới đi tiếp — một vòng hồ trọn vẹn khoảng 3 giờ cả ăn.",
            "<b>Trong đền Ngọc Sơn</b> đi nhẹ, nói khẽ, không chụp ảnh ở gian thờ chính; chuyện cụ Rùa kể ở sân đền trước khi vào xem.",
            "<b>Ăn theo thứ tự của lịch trình:</b> nộm mở vị, phở hoặc bún chả làm bữa chính, cà phê trứng sau bữa, kem Tràng Tiền khép lại — đừng đổi thứ tự, vị giác cũng có câu chuyện của nó.",
            "<b>Cuối vòng đi,</b> quay lại màn hình hành trình và bấm lấy dấu hộ chiếu Hồ Gươm cho cả đoàn — dấu sơn mài đỏ là kỷ niệm mang về của buổi trình diễn."
          ] },
        { id:"n-spring", region:"north", regionName:"North", season:"Spring", months:"Feb – Apr", img:"assets/img-15.webp", heroCaption:"Khuê Văn Các and the Well of Heavenly Clarity",
          title:"Spring festivals of the North", lead:"hearing", days:"4 days", pace:"Unhurried, on foot",
          intro:"Spring in northern Vietnam is the season of calligraphy, woodblock prints and temple festivals. This tour begins with New Year calligraphy at the Temple of Literature, visits the Đông Hồ printmaking village, takes the boat to the Perfume Pagoda festival and ends among the limestone peaks of Tràng An.",
          stops:[
            { name:"Temple of Literature, Hanoi", sense:"hearing", img:"assets/img-16.webp", ov:"assets/img-17.webp", caption:"A calligrapher writing on red paper", headline:"Ink and red paper for the New Year", hook:"Ask for a New Year word beneath Khuê Văn Các.", text:"In the first days of the lunar year, calligraphers set up around the Temple of Literature, beneath Khuê Văn Các, where eighty-two stone stelae stand on tortoises' backs carrying the names of scholars from centuries of examinations. The smell of freshly ground ink and red paper is the smell of Tết in Hanoi. Ask for a word, watch each stroke, and take it home as a New Year gift." },
            { name:"Đông Hồ printmaking village, Bắc Ninh", sense:"touch", img:"assets/img-18.webp", caption:"Printing from a carved woodblock", headline:"Print a Tết picture with your own hands", hook:"Print your own Tết picture from a carved woodblock.", text:"Đông Hồ prints are made by hand on điệp paper, with a separate carved woodblock for each colour — a rooster for prosperity, a sow ringed by her piglets for abundance. Brush colour onto the block, lay the paper, rub it evenly and peel off a print of your own. The điệp pigment, ground from river shells, catches the light like frost." },
            { name:"Perfume Pagoda, Hương Sơn", sense:"smell", img:"assets/img-19.webp", caption:"Boats on the Yến stream", headline:"Oars on the Yến stream", hook:"Take the boat along the Yến stream to the spring festival.", text:"During the Perfume Pagoda festival, boat follows boat along the Yến stream. Listen to the oars in the water, pilgrims chatting and temple bells echoing from the hills. The boat moves slowly between limestone peaks and young rice, slow enough to take in the whole spring — then stone steps scented with incense climb to a cave the mountain itself has roofed." },
            { name:"Tràng An, Ninh Bình", sense:"sight", img:"assets/img-20.webp", caption:"A boat leaving a water cave at Tràng An", headline:"Boats through the heart of the mountains", hook:"Boats through caves beneath limestone peaks.", text:"At Tràng An, boats slip through water caves that cut through limestone mountains. Inside it is dark and cool, then the light opens onto a valley of green water. The Tràng An Landscape Complex was inscribed as a UNESCO World Heritage site in 2014 — and in spring mist, the whole valley keeps the temperature of a held breath." }
          ],
          dish:{ name:"Bánh chưng for Tết", img:"assets/img-21.webp", caption:"Bánh chưng wrapped in dong leaves", text:"Bánh chưng is wrapped in dong leaves with sticky rice, mung beans and pork, then boiled for many hours over a wood fire. Almost every family in the North has a pair for Tết — the road ends, as every northern spring begins, at the family table." } },
        { id:"n-summer", region:"north", regionName:"North", season:"Summer", months:"May – Jul", img:"assets/img-22.jpg",
          title:"Summer seas of the North", lead:"sight", days:"4 days", pace:"By boat and bicycle",
          intro:"When the rice turns the colour of bottled sunlight, the North goes down to the sea. This road follows the water — a bay of drowned mountains, an island of fishing villages, a river winding between harvest fields.",
          stops:[
            { name:"Hạ Long Bay", sense:"sight", text:"Nearly two thousand limestone islands stand in emerald water, and the old story says a mother dragon spat them out as jewels to guard the coast. Sleep on the water and dawn arrives without a sound, only light." },
            { name:"Cát Bà Island", sense:"touch", text:"Sand still cool from the night, then a bicycle road through fishing villages where squid dry on bamboo racks in the sun. The island's national park keeps its forest the deep green of another century." },
            { name:"Tam Cốc, Ninh Bình", sense:"hearing", text:"The Ngô Đồng river is rowed with the feet, the oarswoman's hands free to hold her conical hat against the sun. Three caves, three fields of ripening rice, and the splash of oars keeping time." },
            { name:"Cúc Phương forest", sense:"smell", text:"Vietnam's first national park smells of rain on leaf-mould and wild pepper. In early summer, thousands of butterflies rise off the forest road like the trees are shaking off white blossom." }
          ],
          dish:{ name:"Chả mực Hạ Long", text:"Squid cakes pounded by hand — never minced by machine, the makers insist — until the flesh turns springy and sweet, then fried to a deep gold. Eaten hot with sticky rice at the harbour market, they taste of the exact morning's catch and of nothing else." } },
        { id:"n-autumn", region:"north", regionName:"North", season:"Autumn", months:"Aug – Oct", img:"assets/img-23.webp",
          title:"Autumn in Hanoi", lead:"smell", days:"3 days", pace:"Slow mornings",
          intro:"Hanoi keeps its most beautiful self for autumn: the light thins to honey, milk-flowers perfume whole streets after dark, and the city walks around its lake as if around a beloved person's house.",
          stops:[
            { name:"Hoàn Kiếm Lake", sense:"sight", text:"Tháp Rùa stands on its islet in water the colour of jade, and at dawn the lake belongs to tai-chi elders and women balancing baskets of flowers on bicycles. The returned sword of legend still sleeps somewhere under that green surface." },
            { name:"The Old Quarter — 36 streets", sense:"hearing", text:"Each street once sold one thing — silver, silk, bamboo, medicine — and the tube houses still lean close enough to share each other's cooking smells. Listen: hammered tin, a phở pot lid, a street vendor's call pitched like a song." },
            { name:"West Lake", sense:"smell", text:"The city's largest breath of water. Lotus in the late-summer ponds, chrysanthemum tea in the pagoda yards, and at dusk the light goes the colour of the lotus wine once wrapped in the lake's own leaves." },
            { name:"Bát Tràng pottery village", sense:"touch", text:"Seven hundred years of kilns. Sit at a wheel and the clay answers your hands before your mind does; the village lanes are paved with the blue-and-white of a hundred workshops, and every wall smells faintly of woodsmoke." }
          ],
          dish:{ name:"Cốm of Vòng village", text:"Young rice grains, harvested while still milky, roasted and pounded flat into jade-green flakes, wrapped in lotus leaf and tied with a strand of the rice straw itself. Cốm is autumn you can hold: eaten slowly, a few flakes at a time, it tastes of rain-wet fields and patience." } },
        { id:"n-winter", region:"north", regionName:"North", season:"Winter", months:"Nov – Jan", img:"assets/img-24.jpg",
          title:"Winter mist of the highlands", lead:"touch", days:"5 days", pace:"Mountain roads",
          intro:"Winter climbs. Above a sea of cloud the terraces rest, the markets bloom with brocade, and the cold itself becomes a sense to travel by — felt in fingertips, in woodsmoke, in a bowl held with both hands.",
          stops:[
            { name:"Sa Pa", sense:"sight", text:"The town floats in and out of cloud like something half-remembered. Below it, the Mường Hoa valley's terraces — carved by H'Mông and Dao hands over centuries — hold the winter sky in a thousand still mirrors." },
            { name:"Bắc Hà market", sense:"touch", text:"On Sunday the Flower H'Mông arrive in brocade so bright the grey morning gives up. Run your palm over hemp cloth, hand-beaten and indigo-dyed; every diamond in the weave is a terrace, a star, a river bend." },
            { name:"Hà Giang", sense:"hearing", text:"The road unspools along the Nho Quế river and the wind does most of the talking. At the passes, the whole karst plateau rings faintly — motorbikes, a distant khèn flute, water somewhere far below." },
            { name:"Đồng Văn karst plateau", sense:"smell", text:"Stone forests, buckwheat flowers turning pink in the cold, and smoke from hearths where corn — the plateau's stubborn gold — dries above the fire. The old town's clay-walled houses have kept their roofs since another empire." }
          ],
          dish:{ name:"Thắng cố of Bắc Hà", text:"At the Sunday market, great iron pans of thắng cố steam in the cold air — a rich, slow-cooked broth the H'Mông have ladled out for generations, eaten communally with corn wine while the market swirls past. It is less a dish than the market's warm centre." } },
        { id:"c-spring", region:"central", regionName:"Central", season:"Spring", months:"Feb – Apr", img:"assets/img-25.webp",
          title:"Imperial spring of Huế", lead:"hearing", days:"4 days", pace:"Unhurried, on foot",
          intro:"Huế does not hurry. The old capital of the Nguyễn emperors keeps its gates, its tombs and its music at the tempo of the Perfume River sliding past — and spring is when the city is most itself.",
          stops:[
            { name:"The Imperial City", sense:"sight", text:"Through Ngọ Môn gate, where only the emperor's elephant once passed the centre door, into courts of glazed yellow tile and lacquered red columns. Two centuries of ceremony are still legible in the stone." },
            { name:"Thiên Mụ Pagoda", sense:"hearing", text:"The seven-storey tower above the river has watched Huế since 1601. Its great bell, cast in 1710, is said to be heard across the city — a low bronze weather moving through the evening." },
            { name:"The royal tombs", sense:"smell", text:"Each emperor built his own small eternity among pine hills — Khải Định's mosaic dragons of porcelain and glass, Tự Đức's lake pavilion where he wrote poetry and waited out the rain of his reign." },
            { name:"Đông Ba market", sense:"taste", text:"Under one long roof: nón lá painted with poems you can read against the sun, jars of ruốc the colour of dusk, and a hundred stalls arguing, deliciously, about what Huế tastes like." }
          ],
          dish:{ name:"Bún bò Huế", text:"The imperial city's own bowl: a broth built on lemongrass and fermented shrimp paste, deep and unhurried, carrying thick round noodles, beef, and a chilli warmth that arrives like late sun. Huế cooks say the bowl must be fragrant before it is spicy — perfume first, then fire." } },
        { id:"c-summer", region:"central", regionName:"Central", season:"Summer", months:"May – Jul", img:"assets/img-26.jpg",
          title:"Summer on the central coast", lead:"touch", days:"4 days", pace:"By boat and bicycle",
          intro:"The central coast in summer is all edge and light — where the Trường Sơn mountains come down to argue with the sea, and every town keeps one foot in the water.",
          stops:[
            { name:"Mỹ Khê beach, Đà Nẵng", sense:"touch", text:"Fishermen still launch round basket boats through the surf at dawn, spinning them like tops. By seven the sand is warm, the water is glass, and the city behind you is eating breakfast noodles." },
            { name:"Cù Lao Chàm islands", sense:"sight", text:"A short boat ride and the water turns the blue of old bottle glass. Coral gardens below, a fishing village above, and no plastic bags anywhere — the islanders banned them long before it was fashionable." },
            { name:"Hội An in the sun", sense:"smell", text:"By day the old town is yellow walls, bougainvillea and the green smell of the Thu Bồn river. Tailors' shops hum; somewhere a pot of cao lầu noodles is being lifted from water drawn, by tradition, from one ancient well." },
            { name:"Lý Sơn island", sense:"taste", text:"A volcano that retired into the sea. Its garlic — grown in black volcanic sand — is so prized it has its own festival, and the island's tỏi fields terrace down to water the colour of struck flint." }
          ],
          dish:{ name:"Mì Quảng", text:"Quảng Nam's turmeric-gold noodles come with barely a ladle of broth — the flavour is concentrated, not diluted — under peanuts, rice crackers, herbs and whatever the morning provided. It is a farmer's bowl that learned to be proud, and it refuses to travel far from home." } },
        { id:"c-autumn", region:"central", regionName:"Central", season:"Autumn", months:"Aug – Oct", img:"assets/img-27.jpg",
          title:"Lantern light of Hội An", lead:"sight", days:"3 days", pace:"Evenings on foot",
          intro:"On the fourteenth night of every lunar month, Hội An turns off its electric lights and remembers itself by lantern. Autumn is when the old port town performs this remembering most beautifully.",
          stops:[
            { name:"The old town by lantern", sense:"sight", text:"Silk lanterns in every window, candles floating down the Thu Bồn in paper lotus boats, and four hundred years of Japanese, Chinese and Vietnamese rooflines holding the light between them." },
            { name:"Thanh Hà pottery village", sense:"touch", text:"Five centuries of turning river clay into whistles, masks and roof tiles. The village's terracotta park rebuilds the whole country in miniature — fired, like everything here, to the colour of sunset." },
            { name:"Trà Quế herb village", sense:"smell", text:"Four centuries of gardeners have fed these beds with algae from the lagoon, and the basil, mint and perilla grow with a perfume that locals claim no other soil can copy. Chefs in the old town plan menus around it." },
            { name:"Mỹ Sơn sanctuary", sense:"hearing", text:"In a jungle valley an hour inland, Champa kings raised brick towers to Shiva between the 4th and 13th centuries. The bricks hold no mortar anyone can identify; the valley holds a silence of the same age." }
          ],
          dish:{ name:"Cao lầu", text:"Hội An's signature noodle can only truly be made here: the dough is kneaded with water from the ancient Bá Lễ well and ash from Cù Lao Chàm, giving the noodles their chew and faint smoke. Served dry-ish, with char siu pork and crackling — a port town's history in one bowl." } },
        { id:"c-winter", region:"central", regionName:"Central", season:"Winter", months:"Nov – Jan", img:"assets/img-28.jpg",
          title:"Highland winter of Đà Lạt", lead:"smell", days:"4 days", pace:"Pine-road drives",
          intro:"A thousand metres up, Vietnam keeps a cool room. Đà Lạt's winter is pine resin and woodsmoke, lakes holding still grey light, and coffee country rolling away to the south — the highlands' own slow season.",
          stops:[
            { name:"Xuân Hương Lake", sense:"sight", text:"The crescent lake at the town's heart, named for a woman poet who wrote some of Vietnamese literature's boldest verses. Winter mornings, the surface is a sheet of pewter and the pines arrive upside down in it." },
            { name:"Tuyền Lâm and the pine hills", sense:"smell", text:"Ride out past the thiền viện monastery to where the lake fingers into pine forest. The air is resin, cold water and — from a farmhouse somewhere — roasting coffee, the highlands' true incense." },
            { name:"Lang Biang", sense:"hearing", text:"The twin peaks above the town carry the K'Ho people's great love story in their names. On clear winter days the gongs of Lạc Dương villages practise somewhere below the cloud line." },
            { name:"Buôn Ma Thuột, coffee country", sense:"taste", text:"South over the passes lies the capital of Vietnamese coffee, where Ê Đê longhouses stand on stilts among the robusta gardens and every January the blossom turns whole hillsides white and honey-scented." }
          ],
          dish:{ name:"Lẩu gà lá é", text:"Đà Lạt's winter hotpot: free-range chicken simmered with lá é — a lemony highland basil that exists for this dish — and bamboo shoots, eaten while the mist presses against the restaurant windows. Steam, basil, cold outside: the whole season in one pot." } },
        { id:"s-spring", region:"south", regionName:"South", season:"Spring", months:"Feb – Apr", img:"assets/img-29.jpg",
          title:"Spring on the Mekong", lead:"taste", days:"4 days", pace:"By boat, early",
          intro:"In the delta, spring does not arrive — it floats in. Markets assemble on the water before dawn, flower villages load their whole year onto boats, and the rivers run generous and slow.",
          stops:[
            { name:"Cái Răng floating market, Cần Thơ", sense:"taste", text:"Be on the water by six, when hundreds of boats trade the delta's harvest and each hoists a cây bẹo pole showing what it sells. Breakfast is served boat-to-boat: coffee, noodles, and pineapple cut like a flower on a stick." },
            { name:"Sa Đéc flower village", sense:"sight", text:"For a century this town has grown flowers on raised beds above the flood line — marigolds, chrysanthemums, roses by the million — and in spring the whole village becomes a slow, perfumed loading dock for Tết." },
            { name:"Châu Đốc", sense:"smell", text:"Where the Hậu river meets Cambodia, the air is incense from the Lady Chúa Xứ temple and the deep funk of the delta's famous fermented fish cellars — a town seasoned by two cultures at once." },
            { name:"Vĩnh Long and the orchard islets", sense:"touch", text:"Cross by ferry to islands where the paths run under rambutan and longan shade, and every garden gate opens onto a family pressing coconut, drying rice paper, or pouring you tea before you've said your name." }
          ],
          dish:{ name:"Lẩu mắm", text:"The delta in a pot: a broth built on fermented cá linh and cá sặc, dark and funky and utterly moreish, into which the whole flooded garden goes — water lilies, banana blossom, bitter herbs, fish, pork, prawns. Outsiders hesitate for one spoonful. Then the pot empties." } },
        { id:"s-summer", region:"south", regionName:"South", season:"Summer", months:"May – Jul", img:"assets/img-30.jpg",
          title:"Summer islands of the South", lead:"sight", days:"5 days", pace:"By boat",
          intro:"Off the southern coast the sea goes clear and the islands keep their own calendars — fishing seasons, turtle seasons, seasons of wind. Summer is for crossing to them.",
          stops:[
            { name:"Phú Quốc", sense:"sight", text:"Vietnam's largest island: long western beaches built for sunset, a forest heart still half wild, and pepper gardens whose vines climb poles like green ladders into the light." },
            { name:"Nam Du archipelago", sense:"touch", text:"Twenty-one small islands where the roads are footpaths and the harbour water is clear to the sand. Fishermen mend nets in the shade; the day's only schedule is the boats coming in." },
            { name:"Côn Đảo", sense:"hearing", text:"Beautiful and solemn in equal measure — a former prison island now wrapped in national park, where the sea turtles nest on summer nights and the town keeps its history in quiet, well-tended rooms." },
            { name:"Hòn Sơn", sense:"smell", text:"One mountain, one ring road, and groves of coconut and mango between. The island smells of grilling squid from the harbour stalls and of the fish sauce aged in wooden barrels along the shore." }
          ],
          dish:{ name:"Gỏi cá trích of Phú Quốc", text:"Fresh herring, caught that morning, sliced and 'cooked' in lime, then wrapped in rice paper with herbs and coconut and dipped in the island's own fish sauce — aged in anchovy-rich waters that made Phú Quốc sauce famous across Vietnam." } },
        { id:"s-autumn", region:"south", regionName:"South", season:"Autumn", months:"Aug – Oct", img:"assets/img-31.jpg",
          title:"The Mekong in flood season", lead:"hearing", days:"4 days", pace:"By boat",
          intro:"Each year the Mekong rises and the delta does not resist — it celebrates. Fields become lakes, lakes become fisheries, and a whole cuisine exists only while the water is high.",
          stops:[
            { name:"Châu Đốc floating village", sense:"sight", text:"Whole neighbourhoods ride the rise on rafts and stilts, fish farms humming beneath the floorboards. In flood season the houses lift, the boats multiply, and the river shows its generous face." },
            { name:"Tràm Chim National Park", sense:"hearing", text:"Vast wet grasslands where the red-crowned crane — among the world's rarest birds — returns to dance. At dawn the park is all sound: bitterns booming, water slapping the boat, wings going over like slow applause." },
            { name:"Tân Châu silk villages", sense:"touch", text:"The black silk of Tân Châu, dyed with the resin of the mặc nưa fruit until it holds a sheen like still water, was once famous from Paris to Phnom Penh. Looms still clatter in the riverside houses." },
            { name:"Sam Mountain", sense:"smell", text:"The delta's one great hill, crowded with pagodas and viewpoints. From the top, flood-season Vietnam spreads out in every direction — a chessboard of shining water and green, all the way to Cambodia." }
          ],
          dish:{ name:"Cá linh with bông điên điển", text:"Only in flood season: tiny, sweet cá linh fish that ride the rising water, cooked with the golden sesbania flowers that bloom exactly when the fish arrive. The delta waits all year for the weeks when both are on the table together." } },
        { id:"s-winter", region:"south", regionName:"South", season:"Winter", months:"Nov – Jan", img:"assets/img-32.jpg",
          title:"Tết in the South", lead:"smell", days:"3 days", pace:"On foot, evenings",
          intro:"The South has no cold winter — it has Tết instead. As the year turns, Saigon plants a river of flowers down its grandest street and the whole region perfumes itself with apricot blossom.",
          stops:[
            { name:"Nguyễn Huệ flower street", sense:"sight", text:"For the new year, the city's ceremonial boulevard becomes a garden — orchids, marigolds and whole landscapes built from flowers, walked by what feels like all ten million residents in their newest clothes." },
            { name:"Vĩnh Nghiêm Pagoda", sense:"smell", text:"Incense rises in ropes from the great courtyard as families come to ask the year for health and luck. The seven-storey tower keeps watch over a district that never quite sleeps." },
            { name:"Bến Thành and the old arcades", sense:"hearing", text:"A century-old market under its clock tower, bargaining conducted as theatre in three languages at once. Outside, the old shopping arcades keep their French bones and Vietnamese heart." },
            { name:"The apricot-blossom villages", sense:"touch", text:"In Thủ Đức and Bình Chánh, gardeners have spent eleven months coaxing mai vàng trees to bloom on exactly the right morning. Walk the rows before Tết and the buds sit tight as promises." }
          ],
          dish:{ name:"Bánh tét", text:"The South's Tết cake: sticky rice wrapped in banana leaf around mung bean and pork, boiled all night in yards where families take turns watching the pot and telling the year's stories. Cut with a string into shining coins, it is the taste of staying up, together, until the new year arrives." } }
      ];

      /* ---------- state ---------- */
      var state = { region:"all", sense:null };
      var stamped = {};
      var current = null;

      /* ---------- senses wheel (rotating) ---------- */
      var sensesRow = document.getElementById("sensesRow");
      var wheelCenterName = document.getElementById("wheelCenterName");
      var wheelCenterHint = document.getElementById("wheelCenterHint");
      SENSES.forEach(function(s, i){
        var b = document.createElement("button");
        b.type = "button"; b.className = "sense"; b.setAttribute("aria-pressed","false");
        b.style.setProperty("--sc", s.color);
        b.style.setProperty("--a", (i * 72 - 90) + "deg");
        b.innerHTML = '<span class="sense-inner"><span class="disc">' + SENSE_ICONS[s.id] + '</span>'
          + '<span class="nm">' + s.name + ' · ' + s.vn + '</span>'
          + '<span class="el">Element · ' + s.element + '</span></span>';
        b.addEventListener("click", function(){
          state.sense = (state.sense === s.id) ? null : s.id;
          syncSenseButtons(); renderGrid();
        });
        b.dataset.sense = s.id;
        sensesRow.appendChild(b);
      });
      function syncSenseButtons(){
        var btns = sensesRow.querySelectorAll(".sense");
        btns.forEach(function(b){ b.setAttribute("aria-pressed", b.dataset.sense === state.sense ? "true" : "false"); });
        if (state.sense) {
          var s = senseById(state.sense);
          wheelCenterName.textContent = s.name + " leads";
          wheelCenterHint.textContent = "Element of " + s.element + " — touch again to wander freely";
        } else {
          wheelCenterName.textContent = "The turning senses";
          wheelCenterHint.textContent = "The wheel turns slowly — touch a sense to follow it";
        }
      }

      /* ---------- regions row ---------- */
      var regionsRow = document.getElementById("regionsRow");
      REGIONS.forEach(function(r){
        var b = document.createElement("button");
        b.type = "button"; b.className = "region"; b.dataset.region = r.id;
        b.setAttribute("aria-pressed", r.id === "all" ? "true" : "false");
        b.innerHTML = REGION_ART[r.id] + '<span class="region-name">' + r.name + "</span>";
        b.addEventListener("click", function(){
          state.region = r.id; syncRegionButtons(); renderGrid();
          document.getElementById("journeys").scrollIntoView({ behavior:"smooth", block:"start" });
        });
        regionsRow.appendChild(b);
      });
      function syncRegionButtons(){
        var btns = regionsRow.querySelectorAll(".region");
        btns.forEach(function(b){ b.setAttribute("aria-pressed", b.dataset.region === state.region ? "true" : "false"); });
      }

      /* ---------- grid ---------- */
      var grid = document.getElementById("grid");
      var emptyNote = document.getElementById("emptyNote");
      var gridSub = document.getElementById("gridSub");
      function visibleJourneys(){
        return JOURNEYS.filter(function(j){
          return (state.region === "all" || j.region === state.region)
              && (!state.sense || j.lead === state.sense);
        });
      }
      function renderGrid(){
        var list = visibleJourneys();
        grid.innerHTML = "";
        list.forEach(function(j){
          var card = document.createElement("article");
          card.className = "card";
          card.dataset.season = j.season.toLowerCase();
          var routeText = j.stops.map(function(st){ return st.name.split(",")[0]; }).join(" → ");
          card.innerHTML =
            '<figure><img src="' + j.img + '" alt="' + j.title + ' — ' + j.stops[0].name + '" loading="lazy" /></figure>'
            + '<div class="card-body">'
            + '<p class="tag">' + j.regionName + " · " + j.season + " · " + j.months + "</p>"
            + "<h3>" + j.title + "</h3>"
            + '<p class="route-line">' + routeText + "</p>"
            + '<div class="foot">'
            +   '<button type="button" class="seal-btn">Bắt đầu hành trình</button>'
            + "</div>"
            + "</div>";
          card.querySelector(".seal-btn").addEventListener("click", function(){ openSheet(j); });
          card.querySelector("figure").addEventListener("click", function(){ openSheet(j); });
          grid.appendChild(card);
        });
        emptyNote.classList.toggle("show", list.length === 0);
        var bits = [];
        bits.push(list.length + (list.length === 1 ? " journey" : " journeys"));
        if (state.region !== "all") bits.push("in the " + state.region);
        if (state.sense) bits.push("led by " + senseById(state.sense).name.toLowerCase());
        gridSub.textContent = bits.join(" · ") + " — each one a thread of four places, each place a story, each story ending at the table.";
      }

      /* ---------- passport stamps ---------- */
      var stampsEl = document.getElementById("stamps");
      var tallyEl = document.getElementById("stampTally");
      JOURNEYS.forEach(function(j){
        var d = document.createElement("div");
        d.className = "stamp"; d.id = "stamp-" + j.id;
        d.innerHTML = '<div class="ring">' + j.regionName + "<br/>" + j.season + '</div><div class="cap">' + j.title + "</div>";
        stampsEl.appendChild(d);
      });
      function syncStamps(){
        var n = 0;
        JOURNEYS.forEach(function(j){
          var el = document.getElementById("stamp-" + j.id);
          if (stamped[j.id]) { el.classList.add("got"); n++; } else { el.classList.remove("got"); }
        });
        tallyEl.textContent = n + " of " + JOURNEYS.length + " stamps collected";
      }

      /* ---------- tour sheet ---------- */
      var sheet = document.getElementById("sheet");
      var sheetBack = document.getElementById("sheetBack");
      var stampBtn = document.getElementById("stampBtn");
      var stampHint = document.getElementById("stampHint");
      var lastFocus = null;
      function shortName(name){ return name.split(",")[0]; }
      function localityOf(j, st){
        var parts = st.name.split(",");
        return parts.length > 1 ? parts[parts.length - 1].trim() : j.regionName;
      }
      function hookOf(st){
        if (st.hook) return st.hook;
        var first = st.text.split(". ")[0];
        if (first.length > 118) first = first.slice(0, 115).replace(/\s+\S*$/, "") + "…";
        return first.replace(/\.$/, "") + ".";
      }
      function pad2(n){ return (n < 10 ? "0" : "") + n; }
      function chapterVisual(item, j, fallbackSense){
        if (item.img) {
          return '<figure><div class="frame"><img src="' + item.img + '" alt="' + (item.caption || "") + '" loading="lazy" /></div>'
            + (item.caption ? "<figcaption>" + item.caption + "</figcaption>" : "") + "</figure>";
        }
        var s = senseById(fallbackSense || j.lead);
        return '<figure><div class="frame"><div class="chapter-art" style="--sc:' + s.color + '">'
          + SENSE_ICONS[s.id] + '<span class="el-name">' + s.name + " · Element of " + s.element + "</span></div></div></figure>";
      }
      function openSheet(j){
        current = j; lastFocus = document.activeElement;
        document.getElementById("sheetImg").src = j.img;
        document.getElementById("sheetImg").alt = j.title + " — " + j.stops[0].name;
        document.getElementById("sheetCaption").textContent = j.heroCaption || shortName(j.stops[0].name);
        document.getElementById("crumbTitle").textContent = j.title;
        document.getElementById("sheetTag").textContent = j.regionName + " · " + j.season + " · " + j.months;
        document.getElementById("sheetTitle").textContent = j.title;
        document.getElementById("sheetIntro").textContent = j.intro;
        document.getElementById("ovTitle").textContent = "The journey in " + j.stops.length + " stops";
        document.getElementById("ovSub").textContent = j.stops.length + " places on one thread — touch a stop and the road takes you straight to its chapter.";
        document.getElementById("finaleTitle").textContent = j.title;
        var lead = senseById(j.lead);
        document.getElementById("sheetMeta").innerHTML =
          "<div><b>Duration</b>" + j.days + "</div>"
          + "<div><b>Way of travelling</b>" + j.pace + "</div>"
          + "<div><b>Leading sense</b>" + lead.name + " · element of " + lead.element + "</div>"
          + "<div><b>Guide</b>Cuội tells the stories</div>";

        /* — the road at a glance: one card per stop, on the thread — */
        var ov = document.getElementById("ovGrid");
        ov.innerHTML = "";
        j.stops.forEach(function(st, i){
          var s = senseById(st.sense);
          var card = document.createElement("button");
          card.type = "button"; card.className = "ov-card";
          card.setAttribute("aria-label", "Go to chapter " + (i + 1) + ": " + shortName(st.name));
          var ovImg = st.ov || st.img;
          var visual = ovImg
            ? '<figure><img src="' + ovImg + '" alt="' + shortName(st.name) + '" loading="lazy" /></figure>'
            : '<div class="ov-art" style="--sc:' + s.color + '">' + SENSE_ICONS[st.sense] + "</div>";
          card.innerHTML = '<span class="ov-node">' + (i + 1) + "</span>" + visual
            + '<div class="ov-body"><p class="k">Stop ' + (i + 1) + "/" + j.stops.length + " · " + localityOf(j, st) + "</p>"
            + "<h4>" + shortName(st.name) + "</h4><p>" + hookOf(st) + "</p></div>";
          card.addEventListener("click", function(){
            var target = document.getElementById("chapter-" + i);
            if (target) target.scrollIntoView({ behavior:"smooth", block:"start" });
          });
          ov.appendChild(card);
        });

        /* — the chapters: story and photo alternating along the thread — */
        var ch = document.getElementById("chapters");
        ch.innerHTML = '<div class="j-sec-head" style="padding:0 0 6px"><h3 style="font-size:clamp(22px,3vw,28px);font-weight:900;margin:0">Tour highlights</h3><span class="rule" aria-hidden="true"></span></div>'
          + '<p class="j-sec-sub" style="margin:0">Cuội tells each place first — follow the thread, chapter by chapter.</p>';
        j.stops.forEach(function(st, i){
          var s = senseById(st.sense);
          var sec = document.createElement("section");
          sec.className = "chapter" + (i % 2 === 1 ? " flip" : "");
          sec.id = "chapter-" + i;
          sec.dataset.label = "Chapter " + (i + 1) + " of " + (j.stops.length + 1) + " · " + shortName(st.name);
          sec.innerHTML = '<span class="node" aria-hidden="true">' + (i + 1) + "</span>"
            + chapterVisual(st, j, st.sense)
            + '<div class="txt"><span class="num">' + pad2(i + 1) + "</span>"
            + "<h4>" + (st.headline || shortName(st.name)) + "</h4>"
            + '<div class="sense-line" style="--sc:' + s.color + '">' + SENSE_ICONS[st.sense] + "<span>" + s.name + " leads here · element of " + s.element + "</span></div>"
            + "<p>" + st.text + "</p>"
            + '<span class="place">' + shortName(st.name) + "</span></div>";
          ch.appendChild(sec);
        });
        /* — the last chapter is always the table — */
        var dn = j.stops.length + 1;
        var dsec = document.createElement("section");
        dsec.className = "chapter dish-chapter" + (j.stops.length % 2 === 1 ? " flip" : "");
        dsec.id = "chapter-" + j.stops.length;
        dsec.dataset.label = "Chapter " + dn + " of " + dn + " · " + j.dish.name;
        dsec.innerHTML = '<span class="node" aria-hidden="true">' + dn + "</span>"
          + chapterVisual(j.dish, j, "taste")
          + '<div class="txt"><span class="num">' + pad2(dn) + "</span>"
          + "<h4>" + j.dish.name + "</h4>"
          + '<div class="sense-line" style="--sc:var(--fire)">' + SENSE_ICONS.taste + "<span>Ẩm thực · Taste leads here · element of Fire</span></div>"
          + "<p>" + j.dish.text + "</p>"
          + '<span class="place">From the story, to the table</span></div>';
        ch.appendChild(dsec);

        /* — extras: a timed itinerary, a table of dishes, notes for presenting live — */
        var extra = document.getElementById("sheetExtra");
        extra.innerHTML = "";
        if (j.itinerary && j.itinerary.length) {
          var sec1 = document.createElement("section");
          sec1.className = "extra-sec";
          var tl = '<div class="j-sec-head" style="padding-top:22px"><h3 style="font-size:clamp(22px,3vw,28px);font-weight:900;margin:0">Lịch trình cho người lần đầu đến Hà Nội</h3><span class="rule" aria-hidden="true"></span></div>'
            + '<p class="j-sec-sub">Một buổi sáng đi trọn vòng hồ — cứ theo giờ mà đi, chặng nào cũng có chuyện để kể tại chỗ.</p><ol class="timeline">';
          j.itinerary.forEach(function(it){
            tl += '<li class="tl-item"><span class="tl-time">' + it.time + "</span><div><h4>" + it.title + "</h4><p>" + it.text + "</p></div></li>";
          });
          tl += "</ol>";
          sec1.innerHTML = tl;
          extra.appendChild(sec1);
        }
        if (j.foods && j.foods.length) {
          var sec2 = document.createElement("section");
          sec2.className = "extra-sec";
          var fg = '<div class="j-sec-head" style="padding-top:14px"><h3 style="font-size:clamp(22px,3vw,28px);font-weight:900;margin:0">Ẩm thực phố cổ — năm món phải thử</h3><span class="rule" aria-hidden="true"></span></div>'
            + '<p class="j-sec-sub">Mỗi món đến sau câu chuyện của nơi mình đang đứng, như một lời mời vào bàn ăn của phố.</p><div class="food-grid">';
          j.foods.forEach(function(f){
            var vis = f.img
              ? '<figure><img src="' + f.img + '" alt="' + f.name + '" loading="lazy" /></figure>'
              : '<div class="food-art">' + SENSE_ICONS.taste + "</div>";
            fg += '<article class="food-card">' + vis + '<div class="food-body"><p class="k">' + f.where + "</p><h4>" + f.name + "</h4><p>" + f.text + "</p></div></article>";
          });
          fg += "</div>";
          sec2.innerHTML = fg;
          extra.appendChild(sec2);
        }
        if (j.presentNotes && j.presentNotes.length) {
          var sec3 = document.createElement("section");
          sec3.className = "extra-sec";
          var pl = '<div class="j-sec-head" style="padding-top:14px"><h3 style="font-size:clamp(22px,3vw,28px);font-weight:900;margin:0">Ghi chú để trình diễn tại hồ</h3><span class="rule" aria-hidden="true"></span></div>'
            + '<p class="j-sec-sub">Vài điều nhỏ để buổi đi thật tại Hồ Gươm trôi chảy cho cả đoàn.</p><ul class="present-list">';
          j.presentNotes.forEach(function(n){ pl += "<li>" + n + "</li>"; });
          pl += "</ul>";
          sec3.innerHTML = pl;
          extra.appendChild(sec3);
        }

        syncStampBtn();
        sheet.hidden = false;
        requestAnimationFrame(function(){ sheet.classList.add("open"); sheetBack.classList.add("open"); });
        sheet.scrollTop = 0;
        updateSheetProgress();
        document.body.style.overflow = "hidden";
        document.getElementById("sheetClose").focus();
      }
      /* — the thread fills as you travel; the bar names the chapter you are in — */
      var progressBar = document.getElementById("sheetProgress");
      var nowChapter = document.getElementById("nowChapter");
      function updateSheetProgress(){
        if (!current || sheet.hidden) return;
        var max = sheet.scrollHeight - sheet.clientHeight;
        progressBar.style.width = (max > 0 ? (sheet.scrollTop / max) * 100 : 0) + "%";
        var label = "The road · " + current.stops.length + " stops and a table";
        var sheetTop = sheet.getBoundingClientRect().top;
        var chapters = sheet.querySelectorAll(".chapter");
        chapters.forEach(function(c){
          if (c.getBoundingClientRect().top - sheetTop <= sheet.clientHeight * 0.45) label = c.dataset.label;
        });
        nowChapter.textContent = label;
      }
      sheet.addEventListener("scroll", updateSheetProgress, { passive:true });
      function syncStampBtn(){
        if (!current) return;
        if (stamped[current.id]) {
          stampBtn.classList.add("done"); stampBtn.textContent = "Stamp collected — see it in your passport";
          stampHint.textContent = "Pressed in lacquer red, as a seal is pressed on dó paper.";
        } else {
          stampBtn.classList.remove("done"); stampBtn.textContent = "Take this journey's stamp";
          stampHint.textContent = "The stamp waits for you in the Digital Passport below.";
        }
      }
      stampBtn.addEventListener("click", function(){
        if (!current) return;
        stamped[current.id] = true; syncStamps(); syncStampBtn();
      });
      /* — presenting at the lake: one tap makes the sheet's words big enough for a whole group — */
      var presentBtn = document.getElementById("presentBtn");
      presentBtn.addEventListener("click", function(){
        var on = sheet.classList.toggle("presenting");
        presentBtn.setAttribute("aria-pressed", on ? "true" : "false");
        presentBtn.textContent = on ? "Chữ thường" : "Chữ lớn";
      });
      /* — the featured Hồ Gươm banner opens its journey — */
      var hgBtn = document.getElementById("hgStartBtn");
      if (hgBtn) hgBtn.addEventListener("click", function(){
        for (var i=0;i<JOURNEYS.length;i++) if (JOURNEYS[i].id === "ho-guom") { openSheet(JOURNEYS[i]); break; }
      });
      function closeSheet(){
        sheet.classList.remove("open"); sheetBack.classList.remove("open");
        document.body.style.overflow = "";
        setTimeout(function(){ sheet.hidden = true; }, 320);
        if (lastFocus && lastFocus.focus) lastFocus.focus();
      }
      document.getElementById("sheetClose").addEventListener("click", closeSheet);
      document.getElementById("sheetClose2").addEventListener("click", closeSheet);
      sheetBack.addEventListener("click", closeSheet);
      document.addEventListener("keydown", function(e){ if (e.key === "Escape" && !sheet.hidden) closeSheet(); });

      /* ---------- theme ---------- */
      var themeBtn = document.getElementById("themeBtn");
      var themeLabel = document.getElementById("themeLabel");
      function applyTheme(t){
        document.documentElement.setAttribute("data-theme", t);
        themeBtn.setAttribute("aria-pressed", t === "dark" ? "true" : "false");
        themeLabel.textContent = t === "dark" ? "Day" : "Night";
      }
      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) applyTheme("dark");
      themeBtn.addEventListener("click", function(){
        applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
      });

      renderGrid(); syncStamps();
    })();