'use strict';

document.addEventListener('DOMContentLoaded', function () {


    /***********
  オープニングアニメーション
  ************/
  const openingContainer = document.querySelector('.opening_container');
  const openingLogo = document.querySelector('.opening_logo');
  const kvLogo = document.querySelector('.logo_square');
  const rightSquare = document.querySelector('.right_square');
  const mainImg = document.querySelector('.main_img');
  const header = document.querySelector('.header_home');


  function delay(ms) {
    return new Promise(function (resolve, reject) {
      window.setTimeout(function () {
        resolve();
      }, ms);
    })
  }

  async function fullOpening() {
  //   try {   //errorの書き方
    await delay(1500);
    openingLogo.classList.add('active');
    await delay(3000);
    openingLogo.classList.remove('active');
    await delay(1000);
    openingContainer.classList.add('active');
    await delay (2000);
    rightSquare.classList.add('active');
    await delay (300);
    header.classList.add('active');
    await delay (700);
    mainImg.classList.add('active');
    await delay (2500);
    kvLogo.classList.add('active');
}

async function shortOpening() {
//   try {   //errorの書き方
  await delay (200);
  rightSquare.classList.add('active');
  await delay (300);
  header.classList.add('active');
  await delay (100);
  mainImg.classList.add('active');
  kvLogo.classList.add('active');
}

  //①sessionStorageに保存されたデータを取得
  let visited = sessionStorage.getItem('visited');
  //②sessionStorageにキーvisitedが存在しない時(初回訪問時)
  if (!visited) {
    //③オープンアニメーションを実行
  fullOpening();

    //④sessionStorageにキーvisitedを設定する
    sessionStorage.setItem('visited', true);
  }
  //⑤sessionStorageにキーvisitedが存在する時(2回目以降の訪問時)
  else {
    //⑥オープンアニメーションを非表示
    document.querySelector('.opening_container').style.display = 'none';
  shortOpening();
  }











gsap.from('.logo_square', {
  scale: 1.05,
  duration: 1,
});

gsap.from('.right_square', {
  scale: 1.05,
  duration: 1,
});

gsap.from('.main_img', {
  scale: 1.05,
  duration: 1,
});

gsap.from('.header_home', {
  scale: 1.05,
  duration: 1,
});


  gsap.to('.welcoming', {
    duration: 1,
    scrollTrigger: {
      trigger: '.welcoming', //アニメーションとなるトリガーとなる要素
      start: 'center center',  //トリガー要素のtopが画面のcenterに来た時にstart
      end: '+=200', //アニメーションが開始位置から1000pxスクロールしたところで終わる
      pin: true, //トリガー要素を固定する設定
      // scrub: true, //スクロール量に合わせてアニメーションが進む設定
    }
  });

  gsap.from('.welcoming_txt', {
    scrollTrigger: {
      trigger: '.welcoming', //アニメーションとなるトリガーとなる要素
      start: 'top center',  //トリガー要素のtopが画面のcenterに来た時にstart
    }
  });

  if (window.matchMedia("(min-width: 960px)").matches) {  

  gsap.to('.main_box_anim1', {
    duration: 10,
    backgroundColor: '#1e1f2e',
    rotation: 0,
    opacity: 0,
    scale: 3,
    scrollTrigger: {
      trigger: '.main_box_anim1', //アニメーションとなるトリガーとなる要素
      // start: 'top top',  //トリガー要素のtopが画面のcenterに来た時にstart
      start: 'center center',  //トリガー要素のtopが画面のcenterに来た時にstart
      end: '+=350', //アニメーションが開始位置から1000pxスクロールしたところで終わる
      pin: true, //トリガー要素を固定する設定
      scrub: true //スクロール量に合わせてアニメーションが進む設定
    }
  });


  gsap.to('.main_box_right_anim2', {
    duration: 10,
    backgroundColor: '#1c1e2d',
    rotation: 0,
    opacity: 0,
    scale: 3,
    scrollTrigger: {
      trigger: '.main_box_right_anim2', //アニメーションとなるトリガーとなる要素
      start: 'center center',  //トリガー要素のtopが画面のcenterに来た時にstart
      end: '+=350', //アニメーションが開始位置から1000pxスクロールしたところで終わる
      pin: true, //トリガー要素を固定する設定
      scrub: true //スクロール量に合わせてアニメーションが進む設定
    }
  });
  
  gsap.from('.event .pic_jazz', {
    scale: 1.05,
    duration: 10,
    opacity: 0,
    backgroundColor: '#eeeeee',
    scrollTrigger: {
      trigger: '.pic_jazz', //アニメーションとなるトリガーとなる要素
      start: 'top center',  //トリガー要素のtopが画面のcenterに来た時にstart
      // end: 'bottom center',  //トリガー要素のtopが画面のcenterに来た時にstart
      end: '+=100', //トリガー要素のbottomが画面のcenterに来た時にend
      scrub: true, //スクロール量に合わせてアニメーションが進む設定
    }
  });

  gsap.from('.event .pic_wine', {
    scale: 1.05,
    duration: 10,
    opacity: 0,
    backgroundColor: '#eeeeee',
    scrollTrigger: {
      trigger: '.pic_wine', //アニメーションとなるトリガーとなる要素
      start: 'top center',  //トリガー要素のtopが画面のcenterに来た時にstart
      // end: 'bottom center',  //トリガー要素のtopが画面のcenterに来た時にstart
      end: '+=100', //トリガー要素のbottomが画面のcenterに来た時にend
      scrub: true, //スクロール量に合わせてアニメーションが進む設定
    }
  });

  gsap.from('.event .pic_fireworks', {
    scale: 1.05,
    duration: 10,
    opacity: 0,
    backgroundColor: '#eeeeee',
    scrollTrigger: {
      trigger: '.pic_fireworks', //アニメーションとなるトリガーとなる要素
      start: 'top center',  //トリガー要素のtopが画面のcenterに来た時にstart
      // end: 'bottom center',  //トリガー要素のtopが画面のcenterに来た時にstart
      end: '+=100', //トリガー要素のbottomが画面のcenterに来た時にend
      scrub: true, //スクロール量に合わせてアニメーションが進む設定
    }
  });



  gsap.to('.main_box_anim3', {
    duration: 10,
    backgroundColor: '#1a1c2d',
    rotation: 0,
    opacity: 0,
    scale: 3,
    scrollTrigger: {
      trigger: '.main_box_anim3', //アニメーションとなるトリガーとなる要素
      start: 'center center',  //トリガー要素のtopが画面のcenterに来た時にstart
      end: '+=350', //アニメーションが開始位置から1000pxスクロールしたところで終わる
      pin: true, //トリガー要素を固定する設定
      scrub: true //スクロール量に合わせてアニメーションが進む設定
    }
  });

  gsap.from('.swiper', {
    scale: 1.05,
    duration: 10,
    opacity: 0,
    scrollTrigger: {
      trigger: '.facility', //アニメーションとなるトリガーとなる要素
      start: 'top center',  //トリガー要素のtopが画面のcenterに来た時にstart
      end: 'bottom center', //トリガー要素のbottomが画面のcenterに来た時にend
      scrub: true, //スクロール量に合わせてアニメーションが進む設定
    }
  });

  gsap.to('.main_box_right_anim4', {
    duration: 10,
    backgroundColor: '#141628',
    rotation: 0,
    opacity: 0,
    scale: 3,
    scrollTrigger: {
      trigger: '.main_box_right_anim4', //アニメーションとなるトリガーとなる要素
      start: 'center center',  //トリガー要素のtopが画面のcenterに来た時にstart
      end: '+=350', //アニメーションが開始位置から1000pxスクロールしたところで終わる
      pin: true, //トリガー要素を固定する設定
      scrub: true //スクロール量に合わせてアニメーションが進む設定
    }
  });



} else if (window.matchMedia("(max-width: 959px)").matches) {
  
  gsap.to('.main_box_anim1', {
    duration: 10,
    backgroundColor: '#1e1f2e',
    rotation: 0,
    opacity: 0,
    scale: 3,
    scrollTrigger: {
      trigger: '.news', //アニメーションとなるトリガーとなる要素
      start: 'top top',  //トリガー要素のtopが画面のcenterに来た時にstart
      end: 'bottom bottom', //アニメーションが開始位置から1000pxスクロールしたところで終わる
      // pin: true, //トリガー要素を固定する設定
      scrub: true //スクロール量に合わせてアニメーションが進む設定
    }
  });

  gsap.from('.event .pic_jazz', {
    scale: 1.05,
    duration: 5,
    opacity: 0,
    backgroundColor: '#eeeeee',
    scrollTrigger: {
      trigger: '.event_ttl', //アニメーションとなるトリガーとなる要素
      start: 'top top',  //トリガー要素のtopが画面のcenterに来た時にstart
      end: 'bottom center', //トリガー要素のbottomが画面のcenterに来た時にend
      scrub: true, //スクロール量に合わせてアニメーションが進む設定
    }
  });

  gsap.from('.event .pic_wine', {
    scale: 1.05,
    duration: 5,
    opacity: 0,
    backgroundColor: '#eeeeee',
    scrollTrigger: {
      trigger: '.main_box_right_anim2', //アニメーションとなるトリガーとなる要素
      start: 'center center',  //トリガー要素のtopが画面のcenterに来た時にstart
      end: 'bottom center', //トリガー要素のbottomが画面のcenterに来た時にend
      scrub: true, //スクロール量に合わせてアニメーションが進む設定
    }
  });

  gsap.from('.event .pic_fireworks', {
    scale: 1.05,
    duration: 5,
    opacity: 0,
    backgroundColor: '#eeeeee',
    scrollTrigger: {
      trigger: '.pic_fireworks', //アニメーションとなるトリガーとなる要素
      start: 'top center',  //トリガー要素のtopが画面のcenterに来た時にstart
      end: 'bottom center', //トリガー要素のbottomが画面のcenterに来た時にend
      scrub: true, //スクロール量に合わせてアニメーションが進む設定
    }
  });


  gsap.to('.main_box_right_anim2', {
    duration: 10,
    backgroundColor: '#1c1e2d',
    rotation: 0,
    opacity: 0,
    scale: 3,
    scrollTrigger: {
      trigger: '.main_box_right_anim2', //アニメーションとなるトリガーとなる要素
      start: 'top top',  //トリガー要素のtopが画面のcenterに来た時にstart
      end: 'bottom bottom', //アニメーションが開始位置から1000pxスクロールしたところで終わる
      // pin: true, //トリガー要素を固定する設定
      scrub: true //スクロール量に合わせてアニメーションが進む設定
    }
  });

  gsap.to('.main_box_anim3', {
    duration: 10,
    backgroundColor: '#1a1c2d',
    rotation: 0,
    opacity: 0,
    scale: 3,
    scrollTrigger: {
      trigger: '.main_box_anim3', //アニメーションとなるトリガーとなる要素
      start: 'top center',  //トリガー要素のtopが画面のcenterに来た時にstart
      end: 'bottom bottom', //アニメーションが開始位置から1000pxスクロールしたところで終わる
      pin: false, //トリガー要素を固定する設定
      scrub: true //スクロール量に合わせてアニメーションが進む設定
    }
  });

  gsap.from('.swiper', {
    // scale: 1.05,
    duration: 10,
    opacity: 0,
    scrollTrigger: {
      trigger: '.facility', //アニメーションとなるトリガーとなる要素
      start: 'center center',  //トリガー要素のtopが画面のcenterに来た時にstart
      end: 'bottom center', //トリガー要素のbottomが画面のcenterに来た時にend
      scrub: true, //スクロール量に合わせてアニメーションが進む設定
    }
  });

  gsap.to('.main_box_right_anim4', {
    duration: 10,
    backgroundColor: '#1c1e2d',
    rotation: 0,
    opacity: 0,
    scale: 3,
    scrollTrigger: {
      trigger: '.main_box_right_anim4', //アニメーションとなるトリガーとなる要素
      start: 'top center',  //トリガー要素のtopが画面のcenterに来た時にstart
      end: 'bottom', //アニメーションが開始位置から1000pxスクロールしたところで終わる
      scrub: true //スクロール量に合わせてアニメーションが進む設定
    }
  });


}

});






