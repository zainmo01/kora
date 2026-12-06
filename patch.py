import base64,sys
s=open('predictions.js',encoding='utf-8').read()
ISDEF="function isDef(x){var f=fxn();return f.hide.indexOf(x.mid)<0&&(f.pin.indexOf(x.mid)>=0||f.l.indexOf(x.lg)>=0)}"
H=base64.b64decode(
 "ZnVuY3Rpb24gaXNEZWYoeCl7dmFyIGY9ZnhuKCk7cmV0dXJuIGYuaGlkZS5p"
 "bmRleE9mKHgubWlkKTwwJiYoZi5waW4uaW5kZXhPZih4Lm1pZCk+PTB8fGYu"
 "bC5pbmRleE9mKHgubGcpPj0wKX0KLyog2YXYp9iq2LQg2K7ZhNi1OiDZhdi0"
 "INmK2YHYttmEINmB2Yog2KrZiNmC2LnYp9iq2YouIDE1MCDYr9mC2YrZgtip"
 "INio2LnYryDYp9mE2KjYr9in2YrYqSA9INiu2YTYtSDYrdiq2Ykg2YTZiCDY"
 "p9mE2K/Yp9iq2Kcg2YXYqtij2K7YsdipICovCmZ1bmN0aW9uIGlzRmluKHgp"
 "e2lmKHgubS5zdGF0dXM9PT0ncG9zdCcpcmV0dXJuIHRydWU7dmFyIHI9Uk1b"
 "eC5taWRdO2lmKHImJnIuc3RhdHVzPT09J3Bvc3QnKXJldHVybiB0cnVlO3Jl"
 "dHVybiBEYXRlLm5vdygpPngudCs5ZTZ9Ci8qINiq2YjZgti52KfYqtmKINin"
 "2YTZhNmKINiu2YTYtdiqOiDZhdmGINin2YTYr9in2KrYpyArINmG2KrZitis"
 "2Kkg2KfZhNiz2YrYsdmB2LEg2YTZiCDYp9mE2K/Yp9iq2Kcg2YTYs9mHINmF"
 "2KrYo9iu2LHYqSAqLwpmdW5jdGlvbiBmaW5MaXN0KCl7dmFyIG91dD1bXSxE"
 "RD0odHlwZW9mIEQhPT0ndW5kZWZpbmVkJyk/RDpudWxsO2lmKCFERClyZXR1"
 "cm4gb3V0OwogT2JqZWN0LmtleXMoREQubGVhZ3VlcykuZm9yRWFjaChmdW5j"
 "dGlvbihrKXsoREQubGVhZ3Vlc1trXS5tYXRjaGVzfHxbXSkuZm9yRWFjaChm"
 "dW5jdGlvbihtKXt2YXIgbWlkPWsrJ18nK20uZGF0ZSsnXycrbS5ob21lLHA9"
 "cHJlZHNbbWlkXTtpZighcClyZXR1cm47CiAgdmFyIHQ9bmV3IERhdGUobS5k"
 "YXRlKS5nZXRUaW1lKCkscj1STVttaWRdLGhzPW0uaG9tZV9zY29yZSxhcz1t"
 "LmF3YXlfc2NvcmU7CiAgaWYociYmci5zdGF0dXM9PT0ncG9zdCcmJnIuaHMh"
 "PW51bGwpe2hzPXIuaHM7YXM9ci5hc199CiAgaWYoIShtLnN0YXR1cz09PSdw"
 "b3N0J3x8KHImJnIuc3RhdHVzPT09J3Bvc3QnKXx8RGF0ZS5ub3coKT50Kzll"
 "NikpcmV0dXJuOwogIHZhciBtbT17fTtmb3IodmFyIGtrIGluIG0pbW1ba2td"
 "PW1ba2tdO21tLmhvbWVfc2NvcmU9aHM7bW0uYXdheV9zY29yZT1hczttbS5z"
 "dGF0dXM9J3Bvc3QnOwogIG91dC5wdXNoKHttaWQ6bWlkLGxnOmssbTptbSxw"
 "OnAsdDp0LHI6KGhzIT1udWxsJiZhcyE9bnVsbCk/cHRzKHAsbW0pOm51bGx9"
 "KX0pfSk7CiBvdXQuc29ydChmdW5jdGlvbihhLGIpe3JldHVybiBiLnQtYS50"
 "fSk7cmV0dXJuIG91dH0KCg=="
 ).decode("utf-8")
