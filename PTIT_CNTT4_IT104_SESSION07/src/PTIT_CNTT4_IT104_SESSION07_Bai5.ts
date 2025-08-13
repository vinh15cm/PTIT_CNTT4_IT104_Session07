abstract class Account{
    public id: number;
    public userName:string;
    public password:string;
    public isLogin:boolean;
    public role:string
    constructor(id:number,userName:string,password:string,role:string){
       this.id=id
       this.userName=userName
       this.password=password
       this.isLogin=false
       this.role=role
    }
    abstract login(password:string):void;
    logout():void{
        if(this.isLogin){
            console.log("Dang xuat thanh cong");
            this.isLogin=false
        }
    }
    // ham nay de kiem tra lop con co the kiem tra mat khau
    protected checkPassword(inputPassword:string):boolean{
        return this.password === inputPassword
    }
}
class UserAcc extends Account{
    public status:"active"|"banned"
    constructor(
        id:number,
        userName:string,
        password:string,
        role:string,
        
        status:"active"|"banned"
    ){
        super(id,userName,password,role);
        this.status=status
    }
    login(password: string): void {
        if(this.status=="banned"){
            console.log("tai khoan da bi khoa");
            return
            
        }
        if(this.checkPassword(password)){
            this.isLogin=true;
            console.log("Dang nhap thanh cong");
        }else{
            console.log("Sai mat khau");
        }
    }
}

const user1 = new UserAcc(1,"Vinh Quang","123456","user","active");
const user2 = new UserAcc(2,"john","abc123","user","banned")
user1.login("123456")// thanh cong
user1.logout()
user2.login("abc123")