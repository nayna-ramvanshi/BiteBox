console.log("BiteBox JavaScript is working!");

let restaurant_name = "BiteBox";

let name = prompt("Welcome to " + restaurant_name + "\nEnter Your Name");

alert("Hello " + name + "\n Welcome to " + restaurant_name);

let explore_menu = confirm("Would you like to explore our Menu?");

if (explore_menu) {
    alert("Let's explore Menu");
}
else {
    alert("Ok");
}

let choice = prompt("Choose BitBox Category : \n" +
    "1.Pizza /n" +
    "2.Biriyani")

console.log()