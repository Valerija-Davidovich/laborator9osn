$('#changeButton').click(function(){
    $('#mainTitle').text('мой новый список дел');
      $('#taskList').append('<li>Изучить jQuery</li>');
    $("li:nth-child(2n)").css("background-color", "gray");
$("li:nth-child(2n+1)").css("background-color", "white");
});

$('#name').blur(function(){
    if ($('#name').val()===''){
        $('#name').css('border', '2px solid red');
    }else{
        $('#name').css('border', '');
    }
});

$('#userform').submit(function(event) {
    event.preventDefault();
    let name =$('#name').val();
$('#greeting').text('Привет, ' + name + '!');
});
