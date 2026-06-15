    <div class="contact-us">
        <section class="top">
            <div class="top-head">
                <h1>CONTACT US</h1>
            </div>
        </section>
        <section class="bottom">
            <div class="contact">
                <form action="#" method="Post" class="contact-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="name"><span>*</span>Name</label>
                            <input type="text" id="name" name="name" required>
                        </div>
                        <div class="form-group">
                            <label for="email"><span>*</span>Email</label>
                            <input type="email" id="email" name="email" required>
                        </div>
                    </div>

                    <label for="telephone">Telephone</label>
                    <input type="tel" id="telephone" name="telephone">

                    <label for="comment"><span>*</span>Comment</label>
                    <textarea id="comment" name="comment" required></textarea>

                    <p>* Required Fields</p>

                    <button type="submit" class="btn">Submit</button>
                </form>
            </div>
            <div class="company">
                <h2>Pathway Restaurant</h2>
                <hr>
                <ul>
                    <li><a href="<?php echo "/" . $baseUrl . "/"?>index.php?page=about">About Us</a></li>
                    <li><a href="#">Site map</a></li>
                    <li><a href="<?php echo "/" . $baseUrl . "/"?>index.php?page=terms">Terms & Condition</a></li>
                    <li><a href="<?php echo "/" . $baseUrl . "/"?>index.php?page=privacy">Privacy Policy</a></li>
                </ul>
            </div>
        </section>
    </div>