/* flake JS */
(function ($) {

  $.fn.makeflake = function () {
    var snowflake = this;
    var maxflake = 128;

    var datasnowflakewidth = $(snowflake).data ('snowflakewidth');
    var snowflakewidth = $(snowflake).width ();

    if (datasnowflakewidth && datasnowflakewidth == snowflakewidth) { return false; }

    if (!datasnowflakewidth || datasnowflakewidth != snowflakewidth) {
      $(snowflake).data ('snowflakewidth', snowflakewidth);
    }

    $(snowflake).empty ();

    for (i = 1; i < (Math.ceil (snowflakewidth / 7)); i++)
    {
      var flake = $('<img>');

      $(flake).attr ({
        'src': "img/flake-" + (Math.floor (Math.random () * (9) + 1)) + ".svg",
      });

      $(flake).addClass ('flake');
      $(flake).addClass ('size-' + (Math.floor (Math.random () * (5) + 1)));
      $(flake).addClass ('opacity-' + (Math.floor (Math.random () * (5) + 1)));

      $(flake).css ({
        'animation-delay': (Math.random () * 10) + 's',
        'animation-duration': (Math.random () * (15) + 9) + 's',
        'left': (Math.random () * (snowflakewidth) + 1) + 'px',
      });

      $(flake).appendTo ($(snowflake));

      if (i == maxflake) { break ;}
    }
    console.log ('Generated ' + $(snowflake).children ().length + ' flakes');
  };

  $(document).on ("ready.flake", function () {
    $('.snowflakes').each (function (index, item) {
      $(item).makeflake ();
      $(window).on ("resize", function () {
        $(item).makeflake ();
      });
    });
  });

})(jQuery);
