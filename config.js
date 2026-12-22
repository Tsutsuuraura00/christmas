/* ───────── 구글 시트 연결 주소 ─────────
   Apps Script 배포 후 나온 https://script.google.com/macros/s/.../exec 주소를 따옴표 안에 넣으세요.
   비워두면 테스트 모드로 열려요. */
const API_URL = "https://script.google.com/macros/s/AKfycbwefxOOiR3X3E97G17SwyJlwnySWqv21f1xA4_82Y5Ix3mpMc0C7w5PZkGgqrR4Kz6j/exec";

/* ───────── 오픈 시각 (한국 시간) ─────────
   이 시각 전에는 오너먼트가 잠겨 있고, 시간이 되면 자동으로 열려요. 비워두면 바로 열려요. */
const OPEN_AT = "2026-12-22T16:00:00+09:00";

/* ───────── 상품, 오너먼트, 덕담 설정 ───────── */
const CONFIG = {
  totalTickets: 600,
  // 상품: grade 와 count 는 구글 시트 코드와 같아야 해요. name 은 상품명, count 는 당첨 장수, images 는 상품 사진
  prizes: [
    { grade: "A상", name: "퓨리 랏코", count: 1, images: ["images/prize-01.png"] },
    { grade: "B상", name: "고기만두 하치", count: 1, images: ["images/prize-02.png"] },
    { grade: "C상", name: "고기만두 우사기", count: 1, images: ["images/prize-03.png"] },
    { grade: "D상", name: "우사기 가면 가챠 + 우사기 인테리어 피규어", count: 1, images: ["images/prize-04.png", "images/prize-04-2.png"] },
    { grade: "E상", name: "앉누 카니", count: 1, images: ["images/prize-05.png"] },
    { grade: "F상", name: "앉누 랏코", count: 1, images: ["images/prize-06.png"] },
    { grade: "G상", name: "치이 스윙참", count: 1, images: ["images/prize-07.png"] },
    { grade: "H상", name: "포켓 피크닉 치이 자수뱃지", count: 1, images: ["images/prize-08.png"] },
    { grade: "I상", name: "초코박스 피망하치", count: 1, images: ["images/prize-09.png"] },
    { grade: "J상", name: "초코박스 초코치이", count: 1, images: ["images/prize-10.png"] }
  ],
  // 오너먼트: image 에 "images/01.png" 처럼 경로를 넣으면 그 그림으로 바뀜 (비우면 기본 그림)
  ornaments: [
    { image: "images/01.png", text: "올해도 여기까지 오느라\n정말 수고 많았어요." },
    { image: "images/02.png", text: "내년의 나에게:\n일단 붕어빵부터 먹고 생각하자." },
    { image: "images/03.png", text: "당신의 새해에는\n좋은 소식이 먼저 도착할 거예요." },
    { image: "images/04.png", text: "산타는 바빠서 못 왔지만\n행운은 두고 갔대요." },
    { image: "images/05.png", text: "메리 크리스마스!\n오늘 먹은 케이크는 0칼로리입니다." },
    { image: "images/06.png", text: "새해에는 지갑도 마음도\n넉넉해지길 바라요." },
    { image: "images/07.png", text: "눈처럼 소복소복\n좋은 일이 쌓일 거예요." },
    { image: "images/08.png", text: "루돌프도 코가 빨개서 성공했어요.\n당신의 다름은 장점이에요." },
    { image: "images/09.png", text: "내년엔 알람 한 번에\n일어나는 기적이 있기를." },
    { image: "images/10.png", text: "따뜻한 이불, 귤 한 봉지,\n그리고 당신의 행복을 빌어요." },
    { image: "images/11.png", text: "올해 못 이룬 계획은\n내년의 신상 계획입니다." },
    { image: "images/12.png", text: "당신이 웃는 날이\n달력보다 많아지길." },
    { image: "images/13.png", text: "착한 일 한 개 이상 확인됨.\n선물 받을 자격 충분!" },
    { image: "images/14.png", text: "새해 복은 선착순이 아니에요.\n천천히 많이 받으세요." },
    { image: "images/15.png", text: "추운 날엔 어묵 국물처럼\n따뜻한 사람을 만나기를." },
    { image: "images/16.png", text: "새해엔 택배도 행운도\n빠르게 도착하기를." },
    { image: "images/17.png", text: "오늘 하루만큼은\n아무 걱정 없이 반짝이세요." },
    { image: "images/18.png", text: "떡국은 두 그릇 먹어도\n나이는 한 살만 먹어요." },
    { image: "images/19.png", text: "당신 덕분에\n올해 카페가 더 따뜻했어요." },
    { image: "images/20.png", text: "내년에는 월요일이\n조금 덜 월요일 같기를." },
    { image: "images/21.png", text: "작은 소원부터 하나씩\n이루어지는 한 해가 되길." },
    { image: "images/22.png", text: "양말을 걸어두세요.\n짝이 맞으면 더 좋아요." },
    { image: "images/23.png", text: "아프지 말고, 잘 먹고,\n잘 자는 새해 되세요." }
    // 24번째 그림이 생기면 윗줄 끝에 쉼표를 넣고 아래 줄 앞의 // 를 지우기
    // { image: "images/24.png", text: "이걸 고른 당신,\n내년 운을 미리 당겨왔어요!" }
  ]
};
