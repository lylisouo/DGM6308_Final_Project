// MenuItem.js
export class MenuItem {
    constructor({ id, name, price, emoji}) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.emoji = emoji;
}

    // Let the format of price be "$9.99"
    // .toFixed(2) keep last two digits
formattedPrice() {
    return "$" + this.price.toFixed(2);
    }
}