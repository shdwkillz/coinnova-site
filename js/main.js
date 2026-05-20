/* =================================
------------------------------------
	Cryptocurrency - Landing Page Template
	Version: 1.0
 ------------------------------------ 
 ====================================*/


'use strict';


$(window).on('load', function() {
	/*------------------
		Preloder
	--------------------*/
	$(".loader").fadeOut(); 
	$("#preloder").delay(400).fadeOut("slow");

});

(function($) {

	/*------------------
		Navigation
	--------------------*/
	$('.responsive-bar').on('click', function(event) {
		$('.main-menu').slideToggle(400);
		event.preventDefault();
	});


	/*------------------
		Background set
	--------------------*/
	$('.set-bg').each(function() {
		var bg = $(this).data('setbg');
		$(this).css('background-image', 'url(' + bg + ')');
	});

	
	/*------------------
		Review
	--------------------*/
	var review_meta = $(".review-meta-slider");
    var review_text = $(".review-text-slider");


    review_text.on('changed.owl.carousel', function(event) {
		review_meta.trigger('next.owl.carousel');
	});

	review_meta.owlCarousel({
		loop: true,
		nav: false,
		dots: true,
		items: 3,
		center: true,
		margin: 20,
		autoplay: true,
		mouseDrag: false,
	});


	review_text.owlCarousel({
		loop: true,
		nav: true,
		dots: false,
		items: 1,
		margin: 20,
		autoplay: true,
		navText: ['<i class="ti-angle-left"><i>', '<i class="ti-angle-right"><i>'],
		animateOut: 'fadeOutDown',
    	animateIn: 'fadeInDown',
	});



	 /*------------------
		Contact Form
	--------------------*/
    $(".check-form").focus(function () {
        $(this).next("span").addClass("active");
    });
    $(".check-form").blur(function () {
        if ($(this).val() === "") {
            $(this).next("span").removeClass("active");
        }
    });

    /*------------------
        Smooth Scroll
    --------------------*/
    $('.main-menu a[href^="#"]').on('click', function(event) {
        event.preventDefault();
        var target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 70
            }, 600);
        }
    });

    /*------------------
        Form Handling
    --------------------*/
    function showSuccess(form, message) {
        var successEl = $('<div class="form-success">' + message + '</div>');
        form.find('.form-success').remove();
        form.prepend(successEl);
        setTimeout(function() {
            successEl.fadeOut(400, function() {
                $(this).remove();
            });
        }, 4500);
    }

    $(".hero-subscribe-from, .newsletter-form, .widget-subscribe-from, .contact-form, .comment-form").on('submit', function(event) {
        event.preventDefault();
        var form = $(this);
        var message = 'Thanks! Your request has been received. We will follow up shortly.';
        if (form.hasClass('newsletter-form') || form.hasClass('widget-subscribe-from')) {
            message = 'Thank you! You are subscribed to the CoinNova newsletter.';
        } else if (form.hasClass('contact-form')) {
            message = 'Thanks for contacting CoinNova. Our team will be in touch soon.';
        } else if (form.hasClass('comment-form')) {
            message = 'Your comment has been sent and is awaiting review.';
        }
        showSuccess(form, message);
        form[0].reset();
    });
