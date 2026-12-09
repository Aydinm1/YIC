/** Selection follows the foreground project, including negative and repeated laps. */
export function gallerySelectionIndex(cursor:number) {
  return ((Math.round(cursor)%4)+4)%4;
}

/** The same foreground position is highlighted for every lap, including reverse travel. */
export function galleryProjectFocus(index:number,cursor:number) {
  return Math.max(0,Math.cos((index-cursor)*Math.PI/2))**2;
}
