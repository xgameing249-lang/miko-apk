#!/usr/bin/env python3
"""Online index.html + native layer = www/index.html (APK ke andar jayega)."""
import shutil,re,sys,os
src=sys.argv[1] if len(sys.argv)>1 else '../aivideobox/index.html'
apk=sys.argv[2] if len(sys.argv)>2 else '1'
h=open(src,encoding='utf-8').read()
n=open('www_native.js',encoding='utf-8').read().replace('var APK_VER=1;','var APK_VER=%s;'%apk)
h=re.sub(r'<link[^>]*rel=["\']manifest["\'][^>]*>','',h)
h=re.sub(r"if\('serviceWorker' in navigator\)navigator\.serviceWorker\.register\('sw\.js'\)\.catch\(\(\)=>\{\}\);",'',h)
assert '</body>' in h
h=h.replace('</body>','<script>\n'+n+'\n</script>\n</body>')
os.makedirs('www',exist_ok=True)
open('www/index.html','w',encoding='utf-8').write(h)
d=os.path.dirname(os.path.abspath(src))
for f in ('cover.jpg','miyo.jpeg'):
    p=os.path.join(d,f)
    if os.path.exists(p):shutil.copy(p,'www/'+f)
print('www ready',len(h)//1024,'KB')
