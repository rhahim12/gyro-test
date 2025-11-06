// 
// Sensor.activated();
// Sensor.hasReading();
// Sensor.timestamp();
// Sensor.activate();
// 
// console.log("rhahim")
// new Gyroscope()
// 
// 
document.body.innerHTML += "<p>ligne 11</p>"
const body = document.querySelector("body")
console.log(body)


function handleOrientation(e) {
    console.log(e)
}

async function requestDeviceOrientation() {
    console.log("rhahim")

    if (typeof DeviceOrientationEvent != 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
    } else if ('DeviceOrientationEvent' in window) {
        window.addEventListener('deviceorientation', handleOrientation)
    } else {
        alert('not supported')
    }

 body.style.background = "green"
 console.log("rfrfefefefe")
}

const X = document.querySelector(".x");
const Y = document.querySelector(".y");
const Z = document.querySelector(".z");

// console.log(X)
console.log(Y)
console.log(Z)

// document.body.innerHTML+= "ln51 :"+JSON.stringify(new Gyroscope({ frequency: 60 }));



const roundDem = (n) => Math.round(n*1000)/1000 ;
console.log(roundDem(10.0020001))

let gyroscope = new Gyroscope({ frequency: 10 });
gyroscope.addEventListener("reading", (e) => {
    // document.body.innerHTML+= "<p>ligne 15</p>"
    console.log(`Angular velocity along the X-axis ${gyroscope.x}`);
    console.log(`Angular velocity along the Y-axis ${gyroscope.y}`);
    console.log(`Angular velocity along the Z-axis ${gyroscope.z}`);
   const test = gyroscope.x = roundDem(gyroscope.x);
   const test1=  gyroscope.y = roundDem(gyroscope.y);
    const test2 = gyroscope.z = roundDem(gyroscope.z);


    X.innerHTML = ("test X : " + gyroscope.x);
    Y.innerHTML = ("test Y:" + gyroscope.y);
    Z.innerHTML = ("test Z" + gyroscope .z);

    if (gyroscope.x >= 2 ){
        document.body.innerHTML += "<p>hassani<p>"
        document.body.innerHTML += test
        body.style.background = "yellow"
        
    }
     if (gyroscope.x <= -2 ){
        document.body.innerHTML += "<p>olaaaaaa<p>"
        document.body.innerHTML += test1
        
        body.style.background = "orange"
        
    }
    if (gyroscope.y <= -2 ){
        document.body.innerHTML += "<p>rhahim<p>"
        body.style.background = "blue"

    }
    if (gyroscope.y,gyroscope.x,gyroscope.z == 0){
        body.style.background = "white"
    }
});
gyroscope.start();



window.addEventListener("deviceorientation", handleOrientation);

function handleOrientation(event) {
    var beta = event.beta;
    var gamma = event.gamma;
    var alpha = event.alpha;
    console.log(beta, gamma, alpha);
    body.document.innerHTML+= beta;
    body.document.innerHTML+= ("olalalalalal");

}

