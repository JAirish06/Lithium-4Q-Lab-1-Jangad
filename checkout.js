const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData(){
    let user = PARAMS.get("user");
    document.getElementById("greetings").innerText = `Hello, ${user}!`;
    
    let orange = parseFloat(PARAMS.get("orange"));
    let coffee = parseFloat(PARAMS.get("coffee"));

    let cost = (orange * 25 ) + (coffee *40);
    document.getElementById("cost").innerText=`Your total cost is ${cost}.`;

    let payment = PARAMS.get("money");
    document.getElementById("payment").innerText = `Your payment is ${payment}.`;
    
    let money = parseFloat(PARAMS.get("money"));
    let result = money - cost;
    let output;

    if (money >= cost) {
        output = `Your change is ${result}.`;
    } else if (money < cost){
        output = "You are short in money.";
    }

    document.getElementById("output").innerText = output;
}