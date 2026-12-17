// 1. Page Navigation
function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('show'));
  const target=document.getElementById(id);
  if(target) target.classList.add('show');
  document.querySelectorAll('.nav a').forEach(a=>a.classList.toggle('active',a.dataset.page===id));
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault();
  showPage(a.dataset.page);
}));

// 2. Smooth Slider
const slides=[
  {
    quote:"यह एक शैक्षणिक UI अभ्यास पोर्टल है जिसमें स्मूद स्लाइडर, वर्किंग कैप्चा जनरेटर, फॉर्म वैलिडेशन और डेमो OTP टाइमर का कोड शामिल है।",
    title:"— स्लाइड 1: स्मूद UI डिज़ाइन अभ्यास —"
  },
  {
    quote:"हर बार रीफ्रेश बटन दबाने पर JavaScript नया रैंडम कैप्चा कोड बनाता है और फॉर्म सबमिट करते समय उसकी जाँच करता है।",
    title:"— स्लाइड 2: वर्किंग कैप्चा व वैलिडेशन —"
  },
  {
    quote:"डेमो OTP बटन पर क्लिक करने पर 2 मिनट का लाइव काउंटडाउन टाइमर चलता है, ताकि आप असली जैसी UI टेस्टिंग कर सकें।",
    title:"— स्लाइड 3: 2-मिनट डेमो OTP टाइमर —"
  }
];
let slideIndex=0;
function renderSlide(idx){
  const track=document.getElementById('slideTrack');
  track.style.opacity='0';
  track.style.transform='translateY(8px)';
  setTimeout(()=>{
    document.getElementById('slideQuote').textContent=slides[idx].quote;
    document.getElementById('slideTitle').textContent=slides[idx].title;
    document.querySelectorAll('#slideDots .dot').forEach((d,i)=>d.classList.toggle('active',i===idx));
    track.style.opacity='1';
    track.style.transform='translateY(0)';
  },200);
}
function changeSlide(dir){
  slideIndex=(slideIndex+dir+slides.length)%slides.length;
  renderSlide(slideIndex);
}
function goToSlide(idx){
  slideIndex=idx;
  renderSlide(slideIndex);
}

// 3. Working Captcha Generator
let currentCaptcha='';
function generateCaptcha(){
  const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code='';
  for(let i=0;i<6;i++){
    code+=chars.charAt(Math.floor(Math.random()*chars.length));
  }
  currentCaptcha=code;
  document.getElementById('captchaDisplay').textContent=code;
  document.getElementById('captchaInput').value='';
  document.getElementById('captchaErr').textContent='';
}
generateCaptcha();
// 4. Fake 2-Minute OTP Timer (No real OTP sent)
let timerInterval=null;
function startFakeOtp(){
  const mobile=document.getElementById('mobileInput').value.trim();
  const mobileErr=document.getElementById('mobileErr');
  const otpMsg=document.getElementById('otpMsg');
  const otpBtn=document.getElementById('otpBtn');
  const otpTimer=document.getElementById('otpTimer');

  mobileErr.textContent='';
  otpMsg.textContent='';

  if(!/^\d{10}$/.test(mobile)){
    mobileErr.textContent='कृपया 10 अंकों का मान्य डेमो मोबाइल नंबर दर्ज करें।';
    document.getElementById('mobileInput').classList.add('invalid');
    return;
  }
  document.getElementById('mobileInput').classList.remove('invalid');

  if(timerInterval) clearInterval(timerInterval);
  let timeLeft=120; // 2 मिनट (120 सेकंड)
  otpBtn.disabled=true;
  otpMsg.textContent='डेमो सूचना: OTP भेजने का सिमुलेशन शुरू हो गया है (कोई वास्तविक OTP नहीं भेजा गया)।';

  function updateTimer(){
    const mins=String(Math.floor(timeLeft/60)).padStart(2,'0');
    const secs=String(timeLeft%60).padStart(2,'0');
    otpTimer.textContent=`पुनः प्रयास करें: ${mins}:${secs}`;
    if(timeLeft<=0){
      clearInterval(timerInterval);
      otpTimer.textContent='';
      otpBtn.disabled=false;
      otpBtn.textContent='डेमो OTP पुनः भेजें';
      otpMsg.textContent='टाइमर समाप्त हो गया। आप पुनः क्लिक कर सकते हैं।';
    }
    timeLeft--;
  }
  updateTimer();
  timerInterval=setInterval(updateTimer,1000);
}

// 5. Form Validation
document.getElementById('demoForm').addEventListener('submit',function(e){
  e.preventDefault();
  let isValid=true;

  const mobile=document.getElementById('mobileInput');
  const name=document.getElementById('nameInput');
  const captcha=document.getElementById('captchaInput');
  const district=document.getElementById('district');
  const consent=document.getElementById('consentCheck');

  document.querySelectorAll('.hint').forEach(h=>h.textContent='');
  document.querySelectorAll('.invalid').forEach(el=>el.classList.remove('invalid'));
  document.getElementById('submitMsg').textContent='';

  if(!/^\d{10}$/.test(mobile.value.trim())){
    document.getElementById('mobileErr').textContent='कृपया 10 अंकों का डेमो मोबाइल नंबर दर्ज करें।';
    mobile.classList.add('invalid');
    isValid=false;
  }
  if(name.value.trim()===''){
    document.getElementById('nameErr').textContent='कृपया आवेदक का नाम दर्ज करें।';
    name.classList.add('invalid');
    isValid=false;
  }
  if(captcha.value.trim().toUpperCase()!==currentCaptcha){
    document.getElementById('captchaErr').textContent='कैप्चा कोड मेल नहीं खा रहा है। कृपया सही कोड भरें।';
    captcha.classList.add('invalid');
    isValid=false;
  }
  if(district.value===''){
    document.getElementById('districtErr').textContent='कृपया जनपद चुनें।';
    district.classList.add('invalid');
    isValid=false;
  }
  if(!consent.checked){
    document.getElementById('consentErr').textContent='आगे बढ़ने के लिए घोषणा बॉक्स पर टिक करें।';
    isValid=false;
  }

  if(isValid){
    document.getElementById('submitMsg').textContent='✅ डेमो फॉर्म सफलतापूर्वक वैलिडेट हो गया (कोई डेटा सेव या भेजा नहीं गया)।';
  }
});

function resetDemoForm(){
  document.getElementById('demoForm').reset();
  document.querySelectorAll('.hint').forEach(h=>h.textContent='');
  document.querySelectorAll('.invalid').forEach(el=>el.classList.remove('invalid'));
  document.getElementById('submitMsg').textContent='';
  document.getElementById('otpMsg').textContent='';
  document.getElementById('otpTimer').textContent='';
  if(timerInterval) clearInterval(timerInterval);
  document.getElementById('otpBtn').disabled=false;
  document.getElementById('otpBtn').textContent='डेमो OTP भेजें';
  generateCaptcha();
}

function checkDemoStatus(){
  const ref=document.getElementById('refInput').value.trim();
  const msg=document.getElementById('statusMsg');
  if(!ref){
    msg.textContent='कृपया कोई डेमो संदर्भ संख्या दर्ज करें (जैसे DEMO-1234)।';
    return;
  }
  msg.textContent=`संदर्भ संख्या "${ref}" के लिए: यह केवल डेमो पेज है, इसलिए कोई वास्तविक स्थिति उपलब्ध नहीं है।`;
}
