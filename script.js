const pages = ["home","lessons","summary","practice","ask"];
function showPage(name){
  pages.forEach(p=>document.getElementById("page-"+p).classList.toggle("active",p===name));
  document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
  document.getElementById("mainNav").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
  if(name==="practice" && !quizStarted) renderQuestion();
}
document.querySelectorAll("[data-page]").forEach(el=>el.addEventListener("click",e=>{e.preventDefault();showPage(el.dataset.page)}));
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.getElementById("year").textContent=new Date().getFullYear();

const lessons=[
 {title:"你好！Xin chào",intro:"Trong tiếng Trung, 你好 (nǐ hǎo) là lời chào phổ biến, thường dùng khi gặp một người.",words:[["你好","nǐ hǎo","xin chào"],["您好","nín hǎo","xin chào (lịch sự)"],["再见","zàijiàn","tạm biệt"],["谢谢","xièxie","cảm ơn"]],patterns:["A：你好！(Nǐ hǎo!) — Xin chào!","B：你好！(Nǐ hǎo!) — Xin chào!"],note:"您好 thường dùng khi giao tiếp lịch sự với người lớn tuổi, thầy cô hoặc người cần thể hiện sự kính trọng."},
 {title:"你是哪国人？Bạn là người nước nào?",intro:"Dùng câu hỏi 你是哪国人？ để hỏi quốc tịch của người đối thoại.",words:[["你","nǐ","bạn"],["哪","nǎ","nào"],["国","guó","nước, quốc gia"],["人","rén","người"],["越南","Yuènán","Việt Nam"],["中国","Zhōngguó","Trung Quốc"]],patterns:["A：你是哪国人？— Bạn là người nước nào?","B：我是越南人。— Tôi là người Việt Nam."],note:"Mẫu câu: 主语 + 是 + 国家/地区 + 人。Ví dụ: 我是中国人。"},
 {title:"我的家人 — Gia đình tôi",intro:"Học một số từ vựng cơ bản về các thành viên trong gia đình và cách giới thiệu.",words:[["家","jiā","nhà, gia đình"],["爸爸","bàba","bố"],["妈妈","māma","mẹ"],["哥哥","gēge","anh trai"],["姐姐","jiějie","chị gái"],["弟弟","dìdi","em trai"],["妹妹","mèimei","em gái"]],patterns:["我家有四口人。— Nhà tôi có bốn người.","这是我的妈妈。— Đây là mẹ tôi."],note:"Lượng từ thường dùng để đếm số người trong gia đình là 口 (kǒu): 三口人, 四口人..."}
];
document.querySelectorAll("[data-lesson]").forEach(btn=>btn.addEventListener("click",()=>{
 const l=lessons[Number(btn.dataset.lesson)];
 document.getElementById("lessonContent").innerHTML=`<span class="tag">LESSON NOTES</span><h2>${l.title}</h2><p>${l.intro}</p><h3>Từ vựng trọng tâm</h3><table class="vocab-table"><thead><tr><th>汉字</th><th>Pinyin</th><th>Nghĩa tiếng Việt</th></tr></thead><tbody>${l.words.map(w=>`<tr><td>${w[0]}</td><td>${w[1]}</td><td>${w[2]}</td></tr>`).join("")}</tbody></table><h3>Mẫu câu</h3>${l.patterns.map(p=>`<p>• ${p}</p>`).join("")}<div class="grammar-box"><b>Lưu ý:</b> ${l.note}</div>`;
 document.getElementById("lessonDetail").classList.remove("hidden");document.querySelector(".lesson-grid").classList.add("hidden");document.querySelector(".filter-row").classList.add("hidden");document.getElementById("lessonDetail").scrollIntoView({behavior:"smooth"});
}));
document.getElementById("closeLesson").addEventListener("click",()=>{document.getElementById("lessonDetail").classList.add("hidden");document.querySelector(".lesson-grid").classList.remove("hidden");document.querySelector(".filter-row").classList.remove("hidden")});
document.querySelectorAll("[data-filter]").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll("[data-filter]").forEach(b=>b.classList.toggle("selected",b===btn));document.querySelectorAll(".lesson-card").forEach(card=>card.classList.toggle("hidden",btn.dataset.filter!=="all"&&card.dataset.category!==btn.dataset.filter))}));

