/* flake JS */
(function ($) {

  var mode = "program";

  var currentShow = 0;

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
    if (mode !== "program") { console.log ("not in program mode"); return; }

    hide_program_all ();
    $('#bigflake').removeClass ("bigflake-program");
    $('#mbww').removeClass ("display-2").addClass ("display-1");
    $('#hash').removeClass ("display-5").addClass ("display-3");
    $('#wraptitle').removeClass ("wrapper-text-program").addClass ("display-3");
    $('#wraptitle .sparkle').sparkles ();
  }

  function screen_program ()
  {
    if (mode !== "program") { console.log ("not in program mode"); return; }

    $('#bigflake').addClass ("bigflake-program");
    $('#mbww').addClass ("display-2").removeClass ("display-1");
    $('#hash').addClass ("display-5").removeClass ("display-3");
    $('#wraptitle').addClass ("wrapper-text-program").removeClass ("display-3");
    $('#wraptitle .sparkle').sparklex ();
  }

  function hide_program_all ()
  {
    if (mode !== "program") { console.log ("not in program mode"); return; }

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
    if (mode !== "program") { console.log ("not in program mode"); return; }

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
    if (mode !== "program") { console.log ("not in program mode"); return; }
    var currentProgram = $('.wrapper-program').filter(':not(.opacity-0)').length > 0;
    screen_program ();
    hide_program_all ();
    load_program (ind, (currentProgram) ? 500 : 0);
  }

  function start_show () {
    if (mode !== "program") { return; }
    mode = "show";

    $('#show').removeClass ("d-none");

    setTimeout (function () {
      $('#show').removeClass ("opacity-0");
    }, 333);

    setTimeout (function () {
      $('#program').addClass ("d-none");
    }, 1333);
  }

  function end_show () {
    if (mode !== "show") { return; }

    $('#program').removeClass ("d-none");
    $('#show').addClass ("opacity-0");

    setTimeout (function () {
      $('#show').addClass ("d-none");
    }, 1333);

    mode = "program";
  }

  function show_item_hide (idx) {
    if (mode !== "show") { console.log ("not in show mode"); return; }

    if (idx === undefined) { idx = -1; }
    $('.show-item').each (function (index, item) {
      if (!$(item).hasClass ("opacity-0") || !$(item).attr ('id') === ("show-" + idx))
      {
        $(item).addClass ("opacity-0");
        $('.show-item[data-follow="show-' + idx + '"]').addClass ("opacity-0");
      }
    });
  }

  function set_show_code (idx) {
    if (mode !== "show") { console.log ("not in show mode"); return; }
    if ($('#show-' + idx).length > 0)
    {
      $('#show-code').text ($('#show-' + idx).attr ('data-title'));
      currentShow = idx;
    }
    else
    {
      $('#show-code').text ("");
      currentShow = -1;
    }
  }

  function media_show_item (idx) {
    if (mode !== "show") { console.log ("not in show mode"); return; }

    show_item_hide (idx);
    set_show_code (idx);
    setTimeout (function () {
      $('#show-' + idx).removeClass ("opacity-0");
      $('.show-item[data-follow="show-' + idx + '"]').removeClass ("opacity-0");
    }, 999);
  }

  function media_play_item ()
  {
    if (mode !== "show") { console.log ("not in show mode"); return; }
    $('#show-' + currentShow).prop ({ 'volume': 1, });
    $('#show-' + currentShow).trigger ("play");
  }

  function media_stop_all ()
  {
    $('.show-item').each (function (index, item) {
      $(item).trigger ("pause");
      $(item)[0].currentTime = 0;
    });
  }

  function start_memoir ()
  {
    if (mode !== "program") { return; }
    mode = "memoir";
    $('#memoir').removeClass ("d-none");

    setTimeout (function () {
      $('#memoir').removeClass ("opacity-0");
    }, 333);

    setTimeout (function () {
      $('#program').addClass ("d-none");
    }, 1333);
  }

  function end_memoir ()
  {
    if (mode !== "memoir") { return; }

    $('#program').removeClass ("d-none");
    $('#memoir').addClass ("opacity-0");

    setTimeout (function () {
      $('#memoir').addClass ("d-none");
    }, 1333);

    mode = "program";
  }

  function memoir_play ()
  {
    if (mode !== "memoir") { console.log ("not in memoir mode"); return; }
    $('#show-memoir').removeClass ("opacity-0");
    $('#show-memoir').prop ({ 'volume': 1, });
    $('#show-memoir').trigger ("play");
  }

  function fadeOut (duration) {
    if (mode !== "show") { console.log ("not in show mode"); return; }
    if (duration == undefined) { duration = 1000; }
    $('#show-' + currentShow).animate (
      {
        volume: 0,
      },
      duration,
      function () { media_stop_all (); $('#show-' + currentShow).prop ({ 'volume': 1, }) }
    );
  }

  function play_end ()
  {
    $('#show-end').prop ({ 'volume': 1, });
    $('#show-end').trigger ("play");
  }

  $(document).on ("keyup.snowflake", function (e) {
    var key = e.keyCode;
    console.log (key);
    switch (key)
    {
      // [Enter]
      case 13:
        media_stop_all ();
        media_play_item ();
        memoir_play ();
        break;
      
      // [Space]
      case 32:
        media_stop_all ();
        break;

      // [Backspace]
      case 8:
        fadeOut (5000);
        break;

      // [Esc]
      case 27:
        media_stop_all ();
        screen_blank ();
        end_show ();
        end_memoir ();
        show_item_hide ();
        break;
      
      // [End]
      case 35:
      case 220:
        play_end ();
        break;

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
        media_show_item (key - 48);
        break;
      
      case 65:
        show_program ('a');
        break;

      case 66:
        show_program ('b');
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
        // show_program ('s');
        start_show ();
        break;

      case 84:
        show_program ('t');
        break;

      case 85:
        show_program ('u');
        break;

      case 86:
        // show_program ('v');
        start_memoir ();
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
