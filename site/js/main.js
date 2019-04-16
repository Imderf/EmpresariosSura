// VARIABLES GLOBAL
var video = document.querySelector('video');
// var video = document.getElementById('myVideo');
// INICIA VIDEO
video.currentTime = 5;
var asesorCodigo;
var asesorcod;
state = 0;
var valor_asesor = 0;
// TIEMPO DEL VIDEO
function intToString(time) {
    return (parseInt(time) < 10 ? ("0" + time) : time);
}

function secondsToTime(secs) {

    //hours
    var hours = Math.floor(secs / (60 * 60));

    //minutes
    var divisor_for_minutes = secs % (60 * 60);
    var minutes = Math.floor(divisor_for_minutes / 60);

    //sends
    var divisor_for_seconds = divisor_for_minutes % 60;
    var seconds = Math.ceil(divisor_for_seconds);

    //Set as json type’s object
    var obj = {
        "h": intToString(hours),
        "m": intToString(minutes),
        "s": intToString(seconds)
    };

    return obj;
}
// ACTIVAR Y DESACTIVAR
function a(stage) {
    $(stage).removeClass('disable');
    $(stage).addClass('active ');

}

function d(stage) {
    $(stage).removeClass('active');
    $(stage).addClass('disable');
}
// ERRORES
function errores(error) {
    video.currentTime = 212;
    if (error == undefined) {
      alert("Por favor verifica los datos.");
    }else {
      alert(error);
    }
}
var tiempo = 0;

function validar_email(email)
{
    var regex = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    return regex.test(email) ? true : false;
}
// VIDEO
video.addEventListener("timeupdate",
    function() {
        var currSec = video.currentTime;
        var c_time = secondsToTime(currSec);
        // console.log(parseInt(currSec));
        nombre = $('#nombre').val();
        apellido = $('#apellido').val();
        correo = $('#correo').val();
        empresa = $('#empresa').val();
        nit_empresa = $('#nit_empresa').val();
        asesor = $('#asesor').val();
        interes = $('.interes').val();
        numero_empleado = $('#numero_empleado').val();
        ciudad = $('#ciudad').val();
        celular = $('#celular').val();
        verificar = $('#verificar').val();

        // CONDICIONALES
        // INICIALIZACIÓN
        // function inicio(){
        //   if (parseInt(currSec) == '5' && state == 0) {
        //       video.play();
        //       video.currentTime = 6;
        //   }
        // }
        // setTimeout(inicio, 4000);
        if (parseInt(currSec) == '29') {
            a('.stage_1');
            document.getElementById("procesos").innerHTML ='<img src="images/proceso_1_03.png" class="animated fadeIn"/>';

        }
        if (parseInt(currSec) == '29') {
            a('.stage_1');

        }
        if (parseInt(currSec) == '4' && state == 0) {
            video.play();
            video.currentTime = 5;
        }
        if (parseInt(currSec) == '5' && state == 0) {
            video.play();
            video.currentTime = 6;
        }
        // STAGE 1
        if (parseInt(currSec) == '40' && state == 0) {
            video.play();
            video.currentTime = 34;
        }
        // STAGE 2
        if (parseInt(currSec) == '52' && state == 0) {
            video.play();
            video.currentTime = 44;

        }
        // STAGE 3
        if (parseInt(currSec) == '80' && state == 0) {
            video.play();
            video.currentTime = 64;
        }
        // STAGE 4
        if (parseInt(currSec) == '94' && state == 0) {
            video.play();
            video.currentTime = 92;
        }
        // STAGE 5
        if (parseInt(currSec) == '110' && state == 0) {
            video.play();
            video.currentTime = 106;
        }
        // STAGE 6
        if (parseInt(currSec) == '121' && state == 0) {
            video.play();
            video.currentTime = 119;
        }
        // STAGE 7
        if (parseInt(currSec) == '134' && state == 0) {
            video.play();
            video.currentTime = 128;
        }
        // STAGE 8
        if (parseInt(currSec) == '147' && state == 0) {
            video.play();
            video.currentTime = 141;
        }
        // STAGE 8
        if (parseInt(currSec) == '168' && state == 0) {
            video.play();
            video.currentTime = 162;
        }
        // STAGE 9
        if (parseInt(currSec) == '178' && state == 0) {
            video.pause();
        }
        activarstage(parseInt(currSec));
        // console.log(state);
        console.log(parseInt(currSec));
        tiempo = parseInt(currSec);
        // console.log(tiempo);

    });

