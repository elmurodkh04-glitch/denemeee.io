let beceriler=["java","css"];
document.getElementById("beceriBtn").onclick=
function(){
	let liste=document.getElementById("beceriListesi");
	liste.innerHTML="";
	for(let i=0;i<beceriler.length;i++){
		let li=document.createElement("li");
		li.textContent=beceriler[i];
		liste.appendChild(li);
	}
}
document.getElementById("ekleBtn").oncelick=
function(){
	let kutu=document.getElementById("yeniBeceri");
	if(kutu.value.trim() !==""){
		beceriler.push(kutu.value.trim());
		kutu.value="";
		document.getElementById("beceriBtn").click();
    }
}
