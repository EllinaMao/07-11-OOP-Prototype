/*Реализовать класс, описывающий простой маркер. В классе должны быть следующие компоненты:
поле, которое хранит цвет маркета;
поле, которое хранит количество чернил в маркете (в процентах);
метод для печати (метод принимает строку и выводит текст соответствующим цветом; текст выводится до тех пор, пока в маркере есть чернила; один не пробельный символ — это 0.5% чернил в маркере).
Реализовать класс, описывающий заправляющийся маркер, унаследовав его от простого маркера и добавив метод для заправки маркера.
Продемонстрировать работу написанных методов.*/ 
"use strict"
function Marker(color)
{
    this.color = color;
    this.inkAmount = 100.00;
}

// Object.defineProperty(Marker.prototype, 'color',{
//     get:function(){
//         return this.color;
//     }
// })

Marker.prototype.write = function(text) {
    if(this.inkAmount === 0){
        console.error('You don\'t have any ink');
        return "";
    }
    let costOfLetter = 0.5;
    let inkRanOut = false;
    let inkRequired = 0;
    let writableIndex = 0;
///я думала разные варианты, но не смогла найти тот на котором будет лучше что бы, чем просто цикл который остановится на моменте где закончатся чернила 

    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (char !== ' ') {
            inkRequired += costOfLetter;
        }
        if (this.inkAmount < inkRequired) {
            inkRanOut = true;
            break; 
        }
        writableIndex = i + 1;
    }
    const inkToSpend = Math.min(this.inkAmount, inkRequired);
    this.inkAmount -= inkToSpend;

    if (inkRanOut) {
        console.error('Ink ran out. Wrote partial text.');
    }

    return text.substring(0, writableIndex);
};

function RefillableMarker(color) {
    Marker.call(this, color);
    this._inkAmount = this.inkAmount;//без этого у меня не работает геттер или сеттер

    Object.defineProperty(this, 'inkAmount', {
        enumerable: true, 
        configurable: true,
        
        get: function() {
            return this._inkAmount;
        },
        
        set: function(newValue) {
            const maxInk = 100;
            
            if (newValue < 0) {
                this._inkAmount = 0;
            } else if (newValue > maxInk) {
                this._inkAmount = maxInk;
            } else {
                this._inkAmount = newValue;
            }
        }
    });
}

RefillableMarker.prototype = Object.create(Marker.prototype);
RefillableMarker.prototype.constructor = RefillableMarker;
//аочему не __proto__? Объект маленький очень, он будет и удалится
// /*https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Object/proto */


RefillableMarker.prototype.refillFull = function() {
    this.inkAmount = 100;
    console.log('Marker refilled to 100');
};

RefillableMarker.prototype.refillAmount = function(amount) {
    this.inkAmount = this.inkAmount + amount;
};



function Regulare(){
const marker = new Marker('blue');
WriteInDocument(`marker`, `Color of marker `+ marker.color);
WriteInDocument(`marker`, `Amount ink in marker `+marker.inkAmount);

let txt = marker.write("This text is so long it will definitely run out of ink. ".repeat(10));
WriteInDocument(`marker`, txt);
WriteInDocument(`marker`, `Amount ink in marker `+marker.inkAmount);

}
function Refillable()
{
const rMarker = new RefillableMarker('blue');
WriteInDocument(`rMarker`, `Color of marker `+ rMarker.color);
WriteInDocument(`rMarker`, `Amount ink in marker `+rMarker.inkAmount); 

let originalText = "This text is so long it will definitely run out of ink. ".repeat(5);
let txt = rMarker.write(originalText);
WriteInDocument(`rMarker`, txt);
WriteInDocument(`rMarker`, `Amount ink in marker `+rMarker.inkAmount);

let newTxt = rMarker.write("Hello"); 
WriteInDocument(`rMarker`, newTxt);

rMarker.refillFull(); 
WriteInDocument(`rMarker`, `Amount ink in marker `+rMarker.inkAmount);

let txt3 = rMarker.write(originalText.substring(txt.length)); 
WriteInDocument(`rMarker`, txt3);
WriteInDocument(`rMarker`, `Amount ink in marker `+rMarker.inkAmount);

}