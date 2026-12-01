// このスクリプトと同じフォルダの permission_cookie.txt を読み込む（テーマのフォルダ名に依存しない）
var permissionCookieTxt = (function () {
	var s = document.currentScript;
	return s && s.src ?
		s.src.replace(/[^\/?#]*([?#].*)?$/, 'permission_cookie.txt') :
		'/wp-content/themes/shimomura/common/js/permission_cookie.txt';
})();

$(function(){
	var myXml = new XMLHttpRequest();
	myXml.onreadystatechange = function() {
		if ((myXml.readyState === 4) && (myXml.status === 200)) {
			if (!jQuery.cookie('shimomura') || jQuery.cookie('shimomura') == '0') {
				let elem = document.getElementsByTagName('body');
				elem[0].insertAdjacentHTML('beforeend', myXml.responseText);
				$('.cookiebox').css({ display:'flex', opacity:0, bottom:'-50px' }).animate({ opacity:1, bottom: 0 });
				$('.cookiebox-btn').on('click', function(){
					jQuery.cookie('shimomura', 1, {expires: 180, path: '/'});
					$('.cookiebox').animate({ opacity:0, bottom:'-50px'}, 'normal', 'linear', function(){
						$(this).hide();
					});
					$('.l-footer').css({ 'padding-bottom': '0' });
				});
			}
			$('.cookiebox-btn-remove').on('click', function(){
				// 使用中の jquery.cookie.js には $.removeCookie が無いため、null 指定で削除する
				jQuery.cookie('shimomura', null, {path: '/'});
				$('.cookiebox').animate({ opacity:0, bottom:'-50px'}, 'normal', 'linear', function(){
					$(this).hide();
				});
				$('.l-footer').css({ 'padding-bottom': '0', });
			});
			if(!($('.cookiebox').css('display') == 'none')){
				let cookiebox_height = $('.cookiebox').innerHeight();
				$('.l-footer').css({ 'padding-bottom': cookiebox_height + 'px' });
			}
		}
	}
	myXml.open("GET", permissionCookieTxt, true);
	myXml.send();
});
