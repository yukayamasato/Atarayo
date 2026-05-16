$(function(){
    $(".hamburger").on("click", function(){
        $(".gnav").toggleClass("show");
        $(this).toggleClass("close");

        $("body").toggleClass("menu-open");
		$(".main_pic").fadeToggle();
    });
});