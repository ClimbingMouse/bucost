// BuCost 1.0 · 操作按钮与本地账本
"use strict";
var BuCost = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __commonJS = (cb, mod) => function __require2() {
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
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // (disabled):crypto
  var require_crypto = __commonJS({
    "(disabled):crypto"() {
    }
  });

  // node_modules/tweetnacl/nacl-fast.js
  var require_nacl_fast = __commonJS({
    "node_modules/tweetnacl/nacl-fast.js"(exports, module) {
      (function(nacl2) {
        "use strict";
        var gf = function(init) {
          var i, r = new Float64Array(16);
          if (init) for (i = 0; i < init.length; i++) r[i] = init[i];
          return r;
        };
        var randombytes = function() {
          throw new Error("no PRNG");
        };
        var _0 = new Uint8Array(16);
        var _9 = new Uint8Array(32);
        _9[0] = 9;
        var gf0 = gf(), gf1 = gf([1]), _121665 = gf([56129, 1]), D = gf([30883, 4953, 19914, 30187, 55467, 16705, 2637, 112, 59544, 30585, 16505, 36039, 65139, 11119, 27886, 20995]), D2 = gf([61785, 9906, 39828, 60374, 45398, 33411, 5274, 224, 53552, 61171, 33010, 6542, 64743, 22239, 55772, 9222]), X = gf([54554, 36645, 11616, 51542, 42930, 38181, 51040, 26924, 56412, 64982, 57905, 49316, 21502, 52590, 14035, 8553]), Y = gf([26200, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214]), I = gf([41136, 18958, 6951, 50414, 58488, 44335, 6150, 12099, 55207, 15867, 153, 11085, 57099, 20417, 9344, 11139]);
        function ts64(x, i, h, l) {
          x[i] = h >> 24 & 255;
          x[i + 1] = h >> 16 & 255;
          x[i + 2] = h >> 8 & 255;
          x[i + 3] = h & 255;
          x[i + 4] = l >> 24 & 255;
          x[i + 5] = l >> 16 & 255;
          x[i + 6] = l >> 8 & 255;
          x[i + 7] = l & 255;
        }
        function vn(x, xi, y, yi, n) {
          var i, d = 0;
          for (i = 0; i < n; i++) d |= x[xi + i] ^ y[yi + i];
          return (1 & d - 1 >>> 8) - 1;
        }
        function crypto_verify_16(x, xi, y, yi) {
          return vn(x, xi, y, yi, 16);
        }
        function crypto_verify_32(x, xi, y, yi) {
          return vn(x, xi, y, yi, 32);
        }
        function core_salsa20(o, p, k, c) {
          var j0 = c[0] & 255 | (c[1] & 255) << 8 | (c[2] & 255) << 16 | (c[3] & 255) << 24, j1 = k[0] & 255 | (k[1] & 255) << 8 | (k[2] & 255) << 16 | (k[3] & 255) << 24, j2 = k[4] & 255 | (k[5] & 255) << 8 | (k[6] & 255) << 16 | (k[7] & 255) << 24, j3 = k[8] & 255 | (k[9] & 255) << 8 | (k[10] & 255) << 16 | (k[11] & 255) << 24, j4 = k[12] & 255 | (k[13] & 255) << 8 | (k[14] & 255) << 16 | (k[15] & 255) << 24, j5 = c[4] & 255 | (c[5] & 255) << 8 | (c[6] & 255) << 16 | (c[7] & 255) << 24, j6 = p[0] & 255 | (p[1] & 255) << 8 | (p[2] & 255) << 16 | (p[3] & 255) << 24, j7 = p[4] & 255 | (p[5] & 255) << 8 | (p[6] & 255) << 16 | (p[7] & 255) << 24, j8 = p[8] & 255 | (p[9] & 255) << 8 | (p[10] & 255) << 16 | (p[11] & 255) << 24, j9 = p[12] & 255 | (p[13] & 255) << 8 | (p[14] & 255) << 16 | (p[15] & 255) << 24, j10 = c[8] & 255 | (c[9] & 255) << 8 | (c[10] & 255) << 16 | (c[11] & 255) << 24, j11 = k[16] & 255 | (k[17] & 255) << 8 | (k[18] & 255) << 16 | (k[19] & 255) << 24, j12 = k[20] & 255 | (k[21] & 255) << 8 | (k[22] & 255) << 16 | (k[23] & 255) << 24, j13 = k[24] & 255 | (k[25] & 255) << 8 | (k[26] & 255) << 16 | (k[27] & 255) << 24, j14 = k[28] & 255 | (k[29] & 255) << 8 | (k[30] & 255) << 16 | (k[31] & 255) << 24, j15 = c[12] & 255 | (c[13] & 255) << 8 | (c[14] & 255) << 16 | (c[15] & 255) << 24;
          var x0 = j0, x1 = j1, x2 = j2, x3 = j3, x4 = j4, x5 = j5, x6 = j6, x7 = j7, x8 = j8, x9 = j9, x10 = j10, x11 = j11, x12 = j12, x13 = j13, x14 = j14, x15 = j15, u;
          for (var i = 0; i < 20; i += 2) {
            u = x0 + x12 | 0;
            x4 ^= u << 7 | u >>> 32 - 7;
            u = x4 + x0 | 0;
            x8 ^= u << 9 | u >>> 32 - 9;
            u = x8 + x4 | 0;
            x12 ^= u << 13 | u >>> 32 - 13;
            u = x12 + x8 | 0;
            x0 ^= u << 18 | u >>> 32 - 18;
            u = x5 + x1 | 0;
            x9 ^= u << 7 | u >>> 32 - 7;
            u = x9 + x5 | 0;
            x13 ^= u << 9 | u >>> 32 - 9;
            u = x13 + x9 | 0;
            x1 ^= u << 13 | u >>> 32 - 13;
            u = x1 + x13 | 0;
            x5 ^= u << 18 | u >>> 32 - 18;
            u = x10 + x6 | 0;
            x14 ^= u << 7 | u >>> 32 - 7;
            u = x14 + x10 | 0;
            x2 ^= u << 9 | u >>> 32 - 9;
            u = x2 + x14 | 0;
            x6 ^= u << 13 | u >>> 32 - 13;
            u = x6 + x2 | 0;
            x10 ^= u << 18 | u >>> 32 - 18;
            u = x15 + x11 | 0;
            x3 ^= u << 7 | u >>> 32 - 7;
            u = x3 + x15 | 0;
            x7 ^= u << 9 | u >>> 32 - 9;
            u = x7 + x3 | 0;
            x11 ^= u << 13 | u >>> 32 - 13;
            u = x11 + x7 | 0;
            x15 ^= u << 18 | u >>> 32 - 18;
            u = x0 + x3 | 0;
            x1 ^= u << 7 | u >>> 32 - 7;
            u = x1 + x0 | 0;
            x2 ^= u << 9 | u >>> 32 - 9;
            u = x2 + x1 | 0;
            x3 ^= u << 13 | u >>> 32 - 13;
            u = x3 + x2 | 0;
            x0 ^= u << 18 | u >>> 32 - 18;
            u = x5 + x4 | 0;
            x6 ^= u << 7 | u >>> 32 - 7;
            u = x6 + x5 | 0;
            x7 ^= u << 9 | u >>> 32 - 9;
            u = x7 + x6 | 0;
            x4 ^= u << 13 | u >>> 32 - 13;
            u = x4 + x7 | 0;
            x5 ^= u << 18 | u >>> 32 - 18;
            u = x10 + x9 | 0;
            x11 ^= u << 7 | u >>> 32 - 7;
            u = x11 + x10 | 0;
            x8 ^= u << 9 | u >>> 32 - 9;
            u = x8 + x11 | 0;
            x9 ^= u << 13 | u >>> 32 - 13;
            u = x9 + x8 | 0;
            x10 ^= u << 18 | u >>> 32 - 18;
            u = x15 + x14 | 0;
            x12 ^= u << 7 | u >>> 32 - 7;
            u = x12 + x15 | 0;
            x13 ^= u << 9 | u >>> 32 - 9;
            u = x13 + x12 | 0;
            x14 ^= u << 13 | u >>> 32 - 13;
            u = x14 + x13 | 0;
            x15 ^= u << 18 | u >>> 32 - 18;
          }
          x0 = x0 + j0 | 0;
          x1 = x1 + j1 | 0;
          x2 = x2 + j2 | 0;
          x3 = x3 + j3 | 0;
          x4 = x4 + j4 | 0;
          x5 = x5 + j5 | 0;
          x6 = x6 + j6 | 0;
          x7 = x7 + j7 | 0;
          x8 = x8 + j8 | 0;
          x9 = x9 + j9 | 0;
          x10 = x10 + j10 | 0;
          x11 = x11 + j11 | 0;
          x12 = x12 + j12 | 0;
          x13 = x13 + j13 | 0;
          x14 = x14 + j14 | 0;
          x15 = x15 + j15 | 0;
          o[0] = x0 >>> 0 & 255;
          o[1] = x0 >>> 8 & 255;
          o[2] = x0 >>> 16 & 255;
          o[3] = x0 >>> 24 & 255;
          o[4] = x1 >>> 0 & 255;
          o[5] = x1 >>> 8 & 255;
          o[6] = x1 >>> 16 & 255;
          o[7] = x1 >>> 24 & 255;
          o[8] = x2 >>> 0 & 255;
          o[9] = x2 >>> 8 & 255;
          o[10] = x2 >>> 16 & 255;
          o[11] = x2 >>> 24 & 255;
          o[12] = x3 >>> 0 & 255;
          o[13] = x3 >>> 8 & 255;
          o[14] = x3 >>> 16 & 255;
          o[15] = x3 >>> 24 & 255;
          o[16] = x4 >>> 0 & 255;
          o[17] = x4 >>> 8 & 255;
          o[18] = x4 >>> 16 & 255;
          o[19] = x4 >>> 24 & 255;
          o[20] = x5 >>> 0 & 255;
          o[21] = x5 >>> 8 & 255;
          o[22] = x5 >>> 16 & 255;
          o[23] = x5 >>> 24 & 255;
          o[24] = x6 >>> 0 & 255;
          o[25] = x6 >>> 8 & 255;
          o[26] = x6 >>> 16 & 255;
          o[27] = x6 >>> 24 & 255;
          o[28] = x7 >>> 0 & 255;
          o[29] = x7 >>> 8 & 255;
          o[30] = x7 >>> 16 & 255;
          o[31] = x7 >>> 24 & 255;
          o[32] = x8 >>> 0 & 255;
          o[33] = x8 >>> 8 & 255;
          o[34] = x8 >>> 16 & 255;
          o[35] = x8 >>> 24 & 255;
          o[36] = x9 >>> 0 & 255;
          o[37] = x9 >>> 8 & 255;
          o[38] = x9 >>> 16 & 255;
          o[39] = x9 >>> 24 & 255;
          o[40] = x10 >>> 0 & 255;
          o[41] = x10 >>> 8 & 255;
          o[42] = x10 >>> 16 & 255;
          o[43] = x10 >>> 24 & 255;
          o[44] = x11 >>> 0 & 255;
          o[45] = x11 >>> 8 & 255;
          o[46] = x11 >>> 16 & 255;
          o[47] = x11 >>> 24 & 255;
          o[48] = x12 >>> 0 & 255;
          o[49] = x12 >>> 8 & 255;
          o[50] = x12 >>> 16 & 255;
          o[51] = x12 >>> 24 & 255;
          o[52] = x13 >>> 0 & 255;
          o[53] = x13 >>> 8 & 255;
          o[54] = x13 >>> 16 & 255;
          o[55] = x13 >>> 24 & 255;
          o[56] = x14 >>> 0 & 255;
          o[57] = x14 >>> 8 & 255;
          o[58] = x14 >>> 16 & 255;
          o[59] = x14 >>> 24 & 255;
          o[60] = x15 >>> 0 & 255;
          o[61] = x15 >>> 8 & 255;
          o[62] = x15 >>> 16 & 255;
          o[63] = x15 >>> 24 & 255;
        }
        function core_hsalsa20(o, p, k, c) {
          var j0 = c[0] & 255 | (c[1] & 255) << 8 | (c[2] & 255) << 16 | (c[3] & 255) << 24, j1 = k[0] & 255 | (k[1] & 255) << 8 | (k[2] & 255) << 16 | (k[3] & 255) << 24, j2 = k[4] & 255 | (k[5] & 255) << 8 | (k[6] & 255) << 16 | (k[7] & 255) << 24, j3 = k[8] & 255 | (k[9] & 255) << 8 | (k[10] & 255) << 16 | (k[11] & 255) << 24, j4 = k[12] & 255 | (k[13] & 255) << 8 | (k[14] & 255) << 16 | (k[15] & 255) << 24, j5 = c[4] & 255 | (c[5] & 255) << 8 | (c[6] & 255) << 16 | (c[7] & 255) << 24, j6 = p[0] & 255 | (p[1] & 255) << 8 | (p[2] & 255) << 16 | (p[3] & 255) << 24, j7 = p[4] & 255 | (p[5] & 255) << 8 | (p[6] & 255) << 16 | (p[7] & 255) << 24, j8 = p[8] & 255 | (p[9] & 255) << 8 | (p[10] & 255) << 16 | (p[11] & 255) << 24, j9 = p[12] & 255 | (p[13] & 255) << 8 | (p[14] & 255) << 16 | (p[15] & 255) << 24, j10 = c[8] & 255 | (c[9] & 255) << 8 | (c[10] & 255) << 16 | (c[11] & 255) << 24, j11 = k[16] & 255 | (k[17] & 255) << 8 | (k[18] & 255) << 16 | (k[19] & 255) << 24, j12 = k[20] & 255 | (k[21] & 255) << 8 | (k[22] & 255) << 16 | (k[23] & 255) << 24, j13 = k[24] & 255 | (k[25] & 255) << 8 | (k[26] & 255) << 16 | (k[27] & 255) << 24, j14 = k[28] & 255 | (k[29] & 255) << 8 | (k[30] & 255) << 16 | (k[31] & 255) << 24, j15 = c[12] & 255 | (c[13] & 255) << 8 | (c[14] & 255) << 16 | (c[15] & 255) << 24;
          var x0 = j0, x1 = j1, x2 = j2, x3 = j3, x4 = j4, x5 = j5, x6 = j6, x7 = j7, x8 = j8, x9 = j9, x10 = j10, x11 = j11, x12 = j12, x13 = j13, x14 = j14, x15 = j15, u;
          for (var i = 0; i < 20; i += 2) {
            u = x0 + x12 | 0;
            x4 ^= u << 7 | u >>> 32 - 7;
            u = x4 + x0 | 0;
            x8 ^= u << 9 | u >>> 32 - 9;
            u = x8 + x4 | 0;
            x12 ^= u << 13 | u >>> 32 - 13;
            u = x12 + x8 | 0;
            x0 ^= u << 18 | u >>> 32 - 18;
            u = x5 + x1 | 0;
            x9 ^= u << 7 | u >>> 32 - 7;
            u = x9 + x5 | 0;
            x13 ^= u << 9 | u >>> 32 - 9;
            u = x13 + x9 | 0;
            x1 ^= u << 13 | u >>> 32 - 13;
            u = x1 + x13 | 0;
            x5 ^= u << 18 | u >>> 32 - 18;
            u = x10 + x6 | 0;
            x14 ^= u << 7 | u >>> 32 - 7;
            u = x14 + x10 | 0;
            x2 ^= u << 9 | u >>> 32 - 9;
            u = x2 + x14 | 0;
            x6 ^= u << 13 | u >>> 32 - 13;
            u = x6 + x2 | 0;
            x10 ^= u << 18 | u >>> 32 - 18;
            u = x15 + x11 | 0;
            x3 ^= u << 7 | u >>> 32 - 7;
            u = x3 + x15 | 0;
            x7 ^= u << 9 | u >>> 32 - 9;
            u = x7 + x3 | 0;
            x11 ^= u << 13 | u >>> 32 - 13;
            u = x11 + x7 | 0;
            x15 ^= u << 18 | u >>> 32 - 18;
            u = x0 + x3 | 0;
            x1 ^= u << 7 | u >>> 32 - 7;
            u = x1 + x0 | 0;
            x2 ^= u << 9 | u >>> 32 - 9;
            u = x2 + x1 | 0;
            x3 ^= u << 13 | u >>> 32 - 13;
            u = x3 + x2 | 0;
            x0 ^= u << 18 | u >>> 32 - 18;
            u = x5 + x4 | 0;
            x6 ^= u << 7 | u >>> 32 - 7;
            u = x6 + x5 | 0;
            x7 ^= u << 9 | u >>> 32 - 9;
            u = x7 + x6 | 0;
            x4 ^= u << 13 | u >>> 32 - 13;
            u = x4 + x7 | 0;
            x5 ^= u << 18 | u >>> 32 - 18;
            u = x10 + x9 | 0;
            x11 ^= u << 7 | u >>> 32 - 7;
            u = x11 + x10 | 0;
            x8 ^= u << 9 | u >>> 32 - 9;
            u = x8 + x11 | 0;
            x9 ^= u << 13 | u >>> 32 - 13;
            u = x9 + x8 | 0;
            x10 ^= u << 18 | u >>> 32 - 18;
            u = x15 + x14 | 0;
            x12 ^= u << 7 | u >>> 32 - 7;
            u = x12 + x15 | 0;
            x13 ^= u << 9 | u >>> 32 - 9;
            u = x13 + x12 | 0;
            x14 ^= u << 13 | u >>> 32 - 13;
            u = x14 + x13 | 0;
            x15 ^= u << 18 | u >>> 32 - 18;
          }
          o[0] = x0 >>> 0 & 255;
          o[1] = x0 >>> 8 & 255;
          o[2] = x0 >>> 16 & 255;
          o[3] = x0 >>> 24 & 255;
          o[4] = x5 >>> 0 & 255;
          o[5] = x5 >>> 8 & 255;
          o[6] = x5 >>> 16 & 255;
          o[7] = x5 >>> 24 & 255;
          o[8] = x10 >>> 0 & 255;
          o[9] = x10 >>> 8 & 255;
          o[10] = x10 >>> 16 & 255;
          o[11] = x10 >>> 24 & 255;
          o[12] = x15 >>> 0 & 255;
          o[13] = x15 >>> 8 & 255;
          o[14] = x15 >>> 16 & 255;
          o[15] = x15 >>> 24 & 255;
          o[16] = x6 >>> 0 & 255;
          o[17] = x6 >>> 8 & 255;
          o[18] = x6 >>> 16 & 255;
          o[19] = x6 >>> 24 & 255;
          o[20] = x7 >>> 0 & 255;
          o[21] = x7 >>> 8 & 255;
          o[22] = x7 >>> 16 & 255;
          o[23] = x7 >>> 24 & 255;
          o[24] = x8 >>> 0 & 255;
          o[25] = x8 >>> 8 & 255;
          o[26] = x8 >>> 16 & 255;
          o[27] = x8 >>> 24 & 255;
          o[28] = x9 >>> 0 & 255;
          o[29] = x9 >>> 8 & 255;
          o[30] = x9 >>> 16 & 255;
          o[31] = x9 >>> 24 & 255;
        }
        function crypto_core_salsa20(out, inp, k, c) {
          core_salsa20(out, inp, k, c);
        }
        function crypto_core_hsalsa20(out, inp, k, c) {
          core_hsalsa20(out, inp, k, c);
        }
        var sigma = new Uint8Array([101, 120, 112, 97, 110, 100, 32, 51, 50, 45, 98, 121, 116, 101, 32, 107]);
        function crypto_stream_salsa20_xor(c, cpos, m, mpos, b, n, k) {
          var z = new Uint8Array(16), x = new Uint8Array(64);
          var u, i;
          for (i = 0; i < 16; i++) z[i] = 0;
          for (i = 0; i < 8; i++) z[i] = n[i];
          while (b >= 64) {
            crypto_core_salsa20(x, z, k, sigma);
            for (i = 0; i < 64; i++) c[cpos + i] = m[mpos + i] ^ x[i];
            u = 1;
            for (i = 8; i < 16; i++) {
              u = u + (z[i] & 255) | 0;
              z[i] = u & 255;
              u >>>= 8;
            }
            b -= 64;
            cpos += 64;
            mpos += 64;
          }
          if (b > 0) {
            crypto_core_salsa20(x, z, k, sigma);
            for (i = 0; i < b; i++) c[cpos + i] = m[mpos + i] ^ x[i];
          }
          return 0;
        }
        function crypto_stream_salsa20(c, cpos, b, n, k) {
          var z = new Uint8Array(16), x = new Uint8Array(64);
          var u, i;
          for (i = 0; i < 16; i++) z[i] = 0;
          for (i = 0; i < 8; i++) z[i] = n[i];
          while (b >= 64) {
            crypto_core_salsa20(x, z, k, sigma);
            for (i = 0; i < 64; i++) c[cpos + i] = x[i];
            u = 1;
            for (i = 8; i < 16; i++) {
              u = u + (z[i] & 255) | 0;
              z[i] = u & 255;
              u >>>= 8;
            }
            b -= 64;
            cpos += 64;
          }
          if (b > 0) {
            crypto_core_salsa20(x, z, k, sigma);
            for (i = 0; i < b; i++) c[cpos + i] = x[i];
          }
          return 0;
        }
        function crypto_stream(c, cpos, d, n, k) {
          var s = new Uint8Array(32);
          crypto_core_hsalsa20(s, n, k, sigma);
          var sn = new Uint8Array(8);
          for (var i = 0; i < 8; i++) sn[i] = n[i + 16];
          return crypto_stream_salsa20(c, cpos, d, sn, s);
        }
        function crypto_stream_xor(c, cpos, m, mpos, d, n, k) {
          var s = new Uint8Array(32);
          crypto_core_hsalsa20(s, n, k, sigma);
          var sn = new Uint8Array(8);
          for (var i = 0; i < 8; i++) sn[i] = n[i + 16];
          return crypto_stream_salsa20_xor(c, cpos, m, mpos, d, sn, s);
        }
        var poly1305 = function(key) {
          this.buffer = new Uint8Array(16);
          this.r = new Uint16Array(10);
          this.h = new Uint16Array(10);
          this.pad = new Uint16Array(8);
          this.leftover = 0;
          this.fin = 0;
          var t0, t1, t2, t3, t4, t5, t6, t7;
          t0 = key[0] & 255 | (key[1] & 255) << 8;
          this.r[0] = t0 & 8191;
          t1 = key[2] & 255 | (key[3] & 255) << 8;
          this.r[1] = (t0 >>> 13 | t1 << 3) & 8191;
          t2 = key[4] & 255 | (key[5] & 255) << 8;
          this.r[2] = (t1 >>> 10 | t2 << 6) & 7939;
          t3 = key[6] & 255 | (key[7] & 255) << 8;
          this.r[3] = (t2 >>> 7 | t3 << 9) & 8191;
          t4 = key[8] & 255 | (key[9] & 255) << 8;
          this.r[4] = (t3 >>> 4 | t4 << 12) & 255;
          this.r[5] = t4 >>> 1 & 8190;
          t5 = key[10] & 255 | (key[11] & 255) << 8;
          this.r[6] = (t4 >>> 14 | t5 << 2) & 8191;
          t6 = key[12] & 255 | (key[13] & 255) << 8;
          this.r[7] = (t5 >>> 11 | t6 << 5) & 8065;
          t7 = key[14] & 255 | (key[15] & 255) << 8;
          this.r[8] = (t6 >>> 8 | t7 << 8) & 8191;
          this.r[9] = t7 >>> 5 & 127;
          this.pad[0] = key[16] & 255 | (key[17] & 255) << 8;
          this.pad[1] = key[18] & 255 | (key[19] & 255) << 8;
          this.pad[2] = key[20] & 255 | (key[21] & 255) << 8;
          this.pad[3] = key[22] & 255 | (key[23] & 255) << 8;
          this.pad[4] = key[24] & 255 | (key[25] & 255) << 8;
          this.pad[5] = key[26] & 255 | (key[27] & 255) << 8;
          this.pad[6] = key[28] & 255 | (key[29] & 255) << 8;
          this.pad[7] = key[30] & 255 | (key[31] & 255) << 8;
        };
        poly1305.prototype.blocks = function(m, mpos, bytes2) {
          var hibit = this.fin ? 0 : 1 << 11;
          var t0, t1, t2, t3, t4, t5, t6, t7, c;
          var d0, d1, d2, d3, d4, d5, d6, d7, d8, d9;
          var h0 = this.h[0], h1 = this.h[1], h2 = this.h[2], h3 = this.h[3], h4 = this.h[4], h5 = this.h[5], h6 = this.h[6], h7 = this.h[7], h8 = this.h[8], h9 = this.h[9];
          var r0 = this.r[0], r1 = this.r[1], r2 = this.r[2], r3 = this.r[3], r4 = this.r[4], r5 = this.r[5], r6 = this.r[6], r7 = this.r[7], r8 = this.r[8], r9 = this.r[9];
          while (bytes2 >= 16) {
            t0 = m[mpos + 0] & 255 | (m[mpos + 1] & 255) << 8;
            h0 += t0 & 8191;
            t1 = m[mpos + 2] & 255 | (m[mpos + 3] & 255) << 8;
            h1 += (t0 >>> 13 | t1 << 3) & 8191;
            t2 = m[mpos + 4] & 255 | (m[mpos + 5] & 255) << 8;
            h2 += (t1 >>> 10 | t2 << 6) & 8191;
            t3 = m[mpos + 6] & 255 | (m[mpos + 7] & 255) << 8;
            h3 += (t2 >>> 7 | t3 << 9) & 8191;
            t4 = m[mpos + 8] & 255 | (m[mpos + 9] & 255) << 8;
            h4 += (t3 >>> 4 | t4 << 12) & 8191;
            h5 += t4 >>> 1 & 8191;
            t5 = m[mpos + 10] & 255 | (m[mpos + 11] & 255) << 8;
            h6 += (t4 >>> 14 | t5 << 2) & 8191;
            t6 = m[mpos + 12] & 255 | (m[mpos + 13] & 255) << 8;
            h7 += (t5 >>> 11 | t6 << 5) & 8191;
            t7 = m[mpos + 14] & 255 | (m[mpos + 15] & 255) << 8;
            h8 += (t6 >>> 8 | t7 << 8) & 8191;
            h9 += t7 >>> 5 | hibit;
            c = 0;
            d0 = c;
            d0 += h0 * r0;
            d0 += h1 * (5 * r9);
            d0 += h2 * (5 * r8);
            d0 += h3 * (5 * r7);
            d0 += h4 * (5 * r6);
            c = d0 >>> 13;
            d0 &= 8191;
            d0 += h5 * (5 * r5);
            d0 += h6 * (5 * r4);
            d0 += h7 * (5 * r3);
            d0 += h8 * (5 * r2);
            d0 += h9 * (5 * r1);
            c += d0 >>> 13;
            d0 &= 8191;
            d1 = c;
            d1 += h0 * r1;
            d1 += h1 * r0;
            d1 += h2 * (5 * r9);
            d1 += h3 * (5 * r8);
            d1 += h4 * (5 * r7);
            c = d1 >>> 13;
            d1 &= 8191;
            d1 += h5 * (5 * r6);
            d1 += h6 * (5 * r5);
            d1 += h7 * (5 * r4);
            d1 += h8 * (5 * r3);
            d1 += h9 * (5 * r2);
            c += d1 >>> 13;
            d1 &= 8191;
            d2 = c;
            d2 += h0 * r2;
            d2 += h1 * r1;
            d2 += h2 * r0;
            d2 += h3 * (5 * r9);
            d2 += h4 * (5 * r8);
            c = d2 >>> 13;
            d2 &= 8191;
            d2 += h5 * (5 * r7);
            d2 += h6 * (5 * r6);
            d2 += h7 * (5 * r5);
            d2 += h8 * (5 * r4);
            d2 += h9 * (5 * r3);
            c += d2 >>> 13;
            d2 &= 8191;
            d3 = c;
            d3 += h0 * r3;
            d3 += h1 * r2;
            d3 += h2 * r1;
            d3 += h3 * r0;
            d3 += h4 * (5 * r9);
            c = d3 >>> 13;
            d3 &= 8191;
            d3 += h5 * (5 * r8);
            d3 += h6 * (5 * r7);
            d3 += h7 * (5 * r6);
            d3 += h8 * (5 * r5);
            d3 += h9 * (5 * r4);
            c += d3 >>> 13;
            d3 &= 8191;
            d4 = c;
            d4 += h0 * r4;
            d4 += h1 * r3;
            d4 += h2 * r2;
            d4 += h3 * r1;
            d4 += h4 * r0;
            c = d4 >>> 13;
            d4 &= 8191;
            d4 += h5 * (5 * r9);
            d4 += h6 * (5 * r8);
            d4 += h7 * (5 * r7);
            d4 += h8 * (5 * r6);
            d4 += h9 * (5 * r5);
            c += d4 >>> 13;
            d4 &= 8191;
            d5 = c;
            d5 += h0 * r5;
            d5 += h1 * r4;
            d5 += h2 * r3;
            d5 += h3 * r2;
            d5 += h4 * r1;
            c = d5 >>> 13;
            d5 &= 8191;
            d5 += h5 * r0;
            d5 += h6 * (5 * r9);
            d5 += h7 * (5 * r8);
            d5 += h8 * (5 * r7);
            d5 += h9 * (5 * r6);
            c += d5 >>> 13;
            d5 &= 8191;
            d6 = c;
            d6 += h0 * r6;
            d6 += h1 * r5;
            d6 += h2 * r4;
            d6 += h3 * r3;
            d6 += h4 * r2;
            c = d6 >>> 13;
            d6 &= 8191;
            d6 += h5 * r1;
            d6 += h6 * r0;
            d6 += h7 * (5 * r9);
            d6 += h8 * (5 * r8);
            d6 += h9 * (5 * r7);
            c += d6 >>> 13;
            d6 &= 8191;
            d7 = c;
            d7 += h0 * r7;
            d7 += h1 * r6;
            d7 += h2 * r5;
            d7 += h3 * r4;
            d7 += h4 * r3;
            c = d7 >>> 13;
            d7 &= 8191;
            d7 += h5 * r2;
            d7 += h6 * r1;
            d7 += h7 * r0;
            d7 += h8 * (5 * r9);
            d7 += h9 * (5 * r8);
            c += d7 >>> 13;
            d7 &= 8191;
            d8 = c;
            d8 += h0 * r8;
            d8 += h1 * r7;
            d8 += h2 * r6;
            d8 += h3 * r5;
            d8 += h4 * r4;
            c = d8 >>> 13;
            d8 &= 8191;
            d8 += h5 * r3;
            d8 += h6 * r2;
            d8 += h7 * r1;
            d8 += h8 * r0;
            d8 += h9 * (5 * r9);
            c += d8 >>> 13;
            d8 &= 8191;
            d9 = c;
            d9 += h0 * r9;
            d9 += h1 * r8;
            d9 += h2 * r7;
            d9 += h3 * r6;
            d9 += h4 * r5;
            c = d9 >>> 13;
            d9 &= 8191;
            d9 += h5 * r4;
            d9 += h6 * r3;
            d9 += h7 * r2;
            d9 += h8 * r1;
            d9 += h9 * r0;
            c += d9 >>> 13;
            d9 &= 8191;
            c = (c << 2) + c | 0;
            c = c + d0 | 0;
            d0 = c & 8191;
            c = c >>> 13;
            d1 += c;
            h0 = d0;
            h1 = d1;
            h2 = d2;
            h3 = d3;
            h4 = d4;
            h5 = d5;
            h6 = d6;
            h7 = d7;
            h8 = d8;
            h9 = d9;
            mpos += 16;
            bytes2 -= 16;
          }
          this.h[0] = h0;
          this.h[1] = h1;
          this.h[2] = h2;
          this.h[3] = h3;
          this.h[4] = h4;
          this.h[5] = h5;
          this.h[6] = h6;
          this.h[7] = h7;
          this.h[8] = h8;
          this.h[9] = h9;
        };
        poly1305.prototype.finish = function(mac, macpos) {
          var g = new Uint16Array(10);
          var c, mask, f, i;
          if (this.leftover) {
            i = this.leftover;
            this.buffer[i++] = 1;
            for (; i < 16; i++) this.buffer[i] = 0;
            this.fin = 1;
            this.blocks(this.buffer, 0, 16);
          }
          c = this.h[1] >>> 13;
          this.h[1] &= 8191;
          for (i = 2; i < 10; i++) {
            this.h[i] += c;
            c = this.h[i] >>> 13;
            this.h[i] &= 8191;
          }
          this.h[0] += c * 5;
          c = this.h[0] >>> 13;
          this.h[0] &= 8191;
          this.h[1] += c;
          c = this.h[1] >>> 13;
          this.h[1] &= 8191;
          this.h[2] += c;
          g[0] = this.h[0] + 5;
          c = g[0] >>> 13;
          g[0] &= 8191;
          for (i = 1; i < 10; i++) {
            g[i] = this.h[i] + c;
            c = g[i] >>> 13;
            g[i] &= 8191;
          }
          g[9] -= 1 << 13;
          mask = (c ^ 1) - 1;
          for (i = 0; i < 10; i++) g[i] &= mask;
          mask = ~mask;
          for (i = 0; i < 10; i++) this.h[i] = this.h[i] & mask | g[i];
          this.h[0] = (this.h[0] | this.h[1] << 13) & 65535;
          this.h[1] = (this.h[1] >>> 3 | this.h[2] << 10) & 65535;
          this.h[2] = (this.h[2] >>> 6 | this.h[3] << 7) & 65535;
          this.h[3] = (this.h[3] >>> 9 | this.h[4] << 4) & 65535;
          this.h[4] = (this.h[4] >>> 12 | this.h[5] << 1 | this.h[6] << 14) & 65535;
          this.h[5] = (this.h[6] >>> 2 | this.h[7] << 11) & 65535;
          this.h[6] = (this.h[7] >>> 5 | this.h[8] << 8) & 65535;
          this.h[7] = (this.h[8] >>> 8 | this.h[9] << 5) & 65535;
          f = this.h[0] + this.pad[0];
          this.h[0] = f & 65535;
          for (i = 1; i < 8; i++) {
            f = (this.h[i] + this.pad[i] | 0) + (f >>> 16) | 0;
            this.h[i] = f & 65535;
          }
          mac[macpos + 0] = this.h[0] >>> 0 & 255;
          mac[macpos + 1] = this.h[0] >>> 8 & 255;
          mac[macpos + 2] = this.h[1] >>> 0 & 255;
          mac[macpos + 3] = this.h[1] >>> 8 & 255;
          mac[macpos + 4] = this.h[2] >>> 0 & 255;
          mac[macpos + 5] = this.h[2] >>> 8 & 255;
          mac[macpos + 6] = this.h[3] >>> 0 & 255;
          mac[macpos + 7] = this.h[3] >>> 8 & 255;
          mac[macpos + 8] = this.h[4] >>> 0 & 255;
          mac[macpos + 9] = this.h[4] >>> 8 & 255;
          mac[macpos + 10] = this.h[5] >>> 0 & 255;
          mac[macpos + 11] = this.h[5] >>> 8 & 255;
          mac[macpos + 12] = this.h[6] >>> 0 & 255;
          mac[macpos + 13] = this.h[6] >>> 8 & 255;
          mac[macpos + 14] = this.h[7] >>> 0 & 255;
          mac[macpos + 15] = this.h[7] >>> 8 & 255;
        };
        poly1305.prototype.update = function(m, mpos, bytes2) {
          var i, want;
          if (this.leftover) {
            want = 16 - this.leftover;
            if (want > bytes2)
              want = bytes2;
            for (i = 0; i < want; i++)
              this.buffer[this.leftover + i] = m[mpos + i];
            bytes2 -= want;
            mpos += want;
            this.leftover += want;
            if (this.leftover < 16)
              return;
            this.blocks(this.buffer, 0, 16);
            this.leftover = 0;
          }
          if (bytes2 >= 16) {
            want = bytes2 - bytes2 % 16;
            this.blocks(m, mpos, want);
            mpos += want;
            bytes2 -= want;
          }
          if (bytes2) {
            for (i = 0; i < bytes2; i++)
              this.buffer[this.leftover + i] = m[mpos + i];
            this.leftover += bytes2;
          }
        };
        function crypto_onetimeauth(out, outpos, m, mpos, n, k) {
          var s = new poly1305(k);
          s.update(m, mpos, n);
          s.finish(out, outpos);
          return 0;
        }
        function crypto_onetimeauth_verify(h, hpos, m, mpos, n, k) {
          var x = new Uint8Array(16);
          crypto_onetimeauth(x, 0, m, mpos, n, k);
          return crypto_verify_16(h, hpos, x, 0);
        }
        function crypto_secretbox(c, m, d, n, k) {
          var i;
          if (d < 32) return -1;
          crypto_stream_xor(c, 0, m, 0, d, n, k);
          crypto_onetimeauth(c, 16, c, 32, d - 32, c);
          for (i = 0; i < 16; i++) c[i] = 0;
          return 0;
        }
        function crypto_secretbox_open(m, c, d, n, k) {
          var i;
          var x = new Uint8Array(32);
          if (d < 32) return -1;
          crypto_stream(x, 0, 32, n, k);
          if (crypto_onetimeauth_verify(c, 16, c, 32, d - 32, x) !== 0) return -1;
          crypto_stream_xor(m, 0, c, 0, d, n, k);
          for (i = 0; i < 32; i++) m[i] = 0;
          return 0;
        }
        function set25519(r, a) {
          var i;
          for (i = 0; i < 16; i++) r[i] = a[i] | 0;
        }
        function car25519(o) {
          var i, v, c = 1;
          for (i = 0; i < 16; i++) {
            v = o[i] + c + 65535;
            c = Math.floor(v / 65536);
            o[i] = v - c * 65536;
          }
          o[0] += c - 1 + 37 * (c - 1);
        }
        function sel25519(p, q, b) {
          var t, c = ~(b - 1);
          for (var i = 0; i < 16; i++) {
            t = c & (p[i] ^ q[i]);
            p[i] ^= t;
            q[i] ^= t;
          }
        }
        function pack25519(o, n) {
          var i, j, b;
          var m = gf(), t = gf();
          for (i = 0; i < 16; i++) t[i] = n[i];
          car25519(t);
          car25519(t);
          car25519(t);
          for (j = 0; j < 2; j++) {
            m[0] = t[0] - 65517;
            for (i = 1; i < 15; i++) {
              m[i] = t[i] - 65535 - (m[i - 1] >> 16 & 1);
              m[i - 1] &= 65535;
            }
            m[15] = t[15] - 32767 - (m[14] >> 16 & 1);
            b = m[15] >> 16 & 1;
            m[14] &= 65535;
            sel25519(t, m, 1 - b);
          }
          for (i = 0; i < 16; i++) {
            o[2 * i] = t[i] & 255;
            o[2 * i + 1] = t[i] >> 8;
          }
        }
        function neq25519(a, b) {
          var c = new Uint8Array(32), d = new Uint8Array(32);
          pack25519(c, a);
          pack25519(d, b);
          return crypto_verify_32(c, 0, d, 0);
        }
        function par25519(a) {
          var d = new Uint8Array(32);
          pack25519(d, a);
          return d[0] & 1;
        }
        function unpack25519(o, n) {
          var i;
          for (i = 0; i < 16; i++) o[i] = n[2 * i] + (n[2 * i + 1] << 8);
          o[15] &= 32767;
        }
        function A(o, a, b) {
          for (var i = 0; i < 16; i++) o[i] = a[i] + b[i];
        }
        function Z(o, a, b) {
          for (var i = 0; i < 16; i++) o[i] = a[i] - b[i];
        }
        function M(o, a, b) {
          var v, c, t0 = 0, t1 = 0, t2 = 0, t3 = 0, t4 = 0, t5 = 0, t6 = 0, t7 = 0, t8 = 0, t9 = 0, t10 = 0, t11 = 0, t12 = 0, t13 = 0, t14 = 0, t15 = 0, t16 = 0, t17 = 0, t18 = 0, t19 = 0, t20 = 0, t21 = 0, t22 = 0, t23 = 0, t24 = 0, t25 = 0, t26 = 0, t27 = 0, t28 = 0, t29 = 0, t30 = 0, b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3], b4 = b[4], b5 = b[5], b6 = b[6], b7 = b[7], b8 = b[8], b9 = b[9], b10 = b[10], b11 = b[11], b12 = b[12], b13 = b[13], b14 = b[14], b15 = b[15];
          v = a[0];
          t0 += v * b0;
          t1 += v * b1;
          t2 += v * b2;
          t3 += v * b3;
          t4 += v * b4;
          t5 += v * b5;
          t6 += v * b6;
          t7 += v * b7;
          t8 += v * b8;
          t9 += v * b9;
          t10 += v * b10;
          t11 += v * b11;
          t12 += v * b12;
          t13 += v * b13;
          t14 += v * b14;
          t15 += v * b15;
          v = a[1];
          t1 += v * b0;
          t2 += v * b1;
          t3 += v * b2;
          t4 += v * b3;
          t5 += v * b4;
          t6 += v * b5;
          t7 += v * b6;
          t8 += v * b7;
          t9 += v * b8;
          t10 += v * b9;
          t11 += v * b10;
          t12 += v * b11;
          t13 += v * b12;
          t14 += v * b13;
          t15 += v * b14;
          t16 += v * b15;
          v = a[2];
          t2 += v * b0;
          t3 += v * b1;
          t4 += v * b2;
          t5 += v * b3;
          t6 += v * b4;
          t7 += v * b5;
          t8 += v * b6;
          t9 += v * b7;
          t10 += v * b8;
          t11 += v * b9;
          t12 += v * b10;
          t13 += v * b11;
          t14 += v * b12;
          t15 += v * b13;
          t16 += v * b14;
          t17 += v * b15;
          v = a[3];
          t3 += v * b0;
          t4 += v * b1;
          t5 += v * b2;
          t6 += v * b3;
          t7 += v * b4;
          t8 += v * b5;
          t9 += v * b6;
          t10 += v * b7;
          t11 += v * b8;
          t12 += v * b9;
          t13 += v * b10;
          t14 += v * b11;
          t15 += v * b12;
          t16 += v * b13;
          t17 += v * b14;
          t18 += v * b15;
          v = a[4];
          t4 += v * b0;
          t5 += v * b1;
          t6 += v * b2;
          t7 += v * b3;
          t8 += v * b4;
          t9 += v * b5;
          t10 += v * b6;
          t11 += v * b7;
          t12 += v * b8;
          t13 += v * b9;
          t14 += v * b10;
          t15 += v * b11;
          t16 += v * b12;
          t17 += v * b13;
          t18 += v * b14;
          t19 += v * b15;
          v = a[5];
          t5 += v * b0;
          t6 += v * b1;
          t7 += v * b2;
          t8 += v * b3;
          t9 += v * b4;
          t10 += v * b5;
          t11 += v * b6;
          t12 += v * b7;
          t13 += v * b8;
          t14 += v * b9;
          t15 += v * b10;
          t16 += v * b11;
          t17 += v * b12;
          t18 += v * b13;
          t19 += v * b14;
          t20 += v * b15;
          v = a[6];
          t6 += v * b0;
          t7 += v * b1;
          t8 += v * b2;
          t9 += v * b3;
          t10 += v * b4;
          t11 += v * b5;
          t12 += v * b6;
          t13 += v * b7;
          t14 += v * b8;
          t15 += v * b9;
          t16 += v * b10;
          t17 += v * b11;
          t18 += v * b12;
          t19 += v * b13;
          t20 += v * b14;
          t21 += v * b15;
          v = a[7];
          t7 += v * b0;
          t8 += v * b1;
          t9 += v * b2;
          t10 += v * b3;
          t11 += v * b4;
          t12 += v * b5;
          t13 += v * b6;
          t14 += v * b7;
          t15 += v * b8;
          t16 += v * b9;
          t17 += v * b10;
          t18 += v * b11;
          t19 += v * b12;
          t20 += v * b13;
          t21 += v * b14;
          t22 += v * b15;
          v = a[8];
          t8 += v * b0;
          t9 += v * b1;
          t10 += v * b2;
          t11 += v * b3;
          t12 += v * b4;
          t13 += v * b5;
          t14 += v * b6;
          t15 += v * b7;
          t16 += v * b8;
          t17 += v * b9;
          t18 += v * b10;
          t19 += v * b11;
          t20 += v * b12;
          t21 += v * b13;
          t22 += v * b14;
          t23 += v * b15;
          v = a[9];
          t9 += v * b0;
          t10 += v * b1;
          t11 += v * b2;
          t12 += v * b3;
          t13 += v * b4;
          t14 += v * b5;
          t15 += v * b6;
          t16 += v * b7;
          t17 += v * b8;
          t18 += v * b9;
          t19 += v * b10;
          t20 += v * b11;
          t21 += v * b12;
          t22 += v * b13;
          t23 += v * b14;
          t24 += v * b15;
          v = a[10];
          t10 += v * b0;
          t11 += v * b1;
          t12 += v * b2;
          t13 += v * b3;
          t14 += v * b4;
          t15 += v * b5;
          t16 += v * b6;
          t17 += v * b7;
          t18 += v * b8;
          t19 += v * b9;
          t20 += v * b10;
          t21 += v * b11;
          t22 += v * b12;
          t23 += v * b13;
          t24 += v * b14;
          t25 += v * b15;
          v = a[11];
          t11 += v * b0;
          t12 += v * b1;
          t13 += v * b2;
          t14 += v * b3;
          t15 += v * b4;
          t16 += v * b5;
          t17 += v * b6;
          t18 += v * b7;
          t19 += v * b8;
          t20 += v * b9;
          t21 += v * b10;
          t22 += v * b11;
          t23 += v * b12;
          t24 += v * b13;
          t25 += v * b14;
          t26 += v * b15;
          v = a[12];
          t12 += v * b0;
          t13 += v * b1;
          t14 += v * b2;
          t15 += v * b3;
          t16 += v * b4;
          t17 += v * b5;
          t18 += v * b6;
          t19 += v * b7;
          t20 += v * b8;
          t21 += v * b9;
          t22 += v * b10;
          t23 += v * b11;
          t24 += v * b12;
          t25 += v * b13;
          t26 += v * b14;
          t27 += v * b15;
          v = a[13];
          t13 += v * b0;
          t14 += v * b1;
          t15 += v * b2;
          t16 += v * b3;
          t17 += v * b4;
          t18 += v * b5;
          t19 += v * b6;
          t20 += v * b7;
          t21 += v * b8;
          t22 += v * b9;
          t23 += v * b10;
          t24 += v * b11;
          t25 += v * b12;
          t26 += v * b13;
          t27 += v * b14;
          t28 += v * b15;
          v = a[14];
          t14 += v * b0;
          t15 += v * b1;
          t16 += v * b2;
          t17 += v * b3;
          t18 += v * b4;
          t19 += v * b5;
          t20 += v * b6;
          t21 += v * b7;
          t22 += v * b8;
          t23 += v * b9;
          t24 += v * b10;
          t25 += v * b11;
          t26 += v * b12;
          t27 += v * b13;
          t28 += v * b14;
          t29 += v * b15;
          v = a[15];
          t15 += v * b0;
          t16 += v * b1;
          t17 += v * b2;
          t18 += v * b3;
          t19 += v * b4;
          t20 += v * b5;
          t21 += v * b6;
          t22 += v * b7;
          t23 += v * b8;
          t24 += v * b9;
          t25 += v * b10;
          t26 += v * b11;
          t27 += v * b12;
          t28 += v * b13;
          t29 += v * b14;
          t30 += v * b15;
          t0 += 38 * t16;
          t1 += 38 * t17;
          t2 += 38 * t18;
          t3 += 38 * t19;
          t4 += 38 * t20;
          t5 += 38 * t21;
          t6 += 38 * t22;
          t7 += 38 * t23;
          t8 += 38 * t24;
          t9 += 38 * t25;
          t10 += 38 * t26;
          t11 += 38 * t27;
          t12 += 38 * t28;
          t13 += 38 * t29;
          t14 += 38 * t30;
          c = 1;
          v = t0 + c + 65535;
          c = Math.floor(v / 65536);
          t0 = v - c * 65536;
          v = t1 + c + 65535;
          c = Math.floor(v / 65536);
          t1 = v - c * 65536;
          v = t2 + c + 65535;
          c = Math.floor(v / 65536);
          t2 = v - c * 65536;
          v = t3 + c + 65535;
          c = Math.floor(v / 65536);
          t3 = v - c * 65536;
          v = t4 + c + 65535;
          c = Math.floor(v / 65536);
          t4 = v - c * 65536;
          v = t5 + c + 65535;
          c = Math.floor(v / 65536);
          t5 = v - c * 65536;
          v = t6 + c + 65535;
          c = Math.floor(v / 65536);
          t6 = v - c * 65536;
          v = t7 + c + 65535;
          c = Math.floor(v / 65536);
          t7 = v - c * 65536;
          v = t8 + c + 65535;
          c = Math.floor(v / 65536);
          t8 = v - c * 65536;
          v = t9 + c + 65535;
          c = Math.floor(v / 65536);
          t9 = v - c * 65536;
          v = t10 + c + 65535;
          c = Math.floor(v / 65536);
          t10 = v - c * 65536;
          v = t11 + c + 65535;
          c = Math.floor(v / 65536);
          t11 = v - c * 65536;
          v = t12 + c + 65535;
          c = Math.floor(v / 65536);
          t12 = v - c * 65536;
          v = t13 + c + 65535;
          c = Math.floor(v / 65536);
          t13 = v - c * 65536;
          v = t14 + c + 65535;
          c = Math.floor(v / 65536);
          t14 = v - c * 65536;
          v = t15 + c + 65535;
          c = Math.floor(v / 65536);
          t15 = v - c * 65536;
          t0 += c - 1 + 37 * (c - 1);
          c = 1;
          v = t0 + c + 65535;
          c = Math.floor(v / 65536);
          t0 = v - c * 65536;
          v = t1 + c + 65535;
          c = Math.floor(v / 65536);
          t1 = v - c * 65536;
          v = t2 + c + 65535;
          c = Math.floor(v / 65536);
          t2 = v - c * 65536;
          v = t3 + c + 65535;
          c = Math.floor(v / 65536);
          t3 = v - c * 65536;
          v = t4 + c + 65535;
          c = Math.floor(v / 65536);
          t4 = v - c * 65536;
          v = t5 + c + 65535;
          c = Math.floor(v / 65536);
          t5 = v - c * 65536;
          v = t6 + c + 65535;
          c = Math.floor(v / 65536);
          t6 = v - c * 65536;
          v = t7 + c + 65535;
          c = Math.floor(v / 65536);
          t7 = v - c * 65536;
          v = t8 + c + 65535;
          c = Math.floor(v / 65536);
          t8 = v - c * 65536;
          v = t9 + c + 65535;
          c = Math.floor(v / 65536);
          t9 = v - c * 65536;
          v = t10 + c + 65535;
          c = Math.floor(v / 65536);
          t10 = v - c * 65536;
          v = t11 + c + 65535;
          c = Math.floor(v / 65536);
          t11 = v - c * 65536;
          v = t12 + c + 65535;
          c = Math.floor(v / 65536);
          t12 = v - c * 65536;
          v = t13 + c + 65535;
          c = Math.floor(v / 65536);
          t13 = v - c * 65536;
          v = t14 + c + 65535;
          c = Math.floor(v / 65536);
          t14 = v - c * 65536;
          v = t15 + c + 65535;
          c = Math.floor(v / 65536);
          t15 = v - c * 65536;
          t0 += c - 1 + 37 * (c - 1);
          o[0] = t0;
          o[1] = t1;
          o[2] = t2;
          o[3] = t3;
          o[4] = t4;
          o[5] = t5;
          o[6] = t6;
          o[7] = t7;
          o[8] = t8;
          o[9] = t9;
          o[10] = t10;
          o[11] = t11;
          o[12] = t12;
          o[13] = t13;
          o[14] = t14;
          o[15] = t15;
        }
        function S(o, a) {
          M(o, a, a);
        }
        function inv25519(o, i) {
          var c = gf();
          var a;
          for (a = 0; a < 16; a++) c[a] = i[a];
          for (a = 253; a >= 0; a--) {
            S(c, c);
            if (a !== 2 && a !== 4) M(c, c, i);
          }
          for (a = 0; a < 16; a++) o[a] = c[a];
        }
        function pow2523(o, i) {
          var c = gf();
          var a;
          for (a = 0; a < 16; a++) c[a] = i[a];
          for (a = 250; a >= 0; a--) {
            S(c, c);
            if (a !== 1) M(c, c, i);
          }
          for (a = 0; a < 16; a++) o[a] = c[a];
        }
        function crypto_scalarmult(q, n, p) {
          var z = new Uint8Array(32);
          var x = new Float64Array(80), r, i;
          var a = gf(), b = gf(), c = gf(), d = gf(), e = gf(), f = gf();
          for (i = 0; i < 31; i++) z[i] = n[i];
          z[31] = n[31] & 127 | 64;
          z[0] &= 248;
          unpack25519(x, p);
          for (i = 0; i < 16; i++) {
            b[i] = x[i];
            d[i] = a[i] = c[i] = 0;
          }
          a[0] = d[0] = 1;
          for (i = 254; i >= 0; --i) {
            r = z[i >>> 3] >>> (i & 7) & 1;
            sel25519(a, b, r);
            sel25519(c, d, r);
            A(e, a, c);
            Z(a, a, c);
            A(c, b, d);
            Z(b, b, d);
            S(d, e);
            S(f, a);
            M(a, c, a);
            M(c, b, e);
            A(e, a, c);
            Z(a, a, c);
            S(b, a);
            Z(c, d, f);
            M(a, c, _121665);
            A(a, a, d);
            M(c, c, a);
            M(a, d, f);
            M(d, b, x);
            S(b, e);
            sel25519(a, b, r);
            sel25519(c, d, r);
          }
          for (i = 0; i < 16; i++) {
            x[i + 16] = a[i];
            x[i + 32] = c[i];
            x[i + 48] = b[i];
            x[i + 64] = d[i];
          }
          var x32 = x.subarray(32);
          var x16 = x.subarray(16);
          inv25519(x32, x32);
          M(x16, x16, x32);
          pack25519(q, x16);
          return 0;
        }
        function crypto_scalarmult_base(q, n) {
          return crypto_scalarmult(q, n, _9);
        }
        function crypto_box_keypair(y, x) {
          randombytes(x, 32);
          return crypto_scalarmult_base(y, x);
        }
        function crypto_box_beforenm(k, y, x) {
          var s = new Uint8Array(32);
          crypto_scalarmult(s, x, y);
          return crypto_core_hsalsa20(k, _0, s, sigma);
        }
        var crypto_box_afternm = crypto_secretbox;
        var crypto_box_open_afternm = crypto_secretbox_open;
        function crypto_box(c, m, d, n, y, x) {
          var k = new Uint8Array(32);
          crypto_box_beforenm(k, y, x);
          return crypto_box_afternm(c, m, d, n, k);
        }
        function crypto_box_open(m, c, d, n, y, x) {
          var k = new Uint8Array(32);
          crypto_box_beforenm(k, y, x);
          return crypto_box_open_afternm(m, c, d, n, k);
        }
        var K = [
          1116352408,
          3609767458,
          1899447441,
          602891725,
          3049323471,
          3964484399,
          3921009573,
          2173295548,
          961987163,
          4081628472,
          1508970993,
          3053834265,
          2453635748,
          2937671579,
          2870763221,
          3664609560,
          3624381080,
          2734883394,
          310598401,
          1164996542,
          607225278,
          1323610764,
          1426881987,
          3590304994,
          1925078388,
          4068182383,
          2162078206,
          991336113,
          2614888103,
          633803317,
          3248222580,
          3479774868,
          3835390401,
          2666613458,
          4022224774,
          944711139,
          264347078,
          2341262773,
          604807628,
          2007800933,
          770255983,
          1495990901,
          1249150122,
          1856431235,
          1555081692,
          3175218132,
          1996064986,
          2198950837,
          2554220882,
          3999719339,
          2821834349,
          766784016,
          2952996808,
          2566594879,
          3210313671,
          3203337956,
          3336571891,
          1034457026,
          3584528711,
          2466948901,
          113926993,
          3758326383,
          338241895,
          168717936,
          666307205,
          1188179964,
          773529912,
          1546045734,
          1294757372,
          1522805485,
          1396182291,
          2643833823,
          1695183700,
          2343527390,
          1986661051,
          1014477480,
          2177026350,
          1206759142,
          2456956037,
          344077627,
          2730485921,
          1290863460,
          2820302411,
          3158454273,
          3259730800,
          3505952657,
          3345764771,
          106217008,
          3516065817,
          3606008344,
          3600352804,
          1432725776,
          4094571909,
          1467031594,
          275423344,
          851169720,
          430227734,
          3100823752,
          506948616,
          1363258195,
          659060556,
          3750685593,
          883997877,
          3785050280,
          958139571,
          3318307427,
          1322822218,
          3812723403,
          1537002063,
          2003034995,
          1747873779,
          3602036899,
          1955562222,
          1575990012,
          2024104815,
          1125592928,
          2227730452,
          2716904306,
          2361852424,
          442776044,
          2428436474,
          593698344,
          2756734187,
          3733110249,
          3204031479,
          2999351573,
          3329325298,
          3815920427,
          3391569614,
          3928383900,
          3515267271,
          566280711,
          3940187606,
          3454069534,
          4118630271,
          4000239992,
          116418474,
          1914138554,
          174292421,
          2731055270,
          289380356,
          3203993006,
          460393269,
          320620315,
          685471733,
          587496836,
          852142971,
          1086792851,
          1017036298,
          365543100,
          1126000580,
          2618297676,
          1288033470,
          3409855158,
          1501505948,
          4234509866,
          1607167915,
          987167468,
          1816402316,
          1246189591
        ];
        function crypto_hashblocks_hl(hh, hl, m, n) {
          var wh = new Int32Array(16), wl = new Int32Array(16), bh0, bh1, bh2, bh3, bh4, bh5, bh6, bh7, bl0, bl1, bl2, bl3, bl4, bl5, bl6, bl7, th, tl, i, j, h, l, a, b, c, d;
          var ah0 = hh[0], ah1 = hh[1], ah2 = hh[2], ah3 = hh[3], ah4 = hh[4], ah5 = hh[5], ah6 = hh[6], ah7 = hh[7], al0 = hl[0], al1 = hl[1], al2 = hl[2], al3 = hl[3], al4 = hl[4], al5 = hl[5], al6 = hl[6], al7 = hl[7];
          var pos = 0;
          while (n >= 128) {
            for (i = 0; i < 16; i++) {
              j = 8 * i + pos;
              wh[i] = m[j + 0] << 24 | m[j + 1] << 16 | m[j + 2] << 8 | m[j + 3];
              wl[i] = m[j + 4] << 24 | m[j + 5] << 16 | m[j + 6] << 8 | m[j + 7];
            }
            for (i = 0; i < 80; i++) {
              bh0 = ah0;
              bh1 = ah1;
              bh2 = ah2;
              bh3 = ah3;
              bh4 = ah4;
              bh5 = ah5;
              bh6 = ah6;
              bh7 = ah7;
              bl0 = al0;
              bl1 = al1;
              bl2 = al2;
              bl3 = al3;
              bl4 = al4;
              bl5 = al5;
              bl6 = al6;
              bl7 = al7;
              h = ah7;
              l = al7;
              a = l & 65535;
              b = l >>> 16;
              c = h & 65535;
              d = h >>> 16;
              h = (ah4 >>> 14 | al4 << 32 - 14) ^ (ah4 >>> 18 | al4 << 32 - 18) ^ (al4 >>> 41 - 32 | ah4 << 32 - (41 - 32));
              l = (al4 >>> 14 | ah4 << 32 - 14) ^ (al4 >>> 18 | ah4 << 32 - 18) ^ (ah4 >>> 41 - 32 | al4 << 32 - (41 - 32));
              a += l & 65535;
              b += l >>> 16;
              c += h & 65535;
              d += h >>> 16;
              h = ah4 & ah5 ^ ~ah4 & ah6;
              l = al4 & al5 ^ ~al4 & al6;
              a += l & 65535;
              b += l >>> 16;
              c += h & 65535;
              d += h >>> 16;
              h = K[i * 2];
              l = K[i * 2 + 1];
              a += l & 65535;
              b += l >>> 16;
              c += h & 65535;
              d += h >>> 16;
              h = wh[i % 16];
              l = wl[i % 16];
              a += l & 65535;
              b += l >>> 16;
              c += h & 65535;
              d += h >>> 16;
              b += a >>> 16;
              c += b >>> 16;
              d += c >>> 16;
              th = c & 65535 | d << 16;
              tl = a & 65535 | b << 16;
              h = th;
              l = tl;
              a = l & 65535;
              b = l >>> 16;
              c = h & 65535;
              d = h >>> 16;
              h = (ah0 >>> 28 | al0 << 32 - 28) ^ (al0 >>> 34 - 32 | ah0 << 32 - (34 - 32)) ^ (al0 >>> 39 - 32 | ah0 << 32 - (39 - 32));
              l = (al0 >>> 28 | ah0 << 32 - 28) ^ (ah0 >>> 34 - 32 | al0 << 32 - (34 - 32)) ^ (ah0 >>> 39 - 32 | al0 << 32 - (39 - 32));
              a += l & 65535;
              b += l >>> 16;
              c += h & 65535;
              d += h >>> 16;
              h = ah0 & ah1 ^ ah0 & ah2 ^ ah1 & ah2;
              l = al0 & al1 ^ al0 & al2 ^ al1 & al2;
              a += l & 65535;
              b += l >>> 16;
              c += h & 65535;
              d += h >>> 16;
              b += a >>> 16;
              c += b >>> 16;
              d += c >>> 16;
              bh7 = c & 65535 | d << 16;
              bl7 = a & 65535 | b << 16;
              h = bh3;
              l = bl3;
              a = l & 65535;
              b = l >>> 16;
              c = h & 65535;
              d = h >>> 16;
              h = th;
              l = tl;
              a += l & 65535;
              b += l >>> 16;
              c += h & 65535;
              d += h >>> 16;
              b += a >>> 16;
              c += b >>> 16;
              d += c >>> 16;
              bh3 = c & 65535 | d << 16;
              bl3 = a & 65535 | b << 16;
              ah1 = bh0;
              ah2 = bh1;
              ah3 = bh2;
              ah4 = bh3;
              ah5 = bh4;
              ah6 = bh5;
              ah7 = bh6;
              ah0 = bh7;
              al1 = bl0;
              al2 = bl1;
              al3 = bl2;
              al4 = bl3;
              al5 = bl4;
              al6 = bl5;
              al7 = bl6;
              al0 = bl7;
              if (i % 16 === 15) {
                for (j = 0; j < 16; j++) {
                  h = wh[j];
                  l = wl[j];
                  a = l & 65535;
                  b = l >>> 16;
                  c = h & 65535;
                  d = h >>> 16;
                  h = wh[(j + 9) % 16];
                  l = wl[(j + 9) % 16];
                  a += l & 65535;
                  b += l >>> 16;
                  c += h & 65535;
                  d += h >>> 16;
                  th = wh[(j + 1) % 16];
                  tl = wl[(j + 1) % 16];
                  h = (th >>> 1 | tl << 32 - 1) ^ (th >>> 8 | tl << 32 - 8) ^ th >>> 7;
                  l = (tl >>> 1 | th << 32 - 1) ^ (tl >>> 8 | th << 32 - 8) ^ (tl >>> 7 | th << 32 - 7);
                  a += l & 65535;
                  b += l >>> 16;
                  c += h & 65535;
                  d += h >>> 16;
                  th = wh[(j + 14) % 16];
                  tl = wl[(j + 14) % 16];
                  h = (th >>> 19 | tl << 32 - 19) ^ (tl >>> 61 - 32 | th << 32 - (61 - 32)) ^ th >>> 6;
                  l = (tl >>> 19 | th << 32 - 19) ^ (th >>> 61 - 32 | tl << 32 - (61 - 32)) ^ (tl >>> 6 | th << 32 - 6);
                  a += l & 65535;
                  b += l >>> 16;
                  c += h & 65535;
                  d += h >>> 16;
                  b += a >>> 16;
                  c += b >>> 16;
                  d += c >>> 16;
                  wh[j] = c & 65535 | d << 16;
                  wl[j] = a & 65535 | b << 16;
                }
              }
            }
            h = ah0;
            l = al0;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = hh[0];
            l = hl[0];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            hh[0] = ah0 = c & 65535 | d << 16;
            hl[0] = al0 = a & 65535 | b << 16;
            h = ah1;
            l = al1;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = hh[1];
            l = hl[1];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            hh[1] = ah1 = c & 65535 | d << 16;
            hl[1] = al1 = a & 65535 | b << 16;
            h = ah2;
            l = al2;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = hh[2];
            l = hl[2];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            hh[2] = ah2 = c & 65535 | d << 16;
            hl[2] = al2 = a & 65535 | b << 16;
            h = ah3;
            l = al3;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = hh[3];
            l = hl[3];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            hh[3] = ah3 = c & 65535 | d << 16;
            hl[3] = al3 = a & 65535 | b << 16;
            h = ah4;
            l = al4;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = hh[4];
            l = hl[4];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            hh[4] = ah4 = c & 65535 | d << 16;
            hl[4] = al4 = a & 65535 | b << 16;
            h = ah5;
            l = al5;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = hh[5];
            l = hl[5];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            hh[5] = ah5 = c & 65535 | d << 16;
            hl[5] = al5 = a & 65535 | b << 16;
            h = ah6;
            l = al6;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = hh[6];
            l = hl[6];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            hh[6] = ah6 = c & 65535 | d << 16;
            hl[6] = al6 = a & 65535 | b << 16;
            h = ah7;
            l = al7;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = hh[7];
            l = hl[7];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            hh[7] = ah7 = c & 65535 | d << 16;
            hl[7] = al7 = a & 65535 | b << 16;
            pos += 128;
            n -= 128;
          }
          return n;
        }
        function crypto_hash(out, m, n) {
          var hh = new Int32Array(8), hl = new Int32Array(8), x = new Uint8Array(256), i, b = n;
          hh[0] = 1779033703;
          hh[1] = 3144134277;
          hh[2] = 1013904242;
          hh[3] = 2773480762;
          hh[4] = 1359893119;
          hh[5] = 2600822924;
          hh[6] = 528734635;
          hh[7] = 1541459225;
          hl[0] = 4089235720;
          hl[1] = 2227873595;
          hl[2] = 4271175723;
          hl[3] = 1595750129;
          hl[4] = 2917565137;
          hl[5] = 725511199;
          hl[6] = 4215389547;
          hl[7] = 327033209;
          crypto_hashblocks_hl(hh, hl, m, n);
          n %= 128;
          for (i = 0; i < n; i++) x[i] = m[b - n + i];
          x[n] = 128;
          n = 256 - 128 * (n < 112 ? 1 : 0);
          x[n - 9] = 0;
          ts64(x, n - 8, b / 536870912 | 0, b << 3);
          crypto_hashblocks_hl(hh, hl, x, n);
          for (i = 0; i < 8; i++) ts64(out, 8 * i, hh[i], hl[i]);
          return 0;
        }
        function add2(p, q) {
          var a = gf(), b = gf(), c = gf(), d = gf(), e = gf(), f = gf(), g = gf(), h = gf(), t = gf();
          Z(a, p[1], p[0]);
          Z(t, q[1], q[0]);
          M(a, a, t);
          A(b, p[0], p[1]);
          A(t, q[0], q[1]);
          M(b, b, t);
          M(c, p[3], q[3]);
          M(c, c, D2);
          M(d, p[2], q[2]);
          A(d, d, d);
          Z(e, b, a);
          Z(f, d, c);
          A(g, d, c);
          A(h, b, a);
          M(p[0], e, f);
          M(p[1], h, g);
          M(p[2], g, f);
          M(p[3], e, h);
        }
        function cswap(p, q, b) {
          var i;
          for (i = 0; i < 4; i++) {
            sel25519(p[i], q[i], b);
          }
        }
        function pack(r, p) {
          var tx = gf(), ty = gf(), zi = gf();
          inv25519(zi, p[2]);
          M(tx, p[0], zi);
          M(ty, p[1], zi);
          pack25519(r, ty);
          r[31] ^= par25519(tx) << 7;
        }
        function scalarmult(p, q, s) {
          var b, i;
          set25519(p[0], gf0);
          set25519(p[1], gf1);
          set25519(p[2], gf1);
          set25519(p[3], gf0);
          for (i = 255; i >= 0; --i) {
            b = s[i / 8 | 0] >> (i & 7) & 1;
            cswap(p, q, b);
            add2(q, p);
            add2(p, p);
            cswap(p, q, b);
          }
        }
        function scalarbase(p, s) {
          var q = [gf(), gf(), gf(), gf()];
          set25519(q[0], X);
          set25519(q[1], Y);
          set25519(q[2], gf1);
          M(q[3], X, Y);
          scalarmult(p, q, s);
        }
        function crypto_sign_keypair(pk, sk, seeded) {
          var d = new Uint8Array(64);
          var p = [gf(), gf(), gf(), gf()];
          var i;
          if (!seeded) randombytes(sk, 32);
          crypto_hash(d, sk, 32);
          d[0] &= 248;
          d[31] &= 127;
          d[31] |= 64;
          scalarbase(p, d);
          pack(pk, p);
          for (i = 0; i < 32; i++) sk[i + 32] = pk[i];
          return 0;
        }
        var L = new Float64Array([237, 211, 245, 92, 26, 99, 18, 88, 214, 156, 247, 162, 222, 249, 222, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 16]);
        function modL(r, x) {
          var carry, i, j, k;
          for (i = 63; i >= 32; --i) {
            carry = 0;
            for (j = i - 32, k = i - 12; j < k; ++j) {
              x[j] += carry - 16 * x[i] * L[j - (i - 32)];
              carry = Math.floor((x[j] + 128) / 256);
              x[j] -= carry * 256;
            }
            x[j] += carry;
            x[i] = 0;
          }
          carry = 0;
          for (j = 0; j < 32; j++) {
            x[j] += carry - (x[31] >> 4) * L[j];
            carry = x[j] >> 8;
            x[j] &= 255;
          }
          for (j = 0; j < 32; j++) x[j] -= carry * L[j];
          for (i = 0; i < 32; i++) {
            x[i + 1] += x[i] >> 8;
            r[i] = x[i] & 255;
          }
        }
        function reduce2(r) {
          var x = new Float64Array(64), i;
          for (i = 0; i < 64; i++) x[i] = r[i];
          for (i = 0; i < 64; i++) r[i] = 0;
          modL(r, x);
        }
        function crypto_sign(sm, m, n, sk) {
          var d = new Uint8Array(64), h = new Uint8Array(64), r = new Uint8Array(64);
          var i, j, x = new Float64Array(64);
          var p = [gf(), gf(), gf(), gf()];
          crypto_hash(d, sk, 32);
          d[0] &= 248;
          d[31] &= 127;
          d[31] |= 64;
          var smlen = n + 64;
          for (i = 0; i < n; i++) sm[64 + i] = m[i];
          for (i = 0; i < 32; i++) sm[32 + i] = d[32 + i];
          crypto_hash(r, sm.subarray(32), n + 32);
          reduce2(r);
          scalarbase(p, r);
          pack(sm, p);
          for (i = 32; i < 64; i++) sm[i] = sk[i];
          crypto_hash(h, sm, n + 64);
          reduce2(h);
          for (i = 0; i < 64; i++) x[i] = 0;
          for (i = 0; i < 32; i++) x[i] = r[i];
          for (i = 0; i < 32; i++) {
            for (j = 0; j < 32; j++) {
              x[i + j] += h[i] * d[j];
            }
          }
          modL(sm.subarray(32), x);
          return smlen;
        }
        function unpackneg(r, p) {
          var t = gf(), chk = gf(), num = gf(), den = gf(), den2 = gf(), den4 = gf(), den6 = gf();
          set25519(r[2], gf1);
          unpack25519(r[1], p);
          S(num, r[1]);
          M(den, num, D);
          Z(num, num, r[2]);
          A(den, r[2], den);
          S(den2, den);
          S(den4, den2);
          M(den6, den4, den2);
          M(t, den6, num);
          M(t, t, den);
          pow2523(t, t);
          M(t, t, num);
          M(t, t, den);
          M(t, t, den);
          M(r[0], t, den);
          S(chk, r[0]);
          M(chk, chk, den);
          if (neq25519(chk, num)) M(r[0], r[0], I);
          S(chk, r[0]);
          M(chk, chk, den);
          if (neq25519(chk, num)) return -1;
          if (par25519(r[0]) === p[31] >> 7) Z(r[0], gf0, r[0]);
          M(r[3], r[0], r[1]);
          return 0;
        }
        function crypto_sign_open(m, sm, n, pk) {
          var i;
          var t = new Uint8Array(32), h = new Uint8Array(64);
          var p = [gf(), gf(), gf(), gf()], q = [gf(), gf(), gf(), gf()];
          if (n < 64) return -1;
          if (unpackneg(q, pk)) return -1;
          for (i = 0; i < n; i++) m[i] = sm[i];
          for (i = 0; i < 32; i++) m[i + 32] = pk[i];
          crypto_hash(h, m, n);
          reduce2(h);
          scalarmult(p, q, h);
          scalarbase(q, sm.subarray(32));
          add2(p, q);
          pack(t, p);
          n -= 64;
          if (crypto_verify_32(sm, 0, t, 0)) {
            for (i = 0; i < n; i++) m[i] = 0;
            return -1;
          }
          for (i = 0; i < n; i++) m[i] = sm[i + 64];
          return n;
        }
        var crypto_secretbox_KEYBYTES = 32, crypto_secretbox_NONCEBYTES = 24, crypto_secretbox_ZEROBYTES = 32, crypto_secretbox_BOXZEROBYTES = 16, crypto_scalarmult_BYTES = 32, crypto_scalarmult_SCALARBYTES = 32, crypto_box_PUBLICKEYBYTES = 32, crypto_box_SECRETKEYBYTES = 32, crypto_box_BEFORENMBYTES = 32, crypto_box_NONCEBYTES = crypto_secretbox_NONCEBYTES, crypto_box_ZEROBYTES = crypto_secretbox_ZEROBYTES, crypto_box_BOXZEROBYTES = crypto_secretbox_BOXZEROBYTES, crypto_sign_BYTES = 64, crypto_sign_PUBLICKEYBYTES = 32, crypto_sign_SECRETKEYBYTES = 64, crypto_sign_SEEDBYTES = 32, crypto_hash_BYTES = 64;
        nacl2.lowlevel = {
          crypto_core_hsalsa20,
          crypto_stream_xor,
          crypto_stream,
          crypto_stream_salsa20_xor,
          crypto_stream_salsa20,
          crypto_onetimeauth,
          crypto_onetimeauth_verify,
          crypto_verify_16,
          crypto_verify_32,
          crypto_secretbox,
          crypto_secretbox_open,
          crypto_scalarmult,
          crypto_scalarmult_base,
          crypto_box_beforenm,
          crypto_box_afternm,
          crypto_box,
          crypto_box_open,
          crypto_box_keypair,
          crypto_hash,
          crypto_sign,
          crypto_sign_keypair,
          crypto_sign_open,
          crypto_secretbox_KEYBYTES,
          crypto_secretbox_NONCEBYTES,
          crypto_secretbox_ZEROBYTES,
          crypto_secretbox_BOXZEROBYTES,
          crypto_scalarmult_BYTES,
          crypto_scalarmult_SCALARBYTES,
          crypto_box_PUBLICKEYBYTES,
          crypto_box_SECRETKEYBYTES,
          crypto_box_BEFORENMBYTES,
          crypto_box_NONCEBYTES,
          crypto_box_ZEROBYTES,
          crypto_box_BOXZEROBYTES,
          crypto_sign_BYTES,
          crypto_sign_PUBLICKEYBYTES,
          crypto_sign_SECRETKEYBYTES,
          crypto_sign_SEEDBYTES,
          crypto_hash_BYTES,
          gf,
          D,
          L,
          pack25519,
          unpack25519,
          M,
          A,
          S,
          Z,
          pow2523,
          add: add2,
          set25519,
          modL,
          scalarmult,
          scalarbase
        };
        function checkLengths(k, n) {
          if (k.length !== crypto_secretbox_KEYBYTES) throw new Error("bad key size");
          if (n.length !== crypto_secretbox_NONCEBYTES) throw new Error("bad nonce size");
        }
        function checkBoxLengths(pk, sk) {
          if (pk.length !== crypto_box_PUBLICKEYBYTES) throw new Error("bad public key size");
          if (sk.length !== crypto_box_SECRETKEYBYTES) throw new Error("bad secret key size");
        }
        function checkArrayTypes() {
          for (var i = 0; i < arguments.length; i++) {
            if (!(arguments[i] instanceof Uint8Array))
              throw new TypeError("unexpected type, use Uint8Array");
          }
        }
        function cleanup(arr) {
          for (var i = 0; i < arr.length; i++) arr[i] = 0;
        }
        nacl2.randomBytes = function(n) {
          var b = new Uint8Array(n);
          randombytes(b, n);
          return b;
        };
        nacl2.secretbox = function(msg, nonce, key) {
          checkArrayTypes(msg, nonce, key);
          checkLengths(key, nonce);
          var m = new Uint8Array(crypto_secretbox_ZEROBYTES + msg.length);
          var c = new Uint8Array(m.length);
          for (var i = 0; i < msg.length; i++) m[i + crypto_secretbox_ZEROBYTES] = msg[i];
          crypto_secretbox(c, m, m.length, nonce, key);
          return c.subarray(crypto_secretbox_BOXZEROBYTES);
        };
        nacl2.secretbox.open = function(box, nonce, key) {
          checkArrayTypes(box, nonce, key);
          checkLengths(key, nonce);
          var c = new Uint8Array(crypto_secretbox_BOXZEROBYTES + box.length);
          var m = new Uint8Array(c.length);
          for (var i = 0; i < box.length; i++) c[i + crypto_secretbox_BOXZEROBYTES] = box[i];
          if (c.length < 32) return null;
          if (crypto_secretbox_open(m, c, c.length, nonce, key) !== 0) return null;
          return m.subarray(crypto_secretbox_ZEROBYTES);
        };
        nacl2.secretbox.keyLength = crypto_secretbox_KEYBYTES;
        nacl2.secretbox.nonceLength = crypto_secretbox_NONCEBYTES;
        nacl2.secretbox.overheadLength = crypto_secretbox_BOXZEROBYTES;
        nacl2.scalarMult = function(n, p) {
          checkArrayTypes(n, p);
          if (n.length !== crypto_scalarmult_SCALARBYTES) throw new Error("bad n size");
          if (p.length !== crypto_scalarmult_BYTES) throw new Error("bad p size");
          var q = new Uint8Array(crypto_scalarmult_BYTES);
          crypto_scalarmult(q, n, p);
          return q;
        };
        nacl2.scalarMult.base = function(n) {
          checkArrayTypes(n);
          if (n.length !== crypto_scalarmult_SCALARBYTES) throw new Error("bad n size");
          var q = new Uint8Array(crypto_scalarmult_BYTES);
          crypto_scalarmult_base(q, n);
          return q;
        };
        nacl2.scalarMult.scalarLength = crypto_scalarmult_SCALARBYTES;
        nacl2.scalarMult.groupElementLength = crypto_scalarmult_BYTES;
        nacl2.box = function(msg, nonce, publicKey, secretKey) {
          var k = nacl2.box.before(publicKey, secretKey);
          return nacl2.secretbox(msg, nonce, k);
        };
        nacl2.box.before = function(publicKey, secretKey) {
          checkArrayTypes(publicKey, secretKey);
          checkBoxLengths(publicKey, secretKey);
          var k = new Uint8Array(crypto_box_BEFORENMBYTES);
          crypto_box_beforenm(k, publicKey, secretKey);
          return k;
        };
        nacl2.box.after = nacl2.secretbox;
        nacl2.box.open = function(msg, nonce, publicKey, secretKey) {
          var k = nacl2.box.before(publicKey, secretKey);
          return nacl2.secretbox.open(msg, nonce, k);
        };
        nacl2.box.open.after = nacl2.secretbox.open;
        nacl2.box.keyPair = function() {
          var pk = new Uint8Array(crypto_box_PUBLICKEYBYTES);
          var sk = new Uint8Array(crypto_box_SECRETKEYBYTES);
          crypto_box_keypair(pk, sk);
          return { publicKey: pk, secretKey: sk };
        };
        nacl2.box.keyPair.fromSecretKey = function(secretKey) {
          checkArrayTypes(secretKey);
          if (secretKey.length !== crypto_box_SECRETKEYBYTES)
            throw new Error("bad secret key size");
          var pk = new Uint8Array(crypto_box_PUBLICKEYBYTES);
          crypto_scalarmult_base(pk, secretKey);
          return { publicKey: pk, secretKey: new Uint8Array(secretKey) };
        };
        nacl2.box.publicKeyLength = crypto_box_PUBLICKEYBYTES;
        nacl2.box.secretKeyLength = crypto_box_SECRETKEYBYTES;
        nacl2.box.sharedKeyLength = crypto_box_BEFORENMBYTES;
        nacl2.box.nonceLength = crypto_box_NONCEBYTES;
        nacl2.box.overheadLength = nacl2.secretbox.overheadLength;
        nacl2.sign = function(msg, secretKey) {
          checkArrayTypes(msg, secretKey);
          if (secretKey.length !== crypto_sign_SECRETKEYBYTES)
            throw new Error("bad secret key size");
          var signedMsg = new Uint8Array(crypto_sign_BYTES + msg.length);
          crypto_sign(signedMsg, msg, msg.length, secretKey);
          return signedMsg;
        };
        nacl2.sign.open = function(signedMsg, publicKey) {
          checkArrayTypes(signedMsg, publicKey);
          if (publicKey.length !== crypto_sign_PUBLICKEYBYTES)
            throw new Error("bad public key size");
          var tmp = new Uint8Array(signedMsg.length);
          var mlen = crypto_sign_open(tmp, signedMsg, signedMsg.length, publicKey);
          if (mlen < 0) return null;
          var m = new Uint8Array(mlen);
          for (var i = 0; i < m.length; i++) m[i] = tmp[i];
          return m;
        };
        nacl2.sign.detached = function(msg, secretKey) {
          var signedMsg = nacl2.sign(msg, secretKey);
          var sig = new Uint8Array(crypto_sign_BYTES);
          for (var i = 0; i < sig.length; i++) sig[i] = signedMsg[i];
          return sig;
        };
        nacl2.sign.detached.verify = function(msg, sig, publicKey) {
          checkArrayTypes(msg, sig, publicKey);
          if (sig.length !== crypto_sign_BYTES)
            throw new Error("bad signature size");
          if (publicKey.length !== crypto_sign_PUBLICKEYBYTES)
            throw new Error("bad public key size");
          var sm = new Uint8Array(crypto_sign_BYTES + msg.length);
          var m = new Uint8Array(crypto_sign_BYTES + msg.length);
          var i;
          for (i = 0; i < crypto_sign_BYTES; i++) sm[i] = sig[i];
          for (i = 0; i < msg.length; i++) sm[i + crypto_sign_BYTES] = msg[i];
          return crypto_sign_open(m, sm, sm.length, publicKey) >= 0;
        };
        nacl2.sign.keyPair = function() {
          var pk = new Uint8Array(crypto_sign_PUBLICKEYBYTES);
          var sk = new Uint8Array(crypto_sign_SECRETKEYBYTES);
          crypto_sign_keypair(pk, sk);
          return { publicKey: pk, secretKey: sk };
        };
        nacl2.sign.keyPair.fromSecretKey = function(secretKey) {
          checkArrayTypes(secretKey);
          if (secretKey.length !== crypto_sign_SECRETKEYBYTES)
            throw new Error("bad secret key size");
          var pk = new Uint8Array(crypto_sign_PUBLICKEYBYTES);
          for (var i = 0; i < pk.length; i++) pk[i] = secretKey[32 + i];
          return { publicKey: pk, secretKey: new Uint8Array(secretKey) };
        };
        nacl2.sign.keyPair.fromSeed = function(seed) {
          checkArrayTypes(seed);
          if (seed.length !== crypto_sign_SEEDBYTES)
            throw new Error("bad seed size");
          var pk = new Uint8Array(crypto_sign_PUBLICKEYBYTES);
          var sk = new Uint8Array(crypto_sign_SECRETKEYBYTES);
          for (var i = 0; i < 32; i++) sk[i] = seed[i];
          crypto_sign_keypair(pk, sk, true);
          return { publicKey: pk, secretKey: sk };
        };
        nacl2.sign.publicKeyLength = crypto_sign_PUBLICKEYBYTES;
        nacl2.sign.secretKeyLength = crypto_sign_SECRETKEYBYTES;
        nacl2.sign.seedLength = crypto_sign_SEEDBYTES;
        nacl2.sign.signatureLength = crypto_sign_BYTES;
        nacl2.hash = function(msg) {
          checkArrayTypes(msg);
          var h = new Uint8Array(crypto_hash_BYTES);
          crypto_hash(h, msg, msg.length);
          return h;
        };
        nacl2.hash.hashLength = crypto_hash_BYTES;
        nacl2.verify = function(x, y) {
          checkArrayTypes(x, y);
          if (x.length === 0 || y.length === 0) return false;
          if (x.length !== y.length) return false;
          return vn(x, 0, y, 0, x.length) === 0 ? true : false;
        };
        nacl2.setPRNG = function(fn) {
          randombytes = fn;
        };
        (function() {
          var crypto = typeof self !== "undefined" ? self.crypto || self.msCrypto : null;
          if (crypto && crypto.getRandomValues) {
            var QUOTA = 65536;
            nacl2.setPRNG(function(x, n) {
              var i, v = new Uint8Array(n);
              for (i = 0; i < n; i += QUOTA) {
                crypto.getRandomValues(v.subarray(i, i + Math.min(n - i, QUOTA)));
              }
              for (i = 0; i < n; i++) x[i] = v[i];
              cleanup(v);
            });
          } else if (typeof __require !== "undefined") {
            crypto = require_crypto();
            if (crypto && crypto.randomBytes) {
              nacl2.setPRNG(function(x, n) {
                var i, v = crypto.randomBytes(n);
                for (i = 0; i < n; i++) x[i] = v[i];
                cleanup(v);
              });
            }
          }
        })();
      })(typeof module !== "undefined" && module.exports ? module.exports : self.nacl = self.nacl || {});
    }
  });

  // src/p1/host.ts
  var host_exports = {};
  __export(host_exports, {
    main: () => main
  });

  // src/p1/recognition.ts
  function money(input) {
    const v = input.trim();
    if (!/^(?:0|[1-9]\d{0,6})(?:\.\d{1,2})?$/.test(v)) return 0;
    const [whole, part = ""] = v.split(".");
    return Number(whole) * 100 + Number(part.padEnd(2, "0"));
  }
  function inspectPayment(raw) {
    const fail = (reason) => ({ cents: 0, reason });
    let text = raw.normalize("NFKC").replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, "").replace(/[\r\u2028\u2029]/g, "\n").replace(/[ \t]+/g, " ").trim();
    if (!text) return fail("E1 未收到截图文字，请检查文本变量");
    if (/退款|失败|待支付|待付款|取消|未支付|收款(?!方)|收入|转账|红包|余额不足/.test(text)) return fail("E2 检测到非支出或异常状态");
    const paid = Array.from(text.matchAll(/(?:^|\n)\s*(?:实付(?:金额)?|实际支付|实际付款)[\s:]*[¥￥]?\s*(\d+(?:\.\d{1,2})?)\s*元?[ \t]*(?=\n|$)/g));
    if (paid.length === 1 && money(paid[0][1])) return { cents: money(paid[0][1]), reason: "" };
    const values = /* @__PURE__ */ new Set();
    text = text.replace(/(支\s*付|付\s*款)\s*成\s*功/g, (s) => s.replace(/\s/g, "")).replace(/(\d) *\. *(\d{2})(?!\d)/g, "$1.$2");
    const nearby = /(?:支付|付款)成功[ :]*\n*(?:[^\dA-Za-z\u3400-\u9fff+%.,\n\-−]{0,8}\n?)[ ]*(\d{1,7}) *\. *(\d{2}) *(?:元)? *(?=$|\n)/g;
    for (const m of text.matchAll(nearby)) {
      const n = money(m[1] + "." + m[2]);
      if (!n) return fail("E3 金额格式无效");
      values.add(n);
    }
    for (const m of text.matchAll(/(?:实付(?:金额)?|实际支付|支付金额|付款金额|支付成功|付款成功|[¥￥])[\s:：]*[¥￥]?\s*(\d+(?:\.\d+)?)(?![\d.,，:：年月日%])/g)) {
      const n = money(m[1]);
      if (!n) return fail("E3 金额格式无效");
      values.add(n);
    }
    if (values.size > 1) return fail("E4 检测到多个金额，请核对");
    if (values.size === 1) return { cents: Array.from(values)[0], reason: "" };
    const label = /(?:支付|付款)成功/.test(text);
    const decimal = /\d+ *\. *\d{2}(?!\d)/.test(text);
    return fail("E5 收到 " + raw.length + " 字 · 成功标记" + (label ? "有" : "无") + " · 两位小数" + (decimal ? "有" : "无"));
  }

  // src/p1/model.ts
  var themes = ["奶油面包店", "薄荷森林", "蓝莓邮局"];
  var accounts = ["待核对", "微信", "支付宝", "现金", "银行卡"];
  var kinds = { expense: ["未分类", "餐饮", "交通", "购物", "居家", "娱乐", "其他"], income: ["工资", "奖金", "其他"] };
  var cash = (n) => (n / 100).toFixed(2);
  function localDay(d = /* @__PURE__ */ new Date()) {
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  }
  function goodDay(day) {
    return typeof day === "string" && /^\d{4}-\d\d-\d\d$/.test(day) && localDay(/* @__PURE__ */ new Date(day + "T12:00:00")) === day;
  }
  var uuid = (s) => typeof s === "string" && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(s);
  function valid(e) {
    if (!e || e.v !== 1 || e.book !== "daily" || !uuid(e.id) || !Number.isSafeInteger(e.at) || e.at <= 0 || e.at > 864e13) return false;
    if (e.kind === "theme") return Number.isInteger(e.value) && e.value >= 0 && e.value < themes.length;
    if (e.kind === "void") return uuid(e.target);
    return (e.kind === "income" || e.kind === "expense") && goodDay(e.day) && kinds[e.kind].includes(e.category) && accounts.includes(e.account) && typeof e.note === "string" && e.note.length <= 80 && Number.isSafeInteger(e.cents) && e.cents > 0 && e.cents < 1e9 && (e.source === "manual" || e.source === "shortcut");
  }
  function reduce(events, bad = 0) {
    const voids = /* @__PURE__ */ new Set(), rows = [];
    let theme = 0;
    for (const e of [...events].sort((a, b) => a.at - b.at || a.id.localeCompare(b.id))) {
      if (e.kind === "theme") theme = e.value;
      else if (e.kind === "void") voids.add(e.target);
      else rows.push(e);
    }
    return { rows: rows.filter((r) => !voids.has(r.id)).sort((a, b) => b.day.localeCompare(a.day) || b.at - a.at), theme, bad };
  }
  function monthSummary(rows, month2) {
    const items = rows.filter((e) => e.day.slice(0, 7) === month2);
    let income = 0, expense = 0;
    for (const e of items) if (e.kind === "income") income += e.cents;
    else expense += e.cents;
    return { items, income, expense, net: income - expense };
  }
  function manual(d, input, meta2) {
    const { day, kind, category, account, note } = d;
    const row = { ...meta2, day, kind, category, account, note: note.trim(), source: "manual", cents: money(input) };
    if (!valid(row)) throw Error("invalid entry");
    return row;
  }

  // src/categories.ts
  var rules = [
    [/咖啡|瑞幸|奶茶|茶饮|星巴克/, "饮品", 4],
    [/餐|吃|饭|外卖|面条|麦当劳|美食|午膳|食堂/, "餐饮", 1],
    [/早餐|面包|烘焙/, "餐饮", 12],
    [/地铁|打车|滴滴|公交|加油|停车|骑行|交通/, "交通", 2],
    [/药|诊|医院|医疗/, "医疗", 9],
    [/超市|买菜|生鲜|水果/, "日用", 14],
    [/工资|薪水|奖金|收入/, "工资", 7],
    [/电影|游戏|娱乐/, "娱乐", 6],
    [/机票|酒店|旅行|旅游/, "旅行", 13],
    [/淘宝|京东|购物|服装|衣服/, "购物", 3],
    [/房租|水电|住房|居家|电费/, "居家", 5],
    [/书|教育|学习/, "学习", 11],
    [/礼物|人情|红包/, "人情", 10]
  ];

  // src/p1/native.ts
  async function pick(title, message, options) {
    const a = new Alert();
    a.title = title;
    a.message = message;
    options.forEach((v) => a.addAction(v));
    a.addCancelAction("取消");
    return a.presentAlert();
  }
  var escapeText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  var month = () => localDay().slice(0, 7);
  async function ledger(state) {
    const m = monthSummary(state.rows, month());
    const [bg, accent, ink] = [
      ["#fff8ec", "#ffe0a0", "#503325"],
      ["#f3faf0", "#c7ebbf", "#244d40"],
      ["#f6f6ff", "#d3ddff", "#354574"]
    ][state.theme];
    const rows = state.rows.slice(0, 60).map((r) => `<section>
    <strong>${r.kind === "expense" ? "−" : "+"}${cash(r.cents)}</strong>
    <b>${escapeText(r.note || r.category)}</b><br>
    <small>${r.day} · ${r.account} · ${r.id.slice(0, 8)}</small></section>`).join("");
    const view = new WebView();
    await view.loadHTML(`<!doctype html><html lang="zh"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none';style-src 'unsafe-inline'">
<style>
body{color:${ink};background:${bg};font:16px -apple-system,sans-serif;padding:12px;margin:auto;max-width:520px}
header,section{background:white;border-radius:16px;margin:8px 0;padding:15px;overflow-wrap:anywhere}
header{background:${accent}}strong{float:right;margin-left:8px}small{opacity:.8;line-height:1.9}h1{margin:8px 0}
</style>
<header>🥐 日常账本 · ${month()} 支出<h1>¥${cash(m.expense)}</h1>
收入 ${cash(m.income)}　 结余 ${cash(m.net)}</header>
<p>最近记录 · ${state.rows.length} 笔</p>${rows || "<section>还没有记录，请关闭此页后点「记一笔」。</section>"}
<small>布记 P1.2 · 只读，最多显示最近 60 笔。关闭后返回菜单。</small></html>`);
    await view.present(false);
  }
  async function add(command2) {
    const mode = await pick("记一笔", "选择收支类型", ["支出", "收入"]);
    if (mode < 0) return;
    const kind = mode === 0 ? "expense" : "income";
    const category = kinds[kind][await pick("选择分类", "", kinds[kind])];
    if (!category) return;
    const account = accounts[await pick("选择账户", "", accounts)];
    if (!account) return;
    const a = new Alert();
    a.title = category + " · " + account;
    a.message = "金额（元）、备注（可选）、日期";
    a.addTextField("金额");
    a.addTextField("备注");
    a.addTextField("YYYY-MM-DD", localDay());
    a.addAction("保存");
    a.addCancelAction("取消");
    if (await a.presentAlert() !== 0) return;
    const amount = a.textFieldValue(0);
    const note = a.textFieldValue(1) || "";
    const day = a.textFieldValue(2);
    if (!money(amount) || note.length > 80 || !/^\d{4}-\d{2}-\d{2}$/.test(day) || localDay(/* @__PURE__ */ new Date(day + "T12:00:00")) !== day) {
      await pick("未保存", "请检查金额、日期和备注长度。", ["好"]);
      return;
    }
    return command2({ op: "add", amount, draft: { kind, category, account, note, day } }).message;
  }
  async function launch(read2, command2, show2, exportWeb2, pair) {
    let status = "";
    for (; ; ) {
      const state = read2(), m = monthSummary(state.rows, month());
      const summary = state.bad ? "账本含异常文件，写入已暂停" : "本月 " + m.items.length + " 笔 · 支出 ¥" + cash(m.expense) + "\n收入 ¥" + cash(m.income) + " · 结余 ¥" + cash(m.net);
      const action = await pick("布记 1.0 · 快捷账本", summary + (status ? "\n" + status : ""), ["查看账本（兼容版）", "记一笔", "最近记录与撤销", "换肤", "打开交互首页", "导出到网页版（明文）", "私人中转"]);
      if (action < 0) return;
      status = "";
      if (action === 0) await ledger(state);
      if (action === 1 && !state.bad) status = await add(command2) || "";
      if (action === 2) {
        const rows = state.rows.slice(0, 8);
        if (!rows.length) {
          status = "暂无记录";
          continue;
        }
        const selected = await pick("最近记录", "点一笔查看详情", rows.map((r) => r.day.slice(5) + " " + r.category + " " + (r.kind === "income" ? "+" : "−") + cash(r.cents)));
        const row = rows[selected];
        if (!row) continue;
        const choice = await pick(row.category + " · ¥" + cash(row.cents), row.day + " · " + row.account + "\n编号 " + row.id.slice(0, 8) + "\n" + row.note, ["撤销这笔记录"]);
        if (choice === 0) status = command2({ op: "void", id: row.id }).message;
      }
      if (action === 3) {
        const value = await pick("手账主题", themes[state.theme], [...themes]);
        if (value >= 0) status = command2({ op: "theme", value }).message;
      }
      if (action === 4) await show2();
      if (action === 6) status = await pair();
      if (action === 5) {
        try {
          status = await exportWeb2();
        } catch {
          status = "导出取消或失败";
        }
      }
    }
  }

  // src/sync.ts
  var import_tweetnacl = __toESM(require_nacl_fast());
  var hex = (buf) => Array.from(buf, (x) => x.toString(16).padStart(2, "0")).join("");
  var bytes = (s) => Uint8Array.from(s.match(/../g), (x) => parseInt(x, 16));
  function credentials(value) {
    const { url, token, key } = JSON.parse(value);
    if (typeof url !== "string" || !/^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev$/.test(url) || typeof token !== "string" || !/^[A-Za-z0-9_-]{32,128}$/.test(token) || typeof key !== "string" || !/^[a-f0-9]{64}$/.test(key)) throw Error("请核对地址及配对信息");
    return { url, token, key };
  }
  function seal(data, key, nonce) {
    const msg = JSON.stringify(data).replace(/[^\x20-\x7e]/g, (ch) => "\\u" + ch.charCodeAt(0).toString(16).padStart(4, "0"));
    return nonce + hex(import_tweetnacl.default.secretbox(Uint8Array.from(msg, (c) => c.charCodeAt(0)), bytes(nonce), bytes(key)));
  }

  // src/p1/upload.ts
  var slot = "BuCost.1.relay";
  async function push(events) {
    if (typeof Keychain === "undefined" || !Keychain.contains(slot)) return "";
    const { url, token, key } = credentials(Keychain.get(slot));
    const req = new Request(url + "/inbox");
    req.method = "PUT";
    req.headers = { Authorization: "Bearer " + token, "Content-Type": "text/plain" };
    req.timeoutInterval = 5;
    req.onRedirect = () => {
      throw Error("redirect");
    };
    const nonce = (UUID.string() + UUID.string()).replace(/-/g, "").toLowerCase().slice(0, 48);
    const entries = events.filter((e) => e.kind !== "theme");
    req.body = seal(entries, key, nonce);
    if (await req.loadString() !== "ok" || req.response.statusCode !== 200) throw Error("发送失败");
    return " · 已发送密文";
  }
  async function configure(read2) {
    const a = new Alert();
    a.title = "私人中转";
    a.message = "仅配对自己的服务。将发送本脚本账本的全部收支与撤销记录，先在设备上加密。";
    const linked = Keychain.contains(slot);
    if (linked) {
      a.addAction("重新发送");
      a.addAction("解除配对");
    } else {
      a.addSecureTextField("粘贴网页生成的配对码");
      a.addAction("连接并发送");
    }
    a.addCancelAction("取消");
    const action = await a.presentAlert();
    if (action < 0) return "";
    if (action === 1) {
      Keychain.remove(slot);
      return "已停止自动发送";
    }
    try {
      if (!linked) Keychain.set(slot, JSON.stringify(credentials(a.textFieldValue(0))));
      await push(read2());
      return "已发送加密副本";
    } catch {
      if (!linked) Keychain.remove(slot);
      return "请检查配对码和网络";
    }
  }

  // src/p1/host.ts
  var fm = FileManager.local();
  var folder = fm.joinPath(fm.documentsDirectory(), "BuCost-P1-v1");
  var path = (name) => fm.joinPath(folder, name);
  var meta = () => ({ v: 1, book: "daily", id: UUID.string(), at: Date.now() });
  function logEntries() {
    const events = [];
    let bad = 0;
    for (const name of fm.listContents(folder)) {
      if (!name.endsWith(".json")) continue;
      try {
        const e = JSON.parse(fm.readString(path(name)));
        if (!valid(e) || e.id + ".json" !== name) throw Error();
        events.push(e);
      } catch {
        bad++;
      }
    }
    return { events, bad };
  }
  function read() {
    const { events, bad } = logEntries();
    return reduce(events, bad);
  }
  async function exportWeb() {
    const { events, bad } = logEntries();
    if (bad) return "文件异常，未导出";
    const payload = JSON.stringify({ format: "bucost-events-v1", events });
    await DocumentPicker.exportString(payload, "BuCost-Phone-" + Date.now() + ".json");
    return "请到网页「数据」中选择已保存的文件";
  }
  function commit(e) {
    if (!valid(e)) throw Error();
    const dest = path(e.id + ".json"), tmp = path(e.id + ".pending"), s = JSON.stringify(e);
    if (fm.fileExists(dest) || fm.fileExists(tmp)) throw Error();
    fm.writeString(tmp, s);
    if (fm.readString(tmp) !== s) throw Error();
    fm.move(tmp, dest);
    if (fm.readString(dest) !== s) throw Error();
  }
  function command(a) {
    const state = read();
    if (a.op === "refresh") return { state, message: "" };
    if (state.bad) return { state, message: "检测到异常文件，已暂停写入" };
    let e;
    if (a.op === "add") e = manual(a.draft, a.amount, meta());
    else if (a.op === "theme") e = { ...meta(), kind: "theme", value: a.value };
    else if (a.op === "void" && state.rows.some((r) => r.id === a.id)) e = { ...meta(), kind: "void", target: a.id };
    else throw Error();
    commit(e);
    return { state: read(), message: e.kind === "theme" ? "已更换主题" : e.kind === "void" ? "已撤销" : "已记入 · " + e.id.slice(0, 8) };
  }
  function shortcut(arg) {
    if (arg.startsWith("Q:")) {
      const raw = arg.slice(2, 10002);
      const { cents: cents2, reason } = inspectPayment(raw);
      if (!cents2) return "请取消 · " + reason;
      const account = raw.includes("微信支付") && !raw.includes("支付宝") ? "微信" : raw.includes("支付宝") && !raw.includes("微信支付") ? "支付宝" : "";
      const merchant = raw.match(/(?:^|\n)\s*(?:商户(?:全称|名称)?|收款方|商家名称)[：: \t]+([^\r\n]{2,40})(?:\r?\n|$)/)?.[1]?.trim();
      const label = merchant && /^[\u3400-\u9fff\da-zA-Z（）()· -]+$/.test(merchant) && !/\d{6}/.test(merchant) ? merchant : "";
      const detail = account || label ? " / " + (account || "待核对") + (label ? " / " + label : "") : "";
      return "布记 P1 · 确认支出 ¥" + cash(cents2) + detail + "？";
    }
    const match = /^SAVE:布记 P1 · 确认支出 ¥(\d{1,7}\.\d{2})(?: \/ (微信|支付宝|待核对)(?: \/ ([\u3400-\u9fff\da-zA-Z（）()· -]{2,40}))?)?？$/.exec(arg);
    const cents = match ? money(match[1]) : 0;
    if (!cents) return "未收到 P1 确认内容，未写入";
    const state = read();
    if (state.bad) return "账本有异常文件，已暂停写入";
    const now = /* @__PURE__ */ new Date();
    const dup = state.rows.find((r) => r.source === "shortcut" && r.cents === cents && Math.abs(now.getTime() - r.at) < 6e4);
    if (dup) return "一分钟内已有同额快捷记录 " + dup.id.slice(0, 8) + "，未重复记账";
    const note = match?.[3] || "";
    const category = rules.find(([pattern]) => pattern.test(note))?.[1] || "未分类";
    const e = { ...meta(), day: localDay(now), kind: "expense", source: "shortcut", category: ["餐饮", "交通", "购物", "居家", "娱乐"].includes(category) ? category : category === "饮品" ? "餐饮" : "未分类", account: match?.[2] || "待核对", note, cents };
    commit(e);
    return "已记支出 ¥" + cash(cents) + " · " + e.id.slice(0, 8);
  }
  var stage = "S0";
  async function show() {
    stage = "S1";
    const snapshot = JSON.stringify({ state: read(), message: "" }).replace(/</g, "\\u003c");
    const view = new WebView();
    stage = "S2";
    await view.loadHTML('<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\';style-src \'unsafe-inline\';script-src \'unsafe-inline\';img-src data:;base-uri \'none\';form-action \'none\'"><style>*{box-sizing:border-box}nav .dataButton{font-size:14px;padding:0}.file{display:block;font-weight:700;opacity:1}.file input{display:block;max-width:100%;margin-top:10px}.offline:before{content:"离线资源准备中…"}html[data-offline=ready] .offline:before{content:"✓ 离线资源已就绪";color:#26734d}html[data-offline=failed] .offline:before{content:"离线缓存失败，请联网重开"}@media(display-mode:standalone){main[data-theme]{padding-top:env(safe-area-inset-top)}}body{margin:0;background:#fff8ec;font:16px -apple-system,system-ui,sans-serif}[data-theme]{--ink:#503325;--paper:#fff9eb;--accent:#ffcf67;--line:#ecd6b7;--soft:#fff0cb}[data-theme="1"]{--ink:#244d40;--paper:#f3faf0;--accent:#a6d4a2;--line:#cbdfc7;--soft:#e1f0d7}[data-theme="2"]{--ink:#354574;--paper:#f6f6ff;--accent:#b3c6ff;--line:#d5dcf2;--soft:#e5eaff}main{min-height:100vh;background:linear-gradient(90deg,#9374470b 1px,transparent 1px),linear-gradient(#9374470b 1px,transparent 1px),var(--paper);background-size:20px 20px;color:var(--ink);padding:0 max(16px,50vw - 260px) 112px;font-variant-numeric:tabular-nums}button,select,input{font:inherit;color:inherit;border:0;background:none;min-height:44px;cursor:pointer}button{font-weight:600;touch-action:manipulation}button:active{opacity:.65}button:disabled{opacity:.48}nav,.month,.pair,.row,form label{display:flex;align-items:center}nav{height:70px;gap:8px}nav b{font-size:19px}nav span{flex:1}nav button{font-size:24px;min-width:44px}.theme{font-size:14px;background:var(--soft);border-radius:22px;padding:0 14px}small,label{font-size:13px;font-weight:500;opacity:.8}.paper,.empty,.row{background:#fffefaeb;border:1px solid var(--line)}.paper{position:relative;padding:4px 16px 14px;border-radius:13px 9px 16px 8px;box-shadow:0 4px 0 var(--soft)}.paper:before{content:"";position:absolute;right:32px;top:-6px;width:78px;height:17px;transform:rotate(5deg);background:repeating-linear-gradient(90deg,transparent 0 6px,#fff7 6px 11px),var(--accent);opacity:.85}.month{margin-left:-12px}.month button:not(:nth-child(2)){font-size:24px;width:40px}svg{position:absolute;right:3%;width:33%;max-width:138px;bottom:48px}h1{font-size:clamp(24px,8vw,36px);width:67%;overflow-wrap:anywhere;letter-spacing:-1px;margin:3px 0 14px;text-decoration:underline solid var(--accent) 5px;text-underline-offset:3px}.long{font-size:clamp(18px,5vw,25px)}.pair{font-size:14px;border-top:1px dashed var(--line);padding-top:10px;gap:14px;flex-wrap:wrap}.pair b{margin-left:3px}h2{font-size:19px;margin:26px 0 14px}h2 small{margin-left:6px}.empty{padding:36px 6px;text-align:center;border-radius:16px}.empty p{font-size:14px;margin-bottom:0}h3{font-size:14px;margin:17px 0 6px;background:var(--soft);padding:5px 10px;width:fit-content;transform:rotate(-1deg)}.row{width:100%;text-align:left;padding:10px 12px;gap:9px;border-radius:12px;margin-bottom:6px}.row i{font-size:24px;background:var(--soft);border-radius:40%;padding:5px;font-style:normal;transform:rotate(-7deg)}.row div{flex:1;min-width:0}.row b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.row small{display:block;margin-top:4px;font-size:12px}.green{color:#26734d}footer{position:fixed;bottom:0;left:0;right:0;background:linear-gradient(transparent,var(--paper) 35%);padding:22px 28px max(18px,env(safe-area-inset-bottom))}.primary{background:var(--accent);color:var(--ink);font-size:17px;display:block;width:100%;max-width:420px;margin:auto;border-radius:18px;min-height:50px;border:1px solid #76451c25;box-shadow:0 3px #51311120}.mask{position:fixed;inset:0;background:#30211359;display:flex;align-items:flex-end;justify-content:center}article{max-height:94dvh;overflow:auto;background:var(--paper);padding:20px 22px max(28px,env(safe-area-inset-bottom));border-radius:24px 24px 0 0;width:min(100%,520px);overflow-wrap:anywhere}.close{float:right;width:44px;font-size:24px}article h2{margin:9px 0 22px}.swatch{display:block;text-align:left;width:100%;background:var(--soft);color:var(--ink);border-left:14px solid var(--accent);border-radius:12px;margin:10px 0;padding:14px}form button[type=button]{border-radius:20px;padding:0 19px}.on{background:var(--accent)}form>input{width:100%;font-size:16px;margin:10px 0}form input[inputmode]{font-size:32px;font-weight:700}form label{justify-content:space-between;font-size:16px;border-bottom:1px dashed var(--line);padding:4px 0}form select,form input[type=date]{max-width:70%;text-align:right}aside{position:fixed;top:12px;left:50%;transform:translate(-50%);padding:12px 18px;background:var(--ink);color:#fff;border-radius:16px;width:max-content;max-width:90%;pointer-events:none}\n</style></head><body>\n<div id="boot" style="padding:32px 18px;color:#503325;background:#fff8ec">布记 P1.2 · B1 正在启动界面…</div>\n<div id="app"></div>\n<script id="initial" type="application/json">__BUCOST_SNAPSHOT__<\/script>\n<script>\nwindow.bootFail=function(code){\n const el=document.getElementById(\'boot\')\n el.hidden=false\n el.textContent=\'布记 P1.2 · \'+code+\' 界面加载异常，请关闭后重开。\'\n}\nwindow.addEventListener(\'error\',function(e){window.bootFail(\'B2-\'+(e.lineno||0))})\nwindow.addEventListener(\'unhandledrejection\',function(){window.bootFail(\'B3\')})\ndocument.getElementById(\'boot\').textContent=\'布记 P1.2 · B4 正在显示账本…\'\n<\/script>\n<script>(function(){"use strict";function jn(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const W={},st=[],De=()=>{},Cs=()=>!1,zt=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Xt=e=>e.startsWith("onUpdate:"),le=Object.assign,Nn=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},Rr=Object.prototype.hasOwnProperty,N=(e,t)=>Rr.call(e,t),I=Array.isArray,ze=e=>mt(e)==="[object Map]",it=e=>mt(e)==="[object Set]",Ts=e=>mt(e)==="[object Date]",D=e=>typeof e=="function",X=e=>typeof e=="string",je=e=>typeof e=="symbol",K=e=>e!==null&&typeof e=="object",Es=e=>(K(e)||D(e))&&D(e.then)&&D(e.catch),Os=Object.prototype.toString,mt=e=>Os.call(e),Fr=e=>mt(e).slice(8,-1),As=e=>mt(e)==="[object Object]",$n=e=>X(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Ct=jn(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Dr=1e4,en=e=>{let t=Object.create(null),n=0;return(s=>{const i=t[s];return i!==void 0?i:(++n>Dr&&(t=Object.create(null),n=1),t[s]=e(s))})},jr=/-\\w/g,we=en(e=>e.replace(jr,t=>t.slice(1).toUpperCase())),Nr=/\\B([A-Z])/g,rt=en(e=>e.replace(Nr,"-$1").toLowerCase()),Ms=en(e=>e.charAt(0).toUpperCase()+e.slice(1)),Vn=en(e=>e?`on${Ms(e)}`:""),Ne=(e,t)=>!Object.is(e,t),tn=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Ps=(e,t,n,s=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:s,value:n})},Tt=e=>{const t=parseFloat(e);return isNaN(t)?e:t};let Is;const nn=()=>Is||(Is=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Hn(e){if(I(e)){const t={};for(let n=0;n<e.length;n++){const s=e[n],i=X(s)?Lr(s):Hn(s);if(i)for(const r in i)t[r]=i[r]}return t}else if(X(e)||K(e))return e}const $r=/;(?![^(]*\\))/g,Vr=/:([^]+)/,Hr=/"(?:[^"\\\\]|\\\\[^])*"|\'(?:[^\'\\\\]|\\\\[^])*\'|\\\\[^]|\\/\\*[^]*?\\*\\//g;function Lr(e){const t={};return e.replace(Hr,n=>n.startsWith("/*")?"":n).split($r).forEach(n=>{if(n){const s=n.split(Vr);s.length>1&&(t[s[0].trim()]=s[1].trim())}}),t}function bt(e){let t="";if(X(e))t=e;else if(I(e))for(let n=0;n<e.length;n++){const s=bt(e[n]);s&&(t+=s+" ")}else if(K(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const Kr=jn("itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");function Rs(e){return!!e||e===""}function Ur(e,t,n){if(e.length!==t.length)return!1;let s=!0;for(let i=0;s&&i<e.length;i++)s=Xe(e[i],t[i],n);return s}function Fs(e,t,n){if(e.size!==t.size)return!1;const s=Array.from(t),i=new Uint8Array(s.length);for(const r of e){let l=-1;for(let o=0;o<s.length;o++)if(!i[o]&&Xe(r,s[o],n)){l=o;break}if(l<0)return!1;i[l]=1}return!0}function Br(e,t,n){let s=ze(e),i=ze(t);if(s||i||(s=it(e),i=it(t),s||i))return s&&i?Fs(e,t,n):!1;const r=Object.keys(e).length,l=Object.keys(t).length;if(r!==l)return!1;for(const o in e){const f=N(e,o),d=N(t,o);if(f&&!d||!f&&d||!Xe(e[o],t[o],n))return!1}return js(e)===js(t)}function Ds(e,t,n,s){n||(n=[new Map,new Map]);const[i,r]=n;if(i.has(e)||r.has(t))return i.get(e)===t&&r.get(t)===e;i.set(e,t),r.set(t,e);const l=s(e,t,n);return i.delete(e),r.delete(t),l}function Xe(e,t,n){if(e===t)return!0;let s=Ts(e),i=Ts(t);return s||i?s&&i?e.getTime()===t.getTime():!1:(s=je(e),i=je(t),s||i?e===t:(s=I(e),i=I(t),s||i?s&&i?Ds(e,t,n,Ur):!1:(s=K(e),i=K(t),s||i?!s||!i?!1:Ds(e,t,n,Br):String(e)===String(t))))}function Wr(e,t){return e.findIndex(n=>Xe(n,t))}function js(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?mt(e):String(e)}const Ns=e=>!!(e&&e.__v_isRef===!0),$=e=>X(e)?e:e==null?"":I(e)||K(e)&&(e.toString===Os||!D(e.toString))?Ns(e)?$(e.value):JSON.stringify(e,$s,2):String(e),$s=(e,t)=>Ns(t)?$s(e,t.value):ze(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[s,i],r)=>(n[Ln(s,r)+" =>"]=i,n),{})}:it(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>Ln(n))}:je(t)?Ln(t):K(t)&&!I(t)&&!As(t)?String(t):t,Ln=(e,t="")=>{var n;return je(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};let se;class Vs{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&se&&(se.active?(this.parent=se,this.index=(se.scopes||(se.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){const s=this.scopes.slice();for(t=0,n=s.length;t<n;t++)s[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){const i=this.scopes.slice();for(t=0,n=i.length;t<n;t++)i[t].resume()}const s=this.effects.slice();for(t=0,n=s.length;t<n;t++)s[t].resume()}}run(t){if(this._active){const n=se;try{return se=this,t()}finally{se=n}}}on(){++this._on===1&&(this.prevScope=se,se=this)}off(){if(this._on>0&&--this._on===0){if(se===this)se=this.prevScope;else{let t=se;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const i=this.scopes.slice();for(n=0,s=i.length;n<s;n++)i[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const i=this.parent.scopes.pop();i&&i!==this&&(this.parent.scopes[this.index]=i,i.index=this.index)}this.parent=void 0}}}function Hs(){return se}function kr(e,t=!1){se&&(se.active?se.cleanups.push(e):e())}let J;const Kn=new WeakSet;class Ls{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,se&&(se.active?se.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Kn.has(this)&&(Kn.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Us(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Qs(this),Bs(this);const t=J,n=Ce;J=this,Ce=!0;try{return this.fn()}finally{Ws(this),J=t,Ce=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)kn(t);this.deps=this.depsTail=void 0,Qs(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Kn.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Wn(this)&&this.run()}get dirty(){return Wn(this)}}let Ks=0,Et,Ot;function Us(e,t=!1){if(e.flags|=8,t){e.next=Ot,Ot=e;return}e.next=Et,Et=e}function Un(){Ks++}function Bn(){if(--Ks>0)return;if(Ot){let t=Ot;for(Ot=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;Et;){let t=Et;for(Et=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(s){e||(e=s)}t=n}}if(e)throw e}function Bs(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Ws(e){let t,n=e.depsTail,s=n;for(;s;){const i=s.prevDep;s.version===-1?(s===n&&(n=i),kn(s),qr(s)):t=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=i}e.deps=t,e.depsTail=n}function Wn(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(ks(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function ks(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===At)||(e.globalVersion=At,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Wn(e))))return;e.flags|=2;const t=e.dep,n=J,s=Ce;J=e,Ce=!0;try{Bs(e);const i=e.fn(e._value);(t.version===0||Ne(i,e._value))&&(e.flags|=128,e._value=i,t.version++)}catch(i){throw t.version++,i}finally{J=n,Ce=s,Ws(e),e.flags&=-3}}function kn(e,t=!1){const{dep:n,prevSub:s,nextSub:i}=e;if(s&&(s.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=s,e.nextSub=void 0),n.subs===e&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let r=n.computed.deps;r;r=r.nextDep)kn(r,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function qr(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let Ce=!0;const qs=[];function Te(){qs.push(Ce),Ce=!1}function Ee(){const e=qs.pop();Ce=e===void 0?!0:e}function Qs(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=J;J=void 0;try{t()}finally{J=n}}}let At=0;class Qr{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class qn{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!J||!Ce||J===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==J)n=this.activeLink=new Qr(J,this),J.deps?(n.prevDep=J.depsTail,J.depsTail.nextDep=n,J.depsTail=n):J.deps=J.depsTail=n,Js(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=J.depsTail,n.nextDep=void 0,J.depsTail.nextDep=n,J.depsTail=n,J.deps===n&&(J.deps=s)}return n}trigger(t){this.version++,At++,this.notify(t)}notify(t){Un();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Bn()}}}function Js(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let s=t.deps;s;s=s.nextDep)Js(s)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const Qn=new WeakMap,lt=Symbol(""),Jn=Symbol(""),_t=Symbol("");function fe(e,t,n){if(Ce&&J){let s=Qn.get(e);s||Qn.set(e,s=new Map);let i=s.get(n);i||(s.set(n,i=new qn),i.map=s,i.key=n),i.track()}}function ke(e,t,n,s,i,r){const l=Qn.get(e);if(!l){At++;return}const o=f=>{f&&f.trigger()};if(Un(),t==="clear")l.forEach(o);else{const f=I(e),d=f&&$n(n);if(f&&n==="length"){const a=Number(s);l.forEach((p,x)=>{(x==="length"||x===_t||!je(x)&&x>=a)&&o(p)})}else switch((n!==void 0||l.has(void 0))&&o(l.get(n)),d&&o(l.get(_t)),t){case"add":f?d&&o(l.get("length")):(o(l.get(lt)),ze(e)&&o(l.get(Jn)));break;case"delete":f||(o(l.get(lt)),ze(e)&&o(l.get(Jn)));break;case"set":ze(e)&&o(l.get(lt));break}}Bn()}function yt(e){const t=j(e);return t===e||(fe(t,"iterate",_t),me(e))?t:Oe(e)?Je(e)?t.map(n=>et(be(n))):t.map(et):t.map(be)}function sn(e){return fe(e=j(e),"iterate",_t),e}const Jr=e=>et(be(e));function qe(e){return Oe(e)?Je(e)?Jr:et:be}const Gr={__proto__:null,[Symbol.iterator](){return Gn(this,Symbol.iterator,qe(this))},concat(...e){return yt(this).concat(...e.map(t=>I(t)?yt(t):t))},entries(){const e=qe(this);return Gn(this,"entries",t=>(t[1]=e(t[1]),t))},every(e,t){return Qe(this,"every",e,t,void 0,arguments)},filter(e,t){return Qe(this,"filter",e,t,n=>n.map(qe(this)),arguments)},find(e,t){return Qe(this,"find",e,t,n=>qe(this)(n),arguments)},findIndex(e,t){return Qe(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return Qe(this,"findLast",e,t,n=>qe(this)(n),arguments)},findLastIndex(e,t){return Qe(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return Qe(this,"forEach",e,t,void 0,arguments)},includes(...e){return Zn(this,"includes",e)},indexOf(...e){return Zn(this,"indexOf",e)},join(e){return yt(this).join(e)},lastIndexOf(...e){return Zn(this,"lastIndexOf",e)},map(e,t){return Qe(this,"map",e,t,void 0,arguments)},pop(){return Mt(this,"pop")},push(...e){return Mt(this,"push",e)},reduce(e,...t){return Ys(this,"reduce",e,t)},reduceRight(e,...t){return Ys(this,"reduceRight",e,t)},shift(){return Mt(this,"shift")},some(e,t){return Qe(this,"some",e,t,void 0,arguments)},splice(...e){return Mt(this,"splice",e)},toReversed(){return yt(this).toReversed()},toSorted(e){return yt(this).toSorted(e)},toSpliced(...e){return yt(this).toSpliced(...e)},unshift(...e){return Mt(this,"unshift",e)},values(){return Gn(this,"values",qe(this))}};function Gn(e,t,n){const s=sn(e),i=s[t],r=i.call(s);if(s!==e&&!me(e)){if(r[Symbol.toStringTag]==="Array Iterator"){const l=Object.create(Object.getPrototypeOf(r));return l.next=()=>Gs(r.next(),n),i!==Zs[t]&&Object.defineProperties(l,{return:{get(){const o=r.return;return typeof o=="function"?o.bind(r):o}},throw:{get(){const o=r.throw;return typeof o=="function"?o.bind(r):o}}}),l}r._next=r.next,r.next=()=>Gs(r._next(),n)}return r}function Gs(e,t){return e.done||(e.value=t(e.value)),e}const Zs=Array.prototype;function Qe(e,t,n,s,i,r){const l=sn(e),o=l!==e&&!me(e),f=l[t];if(f!==Zs[t]){const p=f.apply(e,r);return o?be(p):p}let d=n;if(l!==e)if(o){const p=qe(e);d=function(x,E){return n.call(this,p(x),E,e)}}else n.length>2&&(d=function(p,x){return n.call(this,p,x,e)});const a=f.call(l,d,s);return o&&i?i(a):a}function Ys(e,t,n,s){const i=sn(e),r=i!==e&&!me(e);let l=n,o=!1;if(i!==e)if(r){const d=qe(e);o=s.length===0,l=function(a,p,x){return o&&(o=!1,a=d(a)),n.call(this,a,d(p),x,e)}}else n.length>3&&(l=function(d,a,p){return n.call(this,d,a,p,e)});const f=i[t](l,...s);return o?qe(e)(f):f}function Zn(e,t,n){const s=j(e);fe(s,"iterate",_t);const i=s[t](...n);return(i===-1||i===!1)&&es(n[0])?(n[0]=j(n[0]),s[t](...n)):i}function Mt(e,t,n=[]){Te(),Un();const s=j(e)[t].apply(e,n);return Bn(),Ee(),s}const Zr=jn("__proto__,__v_isRef,__isVue"),zs=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(je));function Yr(e){je(e)||(e=String(e));const t=j(this);return fe(t,"has",e),t.hasOwnProperty(e)}class Xs{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,s){if(n==="__v_skip")return t.__v_skip;const i=this._isReadonly,r=this._isShallow;if(n==="__v_isReactive")return!i;if(n==="__v_isReadonly")return i;if(n==="__v_isShallow")return r;if(n==="__v_raw")return s===(i?r?ri:ii:r?si:ni).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(s)?t:void 0;const l=I(t);if(!i){let f;if(l&&(f=Gr[n]))return f;if(n==="hasOwnProperty")return Yr}const o=Reflect.get(t,n,oe(t)?t:s);if((je(n)?zs.has(n):Zr(n))||(i||fe(t,"get",n),r))return o;if(oe(o)){const f=l&&$n(n)?o:o.value;return i&&K(f)?Xn(f):f}return K(o)?i?Xn(o):zn(o):o}}class ei extends Xs{constructor(t=!1){super(!1,t)}set(t,n,s,i){let r=t[n];const l=I(t)&&$n(n);if(!this._isShallow){const d=Oe(r);if(!me(s)&&!Oe(s)&&(r=j(r),s=j(s)),!l&&oe(r)&&!oe(s))return d||(r.value=s),!0}const o=l?Number(n)<t.length:N(t,n),f=Reflect.set(t,n,s,oe(t)?t:i);return t===j(i)&&f&&(o?Ne(s,r)&&ke(t,"set",n,s):ke(t,"add",n,s)),f}deleteProperty(t,n){const s=N(t,n);t[n];const i=Reflect.deleteProperty(t,n);return i&&s&&ke(t,"delete",n,void 0),i}has(t,n){const s=Reflect.has(t,n);return(!je(n)||!zs.has(n))&&fe(t,"has",n),s}ownKeys(t){return fe(t,"iterate",I(t)?"length":lt),Reflect.ownKeys(t)}}class ti extends Xs{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const zr=new ei,Xr=new ti,el=new ei(!0),tl=new ti(!0),Yn=e=>e,rn=e=>Reflect.getPrototypeOf(e);function nl(e,t,n){return function(...s){const i=this.__v_raw,r=j(i),l=ze(r),o=e==="entries"||e===Symbol.iterator&&l,f=e==="keys"&&l,d=i[e](...s),a=n?Yn:t?et:be;return!t&&fe(r,"iterate",f?Jn:lt),le(Object.create(d),{next(){const{value:p,done:x}=d.next();return x?{value:p,done:x}:{value:o?[a(p[0]),a(p[1])]:a(p),done:x}}})}}function ln(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function sl(e,t){const n={get(i){const r=this.__v_raw,l=j(r),o=j(i);e||(Ne(i,o)&&fe(l,"get",i),fe(l,"get",o));const{has:f}=rn(l),d=t?Yn:e?et:be;if(f.call(l,i))return d(r.get(i));if(f.call(l,o))return d(r.get(o));r!==l&&r.get(i)},get size(){const i=this.__v_raw;return!e&&fe(j(i),"iterate",lt),i.size},has(i){const r=this.__v_raw,l=j(r),o=j(i);return e||(Ne(i,o)&&fe(l,"has",i),fe(l,"has",o)),i===o?r.has(i):r.has(i)||r.has(o)},forEach(i,r){const l=this,o=l.__v_raw,f=j(o),d=t?Yn:e?et:be;return!e&&fe(f,"iterate",lt),o.forEach((a,p)=>i.call(r,d(a),d(p),l))}};return le(n,e?{add:ln("add"),set:ln("set"),delete:ln("delete"),clear:ln("clear")}:{add(i){const r=j(this),l=rn(r),o=j(i),f=!t&&!me(i)&&!Oe(i)?o:i;return l.has.call(r,f)||Ne(i,f)&&l.has.call(r,i)||Ne(o,f)&&l.has.call(r,o)||(r.add(f),ke(r,"add",f,f)),this},set(i,r){!t&&!me(r)&&!Oe(r)&&(r=j(r));const l=j(this),{has:o,get:f}=rn(l);let d=o.call(l,i);d||(i=j(i),d=o.call(l,i));const a=f.call(l,i);return l.set(i,r),d?Ne(r,a)&&ke(l,"set",i,r):ke(l,"add",i,r),this},delete(i){const r=j(this),{has:l,get:o}=rn(r);let f=l.call(r,i);f||(i=j(i),f=l.call(r,i)),o&&o.call(r,i);const d=r.delete(i);return f&&ke(r,"delete",i,void 0),d},clear(){const i=j(this),r=i.size!==0,l=i.clear();return r&&ke(i,"clear",void 0,void 0),l}}),["keys","values","entries",Symbol.iterator].forEach(i=>{n[i]=nl(i,e,t)}),n}function on(e,t){const n=sl(e,t);return(s,i,r)=>i==="__v_isReactive"?!e:i==="__v_isReadonly"?e:i==="__v_isShallow"?t:i==="__v_raw"?s:Reflect.get(N(n,i)&&i in s?n:s,i,r)}const il={get:on(!1,!1)},rl={get:on(!1,!0)},ll={get:on(!0,!1)},ol={get:on(!0,!0)},ni=new WeakMap,si=new WeakMap,ii=new WeakMap,ri=new WeakMap;function fl(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function zn(e){return Oe(e)?e:fn(e,!1,zr,il,ni)}function cl(e){return fn(e,!1,el,rl,si)}function Xn(e){return fn(e,!0,Xr,ll,ii)}function Jf(e){return fn(e,!0,tl,ol,ri)}function fn(e,t,n,s,i){if(!K(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const r=i.get(e);if(r)return r;const l=fl(Fr(e));if(l===0)return e;const o=new Proxy(e,l===2?s:n);return i.set(e,o),o}function Je(e){return Oe(e)?Je(e.__v_raw):!!(e&&e.__v_isReactive)}function Oe(e){return!!(e&&e.__v_isReadonly)}function me(e){return!!(e&&e.__v_isShallow)}function es(e){return e?!!e.__v_raw:!1}function j(e){const t=e&&e.__v_raw;return t?j(t):e}function ul(e){return!N(e,"__v_skip")&&Object.isExtensible(e)&&Ps(e,"__v_skip",!0),e}const be=e=>K(e)?zn(e):e,et=e=>K(e)?Xn(e):e;function oe(e){return e?e.__v_isRef===!0:!1}function Ae(e){return al(e,!1)}function al(e,t){return oe(e)?e:new dl(e,t)}class dl{constructor(t,n){this.dep=new qn,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:j(t),this._value=n?t:be(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,s=this.__v_isShallow||me(t)||Oe(t);t=s?t:j(t),Ne(t,n)&&(this._rawValue=t,this._value=s?t:be(t),this.dep.trigger())}}function L(e){return oe(e)?e.value:e}const hl={get:(e,t,n)=>t==="__v_raw"?e:L(Reflect.get(e,t,n)),set:(e,t,n,s)=>{const i=e[t];return oe(i)&&!oe(n)?(i.value=n,!0):Reflect.set(e,t,n,s)}};function li(e){return Je(e)?e:new Proxy(e,hl)}class pl{constructor(t,n,s){this.fn=t,this.setter=n,this._value=void 0,this.dep=new qn(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=At-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&J!==this)return Us(this,!0),!0}get value(){const t=this.dep.track();return ks(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function gl(e,t,n=!1){let s,i;return D(e)?s=e:(s=e.get,i=e.set),new pl(s,i,n)}const cn={},un=new WeakMap;let ot;function ml(e,t=!1,n=ot){if(n){let s=un.get(n);s||un.set(n,s=[]),s.push(e)}}function bl(e,t,n=W){const{immediate:s,deep:i,once:r,scheduler:l,augmentJob:o,call:f,onStop:d}=n,a=_=>i?_:me(_)||i===!1||i===0?$e(_,1):$e(_);let p,x,E,A,R=!1,G=!1;if(oe(e)?(x=()=>e.value,R=me(e)):Je(e)?(x=()=>a(e),R=!0):I(e)?(G=!0,R=e.some(_=>Je(_)||me(_)),x=()=>e.map(_=>{if(oe(_))return _.value;if(Je(_))return a(_);if(D(_))return f?f(_,2):_()})):D(e)?t?x=f?()=>f(e,2):e:x=()=>{if(E){Te();try{E()}finally{Ee()}}const _=ot;ot=p;try{return f?f(e,3,[A]):e(A)}finally{ot=_}}:x=De,t&&i){const _=x,T=i===!0?1/0:i;x=()=>$e(_(),G?T+1:T)}const z=Hs(),V=()=>{p.stop(),z&&z.active&&Nn(z.effects,p)};let k=!1;if(r&&t){const _=t;t=(...T)=>{k=!0;try{return _(...T)}finally{V()}}}let U=G?new Array(e.length).fill(cn):cn;const te=_=>{if(!(k||!(p.flags&1)||!p.dirty&&!_))if(t){const T=p.run();if(_||i||R||(G?T.some((q,Se)=>Ne(q,U[Se])):Ne(T,U))){const q=ot;Te();try{E&&E(),ot=p;const Se=[T,U===cn?void 0:G&&U[0]===cn?[]:U,A];U=T,f?f(t,3,Se):t(...Se)}finally{ot=q,Ee()}}}else p.run()};return o&&o(te),p=new Ls(x),p.scheduler=l?()=>l(te,!1):te,A=_=>ml(_,!1,p),E=p.onStop=()=>{const _=un.get(p);if(_){if(f)f(_,4);else for(const T of _)T();un.delete(p)}},d&&(p.onStop=()=>{E(),d()}),t?s?te(!0):U=p.run():l?l(te.bind(null,!0),!0):p.run(),V.pause=p.pause.bind(p),V.resume=p.resume.bind(p),V.stop=V,V}function $e(e,t=1/0,n){if(t<=0||!K(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,oe(e))$e(e.value,t,n);else if(I(e))if(Je(e)&&!Oe(e)&&!me(e)){const s=j(e);fe(s,"iterate",_t);for(let i=0;i<s.length;i++){const r=s[i];$e(oe(r)?r:be(r),t,n)}}else for(let s=0;s<e.length;s++)$e(e[s],t,n);else if(it(e)||ze(e))e.forEach(s=>{$e(s,t,n)});else if(As(e)){for(const i in e)$e(e[i],t,n);const s=j(e);for(const i of Object.getOwnPropertySymbols(s))Object.prototype.propertyIsEnumerable.call(s,i)&&$e(e[i],t,n)}return e}const Pt=[];let ts=!1;function Gf(e,...t){if(ts)return;ts=!0,Te();const n=Pt.length?Pt[Pt.length-1].component:null,s=n&&n.appContext.config.warnHandler,i=_l();if(s)vt(s,n,11,[e+t.map(r=>{var l,o;return(o=(l=r.toString)==null?void 0:l.call(r))!=null?o:JSON.stringify(r)}).join(""),n&&n.proxy,i.map(({vnode:r})=>`at <${sr(n,r.type)}>`).join(`\n`),i]);else{const r=[`[Vue warn]: ${e}`,...t];i.length&&r.push(`\n`,...yl(i)),console.warn(...r)}Ee(),ts=!1}function _l(){let e=Pt[Pt.length-1];if(!e)return[];const t=[];for(;e;){const n=t[0];n&&n.vnode===e?n.recurseCount++:t.push({vnode:e,recurseCount:0});const s=e.component&&e.component.parent;e=s&&s.vnode}return t}function yl(e){const t=[];return e.forEach((n,s)=>{t.push(...s===0?[]:[`\n`],...vl(n))}),t}function vl({vnode:e,recurseCount:t}){const n=t>0?`... (${t} recursive calls)`:"",s=e.component?e.component.parent==null:!1,i=` at <${sr(e.component,e.type,s)}`,r=">"+n;return e.props?[i,...xl(e.props),r]:[i+r]}function xl(e){const t=[],n=Object.keys(e);return n.slice(0,3).forEach(s=>{t.push(...oi(s,e[s]))}),n.length>3&&t.push(" ..."),t}function oi(e,t,n){return X(t)?(t=JSON.stringify(t),n?t:[`${e}=${t}`]):typeof t=="number"||typeof t=="boolean"||t==null?n?t:[`${e}=${t}`]:oe(t)?(t=oi(e,j(t.value),!0),n?t:[`${e}=Ref<`,t,">"]):D(t)?[`${e}=fn${t.name?`<${t.name}>`:""}`]:(t=j(t),n?t:[`${e}=`,t])}function vt(e,t,n,s){try{return s?e(...s):e()}catch(i){an(i,t,n)}}function Me(e,t,n,s){if(D(e)){const i=vt(e,t,n,s);return i&&Es(i)&&i.catch(r=>{an(r,t,n,void 0,!0)}),i}if(I(e)){const i=[];for(let r=0;r<e.length;r++)i.push(Me(e[r],t,n,s));return i}}function an(e,t,n,s=!0,i=!1){const r=t?t.vnode:null,{errorHandler:l,throwUnhandledErrorInProduction:o}=t&&t.appContext.config||W;if(t){let f=t.parent;const d=t.proxy,a=`https://vuejs.org/error-reference/#runtime-${n}`;for(;f;){const p=f.ec;if(p&&!f.isUnmounted&&(!i||f.scope.active)){for(let x=0;x<p.length;x++)if(p[x](e,d,a)===!1)return}f=f.parent}if(l){Te(),vt(l,null,10,[e,d,a]),Ee();return}}Sl(e,n,r,s,o)}function Sl(e,t,n,s=!0,i=!1){if(i)throw e;console.error(e)}const ue=[];let Pe=-1;const Ve=[];let tt=null,xt=0;const fi=Promise.resolve();let dn=null;function ci(e){const t=dn||fi;return e?t.then(this?e.bind(this):e):t}function wl(e){let t=Pe+1,n=ue.length;for(;t<n;){const s=t+n>>>1,i=ue[s],r=It(i);r<e||r===e&&i.flags&2?t=s+1:n=s}return t}function ns(e){if(!(e.flags&1)){const t=It(e),n=ue[ue.length-1];!n||!(e.flags&2)&&t>=It(n)?ue.push(e):ue.splice(wl(t),0,e),e.flags|=1,ui()}}function ui(){dn||(dn=fi.then(hi))}function Cl(e){if(!I(e))tt&&e.id===-1?tt.splice(xt+1,0,e):e.flags&1||(Ve.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)Ve.push(e[t]);ui()}function ai(e,t,n,s=Pe+1){for(;s<ue.length;s++){const i=ue[s];if(i&&i.flags&2){if(e&&i.id!==e.uid||t!==void 0&&!(i.id>=t))continue;ue.splice(s,1),s=e?s-1:Pe,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function di(e,t,n=0){if(Ve.length){let s=Ve,i=0;if(t){s=[];for(let l=0;l<Ve.length;l++){const o=Ve[l];(o.i!==void 0?!o.i||o.i.uid<n:t.has(o))?Ve[i++]=o:s.push(o)}}const r=[...new Set(s)].sort((l,o)=>It(l)-It(o));if(Ve.length=i,tt){for(let l=0;l<r.length;l++)tt.push(r[l]);return}for(tt=r,xt=0;xt<tt.length;xt++){const l=tt[xt];l.flags&4&&(l.flags&=-2),l.flags&8||l(),l.flags&=-2}tt=null,xt=0}}let ss=!1;function Tl(e,t){if(ss){e();return}const n=t===void 0?void 0:new Set(Ve);e(),ss=!0;try{ai(void 0,t),di(void 0,n,t)}finally{ss=!1}}const It=e=>e.id==null?e.flags&2?-1:1/0:e.id;function hi(e){try{for(Pe=0;Pe<ue.length;Pe++){const t=ue[Pe];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),vt(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Pe<ue.length;Pe++){const t=ue[Pe];t&&(t.flags&=-2)}Pe=-1,ue.length=0,di(),dn=null,(ue.length||Ve.length)&&hi()}}let ve=null,pi=null;function hn(e){const t=ve;return ve=e,pi=e&&e.type.__scopeId||null,t}function El(e,t=ve,n){if(!t||e._n)return e;const s=(...i)=>{s._d&&Ji(-1);const r=hn(t),l=ut.length;let o;try{o=e(...i)}finally{for(let f=ut.length;f>l;f--)Qi();hn(r),s._d&&Ji(1)}return o};return s._n=!0,s._c=!0,s._d=!0,s}function Rt(e,t){if(ve===null)return e;const n=Cn(ve),s=e.dirs||(e.dirs=[]);for(let i=0;i<t.length;i++){const r=t[i];let l=r[0];const o=r[1],f=r[2],d=r[3]===void 0?W:r[3];l&&(D(l)&&(l={mounted:l,updated:l}),l.deep&&$e(o),s.push({dir:l,instance:n,value:o,oldValue:void 0,arg:f,modifiers:d}))}return e}function ft(e,t,n,s){let i=e;if(s==="beforeMount")e._mount=e;else if(s==="beforeUpdate"){const o=t&&t._mount;o&&(o._latest=e,e._mount=o)}else if(s==="mounted"){const o=e._latest;e._mount=e._latest=void 0,o&&(i=o,o._mount=void 0)}const r=i.dirs,l=t&&t.dirs;for(let o=0;o<r.length;o++){let f=r[o];l?f.oldValue=l[o].value:s==="mounted"&&f.oldValue!==void 0&&(f=le({},f,{oldValue:void 0}));let d=f.dir[s];d&&(Te(),Me(d,n,8,[e.el,f,i,t]),Ee())}}function Ol(e,t){if(he){let n=he.provides;const s=he.parent&&he.parent.provides;s===n&&(n=he.provides=Object.create(s)),n[e]=t}}function pn(e,t,n=!1){const s=Po();if(s||St){let i=St?St._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&D(t)?t.call(s&&s.proxy):t}}const Al=Symbol.for("v-scx"),Ml=()=>pn(Al);function gn(e,t,n){return gi(e,t,n)}function gi(e,t,n=W){const{immediate:s,deep:i,flush:r,once:l}=n,o=le({},n),f=t&&s||!t&&r!=="post";let d;if(qt){if(r==="sync"){const A=Ml();d=A.__watcherHandles||(A.__watcherHandles=[])}else if(!f){const A=()=>{};return A.stop=De,A.resume=De,A.pause=De,A}}let a=he,p;if(a&&Hs()!==a.scope)if(a.scope.active){const A=a.scope.run(()=>new Vs);A.run(()=>kr(()=>Promise.resolve().then(()=>{a=null,p&&(p.i=null)}))),o.onStop=()=>A.stop()}else a=null;o.call=(A,R,G)=>Me(A,a,R,G);let x=!1;r==="post"?o.scheduler=A=>{A.i=a,de(A,a&&a.suspense)}:r!=="sync"&&(x=!0,o.scheduler=(A,R)=>{R?A():ns(A)}),o.augmentJob=A=>{p=A,t&&(A.flags|=4),x&&(A.flags|=2,a&&(A.id=a.uid,A.i=a))};const E=bl(e,t,o);return qt&&(d?d.push(E):f&&E()),E}function Pl(e,t,n){const s=this.proxy,i=X(e)?e.includes(".")?mi(s,e):()=>s[e]:e.bind(s,s);let r;D(t)?r=t:(r=t.handler,n=t);const l=kt(this),o=gi(i,r.bind(s),n);return l(),o}function mi(e,t){const n=t.split(".");return()=>{let s=e;for(let i=0;i<n.length&&s;i++)s=s[n[i]];return s}}const Il=Symbol("_vte"),mn=e=>e.__isTeleport,is=Symbol("_leaveCb");function Rl(e){let t=e[0];if(e.length>1){for(const n of e)if(n.type!==Ie){t=n;break}}return t}function bi(e){if(!ls(e))return mn(e.type)&&e.children?Rl(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&D(n.default))return n.default()}}function Ft(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;const n=e.component.subTree;Ft(mn(n.type)&&bi(n)||n,t)}else if(e.shapeFlag&128){const n=e.suspense;if(n){const s=n.isHydrating?n.pendingBranch:n.activeBranch;s&&Ft(s,t.clone(s))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===ie&&I(e.children)){const n=Ii(e.children,!1);n&&Ft(n,t)}}function rs(e){if(e.component)return rs(e.component.subTree);if(e.type===ie){const t=I(e.children)&&Ii(e.children,!1);return t?rs(t):void 0}if(e.type!==Ie)return e}function Fl(e,t){return D(e)?le({name:e.name},t,{setup:e}):e}function _i(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function yi(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const bn=new WeakMap;function Dt(e,t,n,s,i=!1){if(I(e)){e.forEach((R,G)=>Dt(R,t&&(I(t)?t[G]:t),n,s,i));return}if(jt(s)&&!i){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&Dt(e,t,n,s.component.subTree);return}const r=s.shapeFlag&4?Cn(s.component):s.el,l=i?null:r,{i:o,r:f}=e,d=t&&t.r,a=o.refs===W?o.refs={}:o.refs,p=o.setupState,x=j(p),E=p===W?Cs:R=>yi(a,R)?!1:N(x,R),A=(R,G)=>!(G&&yi(a,G));if(d!=null&&d!==f){if(vi(t),X(d))a[d]=null,E(d)&&(p[d]=null);else if(oe(d)){const R=t;A(d,R.k)&&(d.value=null),R.k&&(a[R.k]=null)}}if(D(f))vt(f,o,12,[l,a]);else{const R=X(f),G=oe(f);if(R||G){const z=()=>{if(e.f){const V=R?E(f)?p[f]:a[f]:A()||!e.k?f.value:a[e.k];if(i)I(V)&&Nn(V,r);else if(I(V))V.includes(r)||V.push(r);else if(R)a[f]=[r],E(f)&&(p[f]=a[f]);else{const k=[r];A(f,e.k)&&(f.value=k),e.k&&(a[e.k]=k)}}else R?(a[f]=l,E(f)&&(p[f]=l)):G&&(A(f,e.k)&&(f.value=l),e.k&&(a[e.k]=l))};if(l){const V=()=>{z(),bn.delete(e)};V.id=-1,bn.set(e,V),de(V,n)}else vi(e),z()}}}function vi(e){const t=bn.get(e);t&&(t.flags|=8,bn.delete(e))}nn().requestIdleCallback,nn().cancelIdleCallback;const jt=e=>!!e.type.__asyncLoader,ls=e=>e.type.__isKeepAlive;function Dl(e,t){xi(e,"a",t)}function jl(e,t){xi(e,"da",t)}function xi(e,t,n=he){const s=e.__wdc||(e.__wdc=()=>{let i=n;for(;i;){if(i.isDeactivated)return;i=i.parent}return e()});if(Nt(t,s,n),n){let i=n.parent;for(;i&&i.parent;)ls(i.parent.vnode)&&Nl(s,t,n,i),i=i.parent}}function Nl(e,t,n,s){const i=Nt(t,e,s,!0),r=Nt("um",()=>Nn(s[t],i),n);r.flags=16}function Nt(e,t,n=he,s=!1){if(n){const i=n[e]||(n[e]=[]),r=t.__weh||(t.__weh=(...l)=>{Te();const o=kt(n),f=Me(t,n,e,l);return o(),Ee(),f});return s?i.unshift(r):i.push(r),r}}const Ge=e=>(t,n=he)=>{(!qt||e==="sp")&&Nt(e,(...s)=>t(...s),n)},$l=Ge("bm"),Vl=Ge("m"),Hl=Ge("bu"),Ll=Ge("u"),Kl=Ge("bum"),Ul=Ge("um"),Bl=Ge("sp"),Wl=Ge("rtg"),kl=Ge("rtc");function ql(e,t=he){Nt("ec",e,t)}const Ql=Symbol.for("v-ndc");function $t(e,t,n,s){let i;const r=n,l=I(e);if(l||X(e)){const o=l&&Je(e);let f=!1,d=!1;o&&(f=!me(e),d=Oe(e),e=sn(e)),i=new Array(e.length);for(let a=0,p=e.length;a<p;a++)i[a]=t(f?d?et(be(e[a])):be(e[a]):e[a],a,void 0,r)}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)i=[];else{i=new Array(e);for(let o=0;o<e;o++)i[o]=t(o+1,o,void 0,r)}else if(K(e))if(e[Symbol.iterator])i=Array.from(e,(o,f)=>t(o,f,void 0,r));else{const o=Object.keys(e);i=new Array(o.length);for(let f=0,d=o.length;f<d;f++){const a=o[f];i[f]=t(e[a],a,f,r)}}else i=[];return i}const os=e=>e?Xi(e)?Cn(e):os(e.parent):null,Vt=le(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>os(e.parent),$root:e=>os(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Ti(e),$forceUpdate:e=>e.f||(e.f=()=>{ns(e.update)}),$nextTick:e=>e.n||(e.n=ci.bind(e.proxy)),$watch:e=>Pl.bind(e)}),fs=(e,t)=>e!==W&&!e.__isScriptSetup&&N(e,t),Jl={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:s,data:i,props:r,accessCache:l,type:o,appContext:f}=e;if(t[0]!=="$"){const x=l[t];if(x!==void 0)switch(x){case 1:return s[t];case 2:return i[t];case 4:return n[t];case 3:return r[t]}else{if(fs(s,t))return l[t]=1,s[t];if(i!==W&&N(i,t))return l[t]=2,i[t];if(N(r,t))return l[t]=3,r[t];if(n!==W&&N(n,t))return l[t]=4,n[t];cs&&(l[t]=0)}}const d=Vt[t];let a,p;if(d)return t==="$attrs"&&fe(e.attrs,"get",""),d(e);if((a=o.__cssModules)&&(a=a[t]))return a;if(n!==W&&N(n,t))return l[t]=4,n[t];if(p=f.config.globalProperties,N(p,t))return p[t]},set({_:e},t,n){const{data:s,setupState:i,ctx:r}=e;return fs(i,t)?(i[t]=n,!0):s!==W&&N(s,t)?(s[t]=n,!0):N(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(r[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:s,appContext:i,props:r,type:l}},o){let f;return!!(n[o]||e!==W&&o[0]!=="$"&&N(e,o)||fs(t,o)||N(r,o)||N(s,o)||N(Vt,o)||N(i.config.globalProperties,o)||(f=l.__cssModules)&&f[o])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:N(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function Si(e){return I(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let cs=!0;function Gl(e){const t=Ti(e),n=e.proxy,s=e.ctx;cs=!1,t.beforeCreate&&wi(t.beforeCreate,e,"bc");const{data:i,computed:r,methods:l,watch:o,provide:f,inject:d,created:a,beforeMount:p,mounted:x,beforeUpdate:E,updated:A,activated:R,deactivated:G,beforeDestroy:z,beforeUnmount:V,destroyed:k,unmounted:U,render:te,renderTracked:_,renderTriggered:T,errorCaptured:q,serverPrefetch:Se,expose:ht,inheritAttrs:Gt,components:In,directives:Rn,filters:ws}=t;if(d&&Zl(d,s,null),l)for(const ne in l){const Z=l[ne];D(Z)&&(s[ne]=Z.bind(n))}if(i){const ne=i.call(n,n);K(ne)&&(e.data=zn(ne))}if(cs=!0,r)for(const ne in r){const Z=r[ne],pt=D(Z)?Z.bind(n,n):D(Z.get)?Z.get.bind(n,n):De,Fn=!D(Z)&&D(Z.set)?Z.set.bind(n):De,gt=ms({get:pt,set:Fn});Object.defineProperty(s,ne,{enumerable:!0,configurable:!0,get:()=>gt.value,set:Re=>gt.value=Re})}if(o)for(const ne in o)Ci(o[ne],s,n,ne);if(f){const ne=D(f)?f.call(n):f;Reflect.ownKeys(ne).forEach(Z=>{Ol(Z,ne[Z])})}a&&wi(a,e,"c");function pe(ne,Z){I(Z)?Z.forEach(pt=>ne(pt.bind(n))):Z&&ne(Z.bind(n))}if(pe($l,p),pe(Vl,x),pe(Hl,E),pe(Ll,A),pe(Dl,R),pe(jl,G),pe(ql,q),pe(kl,_),pe(Wl,T),pe(Kl,V),pe(Ul,U),pe(Bl,Se),I(ht))if(ht.length){const ne=e.exposed||(e.exposed={});ht.forEach(Z=>{Object.defineProperty(ne,Z,{get:()=>n[Z],set:pt=>n[Z]=pt,enumerable:!0})})}else e.exposed||(e.exposed={});te&&e.render===De&&(e.render=te),Gt!=null&&(e.inheritAttrs=Gt),In&&(e.components=In),Rn&&(e.directives=Rn),Se&&_i(e)}function Zl(e,t,n=De){I(e)&&(e=us(e));for(const s in e){const i=e[s];let r;K(i)?"default"in i?r=pn(i.from||s,i.default,!0):r=pn(i.from||s):r=pn(i),oe(r)?Object.defineProperty(t,s,{enumerable:!0,configurable:!0,get:()=>r.value,set:l=>r.value=l}):t[s]=r}}function wi(e,t,n){Me(I(e)?e.map(s=>s.bind(t.proxy)):e.bind(t.proxy),t,n)}function Ci(e,t,n,s){let i=s.includes(".")?mi(n,s):()=>n[s];if(X(e)){const r=t[e];D(r)&&gn(i,r)}else if(D(e))gn(i,e.bind(n));else if(K(e))if(I(e))e.forEach(r=>Ci(r,t,n,s));else{const r=D(e.handler)?e.handler.bind(n):t[e.handler];D(r)&&gn(i,r,e)}}function Ti(e){const t=e.type,{mixins:n,extends:s}=t,{mixins:i,optionsCache:r,config:{optionMergeStrategies:l}}=e.appContext,o=r.get(t);let f;return o?f=o:!i.length&&!n&&!s?f=t:(f={},i.length&&i.forEach(d=>_n(f,d,l,!0)),_n(f,t,l)),K(t)&&r.set(t,f),f}function _n(e,t,n,s=!1){const{mixins:i,extends:r}=t;r&&_n(e,r,n,!0),i&&i.forEach(l=>_n(e,l,n,!0));for(const l in t)if(!(s&&l==="expose")){const o=Yl[l]||n&&n[l];e[l]=o?o(e[l],t[l]):t[l]}return e}const Yl={data:Ei,props:Oi,emits:Oi,methods:Ht,computed:Ht,beforeCreate:ae,created:ae,beforeMount:ae,mounted:ae,beforeUpdate:ae,updated:ae,beforeDestroy:ae,beforeUnmount:ae,destroyed:ae,unmounted:ae,activated:ae,deactivated:ae,errorCaptured:ae,serverPrefetch:ae,components:Ht,directives:Ht,watch:Xl,provide:Ei,inject:zl};function Ei(e,t){return t?e?function(){return le(D(e)?e.call(this,this):e,D(t)?t.call(this,this):t)}:t:e}function zl(e,t){return Ht(us(e),us(t))}function us(e){if(I(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function ae(e,t){return e?[...new Set([].concat(e,t))]:t}function Ht(e,t){return e?le(Object.create(null),e,t):t}function Oi(e,t){return e?I(e)&&I(t)?[...new Set([...e,...t])]:le(Object.create(null),Si(e),Si(t??{})):t}function Xl(e,t){if(!e)return t;if(!t)return e;const n=le(Object.create(null),e);for(const s in t)n[s]=ae(e[s],t[s]);return n}function Ai(){return{app:null,config:{isNativeTag:Cs,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let eo=0;function to(e,t){return function(s,i=null){D(s)||(s=le({},s)),i!=null&&!K(i)&&(i=null);const r=Ai(),l=new WeakSet,o=[];let f=!1;const d=r.app={_uid:eo++,_component:s,_props:i,_container:null,_context:r,_instance:null,version:Ho,get config(){return r.config},set config(a){},use(a,...p){return l.has(a)||(a&&D(a.install)?(l.add(a),a.install(d,...p)):D(a)&&(l.add(a),a(d,...p))),d},mixin(a){return r.mixins.includes(a)||r.mixins.push(a),d},component(a,p){return p?(r.components[a]=p,d):r.components[a]},directive(a,p){return p?(r.directives[a]=p,d):r.directives[a]},mount(a,p,x){if(!f){const E=d._ceVNode||He(s,i);return E.appContext=r,x===!0?x="svg":x===!1&&(x=void 0),e(E,a,x),f=!0,d._container=a,a.__vue_app__=d,Cn(E.component)}},onUnmount(a){o.push(a)},unmount(){f&&(Me(o,d._instance,16),e(null,d._container),delete d._container.__vue_app__)},provide(a,p){return r.provides[a]=p,d},runWithContext(a){const p=St;St=d;try{return a()}finally{St=p}}};return d}}let St=null;const no=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${we(t)}Modifiers`]||e[`${rt(t)}Modifiers`];function so(e,t,...n){if(e.isUnmounted)return;const s=e.vnode.props||W;let i=n;const r=t.startsWith("update:"),l=r&&no(s,t.slice(7));l&&(l.trim&&(i=n.map(a=>X(a)?a.trim():a)),l.number&&(i=i.map(Tt)));let o,f=s[o=Vn(t)]||s[o=Vn(we(t))];!f&&r&&(f=s[o=Vn(rt(t))]),f&&Me(f,e,6,i);const d=s[o+"Once"];if(d){if(!e.emitted)e.emitted={};else if(e.emitted[o])return;e.emitted[o]=!0,Me(d,e,6,i)}}const io=new WeakMap;function Mi(e,t,n=!1){const s=n?io:t.emitsCache,i=s.get(e);if(i!==void 0)return i;const r=e.emits;let l={},o=!1;if(!D(e)){const f=d=>{const a=Mi(d,t,!0);a&&(o=!0,le(l,a))};!n&&t.mixins.length&&t.mixins.forEach(f),e.extends&&f(e.extends),e.mixins&&e.mixins.forEach(f)}return!r&&!o?(K(e)&&s.set(e,null),null):(I(r)?r.forEach(f=>l[f]=null):le(l,r),K(e)&&s.set(e,l),l)}function yn(e,t){return!e||!zt(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),N(e,t[0].toLowerCase()+t.slice(1))||N(e,rt(t))||N(e,t))}function Zf(){}function Pi(e){const{type:t,vnode:n,proxy:s,withProxy:i,propsOptions:[r],slots:l,attrs:o,emit:f,render:d,renderCache:a,props:p,data:x,setupState:E,ctx:A,inheritAttrs:R}=e,G=hn(e);let z,V;try{if(n.shapeFlag&4){const U=i||s,te=U;z=Le(d.call(te,U,a,p,E,x,A)),V=o}else{const U=t;z=Le(U.length>1?U(p,{attrs:o,slots:l,emit:f}):U(p,null)),V=t.props?o:ro(o)}}catch(U){ut.length=0,an(U,e,1),z=He(Ie)}let k=z;if(V&&R!==!1){const U=Object.keys(V),{shapeFlag:te}=k;U.length&&te&7&&(r&&U.some(Xt)&&(V=lo(V,r)),k=wt(k,V,!1,!0))}if(n.dirs&&(k=wt(k,null,!1,!0),k.dirs=k.dirs?k.dirs.concat(n.dirs):n.dirs),n.transition){const U=mn(k.type)&&bi(k)||k;Ft(U,n.transition)}return z=k,hn(G),z}function Ii(e,t=!0){let n;for(let s=0;s<e.length;s++){const i=e[s];if(gs(i)){if(i.type!==Ie||i.children==="v-if"){if(n)return;n=i}}else return}return n}const ro=e=>{let t;for(const n in e)(n==="class"||n==="style"||zt(n))&&((t||(t={}))[n]=e[n]);return t},lo=(e,t)=>{const n={};for(const s in e)(!Xt(s)||!(s.slice(9)in t))&&(n[s]=e[s]);return n};function oo(e,t,n){const{props:s,children:i,component:r}=e,{props:l,children:o,patchFlag:f}=t,d=r.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&f>=0){if(f&1024)return!0;if(f&16)return s?Ri(s,l,d):!!l;if(f&8){const a=t.dynamicProps;for(let p=0;p<a.length;p++){const x=a[p];if(Fi(l,s,x)&&!yn(d,x))return!0}}}else return(i||o)&&(!o||!o.$stable)?!0:s===l?!1:s?l?Ri(s,l,d):!0:!!l;return!1}function Ri(e,t,n){const s=Object.keys(t);if(s.length!==Object.keys(e).length)return!0;for(let i=0;i<s.length;i++){const r=s[i];if(!N(e,r)||Fi(t,e,r)&&!yn(n,r))return!0}return!1}function Fi(e,t,n){const s=e[n],i=t[n];return n==="style"&&K(s)&&K(i)?!Xe(s,i):s!==i}function fo({vnode:e,parent:t,suspense:n},s){for(;t;){const i=t.subTree;if(i.suspense&&i.suspense.activeBranch===e&&(i.suspense.vnode.el=i.el=s,e=i),i===e)(e=t.vnode).el=s,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=s)}const Di={},ji=()=>Object.create(Di),Ni=e=>Object.getPrototypeOf(e)===Di;function co(e,t,n,s=!1){const i={},r=ji();e.propsDefaults=Object.create(null),$i(e,t,i,r);for(const l in e.propsOptions[0])l in i||(i[l]=void 0);n?e.props=s?i:cl(i):e.type.props?e.props=i:e.props=r,e.attrs=r}function uo(e,t,n,s){const{props:i,attrs:r,vnode:{patchFlag:l}}=e,o=j(i),[f]=e.propsOptions;let d=!1;if((s||l>0)&&!(l&16)){if(l&8){const a=e.vnode.dynamicProps;for(let p=0;p<a.length;p++){let x=a[p];if(yn(e.emitsOptions,x))continue;const E=t[x];if(f)if(N(r,x))E!==r[x]&&(r[x]=E,d=!0);else{const A=we(x);i[A]=as(f,o,A,E,e,!1)}else E!==r[x]&&(r[x]=E,d=!0)}}}else{$i(e,t,i,r)&&(d=!0);let a;for(const p in o)(!t||!N(t,p)&&((a=rt(p))===p||!N(t,a)))&&(f?n&&(n[p]!==void 0||n[a]!==void 0)&&(i[p]=as(f,o,p,void 0,e,!0)):delete i[p]);if(r!==o)for(const p in r)(!t||!N(t,p))&&(delete r[p],d=!0)}d&&ke(e.attrs,"set","")}function $i(e,t,n,s){const[i,r]=e.propsOptions;let l=!1,o;if(t)for(let f in t){if(Ct(f))continue;const d=t[f];let a;i&&N(i,a=we(f))?!r||!r.includes(a)?n[a]=d:(o||(o={}))[a]=d:yn(e.emitsOptions,f)||(!(f in s)||d!==s[f])&&(s[f]=d,l=!0)}if(r){const f=j(n),d=o||W;for(let a=0;a<r.length;a++){const p=r[a];n[p]=as(i,f,p,d[p],e,!N(d,p))}}return l}function as(e,t,n,s,i,r){const l=e[n];if(l!=null){const o=N(l,"default");if(o&&s===void 0){const f=l.default;if(l.type!==Function&&!l.skipFactory&&D(f)){const{propsDefaults:d}=i;if(n in d)s=d[n];else{const a=kt(i);s=d[n]=f.call(null,t),a()}}else s=f;i.ce&&i.ce._setProp(n,s)}l[0]&&(r&&!o?s=!1:l[1]&&(s===""||s===rt(n))&&(s=!0))}return s}const ao=new WeakMap;function Vi(e,t,n=!1){const s=n?ao:t.propsCache,i=s.get(e);if(i)return i;const r=e.props,l={},o=[];let f=!1;if(!D(e)){const a=p=>{f=!0;const[x,E]=Vi(p,t,!0);le(l,x),E&&o.push(...E)};!n&&t.mixins.length&&t.mixins.forEach(a),e.extends&&a(e.extends),e.mixins&&e.mixins.forEach(a)}if(!r&&!f)return K(e)&&s.set(e,st),st;if(I(r))for(let a=0;a<r.length;a++){const p=we(r[a]);Hi(p)&&(l[p]=W)}else if(r)for(const a in r){const p=we(a);if(Hi(p)){const x=r[a],E=l[p]=I(x)||D(x)?{type:x}:le({},x),A=E.type;let R=!1,G=!0;if(I(A))for(let z=0;z<A.length;++z){const V=A[z],k=D(V)&&V.name;if(k==="Boolean"){R=!0;break}else k==="String"&&(G=!1)}else R=D(A)&&A.name==="Boolean";E[0]=R,E[1]=G,(R||N(E,"default"))&&o.push(p)}}const d=[l,o];return K(e)&&s.set(e,d),d}function Hi(e){return e[0]!=="$"&&!Ct(e)}const ds=e=>e==="_"||e==="_ctx"||e==="$stable",hs=e=>I(e)?e.map(Le):[Le(e)],ho=(e,t,n)=>{if(t._n)return t;const s=El((...i)=>hs(t(...i)),n);return s._c=!1,s},Li=(e,t,n)=>{const s=e._ctx;for(const i in e){if(ds(i))continue;const r=e[i];if(D(r))t[i]=ho(i,r,s);else if(r!=null){const l=hs(r);t[i]=()=>l}}},Ki=(e,t)=>{const n=hs(t);e.slots.default=()=>n},Ui=(e,t,n)=>{for(const s in t)(n||!ds(s))&&(e[s]=t[s])},po=(e,t,n)=>{const s=e.slots=ji();if(e.vnode.shapeFlag&32){const i=t._;i?(Ui(s,t,n),n&&Ps(s,"_",i,!0)):Li(t,s)}else t&&Ki(e,t)},go=(e,t,n)=>{const{vnode:s,slots:i}=e;let r=!0,l=W;if(s.shapeFlag&32){const o=t._;o?n&&o===1?r=!1:Ui(i,t,n):(r=!t.$stable,Li(t,i)),l=t}else t&&(Ki(e,t),l={default:1});if(r)for(const o in i)!ds(o)&&l[o]==null&&delete i[o]},de=xo;function mo(e){return bo(e)}function bo(e,t){const n=nn();n.__VUE__=!0;const{insert:s,remove:i,patchProp:r,createElement:l,createText:o,createComment:f,setText:d,setElementText:a,parentNode:p,nextSibling:x,setScopeId:E=De,insertStaticContent:A}=e,R=(c,u,h,y=null,g=null,b=null,w=void 0,S=null,v=!!u.dynamicChildren)=>{if(c===u)return;c&&!Bt(c,u)&&(y=Dn(c),Re(c,g,b,!0),c=null),u.patchFlag===-2&&(v=!1,u.dynamicChildren=null),u.dynamicChildren&&c&&c.dynamicChildren&&c.dynamicChildren.hasOnce&&(u.dynamicChildren===st&&(u.dynamicChildren=[]),u.dynamicChildren.hasOnce=!0);const{type:m,ref:O,shapeFlag:C}=u;switch(m){case vn:G(c,u,h,y);break;case Ie:z(c,u,h,y);break;case Kt:c==null&&V(u,h,y,w);break;case ie:In(c,u,h,y,g,b,w,S,v);break;default:C&1?te(c,u,h,y,g,b,w,S,v):C&6?Rn(c,u,h,y,g,b,w,S,v):(C&64||C&128)&&m.process(c,u,h,y,g,b,w,S,v,Yt)}O!=null&&g?Dt(O,c&&c.ref,b,u||c,!u):O==null&&c&&c.ref!=null&&Dt(c.ref,null,b,c,!0)},G=(c,u,h,y)=>{if(c==null)s(u.el=o(u.children),h,y);else{const g=u.el=c.el;u.children!==c.children&&d(g,u.children)}},z=(c,u,h,y)=>{c==null?s(u.el=f(u.children||""),h,y):u.el=c.el},V=(c,u,h,y)=>{[c.el,c.anchor]=A(c.children,u,h,y,c.el,c.anchor)},k=({el:c,anchor:u},h,y)=>{let g;for(;c&&c!==u;)g=x(c),s(c,h,y),c=g;s(u,h,y)},U=({el:c,anchor:u})=>{let h;for(;c&&c!==u;)h=x(c),i(c),c=h;i(u)},te=(c,u,h,y,g,b,w,S,v)=>{if(u.type==="svg"?w="svg":u.type==="math"&&(w="mathml"),c==null)_(u,h,y,g,b,w,S,v);else{const m=c.el&&c.el._isVueCE?c.el:null;try{m&&m._beginPatch(),Se(c,u,g,b,w,S,v)}finally{m&&m._endPatch()}}},_=(c,u,h,y,g,b,w,S)=>{let v,m;const{props:O,shapeFlag:C,transition:P,dirs:F}=c;if(v=c.el=l(c.type,b,O&&O.is,O),C&8?a(v,c.children):C&16&&q(c.children,v,null,y,g,ps(c,b),w,S),F&&ft(c,null,y,"created"),T(v,c,c.scopeId,w,y),O){for(const Q in O)Q!=="value"&&!Ct(Q)&&r(v,Q,null,O[Q],b,y);"value"in O&&r(v,"value",null,O.value,b),(m=O.onVnodeBeforeMount)&&Ue(m,y,c)}F&&ft(c,null,y,"beforeMount");const H=_o(g,P);H?P.beforeEnter(v):P&&!P.persisted&&(v[vo]=!0),s(v,u,h),((m=O&&O.onVnodeMounted)||H||F)&&de(()=>{m&&Ue(m,y,c),H&&P.enter(v),F&&ft(c,null,y,"mounted")},g)},T=(c,u,h,y,g)=>{if(h&&E(c,h),y)for(let b=0;b<y.length;b++)E(c,y[b]);if(g){let b=g.subTree;if(u===b||qi(b.type)&&(b.ssContent===u||b.ssFallback===u)){const w=g.vnode;T(c,w,w.scopeId,w.slotScopeIds,g.parent)}}},q=(c,u,h,y,g,b,w,S,v=0)=>{for(let m=v;m<c.length;m++){const O=c[m]=S?Ke(c[m]):Le(c[m]);R(null,O,u,h,y,g,b,w,S)}},Se=(c,u,h,y,g,b,w)=>{const S=u.el=c.el;let{patchFlag:v,dynamicChildren:m,dirs:O}=u;v|=c.patchFlag&16;const C=c.props||W,P=u.props||W;let F;if(h&&ct(h,!1),(F=P.onVnodeBeforeUpdate)&&Ue(F,h,u,c),O&&ft(u,c,h,"beforeUpdate"),h&&ct(h,!0),m&&(!c.dynamicChildren||c.dynamicChildren.length!==m.length)&&(v=0,w=!1,m=null),(C.innerHTML&&P.innerHTML==null||C.textContent&&P.textContent==null)&&a(S,""),m?ht(c.dynamicChildren,m,S,h,y,ps(u,g),b):w||Z(c,u,S,null,h,y,ps(u,g),b,!1),v>0){if(v&16)Gt(S,C,P,h,g);else if(v&2&&C.class!==P.class&&r(S,"class",null,P.class,g),v&4&&r(S,"style",C.style,P.style,g),v&8){const H=u.dynamicProps;for(let Q=0;Q<H.length;Q++){const B=H[Q],re=C[B],ce=P[B];(ce!==re||B==="value")&&r(S,B,re,ce,g,h)}}v&1&&c.children!==u.children&&a(S,u.children)}else!w&&m==null&&Gt(S,C,P,h,g);((F=P.onVnodeUpdated)||O)&&de(()=>{F&&Ue(F,h,u,c),O&&ft(u,c,h,"updated")},y)},ht=(c,u,h,y,g,b,w)=>{for(let S=0;S<u.length;S++){const v=c[S],m=u[S],O=v.el||Lt(v),C=O&&(v.type===ie||!Bt(v,m)||v.shapeFlag&198)?p(O):h;R(v,m,C,null,y,g,b,w,!0)}},Gt=(c,u,h,y,g)=>{if(u!==h){if(u!==W)for(const b in u)!Ct(b)&&!(b in h)&&r(c,b,u[b],null,g,y);for(const b in h){if(Ct(b))continue;const w=h[b],S=u[b];w!==S&&b!=="value"&&r(c,b,S,w,g,y)}"value"in h&&r(c,"value",u.value,h.value,g)}},In=(c,u,h,y,g,b,w,S,v)=>{const m=u.el=c?c.el:o(""),O=u.anchor=c?c.anchor:o("");let{patchFlag:C,dynamicChildren:P,slotScopeIds:F}=u;F&&(S=S?S.concat(F):F),c==null?(s(m,h,y),s(O,h,y),q(u.children||[],h,O,g,b,w,S,v)):C>0&&C&64&&P&&c.dynamicChildren&&c.dynamicChildren.length===P.length?(ht(c.dynamicChildren,P,h,g,b,w,S),(u.key!=null||g&&u===g.subTree)&&Bi(c,u,!0)):Z(c,u,h,O,g,b,w,S,v)},Rn=(c,u,h,y,g,b,w,S,v)=>{u.slotScopeIds=S,c==null?u.shapeFlag&512?g.ctx.activate(u,h,y,w,v):ws(u,h,y,g,b,w,v):Tr(c,u,v)},ws=(c,u,h,y,g,b,w)=>{const S=c.component=Mo(c,y,g);if(ls(c)&&(S.ctx.renderer=Yt),Io(S,!1,w),S.asyncDep){if(g&&g.registerDep(S,pe,w,b),!c.el){const v=S.subTree=He(Ie);z(null,v,u,h),c.placeholder=v.el}}else pe(S,c,u,h,g,b,w)},Tr=(c,u,h)=>{const y=u.component=c.component;if(oo(c,u,h))if(y.asyncDep&&!y.asyncResolved){u.el=c.el,u.placeholder=c.placeholder,ne(y,u,h);return}else y.next=u,y.update();else u.el=c.el,u.placeholder=c.placeholder,y.vnode=u},pe=(c,u,h,y,g,b,w)=>{const S=()=>{if(c.isMounted){let{next:C,bu:P,u:F,parent:H,vnode:Q}=c;{const Be=Wi(c);if(Be){C&&(C.el=Q.el,ne(c,C,w)),Be.asyncDep.then(()=>{const Ye=()=>{c.job.flags&8||(g&&g.pendingBranch?de(Ye,g):m())};Ye.flags=48,de(Ye,g)});return}}let B=C,re;ct(c,!1),C?(C.el=Q.el,ne(c,C,w)):C=Q,P&&tn(P),(re=C.props&&C.props.onVnodeBeforeUpdate)&&Ue(re,H,C,Q),ct(c,!0);const ce=Pi(c),Fe=c.subTree;c.subTree=ce,R(Fe,ce,p(Fe.el||Lt(Fe)),Dn(Fe),c,g,b),C.el=ce.el,B===null&&fo(c,ce.el),F&&de(F,g),(re=C.props&&C.props.onVnodeUpdated)&&de(()=>Ue(re,H,C,Q),g)}else{let C;const{el:P,props:F}=u,{bm:H,m:Q,parent:B,root:re,type:ce}=c,Fe=jt(u);ct(c,!1),H&&tn(H),!Fe&&(C=F&&F.onVnodeBeforeMount)&&Ue(C,B,u),ct(c,!0);{re.ce&&re.ce._hasShadowRoot()&&re.ce._injectChildStyle(ce,c.parent?c.parent.type:void 0);const Be=c.subTree=Pi(c);R(null,Be,h,y,c,g,b),u.el=Be.el}if(Q&&de(Q,g),!Fe&&(C=F&&F.onVnodeMounted)){const Be=u;de(()=>Ue(C,B,Be),g)}(u.shapeFlag&256||B&&jt(B.vnode)&&B.vnode.shapeFlag&256)&&c.a&&de(c.a,g),c.isMounted=!0,u=h=y=null}};c.scope.on();const v=c.effect=new Ls(S);c.scope.off();const m=c.update=v.run.bind(v),O=c.job=v.runIfDirty.bind(v);O.i=c,O.id=c.uid,v.scheduler=()=>ns(O),ct(c,!0),m()},ne=(c,u,h)=>{u.component=c;const y=c.vnode.props;c.vnode=u,c.next=null,uo(c,u.props,y,h),go(c,u.children,h),Te(),ai(c),Ee()},Z=(c,u,h,y,g,b,w,S,v=!1)=>{const m=c&&c.children,O=c?c.shapeFlag:0,C=u.children,{patchFlag:P,shapeFlag:F}=u;if(P>0){if(P&128){Fn(m,C,h,y,g,b,w,S,v);return}else if(P&256){pt(m,C,h,y,g,b,w,S,v);return}}F&8?(O&16&&Zt(m,g,b),C!==m&&a(h,C)):O&16?F&16?Fn(m,C,h,y,g,b,w,S,v):Zt(m,g,b,!0):(O&8&&a(h,""),F&16&&q(C,h,y,g,b,w,S,v))},pt=(c,u,h,y,g,b,w,S,v)=>{c=c||st,u=u||st;const m=c.length,O=u.length,C=Math.min(m,O);let P;for(P=0;P<C;P++){const F=u[P]=v?Ke(u[P]):Le(u[P]);R(c[P],F,h,null,g,b,w,S,v)}m>O?Zt(c,g,b,!0,!1,C):q(u,h,y,g,b,w,S,v,C)},Fn=(c,u,h,y,g,b,w,S,v)=>{let m=0;const O=u.length;let C=c.length-1,P=O-1;for(;m<=C&&m<=P;){const F=c[m],H=u[m]=v?Ke(u[m]):Le(u[m]);if(Bt(F,H))R(F,H,h,null,g,b,w,S,v);else break;m++}for(;m<=C&&m<=P;){const F=c[C],H=u[P]=v?Ke(u[P]):Le(u[P]);if(Bt(F,H))R(F,H,h,null,g,b,w,S,v);else break;C--,P--}if(m>C){if(m<=P){const F=P+1,H=F<O?u[F].el:y;for(;m<=P;)R(null,u[m]=v?Ke(u[m]):Le(u[m]),h,H,g,b,w,S,v),m++}}else if(m>P)for(;m<=C;)Re(c[m],g,b,!0),m++;else{const F=m,H=m,Q=new Map;for(m=H;m<=P;m++){const ye=u[m]=v?Ke(u[m]):Le(u[m]);ye.key!=null&&Q.set(ye.key,m)}let B,re=0;const ce=P-H+1;let Fe=!1,Be=0;const Ye=new Array(ce);for(m=0;m<ce;m++)Ye[m]=0;for(m=F;m<=C;m++){const ye=c[m];if(re>=ce){Re(ye,g,b,!0);continue}let We;if(ye.key!=null)We=Q.get(ye.key);else for(B=H;B<=P;B++)if(Ye[B-H]===0&&Bt(ye,u[B])){We=B;break}We===void 0?Re(ye,g,b,!0):(Ye[We-H]=m+1,We>=Be?Be=We:Fe=!0,R(ye,u[We],h,null,g,b,w,S,v),re++)}const Mr=Fe?yo(Ye):st;for(B=Mr.length-1,m=ce-1;m>=0;m--){const ye=H+m,We=u[ye],Pr=u[ye+1],Ir=ye+1<O?Pr.el||Lt(Pr):y;Ye[m]===0?R(null,We,h,Ir,g,b,w,S,v):Fe&&(B<0||m!==Mr[B]?gt(We,h,Ir,2):B--)}}},gt=(c,u,h,y,g=null)=>{const{el:b,type:w,transition:S,children:v,shapeFlag:m}=c;if(m&6){gt(c.component.subTree,u,h,y);return}if(m&128){c.suspense.move(u,h,y);return}if(m&64){w.move(c,u,h,Yt);return}if(w===ie){s(b,u,h);for(let C=0;C<v.length;C++)gt(v[C],u,h,y);s(c.anchor,u,h);return}if(w===Kt){k(c,u,h);return}if(y!==2&&m&1&&S)if(y===0)S.persisted&&!b[is]?s(b,u,h):(S.beforeEnter(b),s(b,u,h),de(()=>S.enter(b),g));else{const{leave:C,delayLeave:P,afterLeave:F}=S,H=()=>{c.ctx.isUnmounted?i(b):s(b,u,h)},Q=()=>{const B=b._isLeaving||!!b[is];b._isLeaving&&b[is](!0),S.persisted&&!B?H():C(b,()=>{H(),F&&F()})};P?P(b,H,Q):Q()}else s(b,u,h)},Re=(c,u,h,y=!1,g=!1)=>{const{type:b,props:w,ref:S,children:v,dynamicChildren:m,shapeFlag:O,patchFlag:C,dirs:P,cacheIndex:F,memo:H}=c;if((C===-2||m&&m.hasOnce)&&(g=!1),S!=null&&(Te(),Dt(S,null,h,c,!0),Ee()),F!=null&&(!c.ctx||c.ctx===u)&&(u.renderCache[F]=void 0),O&256&&u.ctx.deactivate(c))return;const Q=O&1&&P,B=!jt(c);let re;if(B&&(re=w&&w.onVnodeBeforeUnmount)&&Ue(re,u,c),O&6)qf(c.component,h,y);else{if(O&128){c.suspense.unmount(h,y);return}Q&&ft(c,null,u,"beforeUnmount"),O&64?c.type.remove(c,u,h,Yt,y):m&&!m.hasOnce&&(b!==ie||C>0&&C&64)?Zt(m,u,h,!1,!0):(b===ie&&C&384||!g&&O&16)&&Zt(v,u,h),y&&Er(c)}const ce=H!=null&&F==null;(B&&(re=w&&w.onVnodeUnmounted)||Q||ce)&&de(()=>{re&&Ue(re,u,c),Q&&ft(c,null,u,"unmounted"),ce&&(c.el=null)},h)},Er=c=>{const{type:u,el:h,anchor:y,transition:g}=c,b=u===ie;if(b&&!g){Or(h,y);return}if(u===Kt){U(c),g&&!g.persisted&&g.afterLeave&&g.afterLeave();return}const w=b?rs(c):c,S=()=>{b?p(h)&&Or(h,y):i(h),g&&!g.persisted&&g.afterLeave&&g.afterLeave()};if(w&&w.shapeFlag&1&&g&&!g.persisted){const{leave:v,delayLeave:m}=g,O=w.el,C=()=>v(O,S);m?m(O,S,C):C()}else S()},Or=(c,u)=>{let h;for(;c!==u;)h=x(c),i(c),c=h;i(u)},qf=(c,u,h)=>{const{bum:y,scope:g,job:b,subTree:w,um:S,m:v,a:m}=c;ki(v),ki(m),y&&tn(y),g.stop(),b?(b.flags|=8,Re(w,c,u,h)):w&&(w.transition=c.vnode.transition,Re(w,c,u,h)),S&&de(S,u);const O=()=>{c.isUnmounted=!0};O.flags=16,de(O,u)},Zt=(c,u,h,y=!1,g=!1,b=0)=>{for(let w=b;w<c.length;w++)Re(c[w],u,h,y,g)},Dn=c=>{if(c.shapeFlag&6)return Dn(c.component.subTree);if(c.shapeFlag&128)return c.suspense.next();const u=x(c.anchor||c.el),h=u&&u[Il];return h?x(h):u},Ar=(c,u,h)=>{const y=c&&u._vnode?void 0:c&&c.component?c.component.uid:Ao();Tl(()=>{c==null?u._vnode&&Re(u._vnode,null,null,!0):R(u._vnode||null,c,u,null,null,null,h),u._vnode=c},y)},Yt={p:R,um:Re,m:gt,r:Er,mt:ws,mc:q,pc:Z,pbc:ht,n:Dn,o:e};return{render:Ar,hydrate:void 0,createApp:to(Ar)}}function ps({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function ct({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function _o(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Bi(e,t,n=!1){const s=e.children,i=t.children;if(I(s)&&I(i))for(let r=0;r<s.length;r++){const l=s[r];let o=i[r];o.shapeFlag&1&&!o.dynamicChildren&&((o.patchFlag<=0||o.patchFlag===32)&&(o=i[r]=Ke(i[r]),o.el=l.el),!n&&o.patchFlag!==-2&&Bi(l,o)),o.type===vn&&(o.patchFlag===-1&&(o=i[r]=Ke(o)),o.el=l.el),o.type===Kt&&(o=i[r]=Ke(o),o.el=l.el,o.anchor=l.anchor),o.type===Ie&&!o.el&&(o.el=l.el)}}function yo(e){const t=e.slice(),n=[0];let s,i,r,l,o;const f=e.length;for(s=0;s<f;s++){const d=e[s];if(d!==0){if(i=n[n.length-1],e[i]<d){t[s]=i,n.push(s);continue}for(r=0,l=n.length-1;r<l;)o=r+l>>1,e[n[o]]<d?r=o+1:l=o;d<e[n[r]]&&(r>0&&(t[s]=n[r-1]),n[r]=s)}}for(r=n.length,l=n[r-1];r-- >0;)n[r]=l,l=t[l];return n}function Wi(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Wi(t)}function ki(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Lt(e){if(e.placeholder)return e.placeholder;const t=e.component;if(t)return Lt(t.subTree);const n=e.suspense;return n&&n.activeBranch?Lt(n.activeBranch):null}const qi=e=>e.__isSuspense,vo=Symbol("_deferredEnter");function xo(e,t){t&&t.pendingBranch?I(e)?t.effects.push(...e):t.effects.push(e):Cl(e)}const ie=Symbol.for("v-fgt"),vn=Symbol.for("v-txt"),Ie=Symbol.for("v-cmt"),Kt=Symbol.for("v-stc"),ut=[];let _e=null;function Y(e=!1){ut.push(_e=e?null:[])}function Qi(){ut.pop(),_e=ut[ut.length-1]||null}let Ut=1;function Ji(e,t=!1){Ut+=e,e<0&&_e&&t&&(_e.hasOnce=!0)}function Gi(e){return e.dynamicChildren=Ut>0?_e||st:null,Qi(),Ut>0&&_e&&_e.push(e),e}function ee(e,t,n,s,i,r){return Gi(M(e,t,n,s,i,r,!0))}function So(e,t,n,s,i){return Gi(He(e,t,n,s,i,!0))}function gs(e){return e?e.__v_isVNode===!0:!1}function Bt(e,t){return e.type===t.type&&e.key===t.key}const Zi=({key:e})=>e??null,xn=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?X(e)||oe(e)||D(e)?{i:ve,r:e,k:t,f:!!n}:e:null);function M(e,t=null,n=null,s=0,i=null,r=e===ie?0:1,l=!1,o=!1){const f={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Zi(t),ref:t&&xn(t),scopeId:pi,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:s,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:ve};return o?(Sn(f,n),r&128&&e.normalize(f)):n&&(f.shapeFlag|=X(n)?8:16),Ut>0&&!l&&_e&&(f.patchFlag>0||r&6)&&f.patchFlag!==32&&_e.push(f),f}const He=wo;function wo(e,t=null,n=null,s=0,i=null,r=!1){if((!e||e===Ql)&&(e=Ie),gs(e)){const o=wt(e,t,!0);if(n&&Sn(o,n),Ut>0&&!r&&_e){const f=o.shapeFlag&6?_e.indexOf(e):-1;f>-1?_e[f]=o:_e.push(o)}return o.patchFlag=-2,o}if(Vo(e)&&(e=e.__vccOpts),t){t=Co(t);let{class:o,style:f}=t;o&&!X(o)&&(t.class=bt(o)),K(f)&&(es(f)&&!I(f)&&(f=le({},f)),t.style=Hn(f))}const l=X(e)?1:qi(e)?128:mn(e)?64:K(e)?4:D(e)?2:0;return M(e,t,n,s,i,l,r,!0)}function Co(e){return e?es(e)?le({},e):Ni(e)?le({},e[nr]||e):e:null}function wt(e,t,n=!1,s=!1){const{props:i,ref:r,patchFlag:l,children:o,transition:f}=e,d=t?Eo(i||{},t):i,a={__v_isVNode:!0,__v_skip:!0,type:e.type,props:d,key:d&&Zi(d),ref:t&&t.ref?n&&r?I(r)?r.concat(xn(t)):[r,xn(t)]:xn(t):r,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:o,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==ie?l===-1?16:l|16:l,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:f,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&wt(e.ssContent),ssFallback:e.ssFallback&&wt(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return f&&s&&Ft(a,f.clone(a)),a}function nt(e=" ",t=0){return He(vn,null,e,t)}function To(e,t){const n=He(Kt,null,e);return n.staticCount=t,n}function xe(e="",t=!1){return t?(Y(),So(Ie,null,e)):He(Ie,null,e)}function Le(e){return e==null||typeof e=="boolean"?He(Ie):I(e)?He(ie,null,e.slice()):gs(e)?Ke(e):He(vn,null,String(e))}function Ke(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:wt(e)}function Sn(e,t){let n=0;const{shapeFlag:s}=e;if(t==null)t=null;else if(I(t))n=16;else if(typeof t=="object")if(s&65){const i=t.default;i&&(i._c&&(i._d=!1),Sn(e,i()),i._c&&(i._d=!0));return}else{n=32;const i=t._;!i&&!Ni(t)?t._ctx=ve:i===3&&ve&&(ve.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(D(t)){if(s&65){Sn(e,{default:t});return}t={default:t,_ctx:ve},n=32}else t=String(t),s&64?(n=16,t=[nt(t)]):n=8;e.children=t,e.shapeFlag|=n}function Eo(...e){const t={};for(let n=0;n<e.length;n++){const s=e[n];for(const i in s)if(i==="class")t.class!==s.class&&(t.class=bt([t.class,s.class]));else if(i==="style")t.style=Hn([t.style,s.style]);else if(zt(i)){const r=t[i],l=s[i];l&&r!==l&&!(I(r)&&r.includes(l))?t[i]=r?[].concat(r,l):l:l==null&&r==null&&!Xt(i)&&(t[i]=l)}else i!==""&&(t[i]=s[i])}return t}function Ue(e,t,n,s=null){Me(e,t,7,[n,s])}const Oo=Ai();let Yi=0;function Ao(){return Yi}function Mo(e,t,n){const s=e.type,i=(t?t.appContext:e.appContext)||Oo,r={uid:Yi++,vnode:e,type:s,parent:t,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Vs(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(i.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Vi(s,i),emitsOptions:Mi(s,i),emit:null,emitted:null,propsDefaults:W,inheritAttrs:s.inheritAttrs,ctx:W,data:W,props:W,attrs:W,slots:W,refs:W,setupState:W,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=t?t.root:r,r.emit=so.bind(null,r),e.ce&&e.ce(r),r}let he=null;const Po=()=>he||ve;let wn,Wt;{const e=nn(),t=(n,s)=>{let i;return(i=e[n])||(i=e[n]=[]),i.push(s),r=>{i.length>1?i.forEach(l=>l(r)):i[0](r)}};wn=t("__VUE_INSTANCE_SETTERS__",n=>he=n),Wt=t("__VUE_SSR_SETTERS__",n=>qt=n)}const kt=e=>{const t=he;return wn(e),e.scope.on(),()=>{e.scope.off(),wn(t)}},zi=()=>{he&&he.scope.off(),wn(null)};function Xi(e){return e.vnode.shapeFlag&4}let qt=!1;function Io(e,t=!1,n=!1){t&&Wt(t);const{props:s,children:i}=e.vnode,r=Xi(e);co(e,s,r,t),po(e,i,n||t);const l=r?Ro(e,t):void 0;return t&&Wt(!1),l}function Ro(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Jl);const{setup:s}=n;if(s){Te();const i=e.setupContext=s.length>1?Do(e):null,r=kt(e),l=vt(s,e,0,[e.props,i]),o=Es(l);if(Ee(),r(),(o||e.sp)&&!jt(e)&&_i(e),o){if(l.then(zi,zi),t)return l.then(f=>{Wt(!0);try{er(e,f,t)}finally{Wt(!1)}}).catch(f=>{an(f,e,0,void 0,!0),e.ssrRender=(d,a)=>a("<!---->")});e.asyncDep=l}else er(e,l)}else tr(e)}function er(e,t,n){D(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:K(t)&&(e.setupState=li(t)),tr(e)}function tr(e,t,n){const s=e.type;e.render||(e.render=s.render||De);{const i=kt(e);Te();try{Gl(e)}finally{Ee(),i()}}}const nr=Symbol(),Fo={get(e,t){return fe(e,"get",""),t===nr?e:e[t]}};function Do(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,Fo),slots:e.slots,emit:e.emit,expose:t}}function Cn(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(li(ul(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Vt)return Vt[n](e)},has(t,n){return n in t||n in Vt}})):e.proxy}const jo=/(?:^|[-_])\\w/g,No=e=>e.replace(jo,t=>t.toUpperCase()).replace(/[-_]/g,"");function $o(e,t=!0){return D(e)?e.displayName||e.name:e.name||t&&e.__name}function sr(e,t,n=!1){let s=$o(t);if(!s&&t.__file){const i=t.__file.match(/([^/\\\\]+)\\.\\w+$/);i&&(s=i[1])}if(!s&&e){const i=r=>{for(const l in r)if(r[l]===t)return l};s=i(e.components)||e.parent&&i(e.parent.type.components)||i(e.appContext.components)}return s?No(s):n?"App":"Anonymous"}function Vo(e){return D(e)&&"__vccOpts"in e}const ms=(e,t)=>gl(e,t,qt),Ho="3.5.48";let bs;const ir=typeof window<"u"&&window.trustedTypes;if(ir)try{bs=ir.createPolicy("vue",{createHTML:e=>e})}catch{}const rr=bs?e=>bs.createHTML(e):e=>e,Lo="http://www.w3.org/2000/svg",Ko="http://www.w3.org/1998/Math/MathML",Ze=typeof document<"u"?document:null,lr=Ze&&Ze.createElement("template"),Uo={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,s)=>{const i=t==="svg"?Ze.createElementNS(Lo,e):t==="mathml"?Ze.createElementNS(Ko,e):n?Ze.createElement(e,{is:n}):Ze.createElement(e);return e==="select"&&s&&s.multiple!=null&&i.setAttribute("multiple",s.multiple),i},createText:e=>Ze.createTextNode(e),createComment:e=>Ze.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Ze.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,s,i,r){const l=n?n.previousSibling:t.lastChild;if(i&&(i===r||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),!(i===r||!(i=i.nextSibling)););else{lr.innerHTML=rr(s==="svg"?`<svg>${e}</svg>`:s==="mathml"?`<math>${e}</math>`:e);const o=lr.content;if(s==="svg"||s==="mathml"){const f=o.firstChild;for(;f.firstChild;)o.appendChild(f.firstChild);o.removeChild(f)}t.insertBefore(o,n)}return[l?l.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Bo=Symbol("_vtc");function Wo(e,t,n){const s=e[Bo];s&&(t=(t?[t,...s]:[...s]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const or=Symbol("_vod"),ko=Symbol("_vsh"),qo=Symbol(""),Qo=/(?:^|;)\\s*display\\s*:/;function Jo(e,t,n){const s=e.style,i=X(n);let r=!1;if(n&&!i){if(t)if(X(t))for(const l of t.split(";")){const o=l.slice(0,l.indexOf(":")).trim();n[o]==null&&Qt(s,o,"")}else for(const l in t)n[l]==null&&Qt(s,l,"");for(const l in n){l==="display"&&(r=!0);const o=n[l];o!=null?Zo(e,l,!X(t)&&t?t[l]:void 0,o)||Qt(s,l,o):Qt(s,l,"")}}else if(i){if(t!==n){const l=s[qo];l&&(n+=";"+l),s.cssText=n,r=Qo.test(n)}}else t&&e.removeAttribute("style");or in e&&((!i||t!==n)&&(e[or]=r?s.display:""),e[ko]&&(s.display="none"))}const Tn=/\\s*!important$/;function Qt(e,t,n){if(I(n))n.forEach(s=>Qt(e,t,s));else if(n==null&&(n=""),t.startsWith("--"))Tn.test(n)?e.setProperty(t,n.replace(Tn,""),"important"):e.setProperty(t,n);else{const s=Go(e,t);Tn.test(n)?e.setProperty(rt(s),n.replace(Tn,""),"important"):e[s]=n}}const fr=["Webkit","Moz","ms"],_s={};function Go(e,t){const n=_s[t];if(n)return n;let s=we(t);if(s!=="filter"&&s in e)return _s[t]=s;s=Ms(s);for(let i=0;i<fr.length;i++){const r=fr[i]+s;if(r in e)return _s[t]=r}return t}function Zo(e,t,n,s){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&X(s)&&n===s}const cr="http://www.w3.org/1999/xlink";function ur(e,t,n,s,i,r=Kr(t)){s&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(cr,t.slice(6,t.length)):e.setAttributeNS(cr,t,n):n==null||r&&!Rs(n)?e.removeAttribute(t):e.setAttribute(t,r?"":je(n)?String(n):n)}function ar(e,t,n,s,i){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?rr(n):n);return}const r=e.tagName;if(t==="value"&&r!=="PROGRESS"&&!r.includes("-")){const o=r==="OPTION"?e.getAttribute("value")||"":e.value,f=n==null?e.type==="checkbox"?"on":"":String(n);(o!==f||!("_value"in e))&&(e.value=f),n==null&&e.removeAttribute(t),e._value=n;return}let l=!1;if(n===""||n==null){const o=typeof e[t];o==="boolean"?n=Rs(n):n==null&&o==="string"?(n="",l=!0):o==="number"&&(n=0,l=!0)}try{e[t]=n}catch{}l&&e.removeAttribute(i||t)}function at(e,t,n,s){e.addEventListener(t,n,s)}function Yo(e,t,n,s){e.removeEventListener(t,n,s)}const dr=Symbol("_vei");function zo(e,t,n,s,i=null){const r=e[dr]||(e[dr]={}),l=r[t];if(s&&l)l.value=s;else{const[o,f]=tf(t);if(s){const d=r[t]=rf(s,i);at(e,o,d,f)}else l&&(Yo(e,o,l,f),r[t]=void 0)}}const Xo=/(Once|Passive|Capture)$/,ef=/^on:?(?:Once|Passive|Capture)$/;function tf(e){let t,n;for(;(n=e.match(Xo))&&!ef.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):rt(e.slice(2)),t]}let ys=0;const nf=Promise.resolve(),sf=()=>ys||(nf.then(()=>ys=0),ys=Date.now());function rf(e,t){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const i=n.value;if(I(i)){const r=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{r.call(s),s._stopped=!0};const l=i.slice(),o=[s];for(let f=0;f<l.length&&!s._stopped;f++){const d=l[f];d&&Me(d,t,5,o)}}else Me(i,t,5,[s])};return n.value=e,n.attached=sf(),n}const hr=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,lf=(e,t,n,s,i,r)=>{const l=i==="svg";t==="class"?Wo(e,s,l):t==="style"?Jo(e,n,s):zt(t)?Xt(t)||zo(e,t,n,s,r):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):of(e,t,s,l))?(ar(e,t,s),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&ur(e,t,s,l,r,t!=="value")):e._isVueCE&&(ff(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!X(s)))?ar(e,we(t),s,r,t):(t==="true-value"?e._trueValue=s:t==="false-value"&&(e._falseValue=s),ur(e,t,s,l))};function of(e,t,n,s){if(s)return!!(t==="innerHTML"||t==="textContent"||t in e&&hr(t)&&D(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const i=e.tagName;if(i==="IMG"||i==="VIDEO"||i==="CANVAS"||i==="SOURCE")return!1}return hr(t)&&X(n)?!1:t in e}function ff(e,t){const n=e._def.props;if(!n)return!1;const s=we(t);return Array.isArray(n)?n.some(i=>we(i)===s):Object.keys(n).some(i=>we(i)===s)}const En=e=>{const t=e.props["onUpdate:modelValue"]||!1;return I(t)?n=>tn(t,n):t};function cf(e){e.target.composing=!0}function pr(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const dt=Symbol("_assign"),On=Symbol("_initialValue");function vs(e,t,n){return t&&(e=e.trim()),n&&(e=Tt(e)),e}const xs={created(e,{modifiers:{lazy:t,trim:n,number:s}},i){e.parentNode&&(e.type==="text"?e[On]=e.defaultValue.replace(/[\\r\\n]/g,""):e.type==="textarea"&&(e[On]=e.defaultValue.replace(/\\r\\n?/g,`\n`))),e[dt]=En(i);const r=s||i.props&&i.props.type==="number";at(e,t?"change":"input",l=>{l.target.composing||e[dt](vs(e.value,n,r))}),(n||r)&&at(e,"change",()=>{e.value=vs(e.value,n,r)}),t||(at(e,"compositionstart",cf),at(e,"compositionend",pr),at(e,"change",pr))},mounted(e,{value:t,modifiers:{trim:n,number:s}}){const i=t??"",r=e[On];delete e[On],r!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==r?e[dt](vs(e.value,n,s)):e.value=i},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:s,trim:i,number:r}},l){if(e[dt]=En(l),e.composing)return;const o=(r||e.type==="number")&&!/^0\\d/.test(e.value)?Tt(e.value):e.value,f=t??"";if(o===f)return;const d=e.getRootNode();(d instanceof Document||d instanceof ShadowRoot)&&d.activeElement===e&&e.type!=="range"&&(s&&t===n||i&&e.value.trim()===f)||(e.value=f)}},gr={deep:!0,created(e,{value:t,modifiers:{number:n}},s){e._modelValue=t,at(e,"change",()=>{const i=Array.prototype.filter.call(e.options,f=>f.selected).map(f=>n?Tt(An(f)):An(f)),r=e.multiple,l=r?it(e._modelValue)?new Set(i):i:i[0],o=e._pendingValue=[r,r?I(l)?i.slice():i:l];try{e[dt](l)}finally{ci(()=>{e._pendingValue===o&&(e._pendingValue=void 0)})}}),e[dt]=En(s)},mounted(e,{value:t,modifiers:{number:n}}){mr(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[dt]=En(n)},updated(e,{value:t,modifiers:{number:n}}){const s=e._pendingValue;e._pendingValue=void 0,(!s||s[0]!==e.multiple||!uf(t,s[1],s[0]))&&mr(e,t,n)}};function uf(e,t,n){if(!n||I(e))return Xe(e,t);if(it(e)){if(e.size!==t.length)return!1;for(const s of t)if(!e.has(s))return!1;return!0}return!1}function mr(e,t,n=!1){const s=e.multiple,i=I(t);if(!(s&&!i&&!it(t))){for(let r=0,l=e.options.length;r<l;r++){const o=e.options[r],f=An(o);if(s)if(i){const d=typeof f;d==="string"||d==="number"?o.selected=t.some(a=>String(a)===String(f)):o.selected=Wr(t,f)>-1}else o.selected=t.has(f)||n&&typeof f=="string"&&t.has(Tt(f));else if(Xe(An(o),t)){e.selectedIndex!==r&&(e.selectedIndex=r);return}}!s&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function An(e){return"_value"in e?e._value:e.value}const af=["ctrl","shift","alt","meta"],df={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>af.some(n=>e[`${n}Key`]&&!t.includes(n))},br=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),s=t.join(".");return n[s]||(n[s]=((i,...r)=>{for(let l=0;l<t.length;l++){const o=df[t[l]];if(o&&o(i,t))return}return e(i,...r)}))},hf=le({patchProp:lf},Uo);let _r;function pf(){return _r||(_r=mo(hf))}const gf=((...e)=>{const t=pf().createApp(...e),{mount:n}=t;return t.mount=s=>{const i=bf(s);if(!i)return;const r=t._component;!D(r)&&!r.render&&!r.template&&(r.template=i.innerHTML),i.nodeType===1&&(i.textContent="");const l=n(i,!1,mf(i));return i instanceof Element&&(i.removeAttribute("v-cloak"),i.setAttribute("data-v-app","")),l},t});function mf(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function bf(e){return X(e)?document.querySelector(e):e}const Mn=Ae(),ge=Ae(!1);let yr,Ss="";Object.assign(window,{take(){const e=Ss;return Ss="",e},receive(e){Mn.value=e,ge.value=!1}});function Pn(e){ge.value||(ge.value=!0,Ss=JSON.stringify(e))}function vr(e){const t=e.trim();if(!/^(?:0|[1-9]\\d{0,6})(?:\\.\\d{1,2})?$/.test(t))return 0;const[n,s=""]=t.split(".");return Number(n)*100+Number(s.padEnd(2,"0"))}const _f=["奶油面包店","薄荷森林","蓝莓邮局"],yf=["待核对","微信","支付宝","现金","银行卡"],xr={expense:["未分类","餐饮","交通","购物","居家","娱乐","其他"],income:["工资","奖金","其他"]},Jt=e=>(e/100).toFixed(2);function Sr(e=new Date){return[e.getFullYear(),String(e.getMonth()+1).padStart(2,"0"),String(e.getDate()).padStart(2,"0")].join("-")}function vf(e,t){const n=e.filter(r=>r.day.slice(0,7)===t);let s=0,i=0;for(const r of n)r.kind==="income"?s+=r.cents:i+=r.cents;return{items:n,income:s,expense:i,net:s-i}}const xf=["data-theme"],Sf={key:0},wf=["disabled"],Cf={class:"paper"},Tf={class:"month"},Ef={class:"pair"},Of={key:0,role:"alert"},Af={key:1,class:"empty"},Mf={key:0},Pf=["onClick"],If=["disabled"],Rf={role:"dialog","aria-modal":"true"},Ff=["disabled"],Df={class:"file"},jf=["disabled"],Nf={role:"status"},$f=["disabled"],Vf=["disabled"],Hf=["data-theme","disabled","onClick"],Lf=["disabled"],Kf=["onClick"],Uf=["disabled"],Bf={key:3,role:"status"},Wf={key:1},kf=Fl({__name:"App",setup(e){const t=Ae(""),n=Ae(""),s=Ae(""),i=Ae("");function r(){n.value="",s.value="",i.value="",t.value="data"}async function l(te){}async function o(){}const f=Sr(),d=Ae(f.slice(0,7)),a=Ae(),p=ms(()=>Mn.value?.state),x=ms(()=>vf(p.value?.rows??[],d.value)),E=Ae({kind:"expense",account:"微信",category:"餐饮",note:"",day:f}),A=Ae(""),R=Ae(""),G={餐饮:"🍜",交通:"🚕",购物:"🛍️",居家:"🪴",娱乐:"🎨",工资:"💰",奖金:"🎁",未分类:"🧾",其他:"🌰"};function z(te){const _=new Date(d.value+"-01T12:00:00");_.setMonth(_.getMonth()+te),d.value=Sr(_).slice(0,7)}function V(){A.value="",E.value={kind:"expense",account:"微信",category:"餐饮",note:"",day:d.value===f.slice(0,7)?f:d.value+"-01"},t.value="add"}function k(){vr(A.value)&&E.value.day&&Pn({op:"add",draft:E.value,amount:A.value.trim()})}let U;return gn(Mn,te=>{te&&(te.message.startsWith("已记入")&&(d.value=E.value.day.slice(0,7)),te.message.startsWith("已")&&(t.value=""),R.value=te.message,clearTimeout(U),U=window.setTimeout(()=>R.value="",3200))}),(te,_)=>p.value?(Y(),ee("main",{key:0,"data-theme":p.value.theme},[M("nav",null,[_[15]||(_[15]=M("b",null,"🥐 日常账本",-1)),L(yr)?xe("v-if",!0):(Y(),ee("small",Sf,"P1.2 试用")),_[16]||(_[16]=M("span",null,null,-1)),L(yr)?(Y(),ee("button",{key:1,class:"dataButton",onClick:r},"数据")):xe("v-if",!0),M("button",{"aria-label":"刷新",disabled:L(ge),onClick:_[0]||(_[0]=T=>L(Pn)({op:"refresh"}))},"↻",8,wf),M("button",{class:"theme",onClick:_[1]||(_[1]=T=>t.value="style")},"换肤")]),M("section",Cf,[M("div",Tf,[M("button",{"aria-label":"上月",onClick:_[2]||(_[2]=T=>z(-1))},"‹"),M("button",{onClick:_[3]||(_[3]=T=>d.value=L(f).slice(0,7))},$(d.value.slice(0,4))+" 年 "+$(Number(d.value.slice(5)))+" 月",1),M("button",{"aria-label":"下月",onClick:_[4]||(_[4]=T=>z(1))},"›")]),_[19]||(_[19]=To(\'<svg viewBox="0 0 146 127" aria-hidden="true"><g stroke="#744733" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path fill="#fff9ec" d="M39 75 Q15 72 23 50 Q17 35 40 32 Q46 16 62 21 Q77 6 89 21 Q109 17 115 34 Q137 35 129 54 Q140 72 115 79 Q111 95 79 94 Q47 98 39 75Z"></path><path fill="#f2c699" d="M39 35 Q27 21 16 41 Q5 55 13 64 Q19 79 31 66 Q43 67 39 35ZM114 34 Q130 22 137 43 Q150 66 128 69 Q111 66 114 34Z"></path><path fill="#fff9ec" d="M48 30q-11 4-7 12 M94 27q10 0 11 8"></path><g fill="#553325"><ellipse cx="56" cy="52" rx="2.5" ry="3.5"></ellipse><ellipse cx="97" cy="52" rx="2.5" ry="3.5"></ellipse><path d="M73 57q3-2 7 0l-4 3Z"></path></g><path fill="none" d="M69 61q2 6 7 0q4 6 7 0"></path><path stroke="#f8ac92" stroke-width="5" d="M46 61l6 1 M102 62l6-1"></path><path fill="#ffbd59" d="M31 107Q26 89 47 85Q48 74 59 78Q75 65 91 78Q103 74 105 85Q125 88 120 109L96 102Q77 110 56 102Z"></path><path fill="none" d="M48 86l9 16M61 78l6 24M90 78l-6 24M104 86l-9 16"></path><path fill="#fff9ec" d="M43 101q10-14 20 1q5 16-13 14q-13-2-7-15ZM89 102q12-16 21 2q3 15-12 12q-13-1-9-14Z"></path></g></svg><label>本月支出</label>\',2)),M("h1",{class:bt({long:x.value.expense>=1e7})},"¥"+$(L(Jt)(x.value.expense)),3),M("div",Ef,[M("div",null,[_[17]||(_[17]=nt("收入 ",-1)),M("b",null,$(L(Jt)(x.value.income)),1)]),M("div",null,[_[18]||(_[18]=nt("结余 ",-1)),M("b",null,$(L(Jt)(x.value.net)),1)])])]),p.value.bad?(Y(),ee("p",Of,"发现 "+$(p.value.bad)+" 份异常文件，暂停写入。请勿删除应用。",1)):xe("v-if",!0),M("h2",null,[_[20]||(_[20]=nt("收支明细 ",-1)),M("small",null,$(x.value.items.length)+" 笔",1)]),x.value.items.length?xe("v-if",!0):(Y(),ee("div",Af,[..._[21]||(_[21]=[M("b",null,"这页还空着",-1),M("p",null,"点下方「记一笔」，写下第一笔收支。",-1)])])),(Y(!0),ee(ie,null,$t(x.value.items,(T,q)=>(Y(),ee(ie,{key:T.id},[T.day!==x.value.items[q-1]?.day?(Y(),ee("h3",Mf,$(T.day===L(f)?"今天 · ":"")+$(T.day.slice(5).replace("-"," 月 "))+" 日",1)):xe("v-if",!0),M("button",{class:"row",onClick:Se=>{a.value=T,t.value="detail"}},[M("i",null,$(G[T.category]),1),M("div",null,[M("b",null,$(T.note||T.category),1),M("small",null,$(T.account)+" · "+$(T.source==="shortcut"?"快捷指令":T.category)+" · "+$(new Date(T.at).toTimeString().slice(0,5)),1)]),M("strong",{class:bt({green:T.kind==="income"})},$(T.kind==="income"?"+":"−")+$(L(Jt)(T.cents)),3)],8,Pf)],64))),128)),M("footer",null,[M("button",{class:"primary",disabled:!!p.value.bad||L(ge),onClick:V},"＋ 记一笔",8,If)]),t.value?(Y(),ee("div",{key:2,class:"mask",onClick:_[14]||(_[14]=br(T=>!L(ge)&&(t.value=""),["self"]))},[M("article",Rf,[M("button",{class:"close","aria-label":"关闭",disabled:L(ge),onClick:_[5]||(_[5]=T=>t.value="")},"×",8,Ff),t.value==="data"?(Y(),ee(ie,{key:0},[_[23]||(_[23]=M("h2",null,"本机数据",-1)),_[24]||(_[24]=M("p",{class:"offline"},null,-1)),_[25]||(_[25]=M("p",null,"试用版 · 仅用模拟账单。网页与 Scriptable 分开存储，需要手动合并。清除网站数据前请导出。",-1)),M("label",Df,[_[22]||(_[22]=nt("选择布记 JSON 副本",-1)),M("input",{type:"file",accept:".json,application/json",disabled:L(ge),onChange:_[6]||(_[6]=T=>{const q=T.target;q.files?.[0]&&l(q.files[0]),q.value=""})},null,40,jf)]),M("p",Nf,$(i.value||s.value),1),n.value?(Y(),ee("button",{key:0,class:"primary",disabled:L(ge),onClick:_[7]||(_[7]=T=>l())},"确认合并",8,$f)):xe("v-if",!0),M("button",{disabled:L(ge),onClick:o},"导出网页副本（明文）",8,Vf)],64)):xe("v-if",!0),t.value==="style"?(Y(),ee(ie,{key:1},[_[26]||(_[26]=M("h2",null,"手账主题",-1)),(Y(!0),ee(ie,null,$t(L(_f),(T,q)=>(Y(),ee("button",{key:T,"data-theme":q,class:"swatch",disabled:L(ge),onClick:Se=>L(Pn)({op:"theme",value:q})},$(T)+" "+$(q===p.value.theme?"✓":""),9,Hf))),128))],64)):xe("v-if",!0),t.value==="detail"&&a.value?(Y(),ee(ie,{key:2},[M("h2",null,$(a.value.category)+" · ¥"+$(L(Jt)(a.value.cents)),1),M("p",null,$(a.value.day)+" · "+$(a.value.account),1),M("p",null,$(a.value.source==="shortcut"?"快捷指令":"手动记账")+" · 编号 "+$(a.value.id.slice(0,8)),1),M("p",null,$(a.value.note),1),M("button",{class:"primary",disabled:L(ge),onClick:_[8]||(_[8]=T=>L(Pn)({op:"void",id:a.value.id}))},"撤销这笔"+$(a.value.kind==="expense"?"支出":"收入"),9,Lf)],64)):xe("v-if",!0),t.value==="add"?(Y(),ee("form",{key:3,onSubmit:br(k,["prevent"])},[(Y(),ee(ie,null,$t({expense:"支出",income:"收入"},(T,q)=>M("button",{type:"button",key:q,class:bt({on:E.value.kind===q}),onClick:Se=>{E.value.kind=q,E.value.category=L(xr)[q][0]}},$(T),11,Kf)),64)),Rt(M("input",{"aria-label":"金额",inputmode:"decimal",placeholder:"0.00","onUpdate:modelValue":_[9]||(_[9]=T=>A.value=T),maxlength:"10",required:""},null,512),[[xs,A.value]]),M("label",null,[_[27]||(_[27]=nt("分类",-1)),Rt(M("select",{"onUpdate:modelValue":_[10]||(_[10]=T=>E.value.category=T)},[(Y(!0),ee(ie,null,$t(L(xr)[E.value.kind],T=>(Y(),ee("option",{key:T},$(T),1))),128))],512),[[gr,E.value.category]])]),M("label",null,[_[28]||(_[28]=nt("账户",-1)),Rt(M("select",{"onUpdate:modelValue":_[11]||(_[11]=T=>E.value.account=T)},[(Y(!0),ee(ie,null,$t(L(yf),T=>(Y(),ee("option",{key:T},$(T),1))),128))],512),[[gr,E.value.account]])]),M("label",null,[_[29]||(_[29]=nt("日期",-1)),Rt(M("input",{type:"date",required:"","onUpdate:modelValue":_[12]||(_[12]=T=>E.value.day=T)},null,512),[[xs,E.value.day]])]),Rt(M("input",{placeholder:"备注（可选）",maxlength:"80","onUpdate:modelValue":_[13]||(_[13]=T=>E.value.note=T)},null,512),[[xs,E.value.note]]),M("button",{class:"primary",disabled:!L(vr)(A.value)||!E.value.day||L(ge)},$(L(ge)?"保存中…":"保存"),9,Uf)],32)):xe("v-if",!0)])])):xe("v-if",!0),R.value?(Y(),ee("aside",Bf,$(R.value),1)):xe("v-if",!0)],8,xf)):(Y(),ee("p",Wf,"正在读取本机账本…"))}}),wr=document.getElementById("initial");Mn.value=JSON.parse(wr.textContent),wr.remove();const Cr=gf(kf);Cr.config.errorHandler=()=>{window.bootFail("B5")},Cr.mount("#app"),document.querySelector("#app main footer button")&&(document.getElementById("boot").hidden=!0)})();\n<\/script></body></html>'.replace("__BUCOST_SNAPSHOT__", () => snapshot));
    stage = "S3";
    const status = await view.evaluateJavaScript(
      '(()=>{const b=document.getElementById("boot");if(!b)return "S4";if(!b.hidden)return (b.textContent.match(/B[1-5](?:-\\d+)?/)||["S5"])[0];return document.querySelector("#app main footer button")&&typeof window.take==="function"&&typeof window.receive==="function"?"ready":"S6"})()'
    );
    if (status !== "ready") {
      if (typeof status === "string" && /^(?:B[1-5]|S[4-6])(-\d+)?$/.test(status)) stage = status;
      throw Error("UI not ready");
    }
    const send = async (payload) => {
      const encoded = JSON.stringify(JSON.stringify(payload)).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
      await view.evaluateJavaScript("window.receive(JSON.parse(" + encoded + "));true");
    };
    stage = "S7";
    let closed = false, failed = false;
    let running;
    async function poll() {
      const raw = await view.evaluateJavaScript("window.take()");
      if (closed || !raw) return;
      stage = "S9";
      let reply;
      try {
        reply = command(JSON.parse(raw));
      } catch {
        reply = { state: read(), message: "操作未确认，请核对账本后再试" };
      }
      await send(reply);
    }
    const timer = Timer.schedule(350, true, () => {
      if (!running && !closed && !failed) {
        stage = "S8";
        running = poll().catch(() => {
          if (!closed) failed = true;
        }).finally(() => {
          running = void 0;
        });
      }
    });
    try {
      await view.present(false);
    } finally {
      closed = true;
      timer.invalidate();
      await running;
    }
    if (failed) throw Error("UI communication failed");
  }
  async function main() {
    const input = args.shortcutParameter;
    try {
      if (!fm.fileExists(folder)) fm.createDirectory(folder, true);
      if (!input || input === "HOME") await launch(read, command, show, exportWeb, () => configure(() => logEntries().events));
      else if (typeof input === "string" && (input.startsWith("Q:") || input.startsWith("SAVE:"))) {
        let result = shortcut(input);
        if (result.startsWith("已记支出")) {
          try {
            result += await push(logEntries().events);
          } catch {
            result += " · 仅本机，下一笔或手动重发";
          }
        }
        Script.setShortcutOutput(result);
      } else Script.setShortcutOutput("请使用 Q: 或 SAVE: 快捷指令");
    } catch {
      if (!input || input === "HOME") {
        const a = new Alert();
        a.title = "布记 P1.2 · " + stage;
        a.message = "界面未就绪，请关闭后重开。无需删除脚本。";
        try {
          const state = read();
          const m = monthSummary(state.rows, localDay().slice(0, 7));
          if (!state.bad) a.message += "\n本月只读摘要 · " + m.items.length + " 笔\n支出 ¥" + cash(m.expense) + " · 收入 ¥" + cash(m.income);
        } catch {
        }
        a.addAction("关闭");
        await a.presentAlert();
      } else Script.setShortcutOutput("执行中断，请打开布记核对记录");
    } finally {
      Script.complete();
    }
  }
  return __toCommonJS(host_exports);
})();

await BuCost.main();
