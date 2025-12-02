class Person {
    constructor(name, surname) {
        this.name = name;
        this.surname = surname;
    }

    print() {
        console.log("Name:", this.name);
        console.log("Surname:", this.surname);
    }
}

class User extends Person {
    constructor(name, surname, password) {
        super(name, surname);
        this._password = password; // "приватное"
    }

    print() {
        const input = prompt("Введите пароль:");

        if (input === this._password) {
            console.log("Name:", this.name);
            console.log("Surname:", this.surname);
        } else {
            console.log("Неверный пароль!");
        }
    }
}

const user = new User("Alex", "Ivanov", "1234");
user.print();

































