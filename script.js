
    const button=document.getElementById("first");
    const image=document.getElementById("firstImage");
    
   button.addEventListener("click", function(){
    if(image.src.includes("1.png")){
        image.src="2.png";
        button.innerText="Click Me Again";
    }else if(image.src.includes("2.png")){
        image.src="3.png";
        button.innerText="Click To Backe";
    } else{
        image.src="1.png";
        if (button.innerText === "Click Me") {
        button.innerText = "Clicked!";
        } else {
        button.innerText = "Click Me";
        }
    }
    });

