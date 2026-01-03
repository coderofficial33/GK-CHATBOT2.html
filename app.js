const box = document.getElementById("chatBox");
const input = document.getElementById("q");

function add(text,type){
  const d = document.createElement("div");
  d.className="msg "+type;
  d.textContent=text;
  box.appendChild(d);
  box.scrollTop=box.scrollHeight;
}

async function ask(){
  const q = input.value.trim();
  if(!q) return;

  add(q,"user");
  input.value="";

  add("Searching...","bot");

  const answer = await getAnswer(q);
  box.lastChild.textContent = answer;
}

input.addEventListener("keydown",e=>{
  if(e.key==="Enter") ask();
});