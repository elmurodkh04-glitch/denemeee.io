if (typeof) jQuery !=="undefined"){
   $(document).ready(function(){
	   $("#detayBtn").click(function(){
	       $("#detay").slideToggle(){
			   $("#detayBtn").Attr(
			   "aria-expanded",
			   $(this).is(":visible"));
		    });
	    });
    });   
			   
			   
});
    $("#vurguBtn").click(function(){
	    $("#detay").slideToggle("vurgu");
});
});
}else{
	document.getElementById("detayBtn").textContent=
	"jQuery için internet gerekli";
})	