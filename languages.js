// English lives in the HTML. Only replace text nodes so links and SVGs stay intact.
const language=document.querySelector('#language');
try{language.value=localStorage.getItem('yc.language')||'en'}catch{}
if(!language.value)language.value='en';
let finished=false,newBest=false;
const labels={
 work:['Selected work','चुनिंदा काम','주요 프로젝트'],off:['Off duty','फुर्सत में','일 밖의 나'],
 click:['click me!','क्लिक करें','눌러 봐!'],toPlay:['Switch to Play','गेमिंग देखें','게임 보기'],toWork:['Switch to Work','काम देखें','프로젝트 보기'],
 best:['Best','रिकॉर्ड','최고'],hits:['Hits','निशाने','명중'],sec:['s',' सेकंड','초'],
 again:['Play again','फिर खेलें','다시 하기'],record:['New best!','नया रिकॉर्ड!','신기록!'],
 all:['All topics','सभी विषय','모든 주제'],related:[' connects to ',' से जुड़े विषय — ',' 관련 주제 — '],
 target:['Hit target','निशाना लगाएँ','표적 맞히기'],lang:['Language','भाषा','언어'],
 home:['Home','होम','홈'],graph:['Select a topic to highlight connections','जुड़े विषय देखने के लिए एक विषय चुनें','주제를 선택하면 관련 주제가 표시됩니다']
};
function t(key){return labels[key][['en','hi','ko'].indexOf(language.value)]}
function scoreText(n,record){
 const text=language.value==='en'?n+(n===1?' hit':' hits'):t('hits')+' '+n;
 return text+(record?' · '+t('record'):'');
}
const translations=[];
function localize(selector,hi,ko,last=false){
 document.querySelectorAll(selector).forEach(el=>{
  const nodes=[...el.childNodes].filter(n=>n.nodeType===3&&n.data.trim());
  const node=last?nodes.at(-1):nodes[0];
  const en=node.data;
  translations.push(()=>{node.data=language.value==='en'?en:en.replace(en.trim(),language.value==='hi'?hi:ko)});
 });
}
localize('title','युवराज सिंह चौधरी — काम और खेल','Yuvraj Singh Chaudhry — 일과 취미');
localize('nav [data-mode="0"],.switch [data-mode="0"]','काम','프로젝트');
localize('nav [data-mode="1"],.switch [data-mode="1"]','गेमिंग','게임');
localize('nav a[href="#about"],#about h2','मेरे बारे में','소개');
localize('.edu,#education h2','शिक्षा','학력');
localize('nav .pill','संपर्क','연락하기');
localize('h1','नमस्ते, मैं हूँ','안녕하세요,');
localize('h1 i','युवराज','유브라즈입니다');
localize('.intro','मुझे सॉफ़्टवेयर और एआई टूल बनाना पसंद है। मेरे ज़्यादातर प्रयोग किसी ऐसे सवाल से शुरू होते हैं जो मन से निकलता ही नहीं। वीडियो गेम, फ़ुटबॉल और नए शहरों की गलियों में खो जाने का भी शौक़ है।','소프트웨어와 AI 도구를 만듭니다. 대부분의 실험은 머릿속을 떠나지 않는 질문 하나에서 시작해요. 게임과 축구를 좋아하고 낯선 도시에서 길을 잃는 것도 즐깁니다.');
localize('.actions .dark','मुझसे मिलिए','더 알아보기');
localize('.actions .plain','फुर्सत में','취미 보기');
localize('#egap p','क्या किसी मॉडल के अपडेट से निजी तस्वीर सामने आ सकती है? हमने डिफरेंशियल इवोल्यूशन की मदद से इसकी जाँच की।','모델 업데이트만으로 비공개 사진을 복원할 수 있을까요? 차분 진화 알고리즘으로 실험했습니다.');
localize('.project-links .dark','GitHub पर देखें','GitHub 보기');
localize('.project-links .plain','शोधपत्र पढ़ें','논문 읽기');
localize('#soon h3','और प्रोजेक्ट जल्द आ रहे हैं','다음 프로젝트도 곧 공개합니다');
localize('#profile p','गेम में मेरा नाम','게임에서는');
localize('#profile p','है। कभी-कभी मैं अपने गेम स्ट्रीम भी करता हूँ।','라는 이름을 써요. 가끔 게임 방송도 합니다.',true);
localize('#profile .pill','निशाना आज़माएँ','에임 연습하기');
localize('#about p:nth-of-type(1)','मैं युवराज सिंह चौधरी हूँ, पर दोस्त मुझे यूवी बुलाते हैं। मैं भारत से हूँ और अब दक्षिण कोरिया में रहता हूँ।','저는 유브라즈 싱 초드리입니다. 친구들은 저를 유비라고 불러요. 인도에서 태어나 지금은 한국에 살고 있습니다.');
localize('#about p:nth-of-type(2)','मेरे मास्टर्स के शोध की शुरुआत एक पहेली से हुई। क्या ट्रेनिंग के दौरान मॉडल के साझा किए गए अपडेट से किसी तस्वीर को दोबारा बनाया जा सकता है?','석사 연구는 한 가지 궁금증에서 시작됐어요. 학습 중에 모델이 공유하는 업데이트만으로 원본 사진을 복원할 수 있을까요?');
localize('#about p:nth-of-type(3)','आजकल मेरी दिलचस्पी इस बात में है कि एक ही काम मिलने पर दो एआई एजेंट अलग-अलग रास्ते क्यों चुनते हैं। मुझे उनके फ़ैसलों को पीछे से देखना और वह मोड़ खोजना पसंद है जहाँ उनके रास्ते अलग हुए।','요즘은 두 AI 에이전트가 같은 과제를 받고도 전혀 다른 길을 택하는 순간에 관심이 많아요. 각각의 판단을 거슬러 올라가며 어디서 갈라졌는지 찾아보곤 합니다.');
localize('#about p:nth-of-type(4)','खाली समय में मैं वीडियो गेम खेलता हूँ और कभी-कभी','쉴 때는 게임을 하고 가끔');
localize('#about p:nth-of-type(4)','के नाम से स्ट्रीम भी करता हूँ। मुझे फ़ुटबॉल खेलना, सफ़र करना और शहर के शांत इलाकों में घूमना भी पसंद है।','라는 이름으로 방송도 해요. 축구와 여행, 도시의 조용한 골목을 걷는 것도 좋아합니다.',true);
localize('#about p:nth-of-type(5)','मुझसे हिंदी, अंग्रेज़ी या कोरियाई में बात कर सकते हैं।','힌디어, 영어, 한국어 중 편한 언어로 말 걸어 주세요.');
localize('#about .plain,#experience h2','कार्य अनुभव','경력');
localize('#interests h2','मेरी रुचियाँ','관심 분야');
[['एआई एजेंट','AI 에이전트'],['ऑब्ज़र्वेबिलिटी','관측 가능성'],['RAG','RAG'],['LLM','LLM'],['मॉडल मूल्यांकन','모델 평가'],['मशीन लर्निंग में निजता','머신러닝 개인정보 보호'],['फ़ेडरेटेड लर्निंग','연합 학습'],['इवोल्यूशनरी एल्गोरिदम','진화 알고리즘'],['डिफरेंशियल इवोल्यूशन','차분 진화']].forEach(([hi,ko],i)=>localize('#graph button:nth-of-type('+(i+1)+')',hi,ko));
localize('#publication h2','शोधपत्र','연구 논문');
localize('#publication article:nth-of-type(2) cite','ICRITO · 8वाँ संस्करण','제8회 ICRITO');
localize('#publication article:first-child p','फ़ेडरेटेड लर्निंग में डिवाइस अपनी ट्रेनिंग की तस्वीरें भेजे बिना मॉडल अपडेट साझा कर सकता है। हमने डिफरेंशियल इवोल्यूशन से उन अपडेट से तस्वीरें दोबारा बनाईं और दिखाया कि साझा ग्रेडिएंट से कितनी दृश्य जानकारी लीक हो सकती है।','연합 학습에서는 기기가 학습 이미지를 보내지 않고도 모델 업데이트를 공유할 수 있습니다. 차분 진화로 업데이트에서 이미지를 복원해 공유된 그래디언트에서 얼마나 많은 시각 정보가 노출될 수 있는지 확인했습니다.');
localize('#publication article:last-child p','अगर किसी एआई ऐप की सुरक्षा व्यवस्था काम करना बंद कर दे तो क्या होगा? हमने देखा कि सॉफ़्टवेयर की खराबी या बाहरी दखल से रोबोट जैसे सिस्टम कैसे असुरक्षित व्यवहार कर सकते हैं। बचाव के लिए हमने गार्ड मास्किंग का प्रस्ताव रखा।','AI 앱의 안전장치가 작동하지 않으면 어떻게 될까요? 소프트웨어 결함이나 외부 간섭이 로봇 등의 위험한 행동으로 이어지는 과정을 살펴보고 보호 방안으로 가드 마스킹을 제안했습니다.');
const education=[
 [['2023 – 2025 · डेगू, दक्षिण कोरिया','2023 – 2025 · 대한민국 대구'],['क्यूंगपुक नेशनल यूनिवर्सिटी','경북대학교'],['आर्टिफ़िशियल इंटेलिजेंस में मास्टर्स','인공지능 석사'],['मैंने इवोल्यूशनरी एल्गोरिदम से फ़ेडरेटेड लर्निंग में निजता का अध्ययन किया। मैंने जाँचा कि डिफरेंशियल इवोल्यूशन की मदद से मॉडल के साझा ग्रेडिएंट से ट्रेनिंग की तस्वीरें दोबारा बन सकती हैं या नहीं।','진화 알고리즘으로 연합 학습의 개인정보 보호 문제를 연구했습니다. 특히 차분 진화를 통해 모델이 공유한 그래디언트로 학습 이미지를 복원할 수 있는지 살펴봤습니다.']],
 [['2018 – 2021 · नोएडा, भारत','2018 – 2021 · 인도 노이다'],['एमिटी यूनिवर्सिटी','아미티 대학교'],['कंप्यूटर एप्लिकेशन्स में स्नातक','컴퓨터 응용학 학사'],['मैंने कंप्यूटर विज़न और एंड्रॉइड डेवलपमेंट पर काम किया। चेहरा पहचानकर छात्रों की हाज़िरी अपने आप दर्ज करने वाला सिस्टम भी बनाया।','컴퓨터 비전과 안드로이드 개발 프로젝트를 진행했습니다. 얼굴 인식으로 학생을 식별해 출석을 자동 기록하는 시스템을 만들었습니다.']],
 [['2018 · दिल्ली, भारत','2018 · 인도 델리'],['हैप्पी स्कूल','해피 스쿨'],['विज्ञान','자연계'],['हाँ, मैंने फ़िज़िक्स, केमिस्ट्री, मैथ्स और बायोलॉजी चारों ली थीं।','물리, 화학, 수학, 생물 네 과목을 다 선택했어요.']]
];
const jobs=[
 [['अक्टूबर 2025 – अब तक · दक्षिण कोरिया','2025년 10월 – 현재 · 대한민국'],['Samsung DS','삼성전자 DS부문'],['इंजीनियर','엔지니어'],['मैं बड़े भाषा मॉडलों का मूल्यांकन करता हूँ और उन्हें चलाने के लिए ज़रूरी इन्फ्रास्ट्रक्चर पर काम करता हूँ। मैं इंजीनियरिंग टीमों के रोज़मर्रा के काम में मदद के लिए एआई एजेंट भी बनाता हूँ।','대규모 언어 모델을 평가하고 모델 서빙 인프라를 다룹니다. 엔지니어링 팀의 일상 업무를 돕는 AI 에이전트도 개발합니다.']],
 [['नवंबर 2021 – जुलाई 2022','2021년 11월 – 2022년 7월'],['Keywords Studios','키워즈 스튜디오'],['सॉफ़्टवेयर टेस्टर · फ़ंक्शनल QA','소프트웨어 테스터 · 기능 QA'],['मैंने AAA गेम और ऑगमेंटेड रियलिटी (AR) की जाँच की। मेरा ध्यान इस पर था कि खिलाड़ी आभासी चीज़ों और जगहों के साथ कैसे इंटरैक्ट करते हैं।','AAA 게임과 증강 현실(AR) 환경에서 플레이어가 가상 물체 및 공간과 어떻게 상호작용하는지 테스트했습니다.']],
 [['अगस्त – अक्टूबर 2021','2021년 8월 – 10월'],['OMLogic','OMLogic'],['सॉफ़्टवेयर डेवलपमेंट इंटर्न','소프트웨어 개발 인턴'],['मैंने Flutter में ई-कॉमर्स और स्वास्थ्य सेवाओं के लिए मोबाइल ऐप पर काम किया।','Flutter로 전자상거래와 헬스케어 분야의 모바일 앱을 개발했습니다.']]
];
for(const [section,rows] of Object.entries({education,experience:jobs})){
 rows.forEach((row,i)=>row.forEach(([hi,ko],j)=>localize('#'+section+' article:nth-of-type('+(i+1)+') '+['small','h3','strong','p'][j],hi,ko)));
}
localize('#experience .plain','LinkedIn पर और देखें','LinkedIn에서 더 보기');
localize('#play h2','वॉर्म-अप','준비 운동');
localize('#play p','15 सेकंड में ज़्यादा से ज़्यादा निशाने लगाएँ।','15초 안에 최대한 많은 표적을 맞혀 보세요.');
localize('#connect h2','बात करें।','연락해요.');
localize('#connect p','एआई पर चर्चा करें, प्रोजेक्ट साझा करें या साथ में गेम खेलें?','AI 이야기나 프로젝트 이야기를 나눌까요? 같이 게임도 좋아요.');
localize('#links a[href^="mailto"]','ईमेल','이메일');
localize('#links a[href*="instagram.com/ygamer"]','गेमिंग Instagram','게임 인스타그램');
localize('footer a','ऊपर जाएँ','맨 위로');
labels.round=['Start round','शुरू करें','시작하기'];
labels.aim=['Aim break','निशाना लगाएँ','에임 연습'];
function translatePage(){
 document.documentElement.lang=language.value;
 translations.forEach(update=>update());
 language.setAttribute('aria-label',t('lang'));
 $('.logo').setAttribute('aria-label','Yuvraj Singh Chaudhry · '+t('home'));
 $('#graph').setAttribute('aria-label',t('graph'));
 $('#target').setAttribute('aria-label',t('target'));
 $('.art').title=mode?t('toWork'):t('toPlay');
 $('#start').firstChild.data=t(finished?'again':'round')+' ';
 $('#result').textContent=finished?scoreText(points,newBest):t('aim');
 $('#hits').textContent=t('hits')+' '+parseInt($('#hits').textContent.match(/\d+/)[0],10);
 $('#record').textContent=t('best')+' '+$('#record').textContent.match(/\d+/)[0];
 $('#time').textContent=parseInt($('#time').textContent,10)+t('sec');
}
language.onchange=()=>{
 try{localStorage.setItem('yc.language',language.value)}catch{}
 translatePage();
 show(mode);
 if(selected>=0)highlightTopic(selected);
 progress();
};
