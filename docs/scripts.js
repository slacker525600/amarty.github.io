// Source - https://stackoverflow.com/a/33254559
// Posted by Horo
// Retrieved 2026-11-30, License - CC BY-SA 3.0

...
<style>
     .disabled{
           display: none;}
</style>
<body>
 <img src="your_image.jpg" id="earth_img">
 <div id="wrap" class="disabled">
      EARTH
 </div>
 <script>
     setTimeout(function(){
          $("#wrap").removeClass("disabled");
          $("#ur_img").addClass("disabled");
         }, 200)

 </script>
</body>
...
