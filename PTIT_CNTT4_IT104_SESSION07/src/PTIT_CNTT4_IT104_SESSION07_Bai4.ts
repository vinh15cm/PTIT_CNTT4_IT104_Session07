// lop person(truu tuong
abstract class Person{
    public name:string
    constructor(name:string){
        this.name=name
    }
    // phuong thuc in thong tin (duoc ghi de o lop con)
    public displayInfo():void{
        console.log(`Ten:${this.name}`);
    }
}
// lop student ke thua tu person
class Student extends Person{
    public id:number;
    constructor(id:number,name:string){
        super(name);
        this.id=id;
    }
    // ghi de phuong thuc displayInfo
    public displayInfo(): void {
        console.log(`Ma sinh vien:${this.id},ten:${this.name}`);
        
    }
}
// lop teacher ke thua person
class Teacher extends Person{
    public subject:string;
    constructor(name:string,subject:string){
        super(name)
        this.subject=subject
    }
    // ghe de phuong thuc displayInfo
    public displayInfo(): void {
        console.log(`Ten giao vien:${this.name},Mon hoc:${this.subject}`);
        
    }
}
// sinh vien
const student = new Student(101,"Nguyen Van A")
// giao vien
const teacher = new Teacher("Tran thi B","Toan")
// hien thi thong tin
student.displayInfo()
teacher.displayInfo()