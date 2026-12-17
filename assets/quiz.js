// The sample quiz on the home page. The first option of each card is the correct one.
(function () {
  var cards = [
    { k: "遠", r: "とおい", m: "far", o: ["Far", "To ride", "Same"] },
    { k: "急", r: "いそぐ", m: "hurry or urgent", o: ["Hurry/Urgent", "Reason/Logic", "To pass/commute"] },
    { k: "近", r: "ちかい", m: "near", o: ["Near", "Strong", "To walk"] }
  ];
  var root = document.getElementById("quiz");
  if (!root) return;
  var kanji = root.querySelector(".q-kanji");
  var opts = root.querySelector(".q-opts");
  var msg = root.querySelector(".q-msg");
  var next = root.querySelector(".q-next");
  var i = 0, score = 0, done = false;

  function show() {
    done = false;
    var c = cards[i];
    kanji.textContent = c.k;
    kanji.classList.remove("pop");
    var order = c.o.slice();
    for (var a = order.length - 1; a > 0; a--) {
      var b = Math.floor(Math.random() * (a + 1));
      var t = order[a]; order[a] = order[b]; order[b] = t;
    }
    opts.textContent = "";
    order.forEach(function (label) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = label;
      btn.addEventListener("click", function () { answer(btn, label); });
      opts.appendChild(btn);
    });
    next.hidden = true;
  }

  function say(before, after) {
    var c = cards[i];
    var ja = document.createElement("span");
    ja.lang = "ja";
    ja.textContent = c.k + "（" + c.r + "）";
    msg.textContent = before;
    msg.appendChild(ja);
    msg.appendChild(document.createTextNode(" means “" + c.m + "”." + after));
  }

  function answer(btn, label) {
    if (done) return;
    done = true;
    var right = label === cards[i].o[0];
    if (right) { score++; kanji.classList.add("pop"); }
    Array.prototype.forEach.call(opts.children, function (b) {
      b.setAttribute("aria-disabled", "true");
      if (b.textContent === cards[i].o[0]) b.classList.add("right");
    });
    if (!right) btn.classList.add("wrong");
    var last = i === cards.length - 1;
    say(right ? "Correct! " : "Not quite. ", last ? " You got " + score + " of " + cards.length + "." : "");
    next.textContent = last ? "Start again" : "Next kanji";
    next.hidden = false;
  }

  next.addEventListener("click", function () {
    i = (i + 1) % cards.length;
    if (i === 0) score = 0;
    show();
    msg.textContent = "Card " + (i + 1) + " of " + cards.length;
    opts.firstChild.focus();
  });

  show();
})();
