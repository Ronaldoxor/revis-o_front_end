const image = document.getElementById("img");
if(image){
    image.addEventListener("mouseover", function(){
        this.style.transition ="transform 0.3s ease";
        this.style.transform ="scale(1.1)";
    })
    image.addEventListener("mouseout",function(){
        this.style.transform="scale(1)";
    })
}