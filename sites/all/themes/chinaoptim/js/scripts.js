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

// (function ($) {
//   $(document).ready(function () {
//     // Проверяем адрес страницы
//     if (
//       window.location.href !==
//       "https://www.optim-consult.com/press-center/publications"
//     ) {
//       // Если мы находимся не на нужной странице,
//       // удаляем класс expandable-content у соответствующих элементов
//       $(".expandable-content").removeClass("expandable-content");
//     } else {
//       // Если страница правильная, выполняем основную логику

//       // Для каждого блока с контентом
//       $(".expandable-content").each(function () {
//         var $block = $(this);
//         var $content = $block.children();

//         // Проверяем, нужно ли обрезать контент
//         if ($block[0].scrollHeight > $block.outerHeight()) {
//           // Добавляем кнопку
//           $block.after('<button class="expand-toggle">Развернуть ▼</button>');
//         }
//       });

//       // Обработчик клика на кнопку
//       $(document).on("click", ".expand-toggle", function () {
//         var $btn = $(this);
//         var $block = $btn.prev(".expandable-content");

//         // Переключаем состояние
//         $block.toggleClass("expanded");

//         // Меняем текст кнопки
//         $btn.text($block.hasClass("expanded") ? "Свернуть ▲" : "Развернуть ▼");
//       });
//     }
//   });
// })(jQuery);

// Пагинация для страницы - https://www.optim-consult.com/press-center/publications

(function ($) {
  $(document).ready(function () {
    // Проверяем адрес страницы *строго*
    if (window.location.pathname !== "/press-center/publications") {
      // Если мы находимся не на нужной странице, выходим из функции
      return;
    }

    console.log("Скрипт пагинации запущен на правильной странице.");

    // --- Настройки пагинации ---
    const itemsPerPage = 15; // Количество публикаций на странице
    // --- /Настройки ---

    // Находим КОНКРЕТНЫЙ контейнер с публикациями по УТОЧНЁННОМУ селектору
    // Основываясь на предоставленном фрагменте HTML:
    // <div class="content">
    //   <div class="expandable-content"> <!-- Этот класс был от предыдущей попытки -->
    //     <div class="field field-name-body ...">
    //       <div class="field-items">
    //         <div class="field-item even">
    //           <ul class="smi-list">
    //             <li>Публикация 1</li>
    //             <li>Публикация 2</li>
    //             ...
    //           </ul>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </div>
    // Мы будем искать <ul class="smi-list">, внутри которого находятся <li>
    const $container = $('.field-item.even .smi-list'); // Это контейнер с <li>

    if ($container.length === 0) {
        console.error("Контейнер с публикациями (.field-item.even .smi-list) не найден на странице /press-center/publications.");
        // Попробуем альтернативный селектор, если .field-item.even не всегда используется
        // Например, просто .smi-list, но будем осторожны, чтобы не зацепить другие списки
        // const $container = $('.smi-list'); // Использовать с осторожностью
        // if ($container.length === 0) {
        //     console.error("Контейнер с публикациями (.smi-list) не найден на странице /press-center/publications.");
        //     return; // Выходим, если контейнер не найден
        // }
        return; // Выходим, если основной селектор не сработал
    }

    console.log("Контейнер с публикациями (.field-item.even .smi-list) найден. Начинаю пагинацию.");

    // Находим все элементы публикаций (теперь это <li>) ВНУТРИ этого конкретного контейнера
    const $allItems = $container.find('li');
    const totalItems = $allItems.length;

    if (totalItems === 0) {
        console.log("Публикации (li элементы) внутри .field-item.even .smi-list не найдены.");
        return;
    }

    console.log("Найдено публикаций для пагинации:", totalItems);

    // Рассчитываем количество страниц
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    // Инициализируем текущую страницу
    let currentPage = 1;

    // Функция для отображения публикаций на определенной странице
    function showPage(pageNum) {
      // Рассчитываем индексы для отображения
      const startIndex = (pageNum - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;

      // Скрываем все публикации ВНУТРИ $container
      $allItems.hide();

      // Показываем публикации для текущей страницы
      $allItems.slice(startIndex, endIndex).show();

      // Обновляем активную страницу
      currentPage = pageNum;

      // Обновляем кнопки пагинации
      updatePaginationButtons();
    }

    // Функция для обновления состояния кнопок пагинации
    function updatePaginationButtons() {
      // Обновляем кнопку "Назад"
      $('#prev-page').prop('disabled', currentPage === 1);

      // Обновляем кнопку "Вперед"
      $('#next-page').prop('disabled', currentPage === totalPages);

      // Обновляем номера страниц
      const $pageNumbersContainer = $('#page-numbers');
      $pageNumbersContainer.empty(); // Очищаем контейнер

      // Определяем диапазон номеров страниц для отображения (например, 3 до и 3 после текущей)
      const maxVisiblePages = 3; // Общее количество видимых номеров страниц (нечетное)
      let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
      let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

      // Корректируем startPage, если endPage приблизился к totalPages
      if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
      }

      // Если начальная страница больше 1, добавляем кнопку "1" и "..."
      if (startPage > 1) {
        $pageNumbersContainer.append(`<span class="page-num" data-page="1">1</span>`);
        // if (startPage > 2) {
        //   $pageNumbersContainer.append(`<span class="page-num disabled">...</span>`);
        // }
      }

      // Добавляем номера страниц в диапазоне
      for (let i = startPage; i <= endPage; i++) {
        const activeClass = i === currentPage ? ' active' : '';
        $pageNumbersContainer.append(`<span class="page-num${activeClass}" data-page="${i}">${i}</span>`);
      }

      // Если конечная страница меньше totalPages, добавляем "..." и totalPages
      if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
          $pageNumbersContainer.append(`<span class="page-num disabled">...</span>`);
        }
        $pageNumbersContainer.append(`<span class="page-num" data-page="${totalPages}">${totalPages}</span>`);
      }
    }


    // Инициализация: показываем первую страницу
    showPage(currentPage);

    // Показываем контейнер пагинации (убираем style="display: none;")
    $('#publications-pagination').show();

    // Обработчик клика на кнопку "Назад"
    $('#prev-page').on('click', function() {
      if (currentPage > 1) {
        showPage(currentPage - 1);
        // Прокручиваем к началу КОНТЕЙНЕРА с публикациями (там где $container)
        $([document.documentElement, document.body]).animate({
            scrollTop: $container.offset().top - 100 // Отступ сверху (например, высота фиксированного меню)
        }, 500);
      }
    });

    // Обработчик клика на кнопку "Вперед"
    $('#next-page').on('click', function() {
      if (currentPage < totalPages) {
        showPage(currentPage + 1);
        // Прокручиваем к началу КОНТЕЙНЕРА с публикациями (там где $container)
         $([document.documentElement, document.body]).animate({
            scrollTop: $container.offset().top - 100 // Отступ сверху
        }, 500);
      }
    });

    // Обработчик клика на номер страницы (используем делегирование событий)
    $(document).on('click', '#page-numbers .page-num:not(.disabled)', function() {
      const pageNum = parseInt($(this).data('page'));
      if (!isNaN(pageNum) && pageNum !== currentPage && pageNum >= 1 && pageNum <= totalPages) {
        showPage(pageNum);
        // Прокручиваем к началу КОНТЕЙНЕРА с публикациями (там где $container)
         $([document.documentElement, document.body]).animate({
            scrollTop: $container.offset().top - 100 // Отступ сверху
        }, 500);
      }
    });

  });
})(jQuery);

