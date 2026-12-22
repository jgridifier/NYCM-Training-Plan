// Keep only the tab rows stuck to the top: the title and chips scroll away.
(() => {
  const hdr = document.querySelector(".site-header");
  const pin = () => {
    // first element that should stay visible: day/date tabs if the page has them, else the page nav
    const keep = hdr.querySelector("#day-tabs, #date-tabs") || hdr.querySelector(".sitenav");
    const top = Math.max(0, keep.offsetTop - 8);
    hdr.style.top = `-${top}px`;
    document.documentElement.style.scrollPaddingTop = `${hdr.offsetHeight - top + 8}px`;
  };
  new ResizeObserver(pin).observe(hdr);
  pin();
})();
