let heading1 = document.getElementById("h1");
let text = document.getElementById("text");

function winter() {
    heading1.innerHTML = "Зима";
    text.innerHTML = "Час магії: Зима огортає землю білою ковдрою, створює крижані візерунки на вікнах і приносить атмосферу святкового дива.";
    document.getElementById("myImage").src = "https://dytyna.media/wp-content/uploads/2018/12/Bezymyannyj-30.png";
    heading1.style.color = "blue";
    text.style.color = "white";
    document.body.style.backgroundColor = "red";
}

function spring() {
    heading1.innerHTML = "Весна";
    text.innerHTML = "Час оновлення: Весна — це коли світ прокидається від зимового сну, розквітає першою зеленню і дарує відчуття нового початку.";
    document.getElementById("myImage").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz5oAyO9ENM3QwvAsso3WI2X6IrXuoAXkZVZS-ZhuWVEV8rHH0TqyssVU&s=10";
    heading1.style.color = "yellow";
    text.style.color = "green";
    document.body.style.backgroundColor = "pink";
}

function summer() {
    heading1.innerHTML = "Літо";
    text.innerHTML = "Час свободи: Літо пахне сонцем, стиглими ягодами та безтурботними вечорами, коли дні здаються нескінченними.";
    document.getElementById("myImage").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRitGMp2qlyQnwRDYxVDk4Pq_5Dp-FxRpttT-6JGx9enmM7ASr1t0GWSsJN&s=10";
    heading1.style.color = "red";
    text.style.color = "blue";
    document.body.style.backgroundColor = "yellow";
}

function autumn() {
    heading1.innerHTML = "Осінь";
    text.innerHTML = "Час затишку: Осінь розфарбовує дерева в золоті відтінки, шуршить листям під ногами та запрошує до теплого чаю під звуки дощу.";
    document.getElementById("myImage").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxCA50HmPfe95mN3zU2EfQZFxd3ENBA_3qhU2bw-BUCQ&s=10";
    heading1.style.color = "orange";
    text.style.color = "yellow";
    document.body.style.backgroundColor = "brown";
}

function seasons_of_the_year() {
    heading1.innerHTML = "Пори року";
    text.innerHTML = "Колообіг життя: Чотири пори року — це чотири акти однієї захопливої вистави, де кожен сезон приносить свою унікальну красу та настрій, доповнюючи один одного.";
    document.getElementById("myImage").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-ru_zhtNFlfuGF4cK3TXhMcNCvUjqjO0NdMl6dYwZFhcX8aYGamNBY8dv&s=10";
    heading1.style.color = "yellow";
    text.style.color = "blue";
    document.body.style.backgroundColor = "lightgreen";
}