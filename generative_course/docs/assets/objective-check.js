/* Client-side check for objective items (number, choice, short) in a public grading file
   (docs/assets/grading/<id>.json, built by scripts/site/gradingfiles.py).

   READ THIS: a check that runs in the browser can be inspected. The public file holds either a tolerance
   range (numbers) or SHA-256 hashes of accepted answers (choice and short). Anyone who opens the file or this
   script can work out the answers, for example by hashing guesses. Use it for self-checking and practice.
   It is not secure and must not be the only record of a graded result. Official grades are in Canvas.

   Pure functions, no DOM, no network. Works in the browser (window.IST420Objective) and under Node. */
// How it is used: other scripts call IST420Objective.check(item, answer) for one question or gradeAll(file, answers) for a whole
// quiz. The "factory" wrapper below lets the same file run in the browser (global IST420Objective) and in Node for tests.
(function (root, factory) {
  // If a CommonJS module system exists (Node), export the API; otherwise attach it to the global object (window in a browser).
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.IST420Objective = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // normalizeAnswer(text): puts a typed answer in a standard form before hashing: trimmed, lower case, runs of whitespace collapsed to one space,
  // and leading or trailing punctuation removed. Returns the cleaned string.
  /* Must match normalize_answer() in scripts/site/gradingfiles.py. */
  function normalizeAnswer(text) {
    var s = String(text).trim().toLowerCase().replace(/\s+/g, " ");
    // The regex removes spaces and the characters . , ; : ! ? ' " ( ) [ ] - from both ends of the text.
    return s.replace(/^[\s.,;:!?'"()\[\]-]+|[\s.,;:!?'"()\[\]-]+$/g, "");
  }

  /* SHA-256 of a string, as lowercase hex. UTF-8 encoded. */
  // The standard SHA-256 hash algorithm, written out by hand so no library is needed. Steps: turn the text into bytes, pad it, then process it in 64 byte
  // blocks mixing in constants. Comments below name the usual parts of the algorithm.
  function sha256Hex(str) {
    // bytes = the UTF-8 bytes of the text, K = the 64 round constants (filled below), H = the 8 starting hash values defined by the SHA-256 standard.
    var bytes = utf8(str), K = [], H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    // Find the first 64 prime numbers (2, 3, 5, ...) by trial division; the constants K come from them.
    var primes = [], n = 2;
    while (primes.length < 64) { var ok = true; for (var i = 0; i < primes.length; i++) if (n % primes[i] === 0) { ok = false; break; } if (ok) primes.push(n); n++; }
    // Each round constant is the first 32 bits of the fractional part of the cube root of a prime (4294967296 is 2 to the power 32).
    primes.forEach(function (p) { K.push(Math.floor((Math.pow(p, 1 / 3) % 1) * 4294967296) >>> 0); });
    // bitLen = message length in bits, needed for the padding.
    var bitLen = bytes.length * 8;
    // Padding step 1: append a single 1 bit (byte 0x80).
    bytes.push(0x80);
    // Padding step 2: append zero bytes until the length is 56 mod 64, leaving 8 bytes for the length.
    while (bytes.length % 64 !== 56) bytes.push(0);
    // Split the bit length into a high and a low 32 bit half.
    var hi = Math.floor(bitLen / 4294967296), lo = bitLen >>> 0;
    // Padding step 3: append the length as 8 bytes, most significant byte first.
    [hi, lo].forEach(function (w) { for (var s = 24; s >= 0; s -= 8) bytes.push((w >>> s) & 255); });
    // rotr(x, k): rotate a 32 bit number right by k bits.
    function rotr(x, k) { return (x >>> k) | (x << (32 - k)); }
    // Process the message one 64 byte block at a time.
    for (var off = 0; off < bytes.length; off += 64) {
      // w is the "message schedule" of 64 words for this block.
      var w = new Array(64);
      // The first 16 words are the block's bytes read as big endian 32 bit numbers.
      for (var t = 0; t < 16; t++) w[t] = ((bytes[off + 4 * t] << 24) | (bytes[off + 4 * t + 1] << 16) | (bytes[off + 4 * t + 2] << 8) | bytes[off + 4 * t + 3]) >>> 0;
      // The remaining 48 words are mixed from earlier ones (the sigma0 and sigma1 functions of the standard).
      for (t = 16; t < 64; t++) {
        var s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
        var s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
      }
      // Copy the current hash state into working variables a to h.
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      // 64 rounds of mixing: S1, ch ("choose"), S0 and maj ("majority") are the standard SHA-256 helper functions.
      for (t = 0; t < 64; t++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25), ch = (e & f) ^ (~e & g);
        var t1 = (h + S1 + ch + K[t] + w[t]) >>> 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22), maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      // Add this block's result into the running hash state (all arithmetic wraps at 32 bits).
      H = [(H[0] + a) >>> 0, (H[1] + b) >>> 0, (H[2] + c) >>> 0, (H[3] + d) >>> 0, (H[4] + e) >>> 0, (H[5] + f) >>> 0, (H[6] + g) >>> 0, (H[7] + h) >>> 0];
    }
    // Write the 8 final words as 8 hex digits each and join them into the 64 character hash string.
    return H.map(function (x) { return ("00000000" + x.toString(16)).slice(-8); }).join("");
  }
  // utf8(str): returns the UTF-8 bytes of a string as an array of numbers. (encodeURIComponent plus unescape is an old, compact way to get the bytes.)
  function utf8(str) {
    var out = [], s = unescape(encodeURIComponent(String(str)));
    for (var i = 0; i < s.length; i++) out.push(s.charCodeAt(i));
    return out;
  }

  // parseNumber(text): reads a typed number, ignoring commas, spaces, dollar signs and percent signs. Returns the number, or null if it is not a valid number.
  /* Numbers: accept "1,250", "$1250", "12.5%" etc. by stripping everything but digits, sign, point and exponent. */
  function parseNumber(text) {
    // Remove the characters , whitespace $ and % first.
    var s = String(text).replace(/[,\s$%]/g, "");
    // Allowed shape: optional sign, digits with an optional decimal point (or a leading point), and an optional exponent such as e3.
    if (!/^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.test(s)) return null;
    var v = parseFloat(s);
    return isFinite(v) ? v : null;
  }

  // check(item, answer) -> { correct: bool, points: number, reason? }  where item is one entry of a public file.
  /* check(item, answer) -> { correct: bool, points: number, reason? }  where item is one entry of a public file. */
  function check(item, answer) {
    if (!item || !item.check) return { correct: false, points: 0, reason: "no check defined" };
    if (answer === undefined || answer === null || String(answer).trim() === "") return { correct: false, points: 0, reason: "no answer" };
    // ok will become true if the answer is accepted.
    var ok = false;
    // Numeric item: correct when the number falls within the allowed range (1e-9 allows for tiny rounding error).
    if (item.check.kind === "range") {
      var v = parseNumber(answer);
      if (v === null) return { correct: false, points: 0, reason: "not a number" };
      ok = v >= item.check.min - 1e-9 && v <= item.check.max + 1e-9;
    // Hashed item: hash "<item id>:<normalized answer>" and see whether the result is in the list of accepted hashes.
    } else if (item.check.kind === "hash") {
      ok = item.check.hashes.indexOf(sha256Hex(item.id + ":" + normalizeAnswer(answer))) >= 0;
    }
    return { correct: ok, points: ok ? item.points : 0 };
  }

  // gradeAll(file, answers): checks every item in the public file against the answers (an object keyed by item id) and totals the points.
  /* gradeAll(publicFile, answers) -> { points, max, results: { id: { correct, points } } } */
  function gradeAll(file, answers) {
    // res = results per item, pts = points earned, max = points possible.
    var res = {}, pts = 0, max = 0;
    file.items.forEach(function (it) {
      var r = check(it, answers[it.id]);
      res[it.id] = r; pts += r.points; max += it.points;
    });
    return { points: pts, max: max, results: res };
  }

  // The public API.
  return { normalizeAnswer: normalizeAnswer, sha256Hex: sha256Hex, parseNumber: parseNumber, check: check, gradeAll: gradeAll };
});
