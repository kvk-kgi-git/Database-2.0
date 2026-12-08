// Paste your Apps Script Web App URL (ends with /exec)
const API_URL = 'https://script.google.com/macros/s/AKfycbwEBi8Fq2Of_3OuZcZutSKt8W1ojIAg6ej38d7XCGLbR4aoLF2tXqc0UzA_q2zL3WeATw/exec';

// Makes the existing google.script.run code work outside Apps Script
(function () {
  function runner(ok, fail) {
    return new Proxy({}, {
      get(_, name) {
        if (name === 'withSuccessHandler') return fn => runner(fn, fail);
        if (name === 'withFailureHandler') return fn => runner(ok, fn);
        return (...args) =>
          fetch(API_URL, { method: 'POST', body: JSON.stringify({ fn: name, args }) })
            .then(res => res.json())
            .then(data => {
              if (!data.ok) throw new Error(data.error);
              return data.result;
            })
            .then(result => ok && ok(result), error => fail && fail(error));
      }
    });
  }

  window.google = { script: {} };
  Object.defineProperty(window.google.script, 'run', { get: () => runner() });
})();
