//Create a class called BankAccount that can hold a balance and let you deposit money, withdraw money, and check the current balance. Make sure it doesn't allow withdrawing more money than is available, or accepting invalid amounts like negative numbers


let accounts =[
    {accountNum: '3333333333', pin: '1111', amount: 0},
    {accountNum: '2222222222', pin: '2222', amount: 0}
]

class BankAccount{
    constructor(accunt, pin){
        this.accNum = accunt
        this.pin = pin
        this.amount = 0
    }
    deposit(acct, amnt){
        let user = accounts.find(user => user.accountNum === acct)
        if(!user) return;
        if(amnt < 0){
            return "Invalid amount"
        }
        this.amount += amnt
    }
      withdraw(acct, pin, amnt){
        let user = accounts.find(user => {
            if(user.accountNum === acct && user.pin === pin){
                return user
            }
        })
        if(!user) return;

        if(amnt < 0 || amnt> this.amount){
            return "Invalid amount"
        }
        this.amount -= amnt
    }
       deposit(acct, pin){
        let user = accounts.find(user => user.accountNum === acct && user.pin === pin)
        if(!user) return;
      
       console.log(this.amount)
    }
}