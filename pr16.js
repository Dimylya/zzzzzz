class Figure {
    getArea(){

    }
}

class Circle extends Figure{
    constructor(radiys){
        super();
        this.radiys = radiys;
    }

    getArea(){
        console.log(`Площадь круга: ${(this.radiys**2)*3.14}`)
    }
}

let circle = new Circle(5);
circle.getArea();

class Transport {
    constructor(brand, year){
        this.brand = brand;
        this.year = year;
    }


}

class Car extends Transport{
    constructor(brand, year, doors){
        super(brand, year);
        this.doors = doors;
    }

    getInfo(){
        console.log(`Это машина бренда: ${this.brand}, ${this.year} года, с ${this.doors} дверьми`)
    }
}

class Bike extends Transport{
    constructor(brand, year, power){
        super(brand, year);
        this.power = power;
    }

    getInfo(){
        console.log(`Это мотоцикл бренда: ${this.brand}, ${this.year} года, обладает мощностью ${this.power}`)
    }
}

let car = new Car('lada', 1488, 4);
car.getInfo();

let bike = new Bike('Zточка', 1999, 228);
bike.getInfo()

class Employee{
    constructor(zp, hours){
        this.zp = zp;
        this.hours = hours;
    }

    calculateSalary(){
        
    }
}

class Manager extends Employee{
    constructor(zp, hours){
        super(zp, hours);
        
    }

    calculateSalary(fine){
        console.log(`Зарплата за ${this.hours} отработанных часов со ставкой ${this.zp} в час, с учётом штрафа ${fine} составило: ${(this.zp*this.hours)-fine}`);
    }
}

class Developer extends Employee{
    constructor(zp, hours){
        super(zp, hours);
        
    }

    calculateSalary(prize){
        console.log(`Зарплата за ${this.hours} отработанных часов со ставкой ${this.zp} в час, с учётом премии ${prize} составило: ${(this.zp*this.hours)+prize}`)
    }
}

let manager = new Manager(100, 23);
manager.calculateSalary(546);

let developer = new Developer(1000, 44);
developer.calculateSalary(9999);

class Animal {
    sound(){

    }
}

class Cat extends Animal{
    sound(){
        console.log('Котик говорит мяу-мяу!')
    }
}

class Dog extends Animal{
    sound(){
        console.log('Собачка говорит гав-гав!')
    }
}

class Cow extends Animal{
    sound(){
        console.log('Коровка говорит му-му!')
    }
}

let cat = new Cat;
cat.sound();

let dog = new Dog;
dog.sound();

let cow = new Cow;
cow.sound();

class Rectangle {
    constructor(width, length){
        this.width = width;
        this.length = length;
    }

    perimetr(){
        console.log(`Периметр прямоугольника равен: ${this.width+this.length}`)
    }

    square(){
        console.log(`Площадь прямоугольника равна: ${this.width*this.length}`)
    }
}

class Square extends Rectangle{
    constructor(width, length){
        super(width, length)
    }

    square(){
        super.square();
    }
}

let square = new Square(10, 5);
square.square();

class Book{
    constructor(title, author, year){
        this.title =title;
        this.author = author;
        this.year = year;
    }

    getInfo(){
        console.log(`Книга (${this.title}), автора ${this.author}, ${this.year} года выпуска`)
    }
}

class Fiction extends Book{
    constructor(title, author, year, genre){
        super(title, author, year);
        this.genre = genre;
    }

    getInfo(){
        super.getInfo();
        console.log(`В жанре ${this.genre}`)
    }
}

class NonFiction extends Book{
    constructor(title, author, year, subject){
        super(title, author, year);
        this.subject = subject;
    }

    getInfo(){
        super.getInfo()
        console.log(`По предмету ${this.subject}`)
    }
}

let fiction = new Fiction('zzZz', 'Nikita', 1983, 'fantasy')
fiction.getInfo();

let nonFiction = new NonFiction('xxXx', 'Nikitos', 1998, 'computer science');
nonFiction.getInfo();

class Product {
    constructor(name, value, price){
        this.name = name;
        this.value = value;
        this.price = price
    }

    getPrice(){

    }
}

class DiscountedProduct extends Product{
    constructor(name, value, price, discount){
        super(name, value, price);
        this.discount = discount;
    }

    getPrice(){
        console.log(`Стоимость ${this.name}, ${this.price} монет\nСтоимость ${this.value} ${this.name} c учётом скидки ${this.discount}%, составляет: ${((this.discount/100)*this.price)*this.value}`)
    }
}

class PremiumProduct extends Product{
    constructor(name, value, price, premka){
        super(name, value, price);
        this.premka = premka;
    }

    getPrice(){
        console.log(`Стоимость ${this.name}, ${this.price} монет\nСтоимость ${this.value} ${this.name} с учётом налога за премку ${this.premka} монеток, составляет: ${(this.price+this.premka)*this.value} `)
    }
}

let discountedProduct = new DiscountedProduct('kakashka', 40, 100, 10)
discountedProduct.getPrice();

let premiumProduct = new PremiumProduct('goldkaka', 10, 1000, 10000);
premiumProduct.getPrice();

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

class Animal1{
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

class Mammal extends Animal1{
    constructor(name, age, isAngry){
        super(name, age);
        this.isAngry = isAngry;
    }

    bite(){
        if(this.isAngry == true){
            console.log(`Осторожно ${this.name}, очень звой, он может укусить`)
        }else{
            console.log(`${this.name} очень добрый, можно погладить`)
        }
    }
}

class Dog1 extends Mammal{
    constructor(name, age, breed){
        super(name, age);
        this.breed = breed;
    }

    info(){
        console.log(`Перед вами собака породы ${this.breed}, его зовут ${this.name}, ему ${this.age} лет`)
    }

    bark(){
        console.log(`${this.name} сказал: "ГАВ-ГАВ"`)
    }

}

let tigr = new Mammal('tigr', 5, true);
tigr.bite();

let kotic = new Mammal('kotic', 4, false);
kotic.sleep();
kotic.bite();

let dog1 = new Dog1('Никита', 3,'мопс');
dog1.eat();
dog1.bark();

class Shape{
    getArea(){

    }
}

class Triangle extends Shape{
    constructor(height, basis){
        super()
        this.height = height;
        this.basis = basis;
    }

    getArea(){
        console.log(`Площадь треугольника: ${this.basis*(this.height*0.5)}`)
    }
}

class Rectangle1 extends Shape{
    constructor(width, length){
        super()
        this.width = width;
        this.length = length;
    }

    getArea(){
        console.log(`Площадь прямоугольника: ${this.width*this.length}`)
    }
}

let triangle = new Triangle(10, 8);
triangle.getArea();

let rectangle = new Rectangle1(10, 5);
rectangle.getArea();