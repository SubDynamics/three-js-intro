/**
 * Preserves scene scale on resize.
 * https://threejs.org/manual/#faq
 *
 * @param fov number, camera.fov value
 * @param distanceFromCamera number
 * @returns number, visible height preserving scene scale
 */
export function getVisibleHeight(
  fov: number,
  distanceFromCamera: number
): number {
  const DOUBLE = 2;
  const DIVIDE_IN_HALF = 2;
  const SEMICIRCLE_DEG = 180;
  return (
    DOUBLE *
    Math.tan(((Math.PI / SEMICIRCLE_DEG) * fov) / DIVIDE_IN_HALF) *
    distanceFromCamera
  );
}
