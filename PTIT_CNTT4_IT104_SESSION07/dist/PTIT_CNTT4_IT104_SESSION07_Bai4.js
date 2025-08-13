"use strict";
// lop person(truu tuong
class Person {
    constructor(name) {
        this.name = name;
    }
    // phuong thuc in thong tin (duoc ghi de o lop con)
    displayInfo() {
        console.log(`Ten:${this.name}`);
    }
}
// lop student ke thua tu person
class Student extends Person {
    constructor(id, name) {
        super(name);
        this.id = id;
    }
    // ghi de phuong thuc displayInfo
    displayInfo() {
        console.log(`Ma sinh vien:${this.id},ten:${this.name}`);
    }
}
// lop teacher ke thua person
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    // ghe de phuong thuc displayInfo
    displayInfo() {
        console.log(`Ten giao vien:${this.name},Mon hoc:${this.subject}`);
    }
}
// sinh vien
const student = new Student(101, "Nguyen Van A");
// giao vien
const teacher = new Teacher("Tran thi B", "Toan");
// hien thi thong tin
student.displayInfo();
teacher.displayInfo();
