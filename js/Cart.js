export class Cart {
    constructor() {
        // Array: each element is {item:MenuItem, qty: number}
        this.entries = [];
        this.orderHistory = [];
        this.nextOrderNumber = 1;
    }

    // Add items 
    addItem(menuItem) {
        var found = null;
        for (var i = 0; i < this.entries. length; i++) {
            if (this.entries[i].item.id === menuItem.id) {
                found = this.entries[i];
                break;
            }
        }

        // Item already in cart, just increase the quantity
        if (found) {
            found.qty = found.qty + 1;
        } else {
            this.entries.push({ item: menuItem, qty: 1});
        }
    }

    removeItem(itemId) {
        var idx = -1;
        for (var i = 0; i < this.entries.length; i++) {
            if (this.entries[i].item.id === itemId) {
                idx = i;
                break;
            }
        }
        
        // If not found do nothing
        if (idx === -1) return;
        
        // Decrease the item qty
        this.entries[idx].qty = this.entries[idx].qty - 1;

        if (this.entries[idx].qty <=0) {
            this.entries.splice(idx,1 );
        }
    }

    subtotal() {
        var sum = 0;
        for (var i = 0; i < this.entries.length; i++) {
            sum = sum + this.entries[i].item.price * this.entries[i].qty;
        }
        return sum;
    }

    tax() {
        return this.subtotal() * 0.08;
    }

    total() {
        return this.subtotal() + this.tax();
    }

    isEmpty() {
        return this.entries.length === 0;
    }

    placeOrder() {
        if (this.isEmpty()) {
            throw new Error("Cart is empty. Please add at least one item.");
        }

        // Order receipt
        var orderEntries = [];
        for (var i = 0; i < this.entries.length; i++) {
            var e = this.entries[i];
            orderEntries.push( {
                name: e.item.name,
                qty: e.qty,
                price: e.item.price,
            });
        }

        var order = {
            orderNumber: this.nextOrderNumber,
            entries: orderEntries,
            total: this.total(),
            placedAt: new Date().toLocaleTimeString(),
        };

        // Order number and Order History
        this.nextOrderNumber = this.nextOrderNumber + 1;
        this.orderHistory.push(order);

        // Clear cart after order placed
        this.entries = [];
        
        return order;
    }
}


