"use strict";
// Lớp Account cơ bản
class Account1 {
    constructor(id, userName, password, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.role = role;
        this.isLogin = false; // Ban đầu chưa đăng nhập
    }
    // Phương thức đăng nhập
    login(password) {
        if (password === this.password) {
            this.isLogin = true;
            console.log(` ${this.userName} đã đăng nhập thành công.`);
        }
        else {
            console.log(`Sai mật khẩu cho tài khoản ${this.userName}.`);
        }
    }
    // Phương thức đăng xuất
    logout() {
        this.isLogin = false;
        console.log(` ${this.userName} đã đăng xuất.`);
    }
}
// Lớp userAcc kế thừa từ Account
class userAcc extends Account1 {
    constructor(id, userName, password, role, status) {
        super(id, userName, password, role);
        this.status = status;
    }
    // Ghi đè phương thức login để kiểm tra trạng thái
    login(password) {
        if (this.status === "banned") {
            console.log(` ${this.userName} đã bị cấm, không thể đăng nhập.`);
            return;
        }
        super.login(password); // Gọi lại login() của lớp cha
    }
}
// Lớp adminAcc kế thừa từ Account
class adminAcc extends Account1 {
    constructor(id, userName, password) {
        super(id, userName, password, "admin");
    }
    // Phương thức cấm người dùng
    banUser(user) {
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
