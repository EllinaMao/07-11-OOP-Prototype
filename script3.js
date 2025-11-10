/*
Задание 3
Реализовать класс Employee, описывающий работника, и создать массив работников банка.
Реализовать класс EmpTable для генерации html кода таблицы со списком работников банка. Массив работников необходимо передавать через конструктор, а получать html код с помощью метода getHtml().
Создать объект класса EmpTable и вывести на экран результат работы метода getHtml().
*/

class Employee {
    constructor(fullName, position, salary) {
        this.fullName = fullName;
        this.position = position;
        this.salary = salary;
    }
};

class EmpTable{
    constructor(employees){
        this.employees = employees
    }
        getHtml() {
        const headers = `
        <thead>
            <tr>
                <th>Full name</th>
                <th>Position</th>
                <th>Salary</th>
            </tr>
        </thead>`
        const rows = this.employees.map(emp => `
    <tr>
      <td>${emp.fullName}</td>
      <td>${emp.position}</td>
      <td>${emp.salary}</td>
    </tr>`).join('');

    return `
    <table>${headers}
    <tbody>
    ${rows}
    </tbody>
    </table>
    `;
    }
}

function task3(){
    const employees = [
    new Employee("Ivanov Ivan Ivanovych", "Manager", 45000),
    new Employee("Petrenko Petro Petrovych", "Cashier", 32000),
    new Employee("Sydorenko Svitlana Serhiivna", "Analyst", 55000),
    new Employee("Kovalchuk Maria Viktorivna", "Head of Department", 70000)
];
const table = new EmpTable(employees);
const Html = (table.getHtml());
document.getElementById('employeeTable').innerHTML = Html;

}