const knowledge={
 vocab:{title:"Từ vựng cơ bản",desc:"Một số từ thường gặp trong giao tiếp sơ cấp.",headers:["汉字","Pinyin","Nghĩa"],rows:[["我","wǒ","tôi"],["你","nǐ","bạn"],["他 / 她","tā","anh ấy / cô ấy"],["是","shì","là"],["有","yǒu","có"],["好","hǎo","tốt, khỏe"]]},
 pronouns:{title:"Đại từ nhân xưng",desc:"Đại từ nhân xưng thường đứng trước động từ hoặc tính từ làm chủ ngữ.",headers:["Đại từ","Pinyin","Nghĩa"],rows:[["我","wǒ","tôi"],["我们","wǒmen","chúng tôi / chúng ta"],["你","nǐ","bạn"],["你们","nǐmen","các bạn"],["他","tā","anh ấy"],["她","tā","cô ấy"],["他们","tāmen","họ (nam hoặc hỗn hợp)"]]},
 grammar:{title:"Cấu trúc câu cơ bản",desc:"Một số mô hình câu nền tảng dành cho người mới học.",blocks:[["Câu với 是","Chủ ngữ + 是 + danh từ","我是学生。— Tôi là học sinh."],["Câu với 有","Chủ ngữ + 有 + tân ngữ","我有一个哥哥。— Tôi có một anh trai."],["Câu hỏi với 吗","Câu trần thuật + 吗？","你是学生吗？— Bạn là học sinh phải không?"],["Câu hỏi với 什么","Chủ ngữ + động từ + 什么？","你叫什么名字？— Bạn tên là gì?"]]},
 questions:{title:"Câu hỏi thường dùng",desc:"Ghi nhớ các từ để hỏi và cách sử dụng trong câu.",headers:["Từ để hỏi","Pinyin","Nghĩa"],rows:[["什么","shénme","cái gì"],["谁","shéi","ai"],["哪","nǎ","nào"],["哪里","nǎlǐ","ở đâu"],["几","jǐ","mấy, bao nhiêu (số lượng nhỏ)"],["多少","duōshao","bao nhiêu"]]}
};
function renderKnowledge(key){
 const d=knowledge[key];let body=d.rows?`<table><thead><tr>${d.headers.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${d.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`:d.blocks.map(b=>`<div class="grammar-box"><b>${b[0]}</b><p>${b[1]}</p><span>${b[2]}</span></div>`).join("");
 document.getElementById("knowledgeContent").innerHTML=`<span class="tag">QUICK REFERENCE</span><h2>${d.title}</h2><p>${d.desc}</p>${body}`;
}
document.querySelectorAll("[data-topic]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-topic]").forEach(x=>x.classList.toggle("active",x===b));renderKnowledge(b.dataset.topic)}));
renderKnowledge("vocab");

