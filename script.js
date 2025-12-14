
const btnPramiPramokutMrthod = document.getElementById("PramiMetod");
const btnRungeKut = document.getElementById("RungeKut");

const value1Element = document.querySelector("#Value1");
const value2Element = document.querySelector("#Value2");
const value3Element = document.querySelector("#Value3");

const h = 0.1;

const taskPrampkut1 = (x) => {
    return x**3 * Math.E**(-1 * x**2);
}

const taskPrampkut2 = (x) => {
    return x * Math.tan(x**2 + 1);
}

const taskPrampkut3 = (x) => {
    return (x + 1)/(Math.sqrt(x**2 + 4));
}


const funkA = (x0, y0) => {
    return Math.E**x0 + 3*y0;
} 

const funkB = (x0, y0) => {
    return 1 / (1 + y0**2) + x0**2;
}

const funkC = (x0, y0) => {
    return x0**27 + x0**13 + y0;
}

const PramiPramokutMrthod = (xMax, xMin, funk) => {
    const N = 1001
    let sum = 0;
    var dx = (xMax - xMin)/(N); 

    for (let i = 1; i <= N; i++) {
        sum += funk(xMin + i * dx); 
    }

    console.log(`res = ${sum * dx}`);
    return `res = ${sum * dx}`;
} 


const RungeKut = (x0, y0, xEnd, funk) => {
    while (x0 < xEnd- h / 1000) {
        var k1 = funk(x0, y0);
        var k2 = funk(x0 + h/2, y0 + (h * k1)/2);
        var k3 = funk(x0 + h/2, y0 + (h * k2)/2);
        var k4 = funk(x0 + h, y0 + h * k3);

        y0 = y0 + (h / 6) * (k1 + 2*k2 + 2*k3 + k4);
        x0 = x0 + h; 
    }
    console.log(`x ≈ ${x0}`,`y ≈ ${y0}`);
    return `y ≈ ${y0}`; 
}


value1Element.textContent = PramiPramokutMrthod(1, 0, taskPrampkut1);
value2Element.textContent = PramiPramokutMrthod(0.6, 0, taskPrampkut2);
value3Element.textContent = PramiPramokutMrthod(1, 0, taskPrampkut3);

btnRungeKut.onclick = () => {
    value1Element.textContent = RungeKut(0, 2, 1, funkA);
    value2Element.textContent = RungeKut(0, 0, 1, funkB);
    value3Element.textContent = RungeKut(0, 1, 1, funkC);    
}

btnPramiPramokutMrthod.onclick = () => {
    value1Element.textContent = PramiPramokutMrthod(1, 0, taskPrampkut1);
    value2Element.textContent = PramiPramokutMrthod(0.6, 0, taskPrampkut2);
    value3Element.textContent = PramiPramokutMrthod(1, 0, taskPrampkut3);

}