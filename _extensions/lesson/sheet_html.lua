-- The downloadable HTML worksheet (sheet_html.py; AUTHORING.md, "The HTML
-- worksheet"). A pandoc filter, not a Quarto filter: sheet_html.py runs
-- `quarto pandoc` on lesson-NN-sheet.qmd with this filter and
-- sheet-template.html, after the site is rendered.
--
-- The worksheets of the lab model are written in Typst (```{=typst} blocks
-- with #step, #mk, #box, #rcode ...) for the PDF. This filter reads that
-- Typst (a small parser for the subset the worksheets use) and writes the
-- same steps in HTML, with a COPY BUTTON on everything the student types in
-- the real app, so the student never selects text with the mouse:
--   - a framed box (#box(stroke: ...)[text], #typebox, #rcode): the box;
--   - a table to type (#table(...)): the whole table, tab-separated, so one
--     paste in cell A1 fills the cells in Excel;
--   - a bold word after "type" or "Go to" in a step ("Type *excel*",
--     "type *shop-* and your first name", "Go to *tutudocs.com*"), but not a
--     key (*Enter*, *Tab*, *F12*);
--   - any other bold text listed in `html-copy:` in the front matter of the
--     worksheet ("Then the field *City*"): its first time only.
-- Every other construct is drawn as in the PDF: the tick box becomes a real
-- checkbox, the orange numbers stay orange numbers, each step keeps its
-- screen beside it (below it on a narrow screen).
--
-- An unknown Typst function is drawn as its content, with a warning.

local str = pandoc.utils.stringify

local function esc(s)
  return (tostring(s):gsub("&", "&amp;"):gsub("<", "&lt;"):gsub(">", "&gt;"):gsub('"', "&quot;"))
end

local function warn(msg)
  io.stderr:write("sheet_html: " .. msg .. "\n")
end

-----------------------------------------------------------------------------
-- Parser: Typst markup and code (the subset of the worksheets)
-----------------------------------------------------------------------------
-- Markup nodes: {t="text", v}, {t="strong", c}, {t="emph", c}, {t="br"},
-- {t="par"}, {t="code", v} (`raw`), {t="expr", e}.
-- Values: {t="str", v}, {t="num", v, unit}, {t="ident", v},
-- {t="content", c}, {t="call", name, pos, named}, {t="arr", items, named},
-- {t="plus", terms}, {t="other"}.

local Parser = {}
Parser.__index = Parser

local function new_parser(s)
  return setmetatable({ s = s, i = 1, n = #s }, Parser)
end

function Parser:peek(k)
  k = k or 0
  return self.s:sub(self.i + k, self.i + k)
end

function Parser:starts(lit)
  return self.s:sub(self.i, self.i + #lit - 1) == lit
end

function Parser:eof()
  return self.i > self.n
end

-- Code mode: spaces, newlines and comments.
function Parser:ws()
  while not self:eof() do
    local c = self:peek()
    if c:match("%s") then
      self.i = self.i + 1
    elseif self:starts("//") then
      local e = self.s:find("\n", self.i, true)
      self.i = e and e + 1 or self.n + 1
    elseif self:starts("/*") then
      local e = self.s:find("*/", self.i + 2, true)
      self.i = e and e + 2 or self.n + 1
    else
      break
    end
  end
end

function Parser:ident()
  local id = self.s:match("^[%a_][%w_%-]*", self.i)
  if id then
    -- A Typst identifier may hold "-", but not end with it.
    id = id:gsub("%-+$", "")
    self.i = self.i + #id
  end
  return id
end

function Parser:string()
  -- At the opening quote.
  self.i = self.i + 1
  local out = {}
  while not self:eof() do
    local c = self:peek()
    if c == '"' then
      self.i = self.i + 1
      return { t = "str", v = table.concat(out) }
    elseif c == "\\" then
      local d = self:peek(1)
      local map = { n = "\n", t = "\t", ['"'] = '"', ["\\"] = "\\" }
      if map[d] then
        table.insert(out, map[d]); self.i = self.i + 2
      elseif d == "u" and self:peek(2) == "{" then
        local hex, e = self.s:match("^\\u{(%x+)}()", self.i)
        table.insert(out, utf8.char(tonumber(hex, 16))); self.i = e
      else
        table.insert(out, d); self.i = self.i + 2
      end
    else
      table.insert(out, c); self.i = self.i + 1
    end
  end
  error("sheet_html: unclosed string")
end

-- Skip a {code block}, balanced, aware of strings and [content].
function Parser:skip_braces()
  local depth = 0
  while not self:eof() do
    local c = self:peek()
    if c == '"' then
      self:string()
    elseif c == "[" then
      self.i = self.i + 1
      self:markup("]")
      self.i = self.i + 1
    elseif c == "{" then
      depth = depth + 1; self.i = self.i + 1
    elseif c == "}" then
      depth = depth - 1; self.i = self.i + 1
      if depth == 0 then return end
    else
      self.i = self.i + 1
    end
  end
end

-- Arguments between ( and ): positional, named (key: value) and ..spread.
function Parser:args()
  self.i = self.i + 1   -- (
  local pos, named = {}, {}
  local has_colon, has_comma = false, false
  while true do
    self:ws()
    if self:peek() == ")" then self.i = self.i + 1 break end
    if self:eof() then error("sheet_html: unclosed (") end
    local save = self.i
    local key = self:ident()
    self:ws()
    if key and self:peek() == ":" and self:peek(1) ~= ":" then
      self.i = self.i + 1
      named[key] = self:expr()
      has_colon = true
    else
      self.i = save
      if self:starts("..") then self.i = self.i + 2 end
      table.insert(pos, self:expr())
    end
    self:ws()
    if self:peek() == "," then self.i = self.i + 1; has_comma = true end
  end
  return pos, named, has_colon, has_comma
end

function Parser:primary()
  self:ws()
  local c = self:peek()
  if c == '"' then return self:string() end
  if c == "[" then
    self.i = self.i + 1
    local nodes = self:markup("]")
    self.i = self.i + 1
    return { t = "content", c = nodes }
  end
  if c == "{" then
    self:skip_braces()
    return { t = "other" }
  end
  if c == "(" then
    local pos, named, has_colon, has_comma = self:args()
    self:ws()
    if self:starts("=>") then   -- a function: (x, y) => body
      self.i = self.i + 2
      self:expr()
      return { t = "other" }
    end
    if #pos == 1 and not has_colon and not has_comma then return pos[1] end
    return { t = "arr", items = pos, named = named }
  end
  local num, unit = self.s:match("^(%d*%.?%d+)([%a%%]*)", self.i)
  if num then
    self.i = self.i + #num + #unit
    return { t = "num", v = tonumber(num), unit = unit }
  end
  local id = self:ident()
  if not id then
    error("sheet_html: cannot read Typst at: " .. self.s:sub(self.i, self.i + 40))
  end
  if id == "if" then
    self:expr(); self:ws(); self:skip_braces(); self:ws()
    while self:starts("else") do
      self.i = self.i + 4; self:ws()
      if self:starts("if") then self.i = self.i + 2; self:expr(); self:ws() end
      self:skip_braces(); self:ws()
    end
    return { t = "other" }
  end
  return { t = "ident", v = id }
end

-- Calls, trailing [content] (no space before it), fields, methods.
function Parser:postfix(v, markup_mode)
  while true do
    local c = self:peek()
    if c == "(" then
      local pos, named = self:args()
      local name = v.t == "ident" and v.v or (v.t == "field" and v.v) or "?"
      v = { t = "call", name = name, pos = pos, named = named }
    elseif c == "[" and (v.t == "call" or v.t == "ident" or v.t == "field") then
      if v.t ~= "call" then v = { t = "call", name = v.v, pos = {}, named = {} } end
      self.i = self.i + 1
      local nodes = self:markup("]")
      self.i = self.i + 1
      table.insert(v.pos, { t = "content", c = nodes })
    elseif c == "." and self.s:match("^%.[%a_]", self.i) then
      self.i = self.i + 1
      local id = self:ident()
      v = { t = "field", v = id, base = v }
    else
      return v
    end
  end
end

local BINOPS = { "==", "!=", "<=", ">=", "=>", "+", "-", "*", "/", "<", ">" }

function Parser:expr()
  self:ws()
  if self:peek() == "-" then self.i = self.i + 1 end
  local v = self:postfix(self:primary())
  local terms = { v }
  while true do
    local save = self.i
    self:ws()
    local op
    for _, o in ipairs(BINOPS) do
      if self:starts(o) then op = o break end
    end
    if not op then
      local word = self.s:match("^(and)%s", self.i) or self.s:match("^(or)%s", self.i)
        or self.s:match("^(in)%s", self.i)
      if word then op = word end
    end
    if not op or op == "=>" then self.i = save break end
    self.i = self.i + #op
    table.insert(terms, self:postfix(self:primary()))
  end
  if #terms == 1 then return v end
  return { t = "plus", terms = terms }
end

-- A statement after # that draws nothing: let, set, show, import.
function Parser:skip_statement(kw)
  self:ws()
  if kw == "let" then
    self:ident()
    if self:peek() == "(" then self:args() end
    self:ws()
    if self:peek() == "=" then self.i = self.i + 1; self:expr() end
  elseif kw == "show" then
    if self:peek() ~= ":" then self:expr() end
    self:ws()
    if self:peek() == ":" then self.i = self.i + 1; self:expr() end
  else
    self:expr()
    self:ws()
    if self:starts("if") then self.i = self.i + 2; self:expr() end
  end
end

-- Markup until `stop` ("]", "*", "_") or the end. Leaves the parser AT the
-- stop character.
function Parser:markup(stop)
  local nodes, buf = {}, {}
  local depth = 0
  local function flush()
    if #buf > 0 then
      table.insert(nodes, { t = "text", v = table.concat(buf) }); buf = {}
    end
  end
  while not self:eof() do
    local c = self:peek()
    local intra = (c == "*" or c == "_") and self.s:sub(self.i - 1, self.i - 1):match("[%w]")
      and self:peek(1):match("[%w]")
    if c == stop and (stop ~= "]" or depth == 0) and not intra then break end
    -- An unclosed *strong* ends with its [content] block.
    if c == "]" and depth == 0 and stop ~= nil then break end
    if intra then
      table.insert(buf, c); self.i = self.i + 1
    elseif c == "]" and depth > 0 then
      depth = depth - 1; table.insert(buf, c); self.i = self.i + 1
    elseif c == "[" then
      depth = depth + 1; table.insert(buf, c); self.i = self.i + 1
    elseif c == "\\" then
      local d = self:peek(1)
      if d == "" or d:match("%s") then
        flush(); table.insert(nodes, { t = "br" })
        self.i = self.i + 1
        while self:peek():match("^[ \t]$") do self.i = self.i + 1 end
      else
        table.insert(buf, d); self.i = self.i + 2
      end
    elseif self:starts("//") and self.s:sub(self.i - 1, self.i - 1) ~= ":" then
      local e = self.s:find("\n", self.i, true)
      self.i = e or self.n + 1
    elseif self:starts("/*") then
      local e = self.s:find("*/", self.i + 2, true)
      self.i = e and e + 2 or self.n + 1
    elseif c == "*" or c == "_" then
      -- ("*" or "_" inside a word is a letter, =B2*C2 or file_name: `intra` above.)
      flush()
      self.i = self.i + 1
      local inner = self:markup(c)
      if self:peek() == c then self.i = self.i + 1 end
      table.insert(nodes, { t = c == "*" and "strong" or "emph", c = inner })
    elseif c == "`" then
      flush()
      local e = self.s:find("`", self.i + 1, true) or self.n + 1
      table.insert(nodes, { t = "code", v = self.s:sub(self.i + 1, e - 1) })
      self.i = e + 1
    elseif c == "~" then
      table.insert(buf, "\194\160"); self.i = self.i + 1
    elseif c == "\n" then
      local blank = self.s:match("^\n[ \t]*\n", self.i)
      flush()
      if blank then
        table.insert(nodes, { t = "par" })
        self.i = self.i + #self.s:match("^[\n \t]+", self.i)
      else
        table.insert(nodes, { t = "text", v = " " })
        self.i = self.i + 1
      end
    elseif c == "#" and self.s:match("^#[%a_({]", self.i) then
      flush()
      self.i = self.i + 1
      local kw = self.s:match("^(%a+)", self.i)
      if kw == "let" or kw == "set" or kw == "show" or kw == "import" or kw == "include" then
        self.i = self.i + #kw
        self:skip_statement(kw)
      else
        local v
        if self:peek() == "{" then self:skip_braces(); v = { t = "other" }
        elseif self:peek() == "(" then v = self:postfix(self:primary())
        else
          local save = self.i
          v = self:primary()
          if v.t ~= "ident" and v.t ~= "other" then self.i = save; v = { t = "other" } end
          if v.t == "ident" then v = self:postfix(v, true) end
        end
        if v.t ~= "other" then table.insert(nodes, { t = "expr", e = v }) end
      end
      if self:peek() == ";" then self.i = self.i + 1 end
    else
      table.insert(buf, c); self.i = self.i + 1
    end
  end
  flush()
  return nodes
end

local function parse_typst(s)
  local p = new_parser(s)
  local nodes = p:markup(nil)
  return nodes
end

-----------------------------------------------------------------------------
-- Values
-----------------------------------------------------------------------------

local function css_len(v)
  if not v or v.t ~= "num" then return nil end
  local unit = v.unit
  if unit == "" then return tostring(v.v) end
  if unit == "fr" then return v.v .. "fr" end
  return v.v .. unit
end

-- A colour in a fill or a stroke: rgb("#..."), luma(n), white, black.
local function css_color(v)
  if not v then return nil end
  if v.t == "plus" then
    for _, x in ipairs(v.terms) do
      local c = css_color(x)
      if c then return c end
    end
    return nil
  end
  if v.t == "ident" then
    local named = { white = "#fff", black = "#000", red = "#d32f2f", blue = "#1971c2", green = "#2f9e44", gray = "#888" }
    return named[v.v]
  end
  if v.t == "call" and v.name == "rgb" and v.pos[1] and v.pos[1].t == "str" then
    return v.pos[1].v
  end
  if v.t == "call" and v.name == "luma" and v.pos[1] and v.pos[1].t == "num" then
    local n = v.pos[1].v
    if v.pos[1].unit == "%" then n = math.floor(n * 2.55 + 0.5) end
    return string.format("rgb(%d,%d,%d)", n, n, n)
  end
  if v.t == "field" then return css_color(v.base) end   -- accent.lighten(..)
  return nil
end

-- (x: 12pt, y: 9pt) or 7pt.
local function css_inset(v)
  if not v then return nil end
  if v.t == "num" then return css_len(v) end
  if v.t == "arr" and v.named then
    local x = css_len(v.named.x) or "0"
    local y = css_len(v.named.y) or "0"
    return y .. " " .. x
  end
  return nil
end

-- Plain text of markup, for the clipboard: lines end with "\n".
local plain

local function plain_value(v)
  if not v then return "" end
  if v.t == "str" then return v.v end
  if v.t == "content" then return plain(v.c) end
  if v.t == "call" then
    if v.name == "mk" or v.name == "tick" or v.name == "v" or v.name == "pagebreak" or v.name == "image" or v.name == "shot" then return "" end
    if v.name == "h" then return " " end
    local out = {}
    for _, a in ipairs(v.pos) do
      if a.t == "content" or a.t == "str" or a.t == "call" then table.insert(out, plain_value(a)) end
    end
    return table.concat(out)
  end
  if v.t == "ident" then return "" end
  return ""
end

plain = function(nodes)
  local out = {}
  for _, n in ipairs(nodes) do
    if n.t == "text" then table.insert(out, n.v)
    elseif n.t == "strong" or n.t == "emph" then table.insert(out, plain(n.c))
    elseif n.t == "br" or n.t == "par" then table.insert(out, "\n")
    elseif n.t == "code" then table.insert(out, n.v)
    elseif n.t == "expr" then table.insert(out, plain_value(n.e))
    end
  end
  return table.concat(out)
end

-- Clean the text for the clipboard: no spaces around line ends, no blank
-- first or last line.
local function clip(s)
  s = s:gsub("\194\160", " ")
  local lines = {}
  for line in (s .. "\n"):gmatch("(.-)\n") do
    table.insert(lines, (line:gsub("^%s+", ""):gsub("%s+$", "")))
  end
  while #lines > 0 and lines[1] == "" do table.remove(lines, 1) end
  while #lines > 0 and lines[#lines] == "" do table.remove(lines) end
  return table.concat(lines, "\n")
end

-----------------------------------------------------------------------------
-- HTML
-----------------------------------------------------------------------------

local EXTRAS = {}    -- `html-copy:` of the worksheet: bold text with a copy button
local COUNT = { copies = 0, unknown = {} }

local COPY_ICON = '<span class="cp-i" aria-hidden="true">⧉</span>'

-- A short text to type: the text and its copy button, in one button.
local function copy_chip(text_html, value)
  COUNT.copies = COUNT.copies + 1
  return string.format('<button type="button" class="cp cp-chip" data-copy="%s" title="Copy">'
    .. '<span class="cp-t">%s</span>%s</button>', esc(value), text_html, COPY_ICON)
end

-- A block to type (lines, code, a table): a copy button in its corner.
local function copy_button(value, label)
  COUNT.copies = COUNT.copies + 1
  return string.format('<button type="button" class="cp cp-btn" data-copy="%s">%s<span class="cp-l">%s</span></button>',
    esc(value), COPY_ICON, label or "Copy")
end

local KEYS = {
  enter = true, tab = true, esc = true, space = true, delete = true, backspace = true,
  shift = true, alt = true, ["print screen"] = true, home = true, ["end"] = true,
}

local function is_key(s)
  local l = s:lower()
  return KEYS[l] or l:match("^ctrl") or l:match("^fn") or l:match("^f%d+$") or l:match("^alt%s*%+")
    or l:match("^shift%s*%+") or l:match("^windows")
end

local render_nodes, render_value

-- ctx: { arm = true when bold after "type" gets a copy button (the steps),
--        tick = "check" | "demo" }
local function new_state() return { armed = false } end

-- Words of a text that arm (type, Go to) or disarm (end of a sentence).
local function scan_text(text, state)
  local prev = state.prev_word or ""
  for word in text:gmatch("%S+") do
    local w = word:lower():gsub("[%(%)\"',]", "")
    local bare = w:gsub("[:%.;!?]+$", "")
    if (bare == "type" or bare == "typed") and prev ~= "data" then
      state.armed = true
    elseif bare == "to" and prev == "go" then
      state.armed = true
    end
    if word:match("[%.;!?]$") and not (bare == "type" or bare == "to") then
      state.armed = false
    end
    prev = bare
  end
  state.prev_word = prev
end

local function style_attr(parts)
  local out = {}
  for _, p in ipairs(parts) do if p then table.insert(out, p) end end
  if #out == 0 then return "" end
  return ' style="' .. esc(table.concat(out, ";")) .. '"'
end

-- The content arguments of a call (positional [..], strings, calls).
local function content_args(v)
  local out = {}
  for _, a in ipairs(v.pos) do
    if a.t == "content" or a.t == "call" or a.t == "str" then table.insert(out, a) end
  end
  return out
end

local function render_args(v, ctx)
  local out = {}
  for _, a in ipairs(content_args(v)) do table.insert(out, render_value(a, ctx)) end
  return table.concat(out)
end

-- Does this markup hold more than one line (a block, not a chip)?
local function multiline(nodes)
  for _, n in ipairs(nodes) do
    if n.t == "br" or n.t == "par" then return true end
    if n.t == "expr" and n.e.t == "call" and n.e.name == "raw" and n.e.named.block then return true end
  end
  return false
end

local function box_style(v)
  return style_attr({
    css_color(v.named.fill) and ("background:" .. css_color(v.named.fill)) or nil,
    css_color(v.named.stroke) and ("border-color:" .. css_color(v.named.stroke)) or nil,
  })
end

-- A framed box: a text to type, with its copy button.
local function render_box(v, ctx)
  local body = content_args(v)[1]
  if not v.named.stroke or not body then
    return '<span class="tbox"' .. box_style(v) .. ">" .. render_args(v, ctx) .. "</span>"
  end
  local nodes = body.t == "content" and body.c or { { t = "expr", e = body } }
  local value = clip(plain(nodes))
  if value == "" then return "" end
  -- Records to type field by field ("Huda · Amman"): a copy button for each field.
  local lines = {}
  for line in (value .. "\n"):gmatch("(.-)\n") do table.insert(lines, line) end
  local fields = #lines > 0
  for _, l in ipairs(lines) do if not l:find(" · ", 1, true) then fields = false end end
  if fields then
    local rows = {}
    for _, l in ipairs(lines) do
      local cells = {}
      for f in (l .. " · "):gmatch("(.-) · ") do table.insert(cells, copy_chip(esc(f), f)) end
      table.insert(rows, '<span class="cp-row">' .. table.concat(cells, '<span class="cp-sep">·</span>') .. "</span>")
    end
    return '<span class="cp-records">' .. table.concat(rows) .. "</span>"
  end
  if multiline(nodes) then
    local inner = render_nodes(nodes, { tick = ctx.tick })
    return '<div class="cp-block"' .. box_style(v) .. '><div class="cp-body">' .. inner .. "</div>"
      .. copy_button(value) .. "</div>"
  end
  return copy_chip(render_nodes(nodes, { tick = ctx.tick }), value)
end

-- A table: the cells, and a copy button for the whole table (tab-separated:
-- one paste in Excel fills every cell).
local function render_table(v, ctx)
  local cols = v.named.columns
  local n = 1
  if cols and cols.t == "arr" then n = #cols.items
  elseif cols and cols.t == "num" then n = math.floor(cols.v) end
  local cells = content_args(v)
  local rows, tsv = {}, {}
  for r = 1, math.ceil(#cells / n) do
    local tr, line = {}, {}
    for c = 1, n do
      local cell = cells[(r - 1) * n + c]
      local tag = r == 1 and "th" or "td"
      table.insert(tr, string.format("<%s>%s</%s>", tag, cell and render_value(cell, { tick = ctx.tick }) or "", tag))
      table.insert(line, cell and clip(plain_value(cell)) or "")
    end
    table.insert(rows, "<tr>" .. table.concat(tr) .. "</tr>")
    table.insert(tsv, table.concat(line, "\t"))
  end
  return '<div class="type-table">' .. copy_button(table.concat(tsv, "\n"), "Copy the table")
    .. '<table class="sheet-table">' .. table.concat(rows) .. "</table>"
    .. '<div class="cp-hint">Copy, click the first cell in the app, then paste (Ctrl + V): every cell is filled.</div></div>'
end

local function render_image(path, w)
  return string.format('<img class="shot" src="%s" alt=""%s>', esc(path),
    style_attr({ w and ("width:" .. w) or nil }))
end

local CALLS = {}

CALLS.mk = function(v)
  return '<span class="mk">' .. esc(plain_value(v.pos[1]) ~= "" and plain_value(v.pos[1]) or (v.pos[1] and v.pos[1].v) or "") .. "</span>"
end

CALLS.tick = function(v, ctx)
  if ctx.tick == "check" then return '<input type="checkbox" class="tick" aria-label="Done">' end
  return '<span class="tick-demo" aria-hidden="true"></span>'
end

CALLS.key = function(v, ctx) return "<kbd>" .. render_args(v, ctx) .. "</kbd>" end
CALLS.h = function() return " " end
CALLS.v = function(v) return '<span class="vsp"' .. style_attr({ css_len(v.pos[1]) and ("height:" .. css_len(v.pos[1])) }) .. "></span>" end
CALLS.pagebreak = function() return "" end
CALLS.colbreak = function() return "" end

CALLS.shot = function(v)
  return render_image(v.pos[1].v, css_len(v.named.w))
end
CALLS.image = function(v)
  return render_image(v.pos[1].v, css_len(v.named.width))
end

CALLS.raw = function(v)
  local text = v.pos[1] and v.pos[1].v or ""
  if v.named.block then return "<pre><code>" .. esc(text) .. "</code></pre>" end
  return "<code>" .. esc(text) .. "</code>"
end

CALLS.strong = function(v, ctx) return "<strong>" .. render_args(v, ctx) .. "</strong>" end
CALLS.emph = function(v, ctx) return "<em>" .. render_args(v, ctx) .. "</em>" end
CALLS.underline = function(v, ctx) return "<u>" .. render_args(v, ctx) .. "</u>" end

CALLS.text = function(v, ctx)
  local size = v.named.size and v.named.size.t == "num" and v.named.size.unit == "pt"
    and string.format("font-size:%.2fem", v.named.size.v / 10.5) or nil
  local weight = v.named.weight and v.named.weight.t == "str" and ("font-weight:" .. v.named.weight.v) or nil
  local mono = v.named.font and v.named.font.t == "str" and v.named.font.v:match("Mono") and "font-family:var(--mono)" or nil
  return "<span" .. style_attr({ size, weight, mono, css_color(v.named.fill) and ("color:" .. css_color(v.named.fill)) }) .. ">"
    .. render_args(v, ctx) .. "</span>"
end

CALLS.align = function(v, ctx)
  local where = v.pos[1] and v.pos[1].t == "ident" and v.pos[1].v or "left"
  if v.pos[1] and v.pos[1].t == "plus" then where = "center" end
  local inner = {}
  for i = 2, #v.pos do table.insert(inner, render_value(v.pos[i], ctx)) end
  return '<div class="align" style="text-align:' .. esc(where) .. '">' .. table.concat(inner) .. "</div>"
end

CALLS.box = render_box

CALLS.block = function(v, ctx)
  return '<div class="tblock"' .. style_attr({
    css_color(v.named.fill) and ("background:" .. css_color(v.named.fill)) or nil,
    css_color(v.named.stroke) and ("border:1px solid " .. css_color(v.named.stroke)) or nil,
    css_inset(v.named.inset) and ("padding:" .. css_inset(v.named.inset)) or nil,
    v.named.radius and css_len(v.named.radius) and ("border-radius:" .. css_len(v.named.radius)) or nil,
  }) .. ">" .. render_args(v, ctx) .. "</div>"
end

CALLS.grid = function(v, ctx)
  local cols = {}
  local c = v.named.columns
  if c and c.t == "arr" then
    for _, x in ipairs(c.items) do table.insert(cols, css_len(x) or "1fr") end
  elseif c and c.t == "num" then
    for _ = 1, c.v do table.insert(cols, "1fr") end
  end
  local cells = {}
  for _, a in ipairs(content_args(v)) do
    table.insert(cells, '<div class="grid-cell">' .. render_value(a, ctx) .. "</div>")
  end
  return '<div class="tgrid"' .. style_attr({ #cols > 0 and ("grid-template-columns:" .. table.concat(cols, " ")) or nil })
    .. ">" .. table.concat(cells) .. "</div>"
end

CALLS.table = render_table

CALLS.tip = function(v, ctx) return '<div class="tip">' .. render_args(v, ctx) .. "</div>" end
-- The Hand in box of a marked lab (Big Data, from Lab 5): the files that the teacher marks.
CALLS.handin = function(v, ctx) return '<div class="handin">' .. render_args(v, ctx) .. "</div>" end

-- A framed block of text to type (Word: the lines of a letter).
CALLS.typebox = function(v, ctx)
  local body = content_args(v)[1]
  local value = clip(body and plain_value(body) or "")
  return '<div class="cp-block">' .. '<div class="cp-body">' .. render_args(v, { tick = ctx.tick }) .. "</div>"
    .. copy_button(value) .. "</div>"
end

-- Code, one string a line.
CALLS.rcode = function(v)
  local lines = {}
  for _, a in ipairs(v.pos) do if a.t == "str" then table.insert(lines, a.v) end end
  local code = table.concat(lines, "\n")
  return '<div class="cp-block cp-code"><pre><code>' .. esc(code) .. "</code></pre>" .. copy_button(code) .. "</div>"
end

-- What each line of the code does: (code, meaning) pairs.
CALLS.explain = function(v, ctx)
  local rows = { "<tr><th>Line</th><th>What it does</th></tr>" }
  for _, pair in ipairs(v.pos) do
    if pair.t == "arr" then
      local code, meaning = pair.items[1], pair.items[2]
      table.insert(rows, string.format("<tr><td><code>%s</code></td><td>%s</td></tr>",
        esc(code and plain_value(code) or ""), meaning and render_value(meaning, { tick = ctx.tick }) or ""))
    end
  end
  return '<table class="explain">' .. table.concat(rows) .. "</table>"
end

-- One step: the box to tick, its number, what to do, its screen beside it.
CALLS.step = function(v, ctx)
  local n = v.pos[1] and (v.pos[1].t == "num" and tostring(v.pos[1].v) or plain_value(v.pos[1])) or ""
  local body = v.pos[2] and render_value(v.pos[2], { tick = "check", arm = true }) or ""
  local img = v.named.img and v.named.img.t == "str" and v.named.img.v
  local left = css_len(v.named.left) or "40%"
  local words = string.format('<div class="step-words"><label class="step-n"><input type="checkbox" class="tick" aria-label="Step %s done"><b>%s.</b></label><div class="step-body">%s</div></div>',
    esc(n), esc(n), body)
  local row
  if img then
    row = string.format('<div class="step-row has-shot" style="--left:%s">%s<div class="step-shot">%s</div></div>',
      esc(left), words, render_image(img, css_len(v.named.w)))
  else
    row = '<div class="step-row">' .. words .. "</div>"
  end
  local after = v.named.after and ('<div class="step-after">' .. render_value(v.named.after, { tick = "check", arm = true }) .. "</div>") or ""
  return '<div class="step">' .. row .. after .. "</div>"
end

CALLS.circle = function() return "" end
CALLS.place = function() return "" end
CALLS.rect = function() return "" end
CALLS.line = function() return "" end

render_value = function(v, ctx)
  if not v then return "" end
  if v.t == "str" then return esc(v.v) end
  if v.t == "content" then return render_nodes(v.c, ctx) end
  if v.t == "ident" then
    local f = CALLS[v.v]
    if f then return f({ t = "call", name = v.v, pos = {}, named = {} }, ctx) end
    if v.v == "none" or v.v == "auto" then return "" end
    COUNT.unknown[v.v] = true
    return ""
  end
  if v.t == "call" then
    local f = CALLS[v.name]
    if f then return f(v, ctx) end
    COUNT.unknown[v.name] = true
    return render_args(v, ctx)
  end
  return ""
end

render_nodes = function(nodes, ctx)
  ctx = ctx or {}
  local state = new_state()
  local out = {}
  for _, n in ipairs(nodes) do
    if n.t == "text" then
      if ctx.arm then scan_text(n.v, state) end
      table.insert(out, esc(n.v))
    elseif n.t == "strong" or n.t == "emph" then
      local text = clip(plain(n.c))
      local inner = render_nodes(n.c, { tick = ctx.tick })
      local tag = n.t == "strong" and "strong" or "em"
      local wants = ctx.arm and text ~= "" and not is_key(text) and (state.armed or EXTRAS[text])
      if ctx.arm and state.armed and not is_key(text) then state.armed = false end
      -- A word of `html-copy:` gets its button where it first comes (where it is
      -- typed), not where it is a name to click later ("Under *City*").
      if wants and EXTRAS[text] then EXTRAS[text] = nil end
      if wants then
        table.insert(out, copy_chip("<" .. tag .. ">" .. inner .. "</" .. tag .. ">", text))
      else
        table.insert(out, "<" .. tag .. ">" .. inner .. "</" .. tag .. ">")
      end
    elseif n.t == "br" then
      state.armed = false
      table.insert(out, "<br>")
    elseif n.t == "par" then
      state.armed = false
      table.insert(out, '<span class="parbreak"></span>')
    elseif n.t == "code" then
      table.insert(out, "<code>" .. esc(n.v) .. "</code>")
    elseif n.t == "expr" then
      local e = n.e
      local html = render_value(e, ctx)
      -- A framed box after "type:" is the text to type: it has its own button.
      if e.t == "call" and (e.name == "box" or e.name == "typebox" or e.name == "rcode") then state.armed = false end
      table.insert(out, html)
    end
  end
  return table.concat(out)
end

-----------------------------------------------------------------------------
-- The document
-----------------------------------------------------------------------------

local function convert(text, inline)
  local ok, nodes = pcall(parse_typst, text)
  if not ok then
    warn(tostring(nodes))
    return nil
  end
  return render_nodes(nodes, { tick = inline and "demo" or "check", arm = not inline })
end

local function meta_list(v)
  local out = {}
  if v == nil then return out end
  if type(v) == "table" and v.t == nil and #v == 0 then return out end
  if pandoc.utils.type(v) == "List" then
    for _, x in ipairs(v) do table.insert(out, str(x)) end
  else
    table.insert(out, str(v))
  end
  return out
end

local function header(meta)
  local course = meta.course or {}
  local label = course["lecture-label"] and str(course["lecture-label"]) or "Lecture"
  local n = meta.lesson and tonumber(str(meta.lesson))
  local chips = {}
  if n then table.insert(chips, label .. " " .. n) end
  table.insert(chips, "Worksheet")
  if course.minutes then table.insert(chips, "⏱ " .. str(course.minutes) .. " min") end
  local chip_html = {}
  for _, c in ipairs(chips) do table.insert(chip_html, '<span class="chip">' .. esc(c) .. "</span>") end
  local page = meta["page-url"] and str(meta["page-url"]) or nil
  return string.format([[
<header class="band">
  <div class="band-course">%s · %s</div>
  <h1>%s</h1>
  %s
  <div class="chips">%s</div>
</header>
<div class="howto">
  <span class="howto-icon" aria-hidden="true">⧉</span>
  <div><strong>Do not select text with the mouse.</strong> Click a <span class="howto-chip">text ⧉</span>
  or a <span class="howto-chip">⧉ Copy</span> button, then paste it in the app with <kbd>Ctrl</kbd> + <kbd>V</kbd>.
  Tick each step when it is done.%s</div>
</div>]],
    esc(str(course.title or "")), esc(str(course.code or "")),
    esc(str(meta.title or "")),
    meta.description and ('<p class="band-sub">' .. esc(str(meta.description)) .. "</p>") or "",
    table.concat(chip_html),
    page and (' The page of this ' .. esc(label:lower()) .. ' (simulators, help): <a href="' .. esc(page) .. '">' .. esc(page) .. "</a>") or "")
end

function Meta(meta)
  for _, t in ipairs(meta_list(meta["html-copy"])) do EXTRAS[t] = true end
  local course = meta.course or {}
  meta["sheet-header"] = pandoc.MetaBlocks({ pandoc.RawBlock("html", header(meta)) })
  meta["accent"] = str(course.accent or "#D9480F")
  meta["accent2"] = str(course.accent2 or "#FFC078")
  meta["pagetitle"] = str(meta.title or "Worksheet")
  return meta
end

function RawBlock(el)
  if el.format ~= "typst" then return nil end
  local html = convert(el.text, false)
  if not html then return pandoc.RawBlock("html", "<!-- sheet_html: could not read this Typst block -->") end
  if html:match("^%s*$") then return {} end
  return pandoc.RawBlock("html", '<div class="typst">' .. html .. "</div>")
end

function RawInline(el)
  if el.format ~= "typst" then return nil end
  local html = convert(el.text, true)
  if not html then return {} end
  return pandoc.RawInline("html", html)
end

-- [text]{.pdf-only} is only for the PDF ("copy it from the page"), and
-- [text]{.html-only} only for this file (book.lua leaves it out of the PDF).
local function only(el)
  if el.classes:includes("pdf-only") then return {} end
  if el.classes:includes("html-only") then return el.content end
  return nil
end

-- "#pagebreak(weak: true)" written as a paragraph of Markdown: only for the PDF.
function Para(el)
  local text = str(el)
  if text:match("^#pagebreak") or text:match("^#v%(") then return {} end
  return nil
end

function Pandoc(doc)
  local names = {}
  for k in pairs(COUNT.unknown) do table.insert(names, k) end
  table.sort(names)
  if #names > 0 then
    warn("unknown Typst function(s) drawn as plain content: " .. table.concat(names, ", ")
      .. " (" .. tostring(PANDOC_STATE and PANDOC_STATE.input_files and PANDOC_STATE.input_files[1] or "") .. ")")
  end
  io.stderr:write(string.format("sheet_html: %d copy button(s)\n", COUNT.copies))
  return doc
end

return {
  { Meta = Meta },
  { Span = only, Div = only },
  { RawBlock = RawBlock, RawInline = RawInline, Para = Para },
  { Pandoc = Pandoc },
}
