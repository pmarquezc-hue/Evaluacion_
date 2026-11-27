const R=[
{max:18.5,n:"Bajo peso",d:"Tu IMC está por debajo de lo recomendado. Conviene consultar a un profesional de la salud."},
{max:25,n:"Peso normal (no obeso)",d:"Tu peso es adecuado para tu estatura. Mantén hábitos saludables."},
{max:30,n:"No obeso (sobrepeso)",d:"Estás entre 25,0 y 29,9: sobrepeso, aún sin obesidad. Cuida alimentación y actividad física."},
{max:35,n:"Obesidad grado 1",d:"Tu IMC está entre 30 y 34,9. Se recomienda atención médica y cambios de hábitos."},
{max:40,n:"Obesidad grado 2",d:"Tu IMC está entre 35 y 39,9. Consulta con un médico lo antes posible."},
{max:Infinity,n:"Obesidad grado 3",d:"Tu IMC es igual o mayor a 40. Necesitas atención médica."}];
const $=id=>document.getElementById(id);
function calcular(){
  const p=parseFloat($("peso").value),a=parseFloat($("altura").value);
  $("err").textContent="";
  if(!(p>0)||!(a>0)){$("err").textContent="Ingresa un peso y una altura válidos.";$("res").style.display="none";return;}
  if(a>3){$("err").textContent="Ingresa la altura en metros (por ejemplo 1.65).";$("res").style.display="none";return;}
  const imc=p/(a*a),i=R.findIndex(r=>imc<r.max);
  $("valor").textContent="IMC = "+imc.toFixed(1).replace(".",",");
  $("cat").textContent=R[i].n;$("desc").textContent=R[i].d;
  $("escala").innerHTML=R.map((r,k)=>'<div class="'+(k===i?'on':'')+'">'+r.n+'</div>').join("");
  $("res").style.display="block";
}
$("calc").onclick=calcular;
$("limpiar").onclick=()=>{$("peso").value="";$("altura").value="";$("err").textContent="";$("res").style.display="none";};
document.addEventListener("keydown",e=>{if(e.key==="Enter")calcular();});
