// Lớp Account
class Account2 {
    public accountNumber: string;
    protected balance: number;
    protected history: string[];
    protected status: string;

    constructor(accountNumber: string, initialBalance: number = 0) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
        this.history = [];
        this.status = "active";
    }

    // Nạp tiền
    deposit(amount: number): void {
        if (amount <= 0) {
            console.log("Số tiền nạp phải lớn hơn 0.");
            return;
        }
        this.balance += amount;
        this.history.push(`Nạp: +${amount}, Số dư: ${this.balance}`);
    }

    // Rút tiền
    withdraw(amount: number): void {
        if (amount <= 0) {
            console.log("Số tiền rút phải lớn hơn 0.");
            return;
        }
        if (amount > this.balance) {
            console.log("Không đủ số dư để rút.");
            return;
        }
        this.balance -= amount;
        this.history.push(`Rút: -${amount}, Số dư: ${this.balance}`);
    }

    // Xem lịch sử giao dịch
    showHistory(): void {
        console.log(`📜 Lịch sử giao dịch của tài khoản ${this.accountNumber}:`);
        this.history.forEach(h => console.log(h));
    }
}

// Lớp SavingAccount kế thừa từ Account
class SavingAccount extends Account2 {
    private interestRate: number;

    constructor(accountNumber: string, initialBalance: number, interestRate: number) {
        super(accountNumber, initialBalance);
        this.interestRate = interestRate;
    }

    // Ghi đè phương thức rút tiền
    withdraw(amount: number): void {
        if (amount <= 0) {
            console.log("Số tiền rút phải lớn hơn 0.");
            return;
        }
        if (amount > this.balance) {
            console.log("Không đủ số dư để rút.");
            return;
        }
        // Cho phép rút tối đa đến khi tiền = 0
        if (this.balance - amount < 0) {
            amount = this.balance;
        }
        this.balance -= amount;
        this.history.push(`Rút (SavingAccount): -${amount}, Số dư: ${this.balance}`);
    }
}

// ----------------- Test -----------------
const acc1 = new SavingAccount("123456", 5000, 0.05);

acc1.deposit(2000);   // Nạp
acc1.withdraw(1000);  // Rút
acc1.withdraw(7000);  // Rút tối đa đến khi về 0
acc1.showHistory();
