/*
Задание 4
Реализовать класс StyledEmpTable, который наследуется от класса EmpTable. 
Добавить метод getStyles(), который возвращает строку со стилями для таблицы в тегах style. 
Переопределить метод getHtml(), 
который добавляет стили к тому, что возвращает метод getHtml() из родительского класса.
Создать объект класса StyledEmpTable и вывести на экран результат работы метода getHtml()
.*/ 
class StyledEmpTable extends EmpTable {
      constructor(employees) {
        super(employees);
      }

      getStyles() {
        return `
    <style>
      #employeeTable table {
        width: 100%;
        border-collapse: collapse;
        font-family: Arial, sans-serif;
        box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        margin-top: 10px;
      }
      #employeeTable th, 
      #employeeTable td {
        border: 1px solid #ddd;
        padding: 12px;
        text-align: left;
      }
      #employeeTable thead th {
        background-color: #4CAF50;
        color: white;
      }
      #employeeTable tbody tr:nth-child(even) {
        background-color: #f2f2f2;
      }
      #employeeTable tbody tr:hover {
        background-color: #e0e0e0;
      }
    </style>
    `;
      }

      getHtml() {
        const parentHtml = super.getHtml();
        const styles = this.getStyles();
        return styles + '\n' + parentHtml;
      }
    }

    function task4(){
            const employees = [
    new Employee("Ivanov Ivan Ivanovych", "Manager", 45000),
    new Employee("Petrenko Petro Petrovych", "Cashier", 32000),
    new Employee("Sydorenko Svitlana Serhiivna", "Analyst", 55000),
    new Employee("Kovalchuk Maria Viktorivna", "Head of Department", 70000)
];
    const table = new StyledEmpTable(employees);
    const html = table.getHtml();
    document.getElementById('employeeTable').innerHTML = html;
    }