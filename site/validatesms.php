<?php
error_reporting(E_ALL);

include 'config.php';

function test_input($data) {
  $data = trim($data);
  $data = stripslashes($data);
  $data = htmlspecialchars($data);
  return $data;
}

$celular = '+57'.test_input($_POST['celular']);
$code = $_POST['codigo'];

// echo $code.' '.$celular;
if(is_numeric($_POST['celular'])){
  $sqlvalidate = "SELECT * FROM verificar WHERE celular = '$celular' AND code = $code";
  $resultvalidate = $conn->query($sqlvalidate);
  //busqueda

  if ($resultvalidate->num_rows > 0) {

    $sqlupdate = "UPDATE verificar SET validado=1 WHERE celular='$celular' AND code = $code";
    $resultupdate = $conn->query($sqlupdate);
    echo "validado_65484658654";
    // echo $resultupdate->connect_error.'error php';
    // echo "codigo generado nuevamente";
  } else {
    echo 'Por favor verifique su código';
  }
}else{
  echo "Por favor coloque un numero válido";
}



  // $result = $conn->query($sql);

  // if ($conn->query($sql) === TRUE) {
  //
  //   // Your Account SID and Auth Token from twilio.com/console
  //
  //
  //   // Use the client to do fun stuff like send text messages!
  //   $message = $client->messages->create(
  //       // the number you'd like to send the message to
  //       $celular,
  //       array(
  //           // A Twilio phone number you purchased at twilio.com/console
  //           'from' => $from,
  //           // the body of the text message you'd like to send
  //           'body' => 'Código sitio web Sura Empresarios:'.$code
  //       )
  //   );
  //
  // } else {
  //     echo "Error: " . $sql . "<br>" . $conn->error;
  // }

  $conn->close();


// var_dump($message);
// if($message->id){
//   echo "enviado";
// };

?>
