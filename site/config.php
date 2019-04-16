<?php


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




 ?>
