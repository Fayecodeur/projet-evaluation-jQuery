$(document).ready(function () {
  // Ajouter une image
  $(".btn-ajouter").click(function () {
    let url = $(".input-url").val().trim();
    if (url !== "") {
      let img = $("<img>").attr("src", url);
      $(".galerie").append(img);
      $(".input-url").val("");
    }
  });

  // Clic simple : sélection
  $(".galerie").on("click", "img", function () {
    $(this).toggleClass("selected");
  });

  // Double-clic : supprimer avec effet
  $(".galerie").on("dblclick", "img", function () {
    $(this).fadeOut(300, function () {
      $(this).remove();
    });
  });

  // Hover : changer opacité
  $(".galerie")
    .on("mouseenter", "img", function () {
      $(this).css("opacity", "0.7");
    })
    .on("mouseleave", "img", function () {
      $(this).css("opacity", "1");
    });

  // Cacher / afficher la galerie
  $(".btn-cacher").click(function () {
    $(".galerie").slideUp();
  });
  $(".btn-afficher").click(function () {
    $(".galerie").slideDown();
  });

  // Changer le fond
  $(".btn-fond").click(function () {
    $(".galerie").css("background-color", "#e5f7ff");
  });
});
