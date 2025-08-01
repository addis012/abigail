<?php
  $name = $_POST['name'];
  $email = $_POST['email'];
  $phone = $_POST['phone'];
  $service = $_POST['service'];
  $location = $_POST['location'];

  $to = 'dagimwondim25@gmail.com';
  $subject = 'New Message from Cleaning Service Form';
  $message = "Name: $name\nEmail: $email\nPhone: $phone\nService: $service\nLocation: $location";

  mail($to, $subject, $message);
?>