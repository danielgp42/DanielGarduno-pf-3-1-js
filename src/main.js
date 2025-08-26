

const addTwoNumbers=(a,b)=>{
  const suma= a+b;
  console.log(suma);
};

const restTwoNumbers=(a,b)=>{
  const resta= a-b;
  console.log(resta);
};

const multTwoNumbers=(a,b)=>{
  const multiplicacion= a*b;
  console.log(multiplicacion);
};

const divTwoNumbers=(a,b)=>{
  const division= a/b;
  console.log(division);
};

const option = +prompt("Selecciona una opcion: \n 1. Sumar\n 2.Restar\n 3. Multiplicar\n 4.Dividir");
switch(option){
    case 1:
        const num1= +prompt("Ingresa tu primer numero");
        const num2= +prompt("Ingresa tu segundo numero");
        addTwoNumbers(num1,num2);
        break;
    case 2:
        const nume1= +prompt("Ingresa tu primer numero");
        const nume2= +prompt("Ingresa tu segundo numero");
        restTwoNumbers(nume1,nume2);
        break;
        
    case 3:
        const numer1= +prompt("Ingresa tu primer numero");
        const numer2= +prompt("Ingresa tu segundo numero");
        multTwoNumbers(numer1,numer2);
        break;
    case 4:
        const numero1= +prompt("Ingresa tu primer numero");
        const numero2= +prompt("Ingresa tu segundo numero");
        divTwoNumbers(numero1,numero2);
        break;
    default:
        alert("Debes ingresar una opcion valida");
}