function cambiodeestado() {
    state = 0;
}

function activarstage(sec) {
    if (sec == 43) {
        a('.stage_2');
    }
    if (sec == 59) {
        a('.stage_3');
    }
    if (sec == 87) {
        a('.stage_4');
    }
    if (sec == 103) {
        a('.stage_5');
    }
    if (sec == 117) {
        a('.stage_6');
    }
    if (sec == 125) {
      console.log('aparece 6');
        a('.stage_7');
    }
    if (sec == 138) {
        a('.stage_8');
    }
    // if (sec == 152) {
    //     a('.stage_9');
    // }
    //////////////////////
    if (sec == 185) {
        video.currentTime = 182;
        console.log('loop sigues');
    }
    if (sec == 216) {
        video.currentTime = 212;
    }
    if (sec == 223) {
        video.currentTime = 218;
    }
}

function intereses() {
    video.currentTime = 218;
    // console.log(interes);
}


// function tiempo_espera() {
//     video.currentTime = 182;
//     console.log('tiempo en espera');
// }
/////////////////////////
function validador(stage) {
    if (stage == 1) {
        console.log(stage);
        // if (nombre != '' && apellido != '') {
        if (nombre != '') {  
            state = 1;
            video.currentTime = 34;
            document.getElementById("procesos").innerHTML ='<img src="images/proceso_2_03.png" class="animated fadeIn"/>';
            d('.stage_1');
            setTimeout(cambiodeestado, 8000);
            // var tiempo_espera_variable = setTimeout(tiempo_espera, 60000);
        } else {
            errores();

        }
    }
    if (stage == 2) {
        console.log(stage);
        state = 1
        if( validar_email(correo)) {
            video.currentTime = 53;
            document.getElementById("procesos").innerHTML ='<img src="images/proceso_3_03.png" class="animated fadeIn"/>';
          // alert("El email es correcto");
            d('.stage_1');
            d('.stage_2');
            // a('.stage_3');
            // clearTimeout(tiempo_espera_variable);
            setTimeout(cambiodeestado, 8000);
            // var tiempo_espera_variable = setTimeout(tiempo_espera, 60000);
        } else {
            // alert("El email NO es correcto");
            errores("Por favor verifica el correo");
        }
    }
    if (stage == 3) {
        console.log(stage);
        if (empresa != '' && nit_empresa.length >= 4) {
            video.currentTime = 81;
            document.getElementById("procesos").innerHTML ='<img src="images/proceso_4_03.png" class="animated fadeIn"/>';
            d('.stage_1');
            d('.stage_2');
            d('.stage_3');
            // clearTimeout(tiempo_espera_variable);
            // var tiempo_espera_variable = setTimeout(tiempo_espera, 60000);
        } else {
            if (nit_empresa.length >= 1 && nit_empresa.length <= 3) {
                $("#nit_empresa").val("");
                alert("El número de identificación se encuentra incompleto");
            }else{
                errores();
            }
        }
    }
    if (stage == 4) {
        console.log(stage);
        video.currentTime = 95;
        document.getElementById("procesos").innerHTML ='<img src="images/proceso_5_03.png" class="animated fadeIn"/>';
        d('.stage_4');
        valor_asesor = $('#asesor').val();
        console.log(valor_asesor);
        // var interes = setTimeout(intereses, 40000);
        // clearTimeout(tiempo_espera_variable);
        // var tiempo_espera_variable = setTimeout(tiempo_espera, 60000);
    }
    if (stage == 5) {
        console.log(stage);
        if ($('.interes').is(':checked') ) {
          video.currentTime = 111;
          document.getElementById("procesos").innerHTML ='<img src="images/proceso_6_03.png" class="animated fadeIn"/>';
          d('.stage_5');
          // clearTimeout(interes);
          // clearTimeout(tiempo_espera_variable);
          // var tiempo_espera_variable = setTimeout(tiempo_espera, 60000);
        }else {
            errores();
        }
    }
    if (stage == 6) {
        console.log(stage);
        console.log(numero_empleado);
        ciudad = $('#ciudad').val();
        console.log(ciudad);
        if ( ciudad != null && numero_empleado !== '') {
          console.log(ciudad);
          console.log('if numero_empleado');
            video.currentTime = 122;
            document.getElementById("procesos").innerHTML ='<img src="images/proceso_7_03.png" class="animated fadeIn"/>';
            d('.stage_6');
            // clearTimeout(tiempo_espera_variable);
            // var tiempo_espera_variable = setTimeout(tiempo_espera, 60000);
        }else {
          console.log('ERROR');
            errores();
        }
    }
    if (stage == 7) {
        console.log(stage);


        if (celular != '' && celular.length>9) {
            // alert('entro');
            $.post('sendsms.php',{celular:celular},function(data){
              // alert(data);
              video.currentTime = 135;
              document.getElementById("procesos").innerHTML ='<img src="images/proceso_8_03.png" class="animated fadeIn"/>';
              d('.stage_7');
            });

            // clearTimeout(tiempo_espera_variable);
            // var tiempo_espera_variable = setTimeout(tiempo_espera, 60000);
        } else {

            errores();
        }
    }
    if (stage == 8) {
        console.log(stage);

        if (verificar != '') {
          $.post('validatesms.php',{celular:celular,codigo:verificar},function(data) {
            // alert(data);
            if(data=='validado_65484658654'){
              // video.currentTime = 148;
              $("head").append("<script src='https://www.google.com/recaptcha/api.js'></script>");
              document.getElementById("procesos").innerHTML ='<img src="images/proceso_9_03.png" class="animated fadeIn"/>';
              d('.stage_8');
              a('.stage_9');
                if(valor_asesor==0){
                  console.log('vacio');
                }else{
                  $('.asesorias_campo').hide();
                  $(".campo_2.campo_3").css("margin-top", "0");
                }
                if(ciudad==='Otra'){

                  $('.asesorias_campo').hide();
                  $(".campo_2.campo_3").css("margin-top", "0");
                  tipo='virtual';

                }
            }else{alert('Por favor verifica tu código');}
          });

        } else {
            errores();
        }
    }
    // if (stage == 9) {
    //     console.log(stage);
    //     video.currentTime = 169;
    //     d('.stage_9');
    // }
}

