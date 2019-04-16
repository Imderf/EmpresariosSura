// var rcf = document.getElementsByName('recaptcha_challenge_field')[0].value;
// var google = document.getElementsByName('recaptcha_response_field')[0].value;

// setInterval(firstsave, 1000);



function firstsave(){

  if(name!=''&&apellido!=''&&correo!=''){

    $.post('save.php',{},function(){

    });
  }
}
function validar_email2(email)
{
    var regex = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    return regex.test(email) ? true : false;
}


function save(){
  console.log("guardando");
  var name = $("input[name='nombre']").val();
  var apellido = $("input[name='apellido']").val();
  var correo = $("input[name='correo']").val();
  var empresa = $("input[name='empresa']").val();
  var nit_empresa = $("input[name='nit_empresa']").val();
  var asesor = $("input[name='asesor']").val();
  var numero_empleado = $("#numero_empleado").val();
  var ciudad = $("#ciudad").val();
  var celular = $("input[name='celular']").val();
  var acepto = $("input[name='acepto']").val();
  // var tipo = $("input[name='tipo_asesoria']").val();
    var btn_verificar_code2 = $('.verificar_mobile').text();

  var interes='';

  if ($('.interes1').is(":checked")) {
    interes = interes + $('.interes1').val()+';';
  }
  if ($('.interes2').is(":checked")) {
    interes = interes + $('.interes2').val()+';';
  }
  if ($('.interes3').is(":checked")) {
    interes = interes + $('.interes3').val()+';';
  }
  if ($('.interes4').is(":checked")) {
    interes = interes + $('.interes4').val()+';';
  }
  if ($('.interes5').is(":checked")) {
    interes = interes + $('.interes5').val()+';';
  }

  var tipo = $('input[name=tipo_asesoria]:checked').val();
  var google = grecaptcha.getResponse();

  console.log(interes);
  // var google = $(".g-recaptcha-response").val();
  var google = grecaptcha.getResponse();
  // console.log(google);

  // function final_form(){
  if($('.asesorias_campo').css('display') == 'none'){
    if(tipo==undefined){
      tipo=' ';
      process();
    }
  }else{
    if($('input[name=tipo_asesoria]').is(":checked")){
      process();
    }else{
      alert('Por favor marque algún tipo de asesoría.')
    }
  }
function process (){
  console.log("proces");
  var ancho = screen.width;
  if (ancho < 600){
    if (validar_email2(correo) && name != "" &&  apellido != "" && empresa != "" && nit_empresa != "" && $('.interes').is(':checked') && $("#numero_empleado").val() != ' ' && ciudad != '' && celular != '' && btn_verificar_code2 == "Código verificado" && $('#acepto').is(":checked") && google.length != 0 )  {

      $.post('save.php',{name:name,
                        apellido:apellido,
                        correo:correo,
                        empresa:empresa,
                        nit_empresa:nit_empresa,
                        asesor:asesorCodigo,
                        numero_empleado:numero_empleado,
                        ciudad:ciudad,
                        celular:celular,
                        tipo_asesoria:tipo,
                        intereses:interes,
                        acepto:acepto,
                        grecaptcharesponse:google
              },function(data){
                // $('.cierre').addClass('animated fadeIn');
                $('.cierre').css('display','block');
                // $('.tigre_sura').css('display','block');
                $('.cuerpo').css('display','none');
                // alert('Gracias sus datos se han guardado con éxito.');
                saleforce();
              });
    }else {
      alert("Por favor verifica que todos los campo esten correctos")
    }
  }else {
    console.log("entro else");
    preval();
    function preval(){
      console.log("entro preval");
      if ($('#acepto').is(":checked") ) {
        if (google.length == 0) {
          alert("Por favor validar el captcha");
          video.currentTime = 212;
        }
        else {
          console.log("entro en save");
          $.post('save.php',{name:name,
                            apellido:apellido,
                            correo:correo,
                            empresa:empresa,
                            nit_empresa:nit_empresa,
                            asesor:asesorCodigo,
                            numero_empleado:numero_empleado,
                            ciudad:ciudad,
                            celular:celular,
                            tipo_asesoria:tipo,
                            intereses:interes,
                            acepto:acepto,
                            grecaptcharesponse:google
                  },function(data){
                    saleforce();
                     console.log('path array');
                    // var pathArray = window.location.pathname.split('/');
                    // console.log(pathArray);
                    // window.location.hash = 'gracias.html';
                      window.location.pathname = 'gracias.html';
                      event.preventDefault();
                    $(".stage_9").removeClass("active");
                    $(".stage_9").addClass("disable");
                    $(".procesos").css("display", "none");
                    $(".redes-registrado2").css("display", "block");
                    $(".cierre_img").css("display", "block");





                  });
          video.currentTime = 169;
          $(".stage_9").hide();
        }
      }
      else {
        console.log("entro ultimo else");
        alert("Por favor marque los términos y condiciones");
      }
    }
  }
}


    function saleforce(){
      function id_ciudad(ciudad_search){
        var ciudad = [
          ['Armenia',   "a06d000000EOhDfAAL"],
          ['Barranquilla',  "a06d000000EOgadAAD"],
          ['Bogotá',  "a06d000000EOiSpAAL"],
          ['Bucaramanga', "a06d000000EOgUKAA1"],
          ['Cali', "a06d000000EOiOQAA1"],
          ['Cartagena de Indias',   "a06d000000EOgahAAD"],
          ['Ibagué', "a06d000000EOgYRAA1"],
          ['Leticia',   "a06d000000EOgYpAAL"],
          ['Manizales',   "a06d000000EOfGbAAL"],
          ["Medellín y área metropolitana", "a06d000000EOgbkAAD"],
          ['Montería',  "a06d000000EOhnkAAD"],
          ['Neiva',   "a06d000000EOhFuAAL"],
          ['Pereira',   "a06d000000EOhhFAAT"],
          ['Popayán',   "a06d000000EOherAAD"],
          ['Santa Marta',   "a06d000000EOgOZAA1"],
          ['Sincelejo',   "a06d000000EOhAaAAL"],
          ['Tunja',       "a06d000000EOfycAAD"],
          ['Valledupar' , "a06d000000EOfycAAD"],
          ['Villavicencio', "a06d000000EOhrMAAT"],
          ['Apartadó', "a06d000000EOiXKAA1"],
          ['Rionegro', "a06d000000EOiSFAA1"],
          ['Cúcuta', "a06d000000EOfz4AAD"],
          ['Cartago', "a06d000000EOfsZAAT"],
          ['El espinal', "a06d000000EOgYUAA1"],
          ['Buga', "a06d000000EOgYaAAL"],
          ['Pasto', "a06d000000EOfgbAAD"],
          ['Palmira', "a06d000000EOgGhAAL"],
          ['La Ceja', "a06d000000EOiJyAAL"],
          ['Piedecuesta', "a06d000000EOh5ZAAT"],
          ['Calarcá', "a06d000000EOgUoAAL"],
          ['Quimbaya',  "a06d000000EOhDgAAL"],
          ['La Tebaida',  "a06d000000EOi81AAD"],
          ['Montenegro',  "a06d000000EOhnjAAD"],
          ['Circasia',  "a06d000000EOfFtAAL"],
          ['Génova',  "a06d000000EOgYAAA1"],
          ['Pijao', "a06d000000EOff3AAD"],
          ['Buenavista',  "a06d000000EOfwhAAD"],
          ['Córdoba', "a06d000000EOgY9AAL"],
          ['Filandia',  "a06d000000EOhnuAAD"],
          ['Salento', "a06d000000EOhDhAAL"],
          ['Carmen de vivoral', "a06d000000EOhptAAD"],
          ['Duitama', "a06d000000EOi8sAAD"],
          ['Facatativá',  "a06d000000EOgZOAA1"],
          ['Fusagasugá',  "a06d000000EOgHhAAL"],
          ['Copacabana',  "a06d000000EOiD8AAL"],
          ['Girardota', " a06d000000EOhnQAAT"]
        ]
        for(i = 0; i < ciudad.length;i++){
          if(ciudad[i][0]==ciudad_search){
            // console.log(ciudad[i]);
            return ciudad[i][1];
            console.log(ciudad[i][1]);
          }
          // if(ciudad[i] == ciudad_search){
          //
          // }
        }
      }
      console.log(asesorCodigo);
      $.ajax({

      url: 'https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8',
      data: {
      //AQUÍ
      oid:'00Dd0000000c6Xg',
      first_name:name,
      last_name:apellido,
      email:correo,
      lead_source:'Landing empresariales',
      company:empresa,
      '00Nd0000004DBal':nit_empresa,
      // AQUÍ
      '00N0V000009KwFV':asesorcod,
      employees:numero_empleado,
      city:id_ciudad(ciudad),
      '00N0V000009BsOP':celular,
      // AQUÍ
      '00N0V000009KwFG':tipo,
      // AQUÍ
      '00N0V000009KwFk':interes,
      // AQUÍ
      recordType:'012d0000000g5C8',
      acepto:acepto,
      debug:1,
      debugEmail:'correo-destino@ejemplo.com'},
      type: 'POST',
      crossDomain: true,
      dataType: 'jsonp'
      // success: function() { alert("Success saleforce"); },
      // error: function() { alert('Failed! saleforce'); }
      // beforeSend: setHeader
      });
    }

  // }
  // alert(google);
  // console.log(google);


}
