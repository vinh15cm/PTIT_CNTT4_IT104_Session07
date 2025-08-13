"use strict";
class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    getphone() {
        return this.phone;
    }
    printInfo() {
        console.log(`name:${this.name},cpmpany:${this.company},phone:${this.phone}`);
    }
}
class Manager extends Employee {
    constructor(name, company, phone, teamSize) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printInfo() {
        // in quan li thong tin
        super.printInfo(); // goi lai nhan vien lop cha
        console.log(`So luong cac thanh vien:${this.teamSize}`);
    }
}
// tao doi tuong va kiem tra
const emp = new Employee("Nguyen Van A", "con ti con", "899089809");
emp.printInfo();
console.log("------------");
const manager = new Manager("Tran Van B", "cong ti me", "9572472332", 5);
manager.printInfo();
