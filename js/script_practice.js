console.log("BiteBox JavaScript is working!");

let restaurant_name = "BiteBox";

let name = prompt("Welcome to " + restaurant_name + "\nEnter Your Name");

alert("Hello " + name + "\nWelcome to " + restaurant_name);

let explore_menu = confirm("Would you like to explore our Menu?");

if (explore_menu) {
    alert("Let's explore Menu");
}
else {
    alert("Ok");
}

let choice = prompt("Choose BitBox Category : \n" +
    "1.Pizza" +
    "\n2.Biriyani");

switch(choice)
{
    case "1" :
        alert("You Selected Pizza");
        break;
    case "2" :
        alert("You Selected Biryani");
        break;
    default :
        alert("Invalid Choice");
}

for(let i=1; i<=3; i++){
    let food = prompt("Enter food item" + i);
    let quantity = prompt("Enter quantity for food" + food);
    console.log(food + "Quantity" + quantity);
} 