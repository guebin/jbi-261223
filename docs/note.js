const BOOK={"comics":{
 "intro": [
  "학생: 전북대 통계학과 교수님들이 정봉이를 준비했다고?",
  "친구: 넌 아직도 정봉이 안 써?",
  "친구: AI 에이전트야, 이것저것 도와줘. 통계학과 학생은 공짜! 무제한!",
  "학생: 정말? 어떻게 쓰는 건데??"
 ],
 "tutorial": [
  "학생: 켰다! 근데 그냥 챗GPT로 되는 거 아니야?",
  "정봉이: 저는 컴퓨터를 직접 조작해요!",
  "정봉이: 폴더 열고, 계산기도 꾹꾹!",
  "학생: 코덱스, 클로드코드에 더 가깝네!",
  "정봉이: 맞아요!"
 ],
 "notice": [
  "학생: 공지가 너무 많아…",
  "정봉이: 첨부 파일도 읽었어요",
  "정봉이: 마감 순서로 정리!",
  "학생: 마감은 원문도 확인!"
 ],
 "form": [
  "학생: hwp 신청서 좀 채워줘",
  "학생: 자기소개서도!",
  "정봉이: 이름, 학번, 자기소개서까지 hwp 칸에 쏙쏙!",
  "정봉이: 생일이랑 연락처는 비워 뒀어요",
  "학생: 둘 다 알려줄게!",
  "정봉이: hwp로 완성!"
 ],
 "concept": [
  "학생: 이 개념이 뭐야?",
  "정봉이: 강의노트 찾아볼게요",
  "정봉이: 교수님 노트 여기 있어요!",
  "학생: 수업에서 배운 그대로네!"
 ],
 "jupyter": [
  "학생: 설치가 너무 어려워… (R, Python, uv, Jupyter, RStudio 아이콘들이 학생을 괴롭힘)",
  "정봉이: 착착 줄 서요! 학과 서버에 설치!",
  "학생: 벌써 다 깔았어?",
  "정봉이: 네, 여기 전용 링크예요!",
  "학생: 환경 세팅은 정봉이가! 나는 공부에 집중!"
 ],
 "penguin": [
  "학생: 코드를 어떻게 짜지…",
  "학생: 종별 평균 비교해줘",
  "정봉이: 초안을 써 볼게요!",
  "정봉이: 한 줄씩 설명할게요!",
  "학생: 이제 내가 고쳐 볼래!"
 ],
 "end": [
  "학생: 부탁해!",
  "정봉이: 초안이에요!",
  "학생: 여긴 고칠게",
  "학생: 다 했다!",
  "정봉이: 같이 가요!",
  "학생: 너 아직도 정봉이 안 써?"
 ]
},"deck":{
 "title": "정봉이",
 "subtitle": "내 컴퓨터에 사는 대학 친구",
 "note": "정봉이 강의노트",
 "who": "전북대학교 통계학과 교수진",
 "date": "2027년 1월",
 "credit": "위 이미지는 OpenAI 이미지 모델 gpt-image로 그림",
 "pages": [
  {
   "key": "home",
   "kind": "title",
   "title": "정봉이"
  },
  {
   "key": "toc",
   "kind": "toc",
   "title": "목차"
  },
  {
   "key": "intro",
   "kind": "solo",
   "title": "들어가며",
   "sec": "opening",
   "comic": "intro"
  },
  {
   "key": "end",
   "kind": "solo",
   "title": "맺으며",
   "comic": "end",
   "sec": "end"
  }
 ],
 "graph": {
  "center": [
   500,
   300
  ],
  "hubs": [
   {
    "key": "opening",
    "at": [
     500,
     92
    ],
    "icon": "spark",
    "leaves": {}
   },
   {
    "key": "tutorial",
    "at": [
     250,
     196
    ],
    "icon": "laptop",
    "leaves": {
     "explorer": [
      292,
      66
     ],
     "calc": [
      186,
      92
     ],
     "stock": [
      92,
      156
     ],
     "browser": [
      84,
      232
     ],
     "food": [
      132,
      306
     ]
    }
   },
   {
    "key": "work",
    "at": [
     750,
     196
    ],
    "icon": "paper",
    "leaves": {
     "notice": [
      872,
      104
     ],
     "form": [
      906,
      190
     ]
    }
   },
   {
    "key": "study",
    "at": [
     742,
     432
    ],
    "icon": "book",
    "leaves": {
     "concept": [
      880,
      344
     ],
     "lab": [
      872,
      432
     ],
     "penguin": [
      872,
      520
     ]
    }
   },
   {
    "key": "end",
    "at": [
     262,
     440
    ],
    "icon": "flag",
    "leaves": {
     "all": [
      132,
      492
     ]
    }
   }
  ]
 },
 "chapters": [
  {
   "key": "opening",
   "title": "들어가며"
  },
  {
   "key": "tutorial",
   "title": "정봉이 튜토리얼"
  },
  {
   "key": "work",
   "title": "일반업무"
  },
  {
   "key": "study",
   "title": "학습지원"
  },
  {
   "key": "end",
   "title": "맺으며"
  }
 ],
 "together": [
  {
   "key": "tutorial",
   "title": "정봉이 튜토리얼",
   "films": [
    "explorer",
    "calc",
    "stock",
    "browser",
    "food"
   ],
   "comic": "tutorial"
  },
  {
   "key": "lab",
   "title": "주피터 · RStudio 켜기",
   "films": [
    "jupyter",
    "rstudio"
   ],
   "comic": "jupyter"
  }
 ],
 "names": {
  "video": "시연"
 },
 "remarks": {
  "concept": [
   "챗GPT와 다른 점: 통계학과 교수진이 엄선한 방대한 강의노트가 미리 들어 있습니다.",
   "질문이 오면 맞는 절을 찾아 읽고 그 내용으로 답하며, 출처도 알려 줍니다.",
   "이런 방식을 검색 증강 생성(RAG, retrieval-augmented generation)이라고 합니다."
  ],
  "lab": [
   "덤으로 생기는 이득:",
   "무거운 계산을 내 노트북이 아니라 학과 서버에서 할 수 있습니다."
  ],
  "form": [
   "한글(hwp) 파일을 그대로 씁니다.",
   "정봉이가 hwp 서식의 표에서 알맞은 칸을 찾아 써넣고, 같은 모양의 hwp 파일로 저장합니다."
  ],
  "penguin": [
   "코드 공부는 직접 해야 합니다.",
   "정봉이가 쓴 초안을 한 줄씩 읽고, 고치고, 다시 실행해 보세요. 모르는 줄은 정봉이에게 물어보면 설명해 줍니다."
  ]
 },
 "start": {
  "title": "정봉이 시작하기",
  "mail": [
   "계정 생성 요청",
   "xxxxx@jbnu.ac.kr"
  ],
  "get": "정봉이 내려받기",
  "files": [
   [
    "윈도우",
    ""
   ],
   [
    "맥",
    ""
   ]
  ]
 }
},"videos":[
 {
  "id": "explorer",
  "sec": "tutorial",
  "title": "탐색기 열기",
  "say": [
   "탐색기로 다운로드 폴더 열어줘",
   "거기 무슨 파일 있어?"
  ],
  "check": "정봉이가 말한 파일 셋이 탐색기 목록과 같은지",
  "scenes": [
   [
    0.0,
    "폴더 열기 부탁"
   ],
   [
    14.9,
    "폴더가 열림"
   ],
   [
    18.5,
    "이어서 묻기"
   ],
   [
    29.0,
    "파일 이름 맞춰 보기"
   ]
  ],
  "said": [
   0.0,
   18.5
  ],
  "src": "videos/explorer.mp4",
  "poster": "assets/posters/explorer.jpg",
  "len": 35.8,
  "size": [
   1280,
   912
  ],
  "made": "튜토리얼-탐색기-효과견본1.mp4"
 },
 {
  "id": "calc",
  "sec": "tutorial",
  "title": "계산기 쓰기",
  "say": [
   "계산기 켜서 82, 91, 77 평균 계산해줘"
  ],
  "check": "계산기에 뜬 값과 정봉이 답이 같은지",
  "scenes": [
   [
    0.0,
    "평균 부탁"
   ],
   [
    15.4,
    "단추를 차례로 누름"
   ],
   [
    27.2,
    "값 확인"
   ]
  ],
  "src": "videos/calc.mp4",
  "poster": "assets/posters/calc.jpg",
  "len": 33.7,
  "size": [
   1280,
   912
  ],
  "made": "튜토리얼-계산기-효과견본1.mp4"
 },
 {
  "id": "stock",
  "sec": "tutorial",
  "title": "주가 확인",
  "say": [
   "삼성전자 주가 알려줘",
   "진짜 맞는지 증권 사이트 띄워줘"
  ],
  "check": "답에 적힌 날짜와 종가가 증권 사이트와 같은지",
  "scenes": [
   [
    0.0,
    "주가 묻기"
   ],
   [
    12.1,
    "답 받기"
   ],
   [
    18.3,
    "사이트를 띄워 달라고 부탁"
   ],
   [
    31.5,
    "정봉이가 직접 띄움"
   ],
   [
    38.9,
    "종가 맞춰 보기"
   ]
  ],
  "said": [
   0.0,
   18.3
  ],
  "src": "videos/stock.mp4",
  "poster": "assets/posters/stock.jpg",
  "len": 46.43,
  "size": [
   1280,
   912
  ],
  "made": "튜토리얼-주가확인-효과견본1.mp4"
 },
 {
  "id": "browser",
  "sec": "tutorial",
  "title": "브라우저 조작",
  "say": [
   "전북대 통계학과 공지사항 띄워줘",
   "지금 엣지 창에서 장학금 글 눌러줘"
  ],
  "check": "열린 글의 제목과 작성일이 원하던 글인지",
  "scenes": [
   [
    0.0,
    "게시판을 띄워 달라고 부탁"
   ],
   [
    13.9,
    "정봉이가 직접 띄움"
   ],
   [
    20.9,
    "글을 눌러 달라고 부탁"
   ],
   [
    35.0,
    "정봉이가 직접 누름"
   ],
   [
    45.4,
    "열린 글 확인"
   ]
  ],
  "said": [
   0.0,
   20.9
  ],
  "src": "videos/browser.mp4",
  "poster": "assets/posters/browser.jpg",
  "len": 52.57,
  "size": [
   1280,
   912
  ],
  "made": "튜토리얼-브라우저-효과견본1.mp4"
 },
 {
  "id": "food",
  "sec": "tutorial",
  "title": "맛집 찾고 지도 띄우기",
  "say": [
   "전주에 갈치조림 맛있는 곳 찾아줘",
   "첫 번째 가게 지도 띄워줘"
  ],
  "check": "지도의 가게 이름, 별점, 리뷰 수가 답과 같은지",
  "scenes": [
   [
    0.0,
    "맛집 찾기"
   ],
   [
    14.7,
    "추천 받기"
   ],
   [
    17.7,
    "추천 목록 보기"
   ],
   [
    22.1,
    "첫 번째 가게 확인"
   ],
   [
    26.6,
    "지도를 띄워 달라고 부탁"
   ],
   [
    37.6,
    "정봉이가 직접 띄움"
   ],
   [
    45.4,
    "지도와 맞춰 보기"
   ]
  ],
  "said": [
   0.0,
   26.6
  ],
  "src": "videos/food.mp4",
  "poster": "assets/posters/food.jpg",
  "len": 53.57,
  "size": [
   1280,
   912
  ],
  "made": "튜토리얼-맛집찾기-효과견본1.mp4"
 },
 {
  "id": "notice",
  "sec": "work",
  "title": "공지 정리",
  "say": [
   "전북대 통계학과 공지사항 정리해줘"
  ],
  "check": "마감 날짜가 게시판 원문과 같은지",
  "scenes": [
   [
    0.0,
    "정리 부탁"
   ],
   [
    11.5,
    "결과 폴더가 생김"
   ],
   [
    15.0,
    "공지 20건 읽기"
   ],
   [
    29.2,
    "정리한 공지 열림"
   ],
   [
    37.6,
    "게시판과 맞춰 보기"
   ],
   [
    60.8,
    "마감 둘 확인"
   ]
  ],
  "src": "videos/notice.mp4",
  "poster": "assets/posters/notice.jpg",
  "len": 77.23,
  "size": [
   1280,
   912
  ],
  "made": "일반업무-공지정리-효과견본1.mp4"
 },
 {
  "id": "form",
  "sec": "work",
  "title": "hwp 서식 채우기",
  "say": [
   "다운로드에 있는 운해장학금 신청지원서에 내 정보 채워줘. 이름 홍길동, 학번 202699999. 자기소개서도 대충 써줘. 통계학과 2학년이고 데이터 분석을 좋아해",
   "생년월일 2006년 3월 2일, 휴대폰 010-0000-0000, 이메일 gildong@example.com, 1학기 평점 4.1이야. 마저 채워줘"
  ],
  "check": "채운 값이 맞는지 보고, 자기소개서는 본인 이야기로 고치기",
  "scenes": [
   [
    0.0,
    "채워 달라고 부탁"
   ],
   [
    15.3,
    "제 칸에 채움"
   ],
   [
    23.5,
    "자기소개서 초안"
   ],
   [
    36.3,
    "원본과 나란히 보기"
   ],
   [
    46.9,
    "비워 둔 칸 알림"
   ],
   [
    52.3,
    "빈칸 정보를 알려 줌"
   ],
   [
    67.6,
    "마저 채움"
   ]
  ],
  "said": [
   0.0,
   52.3
  ],
  "src": "videos/form.mp4",
  "poster": "assets/posters/form.jpg",
  "len": 78.6,
  "size": [
   1280,
   912
  ],
  "made": "일반업무-서식채우기-효과견본1.mp4"
 },
 {
  "id": "concept",
  "sec": "study",
  "title": "개념 묻기",
  "say": [
   "랜덤 샘플이 뭐야?"
  ],
  "check": "강의노트의 그 쪽을 펼쳐 정의와 기호가 같은지",
  "scenes": [
   [
    0.0,
    "개념 묻기"
   ],
   [
    7.5,
    "강의노트에서 찾음"
   ],
   [
    11.3,
    "정의와 기호로 답함"
   ],
   [
    16.7,
    "노트와 맞춰 보기"
   ],
   [
    25.7,
    "ChatGPT에 같은 질문"
   ]
  ],
  "src": "videos/concept.mp4",
  "poster": "assets/posters/concept.jpg",
  "len": 49.27,
  "size": [
   1280,
   912
  ],
  "made": "학습지원-개념묻기-효과견본1.mp4"
 },
 {
  "id": "jupyter",
  "sec": "study",
  "title": "주피터 켜기",
  "say": [
   "pandas랑 matplotlib 되는 주피터 띄워줘"
  ],
  "check": "pandas와 matplotlib이 오류 없이 불러와지고 그래프가 나오는지",
  "scenes": [
   [
    0.0,
    "주피터 부탁"
   ],
   [
    14.6,
    "링크 받기"
   ],
   [
    19.2,
    "누르면 열림"
   ],
   [
    21.9,
    "학과 서버에서 돌아감"
   ],
   [
    29.1,
    "불러와 보기"
   ],
   [
    40.1,
    "그래프 그려 보기"
   ]
  ],
  "src": "videos/jupyter.mp4",
  "poster": "assets/posters/jupyter.jpg",
  "len": 51.3,
  "size": [
   1280,
   912
  ],
  "made": "학습지원-주피터켜기-효과견본1.mp4"
 },
 {
  "id": "rstudio",
  "sec": "study",
  "title": "RStudio 켜기",
  "say": [
   "RStudio 띄워줘"
  ],
  "check": "로그인 없이 바로 열리는지",
  "scenes": [
   [
    0.0,
    "RStudio 부탁"
   ],
   [
    11.6,
    "링크 받기"
   ],
   [
    17.1,
    "누르면 열림"
   ],
   [
    21.3,
    "학과 서버에서 돌아감"
   ]
  ],
  "src": "videos/rstudio.mp4",
  "poster": "assets/posters/rstudio.jpg",
  "len": 32.3,
  "size": [
   1280,
   912
  ],
  "made": "학습지원-RStudio켜기-효과견본1.mp4"
 },
 {
  "id": "penguin",
  "sec": "study",
  "title": "코딩 지원",
  "say": [
   "여기에 펭귄 데이터 받아줘",
   "판다스로 읽어서 종별 평균 체중 비교해줘"
  ],
  "check": "정봉이가 쓴 코드를 한 줄씩 읽고, 직접 고쳐 다시 실행해 보기",
  "scenes": [
   [
    0.0,
    "데이터 받기"
   ],
   [
    27.9,
    "표로 보기"
   ],
   [
    34.4,
    "비교 부탁"
   ],
   [
    64.7,
    "초안 코드 읽기"
   ],
   [
    72.8,
    "모두 실행"
   ],
   [
    83.8,
    "숫자와 그래프"
   ],
   [
    99.8,
    "직접 고쳐 볼 차례"
   ]
  ],
  "said": [
   0.0,
   34.4
  ],
  "src": "videos/penguin.mp4",
  "poster": "assets/posters/penguin.jpg",
  "len": 111.77,
  "size": [
   1280,
   912
  ],
  "made": "학습지원-펭귄판다스-효과견본1.mp4"
 }
],"stamp":{"assets/comic/concept.jpg":"2161331451","assets/comic/end.jpg":"563373671","assets/comic/form.jpg":"1849082979","assets/comic/intro.jpg":"1458995115","assets/comic/jupyter.jpg":"1035065072","assets/comic/notice.jpg":"1435971744","assets/comic/penguin.jpg":"1608981862","assets/comic/tutorial.jpg":"1651986873","assets/posters/browser.jpg":"4089255714","assets/posters/calc.jpg":"2892716810","assets/posters/concept.jpg":"3211466057","assets/posters/explorer.jpg":"86803725","assets/posters/food.jpg":"2480815040","assets/posters/form.jpg":"2427074836","assets/posters/jupyter.jpg":"2190736323","assets/posters/notice.jpg":"2626912410","assets/posters/penguin.jpg":"3162896989","assets/posters/rstudio.jpg":"3553815371","assets/posters/stock.jpg":"1392123136","videos/browser.mp4":"1673806289","videos/calc.mp4":"3546915162","videos/concept.mp4":"3809946286","videos/explorer.mp4":"4179206789","videos/food.mp4":"2965888664","videos/form.mp4":"2428375701","videos/jupyter.mp4":"922766347","videos/notice.mp4":"4279155304","videos/penguin.mp4":"2255843444","videos/rstudio.mp4":"3562580651","videos/stock.mp4":"3813560989"}};
