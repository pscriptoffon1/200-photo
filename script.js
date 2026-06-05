function firstAnimation() {

    setTimeout(() => {
        $('.p1').animate({ width: '380px', height: '310px' }, 1000);
        $('.p4').animate({ top: '160px' }, 1000);
        $('.p3').animate({ left: '260px' }, 1000);
    }, 1000);

    setTimeout(() => {
        $('.p2').animate({ left: '260px' }, 1000);
        $('.p33').animate({ top: '-160px' }, 1000);
        $('.p100').animate({ top: '-160px' }, 1000);
    }, 1200);

    setTimeout(() => {
        $('.p5').animate({ top: '160px' }, 1000);
    }, 1500);

    setTimeout(() => {
        $('.p44, .p111').animate({ top: '-160px' }, 1000);
    }, 1000);

    // возврат
    setTimeout(function () {
        $('.p1').animate({ width: '100%', height: '150px' }, 1000);
        $('.p4, .p5, .p33, .p44, .p100, .p111').animate({ top: '0px' }, 1000);
        $('.p2, .p3').animate({ left: '0px' }, 1000);
    }, 3000);
}


//2

function secondAnimation() {

    // старт второй анимации
    $('.p4').animate({
        width: '380px',
        height: '310px'
    }, 1000);

    setTimeout(() => {
        $('.p7').animate({ top: '160px' }, 1000);
        $('.p6').animate({ left: '130px' }, 1000);

        $('.p5').animate({
            left: '-520px',
            top: '160px'
        }, 1000);

        $('.p100, .p111').animate({
            left: '-520px',
            top: '-320px'
        }, 1000);

    }, 1000);

    // 🔙 ВОЗВРАТ второго этапа
    setTimeout(() => {
        $('.p4').animate({
            width: '100%',
            height: '150px'
        }, 1000);

        $('.p7').animate({ top: '0px' }, 1000);
        $('.p6').animate({ left: '0px' }, 1000);

        $('.p5').animate({
            left: '0px',
            top: '0px'
        }, 1000);

        $('.p100, .p111').animate({
            left: '0px',
            top: '0px'
        }, 1000);

    }, 3000); // время после старта второй анимации
}



// первый этап
$('.p1').one('click', function () {
    firstAnimation();
});

// второй этап (после возврата)
$('.p4').one('click', function () {
    secondAnimation();
});