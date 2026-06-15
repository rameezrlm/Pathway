<?php
    $page = 'home';
    $baseUrl = "pathway";

    if (isset($_GET['page'])) {
        $page = $_GET['page'];
    }

    $allowed_pages = ['home', 'about', 'contact', 'menu', 'deals', 'privacy', 'terms', 'cart'];

    if (!in_array($page, $allowed_pages)) {
        $page = 'home';
    }

    include 'includes/header.php';

    if($page == 'cart') {
        include 'cart/' . $page . '.php';
    } else {
        include 'pages/' . $page . '.php';
    }

    include 'includes/footer.php';
?>
