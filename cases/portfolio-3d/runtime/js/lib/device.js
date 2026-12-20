export function capabilities() {
  return {
    fine: matchMedia('(pointer: fine)').matches,
    touch: navigator.maxTouchPoints > 0,
    saveData: !!navigator.connection?.saveData,
    compact: matchMedia('(max-width: 760px)').matches
  };
}