L=base64.b64decode(
 "ZnVuY3Rpb24gc2FmZUxpc3QoKXt0cnl7cmV0dXJuIGxpc3RIdG1sKCl9Y2F0"
 "Y2goZSl7dHJ5e2NvbnNvbGUuZXJyb3IoJ2xpc3QnLGUpfWNhdGNoKF8pe30K"
 "IHJldHVybiAnPGRpdiBjbGFzcz0iYngiIHN0eWxlPSJwYWRkaW5nOjE4cHgg"
 "MTRweDt0ZXh0LWFsaWduOmNlbnRlciI+PHAgc3R5bGU9ImNvbG9yOnZhcigt"
 "LW11dCkiPtmF2LQg2YTYp9mC2Yog2KfZhNmF2KfYqti02KfYqiDYr9mE2YjZ"
 "gtiq2Yogwrcg2KzYsdmR2Kgg2KrYrdiv2YrYqyDYp9mE2LXZgdit2Kk8L3A+"
 "PC9kaXY+J319CmZ1bmN0aW9uIGxpc3RIdG1sKCl7dmFyIHE9bnJtKHNxKSxo"
 "PScnOwogaWYocSl7dmFyIFI9bXMoMzApLmZpbHRlcihmdW5jdGlvbih4KXty"
 "ZXR1cm4gIWlzRmluKHgpJiZucm0oeC5tLmhvbWVfYXIrJyAnK3gubS5hd2F5"
 "X2FyKS5pbmRleE9mKHEpPj0wfSkuc2xpY2UoMCw0MCk7CiAgaWYoIVIubGVu"
 "Z3RoKXJldHVybiAnPHAgc3R5bGU9ImNvbG9yOnZhcigtLW11dCkiPtmF2YHZ"
 "iti0INmF2KfYqti0INio2KfZhNin2LPZhSDYr9mHPC9wPic7CiAgcmV0dXJu"
 "IFIubWFwKGZ1bmN0aW9uKHgpe3JldHVybiAnPGRpdiBjbGFzcz0iY3QiIHN0"
 "eWxlPSJtYXJnaW46OHB4IDAgMnB4Ij48c3Bhbj4nKyhMRlt4LmxnXXx8eC5s"
 "ZykrJzwvc3Bhbj48L2Rpdj4nK2NhcmQoeCl9KS5qb2luKCcnKX0KIHZhciBn"
 "PXt9O21zKCkuZm9yRWFjaChmdW5jdGlvbih4KXtpZihpc0RlZih4KSYmIWlz"
 "RmluKHgpKShnW3gubGddPWdbeC5sZ118fFtdKS5wdXNoKHgpfSk7CiB2YXIg"
 "a3M9T1JERVIuZmlsdGVyKGZ1bmN0aW9uKGspe3JldHVybiBnW2tdfSk7T2Jq"
 "ZWN0LmtleXMoZykuZm9yRWFjaChmdW5jdGlvbihrKXtpZihrcy5pbmRleE9m"
 "KGspPDApa3MucHVzaChrKX0pOwoga3MuZm9yRWFjaChmdW5jdGlvbihrKXt2"
 "YXIgYz0nJztnW2tdLmZvckVhY2goZnVuY3Rpb24oeCl7dHJ5e2MrPWNhcmQo"
 "eCl9Y2F0Y2goZSl7fX0pO2lmKGMpaCs9JzxoMz4nKyhMRltrXXx8aykrJzwv"
 "aDM+JytjfSk7CiBpZihoKXJldHVybiBoOwogdmFyIGZuPTA7dHJ5e2ZuPWZp"
 "bkxpc3QoKS5sZW5ndGh9Y2F0Y2goZSl7fQogcmV0dXJuICc8ZGl2IGNsYXNz"
 "PSJieCIgc3R5bGU9InBhZGRpbmc6MThweCAxNHB4O3RleHQtYWxpZ246Y2Vu"
 "dGVyIj48cCBzdHlsZT0iY29sb3I6dmFyKC0tbXV0KTttYXJnaW4tYm90dG9t"
 "OjEwcHgiPtmF2YHZiti0INmF2KfYqti02KfYqiDYrNin2YrYqSDYr9mE2YjZ"
 "gtiq2Yo8L3A+JwogKyhmbj8nPGJ1dHRvbiBjbGFzcz0iYnQiIGRhdGEtdD0i"
 "ZiI+2KrZiNmC2LnYp9iq2YMg2KfZhNmE2Yog2K7ZhNi12KogPGIgY2xhc3M9"
 "Im4iPignK2ZuKycpPC9iPjwvYnV0dG9uPic6JycpKyc8L2Rpdj4nfQo="
 ).decode("utf-8")