// Мобильное меню

document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.querySelector(".buttom-top-menu");
  const mainMenu = document.querySelector(".menu");
  const navigation = document.getElementById("navigation");

  if (menuButton && mainMenu) {
    // --- Создаём попап ---
    const popup = document.createElement("div");
    popup.className = "menu-popup";
    popup.style.display = "none";
    popup.style.position = "fixed";
    popup.style.top = "50%";
    popup.style.left = "50%";
    popup.style.transform = "translate(-50%, -50%)";
    popup.style.width = "90%";
    popup.style.maxWidth = "400px";
    popup.style.background = "#fff";
    popup.style.zIndex = "1000";
    popup.style.padding = "20px";
    popup.style.boxShadow = "0 10px 30px rgba(0,0,0,0.2)";
    popup.style.borderRadius = "1px";
    popup.style.maxHeight = "90vh";
    popup.style.overflowY = "auto";

    // Копируем меню в попап
    popup.appendChild(mainMenu.cloneNode(true));

    // --- Создаём оверлей ---
    const overlay = document.createElement("div");
    overlay.className = "menu-overlay";
    overlay.style.display = "none";
    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.backgroundColor = "rgba(0, 0, 0, 0.6)";
    overlay.style.zIndex = "999";
    overlay.style.backdropFilter = "blur(2px)";

    // Добавляем попап и оверлей в body
    document.body.appendChild(overlay);
    document.body.appendChild(popup);

    // --- Функция: установка высоты #navigation ---
    function setNavigationHeight(height) {
      if (navigation) {
        navigation.style.height = height;
      }
    }

    // --- Установка начальной высоты при загрузке ---
    setNavigationHeight("34px");

    // --- Открытие попапа ---
    menuButton.addEventListener("click", function (e) {
      e.preventDefault();
      popup.style.display = "block";
      overlay.style.display = "block";
      menuButton.style.display = "none";
      setNavigationHeight("90px");
    });

    // --- Закрытие по оверлею ---
    overlay.addEventListener("click", function () {
      popup.style.display = "none";
      overlay.style.display = "none";
      menuButton.style.display = "block";
      setNavigationHeight("34px");
    });

    // --- Добавляем кнопку "Закрыть" в попап ---
    const closeBtn = document.createElement("a");
    closeBtn.href = "#";
    closeBtn.className = "menu-close-btn";
    closeBtn.textContent = "✖";
    closeBtn.style.position = "absolute";
    closeBtn.style.top = "10px";
    closeBtn.style.right = "10px";
    closeBtn.style.fontSize = "24px";
    closeBtn.style.color = "rgb(176, 32, 72)";
    closeBtn.style.textDecoration = "none";

    popup.appendChild(closeBtn);

    // --- Закрытие по кнопке "Закрыть" ---
    closeBtn.addEventListener("click", function (e) {
      e.preventDefault();
      popup.style.display = "none";
      overlay.style.display = "none";
      menuButton.style.display = "block";
      setNavigationHeight("34px");
    });

    // --- Закрытие по Esc ---
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        popup.style.display = "none";
        overlay.style.display = "none";
        menuButton.style.display = "block";
        setNavigationHeight("34px");
      }
    });
  }
});

// ---- Скрипт для Мессенджеров ---- //

(function ($) {
  $(document).ready(function () {
    $(".messenger-toggle").on("click", function () {
      $(".messenger-icons").toggleClass("active");
    });
  });
})(jQuery);