function reenviar(){
  var celular = $('#celular').val();
  $.post('sendsms.php',{celular:celular},function(data){
    // console.log(data);
    if(data=='885'){
      $('.campo_2').text('Has llegado al limite de intentos, comunícate con nosotros al #888 sin costo desde tu celular.');
    }

  });

}
function enviar_mobile(){

  var celular = $('#celular').val();
  if(celular.length==10){
    if(celular!=''){
      $('.enviar_mobile').attr("style", "display: none !important");
      $.post('sendsms.php',{celular:celular},function(data){

        console.log(data);
        // alert('Se ha enviado el código a su teléfono');
        // $('.enviar_mobile').css("background","green");
        // $('.enviar_mobile').text("Código enviado");
        $('.enviar_mobile').fadeOut('slow');

      });
    }
  }else{
    alert('Por favor coloque un número válido.')
  }
}
  function verificar_mobile(){

    var celular = $('#celular').val();
    var codigo = $('#verificar').val();
    // alert(celular+codigo);
    if(celular!=''&&codigo!=''){
      $.post('validatesms.php',{celular:celular,codigo:codigo},function(data){
        // alert('Se ha enviado el código a su teléfono');
      // alert(data);
        if(data=='validado_65484658654'){
          // alert("Código verificado");
          $('.verificar_mobile').css("background","green");
          $('.verificar_mobile').text("Código verificado");
          $('.verificar_mobile').fadeOut('slow');
        }else{
          $('.verificar_mobile').css("background","red");
          $('.verificar_mobile').text("Verifica el código.");
        }
      });
    }else{

      alert('Verifica el código.');
    }

}




// VALIDACIÓN
