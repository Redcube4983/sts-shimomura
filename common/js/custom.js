$(function () {

  function setIndexH1() {
    const img = $('.indexH1 .img img')[0];
    if (!img) return;

    const h = img.getBoundingClientRect().height;
    if (h > 0) {
      $('.indexH1').css('height', h + 'px');
    }
  }

  function setSubH1() {
    const img = $('.subH1 .img img')[0];
    if (!img) return;

    const h = img.getBoundingClientRect().height;
    if (h > 0) {
      $('.subH1').css('height', h + 'px');
    }
  }

  // DOM直後 + 1フレーム待ち
  requestAnimationFrame(setIndexH1);
  requestAnimationFrame(setSubH1);

  // リサイズ対応
  $(window).on('resize', function () {
    setIndexH1();
    setSubH1();
  });

});

// ボタン透過
$(function(){
  $(".alpha").hover(function(){
	$(this).fadeTo("normal", 0.5);
  },function(){
	$(this).fadeTo("normal", 1.0);
  });
});

let scrollPos = 0;
jQuery(function ($) {
  $('.js-sp-btnMenu').on('click', function () {
    const $html = $('html');
    const $body = $('body');
    $('.l-nav').toggleClass('is-open').slideToggle(500);
    $('.l-header__menu-btn').toggleClass('is-open');
    if ($html.hasClass('is-fixed')) {
        $html.removeClass('is-fixed');
        $body.css('top', '');
        window.scrollTo(0, scrollPos);
    } else {
        scrollPos = window.pageYOffset;
        $body.css('top', -scrollPos + 'px');
        $html.addClass('is-fixed');
    }
	if (
    $('.l-header__menu-btn').hasClass('is-open')) {
		$('.l-header__menu-label').html('close');
    $('.l-nav').addClass('is-open');
     
	} else {
		$('body').css('overflow', 'auto'); // ← スクロール復帰
		$('.l-header__menu-label').html('MENU');
    $('.l-nav').removeClass('is-open');
	}
  });
});
$(window).on('load resize', function () {
  const $html = $('html');
  const $body = $('body');
  $('.l-navList__item-title-arrow').off();
  $('.l-footer__nav-title-arrow').off();
  $('.gnav__list__inner').off();
  if (window.matchMedia('(max-width:1023px)').matches) {
   // SPの処理
   if ($('.js-sp-btnMenu').hasClass("is-open")) {
      //open表示中の場合
      // 既に固定中なら pageYOffset は 0 になっているため、保存済みの位置を上書きしない
      // （スマホでアドレスバーの伸縮による resize が起きるとページ先頭に戻ってしまう不具合の対策）
      if (!$html.hasClass('is-fixed')) {
        scrollPos = window.pageYOffset;
        $body.css('top', -scrollPos + 'px');
        $html.addClass('is-fixed');
      }
        
    } else {
      //open非表示の場合
      $html.removeClass('is-fixed');
      $body.css('top', '');
      
    }
   // サブメニュー開閉
    $('.l-navList__item-title-arrow').on('click', function () {
      const $btn = $(this);
      const $item = $btn.closest('.gnav__list__inner');
      $item.toggleClass('is-open');
      $btn.toggleClass('is-open');
      const $submenu = $item.find('.gnav__child');
      $submenu.slideToggle(500).css('display', 'flex');
    });
    if ($('.l-l-navList__item-title-arrow').hasClass('is-open')) {
      $(this).parent('.l-navList__item-title-area').next('.gnav__child').css('display', 'flex');
    } else {
      $(this).parent('.l-navList__item-title-area').next('.gnav__child').css('display', '');
    }
    // フッターアコーディオン開閉
    // SP 表示
    $('.l-footer__nav-title-arrow').on('click', function () {
      const $arrow = $(this);
      const $titleArea = $arrow.closest('.l-footer__nav-title-area');
      const $targetList = $titleArea.next('.l-footer__nav-list');

      $targetList.slideToggle(500);
      $arrow.toggleClass('is-open');
    });

  } else if (window.matchMedia('(min-width:1024px)').matches) {
    // PCの処理
    var ua = navigator.userAgent;
    if (ua.indexOf('iPhone') > 0 || ua.indexOf('Android') > 0 && ua.indexOf('Mobile') > 0) {
      // スマートフォン用コード
    

    } else if (ua.indexOf('iPad') > 0 || ua.indexOf('Android') > 0) {
      // タブレット用コード
     

    } else {
      // PC用コード
        if (
          $('.js-sp-btnMenu').hasClass("is-open")) {
        //open表示中の場合
          $html.removeClass('is-fixed');
          $body.css('top', '');
          window.scrollTo(0, scrollPos);
          $('.l-navList__item-title-arrow').removeClass('is-open');
          $('.gnav__child').removeClass('is-open').css('display', '');
        } else {

        }
       // PC 表示
	   if ($('.gnav__list__inner').hasClass('is-open')) {
			$('.gnav__list__inner').removeClass('is-open')
			$('.gnav__list__inner__title-area').find('.l-navList__item-title-arrow').removeClass('is-open');
			$('.gnav__child').removeClass('is-open').slideUp(500).css('display', '');
		} else {
			
	    }
	  let hoverTimer;

      $('.gnav__list__inner').on('mouseenter', function () {
        const $item = $(this);
        const $submenu = $item.find('.gnav__child');
        const $link = $item.find('.gnav__link');

        // 他メニューを即閉じ
        $('.gnav__list__inner').not($item).each(function () {
          const $other = $(this);
          $other.removeClass('is-open');
          $other.find('.c-btn__arrow').removeClass('is-open');
          $other.find('.gnav__child')
            .stop(true, true)
            .fadeOut(0)
            .removeClass('is-open');
        });

        // タイマー開始（0.5秒後に開く）
        hoverTimer = setTimeout(function () {
          $item.addClass('is-open');
          $item.find('.c-btn__arrow').addClass('is-open');
          $link.addClass('is-open');

          $link.css({ display: 'flex', visibility: 'visible' });

          $submenu
            .stop(true, true)
            .slideDown(300)
            .css({ display: 'flex', visibility: 'visible' })
            .addClass('is-open');

        }, 200); // ←ここが遅延
      });

      $('.gnav__list__inner').on('mouseleave', function () {
        const $item = $(this);
        const $submenu = $item.find('.gnav__child');
        const $link = $item.find('.gnav__link');

        // タイマーキャンセル（これ重要）
        clearTimeout(hoverTimer);

        $item.removeClass('is-open');
        $item.find('.c-btn__arrow').removeClass('is-open');
        $link.removeClass('is-open');

        $submenu
          .stop(true, true)
          .slideUp(200)
          .removeClass('is-open');
      }); 
    }
  }
});

