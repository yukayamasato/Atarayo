'use strict';

document.addEventListener('DOMContentLoaded', function () {

    const canvas = document.querySelector("#canvas");
    
    // Only initialize canvas code if canvas element exists
    if (canvas) {
        const ctx = canvas.getContext("2d");

        let w, h, balls = [];
        let mouse = {
            x: undefined,
            y: undefined
        }

        let rgb = [
            "#C0B69B",
            "#e6dfd2",
            "#f1ebe0",
            "#f1ebe0",
        ]



        function init() {
            resizeReset();
            animationLoop();
        }

        function resizeReset() {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        }

        function animationLoop() {
            ctx.clearRect(0, 0, w, h);
            ctx.globalCompositeOperation = 'lighter';
            drawBalls();

            let temp = [];
            for (let i = 0; i < balls.length; i++) {
                if (balls[i].time <= balls[i].ttl) {
                    temp.push(balls[i]);
                }
            }
            balls = temp;

            requestAnimationFrame(animationLoop);
        }

        function drawBalls() {
            for (let i = 0; i < balls.length; i++) {
                balls[i].update();
                balls[i].draw();
            }
        }


        function mousemove(e) {
            mouse.x = e.x;
            mouse.y = e.y;

            for (let i = 0; i < 1; i++) {
                balls.push(new Ball());
            }

        }

        function mouseout() {
            mouse.x = undefined;
            mouse.y = undefined;
        }

        function getRandomInt(min, max) {
            return Math.round(Math.random() * (max - min)) + min;
        }

        function easeOutQuart(x) {
            return 1 - Math.pow(1 - x, 4);
        }

        class Ball {
            constructor() {
                this.start = {
                    x: mouse.x + getRandomInt(-2, 2),
                    y: mouse.y + getRandomInt(-2, 2),
                    size: getRandomInt(10, 15),
                }
                this.end = {
                    x: this.start.x + getRandomInt(-1, 1),
                    y: this.start.y + getRandomInt(-1, 1),
                }

                this.x = this.start.x;
                this.y = this.start.y;
                this.size = this.start.size;

                this.style = rgb[getRandomInt(0, rgb.length - 1)];

                this.time = 4;
                this.ttl = 15;

            }
            draw() {
                ctx.fillStyle = this.style;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.closePath();
                ctx.fill();
            }
            update() {
                if (this.time <= this.ttl) {
                    let progress = 1 - (this.ttl - this.time) / this.ttl;

                    this.size = this.start.size * (1 - easeOutQuart(progress));
                    this.x = this.x + (this.end.x - this.x) * 0.01;
                    this.y = this.y + (this.end.y - this.y) * 0.01;
                }
                this.time++;

            }
        }

        init();
        window.addEventListener("resize", resizeReset);
        window.addEventListener("mousemove", mousemove);
        window.addEventListener("mouseout", mouseout);

        const debugElement = document.querySelector("#debug span");
        if (debugElement) {
            setInterval(() => {
                debugElement.innerText = balls.length;
            }, 100);
        }
    }





    // 星を表示するための親要素を取得
    const stars = document.querySelector(".stars");
    if (stars) {
        // 星を生成する関数
        const createStar = () => {
            const starEl = document.createElement("span");
            starEl.className = "star";
            const minSize = 1; // 星の最小サイズを指定
            const maxSize = 2; // 星の最大サイズを指定
            const size = Math.random() * (maxSize - minSize) + minSize;
            starEl.style.width = `${size}px`;
            starEl.style.height = `${size}px`;
            starEl.style.left = `${Math.random() * 100}%`;
            starEl.style.top = `${Math.random() * 100}%`;
            starEl.style.animationDelay = `${Math.random() * 100000}s`;
            stars.appendChild(starEl);
        };

        // for文で星を生成する関数を指定した回数呼び出す
        for (let i = 0; i <= 5; i++) {
            createStar();
        }
    }





    //   _________________________________
  /*画面内に入ったら要素がフェードイン*/

  /*Observerを使用する際の処理の流れ*/
  //①Observerのコールバック関数を設定(実行させたい処理を記述)
  const intersectionCallback = function(entries){
    for(let entry of entries){
      if(entry.isIntersecting === true){  //監視対象の要素が監視しているエリアに入っている場合
        entry.target.classList.add('show');
      }
    }
  }
  //②監視のオプションを設定
  const intersectionOptions = {
    rootMargin: '-100px 0px',//表示領域にどのくらい入ってきたらか rootMarginには単位が必要
  }
  //③Observerを作成(インスタンス化)（実体化）
  const intersectionObserver = new IntersectionObserver(intersectionCallback, intersectionOptions);
  //④監視対象を取得
  const intersectionTargets = document.querySelectorAll('.fade-in');
  //⑤監視を開始
  for(let intersectionTarget of intersectionTargets){
  intersectionObserver.observe(intersectionTarget);
  }



});