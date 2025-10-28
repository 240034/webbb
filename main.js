$(document).ready(function () {

  // PART 1: 
  $('#changeBtn').click(function () {
    $('#text1').css('color', '#4b2e2e'); // ID selector
    $('.text2').css('background', '#d1b89f'); // Class selector
    $('p').css('font-weight', 'bold'); // Tag selector
  });

  // PART 2: 

// Hide/Show/Toggle
$('#hideBtn').click(function () {
  $('#textToggle').hide();
});
$('#showBtn').click(function () {
  $('#textToggle').show();
});
$('#toggleBtn').click(function () {
  $('#textToggle').toggle();
});

// Fade effects
$('#fadeOutBtn').click(function () {
  $('#fadeImg').fadeOut();
});
$('#fadeInBtn').click(function () {
  $('#fadeImg').fadeIn();
});
$('#fadeToggleBtn').click(function () {
  $('#fadeImg').fadeToggle();
});

// Slide effects
$('#slideBtn').click(function () {
  $('#slidePanel').slideToggle();
});

// PART 3: 

// Add / Remove list items
let count = 3;
$('#addBook').click(function () {
  $('#bookList').append(`<li class="list-group-item">New Book ${count}</li>`);
  count++;
});
$('#removeBook').click(function () {
  $('#bookList li:last-child').remove();
});

// Change image attribute
$('#changeImg').click(function () {
  $('#bookImg').attr('src', 'contact.jpg');
});

// Form live update
$('#nameInput').on('input', function () {
  $('#nameOutput').text($(this).val());
});

// PART 4:
$('#animateBtn').click(function () {
  $('#animateBox')
    .animate({ left: '200px' }, 500)
    .animate({ top: '100px' }, 500)
    .animate({ opacity: 0.5 }, 500)
    .animate({ left: '0px', top: '0px', opacity: 1 }, 500);
});

// PART 5: Mini Project — Image Gallery
$('.thumb').click(function () {
  $('#fullImage').attr('src', $(this).attr('src'));
  $('#fullImageContainer').fadeIn();
});

$('#closeBtn').click(function () {
  $('#fullImageContainer').fadeOut();
});


});