const questions=[
 {q:"“你好” có nghĩa là gì?",a:["Tạm biệt","Xin chào","Cảm ơn","Xin lỗi"],c:1,ex:"你好 (nǐ hǎo) có nghĩa là xin chào."},
 {q:"Từ nào có nghĩa là “cảm ơn”?",a:["再见","对不起","谢谢","您好"],c:2,ex:"谢谢 (xièxie) có nghĩa là cảm ơn."},
 {q:"“我是越南人” có nghĩa là gì?",a:["Tôi là người Việt Nam","Tôi học tiếng Việt","Bạn là người Việt Nam","Tôi đến Việt Nam"],c:0,ex:"我 là tôi, 是 là là, 越南人 là người Việt Nam."},
 {q:"Đại từ “她” dùng để chỉ ai?",a:["Tôi","Bạn","Anh ấy","Cô ấy"],c:3,ex:"她 (tā) là đại từ ngôi thứ ba số ít, dùng để chỉ nữ."},
 {q:"Trợ từ nào thường đặt cuối câu để tạo câu hỏi Có/Không?",a:["的","吗","了","呢"],c:1,ex:"吗 (ma) đặt cuối câu trần thuật để tạo câu hỏi chính-phản."}
];
let quizIndex=0,score=0,answered=false,quizStarted=false;
function renderQuestion(){
 quizStarted=true;answered=false;const q=questions[quizIndex];
 document.getElementById("questionNumber").textContent=String(quizIndex+1).padStart(2,"0");
 document.getElementById("quizProgress").style.width=((quizIndex+1)/questions.length*100)+"%";
 document.getElementById("quizArea").innerHTML=`<div class="question-text">${quizIndex+1}. ${q.q}</div><div class="answer-list">${q.a.map((a,i)=>`<button class="answer-option" data-answer="${i}"><b>${String.fromCharCode(65+i)}.</b> ${a}</button>`).join("")}</div>`;
 document.getElementById("quizFeedback").textContent="Chọn một đáp án bạn cho là đúng.";
 document.getElementById("nextQuestion").disabled=true;
 document.getElementById("nextQuestion").textContent=quizIndex===questions.length-1?"Xem kết quả →":"Câu tiếp theo →";
 document.querySelectorAll("[data-answer]").forEach(b=>b.addEventListener("click",()=>chooseAnswer(Number(b.dataset.answer))));
}
function chooseAnswer(index){
 if(answered)return;answered=true;const q=questions[quizIndex];if(index===q.c)score++;
 document.querySelectorAll("[data-answer]").forEach((b,i)=>{b.disabled=true;if(i===q.c)b.classList.add("correct");else if(i===index)b.classList.add("wrong")});
 document.getElementById("quizFeedback").textContent=(index===q.c?"Chính xác! ":"Chưa chính xác. ")+q.ex;
 document.getElementById("nextQuestion").disabled=false;
}
document.getElementById("nextQuestion").addEventListener("click",()=>{if(!answered)return;if(quizIndex<questions.length-1){quizIndex++;renderQuestion()}else{document.getElementById("quizArea").classList.add("hidden");document.querySelector(".quiz-footer").classList.add("hidden");document.getElementById("quizResult").classList.remove("hidden");document.getElementById("quizResult").innerHTML=`<span class="tag">YOUR RESULT</span><strong>${score} / ${questions.length}</strong><h2>${score>=4?"Làm tốt lắm!":"Hãy tiếp tục luyện tập nhé!"}</h2><p>Bạn trả lời đúng ${score} trên ${questions.length} câu hỏi.</p><button class="btn btn-primary" id="restartQuiz">Làm lại bài kiểm tra ↻</button>`;document.getElementById("restartQuiz").addEventListener("click",()=>{quizIndex=0;score=0;document.getElementById("quizArea").classList.remove("hidden");document.querySelector(".quiz-footer").classList.remove("hidden");document.getElementById("quizResult").classList.add("hidden");renderQuestion()})}});
document.querySelectorAll(".faq-item").forEach(item=>item.addEventListener("click",()=>item.classList.toggle("open")));
document.getElementById("saveQuestion").addEventListener("click",()=>{const value=document.getElementById("userQuestion").value.trim();const msg=document.getElementById("questionMessage");if(!value){msg.textContent="Bạn hãy nhập câu hỏi trước khi lưu.";return}msg.textContent="Đã ghi nhận câu hỏi trong phiên học này. Chức năng gửi trực tuyến sẽ được bổ sung sau.";document.getElementById("userQuestion").value=""});
