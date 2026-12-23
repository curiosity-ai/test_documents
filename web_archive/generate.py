"""Writes the archives in this folder that no program at hand could save: python3 generate.py

Each follows what the program named writes, as its files are described in RFC 2557 and seen in the wild: the header
fields, the kinds of address, and the way the parts refer to each other. The text is made up.
"""
import base64, os, plistlib, quopri

here = os.path.dirname(os.path.abspath(__file__))
source = os.path.join(here, "source")
bridge = open(os.path.join(source, "bridge.png"), "rb").read()


def part(headers, body, encoding="quoted-printable"):
    text = quopri.encodestring(body) if encoding == "quoted-printable" else base64.encodebytes(body)
    return "\n".join(headers + ["Content-Transfer-Encoding: " + encoding, "", ""]).encode() + text


def message(name, headers, boundary, parts, preamble=b""):
    data = "\n".join(headers).encode() + b"\n\n" + preamble
    for p in parts:
        data += b"\n--" + boundary.encode() + b"\n" + p
    data += b"\n--" + boundary.encode() + b"--\n"
    with open(os.path.join(here, name), "wb") as f:
        f.write(data.replace(b"\r\n", b"\n").replace(b"\n", b"\r\n"))


# Word: no sender and no date, addresses of files on the author's disk, pictures by relative name, Windows-1252.
word = """<html xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office"
xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head><meta http-equiv=Content-Type content="text/html; charset=windows-1252"><meta name=Generator content="Microsoft Word 15">
<link rel=File-List href="report_files/filelist.xml"><title>Site report</title>
<!--[if gte mso 9]><xml><o:DocumentProperties><o:Author>hidden</o:Author></o:DocumentProperties></xml><![endif]-->
<style><!-- p.MsoNormal {margin:0cm; font-size:11.0pt; font-family:"Calibri",sans-serif;} @page WordSection1 {size:595.3pt 841.9pt;} --></style>
</head><body lang=EN-GB><div class=WordSection1><h1>Site report</h1>
<p class=MsoNormal>The caf\u00e9 bridge cost \u20ac 12\u2013more than planned.<o:p></o:p></p>
<p class=MsoNormal><!--[if gte vml 1]><v:shape id="p1"><v:imagedata src="report_files/image001.png"/></v:shape><![endif]--><![if !vml]><img
width=120 height=60 src="report_files/image001.png" alt="Bridge in June" v:shapes="p1"><![endif]></p>
<table class=MsoTableGrid border=1><tr><td><p class=MsoNormal>Pier</p></td><td><p class=MsoNormal>State</p></td></tr>
<tr><td><p class=MsoNormal>North</p></td><td><p class=MsoNormal>Good</p></td></tr></table></div></body></html>"""
message("word-report.mht",
        ["MIME-Version: 1.0", 'Content-Type: multipart/related; boundary="----=_NextPart_01DB0000.00000000"'],
        "----=_NextPart_01DB0000.00000000",
        [part(["Content-Location: file:///C:/0A1B2C3D/report.htm", 'Content-Type: text/html; charset="windows-1252"'], word.encode("cp1252")),
         part(["Content-Location: file:///C:/0A1B2C3D/report_files/image001.png", "Content-Type: image/png"], bridge, "base64"),
         part(["Content-Location: file:///C:/0A1B2C3D/report_files/filelist.xml", 'Content-Type: text/xml; charset="utf-8"'], b'<xml><File HRef="../report.htm"/></xml>')],
        b"This document is a Single File Web Page, also known as a Web Archive file.  If you are seeing this message, your browser\n"
        b"or editor doesn't support Web Archive files.\n")

# Internet Explorer: a page of frames, one of them in Cyrillic in an old charset.
message("ie-frames.mht",
        ["From: <Saved by Windows Internet Explorer 8>", "Subject: Weather archive",
         "Date: Tue, 28 Aug 2012 09:53:28 +0300", "MIME-Version: 1.0",
         'Content-Type: multipart/related;', '\ttype="text/html";', '\tboundary="----=_NextPart_000_0000_01CD8502.F991E790"',
         "X-MimeOLE: Produced By Microsoft MimeOLE V6.00.2900.6157"],
        "----=_NextPart_000_0000_01CD8502.F991E790",
        [part(['Content-Type: text/html;\n\tcharset="Windows-1252"', "Content-Location: http://weather.example/index.html"],
              b'<html><head><title>Weather archive</title></head><frameset cols="20%,80%"><frame src="menu.html" name="menu"><frame src="pages/aug.html" name="main">'
              b"<noframes>Your browser shows no frames.</noframes></frameset></html>"),
         part(['Content-Type: text/html;\n\tcharset="Windows-1252"', "Content-Location: http://weather.example/menu.html"],
              b'<html><head><title>Menu</title></head><body><a href="pages/aug.html" target="main">August</a></body></html>'),
         part(['Content-Type: text/html;\n\tcharset="koi8-r"', "Content-Location: http://weather.example/pages/aug.html"],
              '<html><head><title>\u0410\u0432\u0433\u0443\u0441\u0442</title><base href="http://weather.example/data/"></head><body background="../bridge.png"><h1>\u0410\u0432\u0433\u0443\u0441\u0442</h1>'
              '<p>\u0414\u043e\u0436\u0434\u044c \u0438 \u0432\u0435\u0442\u0435\u0440. <a href="aug.csv">\u0414\u0430\u043d\u043d\u044b\u0435</a></p></body></html>'.encode("koi8-r")),
         part(["Content-Type: image/png", "Content-Location: http://weather.example/bridge.png"], bridge, "base64")],
        b"This is a multi-part message in MIME format.\n")

# Safari: a property list with the page, its files, and an archive of its own for each frame.
def resource(url, kind, data, encoding=None):
    r = {"WebResourceURL": url, "WebResourceMIMEType": kind, "WebResourceData": data, "WebResourceFrameName": ""}
    if encoding:
        r["WebResourceTextEncodingName"] = encoding
    return r

css = open(os.path.join(source, "sub", "style.css"), "rb").read().replace(b"../paper.png", b"../bridge.png")
page = """<html><head><meta charset="utf-8"><title>Bridges in Safari</title><link rel="stylesheet" href="sub/style.css"></head><body>
<h1>Bridges</h1><p>\u201cStone\u201d and steel, <a href="list.html">the list</a>.</p><img src="bridge.png" alt="Bridge">
<iframe src="sub/frame.html"></iframe></body></html>"""
archive = {
    "WebMainResource": resource("http://bridges.example/index.html", "text/html", page.encode("utf-8"), "UTF-8"),
    "WebSubresources": [resource("http://bridges.example/bridge.png", "image/png", bridge),
                        resource("http://bridges.example/sub/style.css", "text/css", css, "utf-8")],
    "WebSubframeArchives": [{"WebMainResource": resource("http://bridges.example/sub/frame.html", "text/html",
                             "<html><body><p>Wind: 4 m/s \u2191</p></body></html>".encode("utf-16-le"), "UTF-16LE")}],
}
with open(os.path.join(here, "safari-bridges.webarchive"), "wb") as f:
    plistlib.dump(archive, f, fmt=plistlib.FMT_BINARY)
