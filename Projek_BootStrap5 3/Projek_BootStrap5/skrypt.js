  function sow(id){
    var a = document.querySelectorAll("." + id);
    a.forEach(x => {
      
      if(x.style.display === "none"){
        x.style.display = "block";
      }else{
        x.style.display = "none";
      }
    });
    
  }

