class Cache {
  constructor() {
    this.store = {
      rules: [],
    };
  }

  get(key) {
    return this.store[key] ?? [];
  }

  set(key, value) {
    this.store[key] = value;
  }

  clear(key) {
    this.store[key] = [];
  }
}

module.exports = new Cache();