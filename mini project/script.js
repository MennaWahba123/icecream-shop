// const products = ["vanilla" , "chocolate", "mint", "cookie","pistachio", "coffee"];
//  const prices = [3.50, 4.00, 4.25, 4.50, 5.00, 4.00];
//  let order=prompt("Enter the product name you want to order:"+ products);
//  let loweerOrder=order.toLowerCase();
//  let quantity=Number(prompt("Enter the quantity you want to order:"+ order));
//  let price;
//     for (let i=0; i<products.length; i++){
//      if(order===products[i]){
//             price=prices[i];
//             break;
//         }
// }
//     let total=Number(price)*quantity;
//     let date=new Date().toLocaleString();
//     let ask=confirm("confirm order");
//     if(ask===true){
//         alert("Order confirmed! \nProduct: "+ order + "\nQuantity: " + quantity + "\nTotal Price:" + total+"$" + "\nDate: " + date);
//     } else {
//         alert("Order cancelled.");
//     }
    

  document.getElementById("order2").addEventListener("click", function () {

    const products = ["vanilla", "chocolate", "mint", "cookie", "pistachio", "coffee"];
    const prices = [3.50, 4.00, 4.25, 4.50, 5.00, 4.00];

    let order = prompt("Enter the product name you want to order: " + products);

    let lowerOrder = order.toLowerCase();

    let quantity = Number(prompt("Enter the quantity you want to order: " + order));

    let price;

    for (let i = 0; i < products.length; i++) {
        if (lowerOrder === products[i]) {
            price = prices[i];
            break;
        }
    }
    let total = price * quantity;

    let date = new Date().toLocaleString();

    let ask = confirm("Confirm order?");

    if (ask === true) {
        alert(
            "Order confirmed! \nProduct: " + order +
            "\nQuantity: " + quantity +
            "\nTotal Price: " + total + "$" +
            "\nDate: " + date
        );
    } else {
        alert("Order cancelled.");
    }

});