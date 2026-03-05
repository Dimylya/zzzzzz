class Animal{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }

    eat(){
        console.log(`${this.name} - ест`);
    }

    sleep(){
        console.log(`${this.name} - спит`)
    }

    makeSound(){
        console.log(`${this.name} - гавкает`)
    }
}

class Mammal extends Animal{
    constructor(name, age){
        super(name, age);
    }

    makeSound(){
        console.log(`${this.name} - тихо гавкает`)
    }
}

class Dog extends Mammal{
    constructor(name, age, breed){
        super(name, age);
        this.breed = breed;
    }

    eat(){
        console.log(`${this.name} кушает и выглядит очень довольным`);
    }

    bark(){
        console.log('ГАВ-ГАВ')
    }

    makeSound(){
        console.log(`${this.name} - очень громко гавкает`)
    }
}

let dog = new Dog('Никита', 3,'мопс');
dog.eat();
dog.bark();

class Vehicle {
    constructor(brand, model, year){
        this.brand = brand;
        this.model = model;
        this.year = year;
    }

    displayInfo(){
        console.log(`Автомобиль бренда: ${this.brand}, модели: ${this.model}, ${this.year} года выпуска`)
    }
}

class Car extends Vehicle{
    constructor(brand, model, year, doors){
        super(brand, model, year);
        this.doors = doors;
    }

    displayInfo(){
        super.displayInfo()
        console.log(`У машины ${this.doors} - дверей`)
        
    }
}

let car = new Car('lada', 'niva', '1488', 4);
car.displayInfo();

class Person {
    constructor(name, age){
        this.name = name;
        this.age = age;
    }

    greet(){
        console.log(`Привет меня зовут ${this.name}, мне ${this.age} лет`)
    }
}

class Student extends Person{
    constructor(name, age, course){
        super(name, age);
        this.course = course;
    }

    greet(){
        super.greet();
        console.log(`Я являюсь студентом ${this.course} курса`)
    }
}

class Teacher extends Person{
    constructor(name, age, subject){
        super(name, age);
        this.subject = subject;
    }

    greet(){
        super.greet();
        console.log(`Я являюсь преподователем по предмету ${this.subject}`)
    }
}

let student = new Student('Nikita', 17, 2)
student.greet();

let teacher = new Teacher('Nikitos', 41, 'философии');
teacher.greet();

console.log(student instanceof Person);
console.log(teacher instanceof Person);

