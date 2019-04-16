<?php

function test_input($data) {
  $data = trim($data);
  $data = stripslashes($data);
  $data = htmlspecialchars($data);
  return $data;
}
$celular = '+57'.test_input($_POST['celular']);
$code = rand(10000,999999);


if(is_numeric($_POST['celular'])){
  $sqlsearch = "SELECT * FROM verificar WHERE celular = $celular";
  $resultsearch = $conn->query($sqlsearch);
  //busqueda

  if ($resultsearch->num_rows > 0) {
    $row=mysqli_fetch_array($resultsearch,MYSQLI_ASSOC);

    // print_r($row);

    $intents = $row['intents']+1;
    if($row['intents']>2){
      echo '885';
    }else{
      $sqlupdate = "UPDATE verificar SET code=$code,intents=$intents WHERE celular='$celular'";
      $resultupdate = $conn->query($sqlupdate);
      // echo $resultupdate->connect_error.'error php';
      // echo "codigo generado nuevamente";

      // Use the client to do fun stuff like send text messages!
      $message = $client->messages->create(
          // the number you'd like to send the message to
          $celular,
          array(
              // A Twilio phone number you purchased at twilio.com/console
              'from' => $from,
              // the body of the text message you'd like to send
              'body' => 'Código sitio web Sura Empresarios:'.$code
          )
      );
    }

    // var_dump($message);

  }
 }else{
  echo "Por favor coloque un numero válido";
}


 ?>
