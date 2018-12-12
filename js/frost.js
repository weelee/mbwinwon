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

  function screen_blank ()
  {
    hide_program_all ();
    $('#bigflake').removeClass ("bigflake-program");
    $('#mbww').removeClass ("display-2").addClass ("display-1");
    $('#hash').removeClass ("display-5").addClass ("display-3");
    $('#wraptitle').removeClass ("wrapper-text-program").addClass ("display-3");
    $('#wraptitle .sparkle').sparkles ();
  }

  function screen_program ()
  {
    $('#bigflake').addClass ("bigflake-program");
    $('#mbww').addClass ("display-2").removeClass ("display-1");
    $('#hash').addClass ("display-5").removeClass ("display-3");
    $('#wraptitle').addClass ("wrapper-text-program").removeClass ("display-3");
    $('#wraptitle .sparkle').sparklex ();
  }

  function hide_program_all ()
  {
    $('.wrapper-program').each (function (index, item) {
      if (!$(item).hasClass ("opacity-0"))
      {
        $(item).addClass ("opacity-0 scale-05");
        $(item).find (".sparkle").sparklex ();
      }
    });
  }

  function load_program (ind, delay)
  {
    if (delay ==  undefined) { delay = 500; }
    setTimeout (function () {
      $('.wrapper-program').each (function (index, item) {
        if ($(item).attr ('id') == "program-" + ind)
        {
          $(item).removeClass ("opacity-0 scale-05 scale-200");
          $(item).find (".sparkle").sparkles ();
        }
        else
        {
          $(item).addClass ("opacity-0 scale-05");
          $(item).find (".sparkle").sparklex ();
        }
      });
    }, delay);
  }

  function show_program (ind)
  {
    var currentProgram = $('.wrapper-program').filter(':not(.opacity-0)').length > 0;
    screen_program ();
    hide_program_all ();
    load_program (ind, (currentProgram) ? 500 : 0);
  }

  $(document).on ("keyup.snowflake", function (e) {
    var key = e.keyCode;
    console.log (key);
    switch (key)
    {
      case 48:
      case 49:
      case 50:
      case 51:
      case 52:
      case 53:
      case 54:
      case 55: 
      case 56:
      case 57:
        show_program (key - 48);
        break;
      
      case 65:
        show_program ('a');
        break;

      case 66:
      case 27:
        screen_blank ();
        break;

      case 67:
        show_program ('c');
        break;

      case 68:
        show_program ('d');
        break;

      case 69:
        show_program ('e');
        break;

      case 70:
        show_program ('f');
        break;

      case 71:
        show_program ('g');
        break;

      case 72:
        show_program ('h');
        break;

      case 73:
        show_program ('i');
        break;

      case 74:
        show_program ('j');
        break;

      case 75:
        show_program ('k');
        break;

      case 76:
        show_program ('l');
        break;

      case 77:
        show_program ('m');
        break;

      case 78:
        show_program ('n');
        break;

      case 79:
        show_program ('o');
        break;

      case 80:
        show_program ('p');
        break;

      case 81:
        show_program ('q');
        break;

      case 82:
        show_program ('r');
        break;

      case 83:
        show_program ('s');
        break;

      case 84:
        show_program ('t');
        break;

      case 85:
        show_program ('u');
        break;

      case 86:
        show_program ('v');
        break;

      case 87:
        show_program ('w');
        break;

      case 88:
        show_program ('x');
        break;

      case 89:
        show_program ('y');
        break;

      case 90:
        show_program ('z');
        break;

      default:
        break;
    }
  });

  $(document).on ("ready.flake", function () {

    $('.snowflakes').each (function (index, item) {
      $(item).makeflake ();
      $(window).on ("resize", function () {
        $(item).makeflake ();
      });
    });

    $('.wrapper-program .sparkle').each (function (index, item) {
      $(item).sparkleh({
        count: 70,
        overlap: 20
      });
    });

    $('#wraptitle .sparkle').sparkleh ({
      count: 50,
      overlap: 15,
    });

    $('#wraptitle .sparkle').sparkles ();

  });

})(jQuery);
