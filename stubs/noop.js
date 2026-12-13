module.exports = new Proxy(function noop() {}, {
  get() {
    return () => {};
  },
  apply() {
    return undefined;
  },
  construct() {
    return {};
  },
});
