# AR video page

Opens the phone camera, recognises a picture, and plays a video in its place.

## 1. Try the sample

1. Put this whole folder on any HTTPS web host (for example Netlify Drop, GitHub Pages, Cloudflare Pages or your own site).
2. Show `target.jpg` on a computer screen, or print it.
3. Open your site's link on a phone, tap **Open camera**, allow the camera, and point at the picture.

Phones only allow the camera on `https://` addresses. Opening index.html as a file will not work.

## 2. Use your own picture and video

1. Open `setup.html` on your hosted site, on a computer. Choose your picture and download `targets.mind`.
2. Replace `targets.mind`, `video.mp4` and `target.jpg` in this folder with yours, using the same names.
3. Upload the folder again.

Video: MP4 with H.264 video and AAC sound, 720p or so, ideally under 10 MB.
Picture: detailed, high contrast, matt print. Plain logos, repeating patterns and glossy paper track badly.
For an exact fit, give the video the same proportions as the picture.

## Several pictures

Choose all of them together in `setup.html`, then list one video for each in `config.js`, in the same order.

## Settings

Text, sound, looping and fit are in `config.js`.

## When the picture is lost

The video keeps playing and the phone's motion sensor holds it in place (iPhones ask for motion access). Turning the phone is followed;
walking to another spot is not, so it can drift until the camera sees the picture again. Set `stayWhenLost: false` to hide it instead.

## Test on your own computer

Run `python3 -m http.server 8000` in this folder and open http://localhost:8000 (webcam works on localhost).
