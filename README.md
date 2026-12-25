**English** | [繁體中文](README.zh-TW.md)

# YZU Portal Auto Login

A Chrome extension that fills in your student ID and password on the [Yuan Ze University Portal](https://portalx.yzu.edu.tw/PortalSocialVB/Login.aspx) login page. It can also choose Chinese or English and press the login button for you.

This is a fork of [tyzesc/Portal-OCR](https://github.com/tyzesc/Portal-OCR). The original project read the image captcha on the login page. The Portal no longer uses that captcha, so the extension now only handles autofill and login. The OCR code is kept as an [example](#ocr-example).

> This is not an official Yuan Ze University project.

## Install the extension

It is not installed from the Chrome Web Store, so you load it from a folder.

1. **Download the code.** On the [repository page](https://github.com/AkmalAgzamov1/Portal-OCR), click **Code**, then **Download ZIP**.
2. **Extract the ZIP.** Put it somewhere permanent, such as Documents. Chrome loads the extension from this folder, so it stops working if you move or delete it.
3. **Open the extensions page.** Type `chrome://extensions` in the address bar and press Enter.
4. **Turn on Developer mode.** The switch is in the top right corner.
5. **Click Load unpacked** in the top left corner.
6. **Select the `YZU-Portal-OCR-Extension` folder.** It is inside the folder you extracted. Choose the one that contains `manifest.json`, not the outer folder.

The extension **潑頭天眼通** now appears in the list. To keep its button visible, click the puzzle icon next to the address bar and pin it.

In Microsoft Edge the steps are the same, but the page is `edge://extensions`.

## Set it up

1. Click the extension's button in the toolbar. The settings open.
2. Fill in the fields:

   | Field | Meaning |
   |---|---|
   | 帳號 | Your student ID |
   | 密碼 | Your Portal password |
   | 自動登入？ | Tick it to press the login button automatically |
   | 延遲 | How long to wait before pressing the button, in milliseconds. `1000` is 1 second |
   | 語言 / Language | The language to select on the login page: 中文 or English |

3. Click **儲存** (Save). The message 儲存成功 means the settings were saved.
4. Open the [Portal login page](https://portalx.yzu.edu.tw/PortalSocialVB/Login.aspx). Your ID and password should already be filled in.

**Leave auto login off at first.** Log in once by hand to check that the password is correct. With a wrong password, auto login may keep submitting it each time the login page reloads.

## Your password

The extension saves your password in `chrome.storage.sync` without encrypting it. If Chrome sync is on, it is also copied to your other computers through your Google account. Do not use the extension on a shared computer. Chrome's built-in password manager is a safer choice if you only need autofill.

## Troubleshooting

| Problem | What to do |
|---|---|
| "Manifest file is missing or unreadable" | You selected the wrong folder. Select `YZU-Portal-OCR-Extension` |
| The fields stay empty | Save the settings again, then reload the login page |
| It stopped working after you moved the folder | Remove the extension and load it again from the new location |
| You changed or updated the code | Click the reload icon on the extension's card in `chrome://extensions` |
| Chrome shows an **Errors** button on the extension | The script also runs on other `yzu.edu.tw` pages, which have no login fields. Errors from those pages do not affect login |

To uninstall, click **Remove** on the extension's card in `chrome://extensions`.

## OCR example

`main.js` shows how the old image captcha was read with GraphicsMagick and Tesseract. **It no longer works with the live Portal**, because the Portal does not return a captcha image any more.

It was written for Ubuntu 16.04, Node.js 14, GraphicsMagick 1.3.23 and Tesseract 3.04.01.

```bash
apt install -y graphicsmagick tesseract-ocr nodejs
npm install gm tesseractocr request
```

### 1. Clean up the image

The original image has grey lines through the text and a visible border.

![Original captcha](https://i.imgur.com/1JPHVGI.png)

A 20% threshold removes most of that. The original author measured about 80% accuracy at this point.

![After one threshold](https://i.imgur.com/rWitamK.png)

Blurring and applying a second threshold removes the remaining noise and makes the strokes thicker.

```javascript
gm(image)
    .threshold(20, true)
    .blur(2, 200)
    .threshold(70, true)
    .write('gm.png')
```

![After blur and second threshold](https://i.imgur.com/0vGRUf0.png)

### 2. Read the text

```javascript
const tesseractocr = require('tesseractocr')
tesseractocr.recognize(img)
    .then(console.log)

// output: 3186
```

## Credits

Original project by [tyzesc](https://github.com/tyzesc), with contributions from [racterub](https://github.com/racterub).
