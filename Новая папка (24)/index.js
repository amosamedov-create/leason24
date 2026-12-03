let arr = ["Киви", "Апельсин", "Банан"];
//            0         1          2

console.log(arr.find((item, index, array) => item == "Апельсин"));


let car = ["mercedes" , "bmw" , 'audi']


// find() - пребирает элементы массива и возвращает элемент по условию
console.log(car.find((item, index, array) => item == "audi"));


let fruit = arr.find((item , index , array)=>{
    console.log(index);
    
    return item == "Апельсин"

})
console.log(fruit);

// filter() - ищет элементы из массива и возвращает все что совпадает с условиями

let arr2 = [ "Киви" , "Апельсин" , "Банан"]
////            0         1           2
let fruitFilter = arr2.filter((item) => item == "Банан" || item == "Апельсин")

console.log(fruitFilter);


let phones = [ "Aiphon" , "Sumsung" , "Realmi" , "Xiaomi" , "Tecno" ]
let phonesFilter = phones.filter((item) => item == "Iphon" || item == "Sumsung" || item == "Tecno")
console.log(phonesFilter);


// map() - перебирает элементы массива и возвращает новый массив 

let arr3 = ["Киви", "Апельсин", "Банан"];

let newArray = arr3.map((item) => {
  return "Фрукт: " + item;
});
console.log(arr3);

console.log(newArray);



/*
  Методы arr.reduce и arr.reduceRight сводят весь массив
  к одному итоговому значению.

  Функция-колбэк вызывается для каждого элемента массива,
  а её результат передаётся в следующий вызов — так значение
  «накапливается» от элемента к элементу.
*/


let numbers = [22, 1, 2, 7, 6, 2, 1, 5];
let result = numbers.reduce((sum, item) => sum + item, 0);
console.log(result); 




