
//SECTION IV: IMPLEMENTATION
//Design Pattern 1 — Singleton Pattern
class Database {
    constructor() {
        if (Database.instance) {
            return Database.instance;
        }

        this.connection = "Connected to Database";
        Database.instance = this;
    }

    getConnection() {
        return this.connection;
    }
}

const db1 = new Database();
const db2 = new Database();

console.log(db1 === db2);
//Output
true



//Design Pattern 2 — Factory Pattern
class Student {
    constructor() {
        this.role = "Student";
    }
}

class Teacher {
    constructor() {
        this.role = "Teacher";
    }
}

class UserFactory {
    static createUser(type) {
        if (type === "student") {
            return new Student();
        } else if (type === "teacher") {
            return new Teacher();
        }
    }
}

const user1 = UserFactory.createUser("student");
console.log(user1.role);

//Output
Student

