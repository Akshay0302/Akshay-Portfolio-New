# hero pages: body class for per-page heading gap (see page.css)
for f,c in [('bmw-case-study.html','hbmw'),('aegis.html','haegis')]:
    h=open(P+f).read()
    if c not in h: open(P+f,'w').write(h.replace('<body class="ct hero">','<body class="ct hero %s">'%c,1))
