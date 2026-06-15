<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta property="og:title" content="PathWay Restaurant" />
    <meta property="og:description" content="Short description of your website" />
    <meta property="og:image" content="item2.png" />
    <title><?php echo isset($page) ? $page : 'Restaurant'; ?></title>
    <link rel="shortcut icon" href="<?php echo "/" . $baseUrl . "/"?>uploads/images/titlelogo.png" type="image/x-icon">
    <link rel="stylesheet" href="<?php echo "/" . $baseUrl . "/"?>css/style.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="<?php echo "/" . $baseUrl . "/"?>css/header.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="<?php echo "/" . $baseUrl . "/"?>css/footer.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="<?php echo "/" . $baseUrl . "/"?>css/slider.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="<?php echo "/" . $baseUrl . "/"?>css/items.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="<?php echo "/" . $baseUrl . "/"?>css/privacy-terms.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="<?php echo "/" . $baseUrl . "/"?>css/about.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="<?php echo "/" . $baseUrl . "/"?>css/contact.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="<?php echo "/" . $baseUrl . "/"?>css/deals.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="<?php echo "/" . $baseUrl . "/"?>css/cart.css?v=<?php echo time(); ?>">
</head>
<body>
    <header <?php if($page !== 'home') { echo 'class="header"'; }?>>
        <nav>
            <div class="logo">
                <a href="<?php echo "/" . $baseUrl . "/"?>index.php">
                    <img src="<?php echo "/" . $baseUrl . "/"?>uploads/images/pathway-logo.png" alt="Pathway Restaurant Logo">
                </a>
            </div>
            <ul>
                <li><a href="<?php echo "/" . $baseUrl . "/"?>index.php?page=menu">Menu</a></li>
                <li><a href="<?php echo "/" . $baseUrl . "/"?>index.php?page=deals">Deals</a></li>
                <li><a href="<?php echo "/" . $baseUrl . "/"?>index.php?page=about">About Us</a></li>
                <li><a href="<?php echo "/" . $baseUrl . "/"?>index.php?page=contact">Contact Us</a></li>
            </ul>
            <div class="cart-btn">
                <a href="<?php echo "/" . $baseUrl . "/"?>index.php?page=cart">
                    <img src="<?php echo "/" . $baseUrl . "/"?>uploads/images/cart.png" alt="Cart">
                </a>
            </div>
            <div class="menu-toggle" onclick="toggleMenu()">☰</div>
        </nav>
    </header>
