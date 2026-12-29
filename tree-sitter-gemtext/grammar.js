/// <reference types="tree-sitter-cli/dsl" />

module.exports = grammar({
  name: "gemtext",

  extras: () => [],

  externals: ($) => [$._eof],

  rules: {
    document: ($) => repeat($._block),

    _block: ($) =>
      choice(
        $.preformat,
        $.heading1,
        $.heading2,
        $.heading3,
        $.link,
        $.list_item,
        $.quote,
        $.text,
        $.blank_line,
      ),

    blank_line: ($) => $._newline,

    heading1: ($) =>
      seq(
        alias("#", $.heading_marker),
        optional($._ws),
        optional(seq($.heading_text, optional($._ws))),
        $._line_end,
      ),

    heading2: ($) =>
      seq(
        alias("##", $.heading_marker),
        optional($._ws),
        optional(seq($.heading_text, optional($._ws))),
        $._line_end,
      ),

    heading3: ($) =>
      seq(
        alias("###", $.heading_marker),
        optional($._ws),
        optional(seq($.heading_text, optional($._ws))),
        $._line_end,
      ),

    heading_text: () => /[^ \t\r\n]([^\r\n]*[^ \t\r\n])?/,

    link: ($) =>
      seq(
        alias("=>", $.link_marker),
        optional($._ws),
        optional(
          seq(
            $.link_uri,
            optional(
              seq(
                $._ws,
                optional(seq($.link_label, optional($._ws))),
              ),
            ),
          ),
        ),
        $._line_end,
      ),

    link_uri: () => /[^ \t\r\n]+/,

    link_label: () => /[^ \t\r\n]([^\r\n]*[^ \t\r\n])?/,

    list_item: ($) =>
      seq(
        alias("* ", $.list_marker),
        optional($._ws),
        optional($.list_item_text),
        $._line_end,
      ),

    list_item_text: () => /[^ \t\r\n][^\r\n]*/,

    quote: ($) =>
      seq(
        alias(">", $.quote_marker),
        optional($._ws),
        optional($.quote_text),
        $._line_end,
      ),

    quote_text: () => /[^ \t\r\n][^\r\n]*/,

    preformat: ($) =>
      seq(
        $.preformat_start,
        choice(
          seq(
            $._newline,
            choice(
              seq($.preformat_text, choice($.preformat_end, $._eof)),
              $.preformat_end,
              $._eof,
            ),
          ),
          $._eof,
        ),
      ),

    preformat_start: ($) =>
      seq(
        alias("```", $.preformat_marker),
        optional($._ws),
        optional(seq($.alt_text, optional($._ws))),
      ),

    alt_text: () => /[^ \t\r\n]([^\r\n]*[^ \t\r\n])?/,

    preformat_text: ($) =>
      repeat1(choice($._preformat_line_content, $._newline)),

    _preformat_line_content: () =>
      token(
        choice(
          /[^`\r\n][^\r\n]*/,
          seq("`", optional(/[^`\r\n][^\r\n]*/)),
          seq("``", optional(/[^`\r\n][^\r\n]*/)),
        ),
      ),

    preformat_end: ($) =>
      seq(
        alias("```", $.preformat_marker),
        optional(alias(/[^\r\n]+/, $.preformat_end_text)),
        $._line_end,
      ),

    text: ($) => seq($._text_content, $._line_end),

    _text_content: () =>
      token(
        choice(
          /[^#>=*`\r\n][^\r\n]*/,
          seq("=", optional(/[^>\r\n][^\r\n]*/)),
          seq("*", optional(/[^ \r\n][^\r\n]*/)),
          seq("`", optional(/[^`\r\n][^\r\n]*/)),
          seq("``", optional(/[^`\r\n][^\r\n]*/)),
        ),
      ),

    _ws: () => /[ \t]+/,

    _newline: () => /\r\n|\n|\r/,

    _line_end: ($) => choice($._newline, $._eof),
  },
});
