/**
 * KUVO SplitText Utility
 * Replacement for GSAP SplitText (paid plugin).
 * Splits an element's text into individual char/word spans
 * that can be animated with GSAP.
 */

/**
 * Split element text into character spans.
 * Returns { chars: NodeList }
 */
export function splitChars(selector) {
  const elements = document.querySelectorAll(selector);
  const allChars = [];

  elements.forEach((el) => {
    const text = el.innerText;
    el.innerHTML = "";
    el.style.overflow = "hidden";

    text.split("").forEach((char) => {
      const span = document.createElement("span");
      span.textContent = char === " " ? "\u00A0" : char;
      span.style.display = "inline-block";
      span.style.overflow = "hidden";
      el.appendChild(span);
      allChars.push(span);
    });
  });

  return { chars: allChars };
}

/**
 * Split element text into word spans.
 * Returns { words: NodeList }
 */
export function splitWords(selector) {
  const elements = document.querySelectorAll(selector);
  const allWords = [];

  elements.forEach((el) => {
    const text = el.innerText;
    el.innerHTML = "";

    text.split(" ").forEach((word, i, arr) => {
      const wrapper = document.createElement("span");
      wrapper.style.overflow = "hidden";
      wrapper.style.display = "inline-block";

      const span = document.createElement("span");
      span.textContent = word;
      span.style.display = "inline-block";

      wrapper.appendChild(span);
      el.appendChild(wrapper);

      if (i < arr.length - 1) {
        el.appendChild(document.createTextNode(" "));
      }

      allWords.push(span);
    });
  });

  return { words: allWords };
}
