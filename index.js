
var prev = document.getElementById("prev");
var next = document.getElementById("next");
var image_con = document.getElementById("image-con");
var img_tag = document.querySelectorAll("img");
var current_image = 1;
var set_time;

next.onclick = function()
{
    current_image++;
    clearTimeout(set_time);
    updateImage();
}
prev.onclick = function()
{
    current_image--;
    clearTimeout(set_time);
    updateImage();
}
updateImage();
function updateImage(){
    if(current_image > img_tag.length)
    {
        current_image = 1;
    }
    else if(current_image < 1)
    {
        current_image = img_tag.length
    }
    image_con.style.transform = "translate(-"+(current_image-1)*500+"px)";

    set_time = setTimeout(function(){
        current_image++;
        updateImage();
    },3000)

}