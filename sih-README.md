# Steam-Inventory-Helper-SIH-for-Mozilla-Firefox

# **ENG**
**THE EXTENSION IS NOT READY AND IS A TEMPORARY HACK THAT NEEDS TO BE ADDED EVERY TIME YOU OPEN FIREFOX**

This extension allows you to use Steam Inventory Helper (SIH) in the Mozilla Firefox browser.

vibe-coded something, so if an error comes up, either throw the ZIP into Claude and describe your problem for it or write here: tg:ufint / e-mail: [ufint.github@gmail.com](mailto:ufint.github@gmail.com)

**HOW TO INSTALL IN FIREFOX DEVELOPER EDITION**

Only Firefox Developer Edition / Nightly can load unsigned add-ons. Release Firefox requires signed extensions.

Temporary (works until Firefox is closed):

1. Download the latest archive from Releases.
2. Extract it into a folder.
3. Open about:debugging#/runtime/this-firefox in Firefox Developer Edition.
4. Click "Load Temporary Add-on" and select manifest.json from the extracted folder.
5. Click "Reload" if the sih.app website didn't open.

The add-on disappears after restarting Firefox — load it again.

Persistent (stays after restarts):

1. Open about:config, accept the warning, and set xpinstall.signatures.required to false.
2. Rename the downloaded archive from .zip to .xpi.
3. Open about:addons, click the gear icon, then "Install Add-on From File..." and select the .xpi file.
4. Remove the temporary copy first if you already loaded one. Restart Firefox if the add-on does not activate.

# **RUS**
**РАСШИРЕНИЕ НЕ ГОТОВО И ЯВЛЯЕТСЯ КОСТЫЛЕМ НА ВРЕМЯ, КОТОРЫЙ НУЖНО ДОБАВЛЯТЬ КАЖДЫЙ РАЗ КОГДА ВЫ ОТКРЫВАЕТЕ FIREFOX**

Расширение позволяет пользоваться Steam Inventory Helper (SIH) в браузере Mozilla Firefox

навайбкодил что то, если появилась ошибка, то либо закиньте zip в Claude и опишите ему проблему, либо напишите сюда: tg:ufint / e-mail: ufint.github@gmail.com

**КАК УСТАНОВИТЬ В FIREFOX DEVELOPER EDITION**

Неподписанные дополнения можно ставить только в Firefox Developer Edition / Nightly; обычный Firefox требует подписи.

Временно (до закрытия Firefox):

1. Скачайте крайний архив из Releases.
2. Распакуйте его в папку.
3. Откройте about:debugging#/runtime/this-firefox в Firefox Developer Edition.
4. Нажмите "Загрузить временное дополнение" и выберите manifest.json из распакованной папки.
5. Нажмите "Обновить", если сайт sih.app не открылся.

После перезапуска Firefox дополнение исчезнет — загрузите его снова.

Постоянно (сохраняется после перезапусков):

1. Откройте about:config, подтвердите предупреждение и установите xpinstall.signatures.required = false.
2. Переименуйте скачанный архив из .zip в .xpi.
3. Откройте about:addons, нажмите на шестерёнку, затем "Установить дополнение из файла..." и выберите .xpi.
4. Если временная копия уже загружена — удалите её сначала. Если дополнение не активировалось, перезапустите Firefox.

tags: Steam Inventory Helper, SIH, Mozilla Firefox, Firefox extension
