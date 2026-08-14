$(document).ready(function() {

  // main 배경 사이즈 조절 애니메이션
  $(window).on('load', function(){
    $('article > .gra').each(function(index){
      const $this = $(this);

      setTimeout(function(){
        $this.addClass('resize');
      }, index * 180);
    });
  });


  // header 버튼 이벤트 
  $('.btn').on('click', function(){
    $('.mnu-list').toggleClass('show');
  });


  // 마우스 따라다니는 인터랙션
  $(document).ready(function() {
      var $round = $('.gra > .round');
      var $gra = $('.gra');

      // 1. 마우스가 .gra 내부로 들어올 때
      $gra.on('mouseenter', function() {
          // 들어올 때는 튕김 효과 클래스를 제거
          $round.removeClass('bouncing');
      });

      // 2. 마우스가 .gra 내부에서 움직일 때만 동작하도록 이벤트 변경
      $gra.on('mousemove', function(e) {
          var graOffset = $gra.offset();
          
          // .gra의 실시간 너비/높이
          var graWidth = $gra.outerWidth();
          var graHeight = $gra.outerHeight();

          // .round의 반지름
          var roundRadiusX = $round.outerWidth() / 2;
          var roundRadiusY = $round.outerHeight() / 2;

          // .gra 내부 기준 마우스 좌표
          var mouseX = e.pageX - graOffset.left;
          var mouseY = e.pageY - graOffset.top;

          // 가동 범위 계산
          var minX = roundRadiusX;
          var maxX = graWidth - roundRadiusX;
          var minY = roundRadiusY;
          var maxY = graHeight - roundRadiusY;

          // 범위를 가두기
          var clampedX = Math.max(minX, Math.min(mouseX, maxX));
          var clampedY = Math.max(minY, Math.min(mouseY, maxY));

          // 좌표 반영
          $round.css({
              left: clampedX + 'px',
              top: clampedY + 'px'
          });
      });

      // 3. ★ 마우스가 .gra 바깥으로 나가는 순간 (핵심 수정)
      $gra.on('mouseleave', function() {
          // 중앙 좌표 (50%, 50%)
          var centerX = $gra.outerWidth() / 2;
          var centerY = $gra.outerHeight() / 2;

          // 튕기는 CSS 효과 클래스 추가
          $round.addClass('bouncing');

          // 정중앙으로 이동
          $round.css({
              left: centerX + 'px',
              top: centerY + 'px'
          });
      });
  });








  // about scroll-font
  $(window).on('scroll', function() {
    var $section = $('.scroll-wrap');
    var $items = $('.scroll-font > li');
    var totalItems = $items.length;

    var sectionTop = $section.offset().top;
    var sectionHeight = $section.outerHeight();
    var windowHeight = $(window).height();
    var scrollTop = $(window).scrollTop();

    var scrollProgress = scrollTop - sectionTop;
    var maxScroll = sectionHeight - windowHeight;

    var percentage = scrollProgress / maxScroll;

    if (scrollTop < sectionTop) {
      $items.removeClass('active');
    } 
    else if (percentage >= 0 && percentage <= 1) {
      
      var currentIndex = Math.floor(percentage * totalItems);
      
      if (currentIndex >= totalItems) {
        currentIndex = totalItems - 1;
      }

      $items.each(function(index) {
        if (index <= currentIndex) {
          $(this).addClass('active');
        } else {
          $(this).removeClass('active');
        }
      });
    } 
    else if (percentage > 1) {
      $items.addClass('active');
    }
  });



});