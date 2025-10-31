function sumaRecursiva(arr: number[]): number {
    let Suma: number | undefined = 0;
    if(arr.length > 0){
        Suma = arr[arr.length - 1];
        arr.pop();
        return Suma + sumaRecursiva(arr);
    }
    return 0;
}
 
// Ejemplo de uso:
const numeros = [1, 2, 3, 4, 5, 6, 7];
const resultadoSuma = sumaRecursiva(numeros);
console.log(`La suma recursiva es: ${resultadoSuma}`); // Debería imprimir 15

