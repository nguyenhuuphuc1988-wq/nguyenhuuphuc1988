// Mỗi dòng: từ | phiên âm | nghĩa | câu ví dụ | dịch câu ví dụ
// Muốn thêm từ: chép một dòng và sửa lại. Mỗi từ tiếng Anh chỉ xuất hiện một lần.
(function (root) {
  const RAW = {
    "🧑‍🔧 Nghề nghiệp": `
teacher|/ˈtiːtʃər/|giáo viên|My teacher is very patient.|Giáo viên của tôi rất kiên nhẫn.
doctor|/ˈdɑːktər/|bác sĩ|The doctor works at a big hospital.|Bác sĩ làm việc ở một bệnh viện lớn.
nurse|/nɜːrs/|y tá|The nurse checked my temperature.|Y tá đã đo nhiệt độ cho tôi.
engineer|/ˌendʒɪˈnɪr/|kỹ sư|He is an engineer at a car company.|Anh ấy là kỹ sư ở một công ty ô tô.
accountant|/əˈkaʊntənt/|kế toán|Our accountant pays the bills.|Kế toán của chúng tôi thanh toán các hóa đơn.
lawyer|/ˈlɔɪər/|luật sư|You should talk to a lawyer.|Bạn nên nói chuyện với luật sư.
police officer|/pəˈliːs ˌɔːfɪsər/|cảnh sát|The police officer helped the old man.|Cảnh sát đã giúp ông cụ.
firefighter|/ˈfaɪərfaɪtər/|lính cứu hỏa|Firefighters have a dangerous job.|Lính cứu hỏa có công việc nguy hiểm.
farmer|/ˈfɑːrmər/|nông dân|The farmer grows rice.|Người nông dân trồng lúa.
driver|/ˈdraɪvər/|tài xế|The bus driver is very careful.|Tài xế xe buýt rất cẩn thận.
chef|/ʃef/|đầu bếp|The chef makes great noodles.|Đầu bếp nấu mì rất ngon.
waiter|/ˈweɪtər/|bồi bàn|The waiter brought us some water.|Bồi bàn mang nước cho chúng tôi.
hairdresser|/ˈherdresər/|thợ làm tóc|My hairdresser is always busy.|Thợ làm tóc của tôi luôn bận rộn.
electrician|/ɪˌlekˈtrɪʃn/|thợ điện|We need an electrician to fix the lights.|Chúng tôi cần thợ điện sửa đèn.
salesperson|/ˈseɪlzpɜːrsn/|nhân viên bán hàng|The salesperson showed me a new phone.|Nhân viên bán hàng cho tôi xem một chiếc điện thoại mới.
programmer|/ˈproʊɡræmər/|lập trình viên|She works from home as a programmer.|Cô ấy là lập trình viên làm việc tại nhà.`,
    "👋 Giao tiếp": `
introduce|/ˌɪntrəˈduːs/|giới thiệu|Let me introduce my friend.|Để tôi giới thiệu bạn tôi.
nickname|/ˈnɪkneɪm/|biệt danh|Her nickname is Bee.|Biệt danh của cô ấy là Bee.
repeat|/rɪˈpiːt/|lặp lại|Could you repeat that, please?|Bạn có thể nhắc lại được không?
understand|/ˌʌndərˈstænd/|hiểu|I don't understand this word.|Tôi không hiểu từ này.
agree|/əˈɡriː/|đồng ý|I agree with you.|Tôi đồng ý với bạn.
apologize|/əˈpɑːlədʒaɪz/|xin lỗi|I apologize for being late.|Tôi xin lỗi vì đến muộn.
invite|/ɪnˈvaɪt/|mời|They invited us to dinner.|Họ mời chúng tôi ăn tối.
polite|/pəˈlaɪt/|lịch sự|He is always polite.|Anh ấy luôn lịch sự.`,
    "👨‍👩‍👧 Gia đình": `
parents|/ˈperənts/|bố mẹ|My parents live in Hue.|Bố mẹ tôi sống ở Huế.
sibling|/ˈsɪblɪŋ/|anh chị em ruột|Do you have any siblings?|Bạn có anh chị em ruột không?
husband|/ˈhʌzbənd/|chồng|Her husband is a doctor.|Chồng cô ấy là bác sĩ.
wife|/waɪf/|vợ|His wife speaks English well.|Vợ anh ấy nói tiếng Anh tốt.
daughter|/ˈdɔːtər/|con gái|Their daughter is five years old.|Con gái họ năm tuổi.
relative|/ˈrelətɪv/|họ hàng|We visit our relatives at Tet.|Chúng tôi thăm họ hàng vào dịp Tết.
married|/ˈmerid/|đã kết hôn|They have been married for ten years.|Họ đã kết hôn được mười năm.
take care of|/teɪk ker əv/|chăm sóc|She takes care of her grandmother.|Cô ấy chăm sóc bà mình.`,
    "🍜 Ăn uống": `
breakfast|/ˈbrekfəst/|bữa sáng|I have breakfast at seven.|Tôi ăn sáng lúc bảy giờ.
delicious|/dɪˈlɪʃəs/|ngon|This soup is delicious.|Món súp này ngon.
vegetable|/ˈvedʒtəbl/|rau củ|Eat more vegetables.|Hãy ăn nhiều rau hơn.
spicy|/ˈspaɪsi/|cay|I can't eat spicy food.|Tôi không ăn được đồ cay.
order|/ˈɔːrdər/|gọi món, đặt hàng|Are you ready to order?|Bạn đã sẵn sàng gọi món chưa?
bill|/bɪl/|hóa đơn|Can I have the bill, please?|Cho tôi xin hóa đơn.
thirsty|/ˈθɜːrsti/|khát nước|I'm thirsty after running.|Tôi khát nước sau khi chạy.
recipe|/ˈresəpi/|công thức nấu ăn|This recipe is very easy.|Công thức này rất dễ.`,
    "💼 Công việc": `
colleague|/ˈkɑːliːɡ/|đồng nghiệp|My colleagues are friendly.|Đồng nghiệp của tôi thân thiện.
deadline|/ˈdedlaɪn/|hạn chót|The deadline is Friday.|Hạn chót là thứ Sáu.
meeting|/ˈmiːtɪŋ/|cuộc họp|The meeting starts at nine.|Cuộc họp bắt đầu lúc chín giờ.
salary|/ˈsæləri/|lương|He has a good salary.|Anh ấy có mức lương tốt.
experience|/ɪkˈspɪriəns/|kinh nghiệm|She has five years of experience.|Cô ấy có năm năm kinh nghiệm.
responsible|/rɪˈspɑːnsəbl/|chịu trách nhiệm|I'm responsible for sales.|Tôi chịu trách nhiệm về bán hàng.
interview|/ˈɪntərvjuː/|buổi phỏng vấn|I have a job interview tomorrow.|Ngày mai tôi có buổi phỏng vấn xin việc.
promote|/prəˈmoʊt/|thăng chức|She was promoted last month.|Cô ấy được thăng chức tháng trước.`,
    "✈️ Du lịch": `
passport|/ˈpæspɔːrt/|hộ chiếu|Please show me your passport.|Vui lòng cho tôi xem hộ chiếu.
luggage|/ˈlʌɡɪdʒ/|hành lý|My luggage is very heavy.|Hành lý của tôi rất nặng.
flight|/flaɪt/|chuyến bay|Our flight was delayed.|Chuyến bay của chúng tôi bị hoãn.
departure|/dɪˈpɑːrtʃər/|sự khởi hành|Departure is at ten o'clock.|Giờ khởi hành là mười giờ.
reservation|/ˌrezərˈveɪʃn/|sự đặt chỗ|I have a reservation for two nights.|Tôi đã đặt phòng hai đêm.
souvenir|/ˌsuːvəˈnɪr/|quà lưu niệm|I bought some souvenirs.|Tôi đã mua vài món quà lưu niệm.
abroad|/əˈbrɔːd/|ở nước ngoài|She wants to study abroad.|Cô ấy muốn du học.
journey|/ˈdʒɜːrni/|hành trình|It was a long journey.|Đó là một hành trình dài.`,
    "🛒 Mua sắm": `
cheap|/tʃiːp/|rẻ|These shoes are cheap.|Đôi giày này rẻ.
expensive|/ɪkˈspensɪv/|đắt|That phone is too expensive.|Chiếc điện thoại đó quá đắt.
discount|/ˈdɪskaʊnt/|giảm giá|Is there a discount for students?|Có giảm giá cho sinh viên không?
receipt|/rɪˈsiːt/|biên lai|Keep the receipt, please.|Vui lòng giữ lại biên lai.
try on|/traɪ ɑːn/|mặc thử|Can I try on this shirt?|Tôi mặc thử áo này được không?
size|/saɪz/|kích cỡ|Do you have a bigger size?|Bạn có cỡ lớn hơn không?
customer|/ˈkʌstəmər/|khách hàng|The customer is waiting.|Khách hàng đang đợi.
refund|/ˈriːfʌnd/|tiền hoàn lại|I would like a refund.|Tôi muốn được hoàn tiền.`,
    "🏥 Sức khỏe": `
healthy|/ˈhelθi/|khỏe mạnh|Fruit keeps you healthy.|Trái cây giúp bạn khỏe mạnh.
headache|/ˈhedeɪk/|đau đầu|I have a headache.|Tôi bị đau đầu.
medicine|/ˈmedɪsn/|thuốc|Take this medicine twice a day.|Uống thuốc này hai lần một ngày.
appointment|/əˈpɔɪntmənt/|cuộc hẹn|I have an appointment at three.|Tôi có hẹn lúc ba giờ.
cough|/kɔːf/|ho|He has a bad cough.|Anh ấy bị ho nặng.
exercise|/ˈeksərsaɪz/|tập thể dục|I exercise every morning.|Tôi tập thể dục mỗi sáng.
tired|/ˈtaɪərd/|mệt|You look tired today.|Hôm nay trông bạn mệt.
recover|/rɪˈkʌvər/|hồi phục|She recovered very quickly.|Cô ấy hồi phục rất nhanh.`,
    "🎓 Học tập": `
knowledge|/ˈnɑːlɪdʒ/|kiến thức|Reading improves your knowledge.|Đọc sách nâng cao kiến thức.
improve|/ɪmˈpruːv/|cải thiện|I want to improve my English.|Tôi muốn cải thiện tiếng Anh.
practice|/ˈpræktɪs/|luyện tập|We practice speaking every day.|Chúng tôi luyện nói mỗi ngày.
mistake|/mɪˈsteɪk/|lỗi sai|Everyone makes mistakes.|Ai cũng mắc lỗi.
vocabulary|/voʊˈkæbjəleri/|từ vựng|She has a large vocabulary.|Cô ấy có vốn từ vựng lớn.
pronounce|/prəˈnaʊns/|phát âm|How do you pronounce this word?|Từ này phát âm thế nào?
exam|/ɪɡˈzæm/|kỳ thi|The exam was difficult.|Kỳ thi khó.
remember|/rɪˈmembər/|ghi nhớ|I can't remember his name.|Tôi không nhớ tên anh ấy.`
  };

  const words = [];
  for (const [topic, text] of Object.entries(RAW)) {
    for (const line of text.trim().split("\n")) {
      const [en, ipa, vi, ex, exVi] = line.split("|");
      words.push({ en, ipa, vi, ex, exVi, topic });
    }
  }

  // q: câu hỏi, o: các lựa chọn, a: vị trí đáp án đúng (từ 0), why: giải thích
  const grammar = [
    { title: "Hiện tại đơn", use: "Thói quen, sự thật hiển nhiên.", form: "S + V(s/es) · S + don't/doesn't + V", ex: "She works in a bank.",
      qs: [
        { q: "He ___ coffee every morning.", o: ["drink", "drinks", "drinking"], a: 1, why: "Chủ ngữ He thì động từ thêm -s." },
        { q: "They ___ like fish.", o: ["don't", "doesn't", "isn't"], a: 0, why: "They dùng don't." },
        { q: "___ she live here?", o: ["Do", "Is", "Does"], a: 2, why: "She dùng Does, động từ giữ nguyên mẫu." }] },
    { title: "Hiện tại tiếp diễn", use: "Việc đang xảy ra lúc nói.", form: "S + am/is/are + V-ing", ex: "I am reading a book.",
      qs: [
        { q: "Listen! The baby ___.", o: ["cries", "is crying", "cry"], a: 1, why: "“Listen!” cho biết việc đang xảy ra." },
        { q: "We ___ dinner right now.", o: ["are having", "have", "is having"], a: 0, why: "“Right now” + We → are having." },
        { q: "I ___ what you mean.", o: ["am knowing", "knowing", "know"], a: 2, why: "Know là động từ trạng thái, không dùng tiếp diễn." }] },
    { title: "Quá khứ đơn", use: "Việc đã kết thúc trong quá khứ.", form: "S + V-ed/V2 · S + didn't + V", ex: "We visited Da Lat last year.",
      qs: [
        { q: "I ___ to school yesterday.", o: ["go", "went", "gone"], a: 1, why: "Quá khứ của go là went." },
        { q: "She didn't ___ me.", o: ["call", "called", "calls"], a: 0, why: "Sau didn't là động từ nguyên mẫu." },
        { q: "They ___ at home last night.", o: ["was", "are", "were"], a: 2, why: "They ở quá khứ dùng were." }] },
    { title: "Hiện tại hoàn thành", use: "Việc bắt đầu trong quá khứ và còn liên quan tới hiện tại.", form: "S + have/has + V3", ex: "I have lived here for five years.",
      qs: [
        { q: "She has ___ her keys.", o: ["lose", "losing", "lost"], a: 2, why: "Sau has dùng V3: lost." },
        { q: "We have known him ___ 2015.", o: ["since", "for", "in"], a: 0, why: "Since + mốc thời gian." },
        { q: "I have studied English ___ two years.", o: ["since", "for", "from"], a: 1, why: "For + khoảng thời gian." }] },
    { title: "Tương lai: will / be going to", use: "Will: quyết định ngay lúc nói. Going to: dự định có trước.", form: "S + will + V · S + am/is/are going to + V", ex: "I'm going to visit my aunt this weekend.",
      qs: [
        { q: "The phone is ringing. I ___ it!", o: ["am going to answer", "will answer", "answered"], a: 1, why: "Quyết định ngay lúc nói dùng will." },
        { q: "We bought tickets. We ___ to Japan.", o: ["are going to fly", "flew", "will flying"], a: 0, why: "Đã có kế hoạch nên dùng going to." },
        { q: "She will ___ you later.", o: ["calls", "to call", "call"], a: 2, why: "Sau will là động từ nguyên mẫu." }] },
    { title: "Mạo từ a / an / the", use: "A/an: nhắc lần đầu, chưa xác định. The: đã xác định.", form: "a + âm phụ âm · an + âm nguyên âm", ex: "I saw a dog. The dog was big.",
      qs: [
        { q: "She is ___ engineer.", o: ["a", "an", "the"], a: 1, why: "Engineer bắt đầu bằng âm nguyên âm." },
        { q: "He studies at ___ university.", o: ["a", "an", "(không có)"], a: 0, why: "University phát âm bắt đầu bằng /j/, là âm phụ âm." },
        { q: "___ sun is very bright today.", o: ["A", "An", "The"], a: 2, why: "Chỉ có một mặt trời nên dùng the." }] },
    { title: "Giới từ in / on / at", use: "In: tháng, năm. On: ngày. At: giờ.", form: "in July · on Monday · at 7 o'clock", ex: "The class is on Monday at 7 p.m.",
      qs: [
        { q: "I was born ___ 1995.", o: ["in", "on", "at"], a: 0, why: "Năm dùng in." },
        { q: "See you ___ Sunday.", o: ["in", "at", "on"], a: 2, why: "Ngày trong tuần dùng on." },
        { q: "The film starts ___ 8 o'clock.", o: ["on", "at", "in"], a: 1, why: "Giờ dùng at." }] },
    { title: "So sánh hơn và nhất", use: "So sánh hai hoặc nhiều đối tượng.", form: "adj-er / more adj + than · the adj-est / most adj", ex: "This book is more interesting than that one.",
      qs: [
        { q: "My house is ___ than yours.", o: ["small", "smaller", "smallest"], a: 1, why: "Có than, tính từ ngắn thêm -er." },
        { q: "This is the ___ expensive hotel.", o: ["more", "much", "most"], a: 2, why: "So sánh nhất của tính từ dài: the most." },
        { q: "Her English is ___ than mine.", o: ["better", "gooder", "best"], a: 0, why: "Good bất quy tắc: good – better – best." }] }
  ];

  const DATA = { words, grammar };
  if (typeof module !== "undefined") module.exports = DATA;
  else root.DATA = DATA;
})(this);
