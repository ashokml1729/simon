const colors = ["green", "red", "yellow", "blue"];
const path = document.querySelectorAll(".btn");
let random;

function start() {
    let store = [];
    let x = 0;
    let y = true;

    function shadow(button) {
        document.querySelector(`#${button}`).classList.add("pressed");
        setTimeout(() => {
            document.querySelector(`#${button}`).classList.remove("pressed");
        }, 100);
    }

    function animate(button) {
        const sound = new Audio(`sounds/${button}.mp3`);
        sound.play();
        shadow(button);
    }

    function nextSequence() {
        random = Math.floor(Math.random()*4);
        store.push(colors[random]);
        document.querySelector("h1").textContent = `Level ${store.length}`;
        setTimeout(() => {
            animate(colors[random]);
        }, 500);
    }

    document.querySelector("button").onclick = () => {
        if(!store.length) {
            nextSequence();
            document.querySelector("button").textContent = "Come on!";
        }
    };


    function clicked(pass) {
        if(pass === store[x]) {
            animate(pass);
            x++;
        } else {
            document.querySelector("h1").textContent = `Game Over!`;
            const sound = new Audio("sounds/wrong.mp3");
            sound.play();
            document.querySelector("button").textContent = `Restart(${store.length-1})`;
            document.querySelector("button").onclick = () => {
                start();
                document.querySelector("button").textContent = `Start`;
                document.querySelector("h1").textContent = "Good Luck!";
            };
            shadow(pass);
            y = false;
        }

        if(x === store.length) {
            nextSequence();
            x = 0;
        }
    }

    for(let i = 0; i<path.length; i++) {
        path[i].addEventListener("click", (e) => {
            if(store.length > 0 && y === true) clicked(e.target.id);
        });
    }
}

start();