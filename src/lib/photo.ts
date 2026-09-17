import type { Photo } from '../config/birthday'

export const photoSrcSet = (photo: Photo) =>
  `${photo.srcSmall} ${Math.round(photo.width / 2)}w, ${photo.src} ${photo.width}w`

export const isLandscape = (photo: Photo) => photo.width > photo.height

/** Warms the browser cache with the same candidate an <img> with these sizes will pick. */
export function preloadPhoto(photo: Photo, sizes: string) {
  const image = new Image()
  image.decoding = 'async'
  image.sizes = sizes
  image.srcset = photoSrcSet(photo)
  image.src = photo.src
}
