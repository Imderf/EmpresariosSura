<?php
error_reporting(E_ALL);

include 'config.php';
// Required if your environment does not handle autoloading
require __DIR__ . '/twilio-php-master/Twilio/autoload.php';

// Use the REST API Client to make requests to the Twilio REST API
use Twilio\Rest\Client;

function test_input($data) {
  $data = trim($data);
  $data = stripslashes($data);
  $data = htmlspecialchars($data);
  return $data;
}
$sid = 'TU_TWILIO_ACCOUNT_SID';
$token = 'TU_TWILIO_AUTH_TOKEN';
$client = new Client($sid, $token);
$from = '+19387777718';

$celular = '+57'.test_input($_POST['celular']);
$code = rand(10000,999999);


if(is_numeric($_POST['celular'])){

  $sqlsearch = "SELECT * FROM verificar WHERE celular = '$celular'";
  $resultsearch = $conn->query($sqlsearch);
  //busqueda
  // echo $celular.$code;

  if ($resultsearch->num_rows > 0) {
  // echo 'entro';
    $row=mysqli_fetch_array($resultsearch,MYSQLI_ASSOC);

    // print_r($row);

    $intents = $row['intents']+1;

    // echo $intents;

    if($row['intents']>5){
      echo '885';
    }else{
      $sqlupdate = "UPDATE verificar SET code=$code, intents=$intents WHERE celular='$celular'";
      // echo $sqlupdate;
      $resultupdate = $conn->query($sqlupdate);
      // echo $resultupdate->connect_error.'error php';
      // echo "codigo generado nezsauevamente";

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

  }else {

    // $sqlinsert = "INSERT INTO verificar (celular,code) VALUES('231321','321321321')";
    $sqlinsert = "INSERT INTO verificar (celular, code, intents) VALUES ('".$celular."', '".$code."',1)";


    $resultinsert = $conn->query($sqlinsert);

    // echo $conn->connect_error.'error php';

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
