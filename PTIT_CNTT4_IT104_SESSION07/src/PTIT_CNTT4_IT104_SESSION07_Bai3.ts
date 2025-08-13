// Lớp Animal (abstract)
abstract class Animal {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    // Phương thức abstract - các lớp con bắt buộc phải cài đặt
    abstract makeNoise(): void;

    // Phương thức in tên
    printName(): void {
        console.log(`Tên động vật: ${this.name}`);
    }
}

// Lớp Cat kế thừa Animal
class Cat extends Animal {
    makeNoise(): void {
        console.log("meo meo");
    }
}

// Lớp Dog kế thừa Animal
class Dog extends Animal {
    makeNoise(): void {
        console.log("gâu gâu");
    }
}

// ------------------- Test -------------------
const cat1 = new Cat("Mèo Mun");
const dog1 = new Dog("Cún Vàng");

cat1.printName(); // In tên
cat1.makeNoise(); // Tiếng kêu

dog1.printName(); // In tên
dog1.makeNoise(); // Tiếng kêu
