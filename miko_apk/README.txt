MIKO AI - APK project (HTML app APK ke andar bundled)

PEHLI BAAR (ek hi baar):
1) Termux me signing key banao (HAMESHA yahi key use karni hai, backup rakho):
     pkg install openjdk-17 -y
     keytool -genkeypair -v -keystore miko.jks -alias miko -keyalg RSA -keysize 2048 -validity 10000
   (password do, aur "key password" par sirf Enter dabao). miko.jks ko safe jagah copy kar lo.
2) base64 nikalo:   base64 -w0 miko.jks
3) GitHub repo (miko-apk) -> Settings -> Secrets and variables -> Actions -> New secret:
     KEYSTORE_B64  = upar wala base64 text
     KS_PASS       = jo password rakha
4) Is folder ki sab files us repo me push karo.

APK BANANA:
 GitHub -> Actions -> "Build MIKO AI APK" -> Run workflow (apk_version: 1, 2, 3... har baar badhao).
 APK "Releases" me MIKO_AI.apk naam se milegi.

NAYA EDITOR DENA:
 www_src/index.html ko naye index.html se replace karo, push karo, workflow dobara chalao
 (apk_version badha ke).

UPTODOWN:
 Package: com.cvstudio.mikoai. Same package + bada version code se update upload hota hai.
 Description me features likho (offline video editor, colour grading, subtitles...). Third-party naam mat likho.
