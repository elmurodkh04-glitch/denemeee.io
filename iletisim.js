function selamVer(ad){
	return "Teşekkürler,"+ada+"Mesajınızı kontrol edildi. Gönderim yapılmadı.";
}
document.getElementById("iletisimForm")..addEventListener("submit",function(olay){
	olay.preventDefault()
	let ad=document.getElementById("ad").value;
	document.getElementById("mesajSonuc").textContent=selamVer(ad);
	
})