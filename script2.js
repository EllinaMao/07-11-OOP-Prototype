/*Задание 2
Реализуйте класс ExtendedDate, унаследовав его от стандартного класса Date и добавив следующие возможности:
метод для вывода даты (числа и месяца) текстом;
метод для проверки это прошедшая дата или будущая (если прошедшая, то метод возвращает false, если будущая или текущая, то true);
метод для проверки високосный год или нет;
метод, возвращающий следующую дату.
Создайте объект класса ExtendedDate и выведите на экран результаты работы новых методов.

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date
*/

class ExtendedDate extends Date {
    constructor(args) {
        super(args)//конструтор батька
    }
    //метод для вывода даты (числа и месяца) текстом;
    printTextDate() {
        return this.toLocaleDateString(
            'ru-RU', {
            day: 'numeric',
            month: 'long'
        });
    }
    //метод для проверки это прошедшая дата или будущая (если прошедшая, то метод возвращает false, если будущая или текущая, то true);
    isItFuture() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const thisDate = new Date(this.getFullYear(), this.getMonth(), this.getDate());
        return thisDate.getTime() >= today.getTime();
    }
    //метод для проверки високосный год или нет;
    isItLeap() {
        const year = this.getFullYear();
        return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
    }
    //метод, возвращающий следующую дату.
    nextDate() {
        const tomorrow = new ExtendedDate(this.getTime());
        tomorrow.setDate(this.getDate() + 1);
        return tomorrow;
    }

}
//Создайте объект класса ExtendedDate и выведите на экран результаты работы новых методов.

function task2() {

    const dateToday = new ExtendedDate(Date.now());
    //метод для вывода даты (числа и месяца) текстом;
    WriteInDocument(`date`, ` ` + dateToday.printTextDate());
    // метод для проверки это прошедшая дата или будущая (если прошедшая, то метод возвращает false, если будущая или текущая, то true);
    var isFuture = dateToday.nextDate().isItFuture();
    WriteInDocument(`date`, ` ` + isFuture && "будущее", "не будущее");
    // метод для проверки високосный год или нет;
    var isLeap = dateToday.isItLeap();
    WriteInDocument(`date`, ` ` + isLeap && "високосный", "не високосный");
    // метод, возвращающий следующую дату.
    WriteInDocument(`date`, ` ` + dateToday.nextDate());

}