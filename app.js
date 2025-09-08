<  <script>
    let cart = [];
    let total = 0;

    function addSelectedProduct() {
      const select = document.getElementById("productSelect"); // finds the drop down menu where products are listed.
      const [name, price] = select.value.split("-"); // takes the selected value so Banana goes to 'name' and 10 goes into 'price' 
      addToCart(name, parseInt(price));// converts the price from text into number form.
    }

    function addToCart(name, price) { // A function that add the selected product into the cart.
      cart.push({ name, price }); // Puts a product with its name and price in the cart.
      total += price;// Increases the total price by the cost of product. 
      renderCart(); // Updates the cart display on the webpage 
    }

    function removeFromCart(index) { // A function that removes a product from the cart.
      total -= cart[index].price; // Subtracts the removed products price from the total.
      cart.splice(index, 1); // Removes the product from the cart.
      renderCart(); // Updates the product removal in the cart.
    }

    function renderCart() {
      const cartDiv = document.getElementById("cart"); // A function that refreshes and shows the updated cart on the page.
      cartDiv.innerHTML = ""; // Clears the cart display before adding the updated list.

      cart.forEach((item, index) => { // Goes through each product in the cart list one by one.
        const div = document.createElement("div"); // Creates a new box for each cart item.
        div.classList.add("cart-item"); // Creates a CSS class to style each item 
        div.innerHTML = `
          <h4>${item.name}</h4> // Fills the box with the product name.
          <p>Price: R${item.price}</p> // Fills the box with the product price.
          <button onclick="removeFromCart(${index})">Remove</button> // Creates a removal button using its index.
        `;
        cartDiv.appendChild(div); // Adds new box to the cart selection on the page.
      });

      document.getElementById("total").textContent = `Total: R${total}`; // Updates the total price display at the bottom of the cart.
    }
  </script>