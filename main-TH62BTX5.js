var rp = Object.create;
var di = Object.defineProperty;
var ip = Object.getOwnPropertyDescriptor;
var sp = Object.getOwnPropertyNames;
var np = Object.getPrototypeOf,
  cp = Object.prototype.hasOwnProperty;
var aa = (e, a) => () => (a || e((a = { exports: {} }).exports, a), a.exports);
var mp = (e, a, t, l) => {
  if ((a && typeof a == "object") || typeof a == "function")
    for (let u of sp(a))
      !cp.call(e, u) &&
        u !== t &&
        di(e, u, {
          get: () => a[u],
          enumerable: !(l = ip(a, u)) || l.enumerable,
        });
  return e;
};
var Q = (e, a, t) => (
  (t = e != null ? rp(np(e)) : {}),
  mp(
    a || !e || !e.__esModule
      ? di(t, "default", { value: e, enumerable: !0 })
      : t,
    e
  )
);
var Li = aa((k) => {
  "use strict";
  var Id = Symbol.for("react.transitional.element"),
    pp = Symbol.for("react.portal"),
    gp = Symbol.for("react.fragment"),
    hp = Symbol.for("react.strict_mode"),
    xp = Symbol.for("react.profiler"),
    Lp = Symbol.for("react.consumer"),
    vp = Symbol.for("react.context"),
    bp = Symbol.for("react.forward_ref"),
    Sp = Symbol.for("react.suspense"),
    yp = Symbol.for("react.memo"),
    ci = Symbol.for("react.lazy"),
    fi = Symbol.iterator;
  function Cp(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (fi && e[fi]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var mi = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    pi = Object.assign,
    gi = {};
  function Dt(e, a, t) {
    (this.props = e),
      (this.context = a),
      (this.refs = gi),
      (this.updater = t || mi);
  }
  Dt.prototype.isReactComponent = {};
  Dt.prototype.setState = function (e, a) {
    if (typeof e != "object" && typeof e != "function" && e != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, e, a, "setState");
  };
  Dt.prototype.forceUpdate = function (e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate");
  };
  function hi() {}
  hi.prototype = Dt.prototype;
  function wd(e, a, t) {
    (this.props = e),
      (this.context = a),
      (this.refs = gi),
      (this.updater = t || mi);
  }
  var Ad = (wd.prototype = new hi());
  Ad.constructor = wd;
  pi(Ad, Dt.prototype);
  Ad.isPureReactComponent = !0;
  var ri = Array.isArray,
    j = { H: null, A: null, T: null, S: null, V: null },
    xi = Object.prototype.hasOwnProperty;
  function Md(e, a, t, l, u, o) {
    return (
      (t = o.ref),
      { $$typeof: Id, type: e, key: a, ref: t !== void 0 ? t : null, props: o }
    );
  }
  function Ip(e, a) {
    return Md(e.type, a, void 0, void 0, void 0, e.props);
  }
  function Dd(e) {
    return typeof e == "object" && e !== null && e.$$typeof === Id;
  }
  function wp(e) {
    var a = { "=": "=0", ":": "=2" };
    return (
      "$" +
      e.replace(/[=:]/g, function (t) {
        return a[t];
      })
    );
  }
  var ii = /\/+/g;
  function Cd(e, a) {
    return typeof e == "object" && e !== null && e.key != null
      ? wp("" + e.key)
      : a.toString(36);
  }
  function si() {}
  function Ap(e) {
    switch (e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw e.reason;
      default:
        switch (
          (typeof e.status == "string"
            ? e.then(si, si)
            : ((e.status = "pending"),
              e.then(
                function (a) {
                  e.status === "pending" &&
                    ((e.status = "fulfilled"), (e.value = a));
                },
                function (a) {
                  e.status === "pending" &&
                    ((e.status = "rejected"), (e.reason = a));
                }
              )),
          e.status)
        ) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw e.reason;
        }
    }
    throw e;
  }
  function Mt(e, a, t, l, u) {
    var o = typeof e;
    (o === "undefined" || o === "boolean") && (e = null);
    var d = !1;
    if (e === null) d = !0;
    else
      switch (o) {
        case "bigint":
        case "string":
        case "number":
          d = !0;
          break;
        case "object":
          switch (e.$$typeof) {
            case Id:
            case pp:
              d = !0;
              break;
            case ci:
              return (d = e._init), Mt(d(e._payload), a, t, l, u);
          }
      }
    if (d)
      return (
        (u = u(e)),
        (d = l === "" ? "." + Cd(e, 0) : l),
        ri(u)
          ? ((t = ""),
            d != null && (t = d.replace(ii, "$&/") + "/"),
            Mt(u, a, t, "", function (n) {
              return n;
            }))
          : u != null &&
            (Dd(u) &&
              (u = Ip(
                u,
                t +
                  (u.key == null || (e && e.key === u.key)
                    ? ""
                    : ("" + u.key).replace(ii, "$&/") + "/") +
                  d
              )),
            a.push(u)),
        1
      );
    d = 0;
    var f = l === "" ? "." : l + ":";
    if (ri(e))
      for (var r = 0; r < e.length; r++)
        (l = e[r]), (o = f + Cd(l, r)), (d += Mt(l, a, t, o, u));
    else if (((r = Cp(e)), typeof r == "function"))
      for (e = r.call(e), r = 0; !(l = e.next()).done; )
        (l = l.value), (o = f + Cd(l, r++)), (d += Mt(l, a, t, o, u));
    else if (o === "object") {
      if (typeof e.then == "function") return Mt(Ap(e), a, t, l, u);
      throw (
        ((a = String(e)),
        Error(
          "Objects are not valid as a React child (found: " +
            (a === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : a) +
            "). If you meant to render a collection of children, use an array instead."
        ))
      );
    }
    return d;
  }
  function Yu(e, a, t) {
    if (e == null) return e;
    var l = [],
      u = 0;
    return (
      Mt(e, l, "", "", function (o) {
        return a.call(t, o, u++);
      }),
      l
    );
  }
  function Mp(e) {
    if (e._status === -1) {
      var a = e._result;
      (a = a()),
        a.then(
          function (t) {
            (e._status === 0 || e._status === -1) &&
              ((e._status = 1), (e._result = t));
          },
          function (t) {
            (e._status === 0 || e._status === -1) &&
              ((e._status = 2), (e._result = t));
          }
        ),
        e._status === -1 && ((e._status = 0), (e._result = a));
    }
    if (e._status === 1) return e._result.default;
    throw e._result;
  }
  var ni =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var a = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof e == "object" &&
                e !== null &&
                typeof e.message == "string"
                  ? String(e.message)
                  : String(e),
              error: e,
            });
            if (!window.dispatchEvent(a)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", e);
            return;
          }
          console.error(e);
        };
  function Dp() {}
  k.Children = {
    map: Yu,
    forEach: function (e, a, t) {
      Yu(
        e,
        function () {
          a.apply(this, arguments);
        },
        t
      );
    },
    count: function (e) {
      var a = 0;
      return (
        Yu(e, function () {
          a++;
        }),
        a
      );
    },
    toArray: function (e) {
      return (
        Yu(e, function (a) {
          return a;
        }) || []
      );
    },
    only: function (e) {
      if (!Dd(e))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return e;
    },
  };
  k.Component = Dt;
  k.Fragment = gp;
  k.Profiler = xp;
  k.PureComponent = wd;
  k.StrictMode = hp;
  k.Suspense = Sp;
  k.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = j;
  k.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function (e) {
      return j.H.useMemoCache(e);
    },
  };
  k.cache = function (e) {
    return function () {
      return e.apply(null, arguments);
    };
  };
  k.cloneElement = function (e, a, t) {
    if (e == null)
      throw Error(
        "The argument must be a React element, but you passed " + e + "."
      );
    var l = pi({}, e.props),
      u = e.key,
      o = void 0;
    if (a != null)
      for (d in (a.ref !== void 0 && (o = void 0),
      a.key !== void 0 && (u = "" + a.key),
      a))
        !xi.call(a, d) ||
          d === "key" ||
          d === "__self" ||
          d === "__source" ||
          (d === "ref" && a.ref === void 0) ||
          (l[d] = a[d]);
    var d = arguments.length - 2;
    if (d === 1) l.children = t;
    else if (1 < d) {
      for (var f = Array(d), r = 0; r < d; r++) f[r] = arguments[r + 2];
      l.children = f;
    }
    return Md(e.type, u, void 0, void 0, o, l);
  };
  k.createContext = function (e) {
    return (
      (e = {
        $$typeof: vp,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
      }),
      (e.Provider = e),
      (e.Consumer = { $$typeof: Lp, _context: e }),
      e
    );
  };
  k.createElement = function (e, a, t) {
    var l,
      u = {},
      o = null;
    if (a != null)
      for (l in (a.key !== void 0 && (o = "" + a.key), a))
        xi.call(a, l) &&
          l !== "key" &&
          l !== "__self" &&
          l !== "__source" &&
          (u[l] = a[l]);
    var d = arguments.length - 2;
    if (d === 1) u.children = t;
    else if (1 < d) {
      for (var f = Array(d), r = 0; r < d; r++) f[r] = arguments[r + 2];
      u.children = f;
    }
    if (e && e.defaultProps)
      for (l in ((d = e.defaultProps), d)) u[l] === void 0 && (u[l] = d[l]);
    return Md(e, o, void 0, void 0, null, u);
  };
  k.createRef = function () {
    return { current: null };
  };
  k.forwardRef = function (e) {
    return { $$typeof: bp, render: e };
  };
  k.isValidElement = Dd;
  k.lazy = function (e) {
    return { $$typeof: ci, _payload: { _status: -1, _result: e }, _init: Mp };
  };
  k.memo = function (e, a) {
    return { $$typeof: yp, type: e, compare: a === void 0 ? null : a };
  };
  k.startTransition = function (e) {
    var a = j.T,
      t = {};
    j.T = t;
    try {
      var l = e(),
        u = j.S;
      u !== null && u(t, l),
        typeof l == "object" &&
          l !== null &&
          typeof l.then == "function" &&
          l.then(Dp, ni);
    } catch (o) {
      ni(o);
    } finally {
      j.T = a;
    }
  };
  k.unstable_useCacheRefresh = function () {
    return j.H.useCacheRefresh();
  };
  k.use = function (e) {
    return j.H.use(e);
  };
  k.useActionState = function (e, a, t) {
    return j.H.useActionState(e, a, t);
  };
  k.useCallback = function (e, a) {
    return j.H.useCallback(e, a);
  };
  k.useContext = function (e) {
    return j.H.useContext(e);
  };
  k.useDebugValue = function () {};
  k.useDeferredValue = function (e, a) {
    return j.H.useDeferredValue(e, a);
  };
  k.useEffect = function (e, a, t) {
    var l = j.H;
    if (typeof t == "function")
      throw Error(
        "useEffect CRUD overload is not enabled in this build of React."
      );
    return l.useEffect(e, a);
  };
  k.useId = function () {
    return j.H.useId();
  };
  k.useImperativeHandle = function (e, a, t) {
    return j.H.useImperativeHandle(e, a, t);
  };
  k.useInsertionEffect = function (e, a) {
    return j.H.useInsertionEffect(e, a);
  };
  k.useLayoutEffect = function (e, a) {
    return j.H.useLayoutEffect(e, a);
  };
  k.useMemo = function (e, a) {
    return j.H.useMemo(e, a);
  };
  k.useOptimistic = function (e, a) {
    return j.H.useOptimistic(e, a);
  };
  k.useReducer = function (e, a, t) {
    return j.H.useReducer(e, a, t);
  };
  k.useRef = function (e) {
    return j.H.useRef(e);
  };
  k.useState = function (e) {
    return j.H.useState(e);
  };
  k.useSyncExternalStore = function (e, a, t) {
    return j.H.useSyncExternalStore(e, a, t);
  };
  k.useTransition = function () {
    return j.H.useTransition();
  };
  k.version = "19.1.1";
});
var ut = aa((Px, vi) => {
  "use strict";
  vi.exports = Li();
});
var Ti = aa((K) => {
  "use strict";
  function Rd(e, a) {
    var t = e.length;
    e.push(a);
    e: for (; 0 < t; ) {
      var l = (t - 1) >>> 1,
        u = e[l];
      if (0 < Qu(u, a)) (e[l] = a), (e[t] = u), (t = l);
      else break e;
    }
  }
  function ta(e) {
    return e.length === 0 ? null : e[0];
  }
  function ju(e) {
    if (e.length === 0) return null;
    var a = e[0],
      t = e.pop();
    if (t !== a) {
      e[0] = t;
      e: for (var l = 0, u = e.length, o = u >>> 1; l < o; ) {
        var d = 2 * (l + 1) - 1,
          f = e[d],
          r = d + 1,
          n = e[r];
        if (0 > Qu(f, t))
          r < u && 0 > Qu(n, f)
            ? ((e[l] = n), (e[r] = t), (l = r))
            : ((e[l] = f), (e[d] = t), (l = d));
        else if (r < u && 0 > Qu(n, t)) (e[l] = n), (e[r] = t), (l = r);
        else break e;
      }
    }
    return a;
  }
  function Qu(e, a) {
    var t = e.sortIndex - a.sortIndex;
    return t !== 0 ? t : e.id - a.id;
  }
  K.unstable_now = void 0;
  typeof performance == "object" && typeof performance.now == "function"
    ? ((bi = performance),
      (K.unstable_now = function () {
        return bi.now();
      }))
    : ((Td = Date),
      (Si = Td.now()),
      (K.unstable_now = function () {
        return Td.now() - Si;
      }));
  var bi,
    Td,
    Si,
    ca = [],
    ka = [],
    Tp = 1,
    Pe = null,
    Se = 3,
    Ud = !1,
    Cl = !1,
    Il = !1,
    qd = !1,
    Ii = typeof setTimeout == "function" ? setTimeout : null,
    wi = typeof clearTimeout == "function" ? clearTimeout : null,
    yi = typeof setImmediate < "u" ? setImmediate : null;
  function Zu(e) {
    for (var a = ta(ka); a !== null; ) {
      if (a.callback === null) ju(ka);
      else if (a.startTime <= e)
        ju(ka), (a.sortIndex = a.expirationTime), Rd(ca, a);
      else break;
      a = ta(ka);
    }
  }
  function Od(e) {
    if (((Il = !1), Zu(e), !Cl))
      if (ta(ca) !== null) (Cl = !0), kt || ((kt = !0), Tt());
      else {
        var a = ta(ka);
        a !== null && Ed(Od, a.startTime - e);
      }
  }
  var kt = !1,
    wl = -1,
    Ai = 5,
    Mi = -1;
  function Di() {
    return qd ? !0 : !(K.unstable_now() - Mi < Ai);
  }
  function kd() {
    if (((qd = !1), kt)) {
      var e = K.unstable_now();
      Mi = e;
      var a = !0;
      try {
        e: {
          (Cl = !1), Il && ((Il = !1), wi(wl), (wl = -1)), (Ud = !0);
          var t = Se;
          try {
            a: {
              for (
                Zu(e), Pe = ta(ca);
                Pe !== null && !(Pe.expirationTime > e && Di());

              ) {
                var l = Pe.callback;
                if (typeof l == "function") {
                  (Pe.callback = null), (Se = Pe.priorityLevel);
                  var u = l(Pe.expirationTime <= e);
                  if (((e = K.unstable_now()), typeof u == "function")) {
                    (Pe.callback = u), Zu(e), (a = !0);
                    break a;
                  }
                  Pe === ta(ca) && ju(ca), Zu(e);
                } else ju(ca);
                Pe = ta(ca);
              }
              if (Pe !== null) a = !0;
              else {
                var o = ta(ka);
                o !== null && Ed(Od, o.startTime - e), (a = !1);
              }
            }
            break e;
          } finally {
            (Pe = null), (Se = t), (Ud = !1);
          }
          a = void 0;
        }
      } finally {
        a ? Tt() : (kt = !1);
      }
    }
  }
  var Tt;
  typeof yi == "function"
    ? (Tt = function () {
        yi(kd);
      })
    : typeof MessageChannel < "u"
    ? ((Bd = new MessageChannel()),
      (Ci = Bd.port2),
      (Bd.port1.onmessage = kd),
      (Tt = function () {
        Ci.postMessage(null);
      }))
    : (Tt = function () {
        Ii(kd, 0);
      });
  var Bd, Ci;
  function Ed(e, a) {
    wl = Ii(function () {
      e(K.unstable_now());
    }, a);
  }
  K.unstable_IdlePriority = 5;
  K.unstable_ImmediatePriority = 1;
  K.unstable_LowPriority = 4;
  K.unstable_NormalPriority = 3;
  K.unstable_Profiling = null;
  K.unstable_UserBlockingPriority = 2;
  K.unstable_cancelCallback = function (e) {
    e.callback = null;
  };
  K.unstable_forceFrameRate = function (e) {
    0 > e || 125 < e
      ? console.error(
          "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
        )
      : (Ai = 0 < e ? Math.floor(1e3 / e) : 5);
  };
  K.unstable_getCurrentPriorityLevel = function () {
    return Se;
  };
  K.unstable_next = function (e) {
    switch (Se) {
      case 1:
      case 2:
      case 3:
        var a = 3;
        break;
      default:
        a = Se;
    }
    var t = Se;
    Se = a;
    try {
      return e();
    } finally {
      Se = t;
    }
  };
  K.unstable_requestPaint = function () {
    qd = !0;
  };
  K.unstable_runWithPriority = function (e, a) {
    switch (e) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        e = 3;
    }
    var t = Se;
    Se = e;
    try {
      return a();
    } finally {
      Se = t;
    }
  };
  K.unstable_scheduleCallback = function (e, a, t) {
    var l = K.unstable_now();
    switch (
      (typeof t == "object" && t !== null
        ? ((t = t.delay), (t = typeof t == "number" && 0 < t ? l + t : l))
        : (t = l),
      e)
    ) {
      case 1:
        var u = -1;
        break;
      case 2:
        u = 250;
        break;
      case 5:
        u = 1073741823;
        break;
      case 4:
        u = 1e4;
        break;
      default:
        u = 5e3;
    }
    return (
      (u = t + u),
      (e = {
        id: Tp++,
        callback: a,
        priorityLevel: e,
        startTime: t,
        expirationTime: u,
        sortIndex: -1,
      }),
      t > l
        ? ((e.sortIndex = t),
          Rd(ka, e),
          ta(ca) === null &&
            e === ta(ka) &&
            (Il ? (wi(wl), (wl = -1)) : (Il = !0), Ed(Od, t - l)))
        : ((e.sortIndex = u),
          Rd(ca, e),
          Cl || Ud || ((Cl = !0), kt || ((kt = !0), Tt()))),
      e
    );
  };
  K.unstable_shouldYield = Di;
  K.unstable_wrapCallback = function (e) {
    var a = Se;
    return function () {
      var t = Se;
      Se = a;
      try {
        return e.apply(this, arguments);
      } finally {
        Se = t;
      }
    };
  };
});
var Bi = aa((_x, ki) => {
  "use strict";
  ki.exports = Ti();
});
var Ui = aa((we) => {
  "use strict";
  var kp = ut();
  function Ri(e) {
    var a = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      a += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var t = 2; t < arguments.length; t++)
        a += "&args[]=" + encodeURIComponent(arguments[t]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      a +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function Ba() {}
  var Ie = {
      d: {
        f: Ba,
        r: function () {
          throw Error(Ri(522));
        },
        D: Ba,
        C: Ba,
        L: Ba,
        m: Ba,
        X: Ba,
        S: Ba,
        M: Ba,
      },
      p: 0,
      findDOMNode: null,
    },
    Bp = Symbol.for("react.portal");
  function Rp(e, a, t) {
    var l =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: Bp,
      key: l == null ? null : "" + l,
      children: e,
      containerInfo: a,
      implementation: t,
    };
  }
  var Al = kp.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Ku(e, a) {
    if (e === "font") return "";
    if (typeof a == "string") return a === "use-credentials" ? a : "";
  }
  we.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Ie;
  we.createPortal = function (e, a) {
    var t =
      2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!a || (a.nodeType !== 1 && a.nodeType !== 9 && a.nodeType !== 11))
      throw Error(Ri(299));
    return Rp(e, a, null, t);
  };
  we.flushSync = function (e) {
    var a = Al.T,
      t = Ie.p;
    try {
      if (((Al.T = null), (Ie.p = 2), e)) return e();
    } finally {
      (Al.T = a), (Ie.p = t), Ie.d.f();
    }
  };
  we.preconnect = function (e, a) {
    typeof e == "string" &&
      (a
        ? ((a = a.crossOrigin),
          (a =
            typeof a == "string" ? (a === "use-credentials" ? a : "") : void 0))
        : (a = null),
      Ie.d.C(e, a));
  };
  we.prefetchDNS = function (e) {
    typeof e == "string" && Ie.d.D(e);
  };
  we.preinit = function (e, a) {
    if (typeof e == "string" && a && typeof a.as == "string") {
      var t = a.as,
        l = Ku(t, a.crossOrigin),
        u = typeof a.integrity == "string" ? a.integrity : void 0,
        o = typeof a.fetchPriority == "string" ? a.fetchPriority : void 0;
      t === "style"
        ? Ie.d.S(e, typeof a.precedence == "string" ? a.precedence : void 0, {
            crossOrigin: l,
            integrity: u,
            fetchPriority: o,
          })
        : t === "script" &&
          Ie.d.X(e, {
            crossOrigin: l,
            integrity: u,
            fetchPriority: o,
            nonce: typeof a.nonce == "string" ? a.nonce : void 0,
          });
    }
  };
  we.preinitModule = function (e, a) {
    if (typeof e == "string")
      if (typeof a == "object" && a !== null) {
        if (a.as == null || a.as === "script") {
          var t = Ku(a.as, a.crossOrigin);
          Ie.d.M(e, {
            crossOrigin: t,
            integrity: typeof a.integrity == "string" ? a.integrity : void 0,
            nonce: typeof a.nonce == "string" ? a.nonce : void 0,
          });
        }
      } else a == null && Ie.d.M(e);
  };
  we.preload = function (e, a) {
    if (
      typeof e == "string" &&
      typeof a == "object" &&
      a !== null &&
      typeof a.as == "string"
    ) {
      var t = a.as,
        l = Ku(t, a.crossOrigin);
      Ie.d.L(e, t, {
        crossOrigin: l,
        integrity: typeof a.integrity == "string" ? a.integrity : void 0,
        nonce: typeof a.nonce == "string" ? a.nonce : void 0,
        type: typeof a.type == "string" ? a.type : void 0,
        fetchPriority:
          typeof a.fetchPriority == "string" ? a.fetchPriority : void 0,
        referrerPolicy:
          typeof a.referrerPolicy == "string" ? a.referrerPolicy : void 0,
        imageSrcSet: typeof a.imageSrcSet == "string" ? a.imageSrcSet : void 0,
        imageSizes: typeof a.imageSizes == "string" ? a.imageSizes : void 0,
        media: typeof a.media == "string" ? a.media : void 0,
      });
    }
  };
  we.preloadModule = function (e, a) {
    if (typeof e == "string")
      if (a) {
        var t = Ku(a.as, a.crossOrigin);
        Ie.d.m(e, {
          as: typeof a.as == "string" && a.as !== "script" ? a.as : void 0,
          crossOrigin: t,
          integrity: typeof a.integrity == "string" ? a.integrity : void 0,
        });
      } else Ie.d.m(e);
  };
  we.requestFormReset = function (e) {
    Ie.d.r(e);
  };
  we.unstable_batchedUpdates = function (e, a) {
    return e(a);
  };
  we.useFormState = function (e, a, t) {
    return Al.H.useFormState(e, a, t);
  };
  we.useFormStatus = function () {
    return Al.H.useHostTransitionStatus();
  };
  we.version = "19.1.1";
});
var Ei = aa((Vx, Oi) => {
  "use strict";
  function qi() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(qi);
      } catch (e) {
        console.error(e);
      }
  }
  qi(), (Oi.exports = Ui());
});
var Hm = aa((vd) => {
  "use strict";
  var ne = Bi(),
    un = ut(),
    Up = Ei();
  function L(e) {
    var a = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      a += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var t = 2; t < arguments.length; t++)
        a += "&args[]=" + encodeURIComponent(arguments[t]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      a +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function on(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function mu(e) {
    var a = e,
      t = e;
    if (e.alternate) for (; a.return; ) a = a.return;
    else {
      e = a;
      do (a = e), (a.flags & 4098) !== 0 && (t = a.return), (e = a.return);
      while (e);
    }
    return a.tag === 3 ? t : null;
  }
  function dn(e) {
    if (e.tag === 13) {
      var a = e.memoizedState;
      if (
        (a === null && ((e = e.alternate), e !== null && (a = e.memoizedState)),
        a !== null)
      )
        return a.dehydrated;
    }
    return null;
  }
  function zi(e) {
    if (mu(e) !== e) throw Error(L(188));
  }
  function qp(e) {
    var a = e.alternate;
    if (!a) {
      if (((a = mu(e)), a === null)) throw Error(L(188));
      return a !== e ? null : e;
    }
    for (var t = e, l = a; ; ) {
      var u = t.return;
      if (u === null) break;
      var o = u.alternate;
      if (o === null) {
        if (((l = u.return), l !== null)) {
          t = l;
          continue;
        }
        break;
      }
      if (u.child === o.child) {
        for (o = u.child; o; ) {
          if (o === t) return zi(u), e;
          if (o === l) return zi(u), a;
          o = o.sibling;
        }
        throw Error(L(188));
      }
      if (t.return !== l.return) (t = u), (l = o);
      else {
        for (var d = !1, f = u.child; f; ) {
          if (f === t) {
            (d = !0), (t = u), (l = o);
            break;
          }
          if (f === l) {
            (d = !0), (l = u), (t = o);
            break;
          }
          f = f.sibling;
        }
        if (!d) {
          for (f = o.child; f; ) {
            if (f === t) {
              (d = !0), (t = o), (l = u);
              break;
            }
            if (f === l) {
              (d = !0), (l = o), (t = u);
              break;
            }
            f = f.sibling;
          }
          if (!d) throw Error(L(189));
        }
      }
      if (t.alternate !== l) throw Error(L(190));
    }
    if (t.tag !== 3) throw Error(L(188));
    return t.stateNode.current === t ? e : a;
  }
  function fn(e) {
    var a = e.tag;
    if (a === 5 || a === 26 || a === 27 || a === 6) return e;
    for (e = e.child; e !== null; ) {
      if (((a = fn(e)), a !== null)) return a;
      e = e.sibling;
    }
    return null;
  }
  var Z = Object.assign,
    Op = Symbol.for("react.element"),
    Ju = Symbol.for("react.transitional.element"),
    Ol = Symbol.for("react.portal"),
    zt = Symbol.for("react.fragment"),
    rn = Symbol.for("react.strict_mode"),
    gf = Symbol.for("react.profiler"),
    Ep = Symbol.for("react.provider"),
    sn = Symbol.for("react.consumer"),
    xa = Symbol.for("react.context"),
    sr = Symbol.for("react.forward_ref"),
    hf = Symbol.for("react.suspense"),
    xf = Symbol.for("react.suspense_list"),
    nr = Symbol.for("react.memo"),
    qa = Symbol.for("react.lazy");
  Symbol.for("react.scope");
  var Lf = Symbol.for("react.activity");
  Symbol.for("react.legacy_hidden");
  Symbol.for("react.tracing_marker");
  var zp = Symbol.for("react.memo_cache_sentinel");
  Symbol.for("react.view_transition");
  var Ni = Symbol.iterator;
  function Ml(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (Ni && e[Ni]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var Np = Symbol.for("react.client.reference");
  function vf(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Np ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case zt:
        return "Fragment";
      case gf:
        return "Profiler";
      case rn:
        return "StrictMode";
      case hf:
        return "Suspense";
      case xf:
        return "SuspenseList";
      case Lf:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Ol:
          return "Portal";
        case xa:
          return (e.displayName || "Context") + ".Provider";
        case sn:
          return (e._context.displayName || "Context") + ".Consumer";
        case sr:
          var a = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = a.displayName || a.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case nr:
          return (
            (a = e.displayName || null), a !== null ? a : vf(e.type) || "Memo"
          );
        case qa:
          (a = e._payload), (e = e._init);
          try {
            return vf(e(a));
          } catch {}
      }
    return null;
  }
  var El = Array.isArray,
    A = un.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    N = Up.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    it = { pending: !1, data: null, method: null, action: null },
    bf = [],
    Nt = -1;
  function ia(e) {
    return { current: e };
  }
  function he(e) {
    0 > Nt || ((e.current = bf[Nt]), (bf[Nt] = null), Nt--);
  }
  function W(e, a) {
    Nt++, (bf[Nt] = e.current), (e.current = a);
  }
  var da = ia(null),
    $l = ia(null),
    Xa = ia(null),
    Do = ia(null);
  function To(e, a) {
    switch ((W(Xa, a), W($l, e), W(da, null), a.nodeType)) {
      case 9:
      case 11:
        e = (e = a.documentElement) && (e = e.namespaceURI) ? Xs(e) : 0;
        break;
      default:
        if (((e = a.tagName), (a = a.namespaceURI)))
          (a = Xs(a)), (e = Mm(a, e));
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    he(da), W(da, e);
  }
  function ll() {
    he(da), he($l), he(Xa);
  }
  function Sf(e) {
    e.memoizedState !== null && W(Do, e);
    var a = da.current,
      t = Mm(a, e.type);
    a !== t && (W($l, e), W(da, t));
  }
  function ko(e) {
    $l.current === e && (he(da), he($l)),
      Do.current === e && (he(Do), (iu._currentValue = it));
  }
  var yf = Object.prototype.hasOwnProperty,
    cr = ne.unstable_scheduleCallback,
    zd = ne.unstable_cancelCallback,
    Hp = ne.unstable_shouldYield,
    Fp = ne.unstable_requestPaint,
    fa = ne.unstable_now,
    Pp = ne.unstable_getCurrentPriorityLevel,
    nn = ne.unstable_ImmediatePriority,
    cn = ne.unstable_UserBlockingPriority,
    Bo = ne.unstable_NormalPriority,
    Gp = ne.unstable_LowPriority,
    mn = ne.unstable_IdlePriority,
    _p = ne.log,
    Xp = ne.unstable_setDisableYieldValue,
    pu = null,
    Ee = null;
  function Fa(e) {
    if (
      (typeof _p == "function" && Xp(e),
      Ee && typeof Ee.setStrictMode == "function")
    )
      try {
        Ee.setStrictMode(pu, e);
      } catch {}
  }
  var ze = Math.clz32 ? Math.clz32 : Qp,
    Vp = Math.log,
    Yp = Math.LN2;
  function Qp(e) {
    return (e >>>= 0), e === 0 ? 32 : (31 - ((Vp(e) / Yp) | 0)) | 0;
  }
  var Wu = 256,
    $u = 4194304;
  function dt(e) {
    var a = e & 42;
    if (a !== 0) return a;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194048;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function ud(e, a, t) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var u = 0,
      o = e.suspendedLanes,
      d = e.pingedLanes;
    e = e.warmLanes;
    var f = l & 134217727;
    return (
      f !== 0
        ? ((l = f & ~o),
          l !== 0
            ? (u = dt(l))
            : ((d &= f),
              d !== 0
                ? (u = dt(d))
                : t || ((t = f & ~e), t !== 0 && (u = dt(t)))))
        : ((f = l & ~o),
          f !== 0
            ? (u = dt(f))
            : d !== 0
            ? (u = dt(d))
            : t || ((t = l & ~e), t !== 0 && (u = dt(t)))),
      u === 0
        ? 0
        : a !== 0 &&
          a !== u &&
          (a & o) === 0 &&
          ((o = u & -u),
          (t = a & -a),
          o >= t || (o === 32 && (t & 4194048) !== 0))
        ? a
        : u
    );
  }
  function gu(e, a) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & a) === 0;
  }
  function Zp(e, a) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return a + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return a + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function pn() {
    var e = Wu;
    return (Wu <<= 1), (Wu & 4194048) === 0 && (Wu = 256), e;
  }
  function gn() {
    var e = $u;
    return ($u <<= 1), ($u & 62914560) === 0 && ($u = 4194304), e;
  }
  function Nd(e) {
    for (var a = [], t = 0; 31 > t; t++) a.push(e);
    return a;
  }
  function hu(e, a) {
    (e.pendingLanes |= a),
      a !== 268435456 &&
        ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0));
  }
  function jp(e, a, t, l, u, o) {
    var d = e.pendingLanes;
    (e.pendingLanes = t),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= t),
      (e.entangledLanes &= t),
      (e.errorRecoveryDisabledLanes &= t),
      (e.shellSuspendCounter = 0);
    var f = e.entanglements,
      r = e.expirationTimes,
      n = e.hiddenUpdates;
    for (t = d & ~t; 0 < t; ) {
      var g = 31 - ze(t),
        x = 1 << g;
      (f[g] = 0), (r[g] = -1);
      var m = n[g];
      if (m !== null)
        for (n[g] = null, g = 0; g < m.length; g++) {
          var p = m[g];
          p !== null && (p.lane &= -536870913);
        }
      t &= ~x;
    }
    l !== 0 && hn(e, l, 0),
      o !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= o & ~(d & ~a));
  }
  function hn(e, a, t) {
    (e.pendingLanes |= a), (e.suspendedLanes &= ~a);
    var l = 31 - ze(a);
    (e.entangledLanes |= a),
      (e.entanglements[l] = e.entanglements[l] | 1073741824 | (t & 4194090));
  }
  function xn(e, a) {
    var t = (e.entangledLanes |= a);
    for (e = e.entanglements; t; ) {
      var l = 31 - ze(t),
        u = 1 << l;
      (u & a) | (e[l] & a) && (e[l] |= a), (t &= ~u);
    }
  }
  function mr(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function pr(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function Ln() {
    var e = N.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : zm(e.type));
  }
  function Kp(e, a) {
    var t = N.p;
    try {
      return (N.p = e), a();
    } finally {
      N.p = t;
    }
  }
  var at = Math.random().toString(36).slice(2),
    ye = "__reactFiber$" + at,
    ke = "__reactProps$" + at,
    pl = "__reactContainer$" + at,
    Cf = "__reactEvents$" + at,
    Jp = "__reactListeners$" + at,
    Wp = "__reactHandles$" + at,
    Hi = "__reactResources$" + at,
    xu = "__reactMarker$" + at;
  function gr(e) {
    delete e[ye], delete e[ke], delete e[Cf], delete e[Jp], delete e[Wp];
  }
  function Ht(e) {
    var a = e[ye];
    if (a) return a;
    for (var t = e.parentNode; t; ) {
      if ((a = t[pl] || t[ye])) {
        if (
          ((t = a.alternate),
          a.child !== null || (t !== null && t.child !== null))
        )
          for (e = Qs(e); e !== null; ) {
            if ((t = e[ye])) return t;
            e = Qs(e);
          }
        return a;
      }
      (e = t), (t = e.parentNode);
    }
    return null;
  }
  function gl(e) {
    if ((e = e[ye] || e[pl])) {
      var a = e.tag;
      if (a === 5 || a === 6 || a === 13 || a === 26 || a === 27 || a === 3)
        return e;
    }
    return null;
  }
  function zl(e) {
    var a = e.tag;
    if (a === 5 || a === 26 || a === 27 || a === 6) return e.stateNode;
    throw Error(L(33));
  }
  function jt(e) {
    var a = e[Hi];
    return (
      a ||
        (a = e[Hi] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      a
    );
  }
  function pe(e) {
    e[xu] = !0;
  }
  var vn = new Set(),
    bn = {};
  function bt(e, a) {
    ul(e, a), ul(e + "Capture", a);
  }
  function ul(e, a) {
    for (bn[e] = a, e = 0; e < a.length; e++) vn.add(a[e]);
  }
  var $p = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ),
    Fi = {},
    Pi = {};
  function eg(e) {
    return yf.call(Pi, e)
      ? !0
      : yf.call(Fi, e)
      ? !1
      : $p.test(e)
      ? (Pi[e] = !0)
      : ((Fi[e] = !0), !1);
  }
  function go(e, a, t) {
    if (eg(a))
      if (t === null) e.removeAttribute(a);
      else {
        switch (typeof t) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(a);
            return;
          case "boolean":
            var l = a.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              e.removeAttribute(a);
              return;
            }
        }
        e.setAttribute(a, "" + t);
      }
  }
  function eo(e, a, t) {
    if (t === null) e.removeAttribute(a);
    else {
      switch (typeof t) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttribute(a, "" + t);
    }
  }
  function ma(e, a, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttributeNS(a, t, "" + l);
    }
  }
  var Hd, Gi;
  function qt(e) {
    if (Hd === void 0)
      try {
        throw Error();
      } catch (t) {
        var a = t.stack.trim().match(/\n( *(at )?)/);
        (Hd = (a && a[1]) || ""),
          (Gi =
            -1 <
            t.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < t.stack.indexOf("@")
              ? "@unknown:0:0"
              : "");
      }
    return (
      `
` +
      Hd +
      e +
      Gi
    );
  }
  var Fd = !1;
  function Pd(e, a) {
    if (!e || Fd) return "";
    Fd = !0;
    var t = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function () {
          try {
            if (a) {
              var x = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(x.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(x, []);
                } catch (p) {
                  var m = p;
                }
                Reflect.construct(e, [], x);
              } else {
                try {
                  x.call();
                } catch (p) {
                  m = p;
                }
                e.call(x.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (p) {
                m = p;
              }
              (x = e()) &&
                typeof x.catch == "function" &&
                x.catch(function () {});
            }
          } catch (p) {
            if (p && m && typeof p.stack == "string") return [p.stack, m.stack];
          }
          return [null, null];
        },
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      u &&
        u.configurable &&
        Object.defineProperty(l.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var o = l.DetermineComponentFrameRoot(),
        d = o[0],
        f = o[1];
      if (d && f) {
        var r = d.split(`
`),
          n = f.split(`
`);
        for (
          u = l = 0;
          l < r.length && !r[l].includes("DetermineComponentFrameRoot");

        )
          l++;
        for (; u < n.length && !n[u].includes("DetermineComponentFrameRoot"); )
          u++;
        if (l === r.length || u === n.length)
          for (
            l = r.length - 1, u = n.length - 1;
            1 <= l && 0 <= u && r[l] !== n[u];

          )
            u--;
        for (; 1 <= l && 0 <= u; l--, u--)
          if (r[l] !== n[u]) {
            if (l !== 1 || u !== 1)
              do
                if ((l--, u--, 0 > u || r[l] !== n[u])) {
                  var g =
                    `
` + r[l].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      g.includes("<anonymous>") &&
                      (g = g.replace("<anonymous>", e.displayName)),
                    g
                  );
                }
              while (1 <= l && 0 <= u);
            break;
          }
      }
    } finally {
      (Fd = !1), (Error.prepareStackTrace = t);
    }
    return (t = e ? e.displayName || e.name : "") ? qt(t) : "";
  }
  function ag(e) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return qt(e.type);
      case 16:
        return qt("Lazy");
      case 13:
        return qt("Suspense");
      case 19:
        return qt("SuspenseList");
      case 0:
      case 15:
        return Pd(e.type, !1);
      case 11:
        return Pd(e.type.render, !1);
      case 1:
        return Pd(e.type, !0);
      case 31:
        return qt("Activity");
      default:
        return "";
    }
  }
  function _i(e) {
    try {
      var a = "";
      do (a += ag(e)), (e = e.return);
      while (e);
      return a;
    } catch (t) {
      return (
        `
Error generating stack: ` +
        t.message +
        `
` +
        t.stack
      );
    }
  }
  function _e(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Sn(e) {
    var a = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (a === "checkbox" || a === "radio")
    );
  }
  function tg(e) {
    var a = Sn(e) ? "checked" : "value",
      t = Object.getOwnPropertyDescriptor(e.constructor.prototype, a),
      l = "" + e[a];
    if (
      !e.hasOwnProperty(a) &&
      typeof t < "u" &&
      typeof t.get == "function" &&
      typeof t.set == "function"
    ) {
      var u = t.get,
        o = t.set;
      return (
        Object.defineProperty(e, a, {
          configurable: !0,
          get: function () {
            return u.call(this);
          },
          set: function (d) {
            (l = "" + d), o.call(this, d);
          },
        }),
        Object.defineProperty(e, a, { enumerable: t.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (d) {
            l = "" + d;
          },
          stopTracking: function () {
            (e._valueTracker = null), delete e[a];
          },
        }
      );
    }
  }
  function Ro(e) {
    e._valueTracker || (e._valueTracker = tg(e));
  }
  function yn(e) {
    if (!e) return !1;
    var a = e._valueTracker;
    if (!a) return !0;
    var t = a.getValue(),
      l = "";
    return (
      e && (l = Sn(e) ? (e.checked ? "true" : "false") : e.value),
      (e = l),
      e !== t ? (a.setValue(e), !0) : !1
    );
  }
  function Uo(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var lg = /[\n"\\]/g;
  function Ye(e) {
    return e.replace(lg, function (a) {
      return "\\" + a.charCodeAt(0).toString(16) + " ";
    });
  }
  function If(e, a, t, l, u, o, d, f) {
    (e.name = ""),
      d != null &&
      typeof d != "function" &&
      typeof d != "symbol" &&
      typeof d != "boolean"
        ? (e.type = d)
        : e.removeAttribute("type"),
      a != null
        ? d === "number"
          ? ((a === 0 && e.value === "") || e.value != a) &&
            (e.value = "" + _e(a))
          : e.value !== "" + _e(a) && (e.value = "" + _e(a))
        : (d !== "submit" && d !== "reset") || e.removeAttribute("value"),
      a != null
        ? wf(e, d, _e(a))
        : t != null
        ? wf(e, d, _e(t))
        : l != null && e.removeAttribute("value"),
      u == null && o != null && (e.defaultChecked = !!o),
      u != null &&
        (e.checked = u && typeof u != "function" && typeof u != "symbol"),
      f != null &&
      typeof f != "function" &&
      typeof f != "symbol" &&
      typeof f != "boolean"
        ? (e.name = "" + _e(f))
        : e.removeAttribute("name");
  }
  function Cn(e, a, t, l, u, o, d, f) {
    if (
      (o != null &&
        typeof o != "function" &&
        typeof o != "symbol" &&
        typeof o != "boolean" &&
        (e.type = o),
      a != null || t != null)
    ) {
      if (!((o !== "submit" && o !== "reset") || a != null)) return;
      (t = t != null ? "" + _e(t) : ""),
        (a = a != null ? "" + _e(a) : t),
        f || a === e.value || (e.value = a),
        (e.defaultValue = a);
    }
    (l = l ?? u),
      (l = typeof l != "function" && typeof l != "symbol" && !!l),
      (e.checked = f ? e.checked : !!l),
      (e.defaultChecked = !!l),
      d != null &&
        typeof d != "function" &&
        typeof d != "symbol" &&
        typeof d != "boolean" &&
        (e.name = d);
  }
  function wf(e, a, t) {
    (a === "number" && Uo(e.ownerDocument) === e) ||
      e.defaultValue === "" + t ||
      (e.defaultValue = "" + t);
  }
  function Kt(e, a, t, l) {
    if (((e = e.options), a)) {
      a = {};
      for (var u = 0; u < t.length; u++) a["$" + t[u]] = !0;
      for (t = 0; t < e.length; t++)
        (u = a.hasOwnProperty("$" + e[t].value)),
          e[t].selected !== u && (e[t].selected = u),
          u && l && (e[t].defaultSelected = !0);
    } else {
      for (t = "" + _e(t), a = null, u = 0; u < e.length; u++) {
        if (e[u].value === t) {
          (e[u].selected = !0), l && (e[u].defaultSelected = !0);
          return;
        }
        a !== null || e[u].disabled || (a = e[u]);
      }
      a !== null && (a.selected = !0);
    }
  }
  function In(e, a, t) {
    if (
      a != null &&
      ((a = "" + _e(a)), a !== e.value && (e.value = a), t == null)
    ) {
      e.defaultValue !== a && (e.defaultValue = a);
      return;
    }
    e.defaultValue = t != null ? "" + _e(t) : "";
  }
  function wn(e, a, t, l) {
    if (a == null) {
      if (l != null) {
        if (t != null) throw Error(L(92));
        if (El(l)) {
          if (1 < l.length) throw Error(L(93));
          l = l[0];
        }
        t = l;
      }
      t == null && (t = ""), (a = t);
    }
    (t = _e(a)),
      (e.defaultValue = t),
      (l = e.textContent),
      l === t && l !== "" && l !== null && (e.value = l);
  }
  function ol(e, a) {
    if (a) {
      var t = e.firstChild;
      if (t && t === e.lastChild && t.nodeType === 3) {
        t.nodeValue = a;
        return;
      }
    }
    e.textContent = a;
  }
  var ug = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Xi(e, a, t) {
    var l = a.indexOf("--") === 0;
    t == null || typeof t == "boolean" || t === ""
      ? l
        ? e.setProperty(a, "")
        : a === "float"
        ? (e.cssFloat = "")
        : (e[a] = "")
      : l
      ? e.setProperty(a, t)
      : typeof t != "number" || t === 0 || ug.has(a)
      ? a === "float"
        ? (e.cssFloat = t)
        : (e[a] = ("" + t).trim())
      : (e[a] = t + "px");
  }
  function An(e, a, t) {
    if (a != null && typeof a != "object") throw Error(L(62));
    if (((e = e.style), t != null)) {
      for (var l in t)
        !t.hasOwnProperty(l) ||
          (a != null && a.hasOwnProperty(l)) ||
          (l.indexOf("--") === 0
            ? e.setProperty(l, "")
            : l === "float"
            ? (e.cssFloat = "")
            : (e[l] = ""));
      for (var u in a)
        (l = a[u]), a.hasOwnProperty(u) && t[u] !== l && Xi(e, u, l);
    } else for (var o in a) a.hasOwnProperty(o) && Xi(e, o, a[o]);
  }
  function hr(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var og = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    dg =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ho(e) {
    return dg.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  var Af = null;
  function xr(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var Ft = null,
    Jt = null;
  function Vi(e) {
    var a = gl(e);
    if (a && (e = a.stateNode)) {
      var t = e[ke] || null;
      e: switch (((e = a.stateNode), a.type)) {
        case "input":
          if (
            (If(
              e,
              t.value,
              t.defaultValue,
              t.defaultValue,
              t.checked,
              t.defaultChecked,
              t.type,
              t.name
            ),
            (a = t.name),
            t.type === "radio" && a != null)
          ) {
            for (t = e; t.parentNode; ) t = t.parentNode;
            for (
              t = t.querySelectorAll(
                'input[name="' + Ye("" + a) + '"][type="radio"]'
              ),
                a = 0;
              a < t.length;
              a++
            ) {
              var l = t[a];
              if (l !== e && l.form === e.form) {
                var u = l[ke] || null;
                if (!u) throw Error(L(90));
                If(
                  l,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (a = 0; a < t.length; a++)
              (l = t[a]), l.form === e.form && yn(l);
          }
          break e;
        case "textarea":
          In(e, t.value, t.defaultValue);
          break e;
        case "select":
          (a = t.value), a != null && Kt(e, !!t.multiple, a, !1);
      }
    }
  }
  var Gd = !1;
  function Mn(e, a, t) {
    if (Gd) return e(a, t);
    Gd = !0;
    try {
      var l = e(a);
      return l;
    } finally {
      if (
        ((Gd = !1),
        (Ft !== null || Jt !== null) &&
          (pd(), Ft && ((a = Ft), (e = Jt), (Jt = Ft = null), Vi(a), e)))
      )
        for (a = 0; a < e.length; a++) Vi(e[a]);
    }
  }
  function eu(e, a) {
    var t = e.stateNode;
    if (t === null) return null;
    var l = t[ke] || null;
    if (l === null) return null;
    t = l[a];
    e: switch (a) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (l = !l.disabled) ||
          ((e = e.type),
          (l = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !l);
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (t && typeof t != "function") throw Error(L(231, a, typeof t));
    return t;
  }
  var Ia = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Mf = !1;
  if (Ia)
    try {
      (Bt = {}),
        Object.defineProperty(Bt, "passive", {
          get: function () {
            Mf = !0;
          },
        }),
        window.addEventListener("test", Bt, Bt),
        window.removeEventListener("test", Bt, Bt);
    } catch {
      Mf = !1;
    }
  var Bt,
    Pa = null,
    Lr = null,
    xo = null;
  function Dn() {
    if (xo) return xo;
    var e,
      a = Lr,
      t = a.length,
      l,
      u = "value" in Pa ? Pa.value : Pa.textContent,
      o = u.length;
    for (e = 0; e < t && a[e] === u[e]; e++);
    var d = t - e;
    for (l = 1; l <= d && a[t - l] === u[o - l]; l++);
    return (xo = u.slice(e, 1 < l ? 1 - l : void 0));
  }
  function Lo(e) {
    var a = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && a === 13 && (e = 13))
        : (e = a),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function ao() {
    return !0;
  }
  function Yi() {
    return !1;
  }
  function Be(e) {
    function a(t, l, u, o, d) {
      (this._reactName = t),
        (this._targetInst = u),
        (this.type = l),
        (this.nativeEvent = o),
        (this.target = d),
        (this.currentTarget = null);
      for (var f in e)
        e.hasOwnProperty(f) && ((t = e[f]), (this[f] = t ? t(o) : o[f]));
      return (
        (this.isDefaultPrevented = (
          o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1
        )
          ? ao
          : Yi),
        (this.isPropagationStopped = Yi),
        this
      );
    }
    return (
      Z(a.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var t = this.nativeEvent;
          t &&
            (t.preventDefault
              ? t.preventDefault()
              : typeof t.returnValue != "unknown" && (t.returnValue = !1),
            (this.isDefaultPrevented = ao));
        },
        stopPropagation: function () {
          var t = this.nativeEvent;
          t &&
            (t.stopPropagation
              ? t.stopPropagation()
              : typeof t.cancelBubble != "unknown" && (t.cancelBubble = !0),
            (this.isPropagationStopped = ao));
        },
        persist: function () {},
        isPersistent: ao,
      }),
      a
    );
  }
  var St = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    od = Be(St),
    Lu = Z({}, St, { view: 0, detail: 0 }),
    fg = Be(Lu),
    _d,
    Xd,
    Dl,
    dd = Z({}, Lu, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: vr,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== Dl &&
              (Dl && e.type === "mousemove"
                ? ((_d = e.screenX - Dl.screenX), (Xd = e.screenY - Dl.screenY))
                : (Xd = _d = 0),
              (Dl = e)),
            _d);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : Xd;
      },
    }),
    Qi = Be(dd),
    rg = Z({}, dd, { dataTransfer: 0 }),
    ig = Be(rg),
    sg = Z({}, Lu, { relatedTarget: 0 }),
    Vd = Be(sg),
    ng = Z({}, St, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    cg = Be(ng),
    mg = Z({}, St, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    pg = Be(mg),
    gg = Z({}, St, { data: 0 }),
    Zi = Be(gg),
    hg = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    xg = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    Lg = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function vg(e) {
    var a = this.nativeEvent;
    return a.getModifierState
      ? a.getModifierState(e)
      : (e = Lg[e])
      ? !!a[e]
      : !1;
  }
  function vr() {
    return vg;
  }
  var bg = Z({}, Lu, {
      key: function (e) {
        if (e.key) {
          var a = hg[e.key] || e.key;
          if (a !== "Unidentified") return a;
        }
        return e.type === "keypress"
          ? ((e = Lo(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
          ? xg[e.keyCode] || "Unidentified"
          : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: vr,
      charCode: function (e) {
        return e.type === "keypress" ? Lo(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? Lo(e)
          : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
      },
    }),
    Sg = Be(bg),
    yg = Z({}, dd, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    ji = Be(yg),
    Cg = Z({}, Lu, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: vr,
    }),
    Ig = Be(Cg),
    wg = Z({}, St, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Ag = Be(wg),
    Mg = Z({}, dd, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
          ? -e.wheelDeltaX
          : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
          ? -e.wheelDelta
          : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Dg = Be(Mg),
    Tg = Z({}, St, { newState: 0, oldState: 0 }),
    kg = Be(Tg),
    Bg = [9, 13, 27, 32],
    br = Ia && "CompositionEvent" in window,
    Hl = null;
  Ia && "documentMode" in document && (Hl = document.documentMode);
  var Rg = Ia && "TextEvent" in window && !Hl,
    Tn = Ia && (!br || (Hl && 8 < Hl && 11 >= Hl)),
    Ki = " ",
    Ji = !1;
  function kn(e, a) {
    switch (e) {
      case "keyup":
        return Bg.indexOf(a.keyCode) !== -1;
      case "keydown":
        return a.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Bn(e) {
    return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
  }
  var Pt = !1;
  function Ug(e, a) {
    switch (e) {
      case "compositionend":
        return Bn(a);
      case "keypress":
        return a.which !== 32 ? null : ((Ji = !0), Ki);
      case "textInput":
        return (e = a.data), e === Ki && Ji ? null : e;
      default:
        return null;
    }
  }
  function qg(e, a) {
    if (Pt)
      return e === "compositionend" || (!br && kn(e, a))
        ? ((e = Dn()), (xo = Lr = Pa = null), (Pt = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(a.ctrlKey || a.altKey || a.metaKey) || (a.ctrlKey && a.altKey)) {
          if (a.char && 1 < a.char.length) return a.char;
          if (a.which) return String.fromCharCode(a.which);
        }
        return null;
      case "compositionend":
        return Tn && a.locale !== "ko" ? null : a.data;
      default:
        return null;
    }
  }
  var Og = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Wi(e) {
    var a = e && e.nodeName && e.nodeName.toLowerCase();
    return a === "input" ? !!Og[e.type] : a === "textarea";
  }
  function Rn(e, a, t, l) {
    Ft ? (Jt ? Jt.push(l) : (Jt = [l])) : (Ft = l),
      (a = Jo(a, "onChange")),
      0 < a.length &&
        ((t = new od("onChange", "change", null, t, l)),
        e.push({ event: t, listeners: a }));
  }
  var Fl = null,
    au = null;
  function Eg(e) {
    Im(e, 0);
  }
  function fd(e) {
    var a = zl(e);
    if (yn(a)) return e;
  }
  function $i(e, a) {
    if (e === "change") return a;
  }
  var Un = !1;
  Ia &&
    (Ia
      ? ((lo = "oninput" in document),
        lo ||
          ((Yd = document.createElement("div")),
          Yd.setAttribute("oninput", "return;"),
          (lo = typeof Yd.oninput == "function")),
        (to = lo))
      : (to = !1),
    (Un = to && (!document.documentMode || 9 < document.documentMode)));
  var to, lo, Yd;
  function es() {
    Fl && (Fl.detachEvent("onpropertychange", qn), (au = Fl = null));
  }
  function qn(e) {
    if (e.propertyName === "value" && fd(au)) {
      var a = [];
      Rn(a, au, e, xr(e)), Mn(Eg, a);
    }
  }
  function zg(e, a, t) {
    e === "focusin"
      ? (es(), (Fl = a), (au = t), Fl.attachEvent("onpropertychange", qn))
      : e === "focusout" && es();
  }
  function Ng(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return fd(au);
  }
  function Hg(e, a) {
    if (e === "click") return fd(a);
  }
  function Fg(e, a) {
    if (e === "input" || e === "change") return fd(a);
  }
  function Pg(e, a) {
    return (e === a && (e !== 0 || 1 / e === 1 / a)) || (e !== e && a !== a);
  }
  var Fe = typeof Object.is == "function" ? Object.is : Pg;
  function tu(e, a) {
    if (Fe(e, a)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof a != "object" ||
      a === null
    )
      return !1;
    var t = Object.keys(e),
      l = Object.keys(a);
    if (t.length !== l.length) return !1;
    for (l = 0; l < t.length; l++) {
      var u = t[l];
      if (!yf.call(a, u) || !Fe(e[u], a[u])) return !1;
    }
    return !0;
  }
  function as(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ts(e, a) {
    var t = as(e);
    e = 0;
    for (var l; t; ) {
      if (t.nodeType === 3) {
        if (((l = e + t.textContent.length), e <= a && l >= a))
          return { node: t, offset: a - e };
        e = l;
      }
      e: {
        for (; t; ) {
          if (t.nextSibling) {
            t = t.nextSibling;
            break e;
          }
          t = t.parentNode;
        }
        t = void 0;
      }
      t = as(t);
    }
  }
  function On(e, a) {
    return e && a
      ? e === a
        ? !0
        : e && e.nodeType === 3
        ? !1
        : a && a.nodeType === 3
        ? On(e, a.parentNode)
        : "contains" in e
        ? e.contains(a)
        : e.compareDocumentPosition
        ? !!(e.compareDocumentPosition(a) & 16)
        : !1
      : !1;
  }
  function En(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var a = Uo(e.document); a instanceof e.HTMLIFrameElement; ) {
      try {
        var t = typeof a.contentWindow.location.href == "string";
      } catch {
        t = !1;
      }
      if (t) e = a.contentWindow;
      else break;
      a = Uo(e.document);
    }
    return a;
  }
  function Sr(e) {
    var a = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      a &&
      ((a === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        a === "textarea" ||
        e.contentEditable === "true")
    );
  }
  var Gg = Ia && "documentMode" in document && 11 >= document.documentMode,
    Gt = null,
    Df = null,
    Pl = null,
    Tf = !1;
  function ls(e, a, t) {
    var l =
      t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
    Tf ||
      Gt == null ||
      Gt !== Uo(l) ||
      ((l = Gt),
      "selectionStart" in l && Sr(l)
        ? (l = { start: l.selectionStart, end: l.selectionEnd })
        : ((l = (
            (l.ownerDocument && l.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (l = {
            anchorNode: l.anchorNode,
            anchorOffset: l.anchorOffset,
            focusNode: l.focusNode,
            focusOffset: l.focusOffset,
          })),
      (Pl && tu(Pl, l)) ||
        ((Pl = l),
        (l = Jo(Df, "onSelect")),
        0 < l.length &&
          ((a = new od("onSelect", "select", null, a, t)),
          e.push({ event: a, listeners: l }),
          (a.target = Gt))));
  }
  function ot(e, a) {
    var t = {};
    return (
      (t[e.toLowerCase()] = a.toLowerCase()),
      (t["Webkit" + e] = "webkit" + a),
      (t["Moz" + e] = "moz" + a),
      t
    );
  }
  var _t = {
      animationend: ot("Animation", "AnimationEnd"),
      animationiteration: ot("Animation", "AnimationIteration"),
      animationstart: ot("Animation", "AnimationStart"),
      transitionrun: ot("Transition", "TransitionRun"),
      transitionstart: ot("Transition", "TransitionStart"),
      transitioncancel: ot("Transition", "TransitionCancel"),
      transitionend: ot("Transition", "TransitionEnd"),
    },
    Qd = {},
    zn = {};
  Ia &&
    ((zn = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete _t.animationend.animation,
      delete _t.animationiteration.animation,
      delete _t.animationstart.animation),
    "TransitionEvent" in window || delete _t.transitionend.transition);
  function yt(e) {
    if (Qd[e]) return Qd[e];
    if (!_t[e]) return e;
    var a = _t[e],
      t;
    for (t in a) if (a.hasOwnProperty(t) && t in zn) return (Qd[e] = a[t]);
    return e;
  }
  var Nn = yt("animationend"),
    Hn = yt("animationiteration"),
    Fn = yt("animationstart"),
    _g = yt("transitionrun"),
    Xg = yt("transitionstart"),
    Vg = yt("transitioncancel"),
    Pn = yt("transitionend"),
    Gn = new Map(),
    kf =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
  kf.push("scrollEnd");
  function ea(e, a) {
    Gn.set(e, a), bt(a, [e]);
  }
  var us = new WeakMap();
  function Qe(e, a) {
    if (typeof e == "object" && e !== null) {
      var t = us.get(e);
      return t !== void 0
        ? t
        : ((a = { value: e, source: a, stack: _i(a) }), us.set(e, a), a);
    }
    return { value: e, source: a, stack: _i(a) };
  }
  var Ge = [],
    Xt = 0,
    yr = 0;
  function rd() {
    for (var e = Xt, a = (yr = Xt = 0); a < e; ) {
      var t = Ge[a];
      Ge[a++] = null;
      var l = Ge[a];
      Ge[a++] = null;
      var u = Ge[a];
      Ge[a++] = null;
      var o = Ge[a];
      if (((Ge[a++] = null), l !== null && u !== null)) {
        var d = l.pending;
        d === null ? (u.next = u) : ((u.next = d.next), (d.next = u)),
          (l.pending = u);
      }
      o !== 0 && _n(t, u, o);
    }
  }
  function id(e, a, t, l) {
    (Ge[Xt++] = e),
      (Ge[Xt++] = a),
      (Ge[Xt++] = t),
      (Ge[Xt++] = l),
      (yr |= l),
      (e.lanes |= l),
      (e = e.alternate),
      e !== null && (e.lanes |= l);
  }
  function Cr(e, a, t, l) {
    return id(e, a, t, l), qo(e);
  }
  function hl(e, a) {
    return id(e, null, null, a), qo(e);
  }
  function _n(e, a, t) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t);
    for (var u = !1, o = e.return; o !== null; )
      (o.childLanes |= t),
        (l = o.alternate),
        l !== null && (l.childLanes |= t),
        o.tag === 22 &&
          ((e = o.stateNode), e === null || e._visibility & 1 || (u = !0)),
        (e = o),
        (o = o.return);
    return e.tag === 3
      ? ((o = e.stateNode),
        u &&
          a !== null &&
          ((u = 31 - ze(t)),
          (e = o.hiddenUpdates),
          (l = e[u]),
          l === null ? (e[u] = [a]) : l.push(a),
          (a.lane = t | 536870912)),
        o)
      : null;
  }
  function qo(e) {
    if (50 < Jl) throw ((Jl = 0), (Jf = null), Error(L(185)));
    for (var a = e.return; a !== null; ) (e = a), (a = e.return);
    return e.tag === 3 ? e.stateNode : null;
  }
  var Vt = {};
  function Yg(e, a, t, l) {
    (this.tag = e),
      (this.key = t),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = a),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = l),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function Oe(e, a, t, l) {
    return new Yg(e, a, t, l);
  }
  function Ir(e) {
    return (e = e.prototype), !(!e || !e.isReactComponent);
  }
  function ya(e, a) {
    var t = e.alternate;
    return (
      t === null
        ? ((t = Oe(e.tag, a, e.key, e.mode)),
          (t.elementType = e.elementType),
          (t.type = e.type),
          (t.stateNode = e.stateNode),
          (t.alternate = e),
          (e.alternate = t))
        : ((t.pendingProps = a),
          (t.type = e.type),
          (t.flags = 0),
          (t.subtreeFlags = 0),
          (t.deletions = null)),
      (t.flags = e.flags & 65011712),
      (t.childLanes = e.childLanes),
      (t.lanes = e.lanes),
      (t.child = e.child),
      (t.memoizedProps = e.memoizedProps),
      (t.memoizedState = e.memoizedState),
      (t.updateQueue = e.updateQueue),
      (a = e.dependencies),
      (t.dependencies =
        a === null ? null : { lanes: a.lanes, firstContext: a.firstContext }),
      (t.sibling = e.sibling),
      (t.index = e.index),
      (t.ref = e.ref),
      (t.refCleanup = e.refCleanup),
      t
    );
  }
  function Xn(e, a) {
    e.flags &= 65011714;
    var t = e.alternate;
    return (
      t === null
        ? ((e.childLanes = 0),
          (e.lanes = a),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = t.childLanes),
          (e.lanes = t.lanes),
          (e.child = t.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = t.memoizedProps),
          (e.memoizedState = t.memoizedState),
          (e.updateQueue = t.updateQueue),
          (e.type = t.type),
          (a = t.dependencies),
          (e.dependencies =
            a === null
              ? null
              : { lanes: a.lanes, firstContext: a.firstContext })),
      e
    );
  }
  function vo(e, a, t, l, u, o) {
    var d = 0;
    if (((l = e), typeof e == "function")) Ir(e) && (d = 1);
    else if (typeof e == "string")
      d = Yh(e, t, da.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
        ? 27
        : 5;
    else
      e: switch (e) {
        case Lf:
          return (e = Oe(31, t, a, u)), (e.elementType = Lf), (e.lanes = o), e;
        case zt:
          return st(t.children, u, o, a);
        case rn:
          (d = 8), (u |= 24);
          break;
        case gf:
          return (
            (e = Oe(12, t, a, u | 2)), (e.elementType = gf), (e.lanes = o), e
          );
        case hf:
          return (e = Oe(13, t, a, u)), (e.elementType = hf), (e.lanes = o), e;
        case xf:
          return (e = Oe(19, t, a, u)), (e.elementType = xf), (e.lanes = o), e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case Ep:
              case xa:
                d = 10;
                break e;
              case sn:
                d = 9;
                break e;
              case sr:
                d = 11;
                break e;
              case nr:
                d = 14;
                break e;
              case qa:
                (d = 16), (l = null);
                break e;
            }
          (d = 29),
            (t = Error(L(130, e === null ? "null" : typeof e, ""))),
            (l = null);
      }
    return (
      (a = Oe(d, t, a, u)), (a.elementType = e), (a.type = l), (a.lanes = o), a
    );
  }
  function st(e, a, t, l) {
    return (e = Oe(7, e, l, a)), (e.lanes = t), e;
  }
  function Zd(e, a, t) {
    return (e = Oe(6, e, null, a)), (e.lanes = t), e;
  }
  function jd(e, a, t) {
    return (
      (a = Oe(4, e.children !== null ? e.children : [], e.key, a)),
      (a.lanes = t),
      (a.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      a
    );
  }
  var Yt = [],
    Qt = 0,
    Oo = null,
    Eo = 0,
    Xe = [],
    Ve = 0,
    nt = null,
    La = 1,
    va = "";
  function ft(e, a) {
    (Yt[Qt++] = Eo), (Yt[Qt++] = Oo), (Oo = e), (Eo = a);
  }
  function Vn(e, a, t) {
    (Xe[Ve++] = La), (Xe[Ve++] = va), (Xe[Ve++] = nt), (nt = e);
    var l = La;
    e = va;
    var u = 32 - ze(l) - 1;
    (l &= ~(1 << u)), (t += 1);
    var o = 32 - ze(a) + u;
    if (30 < o) {
      var d = u - (u % 5);
      (o = (l & ((1 << d) - 1)).toString(32)),
        (l >>= d),
        (u -= d),
        (La = (1 << (32 - ze(a) + u)) | (t << u) | l),
        (va = o + e);
    } else (La = (1 << o) | (t << u) | l), (va = e);
  }
  function wr(e) {
    e.return !== null && (ft(e, 1), Vn(e, 1, 0));
  }
  function Ar(e) {
    for (; e === Oo; )
      (Oo = Yt[--Qt]), (Yt[Qt] = null), (Eo = Yt[--Qt]), (Yt[Qt] = null);
    for (; e === nt; )
      (nt = Xe[--Ve]),
        (Xe[Ve] = null),
        (va = Xe[--Ve]),
        (Xe[Ve] = null),
        (La = Xe[--Ve]),
        (Xe[Ve] = null);
  }
  var Ae = null,
    ee = null,
    z = !1,
    ct = null,
    ua = !1,
    Bf = Error(L(519));
  function ht(e) {
    var a = Error(L(418, ""));
    throw (lu(Qe(a, e)), Bf);
  }
  function os(e) {
    var a = e.stateNode,
      t = e.type,
      l = e.memoizedProps;
    switch (((a[ye] = e), (a[ke] = l), t)) {
      case "dialog":
        U("cancel", a), U("close", a);
        break;
      case "iframe":
      case "object":
      case "embed":
        U("load", a);
        break;
      case "video":
      case "audio":
        for (t = 0; t < du.length; t++) U(du[t], a);
        break;
      case "source":
        U("error", a);
        break;
      case "img":
      case "image":
      case "link":
        U("error", a), U("load", a);
        break;
      case "details":
        U("toggle", a);
        break;
      case "input":
        U("invalid", a),
          Cn(
            a,
            l.value,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name,
            !0
          ),
          Ro(a);
        break;
      case "select":
        U("invalid", a);
        break;
      case "textarea":
        U("invalid", a), wn(a, l.value, l.defaultValue, l.children), Ro(a);
    }
    (t = l.children),
      (typeof t != "string" && typeof t != "number" && typeof t != "bigint") ||
      a.textContent === "" + t ||
      l.suppressHydrationWarning === !0 ||
      Am(a.textContent, t)
        ? (l.popover != null && (U("beforetoggle", a), U("toggle", a)),
          l.onScroll != null && U("scroll", a),
          l.onScrollEnd != null && U("scrollend", a),
          l.onClick != null && (a.onclick = xd),
          (a = !0))
        : (a = !1),
      a || ht(e);
  }
  function ds(e) {
    for (Ae = e.return; Ae; )
      switch (Ae.tag) {
        case 5:
        case 13:
          ua = !1;
          return;
        case 27:
        case 3:
          ua = !0;
          return;
        default:
          Ae = Ae.return;
      }
  }
  function Tl(e) {
    if (e !== Ae) return !1;
    if (!z) return ds(e), (z = !0), !1;
    var a = e.tag,
      t;
    if (
      ((t = a !== 3 && a !== 27) &&
        ((t = a === 5) &&
          ((t = e.type),
          (t =
            !(t !== "form" && t !== "button") || lr(e.type, e.memoizedProps))),
        (t = !t)),
      t && ee && ht(e),
      ds(e),
      a === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(L(317));
      e: {
        for (e = e.nextSibling, a = 0; e; ) {
          if (e.nodeType === 8)
            if (((t = e.data), t === "/$")) {
              if (a === 0) {
                ee = $e(e.nextSibling);
                break e;
              }
              a--;
            } else (t !== "$" && t !== "$!" && t !== "$?") || a++;
          e = e.nextSibling;
        }
        ee = null;
      }
    } else
      a === 27
        ? ((a = ee), tt(e.type) ? ((e = dr), (dr = null), (ee = e)) : (ee = a))
        : (ee = Ae ? $e(e.stateNode.nextSibling) : null);
    return !0;
  }
  function vu() {
    (ee = Ae = null), (z = !1);
  }
  function fs() {
    var e = ct;
    return (
      e !== null &&
        (Te === null ? (Te = e) : Te.push.apply(Te, e), (ct = null)),
      e
    );
  }
  function lu(e) {
    ct === null ? (ct = [e]) : ct.push(e);
  }
  var Rf = ia(null),
    Ct = null,
    ba = null;
  function Ea(e, a, t) {
    W(Rf, a._currentValue), (a._currentValue = t);
  }
  function Ca(e) {
    (e._currentValue = Rf.current), he(Rf);
  }
  function Uf(e, a, t) {
    for (; e !== null; ) {
      var l = e.alternate;
      if (
        ((e.childLanes & a) !== a
          ? ((e.childLanes |= a), l !== null && (l.childLanes |= a))
          : l !== null && (l.childLanes & a) !== a && (l.childLanes |= a),
        e === t)
      )
        break;
      e = e.return;
    }
  }
  function qf(e, a, t, l) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var o = u.dependencies;
      if (o !== null) {
        var d = u.child;
        o = o.firstContext;
        e: for (; o !== null; ) {
          var f = o;
          o = u;
          for (var r = 0; r < a.length; r++)
            if (f.context === a[r]) {
              (o.lanes |= t),
                (f = o.alternate),
                f !== null && (f.lanes |= t),
                Uf(o.return, t, e),
                l || (d = null);
              break e;
            }
          o = f.next;
        }
      } else if (u.tag === 18) {
        if (((d = u.return), d === null)) throw Error(L(341));
        (d.lanes |= t),
          (o = d.alternate),
          o !== null && (o.lanes |= t),
          Uf(d, t, e),
          (d = null);
      } else d = u.child;
      if (d !== null) d.return = u;
      else
        for (d = u; d !== null; ) {
          if (d === e) {
            d = null;
            break;
          }
          if (((u = d.sibling), u !== null)) {
            (u.return = d.return), (d = u);
            break;
          }
          d = d.return;
        }
      u = d;
    }
  }
  function bu(e, a, t, l) {
    e = null;
    for (var u = a, o = !1; u !== null; ) {
      if (!o) {
        if ((u.flags & 524288) !== 0) o = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var d = u.alternate;
        if (d === null) throw Error(L(387));
        if (((d = d.memoizedProps), d !== null)) {
          var f = u.type;
          Fe(u.pendingProps.value, d.value) ||
            (e !== null ? e.push(f) : (e = [f]));
        }
      } else if (u === Do.current) {
        if (((d = u.alternate), d === null)) throw Error(L(387));
        d.memoizedState.memoizedState !== u.memoizedState.memoizedState &&
          (e !== null ? e.push(iu) : (e = [iu]));
      }
      u = u.return;
    }
    e !== null && qf(a, e, t, l), (a.flags |= 262144);
  }
  function zo(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Fe(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function xt(e) {
    (Ct = e),
      (ba = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null);
  }
  function Ce(e) {
    return Yn(Ct, e);
  }
  function uo(e, a) {
    return Ct === null && xt(e), Yn(e, a);
  }
  function Yn(e, a) {
    var t = a._currentValue;
    if (((a = { context: a, memoizedValue: t, next: null }), ba === null)) {
      if (e === null) throw Error(L(308));
      (ba = a),
        (e.dependencies = { lanes: 0, firstContext: a }),
        (e.flags |= 524288);
    } else ba = ba.next = a;
    return t;
  }
  var Qg =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var e = [],
              a = (this.signal = {
                aborted: !1,
                addEventListener: function (t, l) {
                  e.push(l);
                },
              });
            this.abort = function () {
              (a.aborted = !0),
                e.forEach(function (t) {
                  return t();
                });
            };
          },
    Zg = ne.unstable_scheduleCallback,
    jg = ne.unstable_NormalPriority,
    ie = {
      $$typeof: xa,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function Mr() {
    return { controller: new Qg(), data: new Map(), refCount: 0 };
  }
  function Su(e) {
    e.refCount--,
      e.refCount === 0 &&
        Zg(jg, function () {
          e.controller.abort();
        });
  }
  var Gl = null,
    Of = 0,
    dl = 0,
    Wt = null;
  function Kg(e, a) {
    if (Gl === null) {
      var t = (Gl = []);
      (Of = 0),
        (dl = Kr()),
        (Wt = {
          status: "pending",
          value: void 0,
          then: function (l) {
            t.push(l);
          },
        });
    }
    return Of++, a.then(rs, rs), a;
  }
  function rs() {
    if (--Of === 0 && Gl !== null) {
      Wt !== null && (Wt.status = "fulfilled");
      var e = Gl;
      (Gl = null), (dl = 0), (Wt = null);
      for (var a = 0; a < e.length; a++) (0, e[a])();
    }
  }
  function Jg(e, a) {
    var t = [],
      l = {
        status: "pending",
        value: null,
        reason: null,
        then: function (u) {
          t.push(u);
        },
      };
    return (
      e.then(
        function () {
          (l.status = "fulfilled"), (l.value = a);
          for (var u = 0; u < t.length; u++) (0, t[u])(a);
        },
        function (u) {
          for (l.status = "rejected", l.reason = u, u = 0; u < t.length; u++)
            (0, t[u])(void 0);
        }
      ),
      l
    );
  }
  var is = A.S;
  A.S = function (e, a) {
    typeof a == "object" &&
      a !== null &&
      typeof a.then == "function" &&
      Kg(e, a),
      is !== null && is(e, a);
  };
  var mt = ia(null);
  function Dr() {
    var e = mt.current;
    return e !== null ? e : Y.pooledCache;
  }
  function bo(e, a) {
    a === null ? W(mt, mt.current) : W(mt, a.pool);
  }
  function Qn() {
    var e = Dr();
    return e === null ? null : { parent: ie._currentValue, pool: e };
  }
  var yu = Error(L(460)),
    Zn = Error(L(474)),
    sd = Error(L(542)),
    Ef = { then: function () {} };
  function ss(e) {
    return (e = e.status), e === "fulfilled" || e === "rejected";
  }
  function oo() {}
  function jn(e, a, t) {
    switch (
      ((t = e[t]),
      t === void 0 ? e.push(a) : t !== a && (a.then(oo, oo), (a = t)),
      a.status)
    ) {
      case "fulfilled":
        return a.value;
      case "rejected":
        throw ((e = a.reason), cs(e), e);
      default:
        if (typeof a.status == "string") a.then(oo, oo);
        else {
          if (((e = Y), e !== null && 100 < e.shellSuspendCounter))
            throw Error(L(482));
          (e = a),
            (e.status = "pending"),
            e.then(
              function (l) {
                if (a.status === "pending") {
                  var u = a;
                  (u.status = "fulfilled"), (u.value = l);
                }
              },
              function (l) {
                if (a.status === "pending") {
                  var u = a;
                  (u.status = "rejected"), (u.reason = l);
                }
              }
            );
        }
        switch (a.status) {
          case "fulfilled":
            return a.value;
          case "rejected":
            throw ((e = a.reason), cs(e), e);
        }
        throw ((_l = a), yu);
    }
  }
  var _l = null;
  function ns() {
    if (_l === null) throw Error(L(459));
    var e = _l;
    return (_l = null), e;
  }
  function cs(e) {
    if (e === yu || e === sd) throw Error(L(483));
  }
  var Oa = !1;
  function Tr(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function zf(e, a) {
    (e = e.updateQueue),
      a.updateQueue === e &&
        (a.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null,
        });
  }
  function Va(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Ya(e, a, t) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (((l = l.shared), (F & 2) !== 0)) {
      var u = l.pending;
      return (
        u === null ? (a.next = a) : ((a.next = u.next), (u.next = a)),
        (l.pending = a),
        (a = qo(e)),
        _n(e, null, t),
        a
      );
    }
    return id(e, l, a, t), qo(e);
  }
  function Xl(e, a, t) {
    if (
      ((a = a.updateQueue), a !== null && ((a = a.shared), (t & 4194048) !== 0))
    ) {
      var l = a.lanes;
      (l &= e.pendingLanes), (t |= l), (a.lanes = t), xn(e, t);
    }
  }
  function Kd(e, a) {
    var t = e.updateQueue,
      l = e.alternate;
    if (l !== null && ((l = l.updateQueue), t === l)) {
      var u = null,
        o = null;
      if (((t = t.firstBaseUpdate), t !== null)) {
        do {
          var d = {
            lane: t.lane,
            tag: t.tag,
            payload: t.payload,
            callback: null,
            next: null,
          };
          o === null ? (u = o = d) : (o = o.next = d), (t = t.next);
        } while (t !== null);
        o === null ? (u = o = a) : (o = o.next = a);
      } else u = o = a;
      (t = {
        baseState: l.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: o,
        shared: l.shared,
        callbacks: l.callbacks,
      }),
        (e.updateQueue = t);
      return;
    }
    (e = t.lastBaseUpdate),
      e === null ? (t.firstBaseUpdate = a) : (e.next = a),
      (t.lastBaseUpdate = a);
  }
  var Nf = !1;
  function Vl() {
    if (Nf) {
      var e = Wt;
      if (e !== null) throw e;
    }
  }
  function Yl(e, a, t, l) {
    Nf = !1;
    var u = e.updateQueue;
    Oa = !1;
    var o = u.firstBaseUpdate,
      d = u.lastBaseUpdate,
      f = u.shared.pending;
    if (f !== null) {
      u.shared.pending = null;
      var r = f,
        n = r.next;
      (r.next = null), d === null ? (o = n) : (d.next = n), (d = r);
      var g = e.alternate;
      g !== null &&
        ((g = g.updateQueue),
        (f = g.lastBaseUpdate),
        f !== d &&
          (f === null ? (g.firstBaseUpdate = n) : (f.next = n),
          (g.lastBaseUpdate = r)));
    }
    if (o !== null) {
      var x = u.baseState;
      (d = 0), (g = n = r = null), (f = o);
      do {
        var m = f.lane & -536870913,
          p = m !== f.lane;
        if (p ? (O & m) === m : (l & m) === m) {
          m !== 0 && m === dl && (Nf = !0),
            g !== null &&
              (g = g.next =
                {
                  lane: 0,
                  tag: f.tag,
                  payload: f.payload,
                  callback: null,
                  next: null,
                });
          e: {
            var w = e,
              S = f;
            m = a;
            var P = t;
            switch (S.tag) {
              case 1:
                if (((w = S.payload), typeof w == "function")) {
                  x = w.call(P, x, m);
                  break e;
                }
                x = w;
                break e;
              case 3:
                w.flags = (w.flags & -65537) | 128;
              case 0:
                if (
                  ((w = S.payload),
                  (m = typeof w == "function" ? w.call(P, x, m) : w),
                  m == null)
                )
                  break e;
                x = Z({}, x, m);
                break e;
              case 2:
                Oa = !0;
            }
          }
          (m = f.callback),
            m !== null &&
              ((e.flags |= 64),
              p && (e.flags |= 8192),
              (p = u.callbacks),
              p === null ? (u.callbacks = [m]) : p.push(m));
        } else
          (p = {
            lane: m,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null,
          }),
            g === null ? ((n = g = p), (r = x)) : (g = g.next = p),
            (d |= m);
        if (((f = f.next), f === null)) {
          if (((f = u.shared.pending), f === null)) break;
          (p = f),
            (f = p.next),
            (p.next = null),
            (u.lastBaseUpdate = p),
            (u.shared.pending = null);
        }
      } while (!0);
      g === null && (r = x),
        (u.baseState = r),
        (u.firstBaseUpdate = n),
        (u.lastBaseUpdate = g),
        o === null && (u.shared.lanes = 0),
        (et |= d),
        (e.lanes = d),
        (e.memoizedState = x);
    }
  }
  function Kn(e, a) {
    if (typeof e != "function") throw Error(L(191, e));
    e.call(a);
  }
  function Jn(e, a) {
    var t = e.callbacks;
    if (t !== null)
      for (e.callbacks = null, e = 0; e < t.length; e++) Kn(t[e], a);
  }
  var fl = ia(null),
    No = ia(0);
  function ms(e, a) {
    (e = Ma), W(No, e), W(fl, a), (Ma = e | a.baseLanes);
  }
  function Hf() {
    W(No, Ma), W(fl, fl.current);
  }
  function kr() {
    (Ma = No.current), he(fl), he(No);
  }
  var Wa = 0,
    B = null,
    _ = null,
    fe = null,
    Ho = !1,
    $t = !1,
    Lt = !1,
    Fo = 0,
    uu = 0,
    el = null,
    Wg = 0;
  function le() {
    throw Error(L(321));
  }
  function Br(e, a) {
    if (a === null) return !1;
    for (var t = 0; t < a.length && t < e.length; t++)
      if (!Fe(e[t], a[t])) return !1;
    return !0;
  }
  function Rr(e, a, t, l, u, o) {
    return (
      (Wa = o),
      (B = a),
      (a.memoizedState = null),
      (a.updateQueue = null),
      (a.lanes = 0),
      (A.H = e === null || e.memoizedState === null ? Dc : Tc),
      (Lt = !1),
      (o = t(l, u)),
      (Lt = !1),
      $t && (o = $n(a, t, l, u)),
      Wn(e),
      o
    );
  }
  function Wn(e) {
    A.H = Po;
    var a = _ !== null && _.next !== null;
    if (((Wa = 0), (fe = _ = B = null), (Ho = !1), (uu = 0), (el = null), a))
      throw Error(L(300));
    e === null ||
      ge ||
      ((e = e.dependencies), e !== null && zo(e) && (ge = !0));
  }
  function $n(e, a, t, l) {
    B = e;
    var u = 0;
    do {
      if (($t && (el = null), (uu = 0), ($t = !1), 25 <= u))
        throw Error(L(301));
      if (((u += 1), (fe = _ = null), e.updateQueue != null)) {
        var o = e.updateQueue;
        (o.lastEffect = null),
          (o.events = null),
          (o.stores = null),
          o.memoCache != null && (o.memoCache.index = 0);
      }
      (A.H = oh), (o = a(t, l));
    } while ($t);
    return o;
  }
  function $g() {
    var e = A.H,
      a = e.useState()[0];
    return (
      (a = typeof a.then == "function" ? Cu(a) : a),
      (e = e.useState()[0]),
      (_ !== null ? _.memoizedState : null) !== e && (B.flags |= 1024),
      a
    );
  }
  function Ur() {
    var e = Fo !== 0;
    return (Fo = 0), e;
  }
  function qr(e, a, t) {
    (a.updateQueue = e.updateQueue), (a.flags &= -2053), (e.lanes &= ~t);
  }
  function Or(e) {
    if (Ho) {
      for (e = e.memoizedState; e !== null; ) {
        var a = e.queue;
        a !== null && (a.pending = null), (e = e.next);
      }
      Ho = !1;
    }
    (Wa = 0), (fe = _ = B = null), ($t = !1), (uu = Fo = 0), (el = null);
  }
  function Me() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return fe === null ? (B.memoizedState = fe = e) : (fe = fe.next = e), fe;
  }
  function re() {
    if (_ === null) {
      var e = B.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = _.next;
    var a = fe === null ? B.memoizedState : fe.next;
    if (a !== null) (fe = a), (_ = e);
    else {
      if (e === null)
        throw B.alternate === null ? Error(L(467)) : Error(L(310));
      (_ = e),
        (e = {
          memoizedState: _.memoizedState,
          baseState: _.baseState,
          baseQueue: _.baseQueue,
          queue: _.queue,
          next: null,
        }),
        fe === null ? (B.memoizedState = fe = e) : (fe = fe.next = e);
    }
    return fe;
  }
  function Er() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Cu(e) {
    var a = uu;
    return (
      (uu += 1),
      el === null && (el = []),
      (e = jn(el, e, a)),
      (a = B),
      (fe === null ? a.memoizedState : fe.next) === null &&
        ((a = a.alternate),
        (A.H = a === null || a.memoizedState === null ? Dc : Tc)),
      e
    );
  }
  function nd(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Cu(e);
      if (e.$$typeof === xa) return Ce(e);
    }
    throw Error(L(438, String(e)));
  }
  function zr(e) {
    var a = null,
      t = B.updateQueue;
    if ((t !== null && (a = t.memoCache), a == null)) {
      var l = B.alternate;
      l !== null &&
        ((l = l.updateQueue),
        l !== null &&
          ((l = l.memoCache),
          l != null &&
            (a = {
              data: l.data.map(function (u) {
                return u.slice();
              }),
              index: 0,
            })));
    }
    if (
      (a == null && (a = { data: [], index: 0 }),
      t === null && ((t = Er()), (B.updateQueue = t)),
      (t.memoCache = a),
      (t = a.data[a.index]),
      t === void 0)
    )
      for (t = a.data[a.index] = Array(e), l = 0; l < e; l++) t[l] = zp;
    return a.index++, t;
  }
  function wa(e, a) {
    return typeof a == "function" ? a(e) : a;
  }
  function So(e) {
    var a = re();
    return Nr(a, _, e);
  }
  function Nr(e, a, t) {
    var l = e.queue;
    if (l === null) throw Error(L(311));
    l.lastRenderedReducer = t;
    var u = e.baseQueue,
      o = l.pending;
    if (o !== null) {
      if (u !== null) {
        var d = u.next;
        (u.next = o.next), (o.next = d);
      }
      (a.baseQueue = u = o), (l.pending = null);
    }
    if (((o = e.baseState), u === null)) e.memoizedState = o;
    else {
      a = u.next;
      var f = (d = null),
        r = null,
        n = a,
        g = !1;
      do {
        var x = n.lane & -536870913;
        if (x !== n.lane ? (O & x) === x : (Wa & x) === x) {
          var m = n.revertLane;
          if (m === 0)
            r !== null &&
              (r = r.next =
                {
                  lane: 0,
                  revertLane: 0,
                  action: n.action,
                  hasEagerState: n.hasEagerState,
                  eagerState: n.eagerState,
                  next: null,
                }),
              x === dl && (g = !0);
          else if ((Wa & m) === m) {
            (n = n.next), m === dl && (g = !0);
            continue;
          } else
            (x = {
              lane: 0,
              revertLane: n.revertLane,
              action: n.action,
              hasEagerState: n.hasEagerState,
              eagerState: n.eagerState,
              next: null,
            }),
              r === null ? ((f = r = x), (d = o)) : (r = r.next = x),
              (B.lanes |= m),
              (et |= m);
          (x = n.action),
            Lt && t(o, x),
            (o = n.hasEagerState ? n.eagerState : t(o, x));
        } else
          (m = {
            lane: x,
            revertLane: n.revertLane,
            action: n.action,
            hasEagerState: n.hasEagerState,
            eagerState: n.eagerState,
            next: null,
          }),
            r === null ? ((f = r = m), (d = o)) : (r = r.next = m),
            (B.lanes |= x),
            (et |= x);
        n = n.next;
      } while (n !== null && n !== a);
      if (
        (r === null ? (d = o) : (r.next = f),
        !Fe(o, e.memoizedState) && ((ge = !0), g && ((t = Wt), t !== null)))
      )
        throw t;
      (e.memoizedState = o),
        (e.baseState = d),
        (e.baseQueue = r),
        (l.lastRenderedState = o);
    }
    return u === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function Jd(e) {
    var a = re(),
      t = a.queue;
    if (t === null) throw Error(L(311));
    t.lastRenderedReducer = e;
    var l = t.dispatch,
      u = t.pending,
      o = a.memoizedState;
    if (u !== null) {
      t.pending = null;
      var d = (u = u.next);
      do (o = e(o, d.action)), (d = d.next);
      while (d !== u);
      Fe(o, a.memoizedState) || (ge = !0),
        (a.memoizedState = o),
        a.baseQueue === null && (a.baseState = o),
        (t.lastRenderedState = o);
    }
    return [o, l];
  }
  function ec(e, a, t) {
    var l = B,
      u = re(),
      o = z;
    if (o) {
      if (t === void 0) throw Error(L(407));
      t = t();
    } else t = a();
    var d = !Fe((_ || u).memoizedState, t);
    d && ((u.memoizedState = t), (ge = !0)), (u = u.queue);
    var f = lc.bind(null, l, u, e);
    if (
      (Iu(2048, 8, f, [e]),
      u.getSnapshot !== a || d || (fe !== null && fe.memoizedState.tag & 1))
    ) {
      if (
        ((l.flags |= 2048),
        rl(9, cd(), tc.bind(null, l, u, t, a), null),
        Y === null)
      )
        throw Error(L(349));
      o || (Wa & 124) !== 0 || ac(l, a, t);
    }
    return t;
  }
  function ac(e, a, t) {
    (e.flags |= 16384),
      (e = { getSnapshot: a, value: t }),
      (a = B.updateQueue),
      a === null
        ? ((a = Er()), (B.updateQueue = a), (a.stores = [e]))
        : ((t = a.stores), t === null ? (a.stores = [e]) : t.push(e));
  }
  function tc(e, a, t, l) {
    (a.value = t), (a.getSnapshot = l), uc(a) && oc(e);
  }
  function lc(e, a, t) {
    return t(function () {
      uc(a) && oc(e);
    });
  }
  function uc(e) {
    var a = e.getSnapshot;
    e = e.value;
    try {
      var t = a();
      return !Fe(e, t);
    } catch {
      return !0;
    }
  }
  function oc(e) {
    var a = hl(e, 2);
    a !== null && He(a, e, 2);
  }
  function Ff(e) {
    var a = Me();
    if (typeof e == "function") {
      var t = e;
      if (((e = t()), Lt)) {
        Fa(!0);
        try {
          t();
        } finally {
          Fa(!1);
        }
      }
    }
    return (
      (a.memoizedState = a.baseState = e),
      (a.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: wa,
        lastRenderedState: e,
      }),
      a
    );
  }
  function dc(e, a, t, l) {
    return (e.baseState = t), Nr(e, _, typeof l == "function" ? l : wa);
  }
  function eh(e, a, t, l, u) {
    if (md(e)) throw Error(L(485));
    if (((e = a.action), e !== null)) {
      var o = {
        payload: u,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (d) {
          o.listeners.push(d);
        },
      };
      A.T !== null ? t(!0) : (o.isTransition = !1),
        l(o),
        (t = a.pending),
        t === null
          ? ((o.next = a.pending = o), fc(a, o))
          : ((o.next = t.next), (a.pending = t.next = o));
    }
  }
  function fc(e, a) {
    var t = a.action,
      l = a.payload,
      u = e.state;
    if (a.isTransition) {
      var o = A.T,
        d = {};
      A.T = d;
      try {
        var f = t(u, l),
          r = A.S;
        r !== null && r(d, f), ps(e, a, f);
      } catch (n) {
        Pf(e, a, n);
      } finally {
        A.T = o;
      }
    } else
      try {
        (o = t(u, l)), ps(e, a, o);
      } catch (n) {
        Pf(e, a, n);
      }
  }
  function ps(e, a, t) {
    t !== null && typeof t == "object" && typeof t.then == "function"
      ? t.then(
          function (l) {
            gs(e, a, l);
          },
          function (l) {
            return Pf(e, a, l);
          }
        )
      : gs(e, a, t);
  }
  function gs(e, a, t) {
    (a.status = "fulfilled"),
      (a.value = t),
      rc(a),
      (e.state = t),
      (a = e.pending),
      a !== null &&
        ((t = a.next),
        t === a ? (e.pending = null) : ((t = t.next), (a.next = t), fc(e, t)));
  }
  function Pf(e, a, t) {
    var l = e.pending;
    if (((e.pending = null), l !== null)) {
      l = l.next;
      do (a.status = "rejected"), (a.reason = t), rc(a), (a = a.next);
      while (a !== l);
    }
    e.action = null;
  }
  function rc(e) {
    e = e.listeners;
    for (var a = 0; a < e.length; a++) (0, e[a])();
  }
  function ic(e, a) {
    return a;
  }
  function hs(e, a) {
    if (z) {
      var t = Y.formState;
      if (t !== null) {
        e: {
          var l = B;
          if (z) {
            if (ee) {
              a: {
                for (var u = ee, o = ua; u.nodeType !== 8; ) {
                  if (!o) {
                    u = null;
                    break a;
                  }
                  if (((u = $e(u.nextSibling)), u === null)) {
                    u = null;
                    break a;
                  }
                }
                (o = u.data), (u = o === "F!" || o === "F" ? u : null);
              }
              if (u) {
                (ee = $e(u.nextSibling)), (l = u.data === "F!");
                break e;
              }
            }
            ht(l);
          }
          l = !1;
        }
        l && (a = t[0]);
      }
    }
    return (
      (t = Me()),
      (t.memoizedState = t.baseState = a),
      (l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ic,
        lastRenderedState: a,
      }),
      (t.queue = l),
      (t = wc.bind(null, B, l)),
      (l.dispatch = t),
      (l = Ff(!1)),
      (o = Gr.bind(null, B, !1, l.queue)),
      (l = Me()),
      (u = { state: a, dispatch: null, action: e, pending: null }),
      (l.queue = u),
      (t = eh.bind(null, B, u, o, t)),
      (u.dispatch = t),
      (l.memoizedState = e),
      [a, t, !1]
    );
  }
  function xs(e) {
    var a = re();
    return sc(a, _, e);
  }
  function sc(e, a, t) {
    if (
      ((a = Nr(e, a, ic)[0]),
      (e = So(wa)[0]),
      typeof a == "object" && a !== null && typeof a.then == "function")
    )
      try {
        var l = Cu(a);
      } catch (d) {
        throw d === yu ? sd : d;
      }
    else l = a;
    a = re();
    var u = a.queue,
      o = u.dispatch;
    return (
      t !== a.memoizedState &&
        ((B.flags |= 2048), rl(9, cd(), ah.bind(null, u, t), null)),
      [l, o, e]
    );
  }
  function ah(e, a) {
    e.action = a;
  }
  function Ls(e) {
    var a = re(),
      t = _;
    if (t !== null) return sc(a, t, e);
    re(), (a = a.memoizedState), (t = re());
    var l = t.queue.dispatch;
    return (t.memoizedState = e), [a, l, !1];
  }
  function rl(e, a, t, l) {
    return (
      (e = { tag: e, create: t, deps: l, inst: a, next: null }),
      (a = B.updateQueue),
      a === null && ((a = Er()), (B.updateQueue = a)),
      (t = a.lastEffect),
      t === null
        ? (a.lastEffect = e.next = e)
        : ((l = t.next), (t.next = e), (e.next = l), (a.lastEffect = e)),
      e
    );
  }
  function cd() {
    return { destroy: void 0, resource: void 0 };
  }
  function nc() {
    return re().memoizedState;
  }
  function yo(e, a, t, l) {
    var u = Me();
    (l = l === void 0 ? null : l),
      (B.flags |= e),
      (u.memoizedState = rl(1 | a, cd(), t, l));
  }
  function Iu(e, a, t, l) {
    var u = re();
    l = l === void 0 ? null : l;
    var o = u.memoizedState.inst;
    _ !== null && l !== null && Br(l, _.memoizedState.deps)
      ? (u.memoizedState = rl(a, o, t, l))
      : ((B.flags |= e), (u.memoizedState = rl(1 | a, o, t, l)));
  }
  function vs(e, a) {
    yo(8390656, 8, e, a);
  }
  function cc(e, a) {
    Iu(2048, 8, e, a);
  }
  function mc(e, a) {
    return Iu(4, 2, e, a);
  }
  function pc(e, a) {
    return Iu(4, 4, e, a);
  }
  function gc(e, a) {
    if (typeof a == "function") {
      e = e();
      var t = a(e);
      return function () {
        typeof t == "function" ? t() : a(null);
      };
    }
    if (a != null)
      return (
        (e = e()),
        (a.current = e),
        function () {
          a.current = null;
        }
      );
  }
  function hc(e, a, t) {
    (t = t != null ? t.concat([e]) : null), Iu(4, 4, gc.bind(null, a, e), t);
  }
  function Hr() {}
  function xc(e, a) {
    var t = re();
    a = a === void 0 ? null : a;
    var l = t.memoizedState;
    return a !== null && Br(a, l[1]) ? l[0] : ((t.memoizedState = [e, a]), e);
  }
  function Lc(e, a) {
    var t = re();
    a = a === void 0 ? null : a;
    var l = t.memoizedState;
    if (a !== null && Br(a, l[1])) return l[0];
    if (((l = e()), Lt)) {
      Fa(!0);
      try {
        e();
      } finally {
        Fa(!1);
      }
    }
    return (t.memoizedState = [l, a]), l;
  }
  function Fr(e, a, t) {
    return t === void 0 || (Wa & 1073741824) !== 0
      ? (e.memoizedState = a)
      : ((e.memoizedState = t), (e = rm()), (B.lanes |= e), (et |= e), t);
  }
  function vc(e, a, t, l) {
    return Fe(t, a)
      ? t
      : fl.current !== null
      ? ((e = Fr(e, t, l)), Fe(e, a) || (ge = !0), e)
      : (Wa & 42) === 0
      ? ((ge = !0), (e.memoizedState = t))
      : ((e = rm()), (B.lanes |= e), (et |= e), a);
  }
  function bc(e, a, t, l, u) {
    var o = N.p;
    N.p = o !== 0 && 8 > o ? o : 8;
    var d = A.T,
      f = {};
    (A.T = f), Gr(e, !1, a, t);
    try {
      var r = u(),
        n = A.S;
      if (
        (n !== null && n(f, r),
        r !== null && typeof r == "object" && typeof r.then == "function")
      ) {
        var g = Jg(r, l);
        Ql(e, a, g, Ne(e));
      } else Ql(e, a, l, Ne(e));
    } catch (x) {
      Ql(e, a, { then: function () {}, status: "rejected", reason: x }, Ne());
    } finally {
      (N.p = o), (A.T = d);
    }
  }
  function th() {}
  function Gf(e, a, t, l) {
    if (e.tag !== 5) throw Error(L(476));
    var u = Sc(e).queue;
    bc(
      e,
      u,
      a,
      it,
      t === null
        ? th
        : function () {
            return yc(e), t(l);
          }
    );
  }
  function Sc(e) {
    var a = e.memoizedState;
    if (a !== null) return a;
    a = {
      memoizedState: it,
      baseState: it,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: wa,
        lastRenderedState: it,
      },
      next: null,
    };
    var t = {};
    return (
      (a.next = {
        memoizedState: t,
        baseState: t,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: wa,
          lastRenderedState: t,
        },
        next: null,
      }),
      (e.memoizedState = a),
      (e = e.alternate),
      e !== null && (e.memoizedState = a),
      a
    );
  }
  function yc(e) {
    var a = Sc(e).next.queue;
    Ql(e, a, {}, Ne());
  }
  function Pr() {
    return Ce(iu);
  }
  function Cc() {
    return re().memoizedState;
  }
  function Ic() {
    return re().memoizedState;
  }
  function lh(e) {
    for (var a = e.return; a !== null; ) {
      switch (a.tag) {
        case 24:
        case 3:
          var t = Ne();
          e = Va(t);
          var l = Ya(a, e, t);
          l !== null && (He(l, a, t), Xl(l, a, t)),
            (a = { cache: Mr() }),
            (e.payload = a);
          return;
      }
      a = a.return;
    }
  }
  function uh(e, a, t) {
    var l = Ne();
    (t = {
      lane: l,
      revertLane: 0,
      action: t,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      md(e)
        ? Ac(a, t)
        : ((t = Cr(e, a, t, l)), t !== null && (He(t, e, l), Mc(t, a, l)));
  }
  function wc(e, a, t) {
    var l = Ne();
    Ql(e, a, t, l);
  }
  function Ql(e, a, t, l) {
    var u = {
      lane: l,
      revertLane: 0,
      action: t,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (md(e)) Ac(a, u);
    else {
      var o = e.alternate;
      if (
        e.lanes === 0 &&
        (o === null || o.lanes === 0) &&
        ((o = a.lastRenderedReducer), o !== null)
      )
        try {
          var d = a.lastRenderedState,
            f = o(d, t);
          if (((u.hasEagerState = !0), (u.eagerState = f), Fe(f, d)))
            return id(e, a, u, 0), Y === null && rd(), !1;
        } catch {
        } finally {
        }
      if (((t = Cr(e, a, u, l)), t !== null))
        return He(t, e, l), Mc(t, a, l), !0;
    }
    return !1;
  }
  function Gr(e, a, t, l) {
    if (
      ((l = {
        lane: 2,
        revertLane: Kr(),
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      md(e))
    ) {
      if (a) throw Error(L(479));
    } else (a = Cr(e, t, l, 2)), a !== null && He(a, e, 2);
  }
  function md(e) {
    var a = e.alternate;
    return e === B || (a !== null && a === B);
  }
  function Ac(e, a) {
    $t = Ho = !0;
    var t = e.pending;
    t === null ? (a.next = a) : ((a.next = t.next), (t.next = a)),
      (e.pending = a);
  }
  function Mc(e, a, t) {
    if ((t & 4194048) !== 0) {
      var l = a.lanes;
      (l &= e.pendingLanes), (t |= l), (a.lanes = t), xn(e, t);
    }
  }
  var Po = {
      readContext: Ce,
      use: nd,
      useCallback: le,
      useContext: le,
      useEffect: le,
      useImperativeHandle: le,
      useLayoutEffect: le,
      useInsertionEffect: le,
      useMemo: le,
      useReducer: le,
      useRef: le,
      useState: le,
      useDebugValue: le,
      useDeferredValue: le,
      useTransition: le,
      useSyncExternalStore: le,
      useId: le,
      useHostTransitionStatus: le,
      useFormState: le,
      useActionState: le,
      useOptimistic: le,
      useMemoCache: le,
      useCacheRefresh: le,
    },
    Dc = {
      readContext: Ce,
      use: nd,
      useCallback: function (e, a) {
        return (Me().memoizedState = [e, a === void 0 ? null : a]), e;
      },
      useContext: Ce,
      useEffect: vs,
      useImperativeHandle: function (e, a, t) {
        (t = t != null ? t.concat([e]) : null),
          yo(4194308, 4, gc.bind(null, a, e), t);
      },
      useLayoutEffect: function (e, a) {
        return yo(4194308, 4, e, a);
      },
      useInsertionEffect: function (e, a) {
        yo(4, 2, e, a);
      },
      useMemo: function (e, a) {
        var t = Me();
        a = a === void 0 ? null : a;
        var l = e();
        if (Lt) {
          Fa(!0);
          try {
            e();
          } finally {
            Fa(!1);
          }
        }
        return (t.memoizedState = [l, a]), l;
      },
      useReducer: function (e, a, t) {
        var l = Me();
        if (t !== void 0) {
          var u = t(a);
          if (Lt) {
            Fa(!0);
            try {
              t(a);
            } finally {
              Fa(!1);
            }
          }
        } else u = a;
        return (
          (l.memoizedState = l.baseState = u),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: u,
          }),
          (l.queue = e),
          (e = e.dispatch = uh.bind(null, B, e)),
          [l.memoizedState, e]
        );
      },
      useRef: function (e) {
        var a = Me();
        return (e = { current: e }), (a.memoizedState = e);
      },
      useState: function (e) {
        e = Ff(e);
        var a = e.queue,
          t = wc.bind(null, B, a);
        return (a.dispatch = t), [e.memoizedState, t];
      },
      useDebugValue: Hr,
      useDeferredValue: function (e, a) {
        var t = Me();
        return Fr(t, e, a);
      },
      useTransition: function () {
        var e = Ff(!1);
        return (
          (e = bc.bind(null, B, e.queue, !0, !1)),
          (Me().memoizedState = e),
          [!1, e]
        );
      },
      useSyncExternalStore: function (e, a, t) {
        var l = B,
          u = Me();
        if (z) {
          if (t === void 0) throw Error(L(407));
          t = t();
        } else {
          if (((t = a()), Y === null)) throw Error(L(349));
          (O & 124) !== 0 || ac(l, a, t);
        }
        u.memoizedState = t;
        var o = { value: t, getSnapshot: a };
        return (
          (u.queue = o),
          vs(lc.bind(null, l, o, e), [e]),
          (l.flags |= 2048),
          rl(9, cd(), tc.bind(null, l, o, t, a), null),
          t
        );
      },
      useId: function () {
        var e = Me(),
          a = Y.identifierPrefix;
        if (z) {
          var t = va,
            l = La;
          (t = (l & ~(1 << (32 - ze(l) - 1))).toString(32) + t),
            (a = "\xAB" + a + "R" + t),
            (t = Fo++),
            0 < t && (a += "H" + t.toString(32)),
            (a += "\xBB");
        } else (t = Wg++), (a = "\xAB" + a + "r" + t.toString(32) + "\xBB");
        return (e.memoizedState = a);
      },
      useHostTransitionStatus: Pr,
      useFormState: hs,
      useActionState: hs,
      useOptimistic: function (e) {
        var a = Me();
        a.memoizedState = a.baseState = e;
        var t = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (a.queue = t), (a = Gr.bind(null, B, !0, t)), (t.dispatch = a), [e, a]
        );
      },
      useMemoCache: zr,
      useCacheRefresh: function () {
        return (Me().memoizedState = lh.bind(null, B));
      },
    },
    Tc = {
      readContext: Ce,
      use: nd,
      useCallback: xc,
      useContext: Ce,
      useEffect: cc,
      useImperativeHandle: hc,
      useInsertionEffect: mc,
      useLayoutEffect: pc,
      useMemo: Lc,
      useReducer: So,
      useRef: nc,
      useState: function () {
        return So(wa);
      },
      useDebugValue: Hr,
      useDeferredValue: function (e, a) {
        var t = re();
        return vc(t, _.memoizedState, e, a);
      },
      useTransition: function () {
        var e = So(wa)[0],
          a = re().memoizedState;
        return [typeof e == "boolean" ? e : Cu(e), a];
      },
      useSyncExternalStore: ec,
      useId: Cc,
      useHostTransitionStatus: Pr,
      useFormState: xs,
      useActionState: xs,
      useOptimistic: function (e, a) {
        var t = re();
        return dc(t, _, e, a);
      },
      useMemoCache: zr,
      useCacheRefresh: Ic,
    },
    oh = {
      readContext: Ce,
      use: nd,
      useCallback: xc,
      useContext: Ce,
      useEffect: cc,
      useImperativeHandle: hc,
      useInsertionEffect: mc,
      useLayoutEffect: pc,
      useMemo: Lc,
      useReducer: Jd,
      useRef: nc,
      useState: function () {
        return Jd(wa);
      },
      useDebugValue: Hr,
      useDeferredValue: function (e, a) {
        var t = re();
        return _ === null ? Fr(t, e, a) : vc(t, _.memoizedState, e, a);
      },
      useTransition: function () {
        var e = Jd(wa)[0],
          a = re().memoizedState;
        return [typeof e == "boolean" ? e : Cu(e), a];
      },
      useSyncExternalStore: ec,
      useId: Cc,
      useHostTransitionStatus: Pr,
      useFormState: Ls,
      useActionState: Ls,
      useOptimistic: function (e, a) {
        var t = re();
        return _ !== null
          ? dc(t, _, e, a)
          : ((t.baseState = e), [e, t.queue.dispatch]);
      },
      useMemoCache: zr,
      useCacheRefresh: Ic,
    },
    al = null,
    ou = 0;
  function fo(e) {
    var a = ou;
    return (ou += 1), al === null && (al = []), jn(al, e, a);
  }
  function kl(e, a) {
    (a = a.props.ref), (e.ref = a !== void 0 ? a : null);
  }
  function ro(e, a) {
    throw a.$$typeof === Op
      ? Error(L(525))
      : ((e = Object.prototype.toString.call(a)),
        Error(
          L(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(a).join(", ") + "}"
              : e
          )
        ));
  }
  function bs(e) {
    var a = e._init;
    return a(e._payload);
  }
  function kc(e) {
    function a(s, i) {
      if (e) {
        var c = s.deletions;
        c === null ? ((s.deletions = [i]), (s.flags |= 16)) : c.push(i);
      }
    }
    function t(s, i) {
      if (!e) return null;
      for (; i !== null; ) a(s, i), (i = i.sibling);
      return null;
    }
    function l(s) {
      for (var i = new Map(); s !== null; )
        s.key !== null ? i.set(s.key, s) : i.set(s.index, s), (s = s.sibling);
      return i;
    }
    function u(s, i) {
      return (s = ya(s, i)), (s.index = 0), (s.sibling = null), s;
    }
    function o(s, i, c) {
      return (
        (s.index = c),
        e
          ? ((c = s.alternate),
            c !== null
              ? ((c = c.index), c < i ? ((s.flags |= 67108866), i) : c)
              : ((s.flags |= 67108866), i))
          : ((s.flags |= 1048576), i)
      );
    }
    function d(s) {
      return e && s.alternate === null && (s.flags |= 67108866), s;
    }
    function f(s, i, c, h) {
      return i === null || i.tag !== 6
        ? ((i = Zd(c, s.mode, h)), (i.return = s), i)
        : ((i = u(i, c)), (i.return = s), i);
    }
    function r(s, i, c, h) {
      var v = c.type;
      return v === zt
        ? g(s, i, c.props.children, h, c.key)
        : i !== null &&
          (i.elementType === v ||
            (typeof v == "object" &&
              v !== null &&
              v.$$typeof === qa &&
              bs(v) === i.type))
        ? ((i = u(i, c.props)), kl(i, c), (i.return = s), i)
        : ((i = vo(c.type, c.key, c.props, null, s.mode, h)),
          kl(i, c),
          (i.return = s),
          i);
    }
    function n(s, i, c, h) {
      return i === null ||
        i.tag !== 4 ||
        i.stateNode.containerInfo !== c.containerInfo ||
        i.stateNode.implementation !== c.implementation
        ? ((i = jd(c, s.mode, h)), (i.return = s), i)
        : ((i = u(i, c.children || [])), (i.return = s), i);
    }
    function g(s, i, c, h, v) {
      return i === null || i.tag !== 7
        ? ((i = st(c, s.mode, h, v)), (i.return = s), i)
        : ((i = u(i, c)), (i.return = s), i);
    }
    function x(s, i, c) {
      if (
        (typeof i == "string" && i !== "") ||
        typeof i == "number" ||
        typeof i == "bigint"
      )
        return (i = Zd("" + i, s.mode, c)), (i.return = s), i;
      if (typeof i == "object" && i !== null) {
        switch (i.$$typeof) {
          case Ju:
            return (
              (c = vo(i.type, i.key, i.props, null, s.mode, c)),
              kl(c, i),
              (c.return = s),
              c
            );
          case Ol:
            return (i = jd(i, s.mode, c)), (i.return = s), i;
          case qa:
            var h = i._init;
            return (i = h(i._payload)), x(s, i, c);
        }
        if (El(i) || Ml(i))
          return (i = st(i, s.mode, c, null)), (i.return = s), i;
        if (typeof i.then == "function") return x(s, fo(i), c);
        if (i.$$typeof === xa) return x(s, uo(s, i), c);
        ro(s, i);
      }
      return null;
    }
    function m(s, i, c, h) {
      var v = i !== null ? i.key : null;
      if (
        (typeof c == "string" && c !== "") ||
        typeof c == "number" ||
        typeof c == "bigint"
      )
        return v !== null ? null : f(s, i, "" + c, h);
      if (typeof c == "object" && c !== null) {
        switch (c.$$typeof) {
          case Ju:
            return c.key === v ? r(s, i, c, h) : null;
          case Ol:
            return c.key === v ? n(s, i, c, h) : null;
          case qa:
            return (v = c._init), (c = v(c._payload)), m(s, i, c, h);
        }
        if (El(c) || Ml(c)) return v !== null ? null : g(s, i, c, h, null);
        if (typeof c.then == "function") return m(s, i, fo(c), h);
        if (c.$$typeof === xa) return m(s, i, uo(s, c), h);
        ro(s, c);
      }
      return null;
    }
    function p(s, i, c, h, v) {
      if (
        (typeof h == "string" && h !== "") ||
        typeof h == "number" ||
        typeof h == "bigint"
      )
        return (s = s.get(c) || null), f(i, s, "" + h, v);
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Ju:
            return (
              (s = s.get(h.key === null ? c : h.key) || null), r(i, s, h, v)
            );
          case Ol:
            return (
              (s = s.get(h.key === null ? c : h.key) || null), n(i, s, h, v)
            );
          case qa:
            var R = h._init;
            return (h = R(h._payload)), p(s, i, c, h, v);
        }
        if (El(h) || Ml(h)) return (s = s.get(c) || null), g(i, s, h, v, null);
        if (typeof h.then == "function") return p(s, i, c, fo(h), v);
        if (h.$$typeof === xa) return p(s, i, c, uo(i, h), v);
        ro(i, h);
      }
      return null;
    }
    function w(s, i, c, h) {
      for (
        var v = null, R = null, b = i, C = (i = 0), ce = null;
        b !== null && C < c.length;
        C++
      ) {
        b.index > C ? ((ce = b), (b = null)) : (ce = b.sibling);
        var E = m(s, b, c[C], h);
        if (E === null) {
          b === null && (b = ce);
          break;
        }
        e && b && E.alternate === null && a(s, b),
          (i = o(E, i, C)),
          R === null ? (v = E) : (R.sibling = E),
          (R = E),
          (b = ce);
      }
      if (C === c.length) return t(s, b), z && ft(s, C), v;
      if (b === null) {
        for (; C < c.length; C++)
          (b = x(s, c[C], h)),
            b !== null &&
              ((i = o(b, i, C)),
              R === null ? (v = b) : (R.sibling = b),
              (R = b));
        return z && ft(s, C), v;
      }
      for (b = l(b); C < c.length; C++)
        (ce = p(b, s, C, c[C], h)),
          ce !== null &&
            (e &&
              ce.alternate !== null &&
              b.delete(ce.key === null ? C : ce.key),
            (i = o(ce, i, C)),
            R === null ? (v = ce) : (R.sibling = ce),
            (R = ce));
      return (
        e &&
          b.forEach(function (Ta) {
            return a(s, Ta);
          }),
        z && ft(s, C),
        v
      );
    }
    function S(s, i, c, h) {
      if (c == null) throw Error(L(151));
      for (
        var v = null, R = null, b = i, C = (i = 0), ce = null, E = c.next();
        b !== null && !E.done;
        C++, E = c.next()
      ) {
        b.index > C ? ((ce = b), (b = null)) : (ce = b.sibling);
        var Ta = m(s, b, E.value, h);
        if (Ta === null) {
          b === null && (b = ce);
          break;
        }
        e && b && Ta.alternate === null && a(s, b),
          (i = o(Ta, i, C)),
          R === null ? (v = Ta) : (R.sibling = Ta),
          (R = Ta),
          (b = ce);
      }
      if (E.done) return t(s, b), z && ft(s, C), v;
      if (b === null) {
        for (; !E.done; C++, E = c.next())
          (E = x(s, E.value, h)),
            E !== null &&
              ((i = o(E, i, C)),
              R === null ? (v = E) : (R.sibling = E),
              (R = E));
        return z && ft(s, C), v;
      }
      for (b = l(b); !E.done; C++, E = c.next())
        (E = p(b, s, C, E.value, h)),
          E !== null &&
            (e && E.alternate !== null && b.delete(E.key === null ? C : E.key),
            (i = o(E, i, C)),
            R === null ? (v = E) : (R.sibling = E),
            (R = E));
      return (
        e &&
          b.forEach(function (fp) {
            return a(s, fp);
          }),
        z && ft(s, C),
        v
      );
    }
    function P(s, i, c, h) {
      if (
        (typeof c == "object" &&
          c !== null &&
          c.type === zt &&
          c.key === null &&
          (c = c.props.children),
        typeof c == "object" && c !== null)
      ) {
        switch (c.$$typeof) {
          case Ju:
            e: {
              for (var v = c.key; i !== null; ) {
                if (i.key === v) {
                  if (((v = c.type), v === zt)) {
                    if (i.tag === 7) {
                      t(s, i.sibling),
                        (h = u(i, c.props.children)),
                        (h.return = s),
                        (s = h);
                      break e;
                    }
                  } else if (
                    i.elementType === v ||
                    (typeof v == "object" &&
                      v !== null &&
                      v.$$typeof === qa &&
                      bs(v) === i.type)
                  ) {
                    t(s, i.sibling),
                      (h = u(i, c.props)),
                      kl(h, c),
                      (h.return = s),
                      (s = h);
                    break e;
                  }
                  t(s, i);
                  break;
                } else a(s, i);
                i = i.sibling;
              }
              c.type === zt
                ? ((h = st(c.props.children, s.mode, h, c.key)),
                  (h.return = s),
                  (s = h))
                : ((h = vo(c.type, c.key, c.props, null, s.mode, h)),
                  kl(h, c),
                  (h.return = s),
                  (s = h));
            }
            return d(s);
          case Ol:
            e: {
              for (v = c.key; i !== null; ) {
                if (i.key === v)
                  if (
                    i.tag === 4 &&
                    i.stateNode.containerInfo === c.containerInfo &&
                    i.stateNode.implementation === c.implementation
                  ) {
                    t(s, i.sibling),
                      (h = u(i, c.children || [])),
                      (h.return = s),
                      (s = h);
                    break e;
                  } else {
                    t(s, i);
                    break;
                  }
                else a(s, i);
                i = i.sibling;
              }
              (h = jd(c, s.mode, h)), (h.return = s), (s = h);
            }
            return d(s);
          case qa:
            return (v = c._init), (c = v(c._payload)), P(s, i, c, h);
        }
        if (El(c)) return w(s, i, c, h);
        if (Ml(c)) {
          if (((v = Ml(c)), typeof v != "function")) throw Error(L(150));
          return (c = v.call(c)), S(s, i, c, h);
        }
        if (typeof c.then == "function") return P(s, i, fo(c), h);
        if (c.$$typeof === xa) return P(s, i, uo(s, c), h);
        ro(s, c);
      }
      return (typeof c == "string" && c !== "") ||
        typeof c == "number" ||
        typeof c == "bigint"
        ? ((c = "" + c),
          i !== null && i.tag === 6
            ? (t(s, i.sibling), (h = u(i, c)), (h.return = s), (s = h))
            : (t(s, i), (h = Zd(c, s.mode, h)), (h.return = s), (s = h)),
          d(s))
        : t(s, i);
    }
    return function (s, i, c, h) {
      try {
        ou = 0;
        var v = P(s, i, c, h);
        return (al = null), v;
      } catch (b) {
        if (b === yu || b === sd) throw b;
        var R = Oe(29, b, null, s.mode);
        return (R.lanes = h), (R.return = s), R;
      } finally {
      }
    };
  }
  var il = kc(!0),
    Bc = kc(!1),
    je = ia(null),
    ra = null;
  function za(e) {
    var a = e.alternate;
    W(se, se.current & 1),
      W(je, e),
      ra === null &&
        (a === null || fl.current !== null || a.memoizedState !== null) &&
        (ra = e);
  }
  function Rc(e) {
    if (e.tag === 22) {
      if ((W(se, se.current), W(je, e), ra === null)) {
        var a = e.alternate;
        a !== null && a.memoizedState !== null && (ra = e);
      }
    } else Na(e);
  }
  function Na() {
    W(se, se.current), W(je, je.current);
  }
  function Sa(e) {
    he(je), ra === e && (ra = null), he(se);
  }
  var se = ia(0);
  function Go(e) {
    for (var a = e; a !== null; ) {
      if (a.tag === 13) {
        var t = a.memoizedState;
        if (
          t !== null &&
          ((t = t.dehydrated), t === null || t.data === "$?" || or(t))
        )
          return a;
      } else if (a.tag === 19 && a.memoizedProps.revealOrder !== void 0) {
        if ((a.flags & 128) !== 0) return a;
      } else if (a.child !== null) {
        (a.child.return = a), (a = a.child);
        continue;
      }
      if (a === e) break;
      for (; a.sibling === null; ) {
        if (a.return === null || a.return === e) return null;
        a = a.return;
      }
      (a.sibling.return = a.return), (a = a.sibling);
    }
    return null;
  }
  function Wd(e, a, t, l) {
    (a = e.memoizedState),
      (t = t(l, a)),
      (t = t == null ? a : Z({}, a, t)),
      (e.memoizedState = t),
      e.lanes === 0 && (e.updateQueue.baseState = t);
  }
  var _f = {
    enqueueSetState: function (e, a, t) {
      e = e._reactInternals;
      var l = Ne(),
        u = Va(l);
      (u.payload = a),
        t != null && (u.callback = t),
        (a = Ya(e, u, l)),
        a !== null && (He(a, e, l), Xl(a, e, l));
    },
    enqueueReplaceState: function (e, a, t) {
      e = e._reactInternals;
      var l = Ne(),
        u = Va(l);
      (u.tag = 1),
        (u.payload = a),
        t != null && (u.callback = t),
        (a = Ya(e, u, l)),
        a !== null && (He(a, e, l), Xl(a, e, l));
    },
    enqueueForceUpdate: function (e, a) {
      e = e._reactInternals;
      var t = Ne(),
        l = Va(t);
      (l.tag = 2),
        a != null && (l.callback = a),
        (a = Ya(e, l, t)),
        a !== null && (He(a, e, t), Xl(a, e, t));
    },
  };
  function Ss(e, a, t, l, u, o, d) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(l, o, d)
        : a.prototype && a.prototype.isPureReactComponent
        ? !tu(t, l) || !tu(u, o)
        : !0
    );
  }
  function ys(e, a, t, l) {
    (e = a.state),
      typeof a.componentWillReceiveProps == "function" &&
        a.componentWillReceiveProps(t, l),
      typeof a.UNSAFE_componentWillReceiveProps == "function" &&
        a.UNSAFE_componentWillReceiveProps(t, l),
      a.state !== e && _f.enqueueReplaceState(a, a.state, null);
  }
  function vt(e, a) {
    var t = a;
    if ("ref" in a) {
      t = {};
      for (var l in a) l !== "ref" && (t[l] = a[l]);
    }
    if ((e = e.defaultProps)) {
      t === a && (t = Z({}, t));
      for (var u in e) t[u] === void 0 && (t[u] = e[u]);
    }
    return t;
  }
  var _o =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var a = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof e == "object" &&
                e !== null &&
                typeof e.message == "string"
                  ? String(e.message)
                  : String(e),
              error: e,
            });
            if (!window.dispatchEvent(a)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", e);
            return;
          }
          console.error(e);
        };
  function Uc(e) {
    _o(e);
  }
  function qc(e) {
    console.error(e);
  }
  function Oc(e) {
    _o(e);
  }
  function Xo(e, a) {
    try {
      var t = e.onUncaughtError;
      t(a.value, { componentStack: a.stack });
    } catch (l) {
      setTimeout(function () {
        throw l;
      });
    }
  }
  function Cs(e, a, t) {
    try {
      var l = e.onCaughtError;
      l(t.value, {
        componentStack: t.stack,
        errorBoundary: a.tag === 1 ? a.stateNode : null,
      });
    } catch (u) {
      setTimeout(function () {
        throw u;
      });
    }
  }
  function Xf(e, a, t) {
    return (
      (t = Va(t)),
      (t.tag = 3),
      (t.payload = { element: null }),
      (t.callback = function () {
        Xo(e, a);
      }),
      t
    );
  }
  function Ec(e) {
    return (e = Va(e)), (e.tag = 3), e;
  }
  function zc(e, a, t, l) {
    var u = t.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var o = l.value;
      (e.payload = function () {
        return u(o);
      }),
        (e.callback = function () {
          Cs(a, t, l);
        });
    }
    var d = t.stateNode;
    d !== null &&
      typeof d.componentDidCatch == "function" &&
      (e.callback = function () {
        Cs(a, t, l),
          typeof u != "function" &&
            (Qa === null ? (Qa = new Set([this])) : Qa.add(this));
        var f = l.stack;
        this.componentDidCatch(l.value, {
          componentStack: f !== null ? f : "",
        });
      });
  }
  function dh(e, a, t, l, u) {
    if (
      ((t.flags |= 32768),
      l !== null && typeof l == "object" && typeof l.then == "function")
    ) {
      if (
        ((a = t.alternate),
        a !== null && bu(a, t, u, !0),
        (t = je.current),
        t !== null)
      ) {
        switch (t.tag) {
          case 13:
            return (
              ra === null ? Wf() : t.alternate === null && ae === 0 && (ae = 3),
              (t.flags &= -257),
              (t.flags |= 65536),
              (t.lanes = u),
              l === Ef
                ? (t.flags |= 16384)
                : ((a = t.updateQueue),
                  a === null ? (t.updateQueue = new Set([l])) : a.add(l),
                  sf(e, l, u)),
              !1
            );
          case 22:
            return (
              (t.flags |= 65536),
              l === Ef
                ? (t.flags |= 16384)
                : ((a = t.updateQueue),
                  a === null
                    ? ((a = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([l]),
                      }),
                      (t.updateQueue = a))
                    : ((t = a.retryQueue),
                      t === null ? (a.retryQueue = new Set([l])) : t.add(l)),
                  sf(e, l, u)),
              !1
            );
        }
        throw Error(L(435, t.tag));
      }
      return sf(e, l, u), Wf(), !1;
    }
    if (z)
      return (
        (a = je.current),
        a !== null
          ? ((a.flags & 65536) === 0 && (a.flags |= 256),
            (a.flags |= 65536),
            (a.lanes = u),
            l !== Bf && ((e = Error(L(422), { cause: l })), lu(Qe(e, t))))
          : (l !== Bf && ((a = Error(L(423), { cause: l })), lu(Qe(a, t))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (u &= -u),
            (e.lanes |= u),
            (l = Qe(l, t)),
            (u = Xf(e.stateNode, l, u)),
            Kd(e, u),
            ae !== 4 && (ae = 2)),
        !1
      );
    var o = Error(L(520), { cause: l });
    if (
      ((o = Qe(o, t)),
      Kl === null ? (Kl = [o]) : Kl.push(o),
      ae !== 4 && (ae = 2),
      a === null)
    )
      return !0;
    (l = Qe(l, t)), (t = a);
    do {
      switch (t.tag) {
        case 3:
          return (
            (t.flags |= 65536),
            (e = u & -u),
            (t.lanes |= e),
            (e = Xf(t.stateNode, l, e)),
            Kd(t, e),
            !1
          );
        case 1:
          if (
            ((a = t.type),
            (o = t.stateNode),
            (t.flags & 128) === 0 &&
              (typeof a.getDerivedStateFromError == "function" ||
                (o !== null &&
                  typeof o.componentDidCatch == "function" &&
                  (Qa === null || !Qa.has(o)))))
          )
            return (
              (t.flags |= 65536),
              (u &= -u),
              (t.lanes |= u),
              (u = Ec(u)),
              zc(u, e, t, l),
              Kd(t, u),
              !1
            );
      }
      t = t.return;
    } while (t !== null);
    return !1;
  }
  var Nc = Error(L(461)),
    ge = !1;
  function xe(e, a, t, l) {
    a.child = e === null ? Bc(a, null, t, l) : il(a, e.child, t, l);
  }
  function Is(e, a, t, l, u) {
    t = t.render;
    var o = a.ref;
    if ("ref" in l) {
      var d = {};
      for (var f in l) f !== "ref" && (d[f] = l[f]);
    } else d = l;
    return (
      xt(a),
      (l = Rr(e, a, t, d, o, u)),
      (f = Ur()),
      e !== null && !ge
        ? (qr(e, a, u), Aa(e, a, u))
        : (z && f && wr(a), (a.flags |= 1), xe(e, a, l, u), a.child)
    );
  }
  function ws(e, a, t, l, u) {
    if (e === null) {
      var o = t.type;
      return typeof o == "function" &&
        !Ir(o) &&
        o.defaultProps === void 0 &&
        t.compare === null
        ? ((a.tag = 15), (a.type = o), Hc(e, a, o, l, u))
        : ((e = vo(t.type, null, l, a, a.mode, u)),
          (e.ref = a.ref),
          (e.return = a),
          (a.child = e));
    }
    if (((o = e.child), !_r(e, u))) {
      var d = o.memoizedProps;
      if (
        ((t = t.compare), (t = t !== null ? t : tu), t(d, l) && e.ref === a.ref)
      )
        return Aa(e, a, u);
    }
    return (
      (a.flags |= 1),
      (e = ya(o, l)),
      (e.ref = a.ref),
      (e.return = a),
      (a.child = e)
    );
  }
  function Hc(e, a, t, l, u) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (tu(o, l) && e.ref === a.ref)
        if (((ge = !1), (a.pendingProps = l = o), _r(e, u)))
          (e.flags & 131072) !== 0 && (ge = !0);
        else return (a.lanes = e.lanes), Aa(e, a, u);
    }
    return Vf(e, a, t, l, u);
  }
  function Fc(e, a, t) {
    var l = a.pendingProps,
      u = l.children,
      o = e !== null ? e.memoizedState : null;
    if (l.mode === "hidden") {
      if ((a.flags & 128) !== 0) {
        if (((l = o !== null ? o.baseLanes | t : t), e !== null)) {
          for (u = a.child = e.child, o = 0; u !== null; )
            (o = o | u.lanes | u.childLanes), (u = u.sibling);
          a.childLanes = o & ~l;
        } else (a.childLanes = 0), (a.child = null);
        return As(e, a, l, t);
      }
      if ((t & 536870912) !== 0)
        (a.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && bo(a, o !== null ? o.cachePool : null),
          o !== null ? ms(a, o) : Hf(),
          Rc(a);
      else
        return (
          (a.lanes = a.childLanes = 536870912),
          As(e, a, o !== null ? o.baseLanes | t : t, t)
        );
    } else
      o !== null
        ? (bo(a, o.cachePool), ms(a, o), Na(a), (a.memoizedState = null))
        : (e !== null && bo(a, null), Hf(), Na(a));
    return xe(e, a, u, t), a.child;
  }
  function As(e, a, t, l) {
    var u = Dr();
    return (
      (u = u === null ? null : { parent: ie._currentValue, pool: u }),
      (a.memoizedState = { baseLanes: t, cachePool: u }),
      e !== null && bo(a, null),
      Hf(),
      Rc(a),
      e !== null && bu(e, a, l, !0),
      null
    );
  }
  function Co(e, a) {
    var t = a.ref;
    if (t === null) e !== null && e.ref !== null && (a.flags |= 4194816);
    else {
      if (typeof t != "function" && typeof t != "object") throw Error(L(284));
      (e === null || e.ref !== t) && (a.flags |= 4194816);
    }
  }
  function Vf(e, a, t, l, u) {
    return (
      xt(a),
      (t = Rr(e, a, t, l, void 0, u)),
      (l = Ur()),
      e !== null && !ge
        ? (qr(e, a, u), Aa(e, a, u))
        : (z && l && wr(a), (a.flags |= 1), xe(e, a, t, u), a.child)
    );
  }
  function Ms(e, a, t, l, u, o) {
    return (
      xt(a),
      (a.updateQueue = null),
      (t = $n(a, l, t, u)),
      Wn(e),
      (l = Ur()),
      e !== null && !ge
        ? (qr(e, a, o), Aa(e, a, o))
        : (z && l && wr(a), (a.flags |= 1), xe(e, a, t, o), a.child)
    );
  }
  function Ds(e, a, t, l, u) {
    if ((xt(a), a.stateNode === null)) {
      var o = Vt,
        d = t.contextType;
      typeof d == "object" && d !== null && (o = Ce(d)),
        (o = new t(l, o)),
        (a.memoizedState =
          o.state !== null && o.state !== void 0 ? o.state : null),
        (o.updater = _f),
        (a.stateNode = o),
        (o._reactInternals = a),
        (o = a.stateNode),
        (o.props = l),
        (o.state = a.memoizedState),
        (o.refs = {}),
        Tr(a),
        (d = t.contextType),
        (o.context = typeof d == "object" && d !== null ? Ce(d) : Vt),
        (o.state = a.memoizedState),
        (d = t.getDerivedStateFromProps),
        typeof d == "function" && (Wd(a, t, d, l), (o.state = a.memoizedState)),
        typeof t.getDerivedStateFromProps == "function" ||
          typeof o.getSnapshotBeforeUpdate == "function" ||
          (typeof o.UNSAFE_componentWillMount != "function" &&
            typeof o.componentWillMount != "function") ||
          ((d = o.state),
          typeof o.componentWillMount == "function" && o.componentWillMount(),
          typeof o.UNSAFE_componentWillMount == "function" &&
            o.UNSAFE_componentWillMount(),
          d !== o.state && _f.enqueueReplaceState(o, o.state, null),
          Yl(a, l, o, u),
          Vl(),
          (o.state = a.memoizedState)),
        typeof o.componentDidMount == "function" && (a.flags |= 4194308),
        (l = !0);
    } else if (e === null) {
      o = a.stateNode;
      var f = a.memoizedProps,
        r = vt(t, f);
      o.props = r;
      var n = o.context,
        g = t.contextType;
      (d = Vt), typeof g == "object" && g !== null && (d = Ce(g));
      var x = t.getDerivedStateFromProps;
      (g =
        typeof x == "function" ||
        typeof o.getSnapshotBeforeUpdate == "function"),
        (f = a.pendingProps !== f),
        g ||
          (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
            typeof o.componentWillReceiveProps != "function") ||
          ((f || n !== d) && ys(a, o, l, d)),
        (Oa = !1);
      var m = a.memoizedState;
      (o.state = m),
        Yl(a, l, o, u),
        Vl(),
        (n = a.memoizedState),
        f || m !== n || Oa
          ? (typeof x == "function" && (Wd(a, t, x, l), (n = a.memoizedState)),
            (r = Oa || Ss(a, t, r, l, m, n, d))
              ? (g ||
                  (typeof o.UNSAFE_componentWillMount != "function" &&
                    typeof o.componentWillMount != "function") ||
                  (typeof o.componentWillMount == "function" &&
                    o.componentWillMount(),
                  typeof o.UNSAFE_componentWillMount == "function" &&
                    o.UNSAFE_componentWillMount()),
                typeof o.componentDidMount == "function" &&
                  (a.flags |= 4194308))
              : (typeof o.componentDidMount == "function" &&
                  (a.flags |= 4194308),
                (a.memoizedProps = l),
                (a.memoizedState = n)),
            (o.props = l),
            (o.state = n),
            (o.context = d),
            (l = r))
          : (typeof o.componentDidMount == "function" && (a.flags |= 4194308),
            (l = !1));
    } else {
      (o = a.stateNode),
        zf(e, a),
        (d = a.memoizedProps),
        (g = vt(t, d)),
        (o.props = g),
        (x = a.pendingProps),
        (m = o.context),
        (n = t.contextType),
        (r = Vt),
        typeof n == "object" && n !== null && (r = Ce(n)),
        (f = t.getDerivedStateFromProps),
        (n =
          typeof f == "function" ||
          typeof o.getSnapshotBeforeUpdate == "function") ||
          (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
            typeof o.componentWillReceiveProps != "function") ||
          ((d !== x || m !== r) && ys(a, o, l, r)),
        (Oa = !1),
        (m = a.memoizedState),
        (o.state = m),
        Yl(a, l, o, u),
        Vl();
      var p = a.memoizedState;
      d !== x ||
      m !== p ||
      Oa ||
      (e !== null && e.dependencies !== null && zo(e.dependencies))
        ? (typeof f == "function" && (Wd(a, t, f, l), (p = a.memoizedState)),
          (g =
            Oa ||
            Ss(a, t, g, l, m, p, r) ||
            (e !== null && e.dependencies !== null && zo(e.dependencies)))
            ? (n ||
                (typeof o.UNSAFE_componentWillUpdate != "function" &&
                  typeof o.componentWillUpdate != "function") ||
                (typeof o.componentWillUpdate == "function" &&
                  o.componentWillUpdate(l, p, r),
                typeof o.UNSAFE_componentWillUpdate == "function" &&
                  o.UNSAFE_componentWillUpdate(l, p, r)),
              typeof o.componentDidUpdate == "function" && (a.flags |= 4),
              typeof o.getSnapshotBeforeUpdate == "function" &&
                (a.flags |= 1024))
            : (typeof o.componentDidUpdate != "function" ||
                (d === e.memoizedProps && m === e.memoizedState) ||
                (a.flags |= 4),
              typeof o.getSnapshotBeforeUpdate != "function" ||
                (d === e.memoizedProps && m === e.memoizedState) ||
                (a.flags |= 1024),
              (a.memoizedProps = l),
              (a.memoizedState = p)),
          (o.props = l),
          (o.state = p),
          (o.context = r),
          (l = g))
        : (typeof o.componentDidUpdate != "function" ||
            (d === e.memoizedProps && m === e.memoizedState) ||
            (a.flags |= 4),
          typeof o.getSnapshotBeforeUpdate != "function" ||
            (d === e.memoizedProps && m === e.memoizedState) ||
            (a.flags |= 1024),
          (l = !1));
    }
    return (
      (o = l),
      Co(e, a),
      (l = (a.flags & 128) !== 0),
      o || l
        ? ((o = a.stateNode),
          (t =
            l && typeof t.getDerivedStateFromError != "function"
              ? null
              : o.render()),
          (a.flags |= 1),
          e !== null && l
            ? ((a.child = il(a, e.child, null, u)),
              (a.child = il(a, null, t, u)))
            : xe(e, a, t, u),
          (a.memoizedState = o.state),
          (e = a.child))
        : (e = Aa(e, a, u)),
      e
    );
  }
  function Ts(e, a, t, l) {
    return vu(), (a.flags |= 256), xe(e, a, t, l), a.child;
  }
  var $d = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function ef(e) {
    return { baseLanes: e, cachePool: Qn() };
  }
  function af(e, a, t) {
    return (e = e !== null ? e.childLanes & ~t : 0), a && (e |= Ze), e;
  }
  function Pc(e, a, t) {
    var l = a.pendingProps,
      u = !1,
      o = (a.flags & 128) !== 0,
      d;
    if (
      ((d = o) ||
        (d =
          e !== null && e.memoizedState === null ? !1 : (se.current & 2) !== 0),
      d && ((u = !0), (a.flags &= -129)),
      (d = (a.flags & 32) !== 0),
      (a.flags &= -33),
      e === null)
    ) {
      if (z) {
        if ((u ? za(a) : Na(a), z)) {
          var f = ee,
            r;
          if ((r = f)) {
            e: {
              for (r = f, f = ua; r.nodeType !== 8; ) {
                if (!f) {
                  f = null;
                  break e;
                }
                if (((r = $e(r.nextSibling)), r === null)) {
                  f = null;
                  break e;
                }
              }
              f = r;
            }
            f !== null
              ? ((a.memoizedState = {
                  dehydrated: f,
                  treeContext: nt !== null ? { id: La, overflow: va } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (r = Oe(18, null, null, 0)),
                (r.stateNode = f),
                (r.return = a),
                (a.child = r),
                (Ae = a),
                (ee = null),
                (r = !0))
              : (r = !1);
          }
          r || ht(a);
        }
        if (
          ((f = a.memoizedState),
          f !== null && ((f = f.dehydrated), f !== null))
        )
          return or(f) ? (a.lanes = 32) : (a.lanes = 536870912), null;
        Sa(a);
      }
      return (
        (f = l.children),
        (l = l.fallback),
        u
          ? (Na(a),
            (u = a.mode),
            (f = Vo({ mode: "hidden", children: f }, u)),
            (l = st(l, u, t, null)),
            (f.return = a),
            (l.return = a),
            (f.sibling = l),
            (a.child = f),
            (u = a.child),
            (u.memoizedState = ef(t)),
            (u.childLanes = af(e, d, t)),
            (a.memoizedState = $d),
            l)
          : (za(a), Yf(a, f))
      );
    }
    if (
      ((r = e.memoizedState), r !== null && ((f = r.dehydrated), f !== null))
    ) {
      if (o)
        a.flags & 256
          ? (za(a), (a.flags &= -257), (a = tf(e, a, t)))
          : a.memoizedState !== null
          ? (Na(a), (a.child = e.child), (a.flags |= 128), (a = null))
          : (Na(a),
            (u = l.fallback),
            (f = a.mode),
            (l = Vo({ mode: "visible", children: l.children }, f)),
            (u = st(u, f, t, null)),
            (u.flags |= 2),
            (l.return = a),
            (u.return = a),
            (l.sibling = u),
            (a.child = l),
            il(a, e.child, null, t),
            (l = a.child),
            (l.memoizedState = ef(t)),
            (l.childLanes = af(e, d, t)),
            (a.memoizedState = $d),
            (a = u));
      else if ((za(a), or(f))) {
        if (((d = f.nextSibling && f.nextSibling.dataset), d)) var n = d.dgst;
        (d = n),
          (l = Error(L(419))),
          (l.stack = ""),
          (l.digest = d),
          lu({ value: l, source: null, stack: null }),
          (a = tf(e, a, t));
      } else if (
        (ge || bu(e, a, t, !1), (d = (t & e.childLanes) !== 0), ge || d)
      ) {
        if (
          ((d = Y),
          d !== null &&
            ((l = t & -t),
            (l = (l & 42) !== 0 ? 1 : mr(l)),
            (l = (l & (d.suspendedLanes | t)) !== 0 ? 0 : l),
            l !== 0 && l !== r.retryLane))
        )
          throw ((r.retryLane = l), hl(e, l), He(d, e, l), Nc);
        f.data === "$?" || Wf(), (a = tf(e, a, t));
      } else
        f.data === "$?"
          ? ((a.flags |= 192), (a.child = e.child), (a = null))
          : ((e = r.treeContext),
            (ee = $e(f.nextSibling)),
            (Ae = a),
            (z = !0),
            (ct = null),
            (ua = !1),
            e !== null &&
              ((Xe[Ve++] = La),
              (Xe[Ve++] = va),
              (Xe[Ve++] = nt),
              (La = e.id),
              (va = e.overflow),
              (nt = a)),
            (a = Yf(a, l.children)),
            (a.flags |= 4096));
      return a;
    }
    return u
      ? (Na(a),
        (u = l.fallback),
        (f = a.mode),
        (r = e.child),
        (n = r.sibling),
        (l = ya(r, { mode: "hidden", children: l.children })),
        (l.subtreeFlags = r.subtreeFlags & 65011712),
        n !== null ? (u = ya(n, u)) : ((u = st(u, f, t, null)), (u.flags |= 2)),
        (u.return = a),
        (l.return = a),
        (l.sibling = u),
        (a.child = l),
        (l = u),
        (u = a.child),
        (f = e.child.memoizedState),
        f === null
          ? (f = ef(t))
          : ((r = f.cachePool),
            r !== null
              ? ((n = ie._currentValue),
                (r = r.parent !== n ? { parent: n, pool: n } : r))
              : (r = Qn()),
            (f = { baseLanes: f.baseLanes | t, cachePool: r })),
        (u.memoizedState = f),
        (u.childLanes = af(e, d, t)),
        (a.memoizedState = $d),
        l)
      : (za(a),
        (t = e.child),
        (e = t.sibling),
        (t = ya(t, { mode: "visible", children: l.children })),
        (t.return = a),
        (t.sibling = null),
        e !== null &&
          ((d = a.deletions),
          d === null ? ((a.deletions = [e]), (a.flags |= 16)) : d.push(e)),
        (a.child = t),
        (a.memoizedState = null),
        t);
  }
  function Yf(e, a) {
    return (
      (a = Vo({ mode: "visible", children: a }, e.mode)),
      (a.return = e),
      (e.child = a)
    );
  }
  function Vo(e, a) {
    return (
      (e = Oe(22, e, null, a)),
      (e.lanes = 0),
      (e.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null,
      }),
      e
    );
  }
  function tf(e, a, t) {
    return (
      il(a, e.child, null, t),
      (e = Yf(a, a.pendingProps.children)),
      (e.flags |= 2),
      (a.memoizedState = null),
      e
    );
  }
  function ks(e, a, t) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a), Uf(e.return, a, t);
  }
  function lf(e, a, t, l, u) {
    var o = e.memoizedState;
    o === null
      ? (e.memoizedState = {
          isBackwards: a,
          rendering: null,
          renderingStartTime: 0,
          last: l,
          tail: t,
          tailMode: u,
        })
      : ((o.isBackwards = a),
        (o.rendering = null),
        (o.renderingStartTime = 0),
        (o.last = l),
        (o.tail = t),
        (o.tailMode = u));
  }
  function Gc(e, a, t) {
    var l = a.pendingProps,
      u = l.revealOrder,
      o = l.tail;
    if ((xe(e, a, l.children, t), (l = se.current), (l & 2) !== 0))
      (l = (l & 1) | 2), (a.flags |= 128);
    else {
      if (e !== null && (e.flags & 128) !== 0)
        e: for (e = a.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && ks(e, t, a);
          else if (e.tag === 19) ks(e, t, a);
          else if (e.child !== null) {
            (e.child.return = e), (e = e.child);
            continue;
          }
          if (e === a) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === a) break e;
            e = e.return;
          }
          (e.sibling.return = e.return), (e = e.sibling);
        }
      l &= 1;
    }
    switch ((W(se, l), u)) {
      case "forwards":
        for (t = a.child, u = null; t !== null; )
          (e = t.alternate),
            e !== null && Go(e) === null && (u = t),
            (t = t.sibling);
        (t = u),
          t === null
            ? ((u = a.child), (a.child = null))
            : ((u = t.sibling), (t.sibling = null)),
          lf(a, !1, u, t, o);
        break;
      case "backwards":
        for (t = null, u = a.child, a.child = null; u !== null; ) {
          if (((e = u.alternate), e !== null && Go(e) === null)) {
            a.child = u;
            break;
          }
          (e = u.sibling), (u.sibling = t), (t = u), (u = e);
        }
        lf(a, !0, t, null, o);
        break;
      case "together":
        lf(a, !1, null, null, void 0);
        break;
      default:
        a.memoizedState = null;
    }
    return a.child;
  }
  function Aa(e, a, t) {
    if (
      (e !== null && (a.dependencies = e.dependencies),
      (et |= a.lanes),
      (t & a.childLanes) === 0)
    )
      if (e !== null) {
        if ((bu(e, a, t, !1), (t & a.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && a.child !== e.child) throw Error(L(153));
    if (a.child !== null) {
      for (
        e = a.child, t = ya(e, e.pendingProps), a.child = t, t.return = a;
        e.sibling !== null;

      )
        (e = e.sibling),
          (t = t.sibling = ya(e, e.pendingProps)),
          (t.return = a);
      t.sibling = null;
    }
    return a.child;
  }
  function _r(e, a) {
    return (e.lanes & a) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && zo(e)));
  }
  function fh(e, a, t) {
    switch (a.tag) {
      case 3:
        To(a, a.stateNode.containerInfo),
          Ea(a, ie, e.memoizedState.cache),
          vu();
        break;
      case 27:
      case 5:
        Sf(a);
        break;
      case 4:
        To(a, a.stateNode.containerInfo);
        break;
      case 10:
        Ea(a, a.type, a.memoizedProps.value);
        break;
      case 13:
        var l = a.memoizedState;
        if (l !== null)
          return l.dehydrated !== null
            ? (za(a), (a.flags |= 128), null)
            : (t & a.child.childLanes) !== 0
            ? Pc(e, a, t)
            : (za(a), (e = Aa(e, a, t)), e !== null ? e.sibling : null);
        za(a);
        break;
      case 19:
        var u = (e.flags & 128) !== 0;
        if (
          ((l = (t & a.childLanes) !== 0),
          l || (bu(e, a, t, !1), (l = (t & a.childLanes) !== 0)),
          u)
        ) {
          if (l) return Gc(e, a, t);
          a.flags |= 128;
        }
        if (
          ((u = a.memoizedState),
          u !== null &&
            ((u.rendering = null), (u.tail = null), (u.lastEffect = null)),
          W(se, se.current),
          l)
        )
          break;
        return null;
      case 22:
      case 23:
        return (a.lanes = 0), Fc(e, a, t);
      case 24:
        Ea(a, ie, e.memoizedState.cache);
    }
    return Aa(e, a, t);
  }
  function _c(e, a, t) {
    if (e !== null)
      if (e.memoizedProps !== a.pendingProps) ge = !0;
      else {
        if (!_r(e, t) && (a.flags & 128) === 0) return (ge = !1), fh(e, a, t);
        ge = (e.flags & 131072) !== 0;
      }
    else (ge = !1), z && (a.flags & 1048576) !== 0 && Vn(a, Eo, a.index);
    switch (((a.lanes = 0), a.tag)) {
      case 16:
        e: {
          e = a.pendingProps;
          var l = a.elementType,
            u = l._init;
          if (((l = u(l._payload)), (a.type = l), typeof l == "function"))
            Ir(l)
              ? ((e = vt(l, e)), (a.tag = 1), (a = Ds(null, a, l, e, t)))
              : ((a.tag = 0), (a = Vf(null, a, l, e, t)));
          else {
            if (l != null) {
              if (((u = l.$$typeof), u === sr)) {
                (a.tag = 11), (a = Is(null, a, l, e, t));
                break e;
              } else if (u === nr) {
                (a.tag = 14), (a = ws(null, a, l, e, t));
                break e;
              }
            }
            throw ((a = vf(l) || l), Error(L(306, a, "")));
          }
        }
        return a;
      case 0:
        return Vf(e, a, a.type, a.pendingProps, t);
      case 1:
        return (l = a.type), (u = vt(l, a.pendingProps)), Ds(e, a, l, u, t);
      case 3:
        e: {
          if ((To(a, a.stateNode.containerInfo), e === null))
            throw Error(L(387));
          l = a.pendingProps;
          var o = a.memoizedState;
          (u = o.element), zf(e, a), Yl(a, l, null, t);
          var d = a.memoizedState;
          if (
            ((l = d.cache),
            Ea(a, ie, l),
            l !== o.cache && qf(a, [ie], t, !0),
            Vl(),
            (l = d.element),
            o.isDehydrated)
          )
            if (
              ((o = { element: l, isDehydrated: !1, cache: d.cache }),
              (a.updateQueue.baseState = o),
              (a.memoizedState = o),
              a.flags & 256)
            ) {
              a = Ts(e, a, l, t);
              break e;
            } else if (l !== u) {
              (u = Qe(Error(L(424)), a)), lu(u), (a = Ts(e, a, l, t));
              break e;
            } else {
              switch (((e = a.stateNode.containerInfo), e.nodeType)) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (
                ee = $e(e.firstChild),
                  Ae = a,
                  z = !0,
                  ct = null,
                  ua = !0,
                  t = Bc(a, null, l, t),
                  a.child = t;
                t;

              )
                (t.flags = (t.flags & -3) | 4096), (t = t.sibling);
            }
          else {
            if ((vu(), l === u)) {
              a = Aa(e, a, t);
              break e;
            }
            xe(e, a, l, t);
          }
          a = a.child;
        }
        return a;
      case 26:
        return (
          Co(e, a),
          e === null
            ? (t = js(a.type, null, a.pendingProps, null))
              ? (a.memoizedState = t)
              : z ||
                ((t = a.type),
                (e = a.pendingProps),
                (l = Wo(Xa.current).createElement(t)),
                (l[ye] = a),
                (l[ke] = e),
                ve(l, t, e),
                pe(l),
                (a.stateNode = l))
            : (a.memoizedState = js(
                a.type,
                e.memoizedProps,
                a.pendingProps,
                e.memoizedState
              )),
          null
        );
      case 27:
        return (
          Sf(a),
          e === null &&
            z &&
            ((l = a.stateNode = Tm(a.type, a.pendingProps, Xa.current)),
            (Ae = a),
            (ua = !0),
            (u = ee),
            tt(a.type) ? ((dr = u), (ee = $e(l.firstChild))) : (ee = u)),
          xe(e, a, a.pendingProps.children, t),
          Co(e, a),
          e === null && (a.flags |= 4194304),
          a.child
        );
      case 5:
        return (
          e === null &&
            z &&
            ((u = l = ee) &&
              ((l = Uh(l, a.type, a.pendingProps, ua)),
              l !== null
                ? ((a.stateNode = l),
                  (Ae = a),
                  (ee = $e(l.firstChild)),
                  (ua = !1),
                  (u = !0))
                : (u = !1)),
            u || ht(a)),
          Sf(a),
          (u = a.type),
          (o = a.pendingProps),
          (d = e !== null ? e.memoizedProps : null),
          (l = o.children),
          lr(u, o) ? (l = null) : d !== null && lr(u, d) && (a.flags |= 32),
          a.memoizedState !== null &&
            ((u = Rr(e, a, $g, null, null, t)), (iu._currentValue = u)),
          Co(e, a),
          xe(e, a, l, t),
          a.child
        );
      case 6:
        return (
          e === null &&
            z &&
            ((e = t = ee) &&
              ((t = qh(t, a.pendingProps, ua)),
              t !== null
                ? ((a.stateNode = t), (Ae = a), (ee = null), (e = !0))
                : (e = !1)),
            e || ht(a)),
          null
        );
      case 13:
        return Pc(e, a, t);
      case 4:
        return (
          To(a, a.stateNode.containerInfo),
          (l = a.pendingProps),
          e === null ? (a.child = il(a, null, l, t)) : xe(e, a, l, t),
          a.child
        );
      case 11:
        return Is(e, a, a.type, a.pendingProps, t);
      case 7:
        return xe(e, a, a.pendingProps, t), a.child;
      case 8:
        return xe(e, a, a.pendingProps.children, t), a.child;
      case 12:
        return xe(e, a, a.pendingProps.children, t), a.child;
      case 10:
        return (
          (l = a.pendingProps),
          Ea(a, a.type, l.value),
          xe(e, a, l.children, t),
          a.child
        );
      case 9:
        return (
          (u = a.type._context),
          (l = a.pendingProps.children),
          xt(a),
          (u = Ce(u)),
          (l = l(u)),
          (a.flags |= 1),
          xe(e, a, l, t),
          a.child
        );
      case 14:
        return ws(e, a, a.type, a.pendingProps, t);
      case 15:
        return Hc(e, a, a.type, a.pendingProps, t);
      case 19:
        return Gc(e, a, t);
      case 31:
        return (
          (l = a.pendingProps),
          (t = a.mode),
          (l = { mode: l.mode, children: l.children }),
          e === null
            ? ((t = Vo(l, t)),
              (t.ref = a.ref),
              (a.child = t),
              (t.return = a),
              (a = t))
            : ((t = ya(e.child, l)),
              (t.ref = a.ref),
              (a.child = t),
              (t.return = a),
              (a = t)),
          a
        );
      case 22:
        return Fc(e, a, t);
      case 24:
        return (
          xt(a),
          (l = Ce(ie)),
          e === null
            ? ((u = Dr()),
              u === null &&
                ((u = Y),
                (o = Mr()),
                (u.pooledCache = o),
                o.refCount++,
                o !== null && (u.pooledCacheLanes |= t),
                (u = o)),
              (a.memoizedState = { parent: l, cache: u }),
              Tr(a),
              Ea(a, ie, u))
            : ((e.lanes & t) !== 0 && (zf(e, a), Yl(a, null, null, t), Vl()),
              (u = e.memoizedState),
              (o = a.memoizedState),
              u.parent !== l
                ? ((u = { parent: l, cache: l }),
                  (a.memoizedState = u),
                  a.lanes === 0 &&
                    (a.memoizedState = a.updateQueue.baseState = u),
                  Ea(a, ie, l))
                : ((l = o.cache),
                  Ea(a, ie, l),
                  l !== u.cache && qf(a, [ie], t, !0))),
          xe(e, a, a.pendingProps.children, t),
          a.child
        );
      case 29:
        throw a.pendingProps;
    }
    throw Error(L(156, a.tag));
  }
  function pa(e) {
    e.flags |= 4;
  }
  function Bs(e, a) {
    if (a.type !== "stylesheet" || (a.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !Rm(a))) {
      if (
        ((a = je.current),
        a !== null &&
          ((O & 4194048) === O
            ? ra !== null
            : ((O & 62914560) !== O && (O & 536870912) === 0) || a !== ra))
      )
        throw ((_l = Ef), Zn);
      e.flags |= 8192;
    }
  }
  function io(e, a) {
    a !== null && (e.flags |= 4),
      e.flags & 16384 &&
        ((a = e.tag !== 22 ? gn() : 536870912), (e.lanes |= a), (sl |= a));
  }
  function Bl(e, a) {
    if (!z)
      switch (e.tailMode) {
        case "hidden":
          a = e.tail;
          for (var t = null; a !== null; )
            a.alternate !== null && (t = a), (a = a.sibling);
          t === null ? (e.tail = null) : (t.sibling = null);
          break;
        case "collapsed":
          t = e.tail;
          for (var l = null; t !== null; )
            t.alternate !== null && (l = t), (t = t.sibling);
          l === null
            ? a || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (l.sibling = null);
      }
  }
  function $(e) {
    var a = e.alternate !== null && e.alternate.child === e.child,
      t = 0,
      l = 0;
    if (a)
      for (var u = e.child; u !== null; )
        (t |= u.lanes | u.childLanes),
          (l |= u.subtreeFlags & 65011712),
          (l |= u.flags & 65011712),
          (u.return = e),
          (u = u.sibling);
    else
      for (u = e.child; u !== null; )
        (t |= u.lanes | u.childLanes),
          (l |= u.subtreeFlags),
          (l |= u.flags),
          (u.return = e),
          (u = u.sibling);
    return (e.subtreeFlags |= l), (e.childLanes = t), a;
  }
  function rh(e, a, t) {
    var l = a.pendingProps;
    switch ((Ar(a), a.tag)) {
      case 31:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return $(a), null;
      case 1:
        return $(a), null;
      case 3:
        return (
          (t = a.stateNode),
          (l = null),
          e !== null && (l = e.memoizedState.cache),
          a.memoizedState.cache !== l && (a.flags |= 2048),
          Ca(ie),
          ll(),
          t.pendingContext &&
            ((t.context = t.pendingContext), (t.pendingContext = null)),
          (e === null || e.child === null) &&
            (Tl(a)
              ? pa(a)
              : e === null ||
                (e.memoizedState.isDehydrated && (a.flags & 256) === 0) ||
                ((a.flags |= 1024), fs())),
          $(a),
          null
        );
      case 26:
        return (
          (t = a.memoizedState),
          e === null
            ? (pa(a),
              t !== null ? ($(a), Bs(a, t)) : ($(a), (a.flags &= -16777217)))
            : t
            ? t !== e.memoizedState
              ? (pa(a), $(a), Bs(a, t))
              : ($(a), (a.flags &= -16777217))
            : (e.memoizedProps !== l && pa(a), $(a), (a.flags &= -16777217)),
          null
        );
      case 27:
        ko(a), (t = Xa.current);
        var u = a.type;
        if (e !== null && a.stateNode != null) e.memoizedProps !== l && pa(a);
        else {
          if (!l) {
            if (a.stateNode === null) throw Error(L(166));
            return $(a), null;
          }
          (e = da.current),
            Tl(a) ? os(a, e) : ((e = Tm(u, l, t)), (a.stateNode = e), pa(a));
        }
        return $(a), null;
      case 5:
        if ((ko(a), (t = a.type), e !== null && a.stateNode != null))
          e.memoizedProps !== l && pa(a);
        else {
          if (!l) {
            if (a.stateNode === null) throw Error(L(166));
            return $(a), null;
          }
          if (((e = da.current), Tl(a))) os(a, e);
          else {
            switch (((u = Wo(Xa.current)), e)) {
              case 1:
                e = u.createElementNS("http://www.w3.org/2000/svg", t);
                break;
              case 2:
                e = u.createElementNS("http://www.w3.org/1998/Math/MathML", t);
                break;
              default:
                switch (t) {
                  case "svg":
                    e = u.createElementNS("http://www.w3.org/2000/svg", t);
                    break;
                  case "math":
                    e = u.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      t
                    );
                    break;
                  case "script":
                    (e = u.createElement("div")),
                      (e.innerHTML = "<script></script>"),
                      (e = e.removeChild(e.firstChild));
                    break;
                  case "select":
                    (e =
                      typeof l.is == "string"
                        ? u.createElement("select", { is: l.is })
                        : u.createElement("select")),
                      l.multiple
                        ? (e.multiple = !0)
                        : l.size && (e.size = l.size);
                    break;
                  default:
                    e =
                      typeof l.is == "string"
                        ? u.createElement(t, { is: l.is })
                        : u.createElement(t);
                }
            }
            (e[ye] = a), (e[ke] = l);
            e: for (u = a.child; u !== null; ) {
              if (u.tag === 5 || u.tag === 6) e.appendChild(u.stateNode);
              else if (u.tag !== 4 && u.tag !== 27 && u.child !== null) {
                (u.child.return = u), (u = u.child);
                continue;
              }
              if (u === a) break e;
              for (; u.sibling === null; ) {
                if (u.return === null || u.return === a) break e;
                u = u.return;
              }
              (u.sibling.return = u.return), (u = u.sibling);
            }
            a.stateNode = e;
            e: switch ((ve(e, t, l), t)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                e = !!l.autoFocus;
                break e;
              case "img":
                e = !0;
                break e;
              default:
                e = !1;
            }
            e && pa(a);
          }
        }
        return $(a), (a.flags &= -16777217), null;
      case 6:
        if (e && a.stateNode != null) e.memoizedProps !== l && pa(a);
        else {
          if (typeof l != "string" && a.stateNode === null) throw Error(L(166));
          if (((e = Xa.current), Tl(a))) {
            if (
              ((e = a.stateNode),
              (t = a.memoizedProps),
              (l = null),
              (u = Ae),
              u !== null)
            )
              switch (u.tag) {
                case 27:
                case 5:
                  l = u.memoizedProps;
              }
            (e[ye] = a),
              (e = !!(
                e.nodeValue === t ||
                (l !== null && l.suppressHydrationWarning === !0) ||
                Am(e.nodeValue, t)
              )),
              e || ht(a);
          } else (e = Wo(e).createTextNode(l)), (e[ye] = a), (a.stateNode = e);
        }
        return $(a), null;
      case 13:
        if (
          ((l = a.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((u = Tl(a)), l !== null && l.dehydrated !== null)) {
            if (e === null) {
              if (!u) throw Error(L(318));
              if (
                ((u = a.memoizedState),
                (u = u !== null ? u.dehydrated : null),
                !u)
              )
                throw Error(L(317));
              u[ye] = a;
            } else
              vu(),
                (a.flags & 128) === 0 && (a.memoizedState = null),
                (a.flags |= 4);
            $(a), (u = !1);
          } else
            (u = fs()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = u),
              (u = !0);
          if (!u) return a.flags & 256 ? (Sa(a), a) : (Sa(a), null);
        }
        if ((Sa(a), (a.flags & 128) !== 0)) return (a.lanes = t), a;
        if (
          ((t = l !== null), (e = e !== null && e.memoizedState !== null), t)
        ) {
          (l = a.child),
            (u = null),
            l.alternate !== null &&
              l.alternate.memoizedState !== null &&
              l.alternate.memoizedState.cachePool !== null &&
              (u = l.alternate.memoizedState.cachePool.pool);
          var o = null;
          l.memoizedState !== null &&
            l.memoizedState.cachePool !== null &&
            (o = l.memoizedState.cachePool.pool),
            o !== u && (l.flags |= 2048);
        }
        return (
          t !== e && t && (a.child.flags |= 8192),
          io(a, a.updateQueue),
          $(a),
          null
        );
      case 4:
        return ll(), e === null && Jr(a.stateNode.containerInfo), $(a), null;
      case 10:
        return Ca(a.type), $(a), null;
      case 19:
        if ((he(se), (u = a.memoizedState), u === null)) return $(a), null;
        if (((l = (a.flags & 128) !== 0), (o = u.rendering), o === null))
          if (l) Bl(u, !1);
          else {
            if (ae !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = a.child; e !== null; ) {
                if (((o = Go(e)), o !== null)) {
                  for (
                    a.flags |= 128,
                      Bl(u, !1),
                      e = o.updateQueue,
                      a.updateQueue = e,
                      io(a, e),
                      a.subtreeFlags = 0,
                      e = t,
                      t = a.child;
                    t !== null;

                  )
                    Xn(t, e), (t = t.sibling);
                  return W(se, (se.current & 1) | 2), a.child;
                }
                e = e.sibling;
              }
            u.tail !== null &&
              fa() > Qo &&
              ((a.flags |= 128), (l = !0), Bl(u, !1), (a.lanes = 4194304));
          }
        else {
          if (!l)
            if (((e = Go(o)), e !== null)) {
              if (
                ((a.flags |= 128),
                (l = !0),
                (e = e.updateQueue),
                (a.updateQueue = e),
                io(a, e),
                Bl(u, !0),
                u.tail === null &&
                  u.tailMode === "hidden" &&
                  !o.alternate &&
                  !z)
              )
                return $(a), null;
            } else
              2 * fa() - u.renderingStartTime > Qo &&
                t !== 536870912 &&
                ((a.flags |= 128), (l = !0), Bl(u, !1), (a.lanes = 4194304));
          u.isBackwards
            ? ((o.sibling = a.child), (a.child = o))
            : ((e = u.last),
              e !== null ? (e.sibling = o) : (a.child = o),
              (u.last = o));
        }
        return u.tail !== null
          ? ((a = u.tail),
            (u.rendering = a),
            (u.tail = a.sibling),
            (u.renderingStartTime = fa()),
            (a.sibling = null),
            (e = se.current),
            W(se, l ? (e & 1) | 2 : e & 1),
            a)
          : ($(a), null);
      case 22:
      case 23:
        return (
          Sa(a),
          kr(),
          (l = a.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== l && (a.flags |= 8192)
            : l && (a.flags |= 8192),
          l
            ? (t & 536870912) !== 0 &&
              (a.flags & 128) === 0 &&
              ($(a), a.subtreeFlags & 6 && (a.flags |= 8192))
            : $(a),
          (t = a.updateQueue),
          t !== null && io(a, t.retryQueue),
          (t = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (t = e.memoizedState.cachePool.pool),
          (l = null),
          a.memoizedState !== null &&
            a.memoizedState.cachePool !== null &&
            (l = a.memoizedState.cachePool.pool),
          l !== t && (a.flags |= 2048),
          e !== null && he(mt),
          null
        );
      case 24:
        return (
          (t = null),
          e !== null && (t = e.memoizedState.cache),
          a.memoizedState.cache !== t && (a.flags |= 2048),
          Ca(ie),
          $(a),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(L(156, a.tag));
  }
  function ih(e, a) {
    switch ((Ar(a), a.tag)) {
      case 1:
        return (
          (e = a.flags), e & 65536 ? ((a.flags = (e & -65537) | 128), a) : null
        );
      case 3:
        return (
          Ca(ie),
          ll(),
          (e = a.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((a.flags = (e & -65537) | 128), a)
            : null
        );
      case 26:
      case 27:
      case 5:
        return ko(a), null;
      case 13:
        if (
          (Sa(a), (e = a.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (a.alternate === null) throw Error(L(340));
          vu();
        }
        return (
          (e = a.flags), e & 65536 ? ((a.flags = (e & -65537) | 128), a) : null
        );
      case 19:
        return he(se), null;
      case 4:
        return ll(), null;
      case 10:
        return Ca(a.type), null;
      case 22:
      case 23:
        return (
          Sa(a),
          kr(),
          e !== null && he(mt),
          (e = a.flags),
          e & 65536 ? ((a.flags = (e & -65537) | 128), a) : null
        );
      case 24:
        return Ca(ie), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Xc(e, a) {
    switch ((Ar(a), a.tag)) {
      case 3:
        Ca(ie), ll();
        break;
      case 26:
      case 27:
      case 5:
        ko(a);
        break;
      case 4:
        ll();
        break;
      case 13:
        Sa(a);
        break;
      case 19:
        he(se);
        break;
      case 10:
        Ca(a.type);
        break;
      case 22:
      case 23:
        Sa(a), kr(), e !== null && he(mt);
        break;
      case 24:
        Ca(ie);
    }
  }
  function wu(e, a) {
    try {
      var t = a.updateQueue,
        l = t !== null ? t.lastEffect : null;
      if (l !== null) {
        var u = l.next;
        t = u;
        do {
          if ((t.tag & e) === e) {
            l = void 0;
            var o = t.create,
              d = t.inst;
            (l = o()), (d.destroy = l);
          }
          t = t.next;
        } while (t !== u);
      }
    } catch (f) {
      V(a, a.return, f);
    }
  }
  function $a(e, a, t) {
    try {
      var l = a.updateQueue,
        u = l !== null ? l.lastEffect : null;
      if (u !== null) {
        var o = u.next;
        l = o;
        do {
          if ((l.tag & e) === e) {
            var d = l.inst,
              f = d.destroy;
            if (f !== void 0) {
              (d.destroy = void 0), (u = a);
              var r = t,
                n = f;
              try {
                n();
              } catch (g) {
                V(u, r, g);
              }
            }
          }
          l = l.next;
        } while (l !== o);
      }
    } catch (g) {
      V(a, a.return, g);
    }
  }
  function Vc(e) {
    var a = e.updateQueue;
    if (a !== null) {
      var t = e.stateNode;
      try {
        Jn(a, t);
      } catch (l) {
        V(e, e.return, l);
      }
    }
  }
  function Yc(e, a, t) {
    (t.props = vt(e.type, e.memoizedProps)), (t.state = e.memoizedState);
    try {
      t.componentWillUnmount();
    } catch (l) {
      V(e, a, l);
    }
  }
  function Zl(e, a) {
    try {
      var t = e.ref;
      if (t !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var l = e.stateNode;
            break;
          case 30:
            l = e.stateNode;
            break;
          default:
            l = e.stateNode;
        }
        typeof t == "function" ? (e.refCleanup = t(l)) : (t.current = l);
      }
    } catch (u) {
      V(e, a, u);
    }
  }
  function oa(e, a) {
    var t = e.ref,
      l = e.refCleanup;
    if (t !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (u) {
          V(e, a, u);
        } finally {
          (e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null);
        }
      else if (typeof t == "function")
        try {
          t(null);
        } catch (u) {
          V(e, a, u);
        }
      else t.current = null;
  }
  function Qc(e) {
    var a = e.type,
      t = e.memoizedProps,
      l = e.stateNode;
    try {
      e: switch (a) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          t.autoFocus && l.focus();
          break e;
        case "img":
          t.src ? (l.src = t.src) : t.srcSet && (l.srcset = t.srcSet);
      }
    } catch (u) {
      V(e, e.return, u);
    }
  }
  function uf(e, a, t) {
    try {
      var l = e.stateNode;
      Dh(l, e.type, t, a), (l[ke] = a);
    } catch (u) {
      V(e, e.return, u);
    }
  }
  function Zc(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && tt(e.type)) ||
      e.tag === 4
    );
  }
  function of(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || Zc(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

      ) {
        if (
          (e.tag === 27 && tt(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        )
          continue e;
        (e.child.return = e), (e = e.child);
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Qf(e, a, t) {
    var l = e.tag;
    if (l === 5 || l === 6)
      (e = e.stateNode),
        a
          ? (t.nodeType === 9
              ? t.body
              : t.nodeName === "HTML"
              ? t.ownerDocument.body
              : t
            ).insertBefore(e, a)
          : ((a =
              t.nodeType === 9
                ? t.body
                : t.nodeName === "HTML"
                ? t.ownerDocument.body
                : t),
            a.appendChild(e),
            (t = t._reactRootContainer),
            t != null || a.onclick !== null || (a.onclick = xd));
    else if (
      l !== 4 &&
      (l === 27 && tt(e.type) && ((t = e.stateNode), (a = null)),
      (e = e.child),
      e !== null)
    )
      for (Qf(e, a, t), e = e.sibling; e !== null; )
        Qf(e, a, t), (e = e.sibling);
  }
  function Yo(e, a, t) {
    var l = e.tag;
    if (l === 5 || l === 6)
      (e = e.stateNode), a ? t.insertBefore(e, a) : t.appendChild(e);
    else if (
      l !== 4 &&
      (l === 27 && tt(e.type) && (t = e.stateNode), (e = e.child), e !== null)
    )
      for (Yo(e, a, t), e = e.sibling; e !== null; )
        Yo(e, a, t), (e = e.sibling);
  }
  function jc(e) {
    var a = e.stateNode,
      t = e.memoizedProps;
    try {
      for (var l = e.type, u = a.attributes; u.length; )
        a.removeAttributeNode(u[0]);
      ve(a, l, t), (a[ye] = e), (a[ke] = t);
    } catch (o) {
      V(e, e.return, o);
    }
  }
  var ha = !1,
    ue = !1,
    df = !1,
    Rs = typeof WeakSet == "function" ? WeakSet : Set,
    me = null;
  function sh(e, a) {
    if (((e = e.containerInfo), (ar = td), (e = En(e)), Sr(e))) {
      if ("selectionStart" in e)
        var t = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          t = ((t = e.ownerDocument) && t.defaultView) || window;
          var l = t.getSelection && t.getSelection();
          if (l && l.rangeCount !== 0) {
            t = l.anchorNode;
            var u = l.anchorOffset,
              o = l.focusNode;
            l = l.focusOffset;
            try {
              t.nodeType, o.nodeType;
            } catch {
              t = null;
              break e;
            }
            var d = 0,
              f = -1,
              r = -1,
              n = 0,
              g = 0,
              x = e,
              m = null;
            a: for (;;) {
              for (
                var p;
                x !== t || (u !== 0 && x.nodeType !== 3) || (f = d + u),
                  x !== o || (l !== 0 && x.nodeType !== 3) || (r = d + l),
                  x.nodeType === 3 && (d += x.nodeValue.length),
                  (p = x.firstChild) !== null;

              )
                (m = x), (x = p);
              for (;;) {
                if (x === e) break a;
                if (
                  (m === t && ++n === u && (f = d),
                  m === o && ++g === l && (r = d),
                  (p = x.nextSibling) !== null)
                )
                  break;
                (x = m), (m = x.parentNode);
              }
              x = p;
            }
            t = f === -1 || r === -1 ? null : { start: f, end: r };
          } else t = null;
        }
      t = t || { start: 0, end: 0 };
    } else t = null;
    for (
      tr = { focusedElem: e, selectionRange: t }, td = !1, me = a;
      me !== null;

    )
      if (
        ((a = me), (e = a.child), (a.subtreeFlags & 1024) !== 0 && e !== null)
      )
        (e.return = a), (me = e);
      else
        for (; me !== null; ) {
          switch (((a = me), (o = a.alternate), (e = a.flags), a.tag)) {
            case 0:
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && o !== null) {
                (e = void 0),
                  (t = a),
                  (u = o.memoizedProps),
                  (o = o.memoizedState),
                  (l = t.stateNode);
                try {
                  var w = vt(t.type, u, t.elementType === t.type);
                  (e = l.getSnapshotBeforeUpdate(w, o)),
                    (l.__reactInternalSnapshotBeforeUpdate = e);
                } catch (S) {
                  V(t, t.return, S);
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (
                  ((e = a.stateNode.containerInfo), (t = e.nodeType), t === 9)
                )
                  ur(e);
                else if (t === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      ur(e);
                      break;
                    default:
                      e.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((e & 1024) !== 0) throw Error(L(163));
          }
          if (((e = a.sibling), e !== null)) {
            (e.return = a.return), (me = e);
            break;
          }
          me = a.return;
        }
  }
  function Kc(e, a, t) {
    var l = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ra(e, t), l & 4 && wu(5, t);
        break;
      case 1:
        if ((Ra(e, t), l & 4))
          if (((e = t.stateNode), a === null))
            try {
              e.componentDidMount();
            } catch (d) {
              V(t, t.return, d);
            }
          else {
            var u = vt(t.type, a.memoizedProps);
            a = a.memoizedState;
            try {
              e.componentDidUpdate(u, a, e.__reactInternalSnapshotBeforeUpdate);
            } catch (d) {
              V(t, t.return, d);
            }
          }
        l & 64 && Vc(t), l & 512 && Zl(t, t.return);
        break;
      case 3:
        if ((Ra(e, t), l & 64 && ((e = t.updateQueue), e !== null))) {
          if (((a = null), t.child !== null))
            switch (t.child.tag) {
              case 27:
              case 5:
                a = t.child.stateNode;
                break;
              case 1:
                a = t.child.stateNode;
            }
          try {
            Jn(e, a);
          } catch (d) {
            V(t, t.return, d);
          }
        }
        break;
      case 27:
        a === null && l & 4 && jc(t);
      case 26:
      case 5:
        Ra(e, t), a === null && l & 4 && Qc(t), l & 512 && Zl(t, t.return);
        break;
      case 12:
        Ra(e, t);
        break;
      case 13:
        Ra(e, t),
          l & 4 && $c(e, t),
          l & 64 &&
            ((e = t.memoizedState),
            e !== null &&
              ((e = e.dehydrated),
              e !== null && ((t = vh.bind(null, t)), Oh(e, t))));
        break;
      case 22:
        if (((l = t.memoizedState !== null || ha), !l)) {
          (a = (a !== null && a.memoizedState !== null) || ue), (u = ha);
          var o = ue;
          (ha = l),
            (ue = a) && !o ? Ua(e, t, (t.subtreeFlags & 8772) !== 0) : Ra(e, t),
            (ha = u),
            (ue = o);
        }
        break;
      case 30:
        break;
      default:
        Ra(e, t);
    }
  }
  function Jc(e) {
    var a = e.alternate;
    a !== null && ((e.alternate = null), Jc(a)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((a = e.stateNode), a !== null && gr(a)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null);
  }
  var J = null,
    De = !1;
  function ga(e, a, t) {
    for (t = t.child; t !== null; ) Wc(e, a, t), (t = t.sibling);
  }
  function Wc(e, a, t) {
    if (Ee && typeof Ee.onCommitFiberUnmount == "function")
      try {
        Ee.onCommitFiberUnmount(pu, t);
      } catch {}
    switch (t.tag) {
      case 26:
        ue || oa(t, a),
          ga(e, a, t),
          t.memoizedState
            ? t.memoizedState.count--
            : t.stateNode && ((t = t.stateNode), t.parentNode.removeChild(t));
        break;
      case 27:
        ue || oa(t, a);
        var l = J,
          u = De;
        tt(t.type) && ((J = t.stateNode), (De = !1)),
          ga(e, a, t),
          Wl(t.stateNode),
          (J = l),
          (De = u);
        break;
      case 5:
        ue || oa(t, a);
      case 6:
        if (
          ((l = J),
          (u = De),
          (J = null),
          ga(e, a, t),
          (J = l),
          (De = u),
          J !== null)
        )
          if (De)
            try {
              (J.nodeType === 9
                ? J.body
                : J.nodeName === "HTML"
                ? J.ownerDocument.body
                : J
              ).removeChild(t.stateNode);
            } catch (o) {
              V(t, a, o);
            }
          else
            try {
              J.removeChild(t.stateNode);
            } catch (o) {
              V(t, a, o);
            }
        break;
      case 18:
        J !== null &&
          (De
            ? ((e = J),
              Ys(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                  ? e.ownerDocument.body
                  : e,
                t.stateNode
              ),
              cu(e))
            : Ys(J, t.stateNode));
        break;
      case 4:
        (l = J),
          (u = De),
          (J = t.stateNode.containerInfo),
          (De = !0),
          ga(e, a, t),
          (J = l),
          (De = u);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ue || $a(2, t, a), ue || $a(4, t, a), ga(e, a, t);
        break;
      case 1:
        ue ||
          (oa(t, a),
          (l = t.stateNode),
          typeof l.componentWillUnmount == "function" && Yc(t, a, l)),
          ga(e, a, t);
        break;
      case 21:
        ga(e, a, t);
        break;
      case 22:
        (ue = (l = ue) || t.memoizedState !== null), ga(e, a, t), (ue = l);
        break;
      default:
        ga(e, a, t);
    }
  }
  function $c(e, a) {
    if (
      a.memoizedState === null &&
      ((e = a.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        cu(e);
      } catch (t) {
        V(a, a.return, t);
      }
  }
  function nh(e) {
    switch (e.tag) {
      case 13:
      case 19:
        var a = e.stateNode;
        return a === null && (a = e.stateNode = new Rs()), a;
      case 22:
        return (
          (e = e.stateNode),
          (a = e._retryCache),
          a === null && (a = e._retryCache = new Rs()),
          a
        );
      default:
        throw Error(L(435, e.tag));
    }
  }
  function ff(e, a) {
    var t = nh(e);
    a.forEach(function (l) {
      var u = bh.bind(null, e, l);
      t.has(l) || (t.add(l), l.then(u, u));
    });
  }
  function Re(e, a) {
    var t = a.deletions;
    if (t !== null)
      for (var l = 0; l < t.length; l++) {
        var u = t[l],
          o = e,
          d = a,
          f = d;
        e: for (; f !== null; ) {
          switch (f.tag) {
            case 27:
              if (tt(f.type)) {
                (J = f.stateNode), (De = !1);
                break e;
              }
              break;
            case 5:
              (J = f.stateNode), (De = !1);
              break e;
            case 3:
            case 4:
              (J = f.stateNode.containerInfo), (De = !0);
              break e;
          }
          f = f.return;
        }
        if (J === null) throw Error(L(160));
        Wc(o, d, u),
          (J = null),
          (De = !1),
          (o = u.alternate),
          o !== null && (o.return = null),
          (u.return = null);
      }
    if (a.subtreeFlags & 13878)
      for (a = a.child; a !== null; ) em(a, e), (a = a.sibling);
  }
  var We = null;
  function em(e, a) {
    var t = e.alternate,
      l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Re(a, e),
          Ue(e),
          l & 4 && ($a(3, e, e.return), wu(3, e), $a(5, e, e.return));
        break;
      case 1:
        Re(a, e),
          Ue(e),
          l & 512 && (ue || t === null || oa(t, t.return)),
          l & 64 &&
            ha &&
            ((e = e.updateQueue),
            e !== null &&
              ((l = e.callbacks),
              l !== null &&
                ((t = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = t === null ? l : t.concat(l)))));
        break;
      case 26:
        var u = We;
        if (
          (Re(a, e),
          Ue(e),
          l & 512 && (ue || t === null || oa(t, t.return)),
          l & 4)
        ) {
          var o = t !== null ? t.memoizedState : null;
          if (((l = e.memoizedState), t === null))
            if (l === null)
              if (e.stateNode === null) {
                e: {
                  (l = e.type),
                    (t = e.memoizedProps),
                    (u = u.ownerDocument || u);
                  a: switch (l) {
                    case "title":
                      (o = u.getElementsByTagName("title")[0]),
                        (!o ||
                          o[xu] ||
                          o[ye] ||
                          o.namespaceURI === "http://www.w3.org/2000/svg" ||
                          o.hasAttribute("itemprop")) &&
                          ((o = u.createElement(l)),
                          u.head.insertBefore(
                            o,
                            u.querySelector("head > title")
                          )),
                        ve(o, l, t),
                        (o[ye] = e),
                        pe(o),
                        (l = o);
                      break e;
                    case "link":
                      var d = Js("link", "href", u).get(l + (t.href || ""));
                      if (d) {
                        for (var f = 0; f < d.length; f++)
                          if (
                            ((o = d[f]),
                            o.getAttribute("href") ===
                              (t.href == null || t.href === ""
                                ? null
                                : t.href) &&
                              o.getAttribute("rel") ===
                                (t.rel == null ? null : t.rel) &&
                              o.getAttribute("title") ===
                                (t.title == null ? null : t.title) &&
                              o.getAttribute("crossorigin") ===
                                (t.crossOrigin == null ? null : t.crossOrigin))
                          ) {
                            d.splice(f, 1);
                            break a;
                          }
                      }
                      (o = u.createElement(l)),
                        ve(o, l, t),
                        u.head.appendChild(o);
                      break;
                    case "meta":
                      if (
                        (d = Js("meta", "content", u).get(
                          l + (t.content || "")
                        ))
                      ) {
                        for (f = 0; f < d.length; f++)
                          if (
                            ((o = d[f]),
                            o.getAttribute("content") ===
                              (t.content == null ? null : "" + t.content) &&
                              o.getAttribute("name") ===
                                (t.name == null ? null : t.name) &&
                              o.getAttribute("property") ===
                                (t.property == null ? null : t.property) &&
                              o.getAttribute("http-equiv") ===
                                (t.httpEquiv == null ? null : t.httpEquiv) &&
                              o.getAttribute("charset") ===
                                (t.charSet == null ? null : t.charSet))
                          ) {
                            d.splice(f, 1);
                            break a;
                          }
                      }
                      (o = u.createElement(l)),
                        ve(o, l, t),
                        u.head.appendChild(o);
                      break;
                    default:
                      throw Error(L(468, l));
                  }
                  (o[ye] = e), pe(o), (l = o);
                }
                e.stateNode = l;
              } else Ws(u, e.type, e.stateNode);
            else e.stateNode = Ks(u, l, e.memoizedProps);
          else
            o !== l
              ? (o === null
                  ? t.stateNode !== null &&
                    ((t = t.stateNode), t.parentNode.removeChild(t))
                  : o.count--,
                l === null
                  ? Ws(u, e.type, e.stateNode)
                  : Ks(u, l, e.memoizedProps))
              : l === null &&
                e.stateNode !== null &&
                uf(e, e.memoizedProps, t.memoizedProps);
        }
        break;
      case 27:
        Re(a, e),
          Ue(e),
          l & 512 && (ue || t === null || oa(t, t.return)),
          t !== null && l & 4 && uf(e, e.memoizedProps, t.memoizedProps);
        break;
      case 5:
        if (
          (Re(a, e),
          Ue(e),
          l & 512 && (ue || t === null || oa(t, t.return)),
          e.flags & 32)
        ) {
          u = e.stateNode;
          try {
            ol(u, "");
          } catch (p) {
            V(e, e.return, p);
          }
        }
        l & 4 &&
          e.stateNode != null &&
          ((u = e.memoizedProps), uf(e, u, t !== null ? t.memoizedProps : u)),
          l & 1024 && (df = !0);
        break;
      case 6:
        if ((Re(a, e), Ue(e), l & 4)) {
          if (e.stateNode === null) throw Error(L(162));
          (l = e.memoizedProps), (t = e.stateNode);
          try {
            t.nodeValue = l;
          } catch (p) {
            V(e, e.return, p);
          }
        }
        break;
      case 3:
        if (
          ((Ao = null),
          (u = We),
          (We = $o(a.containerInfo)),
          Re(a, e),
          (We = u),
          Ue(e),
          l & 4 && t !== null && t.memoizedState.isDehydrated)
        )
          try {
            cu(a.containerInfo);
          } catch (p) {
            V(e, e.return, p);
          }
        df && ((df = !1), am(e));
        break;
      case 4:
        (l = We),
          (We = $o(e.stateNode.containerInfo)),
          Re(a, e),
          Ue(e),
          (We = l);
        break;
      case 12:
        Re(a, e), Ue(e);
        break;
      case 13:
        Re(a, e),
          Ue(e),
          e.child.flags & 8192 &&
            (e.memoizedState !== null) !=
              (t !== null && t.memoizedState !== null) &&
            (Zr = fa()),
          l & 4 &&
            ((l = e.updateQueue),
            l !== null && ((e.updateQueue = null), ff(e, l)));
        break;
      case 22:
        u = e.memoizedState !== null;
        var r = t !== null && t.memoizedState !== null,
          n = ha,
          g = ue;
        if (
          ((ha = n || u),
          (ue = g || r),
          Re(a, e),
          (ue = g),
          (ha = n),
          Ue(e),
          l & 8192)
        )
          e: for (
            a = e.stateNode,
              a._visibility = u ? a._visibility & -2 : a._visibility | 1,
              u && (t === null || r || ha || ue || rt(e)),
              t = null,
              a = e;
            ;

          ) {
            if (a.tag === 5 || a.tag === 26) {
              if (t === null) {
                r = t = a;
                try {
                  if (((o = r.stateNode), u))
                    (d = o.style),
                      typeof d.setProperty == "function"
                        ? d.setProperty("display", "none", "important")
                        : (d.display = "none");
                  else {
                    f = r.stateNode;
                    var x = r.memoizedProps.style,
                      m =
                        x != null && x.hasOwnProperty("display")
                          ? x.display
                          : null;
                    f.style.display =
                      m == null || typeof m == "boolean" ? "" : ("" + m).trim();
                  }
                } catch (p) {
                  V(r, r.return, p);
                }
              }
            } else if (a.tag === 6) {
              if (t === null) {
                r = a;
                try {
                  r.stateNode.nodeValue = u ? "" : r.memoizedProps;
                } catch (p) {
                  V(r, r.return, p);
                }
              }
            } else if (
              ((a.tag !== 22 && a.tag !== 23) ||
                a.memoizedState === null ||
                a === e) &&
              a.child !== null
            ) {
              (a.child.return = a), (a = a.child);
              continue;
            }
            if (a === e) break e;
            for (; a.sibling === null; ) {
              if (a.return === null || a.return === e) break e;
              t === a && (t = null), (a = a.return);
            }
            t === a && (t = null),
              (a.sibling.return = a.return),
              (a = a.sibling);
          }
        l & 4 &&
          ((l = e.updateQueue),
          l !== null &&
            ((t = l.retryQueue),
            t !== null && ((l.retryQueue = null), ff(e, t))));
        break;
      case 19:
        Re(a, e),
          Ue(e),
          l & 4 &&
            ((l = e.updateQueue),
            l !== null && ((e.updateQueue = null), ff(e, l)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Re(a, e), Ue(e);
    }
  }
  function Ue(e) {
    var a = e.flags;
    if (a & 2) {
      try {
        for (var t, l = e.return; l !== null; ) {
          if (Zc(l)) {
            t = l;
            break;
          }
          l = l.return;
        }
        if (t == null) throw Error(L(160));
        switch (t.tag) {
          case 27:
            var u = t.stateNode,
              o = of(e);
            Yo(e, o, u);
            break;
          case 5:
            var d = t.stateNode;
            t.flags & 32 && (ol(d, ""), (t.flags &= -33));
            var f = of(e);
            Yo(e, f, d);
            break;
          case 3:
          case 4:
            var r = t.stateNode.containerInfo,
              n = of(e);
            Qf(e, n, r);
            break;
          default:
            throw Error(L(161));
        }
      } catch (g) {
        V(e, e.return, g);
      }
      e.flags &= -3;
    }
    a & 4096 && (e.flags &= -4097);
  }
  function am(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var a = e;
        am(a),
          a.tag === 5 && a.flags & 1024 && a.stateNode.reset(),
          (e = e.sibling);
      }
  }
  function Ra(e, a) {
    if (a.subtreeFlags & 8772)
      for (a = a.child; a !== null; ) Kc(e, a.alternate, a), (a = a.sibling);
  }
  function rt(e) {
    for (e = e.child; e !== null; ) {
      var a = e;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          $a(4, a, a.return), rt(a);
          break;
        case 1:
          oa(a, a.return);
          var t = a.stateNode;
          typeof t.componentWillUnmount == "function" && Yc(a, a.return, t),
            rt(a);
          break;
        case 27:
          Wl(a.stateNode);
        case 26:
        case 5:
          oa(a, a.return), rt(a);
          break;
        case 22:
          a.memoizedState === null && rt(a);
          break;
        case 30:
          rt(a);
          break;
        default:
          rt(a);
      }
      e = e.sibling;
    }
  }
  function Ua(e, a, t) {
    for (t = t && (a.subtreeFlags & 8772) !== 0, a = a.child; a !== null; ) {
      var l = a.alternate,
        u = e,
        o = a,
        d = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Ua(u, o, t), wu(4, o);
          break;
        case 1:
          if (
            (Ua(u, o, t),
            (l = o),
            (u = l.stateNode),
            typeof u.componentDidMount == "function")
          )
            try {
              u.componentDidMount();
            } catch (n) {
              V(l, l.return, n);
            }
          if (((l = o), (u = l.updateQueue), u !== null)) {
            var f = l.stateNode;
            try {
              var r = u.shared.hiddenCallbacks;
              if (r !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < r.length; u++)
                  Kn(r[u], f);
            } catch (n) {
              V(l, l.return, n);
            }
          }
          t && d & 64 && Vc(o), Zl(o, o.return);
          break;
        case 27:
          jc(o);
        case 26:
        case 5:
          Ua(u, o, t), t && l === null && d & 4 && Qc(o), Zl(o, o.return);
          break;
        case 12:
          Ua(u, o, t);
          break;
        case 13:
          Ua(u, o, t), t && d & 4 && $c(u, o);
          break;
        case 22:
          o.memoizedState === null && Ua(u, o, t), Zl(o, o.return);
          break;
        case 30:
          break;
        default:
          Ua(u, o, t);
      }
      a = a.sibling;
    }
  }
  function Xr(e, a) {
    var t = null;
    e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (t = e.memoizedState.cachePool.pool),
      (e = null),
      a.memoizedState !== null &&
        a.memoizedState.cachePool !== null &&
        (e = a.memoizedState.cachePool.pool),
      e !== t && (e != null && e.refCount++, t != null && Su(t));
  }
  function Vr(e, a) {
    (e = null),
      a.alternate !== null && (e = a.alternate.memoizedState.cache),
      (a = a.memoizedState.cache),
      a !== e && (a.refCount++, e != null && Su(e));
  }
  function la(e, a, t, l) {
    if (a.subtreeFlags & 10256)
      for (a = a.child; a !== null; ) tm(e, a, t, l), (a = a.sibling);
  }
  function tm(e, a, t, l) {
    var u = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        la(e, a, t, l), u & 2048 && wu(9, a);
        break;
      case 1:
        la(e, a, t, l);
        break;
      case 3:
        la(e, a, t, l),
          u & 2048 &&
            ((e = null),
            a.alternate !== null && (e = a.alternate.memoizedState.cache),
            (a = a.memoizedState.cache),
            a !== e && (a.refCount++, e != null && Su(e)));
        break;
      case 12:
        if (u & 2048) {
          la(e, a, t, l), (e = a.stateNode);
          try {
            var o = a.memoizedProps,
              d = o.id,
              f = o.onPostCommit;
            typeof f == "function" &&
              f(
                d,
                a.alternate === null ? "mount" : "update",
                e.passiveEffectDuration,
                -0
              );
          } catch (r) {
            V(a, a.return, r);
          }
        } else la(e, a, t, l);
        break;
      case 13:
        la(e, a, t, l);
        break;
      case 23:
        break;
      case 22:
        (o = a.stateNode),
          (d = a.alternate),
          a.memoizedState !== null
            ? o._visibility & 2
              ? la(e, a, t, l)
              : jl(e, a)
            : o._visibility & 2
            ? la(e, a, t, l)
            : ((o._visibility |= 2),
              Ot(e, a, t, l, (a.subtreeFlags & 10256) !== 0)),
          u & 2048 && Xr(d, a);
        break;
      case 24:
        la(e, a, t, l), u & 2048 && Vr(a.alternate, a);
        break;
      default:
        la(e, a, t, l);
    }
  }
  function Ot(e, a, t, l, u) {
    for (u = u && (a.subtreeFlags & 10256) !== 0, a = a.child; a !== null; ) {
      var o = e,
        d = a,
        f = t,
        r = l,
        n = d.flags;
      switch (d.tag) {
        case 0:
        case 11:
        case 15:
          Ot(o, d, f, r, u), wu(8, d);
          break;
        case 23:
          break;
        case 22:
          var g = d.stateNode;
          d.memoizedState !== null
            ? g._visibility & 2
              ? Ot(o, d, f, r, u)
              : jl(o, d)
            : ((g._visibility |= 2), Ot(o, d, f, r, u)),
            u && n & 2048 && Xr(d.alternate, d);
          break;
        case 24:
          Ot(o, d, f, r, u), u && n & 2048 && Vr(d.alternate, d);
          break;
        default:
          Ot(o, d, f, r, u);
      }
      a = a.sibling;
    }
  }
  function jl(e, a) {
    if (a.subtreeFlags & 10256)
      for (a = a.child; a !== null; ) {
        var t = e,
          l = a,
          u = l.flags;
        switch (l.tag) {
          case 22:
            jl(t, l), u & 2048 && Xr(l.alternate, l);
            break;
          case 24:
            jl(t, l), u & 2048 && Vr(l.alternate, l);
            break;
          default:
            jl(t, l);
        }
        a = a.sibling;
      }
  }
  var Nl = 8192;
  function Rt(e) {
    if (e.subtreeFlags & Nl)
      for (e = e.child; e !== null; ) lm(e), (e = e.sibling);
  }
  function lm(e) {
    switch (e.tag) {
      case 26:
        Rt(e),
          e.flags & Nl &&
            e.memoizedState !== null &&
            Zh(We, e.memoizedState, e.memoizedProps);
        break;
      case 5:
        Rt(e);
        break;
      case 3:
      case 4:
        var a = We;
        (We = $o(e.stateNode.containerInfo)), Rt(e), (We = a);
        break;
      case 22:
        e.memoizedState === null &&
          ((a = e.alternate),
          a !== null && a.memoizedState !== null
            ? ((a = Nl), (Nl = 16777216), Rt(e), (Nl = a))
            : Rt(e));
        break;
      default:
        Rt(e);
    }
  }
  function um(e) {
    var a = e.alternate;
    if (a !== null && ((e = a.child), e !== null)) {
      a.child = null;
      do (a = e.sibling), (e.sibling = null), (e = a);
      while (e !== null);
    }
  }
  function Rl(e) {
    var a = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (a !== null)
        for (var t = 0; t < a.length; t++) {
          var l = a[t];
          (me = l), dm(l, e);
        }
      um(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) om(e), (e = e.sibling);
  }
  function om(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Rl(e), e.flags & 2048 && $a(9, e, e.return);
        break;
      case 3:
        Rl(e);
        break;
      case 12:
        Rl(e);
        break;
      case 22:
        var a = e.stateNode;
        e.memoizedState !== null &&
        a._visibility & 2 &&
        (e.return === null || e.return.tag !== 13)
          ? ((a._visibility &= -3), Io(e))
          : Rl(e);
        break;
      default:
        Rl(e);
    }
  }
  function Io(e) {
    var a = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (a !== null)
        for (var t = 0; t < a.length; t++) {
          var l = a[t];
          (me = l), dm(l, e);
        }
      um(e);
    }
    for (e = e.child; e !== null; ) {
      switch (((a = e), a.tag)) {
        case 0:
        case 11:
        case 15:
          $a(8, a, a.return), Io(a);
          break;
        case 22:
          (t = a.stateNode),
            t._visibility & 2 && ((t._visibility &= -3), Io(a));
          break;
        default:
          Io(a);
      }
      e = e.sibling;
    }
  }
  function dm(e, a) {
    for (; me !== null; ) {
      var t = me;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          $a(8, t, a);
          break;
        case 23:
        case 22:
          if (t.memoizedState !== null && t.memoizedState.cachePool !== null) {
            var l = t.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Su(t.memoizedState.cache);
      }
      if (((l = t.child), l !== null)) (l.return = t), (me = l);
      else
        e: for (t = e; me !== null; ) {
          l = me;
          var u = l.sibling,
            o = l.return;
          if ((Jc(l), l === t)) {
            me = null;
            break e;
          }
          if (u !== null) {
            (u.return = o), (me = u);
            break e;
          }
          me = o;
        }
    }
  }
  var ch = {
      getCacheForType: function (e) {
        var a = Ce(ie),
          t = a.data.get(e);
        return t === void 0 && ((t = e()), a.data.set(e, t)), t;
      },
    },
    mh = typeof WeakMap == "function" ? WeakMap : Map,
    F = 0,
    Y = null,
    q = null,
    O = 0,
    H = 0,
    qe = null,
    Ga = !1,
    xl = !1,
    Yr = !1,
    Ma = 0,
    ae = 0,
    et = 0,
    pt = 0,
    Qr = 0,
    Ze = 0,
    sl = 0,
    Kl = null,
    Te = null,
    Zf = !1,
    Zr = 0,
    Qo = 1 / 0,
    Zo = null,
    Qa = null,
    Le = 0,
    Za = null,
    nl = null,
    tl = 0,
    jf = 0,
    Kf = null,
    fm = null,
    Jl = 0,
    Jf = null;
  function Ne() {
    if ((F & 2) !== 0 && O !== 0) return O & -O;
    if (A.T !== null) {
      var e = dl;
      return e !== 0 ? e : Kr();
    }
    return Ln();
  }
  function rm() {
    Ze === 0 && (Ze = (O & 536870912) === 0 || z ? pn() : 536870912);
    var e = je.current;
    return e !== null && (e.flags |= 32), Ze;
  }
  function He(e, a, t) {
    ((e === Y && (H === 2 || H === 9)) || e.cancelPendingCommit !== null) &&
      (cl(e, 0), _a(e, O, Ze, !1)),
      hu(e, t),
      ((F & 2) === 0 || e !== Y) &&
        (e === Y && ((F & 2) === 0 && (pt |= t), ae === 4 && _a(e, O, Ze, !1)),
        sa(e));
  }
  function im(e, a, t) {
    if ((F & 6) !== 0) throw Error(L(327));
    var l = (!t && (a & 124) === 0 && (a & e.expiredLanes) === 0) || gu(e, a),
      u = l ? hh(e, a) : rf(e, a, !0),
      o = l;
    do {
      if (u === 0) {
        xl && !l && _a(e, a, 0, !1);
        break;
      } else {
        if (((t = e.current.alternate), o && !ph(t))) {
          (u = rf(e, a, !1)), (o = !1);
          continue;
        }
        if (u === 2) {
          if (((o = a), e.errorRecoveryDisabledLanes & o)) var d = 0;
          else
            (d = e.pendingLanes & -536870913),
              (d = d !== 0 ? d : d & 536870912 ? 536870912 : 0);
          if (d !== 0) {
            a = d;
            e: {
              var f = e;
              u = Kl;
              var r = f.current.memoizedState.isDehydrated;
              if ((r && (cl(f, d).flags |= 256), (d = rf(f, d, !1)), d !== 2)) {
                if (Yr && !r) {
                  (f.errorRecoveryDisabledLanes |= o), (pt |= o), (u = 4);
                  break e;
                }
                (o = Te),
                  (Te = u),
                  o !== null && (Te === null ? (Te = o) : Te.push.apply(Te, o));
              }
              u = d;
            }
            if (((o = !1), u !== 2)) continue;
          }
        }
        if (u === 1) {
          cl(e, 0), _a(e, a, 0, !0);
          break;
        }
        e: {
          switch (((l = e), (o = u), o)) {
            case 0:
            case 1:
              throw Error(L(345));
            case 4:
              if ((a & 4194048) !== a) break;
            case 6:
              _a(l, a, Ze, !Ga);
              break e;
            case 2:
              Te = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(L(329));
          }
          if ((a & 62914560) === a && ((u = Zr + 300 - fa()), 10 < u)) {
            if ((_a(l, a, Ze, !Ga), ud(l, 0, !0) !== 0)) break e;
            l.timeoutHandle = Dm(
              Us.bind(null, l, t, Te, Zo, Zf, a, Ze, pt, sl, Ga, o, 2, -0, 0),
              u
            );
            break e;
          }
          Us(l, t, Te, Zo, Zf, a, Ze, pt, sl, Ga, o, 0, -0, 0);
        }
      }
      break;
    } while (!0);
    sa(e);
  }
  function Us(e, a, t, l, u, o, d, f, r, n, g, x, m, p) {
    if (
      ((e.timeoutHandle = -1),
      (x = a.subtreeFlags),
      (x & 8192 || (x & 16785408) === 16785408) &&
        ((ru = { stylesheets: null, count: 0, unsuspend: Qh }),
        lm(a),
        (x = jh()),
        x !== null))
    ) {
      (e.cancelPendingCommit = x(
        Os.bind(null, e, a, o, t, l, u, d, f, r, g, 1, m, p)
      )),
        _a(e, o, d, !n);
      return;
    }
    Os(e, a, o, t, l, u, d, f, r);
  }
  function ph(e) {
    for (var a = e; ; ) {
      var t = a.tag;
      if (
        (t === 0 || t === 11 || t === 15) &&
        a.flags & 16384 &&
        ((t = a.updateQueue), t !== null && ((t = t.stores), t !== null))
      )
        for (var l = 0; l < t.length; l++) {
          var u = t[l],
            o = u.getSnapshot;
          u = u.value;
          try {
            if (!Fe(o(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (((t = a.child), a.subtreeFlags & 16384 && t !== null))
        (t.return = a), (a = t);
      else {
        if (a === e) break;
        for (; a.sibling === null; ) {
          if (a.return === null || a.return === e) return !0;
          a = a.return;
        }
        (a.sibling.return = a.return), (a = a.sibling);
      }
    }
    return !0;
  }
  function _a(e, a, t, l) {
    (a &= ~Qr),
      (a &= ~pt),
      (e.suspendedLanes |= a),
      (e.pingedLanes &= ~a),
      l && (e.warmLanes |= a),
      (l = e.expirationTimes);
    for (var u = a; 0 < u; ) {
      var o = 31 - ze(u),
        d = 1 << o;
      (l[o] = -1), (u &= ~d);
    }
    t !== 0 && hn(e, t, a);
  }
  function pd() {
    return (F & 6) === 0 ? (Au(0, !1), !1) : !0;
  }
  function jr() {
    if (q !== null) {
      if (H === 0) var e = q.return;
      else (e = q), (ba = Ct = null), Or(e), (al = null), (ou = 0), (e = q);
      for (; e !== null; ) Xc(e.alternate, e), (e = e.return);
      q = null;
    }
  }
  function cl(e, a) {
    var t = e.timeoutHandle;
    t !== -1 && ((e.timeoutHandle = -1), kh(t)),
      (t = e.cancelPendingCommit),
      t !== null && ((e.cancelPendingCommit = null), t()),
      jr(),
      (Y = e),
      (q = t = ya(e.current, null)),
      (O = a),
      (H = 0),
      (qe = null),
      (Ga = !1),
      (xl = gu(e, a)),
      (Yr = !1),
      (sl = Ze = Qr = pt = et = ae = 0),
      (Te = Kl = null),
      (Zf = !1),
      (a & 8) !== 0 && (a |= a & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= a; 0 < l; ) {
        var u = 31 - ze(l),
          o = 1 << u;
        (a |= e[u]), (l &= ~o);
      }
    return (Ma = a), rd(), t;
  }
  function sm(e, a) {
    (B = null),
      (A.H = Po),
      a === yu || a === sd
        ? ((a = ns()), (H = 3))
        : a === Zn
        ? ((a = ns()), (H = 4))
        : (H =
            a === Nc
              ? 8
              : a !== null &&
                typeof a == "object" &&
                typeof a.then == "function"
              ? 6
              : 1),
      (qe = a),
      q === null && ((ae = 1), Xo(e, Qe(a, e.current)));
  }
  function nm() {
    var e = A.H;
    return (A.H = Po), e === null ? Po : e;
  }
  function cm() {
    var e = A.A;
    return (A.A = ch), e;
  }
  function Wf() {
    (ae = 4),
      Ga || ((O & 4194048) !== O && je.current !== null) || (xl = !0),
      ((et & 134217727) === 0 && (pt & 134217727) === 0) ||
        Y === null ||
        _a(Y, O, Ze, !1);
  }
  function rf(e, a, t) {
    var l = F;
    F |= 2;
    var u = nm(),
      o = cm();
    (Y !== e || O !== a) && ((Zo = null), cl(e, a)), (a = !1);
    var d = ae;
    e: do
      try {
        if (H !== 0 && q !== null) {
          var f = q,
            r = qe;
          switch (H) {
            case 8:
              jr(), (d = 6);
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              je.current === null && (a = !0);
              var n = H;
              if (((H = 0), (qe = null), Zt(e, f, r, n), t && xl)) {
                d = 0;
                break e;
              }
              break;
            default:
              (n = H), (H = 0), (qe = null), Zt(e, f, r, n);
          }
        }
        gh(), (d = ae);
        break;
      } catch (g) {
        sm(e, g);
      }
    while (!0);
    return (
      a && e.shellSuspendCounter++,
      (ba = Ct = null),
      (F = l),
      (A.H = u),
      (A.A = o),
      q === null && ((Y = null), (O = 0), rd()),
      d
    );
  }
  function gh() {
    for (; q !== null; ) mm(q);
  }
  function hh(e, a) {
    var t = F;
    F |= 2;
    var l = nm(),
      u = cm();
    Y !== e || O !== a
      ? ((Zo = null), (Qo = fa() + 500), cl(e, a))
      : (xl = gu(e, a));
    e: do
      try {
        if (H !== 0 && q !== null) {
          a = q;
          var o = qe;
          a: switch (H) {
            case 1:
              (H = 0), (qe = null), Zt(e, a, o, 1);
              break;
            case 2:
            case 9:
              if (ss(o)) {
                (H = 0), (qe = null), qs(a);
                break;
              }
              (a = function () {
                (H !== 2 && H !== 9) || Y !== e || (H = 7), sa(e);
              }),
                o.then(a, a);
              break e;
            case 3:
              H = 7;
              break e;
            case 4:
              H = 5;
              break e;
            case 7:
              ss(o)
                ? ((H = 0), (qe = null), qs(a))
                : ((H = 0), (qe = null), Zt(e, a, o, 7));
              break;
            case 5:
              var d = null;
              switch (q.tag) {
                case 26:
                  d = q.memoizedState;
                case 5:
                case 27:
                  var f = q;
                  if (!d || Rm(d)) {
                    (H = 0), (qe = null);
                    var r = f.sibling;
                    if (r !== null) q = r;
                    else {
                      var n = f.return;
                      n !== null ? ((q = n), gd(n)) : (q = null);
                    }
                    break a;
                  }
              }
              (H = 0), (qe = null), Zt(e, a, o, 5);
              break;
            case 6:
              (H = 0), (qe = null), Zt(e, a, o, 6);
              break;
            case 8:
              jr(), (ae = 6);
              break e;
            default:
              throw Error(L(462));
          }
        }
        xh();
        break;
      } catch (g) {
        sm(e, g);
      }
    while (!0);
    return (
      (ba = Ct = null),
      (A.H = l),
      (A.A = u),
      (F = t),
      q !== null ? 0 : ((Y = null), (O = 0), rd(), ae)
    );
  }
  function xh() {
    for (; q !== null && !Hp(); ) mm(q);
  }
  function mm(e) {
    var a = _c(e.alternate, e, Ma);
    (e.memoizedProps = e.pendingProps), a === null ? gd(e) : (q = a);
  }
  function qs(e) {
    var a = e,
      t = a.alternate;
    switch (a.tag) {
      case 15:
      case 0:
        a = Ms(t, a, a.pendingProps, a.type, void 0, O);
        break;
      case 11:
        a = Ms(t, a, a.pendingProps, a.type.render, a.ref, O);
        break;
      case 5:
        Or(a);
      default:
        Xc(t, a), (a = q = Xn(a, Ma)), (a = _c(t, a, Ma));
    }
    (e.memoizedProps = e.pendingProps), a === null ? gd(e) : (q = a);
  }
  function Zt(e, a, t, l) {
    (ba = Ct = null), Or(a), (al = null), (ou = 0);
    var u = a.return;
    try {
      if (dh(e, u, a, t, O)) {
        (ae = 1), Xo(e, Qe(t, e.current)), (q = null);
        return;
      }
    } catch (o) {
      if (u !== null) throw ((q = u), o);
      (ae = 1), Xo(e, Qe(t, e.current)), (q = null);
      return;
    }
    a.flags & 32768
      ? (z || l === 1
          ? (e = !0)
          : xl || (O & 536870912) !== 0
          ? (e = !1)
          : ((Ga = e = !0),
            (l === 2 || l === 9 || l === 3 || l === 6) &&
              ((l = je.current),
              l !== null && l.tag === 13 && (l.flags |= 16384))),
        pm(a, e))
      : gd(a);
  }
  function gd(e) {
    var a = e;
    do {
      if ((a.flags & 32768) !== 0) {
        pm(a, Ga);
        return;
      }
      e = a.return;
      var t = rh(a.alternate, a, Ma);
      if (t !== null) {
        q = t;
        return;
      }
      if (((a = a.sibling), a !== null)) {
        q = a;
        return;
      }
      q = a = e;
    } while (a !== null);
    ae === 0 && (ae = 5);
  }
  function pm(e, a) {
    do {
      var t = ih(e.alternate, e);
      if (t !== null) {
        (t.flags &= 32767), (q = t);
        return;
      }
      if (
        ((t = e.return),
        t !== null &&
          ((t.flags |= 32768), (t.subtreeFlags = 0), (t.deletions = null)),
        !a && ((e = e.sibling), e !== null))
      ) {
        q = e;
        return;
      }
      q = e = t;
    } while (e !== null);
    (ae = 6), (q = null);
  }
  function Os(e, a, t, l, u, o, d, f, r) {
    e.cancelPendingCommit = null;
    do hd();
    while (Le !== 0);
    if ((F & 6) !== 0) throw Error(L(327));
    if (a !== null) {
      if (a === e.current) throw Error(L(177));
      if (
        ((o = a.lanes | a.childLanes),
        (o |= yr),
        jp(e, t, o, d, f, r),
        e === Y && ((q = Y = null), (O = 0)),
        (nl = a),
        (Za = e),
        (tl = t),
        (jf = o),
        (Kf = u),
        (fm = l),
        (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            Sh(Bo, function () {
              return vm(!0), null;
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (l = (a.flags & 13878) !== 0),
        (a.subtreeFlags & 13878) !== 0 || l)
      ) {
        (l = A.T), (A.T = null), (u = N.p), (N.p = 2), (d = F), (F |= 4);
        try {
          sh(e, a, t);
        } finally {
          (F = d), (N.p = u), (A.T = l);
        }
      }
      (Le = 1), gm(), hm(), xm();
    }
  }
  function gm() {
    if (Le === 1) {
      Le = 0;
      var e = Za,
        a = nl,
        t = (a.flags & 13878) !== 0;
      if ((a.subtreeFlags & 13878) !== 0 || t) {
        (t = A.T), (A.T = null);
        var l = N.p;
        N.p = 2;
        var u = F;
        F |= 4;
        try {
          em(a, e);
          var o = tr,
            d = En(e.containerInfo),
            f = o.focusedElem,
            r = o.selectionRange;
          if (
            d !== f &&
            f &&
            f.ownerDocument &&
            On(f.ownerDocument.documentElement, f)
          ) {
            if (r !== null && Sr(f)) {
              var n = r.start,
                g = r.end;
              if ((g === void 0 && (g = n), "selectionStart" in f))
                (f.selectionStart = n),
                  (f.selectionEnd = Math.min(g, f.value.length));
              else {
                var x = f.ownerDocument || document,
                  m = (x && x.defaultView) || window;
                if (m.getSelection) {
                  var p = m.getSelection(),
                    w = f.textContent.length,
                    S = Math.min(r.start, w),
                    P = r.end === void 0 ? S : Math.min(r.end, w);
                  !p.extend && S > P && ((d = P), (P = S), (S = d));
                  var s = ts(f, S),
                    i = ts(f, P);
                  if (
                    s &&
                    i &&
                    (p.rangeCount !== 1 ||
                      p.anchorNode !== s.node ||
                      p.anchorOffset !== s.offset ||
                      p.focusNode !== i.node ||
                      p.focusOffset !== i.offset)
                  ) {
                    var c = x.createRange();
                    c.setStart(s.node, s.offset),
                      p.removeAllRanges(),
                      S > P
                        ? (p.addRange(c), p.extend(i.node, i.offset))
                        : (c.setEnd(i.node, i.offset), p.addRange(c));
                  }
                }
              }
            }
            for (x = [], p = f; (p = p.parentNode); )
              p.nodeType === 1 &&
                x.push({ element: p, left: p.scrollLeft, top: p.scrollTop });
            for (
              typeof f.focus == "function" && f.focus(), f = 0;
              f < x.length;
              f++
            ) {
              var h = x[f];
              (h.element.scrollLeft = h.left), (h.element.scrollTop = h.top);
            }
          }
          (td = !!ar), (tr = ar = null);
        } finally {
          (F = u), (N.p = l), (A.T = t);
        }
      }
      (e.current = a), (Le = 2);
    }
  }
  function hm() {
    if (Le === 2) {
      Le = 0;
      var e = Za,
        a = nl,
        t = (a.flags & 8772) !== 0;
      if ((a.subtreeFlags & 8772) !== 0 || t) {
        (t = A.T), (A.T = null);
        var l = N.p;
        N.p = 2;
        var u = F;
        F |= 4;
        try {
          Kc(e, a.alternate, a);
        } finally {
          (F = u), (N.p = l), (A.T = t);
        }
      }
      Le = 3;
    }
  }
  function xm() {
    if (Le === 4 || Le === 3) {
      (Le = 0), Fp();
      var e = Za,
        a = nl,
        t = tl,
        l = fm;
      (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0
        ? (Le = 5)
        : ((Le = 0), (nl = Za = null), Lm(e, e.pendingLanes));
      var u = e.pendingLanes;
      if (
        (u === 0 && (Qa = null),
        pr(t),
        (a = a.stateNode),
        Ee && typeof Ee.onCommitFiberRoot == "function")
      )
        try {
          Ee.onCommitFiberRoot(pu, a, void 0, (a.current.flags & 128) === 128);
        } catch {}
      if (l !== null) {
        (a = A.T), (u = N.p), (N.p = 2), (A.T = null);
        try {
          for (var o = e.onRecoverableError, d = 0; d < l.length; d++) {
            var f = l[d];
            o(f.value, { componentStack: f.stack });
          }
        } finally {
          (A.T = a), (N.p = u);
        }
      }
      (tl & 3) !== 0 && hd(),
        sa(e),
        (u = e.pendingLanes),
        (t & 4194090) !== 0 && (u & 42) !== 0
          ? e === Jf
            ? Jl++
            : ((Jl = 0), (Jf = e))
          : (Jl = 0),
        Au(0, !1);
    }
  }
  function Lm(e, a) {
    (e.pooledCacheLanes &= a) === 0 &&
      ((a = e.pooledCache), a != null && ((e.pooledCache = null), Su(a)));
  }
  function hd(e) {
    return gm(), hm(), xm(), vm(e);
  }
  function vm() {
    if (Le !== 5) return !1;
    var e = Za,
      a = jf;
    jf = 0;
    var t = pr(tl),
      l = A.T,
      u = N.p;
    try {
      (N.p = 32 > t ? 32 : t), (A.T = null), (t = Kf), (Kf = null);
      var o = Za,
        d = tl;
      if (((Le = 0), (nl = Za = null), (tl = 0), (F & 6) !== 0))
        throw Error(L(331));
      var f = F;
      if (
        ((F |= 4),
        om(o.current),
        tm(o, o.current, d, t),
        (F = f),
        Au(0, !1),
        Ee && typeof Ee.onPostCommitFiberRoot == "function")
      )
        try {
          Ee.onPostCommitFiberRoot(pu, o);
        } catch {}
      return !0;
    } finally {
      (N.p = u), (A.T = l), Lm(e, a);
    }
  }
  function Es(e, a, t) {
    (a = Qe(t, a)),
      (a = Xf(e.stateNode, a, 2)),
      (e = Ya(e, a, 2)),
      e !== null && (hu(e, 2), sa(e));
  }
  function V(e, a, t) {
    if (e.tag === 3) Es(e, e, t);
    else
      for (; a !== null; ) {
        if (a.tag === 3) {
          Es(a, e, t);
          break;
        } else if (a.tag === 1) {
          var l = a.stateNode;
          if (
            typeof a.type.getDerivedStateFromError == "function" ||
            (typeof l.componentDidCatch == "function" &&
              (Qa === null || !Qa.has(l)))
          ) {
            (e = Qe(t, e)),
              (t = Ec(2)),
              (l = Ya(a, t, 2)),
              l !== null && (zc(t, l, a, e), hu(l, 2), sa(l));
            break;
          }
        }
        a = a.return;
      }
  }
  function sf(e, a, t) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new mh();
      var u = new Set();
      l.set(a, u);
    } else (u = l.get(a)), u === void 0 && ((u = new Set()), l.set(a, u));
    u.has(t) ||
      ((Yr = !0), u.add(t), (e = Lh.bind(null, e, a, t)), a.then(e, e));
  }
  function Lh(e, a, t) {
    var l = e.pingCache;
    l !== null && l.delete(a),
      (e.pingedLanes |= e.suspendedLanes & t),
      (e.warmLanes &= ~t),
      Y === e &&
        (O & t) === t &&
        (ae === 4 || (ae === 3 && (O & 62914560) === O && 300 > fa() - Zr)
          ? (F & 2) === 0 && cl(e, 0)
          : (Qr |= t),
        sl === O && (sl = 0)),
      sa(e);
  }
  function bm(e, a) {
    a === 0 && (a = gn()), (e = hl(e, a)), e !== null && (hu(e, a), sa(e));
  }
  function vh(e) {
    var a = e.memoizedState,
      t = 0;
    a !== null && (t = a.retryLane), bm(e, t);
  }
  function bh(e, a) {
    var t = 0;
    switch (e.tag) {
      case 13:
        var l = e.stateNode,
          u = e.memoizedState;
        u !== null && (t = u.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(L(314));
    }
    l !== null && l.delete(a), bm(e, t);
  }
  function Sh(e, a) {
    return cr(e, a);
  }
  var jo = null,
    Et = null,
    $f = !1,
    Ko = !1,
    nf = !1,
    gt = 0;
  function sa(e) {
    e !== Et &&
      e.next === null &&
      (Et === null ? (jo = Et = e) : (Et = Et.next = e)),
      (Ko = !0),
      $f || (($f = !0), Ch());
  }
  function Au(e, a) {
    if (!nf && Ko) {
      nf = !0;
      do
        for (var t = !1, l = jo; l !== null; ) {
          if (!a)
            if (e !== 0) {
              var u = l.pendingLanes;
              if (u === 0) var o = 0;
              else {
                var d = l.suspendedLanes,
                  f = l.pingedLanes;
                (o = (1 << (31 - ze(42 | e) + 1)) - 1),
                  (o &= u & ~(d & ~f)),
                  (o = o & 201326741 ? (o & 201326741) | 1 : o ? o | 2 : 0);
              }
              o !== 0 && ((t = !0), zs(l, o));
            } else
              (o = O),
                (o = ud(
                  l,
                  l === Y ? o : 0,
                  l.cancelPendingCommit !== null || l.timeoutHandle !== -1
                )),
                (o & 3) === 0 || gu(l, o) || ((t = !0), zs(l, o));
          l = l.next;
        }
      while (t);
      nf = !1;
    }
  }
  function yh() {
    Sm();
  }
  function Sm() {
    Ko = $f = !1;
    var e = 0;
    gt !== 0 && (Th() && (e = gt), (gt = 0));
    for (var a = fa(), t = null, l = jo; l !== null; ) {
      var u = l.next,
        o = ym(l, a);
      o === 0
        ? ((l.next = null),
          t === null ? (jo = u) : (t.next = u),
          u === null && (Et = t))
        : ((t = l), (e !== 0 || (o & 3) !== 0) && (Ko = !0)),
        (l = u);
    }
    Au(e, !1);
  }
  function ym(e, a) {
    for (
      var t = e.suspendedLanes,
        l = e.pingedLanes,
        u = e.expirationTimes,
        o = e.pendingLanes & -62914561;
      0 < o;

    ) {
      var d = 31 - ze(o),
        f = 1 << d,
        r = u[d];
      r === -1
        ? ((f & t) === 0 || (f & l) !== 0) && (u[d] = Zp(f, a))
        : r <= a && (e.expiredLanes |= f),
        (o &= ~f);
    }
    if (
      ((a = Y),
      (t = O),
      (t = ud(
        e,
        e === a ? t : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      )),
      (l = e.callbackNode),
      t === 0 ||
        (e === a && (H === 2 || H === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        l !== null && l !== null && zd(l),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((t & 3) === 0 || gu(e, t)) {
      if (((a = t & -t), a === e.callbackPriority)) return a;
      switch ((l !== null && zd(l), pr(t))) {
        case 2:
        case 8:
          t = cn;
          break;
        case 32:
          t = Bo;
          break;
        case 268435456:
          t = mn;
          break;
        default:
          t = Bo;
      }
      return (
        (l = Cm.bind(null, e)),
        (t = cr(t, l)),
        (e.callbackPriority = a),
        (e.callbackNode = t),
        a
      );
    }
    return (
      l !== null && l !== null && zd(l),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function Cm(e, a) {
    if (Le !== 0 && Le !== 5)
      return (e.callbackNode = null), (e.callbackPriority = 0), null;
    var t = e.callbackNode;
    if (hd(!0) && e.callbackNode !== t) return null;
    var l = O;
    return (
      (l = ud(
        e,
        e === Y ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      )),
      l === 0
        ? null
        : (im(e, l, a),
          ym(e, fa()),
          e.callbackNode != null && e.callbackNode === t
            ? Cm.bind(null, e)
            : null)
    );
  }
  function zs(e, a) {
    if (hd()) return null;
    im(e, a, !0);
  }
  function Ch() {
    Bh(function () {
      (F & 6) !== 0 ? cr(nn, yh) : Sm();
    });
  }
  function Kr() {
    return gt === 0 && (gt = pn()), gt;
  }
  function Ns(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
      ? e
      : ho("" + e);
  }
  function Hs(e, a) {
    var t = a.ownerDocument.createElement("input");
    return (
      (t.name = a.name),
      (t.value = a.value),
      e.id && t.setAttribute("form", e.id),
      a.parentNode.insertBefore(t, a),
      (e = new FormData(e)),
      t.parentNode.removeChild(t),
      e
    );
  }
  function Ih(e, a, t, l, u) {
    if (a === "submit" && t && t.stateNode === u) {
      var o = Ns((u[ke] || null).action),
        d = l.submitter;
      d &&
        ((a = (a = d[ke] || null)
          ? Ns(a.formAction)
          : d.getAttribute("formAction")),
        a !== null && ((o = a), (d = null)));
      var f = new od("action", "action", null, l, u);
      e.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (l.defaultPrevented) {
                if (gt !== 0) {
                  var r = d ? Hs(u, d) : new FormData(u);
                  Gf(
                    t,
                    { pending: !0, data: r, method: u.method, action: o },
                    null,
                    r
                  );
                }
              } else
                typeof o == "function" &&
                  (f.preventDefault(),
                  (r = d ? Hs(u, d) : new FormData(u)),
                  Gf(
                    t,
                    { pending: !0, data: r, method: u.method, action: o },
                    o,
                    r
                  ));
            },
            currentTarget: u,
          },
        ],
      });
    }
  }
  for (so = 0; so < kf.length; so++)
    (no = kf[so]),
      (Fs = no.toLowerCase()),
      (Ps = no[0].toUpperCase() + no.slice(1)),
      ea(Fs, "on" + Ps);
  var no, Fs, Ps, so;
  ea(Nn, "onAnimationEnd");
  ea(Hn, "onAnimationIteration");
  ea(Fn, "onAnimationStart");
  ea("dblclick", "onDoubleClick");
  ea("focusin", "onFocus");
  ea("focusout", "onBlur");
  ea(_g, "onTransitionRun");
  ea(Xg, "onTransitionStart");
  ea(Vg, "onTransitionCancel");
  ea(Pn, "onTransitionEnd");
  ul("onMouseEnter", ["mouseout", "mouseover"]);
  ul("onMouseLeave", ["mouseout", "mouseover"]);
  ul("onPointerEnter", ["pointerout", "pointerover"]);
  ul("onPointerLeave", ["pointerout", "pointerover"]);
  bt(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(
      " "
    )
  );
  bt(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  );
  bt("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
  bt(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  );
  bt(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  );
  bt(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var du =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " "
      ),
    wh = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(du)
    );
  function Im(e, a) {
    a = (a & 4) !== 0;
    for (var t = 0; t < e.length; t++) {
      var l = e[t],
        u = l.event;
      l = l.listeners;
      e: {
        var o = void 0;
        if (a)
          for (var d = l.length - 1; 0 <= d; d--) {
            var f = l[d],
              r = f.instance,
              n = f.currentTarget;
            if (((f = f.listener), r !== o && u.isPropagationStopped()))
              break e;
            (o = f), (u.currentTarget = n);
            try {
              o(u);
            } catch (g) {
              _o(g);
            }
            (u.currentTarget = null), (o = r);
          }
        else
          for (d = 0; d < l.length; d++) {
            if (
              ((f = l[d]),
              (r = f.instance),
              (n = f.currentTarget),
              (f = f.listener),
              r !== o && u.isPropagationStopped())
            )
              break e;
            (o = f), (u.currentTarget = n);
            try {
              o(u);
            } catch (g) {
              _o(g);
            }
            (u.currentTarget = null), (o = r);
          }
      }
    }
  }
  function U(e, a) {
    var t = a[Cf];
    t === void 0 && (t = a[Cf] = new Set());
    var l = e + "__bubble";
    t.has(l) || (wm(a, e, 2, !1), t.add(l));
  }
  function cf(e, a, t) {
    var l = 0;
    a && (l |= 4), wm(t, e, l, a);
  }
  var co = "_reactListening" + Math.random().toString(36).slice(2);
  function Jr(e) {
    if (!e[co]) {
      (e[co] = !0),
        vn.forEach(function (t) {
          t !== "selectionchange" && (wh.has(t) || cf(t, !1, e), cf(t, !0, e));
        });
      var a = e.nodeType === 9 ? e : e.ownerDocument;
      a === null || a[co] || ((a[co] = !0), cf("selectionchange", !1, a));
    }
  }
  function wm(e, a, t, l) {
    switch (zm(a)) {
      case 2:
        var u = Wh;
        break;
      case 8:
        u = $h;
        break;
      default:
        u = ai;
    }
    (t = u.bind(null, a, t, e)),
      (u = void 0),
      !Mf ||
        (a !== "touchstart" && a !== "touchmove" && a !== "wheel") ||
        (u = !0),
      l
        ? u !== void 0
          ? e.addEventListener(a, t, { capture: !0, passive: u })
          : e.addEventListener(a, t, !0)
        : u !== void 0
        ? e.addEventListener(a, t, { passive: u })
        : e.addEventListener(a, t, !1);
  }
  function mf(e, a, t, l, u) {
    var o = l;
    if ((a & 1) === 0 && (a & 2) === 0 && l !== null)
      e: for (;;) {
        if (l === null) return;
        var d = l.tag;
        if (d === 3 || d === 4) {
          var f = l.stateNode.containerInfo;
          if (f === u) break;
          if (d === 4)
            for (d = l.return; d !== null; ) {
              var r = d.tag;
              if ((r === 3 || r === 4) && d.stateNode.containerInfo === u)
                return;
              d = d.return;
            }
          for (; f !== null; ) {
            if (((d = Ht(f)), d === null)) return;
            if (((r = d.tag), r === 5 || r === 6 || r === 26 || r === 27)) {
              l = o = d;
              continue e;
            }
            f = f.parentNode;
          }
        }
        l = l.return;
      }
    Mn(function () {
      var n = o,
        g = xr(t),
        x = [];
      e: {
        var m = Gn.get(e);
        if (m !== void 0) {
          var p = od,
            w = e;
          switch (e) {
            case "keypress":
              if (Lo(t) === 0) break e;
            case "keydown":
            case "keyup":
              p = Sg;
              break;
            case "focusin":
              (w = "focus"), (p = Vd);
              break;
            case "focusout":
              (w = "blur"), (p = Vd);
              break;
            case "beforeblur":
            case "afterblur":
              p = Vd;
              break;
            case "click":
              if (t.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              p = Qi;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              p = ig;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              p = Ig;
              break;
            case Nn:
            case Hn:
            case Fn:
              p = cg;
              break;
            case Pn:
              p = Ag;
              break;
            case "scroll":
            case "scrollend":
              p = fg;
              break;
            case "wheel":
              p = Dg;
              break;
            case "copy":
            case "cut":
            case "paste":
              p = pg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              p = ji;
              break;
            case "toggle":
            case "beforetoggle":
              p = kg;
          }
          var S = (a & 4) !== 0,
            P = !S && (e === "scroll" || e === "scrollend"),
            s = S ? (m !== null ? m + "Capture" : null) : m;
          S = [];
          for (var i = n, c; i !== null; ) {
            var h = i;
            if (
              ((c = h.stateNode),
              (h = h.tag),
              (h !== 5 && h !== 26 && h !== 27) ||
                c === null ||
                s === null ||
                ((h = eu(i, s)), h != null && S.push(fu(i, h, c))),
              P)
            )
              break;
            i = i.return;
          }
          0 < S.length &&
            ((m = new p(m, w, null, t, g)), x.push({ event: m, listeners: S }));
        }
      }
      if ((a & 7) === 0) {
        e: {
          if (
            ((m = e === "mouseover" || e === "pointerover"),
            (p = e === "mouseout" || e === "pointerout"),
            m &&
              t !== Af &&
              (w = t.relatedTarget || t.fromElement) &&
              (Ht(w) || w[pl]))
          )
            break e;
          if (
            (p || m) &&
            ((m =
              g.window === g
                ? g
                : (m = g.ownerDocument)
                ? m.defaultView || m.parentWindow
                : window),
            p
              ? ((w = t.relatedTarget || t.toElement),
                (p = n),
                (w = w ? Ht(w) : null),
                w !== null &&
                  ((P = mu(w)),
                  (S = w.tag),
                  w !== P || (S !== 5 && S !== 27 && S !== 6)) &&
                  (w = null))
              : ((p = null), (w = n)),
            p !== w)
          ) {
            if (
              ((S = Qi),
              (h = "onMouseLeave"),
              (s = "onMouseEnter"),
              (i = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((S = ji),
                (h = "onPointerLeave"),
                (s = "onPointerEnter"),
                (i = "pointer")),
              (P = p == null ? m : zl(p)),
              (c = w == null ? m : zl(w)),
              (m = new S(h, i + "leave", p, t, g)),
              (m.target = P),
              (m.relatedTarget = c),
              (h = null),
              Ht(g) === n &&
                ((S = new S(s, i + "enter", w, t, g)),
                (S.target = c),
                (S.relatedTarget = P),
                (h = S)),
              (P = h),
              p && w)
            )
              a: {
                for (S = p, s = w, i = 0, c = S; c; c = Ut(c)) i++;
                for (c = 0, h = s; h; h = Ut(h)) c++;
                for (; 0 < i - c; ) (S = Ut(S)), i--;
                for (; 0 < c - i; ) (s = Ut(s)), c--;
                for (; i--; ) {
                  if (S === s || (s !== null && S === s.alternate)) break a;
                  (S = Ut(S)), (s = Ut(s));
                }
                S = null;
              }
            else S = null;
            p !== null && Gs(x, m, p, S, !1),
              w !== null && P !== null && Gs(x, P, w, S, !0);
          }
        }
        e: {
          if (
            ((m = n ? zl(n) : window),
            (p = m.nodeName && m.nodeName.toLowerCase()),
            p === "select" || (p === "input" && m.type === "file"))
          )
            var v = $i;
          else if (Wi(m))
            if (Un) v = Fg;
            else {
              v = Ng;
              var R = zg;
            }
          else
            (p = m.nodeName),
              !p ||
              p.toLowerCase() !== "input" ||
              (m.type !== "checkbox" && m.type !== "radio")
                ? n && hr(n.elementType) && (v = $i)
                : (v = Hg);
          if (v && (v = v(e, n))) {
            Rn(x, v, t, g);
            break e;
          }
          R && R(e, m, n),
            e === "focusout" &&
              n &&
              m.type === "number" &&
              n.memoizedProps.value != null &&
              wf(m, "number", m.value);
        }
        switch (((R = n ? zl(n) : window), e)) {
          case "focusin":
            (Wi(R) || R.contentEditable === "true") &&
              ((Gt = R), (Df = n), (Pl = null));
            break;
          case "focusout":
            Pl = Df = Gt = null;
            break;
          case "mousedown":
            Tf = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (Tf = !1), ls(x, t, g);
            break;
          case "selectionchange":
            if (Gg) break;
          case "keydown":
          case "keyup":
            ls(x, t, g);
        }
        var b;
        if (br)
          e: {
            switch (e) {
              case "compositionstart":
                var C = "onCompositionStart";
                break e;
              case "compositionend":
                C = "onCompositionEnd";
                break e;
              case "compositionupdate":
                C = "onCompositionUpdate";
                break e;
            }
            C = void 0;
          }
        else
          Pt
            ? kn(e, t) && (C = "onCompositionEnd")
            : e === "keydown" &&
              t.keyCode === 229 &&
              (C = "onCompositionStart");
        C &&
          (Tn &&
            t.locale !== "ko" &&
            (Pt || C !== "onCompositionStart"
              ? C === "onCompositionEnd" && Pt && (b = Dn())
              : ((Pa = g),
                (Lr = "value" in Pa ? Pa.value : Pa.textContent),
                (Pt = !0))),
          (R = Jo(n, C)),
          0 < R.length &&
            ((C = new Zi(C, e, null, t, g)),
            x.push({ event: C, listeners: R }),
            b ? (C.data = b) : ((b = Bn(t)), b !== null && (C.data = b)))),
          (b = Rg ? Ug(e, t) : qg(e, t)) &&
            ((C = Jo(n, "onBeforeInput")),
            0 < C.length &&
              ((R = new Zi("onBeforeInput", "beforeinput", null, t, g)),
              x.push({ event: R, listeners: C }),
              (R.data = b))),
          Ih(x, e, n, t, g);
      }
      Im(x, a);
    });
  }
  function fu(e, a, t) {
    return { instance: e, listener: a, currentTarget: t };
  }
  function Jo(e, a) {
    for (var t = a + "Capture", l = []; e !== null; ) {
      var u = e,
        o = u.stateNode;
      if (
        ((u = u.tag),
        (u !== 5 && u !== 26 && u !== 27) ||
          o === null ||
          ((u = eu(e, t)),
          u != null && l.unshift(fu(e, u, o)),
          (u = eu(e, a)),
          u != null && l.push(fu(e, u, o))),
        e.tag === 3)
      )
        return l;
      e = e.return;
    }
    return [];
  }
  function Ut(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Gs(e, a, t, l, u) {
    for (var o = a._reactName, d = []; t !== null && t !== l; ) {
      var f = t,
        r = f.alternate,
        n = f.stateNode;
      if (((f = f.tag), r !== null && r === l)) break;
      (f !== 5 && f !== 26 && f !== 27) ||
        n === null ||
        ((r = n),
        u
          ? ((n = eu(t, o)), n != null && d.unshift(fu(t, n, r)))
          : u || ((n = eu(t, o)), n != null && d.push(fu(t, n, r)))),
        (t = t.return);
    }
    d.length !== 0 && e.push({ event: a, listeners: d });
  }
  var Ah = /\r\n?/g,
    Mh = /\u0000|\uFFFD/g;
  function _s(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        Ah,
        `
`
      )
      .replace(Mh, "");
  }
  function Am(e, a) {
    return (a = _s(a)), _s(e) === a;
  }
  function xd() {}
  function G(e, a, t, l, u, o) {
    switch (t) {
      case "children":
        typeof l == "string"
          ? a === "body" || (a === "textarea" && l === "") || ol(e, l)
          : (typeof l == "number" || typeof l == "bigint") &&
            a !== "body" &&
            ol(e, "" + l);
        break;
      case "className":
        eo(e, "class", l);
        break;
      case "tabIndex":
        eo(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        eo(e, t, l);
        break;
      case "style":
        An(e, l, o);
        break;
      case "data":
        if (a !== "object") {
          eo(e, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (a !== "a" || t !== "href")) {
          e.removeAttribute(t);
          break;
        }
        if (
          l == null ||
          typeof l == "function" ||
          typeof l == "symbol" ||
          typeof l == "boolean"
        ) {
          e.removeAttribute(t);
          break;
        }
        (l = ho("" + l)), e.setAttribute(t, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          e.setAttribute(
            t,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof o == "function" &&
            (t === "formAction"
              ? (a !== "input" && G(e, a, "name", u.name, u, null),
                G(e, a, "formEncType", u.formEncType, u, null),
                G(e, a, "formMethod", u.formMethod, u, null),
                G(e, a, "formTarget", u.formTarget, u, null))
              : (G(e, a, "encType", u.encType, u, null),
                G(e, a, "method", u.method, u, null),
                G(e, a, "target", u.target, u, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(t);
          break;
        }
        (l = ho("" + l)), e.setAttribute(t, l);
        break;
      case "onClick":
        l != null && (e.onclick = xd);
        break;
      case "onScroll":
        l != null && U("scroll", e);
        break;
      case "onScrollEnd":
        l != null && U("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l)) throw Error(L(61));
          if (((t = l.__html), t != null)) {
            if (u.children != null) throw Error(L(60));
            e.innerHTML = t;
          }
        }
        break;
      case "multiple":
        e.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        e.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          l == null ||
          typeof l == "function" ||
          typeof l == "boolean" ||
          typeof l == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        (t = ho("" + l)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", t);
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol"
          ? e.setAttribute(t, "" + l)
          : e.removeAttribute(t);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        l && typeof l != "function" && typeof l != "symbol"
          ? e.setAttribute(t, "")
          : e.removeAttribute(t);
        break;
      case "capture":
      case "download":
        l === !0
          ? e.setAttribute(t, "")
          : l !== !1 &&
            l != null &&
            typeof l != "function" &&
            typeof l != "symbol"
          ? e.setAttribute(t, l)
          : e.removeAttribute(t);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null &&
        typeof l != "function" &&
        typeof l != "symbol" &&
        !isNaN(l) &&
        1 <= l
          ? e.setAttribute(t, l)
          : e.removeAttribute(t);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l)
          ? e.removeAttribute(t)
          : e.setAttribute(t, l);
        break;
      case "popover":
        U("beforetoggle", e), U("toggle", e), go(e, "popover", l);
        break;
      case "xlinkActuate":
        ma(e, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
        break;
      case "xlinkArcrole":
        ma(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
        break;
      case "xlinkRole":
        ma(e, "http://www.w3.org/1999/xlink", "xlink:role", l);
        break;
      case "xlinkShow":
        ma(e, "http://www.w3.org/1999/xlink", "xlink:show", l);
        break;
      case "xlinkTitle":
        ma(e, "http://www.w3.org/1999/xlink", "xlink:title", l);
        break;
      case "xlinkType":
        ma(e, "http://www.w3.org/1999/xlink", "xlink:type", l);
        break;
      case "xmlBase":
        ma(e, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
        break;
      case "xmlLang":
        ma(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
        break;
      case "xmlSpace":
        ma(e, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
        break;
      case "is":
        go(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < t.length) ||
          (t[0] !== "o" && t[0] !== "O") ||
          (t[1] !== "n" && t[1] !== "N")) &&
          ((t = og.get(t) || t), go(e, t, l));
    }
  }
  function er(e, a, t, l, u, o) {
    switch (t) {
      case "style":
        An(e, l, o);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l)) throw Error(L(61));
          if (((t = l.__html), t != null)) {
            if (u.children != null) throw Error(L(60));
            e.innerHTML = t;
          }
        }
        break;
      case "children":
        typeof l == "string"
          ? ol(e, l)
          : (typeof l == "number" || typeof l == "bigint") && ol(e, "" + l);
        break;
      case "onScroll":
        l != null && U("scroll", e);
        break;
      case "onScrollEnd":
        l != null && U("scrollend", e);
        break;
      case "onClick":
        l != null && (e.onclick = xd);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!bn.hasOwnProperty(t))
          e: {
            if (
              t[0] === "o" &&
              t[1] === "n" &&
              ((u = t.endsWith("Capture")),
              (a = t.slice(2, u ? t.length - 7 : void 0)),
              (o = e[ke] || null),
              (o = o != null ? o[t] : null),
              typeof o == "function" && e.removeEventListener(a, o, u),
              typeof l == "function")
            ) {
              typeof o != "function" &&
                o !== null &&
                (t in e
                  ? (e[t] = null)
                  : e.hasAttribute(t) && e.removeAttribute(t)),
                e.addEventListener(a, l, u);
              break e;
            }
            t in e
              ? (e[t] = l)
              : l === !0
              ? e.setAttribute(t, "")
              : go(e, t, l);
          }
    }
  }
  function ve(e, a, t) {
    switch (a) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        U("error", e), U("load", e);
        var l = !1,
          u = !1,
          o;
        for (o in t)
          if (t.hasOwnProperty(o)) {
            var d = t[o];
            if (d != null)
              switch (o) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(L(137, a));
                default:
                  G(e, a, o, d, t, null);
              }
          }
        u && G(e, a, "srcSet", t.srcSet, t, null),
          l && G(e, a, "src", t.src, t, null);
        return;
      case "input":
        U("invalid", e);
        var f = (o = d = u = null),
          r = null,
          n = null;
        for (l in t)
          if (t.hasOwnProperty(l)) {
            var g = t[l];
            if (g != null)
              switch (l) {
                case "name":
                  u = g;
                  break;
                case "type":
                  d = g;
                  break;
                case "checked":
                  r = g;
                  break;
                case "defaultChecked":
                  n = g;
                  break;
                case "value":
                  o = g;
                  break;
                case "defaultValue":
                  f = g;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (g != null) throw Error(L(137, a));
                  break;
                default:
                  G(e, a, l, g, t, null);
              }
          }
        Cn(e, o, f, r, n, d, u, !1), Ro(e);
        return;
      case "select":
        U("invalid", e), (l = d = o = null);
        for (u in t)
          if (t.hasOwnProperty(u) && ((f = t[u]), f != null))
            switch (u) {
              case "value":
                o = f;
                break;
              case "defaultValue":
                d = f;
                break;
              case "multiple":
                l = f;
              default:
                G(e, a, u, f, t, null);
            }
        (a = o),
          (t = d),
          (e.multiple = !!l),
          a != null ? Kt(e, !!l, a, !1) : t != null && Kt(e, !!l, t, !0);
        return;
      case "textarea":
        U("invalid", e), (o = u = l = null);
        for (d in t)
          if (t.hasOwnProperty(d) && ((f = t[d]), f != null))
            switch (d) {
              case "value":
                l = f;
                break;
              case "defaultValue":
                u = f;
                break;
              case "children":
                o = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(L(91));
                break;
              default:
                G(e, a, d, f, t, null);
            }
        wn(e, l, u, o), Ro(e);
        return;
      case "option":
        for (r in t)
          if (t.hasOwnProperty(r) && ((l = t[r]), l != null))
            switch (r) {
              case "selected":
                e.selected =
                  l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                G(e, a, r, l, t, null);
            }
        return;
      case "dialog":
        U("beforetoggle", e), U("toggle", e), U("cancel", e), U("close", e);
        break;
      case "iframe":
      case "object":
        U("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < du.length; l++) U(du[l], e);
        break;
      case "image":
        U("error", e), U("load", e);
        break;
      case "details":
        U("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        U("error", e), U("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (n in t)
          if (t.hasOwnProperty(n) && ((l = t[n]), l != null))
            switch (n) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(L(137, a));
              default:
                G(e, a, n, l, t, null);
            }
        return;
      default:
        if (hr(a)) {
          for (g in t)
            t.hasOwnProperty(g) &&
              ((l = t[g]), l !== void 0 && er(e, a, g, l, t, void 0));
          return;
        }
    }
    for (f in t)
      t.hasOwnProperty(f) && ((l = t[f]), l != null && G(e, a, f, l, t, null));
  }
  function Dh(e, a, t, l) {
    switch (a) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null,
          o = null,
          d = null,
          f = null,
          r = null,
          n = null,
          g = null;
        for (p in t) {
          var x = t[p];
          if (t.hasOwnProperty(p) && x != null)
            switch (p) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                r = x;
              default:
                l.hasOwnProperty(p) || G(e, a, p, null, l, x);
            }
        }
        for (var m in l) {
          var p = l[m];
          if (((x = t[m]), l.hasOwnProperty(m) && (p != null || x != null)))
            switch (m) {
              case "type":
                o = p;
                break;
              case "name":
                u = p;
                break;
              case "checked":
                n = p;
                break;
              case "defaultChecked":
                g = p;
                break;
              case "value":
                d = p;
                break;
              case "defaultValue":
                f = p;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (p != null) throw Error(L(137, a));
                break;
              default:
                p !== x && G(e, a, m, p, l, x);
            }
        }
        If(e, d, f, r, n, g, o, u);
        return;
      case "select":
        p = d = f = m = null;
        for (o in t)
          if (((r = t[o]), t.hasOwnProperty(o) && r != null))
            switch (o) {
              case "value":
                break;
              case "multiple":
                p = r;
              default:
                l.hasOwnProperty(o) || G(e, a, o, null, l, r);
            }
        for (u in l)
          if (
            ((o = l[u]),
            (r = t[u]),
            l.hasOwnProperty(u) && (o != null || r != null))
          )
            switch (u) {
              case "value":
                m = o;
                break;
              case "defaultValue":
                f = o;
                break;
              case "multiple":
                d = o;
              default:
                o !== r && G(e, a, u, o, l, r);
            }
        (a = f),
          (t = d),
          (l = p),
          m != null
            ? Kt(e, !!t, m, !1)
            : !!l != !!t &&
              (a != null ? Kt(e, !!t, a, !0) : Kt(e, !!t, t ? [] : "", !1));
        return;
      case "textarea":
        p = m = null;
        for (f in t)
          if (
            ((u = t[f]),
            t.hasOwnProperty(f) && u != null && !l.hasOwnProperty(f))
          )
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                G(e, a, f, null, l, u);
            }
        for (d in l)
          if (
            ((u = l[d]),
            (o = t[d]),
            l.hasOwnProperty(d) && (u != null || o != null))
          )
            switch (d) {
              case "value":
                m = u;
                break;
              case "defaultValue":
                p = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(L(91));
                break;
              default:
                u !== o && G(e, a, d, u, l, o);
            }
        In(e, m, p);
        return;
      case "option":
        for (var w in t)
          if (
            ((m = t[w]),
            t.hasOwnProperty(w) && m != null && !l.hasOwnProperty(w))
          )
            switch (w) {
              case "selected":
                e.selected = !1;
                break;
              default:
                G(e, a, w, null, l, m);
            }
        for (r in l)
          if (
            ((m = l[r]),
            (p = t[r]),
            l.hasOwnProperty(r) && m !== p && (m != null || p != null))
          )
            switch (r) {
              case "selected":
                e.selected =
                  m && typeof m != "function" && typeof m != "symbol";
                break;
              default:
                G(e, a, r, m, l, p);
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var S in t)
          (m = t[S]),
            t.hasOwnProperty(S) &&
              m != null &&
              !l.hasOwnProperty(S) &&
              G(e, a, S, null, l, m);
        for (n in l)
          if (
            ((m = l[n]),
            (p = t[n]),
            l.hasOwnProperty(n) && m !== p && (m != null || p != null))
          )
            switch (n) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (m != null) throw Error(L(137, a));
                break;
              default:
                G(e, a, n, m, l, p);
            }
        return;
      default:
        if (hr(a)) {
          for (var P in t)
            (m = t[P]),
              t.hasOwnProperty(P) &&
                m !== void 0 &&
                !l.hasOwnProperty(P) &&
                er(e, a, P, void 0, l, m);
          for (g in l)
            (m = l[g]),
              (p = t[g]),
              !l.hasOwnProperty(g) ||
                m === p ||
                (m === void 0 && p === void 0) ||
                er(e, a, g, m, l, p);
          return;
        }
    }
    for (var s in t)
      (m = t[s]),
        t.hasOwnProperty(s) &&
          m != null &&
          !l.hasOwnProperty(s) &&
          G(e, a, s, null, l, m);
    for (x in l)
      (m = l[x]),
        (p = t[x]),
        !l.hasOwnProperty(x) ||
          m === p ||
          (m == null && p == null) ||
          G(e, a, x, m, l, p);
  }
  var ar = null,
    tr = null;
  function Wo(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Xs(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Mm(e, a) {
    if (e === 0)
      switch (a) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && a === "foreignObject" ? 0 : e;
  }
  function lr(e, a) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof a.children == "string" ||
      typeof a.children == "number" ||
      typeof a.children == "bigint" ||
      (typeof a.dangerouslySetInnerHTML == "object" &&
        a.dangerouslySetInnerHTML !== null &&
        a.dangerouslySetInnerHTML.__html != null)
    );
  }
  var pf = null;
  function Th() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === pf
        ? !1
        : ((pf = e), !0)
      : ((pf = null), !1);
  }
  var Dm = typeof setTimeout == "function" ? setTimeout : void 0,
    kh = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Vs = typeof Promise == "function" ? Promise : void 0,
    Bh =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Vs < "u"
        ? function (e) {
            return Vs.resolve(null).then(e).catch(Rh);
          }
        : Dm;
  function Rh(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function tt(e) {
    return e === "head";
  }
  function Ys(e, a) {
    var t = a,
      l = 0,
      u = 0;
    do {
      var o = t.nextSibling;
      if ((e.removeChild(t), o && o.nodeType === 8))
        if (((t = o.data), t === "/$")) {
          if (0 < l && 8 > l) {
            t = l;
            var d = e.ownerDocument;
            if ((t & 1 && Wl(d.documentElement), t & 2 && Wl(d.body), t & 4))
              for (t = d.head, Wl(t), d = t.firstChild; d; ) {
                var f = d.nextSibling,
                  r = d.nodeName;
                d[xu] ||
                  r === "SCRIPT" ||
                  r === "STYLE" ||
                  (r === "LINK" && d.rel.toLowerCase() === "stylesheet") ||
                  t.removeChild(d),
                  (d = f);
              }
          }
          if (u === 0) {
            e.removeChild(o), cu(a);
            return;
          }
          u--;
        } else
          t === "$" || t === "$?" || t === "$!"
            ? u++
            : (l = t.charCodeAt(0) - 48);
      else l = 0;
      t = o;
    } while (t);
    cu(a);
  }
  function ur(e) {
    var a = e.firstChild;
    for (a && a.nodeType === 10 && (a = a.nextSibling); a; ) {
      var t = a;
      switch (((a = a.nextSibling), t.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ur(t), gr(t);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (t.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(t);
    }
  }
  function Uh(e, a, t, l) {
    for (; e.nodeType === 1; ) {
      var u = t;
      if (e.nodeName.toLowerCase() !== a.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (l) {
        if (!e[xu])
          switch (a) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((o = e.getAttribute("rel")),
                o === "stylesheet" && e.hasAttribute("data-precedence"))
              )
                break;
              if (
                o !== u.rel ||
                e.getAttribute("href") !==
                  (u.href == null || u.href === "" ? null : u.href) ||
                e.getAttribute("crossorigin") !==
                  (u.crossOrigin == null ? null : u.crossOrigin) ||
                e.getAttribute("title") !== (u.title == null ? null : u.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((o = e.getAttribute("src")),
                (o !== (u.src == null ? null : u.src) ||
                  e.getAttribute("type") !== (u.type == null ? null : u.type) ||
                  e.getAttribute("crossorigin") !==
                    (u.crossOrigin == null ? null : u.crossOrigin)) &&
                  o &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (a === "input" && e.type === "hidden") {
        var o = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && e.getAttribute("name") === o) return e;
      } else return e;
      if (((e = $e(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function qh(e, a, t) {
    if (a === "") return null;
    for (; e.nodeType !== 3; )
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !t) ||
        ((e = $e(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function or(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState === "complete")
    );
  }
  function Oh(e, a) {
    var t = e.ownerDocument;
    if (e.data !== "$?" || t.readyState === "complete") a();
    else {
      var l = function () {
        a(), t.removeEventListener("DOMContentLoaded", l);
      };
      t.addEventListener("DOMContentLoaded", l), (e._reactRetry = l);
    }
  }
  function $e(e) {
    for (; e != null; e = e.nextSibling) {
      var a = e.nodeType;
      if (a === 1 || a === 3) break;
      if (a === 8) {
        if (
          ((a = e.data),
          a === "$" || a === "$!" || a === "$?" || a === "F!" || a === "F")
        )
          break;
        if (a === "/$") return null;
      }
    }
    return e;
  }
  var dr = null;
  function Qs(e) {
    e = e.previousSibling;
    for (var a = 0; e; ) {
      if (e.nodeType === 8) {
        var t = e.data;
        if (t === "$" || t === "$!" || t === "$?") {
          if (a === 0) return e;
          a--;
        } else t === "/$" && a++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Tm(e, a, t) {
    switch (((a = Wo(t)), e)) {
      case "html":
        if (((e = a.documentElement), !e)) throw Error(L(452));
        return e;
      case "head":
        if (((e = a.head), !e)) throw Error(L(453));
        return e;
      case "body":
        if (((e = a.body), !e)) throw Error(L(454));
        return e;
      default:
        throw Error(L(451));
    }
  }
  function Wl(e) {
    for (var a = e.attributes; a.length; ) e.removeAttributeNode(a[0]);
    gr(e);
  }
  var Ke = new Map(),
    Zs = new Set();
  function $o(e) {
    return typeof e.getRootNode == "function"
      ? e.getRootNode()
      : e.nodeType === 9
      ? e
      : e.ownerDocument;
  }
  var Da = N.d;
  N.d = { f: Eh, r: zh, D: Nh, C: Hh, L: Fh, m: Ph, X: _h, S: Gh, M: Xh };
  function Eh() {
    var e = Da.f(),
      a = pd();
    return e || a;
  }
  function zh(e) {
    var a = gl(e);
    a !== null && a.tag === 5 && a.type === "form" ? yc(a) : Da.r(e);
  }
  var Ll = typeof document > "u" ? null : document;
  function km(e, a, t) {
    var l = Ll;
    if (l && typeof a == "string" && a) {
      var u = Ye(a);
      (u = 'link[rel="' + e + '"][href="' + u + '"]'),
        typeof t == "string" && (u += '[crossorigin="' + t + '"]'),
        Zs.has(u) ||
          (Zs.add(u),
          (e = { rel: e, crossOrigin: t, href: a }),
          l.querySelector(u) === null &&
            ((a = l.createElement("link")),
            ve(a, "link", e),
            pe(a),
            l.head.appendChild(a)));
    }
  }
  function Nh(e) {
    Da.D(e), km("dns-prefetch", e, null);
  }
  function Hh(e, a) {
    Da.C(e, a), km("preconnect", e, a);
  }
  function Fh(e, a, t) {
    Da.L(e, a, t);
    var l = Ll;
    if (l && e && a) {
      var u = 'link[rel="preload"][as="' + Ye(a) + '"]';
      a === "image" && t && t.imageSrcSet
        ? ((u += '[imagesrcset="' + Ye(t.imageSrcSet) + '"]'),
          typeof t.imageSizes == "string" &&
            (u += '[imagesizes="' + Ye(t.imageSizes) + '"]'))
        : (u += '[href="' + Ye(e) + '"]');
      var o = u;
      switch (a) {
        case "style":
          o = ml(e);
          break;
        case "script":
          o = vl(e);
      }
      Ke.has(o) ||
        ((e = Z(
          {
            rel: "preload",
            href: a === "image" && t && t.imageSrcSet ? void 0 : e,
            as: a,
          },
          t
        )),
        Ke.set(o, e),
        l.querySelector(u) !== null ||
          (a === "style" && l.querySelector(Mu(o))) ||
          (a === "script" && l.querySelector(Du(o))) ||
          ((a = l.createElement("link")),
          ve(a, "link", e),
          pe(a),
          l.head.appendChild(a)));
    }
  }
  function Ph(e, a) {
    Da.m(e, a);
    var t = Ll;
    if (t && e) {
      var l = a && typeof a.as == "string" ? a.as : "script",
        u =
          'link[rel="modulepreload"][as="' + Ye(l) + '"][href="' + Ye(e) + '"]',
        o = u;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          o = vl(e);
      }
      if (
        !Ke.has(o) &&
        ((e = Z({ rel: "modulepreload", href: e }, a)),
        Ke.set(o, e),
        t.querySelector(u) === null)
      ) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (t.querySelector(Du(o))) return;
        }
        (l = t.createElement("link")),
          ve(l, "link", e),
          pe(l),
          t.head.appendChild(l);
      }
    }
  }
  function Gh(e, a, t) {
    Da.S(e, a, t);
    var l = Ll;
    if (l && e) {
      var u = jt(l).hoistableStyles,
        o = ml(e);
      a = a || "default";
      var d = u.get(o);
      if (!d) {
        var f = { loading: 0, preload: null };
        if ((d = l.querySelector(Mu(o)))) f.loading = 5;
        else {
          (e = Z({ rel: "stylesheet", href: e, "data-precedence": a }, t)),
            (t = Ke.get(o)) && Wr(e, t);
          var r = (d = l.createElement("link"));
          pe(r),
            ve(r, "link", e),
            (r._p = new Promise(function (n, g) {
              (r.onload = n), (r.onerror = g);
            })),
            r.addEventListener("load", function () {
              f.loading |= 1;
            }),
            r.addEventListener("error", function () {
              f.loading |= 2;
            }),
            (f.loading |= 4),
            wo(d, a, l);
        }
        (d = { type: "stylesheet", instance: d, count: 1, state: f }),
          u.set(o, d);
      }
    }
  }
  function _h(e, a) {
    Da.X(e, a);
    var t = Ll;
    if (t && e) {
      var l = jt(t).hoistableScripts,
        u = vl(e),
        o = l.get(u);
      o ||
        ((o = t.querySelector(Du(u))),
        o ||
          ((e = Z({ src: e, async: !0 }, a)),
          (a = Ke.get(u)) && $r(e, a),
          (o = t.createElement("script")),
          pe(o),
          ve(o, "link", e),
          t.head.appendChild(o)),
        (o = { type: "script", instance: o, count: 1, state: null }),
        l.set(u, o));
    }
  }
  function Xh(e, a) {
    Da.M(e, a);
    var t = Ll;
    if (t && e) {
      var l = jt(t).hoistableScripts,
        u = vl(e),
        o = l.get(u);
      o ||
        ((o = t.querySelector(Du(u))),
        o ||
          ((e = Z({ src: e, async: !0, type: "module" }, a)),
          (a = Ke.get(u)) && $r(e, a),
          (o = t.createElement("script")),
          pe(o),
          ve(o, "link", e),
          t.head.appendChild(o)),
        (o = { type: "script", instance: o, count: 1, state: null }),
        l.set(u, o));
    }
  }
  function js(e, a, t, l) {
    var u = (u = Xa.current) ? $o(u) : null;
    if (!u) throw Error(L(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof t.precedence == "string" && typeof t.href == "string"
          ? ((a = ml(t.href)),
            (t = jt(u).hoistableStyles),
            (l = t.get(a)),
            l ||
              ((l = { type: "style", instance: null, count: 0, state: null }),
              t.set(a, l)),
            l)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          t.rel === "stylesheet" &&
          typeof t.href == "string" &&
          typeof t.precedence == "string"
        ) {
          e = ml(t.href);
          var o = jt(u).hoistableStyles,
            d = o.get(e);
          if (
            (d ||
              ((u = u.ownerDocument || u),
              (d = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              o.set(e, d),
              (o = u.querySelector(Mu(e))) &&
                !o._p &&
                ((d.instance = o), (d.state.loading = 5)),
              Ke.has(e) ||
                ((t = {
                  rel: "preload",
                  as: "style",
                  href: t.href,
                  crossOrigin: t.crossOrigin,
                  integrity: t.integrity,
                  media: t.media,
                  hrefLang: t.hrefLang,
                  referrerPolicy: t.referrerPolicy,
                }),
                Ke.set(e, t),
                o || Vh(u, e, t, d.state))),
            a && l === null)
          )
            throw Error(L(528, ""));
          return d;
        }
        if (a && l !== null) throw Error(L(529, ""));
        return null;
      case "script":
        return (
          (a = t.async),
          (t = t.src),
          typeof t == "string" &&
          a &&
          typeof a != "function" &&
          typeof a != "symbol"
            ? ((a = vl(t)),
              (t = jt(u).hoistableScripts),
              (l = t.get(a)),
              l ||
                ((l = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                t.set(a, l)),
              l)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(L(444, e));
    }
  }
  function ml(e) {
    return 'href="' + Ye(e) + '"';
  }
  function Mu(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Bm(e) {
    return Z({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function Vh(e, a, t, l) {
    e.querySelector('link[rel="preload"][as="style"][' + a + "]")
      ? (l.loading = 1)
      : ((a = e.createElement("link")),
        (l.preload = a),
        a.addEventListener("load", function () {
          return (l.loading |= 1);
        }),
        a.addEventListener("error", function () {
          return (l.loading |= 2);
        }),
        ve(a, "link", t),
        pe(a),
        e.head.appendChild(a));
  }
  function vl(e) {
    return '[src="' + Ye(e) + '"]';
  }
  function Du(e) {
    return "script[async]" + e;
  }
  function Ks(e, a, t) {
    if ((a.count++, a.instance === null))
      switch (a.type) {
        case "style":
          var l = e.querySelector('style[data-href~="' + Ye(t.href) + '"]');
          if (l) return (a.instance = l), pe(l), l;
          var u = Z({}, t, {
            "data-href": t.href,
            "data-precedence": t.precedence,
            href: null,
            precedence: null,
          });
          return (
            (l = (e.ownerDocument || e).createElement("style")),
            pe(l),
            ve(l, "style", u),
            wo(l, t.precedence, e),
            (a.instance = l)
          );
        case "stylesheet":
          u = ml(t.href);
          var o = e.querySelector(Mu(u));
          if (o) return (a.state.loading |= 4), (a.instance = o), pe(o), o;
          (l = Bm(t)),
            (u = Ke.get(u)) && Wr(l, u),
            (o = (e.ownerDocument || e).createElement("link")),
            pe(o);
          var d = o;
          return (
            (d._p = new Promise(function (f, r) {
              (d.onload = f), (d.onerror = r);
            })),
            ve(o, "link", l),
            (a.state.loading |= 4),
            wo(o, t.precedence, e),
            (a.instance = o)
          );
        case "script":
          return (
            (o = vl(t.src)),
            (u = e.querySelector(Du(o)))
              ? ((a.instance = u), pe(u), u)
              : ((l = t),
                (u = Ke.get(o)) && ((l = Z({}, t)), $r(l, u)),
                (e = e.ownerDocument || e),
                (u = e.createElement("script")),
                pe(u),
                ve(u, "link", l),
                e.head.appendChild(u),
                (a.instance = u))
          );
        case "void":
          return null;
        default:
          throw Error(L(443, a.type));
      }
    else
      a.type === "stylesheet" &&
        (a.state.loading & 4) === 0 &&
        ((l = a.instance), (a.state.loading |= 4), wo(l, t.precedence, e));
    return a.instance;
  }
  function wo(e, a, t) {
    for (
      var l = t.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]'
        ),
        u = l.length ? l[l.length - 1] : null,
        o = u,
        d = 0;
      d < l.length;
      d++
    ) {
      var f = l[d];
      if (f.dataset.precedence === a) o = f;
      else if (o !== u) break;
    }
    o
      ? o.parentNode.insertBefore(e, o.nextSibling)
      : ((a = t.nodeType === 9 ? t.head : t), a.insertBefore(e, a.firstChild));
  }
  function Wr(e, a) {
    e.crossOrigin == null && (e.crossOrigin = a.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy),
      e.title == null && (e.title = a.title);
  }
  function $r(e, a) {
    e.crossOrigin == null && (e.crossOrigin = a.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = a.referrerPolicy),
      e.integrity == null && (e.integrity = a.integrity);
  }
  var Ao = null;
  function Js(e, a, t) {
    if (Ao === null) {
      var l = new Map(),
        u = (Ao = new Map());
      u.set(t, l);
    } else (u = Ao), (l = u.get(t)), l || ((l = new Map()), u.set(t, l));
    if (l.has(e)) return l;
    for (
      l.set(e, null), t = t.getElementsByTagName(e), u = 0;
      u < t.length;
      u++
    ) {
      var o = t[u];
      if (
        !(
          o[xu] ||
          o[ye] ||
          (e === "link" && o.getAttribute("rel") === "stylesheet")
        ) &&
        o.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var d = o.getAttribute(a) || "";
        d = e + d;
        var f = l.get(d);
        f ? f.push(o) : l.set(d, [o]);
      }
    }
    return l;
  }
  function Ws(e, a, t) {
    (e = e.ownerDocument || e),
      e.head.insertBefore(
        t,
        a === "title" ? e.querySelector("head > title") : null
      );
  }
  function Yh(e, a, t) {
    if (t === 1 || a.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof a.precedence != "string" ||
          typeof a.href != "string" ||
          a.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof a.rel != "string" ||
          typeof a.href != "string" ||
          a.href === "" ||
          a.onLoad ||
          a.onError
        )
          break;
        switch (a.rel) {
          case "stylesheet":
            return (
              (e = a.disabled), typeof a.precedence == "string" && e == null
            );
          default:
            return !0;
        }
      case "script":
        if (
          a.async &&
          typeof a.async != "function" &&
          typeof a.async != "symbol" &&
          !a.onLoad &&
          !a.onError &&
          a.src &&
          typeof a.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function Rm(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  var ru = null;
  function Qh() {}
  function Zh(e, a, t) {
    if (ru === null) throw Error(L(475));
    var l = ru;
    if (
      a.type === "stylesheet" &&
      (typeof t.media != "string" || matchMedia(t.media).matches !== !1) &&
      (a.state.loading & 4) === 0
    ) {
      if (a.instance === null) {
        var u = ml(t.href),
          o = e.querySelector(Mu(u));
        if (o) {
          (e = o._p),
            e !== null &&
              typeof e == "object" &&
              typeof e.then == "function" &&
              (l.count++, (l = ed.bind(l)), e.then(l, l)),
            (a.state.loading |= 4),
            (a.instance = o),
            pe(o);
          return;
        }
        (o = e.ownerDocument || e),
          (t = Bm(t)),
          (u = Ke.get(u)) && Wr(t, u),
          (o = o.createElement("link")),
          pe(o);
        var d = o;
        (d._p = new Promise(function (f, r) {
          (d.onload = f), (d.onerror = r);
        })),
          ve(o, "link", t),
          (a.instance = o);
      }
      l.stylesheets === null && (l.stylesheets = new Map()),
        l.stylesheets.set(a, e),
        (e = a.state.preload) &&
          (a.state.loading & 3) === 0 &&
          (l.count++,
          (a = ed.bind(l)),
          e.addEventListener("load", a),
          e.addEventListener("error", a));
    }
  }
  function jh() {
    if (ru === null) throw Error(L(475));
    var e = ru;
    return (
      e.stylesheets && e.count === 0 && fr(e, e.stylesheets),
      0 < e.count
        ? function (a) {
            var t = setTimeout(function () {
              if ((e.stylesheets && fr(e, e.stylesheets), e.unsuspend)) {
                var l = e.unsuspend;
                (e.unsuspend = null), l();
              }
            }, 6e4);
            return (
              (e.unsuspend = a),
              function () {
                (e.unsuspend = null), clearTimeout(t);
              }
            );
          }
        : null
    );
  }
  function ed() {
    if ((this.count--, this.count === 0)) {
      if (this.stylesheets) fr(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        (this.unsuspend = null), e();
      }
    }
  }
  var ad = null;
  function fr(e, a) {
    (e.stylesheets = null),
      e.unsuspend !== null &&
        (e.count++,
        (ad = new Map()),
        a.forEach(Kh, e),
        (ad = null),
        ed.call(e));
  }
  function Kh(e, a) {
    if (!(a.state.loading & 4)) {
      var t = ad.get(e);
      if (t) var l = t.get(null);
      else {
        (t = new Map()), ad.set(e, t);
        for (
          var u = e.querySelectorAll(
              "link[data-precedence],style[data-precedence]"
            ),
            o = 0;
          o < u.length;
          o++
        ) {
          var d = u[o];
          (d.nodeName === "LINK" || d.getAttribute("media") !== "not all") &&
            (t.set(d.dataset.precedence, d), (l = d));
        }
        l && t.set(null, l);
      }
      (u = a.instance),
        (d = u.getAttribute("data-precedence")),
        (o = t.get(d) || l),
        o === l && t.set(null, u),
        t.set(d, u),
        this.count++,
        (l = ed.bind(this)),
        u.addEventListener("load", l),
        u.addEventListener("error", l),
        o
          ? o.parentNode.insertBefore(u, o.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(u, e.firstChild)),
        (a.state.loading |= 4);
    }
  }
  var iu = {
    $$typeof: xa,
    Provider: null,
    Consumer: null,
    _currentValue: it,
    _currentValue2: it,
    _threadCount: 0,
  };
  function Jh(e, a, t, l, u, o, d, f) {
    (this.tag = 1),
      (this.containerInfo = e),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Nd(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Nd(0)),
      (this.hiddenUpdates = Nd(null)),
      (this.identifierPrefix = l),
      (this.onUncaughtError = u),
      (this.onCaughtError = o),
      (this.onRecoverableError = d),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = f),
      (this.incompleteTransitions = new Map());
  }
  function Um(e, a, t, l, u, o, d, f, r, n, g, x) {
    return (
      (e = new Jh(e, a, t, d, f, r, n, x)),
      (a = 1),
      o === !0 && (a |= 24),
      (o = Oe(3, null, null, a)),
      (e.current = o),
      (o.stateNode = e),
      (a = Mr()),
      a.refCount++,
      (e.pooledCache = a),
      a.refCount++,
      (o.memoizedState = { element: l, isDehydrated: t, cache: a }),
      Tr(o),
      e
    );
  }
  function qm(e) {
    return e ? ((e = Vt), e) : Vt;
  }
  function Om(e, a, t, l, u, o) {
    (u = qm(u)),
      l.context === null ? (l.context = u) : (l.pendingContext = u),
      (l = Va(a)),
      (l.payload = { element: t }),
      (o = o === void 0 ? null : o),
      o !== null && (l.callback = o),
      (t = Ya(e, l, a)),
      t !== null && (He(t, e, a), Xl(t, e, a));
  }
  function $s(e, a) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var t = e.retryLane;
      e.retryLane = t !== 0 && t < a ? t : a;
    }
  }
  function ei(e, a) {
    $s(e, a), (e = e.alternate) && $s(e, a);
  }
  function Em(e) {
    if (e.tag === 13) {
      var a = hl(e, 67108864);
      a !== null && He(a, e, 67108864), ei(e, 67108864);
    }
  }
  var td = !0;
  function Wh(e, a, t, l) {
    var u = A.T;
    A.T = null;
    var o = N.p;
    try {
      (N.p = 2), ai(e, a, t, l);
    } finally {
      (N.p = o), (A.T = u);
    }
  }
  function $h(e, a, t, l) {
    var u = A.T;
    A.T = null;
    var o = N.p;
    try {
      (N.p = 8), ai(e, a, t, l);
    } finally {
      (N.p = o), (A.T = u);
    }
  }
  function ai(e, a, t, l) {
    if (td) {
      var u = rr(l);
      if (u === null) mf(e, a, l, ld, t), en(e, l);
      else if (ax(u, e, a, t, l)) l.stopPropagation();
      else if ((en(e, l), a & 4 && -1 < ex.indexOf(e))) {
        for (; u !== null; ) {
          var o = gl(u);
          if (o !== null)
            switch (o.tag) {
              case 3:
                if (((o = o.stateNode), o.current.memoizedState.isDehydrated)) {
                  var d = dt(o.pendingLanes);
                  if (d !== 0) {
                    var f = o;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; d; ) {
                      var r = 1 << (31 - ze(d));
                      (f.entanglements[1] |= r), (d &= ~r);
                    }
                    sa(o), (F & 6) === 0 && ((Qo = fa() + 500), Au(0, !1));
                  }
                }
                break;
              case 13:
                (f = hl(o, 2)), f !== null && He(f, o, 2), pd(), ei(o, 2);
            }
          if (((o = rr(l)), o === null && mf(e, a, l, ld, t), o === u)) break;
          u = o;
        }
        u !== null && l.stopPropagation();
      } else mf(e, a, l, null, t);
    }
  }
  function rr(e) {
    return (e = xr(e)), ti(e);
  }
  var ld = null;
  function ti(e) {
    if (((ld = null), (e = Ht(e)), e !== null)) {
      var a = mu(e);
      if (a === null) e = null;
      else {
        var t = a.tag;
        if (t === 13) {
          if (((e = dn(a)), e !== null)) return e;
          e = null;
        } else if (t === 3) {
          if (a.stateNode.current.memoizedState.isDehydrated)
            return a.tag === 3 ? a.stateNode.containerInfo : null;
          e = null;
        } else a !== e && (e = null);
      }
    }
    return (ld = e), null;
  }
  function zm(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Pp()) {
          case nn:
            return 2;
          case cn:
            return 8;
          case Bo:
          case Gp:
            return 32;
          case mn:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var ir = !1,
    ja = null,
    Ka = null,
    Ja = null,
    su = new Map(),
    nu = new Map(),
    Ha = [],
    ex =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " "
      );
  function en(e, a) {
    switch (e) {
      case "focusin":
      case "focusout":
        ja = null;
        break;
      case "dragenter":
      case "dragleave":
        Ka = null;
        break;
      case "mouseover":
      case "mouseout":
        Ja = null;
        break;
      case "pointerover":
      case "pointerout":
        su.delete(a.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        nu.delete(a.pointerId);
    }
  }
  function Ul(e, a, t, l, u, o) {
    return e === null || e.nativeEvent !== o
      ? ((e = {
          blockedOn: a,
          domEventName: t,
          eventSystemFlags: l,
          nativeEvent: o,
          targetContainers: [u],
        }),
        a !== null && ((a = gl(a)), a !== null && Em(a)),
        e)
      : ((e.eventSystemFlags |= l),
        (a = e.targetContainers),
        u !== null && a.indexOf(u) === -1 && a.push(u),
        e);
  }
  function ax(e, a, t, l, u) {
    switch (a) {
      case "focusin":
        return (ja = Ul(ja, e, a, t, l, u)), !0;
      case "dragenter":
        return (Ka = Ul(Ka, e, a, t, l, u)), !0;
      case "mouseover":
        return (Ja = Ul(Ja, e, a, t, l, u)), !0;
      case "pointerover":
        var o = u.pointerId;
        return su.set(o, Ul(su.get(o) || null, e, a, t, l, u)), !0;
      case "gotpointercapture":
        return (
          (o = u.pointerId), nu.set(o, Ul(nu.get(o) || null, e, a, t, l, u)), !0
        );
    }
    return !1;
  }
  function Nm(e) {
    var a = Ht(e.target);
    if (a !== null) {
      var t = mu(a);
      if (t !== null) {
        if (((a = t.tag), a === 13)) {
          if (((a = dn(t)), a !== null)) {
            (e.blockedOn = a),
              Kp(e.priority, function () {
                if (t.tag === 13) {
                  var l = Ne();
                  l = mr(l);
                  var u = hl(t, l);
                  u !== null && He(u, t, l), ei(t, l);
                }
              });
            return;
          }
        } else if (a === 3 && t.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = t.tag === 3 ? t.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Mo(e) {
    if (e.blockedOn !== null) return !1;
    for (var a = e.targetContainers; 0 < a.length; ) {
      var t = rr(e.nativeEvent);
      if (t === null) {
        t = e.nativeEvent;
        var l = new t.constructor(t.type, t);
        (Af = l), t.target.dispatchEvent(l), (Af = null);
      } else return (a = gl(t)), a !== null && Em(a), (e.blockedOn = t), !1;
      a.shift();
    }
    return !0;
  }
  function an(e, a, t) {
    Mo(e) && t.delete(a);
  }
  function tx() {
    (ir = !1),
      ja !== null && Mo(ja) && (ja = null),
      Ka !== null && Mo(Ka) && (Ka = null),
      Ja !== null && Mo(Ja) && (Ja = null),
      su.forEach(an),
      nu.forEach(an);
  }
  function mo(e, a) {
    e.blockedOn === a &&
      ((e.blockedOn = null),
      ir ||
        ((ir = !0),
        ne.unstable_scheduleCallback(ne.unstable_NormalPriority, tx)));
  }
  var po = null;
  function tn(e) {
    po !== e &&
      ((po = e),
      ne.unstable_scheduleCallback(ne.unstable_NormalPriority, function () {
        po === e && (po = null);
        for (var a = 0; a < e.length; a += 3) {
          var t = e[a],
            l = e[a + 1],
            u = e[a + 2];
          if (typeof l != "function") {
            if (ti(l || t) === null) continue;
            break;
          }
          var o = gl(t);
          o !== null &&
            (e.splice(a, 3),
            (a -= 3),
            Gf(o, { pending: !0, data: u, method: t.method, action: l }, l, u));
        }
      }));
  }
  function cu(e) {
    function a(r) {
      return mo(r, e);
    }
    ja !== null && mo(ja, e),
      Ka !== null && mo(Ka, e),
      Ja !== null && mo(Ja, e),
      su.forEach(a),
      nu.forEach(a);
    for (var t = 0; t < Ha.length; t++) {
      var l = Ha[t];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Ha.length && ((t = Ha[0]), t.blockedOn === null); )
      Nm(t), t.blockedOn === null && Ha.shift();
    if (((t = (e.ownerDocument || e).$$reactFormReplay), t != null))
      for (l = 0; l < t.length; l += 3) {
        var u = t[l],
          o = t[l + 1],
          d = u[ke] || null;
        if (typeof o == "function") d || tn(t);
        else if (d) {
          var f = null;
          if (o && o.hasAttribute("formAction")) {
            if (((u = o), (d = o[ke] || null))) f = d.formAction;
            else if (ti(u) !== null) continue;
          } else f = d.action;
          typeof f == "function" ? (t[l + 1] = f) : (t.splice(l, 3), (l -= 3)),
            tn(t);
        }
      }
  }
  function li(e) {
    this._internalRoot = e;
  }
  Ld.prototype.render = li.prototype.render = function (e) {
    var a = this._internalRoot;
    if (a === null) throw Error(L(409));
    var t = a.current,
      l = Ne();
    Om(t, l, e, a, null, null);
  };
  Ld.prototype.unmount = li.prototype.unmount = function () {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var a = e.containerInfo;
      Om(e.current, 2, null, e, null, null), pd(), (a[pl] = null);
    }
  };
  function Ld(e) {
    this._internalRoot = e;
  }
  Ld.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var a = Ln();
      e = { blockedOn: null, target: e, priority: a };
      for (var t = 0; t < Ha.length && a !== 0 && a < Ha[t].priority; t++);
      Ha.splice(t, 0, e), t === 0 && Nm(e);
    }
  };
  var ln = un.version;
  if (ln !== "19.1.1") throw Error(L(527, ln, "19.1.1"));
  N.findDOMNode = function (e) {
    var a = e._reactInternals;
    if (a === void 0)
      throw typeof e.render == "function"
        ? Error(L(188))
        : ((e = Object.keys(e).join(",")), Error(L(268, e)));
    return (
      (e = qp(a)),
      (e = e !== null ? fn(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var lx = {
    bundleType: 0,
    version: "19.1.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: A,
    reconcilerVersion: "19.1.1",
  };
  if (
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
    ((ql = __REACT_DEVTOOLS_GLOBAL_HOOK__), !ql.isDisabled && ql.supportsFiber)
  )
    try {
      (pu = ql.inject(lx)), (Ee = ql);
    } catch {}
  var ql;
  vd.createRoot = function (e, a) {
    if (!on(e)) throw Error(L(299));
    var t = !1,
      l = "",
      u = Uc,
      o = qc,
      d = Oc,
      f = null;
    return (
      a != null &&
        (a.unstable_strictMode === !0 && (t = !0),
        a.identifierPrefix !== void 0 && (l = a.identifierPrefix),
        a.onUncaughtError !== void 0 && (u = a.onUncaughtError),
        a.onCaughtError !== void 0 && (o = a.onCaughtError),
        a.onRecoverableError !== void 0 && (d = a.onRecoverableError),
        a.unstable_transitionCallbacks !== void 0 &&
          (f = a.unstable_transitionCallbacks)),
      (a = Um(e, 1, !1, null, null, t, l, u, o, d, f, null)),
      (e[pl] = a.current),
      Jr(e),
      new li(a)
    );
  };
  vd.hydrateRoot = function (e, a, t) {
    if (!on(e)) throw Error(L(299));
    var l = !1,
      u = "",
      o = Uc,
      d = qc,
      f = Oc,
      r = null,
      n = null;
    return (
      t != null &&
        (t.unstable_strictMode === !0 && (l = !0),
        t.identifierPrefix !== void 0 && (u = t.identifierPrefix),
        t.onUncaughtError !== void 0 && (o = t.onUncaughtError),
        t.onCaughtError !== void 0 && (d = t.onCaughtError),
        t.onRecoverableError !== void 0 && (f = t.onRecoverableError),
        t.unstable_transitionCallbacks !== void 0 &&
          (r = t.unstable_transitionCallbacks),
        t.formState !== void 0 && (n = t.formState)),
      (a = Um(e, 1, !0, a, t ?? null, l, u, o, d, f, r, n)),
      (a.context = qm(null)),
      (t = a.current),
      (l = Ne()),
      (l = mr(l)),
      (u = Va(l)),
      (u.callback = null),
      Ya(t, u, l),
      (t = l),
      (a.current.lanes = t),
      hu(a, t),
      sa(a),
      (e[pl] = a.current),
      Jr(e),
      new Ld(a)
    );
  };
  vd.version = "19.1.1";
});
var Gm = aa((Qx, Pm) => {
  "use strict";
  function Fm() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Fm);
      } catch (e) {
        console.error(e);
      }
  }
  Fm(), (Pm.exports = Hm());
});
var Zm = aa((yd) => {
  "use strict";
  var Dx = Symbol.for("react.transitional.element"),
    Tx = Symbol.for("react.fragment");
  function Qm(e, a, t) {
    var l = null;
    if (
      (t !== void 0 && (l = "" + t),
      a.key !== void 0 && (l = "" + a.key),
      "key" in a)
    ) {
      t = {};
      for (var u in a) u !== "key" && (t[u] = a[u]);
    } else t = a;
    return (
      (a = t.ref),
      { $$typeof: Dx, type: e, key: l, ref: a !== void 0 ? a : null, props: t }
    );
  }
  yd.Fragment = Tx;
  yd.jsx = Qm;
  yd.jsxs = Qm;
});
var oe = aa((SL, jm) => {
  "use strict";
  jm.exports = Zm();
});
var op = Q(ut()),
  dp = Q(Gm());
var Vu = Q(ut());
var Sd = Q(ut());
var _m = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  ux = (e) =>
    e.replace(/^([A-Z])|[\s-_]+(\w)/g, (a, t, l) =>
      l ? l.toUpperCase() : t.toLowerCase()
    ),
  ui = (e) => {
    let a = ux(e);
    return a.charAt(0).toUpperCase() + a.slice(1);
  },
  bd = (...e) =>
    e
      .filter((a, t, l) => !!a && a.trim() !== "" && l.indexOf(a) === t)
      .join(" ")
      .trim(),
  Xm = (e) => {
    for (let a in e)
      if (a.startsWith("aria-") || a === "role" || a === "title") return !0;
  };
var Tu = Q(ut());
var Vm = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
var Ym = (0, Tu.forwardRef)(
  (
    {
      color: e = "currentColor",
      size: a = 24,
      strokeWidth: t = 2,
      absoluteStrokeWidth: l,
      className: u = "",
      children: o,
      iconNode: d,
      ...f
    },
    r
  ) =>
    (0, Tu.createElement)(
      "svg",
      {
        ref: r,
        ...Vm,
        width: a,
        height: a,
        stroke: e,
        strokeWidth: l ? (Number(t) * 24) / Number(a) : t,
        className: bd("lucide", u),
        ...(!o && !Xm(f) && { "aria-hidden": "true" }),
        ...f,
      },
      [
        ...d.map(([n, g]) => (0, Tu.createElement)(n, g)),
        ...(Array.isArray(o) ? o : [o]),
      ]
    )
);
var M = (e, a) => {
  let t = (0, Sd.forwardRef)(({ className: l, ...u }, o) =>
    (0, Sd.createElement)(Ym, {
      ref: o,
      iconNode: a,
      className: bd(`lucide-${_m(ui(e))}`, `lucide-${e}`, l),
      ...u,
    })
  );
  return (t.displayName = ui(e)), t;
};
var ox = [
    ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
    ["path", { d: "M12 19V5", key: "x0mq9r" }],
  ],
  ku = M("arrow-up", ox);
var dx = [
    [
      "path",
      {
        d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
        key: "1yiouv",
      },
    ],
    ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }],
  ],
  Bu = M("award", dx);
var fx = [
    ["path", { d: "M12 7v14", key: "1akyts" }],
    [
      "path",
      {
        d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
        key: "ruj8y",
      },
    ],
  ],
  Ru = M("book-open", fx);
var rx = [
    ["path", { d: "M12 8V4H8", key: "hb8ula" }],
    [
      "rect",
      { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" },
    ],
    ["path", { d: "M2 14h2", key: "vft8re" }],
    ["path", { d: "M20 14h2", key: "4cs60a" }],
    ["path", { d: "M15 13v2", key: "1xurst" }],
    ["path", { d: "M9 13v2", key: "rq6x2g" }],
  ],
  It = M("bot", rx);
var ix = [
    [
      "path",
      {
        d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
        key: "hh9hay",
      },
    ],
    ["path", { d: "m3.3 7 8.7 5 8.7-5", key: "g66t2b" }],
    ["path", { d: "M12 22V12", key: "d0xqtd" }],
  ],
  Uu = M("box", ix);
var sx = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]],
  bl = M("chevron-down", sx);
var nx = [
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ],
  qu = M("clock", nx);
var cx = [
    ["path", { d: "M11 10.27 7 3.34", key: "16pf9h" }],
    ["path", { d: "m11 13.73-4 6.93", key: "794ttg" }],
    ["path", { d: "M12 22v-2", key: "1osdcq" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M14 12h8", key: "4f43i9" }],
    ["path", { d: "m17 20.66-1-1.73", key: "eq3orb" }],
    ["path", { d: "m17 3.34-1 1.73", key: "2wel8s" }],
    ["path", { d: "M2 12h2", key: "1t8f8n" }],
    ["path", { d: "m20.66 17-1.73-1", key: "sg0v6f" }],
    ["path", { d: "m20.66 7-1.73 1", key: "1ow05n" }],
    ["path", { d: "m3.34 17 1.73-1", key: "nuk764" }],
    ["path", { d: "m3.34 7 1.73 1", key: "1ulond" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
    ["circle", { cx: "12", cy: "12", r: "8", key: "46899m" }],
  ],
  Ou = M("cog", cx);
var mx = [
    [
      "path",
      {
        d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
        key: "j76jl0",
      },
    ],
    ["path", { d: "M22 10v6", key: "1lu8f3" }],
    ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }],
  ],
  Eu = M("graduation-cap", mx);
var px = [
    [
      "path",
      {
        d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",
        key: "nnexq3",
      },
    ],
    [
      "path",
      { d: "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12", key: "mt58a7" },
    ],
  ],
  lt = M("leaf", px);
var gx = [
    [
      "path",
      {
        d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
        key: "1gvzjb",
      },
    ],
    ["path", { d: "M9 18h6", key: "x1upvd" }],
    ["path", { d: "M10 22h4", key: "ceow96" }],
  ],
  na = M("lightbulb", gx);
var hx = [
    [
      "path",
      {
        d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
        key: "c2jq9f",
      },
    ],
    ["rect", { width: "4", height: "12", x: "2", y: "9", key: "mk3on5" }],
    ["circle", { cx: "4", cy: "4", r: "2", key: "bt5ra8" }],
  ],
  wt = M("linkedin", hx);
var xx = [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
    [
      "rect",
      { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" },
    ],
  ],
  At = M("mail", xx);
var Lx = [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }],
  ],
  zu = M("menu", Lx);
var vx = [
    [
      "path",
      {
        d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
        key: "1sd12s",
      },
    ],
  ],
  Nu = M("message-circle", vx);
var bx = [
    [
      "rect",
      { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" },
    ],
    ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
    ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }],
  ],
  Hu = M("monitor", bx);
var Sx = [
    [
      "path",
      {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3",
      },
    ],
    ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }],
  ],
  Fu = M("send", Sx);
var yx = [
    [
      "path",
      {
        d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
        key: "1i5ecw",
      },
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
  ],
  Sl = M("settings", yx);
var Cx = [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }],
  ],
  yl = M("user", Cx);
var Ix = [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ],
  Pu = M("users", Ix);
var wx = [
    [
      "path",
      {
        d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",
        key: "1ngwbx",
      },
    ],
  ],
  Gu = M("wrench", wx);
var Ax = [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ],
  _u = M("x", Ax);
var Mx = [
    [
      "path",
      {
        d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
        key: "1xq2db",
      },
    ],
  ],
  Xu = M("zap", Mx);
var be = Q(oe()),
  kx = () => {
    let [e, a] = (0, Vu.useState)(!1),
      [t, l] = (0, Vu.useState)(!1);
    (0, Vu.useEffect)(() => {
      let d = () => {
        l(window.scrollY > 50);
      };
      return (
        window.addEventListener("scroll", d),
        () => window.removeEventListener("scroll", d)
      );
    }, []);
    let u = [
        { href: "#home", label: "Home" },
        { href: "#about", label: "About" },
        { href: "#projects", label: "Projects" },
        { href: "#strengths", label: "Strengths" },
        { href: "#education", label: "Education" },
        { href: "#contact", label: "Contact" },
      ],
      o = (d) => {
        let f = document.querySelector(d);
        f && f.scrollIntoView({ behavior: "smooth" }), a(!1);
      };
    return (0, be.jsx)("header", {
      className: `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        t ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`,
      children: (0, be.jsxs)("div", {
        className: "container-max section-padding",
        children: [
          (0, be.jsxs)("div", {
            className: "flex items-center justify-between h-16",
            children: [
              (0, be.jsx)("div", {
                className: "flex-shrink-0",
                children: (0, be.jsx)("h1", {
                  className: "text-2xl font-bold text-blue-900",
                  children: "Johnson Prem",
                }),
              }),
              (0, be.jsx)("nav", {
                className: "hidden md:flex space-x-8",
                children: u.map((d) =>
                  (0, be.jsxs)(
                    "button",
                    {
                      onClick: () => o(d.href),
                      className:
                        "text-gray-700 hover:text-blue-900 font-medium transition-colors duration-200 relative group",
                      children: [
                        d.label,
                        (0, be.jsx)("span", {
                          className:
                            "absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-900 transition-all duration-200 group-hover:w-full",
                        }),
                      ],
                    },
                    d.href
                  )
                ),
              }),
              (0, be.jsx)("div", {
                className: "md:hidden",
                children: (0, be.jsx)("button", {
                  onClick: () => a(!e),
                  className:
                    "text-gray-700 hover:text-blue-900 transition-colors duration-200",
                  children: e
                    ? (0, be.jsx)(_u, { size: 24 })
                    : (0, be.jsx)(zu, { size: 24 }),
                }),
              }),
            ],
          }),
          e &&
            (0, be.jsx)("div", {
              className: "md:hidden",
              children: (0, be.jsx)("div", {
                className:
                  "px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md rounded-lg mt-2 shadow-lg",
                children: u.map((d) =>
                  (0, be.jsx)(
                    "button",
                    {
                      onClick: () => o(d.href),
                      className:
                        "block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-900 hover:bg-blue-50 rounded-md font-medium transition-colors duration-200",
                      children: d.label,
                    },
                    d.href
                  )
                ),
              }),
            }),
        ],
      }),
    });
  },
  Km = kx;
var te = Q(oe()),
  Bx = () =>
    (0, te.jsxs)("section", {
      id: "home",
      className:
        "min-h-screen flex items-center justify-center relative overflow-hidden",
      children: [
        (0, te.jsxs)("div", {
          className:
            "absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900",
          children: [
            (0, te.jsx)("div", {
              className: "absolute inset-0 opacity-10",
              children: (0, te.jsx)("div", {
                className: "h-full w-full bg-grid-pattern",
              }),
            }),
            (0, te.jsx)("div", {
              className:
                "absolute top-20 left-10 w-32 h-32 border-2 border-white/20 rotate-45 rounded-lg",
            }),
            (0, te.jsx)("div", {
              className:
                "absolute top-40 right-20 w-24 h-24 border-2 border-white/15 rotate-12 rounded-full",
            }),
            (0, te.jsx)("div", {
              className:
                "absolute bottom-32 left-1/4 w-16 h-16 border-2 border-white/25 rotate-45",
            }),
            (0, te.jsx)("div", {
              className:
                "absolute bottom-20 right-1/3 w-20 h-20 border-2 border-white/20 rotate-12 rounded-lg",
            }),
            (0, te.jsx)("div", {
              className:
                "absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent",
            }),
            (0, te.jsx)("div", {
              className:
                "absolute bottom-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/15 to-transparent",
            }),
          ],
        }),
        (0, te.jsx)("div", {
          className: "container-max section-padding relative z-10",
          children: (0, te.jsxs)("div", {
            className: "text-center text-white fade-in",
            children: [
              (0, te.jsx)("h1", {
                className: "text-5xl md:text-7xl font-bold mb-6 leading-tight",
                children: "Johnson Prem",
              }),
              (0, te.jsx)("p", {
                className: "text-xl md:text-2xl font-light mb-4 text-blue-100",
                children: "Mechanical Engineer",
              }),
              (0, te.jsx)("p", {
                className:
                  "text-lg md:text-xl mb-12 text-blue-200 max-w-3xl mx-auto leading-relaxed",
                children:
                  "Creating Innovative Solutions in Mechanical Design and Engineering Excellence.",
              }),
              (0, te.jsxs)("button", {
                onClick: () => {
                  let a = document.querySelector("#projects");
                  a && a.scrollIntoView({ behavior: "smooth" });
                },
                className:
                  "inline-flex items-center px-8 py-4 bg-white text-blue-900 font-semibold rounded-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl",
                children: [
                  "View My Projects",
                  (0, te.jsx)(bl, { className: "ml-2 h-5 w-5" }),
                ],
              }),
            ],
          }),
        }),
        (0, te.jsx)("div", {
          className:
            "absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce",
          children: (0, te.jsx)(bl, { className: "h-6 w-6 text-white/70" }),
        }),
        (0, te.jsx)("style", {
          jsx: !0,
          children: `
        .bg-grid-pattern {
          background-image: 
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px);
          background-size: 50px 50px;
        }
      `,
        }),
      ],
    }),
  Jm = Bx;
var I = Q(oe()),
  Rx = () =>
    (0, I.jsx)("section", {
      id: "about",
      className: "py-20 bg-gray-50",
      children: (0, I.jsxs)("div", {
        className: "container-max section-padding",
        children: [
          (0, I.jsxs)("div", {
            className: "text-center mb-16",
            children: [
              (0, I.jsx)("h2", {
                className: "text-4xl md:text-5xl font-bold text-gray-900 mb-4",
                children: "About Me",
              }),
              (0, I.jsx)("div", {
                className: "w-24 h-1 bg-blue-900 mx-auto rounded-full",
              }),
            ],
          }),
          (0, I.jsxs)("div", {
            className: "grid lg:grid-cols-2 gap-12 items-center",
            children: [
              (0, I.jsxs)("div", {
                className: "space-y-8 slide-up",
                children: [
                  (0, I.jsxs)("div", {
                    className: "flex items-start space-x-4",
                    children: [
                      (0, I.jsx)("div", {
                        className:
                          "flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center",
                        children: (0, I.jsx)(yl, {
                          className: "h-6 w-6 text-blue-900",
                        }),
                      }),
                      (0, I.jsx)("p", {
                        className: "text-lg text-gray-700 leading-relaxed",
                        children:
                          "Passionate Mechanical Engineering graduate skilled in 3D design, renewable energy systems, and robotics. My journey in engineering has been driven by a deep curiosity about how things work and a desire to create solutions that make a meaningful impact.",
                      }),
                    ],
                  }),
                  (0, I.jsxs)("div", {
                    className: "flex items-start space-x-4",
                    children: [
                      (0, I.jsx)("div", {
                        className:
                          "flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center",
                        children: (0, I.jsx)(na, {
                          className: "h-6 w-6 text-blue-900",
                        }),
                      }),
                      (0, I.jsx)("p", {
                        className: "text-lg text-gray-700 leading-relaxed",
                        children:
                          "Experienced in SolidWorks, Fusion 360, and AutoCAD to create sustainable, innovative designs. I leverage cutting-edge CAD technologies to transform complex engineering challenges into elegant, practical solutions that bridge the gap between concept and reality.",
                      }),
                    ],
                  }),
                  (0, I.jsxs)("div", {
                    className: "flex items-start space-x-4",
                    children: [
                      (0, I.jsx)("div", {
                        className:
                          "flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center",
                        children: (0, I.jsx)(lt, {
                          className: "h-6 w-6 text-blue-900",
                        }),
                      }),
                      (0, I.jsx)("p", {
                        className: "text-lg text-gray-700 leading-relaxed",
                        children:
                          "Dedicated to combining engineering precision with environmental responsibility to deliver real-world solutions. I believe that the future of engineering lies in sustainable innovation, where technical excellence meets ecological consciousness to create a better tomorrow.",
                      }),
                    ],
                  }),
                ],
              }),
              (0, I.jsx)("div", {
                className: "lg:order-first",
                children: (0, I.jsxs)("div", {
                  className: "relative",
                  children: [
                    (0, I.jsx)("div", {
                      className:
                        "w-full h-96 rounded-2xl shadow-xl overflow-hidden",
                      children: (0, I.jsx)("img", {
                        src: "https://files.taskade.com/space-files/d7dcc292-9e25-4c6e-8885-396f9af52686/original/mine.jpg",
                        alt: "Johnson Prem - Mechanical Engineer",
                        className:
                          "w-full h-full object-cover object-center hover:scale-105 transition-transform duration-300",
                      }),
                    }),
                    (0, I.jsx)("div", {
                      className:
                        "absolute -top-4 -right-4 w-24 h-24 bg-blue-900 rounded-full opacity-10",
                    }),
                    (0, I.jsx)("div", {
                      className:
                        "absolute -bottom-4 -left-4 w-16 h-16 bg-blue-900 rounded-full opacity-20",
                    }),
                    (0, I.jsxs)("div", {
                      className:
                        "absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg",
                      children: [
                        (0, I.jsx)("p", {
                          className: "text-blue-900 font-semibold text-sm",
                          children: "Johnson Prem",
                        }),
                        (0, I.jsx)("p", {
                          className: "text-blue-700 text-xs",
                          children: "Mechanical Engineer",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            ],
          }),
          (0, I.jsxs)("div", {
            className: "mt-16 bg-white rounded-2xl shadow-xl p-8",
            children: [
              (0, I.jsxs)("div", {
                className: "text-center mb-8",
                children: [
                  (0, I.jsx)("h3", {
                    className: "text-2xl font-bold text-gray-900 mb-4",
                    children: "Engineering Philosophy",
                  }),
                  (0, I.jsx)("div", {
                    className: "w-16 h-1 bg-blue-900 mx-auto rounded-full",
                  }),
                ],
              }),
              (0, I.jsxs)("div", {
                className: "grid md:grid-cols-3 gap-8",
                children: [
                  (0, I.jsxs)("div", {
                    className: "text-center",
                    children: [
                      (0, I.jsx)("div", {
                        className:
                          "w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4",
                        children: (0, I.jsx)(na, {
                          className: "h-8 w-8 text-blue-900",
                        }),
                      }),
                      (0, I.jsx)("h4", {
                        className: "font-semibold text-gray-900 mb-2",
                        children: "Innovation First",
                      }),
                      (0, I.jsx)("p", {
                        className: "text-gray-600 text-sm",
                        children:
                          "Every project begins with innovative thinking and creative problem-solving approaches.",
                      }),
                    ],
                  }),
                  (0, I.jsxs)("div", {
                    className: "text-center",
                    children: [
                      (0, I.jsx)("div", {
                        className:
                          "w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4",
                        children: (0, I.jsx)(lt, {
                          className: "h-8 w-8 text-blue-900",
                        }),
                      }),
                      (0, I.jsx)("h4", {
                        className: "font-semibold text-gray-900 mb-2",
                        children: "Sustainable Design",
                      }),
                      (0, I.jsx)("p", {
                        className: "text-gray-600 text-sm",
                        children:
                          "Committed to environmentally responsible engineering that considers long-term impact.",
                      }),
                    ],
                  }),
                  (0, I.jsxs)("div", {
                    className: "text-center",
                    children: [
                      (0, I.jsx)("div", {
                        className:
                          "w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4",
                        children: (0, I.jsx)(yl, {
                          className: "h-8 w-8 text-blue-900",
                        }),
                      }),
                      (0, I.jsx)("h4", {
                        className: "font-semibold text-gray-900 mb-2",
                        children: "Precision Excellence",
                      }),
                      (0, I.jsx)("p", {
                        className: "text-gray-600 text-sm",
                        children:
                          "Attention to detail and precision in every aspect of design and implementation.",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    }),
  Wm = Rx;
var y = Q(oe()),
  Ux = () =>
    (0, y.jsx)("section", {
      id: "education",
      className: "py-20 bg-white",
      children: (0, y.jsxs)("div", {
        className: "container-max section-padding",
        children: [
          (0, y.jsxs)("div", {
            className: "text-center mb-16",
            children: [
              (0, y.jsx)("h2", {
                className: "text-4xl md:text-5xl font-bold text-gray-900 mb-4",
                children: "Education",
              }),
              (0, y.jsx)("div", {
                className: "w-24 h-1 bg-blue-900 mx-auto rounded-full",
              }),
            ],
          }),
          (0, y.jsx)("div", {
            className: "max-w-4xl mx-auto",
            children: (0, y.jsxs)("div", {
              className:
                "bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-xl p-8 md:p-12 slide-up",
              children: [
                (0, y.jsxs)("div", {
                  className: "flex items-center mb-8",
                  children: [
                    (0, y.jsx)("div", {
                      className:
                        "w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mr-6",
                      children: (0, y.jsx)(Eu, {
                        className: "h-8 w-8 text-white",
                      }),
                    }),
                    (0, y.jsxs)("div", {
                      children: [
                        (0, y.jsx)("h3", {
                          className:
                            "text-2xl md:text-3xl font-bold text-gray-900 mb-2",
                          children:
                            "Bachelor of Engineering \u2013 Mechanical Engineering",
                        }),
                        (0, y.jsx)("p", {
                          className: "text-xl text-blue-900 font-semibold",
                          children: "Latha Mathavan Engineering College",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, y.jsxs)("div", {
                  className: "grid md:grid-cols-2 gap-8",
                  children: [
                    (0, y.jsxs)("div", {
                      className: "space-y-6",
                      children: [
                        (0, y.jsxs)("div", {
                          className: "flex items-start space-x-4",
                          children: [
                            (0, y.jsx)(Ru, {
                              className:
                                "h-6 w-6 text-blue-900 mt-1 flex-shrink-0",
                            }),
                            (0, y.jsxs)("div", {
                              children: [
                                (0, y.jsx)("h4", {
                                  className: "font-semibold text-gray-900 mb-2",
                                  children: "Core Curriculum",
                                }),
                                (0, y.jsx)("p", {
                                  className: "text-gray-700",
                                  children:
                                    "Comprehensive training in mechanical design, thermal systems, and manufacturing processes.",
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, y.jsxs)("div", {
                          className: "flex items-start space-x-4",
                          children: [
                            (0, y.jsx)(Bu, {
                              className:
                                "h-6 w-6 text-blue-900 mt-1 flex-shrink-0",
                            }),
                            (0, y.jsxs)("div", {
                              children: [
                                (0, y.jsx)("h4", {
                                  className: "font-semibold text-gray-900 mb-2",
                                  children: "Specializations",
                                }),
                                (0, y.jsx)("p", {
                                  className: "text-gray-700",
                                  children:
                                    "Strong foundation in engineering mathematics, materials science, and modern CAD methodologies.",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, y.jsxs)("div", {
                      className: "bg-white rounded-xl p-6 shadow-lg",
                      children: [
                        (0, y.jsx)("h4", {
                          className: "font-semibold text-gray-900 mb-4",
                          children: "Key Areas of Study",
                        }),
                        (0, y.jsxs)("ul", {
                          className: "space-y-3",
                          children: [
                            (0, y.jsxs)("li", {
                              className: "flex items-center space-x-3",
                              children: [
                                (0, y.jsx)("div", {
                                  className: "w-2 h-2 bg-blue-900 rounded-full",
                                }),
                                (0, y.jsx)("span", {
                                  className: "text-gray-700",
                                  children: "Mechanical Design & Analysis",
                                }),
                              ],
                            }),
                            (0, y.jsxs)("li", {
                              className: "flex items-center space-x-3",
                              children: [
                                (0, y.jsx)("div", {
                                  className: "w-2 h-2 bg-blue-900 rounded-full",
                                }),
                                (0, y.jsx)("span", {
                                  className: "text-gray-700",
                                  children: "Thermal Systems Engineering",
                                }),
                              ],
                            }),
                            (0, y.jsxs)("li", {
                              className: "flex items-center space-x-3",
                              children: [
                                (0, y.jsx)("div", {
                                  className: "w-2 h-2 bg-blue-900 rounded-full",
                                }),
                                (0, y.jsx)("span", {
                                  className: "text-gray-700",
                                  children: "Manufacturing Processes",
                                }),
                              ],
                            }),
                            (0, y.jsxs)("li", {
                              className: "flex items-center space-x-3",
                              children: [
                                (0, y.jsx)("div", {
                                  className: "w-2 h-2 bg-blue-900 rounded-full",
                                }),
                                (0, y.jsx)("span", {
                                  className: "text-gray-700",
                                  children: "Materials Science",
                                }),
                              ],
                            }),
                            (0, y.jsxs)("li", {
                              className: "flex items-center space-x-3",
                              children: [
                                (0, y.jsx)("div", {
                                  className: "w-2 h-2 bg-blue-900 rounded-full",
                                }),
                                (0, y.jsx)("span", {
                                  className: "text-gray-700",
                                  children: "CAD/CAM Technologies",
                                }),
                              ],
                            }),
                            (0, y.jsxs)("li", {
                              className: "flex items-center space-x-3",
                              children: [
                                (0, y.jsx)("div", {
                                  className: "w-2 h-2 bg-blue-900 rounded-full",
                                }),
                                (0, y.jsx)("span", {
                                  className: "text-gray-700",
                                  children: "Engineering Mathematics",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, y.jsx)("div", {
                  className: "mt-8 p-6 bg-blue-900 rounded-xl text-white",
                  children: (0, y.jsxs)("p", {
                    className: "text-lg leading-relaxed",
                    children: [
                      (0, y.jsx)("strong", {
                        children: "Academic Excellence:",
                      }),
                      " Comprehensive training in mechanical design, thermal systems, and manufacturing. Strong foundation in engineering mathematics, materials science, and modern CAD methodologies that form the backbone of innovative engineering solutions.",
                    ],
                  }),
                }),
              ],
            }),
          }),
        ],
      }),
    }),
  $m = Ux;
var T = Q(oe()),
  qx = () =>
    (0, T.jsx)("section", {
      id: "projects",
      className: "py-20 bg-gray-50",
      children: (0, T.jsxs)("div", {
        className: "container-max section-padding",
        children: [
          (0, T.jsxs)("div", {
            className: "text-center mb-16",
            children: [
              (0, T.jsx)("h2", {
                className: "text-4xl md:text-5xl font-bold text-gray-900 mb-4",
                children: "Featured Projects",
              }),
              (0, T.jsx)("div", {
                className: "w-24 h-1 bg-blue-900 mx-auto rounded-full mb-6",
              }),
              (0, T.jsx)("p", {
                className: "text-xl text-gray-600 max-w-3xl mx-auto",
                children:
                  "Showcasing innovative engineering solutions that combine cutting-edge CAD technology with precision mechanical design and manufacturing expertise.",
              }),
            ],
          }),
          (0, T.jsx)("div", {
            className: "grid lg:grid-cols-2 xl:grid-cols-3 gap-8",
            children: [
              {
                id: 1,
                title: "Parametric Lamp Design",
                description:
                  "Innovative geometric lamp featuring an intricate lattice structure designed for optimal light diffusion and aesthetic appeal. Created using advanced parametric modeling techniques.",
                category: "Product Design",
                categoryColor: "bg-yellow-100 text-yellow-800",
                icon: (0, T.jsx)(na, { className: "h-8 w-8" }),
                iconBg: "bg-yellow-500",
                image:
                  "https://files.taskade.com/space-files/885decae-42a3-4a95-aa40-4e9cc22343b2/original/Screenshot%202025-09-26%20103537.png",
                features: [
                  "Parametric lattice structure",
                  "Optimized light diffusion",
                  "Modern geometric design",
                  "Manufacturing-ready model",
                ],
                tools: ["Fusion 360", "3D Modeling", "Parametric Design"],
                gradient: "from-yellow-500 to-orange-600",
              },
              {
                id: 2,
                title: "Ergonomic Saw Casing Design",
                description:
                  "Advanced power tool casing design focusing on ergonomics, user safety, and manufacturing efficiency. Features streamlined form factor and optimized grip design.",
                category: "Industrial Design",
                categoryColor: "bg-blue-100 text-blue-800",
                icon: (0, T.jsx)(Gu, { className: "h-8 w-8" }),
                iconBg: "bg-blue-500",
                image:
                  "https://files.taskade.com/space-files/2e93d9fb-0d6c-4313-8ed4-64e7d25fdcef/original/Screenshot%202025-09-26%20104836.png",
                features: [
                  "Ergonomic grip design",
                  "Safety-focused features",
                  "Streamlined aesthetics",
                  "Manufacturing optimization",
                ],
                tools: [
                  "Fusion 360",
                  "Ergonomic Analysis",
                  "Industrial Design",
                ],
                gradient: "from-blue-500 to-indigo-600",
              },
              {
                id: 3,
                title: "Precision Mechanical Vise",
                description:
                  "High-precision mechanical vise assembly with detailed technical drawings and bill of materials. Features robust construction and precise tolerancing for industrial applications.",
                category: "Mechanical Assembly",
                categoryColor: "bg-gray-100 text-gray-800",
                icon: (0, T.jsx)(Sl, { className: "h-8 w-8" }),
                iconBg: "bg-gray-500",
                image:
                  "https://files.taskade.com/space-files/452831e0-d29c-4dbd-91aa-79d28f624a9b/original/Screenshot%202025-09-26%20090232.png",
                features: [
                  "Precision tolerancing",
                  "Complete technical drawings",
                  "Bill of materials included",
                  "Industrial-grade design",
                ],
                tools: ["SolidWorks", "Technical Drawing", "GD&T"],
                gradient: "from-gray-500 to-slate-600",
              },
              {
                id: 4,
                title: "Modern Wristwatch Design",
                description:
                  "Sleek contemporary wristwatch design combining minimalist aesthetics with functional precision. Features clean lines and modern materials selection.",
                category: "Product Design",
                categoryColor: "bg-purple-100 text-purple-800",
                icon: (0, T.jsx)(qu, { className: "h-8 w-8" }),
                iconBg: "bg-purple-500",
                image:
                  "https://files.taskade.com/space-files/dc9ddac2-dc30-4e2d-bc8b-ffdbb2f8a886/original/preview.JPG",
                features: [
                  "Minimalist design language",
                  "Premium material selection",
                  "Precision timekeeping focus",
                  "Contemporary aesthetics",
                ],
                tools: ["Fusion 360", "Product Design", "Material Selection"],
                gradient: "from-purple-500 to-violet-600",
              },
              {
                id: 5,
                title: "Radial Engine Assembly",
                description:
                  "Complex 5-cylinder radial engine design showcasing advanced mechanical engineering principles. Complete with detailed component breakdown and assembly drawings.",
                category: "Mechanical Engineering",
                categoryColor: "bg-red-100 text-red-800",
                icon: (0, T.jsx)(Ou, { className: "h-8 w-8" }),
                iconBg: "bg-red-500",
                image:
                  "https://files.taskade.com/space-files/4ef52cb2-ee1b-4187-8741-6d6e57dfd8d2/original/Screenshot%202025-09-26%20090559.png",
                features: [
                  "5-cylinder radial configuration",
                  "Complex assembly design",
                  "Detailed component drawings",
                  "Engineering precision",
                ],
                tools: ["SolidWorks", "Assembly Design", "Engine Mechanics"],
                gradient: "from-red-500 to-rose-600",
              },
              {
                id: 6,
                title: "Engine Crankshaft & Pistons",
                description:
                  "Detailed crankshaft and piston assembly design demonstrating expertise in internal combustion engine components and precision mechanical engineering.",
                category: "Automotive Engineering",
                categoryColor: "bg-green-100 text-green-800",
                icon: (0, T.jsx)(It, { className: "h-8 w-8" }),
                iconBg: "bg-green-500",
                image:
                  "https://files.taskade.com/space-files/bc60316b-29c4-4bcb-a241-880b0c11c0f8/original/preview%202.JPG",
                features: [
                  "Precision crankshaft design",
                  "Optimized piston geometry",
                  "Balanced rotating assembly",
                  "Automotive-grade engineering",
                ],
                tools: [
                  "SolidWorks",
                  "Automotive Design",
                  "Mechanical Analysis",
                ],
                gradient: "from-green-500 to-emerald-600",
              },
            ].map((a, t) =>
              (0, T.jsxs)(
                "div",
                {
                  className:
                    "bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 slide-up",
                  style: { animationDelay: `${t * 0.1}s` },
                  children: [
                    (0, T.jsxs)("div", {
                      className: "h-64 relative overflow-hidden bg-gray-100",
                      children: [
                        (0, T.jsx)("img", {
                          src: a.image,
                          alt: a.title,
                          className:
                            "w-full h-full object-cover hover:scale-105 transition-transform duration-300",
                        }),
                        (0, T.jsx)("div", {
                          className: "absolute top-4 left-4",
                          children: (0, T.jsx)("span", {
                            className: `px-3 py-1 rounded-full text-sm font-medium ${a.categoryColor} bg-white/90 backdrop-blur-sm`,
                            children: a.category,
                          }),
                        }),
                        (0, T.jsx)("div", {
                          className: "absolute top-4 right-4",
                          children: (0, T.jsx)("div", {
                            className: `w-12 h-12 ${a.iconBg} rounded-full flex items-center justify-center text-white shadow-lg`,
                            children: a.icon,
                          }),
                        }),
                      ],
                    }),
                    (0, T.jsxs)("div", {
                      className: "p-6",
                      children: [
                        (0, T.jsx)("h3", {
                          className: "text-xl font-bold text-gray-900 mb-3",
                          children: a.title,
                        }),
                        (0, T.jsx)("p", {
                          className:
                            "text-gray-700 mb-4 leading-relaxed text-sm",
                          children: a.description,
                        }),
                        (0, T.jsxs)("div", {
                          className: "mb-4",
                          children: [
                            (0, T.jsxs)("h4", {
                              className:
                                "font-semibold text-gray-900 mb-2 flex items-center text-sm",
                              children: [
                                (0, T.jsx)(Sl, {
                                  className: "h-4 w-4 mr-2 text-blue-900",
                                }),
                                "Key Features",
                              ],
                            }),
                            (0, T.jsx)("ul", {
                              className: "grid grid-cols-1 gap-1",
                              children: a.features.map((l, u) =>
                                (0, T.jsxs)(
                                  "li",
                                  {
                                    className:
                                      "flex items-center text-xs text-gray-600",
                                    children: [
                                      (0, T.jsx)("div", {
                                        className:
                                          "w-1.5 h-1.5 bg-blue-900 rounded-full mr-2 flex-shrink-0",
                                      }),
                                      l,
                                    ],
                                  },
                                  u
                                )
                              ),
                            }),
                          ],
                        }),
                        (0, T.jsxs)("div", {
                          children: [
                            (0, T.jsx)("h4", {
                              className:
                                "font-semibold text-gray-900 mb-2 text-sm",
                              children: "Tools & Technologies",
                            }),
                            (0, T.jsx)("div", {
                              className: "flex flex-wrap gap-1",
                              children: a.tools.map((l, u) =>
                                (0, T.jsx)(
                                  "span",
                                  {
                                    className:
                                      "px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium",
                                    children: l,
                                  },
                                  u
                                )
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                },
                a.id
              )
            ),
          }),
          (0, T.jsx)("div", {
            className: "text-center mt-16",
            children: (0, T.jsxs)("div", {
              className: "bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto",
              children: [
                (0, T.jsxs)("div", {
                  className: "flex items-center justify-center mb-4",
                  children: [
                    (0, T.jsx)("div", {
                      className:
                        "w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center mr-4",
                      children: (0, T.jsx)(Xu, {
                        className: "h-6 w-6 text-white",
                      }),
                    }),
                    (0, T.jsx)("h3", {
                      className: "text-2xl font-bold text-gray-900",
                      children: "Ready to Innovate?",
                    }),
                  ],
                }),
                (0, T.jsx)("p", {
                  className: "text-gray-600 mb-6",
                  children:
                    "These projects represent my passion for precision engineering and innovative design. From concept to manufacturing-ready models, I bring ideas to life with technical excellence.",
                }),
                (0, T.jsx)("button", {
                  onClick: () => {
                    let a = document.querySelector("#contact");
                    a && a.scrollIntoView({ behavior: "smooth" });
                  },
                  className:
                    "inline-flex items-center px-6 py-3 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors duration-200",
                  children: "Let's Collaborate",
                }),
              ],
            }),
          }),
        ],
      }),
    }),
  ep = qx;
var X = Q(oe()),
  Ox = () =>
    (0, X.jsx)("section", {
      id: "strengths",
      className: "py-20 bg-white",
      children: (0, X.jsxs)("div", {
        className: "container-max section-padding",
        children: [
          (0, X.jsxs)("div", {
            className: "text-center mb-16",
            children: [
              (0, X.jsx)("h2", {
                className: "text-4xl md:text-5xl font-bold text-gray-900 mb-4",
                children: "Core Strengths",
              }),
              (0, X.jsx)("div", {
                className: "w-24 h-1 bg-blue-900 mx-auto rounded-full mb-6",
              }),
              (0, X.jsx)("p", {
                className: "text-xl text-gray-600 max-w-3xl mx-auto",
                children:
                  "A comprehensive skill set that bridges traditional mechanical engineering with modern technology and sustainable innovation.",
              }),
            ],
          }),
          (0, X.jsx)("div", {
            className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8",
            children: [
              {
                icon: (0, X.jsx)(Uu, { className: "h-8 w-8" }),
                title: "3D Design & Modeling",
                description: "Advanced 3D visualization and mechanical design",
                color: "from-blue-500 to-blue-600",
                bgColor: "bg-blue-50",
                iconColor: "text-blue-600",
              },
              {
                icon: (0, X.jsx)(lt, { className: "h-8 w-8" }),
                title: "Renewable Energy Systems",
                description: "Sustainable energy solution design",
                color: "from-green-500 to-green-600",
                bgColor: "bg-green-50",
                iconColor: "text-green-600",
              },
              {
                icon: (0, X.jsx)(It, { className: "h-8 w-8" }),
                title: "Robotics Mechanism Design",
                description: "Innovative robotic system development",
                color: "from-purple-500 to-purple-600",
                bgColor: "bg-purple-50",
                iconColor: "text-purple-600",
              },
              {
                icon: (0, X.jsx)(Hu, { className: "h-8 w-8" }),
                title: "CAD Software Expertise",
                description: "SolidWorks, Fusion 360, AutoCAD",
                color: "from-indigo-500 to-indigo-600",
                bgColor: "bg-indigo-50",
                iconColor: "text-indigo-600",
              },
              {
                icon: (0, X.jsx)(Pu, { className: "h-8 w-8" }),
                title: "Team Collaboration",
                description: "Effective project management and teamwork",
                color: "from-orange-500 to-orange-600",
                bgColor: "bg-orange-50",
                iconColor: "text-orange-600",
              },
              {
                icon: (0, X.jsx)(na, { className: "h-8 w-8" }),
                title: "Engineering Innovation",
                description: "Creative problem-solving approach",
                color: "from-yellow-500 to-yellow-600",
                bgColor: "bg-yellow-50",
                iconColor: "text-yellow-600",
              },
            ].map((a, t) =>
              (0, X.jsxs)(
                "div",
                {
                  className:
                    "group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden slide-up",
                  style: { animationDelay: `${t * 0.1}s` },
                  children: [
                    (0, X.jsx)("div", {
                      className: `absolute inset-0 bg-gradient-to-br ${a.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`,
                    }),
                    (0, X.jsxs)("div", {
                      className: "relative p-8",
                      children: [
                        (0, X.jsx)("div", {
                          className: `w-16 h-16 ${a.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`,
                          children: (0, X.jsx)("div", {
                            className: a.iconColor,
                            children: a.icon,
                          }),
                        }),
                        (0, X.jsx)("h3", {
                          className:
                            "text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors duration-200",
                          children: a.title,
                        }),
                        (0, X.jsx)("p", {
                          className:
                            "text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-200",
                          children: a.description,
                        }),
                        (0, X.jsx)("div", {
                          className:
                            "absolute top-4 right-4 w-8 h-8 border-2 border-gray-100 rounded-full group-hover:border-gray-200 transition-colors duration-300",
                        }),
                      ],
                    }),
                    (0, X.jsx)("div", {
                      className: `absolute inset-0 border-2 border-transparent group-hover:border-gradient-to-br group-hover:${a.color} rounded-2xl transition-all duration-300 opacity-0 group-hover:opacity-20`,
                    }),
                  ],
                },
                t
              )
            ),
          }),
          (0, X.jsx)("div", {
            className: "mt-16 text-center",
            children: (0, X.jsxs)("div", {
              className:
                "bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 max-w-4xl mx-auto",
              children: [
                (0, X.jsx)("h3", {
                  className: "text-2xl font-bold text-gray-900 mb-4",
                  children: "Engineering Excellence Through Innovation",
                }),
                (0, X.jsx)("p", {
                  className: "text-lg text-gray-700 leading-relaxed",
                  children:
                    "These core strengths work together to create comprehensive engineering solutions. From initial concept and 3D modeling to sustainable implementation and team collaboration, I bring a holistic approach to every project, ensuring both technical excellence and environmental responsibility.",
                }),
              ],
            }),
          }),
        ],
      }),
    }),
  ap = Ox;
var D = Q(oe()),
  Ex = () =>
    (0, D.jsxs)("section", {
      id: "contact",
      className:
        "py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 relative overflow-hidden",
      children: [
        (0, D.jsx)("div", {
          className: "absolute inset-0 opacity-10",
          children: (0, D.jsx)("div", {
            className: "h-full w-full bg-grid-pattern",
          }),
        }),
        (0, D.jsx)("div", {
          className:
            "absolute top-20 left-10 w-32 h-32 border-2 border-white/10 rotate-45 rounded-lg",
        }),
        (0, D.jsx)("div", {
          className:
            "absolute bottom-20 right-20 w-24 h-24 border-2 border-white/15 rotate-12 rounded-full",
        }),
        (0, D.jsxs)("div", {
          className: "container-max section-padding relative z-10",
          children: [
            (0, D.jsxs)("div", {
              className: "text-center mb-16",
              children: [
                (0, D.jsx)("h2", {
                  className: "text-4xl md:text-5xl font-bold text-white mb-4",
                  children: "Let's Collaborate!",
                }),
                (0, D.jsx)("div", {
                  className: "w-24 h-1 bg-white mx-auto rounded-full mb-6",
                }),
                (0, D.jsx)("p", {
                  className: "text-xl text-blue-100 max-w-3xl mx-auto",
                  children:
                    "I'm always excited to work on innovative engineering projects. Get in touch today.",
                }),
              ],
            }),
            (0, D.jsxs)("div", {
              className: "max-w-4xl mx-auto",
              children: [
                (0, D.jsxs)("div", {
                  className: "grid md:grid-cols-2 gap-12 items-center",
                  children: [
                    (0, D.jsxs)("div", {
                      className: "space-y-8",
                      children: [
                        (0, D.jsxs)("div", {
                          className: "text-center md:text-left",
                          children: [
                            (0, D.jsxs)("h3", {
                              className:
                                "text-2xl font-bold text-white mb-6 flex items-center justify-center md:justify-start",
                              children: [
                                (0, D.jsx)(Nu, { className: "h-8 w-8 mr-3" }),
                                "Get In Touch",
                              ],
                            }),
                            (0, D.jsx)("p", {
                              className:
                                "text-blue-100 text-lg leading-relaxed mb-8",
                              children:
                                "Ready to discuss your next engineering project? Whether it's robotics, renewable energy, or innovative mechanical design, I'd love to hear about your vision and explore how we can bring it to life.",
                            }),
                          ],
                        }),
                        (0, D.jsxs)("div", {
                          className: "space-y-6",
                          children: [
                            (0, D.jsxs)("a", {
                              href: "mailto:johnsonprem2002@gmail.com",
                              className:
                                "flex items-center p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300 group",
                              children: [
                                (0, D.jsx)("div", {
                                  className:
                                    "w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4 group-hover:bg-white/30 transition-colors duration-300",
                                  children: (0, D.jsx)(At, {
                                    className: "h-6 w-6 text-white",
                                  }),
                                }),
                                (0, D.jsxs)("div", {
                                  children: [
                                    (0, D.jsx)("p", {
                                      className: "text-white font-semibold",
                                      children: "Email",
                                    }),
                                    (0, D.jsx)("p", {
                                      className: "text-blue-100",
                                      children: "johnsonprem2002@gmail.com",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, D.jsxs)("a", {
                              href: "https://www.linkedin.com/in/johnson-prem-0616152ab",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              className:
                                "flex items-center p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300 group",
                              children: [
                                (0, D.jsx)("div", {
                                  className:
                                    "w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4 group-hover:bg-white/30 transition-colors duration-300",
                                  children: (0, D.jsx)(wt, {
                                    className: "h-6 w-6 text-white",
                                  }),
                                }),
                                (0, D.jsxs)("div", {
                                  children: [
                                    (0, D.jsx)("p", {
                                      className: "text-white font-semibold",
                                      children: "LinkedIn",
                                    }),
                                    (0, D.jsx)("p", {
                                      className: "text-blue-100",
                                      children:
                                        "Connect with me professionally",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, D.jsx)("div", {
                      className:
                        "bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20",
                      children: (0, D.jsxs)("div", {
                        className: "text-center",
                        children: [
                          (0, D.jsx)("div", {
                            className:
                              "w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6",
                            children: (0, D.jsx)(Fu, {
                              className: "h-8 w-8 text-white",
                            }),
                          }),
                          (0, D.jsx)("h3", {
                            className: "text-2xl font-bold text-white mb-4",
                            children: "Ready to Start?",
                          }),
                          (0, D.jsx)("p", {
                            className: "text-blue-100 mb-8 leading-relaxed",
                            children:
                              "Let's discuss your engineering challenges and create innovative solutions together. I'm passionate about turning complex problems into elegant, sustainable designs.",
                          }),
                          (0, D.jsxs)("div", {
                            className: "space-y-4",
                            children: [
                              (0, D.jsx)("a", {
                                href: "mailto:johnsonprem2002@gmail.com",
                                className:
                                  "block w-full bg-white text-blue-900 font-semibold py-3 px-6 rounded-lg hover:bg-blue-50 transition-colors duration-200 transform hover:scale-105",
                                children: "Send Email",
                              }),
                              (0, D.jsx)("a", {
                                href: "https://www.linkedin.com/in/johnson-prem-0616152ab",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className:
                                  "block w-full border-2 border-white text-white font-semibold py-3 px-6 rounded-lg hover:bg-white hover:text-blue-900 transition-all duration-200 transform hover:scale-105",
                                children: "Connect on LinkedIn",
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
                (0, D.jsx)("div", {
                  className: "mt-16 text-center",
                  children: (0, D.jsx)("div", {
                    className:
                      "bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10",
                    children: (0, D.jsxs)("p", {
                      className: "text-blue-100 text-lg",
                      children: [
                        (0, D.jsx)("strong", {
                          className: "text-white",
                          children: "Available for:",
                        }),
                        " Freelance Projects \u2022 Consulting \u2022 Full-time Opportunities \u2022 Collaborative Research \u2022 Innovation Partnerships",
                      ],
                    }),
                  }),
                }),
              ],
            }),
          ],
        }),
        (0, D.jsx)("style", {
          jsx: !0,
          children: `
        .bg-grid-pattern {
          background-image: 
            linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px);
          background-size: 50px 50px;
        }
      `,
        }),
      ],
    }),
  tp = Ex;
var de = Q(oe()),
  zx = () =>
    (0, de.jsx)("footer", {
      className: "bg-gray-900 text-white py-12",
      children: (0, de.jsxs)("div", {
        className: "container-max section-padding",
        children: [
          (0, de.jsxs)("div", {
            className: "flex flex-col md:flex-row justify-between items-center",
            children: [
              (0, de.jsxs)("div", {
                className: "text-center md:text-left mb-8 md:mb-0",
                children: [
                  (0, de.jsx)("h3", {
                    className: "text-2xl font-bold mb-2",
                    children: "Johnson Prem",
                  }),
                  (0, de.jsx)("p", {
                    className: "text-gray-400",
                    children: "Mechanical Engineer & Innovator",
                  }),
                  (0, de.jsx)("p", {
                    className: "text-gray-500 mt-2",
                    children: "\xA9 2025 Johnson Prem. All rights reserved.",
                  }),
                ],
              }),
              (0, de.jsxs)("div", {
                className: "flex space-x-8 mb-8 md:mb-0",
                children: [
                  (0, de.jsxs)("a", {
                    href: "mailto:johnsonprem2002@gmail.com",
                    className:
                      "flex items-center space-x-2 text-gray-400 hover:text-white transition-colors duration-200",
                    children: [
                      (0, de.jsx)(At, { className: "h-5 w-5" }),
                      (0, de.jsx)("span", { children: "Email" }),
                    ],
                  }),
                  (0, de.jsxs)("a", {
                    href: "https://www.linkedin.com/in/johnson-prem-0616152ab",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className:
                      "flex items-center space-x-2 text-gray-400 hover:text-white transition-colors duration-200",
                    children: [
                      (0, de.jsx)(wt, { className: "h-5 w-5" }),
                      (0, de.jsx)("span", { children: "LinkedIn" }),
                    ],
                  }),
                ],
              }),
              (0, de.jsxs)("button", {
                onClick: () => {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                },
                className:
                  "flex items-center space-x-2 bg-blue-900 hover:bg-blue-800 px-4 py-2 rounded-lg transition-colors duration-200 group",
                children: [
                  (0, de.jsx)(ku, {
                    className:
                      "h-5 w-5 group-hover:-translate-y-1 transition-transform duration-200",
                  }),
                  (0, de.jsx)("span", { children: "Back to Top" }),
                ],
              }),
            ],
          }),
          (0, de.jsx)("div", {
            className: "mt-8 pt-8 border-t border-gray-800 text-center",
            children: (0, de.jsx)("p", {
              className: "text-gray-500 text-sm",
              children:
                "Built with passion for engineering excellence and sustainable innovation.",
            }),
          }),
        ],
      }),
    }),
  lp = zx;
var Je = Q(oe());
function Nx() {
  return (0, Je.jsxs)("div", {
    className: "min-h-screen bg-white",
    children: [
      (0, Je.jsx)(Km, {}),
      (0, Je.jsxs)("main", {
        children: [
          (0, Je.jsx)(Jm, {}),
          (0, Je.jsx)(Wm, {}),
          (0, Je.jsx)($m, {}),
          (0, Je.jsx)(ep, {}),
          (0, Je.jsx)(ap, {}),
          (0, Je.jsx)(tp, {}),
        ],
      }),
      (0, Je.jsx)(lp, {}),
    ],
  });
}
var up = Nx;
var oi = Q(oe());
(0, dp.createRoot)(document.getElementById("root")).render(
  (0, oi.jsx)(op.StrictMode, { children: (0, oi.jsx)(up, {}) })
);
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/arrow-up.js:
lucide-react/dist/esm/icons/award.js:
lucide-react/dist/esm/icons/book-open.js:
lucide-react/dist/esm/icons/bot.js:
lucide-react/dist/esm/icons/box.js:
lucide-react/dist/esm/icons/chevron-down.js:
lucide-react/dist/esm/icons/clock.js:
lucide-react/dist/esm/icons/cog.js:
lucide-react/dist/esm/icons/graduation-cap.js:
lucide-react/dist/esm/icons/leaf.js:
lucide-react/dist/esm/icons/lightbulb.js:
lucide-react/dist/esm/icons/linkedin.js:
lucide-react/dist/esm/icons/mail.js:
lucide-react/dist/esm/icons/menu.js:
lucide-react/dist/esm/icons/message-circle.js:
lucide-react/dist/esm/icons/monitor.js:
lucide-react/dist/esm/icons/send.js:
lucide-react/dist/esm/icons/settings.js:
lucide-react/dist/esm/icons/user.js:
lucide-react/dist/esm/icons/users.js:
lucide-react/dist/esm/icons/wrench.js:
lucide-react/dist/esm/icons/x.js:
lucide-react/dist/esm/icons/zap.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.544.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
