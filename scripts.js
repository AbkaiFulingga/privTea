
$(document).ready(function(){
  $(window).scroll(function(){
    if(this.scrollY > 20)
      $(".navbar").addClass("sticky");
    else
      $(".navbar").removeClass("sticky");
  });

  // Login/sign up form
  const loginForm = document.getElementById("loginForm");
  const signupLink = document.getElementById("signupLink");
  const signupForm = document.getElementById("signupForm");

  signupLink.addEventListener("click", function (event) {
    event.preventDefault();
    const isLoginFormVisible = !signupForm.classList.contains("hidden");

    if (isLoginFormVisible) {
      // Redirect to signup page if on login page
      window.location.href = "Signup.html";
    } else {
      // Switch to signup form if on signup page
      loginForm.classList.add("hidden");
      signupForm.classList.remove("hidden");
    }
  });

  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const newUsername = document.getElementById("newUsername").value;
    const newPassword = document.getElementById("newPassword").value;
    // Add your sign-up logic here (usually an API call to the server).
    alert(`Signed up with username: ${newUsername}`);
  });

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    // Add your login logic here (usually an API call to the server).
    alert(`Logged in with username: ${username}`);
  });
});
$(document).ready(function () {
$(".add-to-cart").on("click", function () {
  // Get product details
  const productItem = $(this).closest(".product-item");
  const productName = productItem.find("h3").text();
  const productPrice = parseFloat(productItem.find("p").text().replace("Price: $", ""));

  // You can now add the product to the cart (you can use local storage for simplicity)
  addToCart({ name: productName, price: productPrice });

  // Provide some visual feedback if needed (e.g., show a confirmation message)
  alert(`${productName} added to cart!`);
});

// Function to add product to the cart (you may replace this with a backend call)
function addToCart(product) {
  // For simplicity, we use local storage to store cart items
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
}
});



