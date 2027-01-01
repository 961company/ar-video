// The only file you normally edit.
window.AR_CONFIG = {
  // Made by setup.html from your picture(s).
  targets: 'targets.mind',

  // One video per picture, in the same order you chose the pictures in setup.html.
  videos: ['video.mp4'],

  // 'cover'   = fill the picture exactly, cropping the video if the shapes differ
  // 'contain' = show the whole video, centred on the picture
  fit: 'cover',

  // With 'cover': how far the video spills past the picture's edges. 1 = none, 1.03 = 3%.
  overlap: 1.03,

  // Keep the video in place when the camera loses the picture. false = hide it.
  stayWhenLost: true,

  loop: true,
  sound: true,

  title: 'Bring the picture to life',
  hint: 'Open the camera, then point it at the picture.',
  preview: 'target.jpg',   // picture shown on the start screen; '' to hide it
};
