"use strict";
class Account3 {
    constructor(accountNumber, balance) {
        this.accountNumber = accountNumber;
        this.balance = balance;
    }
    deposit(amount) {
        this.balance += amount;
    }
    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
        }
        else {
            console.log("Khong du so du de rut tien");
        }
    }
}
class CheckingAccount extends Account3 {
    constructor(accountNumber, balance, overdraftLimit) {
        super(accountNumber, balance);
        this.overdraftLimit = overdraftLimit;
        this.history = [];
    }
    deposit(amount) {
        super.deposit(amount);
        this.history.push(`Nap ${amount} VND`);
        console.log(`Da nap ${amount} VND`);
    }
    withdraw(amount) {
        if (amount <= this.balance + this.overdraftLimit) {
            this.balance -= amount;
            this.history.push(`Rut ${amount} VND`);
            console.log(`Da rut ${amount} VND`);
        }
        else {
            console.log("Vuot qua han muc thau chi");
        }
    }
    printHistory() {
        console.log("Lich su giao dich:");
        this.history.forEach((item, index) => {
            console.log(`${index + 1}. ${item}`);
        });
    }
}
// --- Su dung ---
const myChecking = new CheckingAccount("123456", 5000, 2000);
myChecking.deposit(2000); // Nap tien
myChecking.withdraw(6000); // Rut trong han muc
myChecking.withdraw(2000); // Vuot han muc
myChecking.printHistory();
