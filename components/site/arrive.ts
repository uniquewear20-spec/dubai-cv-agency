/** For the message that takes a form's place once it has gone out. The page is shorter by then, so without this the
 *  visitor looks at whatever came after the form. Brings the message to the middle of the screen and reads it out. */
export const arrive = (el: HTMLElement | null): void => {
  if (!el) return;
  el.focus({ preventScroll: true });
  el.scrollIntoView({ block: "center" });
};