// ページ読込遅延
$(function() {
    var fadeSpeed = 600;
    $('#pages .indexH1')
        .css({opacity: '0.0'})
        .animate({opacity: '1'}, fadeSpeed);
});
$(function() {
    var fadeSpeed = 600;
    $('#pages .subH1')
        .css({opacity: '0.0'})
        .animate({opacity: '1'}, fadeSpeed);
});
$(function() {
    var fadeSpeed = 800;
    $('#pageContents')
        .css({opacity: '0.0'})
        .animate({opacity: '1'}, fadeSpeed);
});

$(function() {
    var fadeSpeed = 800;
    $('#sideBar')
        .css({opacity: '0.0'})
        .animate({opacity: '1'}, fadeSpeed);
});
$(function() {
    var fadeSpeed = 800;
    $('.swiper')
        .css({opacity: '0.0'})
        .animate({opacity: '1'}, fadeSpeed);
});
$(function() {
    var fadeSpeed = 800;
    $('#linkBlock')
        .css({opacity: '0.0'})
        .animate({opacity: '1'}, fadeSpeed);
});
$(function() {
    var fadeSpeed = 800;
    $('.breadcrumbs')
        .css({opacity: '0.0'})
        .animate({opacity: '1'}, fadeSpeed);
});
$(function() {
    var fadeSpeed = 2000;
    $('#topContent')
        .css({opacity: '0.0'})
        .animate({opacity: '1'}, fadeSpeed);
});


//$(function(){
  // 1回目のアクセス
  //$("#loadingLayer").css("display","none");
    //$("#loadingLayer").css("display","block");
    //setTimeout(function() {
			//$('#loadingLayer').fadeOut(400);
		//}, 1800);

//});

$(window).on('load', function(){

  // 1回目のアクセス
  $("#loadingLayer").css("display","none");

  if (jQuery.cookie("access") == undefined) {

    // 初回アクセス時
    jQuery.cookie("access", "once", { path: '/' });

    $("#loadingLayer").css("display","block");
    $("#loadingLayer #box").css("background-color","rgba(38,142,234,.95)");
    $(".loading-text").css("display","flex");
    setTimeout(function() {
      $('#loadingLayer').fadeOut(400);
    }, 1800);

  } else {

    // 2回目以降
    $("#loadingLayer").css("display","none");
    $("#loadingLayer #box").css("background-color","transparent");
    $('html').addClass('is-hidden');
    $(".loading-text").css("display","none");
  }

});

