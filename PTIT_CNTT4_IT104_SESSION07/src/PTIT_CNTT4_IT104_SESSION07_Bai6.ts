// Lớp Account cơ bản
class Account1 {
    id: number;
    userName: string;
    password: string;
    isLogin: boolean;
    role: string;

    constructor(id: number, userName: string, password: string, role: string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.role = role;
        this.isLogin = false; // Ban đầu chưa đăng nhập
    }

    // Phương thức đăng nhập
    login(password: string): void {
        if (password === this.password) {
            this.isLogin = true;
            console.log(` ${this.userName} đã đăng nhập thành công.`);
        } else {
            console.log(`Sai mật khẩu cho tài khoản ${this.userName}.`);
        }
    }

    // Phương thức đăng xuất
    logout(): void {
        this.isLogin = false;
        console.log(` ${this.userName} đã đăng xuất.`);
    }
}

// Lớp userAcc kế thừa từ Account
class userAcc extends Account1 {
    status: "active" | "banned";

    constructor(id: number, userName: string, password: string, role: string, status: "active" | "banned") {
        super(id, userName, password, role);
        this.status = status;
    }

    // Ghi đè phương thức login để kiểm tra trạng thái
    override login(password: string): void {
        if (this.status === "banned") {
            console.log(` ${this.userName} đã bị cấm, không thể đăng nhập.`);
            return;
        }
        super.login(password); // Gọi lại login() của lớp cha
    }
}

// Lớp adminAcc kế thừa từ Account
class adminAcc extends Account1 {
    constructor(id: number, userName: string, password: string) {
        super(id, userName, password, "admin");
    }

    // Phương thức cấm người dùng
    banUser(user: userAcc): void {
        user.status = "banned";
        console.log(`Admin ${this.userName} đã cấm tài khoản ${user.userName}.`);
    }
}

// ------------------- Test chức năng -------------------

// Tạo một user
const user3 = new userAcc(1, "Nam", "123456", "user", "active");

// Tạo một admin
const admin1 = new adminAcc(99, "AdminBoss", "adminpass");

// User thử đăng nhập
user1.login("123456");

// Admin cấm user
admin1.banUser(user3);

// User thử đăng nhập lại sau khi bị cấm
user1.login("123456");
