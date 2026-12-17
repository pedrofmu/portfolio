// preload="none" es una sugerencia. Sin src no se descarga nada hasta reproducir.
export function playVideo(video: HTMLVideoElement, src: string) {
  if (video.getAttribute("src") !== src) video.src = src;
  return video.play();
}
