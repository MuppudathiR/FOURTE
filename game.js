let params = new URLSearchParams(window.location.search);
let mode = params.get("mode");
if (mode === "endless") {
    let finishBtn = document.getElementById("finishBtn");
    finishBtn.addEventListener("click", function () {
        let confBox = document.getElementById("confBox");
        let confValue = document.getElementById("confvalue");


        confValue.innerHTML = "";
        let ptag = document.createElement("p");
        ptag.innerText = "Are you want to finish the game?";
        ptag.style.fontSize = "24px";
        confValue.appendChild(ptag);
        // Yes button
        let yesBtn = document.createElement("button");
        yesBtn.innerText = "Yes";
        yesBtn.id = "yes"
        yesBtn.onclick = () => window.location.href = "finish.html";
        confValue.appendChild(yesBtn);

        // No button
        let noBtn = document.createElement("button");
        noBtn.innerText = "No";
        noBtn.id = "no"
        noBtn.onclick = () => confBox.style.display = "none";
        confValue.appendChild(noBtn);

        confBox.style.display = "flex";
        confBox.style.background = "linear-gradient(to bottom, rgb(199, 227, 237), rgb(235, 88, 129))";
    });


    function start1() {//computer
        //number
        let arr = [];
        for (let i = 0; i < 4; i++) {
            // console.log("hi")
            let num = document.createElement("div");
            num = Math.floor(Math.random() * (8) + 1);
            arr.push(num);
            // console.log(num);
            let li = document.createElement("li");
            li.textContent = num;
            document.getElementById("userNumber").appendChild(li);


        }

        let ha = [];
        //symbol
        let operation = ["+", "-", "*"];
        let result;
        let op;
        let expression;

        let final;
        // function mybigNumber(){
        for (let i = arr.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j] = arr[j], arr[i]];// Fisher-Yates shuffle
        }


        result = "" + arr[0];
        for (let i = 1; i < arr.length; i++) {
            op = operation[Math.floor(Math.random() * (3 - 0) + 0)];
            result += " " + op + " " + arr[i];
            ha.push(result);
        }
        console.log(ha);
        //fin
        expression = result.replaceAll("×", "*").replaceAll("÷", "/");
        final = Function('"use strict"; return (' + expression + ')')();



        console.log(Math.abs(final));


        //hint
        let count = 0;
        let myHint = document.getElementById("hint");

        myHint.addEventListener("click", function () {
            let hintptag = document.createElement("p");
            hintptag.innerText = ha[count];

            let hintValue = document.getElementById("hintvalue");
            hintValue.innerHTML = "";
            hintValue.appendChild(hintptag);

            let but = document.createElement("button");
            but.innerText = "✘";
            but.id = "cross";
            but.onclick = exit;
            hintValue.appendChild(but);

            let hintBox = document.getElementById("hintBox");
            hintBox.style.display = "flex";
            hintBox.style.background = "linear-gradient(to bottom, rgb(199, 227, 237), rgb(235, 88, 129))";

            if (count < 2) {
                count++;
            }
        });

        function exit() {
            document.getElementById("hintBox").style.display = "none";
        }




        //big number

        let h1 = document.createElement("h1");
        h1.textContent = Math.abs(final);
        document.getElementById("bigNumber").appendChild(h1);

        let score = document.getElementById("score");
        let highScore = document.getElementById("highScore");


        let high = +localStorage.getItem('highScore') || 0;


        let cur = 0;


        if (localStorage.getItem('pendingWin') === '1') {
            cur = (+localStorage.getItem('lastScore') || 0) + 1;
            localStorage.setItem('lastScore', cur);

            localStorage.removeItem('pendingWin');

            if (cur > high) {
                high = cur;
                localStorage.setItem('highScore', high);
            }
        } else {

            localStorage.setItem('lastScore', 0);
        }

        // show 
        score.innerText = cur;
        highScore.innerText = high;


        function playerWins() {
            localStorage.setItem('pendingWin', '1');
            location.reload();
        }





        //user
        let parentElement = document.querySelector("#userNumber");
        let userType = document.getElementById("userType");
        let userAnswer = document.getElementById("userAnswer");
        let bigNumber = document.getElementById("bigNumber");
        parentElement.addEventListener("click", function (e) {
            let finNum = e.target.closest("li");
            if (!finNum || finNum.classList.contains("faded")) return;

            finNum.classList.add("faded");

            let span = document.createElement("span");
            span.innerText = finNum.innerText;
            span.style.backgroundColor = "rgb(235, 88, 129)";

            span.dataset.index = Array.from(parentElement.children).indexOf(finNum);
            userType.appendChild(span);
            updateAnswer();
        });

        userType.addEventListener("click", function (e) {
            let span = e.target;
            if (span.tagName !== "SPAN") return;


            let index = span.dataset.index;
            let original = parentElement.children[index];
            if (original) {
                original.classList.remove("faded");
            }

            span.remove();
            updateAnswer();
        });

        function updateAnswer() {

            let expression = Array.from(userType.querySelectorAll("span"))
                .map(s => s.innerText)
                .join("");


            let openBrackets = 0;
            for (let ch of expression) {
                if (ch === "(") openBrackets++;
                else if (ch === ")") openBrackets--;
            }


            let evalExpression = expression + ")".repeat(Math.max(openBrackets, 0));
            evalExpression = evalExpression.replaceAll("×", "*").replaceAll("÷", "/");


            let finalresult;
            try {
                finalresult = Function(`"use strict"; return (${evalExpression})`)();
                userAnswer.innerText = finalresult;
            } catch (e) {
                userAnswer.innerText = "";
                return;
            }


            let numbersRequired = document.querySelectorAll("#userNumber li").length;
            let numbersUsed = document.querySelectorAll("#userNumber li.faded").length;


            if (finalresult == bigNumber.innerText && numbersUsed === numbersRequired) {
                playerWins();
            }
        }

        let symbolElement = document.querySelector("#symbol");
        symbolElement.addEventListener("click", function (e) {
            let symNum = e.target;
            if (symNum.innerText.length == 1) {
                let span = document.createElement("span");
                span.style.backgroundColor = "rgb(89, 191, 228)";
                span.innerText = symNum.innerText;
                userType.appendChild(span);

                updateAnswer();
            }
        });



    }
    window.onload = start1;




} else if (mode === "timed") {

    // let timeDisplay = document.getElementById("Time");
    function start2() {
        document.getElementById("userNumber").innerHTML = "";
        document.getElementById("userType").innerHTML = "";
        document.getElementById("userAnswer").innerHTML = "";
        document.getElementById("bigNumber").innerHTML = "";

        //numberyu
        let arr = [];
        let ha = [];
        for (let i = 0; i < 4; i++) {
            let num = Math.floor(Math.random() * 8 + 1);
            arr.push(num);

            let li = document.createElement("li");
            li.textContent = num;
            document.getElementById("userNumber").appendChild(li);
        }


        for (let i = arr.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }

        // bignumber
        let ops = ["+", "-", "*"];
        let result = "" + arr[0];
        for (let i = 1; i < arr.length; i++) {
            let op = ops[Math.floor(Math.random() * ops.length)];
            result += " " + op + " " + arr[i];
            ha.push(result);
        }

        let final = Function('"use strict"; return (' + result + ')')();

        let h1 = document.createElement("h1");
        h1.textContent = Math.abs(final);
        document.getElementById("bigNumber").appendChild(h1);
        // document.getElementById("bigNumber").textContent = Math.abs(final);

        //hint
        let count = 0;
        let myHint = document.getElementById("hint");

        myHint.addEventListener("click", function () {
            let hintptag = document.createElement("p");
            hintptag.innerText = ha[count];

            let hintValue = document.getElementById("hintvalue");
            hintValue.innerHTML = ""; // clear previous content
            hintValue.appendChild(hintptag);

            let but = document.createElement("button");
            but.innerText = "✘";
            but.id = "cross";

            but.onclick = exit; // set close function
            hintValue.appendChild(but);

            let hintBox = document.getElementById("hintBox");
            hintBox.style.display = "flex";
            hintBox.style.background = "linear-gradient(to bottom, rgb(199, 227, 237), rgb(235, 88, 129))";

            if (count < 2) {
                count++;
            }
        });

        function exit() {
            document.getElementById("hintBox").style.display = "none";
        }



        // myscore
        let myscore = parseInt(localStorage.getItem("score")) || 0;
        let hiscore = parseInt(localStorage.getItem("highScore")) || 0;
        document.getElementById("score").innerText = myscore;
        document.getElementById("highScore").innerText = hiscore;

        function increaseScore() {
            myscore++;
            localStorage.setItem("score", myscore);

            if (myscore > hiscore) {
                hiscore = myscore;
                localStorage.setItem("highScore", hiscore);
            }

            document.getElementById("score").innerText = myscore;
            document.getElementById("highScore").innerText = hiscore;
        }

        // user
        let parentElement = document.querySelector("#userNumber");
        let userType = document.getElementById("userType");
        let userAnswer = document.getElementById("userAnswer");
        let bigNumber = document.getElementById("bigNumber");



        let finishBtn = document.getElementById("finishBtn");
        finishBtn.addEventListener("click", function () {
            let confBox = document.getElementById("confBox");
            let confValue = document.getElementById("confvalue");

            // Clear previous content
            confValue.innerHTML = "";
            let ptag = document.createElement("p");
            ptag.innerText = "Are you want to finish the game?";
            ptag.style.fontSize = "24px";
            confValue.appendChild(ptag);
            // Yes button
            let yesBtn = document.createElement("button");
            yesBtn.innerText = "Yes";
            yesBtn.id = "yes"
            yesBtn.onclick = () => window.location.href = "finish.html";
            confValue.appendChild(yesBtn);

            // No button
            let noBtn = document.createElement("button");
            noBtn.innerText = "No";
            noBtn.id = "no"
            noBtn.onclick = () => confBox.style.display = "none";
            confValue.appendChild(noBtn);

            confBox.style.display = "flex";
            confBox.style.background = "linear-gradient(to bottom, rgb(199, 227, 237), rgb(235, 88, 129))";
        });




        parentElement.addEventListener("click", function (e) {
            let finNum = e.target.closest("li");
            if (!finNum || finNum.classList.contains("faded")) return;

            finNum.classList.add("faded");

            let span = document.createElement("span");
            span.innerText = finNum.innerText;
            span.style.backgroundColor = "rgb(235, 88, 129)";
            span.dataset.index = Array.from(parentElement.children).indexOf(finNum);

            userType.appendChild(span);
            updateAnswer();
        });

        userType.addEventListener("click", function (e) {
            let span = e.target;
            if (span.tagName !== "SPAN") return;

            let index = span.dataset.index;
            let original = parentElement.children[index];
            if (original) {
                original.classList.remove("faded");
            }

            span.remove();
            updateAnswer();
        });
        let symbolElement = document.querySelector("#symbol");
        symbolElement.addEventListener("click", function (e) {
            let symNum = e.target;
            if (symNum.innerText.length == 1) {
                let span = document.createElement("span");
                span.style.backgroundColor = "rgb(89, 191, 228)";
                span.innerText = symNum.innerText;
                userType.appendChild(span);

                updateAnswer();
            }
        });


        function playerWins() {
            increaseScore();
            localStorage.setItem("timeLeft", timeLeft);
            location.reload();
        }


        function updateAnswer() {

            let expression = Array.from(userType.querySelectorAll("span"))
                .map(s => s.innerText)
                .join("");


            let openBrackets = 0;
            for (let ch of expression) {
                if (ch === "(") openBrackets++;
                else if (ch === ")") openBrackets--;
            }


            let evalExpression = expression + ")".repeat(Math.max(openBrackets, 0));
            evalExpression = evalExpression.replaceAll("×", "*").replaceAll("÷", "/");


            let finalresult;
            try {
                finalresult = Function(`"use strict"; return (${evalExpression})`)();
                userAnswer.innerText = finalresult;
            } catch (e) {
                userAnswer.innerText = "";
                return;
            }


            let numbersRequired = document.querySelectorAll("#userNumber li").length;
            let numbersUsed = document.querySelectorAll("#userNumber li.faded").length;


            if (finalresult == bigNumber.innerText && numbersUsed === numbersRequired) {
                playerWins();
            }
        }

    }
    let timerInterval;

    function startTimer() {
        const timeDisplay = document.getElementById("Time");
        timerInterval = setInterval(() => {
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                window.location.href = "finish.html";
                return;
            }
            timeDisplay.innerText = timeLeft;
            timeLeft--;
        }, 1000);
    }
    let timeLeft = parseInt(localStorage.getItem("timeLeft")) || 180;

    window.addEventListener("load", () => {
        start2();
        startTimer();
    }, { once: true });
}
