const $=id=>document.getElementById(id);const fmt=n=>Number.isFinite(n)?(+n.toFixed(4)).toLocaleString("en-IN"):"—";
function num(id){const v=parseFloat($(id).value);return Number.isFinite(v)?v:NaN;}
function calc(){
 const a1=num("a1"),a2=num("a2");$("r1").textContent=(isNaN(a1)||isNaN(a2))?"Enter both numbers":fmt(a1/100*a2);
 const b1=num("b1"),b2=num("b2");$("r2").textContent=(isNaN(b1)||isNaN(b2))?"Enter both numbers":(b2===0?"Cannot divide by zero":fmt(b1/b2*100)+"%");
 const c1=num("c1"),c2=num("c2");$("r3").textContent=(isNaN(c1)||isNaN(c2))?"Enter both numbers":(c1===0?"Old value cannot be zero":fmt((c2-c1)/Math.abs(c1)*100)+"% "+(c2>=c1?"increase":"decrease"));
 const d1=num("d1"),d2=num("d2");$("r4").textContent=(isNaN(d1)||isNaN(d2))?"Enter both numbers":fmt(d1*(1+d2/100));
 const e1=num("e1"),e2=num("e2"),e3=num("e3");
 if([e1,e2,e3].some(isNaN)){$("r5").textContent="Enter all numbers";$("r5detail").textContent="";}
 else{const disc=e1*(1-e2/100),final=disc*(1+e3/100);$("r5").textContent="₹"+fmt(final);$("r5detail").textContent="After discount: ₹"+fmt(disc)+" · Tax added: ₹"+fmt(final-disc);}
}
document.querySelectorAll("input").forEach(i=>i.addEventListener("input",calc));
function load(){try{return JSON.parse(localStorage.getItem("pct-history")||"[]");}catch(e){return[];}}
function render(){const h=load();$("history").innerHTML=h.length?h.map(x=>"<li>"+x.replace(/</g,"&lt;")+"</li>").join(""):"<li>No saved calculations yet.</li>";}
$("save").onclick=()=>{const line=new Date().toLocaleTimeString()+" — "+$("r1").textContent+" | "+$("r2").textContent+" | "+$("r3").textContent+" | "+$("r4").textContent;
 const h=load();h.unshift(line);localStorage.setItem("pct-history",JSON.stringify(h.slice(0,20)));render();$("msg").textContent="Saved locally.";};
$("clear").onclick=()=>{localStorage.removeItem("pct-history");render();};
calc();render();
