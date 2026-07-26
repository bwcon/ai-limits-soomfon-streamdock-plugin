"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __knownSymbol = (name, symbol2) => (symbol2 = Symbol[name]) ? symbol2 : /* @__PURE__ */ Symbol.for("Symbol." + name);
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __decoratorStart = (base) => [, , , __create(base?.[__knownSymbol("metadata")] ?? null)];
var __decoratorStrings = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"];
var __expectFn = (fn) => fn !== void 0 && typeof fn !== "function" ? __typeError("Function expected") : fn;
var __decoratorContext = (kind, name, done, metadata, fns) => ({ kind: __decoratorStrings[kind], name, metadata, addInitializer: (fn) => done._ ? __typeError("Already initialized") : fns.push(__expectFn(fn || null)) });
var __decoratorMetadata = (array2, target) => __defNormalProp(target, __knownSymbol("metadata"), array2[3]);
var __runInitializers = (array2, flags, self, value) => {
  for (var i = 0, fns = array2[flags >> 1], n = fns && fns.length; i < n; i++) flags & 1 ? fns[i].call(self) : value = fns[i].call(self, value);
  return value;
};
var __decorateElement = (array2, flags, name, decorators, target, extra) => {
  var fn, it, done, ctx, access, k = flags & 7, s = !!(flags & 8), p = !!(flags & 16);
  var j = k > 3 ? array2.length + 1 : k ? s ? 1 : 2 : 0, key = __decoratorStrings[k + 5];
  var initializers = k > 3 && (array2[j - 1] = []), extraInitializers = array2[j] || (array2[j] = []);
  var desc = k && (!p && !s && (target = target.prototype), k < 5 && (k > 3 || !p) && __getOwnPropDesc(k < 4 ? target : { get [name]() {
    return __privateGet(this, extra);
  }, set [name](x) {
    return __privateSet(this, extra, x);
  } }, name));
  k ? p && k < 4 && __name(extra, (k > 2 ? "set " : k > 1 ? "get " : "") + name) : __name(target, name);
  for (var i = decorators.length - 1; i >= 0; i--) {
    ctx = __decoratorContext(k, name, done = {}, array2[3], extraInitializers);
    if (k) {
      ctx.static = s, ctx.private = p, access = ctx.access = { has: p ? (x) => __privateIn(target, x) : (x) => name in x };
      if (k ^ 3) access.get = p ? (x) => (k ^ 1 ? __privateGet : __privateMethod)(x, target, k ^ 4 ? extra : desc.get) : (x) => x[name];
      if (k > 2) access.set = p ? (x, y) => __privateSet(x, target, y, k ^ 4 ? extra : desc.set) : (x, y) => x[name] = y;
    }
    it = (0, decorators[i])(k ? k < 4 ? p ? extra : desc[key] : k > 4 ? void 0 : { get: desc.get, set: desc.set } : target, ctx), done._ = 1;
    if (k ^ 4 || it === void 0) __expectFn(it) && (k > 4 ? initializers.unshift(it) : k ? p ? extra = it : desc[key] = it : target = it);
    else if (typeof it !== "object" || it === null) __typeError("Object expected");
    else __expectFn(fn = it.get) && (desc.get = fn), __expectFn(fn = it.set) && (desc.set = fn), __expectFn(fn = it.init) && initializers.unshift(fn);
  }
  return k || __decoratorMetadata(array2, target), desc && __defProp(target, name, desc), p ? k ^ 4 ? extra : desc : target;
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateIn = (member, obj) => Object(obj) !== obj ? __typeError('Cannot use the "in" operator on this value') : member.has(obj);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

// node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/constants.js
var require_constants = __commonJS({
  "node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/constants.js"(exports2, module2) {
    "use strict";
    var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob) BINARY_TYPES.push("blob");
    module2.exports = {
      BINARY_TYPES,
      CLOSE_TIMEOUT: 3e4,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: /* @__PURE__ */ Symbol("kIsForOnEventAttribute"),
      kListener: /* @__PURE__ */ Symbol("kListener"),
      kStatusCode: /* @__PURE__ */ Symbol("status-code"),
      kWebSocket: /* @__PURE__ */ Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/buffer-util.js"(exports2, module2) {
    "use strict";
    var { EMPTY_BUFFER } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) return list[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length) {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer, mask) {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer(data) {
      toBuffer.readOnly = true;
      if (Buffer.isBuffer(data)) return data;
      let buf;
      if (data instanceof ArrayBuffer) {
        buf = new FastBuffer(data);
      } else if (ArrayBuffer.isView(data)) {
        buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
      } else {
        buf = Buffer.from(data);
        toBuffer.readOnly = false;
      }
      return buf;
    }
    module2.exports = {
      concat,
      mask: _mask,
      toArrayBuffer,
      toBuffer,
      unmask: _unmask
    };
    if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = require("bufferutil");
        module2.exports.mask = function(source, mask, output, offset, length) {
          if (length < 48) _mask(source, mask, output, offset, length);
          else bufferUtil.mask(source, mask, output, offset, length);
        };
        module2.exports.unmask = function(buffer, mask) {
          if (buffer.length < 32) _unmask(buffer, mask);
          else bufferUtil.unmask(buffer, mask);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/limiter.js"(exports2, module2) {
    "use strict";
    var kDone = /* @__PURE__ */ Symbol("kDone");
    var kRun = /* @__PURE__ */ Symbol("kRun");
    var Limiter = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency) return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module2.exports = Limiter;
  }
});

// node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/permessage-deflate.js"(exports2, module2) {
    "use strict";
    var zlib = require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter = require_limiter();
    var { kStatusCode } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = /* @__PURE__ */ Symbol("permessage-deflate");
    var kTotalLength = /* @__PURE__ */ Symbol("total-length");
    var kCallback = /* @__PURE__ */ Symbol("callback");
    var kBuffers = /* @__PURE__ */ Symbol("buffers");
    var kError = /* @__PURE__ */ Symbol("error");
    var zlibLimiter;
    var PerMessageDeflate2 = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {Boolean} [options.isServer=false] Create the instance in either
       *     server or client mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       */
      constructor(options) {
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._maxPayload = this._options.maxPayload | 0;
        this._isServer = !!this._options.isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/reponse
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && !params.client_max_window_bits) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        const params = response[0];
        if (this._options.clientNoContextTakeover === false && params.client_no_context_takeover) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/reponse
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key) => {
            let value = params[key];
            if (value.length > 1) {
              throw new Error(`Parameter "${key}" must have only a single value`);
            }
            value = value[0];
            if (key === "client_max_window_bits") {
              if (value !== true) {
                const num2 = +value;
                if (!Number.isInteger(num2) || num2 < 8 || num2 > 15) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
                value = num2;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else if (key === "server_max_window_bits") {
              const num2 = +value;
              if (!Number.isInteger(num2) || num2 < 8 || num2 > 15) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
              value = num2;
            } else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
              if (value !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key}"`);
            }
            params[key] = value;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._inflate = zlib.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data);
        if (fin) this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          const err = this._inflate[kError];
          if (err) {
            this._inflate.close();
            this._inflate = null;
            callback(err);
            return;
          }
          const data2 = bufferUtil.concat(
            this._inflate[kBuffers],
            this._inflate[kTotalLength]
          );
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data2);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._deflate = zlib.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data);
        this._deflate.flush(zlib.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data2 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data2);
        });
      }
    };
    module2.exports = PerMessageDeflate2;
    function deflateOnData(chunk) {
      this[kBuffers].push(chunk);
      this[kTotalLength] += chunk.length;
    }
    function inflateOnData(chunk) {
      this[kTotalLength] += chunk.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk);
        return;
      }
      this[kError] = new RangeError("Max payload size exceeded");
      this[kError].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      this[kError][kStatusCode] = 1009;
      this.removeListener("data", inflateOnData);
      this.reset();
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      if (this[kError]) {
        this[kCallback](this[kError]);
        return;
      }
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/validation.js"(exports2, module2) {
    "use strict";
    var { isUtf8 } = require("buffer");
    var { hasBlob } = require_constants();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value) {
      return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
    }
    module2.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module2.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = require("utf-8-validate");
        module2.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/receiver.js"(exports2, module2) {
    "use strict";
    var { Writable } = require("stream");
    var PerMessageDeflate2 = require_permessage_deflate();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver2 = class extends Writable {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxBufferedChunks = options.maxBufferedChunks | 0;
        this._maxFragments = options.maxFragments | 0;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk, encoding, cb) {
        if (this._opcode === 8 && this._state == GET_INFO) return cb();
        if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
          cb(
            this.createError(
              RangeError,
              "Too many buffered chunks",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            )
          );
          return;
        }
        this._bufferedBytes += chunk.length;
        this._buffers.push(chunk);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        if (n === this._buffers[0].length) return this._buffers.shift();
        if (n < this._buffers[0].length) {
          const buf = this._buffers[0];
          this._buffers[0] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + n,
            buf.length - n
          );
          return new FastBuffer(buf.buffer, buf.byteOffset, n);
        }
        const dst = Buffer.allocUnsafe(n);
        do {
          const buf = this._buffers[0];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(this._buffers.shift(), offset);
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[0] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this._loop = false;
              return;
          }
        } while (this._loop);
        if (!this._errored) cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        const buf = this.consume(2);
        if ((buf[0] & 48) !== 0) {
          const error40 = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error40);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate2.extensionName]) {
          const error40 = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error40);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error40 = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error40);
            return;
          }
          if (!this._fragmented) {
            const error40 = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error40);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error40 = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error40);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error40 = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error40);
            return;
          }
          if (compressed) {
            const error40 = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error40);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error40 = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error40);
            return;
          }
        } else {
          const error40 = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error40);
          return;
        }
        if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error40 = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error40);
            return;
          }
        } else if (this._masked) {
          const error40 = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error40);
          return;
        }
        if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
        else this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num2 = buf.readUInt32BE(0);
        if (num2 > Math.pow(2, 53 - 32) - 1) {
          const error40 = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error40);
          return;
        }
        this._payloadLength = num2 * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error40 = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error40);
            return;
          }
        }
        if (this._masked) this._state = GET_MASK;
        else this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data, this._mask);
          }
        }
        if (this._opcode > 7) {
          this.controlMessage(data, cb);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data, cb);
          return;
        }
        if (data.length) {
          if (this._maxFragments > 0 && this._fragments.length >= this._maxFragments) {
            const error40 = this.createError(
              RangeError,
              "Too many message fragments",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            );
            cb(error40);
            return;
          }
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        perMessageDeflate.decompress(data, this._fin, (err, buf) => {
          if (err) return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error40 = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error40);
              return;
            }
            if (this._maxFragments > 0 && this._fragments.length >= this._maxFragments) {
              const error40 = this.createError(
                RangeError,
                "Too many message fragments",
                false,
                1008,
                "WS_ERR_TOO_MANY_BUFFERED_PARTS"
              );
              cb(error40);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO) this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data;
          if (this._binaryType === "nodebuffer") {
            data = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data = new Blob(fragments);
          } else {
            data = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error40 = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error40);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data, cb) {
        if (this._opcode === 8) {
          if (data.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error40 = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error40);
              return;
            }
            const buf = new FastBuffer(
              data.buffer,
              data.byteOffset + 2,
              data.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error40 = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error40);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module2.exports = Receiver2;
  }
});

// node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/sender.js"(exports2, module2) {
    "use strict";
    var { Duplex } = require("stream");
    var { randomFillSync } = require("crypto");
    var {
      types: { isUint8Array }
    } = require("util");
    var PerMessageDeflate2 = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer } = require_buffer_util();
    var kByteLength = /* @__PURE__ */ Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender2 = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data, options) {
        let mask;
        let merge3 = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data = Buffer.from(data);
            dataLength = data.length;
          }
        } else {
          dataLength = data.length;
          merge3 = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge3 ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1) target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask) return [target, data];
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (skipMasking) return [target, data];
        if (merge3) {
          applyMask(data, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data, mask, data, 0, dataLength);
        return [target, data];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data === void 0 || !data.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length = Buffer.byteLength(data);
          if (length > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length);
          buf.writeUInt16BE(code, 0);
          if (typeof data === "string") {
            buf.write(data, 2);
          } else if (isUint8Array(data)) {
            buf.set(data, 2);
          } else {
            throw new TypeError("Second argument must be a string or a Uint8Array");
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin) this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
          } else {
            this.getBlobData(data, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, this._compress, opts, cb]);
        } else {
          this.dispatch(data, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data = toBuffer(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {(Buffer | String)[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list, cb) {
        if (list.length === 2) {
          this._socket.cork();
          this._socket.write(list[0]);
          this._socket.write(list[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list[0], cb);
        }
      }
    };
    module2.exports = Sender2;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function") cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function") callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/event-target.js"(exports2, module2) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants();
    var kCode = /* @__PURE__ */ Symbol("kCode");
    var kData = /* @__PURE__ */ Symbol("kData");
    var kError = /* @__PURE__ */ Symbol("kError");
    var kMessage = /* @__PURE__ */ Symbol("kMessage");
    var kReason = /* @__PURE__ */ Symbol("kReason");
    var kTarget = /* @__PURE__ */ Symbol("kTarget");
    var kType = /* @__PURE__ */ Symbol("kType");
    var kWasClean = /* @__PURE__ */ Symbol("kWasClean");
    var Event2 = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType];
      }
    };
    Object.defineProperty(Event2.prototype, "target", { enumerable: true });
    Object.defineProperty(Event2.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event2 {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event2 {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent = class extends Event2 {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data, isBinary) {
            const event = new MessageEvent("message", {
              data: isBinary ? data : data.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error40) {
            const event = new ErrorEvent("error", {
              error: error40,
              message: error40.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event2("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module2.exports = {
      CloseEvent,
      ErrorEvent,
      Event: Event2,
      EventTarget,
      MessageEvent
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/extension.js"(exports2, module2) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0) dest[name] = [elem];
      else dest[name].push(elem);
    }
    function parse2(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            const name = header.slice(start, end);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (code === 32 || code === 9) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            push(params, header.slice(start, end), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end = -1;
          } else if (code === 61 && start !== -1 && end === -1) {
            paramName = header.slice(start, i);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1) start = i;
            else if (!mustUnescape) mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end === -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            let value = header.slice(start, end);
            if (mustUnescape) {
              value = value.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end === -1) end = i;
      const token = header.slice(start, end);
      if (extensionName === void 0) {
        push(offers, token, params);
      } else {
        if (paramName === void 0) {
          push(params, token, true);
        } else if (mustUnescape) {
          push(params, paramName, token.replace(/\\/g, ""));
        } else {
          push(params, paramName, token);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format(extensions) {
      return Object.keys(extensions).map((extension2) => {
        let configurations = extensions[extension2];
        if (!Array.isArray(configurations)) configurations = [configurations];
        return configurations.map((params) => {
          return [extension2].concat(
            Object.keys(params).map((k) => {
              let values = params[k];
              if (!Array.isArray(values)) values = [values];
              return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module2.exports = { format, parse: parse2 };
  }
});

// node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/websocket.js"(exports2, module2) {
    "use strict";
    var EventEmitter2 = require("events");
    var https = require("https");
    var http = require("http");
    var net = require("net");
    var tls = require("tls");
    var { randomBytes, createHash } = require("crypto");
    var { Duplex, Readable } = require("stream");
    var { URL: URL2 } = require("url");
    var PerMessageDeflate2 = require_permessage_deflate();
    var Receiver2 = require_receiver();
    var Sender2 = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES,
      CLOSE_TIMEOUT,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format, parse: parse2 } = require_extension();
    var { toBuffer } = require_buffer_util();
    var kAborted = /* @__PURE__ */ Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket2 = class _WebSocket extends EventEmitter2 {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            protocols = [];
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              protocols = [];
            } else {
              protocols = [protocols];
            }
          }
          initAsClient(this, address, protocols, options);
        } else {
          this._autoPong = options.autoPong;
          this._closeTimeout = options.closeTimeout;
          this._isServer = true;
        }
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES.includes(type)) return;
        this._binaryType = type;
        if (this._receiver) this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket) return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver2({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxBufferedChunks: options.maxBufferedChunks,
          maxFragments: options.maxFragments,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender2(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout) socket.setTimeout(0);
        if (socket.setNoDelay) socket.setNoDelay();
        if (head.length > 0) socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate2.extensionName]) {
          this._extensions[PerMessageDeflate2.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data) {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._readyState = _WebSocket.CLOSING;
        this._sender.close(code, data, !this._isServer, (err) => {
          if (err) return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.ping(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.pong(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain) this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        const opts = {
          binary: typeof data !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate2.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket2, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket2.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket2.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function") return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket2.prototype.addEventListener = addEventListener;
    WebSocket2.prototype.removeEventListener = removeEventListener;
    module2.exports = WebSocket2;
    function initAsClient(websocket, address, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        closeTimeout: CLOSE_TIMEOUT,
        protocolVersion: protocolVersions[1],
        maxBufferedChunks: 1024 * 1024,
        maxFragments: 128 * 1024,
        maxPayload: 100 * 1024 * 1024,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      websocket._autoPong = opts.autoPong;
      websocket._closeTimeout = opts.closeTimeout;
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address instanceof URL2) {
        parsedUrl = address;
      } else {
        try {
          parsedUrl = new URL2(address);
        } catch {
          throw new SyntaxError(`Invalid URL: ${address}`);
        }
      }
      if (parsedUrl.protocol === "http:") {
        parsedUrl.protocol = "ws:";
      } else if (parsedUrl.protocol === "https:") {
        parsedUrl.protocol = "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key = randomBytes(16).toString("base64");
      const request2 = isSecure ? https.request : http.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate2({
          ...opts.perMessageDeflate,
          isServer: false,
          maxPayload: opts.maxPayload
        });
        opts.headers["Sec-WebSocket-Extensions"] = format({
          [PerMessageDeflate2.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        opts.auth = `${parsedUrl.username}:${parsedUrl.password}`;
      }
      if (isIpcUrl) {
        const parts = opts.path.split(":");
        opts.socketPath = parts[0];
        opts.path = parts[1];
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key2, value] of Object.entries(headers)) {
              options.headers[key2.toLowerCase()] = value;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost) delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        req = websocket._req = request2(opts);
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request2(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted]) return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("response", (res) => {
        const location = res.headers.location;
        const statusCode = res.statusCode;
        if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL2(location, address);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket2.CONNECTING) return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt) websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse2(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate2.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate2.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxBufferedChunks: opts.maxBufferedChunks,
          maxFragments: opts.maxFragments,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket2.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net.isIP(options.host) ? "" : options.host;
      }
      return tls.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket2.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data, cb) {
      if (data) {
        const length = isBlob(data) ? data.size : toBuffer(data).length;
        if (websocket._socket) websocket._sender._bufferedBytes += length;
        else websocket._bufferedAmount += length;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeMessage = reason;
      websocket._closeCode = code;
      if (websocket._socket[kWebSocket] === void 0) return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005) websocket.close();
      else websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused) websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data, isBinary) {
      this[kWebSocket].emit("message", data, isBinary);
    }
    function receiverOnPing(data) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong) websocket.pong(data, !this._isServer, NOOP);
      websocket.emit("ping", data);
    }
    function receiverOnPong(data) {
      this[kWebSocket].emit("pong", data);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket2.CLOSED) return;
      if (websocket.readyState === WebSocket2.OPEN) {
        websocket._readyState = WebSocket2.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        websocket._closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket2.CLOSING;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
        const chunk = this.read(this._readableState.length);
        websocket._receiver.write(chunk);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk) {
      if (!this[kWebSocket]._receiver.write(chunk)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket2.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket2.CLOSING;
        this.destroy();
      }
    }
  }
});

// node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/stream.js"(exports2, module2) {
    "use strict";
    var WebSocket2 = require_websocket();
    var { Duplex } = require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream2(ws, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws.on("message", function message(msg, isBinary) {
        const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data)) ws.pause();
      });
      ws.once("error", function error40(err) {
        if (duplex.destroyed) return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws.once("close", function close() {
        if (duplex.destroyed) return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws.readyState === ws.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws.once("error", function error40(err2) {
          called = true;
          callback(err2);
        });
        ws.once("close", function close() {
          if (!called) callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy) ws.terminate();
      };
      duplex._final = function(callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._final(callback);
          });
          return;
        }
        if (ws._socket === null) return;
        if (ws._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted) duplex.destroy();
        } else {
          ws._socket.once("finish", function finish() {
            callback();
          });
          ws.close();
        }
      };
      duplex._read = function() {
        if (ws.isPaused) ws.resume();
      };
      duplex._write = function(chunk, encoding, callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._write(chunk, encoding, callback);
          });
          return;
        }
        ws.send(chunk, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module2.exports = createWebSocketStream2;
  }
});

// node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/subprotocol.js"(exports2, module2) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse2(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end === -1 && tokenChars[code] === 1) {
          if (start === -1) start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end === -1 && start !== -1) end = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end === -1) end = i;
          const protocol2 = header.slice(start, end);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module2.exports = { parse: parse2 };
  }
});

// node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "node_modules/.pnpm/ws@8.21.0/node_modules/ws/lib/websocket-server.js"(exports2, module2) {
    "use strict";
    var EventEmitter2 = require("events");
    var http = require("http");
    var { Duplex } = require("stream");
    var { createHash } = require("crypto");
    var extension2 = require_extension();
    var PerMessageDeflate2 = require_permessage_deflate();
    var subprotocol2 = require_subprotocol();
    var WebSocket2 = require_websocket();
    var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter2 {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
       *     wait for the closing handshake to finish after `websocket.close()` is
       *     called
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxBufferedChunks=1048576] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=131072] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 1024 * 1024,
          maxFragments: 128 * 1024,
          maxPayload: 100 * 1024 * 1024,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket2,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http.createServer((req, res) => {
            const body = http.STATUS_CODES[426];
            res.writeHead(426, {
              "Content-Length": body.length,
              "Content-Type": "text/plain"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true) options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version2 = +req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message);
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key === void 0 || !keyRegex.test(key)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version2 !== 13 && version2 !== 8) {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol2.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate2({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension2.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate2.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
              extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info = {
            origin: req.headers[`${version2 === 8 ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate2.extensionName]) {
          const params = extensions[PerMessageDeflate2.extensionName].params;
          const value = extension2.format({
            [PerMessageDeflate2.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws);
          ws.on("close", () => {
            this.clients.delete(ws);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws, req);
      }
    };
    module2.exports = WebSocketServer2;
    function addListeners(server, map2) {
      for (const event of Object.keys(map2)) server.on(event, map2[event]);
      return function removeListeners() {
        for (const event of Object.keys(map2)) {
          server.removeListener(event, map2[event]);
        }
      };
    }
    function emitClose(server) {
      server._state = CLOSED;
      server.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
      if (server.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});

// node_modules/.pnpm/@elgato+utils@0.4.5/node_modules/@elgato/utils/dist/i18n/language.js
var defaultLanguage = "en";

// node_modules/.pnpm/@elgato+utils@0.4.5/node_modules/@elgato/utils/dist/explicit-resource-management/deferred.js
function deferredDisposable(dispose) {
  let isDisposed = false;
  const guardedDispose = () => {
    if (!isDisposed) {
      dispose();
      isDisposed = true;
    }
  };
  return {
    [Symbol.dispose]: guardedDispose,
    dispose: guardedDispose
  };
}

// node_modules/.pnpm/@elgato+utils@0.4.5/node_modules/@elgato/utils/dist/event-emitter.js
var EventEmitter = class {
  /**
   * Underlying collection of events and their listeners.
   */
  events = /* @__PURE__ */ new Map();
  /**
   * Adds the event {@link listener} for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @param listener Event handler function.
   * @returns This instance with the {@link listener} added.
   */
  addListener(eventName, listener) {
    return this.add(eventName, listener, (listeners) => listeners.push({ listener }));
  }
  /**
   * Adds the event {@link listener} for the event named {@link eventName}, and returns a disposable capable of removing the event listener.
   * @param eventName Name of the event.
   * @param listener Event handler function.
   * @returns A disposable that removes the listener when disposed.
   */
  disposableOn(eventName, listener) {
    this.add(eventName, listener, (listeners) => listeners.push({ listener }));
    return deferredDisposable(() => this.removeListener(eventName, listener));
  }
  /**
   * Emits the {@link eventName}, invoking all event listeners with the specified {@link args}.
   * @param eventName Name of the event.
   * @param args Arguments supplied to each event listener.
   * @returns `true` when there was a listener associated with the event; otherwise `false`.
   */
  emit(eventName, ...args) {
    const listeners = this.events.get(eventName);
    if (listeners === void 0) {
      return false;
    }
    for (let i = 0; i < listeners.length; ) {
      const { listener, once } = listeners[i];
      if (once) {
        this.remove(eventName, listeners, i);
      } else {
        i++;
      }
      listener(...args);
    }
    return true;
  }
  /**
   * Gets the event names with event listeners.
   * @returns Event names.
   */
  eventNames() {
    return Array.from(this.events.keys());
  }
  /**
   * Gets the number of event listeners for the event named {@link eventName}. When a {@link listener} is defined, only matching event listeners are counted.
   * @param eventName Name of the event.
   * @param listener Optional event listener to count.
   * @returns Number of event listeners.
   */
  listenerCount(eventName, listener) {
    const listeners = this.events.get(eventName);
    if (listeners === void 0 || listener == void 0) {
      return listeners?.length || 0;
    }
    let count = 0;
    listeners.forEach((ev) => {
      if (ev.listener === listener) {
        count++;
      }
    });
    return count;
  }
  /**
   * Gets the event listeners for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @returns The event listeners.
   */
  listeners(eventName) {
    return Array.from(this.events.get(eventName) || []).map(({ listener }) => listener);
  }
  /**
   * Removes the event {@link listener} for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @param listener Event handler function.
   * @returns This instance with the event {@link listener} removed.
   */
  off(eventName, listener) {
    const listeners = this.events.get(eventName) ?? [];
    for (let i = listeners.length - 1; i >= 0; i--) {
      if (listeners[i].listener === listener) {
        this.remove(eventName, listeners, i);
      }
    }
    return this;
  }
  /**
   * Adds the event {@link listener} for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @param listener Event handler function.
   * @returns This instance with the event {@link listener} added.
   */
  on(eventName, listener) {
    return this.add(eventName, listener, (listeners) => listeners.push({ listener }));
  }
  /**
   * Adds the **one-time** event {@link listener} for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @param listener Event handler function.
   * @returns This instance with the event {@link listener} added.
   */
  once(eventName, listener) {
    return this.add(eventName, listener, (listeners) => listeners.push({ listener, once: true }));
  }
  /**
   * Adds the event {@link listener} to the beginning of the listeners for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @param listener Event handler function.
   * @returns This instance with the event {@link listener} prepended.
   */
  prependListener(eventName, listener) {
    return this.add(eventName, listener, (listeners) => listeners.splice(0, 0, { listener }));
  }
  /**
   * Adds the **one-time** event {@link listener} to the beginning of the listeners for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @param listener Event handler function.
   * @returns This instance with the event {@link listener} prepended.
   */
  prependOnceListener(eventName, listener) {
    return this.add(eventName, listener, (listeners) => listeners.splice(0, 0, { listener, once: true }));
  }
  /**
   * Removes all event listeners for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @returns This instance with the event listeners removed
   */
  removeAllListeners(eventName) {
    const listeners = this.events.get(eventName) ?? [];
    while (listeners.length > 0) {
      this.remove(eventName, listeners, 0);
    }
    this.events.delete(eventName);
    return this;
  }
  /**
   * Removes the event {@link listener} for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @param listener Event handler function.
   * @returns This instance with the event {@link listener} removed.
   */
  removeListener(eventName, listener) {
    return this.off(eventName, listener);
  }
  /**
   * Adds the event {@link listener} for the event named {@link eventName}.
   * @param eventName Name of the event.
   * @param listener Event handler function.
   * @param fn Function responsible for adding the new event handler function.
   * @returns This instance with event {@link listener} added.
   */
  add(eventName, listener, fn) {
    let listeners = this.events.get(eventName);
    if (listeners === void 0) {
      listeners = [];
      this.events.set(eventName, listeners);
    }
    fn(listeners);
    if (eventName !== "newListener") {
      const args = [eventName, listener];
      this.emit("newListener", ...args);
    }
    return this;
  }
  /**
   * Removes the listener at the given index.
   * @param eventName Name of the event.
   * @param listeners Listeners registered with the event.
   * @param index Index of the listener to remove.
   */
  remove(eventName, listeners, index) {
    const [{ listener }] = listeners.splice(index, 1);
    if (eventName !== "removeListener") {
      const args = [eventName, listener];
      this.emit("removeListener", ...args);
    }
  }
};

// node_modules/.pnpm/@elgato+utils@0.4.5/node_modules/@elgato/utils/dist/objects.js
function freeze(value) {
  if (value !== void 0 && value !== null && typeof value === "object" && !Object.isFrozen(value)) {
    Object.freeze(value);
    Object.values(value).forEach(freeze);
  }
}
function get(source, path8) {
  const props = path8.split(".");
  return props.reduce((obj, prop) => obj && obj[prop], source);
}

// node_modules/.pnpm/@elgato+utils@0.4.5/node_modules/@elgato/utils/dist/i18n/provider.js
var I18nProvider = class {
  /**
   * Backing field for the default language.
   */
  #language;
  /**
   * Map of localized resources, indexed by their language.
   */
  #translations = /* @__PURE__ */ new Map();
  /**
   * Function responsible for providing localized resources for a given language.
   */
  #readTranslations;
  /**
   * Internal events handler.
   */
  #events = new EventEmitter();
  /**
   * Initializes a new instance of the {@link I18nProvider} class.
   * @param language The default language to be used when retrieving translations for a given key.
   * @param readTranslations Function responsible for providing localized resources for a given language.
   */
  constructor(language, readTranslations) {
    this.#language = language;
    this.#readTranslations = readTranslations;
  }
  /**
   * The default language of the provider.
   * @returns The language.
   */
  get language() {
    return this.#language;
  }
  /**
   * The default language of the provider.
   * @param value The language.
   */
  set language(value) {
    if (this.#language !== value) {
      this.#language = value;
      this.#events.emit("languageChange", value);
    }
  }
  /**
   * Adds an event listener that is called when the language within the provider changes.
   * @param listener Listener function to be called.
   * @returns Resource manager that, when disposed, removes the event listener.
   */
  onLanguageChange(listener) {
    return this.#events.disposableOn("languageChange", listener);
  }
  /**
   * Translates the specified {@link key}, as defined within the resources for the {@link language}.
   * When the key is not found, the default language is checked. Alias of {@link I18nProvider.translate}.
   * @param key Key of the translation.
   * @param language Optional language to get the translation for; otherwise the default language.
   * @returns The translation; otherwise the key.
   */
  t(key, language = this.language) {
    return this.translate(key, language);
  }
  /**
   * Translates the specified {@link key}, as defined within the resources for the {@link language}.
   * When the key is not found, the default language is checked.
   * @param key Key of the translation.
   * @param language Optional language to get the translation for; otherwise the default language.
   * @returns The translation; otherwise the key.
   */
  translate(key, language = this.language) {
    const languages = /* @__PURE__ */ new Set([
      language,
      language.replaceAll("_", "-").split("-").at(0),
      defaultLanguage
    ]);
    for (const language2 of languages) {
      const resource = get(this.getTranslations(language2), key);
      if (resource) {
        return resource.toString();
      }
    }
    return key;
  }
  /**
   * Gets the translations for the specified language.
   * @param language Language whose translations are being retrieved.
   * @returns The translations; otherwise `null`.
   */
  getTranslations(language) {
    let translations = this.#translations.get(language);
    if (translations === void 0) {
      translations = this.#readTranslations(language);
      freeze(translations);
      this.#translations.set(language, translations);
    }
    return translations;
  }
};

// node_modules/.pnpm/@elgato+utils@0.4.5/node_modules/@elgato/utils/dist/enumerable.js
var Enumerable = class _Enumerable {
  /**
   * Backing function responsible for providing the iterator of items.
   */
  #items;
  /**
   * Backing function for {@link Enumerable.length}.
   */
  #length;
  /**
   * Captured iterator from the underlying iterable; used to fulfil {@link IterableIterator} methods.
   */
  #iterator;
  /**
   * Initializes a new instance of the {@link Enumerable} class.
   * @param source Source that contains the items.
   * @returns The enumerable.
   */
  constructor(source) {
    if (source instanceof _Enumerable) {
      this.#items = source.#items;
      this.#length = source.#length;
    } else if (Array.isArray(source)) {
      this.#items = () => source.values();
      this.#length = () => source.length;
    } else if (source instanceof Map || source instanceof Set) {
      this.#items = () => source.values();
      this.#length = () => source.size;
    } else {
      this.#items = source;
      this.#length = () => {
        let i = 0;
        for (const _ of this) {
          i++;
        }
        return i;
      };
    }
  }
  /**
   * Gets the number of items in the enumerable.
   * @returns The number of items.
   */
  get length() {
    return this.#length();
  }
  /**
   * Gets the iterator for the enumerable.
   * @yields The items.
   */
  *[Symbol.iterator]() {
    for (const item of this.#items()) {
      yield item;
    }
  }
  /**
   * Transforms each item within this iterator to an indexed pair, with each pair represented as an array.
   * @returns An iterator of indexed pairs.
   */
  asIndexedPairs() {
    return new _Enumerable(function* () {
      let i = 0;
      for (const item of this) {
        yield [i++, item];
      }
    }.bind(this));
  }
  /**
   * Returns an iterator with the first items dropped, up to the specified limit.
   * @param limit The number of elements to drop from the start of the iteration.
   * @returns An iterator of items after the limit.
   */
  drop(limit) {
    if (isNaN(limit) || limit < 0) {
      throw new RangeError("limit must be 0, or a positive number");
    }
    return new _Enumerable(function* () {
      let i = 0;
      for (const item of this) {
        if (i++ >= limit) {
          yield item;
        }
      }
    }.bind(this));
  }
  /**
   * Determines whether all items satisfy the specified predicate.
   * @param predicate Function that determines whether each item fulfils the predicate.
   * @returns `true` when all items satisfy the predicate; otherwise `false`.
   */
  every(predicate) {
    for (const item of this) {
      if (!predicate(item)) {
        return false;
      }
    }
    return true;
  }
  /**
   * Returns an iterator of items that meet the specified predicate..
   * @param predicate Function that determines which items to filter.
   * @returns An iterator of filtered items.
   */
  filter(predicate) {
    return new _Enumerable(function* () {
      for (const item of this) {
        if (predicate(item)) {
          yield item;
        }
      }
    }.bind(this));
  }
  /**
   * Finds the first item that satisfies the specified predicate.
   * @param predicate Predicate to match items against.
   * @returns The first item that satisfied the predicate; otherwise `undefined`.
   */
  find(predicate) {
    for (const item of this) {
      if (predicate(item)) {
        return item;
      }
    }
  }
  /**
   * Finds the last item that satisfies the specified predicate.
   * @param predicate Predicate to match items against.
   * @returns The first item that satisfied the predicate; otherwise `undefined`.
   */
  findLast(predicate) {
    let result = void 0;
    for (const item of this) {
      if (predicate(item)) {
        result = item;
      }
    }
    return result;
  }
  /**
   * Returns an iterator containing items transformed using the specified mapper function.
   * @param mapper Function responsible for transforming each item.
   * @returns An iterator of transformed items.
   */
  flatMap(mapper) {
    return new _Enumerable(function* () {
      for (const item of this) {
        for (const mapped of mapper(item)) {
          yield mapped;
        }
      }
    }.bind(this));
  }
  /**
   * Iterates over each item, and invokes the specified function.
   * @param fn Function to invoke against each item.
   */
  forEach(fn) {
    for (const item of this) {
      fn(item);
    }
  }
  /**
   * Determines whether the search item exists in the collection exists.
   * @param search Item to search for.
   * @returns `true` when the item was found; otherwise `false`.
   */
  includes(search) {
    return this.some((item) => item === search);
  }
  /**
   * Returns an iterator of mapped items using the mapper function.
   * @param mapper Function responsible for mapping the items.
   * @returns An iterator of mapped items.
   */
  map(mapper) {
    return new _Enumerable(function* () {
      for (const item of this) {
        yield mapper(item);
      }
    }.bind(this));
  }
  /**
   * Captures the underlying iterable, if it is not already captured, and gets the next item in the iterator.
   * @param args Optional values to send to the generator.
   * @returns An iterator result of the current iteration; when `done` is `false`, the current `value` is provided.
   */
  next(...args) {
    this.#iterator ??= this.#items();
    const result = this.#iterator.next(...args);
    if (result.done) {
      this.#iterator = void 0;
    }
    return result;
  }
  /**
   * Applies the accumulator function to each item, and returns the result.
   * @param accumulator Function responsible for accumulating all items within the collection.
   * @param initial Initial value supplied to the accumulator.
   * @returns Result of accumulating each value.
   */
  reduce(accumulator, initial) {
    if (this.length === 0) {
      if (initial === void 0) {
        throw new TypeError("Reduce of empty enumerable with no initial value.");
      }
      return initial;
    }
    let result = initial;
    for (const item of this) {
      if (result === void 0) {
        result = item;
      } else {
        result = accumulator(result, item);
      }
    }
    return result;
  }
  /**
   * Acts as if a `return` statement is inserted in the generator's body at the current suspended position.
   *
   * Please note, in the context of an {@link Enumerable}, calling {@link Enumerable.return} will clear the captured iterator,
   * if there is one. Subsequent calls to {@link Enumerable.next} will result in re-capturing the underlying iterable, and
   * yielding items from the beginning.
   * @param value Value to return.
   * @returns The value as an iterator result.
   */
  return(value) {
    this.#iterator = void 0;
    return { done: true, value };
  }
  /**
   * Determines whether an item in the collection exists that satisfies the specified predicate.
   * @param predicate Function used to search for an item.
   * @returns `true` when the item was found; otherwise `false`.
   */
  some(predicate) {
    for (const item of this) {
      if (predicate(item)) {
        return true;
      }
    }
    return false;
  }
  /**
   * Returns an iterator with the items, from 0, up to the specified limit.
   * @param limit Limit of items to take.
   * @returns An iterator of items from 0 to the limit.
   */
  take(limit) {
    if (isNaN(limit) || limit < 0) {
      throw new RangeError("limit must be 0, or a positive number");
    }
    return new _Enumerable(function* () {
      let i = 0;
      for (const item of this) {
        if (i++ < limit) {
          yield item;
        }
      }
    }.bind(this));
  }
  /**
   * Acts as if a `throw` statement is inserted in the generator's body at the current suspended position.
   * @param e Error to throw.
   */
  throw(e) {
    throw e;
  }
  /**
   * Converts this iterator to an array.
   * @returns The array of items from this iterator.
   */
  toArray() {
    return Array.from(this);
  }
  /**
   * Converts this iterator to serializable collection.
   * @returns The serializable collection of items.
   */
  toJSON() {
    return this.toArray();
  }
  /**
   * Converts this iterator to a string.
   * @returns The string.
   */
  toString() {
    return `${this.toArray()}`;
  }
};

// node_modules/.pnpm/@elgato+utils@0.4.5/node_modules/@elgato/utils/dist/explicit-resource-management/index.js
Symbol.dispose ??= /* @__PURE__ */ Symbol("Symbol.dispose");

// node_modules/.pnpm/@elgato+utils@0.4.5/node_modules/@elgato/utils/dist/lazy.js
var Lazy = class {
  /**
   * Private backing field for {@link Lazy.value}.
   */
  #value = void 0;
  /**
   * Factory responsible for instantiating the value.
   */
  #valueFactory;
  /**
   * Initializes a new instance of the {@link Lazy} class.
   * @param valueFactory The factory responsible for instantiating the value.
   */
  constructor(valueFactory) {
    this.#valueFactory = valueFactory;
  }
  /**
   * Gets the value.
   * @returns The value.
   */
  get value() {
    if (this.#value === void 0) {
      this.#value = this.#valueFactory();
    }
    return this.#value;
  }
};

// node_modules/.pnpm/@elgato+utils@0.4.5/node_modules/@elgato/utils/dist/promises.js
function withResolvers() {
  let resolve;
  let reject;
  const promise2 = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise: promise2, resolve, reject };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/mini/external.js
var external_exports = {};
__export(external_exports, {
  $brand: () => $brand,
  $input: () => $input,
  $output: () => $output,
  NEVER: () => NEVER,
  TimePrecision: () => TimePrecision,
  ZodMiniAny: () => ZodMiniAny,
  ZodMiniArray: () => ZodMiniArray,
  ZodMiniBase64: () => ZodMiniBase64,
  ZodMiniBase64URL: () => ZodMiniBase64URL,
  ZodMiniBigInt: () => ZodMiniBigInt,
  ZodMiniBigIntFormat: () => ZodMiniBigIntFormat,
  ZodMiniBoolean: () => ZodMiniBoolean,
  ZodMiniCIDRv4: () => ZodMiniCIDRv4,
  ZodMiniCIDRv6: () => ZodMiniCIDRv6,
  ZodMiniCUID: () => ZodMiniCUID,
  ZodMiniCUID2: () => ZodMiniCUID2,
  ZodMiniCatch: () => ZodMiniCatch,
  ZodMiniCustom: () => ZodMiniCustom,
  ZodMiniCustomStringFormat: () => ZodMiniCustomStringFormat,
  ZodMiniDate: () => ZodMiniDate,
  ZodMiniDefault: () => ZodMiniDefault,
  ZodMiniDiscriminatedUnion: () => ZodMiniDiscriminatedUnion,
  ZodMiniE164: () => ZodMiniE164,
  ZodMiniEmail: () => ZodMiniEmail,
  ZodMiniEmoji: () => ZodMiniEmoji,
  ZodMiniEnum: () => ZodMiniEnum,
  ZodMiniFile: () => ZodMiniFile,
  ZodMiniGUID: () => ZodMiniGUID,
  ZodMiniIPv4: () => ZodMiniIPv4,
  ZodMiniIPv6: () => ZodMiniIPv6,
  ZodMiniISODate: () => ZodMiniISODate,
  ZodMiniISODateTime: () => ZodMiniISODateTime,
  ZodMiniISODuration: () => ZodMiniISODuration,
  ZodMiniISOTime: () => ZodMiniISOTime,
  ZodMiniIntersection: () => ZodMiniIntersection,
  ZodMiniJWT: () => ZodMiniJWT,
  ZodMiniKSUID: () => ZodMiniKSUID,
  ZodMiniLazy: () => ZodMiniLazy,
  ZodMiniLiteral: () => ZodMiniLiteral,
  ZodMiniMap: () => ZodMiniMap,
  ZodMiniNaN: () => ZodMiniNaN,
  ZodMiniNanoID: () => ZodMiniNanoID,
  ZodMiniNever: () => ZodMiniNever,
  ZodMiniNonOptional: () => ZodMiniNonOptional,
  ZodMiniNull: () => ZodMiniNull,
  ZodMiniNullable: () => ZodMiniNullable,
  ZodMiniNumber: () => ZodMiniNumber,
  ZodMiniNumberFormat: () => ZodMiniNumberFormat,
  ZodMiniObject: () => ZodMiniObject,
  ZodMiniOptional: () => ZodMiniOptional,
  ZodMiniPipe: () => ZodMiniPipe,
  ZodMiniPrefault: () => ZodMiniPrefault,
  ZodMiniPromise: () => ZodMiniPromise,
  ZodMiniReadonly: () => ZodMiniReadonly,
  ZodMiniRecord: () => ZodMiniRecord,
  ZodMiniSet: () => ZodMiniSet,
  ZodMiniString: () => ZodMiniString,
  ZodMiniStringFormat: () => ZodMiniStringFormat,
  ZodMiniSuccess: () => ZodMiniSuccess,
  ZodMiniSymbol: () => ZodMiniSymbol,
  ZodMiniTemplateLiteral: () => ZodMiniTemplateLiteral,
  ZodMiniTransform: () => ZodMiniTransform,
  ZodMiniTuple: () => ZodMiniTuple,
  ZodMiniType: () => ZodMiniType,
  ZodMiniULID: () => ZodMiniULID,
  ZodMiniURL: () => ZodMiniURL,
  ZodMiniUUID: () => ZodMiniUUID,
  ZodMiniUndefined: () => ZodMiniUndefined,
  ZodMiniUnion: () => ZodMiniUnion,
  ZodMiniUnknown: () => ZodMiniUnknown,
  ZodMiniVoid: () => ZodMiniVoid,
  ZodMiniXID: () => ZodMiniXID,
  _default: () => _default2,
  any: () => any,
  array: () => array,
  base64: () => base642,
  base64url: () => base64url2,
  bigint: () => bigint2,
  boolean: () => boolean2,
  catch: () => _catch2,
  catchall: () => catchall,
  check: () => check,
  cidrv4: () => cidrv42,
  cidrv6: () => cidrv62,
  clone: () => clone,
  coerce: () => coerce_exports,
  config: () => config,
  core: () => core_exports2,
  cuid: () => cuid3,
  cuid2: () => cuid22,
  custom: () => custom,
  date: () => date2,
  discriminatedUnion: () => discriminatedUnion,
  e164: () => e1642,
  email: () => email2,
  emoji: () => emoji2,
  endsWith: () => _endsWith,
  enum: () => _enum2,
  extend: () => extend2,
  file: () => file,
  flattenError: () => flattenError,
  float32: () => float32,
  float64: () => float64,
  formatError: () => formatError,
  function: () => _function,
  globalRegistry: () => globalRegistry,
  gt: () => _gt,
  gte: () => _gte,
  guid: () => guid2,
  includes: () => _includes,
  instanceof: () => _instanceof,
  int: () => int,
  int32: () => int32,
  int64: () => int64,
  intersection: () => intersection,
  ipv4: () => ipv42,
  ipv6: () => ipv62,
  iso: () => iso_exports,
  json: () => json,
  jwt: () => jwt,
  keyof: () => keyof,
  ksuid: () => ksuid2,
  lazy: () => _lazy2,
  length: () => _length,
  literal: () => literal,
  locales: () => locales_exports,
  looseObject: () => looseObject,
  lowercase: () => _lowercase,
  lt: () => _lt,
  lte: () => _lte,
  map: () => map,
  maxLength: () => _maxLength,
  maxSize: () => _maxSize,
  maximum: () => _lte,
  merge: () => merge2,
  mime: () => _mime,
  minLength: () => _minLength,
  minSize: () => _minSize,
  minimum: () => _gte,
  multipleOf: () => _multipleOf,
  nan: () => nan,
  nanoid: () => nanoid2,
  nativeEnum: () => nativeEnum,
  negative: () => _negative,
  never: () => never,
  nonnegative: () => _nonnegative,
  nonoptional: () => nonoptional,
  nonpositive: () => _nonpositive,
  normalize: () => _normalize,
  null: () => _null3,
  nullable: () => nullable,
  nullish: () => nullish2,
  number: () => number2,
  object: () => object,
  omit: () => omit2,
  optional: () => optional,
  overwrite: () => _overwrite,
  parse: () => parse,
  parseAsync: () => parseAsync,
  partial: () => partial2,
  partialRecord: () => partialRecord,
  pick: () => pick2,
  pipe: () => pipe,
  positive: () => _positive,
  prefault: () => prefault,
  prettifyError: () => prettifyError,
  promise: () => promise,
  property: () => _property,
  readonly: () => readonly,
  record: () => record,
  refine: () => refine,
  regex: () => _regex,
  regexes: () => regexes_exports,
  registry: () => registry,
  required: () => required2,
  safeParse: () => safeParse,
  safeParseAsync: () => safeParseAsync,
  set: () => set,
  size: () => _size,
  startsWith: () => _startsWith,
  strictObject: () => strictObject,
  string: () => string2,
  stringFormat: () => stringFormat,
  stringbool: () => stringbool,
  success: () => success,
  symbol: () => symbol,
  templateLiteral: () => templateLiteral,
  toJSONSchema: () => toJSONSchema,
  toLowerCase: () => _toLowerCase,
  toUpperCase: () => _toUpperCase,
  transform: () => transform,
  treeifyError: () => treeifyError,
  trim: () => _trim,
  tuple: () => tuple,
  uint32: () => uint32,
  uint64: () => uint64,
  ulid: () => ulid2,
  undefined: () => _undefined3,
  union: () => union,
  unknown: () => unknown,
  uppercase: () => _uppercase,
  url: () => url,
  uuid: () => uuid2,
  uuidv4: () => uuidv4,
  uuidv6: () => uuidv6,
  uuidv7: () => uuidv7,
  void: () => _void2,
  xid: () => xid2
});

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/core/index.js
var core_exports2 = {};
__export(core_exports2, {
  $ZodAny: () => $ZodAny,
  $ZodArray: () => $ZodArray,
  $ZodAsyncError: () => $ZodAsyncError,
  $ZodBase64: () => $ZodBase64,
  $ZodBase64URL: () => $ZodBase64URL,
  $ZodBigInt: () => $ZodBigInt,
  $ZodBigIntFormat: () => $ZodBigIntFormat,
  $ZodBoolean: () => $ZodBoolean,
  $ZodCIDRv4: () => $ZodCIDRv4,
  $ZodCIDRv6: () => $ZodCIDRv6,
  $ZodCUID: () => $ZodCUID,
  $ZodCUID2: () => $ZodCUID2,
  $ZodCatch: () => $ZodCatch,
  $ZodCheck: () => $ZodCheck,
  $ZodCheckBigIntFormat: () => $ZodCheckBigIntFormat,
  $ZodCheckEndsWith: () => $ZodCheckEndsWith,
  $ZodCheckGreaterThan: () => $ZodCheckGreaterThan,
  $ZodCheckIncludes: () => $ZodCheckIncludes,
  $ZodCheckLengthEquals: () => $ZodCheckLengthEquals,
  $ZodCheckLessThan: () => $ZodCheckLessThan,
  $ZodCheckLowerCase: () => $ZodCheckLowerCase,
  $ZodCheckMaxLength: () => $ZodCheckMaxLength,
  $ZodCheckMaxSize: () => $ZodCheckMaxSize,
  $ZodCheckMimeType: () => $ZodCheckMimeType,
  $ZodCheckMinLength: () => $ZodCheckMinLength,
  $ZodCheckMinSize: () => $ZodCheckMinSize,
  $ZodCheckMultipleOf: () => $ZodCheckMultipleOf,
  $ZodCheckNumberFormat: () => $ZodCheckNumberFormat,
  $ZodCheckOverwrite: () => $ZodCheckOverwrite,
  $ZodCheckProperty: () => $ZodCheckProperty,
  $ZodCheckRegex: () => $ZodCheckRegex,
  $ZodCheckSizeEquals: () => $ZodCheckSizeEquals,
  $ZodCheckStartsWith: () => $ZodCheckStartsWith,
  $ZodCheckStringFormat: () => $ZodCheckStringFormat,
  $ZodCheckUpperCase: () => $ZodCheckUpperCase,
  $ZodCustom: () => $ZodCustom,
  $ZodCustomStringFormat: () => $ZodCustomStringFormat,
  $ZodDate: () => $ZodDate,
  $ZodDefault: () => $ZodDefault,
  $ZodDiscriminatedUnion: () => $ZodDiscriminatedUnion,
  $ZodE164: () => $ZodE164,
  $ZodEmail: () => $ZodEmail,
  $ZodEmoji: () => $ZodEmoji,
  $ZodEnum: () => $ZodEnum,
  $ZodError: () => $ZodError,
  $ZodFile: () => $ZodFile,
  $ZodFunction: () => $ZodFunction,
  $ZodGUID: () => $ZodGUID,
  $ZodIPv4: () => $ZodIPv4,
  $ZodIPv6: () => $ZodIPv6,
  $ZodISODate: () => $ZodISODate,
  $ZodISODateTime: () => $ZodISODateTime,
  $ZodISODuration: () => $ZodISODuration,
  $ZodISOTime: () => $ZodISOTime,
  $ZodIntersection: () => $ZodIntersection,
  $ZodJWT: () => $ZodJWT,
  $ZodKSUID: () => $ZodKSUID,
  $ZodLazy: () => $ZodLazy,
  $ZodLiteral: () => $ZodLiteral,
  $ZodMap: () => $ZodMap,
  $ZodNaN: () => $ZodNaN,
  $ZodNanoID: () => $ZodNanoID,
  $ZodNever: () => $ZodNever,
  $ZodNonOptional: () => $ZodNonOptional,
  $ZodNull: () => $ZodNull,
  $ZodNullable: () => $ZodNullable,
  $ZodNumber: () => $ZodNumber,
  $ZodNumberFormat: () => $ZodNumberFormat,
  $ZodObject: () => $ZodObject,
  $ZodOptional: () => $ZodOptional,
  $ZodPipe: () => $ZodPipe,
  $ZodPrefault: () => $ZodPrefault,
  $ZodPromise: () => $ZodPromise,
  $ZodReadonly: () => $ZodReadonly,
  $ZodRealError: () => $ZodRealError,
  $ZodRecord: () => $ZodRecord,
  $ZodRegistry: () => $ZodRegistry,
  $ZodSet: () => $ZodSet,
  $ZodString: () => $ZodString,
  $ZodStringFormat: () => $ZodStringFormat,
  $ZodSuccess: () => $ZodSuccess,
  $ZodSymbol: () => $ZodSymbol,
  $ZodTemplateLiteral: () => $ZodTemplateLiteral,
  $ZodTransform: () => $ZodTransform,
  $ZodTuple: () => $ZodTuple,
  $ZodType: () => $ZodType,
  $ZodULID: () => $ZodULID,
  $ZodURL: () => $ZodURL,
  $ZodUUID: () => $ZodUUID,
  $ZodUndefined: () => $ZodUndefined,
  $ZodUnion: () => $ZodUnion,
  $ZodUnknown: () => $ZodUnknown,
  $ZodVoid: () => $ZodVoid,
  $ZodXID: () => $ZodXID,
  $brand: () => $brand,
  $constructor: () => $constructor,
  $input: () => $input,
  $output: () => $output,
  Doc: () => Doc,
  JSONSchema: () => json_schema_exports,
  JSONSchemaGenerator: () => JSONSchemaGenerator,
  NEVER: () => NEVER,
  TimePrecision: () => TimePrecision,
  _any: () => _any,
  _array: () => _array,
  _base64: () => _base64,
  _base64url: () => _base64url,
  _bigint: () => _bigint,
  _boolean: () => _boolean,
  _catch: () => _catch,
  _cidrv4: () => _cidrv4,
  _cidrv6: () => _cidrv6,
  _coercedBigint: () => _coercedBigint,
  _coercedBoolean: () => _coercedBoolean,
  _coercedDate: () => _coercedDate,
  _coercedNumber: () => _coercedNumber,
  _coercedString: () => _coercedString,
  _cuid: () => _cuid,
  _cuid2: () => _cuid2,
  _custom: () => _custom,
  _date: () => _date,
  _default: () => _default,
  _discriminatedUnion: () => _discriminatedUnion,
  _e164: () => _e164,
  _email: () => _email,
  _emoji: () => _emoji2,
  _endsWith: () => _endsWith,
  _enum: () => _enum,
  _file: () => _file,
  _float32: () => _float32,
  _float64: () => _float64,
  _gt: () => _gt,
  _gte: () => _gte,
  _guid: () => _guid,
  _includes: () => _includes,
  _int: () => _int,
  _int32: () => _int32,
  _int64: () => _int64,
  _intersection: () => _intersection,
  _ipv4: () => _ipv4,
  _ipv6: () => _ipv6,
  _isoDate: () => _isoDate,
  _isoDateTime: () => _isoDateTime,
  _isoDuration: () => _isoDuration,
  _isoTime: () => _isoTime,
  _jwt: () => _jwt,
  _ksuid: () => _ksuid,
  _lazy: () => _lazy,
  _length: () => _length,
  _literal: () => _literal,
  _lowercase: () => _lowercase,
  _lt: () => _lt,
  _lte: () => _lte,
  _map: () => _map,
  _max: () => _lte,
  _maxLength: () => _maxLength,
  _maxSize: () => _maxSize,
  _mime: () => _mime,
  _min: () => _gte,
  _minLength: () => _minLength,
  _minSize: () => _minSize,
  _multipleOf: () => _multipleOf,
  _nan: () => _nan,
  _nanoid: () => _nanoid,
  _nativeEnum: () => _nativeEnum,
  _negative: () => _negative,
  _never: () => _never,
  _nonnegative: () => _nonnegative,
  _nonoptional: () => _nonoptional,
  _nonpositive: () => _nonpositive,
  _normalize: () => _normalize,
  _null: () => _null2,
  _nullable: () => _nullable,
  _number: () => _number,
  _optional: () => _optional,
  _overwrite: () => _overwrite,
  _parse: () => _parse,
  _parseAsync: () => _parseAsync,
  _pipe: () => _pipe,
  _positive: () => _positive,
  _promise: () => _promise,
  _property: () => _property,
  _readonly: () => _readonly,
  _record: () => _record,
  _refine: () => _refine,
  _regex: () => _regex,
  _safeParse: () => _safeParse,
  _safeParseAsync: () => _safeParseAsync,
  _set: () => _set,
  _size: () => _size,
  _startsWith: () => _startsWith,
  _string: () => _string,
  _stringFormat: () => _stringFormat,
  _stringbool: () => _stringbool,
  _success: () => _success,
  _symbol: () => _symbol,
  _templateLiteral: () => _templateLiteral,
  _toLowerCase: () => _toLowerCase,
  _toUpperCase: () => _toUpperCase,
  _transform: () => _transform,
  _trim: () => _trim,
  _tuple: () => _tuple,
  _uint32: () => _uint32,
  _uint64: () => _uint64,
  _ulid: () => _ulid,
  _undefined: () => _undefined2,
  _union: () => _union,
  _unknown: () => _unknown,
  _uppercase: () => _uppercase,
  _url: () => _url,
  _uuid: () => _uuid,
  _uuidv4: () => _uuidv4,
  _uuidv6: () => _uuidv6,
  _uuidv7: () => _uuidv7,
  _void: () => _void,
  _xid: () => _xid,
  clone: () => clone,
  config: () => config,
  flattenError: () => flattenError,
  formatError: () => formatError,
  function: () => _function,
  globalConfig: () => globalConfig,
  globalRegistry: () => globalRegistry,
  isValidBase64: () => isValidBase64,
  isValidBase64URL: () => isValidBase64URL,
  isValidJWT: () => isValidJWT,
  locales: () => locales_exports,
  parse: () => parse,
  parseAsync: () => parseAsync,
  prettifyError: () => prettifyError,
  regexes: () => regexes_exports,
  registry: () => registry,
  safeParse: () => safeParse,
  safeParseAsync: () => safeParseAsync,
  toDotPath: () => toDotPath,
  toJSONSchema: () => toJSONSchema,
  treeifyError: () => treeifyError,
  util: () => util_exports,
  version: () => version
});

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/core/core.js
var NEVER = Object.freeze({
  status: "aborted"
});
// @__NO_SIDE_EFFECTS__
function $constructor(name, initializer2, params) {
  function init(inst, def) {
    var _a7;
    Object.defineProperty(inst, "_zod", {
      value: inst._zod ?? {},
      enumerable: false
    });
    (_a7 = inst._zod).traits ?? (_a7.traits = /* @__PURE__ */ new Set());
    inst._zod.traits.add(name);
    initializer2(inst, def);
    for (const k in _.prototype) {
      if (!(k in inst))
        Object.defineProperty(inst, k, { value: _.prototype[k].bind(inst) });
    }
    inst._zod.constr = _;
    inst._zod.def = def;
  }
  const Parent = params?.Parent ?? Object;
  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    var _a7;
    const inst = params?.Parent ? new Definition() : this;
    init(inst, def);
    (_a7 = inst._zod).deferred ?? (_a7.deferred = []);
    for (const fn of inst._zod.deferred) {
      fn();
    }
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
var $brand = /* @__PURE__ */ Symbol("zod_brand");
var $ZodAsyncError = class extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
};
var globalConfig = {};
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/core/util.js
var util_exports = {};
__export(util_exports, {
  BIGINT_FORMAT_RANGES: () => BIGINT_FORMAT_RANGES,
  Class: () => Class,
  NUMBER_FORMAT_RANGES: () => NUMBER_FORMAT_RANGES,
  aborted: () => aborted,
  allowsEval: () => allowsEval,
  assert: () => assert,
  assertEqual: () => assertEqual,
  assertIs: () => assertIs,
  assertNever: () => assertNever,
  assertNotEqual: () => assertNotEqual,
  assignProp: () => assignProp,
  cached: () => cached,
  captureStackTrace: () => captureStackTrace,
  cleanEnum: () => cleanEnum,
  cleanRegex: () => cleanRegex,
  clone: () => clone,
  createTransparentProxy: () => createTransparentProxy,
  defineLazy: () => defineLazy,
  esc: () => esc,
  escapeRegex: () => escapeRegex,
  extend: () => extend,
  finalizeIssue: () => finalizeIssue,
  floatSafeRemainder: () => floatSafeRemainder,
  getElementAtPath: () => getElementAtPath,
  getEnumValues: () => getEnumValues,
  getLengthableOrigin: () => getLengthableOrigin,
  getParsedType: () => getParsedType,
  getSizableOrigin: () => getSizableOrigin,
  isObject: () => isObject,
  isPlainObject: () => isPlainObject,
  issue: () => issue,
  joinValues: () => joinValues,
  jsonStringifyReplacer: () => jsonStringifyReplacer,
  merge: () => merge,
  normalizeParams: () => normalizeParams,
  nullish: () => nullish,
  numKeys: () => numKeys,
  omit: () => omit,
  optionalKeys: () => optionalKeys,
  partial: () => partial,
  pick: () => pick,
  prefixIssues: () => prefixIssues,
  primitiveTypes: () => primitiveTypes,
  promiseAllObject: () => promiseAllObject,
  propertyKeyTypes: () => propertyKeyTypes,
  randomString: () => randomString,
  required: () => required,
  stringifyPrimitive: () => stringifyPrimitive,
  unwrapMessage: () => unwrapMessage
});
function assertEqual(val) {
  return val;
}
function assertNotEqual(val) {
  return val;
}
function assertIs(_arg) {
}
function assertNever(_x) {
  throw new Error();
}
function assert(_) {
}
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function joinValues(array2, separator = "|") {
  return array2.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}
function cached(getter) {
  const set2 = false;
  return {
    get value() {
      if (!set2) {
        const value = getter();
        Object.defineProperty(this, "value", { value });
        return value;
      }
      throw new Error("cached value already set");
    }
  };
}
function nullish(input) {
  return input === null || input === void 0;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = Number.parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = Number.parseInt(step.toFixed(decCount).replace(".", ""));
  return valInt % stepInt / 10 ** decCount;
}
function defineLazy(object2, key, getter) {
  const set2 = false;
  Object.defineProperty(object2, key, {
    get() {
      if (!set2) {
        const value = getter();
        object2[key] = value;
        return value;
      }
      throw new Error("cached value already set");
    },
    set(v) {
      Object.defineProperty(object2, key, {
        value: v
        // configurable: true,
      });
    },
    configurable: true
  });
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function getElementAtPath(obj, path8) {
  if (!path8)
    return obj;
  return path8.reduce((acc, key) => acc?.[key], obj);
}
function promiseAllObject(promisesObj) {
  const keys = Object.keys(promisesObj);
  const promises = keys.map((key) => promisesObj[key]);
  return Promise.all(promises).then((results) => {
    const resolvedObj = {};
    for (let i = 0; i < keys.length; i++) {
      resolvedObj[keys[i]] = results[i];
    }
    return resolvedObj;
  });
}
function randomString(length = 10) {
  const chars = "abcdefghijklmnopqrstuvwxyz";
  let str = "";
  for (let i = 0; i < length; i++) {
    str += chars[Math.floor(Math.random() * chars.length)];
  }
  return str;
}
function esc(str) {
  return JSON.stringify(str);
}
var captureStackTrace = Error.captureStackTrace ? Error.captureStackTrace : (..._args) => {
};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = cached(() => {
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === void 0)
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function numKeys(data) {
  let keyCount = 0;
  for (const key in data) {
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      keyCount++;
    }
  }
  return keyCount;
}
var getParsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return "undefined";
    case "string":
      return "string";
    case "number":
      return Number.isNaN(data) ? "nan" : "number";
    case "boolean":
      return "boolean";
    case "function":
      return "function";
    case "bigint":
      return "bigint";
    case "symbol":
      return "symbol";
    case "object":
      if (Array.isArray(data)) {
        return "array";
      }
      if (data === null) {
        return "null";
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return "promise";
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return "map";
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return "set";
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return "date";
      }
      if (typeof File !== "undefined" && data instanceof File) {
        return "file";
      }
      return "object";
    default:
      throw new Error(`Unknown data type: ${t}`);
  }
};
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
var primitiveTypes = /* @__PURE__ */ new Set(["string", "number", "bigint", "boolean", "symbol", "undefined"]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== void 0) {
    if (params?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function createTransparentProxy(getter) {
  let target;
  return new Proxy({}, {
    get(_, prop, receiver) {
      target ?? (target = getter());
      return Reflect.get(target, prop, receiver);
    },
    set(_, prop, value, receiver) {
      target ?? (target = getter());
      return Reflect.set(target, prop, value, receiver);
    },
    has(_, prop) {
      target ?? (target = getter());
      return Reflect.has(target, prop);
    },
    deleteProperty(_, prop) {
      target ?? (target = getter());
      return Reflect.deleteProperty(target, prop);
    },
    ownKeys(_) {
      target ?? (target = getter());
      return Reflect.ownKeys(target);
    },
    getOwnPropertyDescriptor(_, prop) {
      target ?? (target = getter());
      return Reflect.getOwnPropertyDescriptor(target, prop);
    },
    defineProperty(_, prop, descriptor) {
      target ?? (target = getter());
      return Reflect.defineProperty(target, prop, descriptor);
    }
  });
}
function stringifyPrimitive(value) {
  if (typeof value === "bigint")
    return value.toString() + "n";
  if (typeof value === "string")
    return `"${value}"`;
  return `${value}`;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin === "optional" && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
var BIGINT_FORMAT_RANGES = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function pick(schema, mask) {
  const newShape = {};
  const currDef = schema._zod.def;
  for (const key in mask) {
    if (!(key in currDef.shape)) {
      throw new Error(`Unrecognized key: "${key}"`);
    }
    if (!mask[key])
      continue;
    newShape[key] = currDef.shape[key];
  }
  return clone(schema, {
    ...schema._zod.def,
    shape: newShape,
    checks: []
  });
}
function omit(schema, mask) {
  const newShape = { ...schema._zod.def.shape };
  const currDef = schema._zod.def;
  for (const key in mask) {
    if (!(key in currDef.shape)) {
      throw new Error(`Unrecognized key: "${key}"`);
    }
    if (!mask[key])
      continue;
    delete newShape[key];
  }
  return clone(schema, {
    ...schema._zod.def,
    shape: newShape,
    checks: []
  });
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const def = {
    ...schema._zod.def,
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    },
    checks: []
    // delete existing checks
  };
  return clone(schema, def);
}
function merge(a, b) {
  return clone(a, {
    ...a._zod.def,
    get shape() {
      const _shape = { ...a._zod.def.shape, ...b._zod.def.shape };
      assignProp(this, "shape", _shape);
      return _shape;
    },
    catchall: b._zod.def.catchall,
    checks: []
    // delete existing checks
  });
}
function partial(Class2, schema, mask) {
  const oldShape = schema._zod.def.shape;
  const shape = { ...oldShape };
  if (mask) {
    for (const key in mask) {
      if (!(key in oldShape)) {
        throw new Error(`Unrecognized key: "${key}"`);
      }
      if (!mask[key])
        continue;
      shape[key] = Class2 ? new Class2({
        type: "optional",
        innerType: oldShape[key]
      }) : oldShape[key];
    }
  } else {
    for (const key in oldShape) {
      shape[key] = Class2 ? new Class2({
        type: "optional",
        innerType: oldShape[key]
      }) : oldShape[key];
    }
  }
  return clone(schema, {
    ...schema._zod.def,
    shape,
    checks: []
  });
}
function required(Class2, schema, mask) {
  const oldShape = schema._zod.def.shape;
  const shape = { ...oldShape };
  if (mask) {
    for (const key in mask) {
      if (!(key in shape)) {
        throw new Error(`Unrecognized key: "${key}"`);
      }
      if (!mask[key])
        continue;
      shape[key] = new Class2({
        type: "nonoptional",
        innerType: oldShape[key]
      });
    }
  } else {
    for (const key in oldShape) {
      shape[key] = new Class2({
        type: "nonoptional",
        innerType: oldShape[key]
      });
    }
  }
  return clone(schema, {
    ...schema._zod.def,
    shape,
    // optional: [],
    checks: []
  });
}
function aborted(x, startIndex = 0) {
  for (let i = startIndex; i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true)
      return true;
  }
  return false;
}
function prefixIssues(path8, issues) {
  return issues.map((iss) => {
    var _a7;
    (_a7 = iss).path ?? (_a7.path = []);
    iss.path.unshift(path8);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function finalizeIssue(iss, ctx, config2) {
  const full = { ...iss, path: iss.path ?? [] };
  if (!iss.message) {
    const message = unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config2.customError?.(iss)) ?? unwrapMessage(config2.localeError?.(iss)) ?? "Invalid input";
    full.message = message;
  }
  delete full.inst;
  delete full.continue;
  if (!ctx?.reportInput) {
    delete full.input;
  }
  return full;
}
function getSizableOrigin(input) {
  if (input instanceof Set)
    return "set";
  if (input instanceof Map)
    return "map";
  if (input instanceof File)
    return "file";
  return "unknown";
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}
function cleanEnum(obj) {
  return Object.entries(obj).filter(([k, _]) => {
    return Number.isNaN(Number.parseInt(k, 10));
  }).map((el) => el[1]);
}
var Class = class {
  constructor(..._args) {
  }
};

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/core/errors.js
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  Object.defineProperty(inst, "_zod", {
    value: inst._zod,
    enumerable: false
  });
  Object.defineProperty(inst, "issues", {
    value: def,
    enumerable: false
  });
  Object.defineProperty(inst, "message", {
    get() {
      return JSON.stringify(def, jsonStringifyReplacer, 2);
    },
    enumerable: true
    // configurable: false,
  });
  Object.defineProperty(inst, "toString", {
    value: () => inst.message,
    enumerable: false
  });
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, { Parent: Error });
function flattenError(error40, mapper = (issue2) => issue2.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error40.issues) {
    if (sub.path.length > 0) {
      fieldErrors[sub.path[0]] = fieldErrors[sub.path[0]] || [];
      fieldErrors[sub.path[0]].push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error40, _mapper) {
  const mapper = _mapper || function(issue2) {
    return issue2.message;
  };
  const fieldErrors = { _errors: [] };
  const processError = (error41) => {
    for (const issue2 of error41.issues) {
      if (issue2.code === "invalid_union" && issue2.errors.length) {
        issue2.errors.map((issues) => processError({ issues }));
      } else if (issue2.code === "invalid_key") {
        processError({ issues: issue2.issues });
      } else if (issue2.code === "invalid_element") {
        processError({ issues: issue2.issues });
      } else if (issue2.path.length === 0) {
        fieldErrors._errors.push(mapper(issue2));
      } else {
        let curr = fieldErrors;
        let i = 0;
        while (i < issue2.path.length) {
          const el = issue2.path[i];
          const terminal = i === issue2.path.length - 1;
          if (!terminal) {
            curr[el] = curr[el] || { _errors: [] };
          } else {
            curr[el] = curr[el] || { _errors: [] };
            curr[el]._errors.push(mapper(issue2));
          }
          curr = curr[el];
          i++;
        }
      }
    }
  };
  processError(error40);
  return fieldErrors;
}
function treeifyError(error40, _mapper) {
  const mapper = _mapper || function(issue2) {
    return issue2.message;
  };
  const result = { errors: [] };
  const processError = (error41, path8 = []) => {
    var _a7, _b;
    for (const issue2 of error41.issues) {
      if (issue2.code === "invalid_union" && issue2.errors.length) {
        issue2.errors.map((issues) => processError({ issues }, issue2.path));
      } else if (issue2.code === "invalid_key") {
        processError({ issues: issue2.issues }, issue2.path);
      } else if (issue2.code === "invalid_element") {
        processError({ issues: issue2.issues }, issue2.path);
      } else {
        const fullpath = [...path8, ...issue2.path];
        if (fullpath.length === 0) {
          result.errors.push(mapper(issue2));
          continue;
        }
        let curr = result;
        let i = 0;
        while (i < fullpath.length) {
          const el = fullpath[i];
          const terminal = i === fullpath.length - 1;
          if (typeof el === "string") {
            curr.properties ?? (curr.properties = {});
            (_a7 = curr.properties)[el] ?? (_a7[el] = { errors: [] });
            curr = curr.properties[el];
          } else {
            curr.items ?? (curr.items = []);
            (_b = curr.items)[el] ?? (_b[el] = { errors: [] });
            curr = curr.items[el];
          }
          if (terminal) {
            curr.errors.push(mapper(issue2));
          }
          i++;
        }
      }
    }
  };
  processError(error40);
  return result;
}
function toDotPath(path8) {
  const segs = [];
  for (const seg of path8) {
    if (typeof seg === "number")
      segs.push(`[${seg}]`);
    else if (typeof seg === "symbol")
      segs.push(`[${JSON.stringify(String(seg))}]`);
    else if (/[^\w$]/.test(seg))
      segs.push(`[${JSON.stringify(seg)}]`);
    else {
      if (segs.length)
        segs.push(".");
      segs.push(seg);
    }
  }
  return segs.join("");
}
function prettifyError(error40) {
  const lines = [];
  const issues = [...error40.issues].sort((a, b) => a.path.length - b.path.length);
  for (const issue2 of issues) {
    lines.push(`\u2716 ${issue2.message}`);
    if (issue2.path?.length)
      lines.push(`  \u2192 at ${toDotPath(issue2.path)}`);
  }
  return lines.join("\n");
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/core/parse.js
var _parse = (_Err) => (schema, value, _ctx, _params) => {
  const ctx = _ctx ? Object.assign(_ctx, { async: false }) : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError();
  }
  if (result.issues.length) {
    const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, _params?.callee);
    throw e;
  }
  return result.value;
};
var parse = /* @__PURE__ */ _parse($ZodRealError);
var _parseAsync = (_Err) => async (schema, value, _ctx, params) => {
  const ctx = _ctx ? Object.assign(_ctx, { async: true }) : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  if (result.issues.length) {
    const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, params?.callee);
    throw e;
  }
  return result.value;
};
var parseAsync = /* @__PURE__ */ _parseAsync($ZodRealError);
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError();
  }
  return result.issues.length ? {
    success: false,
    error: new (_Err ?? $ZodError)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParse = /* @__PURE__ */ _safeParse($ZodRealError);
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? Object.assign(_ctx, { async: true }) : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? {
    success: false,
    error: new _Err(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParseAsync = /* @__PURE__ */ _safeParseAsync($ZodRealError);

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/core/regexes.js
var regexes_exports = {};
__export(regexes_exports, {
  _emoji: () => _emoji,
  base64: () => base64,
  base64url: () => base64url,
  bigint: () => bigint,
  boolean: () => boolean,
  browserEmail: () => browserEmail,
  cidrv4: () => cidrv4,
  cidrv6: () => cidrv6,
  cuid: () => cuid,
  cuid2: () => cuid2,
  date: () => date,
  datetime: () => datetime,
  domain: () => domain,
  duration: () => duration,
  e164: () => e164,
  email: () => email,
  emoji: () => emoji,
  extendedDuration: () => extendedDuration,
  guid: () => guid,
  hostname: () => hostname,
  html5Email: () => html5Email,
  integer: () => integer,
  ipv4: () => ipv4,
  ipv6: () => ipv6,
  ksuid: () => ksuid,
  lowercase: () => lowercase,
  nanoid: () => nanoid,
  null: () => _null,
  number: () => number,
  rfc5322Email: () => rfc5322Email,
  string: () => string,
  time: () => time,
  ulid: () => ulid,
  undefined: () => _undefined,
  unicodeEmail: () => unicodeEmail,
  uppercase: () => uppercase,
  uuid: () => uuid,
  uuid4: () => uuid4,
  uuid6: () => uuid6,
  uuid7: () => uuid7,
  xid: () => xid
});
var cuid = /^[cC][^\s-]{8,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var extendedDuration = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version2) => {
  if (!version2)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version2}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var uuid4 = /* @__PURE__ */ uuid(4);
var uuid6 = /* @__PURE__ */ uuid(6);
var uuid7 = /* @__PURE__ */ uuid(7);
var email = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var html5Email = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
var rfc5322Email = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
var unicodeEmail = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u;
var browserEmail = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
var _emoji = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^[A-Za-z0-9_-]*$/;
var hostname = /^([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+$/;
var domain = /^([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/;
var e164 = /^\+(?:[0-9]){6,14}[0-9]$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
var date = /* @__PURE__ */ new RegExp(`^${dateSource}$`);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const time3 = timeSource({ precision: args.precision });
  const opts = ["Z"];
  if (args.local)
    opts.push("");
  if (args.offset)
    opts.push(`([+-]\\d{2}:\\d{2})`);
  const timeRegex = `${time3}(?:${opts.join("|")})`;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var string = (params) => {
  const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
  return new RegExp(`^${regex}$`);
};
var bigint = /^\d+n?$/;
var integer = /^\d+$/;
var number = /^-?\d+(?:\.\d+)?/i;
var boolean = /true|false/i;
var _null = /null/i;
var _undefined = /undefined/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a7;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a7 = inst._zod).onattach ?? (_a7.onattach = []);
});
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    const curr = (def.inclusive ? bag.maximum : bag.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    if (def.value < curr) {
      if (def.inclusive)
        bag.maximum = def.value;
      else
        bag.exclusiveMaximum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    const curr = (def.inclusive ? bag.minimum : bag.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    if (def.value > curr) {
      if (def.inclusive)
        bag.minimum = def.value;
      else
        bag.exclusiveMinimum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst2) => {
    var _a7;
    (_a7 = inst2._zod.bag).multipleOf ?? (_a7.multipleOf = def.value);
  });
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.format = def.format;
    bag.minimum = minimum;
    bag.maximum = maximum;
    if (isInt)
      bag.pattern = integer;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inst
      });
    }
  };
});
var $ZodCheckBigIntFormat = /* @__PURE__ */ $constructor("$ZodCheckBigIntFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  const [minimum, maximum] = BIGINT_FORMAT_RANGES[def.format];
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.format = def.format;
    bag.minimum = minimum;
    bag.maximum = maximum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (input < minimum) {
      payload.issues.push({
        origin: "bigint",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "bigint",
        input,
        code: "too_big",
        maximum,
        inst
      });
    }
  };
});
var $ZodCheckMaxSize = /* @__PURE__ */ $constructor("$ZodCheckMaxSize", (inst, def) => {
  var _a7;
  $ZodCheck.init(inst, def);
  (_a7 = inst._zod.def).when ?? (_a7.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.size !== void 0;
  });
  inst._zod.onattach.push((inst2) => {
    const curr = inst2._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    if (def.maximum < curr)
      inst2._zod.bag.maximum = def.maximum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const size = input.size;
    if (size <= def.maximum)
      return;
    payload.issues.push({
      origin: getSizableOrigin(input),
      code: "too_big",
      maximum: def.maximum,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinSize = /* @__PURE__ */ $constructor("$ZodCheckMinSize", (inst, def) => {
  var _a7;
  $ZodCheck.init(inst, def);
  (_a7 = inst._zod.def).when ?? (_a7.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.size !== void 0;
  });
  inst._zod.onattach.push((inst2) => {
    const curr = inst2._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    if (def.minimum > curr)
      inst2._zod.bag.minimum = def.minimum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const size = input.size;
    if (size >= def.minimum)
      return;
    payload.issues.push({
      origin: getSizableOrigin(input),
      code: "too_small",
      minimum: def.minimum,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckSizeEquals = /* @__PURE__ */ $constructor("$ZodCheckSizeEquals", (inst, def) => {
  var _a7;
  $ZodCheck.init(inst, def);
  (_a7 = inst._zod.def).when ?? (_a7.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.size !== void 0;
  });
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.minimum = def.size;
    bag.maximum = def.size;
    bag.size = def.size;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const size = input.size;
    if (size === def.size)
      return;
    const tooBig = size > def.size;
    payload.issues.push({
      origin: getSizableOrigin(input),
      ...tooBig ? { code: "too_big", maximum: def.size } : { code: "too_small", minimum: def.size },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a7;
  $ZodCheck.init(inst, def);
  (_a7 = inst._zod.def).when ?? (_a7.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== void 0;
  });
  inst._zod.onattach.push((inst2) => {
    const curr = inst2._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    if (def.maximum < curr)
      inst2._zod.bag.maximum = def.maximum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a7;
  $ZodCheck.init(inst, def);
  (_a7 = inst._zod.def).when ?? (_a7.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== void 0;
  });
  inst._zod.onattach.push((inst2) => {
    const curr = inst2._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    if (def.minimum > curr)
      inst2._zod.bag.minimum = def.minimum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a7;
  $ZodCheck.init(inst, def);
  (_a7 = inst._zod.def).when ?? (_a7.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== void 0;
  });
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.minimum = def.length;
    bag.maximum = def.length;
    bag.length = def.length;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a7, _b;
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.format = def.format;
    if (def.pattern) {
      bag.patterns ?? (bag.patterns = /* @__PURE__ */ new Set());
      bag.patterns.add(def.pattern);
    }
  });
  if (def.pattern)
    (_a7 = inst._zod).check ?? (_a7.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {
    });
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position}}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.patterns ?? (bag.patterns = /* @__PURE__ */ new Set());
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.patterns ?? (bag.patterns = /* @__PURE__ */ new Set());
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.patterns ?? (bag.patterns = /* @__PURE__ */ new Set());
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function handleCheckPropertyResult(result, payload, property) {
  if (result.issues.length) {
    payload.issues.push(...prefixIssues(property, result.issues));
  }
}
var $ZodCheckProperty = /* @__PURE__ */ $constructor("$ZodCheckProperty", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    const result = def.schema._zod.run({
      value: payload.value[def.property],
      issues: []
    }, {});
    if (result instanceof Promise) {
      return result.then((result2) => handleCheckPropertyResult(result2, payload, def.property));
    }
    handleCheckPropertyResult(result, payload, def.property);
    return;
  };
});
var $ZodCheckMimeType = /* @__PURE__ */ $constructor("$ZodCheckMimeType", (inst, def) => {
  $ZodCheck.init(inst, def);
  const mimeSet = new Set(def.mime);
  inst._zod.onattach.push((inst2) => {
    inst2._zod.bag.mime = def.mime;
  });
  inst._zod.check = (payload) => {
    if (mimeSet.has(payload.value.type))
      return;
    payload.issues.push({
      code: "invalid_value",
      values: def.mime,
      input: payload.value.type,
      inst
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/core/doc.js
var Doc = class {
  constructor(args = []) {
    this.content = [];
    this.indent = 0;
    if (this)
      this.args = args;
  }
  indented(fn) {
    this.indent += 1;
    fn(this);
    this.indent -= 1;
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split("\n").filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const args = this?.args;
    const content = this?.content ?? [``];
    const lines = [...content.map((x) => `  ${x}`)];
    return new F(...args, lines.join("\n"));
  }
};

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 0,
  patch: 0
};

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a7;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version;
  const checks = [...inst._zod.def.checks ?? []];
  if (inst._zod.traits.has("$ZodCheck")) {
    checks.unshift(inst);
  }
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a7 = inst._zod).deferred ?? (_a7.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks2, ctx) => {
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks2) {
        if (ch._zod.def.when) {
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError();
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    inst._zod.run = (payload, ctx) => {
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError();
        return result.then((result2) => runChecks(result2, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
  inst["~standard"] = {
    validate: (value) => {
      try {
        const r = safeParse(inst, value);
        return r.success ? { value: r.data } : { issues: r.error?.issues };
      } catch (_) {
        return safeParseAsync(inst, value).then((r) => r.success ? { value: r.data } : { issues: r.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  };
});
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = [...inst?._zod.bag?.patterns ?? []].pop() ?? string(inst._zod.bag);
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_2) {
      }
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === void 0)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const orig = payload.value;
      const url2 = new URL(orig);
      const href = url2.href;
      if (def.hostname) {
        def.hostname.lastIndex = 0;
        if (!def.hostname.test(url2.hostname)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid hostname",
            pattern: hostname.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.protocol) {
        def.protocol.lastIndex = 0;
        if (!def.protocol.test(url2.protocol.endsWith(":") ? url2.protocol.slice(0, -1) : url2.protocol)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid protocol",
            pattern: def.protocol.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (!orig.endsWith("/") && href.endsWith("/")) {
        payload.value = href.slice(0, -1);
      } else {
        payload.value = href;
      }
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  def.pattern ?? (def.pattern = nanoid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.format = `ipv4`;
  });
});
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.onattach.push((inst2) => {
    const bag = inst2._zod.bag;
    bag.format = `ipv6`;
  });
  inst._zod.check = (payload) => {
    try {
      new URL(`http://[${payload.value}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    const [address, prefix] = payload.value.split("/");
    try {
      if (!prefix)
        throw new Error();
      const prefixNum = Number(prefix);
      if (`${prefixNum}` !== prefix)
        throw new Error();
      if (prefixNum < 0 || prefixNum > 128)
        throw new Error();
      new URL(`http://[${address}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64);
  $ZodStringFormat.init(inst, def);
  inst._zod.onattach.push((inst2) => {
    inst2._zod.bag.contentEncoding = "base64";
  });
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isValidBase64URL(data) {
  if (!base64url.test(data))
    return false;
  const base643 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base643.padEnd(Math.ceil(base643.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64url);
  $ZodStringFormat.init(inst, def);
  inst._zod.onattach.push((inst2) => {
    inst2._zod.bag.contentEncoding = "base64url";
  });
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCustomStringFormat = /* @__PURE__ */ $constructor("$ZodCustomStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (def.fn(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: def.format,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = inst._zod.bag.pattern ?? number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {
      }
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? "Infinity" : void 0 : void 0;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {
      }
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodBigInt = /* @__PURE__ */ $constructor("$ZodBigInt", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = bigint;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = BigInt(payload.value);
      } catch (_) {
      }
    if (typeof payload.value === "bigint")
      return payload;
    payload.issues.push({
      expected: "bigint",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodBigIntFormat = /* @__PURE__ */ $constructor("$ZodBigInt", (inst, def) => {
  $ZodCheckBigIntFormat.init(inst, def);
  $ZodBigInt.init(inst, def);
});
var $ZodSymbol = /* @__PURE__ */ $constructor("$ZodSymbol", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (typeof input === "symbol")
      return payload;
    payload.issues.push({
      expected: "symbol",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodUndefined = /* @__PURE__ */ $constructor("$ZodUndefined", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _undefined;
  inst._zod.values = /* @__PURE__ */ new Set([void 0]);
  inst._zod.optin = "optional";
  inst._zod.optout = "optional";
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (typeof input === "undefined")
      return payload;
    payload.issues.push({
      expected: "undefined",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodNull = /* @__PURE__ */ $constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _null;
  inst._zod.values = /* @__PURE__ */ new Set([null]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input === null)
      return payload;
    payload.issues.push({
      expected: "null",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodAny = /* @__PURE__ */ $constructor("$ZodAny", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodVoid = /* @__PURE__ */ $constructor("$ZodVoid", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (typeof input === "undefined")
      return payload;
    payload.issues.push({
      expected: "void",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodDate = /* @__PURE__ */ $constructor("$ZodDate", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce) {
      try {
        payload.value = new Date(payload.value);
      } catch (_err) {
      }
    }
    const input = payload.value;
    const isDate = input instanceof Date;
    const isValidDate = isDate && !Number.isNaN(input.getTime());
    if (isValidDate)
      return payload;
    payload.issues.push({
      expected: "date",
      code: "invalid_type",
      input,
      ...isDate ? { received: "Invalid Date" } : {},
      inst
    });
    return payload;
  };
});
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = Array(input.length);
    const proms = [];
    for (let i = 0; i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result2) => handleArrayResult(result2, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
function handleObjectResult(result, final, key) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(key, result.issues));
  }
  final.value[key] = result.value;
}
function handleOptionalObjectResult(result, final, key, input) {
  if (result.issues.length) {
    if (input[key] === void 0) {
      if (key in input) {
        final.value[key] = void 0;
      } else {
        final.value[key] = result.value;
      }
    } else {
      final.issues.push(...prefixIssues(key, result.issues));
    }
  } else if (result.value === void 0) {
    if (key in input)
      final.value[key] = void 0;
  } else {
    final.value[key] = result.value;
  }
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const _normalized = cached(() => {
    const keys = Object.keys(def.shape);
    for (const k of keys) {
      if (!(def.shape[k] instanceof $ZodType)) {
        throw new Error(`Invalid element at key "${k}": expected a Zod schema`);
      }
    }
    const okeys = optionalKeys(def.shape);
    return {
      shape: def.shape,
      keys,
      keySet: new Set(keys),
      numKeys: keys.length,
      optionalKeys: new Set(okeys)
    };
  });
  defineLazy(inst._zod, "propValues", () => {
    const shape = def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        propValues[key] ?? (propValues[key] = /* @__PURE__ */ new Set());
        for (const v of field.values)
          propValues[key].add(v);
      }
    }
    return propValues;
  });
  const generateFastpass = (shape) => {
    const doc = new Doc(["shape", "payload", "ctx"]);
    const normalized = _normalized.value;
    const parseStr = (key) => {
      const k = esc(key);
      return `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    };
    doc.write(`const input = payload.value;`);
    const ids = /* @__PURE__ */ Object.create(null);
    let counter = 0;
    for (const key of normalized.keys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(`const newResult = {}`);
    for (const key of normalized.keys) {
      if (normalized.optionalKeys.has(key)) {
        const id = ids[key];
        doc.write(`const ${id} = ${parseStr(key)};`);
        const k = esc(key);
        doc.write(`
        if (${id}.issues.length) {
          if (input[${k}] === undefined) {
            if (${k} in input) {
              newResult[${k}] = undefined;
            }
          } else {
            payload.issues = payload.issues.concat(
              ${id}.issues.map((iss) => ({
                ...iss,
                path: iss.path ? [${k}, ...iss.path] : [${k}],
              }))
            );
          }
        } else if (${id}.value === undefined) {
          if (${k} in input) newResult[${k}] = undefined;
        } else {
          newResult[${k}] = ${id}.value;
        }
        `);
      } else {
        const id = ids[key];
        doc.write(`const ${id} = ${parseStr(key)};`);
        doc.write(`
          if (${id}.issues.length) payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${esc(key)}, ...iss.path] : [${esc(key)}]
          })));`);
        doc.write(`newResult[${esc(key)}] = ${id}.value`);
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    const fn = doc.compile();
    return (payload, ctx) => fn(shape, payload, ctx);
  };
  let fastpass;
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall2 = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
    } else {
      payload.value = {};
      const shape = value.shape;
      for (const key of value.keys) {
        const el = shape[key];
        const r = el._zod.run({ value: input[key], issues: [] }, ctx);
        const isOptional = el._zod.optin === "optional" && el._zod.optout === "optional";
        if (r instanceof Promise) {
          proms.push(r.then((r2) => isOptional ? handleOptionalObjectResult(r2, payload, key, input) : handleObjectResult(r2, payload, key)));
        } else if (isOptional) {
          handleOptionalObjectResult(r, payload, key, input);
        } else {
          handleObjectResult(r, payload, key);
        }
      }
    }
    if (!catchall2) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    const unrecognized = [];
    const keySet = value.keySet;
    const _catchall = catchall2._zod;
    const t = _catchall.def.type;
    for (const key of Object.keys(input)) {
      if (keySet.has(key))
        continue;
      if (t === "never") {
        unrecognized.push(key);
        continue;
      }
      const r = _catchall.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r2) => handleObjectResult(r2, payload, key)));
      } else {
        handleObjectResult(r, payload, key);
      }
    }
    if (unrecognized.length) {
      payload.issues.push({
        code: "unrecognized_keys",
        keys: unrecognized,
        input,
        inst
      });
    }
    if (!proms.length)
      return payload;
    return Promise.all(proms).then(() => {
      return payload;
    });
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.options.some((o) => o._zod.optin === "optional") ? "optional" : void 0);
  defineLazy(inst._zod, "optout", () => def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0);
  defineLazy(inst._zod, "values", () => {
    if (def.options.every((o) => o._zod.values)) {
      return new Set(def.options.flatMap((option2) => Array.from(option2._zod.values)));
    }
    return void 0;
  });
  defineLazy(inst._zod, "pattern", () => {
    if (def.options.every((o) => o._zod.pattern)) {
      const patterns = def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    let async = false;
    const results = [];
    for (const option2 of def.options) {
      const result = option2._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results2) => {
      return handleUnionResults(results2, payload, inst, ctx);
    });
  };
});
var $ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("$ZodDiscriminatedUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  const _super = inst._zod.parse;
  defineLazy(inst._zod, "propValues", () => {
    const propValues = {};
    for (const option2 of def.options) {
      const pv = option2._zod.propValues;
      if (!pv || Object.keys(pv).length === 0)
        throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(option2)}"`);
      for (const [k, v] of Object.entries(pv)) {
        if (!propValues[k])
          propValues[k] = /* @__PURE__ */ new Set();
        for (const val of v) {
          propValues[k].add(val);
        }
      }
    }
    return propValues;
  });
  const disc = cached(() => {
    const opts = def.options;
    const map2 = /* @__PURE__ */ new Map();
    for (const o of opts) {
      const values = o._zod.propValues[def.discriminator];
      if (!values || values.size === 0)
        throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(o)}"`);
      for (const v of values) {
        if (map2.has(v)) {
          throw new Error(`Duplicate discriminator value "${String(v)}"`);
        }
        map2.set(v, o);
      }
    }
    return map2;
  });
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isObject(input)) {
      payload.issues.push({
        code: "invalid_type",
        expected: "object",
        input,
        inst
      });
      return payload;
    }
    const opt = disc.value.get(input?.[def.discriminator]);
    if (opt) {
      return opt._zod.run(payload, ctx);
    }
    if (def.unionFallback) {
      return _super(payload, ctx);
    }
    payload.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      input,
      path: [def.discriminator],
      inst
    });
    return payload;
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left2, right2]) => {
        return handleIntersectionResults(payload, left2, right2);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  if (left.issues.length) {
    result.issues.push(...left.issues);
  }
  if (right.issues.length) {
    result.issues.push(...right.issues);
  }
  if (aborted(result))
    return result;
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodTuple = /* @__PURE__ */ $constructor("$ZodTuple", (inst, def) => {
  $ZodType.init(inst, def);
  const items = def.items;
  const optStart = items.length - [...items].reverse().findIndex((item) => item._zod.optin !== "optional");
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        input,
        inst,
        expected: "tuple",
        code: "invalid_type"
      });
      return payload;
    }
    payload.value = [];
    const proms = [];
    if (!def.rest) {
      const tooBig = input.length > items.length;
      const tooSmall = input.length < optStart - 1;
      if (tooBig || tooSmall) {
        payload.issues.push({
          input,
          inst,
          origin: "array",
          ...tooBig ? { code: "too_big", maximum: items.length } : { code: "too_small", minimum: items.length }
        });
        return payload;
      }
    }
    let i = -1;
    for (const item of items) {
      i++;
      if (i >= input.length) {
        if (i >= optStart)
          continue;
      }
      const result = item._zod.run({
        value: input[i],
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result2) => handleTupleResult(result2, payload, i)));
      } else {
        handleTupleResult(result, payload, i);
      }
    }
    if (def.rest) {
      const rest = input.slice(items.length);
      for (const el of rest) {
        i++;
        const result = def.rest._zod.run({
          value: el,
          issues: []
        }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result2) => handleTupleResult(result2, payload, i)));
        } else {
          handleTupleResult(result, payload, i);
        }
      }
    }
    if (proms.length)
      return Promise.all(proms).then(() => payload);
    return payload;
  };
});
function handleTupleResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    if (def.keyType._zod.values) {
      const values = def.keyType._zod.values;
      payload.value = {};
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result2) => {
              if (result2.issues.length) {
                payload.issues.push(...prefixIssues(key, result2.issues));
              }
              payload.value[key] = result2.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[key] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!values.has(key)) {
          unrecognized = unrecognized ?? [];
          unrecognized.push(key);
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized
        });
      }
    } else {
      payload.value = {};
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__")
          continue;
        const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        if (keyResult.issues.length) {
          payload.issues.push({
            origin: "record",
            code: "invalid_key",
            issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
            input: key,
            path: [key],
            inst
          });
          payload.value[keyResult.value] = keyResult.value;
          continue;
        }
        const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result2) => {
            if (result2.issues.length) {
              payload.issues.push(...prefixIssues(key, result2.issues));
            }
            payload.value[keyResult.value] = result2.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[keyResult.value] = result.value;
        }
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
var $ZodMap = /* @__PURE__ */ $constructor("$ZodMap", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!(input instanceof Map)) {
      payload.issues.push({
        expected: "map",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    payload.value = /* @__PURE__ */ new Map();
    for (const [key, value] of input) {
      const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
      const valueResult = def.valueType._zod.run({ value, issues: [] }, ctx);
      if (keyResult instanceof Promise || valueResult instanceof Promise) {
        proms.push(Promise.all([keyResult, valueResult]).then(([keyResult2, valueResult2]) => {
          handleMapResult(keyResult2, valueResult2, payload, key, input, inst, ctx);
        }));
      } else {
        handleMapResult(keyResult, valueResult, payload, key, input, inst, ctx);
      }
    }
    if (proms.length)
      return Promise.all(proms).then(() => payload);
    return payload;
  };
});
function handleMapResult(keyResult, valueResult, final, key, input, inst, ctx) {
  if (keyResult.issues.length) {
    if (propertyKeyTypes.has(typeof key)) {
      final.issues.push(...prefixIssues(key, keyResult.issues));
    } else {
      final.issues.push({
        origin: "map",
        code: "invalid_key",
        input,
        inst,
        issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config()))
      });
    }
  }
  if (valueResult.issues.length) {
    if (propertyKeyTypes.has(typeof key)) {
      final.issues.push(...prefixIssues(key, valueResult.issues));
    } else {
      final.issues.push({
        origin: "map",
        code: "invalid_element",
        input,
        inst,
        key,
        issues: valueResult.issues.map((iss) => finalizeIssue(iss, ctx, config()))
      });
    }
  }
  final.value.set(keyResult.value, valueResult.value);
}
var $ZodSet = /* @__PURE__ */ $constructor("$ZodSet", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!(input instanceof Set)) {
      payload.issues.push({
        input,
        inst,
        expected: "set",
        code: "invalid_type"
      });
      return payload;
    }
    const proms = [];
    payload.value = /* @__PURE__ */ new Set();
    for (const item of input) {
      const result = def.valueType._zod.run({ value: item, issues: [] }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result2) => handleSetResult(result2, payload)));
      } else
        handleSetResult(result, payload);
    }
    if (proms.length)
      return Promise.all(proms).then(() => payload);
    return payload;
  };
});
function handleSetResult(result, final) {
  if (result.issues.length) {
    final.issues.push(...result.issues);
  }
  final.value.add(result.value);
}
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  inst._zod.values = new Set(values);
  inst._zod.pattern = new RegExp(`^(${values.filter((k) => propertyKeyTypes.has(typeof k)).map((o) => typeof o === "string" ? escapeRegex(o) : o.toString()).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (inst._zod.values.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.values = new Set(def.values);
  inst._zod.pattern = new RegExp(`^(${def.values.map((o) => typeof o === "string" ? escapeRegex(o) : o ? o.toString() : String(o)).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (inst._zod.values.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodFile = /* @__PURE__ */ $constructor("$ZodFile", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input instanceof File)
      return payload;
    payload.issues.push({
      expected: "file",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const _out = def.transform(payload.value, payload);
    if (_ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output2) => {
        payload.value = output2;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError();
    }
    payload.value = _out;
    return payload;
  };
});
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.optout = "optional";
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? /* @__PURE__ */ new Set([...def.innerType._zod.values, void 0]) : void 0;
  });
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    if (def.innerType._zod.optin === "optional") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === void 0) {
      return payload;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.innerType._zod.optin);
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : void 0;
  });
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? /* @__PURE__ */ new Set([...def.innerType._zod.values, null]) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === void 0) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleDefaultResult(result2, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === void 0) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === void 0) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => {
    const v = def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== void 0)) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleNonOptionalResult(result2, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === void 0) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
var $ZodSuccess = /* @__PURE__ */ $constructor("$ZodSuccess", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => {
        payload.value = result2.issues.length === 0;
        return payload;
      });
    }
    payload.value = result.issues.length === 0;
    return payload;
  };
});
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => {
        payload.value = result2.value;
        if (result2.issues.length) {
          payload.value = def.catchValue({
            ...payload,
            error: {
              issues: result2.issues.map((iss) => finalizeIssue(iss, ctx, config()))
            },
            input: payload.value
          });
          payload.issues = [];
        }
        return payload;
      });
    }
    payload.value = result.value;
    if (result.issues.length) {
      payload.value = def.catchValue({
        ...payload,
        error: {
          issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
        },
        input: payload.value
      });
      payload.issues = [];
    }
    return payload;
  };
});
var $ZodNaN = /* @__PURE__ */ $constructor("$ZodNaN", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    if (typeof payload.value !== "number" || !Number.isNaN(payload.value)) {
      payload.issues.push({
        input: payload.value,
        inst,
        expected: "nan",
        code: "invalid_type"
      });
      return payload;
    }
    return payload;
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => def.in._zod.values);
  defineLazy(inst._zod, "optin", () => def.in._zod.optin);
  defineLazy(inst._zod, "optout", () => def.out._zod.optout);
  inst._zod.parse = (payload, ctx) => {
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left2) => handlePipeResult(left2, def, ctx));
    }
    return handlePipeResult(left, def, ctx);
  };
});
function handlePipeResult(left, def, ctx) {
  if (aborted(left)) {
    return left;
  }
  return def.out._zod.run({ value: left.value, issues: left.issues }, ctx);
}
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "propValues", () => def.innerType._zod.propValues);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "optin", () => def.innerType._zod.optin);
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  payload.value = Object.freeze(payload.value);
  return payload;
}
var $ZodTemplateLiteral = /* @__PURE__ */ $constructor("$ZodTemplateLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  const regexParts = [];
  for (const part of def.parts) {
    if (part instanceof $ZodType) {
      if (!part._zod.pattern) {
        throw new Error(`Invalid template literal part, no pattern found: ${[...part._zod.traits].shift()}`);
      }
      const source = part._zod.pattern instanceof RegExp ? part._zod.pattern.source : part._zod.pattern;
      if (!source)
        throw new Error(`Invalid template literal part: ${part._zod.traits}`);
      const start = source.startsWith("^") ? 1 : 0;
      const end = source.endsWith("$") ? source.length - 1 : source.length;
      regexParts.push(source.slice(start, end));
    } else if (part === null || primitiveTypes.has(typeof part)) {
      regexParts.push(escapeRegex(`${part}`));
    } else {
      throw new Error(`Invalid template literal part: ${part}`);
    }
  }
  inst._zod.pattern = new RegExp(`^${regexParts.join("")}$`);
  inst._zod.parse = (payload, _ctx) => {
    if (typeof payload.value !== "string") {
      payload.issues.push({
        input: payload.value,
        inst,
        expected: "template_literal",
        code: "invalid_type"
      });
      return payload;
    }
    inst._zod.pattern.lastIndex = 0;
    if (!inst._zod.pattern.test(payload.value)) {
      payload.issues.push({
        input: payload.value,
        inst,
        code: "invalid_format",
        format: "template_literal",
        pattern: inst._zod.pattern.source
      });
      return payload;
    }
    return payload;
  };
});
var $ZodPromise = /* @__PURE__ */ $constructor("$ZodPromise", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    return Promise.resolve(payload.value).then((inner) => def.innerType._zod.run({ value: inner, issues: [] }, ctx));
  };
});
var $ZodLazy = /* @__PURE__ */ $constructor("$ZodLazy", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "innerType", () => def.getter());
  defineLazy(inst._zod, "pattern", () => inst._zod.innerType._zod.pattern);
  defineLazy(inst._zod, "propValues", () => inst._zod.innerType._zod.propValues);
  defineLazy(inst._zod, "optin", () => inst._zod.innerType._zod.optin);
  defineLazy(inst._zod, "optout", () => inst._zod.innerType._zod.optout);
  inst._zod.parse = (payload, ctx) => {
    const inner = inst._zod.innerType;
    return inner._zod.run(payload, ctx);
  };
});
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r2) => handleRefineResult(r2, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      // incorporates params.error into issue reporting
      path: [...inst._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !inst._zod.def.abort
      // params: inst._zod.def.params,
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/index.js
var locales_exports = {};
__export(locales_exports, {
  ar: () => ar_default,
  az: () => az_default,
  be: () => be_default,
  ca: () => ca_default,
  cs: () => cs_default,
  de: () => de_default,
  en: () => en_default,
  eo: () => eo_default,
  es: () => es_default,
  fa: () => fa_default,
  fi: () => fi_default,
  fr: () => fr_default,
  frCA: () => fr_CA_default,
  he: () => he_default,
  hu: () => hu_default,
  id: () => id_default,
  it: () => it_default,
  ja: () => ja_default,
  kh: () => kh_default,
  ko: () => ko_default,
  mk: () => mk_default,
  ms: () => ms_default,
  nl: () => nl_default,
  no: () => no_default,
  ota: () => ota_default,
  pl: () => pl_default,
  ps: () => ps_default,
  pt: () => pt_default,
  ru: () => ru_default,
  sl: () => sl_default,
  sv: () => sv_default,
  ta: () => ta_default,
  th: () => th_default,
  tr: () => tr_default,
  ua: () => ua_default,
  ur: () => ur_default,
  vi: () => vi_default,
  zhCN: () => zh_CN_default,
  zhTW: () => zh_TW_default
});

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/ar.js
var error = () => {
  const Sizable = {
    string: { unit: "\u062D\u0631\u0641", verb: "\u0623\u0646 \u064A\u062D\u0648\u064A" },
    file: { unit: "\u0628\u0627\u064A\u062A", verb: "\u0623\u0646 \u064A\u062D\u0648\u064A" },
    array: { unit: "\u0639\u0646\u0635\u0631", verb: "\u0623\u0646 \u064A\u062D\u0648\u064A" },
    set: { unit: "\u0639\u0646\u0635\u0631", verb: "\u0623\u0646 \u064A\u062D\u0648\u064A" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "number";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "array";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "\u0645\u062F\u062E\u0644",
    email: "\u0628\u0631\u064A\u062F \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A",
    url: "\u0631\u0627\u0628\u0637",
    emoji: "\u0625\u064A\u0645\u0648\u062C\u064A",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "\u062A\u0627\u0631\u064A\u062E \u0648\u0648\u0642\u062A \u0628\u0645\u0639\u064A\u0627\u0631 ISO",
    date: "\u062A\u0627\u0631\u064A\u062E \u0628\u0645\u0639\u064A\u0627\u0631 ISO",
    time: "\u0648\u0642\u062A \u0628\u0645\u0639\u064A\u0627\u0631 ISO",
    duration: "\u0645\u062F\u0629 \u0628\u0645\u0639\u064A\u0627\u0631 ISO",
    ipv4: "\u0639\u0646\u0648\u0627\u0646 IPv4",
    ipv6: "\u0639\u0646\u0648\u0627\u0646 IPv6",
    cidrv4: "\u0645\u062F\u0649 \u0639\u0646\u0627\u0648\u064A\u0646 \u0628\u0635\u064A\u063A\u0629 IPv4",
    cidrv6: "\u0645\u062F\u0649 \u0639\u0646\u0627\u0648\u064A\u0646 \u0628\u0635\u064A\u063A\u0629 IPv6",
    base64: "\u0646\u064E\u0635 \u0628\u062A\u0631\u0645\u064A\u0632 base64-encoded",
    base64url: "\u0646\u064E\u0635 \u0628\u062A\u0631\u0645\u064A\u0632 base64url-encoded",
    json_string: "\u0646\u064E\u0635 \u0639\u0644\u0649 \u0647\u064A\u0626\u0629 JSON",
    e164: "\u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0628\u0645\u0639\u064A\u0627\u0631 E.164",
    jwt: "JWT",
    template_literal: "\u0645\u062F\u062E\u0644"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `\u0645\u062F\u062E\u0644\u0627\u062A \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644\u0629: \u064A\u0641\u062A\u0631\u0636 \u0625\u062F\u062E\u0627\u0644 ${issue2.expected}\u060C \u0648\u0644\u0643\u0646 \u062A\u0645 \u0625\u062F\u062E\u0627\u0644 ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `\u0645\u062F\u062E\u0644\u0627\u062A \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644\u0629: \u064A\u0641\u062A\u0631\u0636 \u0625\u062F\u062E\u0627\u0644 ${stringifyPrimitive(issue2.values[0])}`;
        return `\u0627\u062E\u062A\u064A\u0627\u0631 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062A\u0648\u0642\u0639 \u0627\u0646\u062A\u0642\u0627\u0621 \u0623\u062D\u062F \u0647\u0630\u0647 \u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A: ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return ` \u0623\u0643\u0628\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0623\u0646 \u062A\u0643\u0648\u0646 ${issue2.origin ?? "\u0627\u0644\u0642\u064A\u0645\u0629"} ${adj} ${issue2.maximum.toString()} ${sizing.unit ?? "\u0639\u0646\u0635\u0631"}`;
        return `\u0623\u0643\u0628\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0623\u0646 \u062A\u0643\u0648\u0646 ${issue2.origin ?? "\u0627\u0644\u0642\u064A\u0645\u0629"} ${adj} ${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `\u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0644\u0640 ${issue2.origin} \u0623\u0646 \u064A\u0643\u0648\u0646 ${adj} ${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `\u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0644\u0640 ${issue2.origin} \u0623\u0646 \u064A\u0643\u0648\u0646 ${adj} ${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0628\u062F\u0623 \u0628\u0640 "${issue2.prefix}"`;
        if (_issue.format === "ends_with")
          return `\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0646\u062A\u0647\u064A \u0628\u0640 "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u062A\u0636\u0645\u0651\u064E\u0646 "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0637\u0627\u0628\u0642 \u0627\u0644\u0646\u0645\u0637 ${_issue.pattern}`;
        return `${Nouns[_issue.format] ?? issue2.format} \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644`;
      }
      case "not_multiple_of":
        return `\u0631\u0642\u0645 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0645\u0646 \u0645\u0636\u0627\u0639\u0641\u0627\u062A ${issue2.divisor}`;
      case "unrecognized_keys":
        return `\u0645\u0639\u0631\u0641${issue2.keys.length > 1 ? "\u0627\u062A" : ""} \u063A\u0631\u064A\u0628${issue2.keys.length > 1 ? "\u0629" : ""}: ${joinValues(issue2.keys, "\u060C ")}`;
      case "invalid_key":
        return `\u0645\u0639\u0631\u0641 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644 \u0641\u064A ${issue2.origin}`;
      case "invalid_union":
        return "\u0645\u062F\u062E\u0644 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644";
      case "invalid_element":
        return `\u0645\u062F\u062E\u0644 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644 \u0641\u064A ${issue2.origin}`;
      default:
        return "\u0645\u062F\u062E\u0644 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644";
    }
  };
};
function ar_default() {
  return {
    localeError: error()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/az.js
var error2 = () => {
  const Sizable = {
    string: { unit: "simvol", verb: "olmal\u0131d\u0131r" },
    file: { unit: "bayt", verb: "olmal\u0131d\u0131r" },
    array: { unit: "element", verb: "olmal\u0131d\u0131r" },
    set: { unit: "element", verb: "olmal\u0131d\u0131r" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "number";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "array";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    jwt: "JWT",
    template_literal: "input"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Yanl\u0131\u015F d\u0259y\u0259r: g\xF6zl\u0259nil\u0259n ${issue2.expected}, daxil olan ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Yanl\u0131\u015F d\u0259y\u0259r: g\xF6zl\u0259nil\u0259n ${stringifyPrimitive(issue2.values[0])}`;
        return `Yanl\u0131\u015F se\xE7im: a\u015Fa\u011F\u0131dak\u0131lardan biri olmal\u0131d\u0131r: ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `\xC7ox b\xF6y\xFCk: g\xF6zl\u0259nil\u0259n ${issue2.origin ?? "d\u0259y\u0259r"} ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "element"}`;
        return `\xC7ox b\xF6y\xFCk: g\xF6zl\u0259nil\u0259n ${issue2.origin ?? "d\u0259y\u0259r"} ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `\xC7ox ki\xE7ik: g\xF6zl\u0259nil\u0259n ${issue2.origin} ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        return `\xC7ox ki\xE7ik: g\xF6zl\u0259nil\u0259n ${issue2.origin} ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `Yanl\u0131\u015F m\u0259tn: "${_issue.prefix}" il\u0259 ba\u015Flamal\u0131d\u0131r`;
        if (_issue.format === "ends_with")
          return `Yanl\u0131\u015F m\u0259tn: "${_issue.suffix}" il\u0259 bitm\u0259lidir`;
        if (_issue.format === "includes")
          return `Yanl\u0131\u015F m\u0259tn: "${_issue.includes}" daxil olmal\u0131d\u0131r`;
        if (_issue.format === "regex")
          return `Yanl\u0131\u015F m\u0259tn: ${_issue.pattern} \u015Fablonuna uy\u011Fun olmal\u0131d\u0131r`;
        return `Yanl\u0131\u015F ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Yanl\u0131\u015F \u0259d\u0259d: ${issue2.divisor} il\u0259 b\xF6l\xFCn\u0259 bil\u0259n olmal\u0131d\u0131r`;
      case "unrecognized_keys":
        return `Tan\u0131nmayan a\xE7ar${issue2.keys.length > 1 ? "lar" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `${issue2.origin} daxilind\u0259 yanl\u0131\u015F a\xE7ar`;
      case "invalid_union":
        return "Yanl\u0131\u015F d\u0259y\u0259r";
      case "invalid_element":
        return `${issue2.origin} daxilind\u0259 yanl\u0131\u015F d\u0259y\u0259r`;
      default:
        return `Yanl\u0131\u015F d\u0259y\u0259r`;
    }
  };
};
function az_default() {
  return {
    localeError: error2()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/be.js
function getBelarusianPlural(count, one, few, many) {
  const absCount = Math.abs(count);
  const lastDigit = absCount % 10;
  const lastTwoDigits = absCount % 100;
  if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
    return many;
  }
  if (lastDigit === 1) {
    return one;
  }
  if (lastDigit >= 2 && lastDigit <= 4) {
    return few;
  }
  return many;
}
var error3 = () => {
  const Sizable = {
    string: {
      unit: {
        one: "\u0441\u0456\u043C\u0432\u0430\u043B",
        few: "\u0441\u0456\u043C\u0432\u0430\u043B\u044B",
        many: "\u0441\u0456\u043C\u0432\u0430\u043B\u0430\u045E"
      },
      verb: "\u043C\u0435\u0446\u044C"
    },
    array: {
      unit: {
        one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442",
        few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B",
        many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u045E"
      },
      verb: "\u043C\u0435\u0446\u044C"
    },
    set: {
      unit: {
        one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442",
        few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B",
        many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u045E"
      },
      verb: "\u043C\u0435\u0446\u044C"
    },
    file: {
      unit: {
        one: "\u0431\u0430\u0439\u0442",
        few: "\u0431\u0430\u0439\u0442\u044B",
        many: "\u0431\u0430\u0439\u0442\u0430\u045E"
      },
      verb: "\u043C\u0435\u0446\u044C"
    }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "\u043B\u0456\u043A";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "\u043C\u0430\u0441\u0456\u045E";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "\u0443\u0432\u043E\u0434",
    email: "email \u0430\u0434\u0440\u0430\u0441",
    url: "URL",
    emoji: "\u044D\u043C\u043E\u0434\u0437\u0456",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO \u0434\u0430\u0442\u0430 \u0456 \u0447\u0430\u0441",
    date: "ISO \u0434\u0430\u0442\u0430",
    time: "ISO \u0447\u0430\u0441",
    duration: "ISO \u043F\u0440\u0430\u0446\u044F\u0433\u043B\u0430\u0441\u0446\u044C",
    ipv4: "IPv4 \u0430\u0434\u0440\u0430\u0441",
    ipv6: "IPv6 \u0430\u0434\u0440\u0430\u0441",
    cidrv4: "IPv4 \u0434\u044B\u044F\u043F\u0430\u0437\u043E\u043D",
    cidrv6: "IPv6 \u0434\u044B\u044F\u043F\u0430\u0437\u043E\u043D",
    base64: "\u0440\u0430\u0434\u043E\u043A \u0443 \u0444\u0430\u0440\u043C\u0430\u0446\u0435 base64",
    base64url: "\u0440\u0430\u0434\u043E\u043A \u0443 \u0444\u0430\u0440\u043C\u0430\u0446\u0435 base64url",
    json_string: "JSON \u0440\u0430\u0434\u043E\u043A",
    e164: "\u043D\u0443\u043C\u0430\u0440 E.164",
    jwt: "JWT",
    template_literal: "\u0443\u0432\u043E\u0434"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434: \u0447\u0430\u043A\u0430\u045E\u0441\u044F ${issue2.expected}, \u0430\u0442\u0440\u044B\u043C\u0430\u043D\u0430 ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F ${stringifyPrimitive(issue2.values[0])}`;
        return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0432\u0430\u0440\u044B\u044F\u043D\u0442: \u0447\u0430\u043A\u0430\u045E\u0441\u044F \u0430\u0434\u0437\u0456\u043D \u0437 ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          const maxValue = Number(issue2.maximum);
          const unit = getBelarusianPlural(maxValue, sizing.unit.one, sizing.unit.few, sizing.unit.many);
          return `\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u0432\u044F\u043B\u0456\u043A\u0456: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${issue2.origin ?? "\u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435"} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 ${sizing.verb} ${adj}${issue2.maximum.toString()} ${unit}`;
        }
        return `\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u0432\u044F\u043B\u0456\u043A\u0456: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${issue2.origin ?? "\u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435"} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 \u0431\u044B\u0446\u044C ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          const minValue = Number(issue2.minimum);
          const unit = getBelarusianPlural(minValue, sizing.unit.one, sizing.unit.few, sizing.unit.many);
          return `\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u043C\u0430\u043B\u044B: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${issue2.origin} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 ${sizing.verb} ${adj}${issue2.minimum.toString()} ${unit}`;
        }
        return `\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u043C\u0430\u043B\u044B: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${issue2.origin} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 \u0431\u044B\u0446\u044C ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u043F\u0430\u0447\u044B\u043D\u0430\u0446\u0446\u0430 \u0437 "${_issue.prefix}"`;
        if (_issue.format === "ends_with")
          return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0437\u0430\u043A\u0430\u043D\u0447\u0432\u0430\u0446\u0446\u0430 \u043D\u0430 "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0437\u043C\u044F\u0448\u0447\u0430\u0446\u044C "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0430\u0434\u043F\u0430\u0432\u044F\u0434\u0430\u0446\u044C \u0448\u0430\u0431\u043B\u043E\u043D\u0443 ${_issue.pattern}`;
        return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u043B\u0456\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0431\u044B\u0446\u044C \u043A\u0440\u0430\u0442\u043D\u044B\u043C ${issue2.divisor}`;
      case "unrecognized_keys":
        return `\u041D\u0435\u0440\u0430\u0441\u043F\u0430\u0437\u043D\u0430\u043D\u044B ${issue2.keys.length > 1 ? "\u043A\u043B\u044E\u0447\u044B" : "\u043A\u043B\u044E\u0447"}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u043A\u043B\u044E\u0447 \u0443 ${issue2.origin}`;
      case "invalid_union":
        return "\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434";
      case "invalid_element":
        return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u0430\u0435 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435 \u045E ${issue2.origin}`;
      default:
        return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434`;
    }
  };
};
function be_default() {
  return {
    localeError: error3()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/ca.js
var error4 = () => {
  const Sizable = {
    string: { unit: "car\xE0cters", verb: "contenir" },
    file: { unit: "bytes", verb: "contenir" },
    array: { unit: "elements", verb: "contenir" },
    set: { unit: "elements", verb: "contenir" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "number";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "array";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "entrada",
    email: "adre\xE7a electr\xF2nica",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "data i hora ISO",
    date: "data ISO",
    time: "hora ISO",
    duration: "durada ISO",
    ipv4: "adre\xE7a IPv4",
    ipv6: "adre\xE7a IPv6",
    cidrv4: "rang IPv4",
    cidrv6: "rang IPv6",
    base64: "cadena codificada en base64",
    base64url: "cadena codificada en base64url",
    json_string: "cadena JSON",
    e164: "n\xFAmero E.164",
    jwt: "JWT",
    template_literal: "entrada"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Tipus inv\xE0lid: s'esperava ${issue2.expected}, s'ha rebut ${parsedType4(issue2.input)}`;
      // return `Tipus invàlid: s'esperava ${issue.expected}, s'ha rebut ${util.getParsedType(issue.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Valor inv\xE0lid: s'esperava ${stringifyPrimitive(issue2.values[0])}`;
        return `Opci\xF3 inv\xE0lida: s'esperava una de ${joinValues(issue2.values, " o ")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "com a m\xE0xim" : "menys de";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Massa gran: s'esperava que ${issue2.origin ?? "el valor"} contingu\xE9s ${adj} ${issue2.maximum.toString()} ${sizing.unit ?? "elements"}`;
        return `Massa gran: s'esperava que ${issue2.origin ?? "el valor"} fos ${adj} ${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? "com a m\xEDnim" : "m\xE9s de";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Massa petit: s'esperava que ${issue2.origin} contingu\xE9s ${adj} ${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `Massa petit: s'esperava que ${issue2.origin} fos ${adj} ${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `Format inv\xE0lid: ha de comen\xE7ar amb "${_issue.prefix}"`;
        }
        if (_issue.format === "ends_with")
          return `Format inv\xE0lid: ha d'acabar amb "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Format inv\xE0lid: ha d'incloure "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Format inv\xE0lid: ha de coincidir amb el patr\xF3 ${_issue.pattern}`;
        return `Format inv\xE0lid per a ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `N\xFAmero inv\xE0lid: ha de ser m\xFAltiple de ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Clau${issue2.keys.length > 1 ? "s" : ""} no reconeguda${issue2.keys.length > 1 ? "s" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Clau inv\xE0lida a ${issue2.origin}`;
      case "invalid_union":
        return "Entrada inv\xE0lida";
      // Could also be "Tipus d'unió invàlid" but "Entrada invàlida" is more general
      case "invalid_element":
        return `Element inv\xE0lid a ${issue2.origin}`;
      default:
        return `Entrada inv\xE0lida`;
    }
  };
};
function ca_default() {
  return {
    localeError: error4()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/cs.js
var error5 = () => {
  const Sizable = {
    string: { unit: "znak\u016F", verb: "m\xEDt" },
    file: { unit: "bajt\u016F", verb: "m\xEDt" },
    array: { unit: "prvk\u016F", verb: "m\xEDt" },
    set: { unit: "prvk\u016F", verb: "m\xEDt" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "\u010D\xEDslo";
      }
      case "string": {
        return "\u0159et\u011Bzec";
      }
      case "boolean": {
        return "boolean";
      }
      case "bigint": {
        return "bigint";
      }
      case "function": {
        return "funkce";
      }
      case "symbol": {
        return "symbol";
      }
      case "undefined": {
        return "undefined";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "pole";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "regul\xE1rn\xED v\xFDraz",
    email: "e-mailov\xE1 adresa",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "datum a \u010Das ve form\xE1tu ISO",
    date: "datum ve form\xE1tu ISO",
    time: "\u010Das ve form\xE1tu ISO",
    duration: "doba trv\xE1n\xED ISO",
    ipv4: "IPv4 adresa",
    ipv6: "IPv6 adresa",
    cidrv4: "rozsah IPv4",
    cidrv6: "rozsah IPv6",
    base64: "\u0159et\u011Bzec zak\xF3dovan\xFD ve form\xE1tu base64",
    base64url: "\u0159et\u011Bzec zak\xF3dovan\xFD ve form\xE1tu base64url",
    json_string: "\u0159et\u011Bzec ve form\xE1tu JSON",
    e164: "\u010D\xEDslo E.164",
    jwt: "JWT",
    template_literal: "vstup"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Neplatn\xFD vstup: o\u010Dek\xE1v\xE1no ${issue2.expected}, obdr\u017Eeno ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Neplatn\xFD vstup: o\u010Dek\xE1v\xE1no ${stringifyPrimitive(issue2.values[0])}`;
        return `Neplatn\xE1 mo\u017Enost: o\u010Dek\xE1v\xE1na jedna z hodnot ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Hodnota je p\u0159\xEDli\u0161 velk\xE1: ${issue2.origin ?? "hodnota"} mus\xED m\xEDt ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "prvk\u016F"}`;
        }
        return `Hodnota je p\u0159\xEDli\u0161 velk\xE1: ${issue2.origin ?? "hodnota"} mus\xED b\xFDt ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Hodnota je p\u0159\xEDli\u0161 mal\xE1: ${issue2.origin ?? "hodnota"} mus\xED m\xEDt ${adj}${issue2.minimum.toString()} ${sizing.unit ?? "prvk\u016F"}`;
        }
        return `Hodnota je p\u0159\xEDli\u0161 mal\xE1: ${issue2.origin ?? "hodnota"} mus\xED b\xFDt ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `Neplatn\xFD \u0159et\u011Bzec: mus\xED za\u010D\xEDnat na "${_issue.prefix}"`;
        if (_issue.format === "ends_with")
          return `Neplatn\xFD \u0159et\u011Bzec: mus\xED kon\u010Dit na "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Neplatn\xFD \u0159et\u011Bzec: mus\xED obsahovat "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Neplatn\xFD \u0159et\u011Bzec: mus\xED odpov\xEDdat vzoru ${_issue.pattern}`;
        return `Neplatn\xFD form\xE1t ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Neplatn\xE9 \u010D\xEDslo: mus\xED b\xFDt n\xE1sobkem ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Nezn\xE1m\xE9 kl\xED\u010De: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Neplatn\xFD kl\xED\u010D v ${issue2.origin}`;
      case "invalid_union":
        return "Neplatn\xFD vstup";
      case "invalid_element":
        return `Neplatn\xE1 hodnota v ${issue2.origin}`;
      default:
        return `Neplatn\xFD vstup`;
    }
  };
};
function cs_default() {
  return {
    localeError: error5()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/de.js
var error6 = () => {
  const Sizable = {
    string: { unit: "Zeichen", verb: "zu haben" },
    file: { unit: "Bytes", verb: "zu haben" },
    array: { unit: "Elemente", verb: "zu haben" },
    set: { unit: "Elemente", verb: "zu haben" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "Zahl";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "Array";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "Eingabe",
    email: "E-Mail-Adresse",
    url: "URL",
    emoji: "Emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO-Datum und -Uhrzeit",
    date: "ISO-Datum",
    time: "ISO-Uhrzeit",
    duration: "ISO-Dauer",
    ipv4: "IPv4-Adresse",
    ipv6: "IPv6-Adresse",
    cidrv4: "IPv4-Bereich",
    cidrv6: "IPv6-Bereich",
    base64: "Base64-codierter String",
    base64url: "Base64-URL-codierter String",
    json_string: "JSON-String",
    e164: "E.164-Nummer",
    jwt: "JWT",
    template_literal: "Eingabe"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Ung\xFCltige Eingabe: erwartet ${issue2.expected}, erhalten ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Ung\xFCltige Eingabe: erwartet ${stringifyPrimitive(issue2.values[0])}`;
        return `Ung\xFCltige Option: erwartet eine von ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Zu gro\xDF: erwartet, dass ${issue2.origin ?? "Wert"} ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "Elemente"} hat`;
        return `Zu gro\xDF: erwartet, dass ${issue2.origin ?? "Wert"} ${adj}${issue2.maximum.toString()} ist`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Zu klein: erwartet, dass ${issue2.origin} ${adj}${issue2.minimum.toString()} ${sizing.unit} hat`;
        }
        return `Zu klein: erwartet, dass ${issue2.origin} ${adj}${issue2.minimum.toString()} ist`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `Ung\xFCltiger String: muss mit "${_issue.prefix}" beginnen`;
        if (_issue.format === "ends_with")
          return `Ung\xFCltiger String: muss mit "${_issue.suffix}" enden`;
        if (_issue.format === "includes")
          return `Ung\xFCltiger String: muss "${_issue.includes}" enthalten`;
        if (_issue.format === "regex")
          return `Ung\xFCltiger String: muss dem Muster ${_issue.pattern} entsprechen`;
        return `Ung\xFCltig: ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Ung\xFCltige Zahl: muss ein Vielfaches von ${issue2.divisor} sein`;
      case "unrecognized_keys":
        return `${issue2.keys.length > 1 ? "Unbekannte Schl\xFCssel" : "Unbekannter Schl\xFCssel"}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Ung\xFCltiger Schl\xFCssel in ${issue2.origin}`;
      case "invalid_union":
        return "Ung\xFCltige Eingabe";
      case "invalid_element":
        return `Ung\xFCltiger Wert in ${issue2.origin}`;
      default:
        return `Ung\xFCltige Eingabe`;
    }
  };
};
function de_default() {
  return {
    localeError: error6()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/en.js
var parsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "number": {
      return Number.isNaN(data) ? "NaN" : "number";
    }
    case "object": {
      if (Array.isArray(data)) {
        return "array";
      }
      if (data === null) {
        return "null";
      }
      if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
        return data.constructor.name;
      }
    }
  }
  return t;
};
var error7 = () => {
  const Sizable = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const Nouns = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    jwt: "JWT",
    template_literal: "input"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Invalid input: expected ${issue2.expected}, received ${parsedType(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Invalid input: expected ${stringifyPrimitive(issue2.values[0])}`;
        return `Invalid option: expected one of ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Too big: expected ${issue2.origin ?? "value"} to have ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elements"}`;
        return `Too big: expected ${issue2.origin ?? "value"} to be ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Too small: expected ${issue2.origin} to have ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `Too small: expected ${issue2.origin} to be ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `Invalid string: must start with "${_issue.prefix}"`;
        }
        if (_issue.format === "ends_with")
          return `Invalid string: must end with "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Invalid string: must include "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Invalid string: must match pattern ${_issue.pattern}`;
        return `Invalid ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${issue2.keys.length > 1 ? "s" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${issue2.origin}`;
      case "invalid_union":
        return "Invalid input";
      case "invalid_element":
        return `Invalid value in ${issue2.origin}`;
      default:
        return `Invalid input`;
    }
  };
};
function en_default() {
  return {
    localeError: error7()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/eo.js
var parsedType2 = (data) => {
  const t = typeof data;
  switch (t) {
    case "number": {
      return Number.isNaN(data) ? "NaN" : "nombro";
    }
    case "object": {
      if (Array.isArray(data)) {
        return "tabelo";
      }
      if (data === null) {
        return "senvalora";
      }
      if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
        return data.constructor.name;
      }
    }
  }
  return t;
};
var error8 = () => {
  const Sizable = {
    string: { unit: "karaktrojn", verb: "havi" },
    file: { unit: "bajtojn", verb: "havi" },
    array: { unit: "elementojn", verb: "havi" },
    set: { unit: "elementojn", verb: "havi" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const Nouns = {
    regex: "enigo",
    email: "retadreso",
    url: "URL",
    emoji: "emo\u011Dio",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO-datotempo",
    date: "ISO-dato",
    time: "ISO-tempo",
    duration: "ISO-da\u016Dro",
    ipv4: "IPv4-adreso",
    ipv6: "IPv6-adreso",
    cidrv4: "IPv4-rango",
    cidrv6: "IPv6-rango",
    base64: "64-ume kodita karaktraro",
    base64url: "URL-64-ume kodita karaktraro",
    json_string: "JSON-karaktraro",
    e164: "E.164-nombro",
    jwt: "JWT",
    template_literal: "enigo"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Nevalida enigo: atendi\u011Dis ${issue2.expected}, ricevi\u011Dis ${parsedType2(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Nevalida enigo: atendi\u011Dis ${stringifyPrimitive(issue2.values[0])}`;
        return `Nevalida opcio: atendi\u011Dis unu el ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Tro granda: atendi\u011Dis ke ${issue2.origin ?? "valoro"} havu ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elementojn"}`;
        return `Tro granda: atendi\u011Dis ke ${issue2.origin ?? "valoro"} havu ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Tro malgranda: atendi\u011Dis ke ${issue2.origin} havu ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `Tro malgranda: atendi\u011Dis ke ${issue2.origin} estu ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `Nevalida karaktraro: devas komenci\u011Di per "${_issue.prefix}"`;
        if (_issue.format === "ends_with")
          return `Nevalida karaktraro: devas fini\u011Di per "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Nevalida karaktraro: devas inkluzivi "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Nevalida karaktraro: devas kongrui kun la modelo ${_issue.pattern}`;
        return `Nevalida ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Nevalida nombro: devas esti oblo de ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Nekonata${issue2.keys.length > 1 ? "j" : ""} \u015Dlosilo${issue2.keys.length > 1 ? "j" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Nevalida \u015Dlosilo en ${issue2.origin}`;
      case "invalid_union":
        return "Nevalida enigo";
      case "invalid_element":
        return `Nevalida valoro en ${issue2.origin}`;
      default:
        return `Nevalida enigo`;
    }
  };
};
function eo_default() {
  return {
    localeError: error8()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/es.js
var error9 = () => {
  const Sizable = {
    string: { unit: "caracteres", verb: "tener" },
    file: { unit: "bytes", verb: "tener" },
    array: { unit: "elementos", verb: "tener" },
    set: { unit: "elementos", verb: "tener" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "n\xFAmero";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "arreglo";
        }
        if (data === null) {
          return "nulo";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "entrada",
    email: "direcci\xF3n de correo electr\xF3nico",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "fecha y hora ISO",
    date: "fecha ISO",
    time: "hora ISO",
    duration: "duraci\xF3n ISO",
    ipv4: "direcci\xF3n IPv4",
    ipv6: "direcci\xF3n IPv6",
    cidrv4: "rango IPv4",
    cidrv6: "rango IPv6",
    base64: "cadena codificada en base64",
    base64url: "URL codificada en base64",
    json_string: "cadena JSON",
    e164: "n\xFAmero E.164",
    jwt: "JWT",
    template_literal: "entrada"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Entrada inv\xE1lida: se esperaba ${issue2.expected}, recibido ${parsedType4(issue2.input)}`;
      // return `Entrada inválida: se esperaba ${issue.expected}, recibido ${util.getParsedType(issue.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Entrada inv\xE1lida: se esperaba ${stringifyPrimitive(issue2.values[0])}`;
        return `Opci\xF3n inv\xE1lida: se esperaba una de ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Demasiado grande: se esperaba que ${issue2.origin ?? "valor"} tuviera ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elementos"}`;
        return `Demasiado grande: se esperaba que ${issue2.origin ?? "valor"} fuera ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Demasiado peque\xF1o: se esperaba que ${issue2.origin} tuviera ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `Demasiado peque\xF1o: se esperaba que ${issue2.origin} fuera ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `Cadena inv\xE1lida: debe comenzar con "${_issue.prefix}"`;
        if (_issue.format === "ends_with")
          return `Cadena inv\xE1lida: debe terminar en "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Cadena inv\xE1lida: debe incluir "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Cadena inv\xE1lida: debe coincidir con el patr\xF3n ${_issue.pattern}`;
        return `Inv\xE1lido ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `N\xFAmero inv\xE1lido: debe ser m\xFAltiplo de ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Llave${issue2.keys.length > 1 ? "s" : ""} desconocida${issue2.keys.length > 1 ? "s" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Llave inv\xE1lida en ${issue2.origin}`;
      case "invalid_union":
        return "Entrada inv\xE1lida";
      case "invalid_element":
        return `Valor inv\xE1lido en ${issue2.origin}`;
      default:
        return `Entrada inv\xE1lida`;
    }
  };
};
function es_default() {
  return {
    localeError: error9()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/fa.js
var error10 = () => {
  const Sizable = {
    string: { unit: "\u06A9\u0627\u0631\u0627\u06A9\u062A\u0631", verb: "\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F" },
    file: { unit: "\u0628\u0627\u06CC\u062A", verb: "\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F" },
    array: { unit: "\u0622\u06CC\u062A\u0645", verb: "\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F" },
    set: { unit: "\u0622\u06CC\u062A\u0645", verb: "\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "\u0639\u062F\u062F";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "\u0622\u0631\u0627\u06CC\u0647";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "\u0648\u0631\u0648\u062F\u06CC",
    email: "\u0622\u062F\u0631\u0633 \u0627\u06CC\u0645\u06CC\u0644",
    url: "URL",
    emoji: "\u0627\u06CC\u0645\u0648\u062C\u06CC",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "\u062A\u0627\u0631\u06CC\u062E \u0648 \u0632\u0645\u0627\u0646 \u0627\u06CC\u0632\u0648",
    date: "\u062A\u0627\u0631\u06CC\u062E \u0627\u06CC\u0632\u0648",
    time: "\u0632\u0645\u0627\u0646 \u0627\u06CC\u0632\u0648",
    duration: "\u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0627\u06CC\u0632\u0648",
    ipv4: "IPv4 \u0622\u062F\u0631\u0633",
    ipv6: "IPv6 \u0622\u062F\u0631\u0633",
    cidrv4: "IPv4 \u062F\u0627\u0645\u0646\u0647",
    cidrv6: "IPv6 \u062F\u0627\u0645\u0646\u0647",
    base64: "base64-encoded \u0631\u0634\u062A\u0647",
    base64url: "base64url-encoded \u0631\u0634\u062A\u0647",
    json_string: "JSON \u0631\u0634\u062A\u0647",
    e164: "E.164 \u0639\u062F\u062F",
    jwt: "JWT",
    template_literal: "\u0648\u0631\u0648\u062F\u06CC"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A ${issue2.expected} \u0645\u06CC\u200C\u0628\u0648\u062F\u060C ${parsedType4(issue2.input)} \u062F\u0631\u06CC\u0627\u0641\u062A \u0634\u062F`;
      case "invalid_value":
        if (issue2.values.length === 1) {
          return `\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A ${stringifyPrimitive(issue2.values[0])} \u0645\u06CC\u200C\u0628\u0648\u062F`;
        }
        return `\u06AF\u0632\u06CC\u0646\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A \u06CC\u06A9\u06CC \u0627\u0632 ${joinValues(issue2.values, "|")} \u0645\u06CC\u200C\u0628\u0648\u062F`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `\u062E\u06CC\u0644\u06CC \u0628\u0632\u0631\u06AF: ${issue2.origin ?? "\u0645\u0642\u062F\u0627\u0631"} \u0628\u0627\u06CC\u062F ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "\u0639\u0646\u0635\u0631"} \u0628\u0627\u0634\u062F`;
        }
        return `\u062E\u06CC\u0644\u06CC \u0628\u0632\u0631\u06AF: ${issue2.origin ?? "\u0645\u0642\u062F\u0627\u0631"} \u0628\u0627\u06CC\u062F ${adj}${issue2.maximum.toString()} \u0628\u0627\u0634\u062F`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `\u062E\u06CC\u0644\u06CC \u06A9\u0648\u0686\u06A9: ${issue2.origin} \u0628\u0627\u06CC\u062F ${adj}${issue2.minimum.toString()} ${sizing.unit} \u0628\u0627\u0634\u062F`;
        }
        return `\u062E\u06CC\u0644\u06CC \u06A9\u0648\u0686\u06A9: ${issue2.origin} \u0628\u0627\u06CC\u062F ${adj}${issue2.minimum.toString()} \u0628\u0627\u0634\u062F`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0628\u0627 "${_issue.prefix}" \u0634\u0631\u0648\u0639 \u0634\u0648\u062F`;
        }
        if (_issue.format === "ends_with") {
          return `\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0628\u0627 "${_issue.suffix}" \u062A\u0645\u0627\u0645 \u0634\u0648\u062F`;
        }
        if (_issue.format === "includes") {
          return `\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0634\u0627\u0645\u0644 "${_issue.includes}" \u0628\u0627\u0634\u062F`;
        }
        if (_issue.format === "regex") {
          return `\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0628\u0627 \u0627\u0644\u06AF\u0648\u06CC ${_issue.pattern} \u0645\u0637\u0627\u0628\u0642\u062A \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F`;
        }
        return `${Nouns[_issue.format] ?? issue2.format} \u0646\u0627\u0645\u0639\u062A\u0628\u0631`;
      }
      case "not_multiple_of":
        return `\u0639\u062F\u062F \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0645\u0636\u0631\u0628 ${issue2.divisor} \u0628\u0627\u0634\u062F`;
      case "unrecognized_keys":
        return `\u06A9\u0644\u06CC\u062F${issue2.keys.length > 1 ? "\u0647\u0627\u06CC" : ""} \u0646\u0627\u0634\u0646\u0627\u0633: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `\u06A9\u0644\u06CC\u062F \u0646\u0627\u0634\u0646\u0627\u0633 \u062F\u0631 ${issue2.origin}`;
      case "invalid_union":
        return `\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631`;
      case "invalid_element":
        return `\u0645\u0642\u062F\u0627\u0631 \u0646\u0627\u0645\u0639\u062A\u0628\u0631 \u062F\u0631 ${issue2.origin}`;
      default:
        return `\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631`;
    }
  };
};
function fa_default() {
  return {
    localeError: error10()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/fi.js
var error11 = () => {
  const Sizable = {
    string: { unit: "merkki\xE4", subject: "merkkijonon" },
    file: { unit: "tavua", subject: "tiedoston" },
    array: { unit: "alkiota", subject: "listan" },
    set: { unit: "alkiota", subject: "joukon" },
    number: { unit: "", subject: "luvun" },
    bigint: { unit: "", subject: "suuren kokonaisluvun" },
    int: { unit: "", subject: "kokonaisluvun" },
    date: { unit: "", subject: "p\xE4iv\xE4m\xE4\xE4r\xE4n" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "number";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "array";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "s\xE4\xE4nn\xF6llinen lauseke",
    email: "s\xE4hk\xF6postiosoite",
    url: "URL-osoite",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO-aikaleima",
    date: "ISO-p\xE4iv\xE4m\xE4\xE4r\xE4",
    time: "ISO-aika",
    duration: "ISO-kesto",
    ipv4: "IPv4-osoite",
    ipv6: "IPv6-osoite",
    cidrv4: "IPv4-alue",
    cidrv6: "IPv6-alue",
    base64: "base64-koodattu merkkijono",
    base64url: "base64url-koodattu merkkijono",
    json_string: "JSON-merkkijono",
    e164: "E.164-luku",
    jwt: "JWT",
    template_literal: "templaattimerkkijono"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Virheellinen tyyppi: odotettiin ${issue2.expected}, oli ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Virheellinen sy\xF6te: t\xE4ytyy olla ${stringifyPrimitive(issue2.values[0])}`;
        return `Virheellinen valinta: t\xE4ytyy olla yksi seuraavista: ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Liian suuri: ${sizing.subject} t\xE4ytyy olla ${adj}${issue2.maximum.toString()} ${sizing.unit}`.trim();
        }
        return `Liian suuri: arvon t\xE4ytyy olla ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Liian pieni: ${sizing.subject} t\xE4ytyy olla ${adj}${issue2.minimum.toString()} ${sizing.unit}`.trim();
        }
        return `Liian pieni: arvon t\xE4ytyy olla ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `Virheellinen sy\xF6te: t\xE4ytyy alkaa "${_issue.prefix}"`;
        if (_issue.format === "ends_with")
          return `Virheellinen sy\xF6te: t\xE4ytyy loppua "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Virheellinen sy\xF6te: t\xE4ytyy sis\xE4lt\xE4\xE4 "${_issue.includes}"`;
        if (_issue.format === "regex") {
          return `Virheellinen sy\xF6te: t\xE4ytyy vastata s\xE4\xE4nn\xF6llist\xE4 lauseketta ${_issue.pattern}`;
        }
        return `Virheellinen ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Virheellinen luku: t\xE4ytyy olla luvun ${issue2.divisor} monikerta`;
      case "unrecognized_keys":
        return `${issue2.keys.length > 1 ? "Tuntemattomat avaimet" : "Tuntematon avain"}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return "Virheellinen avain tietueessa";
      case "invalid_union":
        return "Virheellinen unioni";
      case "invalid_element":
        return "Virheellinen arvo joukossa";
      default:
        return `Virheellinen sy\xF6te`;
    }
  };
};
function fi_default() {
  return {
    localeError: error11()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/fr.js
var error12 = () => {
  const Sizable = {
    string: { unit: "caract\xE8res", verb: "avoir" },
    file: { unit: "octets", verb: "avoir" },
    array: { unit: "\xE9l\xE9ments", verb: "avoir" },
    set: { unit: "\xE9l\xE9ments", verb: "avoir" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "nombre";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "tableau";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "entr\xE9e",
    email: "adresse e-mail",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "date et heure ISO",
    date: "date ISO",
    time: "heure ISO",
    duration: "dur\xE9e ISO",
    ipv4: "adresse IPv4",
    ipv6: "adresse IPv6",
    cidrv4: "plage IPv4",
    cidrv6: "plage IPv6",
    base64: "cha\xEEne encod\xE9e en base64",
    base64url: "cha\xEEne encod\xE9e en base64url",
    json_string: "cha\xEEne JSON",
    e164: "num\xE9ro E.164",
    jwt: "JWT",
    template_literal: "entr\xE9e"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Entr\xE9e invalide : ${issue2.expected} attendu, ${parsedType4(issue2.input)} re\xE7u`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Entr\xE9e invalide : ${stringifyPrimitive(issue2.values[0])} attendu`;
        return `Option invalide : une valeur parmi ${joinValues(issue2.values, "|")} attendue`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Trop grand : ${issue2.origin ?? "valeur"} doit ${sizing.verb} ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "\xE9l\xE9ment(s)"}`;
        return `Trop grand : ${issue2.origin ?? "valeur"} doit \xEAtre ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Trop petit : ${issue2.origin} doit ${sizing.verb} ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `Trop petit : ${issue2.origin} doit \xEAtre ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `Cha\xEEne invalide : doit commencer par "${_issue.prefix}"`;
        if (_issue.format === "ends_with")
          return `Cha\xEEne invalide : doit se terminer par "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Cha\xEEne invalide : doit inclure "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Cha\xEEne invalide : doit correspondre au mod\xE8le ${_issue.pattern}`;
        return `${Nouns[_issue.format] ?? issue2.format} invalide`;
      }
      case "not_multiple_of":
        return `Nombre invalide : doit \xEAtre un multiple de ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Cl\xE9${issue2.keys.length > 1 ? "s" : ""} non reconnue${issue2.keys.length > 1 ? "s" : ""} : ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Cl\xE9 invalide dans ${issue2.origin}`;
      case "invalid_union":
        return "Entr\xE9e invalide";
      case "invalid_element":
        return `Valeur invalide dans ${issue2.origin}`;
      default:
        return `Entr\xE9e invalide`;
    }
  };
};
function fr_default() {
  return {
    localeError: error12()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/fr-CA.js
var error13 = () => {
  const Sizable = {
    string: { unit: "caract\xE8res", verb: "avoir" },
    file: { unit: "octets", verb: "avoir" },
    array: { unit: "\xE9l\xE9ments", verb: "avoir" },
    set: { unit: "\xE9l\xE9ments", verb: "avoir" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "number";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "array";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "entr\xE9e",
    email: "adresse courriel",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "date-heure ISO",
    date: "date ISO",
    time: "heure ISO",
    duration: "dur\xE9e ISO",
    ipv4: "adresse IPv4",
    ipv6: "adresse IPv6",
    cidrv4: "plage IPv4",
    cidrv6: "plage IPv6",
    base64: "cha\xEEne encod\xE9e en base64",
    base64url: "cha\xEEne encod\xE9e en base64url",
    json_string: "cha\xEEne JSON",
    e164: "num\xE9ro E.164",
    jwt: "JWT",
    template_literal: "entr\xE9e"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Entr\xE9e invalide : attendu ${issue2.expected}, re\xE7u ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Entr\xE9e invalide : attendu ${stringifyPrimitive(issue2.values[0])}`;
        return `Option invalide : attendu l'une des valeurs suivantes ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "\u2264" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Trop grand : attendu que ${issue2.origin ?? "la valeur"} ait ${adj}${issue2.maximum.toString()} ${sizing.unit}`;
        return `Trop grand : attendu que ${issue2.origin ?? "la valeur"} soit ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? "\u2265" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Trop petit : attendu que ${issue2.origin} ait ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `Trop petit : attendu que ${issue2.origin} soit ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `Cha\xEEne invalide : doit commencer par "${_issue.prefix}"`;
        }
        if (_issue.format === "ends_with")
          return `Cha\xEEne invalide : doit se terminer par "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Cha\xEEne invalide : doit inclure "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Cha\xEEne invalide : doit correspondre au motif ${_issue.pattern}`;
        return `${Nouns[_issue.format] ?? issue2.format} invalide`;
      }
      case "not_multiple_of":
        return `Nombre invalide : doit \xEAtre un multiple de ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Cl\xE9${issue2.keys.length > 1 ? "s" : ""} non reconnue${issue2.keys.length > 1 ? "s" : ""} : ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Cl\xE9 invalide dans ${issue2.origin}`;
      case "invalid_union":
        return "Entr\xE9e invalide";
      case "invalid_element":
        return `Valeur invalide dans ${issue2.origin}`;
      default:
        return `Entr\xE9e invalide`;
    }
  };
};
function fr_CA_default() {
  return {
    localeError: error13()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/he.js
var error14 = () => {
  const Sizable = {
    string: { unit: "\u05D0\u05D5\u05EA\u05D9\u05D5\u05EA", verb: "\u05DC\u05DB\u05DC\u05D5\u05DC" },
    file: { unit: "\u05D1\u05D9\u05D9\u05D8\u05D9\u05DD", verb: "\u05DC\u05DB\u05DC\u05D5\u05DC" },
    array: { unit: "\u05E4\u05E8\u05D9\u05D8\u05D9\u05DD", verb: "\u05DC\u05DB\u05DC\u05D5\u05DC" },
    set: { unit: "\u05E4\u05E8\u05D9\u05D8\u05D9\u05DD", verb: "\u05DC\u05DB\u05DC\u05D5\u05DC" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "number";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "array";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "\u05E7\u05DC\u05D8",
    email: "\u05DB\u05EA\u05D5\u05D1\u05EA \u05D0\u05D9\u05DE\u05D9\u05D9\u05DC",
    url: "\u05DB\u05EA\u05D5\u05D1\u05EA \u05E8\u05E9\u05EA",
    emoji: "\u05D0\u05D9\u05DE\u05D5\u05D2'\u05D9",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "\u05EA\u05D0\u05E8\u05D9\u05DA \u05D5\u05D6\u05DE\u05DF ISO",
    date: "\u05EA\u05D0\u05E8\u05D9\u05DA ISO",
    time: "\u05D6\u05DE\u05DF ISO",
    duration: "\u05DE\u05E9\u05DA \u05D6\u05DE\u05DF ISO",
    ipv4: "\u05DB\u05EA\u05D5\u05D1\u05EA IPv4",
    ipv6: "\u05DB\u05EA\u05D5\u05D1\u05EA IPv6",
    cidrv4: "\u05D8\u05D5\u05D5\u05D7 IPv4",
    cidrv6: "\u05D8\u05D5\u05D5\u05D7 IPv6",
    base64: "\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D1\u05D1\u05E1\u05D9\u05E1 64",
    base64url: "\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D1\u05D1\u05E1\u05D9\u05E1 64 \u05DC\u05DB\u05EA\u05D5\u05D1\u05D5\u05EA \u05E8\u05E9\u05EA",
    json_string: "\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA JSON",
    e164: "\u05DE\u05E1\u05E4\u05E8 E.164",
    jwt: "JWT",
    template_literal: "\u05E7\u05DC\u05D8"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05E6\u05E8\u05D9\u05DA ${issue2.expected}, \u05D4\u05EA\u05E7\u05D1\u05DC ${parsedType4(issue2.input)}`;
      // return `Invalid input: expected ${issue.expected}, received ${util.getParsedType(issue.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05E6\u05E8\u05D9\u05DA ${stringifyPrimitive(issue2.values[0])}`;
        return `\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05E6\u05E8\u05D9\u05DA \u05D0\u05D7\u05EA \u05DE\u05D4\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA  ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `\u05D2\u05D3\u05D5\u05DC \u05DE\u05D3\u05D9: ${issue2.origin ?? "value"} \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elements"}`;
        return `\u05D2\u05D3\u05D5\u05DC \u05DE\u05D3\u05D9: ${issue2.origin ?? "value"} \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `\u05E7\u05D8\u05DF \u05DE\u05D3\u05D9: ${issue2.origin} \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `\u05E7\u05D8\u05DF \u05DE\u05D3\u05D9: ${issue2.origin} \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05E0\u05D4: \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC \u05D1"${_issue.prefix}"`;
        if (_issue.format === "ends_with")
          return `\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05E0\u05D4: \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05E1\u05EA\u05D9\u05D9\u05DD \u05D1 "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05E0\u05D4: \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05DB\u05DC\u05D5\u05DC "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05E0\u05D4: \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05EA\u05D0\u05D9\u05DD \u05DC\u05EA\u05D1\u05E0\u05D9\u05EA ${_issue.pattern}`;
        return `${Nouns[_issue.format] ?? issue2.format} \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF`;
      }
      case "not_multiple_of":
        return `\u05DE\u05E1\u05E4\u05E8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D7\u05D9\u05D9\u05D1 \u05DC\u05D4\u05D9\u05D5\u05EA \u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC ${issue2.divisor}`;
      case "unrecognized_keys":
        return `\u05DE\u05E4\u05EA\u05D7${issue2.keys.length > 1 ? "\u05D5\u05EA" : ""} \u05DC\u05D0 \u05DE\u05D6\u05D5\u05D4${issue2.keys.length > 1 ? "\u05D9\u05DD" : "\u05D4"}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `\u05DE\u05E4\u05EA\u05D7 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF \u05D1${issue2.origin}`;
      case "invalid_union":
        return "\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF";
      case "invalid_element":
        return `\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF \u05D1${issue2.origin}`;
      default:
        return `\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF`;
    }
  };
};
function he_default() {
  return {
    localeError: error14()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/hu.js
var error15 = () => {
  const Sizable = {
    string: { unit: "karakter", verb: "legyen" },
    file: { unit: "byte", verb: "legyen" },
    array: { unit: "elem", verb: "legyen" },
    set: { unit: "elem", verb: "legyen" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "sz\xE1m";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "t\xF6mb";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "bemenet",
    email: "email c\xEDm",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO id\u0151b\xE9lyeg",
    date: "ISO d\xE1tum",
    time: "ISO id\u0151",
    duration: "ISO id\u0151intervallum",
    ipv4: "IPv4 c\xEDm",
    ipv6: "IPv6 c\xEDm",
    cidrv4: "IPv4 tartom\xE1ny",
    cidrv6: "IPv6 tartom\xE1ny",
    base64: "base64-k\xF3dolt string",
    base64url: "base64url-k\xF3dolt string",
    json_string: "JSON string",
    e164: "E.164 sz\xE1m",
    jwt: "JWT",
    template_literal: "bemenet"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `\xC9rv\xE9nytelen bemenet: a v\xE1rt \xE9rt\xE9k ${issue2.expected}, a kapott \xE9rt\xE9k ${parsedType4(issue2.input)}`;
      // return `Invalid input: expected ${issue.expected}, received ${util.getParsedType(issue.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `\xC9rv\xE9nytelen bemenet: a v\xE1rt \xE9rt\xE9k ${stringifyPrimitive(issue2.values[0])}`;
        return `\xC9rv\xE9nytelen opci\xF3: valamelyik \xE9rt\xE9k v\xE1rt ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `T\xFAl nagy: ${issue2.origin ?? "\xE9rt\xE9k"} m\xE9rete t\xFAl nagy ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elem"}`;
        return `T\xFAl nagy: a bemeneti \xE9rt\xE9k ${issue2.origin ?? "\xE9rt\xE9k"} t\xFAl nagy: ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `T\xFAl kicsi: a bemeneti \xE9rt\xE9k ${issue2.origin} m\xE9rete t\xFAl kicsi ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `T\xFAl kicsi: a bemeneti \xE9rt\xE9k ${issue2.origin} t\xFAl kicsi ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `\xC9rv\xE9nytelen string: "${_issue.prefix}" \xE9rt\xE9kkel kell kezd\u0151dnie`;
        if (_issue.format === "ends_with")
          return `\xC9rv\xE9nytelen string: "${_issue.suffix}" \xE9rt\xE9kkel kell v\xE9gz\u0151dnie`;
        if (_issue.format === "includes")
          return `\xC9rv\xE9nytelen string: "${_issue.includes}" \xE9rt\xE9ket kell tartalmaznia`;
        if (_issue.format === "regex")
          return `\xC9rv\xE9nytelen string: ${_issue.pattern} mint\xE1nak kell megfelelnie`;
        return `\xC9rv\xE9nytelen ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `\xC9rv\xE9nytelen sz\xE1m: ${issue2.divisor} t\xF6bbsz\xF6r\xF6s\xE9nek kell lennie`;
      case "unrecognized_keys":
        return `Ismeretlen kulcs${issue2.keys.length > 1 ? "s" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `\xC9rv\xE9nytelen kulcs ${issue2.origin}`;
      case "invalid_union":
        return "\xC9rv\xE9nytelen bemenet";
      case "invalid_element":
        return `\xC9rv\xE9nytelen \xE9rt\xE9k: ${issue2.origin}`;
      default:
        return `\xC9rv\xE9nytelen bemenet`;
    }
  };
};
function hu_default() {
  return {
    localeError: error15()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/id.js
var error16 = () => {
  const Sizable = {
    string: { unit: "karakter", verb: "memiliki" },
    file: { unit: "byte", verb: "memiliki" },
    array: { unit: "item", verb: "memiliki" },
    set: { unit: "item", verb: "memiliki" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "number";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "array";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "input",
    email: "alamat email",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "tanggal dan waktu format ISO",
    date: "tanggal format ISO",
    time: "jam format ISO",
    duration: "durasi format ISO",
    ipv4: "alamat IPv4",
    ipv6: "alamat IPv6",
    cidrv4: "rentang alamat IPv4",
    cidrv6: "rentang alamat IPv6",
    base64: "string dengan enkode base64",
    base64url: "string dengan enkode base64url",
    json_string: "string JSON",
    e164: "angka E.164",
    jwt: "JWT",
    template_literal: "input"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Input tidak valid: diharapkan ${issue2.expected}, diterima ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Input tidak valid: diharapkan ${stringifyPrimitive(issue2.values[0])}`;
        return `Pilihan tidak valid: diharapkan salah satu dari ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Terlalu besar: diharapkan ${issue2.origin ?? "value"} memiliki ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elemen"}`;
        return `Terlalu besar: diharapkan ${issue2.origin ?? "value"} menjadi ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Terlalu kecil: diharapkan ${issue2.origin} memiliki ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `Terlalu kecil: diharapkan ${issue2.origin} menjadi ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `String tidak valid: harus dimulai dengan "${_issue.prefix}"`;
        if (_issue.format === "ends_with")
          return `String tidak valid: harus berakhir dengan "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `String tidak valid: harus menyertakan "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `String tidak valid: harus sesuai pola ${_issue.pattern}`;
        return `${Nouns[_issue.format] ?? issue2.format} tidak valid`;
      }
      case "not_multiple_of":
        return `Angka tidak valid: harus kelipatan dari ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Kunci tidak dikenali ${issue2.keys.length > 1 ? "s" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Kunci tidak valid di ${issue2.origin}`;
      case "invalid_union":
        return "Input tidak valid";
      case "invalid_element":
        return `Nilai tidak valid di ${issue2.origin}`;
      default:
        return `Input tidak valid`;
    }
  };
};
function id_default() {
  return {
    localeError: error16()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/it.js
var error17 = () => {
  const Sizable = {
    string: { unit: "caratteri", verb: "avere" },
    file: { unit: "byte", verb: "avere" },
    array: { unit: "elementi", verb: "avere" },
    set: { unit: "elementi", verb: "avere" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "numero";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "vettore";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "input",
    email: "indirizzo email",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "data e ora ISO",
    date: "data ISO",
    time: "ora ISO",
    duration: "durata ISO",
    ipv4: "indirizzo IPv4",
    ipv6: "indirizzo IPv6",
    cidrv4: "intervallo IPv4",
    cidrv6: "intervallo IPv6",
    base64: "stringa codificata in base64",
    base64url: "URL codificata in base64",
    json_string: "stringa JSON",
    e164: "numero E.164",
    jwt: "JWT",
    template_literal: "input"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Input non valido: atteso ${issue2.expected}, ricevuto ${parsedType4(issue2.input)}`;
      // return `Input non valido: atteso ${issue.expected}, ricevuto ${util.getParsedType(issue.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Input non valido: atteso ${stringifyPrimitive(issue2.values[0])}`;
        return `Opzione non valida: atteso uno tra ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Troppo grande: ${issue2.origin ?? "valore"} deve avere ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elementi"}`;
        return `Troppo grande: ${issue2.origin ?? "valore"} deve essere ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Troppo piccolo: ${issue2.origin} deve avere ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `Troppo piccolo: ${issue2.origin} deve essere ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `Stringa non valida: deve iniziare con "${_issue.prefix}"`;
        if (_issue.format === "ends_with")
          return `Stringa non valida: deve terminare con "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Stringa non valida: deve includere "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Stringa non valida: deve corrispondere al pattern ${_issue.pattern}`;
        return `Invalid ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Numero non valido: deve essere un multiplo di ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Chiav${issue2.keys.length > 1 ? "i" : "e"} non riconosciut${issue2.keys.length > 1 ? "e" : "a"}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Chiave non valida in ${issue2.origin}`;
      case "invalid_union":
        return "Input non valido";
      case "invalid_element":
        return `Valore non valido in ${issue2.origin}`;
      default:
        return `Input non valido`;
    }
  };
};
function it_default() {
  return {
    localeError: error17()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/ja.js
var error18 = () => {
  const Sizable = {
    string: { unit: "\u6587\u5B57", verb: "\u3067\u3042\u308B" },
    file: { unit: "\u30D0\u30A4\u30C8", verb: "\u3067\u3042\u308B" },
    array: { unit: "\u8981\u7D20", verb: "\u3067\u3042\u308B" },
    set: { unit: "\u8981\u7D20", verb: "\u3067\u3042\u308B" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "\u6570\u5024";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "\u914D\u5217";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "\u5165\u529B\u5024",
    email: "\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9",
    url: "URL",
    emoji: "\u7D75\u6587\u5B57",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO\u65E5\u6642",
    date: "ISO\u65E5\u4ED8",
    time: "ISO\u6642\u523B",
    duration: "ISO\u671F\u9593",
    ipv4: "IPv4\u30A2\u30C9\u30EC\u30B9",
    ipv6: "IPv6\u30A2\u30C9\u30EC\u30B9",
    cidrv4: "IPv4\u7BC4\u56F2",
    cidrv6: "IPv6\u7BC4\u56F2",
    base64: "base64\u30A8\u30F3\u30B3\u30FC\u30C9\u6587\u5B57\u5217",
    base64url: "base64url\u30A8\u30F3\u30B3\u30FC\u30C9\u6587\u5B57\u5217",
    json_string: "JSON\u6587\u5B57\u5217",
    e164: "E.164\u756A\u53F7",
    jwt: "JWT",
    template_literal: "\u5165\u529B\u5024"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `\u7121\u52B9\u306A\u5165\u529B: ${issue2.expected}\u304C\u671F\u5F85\u3055\u308C\u307E\u3057\u305F\u304C\u3001${parsedType4(issue2.input)}\u304C\u5165\u529B\u3055\u308C\u307E\u3057\u305F`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `\u7121\u52B9\u306A\u5165\u529B: ${stringifyPrimitive(issue2.values[0])}\u304C\u671F\u5F85\u3055\u308C\u307E\u3057\u305F`;
        return `\u7121\u52B9\u306A\u9078\u629E: ${joinValues(issue2.values, "\u3001")}\u306E\u3044\u305A\u308C\u304B\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
      case "too_big": {
        const adj = issue2.inclusive ? "\u4EE5\u4E0B\u3067\u3042\u308B" : "\u3088\u308A\u5C0F\u3055\u3044";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `\u5927\u304D\u3059\u304E\u308B\u5024: ${issue2.origin ?? "\u5024"}\u306F${issue2.maximum.toString()}${sizing.unit ?? "\u8981\u7D20"}${adj}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
        return `\u5927\u304D\u3059\u304E\u308B\u5024: ${issue2.origin ?? "\u5024"}\u306F${issue2.maximum.toString()}${adj}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? "\u4EE5\u4E0A\u3067\u3042\u308B" : "\u3088\u308A\u5927\u304D\u3044";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `\u5C0F\u3055\u3059\u304E\u308B\u5024: ${issue2.origin}\u306F${issue2.minimum.toString()}${sizing.unit}${adj}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
        return `\u5C0F\u3055\u3059\u304E\u308B\u5024: ${issue2.origin}\u306F${issue2.minimum.toString()}${adj}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `\u7121\u52B9\u306A\u6587\u5B57\u5217: "${_issue.prefix}"\u3067\u59CB\u307E\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
        if (_issue.format === "ends_with")
          return `\u7121\u52B9\u306A\u6587\u5B57\u5217: "${_issue.suffix}"\u3067\u7D42\u308F\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
        if (_issue.format === "includes")
          return `\u7121\u52B9\u306A\u6587\u5B57\u5217: "${_issue.includes}"\u3092\u542B\u3080\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
        if (_issue.format === "regex")
          return `\u7121\u52B9\u306A\u6587\u5B57\u5217: \u30D1\u30BF\u30FC\u30F3${_issue.pattern}\u306B\u4E00\u81F4\u3059\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
        return `\u7121\u52B9\u306A${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `\u7121\u52B9\u306A\u6570\u5024: ${issue2.divisor}\u306E\u500D\u6570\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
      case "unrecognized_keys":
        return `\u8A8D\u8B58\u3055\u308C\u3066\u3044\u306A\u3044\u30AD\u30FC${issue2.keys.length > 1 ? "\u7FA4" : ""}: ${joinValues(issue2.keys, "\u3001")}`;
      case "invalid_key":
        return `${issue2.origin}\u5185\u306E\u7121\u52B9\u306A\u30AD\u30FC`;
      case "invalid_union":
        return "\u7121\u52B9\u306A\u5165\u529B";
      case "invalid_element":
        return `${issue2.origin}\u5185\u306E\u7121\u52B9\u306A\u5024`;
      default:
        return `\u7121\u52B9\u306A\u5165\u529B`;
    }
  };
};
function ja_default() {
  return {
    localeError: error18()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/kh.js
var error19 = () => {
  const Sizable = {
    string: { unit: "\u178F\u17BD\u17A2\u1780\u17D2\u179F\u179A", verb: "\u1782\u17BD\u179A\u1798\u17B6\u1793" },
    file: { unit: "\u1794\u17C3", verb: "\u1782\u17BD\u179A\u1798\u17B6\u1793" },
    array: { unit: "\u1792\u17B6\u178F\u17BB", verb: "\u1782\u17BD\u179A\u1798\u17B6\u1793" },
    set: { unit: "\u1792\u17B6\u178F\u17BB", verb: "\u1782\u17BD\u179A\u1798\u17B6\u1793" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "\u1798\u17B7\u1793\u1798\u17C2\u1793\u1787\u17B6\u179B\u17C1\u1781 (NaN)" : "\u179B\u17C1\u1781";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "\u17A2\u17B6\u179A\u17C1 (Array)";
        }
        if (data === null) {
          return "\u1782\u17D2\u1798\u17B6\u1793\u178F\u1798\u17D2\u179B\u17C3 (null)";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B",
    email: "\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793\u17A2\u17CA\u17B8\u1798\u17C2\u179B",
    url: "URL",
    emoji: "\u179F\u1789\u17D2\u1789\u17B6\u17A2\u17B6\u179A\u1798\u17D2\u1798\u178E\u17CD",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "\u1780\u17B6\u179B\u1794\u179A\u17B7\u1785\u17D2\u1786\u17C1\u1791 \u1793\u17B7\u1784\u1798\u17C9\u17C4\u1784 ISO",
    date: "\u1780\u17B6\u179B\u1794\u179A\u17B7\u1785\u17D2\u1786\u17C1\u1791 ISO",
    time: "\u1798\u17C9\u17C4\u1784 ISO",
    duration: "\u179A\u1799\u17C8\u1796\u17C1\u179B ISO",
    ipv4: "\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv4",
    ipv6: "\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv6",
    cidrv4: "\u178A\u17C2\u1793\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv4",
    cidrv6: "\u178A\u17C2\u1793\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv6",
    base64: "\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u17A2\u17CA\u17B7\u1780\u17BC\u178A base64",
    base64url: "\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u17A2\u17CA\u17B7\u1780\u17BC\u178A base64url",
    json_string: "\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A JSON",
    e164: "\u179B\u17C1\u1781 E.164",
    jwt: "JWT",
    template_literal: "\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${issue2.expected} \u1794\u17C9\u17BB\u1793\u17D2\u178F\u17C2\u1791\u1791\u17BD\u179B\u1794\u17B6\u1793 ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${stringifyPrimitive(issue2.values[0])}`;
        return `\u1787\u1798\u17D2\u179A\u17BE\u179F\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1787\u17B6\u1798\u17BD\u1799\u1780\u17D2\u1793\u17BB\u1784\u1785\u17C6\u178E\u17C4\u1798 ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `\u1792\u17C6\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${issue2.origin ?? "\u178F\u1798\u17D2\u179B\u17C3"} ${adj} ${issue2.maximum.toString()} ${sizing.unit ?? "\u1792\u17B6\u178F\u17BB"}`;
        return `\u1792\u17C6\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${issue2.origin ?? "\u178F\u1798\u17D2\u179B\u17C3"} ${adj} ${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `\u178F\u17BC\u1785\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${issue2.origin} ${adj} ${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `\u178F\u17BC\u1785\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${issue2.origin} ${adj} ${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1785\u17B6\u1794\u17CB\u1795\u17D2\u178F\u17BE\u1798\u178A\u17C4\u1799 "${_issue.prefix}"`;
        }
        if (_issue.format === "ends_with")
          return `\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1794\u1789\u17D2\u1785\u1794\u17CB\u178A\u17C4\u1799 "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1798\u17B6\u1793 "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u178F\u17C2\u1795\u17D2\u1782\u17BC\u1795\u17D2\u1782\u1784\u1793\u17B9\u1784\u1791\u1798\u17D2\u179A\u1784\u17CB\u178A\u17C2\u179B\u1794\u17B6\u1793\u1780\u17C6\u178E\u178F\u17CB ${_issue.pattern}`;
        return `\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `\u179B\u17C1\u1781\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u178F\u17C2\u1787\u17B6\u1796\u17A0\u17BB\u1782\u17BB\u178E\u1793\u17C3 ${issue2.divisor}`;
      case "unrecognized_keys":
        return `\u179A\u1780\u1783\u17BE\u1789\u179F\u17C4\u1798\u17B7\u1793\u179F\u17D2\u1782\u17B6\u179B\u17CB\u17D6 ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `\u179F\u17C4\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u1793\u17C5\u1780\u17D2\u1793\u17BB\u1784 ${issue2.origin}`;
      case "invalid_union":
        return `\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C`;
      case "invalid_element":
        return `\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u1793\u17C5\u1780\u17D2\u1793\u17BB\u1784 ${issue2.origin}`;
      default:
        return `\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C`;
    }
  };
};
function kh_default() {
  return {
    localeError: error19()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/ko.js
var error20 = () => {
  const Sizable = {
    string: { unit: "\uBB38\uC790", verb: "to have" },
    file: { unit: "\uBC14\uC774\uD2B8", verb: "to have" },
    array: { unit: "\uAC1C", verb: "to have" },
    set: { unit: "\uAC1C", verb: "to have" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "number";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "array";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "\uC785\uB825",
    email: "\uC774\uBA54\uC77C \uC8FC\uC18C",
    url: "URL",
    emoji: "\uC774\uBAA8\uC9C0",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO \uB0A0\uC9DC\uC2DC\uAC04",
    date: "ISO \uB0A0\uC9DC",
    time: "ISO \uC2DC\uAC04",
    duration: "ISO \uAE30\uAC04",
    ipv4: "IPv4 \uC8FC\uC18C",
    ipv6: "IPv6 \uC8FC\uC18C",
    cidrv4: "IPv4 \uBC94\uC704",
    cidrv6: "IPv6 \uBC94\uC704",
    base64: "base64 \uC778\uCF54\uB529 \uBB38\uC790\uC5F4",
    base64url: "base64url \uC778\uCF54\uB529 \uBB38\uC790\uC5F4",
    json_string: "JSON \uBB38\uC790\uC5F4",
    e164: "E.164 \uBC88\uD638",
    jwt: "JWT",
    template_literal: "\uC785\uB825"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `\uC798\uBABB\uB41C \uC785\uB825: \uC608\uC0C1 \uD0C0\uC785\uC740 ${issue2.expected}, \uBC1B\uC740 \uD0C0\uC785\uC740 ${parsedType4(issue2.input)}\uC785\uB2C8\uB2E4`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `\uC798\uBABB\uB41C \uC785\uB825: \uAC12\uC740 ${stringifyPrimitive(issue2.values[0])} \uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4`;
        return `\uC798\uBABB\uB41C \uC635\uC158: ${joinValues(issue2.values, "\uB610\uB294 ")} \uC911 \uD558\uB098\uC5EC\uC57C \uD569\uB2C8\uB2E4`;
      case "too_big": {
        const adj = issue2.inclusive ? "\uC774\uD558" : "\uBBF8\uB9CC";
        const suffix = adj === "\uBBF8\uB9CC" ? "\uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4" : "\uC5EC\uC57C \uD569\uB2C8\uB2E4";
        const sizing = getSizing(issue2.origin);
        const unit = sizing?.unit ?? "\uC694\uC18C";
        if (sizing)
          return `${issue2.origin ?? "\uAC12"}\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4: ${issue2.maximum.toString()}${unit} ${adj}${suffix}`;
        return `${issue2.origin ?? "\uAC12"}\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4: ${issue2.maximum.toString()} ${adj}${suffix}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? "\uC774\uC0C1" : "\uCD08\uACFC";
        const suffix = adj === "\uC774\uC0C1" ? "\uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4" : "\uC5EC\uC57C \uD569\uB2C8\uB2E4";
        const sizing = getSizing(issue2.origin);
        const unit = sizing?.unit ?? "\uC694\uC18C";
        if (sizing) {
          return `${issue2.origin ?? "\uAC12"}\uC774 \uB108\uBB34 \uC791\uC2B5\uB2C8\uB2E4: ${issue2.minimum.toString()}${unit} ${adj}${suffix}`;
        }
        return `${issue2.origin ?? "\uAC12"}\uC774 \uB108\uBB34 \uC791\uC2B5\uB2C8\uB2E4: ${issue2.minimum.toString()} ${adj}${suffix}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: "${_issue.prefix}"(\uC73C)\uB85C \uC2DC\uC791\uD574\uC57C \uD569\uB2C8\uB2E4`;
        }
        if (_issue.format === "ends_with")
          return `\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: "${_issue.suffix}"(\uC73C)\uB85C \uB05D\uB098\uC57C \uD569\uB2C8\uB2E4`;
        if (_issue.format === "includes")
          return `\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: "${_issue.includes}"\uC744(\uB97C) \uD3EC\uD568\uD574\uC57C \uD569\uB2C8\uB2E4`;
        if (_issue.format === "regex")
          return `\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: \uC815\uADDC\uC2DD ${_issue.pattern} \uD328\uD134\uACFC \uC77C\uCE58\uD574\uC57C \uD569\uB2C8\uB2E4`;
        return `\uC798\uBABB\uB41C ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `\uC798\uBABB\uB41C \uC22B\uC790: ${issue2.divisor}\uC758 \uBC30\uC218\uC5EC\uC57C \uD569\uB2C8\uB2E4`;
      case "unrecognized_keys":
        return `\uC778\uC2DD\uD560 \uC218 \uC5C6\uB294 \uD0A4: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `\uC798\uBABB\uB41C \uD0A4: ${issue2.origin}`;
      case "invalid_union":
        return `\uC798\uBABB\uB41C \uC785\uB825`;
      case "invalid_element":
        return `\uC798\uBABB\uB41C \uAC12: ${issue2.origin}`;
      default:
        return `\uC798\uBABB\uB41C \uC785\uB825`;
    }
  };
};
function ko_default() {
  return {
    localeError: error20()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/mk.js
var error21 = () => {
  const Sizable = {
    string: { unit: "\u0437\u043D\u0430\u0446\u0438", verb: "\u0434\u0430 \u0438\u043C\u0430\u0430\u0442" },
    file: { unit: "\u0431\u0430\u0458\u0442\u0438", verb: "\u0434\u0430 \u0438\u043C\u0430\u0430\u0442" },
    array: { unit: "\u0441\u0442\u0430\u0432\u043A\u0438", verb: "\u0434\u0430 \u0438\u043C\u0430\u0430\u0442" },
    set: { unit: "\u0441\u0442\u0430\u0432\u043A\u0438", verb: "\u0434\u0430 \u0438\u043C\u0430\u0430\u0442" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "\u0431\u0440\u043E\u0458";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "\u043D\u0438\u0437\u0430";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "\u0432\u043D\u0435\u0441",
    email: "\u0430\u0434\u0440\u0435\u0441\u0430 \u043D\u0430 \u0435-\u043F\u043E\u0448\u0442\u0430",
    url: "URL",
    emoji: "\u0435\u043C\u043E\u045F\u0438",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO \u0434\u0430\u0442\u0443\u043C \u0438 \u0432\u0440\u0435\u043C\u0435",
    date: "ISO \u0434\u0430\u0442\u0443\u043C",
    time: "ISO \u0432\u0440\u0435\u043C\u0435",
    duration: "ISO \u0432\u0440\u0435\u043C\u0435\u0442\u0440\u0430\u0435\u045A\u0435",
    ipv4: "IPv4 \u0430\u0434\u0440\u0435\u0441\u0430",
    ipv6: "IPv6 \u0430\u0434\u0440\u0435\u0441\u0430",
    cidrv4: "IPv4 \u043E\u043F\u0441\u0435\u0433",
    cidrv6: "IPv6 \u043E\u043F\u0441\u0435\u0433",
    base64: "base64-\u0435\u043D\u043A\u043E\u0434\u0438\u0440\u0430\u043D\u0430 \u043D\u0438\u0437\u0430",
    base64url: "base64url-\u0435\u043D\u043A\u043E\u0434\u0438\u0440\u0430\u043D\u0430 \u043D\u0438\u0437\u0430",
    json_string: "JSON \u043D\u0438\u0437\u0430",
    e164: "E.164 \u0431\u0440\u043E\u0458",
    jwt: "JWT",
    template_literal: "\u0432\u043D\u0435\u0441"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `\u0413\u0440\u0435\u0448\u0435\u043D \u0432\u043D\u0435\u0441: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${issue2.expected}, \u043F\u0440\u0438\u043C\u0435\u043D\u043E ${parsedType4(issue2.input)}`;
      // return `Invalid input: expected ${issue.expected}, received ${util.getParsedType(issue.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Invalid input: expected ${stringifyPrimitive(issue2.values[0])}`;
        return `\u0413\u0440\u0435\u0448\u0430\u043D\u0430 \u043E\u043F\u0446\u0438\u0458\u0430: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 \u0435\u0434\u043D\u0430 ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u0433\u043E\u043B\u0435\u043C: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${issue2.origin ?? "\u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442\u0430"} \u0434\u0430 \u0438\u043C\u0430 ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0438"}`;
        return `\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u0433\u043E\u043B\u0435\u043C: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${issue2.origin ?? "\u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442\u0430"} \u0434\u0430 \u0431\u0438\u0434\u0435 ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u043C\u0430\u043B: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${issue2.origin} \u0434\u0430 \u0438\u043C\u0430 ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u043C\u0430\u043B: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${issue2.origin} \u0434\u0430 \u0431\u0438\u0434\u0435 ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0437\u0430\u043F\u043E\u0447\u043D\u0443\u0432\u0430 \u0441\u043E "${_issue.prefix}"`;
        }
        if (_issue.format === "ends_with")
          return `\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0437\u0430\u0432\u0440\u0448\u0443\u0432\u0430 \u0441\u043E "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0432\u043A\u043B\u0443\u0447\u0443\u0432\u0430 "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u043E\u0434\u0433\u043E\u0430\u0440\u0430 \u043D\u0430 \u043F\u0430\u0442\u0435\u0440\u043D\u043E\u0442 ${_issue.pattern}`;
        return `Invalid ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `\u0413\u0440\u0435\u0448\u0435\u043D \u0431\u0440\u043E\u0458: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0431\u0438\u0434\u0435 \u0434\u0435\u043B\u0438\u0432 \u0441\u043E ${issue2.divisor}`;
      case "unrecognized_keys":
        return `${issue2.keys.length > 1 ? "\u041D\u0435\u043F\u0440\u0435\u043F\u043E\u0437\u043D\u0430\u0435\u043D\u0438 \u043A\u043B\u0443\u0447\u0435\u0432\u0438" : "\u041D\u0435\u043F\u0440\u0435\u043F\u043E\u0437\u043D\u0430\u0435\u043D \u043A\u043B\u0443\u0447"}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `\u0413\u0440\u0435\u0448\u0435\u043D \u043A\u043B\u0443\u0447 \u0432\u043E ${issue2.origin}`;
      case "invalid_union":
        return "\u0413\u0440\u0435\u0448\u0435\u043D \u0432\u043D\u0435\u0441";
      case "invalid_element":
        return `\u0413\u0440\u0435\u0448\u043D\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u0432\u043E ${issue2.origin}`;
      default:
        return `\u0413\u0440\u0435\u0448\u0435\u043D \u0432\u043D\u0435\u0441`;
    }
  };
};
function mk_default() {
  return {
    localeError: error21()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/ms.js
var error22 = () => {
  const Sizable = {
    string: { unit: "aksara", verb: "mempunyai" },
    file: { unit: "bait", verb: "mempunyai" },
    array: { unit: "elemen", verb: "mempunyai" },
    set: { unit: "elemen", verb: "mempunyai" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "nombor";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "array";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "input",
    email: "alamat e-mel",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "tarikh masa ISO",
    date: "tarikh ISO",
    time: "masa ISO",
    duration: "tempoh ISO",
    ipv4: "alamat IPv4",
    ipv6: "alamat IPv6",
    cidrv4: "julat IPv4",
    cidrv6: "julat IPv6",
    base64: "string dikodkan base64",
    base64url: "string dikodkan base64url",
    json_string: "string JSON",
    e164: "nombor E.164",
    jwt: "JWT",
    template_literal: "input"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Input tidak sah: dijangka ${issue2.expected}, diterima ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Input tidak sah: dijangka ${stringifyPrimitive(issue2.values[0])}`;
        return `Pilihan tidak sah: dijangka salah satu daripada ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Terlalu besar: dijangka ${issue2.origin ?? "nilai"} ${sizing.verb} ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elemen"}`;
        return `Terlalu besar: dijangka ${issue2.origin ?? "nilai"} adalah ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Terlalu kecil: dijangka ${issue2.origin} ${sizing.verb} ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `Terlalu kecil: dijangka ${issue2.origin} adalah ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `String tidak sah: mesti bermula dengan "${_issue.prefix}"`;
        if (_issue.format === "ends_with")
          return `String tidak sah: mesti berakhir dengan "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `String tidak sah: mesti mengandungi "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `String tidak sah: mesti sepadan dengan corak ${_issue.pattern}`;
        return `${Nouns[_issue.format] ?? issue2.format} tidak sah`;
      }
      case "not_multiple_of":
        return `Nombor tidak sah: perlu gandaan ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Kunci tidak dikenali: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Kunci tidak sah dalam ${issue2.origin}`;
      case "invalid_union":
        return "Input tidak sah";
      case "invalid_element":
        return `Nilai tidak sah dalam ${issue2.origin}`;
      default:
        return `Input tidak sah`;
    }
  };
};
function ms_default() {
  return {
    localeError: error22()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/nl.js
var error23 = () => {
  const Sizable = {
    string: { unit: "tekens" },
    file: { unit: "bytes" },
    array: { unit: "elementen" },
    set: { unit: "elementen" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "getal";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "array";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "invoer",
    email: "emailadres",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datum en tijd",
    date: "ISO datum",
    time: "ISO tijd",
    duration: "ISO duur",
    ipv4: "IPv4-adres",
    ipv6: "IPv6-adres",
    cidrv4: "IPv4-bereik",
    cidrv6: "IPv6-bereik",
    base64: "base64-gecodeerde tekst",
    base64url: "base64 URL-gecodeerde tekst",
    json_string: "JSON string",
    e164: "E.164-nummer",
    jwt: "JWT",
    template_literal: "invoer"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Ongeldige invoer: verwacht ${issue2.expected}, ontving ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Ongeldige invoer: verwacht ${stringifyPrimitive(issue2.values[0])}`;
        return `Ongeldige optie: verwacht \xE9\xE9n van ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Te lang: verwacht dat ${issue2.origin ?? "waarde"} ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elementen"} bevat`;
        return `Te lang: verwacht dat ${issue2.origin ?? "waarde"} ${adj}${issue2.maximum.toString()} is`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Te kort: verwacht dat ${issue2.origin} ${adj}${issue2.minimum.toString()} ${sizing.unit} bevat`;
        }
        return `Te kort: verwacht dat ${issue2.origin} ${adj}${issue2.minimum.toString()} is`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `Ongeldige tekst: moet met "${_issue.prefix}" beginnen`;
        }
        if (_issue.format === "ends_with")
          return `Ongeldige tekst: moet op "${_issue.suffix}" eindigen`;
        if (_issue.format === "includes")
          return `Ongeldige tekst: moet "${_issue.includes}" bevatten`;
        if (_issue.format === "regex")
          return `Ongeldige tekst: moet overeenkomen met patroon ${_issue.pattern}`;
        return `Ongeldig: ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Ongeldig getal: moet een veelvoud van ${issue2.divisor} zijn`;
      case "unrecognized_keys":
        return `Onbekende key${issue2.keys.length > 1 ? "s" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Ongeldige key in ${issue2.origin}`;
      case "invalid_union":
        return "Ongeldige invoer";
      case "invalid_element":
        return `Ongeldige waarde in ${issue2.origin}`;
      default:
        return `Ongeldige invoer`;
    }
  };
};
function nl_default() {
  return {
    localeError: error23()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/no.js
var error24 = () => {
  const Sizable = {
    string: { unit: "tegn", verb: "\xE5 ha" },
    file: { unit: "bytes", verb: "\xE5 ha" },
    array: { unit: "elementer", verb: "\xE5 inneholde" },
    set: { unit: "elementer", verb: "\xE5 inneholde" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "tall";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "liste";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "input",
    email: "e-postadresse",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO dato- og klokkeslett",
    date: "ISO-dato",
    time: "ISO-klokkeslett",
    duration: "ISO-varighet",
    ipv4: "IPv4-omr\xE5de",
    ipv6: "IPv6-omr\xE5de",
    cidrv4: "IPv4-spekter",
    cidrv6: "IPv6-spekter",
    base64: "base64-enkodet streng",
    base64url: "base64url-enkodet streng",
    json_string: "JSON-streng",
    e164: "E.164-nummer",
    jwt: "JWT",
    template_literal: "input"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Ugyldig input: forventet ${issue2.expected}, fikk ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Ugyldig verdi: forventet ${stringifyPrimitive(issue2.values[0])}`;
        return `Ugyldig valg: forventet en av ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `For stor(t): forventet ${issue2.origin ?? "value"} til \xE5 ha ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elementer"}`;
        return `For stor(t): forventet ${issue2.origin ?? "value"} til \xE5 ha ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `For lite(n): forventet ${issue2.origin} til \xE5 ha ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `For lite(n): forventet ${issue2.origin} til \xE5 ha ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `Ugyldig streng: m\xE5 starte med "${_issue.prefix}"`;
        if (_issue.format === "ends_with")
          return `Ugyldig streng: m\xE5 ende med "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Ugyldig streng: m\xE5 inneholde "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Ugyldig streng: m\xE5 matche m\xF8nsteret ${_issue.pattern}`;
        return `Ugyldig ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Ugyldig tall: m\xE5 v\xE6re et multiplum av ${issue2.divisor}`;
      case "unrecognized_keys":
        return `${issue2.keys.length > 1 ? "Ukjente n\xF8kler" : "Ukjent n\xF8kkel"}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Ugyldig n\xF8kkel i ${issue2.origin}`;
      case "invalid_union":
        return "Ugyldig input";
      case "invalid_element":
        return `Ugyldig verdi i ${issue2.origin}`;
      default:
        return `Ugyldig input`;
    }
  };
};
function no_default() {
  return {
    localeError: error24()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/ota.js
var error25 = () => {
  const Sizable = {
    string: { unit: "harf", verb: "olmal\u0131d\u0131r" },
    file: { unit: "bayt", verb: "olmal\u0131d\u0131r" },
    array: { unit: "unsur", verb: "olmal\u0131d\u0131r" },
    set: { unit: "unsur", verb: "olmal\u0131d\u0131r" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "numara";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "saf";
        }
        if (data === null) {
          return "gayb";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "giren",
    email: "epostag\xE2h",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO heng\xE2m\u0131",
    date: "ISO tarihi",
    time: "ISO zaman\u0131",
    duration: "ISO m\xFCddeti",
    ipv4: "IPv4 ni\u015F\xE2n\u0131",
    ipv6: "IPv6 ni\u015F\xE2n\u0131",
    cidrv4: "IPv4 menzili",
    cidrv6: "IPv6 menzili",
    base64: "base64-\u015Fifreli metin",
    base64url: "base64url-\u015Fifreli metin",
    json_string: "JSON metin",
    e164: "E.164 say\u0131s\u0131",
    jwt: "JWT",
    template_literal: "giren"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `F\xE2sit giren: umulan ${issue2.expected}, al\u0131nan ${parsedType4(issue2.input)}`;
      // return `Fâsit giren: umulan ${issue.expected}, alınan ${util.getParsedType(issue.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `F\xE2sit giren: umulan ${stringifyPrimitive(issue2.values[0])}`;
        return `F\xE2sit tercih: m\xFBteberler ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Fazla b\xFCy\xFCk: ${issue2.origin ?? "value"}, ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elements"} sahip olmal\u0131yd\u0131.`;
        return `Fazla b\xFCy\xFCk: ${issue2.origin ?? "value"}, ${adj}${issue2.maximum.toString()} olmal\u0131yd\u0131.`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Fazla k\xFC\xE7\xFCk: ${issue2.origin}, ${adj}${issue2.minimum.toString()} ${sizing.unit} sahip olmal\u0131yd\u0131.`;
        }
        return `Fazla k\xFC\xE7\xFCk: ${issue2.origin}, ${adj}${issue2.minimum.toString()} olmal\u0131yd\u0131.`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `F\xE2sit metin: "${_issue.prefix}" ile ba\u015Flamal\u0131.`;
        if (_issue.format === "ends_with")
          return `F\xE2sit metin: "${_issue.suffix}" ile bitmeli.`;
        if (_issue.format === "includes")
          return `F\xE2sit metin: "${_issue.includes}" ihtiv\xE2 etmeli.`;
        if (_issue.format === "regex")
          return `F\xE2sit metin: ${_issue.pattern} nak\u015F\u0131na uymal\u0131.`;
        return `F\xE2sit ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `F\xE2sit say\u0131: ${issue2.divisor} kat\u0131 olmal\u0131yd\u0131.`;
      case "unrecognized_keys":
        return `Tan\u0131nmayan anahtar ${issue2.keys.length > 1 ? "s" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `${issue2.origin} i\xE7in tan\u0131nmayan anahtar var.`;
      case "invalid_union":
        return "Giren tan\u0131namad\u0131.";
      case "invalid_element":
        return `${issue2.origin} i\xE7in tan\u0131nmayan k\u0131ymet var.`;
      default:
        return `K\u0131ymet tan\u0131namad\u0131.`;
    }
  };
};
function ota_default() {
  return {
    localeError: error25()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/ps.js
var error26 = () => {
  const Sizable = {
    string: { unit: "\u062A\u0648\u06A9\u064A", verb: "\u0648\u0644\u0631\u064A" },
    file: { unit: "\u0628\u0627\u06CC\u067C\u0633", verb: "\u0648\u0644\u0631\u064A" },
    array: { unit: "\u062A\u0648\u06A9\u064A", verb: "\u0648\u0644\u0631\u064A" },
    set: { unit: "\u062A\u0648\u06A9\u064A", verb: "\u0648\u0644\u0631\u064A" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "\u0639\u062F\u062F";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "\u0627\u0631\u06D0";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "\u0648\u0631\u0648\u062F\u064A",
    email: "\u0628\u0631\u06CC\u069A\u0646\u0627\u0644\u06CC\u06A9",
    url: "\u06CC\u0648 \u0622\u0631 \u0627\u0644",
    emoji: "\u0627\u06CC\u0645\u0648\u062C\u064A",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "\u0646\u06CC\u067C\u0647 \u0627\u0648 \u0648\u062E\u062A",
    date: "\u0646\u06D0\u067C\u0647",
    time: "\u0648\u062E\u062A",
    duration: "\u0645\u0648\u062F\u0647",
    ipv4: "\u062F IPv4 \u067E\u062A\u0647",
    ipv6: "\u062F IPv6 \u067E\u062A\u0647",
    cidrv4: "\u062F IPv4 \u0633\u0627\u062D\u0647",
    cidrv6: "\u062F IPv6 \u0633\u0627\u062D\u0647",
    base64: "base64-encoded \u0645\u062A\u0646",
    base64url: "base64url-encoded \u0645\u062A\u0646",
    json_string: "JSON \u0645\u062A\u0646",
    e164: "\u062F E.164 \u0634\u0645\u06D0\u0631\u0647",
    jwt: "JWT",
    template_literal: "\u0648\u0631\u0648\u062F\u064A"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `\u0646\u0627\u0633\u0645 \u0648\u0631\u0648\u062F\u064A: \u0628\u0627\u06CC\u062F ${issue2.expected} \u0648\u0627\u06CC, \u0645\u06AB\u0631 ${parsedType4(issue2.input)} \u062A\u0631\u0644\u0627\u0633\u0647 \u0634\u0648`;
      case "invalid_value":
        if (issue2.values.length === 1) {
          return `\u0646\u0627\u0633\u0645 \u0648\u0631\u0648\u062F\u064A: \u0628\u0627\u06CC\u062F ${stringifyPrimitive(issue2.values[0])} \u0648\u0627\u06CC`;
        }
        return `\u0646\u0627\u0633\u0645 \u0627\u0646\u062A\u062E\u0627\u0628: \u0628\u0627\u06CC\u062F \u06CC\u0648 \u0644\u0647 ${joinValues(issue2.values, "|")} \u0685\u062E\u0647 \u0648\u0627\u06CC`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `\u0689\u06CC\u0631 \u0644\u0648\u06CC: ${issue2.origin ?? "\u0627\u0631\u0632\u069A\u062A"} \u0628\u0627\u06CC\u062F ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "\u0639\u0646\u0635\u0631\u0648\u0646\u0647"} \u0648\u0644\u0631\u064A`;
        }
        return `\u0689\u06CC\u0631 \u0644\u0648\u06CC: ${issue2.origin ?? "\u0627\u0631\u0632\u069A\u062A"} \u0628\u0627\u06CC\u062F ${adj}${issue2.maximum.toString()} \u0648\u064A`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `\u0689\u06CC\u0631 \u06A9\u0648\u0686\u0646\u06CC: ${issue2.origin} \u0628\u0627\u06CC\u062F ${adj}${issue2.minimum.toString()} ${sizing.unit} \u0648\u0644\u0631\u064A`;
        }
        return `\u0689\u06CC\u0631 \u06A9\u0648\u0686\u0646\u06CC: ${issue2.origin} \u0628\u0627\u06CC\u062F ${adj}${issue2.minimum.toString()} \u0648\u064A`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F \u062F "${_issue.prefix}" \u0633\u0631\u0647 \u067E\u06CC\u0644 \u0634\u064A`;
        }
        if (_issue.format === "ends_with") {
          return `\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F \u062F "${_issue.suffix}" \u0633\u0631\u0647 \u067E\u0627\u06CC \u062A\u0647 \u0648\u0631\u0633\u064A\u0696\u064A`;
        }
        if (_issue.format === "includes") {
          return `\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F "${_issue.includes}" \u0648\u0644\u0631\u064A`;
        }
        if (_issue.format === "regex") {
          return `\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F \u062F ${_issue.pattern} \u0633\u0631\u0647 \u0645\u0637\u0627\u0628\u0642\u062A \u0648\u0644\u0631\u064A`;
        }
        return `${Nouns[_issue.format] ?? issue2.format} \u0646\u0627\u0633\u0645 \u062F\u06CC`;
      }
      case "not_multiple_of":
        return `\u0646\u0627\u0633\u0645 \u0639\u062F\u062F: \u0628\u0627\u06CC\u062F \u062F ${issue2.divisor} \u0645\u0636\u0631\u0628 \u0648\u064A`;
      case "unrecognized_keys":
        return `\u0646\u0627\u0633\u0645 ${issue2.keys.length > 1 ? "\u06A9\u0644\u06CC\u0689\u0648\u0646\u0647" : "\u06A9\u0644\u06CC\u0689"}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `\u0646\u0627\u0633\u0645 \u06A9\u0644\u06CC\u0689 \u067E\u0647 ${issue2.origin} \u06A9\u06D0`;
      case "invalid_union":
        return `\u0646\u0627\u0633\u0645\u0647 \u0648\u0631\u0648\u062F\u064A`;
      case "invalid_element":
        return `\u0646\u0627\u0633\u0645 \u0639\u0646\u0635\u0631 \u067E\u0647 ${issue2.origin} \u06A9\u06D0`;
      default:
        return `\u0646\u0627\u0633\u0645\u0647 \u0648\u0631\u0648\u062F\u064A`;
    }
  };
};
function ps_default() {
  return {
    localeError: error26()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/pl.js
var error27 = () => {
  const Sizable = {
    string: { unit: "znak\xF3w", verb: "mie\u0107" },
    file: { unit: "bajt\xF3w", verb: "mie\u0107" },
    array: { unit: "element\xF3w", verb: "mie\u0107" },
    set: { unit: "element\xF3w", verb: "mie\u0107" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "liczba";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "tablica";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "wyra\u017Cenie",
    email: "adres email",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "data i godzina w formacie ISO",
    date: "data w formacie ISO",
    time: "godzina w formacie ISO",
    duration: "czas trwania ISO",
    ipv4: "adres IPv4",
    ipv6: "adres IPv6",
    cidrv4: "zakres IPv4",
    cidrv6: "zakres IPv6",
    base64: "ci\u0105g znak\xF3w zakodowany w formacie base64",
    base64url: "ci\u0105g znak\xF3w zakodowany w formacie base64url",
    json_string: "ci\u0105g znak\xF3w w formacie JSON",
    e164: "liczba E.164",
    jwt: "JWT",
    template_literal: "wej\u015Bcie"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Nieprawid\u0142owe dane wej\u015Bciowe: oczekiwano ${issue2.expected}, otrzymano ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Nieprawid\u0142owe dane wej\u015Bciowe: oczekiwano ${stringifyPrimitive(issue2.values[0])}`;
        return `Nieprawid\u0142owa opcja: oczekiwano jednej z warto\u015Bci ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Za du\u017Ca warto\u015B\u0107: oczekiwano, \u017Ce ${issue2.origin ?? "warto\u015B\u0107"} b\u0119dzie mie\u0107 ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "element\xF3w"}`;
        }
        return `Zbyt du\u017C(y/a/e): oczekiwano, \u017Ce ${issue2.origin ?? "warto\u015B\u0107"} b\u0119dzie wynosi\u0107 ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Za ma\u0142a warto\u015B\u0107: oczekiwano, \u017Ce ${issue2.origin ?? "warto\u015B\u0107"} b\u0119dzie mie\u0107 ${adj}${issue2.minimum.toString()} ${sizing.unit ?? "element\xF3w"}`;
        }
        return `Zbyt ma\u0142(y/a/e): oczekiwano, \u017Ce ${issue2.origin ?? "warto\u015B\u0107"} b\u0119dzie wynosi\u0107 ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `Nieprawid\u0142owy ci\u0105g znak\xF3w: musi zaczyna\u0107 si\u0119 od "${_issue.prefix}"`;
        if (_issue.format === "ends_with")
          return `Nieprawid\u0142owy ci\u0105g znak\xF3w: musi ko\u0144czy\u0107 si\u0119 na "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Nieprawid\u0142owy ci\u0105g znak\xF3w: musi zawiera\u0107 "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Nieprawid\u0142owy ci\u0105g znak\xF3w: musi odpowiada\u0107 wzorcowi ${_issue.pattern}`;
        return `Nieprawid\u0142ow(y/a/e) ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Nieprawid\u0142owa liczba: musi by\u0107 wielokrotno\u015Bci\u0105 ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Nierozpoznane klucze${issue2.keys.length > 1 ? "s" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Nieprawid\u0142owy klucz w ${issue2.origin}`;
      case "invalid_union":
        return "Nieprawid\u0142owe dane wej\u015Bciowe";
      case "invalid_element":
        return `Nieprawid\u0142owa warto\u015B\u0107 w ${issue2.origin}`;
      default:
        return `Nieprawid\u0142owe dane wej\u015Bciowe`;
    }
  };
};
function pl_default() {
  return {
    localeError: error27()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/pt.js
var error28 = () => {
  const Sizable = {
    string: { unit: "caracteres", verb: "ter" },
    file: { unit: "bytes", verb: "ter" },
    array: { unit: "itens", verb: "ter" },
    set: { unit: "itens", verb: "ter" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "n\xFAmero";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "array";
        }
        if (data === null) {
          return "nulo";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "padr\xE3o",
    email: "endere\xE7o de e-mail",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "data e hora ISO",
    date: "data ISO",
    time: "hora ISO",
    duration: "dura\xE7\xE3o ISO",
    ipv4: "endere\xE7o IPv4",
    ipv6: "endere\xE7o IPv6",
    cidrv4: "faixa de IPv4",
    cidrv6: "faixa de IPv6",
    base64: "texto codificado em base64",
    base64url: "URL codificada em base64",
    json_string: "texto JSON",
    e164: "n\xFAmero E.164",
    jwt: "JWT",
    template_literal: "entrada"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Tipo inv\xE1lido: esperado ${issue2.expected}, recebido ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Entrada inv\xE1lida: esperado ${stringifyPrimitive(issue2.values[0])}`;
        return `Op\xE7\xE3o inv\xE1lida: esperada uma das ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Muito grande: esperado que ${issue2.origin ?? "valor"} tivesse ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elementos"}`;
        return `Muito grande: esperado que ${issue2.origin ?? "valor"} fosse ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Muito pequeno: esperado que ${issue2.origin} tivesse ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `Muito pequeno: esperado que ${issue2.origin} fosse ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `Texto inv\xE1lido: deve come\xE7ar com "${_issue.prefix}"`;
        if (_issue.format === "ends_with")
          return `Texto inv\xE1lido: deve terminar com "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Texto inv\xE1lido: deve incluir "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Texto inv\xE1lido: deve corresponder ao padr\xE3o ${_issue.pattern}`;
        return `${Nouns[_issue.format] ?? issue2.format} inv\xE1lido`;
      }
      case "not_multiple_of":
        return `N\xFAmero inv\xE1lido: deve ser m\xFAltiplo de ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Chave${issue2.keys.length > 1 ? "s" : ""} desconhecida${issue2.keys.length > 1 ? "s" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Chave inv\xE1lida em ${issue2.origin}`;
      case "invalid_union":
        return "Entrada inv\xE1lida";
      case "invalid_element":
        return `Valor inv\xE1lido em ${issue2.origin}`;
      default:
        return `Campo inv\xE1lido`;
    }
  };
};
function pt_default() {
  return {
    localeError: error28()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/ru.js
function getRussianPlural(count, one, few, many) {
  const absCount = Math.abs(count);
  const lastDigit = absCount % 10;
  const lastTwoDigits = absCount % 100;
  if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
    return many;
  }
  if (lastDigit === 1) {
    return one;
  }
  if (lastDigit >= 2 && lastDigit <= 4) {
    return few;
  }
  return many;
}
var error29 = () => {
  const Sizable = {
    string: {
      unit: {
        one: "\u0441\u0438\u043C\u0432\u043E\u043B",
        few: "\u0441\u0438\u043C\u0432\u043E\u043B\u0430",
        many: "\u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432"
      },
      verb: "\u0438\u043C\u0435\u0442\u044C"
    },
    file: {
      unit: {
        one: "\u0431\u0430\u0439\u0442",
        few: "\u0431\u0430\u0439\u0442\u0430",
        many: "\u0431\u0430\u0439\u0442"
      },
      verb: "\u0438\u043C\u0435\u0442\u044C"
    },
    array: {
      unit: {
        one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442",
        few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430",
        many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432"
      },
      verb: "\u0438\u043C\u0435\u0442\u044C"
    },
    set: {
      unit: {
        one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442",
        few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430",
        many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432"
      },
      verb: "\u0438\u043C\u0435\u0442\u044C"
    }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "\u0447\u0438\u0441\u043B\u043E";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "\u043C\u0430\u0441\u0441\u0438\u0432";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "\u0432\u0432\u043E\u0434",
    email: "email \u0430\u0434\u0440\u0435\u0441",
    url: "URL",
    emoji: "\u044D\u043C\u043E\u0434\u0437\u0438",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO \u0434\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F",
    date: "ISO \u0434\u0430\u0442\u0430",
    time: "ISO \u0432\u0440\u0435\u043C\u044F",
    duration: "ISO \u0434\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C",
    ipv4: "IPv4 \u0430\u0434\u0440\u0435\u0441",
    ipv6: "IPv6 \u0430\u0434\u0440\u0435\u0441",
    cidrv4: "IPv4 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D",
    cidrv6: "IPv6 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D",
    base64: "\u0441\u0442\u0440\u043E\u043A\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 base64",
    base64url: "\u0441\u0442\u0440\u043E\u043A\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 base64url",
    json_string: "JSON \u0441\u0442\u0440\u043E\u043A\u0430",
    e164: "\u043D\u043E\u043C\u0435\u0440 E.164",
    jwt: "JWT",
    template_literal: "\u0432\u0432\u043E\u0434"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0432\u043E\u0434: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C ${issue2.expected}, \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0432\u043E\u0434: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C ${stringifyPrimitive(issue2.values[0])}`;
        return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0430\u0440\u0438\u0430\u043D\u0442: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0434\u043D\u043E \u0438\u0437 ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          const maxValue = Number(issue2.maximum);
          const unit = getRussianPlural(maxValue, sizing.unit.one, sizing.unit.few, sizing.unit.many);
          return `\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${issue2.origin ?? "\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435"} \u0431\u0443\u0434\u0435\u0442 \u0438\u043C\u0435\u0442\u044C ${adj}${issue2.maximum.toString()} ${unit}`;
        }
        return `\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${issue2.origin ?? "\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435"} \u0431\u0443\u0434\u0435\u0442 ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          const minValue = Number(issue2.minimum);
          const unit = getRussianPlural(minValue, sizing.unit.one, sizing.unit.few, sizing.unit.many);
          return `\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${issue2.origin} \u0431\u0443\u0434\u0435\u0442 \u0438\u043C\u0435\u0442\u044C ${adj}${issue2.minimum.toString()} ${unit}`;
        }
        return `\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${issue2.origin} \u0431\u0443\u0434\u0435\u0442 ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u0442\u044C\u0441\u044F \u0441 "${_issue.prefix}"`;
        if (_issue.format === "ends_with")
          return `\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u0437\u0430\u043A\u0430\u043D\u0447\u0438\u0432\u0430\u0442\u044C\u0441\u044F \u043D\u0430 "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u043E\u0432\u0430\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D\u0443 ${_issue.pattern}`;
        return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `\u041D\u0435\u0432\u0435\u0440\u043D\u043E\u0435 \u0447\u0438\u0441\u043B\u043E: \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u043A\u0440\u0430\u0442\u043D\u044B\u043C ${issue2.divisor}`;
      case "unrecognized_keys":
        return `\u041D\u0435\u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u043D\u043D${issue2.keys.length > 1 ? "\u044B\u0435" : "\u044B\u0439"} \u043A\u043B\u044E\u0447${issue2.keys.length > 1 ? "\u0438" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043A\u043B\u044E\u0447 \u0432 ${issue2.origin}`;
      case "invalid_union":
        return "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u0445\u043E\u0434\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435";
      case "invalid_element":
        return `\u041D\u0435\u0432\u0435\u0440\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0432 ${issue2.origin}`;
      default:
        return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u0445\u043E\u0434\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435`;
    }
  };
};
function ru_default() {
  return {
    localeError: error29()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/sl.js
var error30 = () => {
  const Sizable = {
    string: { unit: "znakov", verb: "imeti" },
    file: { unit: "bajtov", verb: "imeti" },
    array: { unit: "elementov", verb: "imeti" },
    set: { unit: "elementov", verb: "imeti" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "\u0161tevilo";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "tabela";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "vnos",
    email: "e-po\u0161tni naslov",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datum in \u010Das",
    date: "ISO datum",
    time: "ISO \u010Das",
    duration: "ISO trajanje",
    ipv4: "IPv4 naslov",
    ipv6: "IPv6 naslov",
    cidrv4: "obseg IPv4",
    cidrv6: "obseg IPv6",
    base64: "base64 kodiran niz",
    base64url: "base64url kodiran niz",
    json_string: "JSON niz",
    e164: "E.164 \u0161tevilka",
    jwt: "JWT",
    template_literal: "vnos"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Neveljaven vnos: pri\u010Dakovano ${issue2.expected}, prejeto ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Neveljaven vnos: pri\u010Dakovano ${stringifyPrimitive(issue2.values[0])}`;
        return `Neveljavna mo\u017Enost: pri\u010Dakovano eno izmed ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Preveliko: pri\u010Dakovano, da bo ${issue2.origin ?? "vrednost"} imelo ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elementov"}`;
        return `Preveliko: pri\u010Dakovano, da bo ${issue2.origin ?? "vrednost"} ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Premajhno: pri\u010Dakovano, da bo ${issue2.origin} imelo ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `Premajhno: pri\u010Dakovano, da bo ${issue2.origin} ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `Neveljaven niz: mora se za\u010Deti z "${_issue.prefix}"`;
        }
        if (_issue.format === "ends_with")
          return `Neveljaven niz: mora se kon\u010Dati z "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Neveljaven niz: mora vsebovati "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Neveljaven niz: mora ustrezati vzorcu ${_issue.pattern}`;
        return `Neveljaven ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Neveljavno \u0161tevilo: mora biti ve\u010Dkratnik ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Neprepoznan${issue2.keys.length > 1 ? "i klju\u010Di" : " klju\u010D"}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Neveljaven klju\u010D v ${issue2.origin}`;
      case "invalid_union":
        return "Neveljaven vnos";
      case "invalid_element":
        return `Neveljavna vrednost v ${issue2.origin}`;
      default:
        return "Neveljaven vnos";
    }
  };
};
function sl_default() {
  return {
    localeError: error30()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/sv.js
var error31 = () => {
  const Sizable = {
    string: { unit: "tecken", verb: "att ha" },
    file: { unit: "bytes", verb: "att ha" },
    array: { unit: "objekt", verb: "att inneh\xE5lla" },
    set: { unit: "objekt", verb: "att inneh\xE5lla" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "antal";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "lista";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "regulj\xE4rt uttryck",
    email: "e-postadress",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO-datum och tid",
    date: "ISO-datum",
    time: "ISO-tid",
    duration: "ISO-varaktighet",
    ipv4: "IPv4-intervall",
    ipv6: "IPv6-intervall",
    cidrv4: "IPv4-spektrum",
    cidrv6: "IPv6-spektrum",
    base64: "base64-kodad str\xE4ng",
    base64url: "base64url-kodad str\xE4ng",
    json_string: "JSON-str\xE4ng",
    e164: "E.164-nummer",
    jwt: "JWT",
    template_literal: "mall-literal"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Ogiltig inmatning: f\xF6rv\xE4ntat ${issue2.expected}, fick ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Ogiltig inmatning: f\xF6rv\xE4ntat ${stringifyPrimitive(issue2.values[0])}`;
        return `Ogiltigt val: f\xF6rv\xE4ntade en av ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `F\xF6r stor(t): f\xF6rv\xE4ntade ${issue2.origin ?? "v\xE4rdet"} att ha ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "element"}`;
        }
        return `F\xF6r stor(t): f\xF6rv\xE4ntat ${issue2.origin ?? "v\xE4rdet"} att ha ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `F\xF6r lite(t): f\xF6rv\xE4ntade ${issue2.origin ?? "v\xE4rdet"} att ha ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `F\xF6r lite(t): f\xF6rv\xE4ntade ${issue2.origin ?? "v\xE4rdet"} att ha ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `Ogiltig str\xE4ng: m\xE5ste b\xF6rja med "${_issue.prefix}"`;
        }
        if (_issue.format === "ends_with")
          return `Ogiltig str\xE4ng: m\xE5ste sluta med "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Ogiltig str\xE4ng: m\xE5ste inneh\xE5lla "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Ogiltig str\xE4ng: m\xE5ste matcha m\xF6nstret "${_issue.pattern}"`;
        return `Ogiltig(t) ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Ogiltigt tal: m\xE5ste vara en multipel av ${issue2.divisor}`;
      case "unrecognized_keys":
        return `${issue2.keys.length > 1 ? "Ok\xE4nda nycklar" : "Ok\xE4nd nyckel"}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Ogiltig nyckel i ${issue2.origin ?? "v\xE4rdet"}`;
      case "invalid_union":
        return "Ogiltig input";
      case "invalid_element":
        return `Ogiltigt v\xE4rde i ${issue2.origin ?? "v\xE4rdet"}`;
      default:
        return `Ogiltig input`;
    }
  };
};
function sv_default() {
  return {
    localeError: error31()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/ta.js
var error32 = () => {
  const Sizable = {
    string: { unit: "\u0B8E\u0BB4\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BB3\u0BCD", verb: "\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD" },
    file: { unit: "\u0BAA\u0BC8\u0B9F\u0BCD\u0B9F\u0BC1\u0B95\u0BB3\u0BCD", verb: "\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD" },
    array: { unit: "\u0B89\u0BB1\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD", verb: "\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD" },
    set: { unit: "\u0B89\u0BB1\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD", verb: "\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "\u0B8E\u0BA3\u0BCD \u0B85\u0BB2\u0BCD\u0BB2\u0BBE\u0BA4\u0BA4\u0BC1" : "\u0B8E\u0BA3\u0BCD";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "\u0B85\u0BA3\u0BBF";
        }
        if (data === null) {
          return "\u0BB5\u0BC6\u0BB1\u0BC1\u0BAE\u0BC8";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "\u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1",
    email: "\u0BAE\u0BBF\u0BA9\u0BCD\u0BA9\u0B9E\u0BCD\u0B9A\u0BB2\u0BCD \u0BAE\u0BC1\u0B95\u0BB5\u0BB0\u0BBF",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO \u0BA4\u0BC7\u0BA4\u0BBF \u0BA8\u0BC7\u0BB0\u0BAE\u0BCD",
    date: "ISO \u0BA4\u0BC7\u0BA4\u0BBF",
    time: "ISO \u0BA8\u0BC7\u0BB0\u0BAE\u0BCD",
    duration: "ISO \u0B95\u0BBE\u0BB2 \u0B85\u0BB3\u0BB5\u0BC1",
    ipv4: "IPv4 \u0BAE\u0BC1\u0B95\u0BB5\u0BB0\u0BBF",
    ipv6: "IPv6 \u0BAE\u0BC1\u0B95\u0BB5\u0BB0\u0BBF",
    cidrv4: "IPv4 \u0BB5\u0BB0\u0BAE\u0BCD\u0BAA\u0BC1",
    cidrv6: "IPv6 \u0BB5\u0BB0\u0BAE\u0BCD\u0BAA\u0BC1",
    base64: "base64-encoded \u0B9A\u0BB0\u0BAE\u0BCD",
    base64url: "base64url-encoded \u0B9A\u0BB0\u0BAE\u0BCD",
    json_string: "JSON \u0B9A\u0BB0\u0BAE\u0BCD",
    e164: "E.164 \u0B8E\u0BA3\u0BCD",
    jwt: "JWT",
    template_literal: "input"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${issue2.expected}, \u0BAA\u0BC6\u0BB1\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${stringifyPrimitive(issue2.values[0])}`;
        return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0BB5\u0BBF\u0BB0\u0BC1\u0BAA\u0BCD\u0BAA\u0BAE\u0BCD: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${joinValues(issue2.values, "|")} \u0B87\u0BB2\u0BCD \u0B92\u0BA9\u0BCD\u0BB1\u0BC1`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `\u0BAE\u0BBF\u0B95 \u0BAA\u0BC6\u0BB0\u0BBF\u0BAF\u0BA4\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${issue2.origin ?? "\u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1"} ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "\u0B89\u0BB1\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD"} \u0B86\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
        }
        return `\u0BAE\u0BBF\u0B95 \u0BAA\u0BC6\u0BB0\u0BBF\u0BAF\u0BA4\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${issue2.origin ?? "\u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1"} ${adj}${issue2.maximum.toString()} \u0B86\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `\u0BAE\u0BBF\u0B95\u0B9A\u0BCD \u0B9A\u0BBF\u0BB1\u0BBF\u0BAF\u0BA4\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${issue2.origin} ${adj}${issue2.minimum.toString()} ${sizing.unit} \u0B86\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
        }
        return `\u0BAE\u0BBF\u0B95\u0B9A\u0BCD \u0B9A\u0BBF\u0BB1\u0BBF\u0BAF\u0BA4\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${issue2.origin} ${adj}${issue2.minimum.toString()} \u0B86\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B9A\u0BB0\u0BAE\u0BCD: "${_issue.prefix}" \u0B87\u0BB2\u0BCD \u0BA4\u0BCA\u0B9F\u0B99\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
        if (_issue.format === "ends_with")
          return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B9A\u0BB0\u0BAE\u0BCD: "${_issue.suffix}" \u0B87\u0BB2\u0BCD \u0BAE\u0BC1\u0B9F\u0BBF\u0BB5\u0B9F\u0BC8\u0BAF \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
        if (_issue.format === "includes")
          return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B9A\u0BB0\u0BAE\u0BCD: "${_issue.includes}" \u0B90 \u0B89\u0BB3\u0BCD\u0BB3\u0B9F\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
        if (_issue.format === "regex")
          return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B9A\u0BB0\u0BAE\u0BCD: ${_issue.pattern} \u0BAE\u0BC1\u0BB1\u0BC8\u0BAA\u0BBE\u0B9F\u0BCD\u0B9F\u0BC1\u0B9F\u0BA9\u0BCD \u0BAA\u0BCA\u0BB0\u0BC1\u0BA8\u0BCD\u0BA4 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
        return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B8E\u0BA3\u0BCD: ${issue2.divisor} \u0B87\u0BA9\u0BCD \u0BAA\u0BB2\u0BAE\u0BBE\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
      case "unrecognized_keys":
        return `\u0B85\u0B9F\u0BC8\u0BAF\u0BBE\u0BB3\u0BAE\u0BCD \u0BA4\u0BC6\u0BB0\u0BBF\u0BAF\u0BBE\u0BA4 \u0BB5\u0BBF\u0B9A\u0BC8${issue2.keys.length > 1 ? "\u0B95\u0BB3\u0BCD" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `${issue2.origin} \u0B87\u0BB2\u0BCD \u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0BB5\u0BBF\u0B9A\u0BC8`;
      case "invalid_union":
        return "\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1";
      case "invalid_element":
        return `${issue2.origin} \u0B87\u0BB2\u0BCD \u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1`;
      default:
        return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1`;
    }
  };
};
function ta_default() {
  return {
    localeError: error32()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/th.js
var error33 = () => {
  const Sizable = {
    string: { unit: "\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23", verb: "\u0E04\u0E27\u0E23\u0E21\u0E35" },
    file: { unit: "\u0E44\u0E1A\u0E15\u0E4C", verb: "\u0E04\u0E27\u0E23\u0E21\u0E35" },
    array: { unit: "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", verb: "\u0E04\u0E27\u0E23\u0E21\u0E35" },
    set: { unit: "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", verb: "\u0E04\u0E27\u0E23\u0E21\u0E35" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "\u0E44\u0E21\u0E48\u0E43\u0E0A\u0E48\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02 (NaN)" : "\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "\u0E2D\u0E32\u0E23\u0E4C\u0E40\u0E23\u0E22\u0E4C (Array)";
        }
        if (data === null) {
          return "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E04\u0E48\u0E32 (null)";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E17\u0E35\u0E48\u0E1B\u0E49\u0E2D\u0E19",
    email: "\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E2D\u0E35\u0E40\u0E21\u0E25",
    url: "URL",
    emoji: "\u0E2D\u0E34\u0E42\u0E21\u0E08\u0E34",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E40\u0E27\u0E25\u0E32\u0E41\u0E1A\u0E1A ISO",
    date: "\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E41\u0E1A\u0E1A ISO",
    time: "\u0E40\u0E27\u0E25\u0E32\u0E41\u0E1A\u0E1A ISO",
    duration: "\u0E0A\u0E48\u0E27\u0E07\u0E40\u0E27\u0E25\u0E32\u0E41\u0E1A\u0E1A ISO",
    ipv4: "\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48 IPv4",
    ipv6: "\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48 IPv6",
    cidrv4: "\u0E0A\u0E48\u0E27\u0E07 IP \u0E41\u0E1A\u0E1A IPv4",
    cidrv6: "\u0E0A\u0E48\u0E27\u0E07 IP \u0E41\u0E1A\u0E1A IPv6",
    base64: "\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E41\u0E1A\u0E1A Base64",
    base64url: "\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E41\u0E1A\u0E1A Base64 \u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A URL",
    json_string: "\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E41\u0E1A\u0E1A JSON",
    e164: "\u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E1B\u0E23\u0E30\u0E40\u0E17\u0E28 (E.164)",
    jwt: "\u0E42\u0E17\u0E40\u0E04\u0E19 JWT",
    template_literal: "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E17\u0E35\u0E48\u0E1B\u0E49\u0E2D\u0E19"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E04\u0E27\u0E23\u0E40\u0E1B\u0E47\u0E19 ${issue2.expected} \u0E41\u0E15\u0E48\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `\u0E04\u0E48\u0E32\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E04\u0E27\u0E23\u0E40\u0E1B\u0E47\u0E19 ${stringifyPrimitive(issue2.values[0])}`;
        return `\u0E15\u0E31\u0E27\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E04\u0E27\u0E23\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E19\u0E36\u0E48\u0E07\u0E43\u0E19 ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "\u0E44\u0E21\u0E48\u0E40\u0E01\u0E34\u0E19" : "\u0E19\u0E49\u0E2D\u0E22\u0E01\u0E27\u0E48\u0E32";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `\u0E40\u0E01\u0E34\u0E19\u0E01\u0E33\u0E2B\u0E19\u0E14: ${issue2.origin ?? "\u0E04\u0E48\u0E32"} \u0E04\u0E27\u0E23\u0E21\u0E35${adj} ${issue2.maximum.toString()} ${sizing.unit ?? "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23"}`;
        return `\u0E40\u0E01\u0E34\u0E19\u0E01\u0E33\u0E2B\u0E19\u0E14: ${issue2.origin ?? "\u0E04\u0E48\u0E32"} \u0E04\u0E27\u0E23\u0E21\u0E35${adj} ${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? "\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E19\u0E49\u0E2D\u0E22" : "\u0E21\u0E32\u0E01\u0E01\u0E27\u0E48\u0E32";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `\u0E19\u0E49\u0E2D\u0E22\u0E01\u0E27\u0E48\u0E32\u0E01\u0E33\u0E2B\u0E19\u0E14: ${issue2.origin} \u0E04\u0E27\u0E23\u0E21\u0E35${adj} ${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `\u0E19\u0E49\u0E2D\u0E22\u0E01\u0E27\u0E48\u0E32\u0E01\u0E33\u0E2B\u0E19\u0E14: ${issue2.origin} \u0E04\u0E27\u0E23\u0E21\u0E35${adj} ${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E15\u0E49\u0E2D\u0E07\u0E02\u0E36\u0E49\u0E19\u0E15\u0E49\u0E19\u0E14\u0E49\u0E27\u0E22 "${_issue.prefix}"`;
        }
        if (_issue.format === "ends_with")
          return `\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E15\u0E49\u0E2D\u0E07\u0E25\u0E07\u0E17\u0E49\u0E32\u0E22\u0E14\u0E49\u0E27\u0E22 "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E15\u0E49\u0E2D\u0E07\u0E21\u0E35 "${_issue.includes}" \u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21`;
        if (_issue.format === "regex")
          return `\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E15\u0E49\u0E2D\u0E07\u0E15\u0E23\u0E07\u0E01\u0E31\u0E1A\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E17\u0E35\u0E48\u0E01\u0E33\u0E2B\u0E19\u0E14 ${_issue.pattern}`;
        return `\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E15\u0E49\u0E2D\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E08\u0E33\u0E19\u0E27\u0E19\u0E17\u0E35\u0E48\u0E2B\u0E32\u0E23\u0E14\u0E49\u0E27\u0E22 ${issue2.divisor} \u0E44\u0E14\u0E49\u0E25\u0E07\u0E15\u0E31\u0E27`;
      case "unrecognized_keys":
        return `\u0E1E\u0E1A\u0E04\u0E35\u0E22\u0E4C\u0E17\u0E35\u0E48\u0E44\u0E21\u0E48\u0E23\u0E39\u0E49\u0E08\u0E31\u0E01: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `\u0E04\u0E35\u0E22\u0E4C\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07\u0E43\u0E19 ${issue2.origin}`;
      case "invalid_union":
        return "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E44\u0E21\u0E48\u0E15\u0E23\u0E07\u0E01\u0E31\u0E1A\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E22\u0E39\u0E40\u0E19\u0E35\u0E22\u0E19\u0E17\u0E35\u0E48\u0E01\u0E33\u0E2B\u0E19\u0E14\u0E44\u0E27\u0E49";
      case "invalid_element":
        return `\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07\u0E43\u0E19 ${issue2.origin}`;
      default:
        return `\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07`;
    }
  };
};
function th_default() {
  return {
    localeError: error33()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/tr.js
var parsedType3 = (data) => {
  const t = typeof data;
  switch (t) {
    case "number": {
      return Number.isNaN(data) ? "NaN" : "number";
    }
    case "object": {
      if (Array.isArray(data)) {
        return "array";
      }
      if (data === null) {
        return "null";
      }
      if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
        return data.constructor.name;
      }
    }
  }
  return t;
};
var error34 = () => {
  const Sizable = {
    string: { unit: "karakter", verb: "olmal\u0131" },
    file: { unit: "bayt", verb: "olmal\u0131" },
    array: { unit: "\xF6\u011Fe", verb: "olmal\u0131" },
    set: { unit: "\xF6\u011Fe", verb: "olmal\u0131" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const Nouns = {
    regex: "girdi",
    email: "e-posta adresi",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO tarih ve saat",
    date: "ISO tarih",
    time: "ISO saat",
    duration: "ISO s\xFCre",
    ipv4: "IPv4 adresi",
    ipv6: "IPv6 adresi",
    cidrv4: "IPv4 aral\u0131\u011F\u0131",
    cidrv6: "IPv6 aral\u0131\u011F\u0131",
    base64: "base64 ile \u015Fifrelenmi\u015F metin",
    base64url: "base64url ile \u015Fifrelenmi\u015F metin",
    json_string: "JSON dizesi",
    e164: "E.164 say\u0131s\u0131",
    jwt: "JWT",
    template_literal: "\u015Eablon dizesi"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `Ge\xE7ersiz de\u011Fer: beklenen ${issue2.expected}, al\u0131nan ${parsedType3(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Ge\xE7ersiz de\u011Fer: beklenen ${stringifyPrimitive(issue2.values[0])}`;
        return `Ge\xE7ersiz se\xE7enek: a\u015Fa\u011F\u0131dakilerden biri olmal\u0131: ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `\xC7ok b\xFCy\xFCk: beklenen ${issue2.origin ?? "de\u011Fer"} ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "\xF6\u011Fe"}`;
        return `\xC7ok b\xFCy\xFCk: beklenen ${issue2.origin ?? "de\u011Fer"} ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `\xC7ok k\xFC\xE7\xFCk: beklenen ${issue2.origin} ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        return `\xC7ok k\xFC\xE7\xFCk: beklenen ${issue2.origin} ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `Ge\xE7ersiz metin: "${_issue.prefix}" ile ba\u015Flamal\u0131`;
        if (_issue.format === "ends_with")
          return `Ge\xE7ersiz metin: "${_issue.suffix}" ile bitmeli`;
        if (_issue.format === "includes")
          return `Ge\xE7ersiz metin: "${_issue.includes}" i\xE7ermeli`;
        if (_issue.format === "regex")
          return `Ge\xE7ersiz metin: ${_issue.pattern} desenine uymal\u0131`;
        return `Ge\xE7ersiz ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Ge\xE7ersiz say\u0131: ${issue2.divisor} ile tam b\xF6l\xFCnebilmeli`;
      case "unrecognized_keys":
        return `Tan\u0131nmayan anahtar${issue2.keys.length > 1 ? "lar" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `${issue2.origin} i\xE7inde ge\xE7ersiz anahtar`;
      case "invalid_union":
        return "Ge\xE7ersiz de\u011Fer";
      case "invalid_element":
        return `${issue2.origin} i\xE7inde ge\xE7ersiz de\u011Fer`;
      default:
        return `Ge\xE7ersiz de\u011Fer`;
    }
  };
};
function tr_default() {
  return {
    localeError: error34()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/ua.js
var error35 = () => {
  const Sizable = {
    string: { unit: "\u0441\u0438\u043C\u0432\u043E\u043B\u0456\u0432", verb: "\u043C\u0430\u0442\u0438\u043C\u0435" },
    file: { unit: "\u0431\u0430\u0439\u0442\u0456\u0432", verb: "\u043C\u0430\u0442\u0438\u043C\u0435" },
    array: { unit: "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0456\u0432", verb: "\u043C\u0430\u0442\u0438\u043C\u0435" },
    set: { unit: "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0456\u0432", verb: "\u043C\u0430\u0442\u0438\u043C\u0435" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "\u0447\u0438\u0441\u043B\u043E";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "\u043C\u0430\u0441\u0438\u0432";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "\u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456",
    email: "\u0430\u0434\u0440\u0435\u0441\u0430 \u0435\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u043E\u0457 \u043F\u043E\u0448\u0442\u0438",
    url: "URL",
    emoji: "\u0435\u043C\u043E\u0434\u0437\u0456",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "\u0434\u0430\u0442\u0430 \u0442\u0430 \u0447\u0430\u0441 ISO",
    date: "\u0434\u0430\u0442\u0430 ISO",
    time: "\u0447\u0430\u0441 ISO",
    duration: "\u0442\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C ISO",
    ipv4: "\u0430\u0434\u0440\u0435\u0441\u0430 IPv4",
    ipv6: "\u0430\u0434\u0440\u0435\u0441\u0430 IPv6",
    cidrv4: "\u0434\u0456\u0430\u043F\u0430\u0437\u043E\u043D IPv4",
    cidrv6: "\u0434\u0456\u0430\u043F\u0430\u0437\u043E\u043D IPv6",
    base64: "\u0440\u044F\u0434\u043E\u043A \u0443 \u043A\u043E\u0434\u0443\u0432\u0430\u043D\u043D\u0456 base64",
    base64url: "\u0440\u044F\u0434\u043E\u043A \u0443 \u043A\u043E\u0434\u0443\u0432\u0430\u043D\u043D\u0456 base64url",
    json_string: "\u0440\u044F\u0434\u043E\u043A JSON",
    e164: "\u043D\u043E\u043C\u0435\u0440 E.164",
    jwt: "JWT",
    template_literal: "\u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0456 \u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F ${issue2.expected}, \u043E\u0442\u0440\u0438\u043C\u0430\u043D\u043E ${parsedType4(issue2.input)}`;
      // return `Неправильні вхідні дані: очікується ${issue.expected}, отримано ${util.getParsedType(issue.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0456 \u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F ${stringifyPrimitive(issue2.values[0])}`;
        return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430 \u043E\u043F\u0446\u0456\u044F: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F \u043E\u0434\u043D\u0435 \u0437 ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `\u0417\u0430\u043D\u0430\u0434\u0442\u043E \u0432\u0435\u043B\u0438\u043A\u0435: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F, \u0449\u043E ${issue2.origin ?? "\u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F"} ${sizing.verb} ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0456\u0432"}`;
        return `\u0417\u0430\u043D\u0430\u0434\u0442\u043E \u0432\u0435\u043B\u0438\u043A\u0435: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F, \u0449\u043E ${issue2.origin ?? "\u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F"} \u0431\u0443\u0434\u0435 ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `\u0417\u0430\u043D\u0430\u0434\u0442\u043E \u043C\u0430\u043B\u0435: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F, \u0449\u043E ${issue2.origin} ${sizing.verb} ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `\u0417\u0430\u043D\u0430\u0434\u0442\u043E \u043C\u0430\u043B\u0435: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F, \u0449\u043E ${issue2.origin} \u0431\u0443\u0434\u0435 ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u0440\u044F\u0434\u043E\u043A: \u043F\u043E\u0432\u0438\u043D\u0435\u043D \u043F\u043E\u0447\u0438\u043D\u0430\u0442\u0438\u0441\u044F \u0437 "${_issue.prefix}"`;
        if (_issue.format === "ends_with")
          return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u0440\u044F\u0434\u043E\u043A: \u043F\u043E\u0432\u0438\u043D\u0435\u043D \u0437\u0430\u043A\u0456\u043D\u0447\u0443\u0432\u0430\u0442\u0438\u0441\u044F \u043D\u0430 "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u0440\u044F\u0434\u043E\u043A: \u043F\u043E\u0432\u0438\u043D\u0435\u043D \u043C\u0456\u0441\u0442\u0438\u0442\u0438 "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u0440\u044F\u0434\u043E\u043A: \u043F\u043E\u0432\u0438\u043D\u0435\u043D \u0432\u0456\u0434\u043F\u043E\u0432\u0456\u0434\u0430\u0442\u0438 \u0448\u0430\u0431\u043B\u043E\u043D\u0443 ${_issue.pattern}`;
        return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0435 \u0447\u0438\u0441\u043B\u043E: \u043F\u043E\u0432\u0438\u043D\u043D\u043E \u0431\u0443\u0442\u0438 \u043A\u0440\u0430\u0442\u043D\u0438\u043C ${issue2.divisor}`;
      case "unrecognized_keys":
        return `\u041D\u0435\u0440\u043E\u0437\u043F\u0456\u0437\u043D\u0430\u043D\u0438\u0439 \u043A\u043B\u044E\u0447${issue2.keys.length > 1 ? "\u0456" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u043A\u043B\u044E\u0447 \u0443 ${issue2.origin}`;
      case "invalid_union":
        return "\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0456 \u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456";
      case "invalid_element":
        return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F \u0443 ${issue2.origin}`;
      default:
        return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0456 \u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456`;
    }
  };
};
function ua_default() {
  return {
    localeError: error35()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/ur.js
var error36 = () => {
  const Sizable = {
    string: { unit: "\u062D\u0631\u0648\u0641", verb: "\u06C1\u0648\u0646\u0627" },
    file: { unit: "\u0628\u0627\u0626\u0679\u0633", verb: "\u06C1\u0648\u0646\u0627" },
    array: { unit: "\u0622\u0626\u0679\u0645\u0632", verb: "\u06C1\u0648\u0646\u0627" },
    set: { unit: "\u0622\u0626\u0679\u0645\u0632", verb: "\u06C1\u0648\u0646\u0627" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "\u0646\u0645\u0628\u0631";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "\u0622\u0631\u06D2";
        }
        if (data === null) {
          return "\u0646\u0644";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "\u0627\u0646 \u067E\u0679",
    email: "\u0627\u06CC \u0645\u06CC\u0644 \u0627\u06CC\u0688\u0631\u06CC\u0633",
    url: "\u06CC\u0648 \u0622\u0631 \u0627\u06CC\u0644",
    emoji: "\u0627\u06CC\u0645\u0648\u062C\u06CC",
    uuid: "\u06CC\u0648 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC",
    uuidv4: "\u06CC\u0648 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC \u0648\u06CC 4",
    uuidv6: "\u06CC\u0648 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC \u0648\u06CC 6",
    nanoid: "\u0646\u06CC\u0646\u0648 \u0622\u0626\u06CC \u0688\u06CC",
    guid: "\u062C\u06CC \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC",
    cuid: "\u0633\u06CC \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC",
    cuid2: "\u0633\u06CC \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC 2",
    ulid: "\u06CC\u0648 \u0627\u06CC\u0644 \u0622\u0626\u06CC \u0688\u06CC",
    xid: "\u0627\u06CC\u06A9\u0633 \u0622\u0626\u06CC \u0688\u06CC",
    ksuid: "\u06A9\u06D2 \u0627\u06CC\u0633 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC",
    datetime: "\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u0688\u06CC\u0679 \u0679\u0627\u0626\u0645",
    date: "\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u062A\u0627\u0631\u06CC\u062E",
    time: "\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u0648\u0642\u062A",
    duration: "\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u0645\u062F\u062A",
    ipv4: "\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 4 \u0627\u06CC\u0688\u0631\u06CC\u0633",
    ipv6: "\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 6 \u0627\u06CC\u0688\u0631\u06CC\u0633",
    cidrv4: "\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 4 \u0631\u06CC\u0646\u062C",
    cidrv6: "\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 6 \u0631\u06CC\u0646\u062C",
    base64: "\u0628\u06CC\u0633 64 \u0627\u0646 \u06A9\u0648\u0688\u0688 \u0633\u0679\u0631\u0646\u06AF",
    base64url: "\u0628\u06CC\u0633 64 \u06CC\u0648 \u0622\u0631 \u0627\u06CC\u0644 \u0627\u0646 \u06A9\u0648\u0688\u0688 \u0633\u0679\u0631\u0646\u06AF",
    json_string: "\u062C\u06D2 \u0627\u06CC\u0633 \u0627\u0648 \u0627\u06CC\u0646 \u0633\u0679\u0631\u0646\u06AF",
    e164: "\u0627\u06CC 164 \u0646\u0645\u0628\u0631",
    jwt: "\u062C\u06D2 \u0688\u0628\u0644\u06CC\u0648 \u0679\u06CC",
    template_literal: "\u0627\u0646 \u067E\u0679"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679: ${issue2.expected} \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627\u060C ${parsedType4(issue2.input)} \u0645\u0648\u0635\u0648\u0644 \u06C1\u0648\u0627`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679: ${stringifyPrimitive(issue2.values[0])} \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`;
        return `\u063A\u0644\u0637 \u0622\u067E\u0634\u0646: ${joinValues(issue2.values, "|")} \u0645\u06CC\u06BA \u0633\u06D2 \u0627\u06CC\u06A9 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `\u0628\u06C1\u062A \u0628\u0691\u0627: ${issue2.origin ?? "\u0648\u06CC\u0644\u06CC\u0648"} \u06A9\u06D2 ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "\u0639\u0646\u0627\u0635\u0631"} \u06C1\u0648\u0646\u06D2 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u06D2`;
        return `\u0628\u06C1\u062A \u0628\u0691\u0627: ${issue2.origin ?? "\u0648\u06CC\u0644\u06CC\u0648"} \u06A9\u0627 ${adj}${issue2.maximum.toString()} \u06C1\u0648\u0646\u0627 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `\u0628\u06C1\u062A \u0686\u06BE\u0648\u0679\u0627: ${issue2.origin} \u06A9\u06D2 ${adj}${issue2.minimum.toString()} ${sizing.unit} \u06C1\u0648\u0646\u06D2 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u06D2`;
        }
        return `\u0628\u06C1\u062A \u0686\u06BE\u0648\u0679\u0627: ${issue2.origin} \u06A9\u0627 ${adj}${issue2.minimum.toString()} \u06C1\u0648\u0646\u0627 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: "${_issue.prefix}" \u0633\u06D2 \u0634\u0631\u0648\u0639 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`;
        }
        if (_issue.format === "ends_with")
          return `\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: "${_issue.suffix}" \u067E\u0631 \u062E\u062A\u0645 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`;
        if (_issue.format === "includes")
          return `\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: "${_issue.includes}" \u0634\u0627\u0645\u0644 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`;
        if (_issue.format === "regex")
          return `\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: \u067E\u06CC\u0679\u0631\u0646 ${_issue.pattern} \u0633\u06D2 \u0645\u06CC\u0686 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`;
        return `\u063A\u0644\u0637 ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `\u063A\u0644\u0637 \u0646\u0645\u0628\u0631: ${issue2.divisor} \u06A9\u0627 \u0645\u0636\u0627\u0639\u0641 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`;
      case "unrecognized_keys":
        return `\u063A\u06CC\u0631 \u062A\u0633\u0644\u06CC\u0645 \u0634\u062F\u06C1 \u06A9\u06CC${issue2.keys.length > 1 ? "\u0632" : ""}: ${joinValues(issue2.keys, "\u060C ")}`;
      case "invalid_key":
        return `${issue2.origin} \u0645\u06CC\u06BA \u063A\u0644\u0637 \u06A9\u06CC`;
      case "invalid_union":
        return "\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679";
      case "invalid_element":
        return `${issue2.origin} \u0645\u06CC\u06BA \u063A\u0644\u0637 \u0648\u06CC\u0644\u06CC\u0648`;
      default:
        return `\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679`;
    }
  };
};
function ur_default() {
  return {
    localeError: error36()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/vi.js
var error37 = () => {
  const Sizable = {
    string: { unit: "k\xFD t\u1EF1", verb: "c\xF3" },
    file: { unit: "byte", verb: "c\xF3" },
    array: { unit: "ph\u1EA7n t\u1EED", verb: "c\xF3" },
    set: { unit: "ph\u1EA7n t\u1EED", verb: "c\xF3" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "s\u1ED1";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "m\u1EA3ng";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "\u0111\u1EA7u v\xE0o",
    email: "\u0111\u1ECBa ch\u1EC9 email",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ng\xE0y gi\u1EDD ISO",
    date: "ng\xE0y ISO",
    time: "gi\u1EDD ISO",
    duration: "kho\u1EA3ng th\u1EDDi gian ISO",
    ipv4: "\u0111\u1ECBa ch\u1EC9 IPv4",
    ipv6: "\u0111\u1ECBa ch\u1EC9 IPv6",
    cidrv4: "d\u1EA3i IPv4",
    cidrv6: "d\u1EA3i IPv6",
    base64: "chu\u1ED7i m\xE3 h\xF3a base64",
    base64url: "chu\u1ED7i m\xE3 h\xF3a base64url",
    json_string: "chu\u1ED7i JSON",
    e164: "s\u1ED1 E.164",
    jwt: "JWT",
    template_literal: "\u0111\u1EA7u v\xE0o"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i ${issue2.expected}, nh\u1EADn \u0111\u01B0\u1EE3c ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i ${stringifyPrimitive(issue2.values[0])}`;
        return `T\xF9y ch\u1ECDn kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i m\u1ED9t trong c\xE1c gi\xE1 tr\u1ECB ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Qu\xE1 l\u1EDBn: mong \u0111\u1EE3i ${issue2.origin ?? "gi\xE1 tr\u1ECB"} ${sizing.verb} ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "ph\u1EA7n t\u1EED"}`;
        return `Qu\xE1 l\u1EDBn: mong \u0111\u1EE3i ${issue2.origin ?? "gi\xE1 tr\u1ECB"} ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Qu\xE1 nh\u1ECF: mong \u0111\u1EE3i ${issue2.origin} ${sizing.verb} ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `Qu\xE1 nh\u1ECF: mong \u0111\u1EE3i ${issue2.origin} ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i b\u1EAFt \u0111\u1EA7u b\u1EB1ng "${_issue.prefix}"`;
        if (_issue.format === "ends_with")
          return `Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i k\u1EBFt th\xFAc b\u1EB1ng "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i bao g\u1ED3m "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i kh\u1EDBp v\u1EDBi m\u1EABu ${_issue.pattern}`;
        return `${Nouns[_issue.format] ?? issue2.format} kh\xF4ng h\u1EE3p l\u1EC7`;
      }
      case "not_multiple_of":
        return `S\u1ED1 kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i l\xE0 b\u1ED9i s\u1ED1 c\u1EE7a ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Kh\xF3a kh\xF4ng \u0111\u01B0\u1EE3c nh\u1EADn d\u1EA1ng: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Kh\xF3a kh\xF4ng h\u1EE3p l\u1EC7 trong ${issue2.origin}`;
      case "invalid_union":
        return "\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7";
      case "invalid_element":
        return `Gi\xE1 tr\u1ECB kh\xF4ng h\u1EE3p l\u1EC7 trong ${issue2.origin}`;
      default:
        return `\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7`;
    }
  };
};
function vi_default() {
  return {
    localeError: error37()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/zh-CN.js
var error38 = () => {
  const Sizable = {
    string: { unit: "\u5B57\u7B26", verb: "\u5305\u542B" },
    file: { unit: "\u5B57\u8282", verb: "\u5305\u542B" },
    array: { unit: "\u9879", verb: "\u5305\u542B" },
    set: { unit: "\u9879", verb: "\u5305\u542B" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "\u975E\u6570\u5B57(NaN)" : "\u6570\u5B57";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "\u6570\u7EC4";
        }
        if (data === null) {
          return "\u7A7A\u503C(null)";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "\u8F93\u5165",
    email: "\u7535\u5B50\u90AE\u4EF6",
    url: "URL",
    emoji: "\u8868\u60C5\u7B26\u53F7",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO\u65E5\u671F\u65F6\u95F4",
    date: "ISO\u65E5\u671F",
    time: "ISO\u65F6\u95F4",
    duration: "ISO\u65F6\u957F",
    ipv4: "IPv4\u5730\u5740",
    ipv6: "IPv6\u5730\u5740",
    cidrv4: "IPv4\u7F51\u6BB5",
    cidrv6: "IPv6\u7F51\u6BB5",
    base64: "base64\u7F16\u7801\u5B57\u7B26\u4E32",
    base64url: "base64url\u7F16\u7801\u5B57\u7B26\u4E32",
    json_string: "JSON\u5B57\u7B26\u4E32",
    e164: "E.164\u53F7\u7801",
    jwt: "JWT",
    template_literal: "\u8F93\u5165"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `\u65E0\u6548\u8F93\u5165\uFF1A\u671F\u671B ${issue2.expected}\uFF0C\u5B9E\u9645\u63A5\u6536 ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `\u65E0\u6548\u8F93\u5165\uFF1A\u671F\u671B ${stringifyPrimitive(issue2.values[0])}`;
        return `\u65E0\u6548\u9009\u9879\uFF1A\u671F\u671B\u4EE5\u4E0B\u4E4B\u4E00 ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `\u6570\u503C\u8FC7\u5927\uFF1A\u671F\u671B ${issue2.origin ?? "\u503C"} ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "\u4E2A\u5143\u7D20"}`;
        return `\u6570\u503C\u8FC7\u5927\uFF1A\u671F\u671B ${issue2.origin ?? "\u503C"} ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `\u6570\u503C\u8FC7\u5C0F\uFF1A\u671F\u671B ${issue2.origin} ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `\u6570\u503C\u8FC7\u5C0F\uFF1A\u671F\u671B ${issue2.origin} ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with")
          return `\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u4EE5 "${_issue.prefix}" \u5F00\u5934`;
        if (_issue.format === "ends_with")
          return `\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u4EE5 "${_issue.suffix}" \u7ED3\u5C3E`;
        if (_issue.format === "includes")
          return `\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u5305\u542B "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u6EE1\u8DB3\u6B63\u5219\u8868\u8FBE\u5F0F ${_issue.pattern}`;
        return `\u65E0\u6548${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `\u65E0\u6548\u6570\u5B57\uFF1A\u5FC5\u987B\u662F ${issue2.divisor} \u7684\u500D\u6570`;
      case "unrecognized_keys":
        return `\u51FA\u73B0\u672A\u77E5\u7684\u952E(key): ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `${issue2.origin} \u4E2D\u7684\u952E(key)\u65E0\u6548`;
      case "invalid_union":
        return "\u65E0\u6548\u8F93\u5165";
      case "invalid_element":
        return `${issue2.origin} \u4E2D\u5305\u542B\u65E0\u6548\u503C(value)`;
      default:
        return `\u65E0\u6548\u8F93\u5165`;
    }
  };
};
function zh_CN_default() {
  return {
    localeError: error38()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/locales/zh-TW.js
var error39 = () => {
  const Sizable = {
    string: { unit: "\u5B57\u5143", verb: "\u64C1\u6709" },
    file: { unit: "\u4F4D\u5143\u7D44", verb: "\u64C1\u6709" },
    array: { unit: "\u9805\u76EE", verb: "\u64C1\u6709" },
    set: { unit: "\u9805\u76EE", verb: "\u64C1\u6709" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const parsedType4 = (data) => {
    const t = typeof data;
    switch (t) {
      case "number": {
        return Number.isNaN(data) ? "NaN" : "number";
      }
      case "object": {
        if (Array.isArray(data)) {
          return "array";
        }
        if (data === null) {
          return "null";
        }
        if (Object.getPrototypeOf(data) !== Object.prototype && data.constructor) {
          return data.constructor.name;
        }
      }
    }
    return t;
  };
  const Nouns = {
    regex: "\u8F38\u5165",
    email: "\u90F5\u4EF6\u5730\u5740",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO \u65E5\u671F\u6642\u9593",
    date: "ISO \u65E5\u671F",
    time: "ISO \u6642\u9593",
    duration: "ISO \u671F\u9593",
    ipv4: "IPv4 \u4F4D\u5740",
    ipv6: "IPv6 \u4F4D\u5740",
    cidrv4: "IPv4 \u7BC4\u570D",
    cidrv6: "IPv6 \u7BC4\u570D",
    base64: "base64 \u7DE8\u78BC\u5B57\u4E32",
    base64url: "base64url \u7DE8\u78BC\u5B57\u4E32",
    json_string: "JSON \u5B57\u4E32",
    e164: "E.164 \u6578\u503C",
    jwt: "JWT",
    template_literal: "\u8F38\u5165"
  };
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type":
        return `\u7121\u6548\u7684\u8F38\u5165\u503C\uFF1A\u9810\u671F\u70BA ${issue2.expected}\uFF0C\u4F46\u6536\u5230 ${parsedType4(issue2.input)}`;
      case "invalid_value":
        if (issue2.values.length === 1)
          return `\u7121\u6548\u7684\u8F38\u5165\u503C\uFF1A\u9810\u671F\u70BA ${stringifyPrimitive(issue2.values[0])}`;
        return `\u7121\u6548\u7684\u9078\u9805\uFF1A\u9810\u671F\u70BA\u4EE5\u4E0B\u5176\u4E2D\u4E4B\u4E00 ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `\u6578\u503C\u904E\u5927\uFF1A\u9810\u671F ${issue2.origin ?? "\u503C"} \u61C9\u70BA ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "\u500B\u5143\u7D20"}`;
        return `\u6578\u503C\u904E\u5927\uFF1A\u9810\u671F ${issue2.origin ?? "\u503C"} \u61C9\u70BA ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `\u6578\u503C\u904E\u5C0F\uFF1A\u9810\u671F ${issue2.origin} \u61C9\u70BA ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `\u6578\u503C\u904E\u5C0F\uFF1A\u9810\u671F ${issue2.origin} \u61C9\u70BA ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u4EE5 "${_issue.prefix}" \u958B\u982D`;
        }
        if (_issue.format === "ends_with")
          return `\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u4EE5 "${_issue.suffix}" \u7D50\u5C3E`;
        if (_issue.format === "includes")
          return `\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u5305\u542B "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u7B26\u5408\u683C\u5F0F ${_issue.pattern}`;
        return `\u7121\u6548\u7684 ${Nouns[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `\u7121\u6548\u7684\u6578\u5B57\uFF1A\u5FC5\u9808\u70BA ${issue2.divisor} \u7684\u500D\u6578`;
      case "unrecognized_keys":
        return `\u7121\u6CD5\u8B58\u5225\u7684\u9375\u503C${issue2.keys.length > 1 ? "\u5011" : ""}\uFF1A${joinValues(issue2.keys, "\u3001")}`;
      case "invalid_key":
        return `${issue2.origin} \u4E2D\u6709\u7121\u6548\u7684\u9375\u503C`;
      case "invalid_union":
        return "\u7121\u6548\u7684\u8F38\u5165\u503C";
      case "invalid_element":
        return `${issue2.origin} \u4E2D\u6709\u7121\u6548\u7684\u503C`;
      default:
        return `\u7121\u6548\u7684\u8F38\u5165\u503C`;
    }
  };
};
function zh_TW_default() {
  return {
    localeError: error39()
  };
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/core/registries.js
var $output = /* @__PURE__ */ Symbol("ZodOutput");
var $input = /* @__PURE__ */ Symbol("ZodInput");
var $ZodRegistry = class {
  constructor() {
    this._map = /* @__PURE__ */ new Map();
    this._idmap = /* @__PURE__ */ new Map();
  }
  add(schema, ..._meta) {
    const meta = _meta[0];
    this._map.set(schema, meta);
    if (meta && typeof meta === "object" && "id" in meta) {
      if (this._idmap.has(meta.id)) {
        throw new Error(`ID ${meta.id} already exists in the registry`);
      }
      this._idmap.set(meta.id, schema);
    }
    return this;
  }
  clear() {
    this._map = /* @__PURE__ */ new Map();
    this._idmap = /* @__PURE__ */ new Map();
    return this;
  }
  remove(schema) {
    const meta = this._map.get(schema);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.delete(meta.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      return { ...pm, ...this._map.get(schema) };
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
};
function registry() {
  return new $ZodRegistry();
}
var globalRegistry = /* @__PURE__ */ registry();

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/core/api.js
function _string(Class2, params) {
  return new Class2({
    type: "string",
    ...normalizeParams(params)
  });
}
function _coercedString(Class2, params) {
  return new Class2({
    type: "string",
    coerce: true,
    ...normalizeParams(params)
  });
}
function _email(Class2, params) {
  return new Class2({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _guid(Class2, params) {
  return new Class2({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuidv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
function _uuidv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
function _uuidv7(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
function _url(Class2, params) {
  return new Class2({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _emoji2(Class2, params) {
  return new Class2({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _nanoid(Class2, params) {
  return new Class2({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid2(Class2, params) {
  return new Class2({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ulid(Class2, params) {
  return new Class2({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _xid(Class2, params) {
  return new Class2({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ksuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64(Class2, params) {
  return new Class2({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64url(Class2, params) {
  return new Class2({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _e164(Class2, params) {
  return new Class2({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _jwt(Class2, params) {
  return new Class2({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
var TimePrecision = {
  Any: null,
  Minute: -1,
  Second: 0,
  Millisecond: 3,
  Microsecond: 6
};
function _isoDateTime(Class2, params) {
  return new Class2({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDate(Class2, params) {
  return new Class2({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _isoTime(Class2, params) {
  return new Class2({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDuration(Class2, params) {
  return new Class2({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _number(Class2, params) {
  return new Class2({
    type: "number",
    checks: [],
    ...normalizeParams(params)
  });
}
function _coercedNumber(Class2, params) {
  return new Class2({
    type: "number",
    coerce: true,
    checks: [],
    ...normalizeParams(params)
  });
}
function _int(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
function _float32(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: false,
    format: "float32",
    ...normalizeParams(params)
  });
}
function _float64(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: false,
    format: "float64",
    ...normalizeParams(params)
  });
}
function _int32(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: false,
    format: "int32",
    ...normalizeParams(params)
  });
}
function _uint32(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: false,
    format: "uint32",
    ...normalizeParams(params)
  });
}
function _boolean(Class2, params) {
  return new Class2({
    type: "boolean",
    ...normalizeParams(params)
  });
}
function _coercedBoolean(Class2, params) {
  return new Class2({
    type: "boolean",
    coerce: true,
    ...normalizeParams(params)
  });
}
function _bigint(Class2, params) {
  return new Class2({
    type: "bigint",
    ...normalizeParams(params)
  });
}
function _coercedBigint(Class2, params) {
  return new Class2({
    type: "bigint",
    coerce: true,
    ...normalizeParams(params)
  });
}
function _int64(Class2, params) {
  return new Class2({
    type: "bigint",
    check: "bigint_format",
    abort: false,
    format: "int64",
    ...normalizeParams(params)
  });
}
function _uint64(Class2, params) {
  return new Class2({
    type: "bigint",
    check: "bigint_format",
    abort: false,
    format: "uint64",
    ...normalizeParams(params)
  });
}
function _symbol(Class2, params) {
  return new Class2({
    type: "symbol",
    ...normalizeParams(params)
  });
}
function _undefined2(Class2, params) {
  return new Class2({
    type: "undefined",
    ...normalizeParams(params)
  });
}
function _null2(Class2, params) {
  return new Class2({
    type: "null",
    ...normalizeParams(params)
  });
}
function _any(Class2) {
  return new Class2({
    type: "any"
  });
}
function _unknown(Class2) {
  return new Class2({
    type: "unknown"
  });
}
function _never(Class2, params) {
  return new Class2({
    type: "never",
    ...normalizeParams(params)
  });
}
function _void(Class2, params) {
  return new Class2({
    type: "void",
    ...normalizeParams(params)
  });
}
function _date(Class2, params) {
  return new Class2({
    type: "date",
    ...normalizeParams(params)
  });
}
function _coercedDate(Class2, params) {
  return new Class2({
    type: "date",
    coerce: true,
    ...normalizeParams(params)
  });
}
function _nan(Class2, params) {
  return new Class2({
    type: "nan",
    ...normalizeParams(params)
  });
}
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _positive(params) {
  return _gt(0, params);
}
function _negative(params) {
  return _lt(0, params);
}
function _nonpositive(params) {
  return _lte(0, params);
}
function _nonnegative(params) {
  return _gte(0, params);
}
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
function _maxSize(maximum, params) {
  return new $ZodCheckMaxSize({
    check: "max_size",
    ...normalizeParams(params),
    maximum
  });
}
function _minSize(minimum, params) {
  return new $ZodCheckMinSize({
    check: "min_size",
    ...normalizeParams(params),
    minimum
  });
}
function _size(size, params) {
  return new $ZodCheckSizeEquals({
    check: "size_equals",
    ...normalizeParams(params),
    size
  });
}
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
function _property(property, schema, params) {
  return new $ZodCheckProperty({
    check: "property",
    property,
    schema,
    ...normalizeParams(params)
  });
}
function _mime(types, params) {
  return new $ZodCheckMimeType({
    check: "mime_type",
    mime: types,
    ...normalizeParams(params)
  });
}
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
function _normalize(form) {
  return _overwrite((input) => input.normalize(form));
}
function _trim() {
  return _overwrite((input) => input.trim());
}
function _toLowerCase() {
  return _overwrite((input) => input.toLowerCase());
}
function _toUpperCase() {
  return _overwrite((input) => input.toUpperCase());
}
function _array(Class2, element, params) {
  return new Class2({
    type: "array",
    element,
    // get element() {
    //   return element;
    // },
    ...normalizeParams(params)
  });
}
function _union(Class2, options, params) {
  return new Class2({
    type: "union",
    options,
    ...normalizeParams(params)
  });
}
function _discriminatedUnion(Class2, discriminator, options, params) {
  return new Class2({
    type: "union",
    options,
    discriminator,
    ...normalizeParams(params)
  });
}
function _intersection(Class2, left, right) {
  return new Class2({
    type: "intersection",
    left,
    right
  });
}
function _tuple(Class2, items, _paramsOrRest, _params) {
  const hasRest = _paramsOrRest instanceof $ZodType;
  const params = hasRest ? _params : _paramsOrRest;
  const rest = hasRest ? _paramsOrRest : null;
  return new Class2({
    type: "tuple",
    items,
    rest,
    ...normalizeParams(params)
  });
}
function _record(Class2, keyType, valueType, params) {
  return new Class2({
    type: "record",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
function _map(Class2, keyType, valueType, params) {
  return new Class2({
    type: "map",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
function _set(Class2, valueType, params) {
  return new Class2({
    type: "set",
    valueType,
    ...normalizeParams(params)
  });
}
function _enum(Class2, values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new Class2({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
function _nativeEnum(Class2, entries, params) {
  return new Class2({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
function _literal(Class2, value, params) {
  return new Class2({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...normalizeParams(params)
  });
}
function _file(Class2, params) {
  return new Class2({
    type: "file",
    ...normalizeParams(params)
  });
}
function _transform(Class2, fn) {
  return new Class2({
    type: "transform",
    transform: fn
  });
}
function _optional(Class2, innerType) {
  return new Class2({
    type: "optional",
    innerType
  });
}
function _nullable(Class2, innerType) {
  return new Class2({
    type: "nullable",
    innerType
  });
}
function _default(Class2, innerType, defaultValue) {
  return new Class2({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : defaultValue;
    }
  });
}
function _nonoptional(Class2, innerType, params) {
  return new Class2({
    type: "nonoptional",
    innerType,
    ...normalizeParams(params)
  });
}
function _success(Class2, innerType) {
  return new Class2({
    type: "success",
    innerType
  });
}
function _catch(Class2, innerType, catchValue) {
  return new Class2({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : () => catchValue
  });
}
function _pipe(Class2, in_, out) {
  return new Class2({
    type: "pipe",
    in: in_,
    out
  });
}
function _readonly(Class2, innerType) {
  return new Class2({
    type: "readonly",
    innerType
  });
}
function _templateLiteral(Class2, parts, params) {
  return new Class2({
    type: "template_literal",
    parts,
    ...normalizeParams(params)
  });
}
function _lazy(Class2, getter) {
  return new Class2({
    type: "lazy",
    getter
  });
}
function _promise(Class2, innerType) {
  return new Class2({
    type: "promise",
    innerType
  });
}
function _custom(Class2, fn, _params) {
  const norm = normalizeParams(_params);
  norm.abort ?? (norm.abort = true);
  const schema = new Class2({
    type: "custom",
    check: "custom",
    fn,
    ...norm
  });
  return schema;
}
function _refine(Class2, fn, _params) {
  const schema = new Class2({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
function _stringbool(Classes, _params) {
  const params = normalizeParams(_params);
  let truthyArray = params.truthy ?? ["true", "1", "yes", "on", "y", "enabled"];
  let falsyArray = params.falsy ?? ["false", "0", "no", "off", "n", "disabled"];
  if (params.case !== "sensitive") {
    truthyArray = truthyArray.map((v) => typeof v === "string" ? v.toLowerCase() : v);
    falsyArray = falsyArray.map((v) => typeof v === "string" ? v.toLowerCase() : v);
  }
  const truthySet = new Set(truthyArray);
  const falsySet = new Set(falsyArray);
  const _Pipe = Classes.Pipe ?? $ZodPipe;
  const _Boolean = Classes.Boolean ?? $ZodBoolean;
  const _String = Classes.String ?? $ZodString;
  const _Transform = Classes.Transform ?? $ZodTransform;
  const tx = new _Transform({
    type: "transform",
    transform: (input, payload) => {
      let data = input;
      if (params.case !== "sensitive")
        data = data.toLowerCase();
      if (truthySet.has(data)) {
        return true;
      } else if (falsySet.has(data)) {
        return false;
      } else {
        payload.issues.push({
          code: "invalid_value",
          expected: "stringbool",
          values: [...truthySet, ...falsySet],
          input: payload.value,
          inst: tx
        });
        return {};
      }
    },
    error: params.error
  });
  const innerPipe = new _Pipe({
    type: "pipe",
    in: new _String({ type: "string", error: params.error }),
    out: tx,
    error: params.error
  });
  const outerPipe = new _Pipe({
    type: "pipe",
    in: innerPipe,
    out: new _Boolean({
      type: "boolean",
      error: params.error
    }),
    error: params.error
  });
  return outerPipe;
}
function _stringFormat(Class2, format, fnOrRegex, _params = {}) {
  const params = normalizeParams(_params);
  const def = {
    ...normalizeParams(_params),
    check: "string_format",
    type: "string",
    format,
    fn: typeof fnOrRegex === "function" ? fnOrRegex : (val) => fnOrRegex.test(val),
    ...params
  };
  if (fnOrRegex instanceof RegExp) {
    def.pattern = fnOrRegex;
  }
  const inst = new Class2(def);
  return inst;
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/core/function.js
var $ZodFunction = class {
  constructor(def) {
    this._def = def;
    this.def = def;
  }
  implement(func) {
    if (typeof func !== "function") {
      throw new Error("implement() must be called with a function");
    }
    const impl = ((...args) => {
      const parsedArgs = this._def.input ? parse(this._def.input, args, void 0, { callee: impl }) : args;
      if (!Array.isArray(parsedArgs)) {
        throw new Error("Invalid arguments schema: not an array or tuple schema.");
      }
      const output = func(...parsedArgs);
      return this._def.output ? parse(this._def.output, output, void 0, { callee: impl }) : output;
    });
    return impl;
  }
  implementAsync(func) {
    if (typeof func !== "function") {
      throw new Error("implement() must be called with a function");
    }
    const impl = (async (...args) => {
      const parsedArgs = this._def.input ? await parseAsync(this._def.input, args, void 0, { callee: impl }) : args;
      if (!Array.isArray(parsedArgs)) {
        throw new Error("Invalid arguments schema: not an array or tuple schema.");
      }
      const output = await func(...parsedArgs);
      return this._def.output ? parseAsync(this._def.output, output, void 0, { callee: impl }) : output;
    });
    return impl;
  }
  input(...args) {
    const F = this.constructor;
    if (Array.isArray(args[0])) {
      return new F({
        type: "function",
        input: new $ZodTuple({
          type: "tuple",
          items: args[0],
          rest: args[1]
        }),
        output: this._def.output
      });
    }
    return new F({
      type: "function",
      input: args[0],
      output: this._def.output
    });
  }
  output(output) {
    const F = this.constructor;
    return new F({
      type: "function",
      input: this._def.input,
      output
    });
  }
};
function _function(params) {
  return new $ZodFunction({
    type: "function",
    input: Array.isArray(params?.input) ? _tuple($ZodTuple, params?.input) : params?.input ?? _array($ZodArray, _unknown($ZodUnknown)),
    output: params?.output ?? _unknown($ZodUnknown)
  });
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/core/to-json-schema.js
var JSONSchemaGenerator = class {
  constructor(params) {
    this.counter = 0;
    this.metadataRegistry = params?.metadata ?? globalRegistry;
    this.target = params?.target ?? "draft-2020-12";
    this.unrepresentable = params?.unrepresentable ?? "throw";
    this.override = params?.override ?? (() => {
    });
    this.io = params?.io ?? "output";
    this.seen = /* @__PURE__ */ new Map();
  }
  process(schema, _params = { path: [], schemaPath: [] }) {
    var _a7;
    const def = schema._zod.def;
    const formatMap = {
      guid: "uuid",
      url: "uri",
      datetime: "date-time",
      json_string: "json-string",
      regex: ""
      // do not set
    };
    const seen = this.seen.get(schema);
    if (seen) {
      seen.count++;
      const isCycle = _params.schemaPath.includes(schema);
      if (isCycle) {
        seen.cycle = _params.path;
      }
      return seen.schema;
    }
    const result = { schema: {}, count: 1, cycle: void 0, path: _params.path };
    this.seen.set(schema, result);
    const overrideSchema = schema._zod.toJSONSchema?.();
    if (overrideSchema) {
      result.schema = overrideSchema;
    } else {
      const params = {
        ..._params,
        schemaPath: [..._params.schemaPath, schema],
        path: _params.path
      };
      const parent = schema._zod.parent;
      if (parent) {
        result.ref = parent;
        this.process(parent, params);
        this.seen.get(parent).isParent = true;
      } else {
        const _json = result.schema;
        switch (def.type) {
          case "string": {
            const json2 = _json;
            json2.type = "string";
            const { minimum, maximum, format, patterns, contentEncoding } = schema._zod.bag;
            if (typeof minimum === "number")
              json2.minLength = minimum;
            if (typeof maximum === "number")
              json2.maxLength = maximum;
            if (format) {
              json2.format = formatMap[format] ?? format;
              if (json2.format === "")
                delete json2.format;
            }
            if (contentEncoding)
              json2.contentEncoding = contentEncoding;
            if (patterns && patterns.size > 0) {
              const regexes = [...patterns];
              if (regexes.length === 1)
                json2.pattern = regexes[0].source;
              else if (regexes.length > 1) {
                result.schema.allOf = [
                  ...regexes.map((regex) => ({
                    ...this.target === "draft-7" ? { type: "string" } : {},
                    pattern: regex.source
                  }))
                ];
              }
            }
            break;
          }
          case "number": {
            const json2 = _json;
            const { minimum, maximum, format, multipleOf, exclusiveMaximum, exclusiveMinimum } = schema._zod.bag;
            if (typeof format === "string" && format.includes("int"))
              json2.type = "integer";
            else
              json2.type = "number";
            if (typeof exclusiveMinimum === "number")
              json2.exclusiveMinimum = exclusiveMinimum;
            if (typeof minimum === "number") {
              json2.minimum = minimum;
              if (typeof exclusiveMinimum === "number") {
                if (exclusiveMinimum >= minimum)
                  delete json2.minimum;
                else
                  delete json2.exclusiveMinimum;
              }
            }
            if (typeof exclusiveMaximum === "number")
              json2.exclusiveMaximum = exclusiveMaximum;
            if (typeof maximum === "number") {
              json2.maximum = maximum;
              if (typeof exclusiveMaximum === "number") {
                if (exclusiveMaximum <= maximum)
                  delete json2.maximum;
                else
                  delete json2.exclusiveMaximum;
              }
            }
            if (typeof multipleOf === "number")
              json2.multipleOf = multipleOf;
            break;
          }
          case "boolean": {
            const json2 = _json;
            json2.type = "boolean";
            break;
          }
          case "bigint": {
            if (this.unrepresentable === "throw") {
              throw new Error("BigInt cannot be represented in JSON Schema");
            }
            break;
          }
          case "symbol": {
            if (this.unrepresentable === "throw") {
              throw new Error("Symbols cannot be represented in JSON Schema");
            }
            break;
          }
          case "null": {
            _json.type = "null";
            break;
          }
          case "any": {
            break;
          }
          case "unknown": {
            break;
          }
          case "undefined": {
            if (this.unrepresentable === "throw") {
              throw new Error("Undefined cannot be represented in JSON Schema");
            }
            break;
          }
          case "void": {
            if (this.unrepresentable === "throw") {
              throw new Error("Void cannot be represented in JSON Schema");
            }
            break;
          }
          case "never": {
            _json.not = {};
            break;
          }
          case "date": {
            if (this.unrepresentable === "throw") {
              throw new Error("Date cannot be represented in JSON Schema");
            }
            break;
          }
          case "array": {
            const json2 = _json;
            const { minimum, maximum } = schema._zod.bag;
            if (typeof minimum === "number")
              json2.minItems = minimum;
            if (typeof maximum === "number")
              json2.maxItems = maximum;
            json2.type = "array";
            json2.items = this.process(def.element, { ...params, path: [...params.path, "items"] });
            break;
          }
          case "object": {
            const json2 = _json;
            json2.type = "object";
            json2.properties = {};
            const shape = def.shape;
            for (const key in shape) {
              json2.properties[key] = this.process(shape[key], {
                ...params,
                path: [...params.path, "properties", key]
              });
            }
            const allKeys = new Set(Object.keys(shape));
            const requiredKeys = new Set([...allKeys].filter((key) => {
              const v = def.shape[key]._zod;
              if (this.io === "input") {
                return v.optin === void 0;
              } else {
                return v.optout === void 0;
              }
            }));
            if (requiredKeys.size > 0) {
              json2.required = Array.from(requiredKeys);
            }
            if (def.catchall?._zod.def.type === "never") {
              json2.additionalProperties = false;
            } else if (!def.catchall) {
              if (this.io === "output")
                json2.additionalProperties = false;
            } else if (def.catchall) {
              json2.additionalProperties = this.process(def.catchall, {
                ...params,
                path: [...params.path, "additionalProperties"]
              });
            }
            break;
          }
          case "union": {
            const json2 = _json;
            json2.anyOf = def.options.map((x, i) => this.process(x, {
              ...params,
              path: [...params.path, "anyOf", i]
            }));
            break;
          }
          case "intersection": {
            const json2 = _json;
            const a = this.process(def.left, {
              ...params,
              path: [...params.path, "allOf", 0]
            });
            const b = this.process(def.right, {
              ...params,
              path: [...params.path, "allOf", 1]
            });
            const isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1;
            const allOf = [
              ...isSimpleIntersection(a) ? a.allOf : [a],
              ...isSimpleIntersection(b) ? b.allOf : [b]
            ];
            json2.allOf = allOf;
            break;
          }
          case "tuple": {
            const json2 = _json;
            json2.type = "array";
            const prefixItems = def.items.map((x, i) => this.process(x, { ...params, path: [...params.path, "prefixItems", i] }));
            if (this.target === "draft-2020-12") {
              json2.prefixItems = prefixItems;
            } else {
              json2.items = prefixItems;
            }
            if (def.rest) {
              const rest = this.process(def.rest, {
                ...params,
                path: [...params.path, "items"]
              });
              if (this.target === "draft-2020-12") {
                json2.items = rest;
              } else {
                json2.additionalItems = rest;
              }
            }
            if (def.rest) {
              json2.items = this.process(def.rest, {
                ...params,
                path: [...params.path, "items"]
              });
            }
            const { minimum, maximum } = schema._zod.bag;
            if (typeof minimum === "number")
              json2.minItems = minimum;
            if (typeof maximum === "number")
              json2.maxItems = maximum;
            break;
          }
          case "record": {
            const json2 = _json;
            json2.type = "object";
            json2.propertyNames = this.process(def.keyType, { ...params, path: [...params.path, "propertyNames"] });
            json2.additionalProperties = this.process(def.valueType, {
              ...params,
              path: [...params.path, "additionalProperties"]
            });
            break;
          }
          case "map": {
            if (this.unrepresentable === "throw") {
              throw new Error("Map cannot be represented in JSON Schema");
            }
            break;
          }
          case "set": {
            if (this.unrepresentable === "throw") {
              throw new Error("Set cannot be represented in JSON Schema");
            }
            break;
          }
          case "enum": {
            const json2 = _json;
            const values = getEnumValues(def.entries);
            if (values.every((v) => typeof v === "number"))
              json2.type = "number";
            if (values.every((v) => typeof v === "string"))
              json2.type = "string";
            json2.enum = values;
            break;
          }
          case "literal": {
            const json2 = _json;
            const vals = [];
            for (const val of def.values) {
              if (val === void 0) {
                if (this.unrepresentable === "throw") {
                  throw new Error("Literal `undefined` cannot be represented in JSON Schema");
                } else {
                }
              } else if (typeof val === "bigint") {
                if (this.unrepresentable === "throw") {
                  throw new Error("BigInt literals cannot be represented in JSON Schema");
                } else {
                  vals.push(Number(val));
                }
              } else {
                vals.push(val);
              }
            }
            if (vals.length === 0) {
            } else if (vals.length === 1) {
              const val = vals[0];
              json2.type = val === null ? "null" : typeof val;
              json2.const = val;
            } else {
              if (vals.every((v) => typeof v === "number"))
                json2.type = "number";
              if (vals.every((v) => typeof v === "string"))
                json2.type = "string";
              if (vals.every((v) => typeof v === "boolean"))
                json2.type = "string";
              if (vals.every((v) => v === null))
                json2.type = "null";
              json2.enum = vals;
            }
            break;
          }
          case "file": {
            const json2 = _json;
            const file2 = {
              type: "string",
              format: "binary",
              contentEncoding: "binary"
            };
            const { minimum, maximum, mime } = schema._zod.bag;
            if (minimum !== void 0)
              file2.minLength = minimum;
            if (maximum !== void 0)
              file2.maxLength = maximum;
            if (mime) {
              if (mime.length === 1) {
                file2.contentMediaType = mime[0];
                Object.assign(json2, file2);
              } else {
                json2.anyOf = mime.map((m) => {
                  const mFile = { ...file2, contentMediaType: m };
                  return mFile;
                });
              }
            } else {
              Object.assign(json2, file2);
            }
            break;
          }
          case "transform": {
            if (this.unrepresentable === "throw") {
              throw new Error("Transforms cannot be represented in JSON Schema");
            }
            break;
          }
          case "nullable": {
            const inner = this.process(def.innerType, params);
            _json.anyOf = [inner, { type: "null" }];
            break;
          }
          case "nonoptional": {
            this.process(def.innerType, params);
            result.ref = def.innerType;
            break;
          }
          case "success": {
            const json2 = _json;
            json2.type = "boolean";
            break;
          }
          case "default": {
            this.process(def.innerType, params);
            result.ref = def.innerType;
            _json.default = JSON.parse(JSON.stringify(def.defaultValue));
            break;
          }
          case "prefault": {
            this.process(def.innerType, params);
            result.ref = def.innerType;
            if (this.io === "input")
              _json._prefault = JSON.parse(JSON.stringify(def.defaultValue));
            break;
          }
          case "catch": {
            this.process(def.innerType, params);
            result.ref = def.innerType;
            let catchValue;
            try {
              catchValue = def.catchValue(void 0);
            } catch {
              throw new Error("Dynamic catch values are not supported in JSON Schema");
            }
            _json.default = catchValue;
            break;
          }
          case "nan": {
            if (this.unrepresentable === "throw") {
              throw new Error("NaN cannot be represented in JSON Schema");
            }
            break;
          }
          case "template_literal": {
            const json2 = _json;
            const pattern = schema._zod.pattern;
            if (!pattern)
              throw new Error("Pattern not found in template literal");
            json2.type = "string";
            json2.pattern = pattern.source;
            break;
          }
          case "pipe": {
            const innerType = this.io === "input" ? def.in._zod.def.type === "transform" ? def.out : def.in : def.out;
            this.process(innerType, params);
            result.ref = innerType;
            break;
          }
          case "readonly": {
            this.process(def.innerType, params);
            result.ref = def.innerType;
            _json.readOnly = true;
            break;
          }
          // passthrough types
          case "promise": {
            this.process(def.innerType, params);
            result.ref = def.innerType;
            break;
          }
          case "optional": {
            this.process(def.innerType, params);
            result.ref = def.innerType;
            break;
          }
          case "lazy": {
            const innerType = schema._zod.innerType;
            this.process(innerType, params);
            result.ref = innerType;
            break;
          }
          case "custom": {
            if (this.unrepresentable === "throw") {
              throw new Error("Custom types cannot be represented in JSON Schema");
            }
            break;
          }
          default: {
            def;
          }
        }
      }
    }
    const meta = this.metadataRegistry.get(schema);
    if (meta)
      Object.assign(result.schema, meta);
    if (this.io === "input" && isTransforming(schema)) {
      delete result.schema.examples;
      delete result.schema.default;
    }
    if (this.io === "input" && result.schema._prefault)
      (_a7 = result.schema).default ?? (_a7.default = result.schema._prefault);
    delete result.schema._prefault;
    const _result = this.seen.get(schema);
    return _result.schema;
  }
  emit(schema, _params) {
    const params = {
      cycles: _params?.cycles ?? "ref",
      reused: _params?.reused ?? "inline",
      // unrepresentable: _params?.unrepresentable ?? "throw",
      // uri: _params?.uri ?? ((id) => `${id}`),
      external: _params?.external ?? void 0
    };
    const root = this.seen.get(schema);
    if (!root)
      throw new Error("Unprocessed schema. This is a bug in Zod.");
    const makeURI = (entry) => {
      const defsSegment = this.target === "draft-2020-12" ? "$defs" : "definitions";
      if (params.external) {
        const externalId = params.external.registry.get(entry[0])?.id;
        const uriGenerator = params.external.uri ?? ((id2) => id2);
        if (externalId) {
          return { ref: uriGenerator(externalId) };
        }
        const id = entry[1].defId ?? entry[1].schema.id ?? `schema${this.counter++}`;
        entry[1].defId = id;
        return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${id}` };
      }
      if (entry[1] === root) {
        return { ref: "#" };
      }
      const uriPrefix = `#`;
      const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
      const defId = entry[1].schema.id ?? `__schema${this.counter++}`;
      return { defId, ref: defUriPrefix + defId };
    };
    const extractToDef = (entry) => {
      if (entry[1].schema.$ref) {
        return;
      }
      const seen = entry[1];
      const { ref, defId } = makeURI(entry);
      seen.def = { ...seen.schema };
      if (defId)
        seen.defId = defId;
      const schema2 = seen.schema;
      for (const key in schema2) {
        delete schema2[key];
      }
      schema2.$ref = ref;
    };
    if (params.cycles === "throw") {
      for (const entry of this.seen.entries()) {
        const seen = entry[1];
        if (seen.cycle) {
          throw new Error(`Cycle detected: #/${seen.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
        }
      }
    }
    for (const entry of this.seen.entries()) {
      const seen = entry[1];
      if (schema === entry[0]) {
        extractToDef(entry);
        continue;
      }
      if (params.external) {
        const ext = params.external.registry.get(entry[0])?.id;
        if (schema !== entry[0] && ext) {
          extractToDef(entry);
          continue;
        }
      }
      const id = this.metadataRegistry.get(entry[0])?.id;
      if (id) {
        extractToDef(entry);
        continue;
      }
      if (seen.cycle) {
        extractToDef(entry);
        continue;
      }
      if (seen.count > 1) {
        if (params.reused === "ref") {
          extractToDef(entry);
          continue;
        }
      }
    }
    const flattenRef = (zodSchema, params2) => {
      const seen = this.seen.get(zodSchema);
      const schema2 = seen.def ?? seen.schema;
      const _cached = { ...schema2 };
      if (seen.ref === null) {
        return;
      }
      const ref = seen.ref;
      seen.ref = null;
      if (ref) {
        flattenRef(ref, params2);
        const refSchema = this.seen.get(ref).schema;
        if (refSchema.$ref && params2.target === "draft-7") {
          schema2.allOf = schema2.allOf ?? [];
          schema2.allOf.push(refSchema);
        } else {
          Object.assign(schema2, refSchema);
          Object.assign(schema2, _cached);
        }
      }
      if (!seen.isParent)
        this.override({
          zodSchema,
          jsonSchema: schema2,
          path: seen.path ?? []
        });
    };
    for (const entry of [...this.seen.entries()].reverse()) {
      flattenRef(entry[0], { target: this.target });
    }
    const result = {};
    if (this.target === "draft-2020-12") {
      result.$schema = "https://json-schema.org/draft/2020-12/schema";
    } else if (this.target === "draft-7") {
      result.$schema = "http://json-schema.org/draft-07/schema#";
    } else {
      console.warn(`Invalid target: ${this.target}`);
    }
    if (params.external?.uri) {
      const id = params.external.registry.get(schema)?.id;
      if (!id)
        throw new Error("Schema is missing an `id` property");
      result.$id = params.external.uri(id);
    }
    Object.assign(result, root.def);
    const defs = params.external?.defs ?? {};
    for (const entry of this.seen.entries()) {
      const seen = entry[1];
      if (seen.def && seen.defId) {
        defs[seen.defId] = seen.def;
      }
    }
    if (params.external) {
    } else {
      if (Object.keys(defs).length > 0) {
        if (this.target === "draft-2020-12") {
          result.$defs = defs;
        } else {
          result.definitions = defs;
        }
      }
    }
    try {
      return JSON.parse(JSON.stringify(result));
    } catch (_err) {
      throw new Error("Error converting schema to JSON.");
    }
  }
};
function toJSONSchema(input, _params) {
  if (input instanceof $ZodRegistry) {
    const gen2 = new JSONSchemaGenerator(_params);
    const defs = {};
    for (const entry of input._idmap.entries()) {
      const [_, schema] = entry;
      gen2.process(schema);
    }
    const schemas = {};
    const external = {
      registry: input,
      uri: _params?.uri,
      defs
    };
    for (const entry of input._idmap.entries()) {
      const [key, schema] = entry;
      schemas[key] = gen2.emit(schema, {
        ..._params,
        external
      });
    }
    if (Object.keys(defs).length > 0) {
      const defsSegment = gen2.target === "draft-2020-12" ? "$defs" : "definitions";
      schemas.__shared = {
        [defsSegment]: defs
      };
    }
    return { schemas };
  }
  const gen = new JSONSchemaGenerator(_params);
  gen.process(input);
  return gen.emit(input, _params);
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: /* @__PURE__ */ new Set() };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const schema = _schema;
  const def = schema._zod.def;
  switch (def.type) {
    case "string":
    case "number":
    case "bigint":
    case "boolean":
    case "date":
    case "symbol":
    case "undefined":
    case "null":
    case "any":
    case "unknown":
    case "never":
    case "void":
    case "literal":
    case "enum":
    case "nan":
    case "file":
    case "template_literal":
      return false;
    case "array": {
      return isTransforming(def.element, ctx);
    }
    case "object": {
      for (const key in def.shape) {
        if (isTransforming(def.shape[key], ctx))
          return true;
      }
      return false;
    }
    case "union": {
      for (const option2 of def.options) {
        if (isTransforming(option2, ctx))
          return true;
      }
      return false;
    }
    case "intersection": {
      return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
    }
    case "tuple": {
      for (const item of def.items) {
        if (isTransforming(item, ctx))
          return true;
      }
      if (def.rest && isTransforming(def.rest, ctx))
        return true;
      return false;
    }
    case "record": {
      return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
    }
    case "map": {
      return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
    }
    case "set": {
      return isTransforming(def.valueType, ctx);
    }
    // inner types
    case "promise":
    case "optional":
    case "nonoptional":
    case "nullable":
    case "readonly":
      return isTransforming(def.innerType, ctx);
    case "lazy":
      return isTransforming(def.getter(), ctx);
    case "default": {
      return isTransforming(def.innerType, ctx);
    }
    case "prefault": {
      return isTransforming(def.innerType, ctx);
    }
    case "custom": {
      return false;
    }
    case "transform": {
      return true;
    }
    case "pipe": {
      return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
    }
    case "success": {
      return false;
    }
    case "catch": {
      return false;
    }
    default:
      def;
  }
  throw new Error(`Unknown schema type: ${def.type}`);
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/core/json-schema.js
var json_schema_exports = {};

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/mini/schemas.js
var ZodMiniType = /* @__PURE__ */ $constructor("ZodMiniType", (inst, def) => {
  if (!inst._zod)
    throw new Error("Uninitialized schema in ZodMiniType.");
  $ZodType.init(inst, def);
  inst.def = def;
  inst.parse = (data, params) => parse(inst, data, params, { callee: inst.parse });
  inst.safeParse = (data, params) => safeParse(inst, data, params);
  inst.parseAsync = async (data, params) => parseAsync(inst, data, params, { callee: inst.parseAsync });
  inst.safeParseAsync = async (data, params) => safeParseAsync(inst, data, params);
  inst.check = (...checks) => {
    return inst.clone(
      {
        ...def,
        checks: [
          ...def.checks ?? [],
          ...checks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
        ]
      }
      // { parent: true }
    );
  };
  inst.clone = (_def, params) => clone(inst, _def, params);
  inst.brand = () => inst;
  inst.register = ((reg, meta) => {
    reg.add(inst, meta);
    return inst;
  });
});
var ZodMiniString = /* @__PURE__ */ $constructor("ZodMiniString", (inst, def) => {
  $ZodString.init(inst, def);
  ZodMiniType.init(inst, def);
});
function string2(params) {
  return _string(ZodMiniString, params);
}
var ZodMiniStringFormat = /* @__PURE__ */ $constructor("ZodMiniStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  ZodMiniString.init(inst, def);
});
var ZodMiniEmail = /* @__PURE__ */ $constructor("ZodMiniEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function email2(params) {
  return _email(ZodMiniEmail, params);
}
var ZodMiniGUID = /* @__PURE__ */ $constructor("ZodMiniGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function guid2(params) {
  return _guid(ZodMiniGUID, params);
}
var ZodMiniUUID = /* @__PURE__ */ $constructor("ZodMiniUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function uuid2(params) {
  return _uuid(ZodMiniUUID, params);
}
function uuidv4(params) {
  return _uuidv4(ZodMiniUUID, params);
}
function uuidv6(params) {
  return _uuidv6(ZodMiniUUID, params);
}
function uuidv7(params) {
  return _uuidv7(ZodMiniUUID, params);
}
var ZodMiniURL = /* @__PURE__ */ $constructor("ZodMiniURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function url(params) {
  return _url(ZodMiniURL, params);
}
var ZodMiniEmoji = /* @__PURE__ */ $constructor("ZodMiniEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function emoji2(params) {
  return _emoji2(ZodMiniEmoji, params);
}
var ZodMiniNanoID = /* @__PURE__ */ $constructor("ZodMiniNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function nanoid2(params) {
  return _nanoid(ZodMiniNanoID, params);
}
var ZodMiniCUID = /* @__PURE__ */ $constructor("ZodMiniCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function cuid3(params) {
  return _cuid(ZodMiniCUID, params);
}
var ZodMiniCUID2 = /* @__PURE__ */ $constructor("ZodMiniCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function cuid22(params) {
  return _cuid2(ZodMiniCUID2, params);
}
var ZodMiniULID = /* @__PURE__ */ $constructor("ZodMiniULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function ulid2(params) {
  return _ulid(ZodMiniULID, params);
}
var ZodMiniXID = /* @__PURE__ */ $constructor("ZodMiniXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function xid2(params) {
  return _xid(ZodMiniXID, params);
}
var ZodMiniKSUID = /* @__PURE__ */ $constructor("ZodMiniKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function ksuid2(params) {
  return _ksuid(ZodMiniKSUID, params);
}
var ZodMiniIPv4 = /* @__PURE__ */ $constructor("ZodMiniIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function ipv42(params) {
  return _ipv4(ZodMiniIPv4, params);
}
var ZodMiniIPv6 = /* @__PURE__ */ $constructor("ZodMiniIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function ipv62(params) {
  return _ipv6(ZodMiniIPv6, params);
}
var ZodMiniCIDRv4 = /* @__PURE__ */ $constructor("ZodMiniCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function cidrv42(params) {
  return _cidrv4(ZodMiniCIDRv4, params);
}
var ZodMiniCIDRv6 = /* @__PURE__ */ $constructor("ZodMiniCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function cidrv62(params) {
  return _cidrv6(ZodMiniCIDRv6, params);
}
var ZodMiniBase64 = /* @__PURE__ */ $constructor("ZodMiniBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function base642(params) {
  return _base64(ZodMiniBase64, params);
}
var ZodMiniBase64URL = /* @__PURE__ */ $constructor("ZodMiniBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function base64url2(params) {
  return _base64url(ZodMiniBase64URL, params);
}
var ZodMiniE164 = /* @__PURE__ */ $constructor("ZodMiniE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function e1642(params) {
  return _e164(ZodMiniE164, params);
}
var ZodMiniJWT = /* @__PURE__ */ $constructor("ZodMiniJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function jwt(params) {
  return _jwt(ZodMiniJWT, params);
}
var ZodMiniCustomStringFormat = /* @__PURE__ */ $constructor("ZodMiniCustomStringFormat", (inst, def) => {
  $ZodCustomStringFormat.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function stringFormat(format, fnOrRegex, _params = {}) {
  return _stringFormat(ZodMiniCustomStringFormat, format, fnOrRegex, _params);
}
var ZodMiniNumber = /* @__PURE__ */ $constructor("ZodMiniNumber", (inst, def) => {
  $ZodNumber.init(inst, def);
  ZodMiniType.init(inst, def);
});
function number2(params) {
  return _number(ZodMiniNumber, params);
}
var ZodMiniNumberFormat = /* @__PURE__ */ $constructor("ZodMiniNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodMiniNumber.init(inst, def);
});
function int(params) {
  return _int(ZodMiniNumberFormat, params);
}
function float32(params) {
  return _float32(ZodMiniNumberFormat, params);
}
function float64(params) {
  return _float64(ZodMiniNumberFormat, params);
}
function int32(params) {
  return _int32(ZodMiniNumberFormat, params);
}
function uint32(params) {
  return _uint32(ZodMiniNumberFormat, params);
}
var ZodMiniBoolean = /* @__PURE__ */ $constructor("ZodMiniBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodMiniType.init(inst, def);
});
function boolean2(params) {
  return _boolean(ZodMiniBoolean, params);
}
var ZodMiniBigInt = /* @__PURE__ */ $constructor("ZodMiniBigInt", (inst, def) => {
  $ZodBigInt.init(inst, def);
  ZodMiniType.init(inst, def);
});
function bigint2(params) {
  return _bigint(ZodMiniBigInt, params);
}
var ZodMiniBigIntFormat = /* @__PURE__ */ $constructor("ZodMiniBigIntFormat", (inst, def) => {
  $ZodBigIntFormat.init(inst, def);
  ZodMiniBigInt.init(inst, def);
});
function int64(params) {
  return _int64(ZodMiniBigIntFormat, params);
}
function uint64(params) {
  return _uint64(ZodMiniBigIntFormat, params);
}
var ZodMiniSymbol = /* @__PURE__ */ $constructor("ZodMiniSymbol", (inst, def) => {
  $ZodSymbol.init(inst, def);
  ZodMiniType.init(inst, def);
});
function symbol(params) {
  return _symbol(ZodMiniSymbol, params);
}
var ZodMiniUndefined = /* @__PURE__ */ $constructor("ZodMiniUndefined", (inst, def) => {
  $ZodUndefined.init(inst, def);
  ZodMiniType.init(inst, def);
});
function _undefined3(params) {
  return _undefined2(ZodMiniUndefined, params);
}
var ZodMiniNull = /* @__PURE__ */ $constructor("ZodMiniNull", (inst, def) => {
  $ZodNull.init(inst, def);
  ZodMiniType.init(inst, def);
});
function _null3(params) {
  return _null2(ZodMiniNull, params);
}
var ZodMiniAny = /* @__PURE__ */ $constructor("ZodMiniAny", (inst, def) => {
  $ZodAny.init(inst, def);
  ZodMiniType.init(inst, def);
});
function any() {
  return _any(ZodMiniAny);
}
var ZodMiniUnknown = /* @__PURE__ */ $constructor("ZodMiniUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodMiniType.init(inst, def);
});
function unknown() {
  return _unknown(ZodMiniUnknown);
}
var ZodMiniNever = /* @__PURE__ */ $constructor("ZodMiniNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodMiniType.init(inst, def);
});
function never(params) {
  return _never(ZodMiniNever, params);
}
var ZodMiniVoid = /* @__PURE__ */ $constructor("ZodMiniVoid", (inst, def) => {
  $ZodVoid.init(inst, def);
  ZodMiniType.init(inst, def);
});
function _void2(params) {
  return _void(ZodMiniVoid, params);
}
var ZodMiniDate = /* @__PURE__ */ $constructor("ZodMiniDate", (inst, def) => {
  $ZodDate.init(inst, def);
  ZodMiniType.init(inst, def);
});
function date2(params) {
  return _date(ZodMiniDate, params);
}
var ZodMiniArray = /* @__PURE__ */ $constructor("ZodMiniArray", (inst, def) => {
  $ZodArray.init(inst, def);
  ZodMiniType.init(inst, def);
});
function array(element, params) {
  return new ZodMiniArray({
    type: "array",
    element,
    ...util_exports.normalizeParams(params)
  });
}
function keyof(schema) {
  const shape = schema._zod.def.shape;
  return literal(Object.keys(shape));
}
var ZodMiniObject = /* @__PURE__ */ $constructor("ZodMiniObject", (inst, def) => {
  $ZodObject.init(inst, def);
  ZodMiniType.init(inst, def);
  util_exports.defineLazy(inst, "shape", () => def.shape);
});
function object(shape, params) {
  const def = {
    type: "object",
    get shape() {
      util_exports.assignProp(this, "shape", { ...shape });
      return this.shape;
    },
    ...util_exports.normalizeParams(params)
  };
  return new ZodMiniObject(def);
}
function strictObject(shape, params) {
  return new ZodMiniObject({
    type: "object",
    // shape: shape as core.$ZodLooseShape,
    get shape() {
      util_exports.assignProp(this, "shape", { ...shape });
      return this.shape;
    },
    catchall: never(),
    ...util_exports.normalizeParams(params)
  });
}
function looseObject(shape, params) {
  return new ZodMiniObject({
    type: "object",
    // shape: shape as core.$ZodLooseShape,
    get shape() {
      util_exports.assignProp(this, "shape", { ...shape });
      return this.shape;
    },
    // get optional() {
    //   return util.optionalKeys(shape);
    // },
    catchall: unknown(),
    ...util_exports.normalizeParams(params)
  });
}
function extend2(schema, shape) {
  return util_exports.extend(schema, shape);
}
function merge2(schema, shape) {
  return util_exports.extend(schema, shape);
}
function pick2(schema, mask) {
  return util_exports.pick(schema, mask);
}
function omit2(schema, mask) {
  return util_exports.omit(schema, mask);
}
function partial2(schema, mask) {
  return util_exports.partial(ZodMiniOptional, schema, mask);
}
function required2(schema, mask) {
  return util_exports.required(ZodMiniNonOptional, schema, mask);
}
function catchall(inst, catchall2) {
  return inst.clone({ ...inst._zod.def, catchall: catchall2 });
}
var ZodMiniUnion = /* @__PURE__ */ $constructor("ZodMiniUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodMiniType.init(inst, def);
});
function union(options, params) {
  return new ZodMiniUnion({
    type: "union",
    options,
    ...util_exports.normalizeParams(params)
  });
}
var ZodMiniDiscriminatedUnion = /* @__PURE__ */ $constructor("ZodMiniDiscriminatedUnion", (inst, def) => {
  $ZodDiscriminatedUnion.init(inst, def);
  ZodMiniType.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
  return new ZodMiniDiscriminatedUnion({
    type: "union",
    options,
    discriminator,
    ...util_exports.normalizeParams(params)
  });
}
var ZodMiniIntersection = /* @__PURE__ */ $constructor("ZodMiniIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodMiniType.init(inst, def);
});
function intersection(left, right) {
  return new ZodMiniIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodMiniTuple = /* @__PURE__ */ $constructor("ZodMiniTuple", (inst, def) => {
  $ZodTuple.init(inst, def);
  ZodMiniType.init(inst, def);
});
function tuple(items, _paramsOrRest, _params) {
  const hasRest = _paramsOrRest instanceof $ZodType;
  const params = hasRest ? _params : _paramsOrRest;
  const rest = hasRest ? _paramsOrRest : null;
  return new ZodMiniTuple({
    type: "tuple",
    items,
    rest,
    ...util_exports.normalizeParams(params)
  });
}
var ZodMiniRecord = /* @__PURE__ */ $constructor("ZodMiniRecord", (inst, def) => {
  $ZodRecord.init(inst, def);
  ZodMiniType.init(inst, def);
});
function record(keyType, valueType, params) {
  return new ZodMiniRecord({
    type: "record",
    keyType,
    valueType,
    ...util_exports.normalizeParams(params)
  });
}
function partialRecord(keyType, valueType, params) {
  return new ZodMiniRecord({
    type: "record",
    keyType: union([keyType, never()]),
    valueType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodMiniMap = /* @__PURE__ */ $constructor("ZodMiniMap", (inst, def) => {
  $ZodMap.init(inst, def);
  ZodMiniType.init(inst, def);
});
function map(keyType, valueType, params) {
  return new ZodMiniMap({
    type: "map",
    keyType,
    valueType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodMiniSet = /* @__PURE__ */ $constructor("ZodMiniSet", (inst, def) => {
  $ZodSet.init(inst, def);
  ZodMiniType.init(inst, def);
});
function set(valueType, params) {
  return new ZodMiniSet({
    type: "set",
    valueType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodMiniEnum = /* @__PURE__ */ $constructor("ZodMiniEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodMiniType.init(inst, def);
});
function _enum2(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodMiniEnum({
    type: "enum",
    entries,
    ...util_exports.normalizeParams(params)
  });
}
function nativeEnum(entries, params) {
  return new ZodMiniEnum({
    type: "enum",
    entries,
    ...util_exports.normalizeParams(params)
  });
}
var ZodMiniLiteral = /* @__PURE__ */ $constructor("ZodMiniLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def);
  ZodMiniType.init(inst, def);
});
function literal(value, params) {
  return new ZodMiniLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...util_exports.normalizeParams(params)
  });
}
var ZodMiniFile = /* @__PURE__ */ $constructor("ZodMiniFile", (inst, def) => {
  $ZodFile.init(inst, def);
  ZodMiniType.init(inst, def);
});
function file(params) {
  return _file(ZodMiniFile, params);
}
var ZodMiniTransform = /* @__PURE__ */ $constructor("ZodMiniTransform", (inst, def) => {
  $ZodTransform.init(inst, def);
  ZodMiniType.init(inst, def);
});
function transform(fn) {
  return new ZodMiniTransform({
    type: "transform",
    transform: fn
  });
}
var ZodMiniOptional = /* @__PURE__ */ $constructor("ZodMiniOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodMiniType.init(inst, def);
});
function optional(innerType) {
  return new ZodMiniOptional({
    type: "optional",
    innerType
  });
}
var ZodMiniNullable = /* @__PURE__ */ $constructor("ZodMiniNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodMiniType.init(inst, def);
});
function nullable(innerType) {
  return new ZodMiniNullable({
    type: "nullable",
    innerType
  });
}
function nullish2(innerType) {
  return optional(nullable(innerType));
}
var ZodMiniDefault = /* @__PURE__ */ $constructor("ZodMiniDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodMiniType.init(inst, def);
});
function _default2(innerType, defaultValue) {
  return new ZodMiniDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : defaultValue;
    }
  });
}
var ZodMiniPrefault = /* @__PURE__ */ $constructor("ZodMiniPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodMiniType.init(inst, def);
});
function prefault(innerType, defaultValue) {
  return new ZodMiniPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : defaultValue;
    }
  });
}
var ZodMiniNonOptional = /* @__PURE__ */ $constructor("ZodMiniNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodMiniType.init(inst, def);
});
function nonoptional(innerType, params) {
  return new ZodMiniNonOptional({
    type: "nonoptional",
    innerType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodMiniSuccess = /* @__PURE__ */ $constructor("ZodMiniSuccess", (inst, def) => {
  $ZodSuccess.init(inst, def);
  ZodMiniType.init(inst, def);
});
function success(innerType) {
  return new ZodMiniSuccess({
    type: "success",
    innerType
  });
}
var ZodMiniCatch = /* @__PURE__ */ $constructor("ZodMiniCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodMiniType.init(inst, def);
});
function _catch2(innerType, catchValue) {
  return new ZodMiniCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : () => catchValue
  });
}
var ZodMiniNaN = /* @__PURE__ */ $constructor("ZodMiniNaN", (inst, def) => {
  $ZodNaN.init(inst, def);
  ZodMiniType.init(inst, def);
});
function nan(params) {
  return _nan(ZodMiniNaN, params);
}
var ZodMiniPipe = /* @__PURE__ */ $constructor("ZodMiniPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodMiniType.init(inst, def);
});
function pipe(in_, out) {
  return new ZodMiniPipe({
    type: "pipe",
    in: in_,
    out
  });
}
var ZodMiniReadonly = /* @__PURE__ */ $constructor("ZodMiniReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodMiniType.init(inst, def);
});
function readonly(innerType) {
  return new ZodMiniReadonly({
    type: "readonly",
    innerType
  });
}
var ZodMiniTemplateLiteral = /* @__PURE__ */ $constructor("ZodMiniTemplateLiteral", (inst, def) => {
  $ZodTemplateLiteral.init(inst, def);
  ZodMiniType.init(inst, def);
});
function templateLiteral(parts, params) {
  return new ZodMiniTemplateLiteral({
    type: "template_literal",
    parts,
    ...util_exports.normalizeParams(params)
  });
}
var ZodMiniLazy = /* @__PURE__ */ $constructor("ZodMiniLazy", (inst, def) => {
  $ZodLazy.init(inst, def);
  ZodMiniType.init(inst, def);
});
function _lazy2(getter) {
  return new ZodMiniLazy({
    type: "lazy",
    getter
  });
}
var ZodMiniPromise = /* @__PURE__ */ $constructor("ZodMiniPromise", (inst, def) => {
  $ZodPromise.init(inst, def);
  ZodMiniType.init(inst, def);
});
function promise(innerType) {
  return new ZodMiniPromise({
    type: "promise",
    innerType
  });
}
var ZodMiniCustom = /* @__PURE__ */ $constructor("ZodMiniCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodMiniType.init(inst, def);
});
function check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...util_exports.normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}
function custom(fn, _params) {
  return _custom(ZodMiniCustom, fn ?? (() => true), _params);
}
function refine(fn, _params = {}) {
  return _refine(ZodMiniCustom, fn, _params);
}
function _instanceof(cls, params = {
  error: `Input not instance of ${cls.name}`
}) {
  const inst = custom((data) => data instanceof cls, params);
  inst._zod.bag.Class = cls;
  return inst;
}
var stringbool = (...args) => _stringbool({
  Pipe: ZodMiniPipe,
  Boolean: ZodMiniBoolean,
  String: ZodMiniString,
  Transform: ZodMiniTransform
}, ...args);
function json() {
  const jsonSchema = _lazy2(() => {
    return union([string2(), number2(), boolean2(), _null3(), array(jsonSchema), record(string2(), jsonSchema)]);
  });
  return jsonSchema;
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/mini/iso.js
var iso_exports = {};
__export(iso_exports, {
  ZodMiniISODate: () => ZodMiniISODate,
  ZodMiniISODateTime: () => ZodMiniISODateTime,
  ZodMiniISODuration: () => ZodMiniISODuration,
  ZodMiniISOTime: () => ZodMiniISOTime,
  date: () => date3,
  datetime: () => datetime2,
  duration: () => duration2,
  time: () => time2
});
var ZodMiniISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function datetime2(params) {
  return _isoDateTime(ZodMiniISODateTime, params);
}
var ZodMiniISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function date3(params) {
  return _isoDate(ZodMiniISODate, params);
}
var ZodMiniISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function time2(params) {
  return _isoTime(ZodMiniISOTime, params);
}
var ZodMiniISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodMiniStringFormat.init(inst, def);
});
function duration2(params) {
  return _isoDuration(ZodMiniISODuration, params);
}

// node_modules/.pnpm/zod@3.25.76/node_modules/zod/v4/mini/coerce.js
var coerce_exports = {};
__export(coerce_exports, {
  bigint: () => bigint3,
  boolean: () => boolean3,
  date: () => date4,
  number: () => number3,
  string: () => string3
});
function string3(params) {
  return _coercedString(ZodMiniString, params);
}
function number3(params) {
  return _coercedNumber(ZodMiniNumber, params);
}
function boolean3(params) {
  return _coercedBoolean(ZodMiniBoolean, params);
}
function bigint3(params) {
  return _coercedBigint(ZodMiniBigInt, params);
}
function date4(params) {
  return _coercedDate(ZodMiniDate, params);
}

// node_modules/.pnpm/@elgato+utils@0.4.5/node_modules/@elgato/utils/dist/lists/option.js
var Option = external_exports.object({
  type: external_exports.literal("option"),
  disabled: external_exports.optional(external_exports.boolean()),
  label: external_exports.string(),
  value: external_exports.union([external_exports.boolean(), external_exports.number(), external_exports.string()])
});

// node_modules/.pnpm/@elgato+utils@0.4.5/node_modules/@elgato/utils/dist/lists/option-group.js
var OptionGroup = external_exports.object({
  type: external_exports.literal("option-group"),
  disabled: external_exports.optional(external_exports.boolean()),
  options: external_exports.lazy(() => external_exports.array(external_exports.union([Option, OptionGroup]))),
  label: external_exports.string()
});

// node_modules/.pnpm/ws@8.21.0/node_modules/ws/wrapper.mjs
var import_stream = __toESM(require_stream(), 1);
var import_extension = __toESM(require_extension(), 1);
var import_permessage_deflate = __toESM(require_permessage_deflate(), 1);
var import_receiver = __toESM(require_receiver(), 1);
var import_sender = __toESM(require_sender(), 1);
var import_subprotocol = __toESM(require_subprotocol(), 1);
var import_websocket = __toESM(require_websocket(), 1);
var import_websocket_server = __toESM(require_websocket_server(), 1);
var wrapper_default = import_websocket.default;

// node_modules/.pnpm/@elgato+schemas@0.4.15/node_modules/@elgato/schemas/dist/streamdeck/plugins/index.mjs
var DeviceType;
(function(DeviceType2) {
  DeviceType2[DeviceType2["StreamDeck"] = 0] = "StreamDeck";
  DeviceType2[DeviceType2["StreamDeckMini"] = 1] = "StreamDeckMini";
  DeviceType2[DeviceType2["StreamDeckXL"] = 2] = "StreamDeckXL";
  DeviceType2[DeviceType2["StreamDeckMobile"] = 3] = "StreamDeckMobile";
  DeviceType2[DeviceType2["CorsairGKeys"] = 4] = "CorsairGKeys";
  DeviceType2[DeviceType2["StreamDeckPedal"] = 5] = "StreamDeckPedal";
  DeviceType2[DeviceType2["CorsairVoyager"] = 6] = "CorsairVoyager";
  DeviceType2[DeviceType2["StreamDeckPlus"] = 7] = "StreamDeckPlus";
  DeviceType2[DeviceType2["SCUFController"] = 8] = "SCUFController";
  DeviceType2[DeviceType2["StreamDeckNeo"] = 9] = "StreamDeckNeo";
  DeviceType2[DeviceType2["StreamDeckStudio"] = 10] = "StreamDeckStudio";
  DeviceType2[DeviceType2["VirtualStreamDeck"] = 11] = "VirtualStreamDeck";
  DeviceType2[DeviceType2["Galleon100SD"] = 12] = "Galleon100SD";
  DeviceType2[DeviceType2["StreamDeckPlusXL"] = 13] = "StreamDeckPlusXL";
})(DeviceType || (DeviceType = {}));
var BarSubType;
(function(BarSubType2) {
  BarSubType2[BarSubType2["Rectangle"] = 0] = "Rectangle";
  BarSubType2[BarSubType2["DoubleRectangle"] = 1] = "DoubleRectangle";
  BarSubType2[BarSubType2["Trapezoid"] = 2] = "Trapezoid";
  BarSubType2[BarSubType2["DoubleTrapezoid"] = 3] = "DoubleTrapezoid";
  BarSubType2[BarSubType2["Groove"] = 4] = "Groove";
})(BarSubType || (BarSubType = {}));

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/api/registration/parameters.js
var RegistrationParameter;
(function(RegistrationParameter2) {
  RegistrationParameter2["Port"] = "-port";
  RegistrationParameter2["Info"] = "-info";
  RegistrationParameter2["PluginUUID"] = "-pluginUUID";
  RegistrationParameter2["RegisterEvent"] = "-registerEvent";
})(RegistrationParameter || (RegistrationParameter = {}));

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/api/target.js
var Target;
(function(Target2) {
  Target2[Target2["HardwareAndSoftware"] = 0] = "HardwareAndSoftware";
  Target2[Target2["Hardware"] = 1] = "Hardware";
  Target2[Target2["Software"] = 2] = "Software";
})(Target || (Target = {}));

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/common/version.js
var Version = class {
  /**
   * Build version number.
   */
  build;
  /**
   * Major version number.
   */
  major;
  /**
   * Minor version number.
   */
  minor;
  /**
   * Patch version number.
   */
  patch;
  /**
   * Initializes a new instance of the {@link Version} class.
   * @param value Value to parse the version from.
   */
  constructor(value) {
    const result = value.match(/^(0|[1-9]\d*)(?:\.(0|[1-9]\d*))?(?:\.(0|[1-9]\d*))?(?:\.(0|[1-9]\d*))?$/);
    if (result === null) {
      throw new Error(`Invalid format; expected "{major}[.{minor}[.{patch}[.{build}]]]" but was "${value}"`);
    }
    [, this.major, this.minor, this.patch, this.build] = [...result.map((value2) => parseInt(value2) || 0)];
  }
  /**
   * Compares this instance to the {@link other} {@link Version}.
   * @param other The {@link Version} to compare to.
   * @returns `-1` when this instance is less than the {@link other}, `1` when this instance is greater than {@link other}, otherwise `0`.
   */
  compareTo(other) {
    const segments = ({ major, minor, build, patch }) => [major, minor, build, patch];
    const thisSegments = segments(this);
    const otherSegments = segments(other);
    for (let i = 0; i < 4; i++) {
      if (thisSegments[i] < otherSegments[i]) {
        return -1;
      } else if (thisSegments[i] > otherSegments[i]) {
        return 1;
      }
    }
    return 0;
  }
  /** @inheritdoc */
  toString() {
    return `${this.major}.${this.minor}`;
  }
};

// node_modules/.pnpm/@elgato+utils@0.4.5/node_modules/@elgato/utils/dist/logging/console-target.js
var ConsoleTarget = class {
  /**
   * @inheritdoc
   */
  write(entry) {
    switch (entry.level) {
      case "error":
        console.error(...entry.data);
        break;
      case "warn":
        console.warn(...entry.data);
        break;
      default:
        console.log(...entry.data);
    }
  }
};

// node_modules/.pnpm/@elgato+utils@0.4.5/node_modules/@elgato/utils/dist/logging/format.js
var EOL = "\n";
function stringFormatter(opts) {
  if (opts?.dataOnly) {
    return ({ data }) => `${reduce(data)}`;
  } else {
    return (entry) => {
      const { data, level, scope } = entry;
      let prefix = `${(/* @__PURE__ */ new Date()).toISOString()} ${level.toUpperCase().padEnd(5)} `;
      if (scope) {
        prefix += `${scope}: `;
      }
      return `${prefix}${reduce(data)}`;
    };
  }
}
function reduce(data) {
  let result = "";
  let previousWasError = false;
  for (const value of data) {
    if (typeof value === "object" && value instanceof Error) {
      result += `${EOL}${value.stack}`;
      previousWasError = true;
      continue;
    }
    if (previousWasError) {
      result += EOL;
      previousWasError = false;
    }
    result += typeof value === "object" ? JSON.stringify(value) : value;
    result += " ";
  }
  return result.trimEnd();
}

// node_modules/.pnpm/@elgato+utils@0.4.5/node_modules/@elgato/utils/dist/logging/level.js
function defcon(level) {
  switch (level) {
    case "error":
      return 0;
    case "warn":
      return 1;
    case "info":
      return 2;
    case "debug":
      return 3;
    case "trace":
    default:
      return 4;
  }
}

// node_modules/.pnpm/@elgato+utils@0.4.5/node_modules/@elgato/utils/dist/logging/logger.js
var Logger = class _Logger {
  /**
   * Backing field for the {@link Logger.level}.
   */
  #level;
  /**
   * Options that define the loggers behavior.
   */
  #options;
  /**
   * Scope associated with this {@link Logger}.
   */
  #scope;
  /**
   * Initializes a new instance of the {@link Logger} class.
   * @param opts Options that define the loggers behavior.
   */
  constructor(opts) {
    this.#options = { minimumLevel: "trace", ...opts };
    this.#scope = this.#options.scope === void 0 || this.#options.scope.trim() === "" ? "" : this.#options.scope;
    if (typeof this.#options.level !== "function") {
      this.setLevel(this.#options.level);
    }
  }
  /**
   * Gets the {@link LogLevel}.
   * @returns The {@link LogLevel}.
   */
  get level() {
    if (this.#level !== void 0) {
      return this.#level;
    }
    return typeof this.#options.level === "function" ? this.#options.level() : this.#options.level;
  }
  /**
   * Creates a scoped logger with the given {@link scope}; logs created by scoped-loggers include their scope to enable their source to be easily identified.
   * @param scope Value that represents the scope of the new logger.
   * @returns The scoped logger, or this instance when {@link scope} is not defined.
   */
  createScope(scope) {
    scope = scope.trim();
    if (scope === "") {
      return this;
    }
    return new _Logger({
      ...this.#options,
      level: () => this.level,
      scope: this.#options.scope ? `${this.#options.scope}->${scope}` : scope
    });
  }
  /**
   * Writes the arguments as a debug log entry.
   * @param data Message or data to log.
   * @returns This instance for chaining.
   */
  debug(...data) {
    return this.write({ level: "debug", data, scope: this.#scope });
  }
  /**
   * Writes the arguments as error log entry.
   * @param data Message or data to log.
   * @returns This instance for chaining.
   */
  error(...data) {
    return this.write({ level: "error", data, scope: this.#scope });
  }
  /**
   * Writes the arguments as an info log entry.
   * @param data Message or data to log.
   * @returns This instance for chaining.
   */
  info(...data) {
    return this.write({ level: "info", data, scope: this.#scope });
  }
  /**
   * Sets the log-level that determines which logs should be written. The specified level will be inherited by all scoped loggers unless they have log-level explicitly defined.
   * @param level The log-level that determines which logs should be written; when `undefined`, the level will be inherited from the parent logger, or default to the environment level.
   * @returns This instance for chaining.
   */
  setLevel(level) {
    if (level !== void 0 && defcon(level) > defcon(this.#options.minimumLevel)) {
      this.#level = "info";
    } else {
      this.#level = level;
    }
    return this;
  }
  /**
   * Writes the arguments as a trace log entry.
   * @param data Message or data to log.
   * @returns This instance for chaining.
   */
  trace(...data) {
    return this.write({ level: "trace", data, scope: this.#scope });
  }
  /**
   * Writes the arguments as a warning log entry.
   * @param data Message or data to log.
   * @returns This instance for chaining.
   */
  warn(...data) {
    return this.write({ level: "warn", data, scope: this.#scope });
  }
  /**
   * Writes the log entry.
   * @param entry Log entry to write.
   * @returns This instance for chaining.
   */
  write(entry) {
    if (defcon(entry.level) <= defcon(this.level)) {
      this.#options.targets.forEach((t) => t.write(entry));
    }
    return this;
  }
};

// node_modules/.pnpm/@elgato+utils@0.4.5/node_modules/@elgato/utils/dist/logging/node/file-target.js
var import_node_fs = __toESM(require("node:fs"), 1);
var import_node_path = __toESM(require("node:path"), 1);
var FileTarget = class {
  /**
   * File path where logs will be written.
   */
  #filePath;
  /**
   * Options that defines how logs should be written to the local file system.
   */
  #options;
  /**
   * Current size of the logs that have been written to the {@link FileTarget.#filePath}.
   */
  #size = 0;
  /**
   * Initializes a new instance of the {@link FileTarget} class.
   * @param options Options that defines how logs should be written to the local file system.
   */
  constructor(options) {
    this.#options = options;
    this.#filePath = this.getLogFilePath();
    this.reIndex();
  }
  /**
   * @inheritdoc
   */
  write(entry) {
    const fd = import_node_fs.default.openSync(this.#filePath, "a");
    try {
      const msg = this.#options.format(entry);
      import_node_fs.default.writeSync(fd, msg + "\n");
      this.#size += msg.length;
    } finally {
      import_node_fs.default.closeSync(fd);
    }
    if (this.#size >= this.#options.maxSize) {
      this.reIndex();
      this.#size = 0;
    }
  }
  /**
   * Gets the file path to an indexed log file.
   * @param index Optional index of the log file to be included as part of the file name.
   * @returns File path that represents the indexed log file.
   */
  getLogFilePath(index = 0) {
    return import_node_path.default.join(this.#options.dest, `${this.#options.fileName}.${index}.log`);
  }
  /**
   * Gets the log files associated with this file target, including past and present.
   * @returns Log file entries.
   */
  getLogFiles() {
    const regex = /^\.(\d+)\.log$/;
    return import_node_fs.default.readdirSync(this.#options.dest, { withFileTypes: true }).reduce((prev, entry) => {
      if (entry.isDirectory() || entry.name.indexOf(this.#options.fileName) < 0) {
        return prev;
      }
      const match = entry.name.substring(this.#options.fileName.length).match(regex);
      if (match?.length !== 2) {
        return prev;
      }
      prev.push({
        path: import_node_path.default.join(this.#options.dest, entry.name),
        index: parseInt(match[1])
      });
      return prev;
    }, []).sort(({ index: a }, { index: b }) => {
      return a < b ? -1 : a > b ? 1 : 0;
    });
  }
  /**
   * Re-indexes the existing log files associated with this file target, removing old log files whose index exceeds the {@link FileTargetOptions.maxFileCount}, and renaming the
   * remaining log files, leaving index "0" free for a new log file.
   */
  reIndex() {
    if (!import_node_fs.default.existsSync(this.#options.dest)) {
      import_node_fs.default.mkdirSync(this.#options.dest);
      return;
    }
    const logFiles = this.getLogFiles();
    for (let i = logFiles.length - 1; i >= 0; i--) {
      const log = logFiles[i];
      if (i >= this.#options.maxFileCount - 1) {
        import_node_fs.default.rmSync(log.path);
      } else {
        import_node_fs.default.renameSync(log.path, this.getLogFilePath(i + 1));
      }
    }
  }
};

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/logging/index.js
var import_node_path3 = __toESM(require("node:path"), 1);
var import_node_process = require("node:process");

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/common/utils.js
var import_node_path2 = __toESM(require("node:path"), 1);
var __isDebugMode = void 0;
function isDebugMode() {
  if (__isDebugMode === void 0) {
    __isDebugMode = process.execArgv.some((arg) => {
      const name = arg.split("=")[0];
      return name === "--inspect" || name === "--inspect-brk" || name === "--inspect-port";
    });
  }
  return __isDebugMode;
}
function getPluginUUID() {
  const name = import_node_path2.default.basename(process.cwd());
  const suffixIndex = name.lastIndexOf(".sdPlugin");
  return suffixIndex < 0 ? name : name.substring(0, suffixIndex);
}

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/logging/index.js
var fileTarget = new FileTarget({
  dest: import_node_path3.default.join((0, import_node_process.cwd)(), "logs"),
  fileName: getPluginUUID(),
  format: stringFormatter(),
  maxFileCount: 10,
  maxSize: 50 * 1024 * 1024
});
var targets = [fileTarget];
if (isDebugMode()) {
  targets.splice(0, 0, new ConsoleTarget());
}
var logger = new Logger({
  level: isDebugMode() ? "debug" : "info",
  minimumLevel: isDebugMode() ? "trace" : "debug",
  targets
});
process.once("uncaughtException", (err) => logger.error("Process encountered uncaught exception", err));

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/connection.js
var Connection = class extends EventEmitter {
  /**
   * Private backing field for {@link Connection.registrationParameters}.
   */
  _registrationParameters;
  /**
   * Private backing field for {@link Connection.version}.
   */
  _version;
  /**
   * Used to ensure {@link Connection.connect} is invoked as a singleton; `false` when a connection is occurring or established.
   */
  canConnect = true;
  /**
   * Underlying web socket connection.
   */
  connection = withResolvers();
  /**
   * Logger scoped to the connection.
   */
  logger = logger.createScope("Connection");
  /**
   * Underlying connection information provided to the plugin to establish a connection with Stream Deck.
   * @returns The registration parameters.
   */
  get registrationParameters() {
    return this._registrationParameters ??= this.getRegistrationParameters();
  }
  /**
   * Version of Stream Deck this instance is connected to.
   * @returns The version.
   */
  get version() {
    return this._version ??= new Version(this.registrationParameters.info.application.version);
  }
  /**
   * Establishes a connection with the Stream Deck, allowing for the plugin to send and receive messages.
   * @returns A promise that is resolved when a connection has been established.
   */
  async connect() {
    if (this.canConnect) {
      this.canConnect = false;
      const webSocket = new wrapper_default(`ws://127.0.0.1:${this.registrationParameters.port}`);
      webSocket.onmessage = (ev) => this.tryEmit(ev);
      webSocket.onopen = () => {
        webSocket.send(JSON.stringify({
          event: this.registrationParameters.registerEvent,
          uuid: this.registrationParameters.pluginUUID
        }));
        this.connection.resolve(webSocket);
        this.emit("connected", this.registrationParameters.info);
      };
    }
    await this.connection.promise;
  }
  /**
   * Sends the commands to the Stream Deck, once the connection has been established and registered.
   * @param command Command being sent.
   * @returns `Promise` resolved when the command is sent to Stream Deck.
   */
  async send(command) {
    const connection2 = await this.connection.promise;
    const message = JSON.stringify(command);
    this.logger.trace(message);
    connection2.send(message);
  }
  /**
   * Gets the registration parameters, provided by Stream Deck, that provide information to the plugin, including how to establish a connection.
   * @returns Parsed registration parameters.
   */
  getRegistrationParameters() {
    const params = {
      port: void 0,
      info: void 0,
      pluginUUID: void 0,
      registerEvent: void 0
    };
    const scopedLogger = logger.createScope("RegistrationParameters");
    for (let i = 0; i < process.argv.length - 1; i++) {
      const param = process.argv[i];
      const value = process.argv[++i];
      switch (param) {
        case RegistrationParameter.Port:
          scopedLogger.debug(`port=${value}`);
          params.port = value;
          break;
        case RegistrationParameter.PluginUUID:
          scopedLogger.debug(`pluginUUID=${value}`);
          params.pluginUUID = value;
          break;
        case RegistrationParameter.RegisterEvent:
          scopedLogger.debug(`registerEvent=${value}`);
          params.registerEvent = value;
          break;
        case RegistrationParameter.Info:
          scopedLogger.debug(`info=${value}`);
          params.info = JSON.parse(value);
          break;
        default:
          i--;
          break;
      }
    }
    const invalidArgs = [];
    const validate = (name, value) => {
      if (value === void 0) {
        invalidArgs.push(name);
      }
    };
    validate(RegistrationParameter.Port, params.port);
    validate(RegistrationParameter.PluginUUID, params.pluginUUID);
    validate(RegistrationParameter.RegisterEvent, params.registerEvent);
    validate(RegistrationParameter.Info, params.info);
    if (invalidArgs.length > 0) {
      throw new Error(`Unable to establish a connection with Stream Deck, missing command line arguments: ${invalidArgs.join(", ")}`);
    }
    return params;
  }
  /**
   * Attempts to emit the {@link ev} that was received from the {@link Connection.connection}.
   * @param ev Event message data received from Stream Deck.
   */
  tryEmit(ev) {
    try {
      const message = JSON.parse(ev.data.toString());
      if (message.event) {
        this.logger.trace(ev.data.toString());
        this.emit(message.event, message);
      } else {
        this.logger.warn(`Received unknown message: ${ev.data}`);
      }
    } catch (err) {
      this.logger.error(`Failed to parse message: ${ev.data}`, err);
    }
  }
};
var connection = new Connection();

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/events/event.js
var Event = class {
  /**
   * Event that occurred.
   */
  type;
  /**
   * Initializes a new instance of the {@link Event} class.
   * @param source Source of the event, i.e. the original message from Stream Deck.
   */
  constructor(source) {
    this.type = source.event;
  }
};

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/events/action-event.js
var ActionWithoutPayloadEvent = class extends Event {
  action;
  /**
   * Initializes a new instance of the {@link ActionWithoutPayloadEvent} class.
   * @param action Action that raised the event.
   * @param source Source of the event, i.e. the original message from Stream Deck.
   */
  constructor(action2, source) {
    super(source);
    this.action = action2;
  }
};
var ActionEvent = class extends ActionWithoutPayloadEvent {
  /**
   * Provides additional information about the event that occurred, e.g. how many `ticks` the dial was rotated, the current `state` of the action, etc.
   */
  payload;
  /**
   * Initializes a new instance of the {@link ActionEvent} class.
   * @param action Action that raised the event.
   * @param source Source of the event, i.e. the original message from Stream Deck.
   */
  constructor(action2, source) {
    super(action2, source);
    this.payload = source.payload;
  }
};

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/manifest.js
var import_node_fs2 = require("node:fs");
var import_node_path4 = require("node:path");
var manifest = new Lazy(() => {
  const path8 = (0, import_node_path4.join)(process.cwd(), "manifest.json");
  if (!(0, import_node_fs2.existsSync)(path8)) {
    throw new Error("Failed to read manifest.json as the file does not exist.");
  }
  try {
    return JSON.parse((0, import_node_fs2.readFileSync)(path8, {
      encoding: "utf-8",
      flag: "r"
    }).toString());
  } catch (e) {
    if (e instanceof SyntaxError) {
      return null;
    } else {
      throw e;
    }
  }
});
var softwareMinimumVersion = new Lazy(() => {
  if (manifest.value === null) {
    return null;
  }
  return new Version(manifest.value.Software.MinimumVersion);
});
function getSDKVersion() {
  return manifest.value?.SDKVersion ?? null;
}
function getSoftwareMinimumVersion() {
  return softwareMinimumVersion.value;
}
function getManifest() {
  return manifest.value;
}

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/settings.js
var import_node_crypto = require("node:crypto");

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/actions/config.js
var actionConfig = {
  /**
   * Determines whether settings requests should use message identifiers and action settings cache behavior.
   */
  useExperimentalMessageIdentifiers: false
};

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/actions/store.js
var __items = /* @__PURE__ */ new Map();
var ReadOnlyActionStore = class extends Enumerable {
  /**
   * Initializes a new instance of the {@link ReadOnlyActionStore}.
   */
  constructor() {
    super(__items);
  }
  /**
   * Gets the action with the specified identifier.
   * @param id Identifier of action to search for.
   * @returns The action, when present; otherwise `undefined`.
   */
  getActionById(id) {
    return __items.get(id);
  }
};
var ActionStore = class extends ReadOnlyActionStore {
  /**
   * Deletes the action from the store.
   * @param id The action's identifier.
   */
  delete(id) {
    __items.delete(id);
  }
  /**
   * Adds the action to the store.
   * @param action The action.
   */
  set(action2) {
    __items.set(action2.id, action2);
  }
};
var actionStore = new ActionStore();

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/events/application-event.js
var ApplicationEvent = class extends Event {
  /**
   * Monitored application that was launched/terminated.
   */
  application;
  /**
   * Initializes a new instance of the {@link ApplicationEvent} class.
   * @param source Source of the event, i.e. the original message from Stream Deck.
   */
  constructor(source) {
    super(source);
    this.application = source.payload.application;
  }
};

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/events/device-event.js
var DeviceEvent = class extends Event {
  device;
  /**
   * Initializes a new instance of the {@link DeviceEvent} class.
   * @param source Source of the event, i.e. the original message from Stream Deck.
   * @param device Device that event is associated with.
   */
  constructor(source, device) {
    super(source);
    this.device = device;
  }
};

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/events/deep-link-event.js
var DidReceiveDeepLinkEvent = class extends Event {
  /**
   * Deep-link URL routed from Stream Deck.
   */
  url;
  /**
   * Initializes a new instance of the {@link DidReceiveDeepLinkEvent} class.
   * @param source Source of the event, i.e. the original message from Stream Deck.
   */
  constructor(source) {
    super(source);
    this.url = new DeepLinkURL(source.payload.url);
  }
};
var PREFIX = "streamdeck://";
var DeepLinkURL = class _DeepLinkURL {
  /**
   * Fragment of the URL, with the number sign (#) omitted. For example, a URL of "/test#heading" would result in a {@link DeepLinkURL.fragment} of "heading".
   */
  fragment;
  /**
   * Original URL. For example, a URL of "/test?one=two#heading" would result in a {@link DeepLinkURL.href} of "/test?one=two#heading".
   */
  href;
  /**
   * Path of the URL; the full URL with the query and fragment omitted. For example, a URL of "/test?one=two#heading" would result in a {@link DeepLinkURL.path} of "/test".
   */
  path;
  /**
   * Query of the URL, with the question mark (?) omitted. For example, a URL of "/test?name=elgato&key=123" would result in a {@link DeepLinkURL.query} of "name=elgato&key=123".
   * See also {@link DeepLinkURL.queryParameters}.
   */
  query;
  /**
   * Query string parameters parsed from the URL. See also {@link DeepLinkURL.query}.
   */
  queryParameters;
  /**
   * Initializes a new instance of the {@link DeepLinkURL} class.
   * @param url URL of the deep-link, with the schema and authority omitted.
   */
  constructor(url2) {
    const refUrl = new URL(`${PREFIX}${url2}`);
    this.fragment = refUrl.hash.substring(1);
    this.href = refUrl.href.substring(PREFIX.length);
    this.path = _DeepLinkURL.parsePath(this.href);
    this.query = refUrl.search.substring(1);
    this.queryParameters = refUrl.searchParams;
  }
  /**
   * Parses the {@link DeepLinkURL.path} from the specified {@link href}.
   * @param href Partial URL that contains the path to parse.
   * @returns The path of the URL.
   */
  static parsePath(href) {
    const indexOf = (char) => {
      const index = href.indexOf(char);
      return index >= 0 ? index : href.length;
    };
    return href.substring(0, Math.min(indexOf("?"), indexOf("#")));
  }
};

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/events/global-settings-event.js
var DidReceiveGlobalSettingsEvent = class extends Event {
  /**
   * Settings associated with the event.
   */
  settings;
  /**
   * Initializes a new instance of the {@link DidReceiveGlobalSettingsEvent} class.
   * @param source Source of the event, i.e. the original message from Stream Deck.
   */
  constructor(source) {
    super(source);
    this.settings = source.payload.settings;
  }
};

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/events/ui-message-event.js
var SendToPluginEvent = class extends Event {
  action;
  /**
   * Payload sent from the property inspector.
   */
  payload;
  /**
   * Initializes a new instance of the {@link SendToPluginEvent} class.
   * @param action Action that raised the event.
   * @param source Source of the event, i.e. the original message from Stream Deck.
   */
  constructor(action2, source) {
    super(source);
    this.action = action2;
    this.payload = source.payload;
  }
};

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/validation.js
function requiresSDKVersion(minimumVersion, feature) {
  const sdkVersion = getSDKVersion();
  if (sdkVersion !== null && minimumVersion > sdkVersion) {
    throw new Error(`[ERR_NOT_SUPPORTED]: ${feature} requires manifest SDK version ${minimumVersion} or higher, but found version ${sdkVersion}; please update the "SDKVersion" in the plugin's manifest to ${minimumVersion} or higher.`);
  }
}
function requiresVersion(minimumVersion, streamDeckVersion, feature) {
  const required3 = {
    major: Math.floor(minimumVersion),
    minor: Number(minimumVersion.toString().split(".").at(1) ?? 0),
    // Account for JavaScript's floating point precision.
    patch: 0,
    build: 0
  };
  if (streamDeckVersion.compareTo(required3) === -1) {
    throw new Error(`[ERR_NOT_SUPPORTED]: ${feature} requires Stream Deck version ${required3.major}.${required3.minor} or higher, but current version is ${streamDeckVersion.major}.${streamDeckVersion.minor}; please update Stream Deck and the "Software.MinimumVersion" in the plugin's manifest to "${required3.major}.${required3.minor}" or higher.`);
  }
  const softwareMinimumVersion2 = getSoftwareMinimumVersion();
  if (softwareMinimumVersion2 !== null && softwareMinimumVersion2.compareTo(required3) === -1) {
    throw new Error(`[ERR_NOT_SUPPORTED]: ${feature} requires Stream Deck version ${required3.major}.${required3.minor} or higher; please update the "Software.MinimumVersion" in the plugin's manifest to "${required3.major}.${required3.minor}" or higher.`);
  }
}

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/settings.js
var settings = {
  /**
   * Available from Stream Deck 7.1; determines whether message identifiers should be sent when getting
   * action-instance or global settings.
   *
   * When `true`, the did-receive events associated with settings are only emitted when the action-instance
   * or global settings are changed in the property inspector.
   * @returns The value.
   */
  get useExperimentalMessageIdentifiers() {
    return actionConfig.useExperimentalMessageIdentifiers;
  },
  /**
   * Available from Stream Deck 7.1; determines whether message identifiers should be sent when getting
   * action-instance or global settings.
   *
   * When `true`, the did-receive events associated with settings are only emitted when the action-instance
   * or global settings are changed in the property inspector.
   */
  set useExperimentalMessageIdentifiers(value) {
    requiresVersion(7.1, connection.version, "Message identifiers");
    actionConfig.useExperimentalMessageIdentifiers = value;
  },
  /**
   * Gets the global settings associated with the plugin.
   * @template T The type of global settings associated with the plugin.
   * @returns Promise containing the plugin's global settings.
   */
  getGlobalSettings: () => {
    return new Promise((resolve) => {
      connection.once("didReceiveGlobalSettings", (ev) => resolve(ev.payload.settings));
      connection.send({
        event: "getGlobalSettings",
        context: connection.registrationParameters.pluginUUID,
        id: (0, import_node_crypto.randomUUID)()
      });
    });
  },
  /**
   * Occurs when the global settings are requested, or when the the global settings were updated in
   * the property inspector.
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that removes the listener.
   */
  onDidReceiveGlobalSettings: (listener) => {
    return connection.disposableOn("didReceiveGlobalSettings", (ev) => {
      if (settings.useExperimentalMessageIdentifiers && ev.id) {
        return;
      }
      listener(new DidReceiveGlobalSettingsEvent(ev));
    });
  },
  /**
   * Occurs when the settings associated with an action instance are requested, or when the the settings
   * were updated in the property inspector.
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that removes the listener.
   */
  onDidReceiveSettings: (listener) => {
    return connection.disposableOn("didReceiveSettings", (ev) => {
      if (settings.useExperimentalMessageIdentifiers && ev.id) {
        return;
      }
      const action2 = actionStore.getActionById(ev.context);
      if (action2) {
        listener(new ActionEvent(action2, ev));
      }
    });
  },
  /**
   * Sets the global settings associated the plugin; these settings are only available to this plugin,
   * and should be used to persist information securely.
   * @param settings Settings to save.
   * @example
   * streamDeck.settings.setGlobalSettings({
   *   apiKey,
   *   connectedDate: new Date()
   * })
   */
  setGlobalSettings: async (settings2) => {
    await connection.send({
      event: "setGlobalSettings",
      context: connection.registrationParameters.pluginUUID,
      payload: settings2
    });
  }
};

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/ui.js
var UIController = class {
  /**
   * Action associated with the current property inspector.
   */
  #action;
  /**
   * To overcome event races, the debounce counter keeps track of appear vs disappear events, ensuring
   * we only clear the current ui when an equal number of matching disappear events occur.
   */
  #appearanceStackCount = 0;
  /**
   * Initializes a new instance of the {@link UIController} class.
   */
  constructor() {
    this.onDidAppear((ev) => {
      if (this.#isCurrent(ev.action)) {
        this.#appearanceStackCount++;
      } else {
        this.#appearanceStackCount = 1;
        this.#action = ev.action;
      }
    });
    this.onDidDisappear((ev) => {
      if (this.#isCurrent(ev.action)) {
        this.#appearanceStackCount--;
        if (this.#appearanceStackCount <= 0) {
          this.#action = void 0;
        }
      }
    });
  }
  /**
   * Gets the action associated with the current property.
   * @returns The action; otherwise `undefined` when a property inspector is not visible.
   */
  get action() {
    return this.#action;
  }
  /**
   * Occurs when the property inspector associated with the action becomes visible, i.e. the user
   * selected an action in the Stream Deck application..
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onDidAppear(listener) {
    return connection.disposableOn("propertyInspectorDidAppear", (ev) => {
      const action2 = actionStore.getActionById(ev.context);
      if (action2) {
        listener(new ActionWithoutPayloadEvent(action2, ev));
      }
    });
  }
  /**
   * Occurs when the property inspector associated with the action disappears, i.e. the user unselected
   * the action in the Stream Deck application.
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onDidDisappear(listener) {
    return connection.disposableOn("propertyInspectorDidDisappear", (ev) => {
      const action2 = actionStore.getActionById(ev.context);
      if (action2) {
        listener(new ActionWithoutPayloadEvent(action2, ev));
      }
    });
  }
  /**
   * Occurs when a message was sent to the plugin _from_ the property inspector.
   * @template TPayload The type of the payload received from the property inspector.
   * @template TSettings The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onSendToPlugin(listener) {
    return connection.disposableOn("sendToPlugin", (ev) => {
      const action2 = actionStore.getActionById(ev.context);
      if (action2) {
        listener(new SendToPluginEvent(action2, ev));
      }
    });
  }
  /**
   * Sends the payload to the property inspector; the payload is only sent when the property inspector
   * is visible for an action provided by this plugin.
   * @param payload Payload to send.
   */
  async sendToPropertyInspector(payload) {
    if (this.#action) {
      await connection.send({
        event: "sendToPropertyInspector",
        context: this.#action.id,
        payload
      });
    }
  }
  /**
   * Determines whether the specified action is the action for the current property inspector.
   * @param action Action to check against.
   * @returns `true` when the actions are the same.
   */
  #isCurrent(action2) {
    return this.#action?.id === action2.id && this.#action?.manifestId === action2.manifestId && this.#action?.device?.id === action2.device.id;
  }
};
var ui = new UIController();

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/actions/action.js
var import_node_crypto2 = require("node:crypto");

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/actions/cache.js
var SettingsCache = class {
  /**
   * Underlying map of action ID to cached settings.
   */
  #entries = /* @__PURE__ */ new Map();
  /**
   * Removes the cached settings for the specified action.
   * @param id Action instance identifier.
   */
  delete(id) {
    this.#entries.delete(id);
  }
  /**
   * Gets the cached settings for the specified action.
   * @param id Action instance identifier.
   * @returns The cached settings when present; otherwise `undefined`.
   */
  get(id) {
    const settings2 = this.#entries.get(id);
    return settings2 !== void 0 ? structuredClone(settings2) : void 0;
  }
  /**
   * Sets the cached settings for the specified action.
   * @param id Action instance identifier.
   * @param settings The settings to cache.
   */
  set(id, settings2) {
    this.#entries.set(id, structuredClone(settings2));
  }
};
var settingsCache = new SettingsCache();

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/devices/store.js
var __items2 = /* @__PURE__ */ new Map();
var ReadOnlyDeviceStore = class extends Enumerable {
  /**
   * Initializes a new instance of the {@link ReadOnlyDeviceStore}.
   */
  constructor() {
    super(__items2);
  }
  /**
   * Gets the Stream Deck {@link Device} associated with the specified {@link deviceId}.
   * @param deviceId Identifier of the Stream Deck device.
   * @returns The Stream Deck device information; otherwise `undefined` if a device with the {@link deviceId} does not exist.
   */
  getDeviceById(deviceId) {
    return __items2.get(deviceId);
  }
};
var DeviceStore = class extends ReadOnlyDeviceStore {
  /**
   * Adds the device to the store.
   * @param device The device.
   */
  set(device) {
    __items2.set(device.id, device);
  }
};
var deviceStore = new DeviceStore();

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/actions/context.js
var ActionContext = class {
  /**
   * Device the action is associated with.
   */
  #device;
  /**
   * Source of the action.
   */
  #source;
  /**
   * Initializes a new instance of the {@link ActionContext} class.
   * @param source Source of the action.
   */
  constructor(source) {
    this.#source = source;
    const device = deviceStore.getDeviceById(source.device);
    if (!device) {
      throw new Error(`Failed to initialize action; device ${source.device} not found`);
    }
    this.#device = device;
  }
  /**
   * Type of the action.
   * - `Keypad` is a key.
   * - `Encoder` is a dial and portion of the touch strip.
   * @returns Controller type.
   */
  get controllerType() {
    return this.#source.payload.controller;
  }
  /**
   * Stream Deck device the action is positioned on.
   * @returns Stream Deck device.
   */
  get device() {
    return this.#device;
  }
  /**
   * Action instance identifier.
   * @returns Identifier.
   */
  get id() {
    return this.#source.context;
  }
  /**
   * Manifest identifier (UUID) for this action type.
   * @returns Manifest identifier.
   */
  get manifestId() {
    return this.#source.action;
  }
  /**
   * Converts this instance to a serializable object.
   * @returns The serializable object.
   */
  toJSON() {
    return {
      controllerType: this.controllerType,
      device: this.device,
      id: this.id,
      manifestId: this.manifestId
    };
  }
};

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/actions/action.js
var REQUEST_TIMEOUT = 15 * 1e3;
var Action = class extends ActionContext {
  /**
   * Gets the resources (files) associated with this action; these resources are embedded into the
   * action when it is exported, either individually, or as part of a profile.
   *
   * Available from Stream Deck 7.1.
   * @returns The resources.
   */
  async getResources() {
    requiresVersion(7.1, connection.version, "getResources");
    const res = await this.#fetch("getResources", "didReceiveResources");
    return res.payload.resources;
  }
  /**
   * Gets the settings associated this action instance.
   * @template U The type of settings associated with the action.D
   * @returns Promise containing the action instance's settings.
   */
  async getSettings() {
    if (actionConfig.useExperimentalMessageIdentifiers) {
      const cached2 = settingsCache.get(this.id);
      if (cached2 !== void 0) {
        logger.trace(JSON.stringify({
          event: "getSettings",
          context: this.id,
          source: "cache",
          settings: cached2
        }));
        return cached2;
      }
    }
    const res = await this.#fetch("getSettings", "didReceiveSettings");
    return res.payload.settings;
  }
  /**
   * Determines whether this instance is a dial.
   * @returns `true` when this instance is a dial; otherwise `false`.
   */
  isDial() {
    return this.controllerType === "Encoder";
  }
  /**
   * Determines whether this instance is a key.
   * @returns `true` when this instance is a key; otherwise `false`.
   */
  isKey() {
    return this.controllerType === "Keypad";
  }
  /**
   * Sets the resources (files) associated with this action; these resources are embedded into the
   * action when it is exported, either individually, or as part of a profile.
   *
   * Available from Stream Deck 7.1.
   * @example
   * action.setResources({
   *   fileOne: "c:\\hello-world.txt",
   *   anotherFile: "c:\\icon.png"
   * });
   * @param resources The resources as a map of file paths.
   * @returns `Promise` resolved when the resources are saved to Stream Deck.
   */
  setResources(resources) {
    requiresVersion(7.1, connection.version, "setResources");
    return connection.send({
      event: "setResources",
      context: this.id,
      payload: resources
    });
  }
  /**
   * Sets the settings associated with this action instance. Use in conjunction with {@link Action.getSettings}.
   * @param value Settings to persist.
   * @returns `Promise` resolved when the settings are sent to Stream Deck.
   */
  setSettings(value) {
    settingsCache.delete(this.id);
    return connection.send({
      event: "setSettings",
      context: this.id,
      payload: value
    });
  }
  /**
   * Temporarily shows an alert (i.e. warning), in the form of an exclamation mark in a yellow triangle, on this action instance. Used to provide visual feedback when an action failed.
   * @returns `Promise` resolved when the request to show an alert has been sent to Stream Deck.
   */
  showAlert() {
    return connection.send({
      event: "showAlert",
      context: this.id
    });
  }
  /**
   * Fetches information from Stream Deck by sending the command, and awaiting the event.
   * @param command Name of the event (command) to send.
   * @param event Name of the event to await.
   * @returns The payload from the received event.
   */
  async #fetch(command, event) {
    const { resolve, reject, promise: promise2 } = withResolvers();
    const timeoutId = setTimeout(() => {
      listener.dispose();
      reject("The request timed out");
    }, REQUEST_TIMEOUT);
    const listener = connection.disposableOn(event, (ev) => {
      if (ev.context == this.id) {
        clearTimeout(timeoutId);
        listener.dispose();
        resolve(ev);
      }
    });
    await connection.send({
      event: command,
      context: this.id,
      id: (0, import_node_crypto2.randomUUID)()
    });
    return promise2;
  }
};

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/actions/dial.js
var DialAction = class extends Action {
  /**
   * Private backing field for {@link DialAction.coordinates}.
   */
  #coordinates;
  /**
   * Initializes a new instance of the {@see DialAction} class.
   * @param source Source of the action.
   */
  constructor(source) {
    super(source);
    if (source.payload.controller !== "Encoder") {
      throw new Error("Unable to create DialAction; source event is not a Encoder");
    }
    this.#coordinates = Object.freeze(source.payload.coordinates);
  }
  /**
   * Coordinates of the dial.
   * @returns The coordinates.
   */
  get coordinates() {
    return this.#coordinates;
  }
  /**
   * Sets the feedback for the current layout associated with this action instance, allowing for the visual items to be updated. Layouts are a powerful way to provide dynamic information
   * to users, and can be assigned in the manifest, or dynamically via {@link Action.setFeedbackLayout}.
   *
   * The {@link feedback} payload defines which items within the layout will be updated, and are identified by their property name (defined as the `key` in the layout's definition).
   * The values can either by a complete new definition, a `string` for layout item types of `text` and `pixmap`, or a `number` for layout item types of `bar` and `gbar`.
   * @param feedback Object containing information about the layout items to be updated.
   * @returns `Promise` resolved when the request to set the {@link feedback} has been sent to Stream Deck.
   */
  setFeedback(feedback) {
    return connection.send({
      event: "setFeedback",
      context: this.id,
      payload: feedback
    });
  }
  /**
   * Sets the layout associated with this action instance. The layout must be either a built-in layout identifier, or path to a local layout JSON file within the plugin's folder.
   * Use in conjunction with {@link Action.setFeedback} to update the layout's current items' settings.
   * @param layout Name of a pre-defined layout, or relative path to a custom one.
   * @returns `Promise` resolved when the new layout has been sent to Stream Deck.
   */
  setFeedbackLayout(layout) {
    return connection.send({
      event: "setFeedbackLayout",
      context: this.id,
      payload: {
        layout
      }
    });
  }
  /**
   * Sets the {@link image} to be display for this action instance within Stream Deck app.
   *
   * NB: The image can only be set by the plugin when the the user has not specified a custom image.
   * @param image Image to display; this can be either a path to a local file within the plugin's folder, a base64 encoded `string` with the mime type declared (e.g. PNG, JPEG, etc.),
   * or an SVG `string`. When `undefined`, the image from the manifest will be used.
   * @returns `Promise` resolved when the request to set the {@link image} has been sent to Stream Deck.
   */
  setImage(image) {
    return connection.send({
      event: "setImage",
      context: this.id,
      payload: {
        image
      }
    });
  }
  /**
   * Sets the {@link title} displayed for this action instance.
   *
   * NB: The title can only be set by the plugin when the the user has not specified a custom title.
   * @param title Title to display.
   * @returns `Promise` resolved when the request to set the {@link title} has been sent to Stream Deck.
   */
  setTitle(title) {
    return this.setFeedback({ title });
  }
  /**
   * Sets the trigger (interaction) {@link descriptions} associated with this action instance. Descriptions are shown within the Stream Deck application, and informs the user what
   * will happen when they interact with the action, e.g. rotate, touch, etc. When {@link descriptions} is `undefined`, the descriptions will be reset to the values provided as part
   * of the manifest.
   *
   * NB: Applies to encoders (dials / touchscreens) found on Stream Deck + devices.
   * @param descriptions Descriptions that detail the action's interaction.
   * @returns `Promise` resolved when the request to set the {@link descriptions} has been sent to Stream Deck.
   */
  setTriggerDescription(descriptions) {
    return connection.send({
      event: "setTriggerDescription",
      context: this.id,
      payload: descriptions || {}
    });
  }
  /**
   * @inheritdoc
   */
  toJSON() {
    return {
      ...super.toJSON(),
      coordinates: this.coordinates
    };
  }
};

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/actions/key.js
var KeyAction = class extends Action {
  /**
   * Private backing field for {@link KeyAction.coordinates}.
   */
  #coordinates;
  /**
   * Source of the action.
   */
  #source;
  /**
   * Initializes a new instance of the {@see KeyAction} class.
   * @param source Source of the action.
   */
  constructor(source) {
    super(source);
    if (source.payload.controller !== "Keypad") {
      throw new Error("Unable to create KeyAction; source event is not a Keypad");
    }
    this.#coordinates = !source.payload.isInMultiAction ? Object.freeze(source.payload.coordinates) : void 0;
    this.#source = source;
  }
  /**
   * Coordinates of the key; otherwise `undefined` when the action is part of a multi-action.
   * @returns The coordinates.
   */
  get coordinates() {
    return this.#coordinates;
  }
  /**
   * Determines whether the key is part of a multi-action.
   * @returns `true` when in a multi-action; otherwise `false`.
   */
  isInMultiAction() {
    return this.#source.payload.isInMultiAction;
  }
  /**
   * Sets the {@link image} to be display for this action instance.
   *
   * NB: The image can only be set by the plugin when the the user has not specified a custom image.
   * @param image Image to display; this can be either a path to a local file within the plugin's folder, a base64 encoded `string` with the mime type declared (e.g. PNG, JPEG, etc.),
   * or an SVG `string`. When `undefined`, the image from the manifest will be used.
   * @param options Additional options that define where and how the image should be rendered.
   * @returns `Promise` resolved when the request to set the {@link image} has been sent to Stream Deck.
   */
  setImage(image, options) {
    return connection.send({
      event: "setImage",
      context: this.id,
      payload: {
        image,
        ...options
      }
    });
  }
  /**
   * Sets the current {@link state} of this action instance; only applies to actions that have multiple states defined within the manifest.
   * @param state State to set; this be either 0, or 1.
   * @returns `Promise` resolved when the request to set the state of an action instance has been sent to Stream Deck.
   */
  setState(state) {
    return connection.send({
      event: "setState",
      context: this.id,
      payload: {
        state
      }
    });
  }
  /**
   * Sets the {@link title} displayed for this action instance.
   *
   * NB: The title can only be set by the plugin when the the user has not specified a custom title.
   * @param title Title to display; when `undefined` the title within the manifest will be used.
   * @param options Additional options that define where and how the title should be rendered.
   * @returns `Promise` resolved when the request to set the {@link title} has been sent to Stream Deck.
   */
  setTitle(title, options) {
    return connection.send({
      event: "setTitle",
      context: this.id,
      payload: {
        title,
        ...options
      }
    });
  }
  /**
   * Temporarily shows an "OK" (i.e. success), in the form of a check-mark in a green circle, on this action instance. Used to provide visual feedback when an action successfully
   * executed.
   * @returns `Promise` resolved when the request to show an "OK" has been sent to Stream Deck.
   */
  showOk() {
    return connection.send({
      event: "showOk",
      context: this.id
    });
  }
  /**
   * @inheritdoc
   */
  toJSON() {
    return {
      ...super.toJSON(),
      coordinates: this.coordinates,
      isInMultiAction: this.isInMultiAction()
    };
  }
};

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/actions/service.js
var manifest2 = new Lazy(() => getManifest());
var ActionService = class extends ReadOnlyActionStore {
  /**
   * Initializes a new instance of the {@link ActionService} class.
   */
  constructor() {
    super();
    connection.prependListener("willAppear", (ev) => {
      const action2 = ev.payload.controller === "Encoder" ? new DialAction(ev) : new KeyAction(ev);
      actionStore.set(action2);
      if (actionConfig.useExperimentalMessageIdentifiers) {
        settingsCache.set(ev.context, ev.payload.settings);
      }
    });
    connection.prependListener("didReceiveSettings", (ev) => {
      if (actionConfig.useExperimentalMessageIdentifiers) {
        settingsCache.set(ev.context, ev.payload.settings);
      }
    });
    connection.prependListener("willDisappear", (ev) => {
      actionStore.delete(ev.context);
      settingsCache.delete(ev.context);
    });
  }
  /**
   * Occurs when the user presses a dial (Stream Deck +).
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onDialDown(listener) {
    return connection.disposableOn("dialDown", (ev) => {
      const action2 = actionStore.getActionById(ev.context);
      if (action2?.isDial()) {
        listener(new ActionEvent(action2, ev));
      }
    });
  }
  /**
   * Occurs when the user rotates a dial (Stream Deck +).
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onDialRotate(listener) {
    return connection.disposableOn("dialRotate", (ev) => {
      const action2 = actionStore.getActionById(ev.context);
      if (action2?.isDial()) {
        listener(new ActionEvent(action2, ev));
      }
    });
  }
  /**
   * Occurs when the user releases a pressed dial (Stream Deck +).
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onDialUp(listener) {
    return connection.disposableOn("dialUp", (ev) => {
      const action2 = actionStore.getActionById(ev.context);
      if (action2?.isDial()) {
        listener(new ActionEvent(action2, ev));
      }
    });
  }
  /**
   * Occurs when the resources were updated within the property inspector.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onDidReceiveResources(listener) {
    return connection.disposableOn("didReceiveResources", (ev) => {
      if (ev.id !== void 0) {
        return;
      }
      const action2 = actionStore.getActionById(ev.context);
      if (action2) {
        listener(new ActionEvent(action2, ev));
      }
    });
  }
  /**
   * Occurs when the user presses a action down.
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onKeyDown(listener) {
    return connection.disposableOn("keyDown", (ev) => {
      const action2 = actionStore.getActionById(ev.context);
      if (action2?.isKey()) {
        listener(new ActionEvent(action2, ev));
      }
    });
  }
  /**
   * Occurs when the user releases a pressed action.
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onKeyUp(listener) {
    return connection.disposableOn("keyUp", (ev) => {
      const action2 = actionStore.getActionById(ev.context);
      if (action2?.isKey()) {
        listener(new ActionEvent(action2, ev));
      }
    });
  }
  /**
   * Occurs when the user updates an action's title settings in the Stream Deck application. See also {@link Action.setTitle}.
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onTitleParametersDidChange(listener) {
    return connection.disposableOn("titleParametersDidChange", (ev) => {
      const action2 = actionStore.getActionById(ev.context);
      if (action2) {
        listener(new ActionEvent(action2, ev));
      }
    });
  }
  /**
   * Occurs when the user taps the touchscreen (Stream Deck +).
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onTouchTap(listener) {
    return connection.disposableOn("touchTap", (ev) => {
      const action2 = actionStore.getActionById(ev.context);
      if (action2?.isDial()) {
        listener(new ActionEvent(action2, ev));
      }
    });
  }
  /**
   * Occurs when an action appears on the Stream Deck due to the user navigating to another page, profile, folder, etc. This also occurs during startup if the action is on the "front
   * page". An action refers to _all_ types of actions, e.g. keys, dials,
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onWillAppear(listener) {
    return connection.disposableOn("willAppear", (ev) => {
      const action2 = actionStore.getActionById(ev.context);
      if (action2) {
        listener(new ActionEvent(action2, ev));
      }
    });
  }
  /**
   * Occurs when an action disappears from the Stream Deck due to the user navigating to another page, profile, folder, etc. An action refers to _all_ types of actions, e.g. keys,
   * dials, touchscreens, pedals, etc.
   * @template T The type of settings associated with the action.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onWillDisappear(listener) {
    return connection.disposableOn("willDisappear", (ev) => listener(new ActionEvent(new ActionContext(ev), ev)));
  }
  /**
   * Registers the action with the Stream Deck, routing all events associated with the {@link SingletonAction.manifestId} to the specified {@link action}.
   * @param action The action to register.
   * @example
   * ＠action({ UUID: "com.elgato.test.action" })
   * class MyCustomAction extends SingletonAction {
   *     export function onKeyDown(ev: KeyDownEvent) {
   *         // Do some awesome thing.
   *     }
   * }
   *
   * streamDeck.actions.registerAction(new MyCustomAction());
   */
  registerAction(action2) {
    if (action2.manifestId === void 0) {
      throw new Error("The action's manifestId cannot be undefined.");
    }
    if (manifest2.value !== null && !manifest2.value.Actions.some((a) => a.UUID === action2.manifestId)) {
      throw new Error(`The action's manifestId was not found within the manifest: ${action2.manifestId}`);
    }
    const { manifestId } = action2;
    const route = (fn, listener) => {
      const boundedListener = listener?.bind(action2);
      if (boundedListener === void 0) {
        return;
      }
      fn.bind(action2)(async (ev) => {
        if (ev.action.manifestId == manifestId) {
          await boundedListener(ev);
        }
      });
    };
    route(this.onDialDown, action2.onDialDown);
    route(this.onDialUp, action2.onDialUp);
    route(this.onDialRotate, action2.onDialRotate);
    route(ui.onSendToPlugin, action2.onSendToPlugin);
    route(this.onDidReceiveResources, action2.onDidReceiveResources);
    route(settings.onDidReceiveSettings, action2.onDidReceiveSettings);
    route(this.onKeyDown, action2.onKeyDown);
    route(this.onKeyUp, action2.onKeyUp);
    route(ui.onDidAppear, action2.onPropertyInspectorDidAppear);
    route(ui.onDidDisappear, action2.onPropertyInspectorDidDisappear);
    route(this.onTitleParametersDidChange, action2.onTitleParametersDidChange);
    route(this.onTouchTap, action2.onTouchTap);
    route(this.onWillAppear, action2.onWillAppear);
    route(this.onWillDisappear, action2.onWillDisappear);
  }
};
var actionService = new ActionService();

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/devices/device.js
var Device = class {
  /**
   * Private backing field for {@link Device.isConnected}.
   */
  #isConnected = false;
  /**
   * Private backing field for the device's information.
   */
  #info;
  /**
   * Unique identifier of the device.
   */
  id;
  /**
   * Initializes a new instance of the {@link Device} class.
   * @param id Device identifier.
   * @param info Information about the device.
   * @param isConnected Determines whether the device is connected.
   */
  constructor(id, info, isConnected) {
    this.id = id;
    this.#info = info;
    this.#isConnected = isConnected;
    connection.prependListener("deviceDidConnect", (ev) => {
      if (ev.device === this.id) {
        this.#info = ev.deviceInfo;
        this.#isConnected = true;
      }
    });
    connection.prependListener("deviceDidChange", (ev) => {
      if (ev.device === this.id) {
        this.#info = ev.deviceInfo;
      }
    });
    connection.prependListener("deviceDidDisconnect", (ev) => {
      if (ev.device === this.id) {
        this.#isConnected = false;
      }
    });
  }
  /**
   * Actions currently visible on the device.
   * @returns Collection of visible actions.
   */
  get actions() {
    return actionStore.filter((a) => a.device.id === this.id);
  }
  /**
   * Determines whether the device is currently connected.
   * @returns `true` when the device is connected; otherwise `false`.
   */
  get isConnected() {
    return this.#isConnected;
  }
  /**
   * Name of the device, as specified by the user in the Stream Deck application.
   * @returns Name of the device.
   */
  get name() {
    return this.#info.name;
  }
  /**
   * Number of action slots, excluding dials / touchscreens, available to the device.
   * @returns Size of the device.
   */
  get size() {
    return this.#info.size;
  }
  /**
   * Type of the device that was connected, e.g. Stream Deck +, Stream Deck Pedal, etc. See {@link DeviceType}.
   * @returns Type of the device.
   */
  get type() {
    return this.#info.type;
  }
};

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/devices/service.js
var DeviceService = class extends ReadOnlyDeviceStore {
  /**
   * Initializes a new instance of the {@link DeviceService}.
   */
  constructor() {
    super();
    connection.once("connected", (info) => {
      info.devices.forEach((dev) => deviceStore.set(new Device(dev.id, dev, false)));
    });
    connection.on("deviceDidConnect", ({ device: id, deviceInfo }) => {
      if (!deviceStore.getDeviceById(id)) {
        deviceStore.set(new Device(id, deviceInfo, true));
      }
    });
    connection.on("deviceDidChange", ({ device: id, deviceInfo }) => {
      if (!deviceStore.getDeviceById(id)) {
        deviceStore.set(new Device(id, deviceInfo, false));
      }
    });
  }
  /**
   * Occurs when a Stream Deck device changed, for example its name or size.
   *
   * Available from Stream Deck 7.0.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onDeviceDidChange(listener) {
    requiresVersion(7, connection.version, "onDeviceDidChange");
    return connection.disposableOn("deviceDidChange", (ev) => listener(new DeviceEvent(ev, this.getDeviceById(ev.device))));
  }
  /**
   * Occurs when a Stream Deck device is connected. See also {@link DeviceService.onDeviceDidConnect}.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onDeviceDidConnect(listener) {
    return connection.disposableOn("deviceDidConnect", (ev) => listener(new DeviceEvent(ev, this.getDeviceById(ev.device))));
  }
  /**
   * Occurs when a Stream Deck device is disconnected. See also {@link DeviceService.onDeviceDidDisconnect}.
   * @param listener Function to be invoked when the event occurs.
   * @returns A disposable that, when disposed, removes the listener.
   */
  onDeviceDidDisconnect(listener) {
    return connection.disposableOn("deviceDidDisconnect", (ev) => listener(new DeviceEvent(ev, this.getDeviceById(ev.device))));
  }
};
var deviceService = new DeviceService();

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/i18n.js
var import_node_fs3 = __toESM(require("node:fs"), 1);
var import_node_path5 = __toESM(require("node:path"), 1);
function fileSystemLocaleProvider(language) {
  const filePath = import_node_path5.default.join(process.cwd(), `${language}.json`);
  if (!import_node_fs3.default.existsSync(filePath)) {
    return null;
  }
  try {
    const contents = import_node_fs3.default.readFileSync(filePath, { flag: "r" })?.toString();
    return parseLocalizations(contents);
  } catch (err) {
    logger.error(`Failed to load translations from ${filePath}`, err);
    return null;
  }
}
function parseLocalizations(contents) {
  const json2 = JSON.parse(contents);
  if (json2 !== void 0 && json2 !== null && typeof json2 === "object" && "Localization" in json2) {
    return json2["Localization"];
  }
  throw new TypeError(`Translations must be a JSON object nested under a property named "Localization"`);
}

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/profiles.js
var profiles_exports = {};
__export(profiles_exports, {
  switchToProfile: () => switchToProfile
});
function switchToProfile(deviceId, profile, page) {
  if (page !== void 0) {
    requiresVersion(6.5, connection.version, "Switching to a profile page");
  }
  return connection.send({
    event: "switchToProfile",
    context: connection.registrationParameters.pluginUUID,
    device: deviceId,
    payload: {
      page,
      profile
    }
  });
}

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/system.js
var system_exports = {};
__export(system_exports, {
  getSecrets: () => getSecrets,
  onApplicationDidLaunch: () => onApplicationDidLaunch,
  onApplicationDidTerminate: () => onApplicationDidTerminate,
  onDidReceiveDeepLink: () => onDidReceiveDeepLink,
  onSystemDidWakeUp: () => onSystemDidWakeUp,
  openUrl: () => openUrl
});
function onApplicationDidLaunch(listener) {
  return connection.disposableOn("applicationDidLaunch", (ev) => listener(new ApplicationEvent(ev)));
}
function onApplicationDidTerminate(listener) {
  return connection.disposableOn("applicationDidTerminate", (ev) => listener(new ApplicationEvent(ev)));
}
function onDidReceiveDeepLink(listener) {
  requiresVersion(6.5, connection.version, "Receiving deep-link messages");
  return connection.disposableOn("didReceiveDeepLink", (ev) => listener(new DidReceiveDeepLinkEvent(ev)));
}
function onSystemDidWakeUp(listener) {
  return connection.disposableOn("systemDidWakeUp", (ev) => listener(new Event(ev)));
}
function openUrl(url2) {
  return connection.send({
    event: "openUrl",
    payload: {
      url: url2
    }
  });
}
function getSecrets() {
  requiresVersion(6.9, connection.version, "Secrets");
  requiresSDKVersion(3, "Secrets");
  return new Promise((resolve) => {
    connection.once("didReceiveSecrets", (ev) => resolve(ev.payload.secrets));
    connection.send({
      event: "getSecrets",
      context: connection.registrationParameters.pluginUUID
    });
  });
}

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/actions/decorators.js
function action(definition) {
  const manifestId = definition.UUID;
  return function(target, context) {
    return class extends target {
      /**
       * The universally-unique value that identifies the action within the manifest.
       */
      manifestId = manifestId;
    };
  };
}

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/actions/singleton-action.js
var SingletonAction = class {
  /**
   * The universally-unique value that identifies the action within the manifest.
   */
  manifestId;
  /**
   * Gets the visible actions with the `manifestId` that match this instance's.
   * @returns The visible actions.
   */
  get actions() {
    return actionStore.filter((a) => a.manifestId === this.manifestId);
  }
};

// node_modules/.pnpm/@elgato+streamdeck@2.1.0/node_modules/@elgato/streamdeck/dist/plugin/index.js
var i18n;
var streamDeck = {
  /**
   * Namespace for event listeners and functionality relating to Stream Deck actions.
   * @returns Actions namespace.
   */
  get actions() {
    return actionService;
  },
  /**
   * Namespace for interacting with Stream Deck devices.
   * @returns Devices namespace.
   */
  get devices() {
    return deviceService;
  },
  /**
   * Internalization provider, responsible for managing localizations and translating resources.
   * @returns Internalization provider.
   */
  get i18n() {
    return i18n ??= new I18nProvider(this.info.application.language, fileSystemLocaleProvider);
  },
  /**
   * Registration and application information provided by Stream Deck during initialization.
   * @returns Registration information.
   */
  get info() {
    return connection.registrationParameters.info;
  },
  /**
   * Logger responsible for capturing log messages.
   * @returns The logger.
   */
  get logger() {
    return logger;
  },
  /**
   * Namespace for Stream Deck profiles.
   * @returns Profiles namespace.
   */
  get profiles() {
    return profiles_exports;
  },
  /**
   * Namespace for persisting settings within Stream Deck.
   * @returns Settings namespace.
   */
  get settings() {
    return settings;
  },
  /**
   * Namespace for interacting with, and receiving events from, the system the plugin is running on.
   * @returns System namespace.
   */
  get system() {
    return system_exports;
  },
  /**
   * Namespace for interacting with UI (property inspector) associated with the plugin.
   * @returns UI namespace.
   */
  get ui() {
    return ui;
  },
  /**
   * Connects the plugin to the Stream Deck.
   * @returns A promise resolved when a connection has been established.
   */
  connect() {
    return connection.connect();
  }
};
var plugin_default = streamDeck;

// src/actions/codex-key.ts
var import_node_buffer = require("node:buffer");

// src/utils/usage-palettes.ts
var USAGE_PALETTES = [
  { id: "emerald", name: "Emerald", accent: "#34D399", secondary: "#38BDF8", accentBright: "#6EE7B7", track: "#1E2A28", text: "#ECFDF5", muted: "#7FB7A4", background: "#050807", warning: "#F87171" },
  { id: "azure", name: "Azure", accent: "#38BDF8", secondary: "#A78BFA", accentBright: "#7DD3FC", track: "#1B2733", text: "#ECFAFF", muted: "#7FA8C4", background: "#050708", warning: "#F87171" },
  { id: "violet", name: "Violet", accent: "#A78BFA", secondary: "#FB7185", accentBright: "#C4B5FD", track: "#241E33", text: "#F5F0FF", muted: "#A18FC4", background: "#070509", warning: "#F87171" },
  { id: "amber", name: "Amber", accent: "#FBBF24", secondary: "#F97316", accentBright: "#FCD34D", track: "#2A2410", text: "#FFF8E6", muted: "#C2A86A", background: "#080603", warning: "#FB7185" },
  { id: "rose", name: "Rose", accent: "#FB7185", secondary: "#A78BFA", accentBright: "#FDA4AF", track: "#2D1B20", text: "#FFF0F2", muted: "#C48F98", background: "#080405", warning: "#F43F5E" },
  { id: "teal", name: "Teal", accent: "#2DD4BF", secondary: "#34D399", accentBright: "#5EEAD4", track: "#16282A", text: "#ECFFFC", muted: "#79B6B0", background: "#040807", warning: "#F87171" },
  { id: "gold", name: "Gold", accent: "#D4A338", secondary: "#38BDF8", accentBright: "#FFE9A6", track: "#2A2410", text: "#F8F1E2", muted: "#A88947", background: "#060504", warning: "#F87171" },
  { id: "slate", name: "Slate", accent: "#94A3B8", secondary: "#FBBF24", accentBright: "#CBD5E1", track: "#1E232B", text: "#F1F5F9", muted: "#8A94A3", background: "#06070A", warning: "#F87171" },
  { id: "ice-silver", name: "Ice Silver", accent: "#e8ecef", secondary: "#bfd7ea", accentBright: "#ffffff", track: "#1B2228", text: "#ECF1F5", muted: "#7A8A96", background: "#050608", warning: "#F87171" },
  { id: "blue-cyan", name: "Blue Cyan", accent: "#28e3ff", secondary: "#94a9ff", accentBright: "#80eeff", track: "#122a33", text: "#e8fcff", muted: "#7296a8", background: "#05080a", warning: "#F87171" },
  { id: "cyan-lime", name: "Cyan Lime", accent: "#39ff14", secondary: "#00f3ff", accentBright: "#8cff73", track: "#152b12", text: "#edffea", muted: "#72a36b", background: "#050804", warning: "#F87171" },
  { id: "peach-orange", name: "Peach Orange", accent: "#ff8a2a", secondary: "#ffc09b", accentBright: "#ffb680", track: "#331c0d", text: "#fff0e6", muted: "#b38264", background: "#080503", warning: "#F87171" }
];
function getUsagePalette(id) {
  return USAGE_PALETTES.find((palette) => palette.id === id) || USAGE_PALETTES[0];
}

// src/utils/codex-usage-settings.ts
var DEFAULT_CODEX_USAGE_SETTINGS = {
  accentPalette: "emerald",
  style: "ring",
  showResetTimer: true,
  showTokens: false,
  codexHome: "",
  metric: "remaining"
};
var STYLES = ["ring", "vertical", "horizontal"];
var METRICS = ["remaining", "used"];
function boolSetting(value, fallback) {
  if (typeof value === "undefined") return fallback;
  return String(value) === "true";
}
function isAccent(value) {
  return USAGE_PALETTES.some((palette) => palette.id === value);
}
function isStyle(value) {
  return STYLES.includes(value);
}
function isMetric(value) {
  return METRICS.includes(value);
}
function normalizeCodexUsageSettings(settings2 = {}) {
  return {
    accentPalette: isAccent(settings2.accentPalette) ? settings2.accentPalette : DEFAULT_CODEX_USAGE_SETTINGS.accentPalette,
    style: isStyle(settings2.style) ? settings2.style : DEFAULT_CODEX_USAGE_SETTINGS.style,
    showResetTimer: boolSetting(settings2.showResetTimer, DEFAULT_CODEX_USAGE_SETTINGS.showResetTimer),
    showTokens: boolSetting(settings2.showTokens, DEFAULT_CODEX_USAGE_SETTINGS.showTokens),
    codexHome: typeof settings2.codexHome === "string" ? settings2.codexHome : DEFAULT_CODEX_USAGE_SETTINGS.codexHome,
    metric: isMetric(settings2.metric) ? settings2.metric : DEFAULT_CODEX_USAGE_SETTINGS.metric
  };
}
function nextStyle(style) {
  const index = Math.max(0, STYLES.indexOf(style));
  return STYLES[(index + 1) % STYLES.length];
}

// src/utils/codex-usage-api.ts
var import_node_fs5 = __toESM(require("node:fs"), 1);
var import_node_path7 = __toESM(require("node:path"), 1);
var import_node_os2 = __toESM(require("node:os"), 1);

// src/utils/usage-types.ts
function metricPercent(remainingPercent, metric) {
  const used = Math.min(100, Math.max(0, 100 - remainingPercent));
  return metric === "used" ? used : remainingPercent;
}
function metricLabel(metric) {
  return metric === "used" ? "USED" : "LEFT";
}
var FIVE_HOUR_MAX_MINUTES = 360;
function makeRateWindow(usedPercent, windowMinutes, resetsAtMs) {
  const used = Math.min(100, Math.max(0, usedPercent));
  return {
    usedPercent: used,
    remainingPercent: Math.max(0, 100 - used),
    windowMinutes,
    resetsAt: resetsAtMs
  };
}
function assignWindow(usage, window) {
  if (window.windowMinutes > 0 && window.windowMinutes <= FIVE_HOUR_MAX_MINUTES) {
    usage.fiveHour = window;
  } else {
    usage.weekly = window;
  }
}

// src/utils/usage-store.ts
var import_node_fs4 = __toESM(require("node:fs"), 1);
var import_node_path6 = __toESM(require("node:path"), 1);
var import_node_os = __toESM(require("node:os"), 1);
function createUsageStore(config2) {
  const {
    label,
    ttlMs,
    fetch,
    hasData = () => true,
    errorValue,
    errorRetryMs,
    persistFile,
    seedDelayMs = 100
  } = config2;
  const cacheFile = persistFile ? import_node_path6.default.join(import_node_os.default.tmpdir(), persistFile) : null;
  const listeners = /* @__PURE__ */ new Set();
  let cache = null;
  let fetching = false;
  let retryTimer = null;
  let lastArg = void 0;
  function setCache(data) {
    cache = { data, cachedAt: Date.now() };
    if (cacheFile && hasData(data)) {
      try {
        import_node_fs4.default.writeFileSync(cacheFile, JSON.stringify(data));
      } catch {
      }
    }
  }
  function scheduleRetry() {
    if (!errorRetryMs) return;
    if (cache && hasData(cache.data)) {
      if (retryTimer) {
        clearTimeout(retryTimer);
        retryTimer = null;
      }
      return;
    }
    if (retryTimer) return;
    retryTimer = setTimeout(() => {
      retryTimer = null;
      refresh(lastArg, false);
    }, errorRetryMs);
  }
  function refresh(arg, force) {
    lastArg = arg;
    if (fetching && !force) return;
    fetching = true;
    Promise.resolve().then(() => fetch(arg)).then(setCache).catch((err) => {
      plugin_default.logger.error(`${label} usage refresh failed: ${err}`);
      if (!cache && errorValue) setCache(errorValue());
    }).finally(() => {
      fetching = false;
      for (const cb of listeners) cb();
      scheduleRetry();
    });
  }
  function get2(arg) {
    lastArg = arg;
    if (!cache || Date.now() - cache.cachedAt >= ttlMs) refresh(arg, false);
    return cache ? cache.data : null;
  }
  function refreshNow(arg) {
    refresh(arg, true);
    return cache ? cache.data : null;
  }
  if (cacheFile) {
    try {
      const data = JSON.parse(import_node_fs4.default.readFileSync(cacheFile, "utf8"));
      if (data && hasData(data)) cache = { data, cachedAt: 0 };
    } catch {
    }
  }
  setTimeout(() => refresh(lastArg, true), seedDelayMs);
  return {
    get: get2,
    refreshNow,
    onUpdated: (cb) => {
      listeners.add(cb);
    }
  };
}

// src/utils/codex-usage-api.ts
var store = createUsageStore({
  label: "Codex",
  ttlMs: 10 * 1e3,
  fetch: (codexHome) => readCodexUsage(codexHome)
});
var onCodexUsageUpdated = store.onUpdated;
var getCodexUsage = (codexHome) => store.get(codexHome);
var refreshCodexUsageNow = (codexHome) => store.refreshNow(codexHome);
function resolveCodexHome(override) {
  if (override && override.trim()) return expandHome(override.trim());
  if (process.env.CODEX_HOME && process.env.CODEX_HOME.trim()) return process.env.CODEX_HOME.trim();
  return import_node_path7.default.join(import_node_os2.default.homedir(), ".codex");
}
function expandHome(p) {
  if (p === "~") return import_node_os2.default.homedir();
  if (p.startsWith("~/")) return import_node_path7.default.join(import_node_os2.default.homedir(), p.slice(2));
  return p;
}
var CODEX_SCAN_FILES = 8;
function readCodexUsage(codexHome) {
  const home = resolveCodexHome(codexHome);
  const sqliteUsage = readCodexUsageFromSqliteLogs(home);
  const sessionsDir = import_node_path7.default.join(home, "sessions");
  let jsonlBest = null;
  for (const file2 of newestSessionFiles(sessionsDir, CODEX_SCAN_FILES)) {
    const usage = parseSessionFile(file2);
    if (!usage || !usage.fiveHour && !usage.weekly) continue;
    if (!jsonlBest || usage.updatedAt > jsonlBest.updatedAt) jsonlBest = usage;
  }
  if (sqliteUsage && jsonlBest) {
    return sqliteUsage.updatedAt >= jsonlBest.updatedAt ? sqliteUsage : jsonlBest;
  }
  return sqliteUsage ?? jsonlBest ?? { updatedAt: 0, source: "none", note: "Run Codex once" };
}
function newestSessionFiles(dir, limit) {
  const found = [];
  const walk = (current, depth) => {
    if (depth > 6) return;
    let entries;
    try {
      entries = import_node_fs5.default.readdirSync(current, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      const full = import_node_path7.default.join(current, entry.name);
      if (entry.isDirectory()) {
        walk(full, depth + 1);
      } else if (entry.isFile() && entry.name.endsWith(".jsonl")) {
        try {
          found.push({ file: full, mtime: import_node_fs5.default.statSync(full).mtimeMs });
        } catch {
        }
      }
    }
  };
  walk(dir, 0);
  found.sort((a, b) => b.mtime - a.mtime);
  return found.slice(0, limit).map((entry) => entry.file);
}
var SQLITE_SCAN_BYTES = 4 * 1024 * 1024;
var RATE_LIMIT_EVENT_MARKER = '"type":"codex.rate_limits"';
function readCodexUsageFromSqliteLogs(home) {
  const sqliteDir = import_node_path7.default.join(home, "sqlite");
  const candidates = [
    import_node_path7.default.join(sqliteDir, "logs_2.sqlite-wal"),
    import_node_path7.default.join(sqliteDir, "logs_2.sqlite"),
    import_node_path7.default.join(home, "logs_2.sqlite-wal"),
    import_node_path7.default.join(home, "logs_2.sqlite")
  ];
  let best = null;
  for (const filePath of candidates) {
    const result = extractRateLimitsFromBinary(filePath);
    if (result && (!best || result.updatedAt > best.updatedAt)) {
      best = result;
    }
  }
  return best;
}
function extractRateLimitsFromBinary(filePath) {
  let buf;
  let fileMtimeMs = 0;
  try {
    const stat = import_node_fs5.default.statSync(filePath);
    if (!stat.isFile() || stat.size === 0) return null;
    fileMtimeMs = stat.mtimeMs;
    const scanBytes = Math.min(stat.size, SQLITE_SCAN_BYTES);
    const offset = stat.size - scanBytes;
    buf = Buffer.alloc(scanBytes);
    const fd = import_node_fs5.default.openSync(filePath, "r");
    try {
      const read = import_node_fs5.default.readSync(fd, buf, 0, scanBytes, offset);
      if (read < scanBytes) buf = buf.subarray(0, read);
    } finally {
      import_node_fs5.default.closeSync(fd);
    }
  } catch {
    return null;
  }
  const latin1 = buf.toString("latin1");
  let searchPos = 0;
  let best = null;
  while (true) {
    const markerIdx = latin1.indexOf(RATE_LIMIT_EVENT_MARKER, searchPos);
    if (markerIdx === -1) break;
    searchPos = markerIdx + RATE_LIMIT_EVENT_MARKER.length;
    const eventStart = findJsonObjectStart(latin1, markerIdx);
    if (eventStart < 0) continue;
    const chunkSize = Math.min(buf.length - eventStart, 8192);
    const chunk = buf.subarray(eventStart, eventStart + chunkSize).toString("utf8");
    const eventJson = extractBalancedJson(chunk);
    if (!eventJson) continue;
    let event;
    try {
      event = JSON.parse(eventJson);
    } catch {
      continue;
    }
    if (!event || typeof event !== "object") continue;
    const eventObj = event;
    if (eventObj.type !== "codex.rate_limits") continue;
    const rateLimits = eventObj.rate_limits ?? eventObj.rateLimits;
    if (!rateLimits || typeof rateLimits !== "object") continue;
    const rlObj = rateLimits;
    const snapshotTime = deriveRateLimitsTimestamp(rlObj, fileMtimeMs || Date.now());
    const snapshot = { updatedAt: snapshotTime, source: "sqlite" };
    for (const raw of [rlObj.primary, rlObj.secondary]) {
      const w = toRateWindow(raw, snapshot.updatedAt);
      if (w) assignWindow(snapshot, w);
    }
    if ((snapshot.fiveHour || snapshot.weekly) && snapshot.updatedAt >= (best?.updatedAt ?? 0)) {
      best = snapshot;
    }
  }
  return best;
}
function findJsonObjectStart(text, markerIdx) {
  let pos = markerIdx - 1;
  while (pos >= 0 && /\s/.test(text[pos])) pos--;
  return text[pos] === "{" ? pos : -1;
}
function deriveRateLimitsTimestamp(rateLimits, fallbackMs) {
  let best = 0;
  for (const raw of [rateLimits.primary, rateLimits.secondary]) {
    if (!raw || typeof raw !== "object") continue;
    const obj = raw;
    const resetsAtRaw = num(obj.resets_at ?? obj.resetsAt ?? obj.reset_at);
    const resetsInSeconds = num(obj.resets_in_seconds ?? obj.resetsInSeconds ?? obj.reset_after_seconds);
    if (resetsAtRaw === void 0 || resetsInSeconds === void 0) continue;
    const resetsAtMs = resetsAtRaw > 1e12 ? resetsAtRaw : resetsAtRaw * 1e3;
    best = Math.max(best, resetsAtMs - resetsInSeconds * 1e3);
  }
  return best || fallbackMs;
}
function extractBalancedJson(text) {
  if (text[0] !== "{") return null;
  let depth = 0;
  let inStr = false;
  let esc4 = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (esc4) {
      esc4 = false;
      continue;
    }
    if (inStr) {
      if (c === "\\") esc4 = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') {
      inStr = true;
      continue;
    }
    if (c === "{") depth++;
    else if (c === "}") {
      if (--depth === 0) return text.slice(0, i + 1);
    }
  }
  return null;
}
function parseSessionFile(file2) {
  let content;
  try {
    content = import_node_fs5.default.readFileSync(file2, "utf8");
  } catch {
    return null;
  }
  let result = null;
  const lines = content.split("\n");
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed[0] !== "{") continue;
    let obj;
    try {
      obj = JSON.parse(trimmed);
    } catch {
      continue;
    }
    const rateLimits = deepFind(obj, "rate_limits") ?? deepFind(obj, "rateLimits");
    const tokenUsage = deepFind(obj, "total_token_usage") ?? deepFind(obj, "totalTokenUsage");
    if (!rateLimits && !tokenUsage) continue;
    const timestamp = parseTimestamp(deepFind(obj, "timestamp"));
    const snapshot = result ?? { updatedAt: 0, source: "session" };
    snapshot.updatedAt = timestamp || snapshot.updatedAt || Date.now();
    if (rateLimits && typeof rateLimits === "object") {
      const rl = rateLimits;
      snapshot.fiveHour = void 0;
      snapshot.weekly = void 0;
      for (const raw of [rl.primary, rl.secondary]) {
        const window = toRateWindow(raw, snapshot.updatedAt);
        if (window) assignWindow(snapshot, window);
      }
    }
    if (tokenUsage && typeof tokenUsage === "object") {
      const usage = tokenUsage;
      snapshot.totalTokens = num(usage.total_tokens ?? usage.totalTokens) ?? snapshot.totalTokens;
      snapshot.inputTokens = num(usage.input_tokens ?? usage.inputTokens) ?? snapshot.inputTokens;
      snapshot.outputTokens = num(usage.output_tokens ?? usage.outputTokens) ?? snapshot.outputTokens;
    }
    result = snapshot;
  }
  return result;
}
function toRateWindow(raw, snapshotMs) {
  if (!raw || typeof raw !== "object") return void 0;
  const obj = raw;
  const usedPercent = num(obj.used_percent ?? obj.usedPercent);
  if (usedPercent === void 0) return void 0;
  const windowMinutes = num(obj.window_minutes ?? obj.windowMinutes) ?? 0;
  const resetsAtRaw = num(obj.resets_at ?? obj.resetsAt ?? obj.reset_at);
  const resetsInSeconds = num(obj.resets_in_seconds ?? obj.resetsInSeconds ?? obj.reset_after_seconds);
  let resetsAtMs;
  if (resetsAtRaw !== void 0) {
    resetsAtMs = resetsAtRaw > 1e12 ? resetsAtRaw : resetsAtRaw * 1e3;
  } else if (resetsInSeconds !== void 0) {
    resetsAtMs = (snapshotMs || Date.now()) + resetsInSeconds * 1e3;
  } else {
    resetsAtMs = 0;
  }
  if (resetsAtMs > 0 && windowMinutes > 0 && resetsAtMs <= Date.now()) {
    const windowMs = windowMinutes * 6e4;
    const periods = Math.floor((Date.now() - resetsAtMs) / windowMs) + 1;
    return makeRateWindow(0, windowMinutes, resetsAtMs + periods * windowMs);
  }
  return makeRateWindow(usedPercent, windowMinutes, resetsAtMs);
}
function deepFind(obj, key) {
  if (!obj || typeof obj !== "object") return void 0;
  if (Array.isArray(obj)) {
    for (const item of obj) {
      const hit = deepFind(item, key);
      if (hit !== void 0) return hit;
    }
    return void 0;
  }
  const record2 = obj;
  if (key in record2 && record2[key] !== void 0) return record2[key];
  for (const value of Object.values(record2)) {
    const hit = deepFind(value, key);
    if (hit !== void 0) return hit;
  }
  return void 0;
}
function num(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value))) return Number(value);
  return void 0;
}
function parseTimestamp(value) {
  if (typeof value === "number") return value > 1e12 ? value : value * 1e3;
  if (typeof value === "string") {
    const parsed = Date.parse(value);
    if (!Number.isNaN(parsed)) return parsed;
  }
  return 0;
}

// src/utils/model-logos.generated.ts
var MODEL_LOGOS = {
  CODEX: "data:image/png;base64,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",
  CLAUDE: "data:image/png;base64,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",
  ANTIGRAVITY: "data:image/png;base64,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"
};

// src/utils/model-logos.ts
var KEY_TUNING = {
  CODEX: { scale: 1.2, opacity: 0.16 },
  CLAUDE: { scale: 0.82, opacity: 0.1 },
  ANTIGRAVITY: { scale: 0.82, opacity: 0.09 }
};
var DIAL_TUNING = {
  CODEX: { scale: 1, opacity: 0.16 },
  CLAUDE: { scale: 0.82, opacity: 0.1 },
  ANTIGRAVITY: { scale: 0.82, opacity: 0.09 }
};
function normalize(provider) {
  return provider.trim().toUpperCase();
}
function watermark(provider, width, height, rx, tuning, coverFraction) {
  const logo = MODEL_LOGOS[normalize(provider)];
  if (!logo) return "";
  const tune = tuning[normalize(provider)] ?? { scale: 0.82, opacity: 0.1 };
  const drawn = Math.min(width, height) * coverFraction * tune.scale;
  const tx = (width - drawn) / 2;
  const ty = (height - drawn) / 2;
  const clipRect = `<rect x="0" y="0" width="${width}" height="${height}"${rx > 0 ? ` rx="${rx}"` : ""}/>`;
  return `
    <defs><clipPath id="wm-clip">${clipRect}</clipPath></defs>
    <image clip-path="url(#wm-clip)" opacity="${tune.opacity}"
      x="${fmt(tx)}" y="${fmt(ty)}" width="${fmt(drawn)}" height="${fmt(drawn)}"
      preserveAspectRatio="xMidYMid meet" href="${logo}" xlink:href="${logo}"/>
  `;
}
function keyWatermark(provider) {
  return watermark(provider, 144, 144, 20, KEY_TUNING, 0.96);
}
function dialWatermark(provider) {
  return watermark(provider, 200, 100, 0, DIAL_TUNING, 0.96);
}
function labelIcon(provider, x, baseline, size) {
  const logo = MODEL_LOGOS[normalize(provider)];
  if (!logo) return "";
  const y = baseline - size;
  return `<image x="${fmt(x)}" y="${fmt(y)}" width="${fmt(size)}" height="${fmt(size)}" preserveAspectRatio="xMidYMid meet" href="${logo}" xlink:href="${logo}"/>`;
}
function fmt(value) {
  return Number(value.toFixed(3)).toString();
}

// src/utils/empty-state.ts
function emptyState(usage) {
  const note = usage.note?.trim() || void 0;
  switch (usage.source) {
    case "no-auth":
      return { title: "Not signed in", action: note };
    case "expired":
      return { title: "Session expired", action: note };
    default:
      return { title: note ?? "No usage yet" };
  }
}
function wrapWords(text, maxChars) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if ((current + " " + word).length <= maxChars) {
      current += " " + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : [text];
}

// src/utils/usage-renderer.ts
var FONT_FAMILY = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
var MONO_FAMILY = "'SF Mono', 'JetBrains Mono', Menlo, Consolas, monospace";
function windowPercent(window, metric) {
  if (!window) return 0;
  return metricPercent(window.remainingPercent, metric);
}
function windowPercentText(window, metric) {
  if (!window) return "--";
  return `${Math.round(windowPercent(window, metric))}%`;
}
function warningRemaining(window) {
  return window?.remainingPercent ?? 100;
}
var UsageRenderer = class {
  static renderKey(provider, settings2, usage, now) {
    const palette = getUsagePalette(settings2.accentPalette);
    if (!usage) {
      return svg(144, 144, `
        <rect x="0" y="0" width="144" height="144" rx="20" fill="${palette.background}"/>
        ${keyWatermark(provider)}
        ${centeredText(72, 60, provider, 13, palette.muted, MONO_FAMILY, 600)}
        ${centeredText(72, 86, "Loading...", 13, palette.text, FONT_FAMILY, 600)}
      `);
    }
    if (!usage.fiveHour && !usage.weekly) {
      return svg(144, 144, `
        <rect x="0" y="0" width="144" height="144" rx="20" fill="${palette.background}"/>
        ${keyWatermark(provider)}
        ${keyEmpty(palette, provider, usage)}
      `);
    }
    let body = "";
    if (settings2.style === "ring") {
      body = keyOrbit(palette, settings2, usage, now);
    } else if (settings2.style === "vertical") {
      body = keyMeter(palette, settings2, usage, now);
    } else {
      body = keyBar(palette, settings2, usage, now);
    }
    return svg(144, 144, `
      <rect x="0" y="0" width="144" height="144" rx="20" fill="${palette.background}"/>
      ${keyWatermark(provider)}
      ${labelIcon(provider, 12, 26, 14)}
      ${body}
    `);
  }
  static renderDial(provider, settings2, usage, now) {
    const palette = getUsagePalette(settings2.accentPalette);
    if (!usage) {
      return svg(200, 100, `
        <rect x="0" y="0" width="200" height="100" fill="${palette.background}"/>
        ${dialWatermark(provider)}
        ${centeredText(100, 44, provider, 13, palette.muted, MONO_FAMILY, 600)}
        ${centeredText(100, 66, "Loading...", 12, palette.muted, FONT_FAMILY, 500)}
      `);
    }
    if (!usage.fiveHour && !usage.weekly) {
      const { title, action: action2 } = emptyState(usage);
      const titleLines = wrapWords(title, 20);
      const topY = action2 ? 50 : 58;
      let inner = `
        <rect x="0" y="0" width="200" height="100" fill="${palette.background}"/>
        ${dialWatermark(provider)}
        ${centeredText(100, 30, provider, 13, palette.muted, MONO_FAMILY, 800, "1")}
      `;
      titleLines.forEach((line, i) => {
        inner += centeredText(100, topY + i * 18, line, 15, palette.text, FONT_FAMILY, 700);
      });
      if (action2) {
        inner += centeredText(100, topY + titleLines.length * 18 + 18, action2, 13, palette.warning, FONT_FAMILY, 700);
      }
      return svg(200, 100, inner);
    }
    let body = "";
    if (settings2.style === "ring") {
      body = dialOrbit(palette, settings2, usage, now);
    } else if (settings2.style === "vertical") {
      body = dialMeter(palette, settings2, usage, now);
    } else {
      body = dialBar(palette, settings2, usage, now);
    }
    const dashboard = renderDialDashboard(palette, usage, settings2.metric);
    const providerUpper = provider.toUpperCase();
    return svg(200, 100, `
      <rect x="0" y="0" width="200" height="100" fill="${palette.background}"/>
      ${dialWatermark(provider)}
      ${labelIcon(provider, 10, 15, 9)}
      ${textAt(22, 15, providerUpper, 9, palette.muted, MONO_FAMILY, 600, "start")}
      ${dashboard}
      ${body}
    `);
  }
};
function renderDialDashboard(palette, usage, metric) {
  const drawData = (yOffset, label, color, window) => {
    const resetYOffset = label === "5HR" ? yOffset + 14 : yOffset + 18;
    if (!window) {
      return `
        ${textAt(10, yOffset, label, 14, color, MONO_FAMILY, 800, "start", "0")}
        ${textAt(110, yOffset, "--", 20, palette.muted, MONO_FAMILY, 900, "end")}
      `;
    }
    const time3 = compactDuration(Math.round((window.resetsAt - Date.now()) / 1e3));
    return `
      ${textAt(10, yOffset, label, 14, color, MONO_FAMILY, 800, "start", "0")}
      ${textAt(110, yOffset, windowPercentText(window, metric), 20, palette.text, MONO_FAMILY, 900, "end")}
      ${textAt(10, resetYOffset, `Rst: ${time3}`, 14, palette.muted, MONO_FAMILY, 500, "start")}
    `;
  };
  return `
    ${drawData(34, "WEEK", palette.secondary, usage.weekly)}
    <line x1="10" y1="58" x2="110" y2="58" stroke="${palette.track}" stroke-width="1.5" stroke-dasharray="3 3" />
    ${drawData(80, "5HR", palette.accent, usage.fiveHour)}
  `;
}
function keyEmpty(palette, provider, usage) {
  const { title, action: action2 } = emptyState(usage);
  const titleLines = wrapWords(title, 13);
  const lineH = 19;
  const blockH = titleLines.length * lineH + (action2 ? 24 : 0);
  const topY = 88 - blockH / 2 + 14;
  let out = centeredText(72, 50, provider, 15, palette.muted, MONO_FAMILY, 800, "1");
  titleLines.forEach((line, i) => {
    out += centeredText(72, topY + i * lineH, line, 15, palette.text, FONT_FAMILY, 700);
  });
  if (action2) {
    out += centeredText(72, topY + titleLines.length * lineH + 16, action2, 12.5, palette.warning, FONT_FAMILY, 700);
  }
  return out;
}
function keyOrbit(palette, settings2, usage, now) {
  const weeklyRem = Math.round(warningRemaining(usage.weekly));
  const fiveHrRem = Math.round(warningRemaining(usage.fiveHour));
  const weekly = Math.round(windowPercent(usage.weekly, settings2.metric));
  const fiveHr = Math.round(windowPercent(usage.fiveHour, settings2.metric));
  const outRing = donut(72, 72, 60, 8, weekly, weeklyRem, palette, palette.secondary) + orbitMarker(palette, 72, 72, 60, 3, palette.secondary, usage.weekly);
  const inRing = donut(72, 72, 48, 8, fiveHr, fiveHrRem, palette, palette.accent) + orbitMarker(palette, 72, 72, 48, 3, palette.accent, usage.fiveHour);
  const text = `
    ${centeredText(72, 50, metricLabel(settings2.metric), 12, palette.muted, MONO_FAMILY, 800, "2")}
    ${centeredText(72, 76, windowPercentText(usage.fiveHour, settings2.metric), 22, usage.fiveHour ? palette.accent : palette.muted, MONO_FAMILY, 900, "0")}
    ${centeredText(72, 100, windowPercentText(usage.weekly, settings2.metric), 22, usage.weekly ? palette.secondary : palette.muted, MONO_FAMILY, 900, "0")}
  `;
  return outRing + inRing + text;
}
function dialOrbit(palette, settings2, usage, now) {
  const weeklyRem = Math.round(warningRemaining(usage.weekly));
  const fiveHrRem = Math.round(warningRemaining(usage.fiveHour));
  const weekly = Math.round(windowPercent(usage.weekly, settings2.metric));
  const fiveHr = Math.round(windowPercent(usage.fiveHour, settings2.metric));
  const cx = 154;
  const cy = 50;
  const outRing = donut(cx, cy, 38, 7, weekly, weeklyRem, palette, palette.secondary) + orbitMarker(palette, cx, cy, 38, 2.5, palette.secondary, usage.weekly);
  const inRing = donut(cx, cy, 28, 7, fiveHr, fiveHrRem, palette, palette.accent) + orbitMarker(palette, cx, cy, 28, 2.5, palette.accent, usage.fiveHour);
  const text = `
    ${centeredText(cx, cy - 3, windowPercentText(usage.fiveHour, settings2.metric), 15, usage.fiveHour ? palette.accent : palette.muted, MONO_FAMILY, 900, "0")}
    ${centeredText(cx, cy + 14, windowPercentText(usage.weekly, settings2.metric), 15, usage.weekly ? palette.secondary : palette.muted, MONO_FAMILY, 900, "0")}
  `;
  const badge = metricBadge(62, 11, settings2.metric, palette, 28, 12, 8);
  return outRing + inRing + text + badge;
}
function keyMeter(palette, settings2, usage, now) {
  const weekly = windowPercent(usage.weekly, settings2.metric);
  const fiveHr = windowPercent(usage.fiveHour, settings2.metric);
  const weeklyRem = warningRemaining(usage.weekly);
  const fiveHrRem = warningRemaining(usage.fiveHour);
  let svg3 = "";
  const drawCol = (x, fillPct, warnRem, color, label) => {
    let colSvg = "";
    const activeBlocks = Math.ceil(fillPct / 100 * 10);
    const safeColor = gaugeColor(palette, warnRem, color);
    for (let i = 0; i < 10; i++) {
      const isFilled = i < activeBlocks;
      const y = 109 - i * 9;
      if (isFilled) {
        colSvg += `<rect x="${x}" y="${y}" width="8" height="8" rx="1.5" fill="${safeColor}" />`;
      } else {
        colSvg += `<rect x="${x}" y="${y}" width="8" height="8" rx="1.5" fill="${color}" fill-opacity="0.08" stroke="${color}" stroke-opacity="0.15" stroke-width="1"/>`;
      }
    }
    colSvg += textAt(x + 4, 132, label, 13, color, MONO_FAMILY, 800, "middle");
    return colSvg;
  };
  svg3 += drawCol(16, weekly, weeklyRem, palette.secondary, "W");
  svg3 += drawCol(28, fiveHr, fiveHrRem, palette.accent, "5");
  const drawData = (yOffset, label, color, window) => {
    if (!window) {
      return `
        ${textAt(46, yOffset, label, 14, color, MONO_FAMILY, 800, "start", "0")}
        ${textAt(138, yOffset, "--", 22, palette.muted, MONO_FAMILY, 900, "end")}
      `;
    }
    const time3 = compactDuration(Math.round((window.resetsAt - Date.now()) / 1e3));
    return `
      ${textAt(46, yOffset, label, 14, color, MONO_FAMILY, 800, "start", "0")}
      ${textAt(138, yOffset, windowPercentText(window, settings2.metric), 22, palette.text, MONO_FAMILY, 900, "end")}
      ${textAt(46, yOffset + 24, `Rst: ${time3}`, 16, palette.muted, MONO_FAMILY, 500, "start")}
    `;
  };
  svg3 += drawData(38, "WEEK", palette.secondary, usage.weekly);
  svg3 += `<line x1="46" y1="68" x2="138" y2="68" stroke="${palette.track}" stroke-width="1.5" stroke-dasharray="3 3" />`;
  svg3 += drawData(92, "5HR", palette.accent, usage.fiveHour);
  svg3 += metricBadge(100, 16, settings2.metric, palette);
  return svg3;
}
function dialMeter(palette, settings2, usage, now) {
  let svg3 = renderDialDashboard(palette, usage, settings2.metric);
  const weekly = windowPercent(usage.weekly, settings2.metric);
  const fiveHr = windowPercent(usage.fiveHour, settings2.metric);
  const weeklyRem = warningRemaining(usage.weekly);
  const fiveHrRem = warningRemaining(usage.fiveHour);
  const drawCol = (x, fillPct, warnRem, color, label) => {
    let colSvg = "";
    const activeBlocks = Math.ceil(fillPct / 100 * 10);
    const safeColor = gaugeColor(palette, warnRem, color);
    for (let i = 0; i < 10; i++) {
      const isFilled = i < activeBlocks;
      const y = 82 - i * 9;
      if (isFilled) {
        colSvg += `<rect x="${x}" y="${y}" width="16" height="8" rx="1.5" fill="${safeColor}" />`;
      } else {
        colSvg += `<rect x="${x}" y="${y}" width="16" height="8" rx="1.5" fill="${color}" fill-opacity="0.08" stroke="${color}" stroke-opacity="0.15" stroke-width="1"/>`;
      }
    }
    colSvg += textAt(x + 8, 98, label, 12, color, MONO_FAMILY, 800, "middle");
    return colSvg;
  };
  svg3 += drawCol(144, weekly, weeklyRem, palette.secondary, "W");
  svg3 += drawCol(168, fiveHr, fiveHrRem, palette.accent, "5");
  svg3 += metricBadge(62, 11, settings2.metric, palette, 28, 12, 8);
  return svg3;
}
function keyBar(palette, settings2, usage, now) {
  let svg3 = "";
  if (usage.weekly) {
    svg3 += barRow(16, 38, usage.weekly, "WEEK", palette, settings2.showResetTimer ?? true, 112, palette.secondary, settings2.metric);
  } else {
    svg3 += barRow(16, 38, void 0, "WEEK", palette, false, 112, palette.secondary, settings2.metric);
  }
  if (usage.fiveHour) {
    svg3 += barRow(16, 92, usage.fiveHour, "5HR", palette, settings2.showResetTimer ?? true, 112, palette.accent, settings2.metric);
  } else {
    svg3 += barRow(16, 92, void 0, "5HR", palette, false, 112, palette.accent, settings2.metric);
  }
  svg3 += metricBadge(100, 16, settings2.metric, palette);
  return svg3;
}
function dialBar(palette, settings2, usage, now) {
  let svg3 = renderDialDashboard(palette, usage, settings2.metric);
  if (usage.weekly) {
    svg3 += barRowDial(124, 34, usage.weekly, palette, 64, palette.secondary, settings2.metric);
  } else {
    svg3 += barRowDial(124, 34, void 0, palette, 64, palette.secondary, settings2.metric);
  }
  if (usage.fiveHour) {
    svg3 += barRowDial(124, 76, usage.fiveHour, palette, 64, palette.accent, settings2.metric);
  } else {
    svg3 += barRowDial(124, 76, void 0, palette, 64, palette.accent, settings2.metric);
  }
  svg3 += metricBadge(62, 11, settings2.metric, palette, 28, 12, 8);
  return svg3;
}
function donut(cx, cy, r, sw, fillPercent, remainingPercent, palette, baseColor) {
  const circumference = 2 * Math.PI * r;
  const frac = Math.min(1, Math.max(0, fillPercent / 100));
  const fill = gaugeColor(palette, remainingPercent, baseColor);
  return `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${palette.track}" stroke-opacity="0.5" stroke-width="${sw}"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${fill}" stroke-width="${sw}"
      stroke-linecap="round" stroke-dasharray="${fmt2(frac * circumference)} ${fmt2(circumference)}"
      transform="rotate(-90 ${cx} ${cy})"/>
  `;
}
function orbitMarker(palette, cx, cy, r, rDot, glowColor, window) {
  if (!window || !window.resetsAt) return "";
  const total = window.windowMinutes * 6e4;
  if (total <= 0) return "";
  const remainingFrac = Math.min(1, Math.max(0, (window.resetsAt - Date.now()) / total));
  const elapsedFrac = 1 - remainingFrac;
  const angle = 2 * Math.PI * elapsedFrac;
  const x = fmt2(cx + r * Math.sin(angle));
  const y = fmt2(cy - r * Math.cos(angle));
  return `
    <circle cx="${x}" cy="${y}" r="${fmt2(rDot * 2.6)}" fill="${glowColor}" fill-opacity="0.16"/>
    <circle cx="${x}" cy="${y}" r="${fmt2(rDot * 1.7)}" fill="${glowColor}" fill-opacity="0.34"/>
    <circle cx="${x}" cy="${y}" r="${fmt2(rDot)}" fill="#ffffff" stroke="${palette.background}" stroke-width="1.5"/>
  `;
}
function barRow(x, y, window, label, palette, showReset, width, baseColor, metric) {
  const barY = y + 5;
  const barH = 8;
  const rx = barH / 2;
  const container = `
    <rect x="${x - 4}" y="${y - 14}" width="${width + 8}" height="${barH + 34}" rx="6" fill="#ffffff" fill-opacity="0.03" stroke="${palette.track}" stroke-opacity="0.5" stroke-width="1" />
  `;
  if (!window) {
    return `
      ${container}
      ${textAt(x, y, label, 14, baseColor, MONO_FAMILY, 800, "start", "0")}
      ${textAt(x + width, y, "--", 16, palette.muted, MONO_FAMILY, 800, "end")}
      <rect x="${x}" y="${barY}" width="${width}" height="${barH}" rx="${rx}" fill="${baseColor}" fill-opacity="0.08" stroke="${baseColor}" stroke-opacity="0.15" stroke-width="1"/>
    `;
  }
  const displayPct = windowPercent(window, metric);
  const fill = gaugeColor(palette, window.remainingPercent, baseColor);
  const fillWidth = Math.max(0, Math.min(width, displayPct / 100 * width));
  const tipX = x + fillWidth;
  const tip = fillWidth > 0 ? `<rect x="${tipX - 2}" y="${barY - 2}" width="4" height="${barH + 4}" rx="2" fill="${palette.text}" />` : "";
  const pctStr = windowPercentText(window, metric);
  const pct = textAt(x + width, y, pctStr, 16, palette.text, MONO_FAMILY, 800, "end");
  const reset = showReset ? textAt(x + width, y + 28, `Rst: ${compactDuration(Math.round((window.resetsAt - Date.now()) / 1e3))}`, 15, palette.muted, MONO_FAMILY, 500, "end") : "";
  return `
    ${container}
    ${textAt(x, y, label, 14, baseColor, MONO_FAMILY, 800, "start", "0")}
    ${pct}
    <rect x="${x}" y="${barY}" width="${width}" height="${barH}" rx="${rx}" fill="${baseColor}" fill-opacity="0.08" stroke="${baseColor}" stroke-opacity="0.15" stroke-width="1"/>
    <rect x="${x}" y="${barY}" width="${fmt2(fillWidth)}" height="${barH}" rx="${rx}" fill="${fill}"/>
    ${tip}
    ${reset}
  `;
}
function barRowDial(x, y, window, palette, width, baseColor, metric) {
  const barH = 10;
  const rx = barH / 2;
  const container = `
    <rect x="${x - 4}" y="${y - 4}" width="${width + 8}" height="${barH + 8}" rx="6" fill="#ffffff" fill-opacity="0.03" stroke="${palette.track}" stroke-opacity="0.5" stroke-width="1" />
  `;
  if (!window) {
    return `
      ${container}
      <rect x="${x}" y="${y}" width="${width}" height="${barH}" rx="${rx}" fill="${baseColor}" fill-opacity="0.08" stroke="${baseColor}" stroke-opacity="0.15" stroke-width="1"/>
    `;
  }
  const displayPct = windowPercent(window, metric);
  const fill = gaugeColor(palette, window.remainingPercent, baseColor);
  const fillWidth = Math.max(0, Math.min(width, displayPct / 100 * width));
  const tipX = x + fillWidth;
  const tip = fillWidth > 0 ? `<rect x="${tipX - 2}" y="${y - 2}" width="4" height="${barH + 4}" rx="2" fill="${palette.text}" />` : "";
  return `
    ${container}
    <rect x="${x}" y="${y}" width="${width}" height="${barH}" rx="${rx}" fill="${baseColor}" fill-opacity="0.08" stroke="${baseColor}" stroke-opacity="0.15" stroke-width="1"/>
    <rect x="${x}" y="${y}" width="${fmt2(fillWidth)}" height="${barH}" rx="${rx}" fill="${fill}"/>
    ${tip}
  `;
}
function gaugeColor(palette, remainingPercent, defaultColor) {
  if (remainingPercent <= 10) return palette.warning;
  return defaultColor;
}
function metricBadge(x, cy, metric, palette, w = 34, h = 15, fontSize = 9.5) {
  const y = cy - h / 2;
  return `
    <rect x="${fmt2(x)}" y="${fmt2(y)}" width="${fmt2(w)}" height="${fmt2(h)}" rx="${fmt2(h / 2)}" fill="${palette.muted}" fill-opacity="0.18" stroke="${palette.muted}" stroke-opacity="0.5" stroke-width="1"/>
    ${textAt(x + w / 2, cy + fontSize / 2 - 1, metricLabel(metric), fontSize, palette.text, MONO_FAMILY, 800, "middle", "0.5")}
  `;
}
function compactDuration(seconds) {
  if (seconds <= 0) return "0m";
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor(seconds % 86400 / 3600);
  const minutes = Math.floor(seconds % 3600 / 60);
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}
function svg(width, height, inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${inner}</svg>`;
}
function centeredText(x, y, text, size, color, family, weight, tracking = "0") {
  return textAt(x, y, text, size, color, family, weight, "middle", tracking);
}
function textAt(x, y, text, size, color, family, weight, anchor, tracking = "0") {
  const trackingAttr = tracking !== "0" ? `letter-spacing="${tracking}"` : "";
  return `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}" dominant-baseline="alphabetic" ${trackingAttr}>${esc2(text)}</text>`;
}
function esc2(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function fmt2(value) {
  return Number(value.toFixed(2)).toString();
}

// src/actions/codex-key.ts
var REFRESH_INTERVAL_MS = 1e4;
var _CodexKeyAction_decorators, _init, _a;
_CodexKeyAction_decorators = [action({ UUID: "com.soomfon.ailimits.codex.key" })];
var CodexKeyAction = class extends (_a = SingletonAction) {
  instances = /* @__PURE__ */ new Map();
  pressStartTimes = /* @__PURE__ */ new Map();
  timer;
  constructor() {
    super();
    onCodexUsageUpdated(() => {
      this.renderAll().catch((err) => plugin_default.logger.error(`CodexKeyAction update error: ${err}`));
    });
  }
  async onWillAppear(ev) {
    const settings2 = normalizeCodexUsageSettings(ev.payload.settings);
    this.instances.set(ev.action.id, { action: ev.action, settings: settings2 });
    await ev.action.setSettings(settings2);
    this.start();
    await this.renderAll();
  }
  async onWillDisappear(ev) {
    this.pressStartTimes.delete(ev.action.id);
    this.instances.delete(ev.action.id);
    if (this.instances.size === 0) this.stop();
  }
  async onDidReceiveSettings(ev) {
    const settings2 = normalizeCodexUsageSettings(ev.payload.settings);
    const instance = this.instances.get(ev.action.id);
    if (instance) {
      instance.settings = settings2;
      instance.action = ev.action;
    }
    await this.renderAll();
  }
  async onKeyDown(ev) {
    this.pressStartTimes.set(ev.action.id, Date.now());
  }
  async onKeyUp(ev) {
    const instance = this.instances.get(ev.action.id);
    if (!instance) return;
    const startTime = this.pressStartTimes.get(ev.action.id) || 0;
    const isLongPress = startTime > 0 && Date.now() - startTime > 500;
    this.pressStartTimes.delete(ev.action.id);
    if (isLongPress) {
      const paletteIndex = USAGE_PALETTES.findIndex((p) => p.id === instance.settings.accentPalette);
      const nextPaletteIndex = ((paletteIndex >= 0 ? paletteIndex : 0) + 1) % USAGE_PALETTES.length;
      instance.settings.accentPalette = USAGE_PALETTES[nextPaletteIndex].id;
    } else {
      instance.settings.style = nextStyle(instance.settings.style);
    }
    await ev.action.setSettings(instance.settings);
    await this.renderAll();
  }
  start() {
    if (this.timer) return;
    this.timer = setInterval(() => this.renderAll(), REFRESH_INTERVAL_MS);
  }
  stop() {
    if (!this.timer) return;
    clearInterval(this.timer);
    this.timer = void 0;
  }
  async renderAll() {
    try {
      const now = /* @__PURE__ */ new Date();
      await Promise.all(Array.from(this.instances.values()).map(async (instance) => {
        const usage = getCodexUsage(instance.settings.codexHome);
        const svg3 = UsageRenderer.renderKey("CODEX", instance.settings, usage, now);
        const dataUrl = `data:image/svg+xml;base64,${import_node_buffer.Buffer.from(svg3).toString("base64")}`;
        await instance.action.setImage(dataUrl);
      }));
    } catch (err) {
      plugin_default.logger.error(`CodexKeyAction render error: ${err}`);
    }
  }
};
_init = __decoratorStart(_a);
CodexKeyAction = __decorateElement(_init, 0, "CodexKeyAction", _CodexKeyAction_decorators, CodexKeyAction);
__runInitializers(_init, 1, CodexKeyAction);

// src/actions/codex-dial.ts
var import_node_buffer2 = require("node:buffer");
var REFRESH_INTERVAL_MS2 = 1e4;
var _CodexDialAction_decorators, _init2, _a2;
_CodexDialAction_decorators = [action({ UUID: "com.soomfon.ailimits.codex.dial" })];
var CodexDialAction = class extends (_a2 = SingletonAction) {
  instances = /* @__PURE__ */ new Map();
  timers = /* @__PURE__ */ new Map();
  longPressTimers = /* @__PURE__ */ new Map();
  isLongPressTriggered = /* @__PURE__ */ new Map();
  constructor() {
    super();
    onCodexUsageUpdated(() => {
      for (const id of this.instances.keys()) {
        this.render(id).catch((err) => plugin_default.logger.error(`CodexDialAction update error: ${err}`));
      }
    });
  }
  async onWillAppear(ev) {
    const settings2 = normalizeCodexUsageSettings(ev.payload.settings);
    this.instances.set(ev.action.id, { action: ev.action, settings: settings2 });
    await ev.action.setSettings(settings2);
    await this.render(ev.action.id);
    this.schedule(ev.action.id);
  }
  async onWillDisappear(ev) {
    const timer = this.timers.get(ev.action.id);
    if (timer) clearTimeout(timer);
    this.timers.delete(ev.action.id);
    const longTimer = this.longPressTimers.get(ev.action.id);
    if (longTimer) clearTimeout(longTimer);
    this.longPressTimers.delete(ev.action.id);
    this.isLongPressTriggered.delete(ev.action.id);
    this.instances.delete(ev.action.id);
  }
  async onDidReceiveSettings(ev) {
    const settings2 = normalizeCodexUsageSettings(ev.payload.settings);
    const instance = this.instances.get(ev.action.id);
    if (instance) {
      instance.settings = settings2;
      instance.action = ev.action;
    }
    await this.render(ev.action.id);
  }
  async onDialRotate(ev) {
    await this.cycleColor(ev.action.id, ev.payload.ticks >= 0 ? 1 : -1);
  }
  async onTouchTap(ev) {
    const instance = this.instances.get(ev.action.id);
    if (!instance) return;
    if (ev.payload.hold) {
      instance.settings.showTokens = !instance.settings.showTokens;
    } else {
      instance.settings.style = nextStyle(instance.settings.style);
    }
    await ev.action.setSettings(instance.settings);
    await this.render(ev.action.id);
  }
  async onDialDown(ev) {
    const instance = this.instances.get(ev.action.id);
    if (!instance) return;
    this.isLongPressTriggered.set(ev.action.id, false);
    const timer = setTimeout(async () => {
      this.isLongPressTriggered.set(ev.action.id, true);
      instance.settings.showTokens = !instance.settings.showTokens;
      await ev.action.setSettings(instance.settings);
      await this.render(ev.action.id);
    }, 500);
    this.longPressTimers.set(ev.action.id, timer);
  }
  async onDialUp(ev) {
    const timer = this.longPressTimers.get(ev.action.id);
    if (timer) clearTimeout(timer);
    this.longPressTimers.delete(ev.action.id);
    const wasLongPress = this.isLongPressTriggered.get(ev.action.id) || false;
    this.isLongPressTriggered.delete(ev.action.id);
    if (wasLongPress) return;
    const instance = this.instances.get(ev.action.id);
    if (!instance) return;
    refreshCodexUsageNow(instance.settings.codexHome);
    instance.settings.style = nextStyle(instance.settings.style);
    await ev.action.setSettings(instance.settings);
    await this.render(ev.action.id);
  }
  async cycleColor(id, delta) {
    const instance = this.instances.get(id);
    if (!instance) return;
    const paletteIndex = USAGE_PALETTES.findIndex((p) => p.id === instance.settings.accentPalette);
    const nextPaletteIndex = ((paletteIndex >= 0 ? paletteIndex : 0) + delta + USAGE_PALETTES.length) % USAGE_PALETTES.length;
    instance.settings.accentPalette = USAGE_PALETTES[nextPaletteIndex].id;
    await instance.action.setSettings(instance.settings);
    await this.render(id);
  }
  schedule(id) {
    const existing = this.timers.get(id);
    if (existing) clearTimeout(existing);
    const timer = setTimeout(async () => {
      await this.render(id);
      this.schedule(id);
    }, REFRESH_INTERVAL_MS2);
    this.timers.set(id, timer);
  }
  async render(id) {
    const instance = this.instances.get(id);
    if (!instance) return;
    try {
      const now = /* @__PURE__ */ new Date();
      const usage = getCodexUsage(instance.settings.codexHome);
      const svg3 = UsageRenderer.renderDial("CODEX", instance.settings, usage, now);
      const dataUrl = `data:image/svg+xml;base64,${import_node_buffer2.Buffer.from(svg3).toString("base64")}`;
      if (instance.action.isDial()) {
        await instance.action.setFeedback({ canvas: dataUrl });
      }
    } catch (err) {
      plugin_default.logger.error(`CodexDialAction render error: ${err}`);
    }
  }
};
_init2 = __decoratorStart(_a2);
CodexDialAction = __decorateElement(_init2, 0, "CodexDialAction", _CodexDialAction_decorators, CodexDialAction);
__runInitializers(_init2, 1, CodexDialAction);

// src/actions/claude-key.ts
var import_node_buffer3 = require("node:buffer");

// src/utils/claude-usage-settings.ts
var DEFAULT_CLAUDE_USAGE_SETTINGS = {
  accentPalette: "peach-orange",
  style: "ring",
  showResetTimer: true,
  showTokens: false,
  metric: "remaining"
};
var STYLES2 = ["ring", "vertical", "horizontal"];
var METRICS2 = ["remaining", "used"];
function boolSetting2(value, fallback) {
  if (typeof value === "undefined") return fallback;
  return String(value) === "true";
}
function isAccent2(value) {
  return USAGE_PALETTES.some((palette) => palette.id === value);
}
function isStyle2(value) {
  return STYLES2.includes(value);
}
function isMetric2(value) {
  return METRICS2.includes(value);
}
function normalizeClaudeUsageSettings(settings2 = {}) {
  return {
    accentPalette: isAccent2(settings2.accentPalette) ? settings2.accentPalette : DEFAULT_CLAUDE_USAGE_SETTINGS.accentPalette,
    style: isStyle2(settings2.style) ? settings2.style : DEFAULT_CLAUDE_USAGE_SETTINGS.style,
    showResetTimer: boolSetting2(settings2.showResetTimer, DEFAULT_CLAUDE_USAGE_SETTINGS.showResetTimer),
    showTokens: boolSetting2(settings2.showTokens, DEFAULT_CLAUDE_USAGE_SETTINGS.showTokens),
    metric: isMetric2(settings2.metric) ? settings2.metric : DEFAULT_CLAUDE_USAGE_SETTINGS.metric
  };
}
function nextStyle2(style) {
  const index = Math.max(0, STYLES2.indexOf(style));
  return STYLES2[(index + 1) % STYLES2.length];
}

// src/utils/claude-usage-api.ts
var import_node_fs6 = __toESM(require("node:fs"), 1);
var import_node_path8 = __toESM(require("node:path"), 1);
var import_node_os3 = __toESM(require("node:os"), 1);
var import_node_child_process = require("node:child_process");
var import_node_https = require("node:https");
var USAGE_URL = "https://api.anthropic.com/api/oauth/usage";
var OAUTH_BETA = "oauth-2025-04-20";
var FIVE_HOUR_MINUTES = 300;
var WEEKLY_MINUTES = 10080;
var store2 = createUsageStore({
  label: "Claude",
  ttlMs: 25 * 1e3,
  errorRetryMs: 5 * 1e3,
  persistFile: "ai-usage-claude-usage.json",
  hasData: (d) => Boolean(d.fiveHour || d.weekly),
  errorValue: () => ({ updatedAt: 0, source: "none", note: "Usage unavailable" }),
  fetch: fetchClaudeUsage
});
var onClaudeUsageUpdated = store2.onUpdated;
var getClaudeUsage = () => store2.get();
var refreshClaudeUsageNow = () => store2.refreshNow();
async function fetchClaudeUsage() {
  const creds = await readCredentials();
  if (!creds) return { updatedAt: 0, source: "no-auth", note: "Open Claude Code" };
  if (creds.expiresAt && creds.expiresAt <= Date.now()) {
    return { updatedAt: 0, source: "expired", note: "Open Claude Code" };
  }
  return fetchUsage(creds.accessToken);
}
function readCredentials() {
  if (process.platform === "darwin") {
    return readKeychainCredentials().then((creds) => creds || readFileCredentials());
  }
  return Promise.resolve(readFileCredentials());
}
function readKeychainCredentials() {
  return new Promise((resolve) => {
    const user = import_node_os3.default.userInfo().username;
    (0, import_node_child_process.execFile)(
      "security",
      ["find-generic-password", "-s", "Claude Code-credentials", "-a", user, "-w"],
      { timeout: 5e3 },
      (err, stdout) => {
        if (err || !stdout) return resolve(null);
        resolve(parseCreds(stdout));
      }
    );
  });
}
function readFileCredentials() {
  const file2 = import_node_path8.default.join(import_node_os3.default.homedir(), ".claude", ".credentials.json");
  try {
    return parseCreds(import_node_fs6.default.readFileSync(file2, "utf8"));
  } catch {
    return null;
  }
}
function parseCreds(raw) {
  try {
    const json2 = JSON.parse(raw);
    const oauth = json2.claudeAiOauth || json2;
    const accessToken = oauth.accessToken;
    if (typeof accessToken !== "string" || !accessToken) return null;
    const expiresAt = typeof oauth.expiresAt === "number" ? oauth.expiresAt : 0;
    return { accessToken, expiresAt };
  } catch {
    return null;
  }
}
function fetchUsage(accessToken) {
  return new Promise((resolve, reject) => {
    const req = (0, import_node_https.request)(
      USAGE_URL,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "anthropic-beta": OAUTH_BETA,
          "anthropic-version": "2023-06-01",
          Accept: "application/json"
        }
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => data += chunk);
        res.on("end", () => {
          if (res.statusCode === 401 || res.statusCode === 403) {
            resolve({ updatedAt: 0, source: "expired", note: "Open Claude Code" });
            return;
          }
          if (res.statusCode !== 200) {
            reject(new Error(`Usage endpoint status ${res.statusCode}`));
            return;
          }
          try {
            resolve(mapUsage(JSON.parse(data)));
          } catch (e) {
            reject(e);
          }
        });
      }
    );
    req.on("error", reject);
    req.setTimeout(8e3, () => req.destroy(new Error("Usage request timed out")));
    req.end();
  });
}
function mapUsage(json2) {
  const usage = { updatedAt: Date.now(), source: "api" };
  const five = toWindow(json2?.five_hour, FIVE_HOUR_MINUTES);
  if (five) assignWindow(usage, five);
  const week = mostBindingWeekly(json2);
  if (week) assignWindow(usage, week);
  if (!usage.fiveHour && !usage.weekly) {
    usage.source = "none";
    usage.note = "No usage data yet";
  }
  return usage;
}
function mostBindingWeekly(json2) {
  if (!json2 || typeof json2 !== "object") return void 0;
  let worst;
  for (const [key, raw] of Object.entries(json2)) {
    if (!key.startsWith("seven_day")) continue;
    const win = toWindow(raw, WEEKLY_MINUTES);
    if (win && (!worst || win.usedPercent > worst.usedPercent)) worst = win;
  }
  return worst;
}
function toWindow(raw, windowMinutes) {
  if (!raw || typeof raw !== "object") return void 0;
  const utilization = typeof raw.utilization === "number" ? raw.utilization : Number(raw.utilization);
  if (!Number.isFinite(utilization)) return void 0;
  const resetsAt = raw.resets_at ? Date.parse(raw.resets_at) : 0;
  return makeRateWindow(utilization, windowMinutes, Number.isNaN(resetsAt) ? 0 : resetsAt);
}

// src/actions/claude-key.ts
var REFRESH_INTERVAL_MS3 = 3e4;
var _ClaudeKeyAction_decorators, _init3, _a3;
_ClaudeKeyAction_decorators = [action({ UUID: "com.soomfon.ailimits.claude.key" })];
var ClaudeKeyAction = class extends (_a3 = SingletonAction) {
  instances = /* @__PURE__ */ new Map();
  pressStartTimes = /* @__PURE__ */ new Map();
  timer;
  constructor() {
    super();
    onClaudeUsageUpdated(() => {
      this.renderAll().catch((err) => plugin_default.logger.error(`ClaudeKeyAction update error: ${err}`));
    });
  }
  async onWillAppear(ev) {
    const settings2 = normalizeClaudeUsageSettings(ev.payload.settings);
    this.instances.set(ev.action.id, { action: ev.action, settings: settings2 });
    await ev.action.setSettings(settings2);
    this.start();
    await this.renderAll();
  }
  async onWillDisappear(ev) {
    this.instances.delete(ev.action.id);
    if (this.instances.size === 0) this.stop();
  }
  async onDidReceiveSettings(ev) {
    const settings2 = normalizeClaudeUsageSettings(ev.payload.settings);
    const instance = this.instances.get(ev.action.id);
    if (instance) {
      instance.settings = settings2;
      instance.action = ev.action;
    }
    await this.renderAll();
  }
  async onKeyDown(ev) {
    this.pressStartTimes.set(ev.action.id, Date.now());
  }
  async onKeyUp(ev) {
    const instance = this.instances.get(ev.action.id);
    if (!instance) return;
    const startTime = this.pressStartTimes.get(ev.action.id) || 0;
    const isLongPress = startTime > 0 && Date.now() - startTime > 500;
    this.pressStartTimes.delete(ev.action.id);
    if (isLongPress) {
      const paletteIndex = USAGE_PALETTES.findIndex((p) => p.id === instance.settings.accentPalette);
      const nextPaletteIndex = ((paletteIndex >= 0 ? paletteIndex : 0) + 1) % USAGE_PALETTES.length;
      instance.settings.accentPalette = USAGE_PALETTES[nextPaletteIndex].id;
    } else {
      instance.settings.style = nextStyle2(instance.settings.style);
    }
    await ev.action.setSettings(instance.settings);
    await this.renderAll();
  }
  start() {
    if (this.timer) return;
    this.timer = setInterval(() => this.renderAll(), REFRESH_INTERVAL_MS3);
  }
  stop() {
    if (!this.timer) return;
    clearInterval(this.timer);
    this.timer = void 0;
  }
  async renderAll() {
    try {
      const now = /* @__PURE__ */ new Date();
      const usage = getClaudeUsage();
      await Promise.all(Array.from(this.instances.values()).map(async (instance) => {
        const svg3 = UsageRenderer.renderKey("CLAUDE", instance.settings, usage, now);
        const dataUrl = `data:image/svg+xml;base64,${import_node_buffer3.Buffer.from(svg3).toString("base64")}`;
        await instance.action.setImage(dataUrl);
      }));
    } catch (err) {
      plugin_default.logger.error(`ClaudeKeyAction render error: ${err}`);
    }
  }
};
_init3 = __decoratorStart(_a3);
ClaudeKeyAction = __decorateElement(_init3, 0, "ClaudeKeyAction", _ClaudeKeyAction_decorators, ClaudeKeyAction);
__runInitializers(_init3, 1, ClaudeKeyAction);

// src/actions/claude-dial.ts
var import_node_buffer4 = require("node:buffer");
var REFRESH_INTERVAL_MS4 = 3e4;
var _ClaudeDialAction_decorators, _init4, _a4;
_ClaudeDialAction_decorators = [action({ UUID: "com.soomfon.ailimits.claude.dial" })];
var ClaudeDialAction = class extends (_a4 = SingletonAction) {
  instances = /* @__PURE__ */ new Map();
  timers = /* @__PURE__ */ new Map();
  constructor() {
    super();
    onClaudeUsageUpdated(() => {
      for (const id of this.instances.keys()) {
        this.render(id).catch((err) => plugin_default.logger.error(`ClaudeDialAction update error: ${err}`));
      }
    });
  }
  async onWillAppear(ev) {
    const settings2 = normalizeClaudeUsageSettings(ev.payload.settings);
    this.instances.set(ev.action.id, { action: ev.action, settings: settings2 });
    await ev.action.setSettings(settings2);
    await this.render(ev.action.id);
    this.schedule(ev.action.id);
  }
  async onWillDisappear(ev) {
    const timer = this.timers.get(ev.action.id);
    if (timer) clearTimeout(timer);
    this.timers.delete(ev.action.id);
    this.instances.delete(ev.action.id);
  }
  async onDidReceiveSettings(ev) {
    const settings2 = normalizeClaudeUsageSettings(ev.payload.settings);
    const instance = this.instances.get(ev.action.id);
    if (instance) {
      instance.settings = settings2;
      instance.action = ev.action;
    }
    await this.render(ev.action.id);
  }
  async onDialRotate(ev) {
    await this.cycleColor(ev.action.id, ev.payload.ticks >= 0 ? 1 : -1);
  }
  async onTouchTap(ev) {
    const instance = this.instances.get(ev.action.id);
    if (!instance) return;
    instance.settings.style = nextStyle2(instance.settings.style);
    await ev.action.setSettings(instance.settings);
    await this.render(ev.action.id);
  }
  async onDialDown(_ev) {
  }
  async onDialUp(ev) {
    const instance = this.instances.get(ev.action.id);
    if (!instance) return;
    refreshClaudeUsageNow();
    instance.settings.style = nextStyle2(instance.settings.style);
    await ev.action.setSettings(instance.settings);
    await this.render(ev.action.id);
  }
  async cycleColor(id, delta) {
    const instance = this.instances.get(id);
    if (!instance) return;
    const paletteIndex = USAGE_PALETTES.findIndex((p) => p.id === instance.settings.accentPalette);
    const nextPaletteIndex = ((paletteIndex >= 0 ? paletteIndex : 0) + delta + USAGE_PALETTES.length) % USAGE_PALETTES.length;
    instance.settings.accentPalette = USAGE_PALETTES[nextPaletteIndex].id;
    await instance.action.setSettings(instance.settings);
    await this.render(id);
  }
  schedule(id) {
    const existing = this.timers.get(id);
    if (existing) clearTimeout(existing);
    const timer = setTimeout(async () => {
      await this.render(id);
      this.schedule(id);
    }, REFRESH_INTERVAL_MS4);
    this.timers.set(id, timer);
  }
  async render(id) {
    const instance = this.instances.get(id);
    if (!instance) return;
    try {
      const now = /* @__PURE__ */ new Date();
      const usage = getClaudeUsage();
      const svg3 = UsageRenderer.renderDial("CLAUDE", instance.settings, usage, now);
      const dataUrl = `data:image/svg+xml;base64,${import_node_buffer4.Buffer.from(svg3).toString("base64")}`;
      if (instance.action.isDial()) {
        await instance.action.setFeedback({ canvas: dataUrl });
      }
    } catch (err) {
      plugin_default.logger.error(`ClaudeDialAction render error: ${err}`);
    }
  }
};
_init4 = __decoratorStart(_a4);
ClaudeDialAction = __decorateElement(_init4, 0, "ClaudeDialAction", _ClaudeDialAction_decorators, ClaudeDialAction);
__runInitializers(_init4, 1, ClaudeDialAction);

// src/actions/antigravity-key.ts
var import_node_buffer6 = require("node:buffer");

// src/utils/antigravity-usage-settings.ts
var DEFAULT_ANTIGRAVITY_USAGE_SETTINGS = {
  accentPalette: "blue-cyan",
  showResetTimer: true,
  modelIndex: 0,
  metric: "remaining"
};
var METRICS3 = ["remaining", "used"];
function boolSetting3(value, fallback) {
  if (typeof value === "undefined") return fallback;
  return String(value) === "true";
}
function isAccent3(value) {
  return USAGE_PALETTES.some((palette) => palette.id === value);
}
function isMetric3(value) {
  return METRICS3.includes(value);
}
function normalizeAntigravityUsageSettings(settings2 = {}) {
  const index = Number(settings2.modelIndex);
  return {
    accentPalette: isAccent3(settings2.accentPalette) ? settings2.accentPalette : DEFAULT_ANTIGRAVITY_USAGE_SETTINGS.accentPalette,
    showResetTimer: boolSetting3(settings2.showResetTimer, DEFAULT_ANTIGRAVITY_USAGE_SETTINGS.showResetTimer),
    modelIndex: Number.isFinite(index) && index >= 0 ? Math.floor(index) : 0,
    metric: isMetric3(settings2.metric) ? settings2.metric : DEFAULT_ANTIGRAVITY_USAGE_SETTINGS.metric
  };
}

// src/utils/antigravity-usage-api.ts
var import_node_child_process2 = require("node:child_process");
var import_node_https2 = require("node:https");
var import_node_http = require("node:http");
var import_node_buffer5 = require("node:buffer");

// src/utils/antigravity-types.ts
function friendlyModelName(modelId) {
  const id = modelId.replace(/@.*$/, "").replace(/^models\//i, "");
  return id.split("-").map((part) => /^\d/.test(part) ? part : part.charAt(0).toUpperCase() + part.slice(1)).join(" ").trim();
}
function isLegacyModel(modelId) {
  const m = /^gemini-(\d+)(?:\.(\d+))?/i.exec(modelId);
  if (!m) return false;
  const major = Number(m[1]);
  return major < 3;
}

// src/utils/antigravity-usage-api.ts
var UNLEASH_PATH = "/exa.language_server_pb.LanguageServerService/GetUnleashData";
var USER_STATUS_PATH = "/exa.language_server_pb.LanguageServerService/GetUserStatus";
var cachedEndpoint = null;
var store3 = createUsageStore({
  label: "Antigravity",
  ttlMs: 10 * 1e3,
  errorValue: () => ({ models: [], updatedAt: 0, source: "none", note: "Open Antigravity" }),
  fetch: fetchUsage2
});
var onAntigravityUsageUpdated = store3.onUpdated;
var getAntigravityUsage = () => store3.get();
async function fetchUsage2() {
  const local = await tryLocal();
  if (local && local.models.length > 0) return local;
  const cloud = await tryCloud().catch((err) => {
    plugin_default.logger.error(`Antigravity cloud fallback failed: ${err}`);
    return null;
  });
  if (cloud && cloud.models.length > 0) return cloud;
  return local ?? { models: [], updatedAt: 0, source: "no-auth", note: "Open Antigravity" };
}
async function tryLocal() {
  if (cachedEndpoint) {
    try {
      return await getUserStatus(cachedEndpoint);
    } catch {
      cachedEndpoint = null;
    }
  }
  const procs = await detectProcesses();
  for (const proc of procs.slice(0, MAX_PROC_CANDIDATES)) {
    const ports = await discoverPorts(proc.pid);
    if (proc.extensionServerPort) ports.push(proc.extensionServerPort);
    const endpoint = await probeForConnectApi(ports, proc.csrfToken);
    if (!endpoint) continue;
    try {
      const usage = await getUserStatus(endpoint);
      cachedEndpoint = endpoint;
      return usage;
    } catch {
    }
  }
  return null;
}
var MAX_PROC_CANDIDATES = 8;
function detectProcesses() {
  if (process.platform === "win32") return detectWindows();
  return detectUnix();
}
function byCsrfFirst(a, b) {
  return Number(Boolean(b.csrfToken)) - Number(Boolean(a.csrfToken));
}
function detectUnix() {
  return new Promise((resolve) => {
    (0, import_node_child_process2.execFile)("ps", ["-axww", "-o", "pid=,command="], { maxBuffer: 8 * 1024 * 1024 }, (err, stdout) => {
      if (err || !stdout) return resolve([]);
      const found = [];
      for (const line of stdout.split("\n")) {
        const lower = line.toLowerCase();
        if (!lower.includes("antigravity")) continue;
        if (lower.includes("server installation script")) continue;
        const hasSignal = lower.includes("language_server") || lower.includes("language-server") || line.includes("--csrf_token") || line.includes("--extension_server_port") || line.includes("exa.language_server_pb");
        if (!hasSignal) continue;
        const match = line.trim().match(/^(\d+)\s+(.*)$/);
        if (!match) continue;
        found.push({
          pid: parseInt(match[1], 10),
          csrfToken: extractArg(match[2], "--csrf_token") || void 0,
          extensionServerPort: portArg(match[2], "--extension_server_port")
        });
      }
      resolve(found.sort(byCsrfFirst));
    });
  });
}
async function detectWindows() {
  const viaPowerShell = await detectWindowsPowerShell();
  if (viaPowerShell.length > 0) return viaPowerShell;
  return detectWindowsWmic();
}
function parseWindowsProcesses(items) {
  const found = [];
  for (const it of items) {
    const cmd = typeof it?.CommandLine === "string" ? it.CommandLine : "";
    const pid = Number(it?.ProcessId);
    if (!cmd || !Number.isFinite(pid)) continue;
    if (!cmd.toLowerCase().includes("antigravity")) continue;
    found.push({
      pid,
      csrfToken: extractArg(cmd, "--csrf_token") || void 0,
      extensionServerPort: portArg(cmd, "--extension_server_port")
    });
  }
  return found.sort(byCsrfFirst);
}
function detectWindowsPowerShell() {
  const script = `$ErrorActionPreference='SilentlyContinue';$p=Get-CimInstance Win32_Process -Filter "CommandLine LIKE '%antigravity%'" | Select-Object ProcessId,CommandLine;ConvertTo-Json -Compress -InputObject @($p)`;
  const encoded = import_node_buffer5.Buffer.from(script, "utf16le").toString("base64");
  return new Promise((resolve) => {
    (0, import_node_child_process2.execFile)(
      "powershell",
      ["-NoProfile", "-NonInteractive", "-EncodedCommand", encoded],
      { maxBuffer: 16 * 1024 * 1024, windowsHide: true, timeout: 8e3 },
      (err, stdout) => {
        if (err || !stdout) return resolve([]);
        try {
          const parsed = JSON.parse(stdout);
          resolve(parseWindowsProcesses(Array.isArray(parsed) ? parsed : [parsed]));
        } catch {
          resolve([]);
        }
      }
    );
  });
}
function detectWindowsWmic() {
  return new Promise((resolve) => {
    (0, import_node_child_process2.execFile)(
      "wmic",
      ["process", "where", "commandline like '%antigravity%'", "get", "processid,commandline", "/format:csv"],
      { maxBuffer: 10 * 1024 * 1024, windowsHide: true },
      (err, stdout) => {
        if (err || !stdout) return resolve([]);
        const found = [];
        for (const line of stdout.split("\n")) {
          if (!line.toLowerCase().includes("antigravity")) continue;
          const parts = line.split(",");
          if (parts.length < 3) continue;
          const cmd = parts.slice(1, -1).join(",");
          const pid = parseInt(parts[parts.length - 1].trim(), 10);
          if (Number.isNaN(pid)) continue;
          found.push({
            pid,
            csrfToken: extractArg(cmd, "--csrf_token") || void 0,
            extensionServerPort: portArg(cmd, "--extension_server_port")
          });
        }
        resolve(found.sort(byCsrfFirst));
      }
    );
  });
}
function extractArg(cmd, name) {
  const eq = cmd.match(new RegExp(`${name}=([^\\s"']+|"[^"]*"|'[^']*')`, "i"));
  if (eq) return eq[1].replace(/^["']|["']$/g, "");
  const sp = cmd.match(new RegExp(`${name}\\s+([^\\s"']+|"[^"]*"|'[^']*')`, "i"));
  if (sp) return sp[1].replace(/^["']|["']$/g, "");
  return null;
}
function portArg(cmd, name) {
  const v = extractArg(cmd, name);
  const n = v ? parseInt(v, 10) : NaN;
  return Number.isNaN(n) ? void 0 : n;
}
function discoverPorts(pid) {
  if (process.platform === "win32") {
    return execLines("netstat", ["-ano"]).then((lines) => {
      const ports = [];
      for (const line of lines) {
        if (!line.includes("LISTENING")) continue;
        const parts = line.trim().split(/\s+/);
        if (parseInt(parts[parts.length - 1], 10) !== pid) continue;
        const m = parts[1]?.match(/:(\d+)$/);
        if (m) pushUnique(ports, parseInt(m[1], 10));
      }
      return ports;
    });
  }
  if (process.platform === "darwin") {
    return execLines("lsof", ["-nP", "-iTCP", "-sTCP:LISTEN", "-a", "-p", String(pid)]).then((lines) => {
      const ports = [];
      for (const line of lines) {
        const m = line.match(/:(\d+)\s+\(LISTEN\)/);
        if (m) pushUnique(ports, parseInt(m[1], 10));
      }
      return ports;
    });
  }
  return execLines("ss", ["-tlnp"]).then((lines) => {
    const ports = [];
    for (const line of lines) {
      if (!line.includes(`pid=${pid},`)) continue;
      const m = line.match(/:(\d+)\s/);
      if (m) pushUnique(ports, parseInt(m[1], 10));
    }
    return ports;
  }).catch(() => []);
}
function execLines(cmd, args) {
  return new Promise((resolve) => {
    (0, import_node_child_process2.execFile)(cmd, args, { maxBuffer: 4 * 1024 * 1024, windowsHide: true }, (err, stdout) => {
      resolve(err || !stdout ? [] : stdout.split("\n"));
    });
  });
}
function pushUnique(arr, n) {
  if (!Number.isNaN(n) && !arr.includes(n)) arr.push(n);
}
async function probeForConnectApi(ports, csrf) {
  const results = await Promise.all(ports.map((p) => probePort(p, csrf)));
  return results.find((r) => r !== null) ?? null;
}
async function probePort(port, csrf) {
  const https = await connectCall(`https://127.0.0.1:${port}`, UNLEASH_PATH, { wrapper_data: {} }, csrf, true).catch(() => null);
  if (https && (https.status === 200 || https.status === 401)) return { baseUrl: `https://127.0.0.1:${port}`, csrf };
  const http = await connectCall(`http://127.0.0.1:${port}`, UNLEASH_PATH, { wrapper_data: {} }, csrf, true).catch(() => null);
  if (http && (http.status === 200 || http.status === 401) && !http.body.toLowerCase().includes("https server")) {
    return { baseUrl: `http://127.0.0.1:${port}`, csrf };
  }
  return null;
}
async function getUserStatus(endpoint) {
  const res = await connectCall(
    endpoint.baseUrl,
    USER_STATUS_PATH,
    { metadata: { ideName: "antigravity", extensionName: "antigravity", locale: "en" } },
    endpoint.csrf,
    false
  );
  if (res.status < 200 || res.status >= 300) {
    throw new Error(`GetUserStatus HTTP ${res.status}`);
  }
  return mapUserStatus(JSON.parse(res.body));
}
function mapUserStatus(json2) {
  const us = json2?.userStatus ?? json2 ?? {};
  const configs = us?.cascadeModelConfigData?.clientModelConfigs;
  const models = [];
  if (Array.isArray(configs)) {
    for (const cfg of configs) {
      const modelId = cfg?.modelOrAlias?.model ?? cfg?.modelOrAlias?.alias ?? "";
      const label = cfg?.label ?? modelId;
      if (!label) continue;
      if (isLegacyModel(modelId) || /gemini 2\.\d/i.test(label)) continue;
      const fraction = Number(cfg?.quotaInfo?.remainingFraction);
      if (!Number.isFinite(fraction)) continue;
      const resetTime = cfg?.quotaInfo?.resetTime;
      const resetsAt = typeof resetTime === "string" ? Date.parse(resetTime) : 0;
      models.push({
        modelId: modelId || label,
        displayName: label,
        remainingPercent: Math.min(100, Math.max(0, fraction * 100)),
        tokenType: "",
        resetsAt: Number.isNaN(resetsAt) ? 0 : resetsAt
      });
    }
  }
  models.sort((a, b) => a.displayName.localeCompare(b.displayName));
  if (models.length === 0) {
    return { models: [], updatedAt: Date.now(), source: "none", note: "No model quota" };
  }
  return { models, updatedAt: Date.now(), source: "api" };
}
function connectCall(baseUrl, path8, body, csrf, isProbe) {
  return new Promise((resolve, reject) => {
    const url2 = new URL(path8, baseUrl);
    const isHttps = url2.protocol === "https:";
    const payload = JSON.stringify(body);
    const headers = {
      Accept: "application/json",
      "Content-Type": "application/json",
      "Connect-Protocol-Version": "1",
      "Content-Length": String(import_node_buffer5.Buffer.byteLength(payload))
    };
    if (csrf) headers["X-Codeium-Csrf-Token"] = csrf;
    const options = {
      hostname: url2.hostname,
      port: url2.port,
      path: url2.pathname,
      method: "POST",
      headers,
      timeout: isProbe ? 800 : 6e3
    };
    if (isHttps) options.rejectUnauthorized = false;
    const requestFn = isHttps ? import_node_https2.request : import_node_http.request;
    const req = requestFn(options, (res) => {
      let data = "";
      res.on("data", (chunk) => data += chunk);
      res.on("end", () => resolve({ status: res.statusCode || 0, body: data }));
    });
    req.on("error", reject);
    req.on("timeout", () => {
      req.destroy(new Error("timeout"));
    });
    req.write(payload);
    req.end();
  });
}
var CLOUD_BASE = "https://cloudcode-pa.googleapis.com";
var CLOUD_METADATA = { ideType: "ANTIGRAVITY", platform: "PLATFORM_UNSPECIFIED", pluginType: "GEMINI" };
async function tryCloud() {
  const token = await getCloudAccessToken();
  if (!token) return null;
  const load = await cloudPost("/v1internal:loadCodeAssist", { metadata: CLOUD_METADATA }, token);
  if (load.status === 401 || load.status === 403) {
    return { models: [], updatedAt: 0, source: "expired", note: "Re-run agy login" };
  }
  let project = "";
  try {
    const p = JSON.parse(load.body).cloudaicompanionProject;
    project = typeof p === "string" ? p : p?.id ?? "";
  } catch {
  }
  const res = await cloudPost("/v1internal:fetchAvailableModels", project ? { project } : {}, token);
  if (res.status !== 200) return null;
  return mapCloudModels(JSON.parse(res.body));
}
var KEYRING_SERVICE = "gemini";
var KEYRING_ACCOUNT = "antigravity";
var OAUTH_TOKEN_URL = "https://oauth2.googleapis.com/token";
var OAUTH_CLIENT_ID = "1071006060591-tmhssin2h21lcre235vtolojh4g403ep + ".apps.googleusercontent.com"";
var OAUTH_CLIENT_SECRET = " + "GOCSPX-"K58FWR486LdLJ1mLB8sXC4z6qDAf";
var TOKEN_BUFFER_MS = 60 * 1e3;
var cloudToken = null;
async function getCloudAccessToken() {
  if (cloudToken && Date.now() < cloudToken.expiresAt - TOKEN_BUFFER_MS) {
    return cloudToken.accessToken;
  }
  const creds = parseKeyringCreds(await readKeyringRaw());
  if (!creds) return null;
  if (creds.accessToken && creds.expiresAt && Date.now() < creds.expiresAt - TOKEN_BUFFER_MS) {
    cloudToken = { accessToken: creds.accessToken, expiresAt: creds.expiresAt };
    return creds.accessToken;
  }
  if (creds.refreshToken) {
    const refreshed = await refreshGoogleToken(creds.refreshToken).catch((err) => {
      plugin_default.logger.error(`Antigravity token refresh failed: ${err}`);
      return null;
    });
    if (refreshed) {
      cloudToken = refreshed;
      return refreshed.accessToken;
    }
  }
  return creds.accessToken ?? null;
}
function readKeyringRaw() {
  if (process.platform === "darwin") return readKeyringMac();
  if (process.platform === "win32") return readKeyringWindows();
  return readKeyringLinux();
}
function parseKeyringCreds(raw) {
  if (!raw) return null;
  try {
    let s = raw.trim();
    const prefix = "go-keyring-base64:";
    if (s.startsWith(prefix)) s = import_node_buffer5.Buffer.from(s.slice(prefix.length), "base64").toString("utf8");
    const t = JSON.parse(s).token ?? {};
    const expiresAt = typeof t.expiry === "string" ? Date.parse(t.expiry) : 0;
    return {
      accessToken: typeof t.access_token === "string" ? t.access_token : void 0,
      refreshToken: typeof t.refresh_token === "string" ? t.refresh_token : void 0,
      expiresAt: Number.isNaN(expiresAt) ? 0 : expiresAt
    };
  } catch {
    return null;
  }
}
function refreshGoogleToken(refreshToken) {
  return new Promise((resolve, reject) => {
    const form = new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
      client_id: OAUTH_CLIENT_ID,
      client_secret: OAUTH_CLIENT_SECRET
    }).toString();
    const req = (0, import_node_https2.request)(
      OAUTH_TOKEN_URL,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "Content-Length": String(import_node_buffer5.Buffer.byteLength(form))
        },
        timeout: 8e3
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => data += chunk);
        res.on("end", () => {
          try {
            const j = JSON.parse(data);
            if (res.statusCode === 200 && j.access_token) {
              resolve({ accessToken: j.access_token, expiresAt: Date.now() + (Number(j.expires_in) || 3600) * 1e3 });
            } else {
              reject(new Error(`token refresh HTTP ${res.statusCode}`));
            }
          } catch (e) {
            reject(e);
          }
        });
      }
    );
    req.on("error", reject);
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.write(form);
    req.end();
  });
}
function execGetString(cmd, args) {
  return new Promise((resolve) => {
    (0, import_node_child_process2.execFile)(cmd, args, { timeout: 6e3, maxBuffer: 1024 * 1024, windowsHide: true }, (err, stdout) => {
      resolve(err || !stdout ? null : stdout.toString());
    });
  });
}
function readKeyringMac() {
  return execGetString("security", ["find-generic-password", "-s", KEYRING_SERVICE, "-a", KEYRING_ACCOUNT, "-w"]);
}
function readKeyringLinux() {
  return execGetString("secret-tool", ["lookup", "service", KEYRING_SERVICE, "username", KEYRING_ACCOUNT]);
}
async function readKeyringWindows() {
  const target = `${KEYRING_SERVICE}:${KEYRING_ACCOUNT}`;
  const script = `
$ErrorActionPreference='Stop'
$src=@"
using System;
using System.Runtime.InteropServices;
public static class CredApi {
  [StructLayout(LayoutKind.Sequential)]
  public struct CREDENTIAL {
    public int Flags; public int Type; public IntPtr TargetName; public IntPtr Comment;
    public System.Runtime.InteropServices.ComTypes.FILETIME LastWritten;
    public int CredentialBlobSize; public IntPtr CredentialBlob; public int Persist;
    public int AttributeCount; public IntPtr Attributes; public IntPtr TargetAlias; public IntPtr UserName;
  }
  [DllImport("advapi32.dll", CharSet=CharSet.Unicode, SetLastError=true)]
  public static extern bool CredReadW(string target, int type, int flags, out IntPtr credential);
  [DllImport("advapi32.dll", SetLastError=true)]
  public static extern void CredFree(IntPtr cred);
}
"@
Add-Type -TypeDefinition $src | Out-Null
$ptr=[IntPtr]::Zero
if([CredApi]::CredReadW('${target}',1,0,[ref]$ptr)){
  $c=[System.Runtime.InteropServices.Marshal]::PtrToStructure($ptr,[type]([CredApi+CREDENTIAL]))
  $b=New-Object byte[] $c.CredentialBlobSize
  [System.Runtime.InteropServices.Marshal]::Copy($c.CredentialBlob,$b,0,$c.CredentialBlobSize)
  [CredApi]::CredFree($ptr)
  [Console]::Out.Write([Convert]::ToBase64String($b))
}`;
  const encoded = import_node_buffer5.Buffer.from(script, "utf16le").toString("base64");
  const out = await execGetString("powershell", ["-NoProfile", "-NonInteractive", "-EncodedCommand", encoded]);
  if (!out) return null;
  const blob = import_node_buffer5.Buffer.from(out.trim(), "base64");
  const utf8 = blob.toString("utf8");
  if (utf8.includes("go-keyring") || utf8.trim().startsWith("{")) return utf8;
  const utf16 = blob.toString("utf16le");
  if (utf16.includes("go-keyring") || utf16.trim().startsWith("{")) return utf16;
  return utf8;
}
function mapCloudModels(json2) {
  const models = json2?.models;
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  if (models && typeof models === "object") {
    for (const [id, raw] of Object.entries(models)) {
      const label = raw?.label ?? raw?.displayName ?? friendlyModelName(id);
      if (!/\([^)]+\)\s*$/.test(label)) continue;
      if (isLegacyModel(id) || /gemini 2\.\d/i.test(label)) continue;
      if (seen.has(label)) continue;
      const fraction = Number(raw?.quotaInfo?.remainingFraction);
      if (!Number.isFinite(fraction)) continue;
      seen.add(label);
      const resetTime = raw?.quotaInfo?.resetTime;
      const resetsAt = typeof resetTime === "string" ? Date.parse(resetTime) : 0;
      out.push({
        modelId: raw?.model ?? id,
        displayName: label,
        remainingPercent: Math.min(100, Math.max(0, fraction * 100)),
        tokenType: "",
        resetsAt: Number.isNaN(resetsAt) ? 0 : resetsAt
      });
    }
  }
  out.sort((a, b) => a.displayName.localeCompare(b.displayName));
  if (out.length === 0) return { models: [], updatedAt: Date.now(), source: "none", note: "No model quota" };
  return { models: out, updatedAt: Date.now(), source: "api" };
}
function cloudPost(path8, body, token) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify(body);
    const req = (0, import_node_https2.request)(
      `${CLOUD_BASE}${path8}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          "User-Agent": "antigravity",
          "Content-Length": String(import_node_buffer5.Buffer.byteLength(payload))
        },
        timeout: 8e3
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => data += chunk);
        res.on("end", () => resolve({ status: res.statusCode || 0, body: data }));
      }
    );
    req.on("error", reject);
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.write(payload);
    req.end();
  });
}

// src/utils/antigravity-renderer.ts
var FONT_FAMILY2 = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
var MONO_FAMILY2 = "'SF Mono', 'JetBrains Mono', Menlo, Consolas, monospace";
var LABEL = "ANTIGRAVITY";
var AntigravityRenderer = class {
  // -------------------------------------------------------------------------
  // Key (144 x 144) — one model at a time; press cycles to the next.
  // -------------------------------------------------------------------------
  static renderKey(rawSettings, usage, now) {
    const settings2 = normalizeAntigravityUsageSettings(rawSettings);
    const palette = getUsagePalette(settings2.accentPalette);
    const bg = `<rect x="0" y="0" width="144" height="144" rx="20" fill="${palette.background}"/>${keyWatermark(LABEL)}`;
    if (!usage) {
      return svg2(144, 144, `
        ${bg}
        ${centeredText2(72, 60, LABEL, 13, palette.muted, MONO_FAMILY2, 600)}
        ${centeredText2(72, 86, "Loading...", 13, palette.text, FONT_FAMILY2, 600)}
      `);
    }
    const models = usage.models ?? [];
    if (models.length === 0) {
      const { title, action: action2 } = emptyState(usage);
      const titleLines = wrapWords(title, 13);
      const lineH = 19;
      const blockH = titleLines.length * lineH + (action2 ? 24 : 0);
      const topY = 88 - blockH / 2 + 14;
      let body = centeredText2(72, 50, LABEL, 13, palette.muted, MONO_FAMILY2, 700);
      titleLines.forEach((line, i) => {
        body += centeredText2(72, topY + i * lineH, line, 15, palette.text, FONT_FAMILY2, 700);
      });
      if (action2) {
        body += centeredText2(72, topY + titleLines.length * lineH + 16, action2, 12.5, palette.warning, FONT_FAMILY2, 700);
      }
      return svg2(144, 144, `${bg}${body}`);
    }
    const index = settings2.modelIndex % models.length;
    const model = models[index];
    const lines = splitName(model.displayName);
    const color = quotaColor(palette, model.remainingPercent);
    const displayPct = metricPercent(model.remainingPercent, settings2.metric);
    const nameSvg = lines.length === 1 ? centeredText2(72, 52, lines[0], 15, palette.text, FONT_FAMILY2, 600) : `${centeredText2(72, 44, lines[0], 14, palette.text, FONT_FAMILY2, 600)}
         ${centeredText2(72, 62, lines[1], 14, palette.text, FONT_FAMILY2, 600)}`;
    let resetText = "";
    if (model.remainingPercent <= 0) {
      resetText = "Exhausted";
    } else if (settings2.showResetTimer && model.resetsAt) {
      resetText = `Rst: ${compactDuration2(Math.round((model.resetsAt - now.getTime()) / 1e3))}`;
    } else {
      resetText = "Available";
    }
    return svg2(144, 144, `
      ${bg}
      ${labelIcon(LABEL, 12, 26, 14)}
      ${textAt2(30, 26, LABEL, 10, palette.muted, MONO_FAMILY2, 600, "start")}
      ${textAt2(132, 18, `${index + 1}/${models.length}`, 9, palette.muted, MONO_FAMILY2, 600, "end")}
      ${nameSvg}
      ${centeredText2(72, 76, metricLabel(settings2.metric), 11, palette.muted, MONO_FAMILY2, 800)}
      ${centeredText2(72, 102, `${Math.round(displayPct)}%`, 30, color, FONT_FAMILY2, 800)}
      <rect x="14" y="110" width="116" height="8" rx="4" fill="${palette.track}"/>
      <rect x="14" y="110" width="${fmt3(barWidth(displayPct, 116))}" height="8" rx="4" fill="${color}"/>
      ${centeredText2(72, 132, resetText, 15, palette.muted, MONO_FAMILY2, 600)}
    `);
  }
  // -------------------------------------------------------------------------
  // Dial (200 x 100) — one model; push / rotate cycles to the next.
  // -------------------------------------------------------------------------
  static renderDial(rawSettings, usage, now) {
    const settings2 = normalizeAntigravityUsageSettings(rawSettings);
    const palette = getUsagePalette(settings2.accentPalette);
    const bg = `<rect x="0" y="0" width="200" height="100" fill="${palette.background}"/>${dialWatermark(LABEL)}`;
    if (!usage) {
      return svg2(200, 100, `
        ${bg}
        ${centeredText2(100, 44, LABEL, 13, palette.muted, MONO_FAMILY2, 600)}
        ${centeredText2(100, 66, "Loading...", 12, palette.muted, FONT_FAMILY2, 500)}
      `);
    }
    const models = usage.models ?? [];
    if (models.length === 0) {
      const { title, action: action2 } = emptyState(usage);
      const titleLines = wrapWords(title, 20);
      const topY = action2 ? 50 : 58;
      let inner = `${bg}${centeredText2(100, 30, LABEL, 13, palette.muted, MONO_FAMILY2, 600)}`;
      titleLines.forEach((line, i) => {
        inner += centeredText2(100, topY + i * 18, line, 15, palette.text, FONT_FAMILY2, 700);
      });
      if (action2) {
        inner += centeredText2(100, topY + titleLines.length * 18 + 18, action2, 13, palette.warning, FONT_FAMILY2, 700);
      }
      return svg2(200, 100, inner);
    }
    const index = settings2.modelIndex % models.length;
    const model = models[index];
    const lines = splitName(model.displayName);
    const color = quotaColor(palette, model.remainingPercent);
    const displayPct = metricPercent(model.remainingPercent, settings2.metric);
    const ring = donut2(44, 56, 28, 9, displayPct, model.remainingPercent, palette);
    const ringText = `
      ${centeredText2(44, 47, metricLabel(settings2.metric), 8, palette.muted, MONO_FAMILY2, 800)}
      ${centeredText2(44, 64, `${Math.round(displayPct)}%`, 17, color, FONT_FAMILY2, 700)}`;
    const nameSvg = lines.length === 1 ? textAt2(86, 42, lines[0], 13, palette.text, FONT_FAMILY2, 600, "start") : `${textAt2(86, 36, lines[0], 12, palette.text, FONT_FAMILY2, 600, "start")}
         ${textAt2(86, 52, lines[1], 12, palette.text, FONT_FAMILY2, 600, "start")}`;
    let resetText = "";
    if (model.remainingPercent <= 0) {
      resetText = "Quota Exhausted";
    } else if (settings2.showResetTimer && model.resetsAt) {
      resetText = `Rst: ${compactDuration2(Math.round((model.resetsAt - now.getTime()) / 1e3))}`;
    } else {
      resetText = "Quota Available";
    }
    return svg2(200, 100, `
      ${bg}
      ${labelIcon(LABEL, 10, 15, 9)}
      ${textAt2(22, 15, LABEL, 9, palette.muted, MONO_FAMILY2, 600, "start")}
      ${textAt2(190, 15, `${index + 1}/${models.length}`, 9, palette.muted, MONO_FAMILY2, 600, "end")}
      ${ring}
      ${ringText}
      ${nameSvg}
      <rect x="86" y="60" width="104" height="8" rx="4" fill="${palette.track}"/>
      <rect x="86" y="60" width="${fmt3(barWidth(displayPct, 104))}" height="8" rx="4" fill="${color}"/>
      ${textAt2(86, 82, resetText, 15, palette.muted, MONO_FAMILY2, 600, "start")}
    `);
  }
};
function barWidth(remainingPercent, full) {
  return Math.max(0, Math.min(full, remainingPercent / 100 * full));
}
function quotaColor(palette, remainingPercent) {
  if (remainingPercent <= 10) return palette.warning;
  return palette.accent;
}
function splitName(name) {
  const parenIdx = name.indexOf(" (");
  if (parenIdx > 0) return [name.slice(0, parenIdx), name.slice(parenIdx + 1)];
  if (name.length <= 16) return [name];
  const mid = Math.floor(name.length / 2);
  let best = name.lastIndexOf(" ", mid);
  if (best < 0) best = name.indexOf(" ", mid);
  if (best < 0) return [name];
  return [name.slice(0, best), name.slice(best + 1)];
}
function donut2(cx, cy, r, sw, fillPercent, remainingPercent, palette) {
  const circumference = 2 * Math.PI * r;
  const frac = Math.min(1, Math.max(0, fillPercent / 100));
  const fill = quotaColor(palette, remainingPercent);
  return `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${palette.track}" stroke-width="${sw}"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${fill}" stroke-width="${sw}"
      stroke-linecap="round" stroke-dasharray="${fmt3(frac * circumference)} ${fmt3(circumference)}"
      transform="rotate(-90 ${cx} ${cy})"/>
  `;
}
function compactDuration2(seconds) {
  if (seconds <= 0) return "0m";
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor(seconds % 86400 / 3600);
  const minutes = Math.floor(seconds % 3600 / 60);
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}
function svg2(width, height, inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${inner}</svg>`;
}
function centeredText2(x, y, text, size, color, family, weight) {
  return textAt2(x, y, text, size, color, family, weight, "middle");
}
function textAt2(x, y, text, size, color, family, weight, anchor) {
  return `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}" dominant-baseline="alphabetic">${esc3(text)}</text>`;
}
function esc3(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function fmt3(value) {
  return Number(value.toFixed(2)).toString();
}

// src/actions/antigravity-key.ts
var REFRESH_INTERVAL_MS5 = 1e4;
var _AntigravityKeyAction_decorators, _init5, _a5;
_AntigravityKeyAction_decorators = [action({ UUID: "com.soomfon.ailimits.antigravity.key" })];
var AntigravityKeyAction = class extends (_a5 = SingletonAction) {
  instances = /* @__PURE__ */ new Map();
  pressStartTimes = /* @__PURE__ */ new Map();
  timer;
  constructor() {
    super();
    onAntigravityUsageUpdated(() => {
      this.renderAll().catch((err) => plugin_default.logger.error(`AntigravityKeyAction update error: ${err}`));
    });
  }
  async onWillAppear(ev) {
    const settings2 = normalizeAntigravityUsageSettings(ev.payload.settings);
    this.instances.set(ev.action.id, { action: ev.action, settings: settings2 });
    await ev.action.setSettings(settings2);
    this.start();
    await this.renderAll();
  }
  async onWillDisappear(ev) {
    this.instances.delete(ev.action.id);
    if (this.instances.size === 0) this.stop();
  }
  async onDidReceiveSettings(ev) {
    const settings2 = normalizeAntigravityUsageSettings(ev.payload.settings);
    const instance = this.instances.get(ev.action.id);
    if (instance) {
      instance.settings = settings2;
      instance.action = ev.action;
    }
    await this.renderAll();
  }
  async onKeyDown(ev) {
    this.pressStartTimes.set(ev.action.id, Date.now());
  }
  async onKeyUp(ev) {
    const instance = this.instances.get(ev.action.id);
    if (!instance) return;
    const startTime = this.pressStartTimes.get(ev.action.id) || 0;
    const isLongPress = startTime > 0 && Date.now() - startTime > 500;
    this.pressStartTimes.delete(ev.action.id);
    if (isLongPress) {
      const paletteIndex = USAGE_PALETTES.findIndex((p) => p.id === instance.settings.accentPalette);
      const nextPaletteIndex = ((paletteIndex >= 0 ? paletteIndex : 0) + 1) % USAGE_PALETTES.length;
      instance.settings.accentPalette = USAGE_PALETTES[nextPaletteIndex].id;
    } else {
      const usage = getAntigravityUsage();
      const count = usage?.models?.length || 1;
      instance.settings.modelIndex = ((instance.settings.modelIndex || 0) + 1) % count;
    }
    await ev.action.setSettings(instance.settings);
    await this.renderAll();
  }
  start() {
    if (this.timer) return;
    this.timer = setInterval(() => this.renderAll(), REFRESH_INTERVAL_MS5);
  }
  stop() {
    if (!this.timer) return;
    clearInterval(this.timer);
    this.timer = void 0;
  }
  async renderAll() {
    try {
      const now = /* @__PURE__ */ new Date();
      const usage = getAntigravityUsage();
      await Promise.all(Array.from(this.instances.values()).map(async (instance) => {
        const svg3 = AntigravityRenderer.renderKey(instance.settings, usage, now);
        const dataUrl = `data:image/svg+xml;base64,${import_node_buffer6.Buffer.from(svg3).toString("base64")}`;
        await instance.action.setImage(dataUrl);
      }));
    } catch (err) {
      plugin_default.logger.error(`AntigravityKeyAction render error: ${err}`);
    }
  }
};
_init5 = __decoratorStart(_a5);
AntigravityKeyAction = __decorateElement(_init5, 0, "AntigravityKeyAction", _AntigravityKeyAction_decorators, AntigravityKeyAction);
__runInitializers(_init5, 1, AntigravityKeyAction);

// src/actions/antigravity-dial.ts
var import_node_buffer7 = require("node:buffer");
var REFRESH_INTERVAL_MS6 = 1e4;
var _AntigravityDialAction_decorators, _init6, _a6;
_AntigravityDialAction_decorators = [action({ UUID: "com.soomfon.ailimits.antigravity.dial" })];
var AntigravityDialAction = class extends (_a6 = SingletonAction) {
  instances = /* @__PURE__ */ new Map();
  timers = /* @__PURE__ */ new Map();
  constructor() {
    super();
    onAntigravityUsageUpdated(() => {
      for (const id of this.instances.keys()) {
        this.render(id).catch((err) => plugin_default.logger.error(`AntigravityDialAction update error: ${err}`));
      }
    });
  }
  async onWillAppear(ev) {
    const settings2 = normalizeAntigravityUsageSettings(ev.payload.settings);
    this.instances.set(ev.action.id, { action: ev.action, settings: settings2 });
    await ev.action.setSettings(settings2);
    await this.render(ev.action.id);
    this.schedule(ev.action.id);
  }
  async onWillDisappear(ev) {
    const timer = this.timers.get(ev.action.id);
    if (timer) clearTimeout(timer);
    this.timers.delete(ev.action.id);
    this.instances.delete(ev.action.id);
  }
  async onDidReceiveSettings(ev) {
    const settings2 = normalizeAntigravityUsageSettings(ev.payload.settings);
    const instance = this.instances.get(ev.action.id);
    if (instance) {
      instance.settings = settings2;
      instance.action = ev.action;
    }
    await this.render(ev.action.id);
  }
  async onDialRotate(ev) {
    await this.cycle(ev.action.id, ev.payload.ticks >= 0 ? 1 : -1);
  }
  async onTouchTap(ev) {
    await this.cycleColor(ev.action.id, 1);
  }
  async onDialUp(ev) {
    await this.cycleColor(ev.action.id, 1);
  }
  async cycle(id, delta) {
    const instance = this.instances.get(id);
    if (!instance) return;
    const usage = getAntigravityUsage();
    const count = usage?.models.length || 1;
    instance.settings.modelIndex = ((instance.settings.modelIndex + delta) % count + count) % count;
    await instance.action.setSettings(instance.settings);
    await this.render(id);
  }
  async cycleColor(id, delta) {
    const instance = this.instances.get(id);
    if (!instance) return;
    const paletteIndex = USAGE_PALETTES.findIndex((p) => p.id === instance.settings.accentPalette);
    const nextPaletteIndex = ((paletteIndex >= 0 ? paletteIndex : 0) + delta + USAGE_PALETTES.length) % USAGE_PALETTES.length;
    instance.settings.accentPalette = USAGE_PALETTES[nextPaletteIndex].id;
    await instance.action.setSettings(instance.settings);
    await this.render(id);
  }
  schedule(id) {
    const existing = this.timers.get(id);
    if (existing) clearTimeout(existing);
    const timer = setTimeout(async () => {
      await this.render(id);
      this.schedule(id);
    }, REFRESH_INTERVAL_MS6);
    this.timers.set(id, timer);
  }
  async render(id) {
    const instance = this.instances.get(id);
    if (!instance) return;
    try {
      const now = /* @__PURE__ */ new Date();
      const usage = getAntigravityUsage();
      const svg3 = AntigravityRenderer.renderDial(instance.settings, usage, now);
      const dataUrl = `data:image/svg+xml;base64,${import_node_buffer7.Buffer.from(svg3).toString("base64")}`;
      if (instance.action.isDial()) {
        await instance.action.setFeedback({ canvas: dataUrl });
      }
    } catch (err) {
      plugin_default.logger.error(`AntigravityDialAction render error: ${err}`);
    }
  }
};
_init6 = __decoratorStart(_a6);
AntigravityDialAction = __decorateElement(_init6, 0, "AntigravityDialAction", _AntigravityDialAction_decorators, AntigravityDialAction);
__runInitializers(_init6, 1, AntigravityDialAction);

// src/plugin.ts
plugin_default.logger.setLevel("error");
plugin_default.actions.registerAction(new CodexKeyAction());
plugin_default.actions.registerAction(new CodexDialAction());
plugin_default.actions.registerAction(new ClaudeKeyAction());
plugin_default.actions.registerAction(new ClaudeDialAction());
plugin_default.actions.registerAction(new AntigravityKeyAction());
plugin_default.actions.registerAction(new AntigravityDialAction());
plugin_default.connect();
/*! Bundled license information:

@elgato/schemas/dist/streamdeck/plugins/index.mjs:
  (**!
   * @author Elgato
   * @module elgato/streamdeck
   * @license MIT
   * @copyright Copyright (c) Corsair Memory Inc.
   *)
*/
