const log=document.getElementById("log");function report(message){log.textContent=message}
const actions={spotify:()=>open("spotify://", "Ouverture de Spotify…"),calendar:()=>open("calshow://", "Ouverture du calendrier…"),reminders:()=>open("x-apple-reminderkit://", "Tentative d’ouverture de Rappels…"),notes:()=>open("mobilenotes://", "Tentative d’ouverture de Notes…"),weather:()=>open("https://weather.com/", "Ouverture de la météo…"),search:()=>{const q=prompt("Que souhaitez-vous rechercher ?");if(q?.trim())location.href="https://www.google.com/search?q="+encodeURIComponent(q.trim())}};
function open(url,message){report(message);location.href=url}
document.getElementById("talk").addEventListener("click",()=>open("https://chatgpt.com/", "Ouvrez le mode vocal dans ChatGPT. Le démarrage automatique du micro n’est pas garanti."));
document.querySelectorAll("[data-action]").forEach(button=>button.addEventListener("click",()=>actions[button.dataset.action]()));
