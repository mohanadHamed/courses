// xlsx-lite: a small writer of real Excel workbooks (.xlsx) in the browser, with
// styles, frozen headers and native Excel column charts (a chart is a real Excel
// chart, drawn from the cells of its sheet, so a student or a teacher can change
// it in Excel). No library: the parts of Office Open XML, zipped here (deflate
// with CompressionStream when the browser has it, else stored).
//
//   const blob = await XlsxLite.build({
//     title: "Lab 5", creator: "R Lab",
//     sheets: [{ name: "Report", cols: [28, 14], freeze: 0,
//       rows: [[{ v: "Title", s: "title" }], ["All rows", 21019], …],
//       charts: [{ title: "Rows", cats: [col, row1, row2], vals: [col, row1, row2], at: [col, row, toCol, toRow], color: "C92A2A" }] }],
//   });
//
// A cell: a number, a text, null, or { v, s } with s one of the STYLE names below.
// Rows and columns of charts count from 0 (A = 0, the first row = 0).
(() => {
  const STYLE = ["normal", "bold", "title", "head", "int", "money", "good", "bad", "code", "wrap", "cell", "cellInt", "cellMoney", "cellBold", "sub"];
  const sid = (s) => Math.max(0, STYLE.indexOf(s || "normal"));
  const X = (t) => String(t).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const colName = (c) => { let s = ""; c++; while (c) { const m = (c - 1) % 26; s = String.fromCharCode(65 + m) + s; c = Math.floor((c - 1) / 26); } return s; };
  const ref = (c, r) => colName(c) + (r + 1);
  const absRange = (sheet, c, r1, r2) => "'" + sheet.replace(/'/g, "''") + "'!$" + colName(c) + "$" + (r1 + 1) + ":$" + colName(c) + "$" + (r2 + 1);
  const HEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  const NS = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
  const REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/";

  function cellXml(v, c, r) {
    let s = "normal", val = v;
    if (v && typeof v === "object") { s = v.s; val = v.v; }
    if (val === null || val === undefined || val === "") return s !== "normal" ? '<c r="' + ref(c, r) + '" s="' + sid(s) + '"/>' : "";
    if (typeof val === "number" && Number.isFinite(val)) return '<c r="' + ref(c, r) + '" s="' + sid(s) + '"><v>' + val + "</v></c>";
    if (typeof val === "boolean") return '<c r="' + ref(c, r) + '" s="' + sid(s) + '" t="b"><v>' + (val ? 1 : 0) + "</v></c>";
    return '<c r="' + ref(c, r) + '" s="' + sid(s) + '" t="inlineStr"><is><t xml:space="preserve">' + X(val) + "</t></is></c>";
  }
  function sheetXml(sh, first, hasDrawing) {
    const out = [HEAD, "<worksheet " + NS + ">"];
    out.push('<sheetViews><sheetView workbookViewId="0"' + (first ? ' tabSelected="1"' : "") + (sh.grid === false ? ' showGridLines="0"' : "") + ">" +
      (sh.freeze !== undefined && sh.freeze !== null ? '<pane ySplit="' + (sh.freeze + 1) + '" topLeftCell="A' + (sh.freeze + 2) + '" activePane="bottomLeft" state="frozen"/>' : "") +
      "</sheetView></sheetViews>");
    out.push('<sheetFormatPr defaultRowHeight="15"/>');
    if (sh.cols && sh.cols.length) out.push("<cols>" + sh.cols.map((w, i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>').join("") + "</cols>");
    out.push("<sheetData>");
    sh.rows.forEach((row, r) => {
      if (!row) return;
      const cells = row.map((v, c) => cellXml(v, c, r)).join("");
      if (cells) out.push('<row r="' + (r + 1) + '">' + cells + "</row>");
    });
    out.push("</sheetData>");
    if (sh.merges && sh.merges.length) out.push('<mergeCells count="' + sh.merges.length + '">' + sh.merges.map((m) => '<mergeCell ref="' + m + '"/>').join("") + "</mergeCells>");
    out.push('<pageMargins left="0.7" right="0.7" top="0.75" bottom="0.75" header="0.3" footer="0.3"/>');
    if (hasDrawing) out.push('<drawing r:id="rId1"/>');
    out.push("</worksheet>");
    return out.join("");
  }
  function drawingXml(charts, firstChart) {
    return HEAD + '<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">' +
      charts.map((ch, i) => {
        const [c1, r1, c2, r2] = ch.at;
        return '<xdr:twoCellAnchor editAs="oneCell"><xdr:from><xdr:col>' + c1 + "</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>" + r1 + "</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from>" +
          "<xdr:to><xdr:col>" + c2 + "</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>" + r2 + "</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:to>" +
          '<xdr:graphicFrame macro=""><xdr:nvGraphicFramePr><xdr:cNvPr id="' + (firstChart + i + 1) + '" name="Chart ' + (firstChart + i) + '"/><xdr:cNvGraphicFramePr/></xdr:nvGraphicFramePr>' +
          '<xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/chart">' +
          '<c:chart xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:id="rId' + (i + 1) + '"/>' +
          "</a:graphicData></a:graphic></xdr:graphicFrame><xdr:clientData/></xdr:twoCellAnchor>";
      }).join("") + "</xdr:wsDr>";
  }
  function chartXml(ch, sh) {
    const [cc, cr1, cr2] = ch.cats, [vc, vr1, vr2] = ch.vals;
    const cats = [], vals = [];
    for (let r = cr1; r <= cr2; r++) { const v = (sh.rows[r] || [])[cc]; cats.push(v && typeof v === "object" ? v.v : v); }
    for (let r = vr1; r <= vr2; r++) { const v = (sh.rows[r] || [])[vc]; vals.push(v && typeof v === "object" ? v.v : v); }
    const fmt = ch.format || "#,##0";
    const txt = (t, sz, b) => '<c:tx><c:rich><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="' + sz + '" b="' + (b ? 1 : 0) + '"/></a:pPr><a:r><a:rPr lang="en-US" sz="' + sz + '" b="' + (b ? 1 : 0) + '"/><a:t>' + X(t) + "</a:t></a:r></a:p></c:rich></c:tx>";
    const axTitle = (t) => (t ? "<c:title>" + txt(t, 1000, false) + '<c:overlay val="0"/></c:title>' : "");
    const points = (ch.colors || []).map((col, i) => (col ? '<c:dPt><c:idx val="' + i + '"/><c:invertIfNegative val="0"/><c:bubble3D val="0"/><c:spPr><a:solidFill><a:srgbClr val="' + col + '"/></a:solidFill></c:spPr></c:dPt>' : "")).join("");
    return HEAD + '<c:chartSpace xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
      '<c:roundedCorners val="0"/><c:chart><c:title>' + txt(ch.title, 1300, true) + '<c:overlay val="0"/></c:title><c:autoTitleDeleted val="0"/><c:plotArea><c:layout/>' +
      '<c:barChart><c:barDir val="col"/><c:grouping val="clustered"/><c:varyColors val="0"/><c:ser><c:idx val="0"/><c:order val="0"/>' +
      "<c:tx><c:v>" + X(ch.series || ch.title) + "</c:v></c:tx>" +
      '<c:spPr><a:solidFill><a:srgbClr val="' + (ch.color || "C92A2A") + '"/></a:solidFill></c:spPr><c:invertIfNegative val="0"/>' + points +
      '<c:dLbls><c:numFmt formatCode="' + X(fmt) + '" sourceLinked="0"/><c:spPr><a:noFill/><a:ln><a:noFill/></a:ln></c:spPr><c:txPr><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="900" b="1"/></a:pPr><a:endParaRPr lang="en-US"/></a:p></c:txPr>' +
      '<c:dLblPos val="outEnd"/><c:showLegendKey val="0"/><c:showVal val="1"/><c:showCatName val="0"/><c:showSerName val="0"/><c:showPercent val="0"/><c:showBubbleSize val="0"/></c:dLbls>' +
      "<c:cat><c:strRef><c:f>" + X(absRange(sh.name, cc, cr1, cr2)) + '</c:f><c:strCache><c:ptCount val="' + cats.length + '"/>' +
      cats.map((v, i) => '<c:pt idx="' + i + '"><c:v>' + X(v === null || v === undefined ? "" : v) + "</c:v></c:pt>").join("") + "</c:strCache></c:strRef></c:cat>" +
      "<c:val><c:numRef><c:f>" + X(absRange(sh.name, vc, vr1, vr2)) + '</c:f><c:numCache><c:formatCode>General</c:formatCode><c:ptCount val="' + vals.length + '"/>' +
      vals.map((v, i) => (typeof v === "number" ? '<c:pt idx="' + i + '"><c:v>' + v + "</c:v></c:pt>" : "")).join("") + "</c:numCache></c:numRef></c:val></c:ser>" +
      '<c:gapWidth val="60"/><c:axId val="50010"/><c:axId val="50020"/></c:barChart>' +
      '<c:catAx><c:axId val="50010"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="b"/>' + axTitle(ch.xTitle) +
      '<c:numFmt formatCode="General" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/>' +
      '<c:txPr><a:bodyPr rot="' + (ch.rotate ? -2700000 : 0) + '" vert="horz"/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="900"/></a:pPr><a:endParaRPr lang="en-US"/></a:p></c:txPr>' +
      '<c:crossAx val="50020"/><c:crosses val="autoZero"/><c:auto val="1"/><c:lblAlgn val="ctr"/><c:lblOffset val="100"/><c:noMultiLvlLbl val="0"/></c:catAx>' +
      '<c:valAx><c:axId val="50020"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="l"/><c:majorGridlines><c:spPr><a:ln w="6350"><a:solidFill><a:srgbClr val="E1E4E8"/></a:solidFill></a:ln></c:spPr></c:majorGridlines>' +
      axTitle(ch.yTitle) + '<c:numFmt formatCode="' + X(fmt) + '" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/>' +
      '<c:txPr><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="900"/></a:pPr><a:endParaRPr lang="en-US"/></a:p></c:txPr>' +
      '<c:crossAx val="50010"/><c:crosses val="autoZero"/><c:crossBetween val="between"/></c:valAx></c:plotArea>' +
      '<c:plotVisOnly val="1"/><c:dispBlanksAs val="gap"/></c:chart>' +
      '<c:spPr><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill><a:ln w="9525"><a:solidFill><a:srgbClr val="D0D7DE"/></a:solidFill></a:ln></c:spPr></c:chartSpace>';
  }
  const STYLES = HEAD + '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    '<fonts count="7"><font><sz val="11"/><name val="Calibri"/><family val="2"/></font><font><b/><sz val="11"/><name val="Calibri"/><family val="2"/></font>' +
    '<font><b/><sz val="16"/><color rgb="FFC92A2A"/><name val="Calibri"/><family val="2"/></font><font><b/><sz val="11"/><color rgb="FF2F9E44"/><name val="Calibri"/><family val="2"/></font>' +
    '<font><b/><sz val="11"/><color rgb="FFC92A2A"/><name val="Calibri"/><family val="2"/></font><font><sz val="10"/><name val="Consolas"/><family val="3"/></font>' +
    '<font><i/><sz val="10"/><color rgb="FF666666"/><name val="Calibri"/><family val="2"/></font></fonts>' +
    '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF1F3F5"/><bgColor indexed="64"/></patternFill></fill></fills>' +
    '<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFCED4DA"/></left><right style="thin"><color rgb="FFCED4DA"/></right><top style="thin"><color rgb="FFCED4DA"/></top><bottom style="thin"><color rgb="FFCED4DA"/></bottom><diagonal/></border></borders>' +
    '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="15">' +
    '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +                                                   // normal
    '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +                                     // bold
    '<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +                                     // title
    '<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/>' +        // head
    '<xf numFmtId="3" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>' +                             // int
    '<xf numFmtId="4" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>' +                             // money
    '<xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +                                     // good
    '<xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +                                     // bad
    '<xf numFmtId="0" fontId="5" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +                                     // code
    '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf>' + // wrap
    '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/>' +                                   // cell
    '<xf numFmtId="3" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>' +             // cellInt
    '<xf numFmtId="4" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>' +             // cellMoney
    '<xf numFmtId="0" fontId="1" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1"/>' +                     // cellBold
    '<xf numFmtId="0" fontId="6" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +                                     // sub
    '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';

  // ---------- Zip ----------
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = (b) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  async function deflate(bytes) {
    if (typeof CompressionStream === "undefined") return null;
    try {
      const s = new Blob([bytes]).stream().pipeThrough(new CompressionStream("deflate-raw"));
      return new Uint8Array(await new Response(s).arrayBuffer());
    } catch (e) { return null; }
  }
  async function zip(files) {
    const enc = new TextEncoder(), parts = [], central = [];
    const d = new Date();
    const time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
    const date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    let offset = 0;
    for (const f of files) {
      const name = enc.encode(f.name), data = typeof f.data === "string" ? enc.encode(f.data) : f.data;
      const crc = crc32(data), packed = await deflate(data);
      const method = packed ? 8 : 0, body = packed || data;
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, method, true);
      h.setUint16(10, time, true); h.setUint16(12, date, true); h.setUint32(14, crc, true); h.setUint32(18, body.length, true);
      h.setUint32(22, data.length, true); h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
      parts.push(new Uint8Array(h.buffer), name, body);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, method, true);
      c.setUint16(12, time, true); c.setUint16(14, date, true); c.setUint32(16, crc, true); c.setUint32(20, body.length, true); c.setUint32(24, data.length, true);
      c.setUint16(28, name.length, true); c.setUint32(42, offset, true);
      central.push(new Uint8Array(c.buffer), name);
      offset += 30 + name.length + body.length;
    }
    const size = central.reduce((s, p) => s + p.length, 0);
    const e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, size, true); e.setUint32(16, offset, true);
    return new Blob([...parts, ...central, new Uint8Array(e.buffer)], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  }

  async function build(book) {
    const sheets = book.sheets, files = [];
    const ct = ['<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>',
      '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>',
      '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>',
      '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>',
      '<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>'];
    let chartNo = 0, drawNo = 0;
    sheets.forEach((sh, i) => {
      const n = i + 1, charts = sh.charts || [];
      ct.push('<Override PartName="/xl/worksheets/sheet' + n + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>');
      files.push({ name: "xl/worksheets/sheet" + n + ".xml", data: sheetXml(sh, i === 0, charts.length > 0) });
      if (!charts.length) return;
      drawNo++;
      ct.push('<Override PartName="/xl/drawings/drawing' + drawNo + '.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>');
      files.push({ name: "xl/worksheets/_rels/sheet" + n + ".xml.rels", data: HEAD + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + REL + 'drawing" Target="../drawings/drawing' + drawNo + '.xml"/></Relationships>' });
      files.push({ name: "xl/drawings/drawing" + drawNo + ".xml", data: drawingXml(charts, chartNo + 1) });
      files.push({ name: "xl/drawings/_rels/drawing" + drawNo + ".xml.rels", data: HEAD + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        charts.map((_, k) => '<Relationship Id="rId' + (k + 1) + '" Type="' + REL + 'chart" Target="../charts/chart' + (chartNo + k + 1) + '.xml"/>').join("") + "</Relationships>" });
      charts.forEach((ch) => {
        chartNo++;
        ct.push('<Override PartName="/xl/charts/chart' + chartNo + '.xml" ContentType="application/vnd.openxmlformats-officedocument.drawingml.chart+xml"/>');
        files.push({ name: "xl/charts/chart" + chartNo + ".xml", data: chartXml(ch, sh) });
      });
    });
    const now = new Date().toISOString().replace(/\.\d+Z$/, "Z");
    files.unshift(
      { name: "[Content_Types].xml", data: HEAD + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' + ct.join("") + "</Types>" },
      { name: "_rels/.rels", data: HEAD + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + REL + 'officeDocument" Target="xl/workbook.xml"/>' +
        '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="' + REL + 'extended-properties" Target="docProps/app.xml"/></Relationships>' },
      { name: "docProps/core.xml", data: HEAD + '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">' +
        "<dc:title>" + X(book.title || "") + "</dc:title><dc:creator>" + X(book.creator || "") + '</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">' + now + '</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">' + now + "</dcterms:modified></cp:coreProperties>" },
      { name: "docProps/app.xml", data: HEAD + '<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Microsoft Excel</Application></Properties>' },
      { name: "xl/workbook.xml", data: HEAD + "<workbook " + NS + '><bookViews><workbookView activeTab="0"/></bookViews><sheets>' +
        sheets.map((sh, i) => '<sheet name="' + X(sh.name) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>').join("") + "</sheets></workbook>" },
      { name: "xl/_rels/workbook.xml.rels", data: HEAD + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        sheets.map((_, i) => '<Relationship Id="rId' + (i + 1) + '" Type="' + REL + 'worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>').join("") +
        '<Relationship Id="rId' + (sheets.length + 1) + '" Type="' + REL + 'styles" Target="styles.xml"/></Relationships>' },
      { name: "xl/styles.xml", data: STYLES });
    return zip(files);
  }

  // Save a file on the computer: Chrome and Edge ask where (the Desktop first);
  // other browsers download it (to the Downloads folder). Resolves to "picked",
  // "downloaded" or "cancelled".
  async function save(blob, name, kind) {
    if (window.showSaveFilePicker) {
      try {
        const types = kind === "xlsx" ? [{ description: "Excel workbook", accept: { "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"] } }]
          : kind === "r" ? [{ description: "R script", accept: { "text/plain": [".R"] } }] : kind === "png" ? [{ description: "Picture", accept: { "image/png": [".png"] } }]
          : [{ description: "CSV file", accept: { "text/csv": [".csv"] } }];
        const h = await window.showSaveFilePicker({ suggestedName: name, startIn: "desktop", types });
        const w = await h.createWritable(); await w.write(blob); await w.close();
        return "picked";
      } catch (e) {
        if (e && e.name === "AbortError") return "cancelled";
        /* not allowed here (an iframe, an old browser): download instead */
      }
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    return "downloaded";
  }

  window.XlsxLite = { build, save, colName };
})();
