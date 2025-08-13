class Vehicle{
    protected name:string;
    protected speed:number;
    protected id:string
    constructor(name:string,speed:number,id:string){
        this.name=name;
        this.speed=speed;
        this.id=id;
    }
    public slowDown(amount:number):void{
     this.speed -= amount;
     if(this.speed<0) this.speed=0
     console.log(`Da giam toc do con ${amount}km/h `);
    }
    public speedUp(amount:number):void{
        this.speed += amount
        console.log(`Da tang toc do len ${amount}km/h`);
    }
    public showSpeed():void{
       console.log(`toc do hien tai la ${this.speed}km/h`);
    }
}
class Bicycle extends Vehicle{
    private gear:number;
    constructor(name:string,speed:number,id:string,gear:number){
        super(name,speed,id);
        this.gear=gear
    }
    public showInfo():void{
        console.log(`Ten xe:${this.name}`);
        console.log(`Toc do :${this.speed}km/h`);
        console.log(`Ma xe: ${this.id}`);
        console.log(`So banh rang:${this.gear}`);
    }
}
const myBike = new Bicycle("Xe dap the thao",10,"B123",18);
myBike.speedUp(10)
myBike.showSpeed()
myBike.slowDown(8)
myBike.showSpeed()
myBike.showInfo()