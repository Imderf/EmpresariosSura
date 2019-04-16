<?php

enviarnotificacion();

function enviarnotificacion($celular,$email,$link){

    $url_final="https://" . $_SERVER['SERVER_NAME'] . $_SERVER['REQUEST_URI'];

    $dominio='https://www.appsmccann.com/cloret/chat/';

    // require __DIR__ . '/twilio-php-master/Twilio/autoload.php';

    echo __DIR__ . '/twilio-php-master/Twilio/autoload.php';

	// echo $uri_segments[1];
    // $url_final="https://" . $_SERVER['SERVER_NAME'];

    // // require 'twilio-php-master/Twilio/autoload.php';
    $url_archivo = $dominio.'twilio-php-master/Twilio/autoload.php';

    // echo $url_archivo;

    echo $url_archivo;

    require('https://www.appsmccann.com/cloret/chat/twilio-php-master/Twilio/autoload.php');

    // // // var_dump($import);

    use Twilio\Rest\Client;

    $sid = "TU_TWILIO_ACCOUNT_SID"; // Your Account SID from www.twilio.com/console
    $token = "TU_TWILIO_AUTH_TOKEN"; // Your Auth Token from www.twilio.com/console

    // $client = new Twilio\Rest\Client($sid, $token);

    // $message = $client->messages->create(
    //   '+12034036194', // Text this number
    //   array(
    //     'from' => '+573053842130', // From a valid Twilio number
    //     'body' => 'Hello from Twilio!'
    //   )
    // );

    // print $message->sid;

    // $sid = 'TU_TWILIO_ACCOUNT_SID';
    //     $token = 'TU_TWILIO_AUTH_TOKEN';
    //     $client = new Client($sid, $token);
    //     $from = '+12034036194';
    
    

    // $celular = '+57'.$celular;
    // $code = rand(10000,999999);

    // $message = $client->messages->create(
    //       // the number you'd like to send the message to
    //       $celular,
    //       array(
    //           // A Twilio phone number you purchased at twilio.com/console
    //           'from' => $from,
    //           // the body of the text message you'd like to send
    //           'body' => "Tu match esta en linea!  vamos -> ".$url_final."?login=1&p=".$link."&a=".rand(1000000000,100000000000);
    //       )
    //   );

}


?>