F=base64.b64decode(
 "ZWxzZSBpZih0YWI9PT0nZicpe3ZhciBGRj1bXTt0cnl7RkY9ZmluTGlzdCgp"
 "fWNhdGNoKGUpe0ZGPVtdfQogIGlmKFNUQVRTJiZTVEFUUy50b2RheU4paCs9"
 "JzxkaXYgY2xhc3M9ImJ4IiBzdHlsZT0iZGlzcGxheTpmbGV4O2p1c3RpZnkt"
 "Y29udGVudDpzcGFjZS1iZXR3ZWVuIj48c3Bhbj7Yp9mE2YbZh9in2LHYr9mH"
 "IMK3IDxiIGNsYXNzPSJuIj4nK1NUQVRTLnRvZGF5TisnPC9iPiDZhdin2KrY"
 "tDwvc3Bhbj48YiBjbGFzcz0ibiIgc3R5bGU9ImNvbG9yOnZhcigtLWcpIj4n"
 "KyhTVEFUUy50b2RheT4wPycrJzonJykrU1RBVFMudG9kYXkrJyDZhtmC2LfY"
 "qTwvYj48L2Rpdj4nOwogIGlmKCFGRi5sZW5ndGgpaCs9JzxwIHN0eWxlPSJj"
 "b2xvcjp2YXIoLS1tdXQpIj7ZhNiz2Ycg2YXZgdmK2LQg2KrZiNmC2LnYp9iq"
 "INiu2YTYtdiqPC9wPic7CiAgRkYuc2xpY2UoMCw2MCkuZm9yRWFjaChmdW5j"
 "dGlvbih4KXt2YXIgbT14Lm07CiAgIGgrPSc8ZGl2IGNsYXNzPSJieCI+PGRp"
 "diBjbGFzcz0icm93Ij48c3BhbiBjbGFzcz0idG0iPicrY3IobS5ob21lX2Fy"
 "KStlc2MobS5ob21lX2FyKSsnPC9zcGFuPicrbXNjKG0pKyc8c3BhbiBjbGFz"
 "cz0idG0gYSI+Jytlc2MobS5hd2F5X2FyKStjcihtLmF3YXlfYXIpKyc8L3Nw"
 "YW4+PC9kaXY+JwogICArJzxkaXYgY2xhc3M9Im10Ij48c3Bhbj4nK2VzYyhM"
 "Rlt4LmxnXXx8TE5beC5sZ118fCcnKSsnIMK3IDxzcGFuIGNsYXNzPSJuIj4n"
 "K2R0eHQoeC50KSsnPC9zcGFuPjwvc3Bhbj48c3Bhbj4nKyh4LnI9PW51bGw/"
 "JzxzcGFuIGNsYXNzPSJuIiBzdHlsZT0iY29sb3I6dmFyKC0tbXV0KSI+4oCU"
 "PC9zcGFuPic6eC5yPT09Mz8nPGIgY2xhc3M9Im9rIG4iPiszINiv2YLZitmC"
 "PC9iPic6eC5yPT09MT8nPGIgY2xhc3M9Im9rIG4iPisxINmB2KfZitiyPC9i"
 "Pic6JzxzcGFuIGNsYXNzPSJuIiBzdHlsZT0iY29sb3I6dmFyKC0tbXV0KSI+"
 "MDwvc3Bhbj4nKSsnPC9zcGFuPjwvZGl2PicKICAgKyc8ZGl2IGNsYXNzPSJt"
 "dCI+PHNwYW4+2KrZiNmC2LnZgyAnK3BrYyh4Lm0seC5wLmgseC5wLmEpKyc8"
 "L3NwYW4+PC9kaXY+JytleHRyYSh4Lm1pZCxtLHgudCkrJzwvZGl2Pid9KX0K"
 "ICA="
 ).decode("utf-8")
if s.count(ISDEF)!=1: sys.exit('isdef anchor')
s=s.replace(ISDEF,H,1)
i=s.find('function listHtml(){'); j=s.find('function wc(root){',i)
if i<0 or j<i: sys.exit('list block')
s=s[:i]+L+s[j:]
k=s.find('id="pdl"')
if k<0: sys.exit('pdl anchor')
k2=s.find('listHtml()',k)
if k2<0 or k2-k>40: sys.exit('pdl call')
s=s[:k2]+'safeList()'+s[k2+10:]
i=s.find("else if(tab==='f'){"); j=s.find('else{h+=dash()',i)
if i<0 or j<i: sys.exit('tabf block')
s=s[:i]+F+s[j:]
open('predictions.js','w',encoding='utf-8').write(s)
h=open('index.html',encoding='utf-8').read()
if h.count('predictions.js?v=35')!=1: sys.exit('idx anchor')
open('index.html','w',encoding='utf-8').write(h.replace('predictions.js?v=35','predictions.js?v=36'))
w=open('sw.js',encoding='utf-8').read()
if w.count('hatef-v109')!=1: sys.exit('sw anchor')
open('sw.js','w',encoding='utf-8').write(w.replace('hatef-v109','hatef-v110'))
print('patched ok')
