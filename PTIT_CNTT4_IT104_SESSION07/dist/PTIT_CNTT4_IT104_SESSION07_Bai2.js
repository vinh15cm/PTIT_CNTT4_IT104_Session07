"use strict";
class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown(amount) {
        this.speed -= amount;
        if (this.speed < 0)
            this.speed = 0;
        console.log(`Da giam toc do con ${amount}km/h `);
    }
    speedUp(amount) {
        this.speed += amount;
        console.log(`Da tang toc do len ${amount}km/h`);
    }
    showSpeed() {
        console.log(`toc do hien tai la ${this.speed}km/h`);
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo() {
        console.log(`Ten xe:${this.name}`);
        console.log(`Toc do :${this.speed}km/h`);
        console.log(`Ma xe: ${this.id}`);
        console.log(`So banh rang:${this.gear}`);
    }
}
const myBike = new Bicycle("Xe dap the thao", 10, "B123", 18);
myBike.speedUp(10);
myBike.showSpeed();
myBike.slowDown(8);
myBike.showSpeed();
myBike.showInfo();
