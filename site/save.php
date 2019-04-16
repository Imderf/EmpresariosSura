<?php
// if ($_SERVER["REQUEST_METHOD"] == "POST"){

  $servername = "localhost";
  $username = "TU_USUARIO_BD";
  $password = "TU_CLAVE_BD";
  $dbname = "TU_BASE_DE_DATOS";

  // echo $_POST["intereses"];

  // Create connection
  $conn = new mysqli($servername, $username, $password,$dbname);
  // Check connection
  if ($conn->connect_error) {
      die("Connection failed: " . $conn->connect_error);
  }
  // echo $_POST['grecaptcharesponse'];
  function test_input($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
  }

  $secret = 'TU_SECRETO_RECAPTCHA';
  $verifyResponse = file_get_contents('https://www.google.com/recaptcha/api/siteverify?secret='.$secret.'&response='.$_POST['grecaptcharesponse']);
  $responseData = json_decode($verifyResponse);

  if($responseData->success){
  // echo "paso";
  $name = test_input($_POST["name"]).test_input($_POST["apellido"]);
  // $apellido = test_input($_POST["apellido"]);
  $intereses = test_input($_POST["intereses"]);
  $correo = test_input($_POST["correo"]);
  $empresa = test_input($_POST["empresa"]);
  $nit_empresa = test_input($_POST["nit_empresa"]);
  $asesor = test_input($_POST["asesor"]);
  $numero_empleado = test_input($_POST["numero_empleado"]);
  $ciudad = test_input($_POST["ciudad"]);
  $celular = test_input($_POST["celular"]);
  $tipo = test_input($_POST["tipo_asesoria"]);
  $acepto = test_input($_POST["acepto"]);

  // echo $intereses;

  $sql = "INSERT INTO users (name,email,empresa,nit,asesor,intereses,numeros_empleados,ciudad,celular,tipo,acepto_tc) VALUES("
			."'".$name."',"
			."'".$correo."',"
			."'".$empresa."',"
			."'".$nit_empresa."',"
			."'".$asesor."',"
      ."'".$intereses."',"
			."'".$numero_empleado."',"
			."'".$ciudad."',"
      ."'".$celular."',"
      ."'".$tipo."',"
			."'".$acepto."')";

    // $result = $conn->query($sql);

    if ($conn->query($sql) === TRUE) {
    echo "New record created successfully";
    } else {
        echo "Error: " . $sql . "<br>" . $conn->error;
    }

    $conn->close();



    }else{
      echo "Por favor verifique el Captcha";
    }







//
// }else {
//   echo "method not allowed"
// }


 ?>
