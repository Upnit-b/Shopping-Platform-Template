//Cart dummy
export let cart;

loadFromStorage();


//Function for loading cart from storage
export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem('cart')) ||

    [{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryOptionId: '1'
    },{
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity: 1,
      deliveryOptionId: '1'
    }];

}


//Function to save cart to storage
function saveToStorage() {
  localStorage.setItem('cart',JSON.stringify(cart));
}


//Function to add products to cart
export function addToCart(productId,addedMessageTimeouts) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if(productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  //DOM for selecting the quantity and making sure to increase the matching item and adding new product
  const quantitySelector = Number(document.querySelector(`.js-quantity-selector-${productId}`).value);

  if(matchingItem) {
    matchingItem.quantity += quantitySelector;
  }
  else {
    cart.push({
      productId: productId,
      quantity: quantitySelector,
      deliveryOptionId: '1'
    });
  }

  saveToStorage();

  //Adding Timeout for 'Added' Message
  const addedMessage = document.querySelector(`.js-added-to-cart-${productId}`);

  addedMessage.classList.add('added-to-cart-visible');

  const previousTimeoutId = addedMessageTimeouts[productId];

  if(previousTimeoutId) {
    clearTimeout(previousTimeoutId);
  }

  const timeoutId = setTimeout(() => {
    addedMessage.classList.remove('added-to-cart-visible');
  },2000);

  addedMessageTimeouts[productId] = timeoutId;
}



//Function for removing quantity from checkout page using 'delete' button
export function removeFromCart(productId,cartItemQuantity) {
  let newCart = [];

  cart.forEach((cartItem) => {
    if(productId !== cartItem.productId) {
      newCart.push(cartItem);
    }

    if(productId === cartItem.productId && cartItemQuantity > 1) {
      cartItem.quantity--;

      newCart.push(cartItem);
    }

    if(cartItem.quantity === 0) {
      const container = document.querySelector(`.js-cart-item-container-${productId}`);
      container.innerHTML = '';
    }
  });

  cart = newCart;
  saveToStorage();
}

//Function to update Deivery Option
export function updateDeliveryOption(productId,deliveryOptionId) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if(productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  matchingItem.deliveryOptionId = deliveryOptionId;

  saveToStorage();
}

//Function to update quantity in the cart from 'Update' and 'Save' button
export function updateQuantity(productId,newQuantity) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if(productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });
  matchingItem.quantity = newQuantity;

  saveToStorage();

}