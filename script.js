const languageSwitch=document.getElementById("languageSwitch");
let currentLanguage="en";
function setLanguage(language){
  currentLanguage=language;
  document.documentElement.lang=language;
  document.body.classList.toggle("zh",language==="zh");
  document.querySelectorAll("[data-en][data-zh]").forEach(element=>{
    element.textContent=element.dataset[language];
  });
  languageSwitch.textContent=language==="en"?"中文":"EN";
  languageSwitch.setAttribute("aria-label",language==="en"?"切换到中文":"Switch to English");
}
languageSwitch.addEventListener("click",()=>setLanguage(currentLanguage==="en"?"zh":"en"));
document.getElementById("year").textContent=new Date().getFullYear();
const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>mainNav.classList.toggle("open"));
mainNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>mainNav.classList.remove("open")));
