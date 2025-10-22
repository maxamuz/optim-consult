(function ($) {
  var left = 0,
    tO,
    width;
  var table1;
  var speed = 100;

  function Loading() {
    $(".inList").css("left", 0);
    table1 = $(".inList");
    width = table1.width();
    $(".inList td").clone(true).insertAfter(".inList td:last");
    tO = setInterval(function () {
      Moving();
    }, speed);
  }
  function Moving() {
    left -= 2;
    table1.css("left", left);
    if (left <= -width) {
      left = 0;
    }
  }

  function stop(a) {
    var el = $("#block-block-3 .partnerLabel");
    var w;
    var td = a;
    a = $(a);
    if (tO) {
      clearInterval(tO);
      tO = false;
      el.css("opacity", 0.2);
      a.css("opacity", 1);
      var position = a.position();
      var right = 0;
      w = a.width();
      var posLeft = position.left;
      if (posLeft + left + w > 660) {
        right = w + 309;
        $("span", a).addClass("right");
      } else {
        $("span", a).removeClass("right");
      }
      $("span", a).css({
        display: "block",
        left: posLeft + w + 5 - right,
      });
      if ($.browser.mozilla) {
        $("span", a).css({ left: posLeft + left + w + 5 - right, top: 38 });
      }
      if ($.browser.opera) {
        $("span", a).css({ left: posLeft + w + 5 - right });
      }
      if ($.browser.safari) {
        $("span", a).css({ top: 24 });
      }
    } else {
      tO = setInterval(function () {
        Moving();
      }, speed);
      $("span", a).css({
        display: "none",
        left: 0,
      });
      el.css("opacity", 1);
    }
    a.toggleClass("hover");
  }

  Drupal.behaviors.chinaoptim_logos_slider = {
    attach: function (context, settings) {
      $("#block-block-3", context).once(function () {
        Loading();
        $(".partnerLabel").mouseover(function () {
          stop(this);
        });
        $(".partnerLabel").mouseout(function () {
          stop(this);
        });
      });
    },
  };

  Drupal.behaviors.chinaoptim_opages_in_fancybox = {
    attach: function (context, settings) {
      $("body", context).once(function () {
        $(".load-on-fancy").click(function () {
          var $href = $(this).attr("href");
          var $width = $(this).attr("data-width");
          var $height = $(this).attr("data-height");
          if ($href == "") {
            return false;
          }
          $.fancybox.showLoading();
          $.get($href, function (data) {
            var content = $(
              "#block-system-main > .content .field-name-body .field-item",
              data
            );
            $.fancybox({
              content: content,
              minWidth: $width,
              minHeight: $height,
            });
          });
          return false;
        });
      });
    },
  };
})(jQuery);

// Добавляем кнопку Сернуть и Развернуть для ограничения контента на старнице https://www.optim-consult.com/press-center/publications

(function ($) {
  $(document).ready(function () {
    // Проверяем адрес страницы
    if (
      window.location.href !==
      "https://www.optim-consult.com/press-center/publications"
    ) {
      // Если мы находимся не на нужной странице,
      // удаляем класс expandable-content у соответствующих элементов
      $(".expandable-content").removeClass("expandable-content");
    } else {
      // Если страница правильная, выполняем основную логику

      // Для каждого блока с контентом
      $(".expandable-content").each(function () {
        var $block = $(this);
        var $content = $block.children();

        // Проверяем, нужно ли обрезать контент
        if ($block[0].scrollHeight > $block.outerHeight()) {
          // Добавляем кнопку
          $block.after('<button class="expand-toggle">Развернуть ▼</button>');
        }
      });

      // Обработчик клика на кнопку
      $(document).on("click", ".expand-toggle", function () {
        var $btn = $(this);
        var $block = $btn.prev(".expandable-content");

        // Переключаем состояние
        $block.toggleClass("expanded");

        // Меняем текст кнопки
        $btn.text($block.hasClass("expanded") ? "Свернуть ▲" : "Развернуть ▼");
      });
    }
  });
})(jQuery);

// Мобильное меню

document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.querySelector(".buttom-top-menu");
  const mainMenu = document.querySelector(".menu");
  const navigation = document.getElementById("navigation"); // Получаем контейнер

  // --- Функция для установки высоты контейнера ---
  function setNavigationHeight(height) {
    if (navigation) {
      navigation.style.height = height;
    }
  }

  // --- Установка начальной высоты при загрузке страницы ---
  setNavigationHeight("34px");

  if (menuButton && mainMenu) {
    // --- Добавляем кнопку "Закрыть" ---
    const closeBtn = document.createElement("a");
    closeBtn.href = "#";
    closeBtn.className = "menu-close-btn";
    closeBtn.textContent = "✖";
    closeBtn.style.display = "none";
    closeBtn.style.position = "absolute";
    closeBtn.style.top = "2px";
    closeBtn.style.right = "8px";
    closeBtn.style.fontSize = "24px";
    closeBtn.style.color = "rgb(176, 32, 72)";
    closeBtn.style.textDecoration = "none";

    mainMenu.parentNode.insertBefore(closeBtn, mainMenu);

    // --- Открытие меню ---
    menuButton.addEventListener("click", function (e) {
      e.preventDefault();
      mainMenu.style.display = "block";
      closeBtn.style.display = "flex";
      menuButton.style.display = "none";
      setNavigationHeight("100px");
    });

    // --- Закрытие по кнопке "Закрыть" ---
    closeBtn.addEventListener("click", function (e) {
      e.preventDefault();
      mainMenu.style.display = "none";
      closeBtn.style.display = "none";
      menuButton.style.display = "block";
      setNavigationHeight("34px");
    });

    // --- Закрытие по клику вне меню ---
    document.addEventListener("click", function (e) {
      const target = e.target;

      if (
        target !== menuButton &&
        target !== closeBtn &&
        !mainMenu.contains(target)
      ) {
        mainMenu.style.display = "none";
        closeBtn.style.display = "none";
        menuButton.style.display = "block";
        setNavigationHeight("34px");
      }
    });
  }
});