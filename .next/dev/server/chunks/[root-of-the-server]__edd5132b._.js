module.exports = [
"[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/@prisma/client)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("@prisma/client-2c3a283f134fdcb6", () => require("@prisma/client-2c3a283f134fdcb6"));

module.exports = mod;
}),
"[project]/node_modules/zod-validation-error/dist/esm/utils/joinPath.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "joinPath",
    ()=>joinPath
]);
const identifierRegex = /[$_\p{ID_Start}][$\u200c\u200d\p{ID_Continue}]*/u;
function joinPath(path) {
    if (path.length === 1) {
        return path[0].toString();
    }
    return path.reduce((acc, item)=>{
        if (typeof item === 'number') {
            return acc + '[' + item.toString() + ']';
        }
        if (item.includes('"')) {
            return acc + '["' + escapeQuotes(item) + '"]';
        }
        if (!identifierRegex.test(item)) {
            return acc + '["' + item + '"]';
        }
        const separator = acc.length === 0 ? '' : '.';
        return acc + separator + item;
    }, '');
}
function escapeQuotes(str) {
    return str.replace(/"/g, '\\"');
}
}),
"[project]/node_modules/zod-validation-error/dist/esm/utils/NonEmptyArray.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isNonEmptyArray",
    ()=>isNonEmptyArray
]);
function isNonEmptyArray(value) {
    return value.length !== 0;
}
}),
"[project]/node_modules/zod-validation-error/dist/esm/ValidationError.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ValidationError",
    ()=>ValidationError,
    "errorMap",
    ()=>errorMap,
    "fromZodError",
    ()=>fromZodError,
    "fromZodIssue",
    ()=>fromZodIssue,
    "isValidationError",
    ()=>isValidationError,
    "isValidationErrorLike",
    ()=>isValidationErrorLike,
    "toValidationError",
    ()=>toValidationError
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$ZodError$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/ZodError.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2d$validation$2d$error$2f$dist$2f$esm$2f$utils$2f$joinPath$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zod-validation-error/dist/esm/utils/joinPath.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2d$validation$2d$error$2f$dist$2f$esm$2f$utils$2f$NonEmptyArray$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zod-validation-error/dist/esm/utils/NonEmptyArray.js [app-route] (ecmascript)");
;
;
;
const MAX_ISSUES_IN_MESSAGE = 99;
const ISSUE_SEPARATOR = '; ';
const UNION_SEPARATOR = ', or ';
const PREFIX = 'Validation error';
const PREFIX_SEPARATOR = ': ';
class ValidationError extends Error {
    details;
    name;
    constructor(message, details = []){
        super(message);
        this.details = details;
        this.name = 'ZodValidationError';
    }
    toString() {
        return this.message;
    }
}
function getMessageFromZodIssue(issue, issueSeparator, unionSeparator) {
    if (issue.code === 'invalid_union') {
        return issue.unionErrors.reduce((acc, zodError)=>{
            const newIssues = zodError.issues.map((issue)=>getMessageFromZodIssue(issue, issueSeparator, unionSeparator)).join(issueSeparator);
            if (!acc.includes(newIssues)) {
                acc.push(newIssues);
            }
            return acc;
        }, []).join(unionSeparator);
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2d$validation$2d$error$2f$dist$2f$esm$2f$utils$2f$NonEmptyArray$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isNonEmptyArray"])(issue.path)) {
        if (issue.path.length === 1) {
            const identifier = issue.path[0];
            if (typeof identifier === 'number') {
                return `${issue.message} at index ${identifier}`;
            }
        }
        return `${issue.message} at "${(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2d$validation$2d$error$2f$dist$2f$esm$2f$utils$2f$joinPath$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["joinPath"])(issue.path)}"`;
    }
    return issue.message;
}
function conditionallyPrefixMessage(reason, prefix, prefixSeparator) {
    if (prefix !== null) {
        if (reason.length > 0) {
            return [
                prefix,
                reason
            ].join(prefixSeparator);
        }
        return prefix;
    }
    if (reason.length > 0) {
        return reason;
    }
    return PREFIX;
}
function fromZodIssue(issue, options = {}) {
    const { issueSeparator = ISSUE_SEPARATOR, unionSeparator = UNION_SEPARATOR, prefixSeparator = PREFIX_SEPARATOR, prefix = PREFIX } = options;
    const reason = getMessageFromZodIssue(issue, issueSeparator, unionSeparator);
    const message = conditionallyPrefixMessage(reason, prefix, prefixSeparator);
    return new ValidationError(message, [
        issue
    ]);
}
function fromZodError(zodError, options = {}) {
    const { maxIssuesInMessage = MAX_ISSUES_IN_MESSAGE, issueSeparator = ISSUE_SEPARATOR, unionSeparator = UNION_SEPARATOR, prefixSeparator = PREFIX_SEPARATOR, prefix = PREFIX } = options;
    const reason = zodError.errors.slice(0, maxIssuesInMessage).map((issue)=>getMessageFromZodIssue(issue, issueSeparator, unionSeparator)).join(issueSeparator);
    const message = conditionallyPrefixMessage(reason, prefix, prefixSeparator);
    return new ValidationError(message, zodError.errors);
}
const toValidationError = (options = {})=>(err)=>{
        if (err instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$ZodError$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ZodError"]) {
            return fromZodError(err, options);
        }
        if (err instanceof Error) {
            return err;
        }
        return new Error('Unknown error');
    };
function isValidationError(err) {
    return err instanceof ValidationError;
}
function isValidationErrorLike(err) {
    return err instanceof Error && err.name === 'ZodValidationError';
}
const errorMap = (issue, ctx)=>{
    const error = fromZodIssue({
        ...issue,
        message: issue.message ?? ctx.defaultError
    });
    return {
        message: error.message
    };
};
}),
"[project]/node_modules/@opentelemetry/core/build/esm/trace/suppress-tracing.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isTracingSuppressed",
    ()=>isTracingSuppressed,
    "suppressTracing",
    ()=>suppressTracing,
    "unsuppressTracing",
    ()=>unsuppressTracing
]);
/*
 * Copyright The OpenTelemetry Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2f$build$2f$esm$2f$context$2f$context$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@opentelemetry/api/build/esm/context/context.js [app-route] (ecmascript)");
;
const SUPPRESS_TRACING_KEY = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2f$build$2f$esm$2f$context$2f$context$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createContextKey"])('OpenTelemetry SDK Context Key SUPPRESS_TRACING');
function suppressTracing(context) {
    return context.setValue(SUPPRESS_TRACING_KEY, true);
}
function unsuppressTracing(context) {
    return context.deleteValue(SUPPRESS_TRACING_KEY);
}
function isTracingSuppressed(context) {
    return context.getValue(SUPPRESS_TRACING_KEY) === true;
} //# sourceMappingURL=suppress-tracing.js.map
}),
"[project]/node_modules/eventsource-parser/dist/index.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ParseError",
    ()=>ParseError,
    "createParser",
    ()=>createParser
]);
class ParseError extends Error {
    constructor(message, options){
        super(message), this.name = "ParseError", this.type = options.type, this.field = options.field, this.value = options.value, this.line = options.line;
    }
}
function noop(_arg) {}
function createParser(callbacks) {
    if (typeof callbacks == "function") throw new TypeError("`callbacks` must be an object, got a function instead. Did you mean `{onEvent: fn}`?");
    const { onEvent = noop, onError = noop, onRetry = noop, onComment } = callbacks;
    let incompleteLine = "", isFirstChunk = !0, id, data = "", eventType = "";
    function feed(newChunk) {
        const chunk = isFirstChunk ? newChunk.replace(/^\xEF\xBB\xBF/, "") : newChunk, [complete, incomplete] = splitLines(`${incompleteLine}${chunk}`);
        for (const line of complete)parseLine(line);
        incompleteLine = incomplete, isFirstChunk = !1;
    }
    function parseLine(line) {
        if (line === "") {
            dispatchEvent();
            return;
        }
        if (line.startsWith(":")) {
            onComment && onComment(line.slice(line.startsWith(": ") ? 2 : 1));
            return;
        }
        const fieldSeparatorIndex = line.indexOf(":");
        if (fieldSeparatorIndex !== -1) {
            const field = line.slice(0, fieldSeparatorIndex), offset = line[fieldSeparatorIndex + 1] === " " ? 2 : 1, value = line.slice(fieldSeparatorIndex + offset);
            processField(field, value, line);
            return;
        }
        processField(line, "", line);
    }
    function processField(field, value, line) {
        switch(field){
            case "event":
                eventType = value;
                break;
            case "data":
                data = `${data}${value}
`;
                break;
            case "id":
                id = value.includes("\0") ? void 0 : value;
                break;
            case "retry":
                /^\d+$/.test(value) ? onRetry(parseInt(value, 10)) : onError(new ParseError(`Invalid \`retry\` value: "${value}"`, {
                    type: "invalid-retry",
                    value,
                    line
                }));
                break;
            default:
                onError(new ParseError(`Unknown field "${field.length > 20 ? `${field.slice(0, 20)}\u2026` : field}"`, {
                    type: "unknown-field",
                    field,
                    value,
                    line
                }));
                break;
        }
    }
    function dispatchEvent() {
        data.length > 0 && onEvent({
            id,
            event: eventType || void 0,
            // If the data buffer's last character is a U+000A LINE FEED (LF) character,
            // then remove the last character from the data buffer.
            data: data.endsWith(`
`) ? data.slice(0, -1) : data
        }), id = void 0, data = "", eventType = "";
    }
    function reset(options = {}) {
        incompleteLine && options.consume && parseLine(incompleteLine), isFirstChunk = !0, id = void 0, data = "", eventType = "", incompleteLine = "";
    }
    return {
        feed,
        reset
    };
}
function splitLines(chunk) {
    const lines = [];
    let incompleteLine = "", searchIndex = 0;
    for(; searchIndex < chunk.length;){
        const crIndex = chunk.indexOf("\r", searchIndex), lfIndex = chunk.indexOf(`
`, searchIndex);
        let lineEnd = -1;
        if (crIndex !== -1 && lfIndex !== -1 ? lineEnd = Math.min(crIndex, lfIndex) : crIndex !== -1 ? crIndex === chunk.length - 1 ? lineEnd = -1 : lineEnd = crIndex : lfIndex !== -1 && (lineEnd = lfIndex), lineEnd === -1) {
            incompleteLine = chunk.slice(searchIndex);
            break;
        } else {
            const line = chunk.slice(searchIndex, lineEnd);
            lines.push(line), searchIndex = lineEnd + 1, chunk[searchIndex - 1] === "\r" && chunk[searchIndex] === `
` && searchIndex++;
        }
    }
    return [
        lines,
        incompleteLine
    ];
}
;
 //# sourceMappingURL=index.js.map
}),
"[project]/node_modules/eventsource-parser/dist/stream.js [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EventSourceParserStream",
    ()=>EventSourceParserStream
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$eventsource$2d$parser$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/eventsource-parser/dist/index.js [app-route] (ecmascript)");
;
;
class EventSourceParserStream extends TransformStream {
    constructor({ onError, onRetry, onComment } = {}){
        let parser;
        super({
            start (controller) {
                parser = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$eventsource$2d$parser$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createParser"])({
                    onEvent: (event)=>{
                        controller.enqueue(event);
                    },
                    onError (error) {
                        onError === "terminate" ? controller.error(error) : typeof onError == "function" && onError(error);
                    },
                    onRetry,
                    onComment
                });
            },
            transform (chunk) {
                parser.feed(chunk);
            }
        });
    }
}
;
 //# sourceMappingURL=stream.js.map
}),
"[project]/node_modules/eventsource/dist/index.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ErrorEvent",
    ()=>ErrorEvent,
    "EventSource",
    ()=>EventSource
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$eventsource$2d$parser$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/eventsource-parser/dist/index.js [app-route] (ecmascript)");
;
class ErrorEvent extends Event {
    /**
   * Constructs a new `ErrorEvent` instance. This is typically not called directly,
   * but rather emitted by the `EventSource` object when an error occurs.
   *
   * @param type - The type of the event (should be "error")
   * @param errorEventInitDict - Optional properties to include in the error event
   */ constructor(type, errorEventInitDict){
        var _a, _b;
        super(type), this.code = (_a = errorEventInitDict == null ? void 0 : errorEventInitDict.code) != null ? _a : void 0, this.message = (_b = errorEventInitDict == null ? void 0 : errorEventInitDict.message) != null ? _b : void 0;
    }
    /**
   * Node.js "hides" the `message` and `code` properties of the `ErrorEvent` instance,
   * when it is `console.log`'ed. This makes it harder to debug errors. To ease debugging,
   * we explicitly include the properties in the `inspect` method.
   *
   * This is automatically called by Node.js when you `console.log` an instance of this class.
   *
   * @param _depth - The current depth
   * @param options - The options passed to `util.inspect`
   * @param inspect - The inspect function to use (prevents having to import it from `util`)
   * @returns A string representation of the error
   */ [Symbol.for("nodejs.util.inspect.custom")](_depth, options, inspect) {
        return inspect(inspectableError(this), options);
    }
    /**
   * Deno "hides" the `message` and `code` properties of the `ErrorEvent` instance,
   * when it is `console.log`'ed. This makes it harder to debug errors. To ease debugging,
   * we explicitly include the properties in the `inspect` method.
   *
   * This is automatically called by Deno when you `console.log` an instance of this class.
   *
   * @param inspect - The inspect function to use (prevents having to import it from `util`)
   * @param options - The options passed to `Deno.inspect`
   * @returns A string representation of the error
   */ [Symbol.for("Deno.customInspect")](inspect, options) {
        return inspect(inspectableError(this), options);
    }
}
function syntaxError(message) {
    const DomException = globalThis.DOMException;
    return typeof DomException == "function" ? new DomException(message, "SyntaxError") : new SyntaxError(message);
}
function flattenError(err) {
    return err instanceof Error ? "errors" in err && Array.isArray(err.errors) ? err.errors.map(flattenError).join(", ") : "cause" in err && err.cause instanceof Error ? `${err}: ${flattenError(err.cause)}` : err.message : `${err}`;
}
function inspectableError(err) {
    return {
        type: err.type,
        message: err.message,
        code: err.code,
        defaultPrevented: err.defaultPrevented,
        cancelable: err.cancelable,
        timeStamp: err.timeStamp
    };
}
var __typeError = (msg)=>{
    throw TypeError(msg);
}, __accessCheck = (obj, member, msg)=>member.has(obj) || __typeError("Cannot " + msg), __privateGet = (obj, member, getter)=>(__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj)), __privateAdd = (obj, member, value)=>member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value), __privateSet = (obj, member, value, setter)=>(__accessCheck(obj, member, "write to private field"), member.set(obj, value), value), __privateMethod = (obj, member, method)=>(__accessCheck(obj, member, "access private method"), method), _readyState, _url, _redirectUrl, _withCredentials, _fetch, _reconnectInterval, _reconnectTimer, _lastEventId, _controller, _parser, _onError, _onMessage, _onOpen, _EventSource_instances, connect_fn, _onFetchResponse, _onFetchError, getRequestOptions_fn, _onEvent, _onRetryChange, failConnection_fn, scheduleReconnect_fn, _reconnect;
class EventSource extends EventTarget {
    constructor(url, eventSourceInitDict){
        var _a, _b;
        super(), __privateAdd(this, _EventSource_instances), this.CONNECTING = 0, this.OPEN = 1, this.CLOSED = 2, __privateAdd(this, _readyState), __privateAdd(this, _url), __privateAdd(this, _redirectUrl), __privateAdd(this, _withCredentials), __privateAdd(this, _fetch), __privateAdd(this, _reconnectInterval), __privateAdd(this, _reconnectTimer), __privateAdd(this, _lastEventId, null), __privateAdd(this, _controller), __privateAdd(this, _parser), __privateAdd(this, _onError, null), __privateAdd(this, _onMessage, null), __privateAdd(this, _onOpen, null), __privateAdd(this, _onFetchResponse, async (response)=>{
            var _a2;
            __privateGet(this, _parser).reset();
            const { body, redirected, status, headers } = response;
            if (status === 204) {
                __privateMethod(this, _EventSource_instances, failConnection_fn).call(this, "Server sent HTTP 204, not reconnecting", 204), this.close();
                return;
            }
            if (redirected ? __privateSet(this, _redirectUrl, new URL(response.url)) : __privateSet(this, _redirectUrl, void 0), status !== 200) {
                __privateMethod(this, _EventSource_instances, failConnection_fn).call(this, `Non-200 status code (${status})`, status);
                return;
            }
            if (!(headers.get("content-type") || "").startsWith("text/event-stream")) {
                __privateMethod(this, _EventSource_instances, failConnection_fn).call(this, 'Invalid content type, expected "text/event-stream"', status);
                return;
            }
            if (__privateGet(this, _readyState) === this.CLOSED) return;
            __privateSet(this, _readyState, this.OPEN);
            const openEvent = new Event("open");
            if ((_a2 = __privateGet(this, _onOpen)) == null || _a2.call(this, openEvent), this.dispatchEvent(openEvent), typeof body != "object" || !body || !("getReader" in body)) {
                __privateMethod(this, _EventSource_instances, failConnection_fn).call(this, "Invalid response body, expected a web ReadableStream", status), this.close();
                return;
            }
            const decoder = new TextDecoder(), reader = body.getReader();
            let open = !0;
            do {
                const { done, value } = await reader.read();
                value && __privateGet(this, _parser).feed(decoder.decode(value, {
                    stream: !done
                })), done && (open = !1, __privateGet(this, _parser).reset(), __privateMethod(this, _EventSource_instances, scheduleReconnect_fn).call(this));
            }while (open)
        }), __privateAdd(this, _onFetchError, (err)=>{
            __privateSet(this, _controller, void 0), !(err.name === "AbortError" || err.type === "aborted") && __privateMethod(this, _EventSource_instances, scheduleReconnect_fn).call(this, flattenError(err));
        }), __privateAdd(this, _onEvent, (event)=>{
            typeof event.id == "string" && __privateSet(this, _lastEventId, event.id);
            const messageEvent = new MessageEvent(event.event || "message", {
                data: event.data,
                origin: __privateGet(this, _redirectUrl) ? __privateGet(this, _redirectUrl).origin : __privateGet(this, _url).origin,
                lastEventId: event.id || ""
            });
            __privateGet(this, _onMessage) && (!event.event || event.event === "message") && __privateGet(this, _onMessage).call(this, messageEvent), this.dispatchEvent(messageEvent);
        }), __privateAdd(this, _onRetryChange, (value)=>{
            __privateSet(this, _reconnectInterval, value);
        }), __privateAdd(this, _reconnect, ()=>{
            __privateSet(this, _reconnectTimer, void 0), __privateGet(this, _readyState) === this.CONNECTING && __privateMethod(this, _EventSource_instances, connect_fn).call(this);
        });
        try {
            if (url instanceof URL) __privateSet(this, _url, url);
            else if (typeof url == "string") __privateSet(this, _url, new URL(url, getBaseURL()));
            else throw new Error("Invalid URL");
        } catch  {
            throw syntaxError("An invalid or illegal string was specified");
        }
        __privateSet(this, _parser, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$eventsource$2d$parser$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createParser"])({
            onEvent: __privateGet(this, _onEvent),
            onRetry: __privateGet(this, _onRetryChange)
        })), __privateSet(this, _readyState, this.CONNECTING), __privateSet(this, _reconnectInterval, 3e3), __privateSet(this, _fetch, (_a = eventSourceInitDict == null ? void 0 : eventSourceInitDict.fetch) != null ? _a : globalThis.fetch), __privateSet(this, _withCredentials, (_b = eventSourceInitDict == null ? void 0 : eventSourceInitDict.withCredentials) != null ? _b : !1), __privateMethod(this, _EventSource_instances, connect_fn).call(this);
    }
    /**
   * Returns the state of this EventSource object's connection. It can have the values described below.
   *
   * [MDN Reference](https://developer.mozilla.org/docs/Web/API/EventSource/readyState)
   *
   * Note: typed as `number` instead of `0 | 1 | 2` for compatibility with the `EventSource` interface,
   * defined in the TypeScript `dom` library.
   *
   * @public
   */ get readyState() {
        return __privateGet(this, _readyState);
    }
    /**
   * Returns the URL providing the event stream.
   *
   * [MDN Reference](https://developer.mozilla.org/docs/Web/API/EventSource/url)
   *
   * @public
   */ get url() {
        return __privateGet(this, _url).href;
    }
    /**
   * Returns true if the credentials mode for connection requests to the URL providing the event stream is set to "include", and false otherwise.
   *
   * [MDN Reference](https://developer.mozilla.org/docs/Web/API/EventSource/withCredentials)
   */ get withCredentials() {
        return __privateGet(this, _withCredentials);
    }
    /** [MDN Reference](https://developer.mozilla.org/docs/Web/API/EventSource/error_event) */ get onerror() {
        return __privateGet(this, _onError);
    }
    set onerror(value) {
        __privateSet(this, _onError, value);
    }
    /** [MDN Reference](https://developer.mozilla.org/docs/Web/API/EventSource/message_event) */ get onmessage() {
        return __privateGet(this, _onMessage);
    }
    set onmessage(value) {
        __privateSet(this, _onMessage, value);
    }
    /** [MDN Reference](https://developer.mozilla.org/docs/Web/API/EventSource/open_event) */ get onopen() {
        return __privateGet(this, _onOpen);
    }
    set onopen(value) {
        __privateSet(this, _onOpen, value);
    }
    addEventListener(type, listener, options) {
        const listen = listener;
        super.addEventListener(type, listen, options);
    }
    removeEventListener(type, listener, options) {
        const listen = listener;
        super.removeEventListener(type, listen, options);
    }
    /**
   * Aborts any instances of the fetch algorithm started for this EventSource object, and sets the readyState attribute to CLOSED.
   *
   * [MDN Reference](https://developer.mozilla.org/docs/Web/API/EventSource/close)
   *
   * @public
   */ close() {
        __privateGet(this, _reconnectTimer) && clearTimeout(__privateGet(this, _reconnectTimer)), __privateGet(this, _readyState) !== this.CLOSED && (__privateGet(this, _controller) && __privateGet(this, _controller).abort(), __privateSet(this, _readyState, this.CLOSED), __privateSet(this, _controller, void 0));
    }
}
_readyState = /* @__PURE__ */ new WeakMap(), _url = /* @__PURE__ */ new WeakMap(), _redirectUrl = /* @__PURE__ */ new WeakMap(), _withCredentials = /* @__PURE__ */ new WeakMap(), _fetch = /* @__PURE__ */ new WeakMap(), _reconnectInterval = /* @__PURE__ */ new WeakMap(), _reconnectTimer = /* @__PURE__ */ new WeakMap(), _lastEventId = /* @__PURE__ */ new WeakMap(), _controller = /* @__PURE__ */ new WeakMap(), _parser = /* @__PURE__ */ new WeakMap(), _onError = /* @__PURE__ */ new WeakMap(), _onMessage = /* @__PURE__ */ new WeakMap(), _onOpen = /* @__PURE__ */ new WeakMap(), _EventSource_instances = /* @__PURE__ */ new WeakSet(), /**
* Connect to the given URL and start receiving events
*
* @internal
*/ connect_fn = function() {
    __privateSet(this, _readyState, this.CONNECTING), __privateSet(this, _controller, new AbortController()), __privateGet(this, _fetch)(__privateGet(this, _url), __privateMethod(this, _EventSource_instances, getRequestOptions_fn).call(this)).then(__privateGet(this, _onFetchResponse)).catch(__privateGet(this, _onFetchError));
}, _onFetchResponse = /* @__PURE__ */ new WeakMap(), _onFetchError = /* @__PURE__ */ new WeakMap(), /**
* Get request options for the `fetch()` request
*
* @returns The request options
* @internal
*/ getRequestOptions_fn = function() {
    var _a;
    const init = {
        // [spec] Let `corsAttributeState` be `Anonymous`…
        // [spec] …will have their mode set to "cors"…
        mode: "cors",
        redirect: "follow",
        headers: {
            Accept: "text/event-stream",
            ...__privateGet(this, _lastEventId) ? {
                "Last-Event-ID": __privateGet(this, _lastEventId)
            } : void 0
        },
        cache: "no-store",
        signal: (_a = __privateGet(this, _controller)) == null ? void 0 : _a.signal
    };
    return "window" in globalThis && (init.credentials = this.withCredentials ? "include" : "same-origin"), init;
}, _onEvent = /* @__PURE__ */ new WeakMap(), _onRetryChange = /* @__PURE__ */ new WeakMap(), /**
* Handles the process referred to in the EventSource specification as "failing a connection".
*
* @param error - The error causing the connection to fail
* @param code - The HTTP status code, if available
* @internal
*/ failConnection_fn = function(message, code) {
    var _a;
    __privateGet(this, _readyState) !== this.CLOSED && __privateSet(this, _readyState, this.CLOSED);
    const errorEvent = new ErrorEvent("error", {
        code,
        message
    });
    (_a = __privateGet(this, _onError)) == null || _a.call(this, errorEvent), this.dispatchEvent(errorEvent);
}, /**
* Schedules a reconnection attempt against the EventSource endpoint.
*
* @param message - The error causing the connection to fail
* @param code - The HTTP status code, if available
* @internal
*/ scheduleReconnect_fn = function(message, code) {
    var _a;
    if (__privateGet(this, _readyState) === this.CLOSED) return;
    __privateSet(this, _readyState, this.CONNECTING);
    const errorEvent = new ErrorEvent("error", {
        code,
        message
    });
    (_a = __privateGet(this, _onError)) == null || _a.call(this, errorEvent), this.dispatchEvent(errorEvent), __privateSet(this, _reconnectTimer, setTimeout(__privateGet(this, _reconnect), __privateGet(this, _reconnectInterval)));
}, _reconnect = /* @__PURE__ */ new WeakMap(), /**
* ReadyState representing an EventSource currently trying to connect
*
* @public
*/ EventSource.CONNECTING = 0, /**
* ReadyState representing an EventSource connection that is open (eg connected)
*
* @public
*/ EventSource.OPEN = 1, /**
* ReadyState representing an EventSource connection that is closed (eg disconnected)
*
* @public
*/ EventSource.CLOSED = 2;
function getBaseURL() {
    const doc = "document" in globalThis ? globalThis.document : void 0;
    return doc && typeof doc == "object" && "baseURI" in doc && typeof doc.baseURI == "string" ? doc.baseURI : void 0;
}
;
 //# sourceMappingURL=index.js.map
}),
"[project]/node_modules/std-env/dist/index.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "env",
    ()=>o,
    "hasTTY",
    ()=>R,
    "hasWindow",
    ()=>U,
    "isBun",
    ()=>c,
    "isCI",
    ()=>T,
    "isColorSupported",
    ()=>Y,
    "isDebug",
    ()=>d,
    "isDeno",
    ()=>D,
    "isDevelopment",
    ()=>h,
    "isEdgeLight",
    ()=>u,
    "isFastly",
    ()=>L,
    "isLinux",
    ()=>M,
    "isMacOS",
    ()=>m,
    "isMinimal",
    ()=>v,
    "isNetlify",
    ()=>S,
    "isNode",
    ()=>O,
    "isProduction",
    ()=>g,
    "isTest",
    ()=>a,
    "isWindows",
    ()=>A,
    "isWorkerd",
    ()=>N,
    "nodeENV",
    ()=>t,
    "nodeMajorVersion",
    ()=>V,
    "nodeVersion",
    ()=>C,
    "platform",
    ()=>I,
    "process",
    ()=>y,
    "provider",
    ()=>p,
    "providerInfo",
    ()=>l,
    "runtime",
    ()=>K,
    "runtimeInfo",
    ()=>P
]);
const __TURBOPACK__import$2e$meta__ = {
    get url () {
        return `file://${__turbopack_context__.P("node_modules/std-env/dist/index.mjs")}`;
    }
};
const r = Object.create(null), i = (e)=>globalThis.process?.env || __TURBOPACK__import$2e$meta__.env || globalThis.Deno?.env.toObject() || globalThis.__env__ || (e ? r : globalThis), o = new Proxy(r, {
    get (e, s) {
        return i()[s] ?? r[s];
    },
    has (e, s) {
        const E = i();
        return s in E || s in r;
    },
    set (e, s, E) {
        const B = i(!0);
        return B[s] = E, !0;
    },
    deleteProperty (e, s) {
        if (!s) return !1;
        const E = i(!0);
        return delete E[s], !0;
    },
    ownKeys () {
        const e = i(!0);
        return Object.keys(e);
    }
}), t = typeof process < "u" && process.env && ("TURBOPACK compile-time value", "development") || "", f = [
    [
        "APPVEYOR"
    ],
    [
        "AWS_AMPLIFY",
        "AWS_APP_ID",
        {
            ci: !0
        }
    ],
    [
        "AZURE_PIPELINES",
        "SYSTEM_TEAMFOUNDATIONCOLLECTIONURI"
    ],
    [
        "AZURE_STATIC",
        "INPUT_AZURE_STATIC_WEB_APPS_API_TOKEN"
    ],
    [
        "APPCIRCLE",
        "AC_APPCIRCLE"
    ],
    [
        "BAMBOO",
        "bamboo_planKey"
    ],
    [
        "BITBUCKET",
        "BITBUCKET_COMMIT"
    ],
    [
        "BITRISE",
        "BITRISE_IO"
    ],
    [
        "BUDDY",
        "BUDDY_WORKSPACE_ID"
    ],
    [
        "BUILDKITE"
    ],
    [
        "CIRCLE",
        "CIRCLECI"
    ],
    [
        "CIRRUS",
        "CIRRUS_CI"
    ],
    [
        "CLOUDFLARE_PAGES",
        "CF_PAGES",
        {
            ci: !0
        }
    ],
    [
        "CLOUDFLARE_WORKERS",
        "WORKERS_CI",
        {
            ci: !0
        }
    ],
    [
        "CODEBUILD",
        "CODEBUILD_BUILD_ARN"
    ],
    [
        "CODEFRESH",
        "CF_BUILD_ID"
    ],
    [
        "DRONE"
    ],
    [
        "DRONE",
        "DRONE_BUILD_EVENT"
    ],
    [
        "DSARI"
    ],
    [
        "GITHUB_ACTIONS"
    ],
    [
        "GITLAB",
        "GITLAB_CI"
    ],
    [
        "GITLAB",
        "CI_MERGE_REQUEST_ID"
    ],
    [
        "GOCD",
        "GO_PIPELINE_LABEL"
    ],
    [
        "LAYERCI"
    ],
    [
        "HUDSON",
        "HUDSON_URL"
    ],
    [
        "JENKINS",
        "JENKINS_URL"
    ],
    [
        "MAGNUM"
    ],
    [
        "NETLIFY"
    ],
    [
        "NETLIFY",
        "NETLIFY_LOCAL",
        {
            ci: !1
        }
    ],
    [
        "NEVERCODE"
    ],
    [
        "RENDER"
    ],
    [
        "SAIL",
        "SAILCI"
    ],
    [
        "SEMAPHORE"
    ],
    [
        "SCREWDRIVER"
    ],
    [
        "SHIPPABLE"
    ],
    [
        "SOLANO",
        "TDDIUM"
    ],
    [
        "STRIDER"
    ],
    [
        "TEAMCITY",
        "TEAMCITY_VERSION"
    ],
    [
        "TRAVIS"
    ],
    [
        "VERCEL",
        "NOW_BUILDER"
    ],
    [
        "VERCEL",
        "VERCEL",
        {
            ci: !1
        }
    ],
    [
        "VERCEL",
        "VERCEL_ENV",
        {
            ci: !1
        }
    ],
    [
        "APPCENTER",
        "APPCENTER_BUILD_ID"
    ],
    [
        "CODESANDBOX",
        "CODESANDBOX_SSE",
        {
            ci: !1
        }
    ],
    [
        "CODESANDBOX",
        "CODESANDBOX_HOST",
        {
            ci: !1
        }
    ],
    [
        "STACKBLITZ"
    ],
    [
        "STORMKIT"
    ],
    [
        "CLEAVR"
    ],
    [
        "ZEABUR"
    ],
    [
        "CODESPHERE",
        "CODESPHERE_APP_ID",
        {
            ci: !0
        }
    ],
    [
        "RAILWAY",
        "RAILWAY_PROJECT_ID"
    ],
    [
        "RAILWAY",
        "RAILWAY_SERVICE_ID"
    ],
    [
        "DENO-DEPLOY",
        "DENO_DEPLOYMENT_ID"
    ],
    [
        "FIREBASE_APP_HOSTING",
        "FIREBASE_APP_HOSTING",
        {
            ci: !0
        }
    ]
];
function b() {
    if (globalThis.process?.env) for (const e of f){
        const s = e[1] || e[0];
        if (globalThis.process?.env[s]) return {
            name: e[0].toLowerCase(),
            ...e[2]
        };
    }
    return globalThis.process?.env?.SHELL === "/bin/jsh" && globalThis.process?.versions?.webcontainer ? {
        name: "stackblitz",
        ci: !1
    } : {
        name: "",
        ci: !1
    };
}
const l = b(), p = l.name;
function n(e) {
    return e ? e !== "false" : !1;
}
const I = globalThis.process?.platform || "", T = n(o.CI) || l.ci !== !1, R = n(globalThis.process?.stdout && globalThis.process?.stdout.isTTY), U = ("TURBOPACK compile-time value", "undefined") < "u", d = n(o.DEBUG), a = t === "test" || n(o.TEST), g = t === "production", h = t === "dev" || t === "development", v = n(o.MINIMAL) || T || a || !R, A = /^win/i.test(I), M = /^linux/i.test(I), m = /^darwin/i.test(I), Y = !n(o.NO_COLOR) && (n(o.FORCE_COLOR) || (R || A) && o.TERM !== "dumb" || T), C = (globalThis.process?.versions?.node || "").replace(/^v/, "") || null, V = Number(C?.split(".")[0]) || null, W = globalThis.process || Object.create(null), _ = {
    versions: {}
}, y = new Proxy(W, {
    get (e, s) {
        if (s === "env") return o;
        if (s in e) return e[s];
        if (s in _) return _[s];
    }
}), O = globalThis.process?.release?.name === "node", c = !!globalThis.Bun || !!globalThis.process?.versions?.bun, D = !!globalThis.Deno, L = !!globalThis.fastly, S = !!globalThis.Netlify, u = !!globalThis.EdgeRuntime, N = globalThis.navigator?.userAgent === "Cloudflare-Workers", F = [
    [
        S,
        "netlify"
    ],
    [
        u,
        "edge-light"
    ],
    [
        N,
        "workerd"
    ],
    [
        L,
        "fastly"
    ],
    [
        D,
        "deno"
    ],
    [
        c,
        "bun"
    ],
    [
        O,
        "node"
    ]
];
function G() {
    const e = F.find((s)=>s[0]);
    if (e) return {
        name: e[1]
    };
}
const P = G(), K = P?.name || "";
;
}),
"[project]/node_modules/@jsonhero/path/lib/path/query-result.js [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
var QueryResult = function() {
    function QueryResult(depth, path, object) {
        this.depth = 0;
        this.depth = depth;
        this.path = path;
        this.object = object;
    }
    QueryResult.prototype.flatten = function() {
        var flattenedObject = this.object;
        if (typeof this.object === 'object' && Array.isArray(this.object) && this.depth > 0) {
            flattenedObject = this.object.flat(this.depth);
        }
        return new QueryResult(0, this.path, flattenedObject);
    };
    return QueryResult;
}();
exports.default = QueryResult;
}),
"[project]/node_modules/@jsonhero/path/lib/path/simple-key-path-component.js [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.SimpleKeyPathComponent = void 0;
var query_result_1 = __turbopack_context__.r("[project]/node_modules/@jsonhero/path/lib/path/query-result.js [app-route] (ecmascript)");
var SimpleKeyPathComponent = function() {
    function SimpleKeyPathComponent(keyName) {
        this.isArray = false;
        this.keyName = keyName;
        var keyAsInteger = parseInt(this.keyName, 10);
        if (isNaN(keyAsInteger)) {
            return;
        }
        var isInteger = Number.isInteger(keyAsInteger);
        if (!isInteger) {
            return;
        }
        if (keyAsInteger < 0) {
            return;
        }
        this.isArray = true;
    }
    SimpleKeyPathComponent.fromString = function(string) {
        var keyName = string;
        SimpleKeyPathComponent.unescapeExpressions.forEach(function(unescapePair) {
            keyName = keyName.replace(unescapePair.search, unescapePair.replacement);
        });
        return new SimpleKeyPathComponent(keyName);
    };
    SimpleKeyPathComponent.prototype.toString = function() {
        var escapedString = this.keyName;
        SimpleKeyPathComponent.escapeExpressions.forEach(function(escapePair) {
            escapedString = escapedString.replace(escapePair.search, escapePair.replacement);
        });
        return escapedString;
    };
    SimpleKeyPathComponent.prototype.jsonPointer = function() {
        var escapedString = this.keyName;
        //replace ~ with ~0
        escapedString = escapedString.replace(/(\~)/g, '~0');
        //replace / with ~1
        escapedString = escapedString.replace(/(\/)/g, '~1');
        return escapedString;
    };
    SimpleKeyPathComponent.prototype.query = function(results) {
        var newResults = [];
        for(var i = 0; i < results.length; i++){
            var result = results[i];
            var object = result.object;
            if (typeof object !== 'object') {
                continue;
            }
            var newObject = object[this.keyName];
            if (newObject === null) {
                continue;
            }
            var newResult = new query_result_1.default(result.depth, result.path.child(this.keyName), newObject);
            newResults.push(newResult);
        }
        return newResults;
    };
    SimpleKeyPathComponent.escapeExpressions = [
        {
            search: new RegExp(/(\\)/g),
            replacement: '\\'
        },
        {
            search: new RegExp(/(\.)/g),
            replacement: '\\.'
        }
    ];
    SimpleKeyPathComponent.unescapeExpressions = [
        {
            search: new RegExp(/(\\\.)/g),
            replacement: '.'
        },
        {
            search: new RegExp(/(\\\\)/g),
            replacement: '\\'
        },
        {
            search: '~1',
            replacement: '/'
        }
    ];
    return SimpleKeyPathComponent;
}();
exports.SimpleKeyPathComponent = SimpleKeyPathComponent;
}),
"[project]/node_modules/@jsonhero/path/lib/path/wildcard-path-component.js [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.WildcardPathComponent = void 0;
var query_result_1 = __turbopack_context__.r("[project]/node_modules/@jsonhero/path/lib/path/query-result.js [app-route] (ecmascript)");
var WildcardPathComponent = function() {
    function WildcardPathComponent() {
        this.keyName = '*';
        this.isArray = true;
    }
    WildcardPathComponent.fromString = function(string) {
        if (string === '*') {
            return new WildcardPathComponent();
        }
        return null;
    };
    WildcardPathComponent.prototype.toString = function() {
        return this.keyName;
    };
    WildcardPathComponent.prototype.jsonPointer = function() {
        throw Error("JSON Pointers don't work with wildcards");
    };
    WildcardPathComponent.prototype.query = function(results) {
        var newResults = [];
        for(var i = 0; i < results.length; i++){
            var result = results[i];
            var object = result.object;
            if (typeof object !== 'object') {
                continue;
            }
            for(var key in object){
                var newObject = object[key];
                var newResult = new query_result_1.default(result.depth + 1, result.path.child(key), newObject);
                newResults.push(newResult);
            }
        }
        return newResults;
    };
    return WildcardPathComponent;
}();
exports.WildcardPathComponent = WildcardPathComponent;
}),
"[project]/node_modules/@jsonhero/path/lib/path/start-path-component.js [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
var StartPathComponent = function() {
    function StartPathComponent() {
        this.keyName = '$';
        this.isArray = false;
    }
    StartPathComponent.fromString = function(string) {
        if (string === '$') {
            return new StartPathComponent();
        }
        return null;
    };
    StartPathComponent.prototype.toString = function() {
        return this.keyName;
    };
    StartPathComponent.prototype.jsonPointer = function() {
        return '';
    };
    StartPathComponent.prototype.query = function(objects) {
        //we don't want to actually do anything, this is just a marker for the start
        return objects;
    };
    return StartPathComponent;
}();
exports.default = StartPathComponent;
}),
"[project]/node_modules/@jsonhero/path/lib/path/slice-path-component.js [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.SlicePathComponent = void 0;
var query_result_1 = __turbopack_context__.r("[project]/node_modules/@jsonhero/path/lib/path/query-result.js [app-route] (ecmascript)");
var SlicePathComponent = function() {
    function SlicePathComponent(startIndex, endIndex) {
        this.endIndex = null;
        this.isArray = true;
        this.startIndex = startIndex;
        this.endIndex = endIndex;
    }
    SlicePathComponent.fromString = function(string) {
        if (!SlicePathComponent.regex.test(string)) {
            return null;
        }
        SlicePathComponent.regex.lastIndex = 0;
        var result = SlicePathComponent.regex.exec(string);
        if (result == null || result.groups == null) {
            return null;
        }
        // try and extract the numbers from the Regex
        var startResult = result.groups.startIndex;
        var endResult = result.groups.endIndex;
        var startIndex = startResult == null || startResult === '' ? 0 : parseInt(startResult, 10);
        var endIndex = endResult == null ? null : parseInt(endResult, 10);
        if (startIndex == null && endIndex == null) {
            return null;
        }
        var isStartInteger = Number.isInteger(startIndex);
        if (!isStartInteger) {
            return null;
        }
        return new SlicePathComponent(startIndex, endIndex);
    };
    SlicePathComponent.prototype.toString = function() {
        return "[".concat(this.startIndex).concat(this.endIndex == null ? '' : ':' + this.endIndex, "]");
    };
    SlicePathComponent.prototype.jsonPointer = function() {
        throw Error("JSON Pointers don't work with wildcards");
    };
    SlicePathComponent.prototype.query = function(results) {
        var newResults = [];
        for(var i = 0; i < results.length; i++){
            var result = results[i];
            var object = result.object;
            if (typeof object !== 'object') continue;
            if (!Array.isArray(object)) continue;
            var slicedItems = void 0;
            if (this.endIndex == null) {
                slicedItems = object.slice(this.startIndex);
            } else {
                slicedItems = object.slice(this.startIndex, this.endIndex);
            }
            for(var j = 0; j < slicedItems.length; j++){
                var slicedItem = slicedItems[j];
                newResults.push(new query_result_1.default(result.depth + 1, result.path.child("".concat(j + this.startIndex)), slicedItem));
            }
        }
        return newResults;
    };
    //pattern that matches [startIndex?:endIndex?]
    SlicePathComponent.regex = /^\[(?<startIndex>[0-9]*):(?<endIndex>\-?[0-9]*)?\]$/g;
    return SlicePathComponent;
}();
exports.SlicePathComponent = SlicePathComponent;
}),
"[project]/node_modules/@jsonhero/path/lib/path/path-builder.js [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
var simple_key_path_component_1 = __turbopack_context__.r("[project]/node_modules/@jsonhero/path/lib/path/simple-key-path-component.js [app-route] (ecmascript)");
var wildcard_path_component_1 = __turbopack_context__.r("[project]/node_modules/@jsonhero/path/lib/path/wildcard-path-component.js [app-route] (ecmascript)");
var start_path_component_1 = __turbopack_context__.r("[project]/node_modules/@jsonhero/path/lib/path/start-path-component.js [app-route] (ecmascript)");
var slice_path_component_1 = __turbopack_context__.r("[project]/node_modules/@jsonhero/path/lib/path/slice-path-component.js [app-route] (ecmascript)");
var PathBuilder = function() {
    function PathBuilder() {}
    PathBuilder.prototype.parse = function(path) {
        PathBuilder.pathPattern.lastIndex = 0;
        var subPaths = path.match(PathBuilder.pathPattern);
        var components = [
            new start_path_component_1.default()
        ];
        if (subPaths == null || subPaths.length == 0 || subPaths.length == 1 && subPaths[0] == '') {
            return components;
        }
        //if there's a $ at the start we want to skip adding another StartPathComponent()
        var startIndex = 0;
        if (subPaths[0] == '$') {
            startIndex = 1;
        }
        for(var i = startIndex; i < subPaths.length; i++){
            var subPath = subPaths[i];
            var pathComponent = this.parseComponent(subPath);
            components.push(pathComponent);
        }
        return components;
    };
    PathBuilder.prototype.parsePointer = function(pointer) {
        PathBuilder.pathPattern.lastIndex = 0;
        var subPaths = pointer.match(PathBuilder.pointerPattern);
        var components = [
            new start_path_component_1.default()
        ];
        if (subPaths == null || subPaths.length == 0 || subPaths.length == 1 && subPaths[0] == '') {
            return components;
        }
        for(var _i = 0, subPaths_1 = subPaths; _i < subPaths_1.length; _i++){
            var subPath = subPaths_1[_i];
            components.push(this.parseComponent(subPath));
        }
        return components;
    };
    PathBuilder.prototype.parseComponent = function(string) {
        var wildcardComponent = wildcard_path_component_1.WildcardPathComponent.fromString(string);
        if (wildcardComponent != null) {
            return wildcardComponent;
        }
        if (string == null) {
            throw new SyntaxError('Cannot create a path from null');
        }
        if (string == '') {
            throw new SyntaxError('Cannot create a path from an empty string');
        }
        var sliceComponent = slice_path_component_1.SlicePathComponent.fromString(string);
        if (sliceComponent != null) {
            return sliceComponent;
        }
        return simple_key_path_component_1.SimpleKeyPathComponent.fromString(string);
    };
    //Match a dot but not if preceeded by a backslash
    PathBuilder.pathPattern = /(?:[^\.\\]|\\.)+/g;
    PathBuilder.pointerPattern = /(?:[^\/\\]|\\\/)+/g;
    return PathBuilder;
}();
exports.default = PathBuilder;
}),
"[project]/node_modules/@jsonhero/path/lib/index.js [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __spreadArray = /*TURBOPACK member replacement*/ __turbopack_context__.e && /*TURBOPACK member replacement*/ __turbopack_context__.e.__spreadArray || function(to, from, pack) {
    if (pack || arguments.length === 2) for(var i = 0, l = from.length, ar; i < l; i++){
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.JSONHeroPath = void 0;
var path_builder_1 = __turbopack_context__.r("[project]/node_modules/@jsonhero/path/lib/path/path-builder.js [app-route] (ecmascript)");
var query_result_1 = __turbopack_context__.r("[project]/node_modules/@jsonhero/path/lib/path/query-result.js [app-route] (ecmascript)");
var start_path_component_1 = __turbopack_context__.r("[project]/node_modules/@jsonhero/path/lib/path/start-path-component.js [app-route] (ecmascript)");
var JSONHeroPath = function() {
    function JSONHeroPath(components) {
        if (typeof components == 'string') {
            var pathBuilder = new path_builder_1.default();
            this.components = pathBuilder.parse(components);
            return;
        }
        if (components.length == 0) {
            components.push(new start_path_component_1.default());
        }
        if (!(components[0] instanceof start_path_component_1.default)) {
            components.unshift(new start_path_component_1.default());
        }
        this.components = components;
    }
    JSONHeroPath.fromPointer = function(pointer) {
        var pathBuilder = new path_builder_1.default();
        return new JSONHeroPath(pathBuilder.parsePointer(pointer));
    };
    Object.defineProperty(JSONHeroPath.prototype, "root", {
        get: function() {
            return new JSONHeroPath(this.components.slice(0, 1));
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(JSONHeroPath.prototype, "isRoot", {
        get: function() {
            if (this.components.length > 1) return false;
            return this.components[0] instanceof start_path_component_1.default;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(JSONHeroPath.prototype, "parent", {
        get: function() {
            if (this.components.length == 1) {
                return null;
            }
            return new JSONHeroPath(this.components.slice(0, -1));
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(JSONHeroPath.prototype, "lastComponent", {
        get: function() {
            if (this.components.length === 0) return;
            return this.components[this.components.length - 1];
        },
        enumerable: false,
        configurable: true
    });
    JSONHeroPath.prototype.child = function(key) {
        var string = this.toString();
        return new JSONHeroPath(string.concat(".".concat(key)));
    };
    JSONHeroPath.prototype.replaceComponent = function(index, newKey) {
        var pathBuilder = new path_builder_1.default();
        var newComponent = pathBuilder.parseComponent(newKey);
        var newComponents = __spreadArray([], this.components, true);
        newComponents[index] = newComponent;
        return new JSONHeroPath(newComponents);
    };
    JSONHeroPath.prototype.toString = function() {
        return this.components.map(function(component) {
            return component.toString();
        }).join('.');
    };
    JSONHeroPath.prototype.jsonPointer = function() {
        if (this.components.length === 1) return '';
        return this.components.map(function(component) {
            return component.jsonPointer();
        }).join('/');
    };
    JSONHeroPath.prototype.first = function(object, options) {
        if (options === void 0) {
            options = {
                includePath: false
            };
        }
        var results = this.all(object, options);
        if (results === null || results.length === 0) {
            return null;
        }
        return results[0];
    };
    JSONHeroPath.prototype.all = function(object, options) {
        if (options === void 0) {
            options = {
                includePath: false
            };
        }
        //if the path is just a wildcard then return the original object
        if (this.components.length == 0) return [
            object
        ];
        if (this.components.length == 1 && this.components[0] instanceof start_path_component_1.default) return [
            object
        ];
        var results = [];
        var firstResult = new query_result_1.default(0, this.root, object);
        results.push(firstResult);
        //use the path to traverse the object
        for(var i = 0; i < this.components.length; i++){
            var component = this.components[i];
            results = component.query(results);
            if (results === null || results.length === 0) {
                return [];
            }
        }
        //flatten the result
        var flattenedResults = results.map(function(result) {
            return result.flatten();
        });
        if (!options.includePath) {
            return flattenedResults.map(function(result) {
                return result.object;
            });
        }
        var all = [];
        for(var i = 0; i < flattenedResults.length; i++){
            var flattenedResult = flattenedResults[i];
            var object_1 = {
                value: flattenedResult.object
            };
            if (options.includePath) {
                object_1.path = flattenedResult.path;
            }
            all.push(object_1);
        }
        return all;
    };
    JSONHeroPath.prototype.set = function(object, newValue) {
        var allResults = this.all(object, {
            includePath: true
        });
        allResults.forEach(function(_a) {
            var path = _a.path;
            var parentPath = path.parent;
            var parentObject = parentPath === null || parentPath === void 0 ? void 0 : parentPath.first(object);
            if (!path.lastComponent) return;
            parentObject[path.lastComponent.toString()] = newValue;
        });
    };
    JSONHeroPath.prototype.merge = function(object, mergeValue) {
        var allResults = this.all(object, {
            includePath: true
        });
        allResults.forEach(function(_a) {
            var path = _a.path;
            var parentPath = path.parent;
            var parentObject = parentPath === null || parentPath === void 0 ? void 0 : parentPath.first(object);
            if (!path.lastComponent) return;
            var existingValue = parentObject[path.lastComponent.toString()];
            if (Array.isArray(existingValue)) {
                parentObject[path.lastComponent.toString()] = existingValue.concat([
                    mergeValue
                ].flat());
            } else {
                if (typeof mergeValue != 'object' || Array.isArray(mergeValue)) return;
                for(var key in mergeValue){
                    existingValue[key] = mergeValue[key];
                }
            }
        });
    };
    return JSONHeroPath;
}();
exports.JSONHeroPath = JSONHeroPath;
}),
"[project]/node_modules/superjson/dist/double-indexed-kv.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DoubleIndexedKV",
    ()=>DoubleIndexedKV
]);
class DoubleIndexedKV {
    constructor(){
        this.keyToValue = new Map();
        this.valueToKey = new Map();
    }
    set(key, value) {
        this.keyToValue.set(key, value);
        this.valueToKey.set(value, key);
    }
    getByKey(key) {
        return this.keyToValue.get(key);
    }
    getByValue(value) {
        return this.valueToKey.get(value);
    }
    clear() {
        this.keyToValue.clear();
        this.valueToKey.clear();
    }
} //# sourceMappingURL=double-indexed-kv.js.map
}),
"[project]/node_modules/superjson/dist/registry.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Registry",
    ()=>Registry
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$double$2d$indexed$2d$kv$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/superjson/dist/double-indexed-kv.js [app-route] (ecmascript)");
;
class Registry {
    constructor(generateIdentifier){
        this.generateIdentifier = generateIdentifier;
        this.kv = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$double$2d$indexed$2d$kv$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DoubleIndexedKV"]();
    }
    register(value, identifier) {
        if (this.kv.getByValue(value)) {
            return;
        }
        if (!identifier) {
            identifier = this.generateIdentifier(value);
        }
        this.kv.set(identifier, value);
    }
    clear() {
        this.kv.clear();
    }
    getIdentifier(value) {
        return this.kv.getByValue(value);
    }
    getValue(identifier) {
        return this.kv.getByKey(identifier);
    }
} //# sourceMappingURL=registry.js.map
}),
"[project]/node_modules/superjson/dist/class-registry.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ClassRegistry",
    ()=>ClassRegistry
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$registry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/superjson/dist/registry.js [app-route] (ecmascript)");
;
class ClassRegistry extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$registry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Registry"] {
    constructor(){
        super((c)=>c.name);
        this.classToAllowedProps = new Map();
    }
    register(value, options) {
        if (typeof options === 'object') {
            if (options.allowProps) {
                this.classToAllowedProps.set(value, options.allowProps);
            }
            super.register(value, options.identifier);
        } else {
            super.register(value, options);
        }
    }
    getAllowedProps(value) {
        return this.classToAllowedProps.get(value);
    }
} //# sourceMappingURL=class-registry.js.map
}),
"[project]/node_modules/superjson/dist/util.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "find",
    ()=>find,
    "findArr",
    ()=>findArr,
    "forEach",
    ()=>forEach,
    "includes",
    ()=>includes
]);
function valuesOfObj(record) {
    if ('values' in Object) {
        // eslint-disable-next-line es5/no-es6-methods
        return Object.values(record);
    }
    const values = [];
    // eslint-disable-next-line no-restricted-syntax
    for(const key in record){
        if (record.hasOwnProperty(key)) {
            values.push(record[key]);
        }
    }
    return values;
}
function find(record, predicate) {
    const values = valuesOfObj(record);
    if ('find' in values) {
        // eslint-disable-next-line es5/no-es6-methods
        return values.find(predicate);
    }
    const valuesNotNever = values;
    for(let i = 0; i < valuesNotNever.length; i++){
        const value = valuesNotNever[i];
        if (predicate(value)) {
            return value;
        }
    }
    return undefined;
}
function forEach(record, run) {
    Object.entries(record).forEach(([key, value])=>run(value, key));
}
function includes(arr, value) {
    return arr.indexOf(value) !== -1;
}
function findArr(record, predicate) {
    for(let i = 0; i < record.length; i++){
        const value = record[i];
        if (predicate(value)) {
            return value;
        }
    }
    return undefined;
} //# sourceMappingURL=util.js.map
}),
"[project]/node_modules/superjson/dist/custom-transformer-registry.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CustomTransformerRegistry",
    ()=>CustomTransformerRegistry
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$util$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/superjson/dist/util.js [app-route] (ecmascript)");
;
class CustomTransformerRegistry {
    constructor(){
        this.transfomers = {};
    }
    register(transformer) {
        this.transfomers[transformer.name] = transformer;
    }
    findApplicable(v) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$util$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["find"])(this.transfomers, (transformer)=>transformer.isApplicable(v));
    }
    findByName(name) {
        return this.transfomers[name];
    }
} //# sourceMappingURL=custom-transformer-registry.js.map
}),
"[project]/node_modules/superjson/dist/is.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isArray",
    ()=>isArray,
    "isBigint",
    ()=>isBigint,
    "isBoolean",
    ()=>isBoolean,
    "isDate",
    ()=>isDate,
    "isEmptyObject",
    ()=>isEmptyObject,
    "isError",
    ()=>isError,
    "isInfinite",
    ()=>isInfinite,
    "isMap",
    ()=>isMap,
    "isNaNValue",
    ()=>isNaNValue,
    "isNull",
    ()=>isNull,
    "isNumber",
    ()=>isNumber,
    "isPlainObject",
    ()=>isPlainObject,
    "isPrimitive",
    ()=>isPrimitive,
    "isRegExp",
    ()=>isRegExp,
    "isSet",
    ()=>isSet,
    "isString",
    ()=>isString,
    "isSymbol",
    ()=>isSymbol,
    "isTypedArray",
    ()=>isTypedArray,
    "isURL",
    ()=>isURL,
    "isUndefined",
    ()=>isUndefined
]);
const getType = (payload)=>Object.prototype.toString.call(payload).slice(8, -1);
const isUndefined = (payload)=>typeof payload === 'undefined';
const isNull = (payload)=>payload === null;
const isPlainObject = (payload)=>{
    if (typeof payload !== 'object' || payload === null) return false;
    if (payload === Object.prototype) return false;
    if (Object.getPrototypeOf(payload) === null) return true;
    return Object.getPrototypeOf(payload) === Object.prototype;
};
const isEmptyObject = (payload)=>isPlainObject(payload) && Object.keys(payload).length === 0;
const isArray = (payload)=>Array.isArray(payload);
const isString = (payload)=>typeof payload === 'string';
const isNumber = (payload)=>typeof payload === 'number' && !isNaN(payload);
const isBoolean = (payload)=>typeof payload === 'boolean';
const isRegExp = (payload)=>payload instanceof RegExp;
const isMap = (payload)=>payload instanceof Map;
const isSet = (payload)=>payload instanceof Set;
const isSymbol = (payload)=>getType(payload) === 'Symbol';
const isDate = (payload)=>payload instanceof Date && !isNaN(payload.valueOf());
const isError = (payload)=>payload instanceof Error;
const isNaNValue = (payload)=>typeof payload === 'number' && isNaN(payload);
const isPrimitive = (payload)=>isBoolean(payload) || isNull(payload) || isUndefined(payload) || isNumber(payload) || isString(payload) || isSymbol(payload);
const isBigint = (payload)=>typeof payload === 'bigint';
const isInfinite = (payload)=>payload === Infinity || payload === -Infinity;
const isTypedArray = (payload)=>ArrayBuffer.isView(payload) && !(payload instanceof DataView);
const isURL = (payload)=>payload instanceof URL; //# sourceMappingURL=is.js.map
}),
"[project]/node_modules/superjson/dist/pathstringifier.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "escapeKey",
    ()=>escapeKey,
    "parsePath",
    ()=>parsePath,
    "stringifyPath",
    ()=>stringifyPath
]);
const escapeKey = (key)=>key.replace(/\\/g, '\\\\').replace(/\./g, '\\.');
const stringifyPath = (path)=>path.map(String).map(escapeKey).join('.');
const parsePath = (string, legacyPaths)=>{
    const result = [];
    let segment = '';
    for(let i = 0; i < string.length; i++){
        let char = string.charAt(i);
        if (!legacyPaths && char === '\\') {
            const escaped = string.charAt(i + 1);
            if (escaped === '\\') {
                segment += '\\';
                i++;
                continue;
            } else if (escaped !== '.') {
                throw Error('invalid path');
            }
        }
        const isEscapedDot = char === '\\' && string.charAt(i + 1) === '.';
        if (isEscapedDot) {
            segment += '.';
            i++;
            continue;
        }
        const isEndOfSegment = char === '.';
        if (isEndOfSegment) {
            result.push(segment);
            segment = '';
            continue;
        }
        segment += char;
    }
    const lastSegment = segment;
    result.push(lastSegment);
    return result;
}; //# sourceMappingURL=pathstringifier.js.map
}),
"[project]/node_modules/superjson/dist/transformer.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isInstanceOfRegisteredClass",
    ()=>isInstanceOfRegisteredClass,
    "transformValue",
    ()=>transformValue,
    "untransformValue",
    ()=>untransformValue
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/superjson/dist/is.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$util$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/superjson/dist/util.js [app-route] (ecmascript)");
;
;
function simpleTransformation(isApplicable, annotation, transform, untransform) {
    return {
        isApplicable,
        annotation,
        transform,
        untransform
    };
}
const simpleRules = [
    simpleTransformation(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isUndefined"], 'undefined', ()=>null, ()=>undefined),
    simpleTransformation(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isBigint"], 'bigint', (v)=>v.toString(), (v)=>{
        if (typeof BigInt !== 'undefined') {
            return BigInt(v);
        }
        console.error('Please add a BigInt polyfill.');
        return v;
    }),
    simpleTransformation(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isDate"], 'Date', (v)=>v.toISOString(), (v)=>new Date(v)),
    simpleTransformation(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isError"], 'Error', (v, superJson)=>{
        const baseError = {
            name: v.name,
            message: v.message
        };
        if ('cause' in v) {
            baseError.cause = v.cause;
        }
        superJson.allowedErrorProps.forEach((prop)=>{
            baseError[prop] = v[prop];
        });
        return baseError;
    }, (v, superJson)=>{
        const e = new Error(v.message, {
            cause: v.cause
        });
        e.name = v.name;
        e.stack = v.stack;
        superJson.allowedErrorProps.forEach((prop)=>{
            e[prop] = v[prop];
        });
        return e;
    }),
    simpleTransformation(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isRegExp"], 'regexp', (v)=>'' + v, (regex)=>{
        const body = regex.slice(1, regex.lastIndexOf('/'));
        const flags = regex.slice(regex.lastIndexOf('/') + 1);
        return new RegExp(body, flags);
    }),
    simpleTransformation(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSet"], 'set', // (sets only exist in es6+)
    // eslint-disable-next-line es5/no-es6-methods
    (v)=>[
            ...v.values()
        ], (v)=>new Set(v)),
    simpleTransformation(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isMap"], 'map', (v)=>[
            ...v.entries()
        ], (v)=>new Map(v)),
    simpleTransformation((v)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isNaNValue"])(v) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isInfinite"])(v), 'number', (v)=>{
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isNaNValue"])(v)) {
            return 'NaN';
        }
        if (v > 0) {
            return 'Infinity';
        } else {
            return '-Infinity';
        }
    }, Number),
    simpleTransformation((v)=>v === 0 && 1 / v === -Infinity, 'number', ()=>{
        return '-0';
    }, Number),
    simpleTransformation(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isURL"], 'URL', (v)=>v.toString(), (v)=>new URL(v))
];
function compositeTransformation(isApplicable, annotation, transform, untransform) {
    return {
        isApplicable,
        annotation,
        transform,
        untransform
    };
}
const symbolRule = compositeTransformation((s, superJson)=>{
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSymbol"])(s)) {
        const isRegistered = !!superJson.symbolRegistry.getIdentifier(s);
        return isRegistered;
    }
    return false;
}, (s, superJson)=>{
    const identifier = superJson.symbolRegistry.getIdentifier(s);
    return [
        'symbol',
        identifier
    ];
}, (v)=>v.description, (_, a, superJson)=>{
    const value = superJson.symbolRegistry.getValue(a[1]);
    if (!value) {
        throw new Error('Trying to deserialize unknown symbol');
    }
    return value;
});
const constructorToName = [
    Int8Array,
    Uint8Array,
    Int16Array,
    Uint16Array,
    Int32Array,
    Uint32Array,
    Float32Array,
    Float64Array,
    Uint8ClampedArray
].reduce((obj, ctor)=>{
    obj[ctor.name] = ctor;
    return obj;
}, {});
const typedArrayRule = compositeTransformation(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isTypedArray"], (v)=>[
        'typed-array',
        v.constructor.name
    ], (v)=>[
        ...v
    ], (v, a)=>{
    const ctor = constructorToName[a[1]];
    if (!ctor) {
        throw new Error('Trying to deserialize unknown typed array');
    }
    return new ctor(v);
});
function isInstanceOfRegisteredClass(potentialClass, superJson) {
    if (potentialClass?.constructor) {
        const isRegistered = !!superJson.classRegistry.getIdentifier(potentialClass.constructor);
        return isRegistered;
    }
    return false;
}
const classRule = compositeTransformation(isInstanceOfRegisteredClass, (clazz, superJson)=>{
    const identifier = superJson.classRegistry.getIdentifier(clazz.constructor);
    return [
        'class',
        identifier
    ];
}, (clazz, superJson)=>{
    const allowedProps = superJson.classRegistry.getAllowedProps(clazz.constructor);
    if (!allowedProps) {
        return {
            ...clazz
        };
    }
    const result = {};
    allowedProps.forEach((prop)=>{
        result[prop] = clazz[prop];
    });
    return result;
}, (v, a, superJson)=>{
    const clazz = superJson.classRegistry.getValue(a[1]);
    if (!clazz) {
        throw new Error(`Trying to deserialize unknown class '${a[1]}' - check https://github.com/blitz-js/superjson/issues/116#issuecomment-773996564`);
    }
    return Object.assign(Object.create(clazz.prototype), v);
});
const customRule = compositeTransformation((value, superJson)=>{
    return !!superJson.customTransformerRegistry.findApplicable(value);
}, (value, superJson)=>{
    const transformer = superJson.customTransformerRegistry.findApplicable(value);
    return [
        'custom',
        transformer.name
    ];
}, (value, superJson)=>{
    const transformer = superJson.customTransformerRegistry.findApplicable(value);
    return transformer.serialize(value);
}, (v, a, superJson)=>{
    const transformer = superJson.customTransformerRegistry.findByName(a[1]);
    if (!transformer) {
        throw new Error('Trying to deserialize unknown custom value');
    }
    return transformer.deserialize(v);
});
const compositeRules = [
    classRule,
    symbolRule,
    customRule,
    typedArrayRule
];
const transformValue = (value, superJson)=>{
    const applicableCompositeRule = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$util$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["findArr"])(compositeRules, (rule)=>rule.isApplicable(value, superJson));
    if (applicableCompositeRule) {
        return {
            value: applicableCompositeRule.transform(value, superJson),
            type: applicableCompositeRule.annotation(value, superJson)
        };
    }
    const applicableSimpleRule = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$util$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["findArr"])(simpleRules, (rule)=>rule.isApplicable(value, superJson));
    if (applicableSimpleRule) {
        return {
            value: applicableSimpleRule.transform(value, superJson),
            type: applicableSimpleRule.annotation
        };
    }
    return undefined;
};
const simpleRulesByAnnotation = {};
simpleRules.forEach((rule)=>{
    simpleRulesByAnnotation[rule.annotation] = rule;
});
const untransformValue = (json, type, superJson)=>{
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isArray"])(type)) {
        switch(type[0]){
            case 'symbol':
                return symbolRule.untransform(json, type, superJson);
            case 'class':
                return classRule.untransform(json, type, superJson);
            case 'custom':
                return customRule.untransform(json, type, superJson);
            case 'typed-array':
                return typedArrayRule.untransform(json, type, superJson);
            default:
                throw new Error('Unknown transformation: ' + type);
        }
    } else {
        const transformation = simpleRulesByAnnotation[type];
        if (!transformation) {
            throw new Error('Unknown transformation: ' + type);
        }
        return transformation.untransform(json, superJson);
    }
}; //# sourceMappingURL=transformer.js.map
}),
"[project]/node_modules/superjson/dist/accessDeep.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getDeep",
    ()=>getDeep,
    "setDeep",
    ()=>setDeep
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/superjson/dist/is.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$util$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/superjson/dist/util.js [app-route] (ecmascript)");
;
;
const getNthKey = (value, n)=>{
    if (n > value.size) throw new Error('index out of bounds');
    const keys = value.keys();
    while(n > 0){
        keys.next();
        n--;
    }
    return keys.next().value;
};
function validatePath(path) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$util$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["includes"])(path, '__proto__')) {
        throw new Error('__proto__ is not allowed as a property');
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$util$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["includes"])(path, 'prototype')) {
        throw new Error('prototype is not allowed as a property');
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$util$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["includes"])(path, 'constructor')) {
        throw new Error('constructor is not allowed as a property');
    }
}
const getDeep = (object, path)=>{
    validatePath(path);
    for(let i = 0; i < path.length; i++){
        const key = path[i];
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSet"])(object)) {
            object = getNthKey(object, +key);
        } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isMap"])(object)) {
            const row = +key;
            const type = +path[++i] === 0 ? 'key' : 'value';
            const keyOfRow = getNthKey(object, row);
            switch(type){
                case 'key':
                    object = keyOfRow;
                    break;
                case 'value':
                    object = object.get(keyOfRow);
                    break;
            }
        } else {
            object = object[key];
        }
    }
    return object;
};
const setDeep = (object, path, mapper)=>{
    validatePath(path);
    if (path.length === 0) {
        return mapper(object);
    }
    let parent = object;
    for(let i = 0; i < path.length - 1; i++){
        const key = path[i];
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isArray"])(parent)) {
            const index = +key;
            parent = parent[index];
        } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlainObject"])(parent)) {
            parent = parent[key];
        } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSet"])(parent)) {
            const row = +key;
            parent = getNthKey(parent, row);
        } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isMap"])(parent)) {
            const isEnd = i === path.length - 2;
            if (isEnd) {
                break;
            }
            const row = +key;
            const type = +path[++i] === 0 ? 'key' : 'value';
            const keyOfRow = getNthKey(parent, row);
            switch(type){
                case 'key':
                    parent = keyOfRow;
                    break;
                case 'value':
                    parent = parent.get(keyOfRow);
                    break;
            }
        }
    }
    const lastKey = path[path.length - 1];
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isArray"])(parent)) {
        parent[+lastKey] = mapper(parent[+lastKey]);
    } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlainObject"])(parent)) {
        parent[lastKey] = mapper(parent[lastKey]);
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSet"])(parent)) {
        const oldValue = getNthKey(parent, +lastKey);
        const newValue = mapper(oldValue);
        if (oldValue !== newValue) {
            parent.delete(oldValue);
            parent.add(newValue);
        }
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isMap"])(parent)) {
        const row = +path[path.length - 2];
        const keyToRow = getNthKey(parent, row);
        const type = +lastKey === 0 ? 'key' : 'value';
        switch(type){
            case 'key':
                {
                    const newKey = mapper(keyToRow);
                    parent.set(newKey, parent.get(keyToRow));
                    if (newKey !== keyToRow) {
                        parent.delete(keyToRow);
                    }
                    break;
                }
            case 'value':
                {
                    parent.set(keyToRow, mapper(parent.get(keyToRow)));
                    break;
                }
        }
    }
    return object;
}; //# sourceMappingURL=accessDeep.js.map
}),
"[project]/node_modules/superjson/dist/plainer.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "applyReferentialEqualityAnnotations",
    ()=>applyReferentialEqualityAnnotations,
    "applyValueAnnotations",
    ()=>applyValueAnnotations,
    "generateReferentialEqualityAnnotations",
    ()=>generateReferentialEqualityAnnotations,
    "walker",
    ()=>walker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/superjson/dist/is.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$pathstringifier$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/superjson/dist/pathstringifier.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$transformer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/superjson/dist/transformer.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$util$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/superjson/dist/util.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$accessDeep$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/superjson/dist/accessDeep.js [app-route] (ecmascript)");
;
;
;
;
;
;
const enableLegacyPaths = (version)=>version < 1;
function traverse(tree, walker, version, origin = []) {
    if (!tree) {
        return;
    }
    const legacyPaths = enableLegacyPaths(version);
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isArray"])(tree)) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$util$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["forEach"])(tree, (subtree, key)=>traverse(subtree, walker, version, [
                ...origin,
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$pathstringifier$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parsePath"])(key, legacyPaths)
            ]));
        return;
    }
    const [nodeValue, children] = tree;
    if (children) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$util$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["forEach"])(children, (child, key)=>{
            traverse(child, walker, version, [
                ...origin,
                ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$pathstringifier$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parsePath"])(key, legacyPaths)
            ]);
        });
    }
    walker(nodeValue, origin);
}
function applyValueAnnotations(plain, annotations, version, superJson) {
    traverse(annotations, (type, path)=>{
        plain = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$accessDeep$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["setDeep"])(plain, path, (v)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$transformer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["untransformValue"])(v, type, superJson));
    }, version);
    return plain;
}
function applyReferentialEqualityAnnotations(plain, annotations, version) {
    const legacyPaths = enableLegacyPaths(version);
    function apply(identicalPaths, path) {
        const object = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$accessDeep$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDeep"])(plain, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$pathstringifier$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parsePath"])(path, legacyPaths));
        identicalPaths.map((path)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$pathstringifier$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parsePath"])(path, legacyPaths)).forEach((identicalObjectPath)=>{
            plain = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$accessDeep$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["setDeep"])(plain, identicalObjectPath, ()=>object);
        });
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isArray"])(annotations)) {
        const [root, other] = annotations;
        root.forEach((identicalPath)=>{
            plain = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$accessDeep$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["setDeep"])(plain, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$pathstringifier$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parsePath"])(identicalPath, legacyPaths), ()=>plain);
        });
        if (other) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$util$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["forEach"])(other, apply);
        }
    } else {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$util$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["forEach"])(annotations, apply);
    }
    return plain;
}
const isDeep = (object, superJson)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlainObject"])(object) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isArray"])(object) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isMap"])(object) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isSet"])(object) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isError"])(object) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$transformer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isInstanceOfRegisteredClass"])(object, superJson);
function addIdentity(object, path, identities) {
    const existingSet = identities.get(object);
    if (existingSet) {
        existingSet.push(path);
    } else {
        identities.set(object, [
            path
        ]);
    }
}
function generateReferentialEqualityAnnotations(identitites, dedupe) {
    const result = {};
    let rootEqualityPaths = undefined;
    identitites.forEach((paths)=>{
        if (paths.length <= 1) {
            return;
        }
        // if we're not deduping, all of these objects continue existing.
        // putting the shortest path first makes it easier to parse for humans
        // if we're deduping though, only the first entry will still exist, so we can't do this optimisation.
        if (!dedupe) {
            paths = paths.map((path)=>path.map(String)).sort((a, b)=>a.length - b.length);
        }
        const [representativePath, ...identicalPaths] = paths;
        if (representativePath.length === 0) {
            rootEqualityPaths = identicalPaths.map(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$pathstringifier$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stringifyPath"]);
        } else {
            result[(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$pathstringifier$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stringifyPath"])(representativePath)] = identicalPaths.map(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$pathstringifier$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stringifyPath"]);
        }
    });
    if (rootEqualityPaths) {
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isEmptyObject"])(result)) {
            return [
                rootEqualityPaths
            ];
        } else {
            return [
                rootEqualityPaths,
                result
            ];
        }
    } else {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isEmptyObject"])(result) ? undefined : result;
    }
}
const walker = (object, identities, superJson, dedupe, path = [], objectsInThisPath = [], seenObjects = new Map())=>{
    const primitive = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPrimitive"])(object);
    if (!primitive) {
        addIdentity(object, path, identities);
        const seen = seenObjects.get(object);
        if (seen) {
            // short-circuit result if we've seen this object before
            return dedupe ? {
                transformedValue: null
            } : seen;
        }
    }
    if (!isDeep(object, superJson)) {
        const transformed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$transformer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["transformValue"])(object, superJson);
        const result = transformed ? {
            transformedValue: transformed.value,
            annotations: [
                transformed.type
            ]
        } : {
            transformedValue: object
        };
        if (!primitive) {
            seenObjects.set(object, result);
        }
        return result;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$util$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["includes"])(objectsInThisPath, object)) {
        // prevent circular references
        return {
            transformedValue: null
        };
    }
    const transformationResult = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$transformer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["transformValue"])(object, superJson);
    const transformed = transformationResult?.value ?? object;
    const transformedValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isArray"])(transformed) ? [] : {};
    const innerAnnotations = {};
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$util$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["forEach"])(transformed, (value, index)=>{
        if (index === '__proto__' || index === 'constructor' || index === 'prototype') {
            throw new Error(`Detected property ${index}. This is a prototype pollution risk, please remove it from your object.`);
        }
        const recursiveResult = walker(value, identities, superJson, dedupe, [
            ...path,
            index
        ], [
            ...objectsInThisPath,
            object
        ], seenObjects);
        transformedValue[index] = recursiveResult.transformedValue;
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isArray"])(recursiveResult.annotations)) {
            innerAnnotations[(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$pathstringifier$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeKey"])(index)] = recursiveResult.annotations;
        } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlainObject"])(recursiveResult.annotations)) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$util$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["forEach"])(recursiveResult.annotations, (tree, key)=>{
                innerAnnotations[(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$pathstringifier$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeKey"])(index) + '.' + key] = tree;
            });
        }
    });
    const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$is$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isEmptyObject"])(innerAnnotations) ? {
        transformedValue,
        annotations: !!transformationResult ? [
            transformationResult.type
        ] : undefined
    } : {
        transformedValue,
        annotations: !!transformationResult ? [
            transformationResult.type,
            innerAnnotations
        ] : innerAnnotations
    };
    if (!primitive) {
        seenObjects.set(object, result);
    }
    return result;
}; //# sourceMappingURL=plainer.js.map
}),
"[project]/node_modules/superjson/dist/index.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SuperJSON",
    ()=>SuperJSON,
    "allowErrorProps",
    ()=>allowErrorProps,
    "default",
    ()=>__TURBOPACK__default__export__,
    "deserialize",
    ()=>deserialize,
    "parse",
    ()=>parse,
    "registerClass",
    ()=>registerClass,
    "registerCustom",
    ()=>registerCustom,
    "registerSymbol",
    ()=>registerSymbol,
    "serialize",
    ()=>serialize,
    "stringify",
    ()=>stringify
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$class$2d$registry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/superjson/dist/class-registry.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$registry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/superjson/dist/registry.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$custom$2d$transformer$2d$registry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/superjson/dist/custom-transformer-registry.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$plainer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/superjson/dist/plainer.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$copy$2d$anything$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/copy-anything/dist/index.js [app-route] (ecmascript)");
;
;
;
;
;
class SuperJSON {
    /**
     * @param dedupeReferentialEqualities  If true, SuperJSON will make sure only one instance of referentially equal objects are serialized and the rest are replaced with `null`.
     */ constructor({ dedupe = false } = {}){
        this.classRegistry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$class$2d$registry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ClassRegistry"]();
        this.symbolRegistry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$registry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Registry"]((s)=>s.description ?? '');
        this.customTransformerRegistry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$custom$2d$transformer$2d$registry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CustomTransformerRegistry"]();
        this.allowedErrorProps = [];
        this.dedupe = dedupe;
    }
    serialize(object) {
        const identities = new Map();
        const output = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$plainer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["walker"])(object, identities, this, this.dedupe);
        const res = {
            json: output.transformedValue
        };
        if (output.annotations) {
            res.meta = {
                ...res.meta,
                values: output.annotations
            };
        }
        const equalityAnnotations = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$plainer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateReferentialEqualityAnnotations"])(identities, this.dedupe);
        if (equalityAnnotations) {
            res.meta = {
                ...res.meta,
                referentialEqualities: equalityAnnotations
            };
        }
        if (res.meta) res.meta.v = 1;
        return res;
    }
    deserialize(payload, options) {
        const { json, meta } = payload;
        let result = options?.inPlace ? json : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$copy$2d$anything$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["copy"])(json);
        if (meta?.values) {
            result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$plainer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["applyValueAnnotations"])(result, meta.values, meta.v ?? 0, this);
        }
        if (meta?.referentialEqualities) {
            result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$superjson$2f$dist$2f$plainer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["applyReferentialEqualityAnnotations"])(result, meta.referentialEqualities, meta.v ?? 0);
        }
        return result;
    }
    stringify(object) {
        return JSON.stringify(this.serialize(object));
    }
    parse(string) {
        return this.deserialize(JSON.parse(string), {
            inPlace: true
        });
    }
    registerClass(v, options) {
        this.classRegistry.register(v, options);
    }
    registerSymbol(v, identifier) {
        this.symbolRegistry.register(v, identifier);
    }
    registerCustom(transformer, name) {
        this.customTransformerRegistry.register({
            name,
            ...transformer
        });
    }
    allowErrorProps(...props) {
        this.allowedErrorProps.push(...props);
    }
}
SuperJSON.defaultInstance = new SuperJSON();
SuperJSON.serialize = SuperJSON.defaultInstance.serialize.bind(SuperJSON.defaultInstance);
SuperJSON.deserialize = SuperJSON.defaultInstance.deserialize.bind(SuperJSON.defaultInstance);
SuperJSON.stringify = SuperJSON.defaultInstance.stringify.bind(SuperJSON.defaultInstance);
SuperJSON.parse = SuperJSON.defaultInstance.parse.bind(SuperJSON.defaultInstance);
SuperJSON.registerClass = SuperJSON.defaultInstance.registerClass.bind(SuperJSON.defaultInstance);
SuperJSON.registerSymbol = SuperJSON.defaultInstance.registerSymbol.bind(SuperJSON.defaultInstance);
SuperJSON.registerCustom = SuperJSON.defaultInstance.registerCustom.bind(SuperJSON.defaultInstance);
SuperJSON.allowErrorProps = SuperJSON.defaultInstance.allowErrorProps.bind(SuperJSON.defaultInstance);
const __TURBOPACK__default__export__ = SuperJSON;
;
const serialize = SuperJSON.serialize;
const deserialize = SuperJSON.deserialize;
const stringify = SuperJSON.stringify;
const parse = SuperJSON.parse;
const registerClass = SuperJSON.registerClass;
const registerCustom = SuperJSON.registerCustom;
const registerSymbol = SuperJSON.registerSymbol;
const allowErrorProps = SuperJSON.allowErrorProps; //# sourceMappingURL=index.js.map
}),
"[project]/node_modules/is-what/dist/getType.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Returns the object type of the given payload */ __turbopack_context__.s([
    "getType",
    ()=>getType
]);
function getType(payload) {
    return Object.prototype.toString.call(payload).slice(8, -1);
}
}),
"[project]/node_modules/is-what/dist/isArray.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isArray",
    ()=>isArray
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$is$2d$what$2f$dist$2f$getType$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/is-what/dist/getType.js [app-route] (ecmascript)");
;
function isArray(payload) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$is$2d$what$2f$dist$2f$getType$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getType"])(payload) === 'Array';
}
}),
"[project]/node_modules/is-what/dist/isPlainObject.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isPlainObject",
    ()=>isPlainObject
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$is$2d$what$2f$dist$2f$getType$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/is-what/dist/getType.js [app-route] (ecmascript)");
;
function isPlainObject(payload) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$is$2d$what$2f$dist$2f$getType$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getType"])(payload) !== 'Object') return false;
    const prototype = Object.getPrototypeOf(payload);
    return !!prototype && prototype.constructor === Object && prototype === Object.prototype;
}
}),
"[project]/node_modules/copy-anything/dist/index.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "copy",
    ()=>copy
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$is$2d$what$2f$dist$2f$isArray$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/is-what/dist/isArray.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$is$2d$what$2f$dist$2f$isPlainObject$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/is-what/dist/isPlainObject.js [app-route] (ecmascript)");
;
function assignProp(carry, key, newVal, originalObject, includeNonenumerable) {
    const propType = ({}).propertyIsEnumerable.call(originalObject, key) ? 'enumerable' : 'nonenumerable';
    if (propType === 'enumerable') carry[key] = newVal;
    if (includeNonenumerable && propType === 'nonenumerable') {
        Object.defineProperty(carry, key, {
            value: newVal,
            enumerable: false,
            writable: true,
            configurable: true
        });
    }
}
function copy(target, options = {}) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$is$2d$what$2f$dist$2f$isArray$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isArray"])(target)) {
        return target.map((item)=>copy(item, options));
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$is$2d$what$2f$dist$2f$isPlainObject$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isPlainObject"])(target)) {
        return target;
    }
    const props = Object.getOwnPropertyNames(target);
    const symbols = Object.getOwnPropertySymbols(target);
    return [
        ...props,
        ...symbols
    ].reduce((carry, key)=>{
        // Skip __proto__ properties to prevent prototype pollution
        if (key === '__proto__') return carry;
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$is$2d$what$2f$dist$2f$isArray$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isArray"])(options.props) && !options.props.includes(key)) {
            return carry;
        }
        const val = target[key];
        const newVal = copy(val, options);
        assignProp(carry, key, newVal, target, options.nonenumerable);
        return carry;
    }, {});
}
}),
"[project]/node_modules/@microsoft/fetch-event-source/lib/esm/parse.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getBytes",
    ()=>getBytes,
    "getLines",
    ()=>getLines,
    "getMessages",
    ()=>getMessages
]);
async function getBytes(stream, onChunk) {
    const reader = stream.getReader();
    let result;
    while(!(result = await reader.read()).done){
        onChunk(result.value);
    }
}
function getLines(onLine) {
    let buffer;
    let position;
    let fieldLength;
    let discardTrailingNewline = false;
    return function onChunk(arr) {
        if (buffer === undefined) {
            buffer = arr;
            position = 0;
            fieldLength = -1;
        } else {
            buffer = concat(buffer, arr);
        }
        const bufLength = buffer.length;
        let lineStart = 0;
        while(position < bufLength){
            if (discardTrailingNewline) {
                if (buffer[position] === 10) {
                    lineStart = ++position;
                }
                discardTrailingNewline = false;
            }
            let lineEnd = -1;
            for(; position < bufLength && lineEnd === -1; ++position){
                switch(buffer[position]){
                    case 58:
                        if (fieldLength === -1) {
                            fieldLength = position - lineStart;
                        }
                        break;
                    case 13:
                        discardTrailingNewline = true;
                    case 10:
                        lineEnd = position;
                        break;
                }
            }
            if (lineEnd === -1) {
                break;
            }
            onLine(buffer.subarray(lineStart, lineEnd), fieldLength);
            lineStart = position;
            fieldLength = -1;
        }
        if (lineStart === bufLength) {
            buffer = undefined;
        } else if (lineStart !== 0) {
            buffer = buffer.subarray(lineStart);
            position -= lineStart;
        }
    };
}
function getMessages(onId, onRetry, onMessage) {
    let message = newMessage();
    const decoder = new TextDecoder();
    return function onLine(line, fieldLength) {
        if (line.length === 0) {
            onMessage === null || onMessage === void 0 ? void 0 : onMessage(message);
            message = newMessage();
        } else if (fieldLength > 0) {
            const field = decoder.decode(line.subarray(0, fieldLength));
            const valueOffset = fieldLength + (line[fieldLength + 1] === 32 ? 2 : 1);
            const value = decoder.decode(line.subarray(valueOffset));
            switch(field){
                case 'data':
                    message.data = message.data ? message.data + '\n' + value : value;
                    break;
                case 'event':
                    message.event = value;
                    break;
                case 'id':
                    onId(message.id = value);
                    break;
                case 'retry':
                    const retry = parseInt(value, 10);
                    if (!isNaN(retry)) {
                        onRetry(message.retry = retry);
                    }
                    break;
            }
        }
    };
}
function concat(a, b) {
    const res = new Uint8Array(a.length + b.length);
    res.set(a);
    res.set(b, a.length);
    return res;
}
function newMessage() {
    return {
        data: '',
        event: '',
        id: '',
        retry: undefined
    };
} //# sourceMappingURL=parse.js.map
}),
"[project]/node_modules/@microsoft/fetch-event-source/lib/esm/fetch.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EventStreamContentType",
    ()=>EventStreamContentType,
    "fetchEventSource",
    ()=>fetchEventSource
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$microsoft$2f$fetch$2d$event$2d$source$2f$lib$2f$esm$2f$parse$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@microsoft/fetch-event-source/lib/esm/parse.js [app-route] (ecmascript)");
var __rest = ("TURBOPACK compile-time value", void 0) && ("TURBOPACK compile-time value", void 0).__rest || function(s, e) {
    var t = {};
    for(var p in s)if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function") for(var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++){
        if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
    }
    return t;
};
;
const EventStreamContentType = 'text/event-stream';
const DefaultRetryInterval = 1000;
const LastEventId = 'last-event-id';
function fetchEventSource(input, _a) {
    var { signal: inputSignal, headers: inputHeaders, onopen: inputOnOpen, onmessage, onclose, onerror, openWhenHidden, fetch: inputFetch } = _a, rest = __rest(_a, [
        "signal",
        "headers",
        "onopen",
        "onmessage",
        "onclose",
        "onerror",
        "openWhenHidden",
        "fetch"
    ]);
    return new Promise((resolve, reject)=>{
        const headers = Object.assign({}, inputHeaders);
        if (!headers.accept) {
            headers.accept = EventStreamContentType;
        }
        let curRequestController;
        function onVisibilityChange() {
            curRequestController.abort();
            if (!document.hidden) {
                create();
            }
        }
        if (!openWhenHidden) {
            document.addEventListener('visibilitychange', onVisibilityChange);
        }
        let retryInterval = DefaultRetryInterval;
        let retryTimer = 0;
        function dispose() {
            document.removeEventListener('visibilitychange', onVisibilityChange);
            window.clearTimeout(retryTimer);
            curRequestController.abort();
        }
        inputSignal === null || inputSignal === void 0 ? void 0 : inputSignal.addEventListener('abort', ()=>{
            dispose();
            resolve();
        });
        const fetch = inputFetch !== null && inputFetch !== void 0 ? inputFetch : window.fetch;
        const onopen = inputOnOpen !== null && inputOnOpen !== void 0 ? inputOnOpen : defaultOnOpen;
        async function create() {
            var _a;
            curRequestController = new AbortController();
            try {
                const response = await fetch(input, Object.assign(Object.assign({}, rest), {
                    headers,
                    signal: curRequestController.signal
                }));
                await onopen(response);
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$microsoft$2f$fetch$2d$event$2d$source$2f$lib$2f$esm$2f$parse$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getBytes"])(response.body, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$microsoft$2f$fetch$2d$event$2d$source$2f$lib$2f$esm$2f$parse$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getLines"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$microsoft$2f$fetch$2d$event$2d$source$2f$lib$2f$esm$2f$parse$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getMessages"])((id)=>{
                    if (id) {
                        headers[LastEventId] = id;
                    } else {
                        delete headers[LastEventId];
                    }
                }, (retry)=>{
                    retryInterval = retry;
                }, onmessage)));
                onclose === null || onclose === void 0 ? void 0 : onclose();
                dispose();
                resolve();
            } catch (err) {
                if (!curRequestController.signal.aborted) {
                    try {
                        const interval = (_a = onerror === null || onerror === void 0 ? void 0 : onerror(err)) !== null && _a !== void 0 ? _a : retryInterval;
                        window.clearTimeout(retryTimer);
                        retryTimer = window.setTimeout(create, interval);
                    } catch (innerErr) {
                        dispose();
                        reject(innerErr);
                    }
                }
            }
        }
        create();
    });
}
function defaultOnOpen(response) {
    const contentType = response.headers.get('content-type');
    if (!(contentType === null || contentType === void 0 ? void 0 : contentType.startsWith(EventStreamContentType))) {
        throw new Error(`Expected content-type to be ${EventStreamContentType}, Actual: ${contentType}`);
    }
} //# sourceMappingURL=fetch.js.map
}),
"[project]/node_modules/@electric-sql/client/dist/index.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BackoffDefaults",
    ()=>BackoffDefaults,
    "ELECTRIC_PROTOCOL_QUERY_PARAMS",
    ()=>ELECTRIC_PROTOCOL_QUERY_PARAMS,
    "FetchError",
    ()=>FetchError,
    "Shape",
    ()=>Shape,
    "ShapeStream",
    ()=>ShapeStream,
    "isChangeMessage",
    ()=>isChangeMessage,
    "isControlMessage",
    ()=>isControlMessage,
    "isVisibleInSnapshot",
    ()=>isVisibleInSnapshot,
    "resolveValue",
    ()=>resolveValue
]);
// src/client.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$microsoft$2f$fetch$2d$event$2d$source$2f$lib$2f$esm$2f$fetch$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@microsoft/fetch-event-source/lib/esm/fetch.js [app-route] (ecmascript)");
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __typeError = (msg)=>{
    throw TypeError(msg);
};
var __defNormalProp = (obj, key, value1)=>key in obj ? __defProp(obj, key, {
        enumerable: true,
        configurable: true,
        writable: true,
        value: value1
    }) : obj[key] = value1;
var __spreadValues = (a, b)=>{
    for(var prop in b || (b = {}))if (__hasOwnProp.call(b, prop)) __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols) for (var prop of __getOwnPropSymbols(b)){
        if (__propIsEnum.call(b, prop)) __defNormalProp(a, prop, b[prop]);
    }
    return a;
};
var __spreadProps = (a, b)=>__defProps(a, __getOwnPropDescs(b));
var __objRest = (source, exclude)=>{
    var target = {};
    for(var prop in source)if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0) target[prop] = source[prop];
    if (source != null && __getOwnPropSymbols) for (var prop of __getOwnPropSymbols(source)){
        if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop)) target[prop] = source[prop];
    }
    return target;
};
var __accessCheck = (obj, member, msg)=>member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter)=>(__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value1)=>member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value1);
var __privateSet = (obj, member, value1, setter)=>(__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value1) : member.set(obj, value1), value1);
var __privateMethod = (obj, member, method)=>(__accessCheck(obj, member, "access private method"), method);
var __privateWrapper = (obj, member, setter, getter)=>({
        set _ (value){
            __privateSet(obj, member, value, setter);
        },
        get _ () {
            return __privateGet(obj, member, getter);
        }
    });
var __async = (__this, __arguments, generator)=>{
    return new Promise((resolve, reject)=>{
        var fulfilled = (value1)=>{
            try {
                step(generator.next(value1));
            } catch (e) {
                reject(e);
            }
        };
        var rejected = (value1)=>{
            try {
                step(generator.throw(value1));
            } catch (e) {
                reject(e);
            }
        };
        var step = (x)=>x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
        step((generator = generator.apply(__this, __arguments)).next());
    });
};
// src/error.ts
var FetchError = class _FetchError extends Error {
    constructor(status, text, json, headers, url, message){
        super(message || `HTTP Error ${status} at ${url}: ${text != null ? text : JSON.stringify(json)}`);
        this.url = url;
        this.name = `FetchError`;
        this.status = status;
        this.text = text;
        this.json = json;
        this.headers = headers;
    }
    static fromResponse(response, url) {
        return __async(this, null, function*() {
            const status = response.status;
            const headers = Object.fromEntries([
                ...response.headers.entries()
            ]);
            let text = void 0;
            let json = void 0;
            const contentType = response.headers.get(`content-type`);
            if (!response.bodyUsed) {
                if (contentType && contentType.includes(`application/json`)) {
                    json = yield response.json();
                } else {
                    text = yield response.text();
                }
            }
            return new _FetchError(status, text, json, headers, url);
        });
    }
};
var FetchBackoffAbortError = class extends Error {
    constructor(){
        super(`Fetch with backoff aborted`);
        this.name = `FetchBackoffAbortError`;
    }
};
var MissingShapeUrlError = class extends Error {
    constructor(){
        super(`Invalid shape options: missing required url parameter`);
        this.name = `MissingShapeUrlError`;
    }
};
var InvalidSignalError = class extends Error {
    constructor(){
        super(`Invalid signal option. It must be an instance of AbortSignal.`);
        this.name = `InvalidSignalError`;
    }
};
var MissingShapeHandleError = class extends Error {
    constructor(){
        super(`shapeHandle is required if this isn't an initial fetch (i.e. offset > -1)`);
        this.name = `MissingShapeHandleError`;
    }
};
var ReservedParamError = class extends Error {
    constructor(reservedParams){
        super(`Cannot use reserved Electric parameter names in custom params: ${reservedParams.join(`, `)}`);
        this.name = `ReservedParamError`;
    }
};
var ParserNullValueError = class extends Error {
    constructor(columnName){
        super(`Column "${columnName != null ? columnName : `unknown`}" does not allow NULL values`);
        this.name = `ParserNullValueError`;
    }
};
var MissingHeadersError = class extends Error {
    constructor(url, missingHeaders){
        let msg = `The response for the shape request to ${url} didn't include the following required headers:
`;
        missingHeaders.forEach((h)=>{
            msg += `- ${h}
`;
        });
        msg += `
This is often due to a proxy not setting CORS correctly so that all Electric headers can be read by the client.`;
        msg += `
For more information visit the troubleshooting guide: /docs/guides/troubleshooting/missing-headers`;
        super(msg);
    }
};
// src/parser.ts
var parseNumber = (value1)=>Number(value1);
var parseBool = (value1)=>value1 === `true` || value1 === `t`;
var parseBigInt = (value1)=>BigInt(value1);
var parseJson = (value1)=>JSON.parse(value1);
var identityParser = (v)=>v;
var defaultParser = {
    int2: parseNumber,
    int4: parseNumber,
    int8: parseBigInt,
    bool: parseBool,
    float4: parseNumber,
    float8: parseNumber,
    json: parseJson,
    jsonb: parseJson
};
function pgArrayParser(value1, parser) {
    let i = 0;
    let char = null;
    let str = ``;
    let quoted = false;
    let last = 0;
    let p = void 0;
    function extractValue(x, start, end) {
        let val = x.slice(start, end);
        val = val === `NULL` ? null : val;
        return parser ? parser(val) : val;
    }
    function loop(x) {
        const xs = [];
        for(; i < x.length; i++){
            char = x[i];
            if (quoted) {
                if (char === `\\`) {
                    str += x[++i];
                } else if (char === `"`) {
                    xs.push(parser ? parser(str) : str);
                    str = ``;
                    quoted = x[i + 1] === `"`;
                    last = i + 2;
                } else {
                    str += char;
                }
            } else if (char === `"`) {
                quoted = true;
            } else if (char === `{`) {
                last = ++i;
                xs.push(loop(x));
            } else if (char === `}`) {
                quoted = false;
                last < i && xs.push(extractValue(x, last, i));
                last = i + 1;
                break;
            } else if (char === `,` && p !== `}` && p !== `"`) {
                xs.push(extractValue(x, last, i));
                last = i + 1;
            }
            p = char;
        }
        last < i && xs.push(xs.push(extractValue(x, last, i + 1)));
        return xs;
    }
    return loop(value1)[0];
}
var MessageParser = class {
    constructor(parser, transformer){
        this.parser = __spreadValues(__spreadValues({}, defaultParser), parser);
        this.transformer = transformer;
    }
    parse(messages, schema) {
        return JSON.parse(messages, (key, value1)=>{
            if ((key === `value` || key === `old_value`) && typeof value1 === `object` && value1 !== null) {
                const row = value1;
                Object.keys(row).forEach((key2)=>{
                    row[key2] = this.parseRow(key2, row[key2], schema);
                });
                if (this.transformer) value1 = this.transformer(value1);
            }
            return value1;
        });
    }
    // Parses the message values using the provided parser based on the schema information
    parseRow(key, value1, schema) {
        var _b;
        const columnInfo = schema[key];
        if (!columnInfo) {
            return value1;
        }
        const _a = columnInfo, { type: typ, dims: dimensions } = _a, additionalInfo = __objRest(_a, [
            "type",
            "dims"
        ]);
        const typeParser = (_b = this.parser[typ]) != null ? _b : identityParser;
        const parser = makeNullableParser(typeParser, columnInfo, key);
        if (dimensions && dimensions > 0) {
            const nullablePgArrayParser = makeNullableParser((value2, _)=>pgArrayParser(value2, parser), columnInfo, key);
            return nullablePgArrayParser(value1);
        }
        return parser(value1, additionalInfo);
    }
};
function makeNullableParser(parser, columnInfo, columnName) {
    var _a;
    const isNullable = !((_a = columnInfo.not_null) != null ? _a : false);
    return (value1)=>{
        if (value1 === null) {
            if (!isNullable) {
                throw new ParserNullValueError(columnName != null ? columnName : `unknown`);
            }
            return null;
        }
        return parser(value1, columnInfo);
    };
}
// src/helpers.ts
function isChangeMessage(message) {
    return `key` in message;
}
function isControlMessage(message) {
    return !isChangeMessage(message);
}
function isUpToDateMessage(message) {
    return isControlMessage(message) && message.headers.control === `up-to-date`;
}
function getOffset(message) {
    const lsn = message.headers.global_last_seen_lsn;
    if (!lsn) {
        return;
    }
    return `${lsn}_0`;
}
function isVisibleInSnapshot(txid, snapshot) {
    const xid = BigInt(txid);
    const xmin = BigInt(snapshot.xmin);
    const xmax = BigInt(snapshot.xmax);
    const xip = snapshot.xip_list.map(BigInt);
    return xid < xmin || xid < xmax && !xip.includes(xid);
}
// src/constants.ts
var LIVE_CACHE_BUSTER_HEADER = `electric-cursor`;
var SHAPE_HANDLE_HEADER = `electric-handle`;
var CHUNK_LAST_OFFSET_HEADER = `electric-offset`;
var SHAPE_SCHEMA_HEADER = `electric-schema`;
var CHUNK_UP_TO_DATE_HEADER = `electric-up-to-date`;
var COLUMNS_QUERY_PARAM = `columns`;
var LIVE_CACHE_BUSTER_QUERY_PARAM = `cursor`;
var EXPIRED_HANDLE_QUERY_PARAM = `expired_handle`;
var SHAPE_HANDLE_QUERY_PARAM = `handle`;
var LIVE_QUERY_PARAM = `live`;
var OFFSET_QUERY_PARAM = `offset`;
var TABLE_QUERY_PARAM = `table`;
var WHERE_QUERY_PARAM = `where`;
var REPLICA_PARAM = `replica`;
var WHERE_PARAMS_PARAM = `params`;
var EXPERIMENTAL_LIVE_SSE_QUERY_PARAM = `experimental_live_sse`;
var FORCE_DISCONNECT_AND_REFRESH = `force-disconnect-and-refresh`;
var PAUSE_STREAM = `pause-stream`;
var LOG_MODE_QUERY_PARAM = `log`;
var SUBSET_PARAM_WHERE = `subset__where`;
var SUBSET_PARAM_LIMIT = `subset__limit`;
var SUBSET_PARAM_OFFSET = `subset__offset`;
var SUBSET_PARAM_ORDER_BY = `subset__order_by`;
var SUBSET_PARAM_WHERE_PARAMS = `subset__params`;
var ELECTRIC_PROTOCOL_QUERY_PARAMS = [
    LIVE_QUERY_PARAM,
    SHAPE_HANDLE_QUERY_PARAM,
    OFFSET_QUERY_PARAM,
    LIVE_CACHE_BUSTER_QUERY_PARAM,
    EXPIRED_HANDLE_QUERY_PARAM,
    LOG_MODE_QUERY_PARAM,
    SUBSET_PARAM_WHERE,
    SUBSET_PARAM_LIMIT,
    SUBSET_PARAM_OFFSET,
    SUBSET_PARAM_ORDER_BY,
    SUBSET_PARAM_WHERE_PARAMS
];
// src/fetch.ts
var HTTP_RETRY_STATUS_CODES = [
    429
];
var BackoffDefaults = {
    initialDelay: 100,
    maxDelay: 1e4,
    multiplier: 1.3
};
function createFetchWithBackoff(fetchClient, backoffOptions = BackoffDefaults) {
    const { initialDelay, maxDelay, multiplier, debug = false, onFailedAttempt } = backoffOptions;
    return (...args)=>__async(this, null, function*() {
            var _a;
            const url = args[0];
            const options = args[1];
            let delay = initialDelay;
            let attempt = 0;
            while(true){
                try {
                    const result = yield fetchClient(...args);
                    if (result.ok) return result;
                    const err = yield FetchError.fromResponse(result, url.toString());
                    throw err;
                } catch (e) {
                    onFailedAttempt == null ? void 0 : onFailedAttempt();
                    if ((_a = options == null ? void 0 : options.signal) == null ? void 0 : _a.aborted) {
                        throw new FetchBackoffAbortError();
                    } else if (e instanceof FetchError && !HTTP_RETRY_STATUS_CODES.includes(e.status) && e.status >= 400 && e.status < 500) {
                        throw e;
                    } else {
                        yield new Promise((resolve)=>setTimeout(resolve, delay));
                        delay = Math.min(delay * multiplier, maxDelay);
                        if (debug) {
                            attempt++;
                            console.log(`Retry attempt #${attempt} after ${delay}ms`);
                        }
                    }
                }
            }
        });
}
var NO_BODY_STATUS_CODES = [
    201,
    204,
    205
];
function createFetchWithConsumedMessages(fetchClient) {
    return (...args)=>__async(this, null, function*() {
            const url = args[0];
            const res = yield fetchClient(...args);
            try {
                if (res.status < 200 || NO_BODY_STATUS_CODES.includes(res.status)) {
                    return res;
                }
                const text = yield res.text();
                return new Response(text, res);
            } catch (err) {
                throw new FetchError(res.status, void 0, void 0, Object.fromEntries([
                    ...res.headers.entries()
                ]), url.toString(), err instanceof Error ? err.message : typeof err === `string` ? err : `failed to read body`);
            }
        });
}
var ChunkPrefetchDefaults = {
    maxChunksToPrefetch: 2
};
function createFetchWithChunkBuffer(fetchClient, prefetchOptions = ChunkPrefetchDefaults) {
    const { maxChunksToPrefetch } = prefetchOptions;
    let prefetchQueue;
    const prefetchClient = (...args)=>__async(this, null, function*() {
            const url = args[0].toString();
            const prefetchedRequest = prefetchQueue == null ? void 0 : prefetchQueue.consume(...args);
            if (prefetchedRequest) {
                return prefetchedRequest;
            }
            prefetchQueue == null ? void 0 : prefetchQueue.abort();
            const response = yield fetchClient(...args);
            const nextUrl = getNextChunkUrl(url, response);
            if (nextUrl) {
                prefetchQueue = new PrefetchQueue({
                    fetchClient,
                    maxPrefetchedRequests: maxChunksToPrefetch,
                    url: nextUrl,
                    requestInit: args[1]
                });
            }
            return response;
        });
    return prefetchClient;
}
var requiredElectricResponseHeaders = [
    `electric-offset`,
    `electric-handle`
];
var requiredLiveResponseHeaders = [
    `electric-cursor`
];
var requiredNonLiveResponseHeaders = [
    `electric-schema`
];
function createFetchWithResponseHeadersCheck(fetchClient) {
    return (...args)=>__async(this, null, function*() {
            const response = yield fetchClient(...args);
            if (response.ok) {
                const headers = response.headers;
                const missingHeaders = [];
                const addMissingHeaders = (requiredHeaders)=>missingHeaders.push(...requiredHeaders.filter((h)=>!headers.has(h)));
                const input = args[0];
                const urlString = input.toString();
                const url = new URL(urlString);
                const isSnapshotRequest = [
                    SUBSET_PARAM_WHERE,
                    SUBSET_PARAM_WHERE_PARAMS,
                    SUBSET_PARAM_LIMIT,
                    SUBSET_PARAM_OFFSET,
                    SUBSET_PARAM_ORDER_BY
                ].some((p)=>url.searchParams.has(p));
                if (isSnapshotRequest) {
                    return response;
                }
                addMissingHeaders(requiredElectricResponseHeaders);
                if (url.searchParams.get(LIVE_QUERY_PARAM) === `true`) {
                    addMissingHeaders(requiredLiveResponseHeaders);
                }
                if (!url.searchParams.has(LIVE_QUERY_PARAM) || url.searchParams.get(LIVE_QUERY_PARAM) === `false`) {
                    addMissingHeaders(requiredNonLiveResponseHeaders);
                }
                if (missingHeaders.length > 0) {
                    throw new MissingHeadersError(urlString, missingHeaders);
                }
            }
            return response;
        });
}
var _fetchClient, _maxPrefetchedRequests, _prefetchQueue, _queueHeadUrl, _queueTailUrl, _PrefetchQueue_instances, prefetch_fn;
var PrefetchQueue = class {
    constructor(options){
        __privateAdd(this, _PrefetchQueue_instances);
        __privateAdd(this, _fetchClient);
        __privateAdd(this, _maxPrefetchedRequests);
        __privateAdd(this, _prefetchQueue, /* @__PURE__ */ new Map());
        __privateAdd(this, _queueHeadUrl);
        __privateAdd(this, _queueTailUrl);
        var _a;
        __privateSet(this, _fetchClient, (_a = options.fetchClient) != null ? _a : (...args)=>fetch(...args));
        __privateSet(this, _maxPrefetchedRequests, options.maxPrefetchedRequests);
        __privateSet(this, _queueHeadUrl, options.url.toString());
        __privateSet(this, _queueTailUrl, __privateGet(this, _queueHeadUrl));
        __privateMethod(this, _PrefetchQueue_instances, prefetch_fn).call(this, options.url, options.requestInit);
    }
    abort() {
        __privateGet(this, _prefetchQueue).forEach(([_, aborter])=>aborter.abort());
    }
    consume(...args) {
        var _a;
        const url = args[0].toString();
        const request = (_a = __privateGet(this, _prefetchQueue).get(url)) == null ? void 0 : _a[0];
        if (!request || url !== __privateGet(this, _queueHeadUrl)) return;
        __privateGet(this, _prefetchQueue).delete(url);
        request.then((response)=>{
            const nextUrl = getNextChunkUrl(url, response);
            __privateSet(this, _queueHeadUrl, nextUrl);
            if (__privateGet(this, _queueTailUrl) && !__privateGet(this, _prefetchQueue).has(__privateGet(this, _queueTailUrl))) {
                __privateMethod(this, _PrefetchQueue_instances, prefetch_fn).call(this, __privateGet(this, _queueTailUrl), args[1]);
            }
        }).catch(()=>{});
        return request;
    }
};
_fetchClient = new WeakMap();
_maxPrefetchedRequests = new WeakMap();
_prefetchQueue = new WeakMap();
_queueHeadUrl = new WeakMap();
_queueTailUrl = new WeakMap();
_PrefetchQueue_instances = new WeakSet();
prefetch_fn = function(...args) {
    var _a, _b;
    const url = args[0].toString();
    if (__privateGet(this, _prefetchQueue).size >= __privateGet(this, _maxPrefetchedRequests)) return;
    const aborter = new AbortController();
    try {
        const { signal, cleanup } = chainAborter(aborter, (_a = args[1]) == null ? void 0 : _a.signal);
        const request = __privateGet(this, _fetchClient).call(this, url, __spreadProps(__spreadValues({}, (_b = args[1]) != null ? _b : {}), {
            signal
        }));
        __privateGet(this, _prefetchQueue).set(url, [
            request,
            aborter
        ]);
        request.then((response)=>{
            if (!response.ok || aborter.signal.aborted) return;
            const nextUrl = getNextChunkUrl(url, response);
            if (!nextUrl || nextUrl === url) {
                __privateSet(this, _queueTailUrl, void 0);
                return;
            }
            __privateSet(this, _queueTailUrl, nextUrl);
            return __privateMethod(this, _PrefetchQueue_instances, prefetch_fn).call(this, nextUrl, args[1]);
        }).catch(()=>{}).finally(cleanup);
    } catch (_) {}
};
function getNextChunkUrl(url, res) {
    const shapeHandle = res.headers.get(SHAPE_HANDLE_HEADER);
    const lastOffset = res.headers.get(CHUNK_LAST_OFFSET_HEADER);
    const isUpToDate = res.headers.has(CHUNK_UP_TO_DATE_HEADER);
    if (!shapeHandle || !lastOffset || isUpToDate) return;
    const nextUrl = new URL(url);
    if (nextUrl.searchParams.has(LIVE_QUERY_PARAM)) return;
    nextUrl.searchParams.set(SHAPE_HANDLE_QUERY_PARAM, shapeHandle);
    nextUrl.searchParams.set(OFFSET_QUERY_PARAM, lastOffset);
    nextUrl.searchParams.sort();
    return nextUrl.toString();
}
function chainAborter(aborter, sourceSignal) {
    let cleanup = noop;
    if (!sourceSignal) {} else if (sourceSignal.aborted) {
        aborter.abort();
    } else {
        const abortParent = ()=>aborter.abort();
        sourceSignal.addEventListener(`abort`, abortParent, {
            once: true,
            signal: aborter.signal
        });
        cleanup = ()=>sourceSignal.removeEventListener(`abort`, abortParent);
    }
    return {
        signal: aborter.signal,
        cleanup
    };
}
function noop() {}
;
// src/expired-shapes-cache.ts
var ExpiredShapesCache = class {
    constructor(){
        this.data = {};
        this.max = 250;
        this.storageKey = `electric_expired_shapes`;
        this.load();
    }
    getExpiredHandle(shapeUrl) {
        const entry = this.data[shapeUrl];
        if (entry) {
            entry.lastUsed = Date.now();
            this.save();
            return entry.expiredHandle;
        }
        return null;
    }
    markExpired(shapeUrl, handle) {
        this.data[shapeUrl] = {
            expiredHandle: handle,
            lastUsed: Date.now()
        };
        const keys = Object.keys(this.data);
        if (keys.length > this.max) {
            const oldest = keys.reduce((min, k)=>this.data[k].lastUsed < this.data[min].lastUsed ? k : min);
            delete this.data[oldest];
        }
        this.save();
    }
    save() {
        if (typeof localStorage === `undefined`) return;
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.data));
        } catch (e) {}
    }
    load() {
        if (typeof localStorage === `undefined`) return;
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored) {
                this.data = JSON.parse(stored);
            }
        } catch (e) {
            this.data = {};
        }
    }
    clear() {
        this.data = {};
        this.save();
    }
};
var expiredShapesCache = new ExpiredShapesCache();
// src/snapshot-tracker.ts
var SnapshotTracker = class {
    constructor(){
        this.activeSnapshots = /* @__PURE__ */ new Map();
        this.xmaxSnapshots = /* @__PURE__ */ new Map();
        this.snapshotsByDatabaseLsn = /* @__PURE__ */ new Map();
    }
    /**
   * Add a new snapshot for tracking
   */ addSnapshot(metadata, keys) {
        var _a, _b, _c, _d;
        this.activeSnapshots.set(metadata.snapshot_mark, {
            xmin: BigInt(metadata.xmin),
            xmax: BigInt(metadata.xmax),
            xip_list: metadata.xip_list.map(BigInt),
            keys
        });
        const xmaxSet = (_b = (_a = this.xmaxSnapshots.get(BigInt(metadata.xmax))) == null ? void 0 : _a.add(metadata.snapshot_mark)) != null ? _b : /* @__PURE__ */ new Set([
            metadata.snapshot_mark
        ]);
        this.xmaxSnapshots.set(BigInt(metadata.xmax), xmaxSet);
        const databaseLsnSet = (_d = (_c = this.snapshotsByDatabaseLsn.get(BigInt(metadata.database_lsn))) == null ? void 0 : _c.add(metadata.snapshot_mark)) != null ? _d : /* @__PURE__ */ new Set([
            metadata.snapshot_mark
        ]);
        this.snapshotsByDatabaseLsn.set(BigInt(metadata.database_lsn), databaseLsnSet);
    }
    /**
   * Remove a snapshot from tracking
   */ removeSnapshot(snapshotMark) {
        this.activeSnapshots.delete(snapshotMark);
    }
    /**
   * Check if a change message should be filtered because its already in an active snapshot
   * Returns true if the message should be filtered out (not processed)
   */ shouldRejectMessage(message) {
        const txids = message.headers.txids || [];
        if (txids.length === 0) return false;
        const xid = Math.max(...txids);
        for (const [xmax, snapshots] of this.xmaxSnapshots.entries()){
            if (xid >= xmax) {
                for (const snapshot of snapshots){
                    this.removeSnapshot(snapshot);
                }
            }
        }
        return [
            ...this.activeSnapshots.values()
        ].some((x)=>x.keys.has(message.key) && isVisibleInSnapshot(xid, x));
    }
    lastSeenUpdate(newDatabaseLsn) {
        for (const [dbLsn, snapshots] of this.snapshotsByDatabaseLsn.entries()){
            if (dbLsn <= newDatabaseLsn) {
                for (const snapshot of snapshots){
                    this.removeSnapshot(snapshot);
                }
            }
        }
    }
};
// src/client.ts
var RESERVED_PARAMS = /* @__PURE__ */ new Set([
    LIVE_CACHE_BUSTER_QUERY_PARAM,
    SHAPE_HANDLE_QUERY_PARAM,
    LIVE_QUERY_PARAM,
    OFFSET_QUERY_PARAM
]);
function resolveValue(value1) {
    return __async(this, null, function*() {
        if (typeof value1 === `function`) {
            return value1();
        }
        return value1;
    });
}
function toInternalParams(params) {
    return __async(this, null, function*() {
        const entries = Object.entries(params);
        const resolvedEntries = yield Promise.all(entries.map((_0)=>__async(this, [
                _0
            ], function*([key, value1]) {
                if (value1 === void 0) return [
                    key,
                    void 0
                ];
                const resolvedValue = yield resolveValue(value1);
                return [
                    key,
                    Array.isArray(resolvedValue) ? resolvedValue.join(`,`) : resolvedValue
                ];
            })));
        return Object.fromEntries(resolvedEntries.filter(([_, value1])=>value1 !== void 0));
    });
}
function resolveHeaders(headers) {
    return __async(this, null, function*() {
        if (!headers) return {};
        const entries = Object.entries(headers);
        const resolvedEntries = yield Promise.all(entries.map((_0)=>__async(this, [
                _0
            ], function*([key, value1]) {
                return [
                    key,
                    (yield resolveValue(value1))
                ];
            })));
        return Object.fromEntries(resolvedEntries);
    });
}
function canonicalShapeKey(url) {
    const cleanUrl = new URL(url.origin + url.pathname);
    for (const [key, value1] of url.searchParams){
        if (!ELECTRIC_PROTOCOL_QUERY_PARAMS.includes(key)) {
            cleanUrl.searchParams.set(key, value1);
        }
    }
    cleanUrl.searchParams.sort();
    return cleanUrl.toString();
}
var _error, _fetchClient2, _sseFetchClient, _messageParser, _subscribers, _started, _state, _lastOffset, _liveCacheBuster, _lastSyncedAt, _isUpToDate, _isMidStream, _connected, _shapeHandle, _mode, _schema, _onError, _requestAbortController, _isRefreshing, _tickPromise, _tickPromiseResolver, _tickPromiseRejecter, _messageChain, _snapshotTracker, _activeSnapshotRequests, _midStreamPromise, _midStreamPromiseResolver, _ShapeStream_instances, start_fn, requestShape_fn, constructUrl_fn, createAbortListener_fn, onInitialResponse_fn, onMessages_fn, fetchShape_fn, requestShapeLongPoll_fn, requestShapeSSE_fn, pause_fn, resume_fn, nextTick_fn, waitForStreamEnd_fn, publish_fn, sendErrorToSubscribers_fn, subscribeToVisibilityChanges_fn, reset_fn, fetchSnapshot_fn;
var ShapeStream = class {
    constructor(options){
        __privateAdd(this, _ShapeStream_instances);
        __privateAdd(this, _error, null);
        __privateAdd(this, _fetchClient2);
        __privateAdd(this, _sseFetchClient);
        __privateAdd(this, _messageParser);
        __privateAdd(this, _subscribers, /* @__PURE__ */ new Map());
        __privateAdd(this, _started, false);
        __privateAdd(this, _state, `active`);
        __privateAdd(this, _lastOffset);
        __privateAdd(this, _liveCacheBuster);
        // Seconds since our Electric Epoch 😎
        __privateAdd(this, _lastSyncedAt);
        // unix time
        __privateAdd(this, _isUpToDate, false);
        __privateAdd(this, _isMidStream, true);
        __privateAdd(this, _connected, false);
        __privateAdd(this, _shapeHandle);
        __privateAdd(this, _mode);
        __privateAdd(this, _schema);
        __privateAdd(this, _onError);
        __privateAdd(this, _requestAbortController);
        __privateAdd(this, _isRefreshing, false);
        __privateAdd(this, _tickPromise);
        __privateAdd(this, _tickPromiseResolver);
        __privateAdd(this, _tickPromiseRejecter);
        __privateAdd(this, _messageChain, Promise.resolve([]));
        // promise chain for incoming messages
        __privateAdd(this, _snapshotTracker, new SnapshotTracker());
        __privateAdd(this, _activeSnapshotRequests, 0);
        // counter for concurrent snapshot requests
        __privateAdd(this, _midStreamPromise);
        __privateAdd(this, _midStreamPromiseResolver);
        var _a, _b, _c, _d;
        this.options = __spreadValues({
            subscribe: true
        }, options);
        validateOptions(this.options);
        __privateSet(this, _lastOffset, (_a = this.options.offset) != null ? _a : `-1`);
        __privateSet(this, _liveCacheBuster, ``);
        __privateSet(this, _shapeHandle, this.options.handle);
        __privateSet(this, _messageParser, new MessageParser(options.parser, options.transformer));
        __privateSet(this, _onError, this.options.onError);
        __privateSet(this, _mode, (_b = this.options.log) != null ? _b : `full`);
        const baseFetchClient = (_c = options.fetchClient) != null ? _c : (...args)=>fetch(...args);
        const backOffOpts = __spreadProps(__spreadValues({}, (_d = options.backoffOptions) != null ? _d : BackoffDefaults), {
            onFailedAttempt: ()=>{
                var _a2, _b2;
                __privateSet(this, _connected, false);
                (_b2 = (_a2 = options.backoffOptions) == null ? void 0 : _a2.onFailedAttempt) == null ? void 0 : _b2.call(_a2);
            }
        });
        const fetchWithBackoffClient = createFetchWithBackoff(baseFetchClient, backOffOpts);
        __privateSet(this, _sseFetchClient, createFetchWithResponseHeadersCheck(createFetchWithChunkBuffer(fetchWithBackoffClient)));
        __privateSet(this, _fetchClient2, createFetchWithConsumedMessages(__privateGet(this, _sseFetchClient)));
        __privateMethod(this, _ShapeStream_instances, subscribeToVisibilityChanges_fn).call(this);
    }
    get shapeHandle() {
        return __privateGet(this, _shapeHandle);
    }
    get error() {
        return __privateGet(this, _error);
    }
    get isUpToDate() {
        return __privateGet(this, _isUpToDate);
    }
    get lastOffset() {
        return __privateGet(this, _lastOffset);
    }
    get mode() {
        return __privateGet(this, _mode);
    }
    subscribe(callback, onError = ()=>{}) {
        const subscriptionId = Math.random();
        __privateGet(this, _subscribers).set(subscriptionId, [
            callback,
            onError
        ]);
        if (!__privateGet(this, _started)) __privateMethod(this, _ShapeStream_instances, start_fn).call(this);
        return ()=>{
            __privateGet(this, _subscribers).delete(subscriptionId);
        };
    }
    unsubscribeAll() {
        __privateGet(this, _subscribers).clear();
    }
    /** Unix time at which we last synced. Undefined when `isLoading` is true. */ lastSyncedAt() {
        return __privateGet(this, _lastSyncedAt);
    }
    /** Time elapsed since last sync (in ms). Infinity if we did not yet sync. */ lastSynced() {
        if (__privateGet(this, _lastSyncedAt) === void 0) return Infinity;
        return Date.now() - __privateGet(this, _lastSyncedAt);
    }
    /** Indicates if we are connected to the Electric sync service. */ isConnected() {
        return __privateGet(this, _connected);
    }
    /** True during initial fetch. False afterwise.  */ isLoading() {
        return !__privateGet(this, _isUpToDate);
    }
    hasStarted() {
        return __privateGet(this, _started);
    }
    isPaused() {
        return __privateGet(this, _state) === `paused`;
    }
    /**
   * Refreshes the shape stream.
   * This preemptively aborts any ongoing long poll and reconnects without
   * long polling, ensuring that the stream receives an up to date message with the
   * latest LSN from Postgres at that point in time.
   */ forceDisconnectAndRefresh() {
        return __async(this, null, function*() {
            var _a, _b;
            __privateSet(this, _isRefreshing, true);
            if (__privateGet(this, _isUpToDate) && !((_a = __privateGet(this, _requestAbortController)) == null ? void 0 : _a.signal.aborted)) {
                (_b = __privateGet(this, _requestAbortController)) == null ? void 0 : _b.abort(FORCE_DISCONNECT_AND_REFRESH);
            }
            yield __privateMethod(this, _ShapeStream_instances, nextTick_fn).call(this);
            __privateSet(this, _isRefreshing, false);
        });
    }
    /**
   * Request a snapshot for subset of data.
   *
   * Only available when mode is `changes_only`.
   * Returns the insertion point & the data, but more importantly injects the data
   * into the subscribed data stream. Returned value is unlikely to be useful for the caller,
   * unless the caller has complicated additional logic.
   *
   * Data will be injected in a way that's also tracking further incoming changes, and it'll
   * skip the ones that are already in the snapshot.
   *
   * @param opts - The options for the snapshot request.
   * @returns The metadata and the data for the snapshot.
   */ requestSnapshot(opts) {
        return __async(this, null, function*() {
            if (__privateGet(this, _mode) === `full`) {
                throw new Error(`Snapshot requests are not supported in ${__privateGet(this, _mode)} mode, as the consumer is guaranteed to observe all data`);
            }
            if (!__privateGet(this, _started)) yield __privateMethod(this, _ShapeStream_instances, start_fn).call(this);
            yield __privateMethod(this, _ShapeStream_instances, waitForStreamEnd_fn).call(this);
            __privateWrapper(this, _activeSnapshotRequests)._++;
            try {
                if (__privateGet(this, _activeSnapshotRequests) === 1) {
                    __privateMethod(this, _ShapeStream_instances, pause_fn).call(this);
                }
                const { fetchUrl, requestHeaders } = yield __privateMethod(this, _ShapeStream_instances, constructUrl_fn).call(this, this.options.url, true, opts);
                const { metadata, data } = yield __privateMethod(this, _ShapeStream_instances, fetchSnapshot_fn).call(this, fetchUrl, requestHeaders);
                const dataWithEndBoundary = data.concat([
                    {
                        headers: __spreadValues({
                            control: `snapshot-end`
                        }, metadata)
                    }
                ]);
                __privateGet(this, _snapshotTracker).addSnapshot(metadata, new Set(data.map((message)=>message.key)));
                __privateMethod(this, _ShapeStream_instances, onMessages_fn).call(this, dataWithEndBoundary, false);
                return {
                    metadata,
                    data
                };
            } finally{
                __privateWrapper(this, _activeSnapshotRequests)._--;
                if (__privateGet(this, _activeSnapshotRequests) === 0) {
                    __privateMethod(this, _ShapeStream_instances, resume_fn).call(this);
                }
            }
        });
    }
};
_error = new WeakMap();
_fetchClient2 = new WeakMap();
_sseFetchClient = new WeakMap();
_messageParser = new WeakMap();
_subscribers = new WeakMap();
_started = new WeakMap();
_state = new WeakMap();
_lastOffset = new WeakMap();
_liveCacheBuster = new WeakMap();
_lastSyncedAt = new WeakMap();
_isUpToDate = new WeakMap();
_isMidStream = new WeakMap();
_connected = new WeakMap();
_shapeHandle = new WeakMap();
_mode = new WeakMap();
_schema = new WeakMap();
_onError = new WeakMap();
_requestAbortController = new WeakMap();
_isRefreshing = new WeakMap();
_tickPromise = new WeakMap();
_tickPromiseResolver = new WeakMap();
_tickPromiseRejecter = new WeakMap();
_messageChain = new WeakMap();
_snapshotTracker = new WeakMap();
_activeSnapshotRequests = new WeakMap();
_midStreamPromise = new WeakMap();
_midStreamPromiseResolver = new WeakMap();
_ShapeStream_instances = new WeakSet();
start_fn = function() {
    return __async(this, null, function*() {
        var _a;
        __privateSet(this, _started, true);
        try {
            yield __privateMethod(this, _ShapeStream_instances, requestShape_fn).call(this);
        } catch (err) {
            __privateSet(this, _error, err);
            if (__privateGet(this, _onError)) {
                const retryOpts = yield __privateGet(this, _onError).call(this, err);
                if (typeof retryOpts === `object`) {
                    __privateMethod(this, _ShapeStream_instances, reset_fn).call(this);
                    if (`params` in retryOpts) {
                        this.options.params = retryOpts.params;
                    }
                    if (`headers` in retryOpts) {
                        this.options.headers = retryOpts.headers;
                    }
                    __privateSet(this, _started, false);
                    __privateMethod(this, _ShapeStream_instances, start_fn).call(this);
                }
                return;
            }
            throw err;
        } finally{
            __privateSet(this, _connected, false);
            (_a = __privateGet(this, _tickPromiseRejecter)) == null ? void 0 : _a.call(this);
        }
    });
};
requestShape_fn = function() {
    return __async(this, null, function*() {
        var _a, _b;
        if (__privateGet(this, _state) === `pause-requested`) {
            __privateSet(this, _state, `paused`);
            return;
        }
        if (!this.options.subscribe && (((_a = this.options.signal) == null ? void 0 : _a.aborted) || __privateGet(this, _isUpToDate))) {
            return;
        }
        const resumingFromPause = __privateGet(this, _state) === `paused`;
        __privateSet(this, _state, `active`);
        const { url, signal } = this.options;
        const { fetchUrl, requestHeaders } = yield __privateMethod(this, _ShapeStream_instances, constructUrl_fn).call(this, url, resumingFromPause);
        const abortListener = yield __privateMethod(this, _ShapeStream_instances, createAbortListener_fn).call(this, signal);
        const requestAbortController = __privateGet(this, _requestAbortController);
        try {
            yield __privateMethod(this, _ShapeStream_instances, fetchShape_fn).call(this, {
                fetchUrl,
                requestAbortController,
                headers: requestHeaders,
                resumingFromPause
            });
        } catch (e) {
            if ((e instanceof FetchError || e instanceof FetchBackoffAbortError) && requestAbortController.signal.aborted && requestAbortController.signal.reason === FORCE_DISCONNECT_AND_REFRESH) {
                return __privateMethod(this, _ShapeStream_instances, requestShape_fn).call(this);
            }
            if (e instanceof FetchBackoffAbortError) {
                if (requestAbortController.signal.aborted && requestAbortController.signal.reason === PAUSE_STREAM) {
                    __privateSet(this, _state, `paused`);
                }
                return;
            }
            if (!(e instanceof FetchError)) throw e;
            if (e.status == 409) {
                if (__privateGet(this, _shapeHandle)) {
                    const shapeKey = canonicalShapeKey(fetchUrl);
                    expiredShapesCache.markExpired(shapeKey, __privateGet(this, _shapeHandle));
                }
                const newShapeHandle = e.headers[SHAPE_HANDLE_HEADER] || `${__privateGet(this, _shapeHandle)}-next`;
                __privateMethod(this, _ShapeStream_instances, reset_fn).call(this, newShapeHandle);
                yield __privateMethod(this, _ShapeStream_instances, publish_fn).call(this, e.json);
                return __privateMethod(this, _ShapeStream_instances, requestShape_fn).call(this);
            } else {
                __privateMethod(this, _ShapeStream_instances, sendErrorToSubscribers_fn).call(this, e);
                throw e;
            }
        } finally{
            if (abortListener && signal) {
                signal.removeEventListener(`abort`, abortListener);
            }
            __privateSet(this, _requestAbortController, void 0);
        }
        (_b = __privateGet(this, _tickPromiseResolver)) == null ? void 0 : _b.call(this);
        return __privateMethod(this, _ShapeStream_instances, requestShape_fn).call(this);
    });
};
constructUrl_fn = function(url, resumingFromPause, subsetParams) {
    return __async(this, null, function*() {
        const [requestHeaders, params] = yield Promise.all([
            resolveHeaders(this.options.headers),
            this.options.params ? toInternalParams(convertWhereParamsToObj(this.options.params)) : void 0
        ]);
        if (params) validateParams(params);
        const fetchUrl = new URL(url);
        if (params) {
            if (params.table) setQueryParam(fetchUrl, TABLE_QUERY_PARAM, params.table);
            if (params.where) setQueryParam(fetchUrl, WHERE_QUERY_PARAM, params.where);
            if (params.columns) setQueryParam(fetchUrl, COLUMNS_QUERY_PARAM, params.columns);
            if (params.replica) setQueryParam(fetchUrl, REPLICA_PARAM, params.replica);
            if (params.params) setQueryParam(fetchUrl, WHERE_PARAMS_PARAM, params.params);
            const customParams = __spreadValues({}, params);
            delete customParams.table;
            delete customParams.where;
            delete customParams.columns;
            delete customParams.replica;
            delete customParams.params;
            for (const [key, value1] of Object.entries(customParams)){
                setQueryParam(fetchUrl, key, value1);
            }
        }
        if (subsetParams) {
            if (subsetParams.where) setQueryParam(fetchUrl, SUBSET_PARAM_WHERE, subsetParams.where);
            if (subsetParams.params) setQueryParam(fetchUrl, SUBSET_PARAM_WHERE_PARAMS, subsetParams.params);
            if (subsetParams.limit) setQueryParam(fetchUrl, SUBSET_PARAM_LIMIT, subsetParams.limit);
            if (subsetParams.offset) setQueryParam(fetchUrl, SUBSET_PARAM_OFFSET, subsetParams.offset);
            if (subsetParams.orderBy) setQueryParam(fetchUrl, SUBSET_PARAM_ORDER_BY, subsetParams.orderBy);
        }
        fetchUrl.searchParams.set(OFFSET_QUERY_PARAM, __privateGet(this, _lastOffset));
        fetchUrl.searchParams.set(LOG_MODE_QUERY_PARAM, __privateGet(this, _mode));
        if (__privateGet(this, _isUpToDate)) {
            if (!__privateGet(this, _isRefreshing) && !resumingFromPause) {
                fetchUrl.searchParams.set(LIVE_QUERY_PARAM, `true`);
            }
            fetchUrl.searchParams.set(LIVE_CACHE_BUSTER_QUERY_PARAM, __privateGet(this, _liveCacheBuster));
        }
        if (__privateGet(this, _shapeHandle)) {
            fetchUrl.searchParams.set(SHAPE_HANDLE_QUERY_PARAM, __privateGet(this, _shapeHandle));
        }
        const shapeKey = canonicalShapeKey(fetchUrl);
        const expiredHandle = expiredShapesCache.getExpiredHandle(shapeKey);
        if (expiredHandle) {
            fetchUrl.searchParams.set(EXPIRED_HANDLE_QUERY_PARAM, expiredHandle);
        }
        fetchUrl.searchParams.sort();
        return {
            fetchUrl,
            requestHeaders
        };
    });
};
createAbortListener_fn = function(signal) {
    return __async(this, null, function*() {
        var _a;
        __privateSet(this, _requestAbortController, new AbortController());
        if (signal) {
            const abortListener = ()=>{
                var _a2;
                (_a2 = __privateGet(this, _requestAbortController)) == null ? void 0 : _a2.abort(signal.reason);
            };
            signal.addEventListener(`abort`, abortListener, {
                once: true
            });
            if (signal.aborted) {
                (_a = __privateGet(this, _requestAbortController)) == null ? void 0 : _a.abort(signal.reason);
            }
            return abortListener;
        }
    });
};
onInitialResponse_fn = function(response) {
    return __async(this, null, function*() {
        var _a;
        const { headers, status } = response;
        const shapeHandle = headers.get(SHAPE_HANDLE_HEADER);
        if (shapeHandle) {
            __privateSet(this, _shapeHandle, shapeHandle);
        }
        const lastOffset = headers.get(CHUNK_LAST_OFFSET_HEADER);
        if (lastOffset) {
            __privateSet(this, _lastOffset, lastOffset);
        }
        const liveCacheBuster = headers.get(LIVE_CACHE_BUSTER_HEADER);
        if (liveCacheBuster) {
            __privateSet(this, _liveCacheBuster, liveCacheBuster);
        }
        const getSchema = ()=>{
            const schemaHeader = headers.get(SHAPE_SCHEMA_HEADER);
            return schemaHeader ? JSON.parse(schemaHeader) : {};
        };
        __privateSet(this, _schema, (_a = __privateGet(this, _schema)) != null ? _a : getSchema());
        if (status === 204) {
            __privateSet(this, _lastSyncedAt, Date.now());
        }
    });
};
onMessages_fn = function(batch, isSseMessage = false) {
    return __async(this, null, function*() {
        var _a;
        if (batch.length > 0) {
            __privateSet(this, _isMidStream, true);
            const lastMessage = batch[batch.length - 1];
            if (isUpToDateMessage(lastMessage)) {
                if (isSseMessage) {
                    const offset = getOffset(lastMessage);
                    if (offset) {
                        __privateSet(this, _lastOffset, offset);
                    }
                }
                __privateSet(this, _lastSyncedAt, Date.now());
                __privateSet(this, _isUpToDate, true);
                __privateSet(this, _isMidStream, false);
                (_a = __privateGet(this, _midStreamPromiseResolver)) == null ? void 0 : _a.call(this);
            }
            const messagesToProcess = batch.filter((message)=>{
                if (isChangeMessage(message)) {
                    return !__privateGet(this, _snapshotTracker).shouldRejectMessage(message);
                }
                return true;
            });
            yield __privateMethod(this, _ShapeStream_instances, publish_fn).call(this, messagesToProcess);
        }
    });
};
fetchShape_fn = function(opts) {
    return __async(this, null, function*() {
        if (__privateGet(this, _isUpToDate) && this.options.experimentalLiveSse && !__privateGet(this, _isRefreshing) && !opts.resumingFromPause) {
            opts.fetchUrl.searchParams.set(EXPERIMENTAL_LIVE_SSE_QUERY_PARAM, `true`);
            return __privateMethod(this, _ShapeStream_instances, requestShapeSSE_fn).call(this, opts);
        }
        return __privateMethod(this, _ShapeStream_instances, requestShapeLongPoll_fn).call(this, opts);
    });
};
requestShapeLongPoll_fn = function(opts) {
    return __async(this, null, function*() {
        const { fetchUrl, requestAbortController, headers } = opts;
        const response = yield __privateGet(this, _fetchClient2).call(this, fetchUrl.toString(), {
            signal: requestAbortController.signal,
            headers
        });
        __privateSet(this, _connected, true);
        yield __privateMethod(this, _ShapeStream_instances, onInitialResponse_fn).call(this, response);
        const schema = __privateGet(this, _schema);
        const res = yield response.text();
        const messages = res || `[]`;
        const batch = __privateGet(this, _messageParser).parse(messages, schema);
        yield __privateMethod(this, _ShapeStream_instances, onMessages_fn).call(this, batch);
    });
};
requestShapeSSE_fn = function(opts) {
    return __async(this, null, function*() {
        const { fetchUrl, requestAbortController, headers } = opts;
        const fetch2 = __privateGet(this, _sseFetchClient);
        try {
            let buffer = [];
            yield (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$microsoft$2f$fetch$2d$event$2d$source$2f$lib$2f$esm$2f$fetch$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchEventSource"])(fetchUrl.toString(), {
                headers,
                fetch: fetch2,
                onopen: (response)=>__async(this, null, function*() {
                        __privateSet(this, _connected, true);
                        yield __privateMethod(this, _ShapeStream_instances, onInitialResponse_fn).call(this, response);
                    }),
                onmessage: (event)=>{
                    if (event.data) {
                        const schema = __privateGet(this, _schema);
                        const message = __privateGet(this, _messageParser).parse(event.data, schema);
                        buffer.push(message);
                        if (isUpToDateMessage(message)) {
                            __privateMethod(this, _ShapeStream_instances, onMessages_fn).call(this, buffer, true);
                            buffer = [];
                        }
                    }
                },
                onerror: (error)=>{
                    throw error;
                },
                signal: requestAbortController.signal
            });
        } catch (error) {
            if (requestAbortController.signal.aborted) {
                throw new FetchBackoffAbortError();
            }
            throw error;
        }
    });
};
pause_fn = function() {
    var _a;
    if (__privateGet(this, _started) && __privateGet(this, _state) === `active`) {
        __privateSet(this, _state, `pause-requested`);
        (_a = __privateGet(this, _requestAbortController)) == null ? void 0 : _a.abort(PAUSE_STREAM);
    }
};
resume_fn = function() {
    if (__privateGet(this, _started) && __privateGet(this, _state) === `paused`) {
        __privateMethod(this, _ShapeStream_instances, start_fn).call(this);
    }
};
nextTick_fn = function() {
    return __async(this, null, function*() {
        if (__privateGet(this, _tickPromise)) {
            return __privateGet(this, _tickPromise);
        }
        __privateSet(this, _tickPromise, new Promise((resolve, reject)=>{
            __privateSet(this, _tickPromiseResolver, resolve);
            __privateSet(this, _tickPromiseRejecter, reject);
        }));
        __privateGet(this, _tickPromise).finally(()=>{
            __privateSet(this, _tickPromise, void 0);
            __privateSet(this, _tickPromiseResolver, void 0);
            __privateSet(this, _tickPromiseRejecter, void 0);
        });
        return __privateGet(this, _tickPromise);
    });
};
waitForStreamEnd_fn = function() {
    return __async(this, null, function*() {
        if (!__privateGet(this, _isMidStream)) {
            return;
        }
        if (__privateGet(this, _midStreamPromise)) {
            return __privateGet(this, _midStreamPromise);
        }
        __privateSet(this, _midStreamPromise, new Promise((resolve)=>{
            __privateSet(this, _midStreamPromiseResolver, resolve);
        }));
        __privateGet(this, _midStreamPromise).finally(()=>{
            __privateSet(this, _midStreamPromise, void 0);
            __privateSet(this, _midStreamPromiseResolver, void 0);
        });
        return __privateGet(this, _midStreamPromise);
    });
};
publish_fn = function(messages) {
    return __async(this, null, function*() {
        __privateSet(this, _messageChain, __privateGet(this, _messageChain).then(()=>Promise.all(Array.from(__privateGet(this, _subscribers).values()).map((_0)=>__async(this, [
                    _0
                ], function*([callback, __]) {
                    try {
                        yield callback(messages);
                    } catch (err) {
                        queueMicrotask(()=>{
                            throw err;
                        });
                    }
                })))));
        return __privateGet(this, _messageChain);
    });
};
sendErrorToSubscribers_fn = function(error) {
    __privateGet(this, _subscribers).forEach(([_, errorFn])=>{
        errorFn == null ? void 0 : errorFn(error);
    });
};
subscribeToVisibilityChanges_fn = function() {
    if (typeof document === `object` && typeof document.hidden === `boolean` && typeof document.addEventListener === `function`) {
        const visibilityHandler = ()=>{
            if (document.hidden) {
                __privateMethod(this, _ShapeStream_instances, pause_fn).call(this);
            } else {
                __privateMethod(this, _ShapeStream_instances, resume_fn).call(this);
            }
        };
        document.addEventListener(`visibilitychange`, visibilityHandler);
    }
};
/**
 * Resets the state of the stream, optionally with a provided
 * shape handle
 */ reset_fn = function(handle) {
    __privateSet(this, _lastOffset, `-1`);
    __privateSet(this, _liveCacheBuster, ``);
    __privateSet(this, _shapeHandle, handle);
    __privateSet(this, _isUpToDate, false);
    __privateSet(this, _isMidStream, true);
    __privateSet(this, _connected, false);
    __privateSet(this, _schema, void 0);
    __privateSet(this, _activeSnapshotRequests, 0);
};
fetchSnapshot_fn = function(url, headers) {
    return __async(this, null, function*() {
        const response = yield __privateGet(this, _fetchClient2).call(this, url.toString(), {
            headers
        });
        if (!response.ok) {
            throw new FetchError(response.status, void 0, void 0, Object.fromEntries([
                ...response.headers.entries()
            ]), url.toString());
        }
        const { metadata, data } = yield response.json();
        const batch = __privateGet(this, _messageParser).parse(JSON.stringify(data), __privateGet(this, _schema));
        return {
            metadata,
            data: batch
        };
    });
};
ShapeStream.Replica = {
    FULL: `full`,
    DEFAULT: `default`
};
function validateParams(params) {
    if (!params) return;
    const reservedParams = Object.keys(params).filter((key)=>RESERVED_PARAMS.has(key));
    if (reservedParams.length > 0) {
        throw new ReservedParamError(reservedParams);
    }
}
function validateOptions(options) {
    if (!options.url) {
        throw new MissingShapeUrlError();
    }
    if (options.signal && !(options.signal instanceof AbortSignal)) {
        throw new InvalidSignalError();
    }
    if (options.offset !== void 0 && options.offset !== `-1` && options.offset !== `now` && !options.handle) {
        throw new MissingShapeHandleError();
    }
    validateParams(options.params);
    return;
}
function setQueryParam(url, key, value1) {
    if (value1 === void 0 || value1 == null) {
        return;
    } else if (typeof value1 === `string`) {
        url.searchParams.set(key, value1);
    } else if (typeof value1 === `object`) {
        for (const [k, v] of Object.entries(value1)){
            url.searchParams.set(`${key}[${k}]`, v);
        }
    } else {
        url.searchParams.set(key, value1.toString());
    }
}
function convertWhereParamsToObj(allPgParams) {
    if (Array.isArray(allPgParams.params)) {
        return __spreadProps(__spreadValues({}, allPgParams), {
            params: Object.fromEntries(allPgParams.params.map((v, i)=>[
                    i + 1,
                    v
                ]))
        });
    }
    return allPgParams;
}
// src/shape.ts
var _data, _subscribers2, _insertedKeys, _requestedSubSnapshots, _reexecuteSnapshotsPending, _status, _error2, _Shape_instances, process_fn, reexecuteSnapshots_fn, awaitUpToDate_fn, updateShapeStatus_fn, handleError_fn, notify_fn;
var Shape = class {
    constructor(stream){
        __privateAdd(this, _Shape_instances);
        __privateAdd(this, _data, /* @__PURE__ */ new Map());
        __privateAdd(this, _subscribers2, /* @__PURE__ */ new Map());
        __privateAdd(this, _insertedKeys, /* @__PURE__ */ new Set());
        __privateAdd(this, _requestedSubSnapshots, /* @__PURE__ */ new Set());
        __privateAdd(this, _reexecuteSnapshotsPending, false);
        __privateAdd(this, _status, `syncing`);
        __privateAdd(this, _error2, false);
        this.stream = stream;
        this.stream.subscribe(__privateMethod(this, _Shape_instances, process_fn).bind(this), __privateMethod(this, _Shape_instances, handleError_fn).bind(this));
    }
    get isUpToDate() {
        return __privateGet(this, _status) === `up-to-date`;
    }
    get lastOffset() {
        return this.stream.lastOffset;
    }
    get handle() {
        return this.stream.shapeHandle;
    }
    get rows() {
        return this.value.then((v)=>Array.from(v.values()));
    }
    get currentRows() {
        return Array.from(this.currentValue.values());
    }
    get value() {
        return new Promise((resolve, reject)=>{
            if (this.stream.isUpToDate) {
                resolve(this.currentValue);
            } else {
                const unsubscribe = this.subscribe(({ value: value1 })=>{
                    unsubscribe();
                    if (__privateGet(this, _error2)) reject(__privateGet(this, _error2));
                    resolve(value1);
                });
            }
        });
    }
    get currentValue() {
        return __privateGet(this, _data);
    }
    get error() {
        return __privateGet(this, _error2);
    }
    /** Unix time at which we last synced. Undefined when `isLoading` is true. */ lastSyncedAt() {
        return this.stream.lastSyncedAt();
    }
    /** Time elapsed since last sync (in ms). Infinity if we did not yet sync. */ lastSynced() {
        return this.stream.lastSynced();
    }
    /** True during initial fetch. False afterwise.  */ isLoading() {
        return this.stream.isLoading();
    }
    /** Indicates if we are connected to the Electric sync service. */ isConnected() {
        return this.stream.isConnected();
    }
    /** Current log mode of the underlying stream */ get mode() {
        return this.stream.mode;
    }
    /**
   * Request a snapshot for subset of data. Only available when mode is changes_only.
   * Returns void; data will be emitted via the stream and processed by this Shape.
   */ requestSnapshot(params) {
        return __async(this, null, function*() {
            const key = JSON.stringify(params);
            __privateGet(this, _requestedSubSnapshots).add(key);
            yield __privateMethod(this, _Shape_instances, awaitUpToDate_fn).call(this);
            yield this.stream.requestSnapshot(params);
        });
    }
    subscribe(callback) {
        const subscriptionId = Math.random();
        __privateGet(this, _subscribers2).set(subscriptionId, callback);
        return ()=>{
            __privateGet(this, _subscribers2).delete(subscriptionId);
        };
    }
    unsubscribeAll() {
        __privateGet(this, _subscribers2).clear();
    }
    get numSubscribers() {
        return __privateGet(this, _subscribers2).size;
    }
};
_data = new WeakMap();
_subscribers2 = new WeakMap();
_insertedKeys = new WeakMap();
_requestedSubSnapshots = new WeakMap();
_reexecuteSnapshotsPending = new WeakMap();
_status = new WeakMap();
_error2 = new WeakMap();
_Shape_instances = new WeakSet();
process_fn = function(messages) {
    let shouldNotify = false;
    messages.forEach((message)=>{
        if (isChangeMessage(message)) {
            shouldNotify = __privateMethod(this, _Shape_instances, updateShapeStatus_fn).call(this, `syncing`);
            if (this.mode === `full`) {
                switch(message.headers.operation){
                    case `insert`:
                        __privateGet(this, _data).set(message.key, message.value);
                        break;
                    case `update`:
                        __privateGet(this, _data).set(message.key, __spreadValues(__spreadValues({}, __privateGet(this, _data).get(message.key)), message.value));
                        break;
                    case `delete`:
                        __privateGet(this, _data).delete(message.key);
                        break;
                }
            } else {
                switch(message.headers.operation){
                    case `insert`:
                        __privateGet(this, _insertedKeys).add(message.key);
                        __privateGet(this, _data).set(message.key, message.value);
                        break;
                    case `update`:
                        if (__privateGet(this, _insertedKeys).has(message.key)) {
                            __privateGet(this, _data).set(message.key, __spreadValues(__spreadValues({}, __privateGet(this, _data).get(message.key)), message.value));
                        }
                        break;
                    case `delete`:
                        if (__privateGet(this, _insertedKeys).has(message.key)) {
                            __privateGet(this, _data).delete(message.key);
                            __privateGet(this, _insertedKeys).delete(message.key);
                        }
                        break;
                }
            }
        }
        if (isControlMessage(message)) {
            switch(message.headers.control){
                case `up-to-date`:
                    shouldNotify = __privateMethod(this, _Shape_instances, updateShapeStatus_fn).call(this, `up-to-date`);
                    if (__privateGet(this, _reexecuteSnapshotsPending)) {
                        __privateSet(this, _reexecuteSnapshotsPending, false);
                        void __privateMethod(this, _Shape_instances, reexecuteSnapshots_fn).call(this);
                    }
                    break;
                case `must-refetch`:
                    __privateGet(this, _data).clear();
                    __privateGet(this, _insertedKeys).clear();
                    __privateSet(this, _error2, false);
                    shouldNotify = __privateMethod(this, _Shape_instances, updateShapeStatus_fn).call(this, `syncing`);
                    __privateSet(this, _reexecuteSnapshotsPending, true);
                    break;
            }
        }
    });
    if (shouldNotify) __privateMethod(this, _Shape_instances, notify_fn).call(this);
};
reexecuteSnapshots_fn = function() {
    return __async(this, null, function*() {
        yield __privateMethod(this, _Shape_instances, awaitUpToDate_fn).call(this);
        yield Promise.all(Array.from(__privateGet(this, _requestedSubSnapshots)).map((jsonParams)=>__async(this, null, function*() {
                try {
                    const snapshot = JSON.parse(jsonParams);
                    yield this.stream.requestSnapshot(snapshot);
                } catch (_) {}
            })));
    });
};
awaitUpToDate_fn = function() {
    return __async(this, null, function*() {
        if (this.stream.isUpToDate) return;
        yield new Promise((resolve)=>{
            const check = ()=>{
                if (this.stream.isUpToDate) {
                    clearInterval(interval);
                    unsub();
                    resolve();
                }
            };
            const interval = setInterval(check, 10);
            const unsub = this.stream.subscribe(()=>check(), ()=>check());
            check();
        });
    });
};
updateShapeStatus_fn = function(status) {
    const stateChanged = __privateGet(this, _status) !== status;
    __privateSet(this, _status, status);
    return stateChanged && status === `up-to-date`;
};
handleError_fn = function(e) {
    if (e instanceof FetchError) {
        __privateSet(this, _error2, e);
        __privateMethod(this, _Shape_instances, notify_fn).call(this);
    }
};
notify_fn = function() {
    __privateGet(this, _subscribers2).forEach((callback)=>{
        callback({
            value: this.currentValue,
            rows: this.currentRows
        });
    });
};
;
 //# sourceMappingURL=index.mjs.map
}),
"[project]/node_modules/@google-cloud/precise-date/build/src/index.js [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

/*!
 * Copyright 2019 Google Inc. All Rights Reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.PreciseDate = void 0;
const FULL_ISO_REG = /\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d{4,9}Z/;
const NO_BIG_INT = 'BigInt only available in Node >= v10.7. Consider using getFullTimeString instead.';
var Sign;
(function(Sign) {
    Sign[Sign["NEGATIVE"] = -1] = "NEGATIVE";
    Sign[Sign["POSITIVE"] = 1] = "POSITIVE";
    Sign[Sign["ZERO"] = 0] = "ZERO";
})(Sign || (Sign = {}));
/**
 * The native Date object.
 * @external Date
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date}
 */ /**
 * @typedef {array} DateTuple
 * @property {number} 0 Represents seconds of UTC time since Unix epoch
 *     1970-01-01T00:00:00Z. Must be from 0001-01-01T00:00:00Z to
 *     9999-12-31T23:59:59Z inclusive.
 * @property {number} 1 Non-negative fractions of a second at nanosecond
 *     resolution. Negative second values with fractions must still have
 *     non-negative nanos values that count forward in time. Must be from 0 to
 *     999,999,999 inclusive.
 */ /**
 * @typedef {object} DateStruct
 * @property {number} seconds Represents seconds of UTC time since Unix epoch
 *     1970-01-01T00:00:00Z. Must be from 0001-01-01T00:00:00Z to
 *     9999-12-31T23:59:59Z inclusive.
 * @property {number} nanos Non-negative fractions of a second at nanosecond
 *     resolution. Negative second values with fractions must still have
 *     non-negative nanos values that count forward in time. Must be from 0 to
 *     999,999,999 inclusive.
 */ /**
 * Date object with nanosecond precision. Supports all standard Date arguments
 * in addition to several custom types as noted below.
 *
 * @class
 * @extends external:Date
 *
 * @param {number|string|bigint|Date|DateTuple|DateStruct} [time] The time
 *     value.
 * @param {...number} [dateFields] Additional date fields (month, date, hours,
 *     minutes, seconds, milliseconds, microseconds, nanoseconds).
 *
 * @example <caption>With a RFC 3339 formatted string.</caption>
 * const date = new PreciseDate('2019-02-08T10:34:29.481145231Z');
 *
 * @example <caption>With a nanosecond timestamp string.</caption>
 * const date = new PreciseDate('1549622069481320032');
 *
 * @example <caption>With a BigInt (requires Node >= v10.7)</caption>
 * const date = new PreciseDate(1549622069481320032n);
 *
 * @example <caption>With a tuple containing seconds and nanoseconds.</caption>
 * const date = new PreciseDate([1549622069, 481320032]);
 *
 * @example <caption>With an object containing `seconds` and `nanos`</caption>
 * const date = new PreciseDate({seconds: 1549622069, nanos: 481320032});
 *
 * @example <caption>Specifiying date fields</caption>
 * const date = new PreciseDate(2018, 5, 14, 41, 11, 34, 123, 874, 321);
 */ class PreciseDate extends Date {
    constructor(time){
        super();
        this._micros = 0;
        this._nanos = 0;
        if (time && typeof time !== 'number' && !(time instanceof Date)) {
            this.setFullTime(PreciseDate.parseFull(time));
            return;
        }
        // eslint-disable-next-line prefer-rest-params
        const args = Array.from(arguments);
        const dateFields = args.slice(0, 7);
        const date = new Date(...dateFields);
        const nanos = args.length === 9 ? args.pop() : 0;
        const micros = args.length === 8 ? args.pop() : 0;
        this.setTime(date.getTime());
        this.setMicroseconds(micros);
        this.setNanoseconds(nanos);
    }
    /**
     * Returns the specified date represented in nanoseconds according to
     * universal time.
     *
     * **NOTE:** Because this method returns a `BigInt` it requires Node >= v10.7.
     * Use {@link PreciseDate#getFullTimeString} to get the time as a string.
     *
     * @see {@link https://github.com/tc39/proposal-bigint|BigInt}
     *
     * @throws {error} If `BigInt` is unavailable.
     * @returns {bigint}
     *
     * @example
     * const date = new PreciseDate('2019-02-08T10:34:29.481145231Z');
     *
     * console.log(date.getFullTime());
     * // expected output: 1549622069481145231n
     */ getFullTime() {
        if (typeof BigInt !== 'function') {
            throw new Error(NO_BIG_INT);
        }
        return BigInt(this.getFullTimeString());
    }
    /**
     * Returns a string of the specified date represented in nanoseconds according
     * to universal time.
     *
     * @returns {string}
     *
     * @example
     * const date = new PreciseDate('2019-02-08T10:34:29.481145231Z');
     *
     * console.log(date.getFullTimeString());
     * // expected output: "1549622069481145231"
     */ getFullTimeString() {
        const seconds = this._getSeconds();
        let nanos = this._getNanos();
        if (nanos && Math.sign(seconds) === Sign.NEGATIVE) {
            nanos = 1e9 - nanos;
        }
        return `${seconds}${padLeft(nanos, 9)}`;
    }
    /**
     * Returns the microseconds in the specified date according to universal time.
     *
     * @returns {number}
     *
     * @example
     * const date = new PreciseDate('2019-02-08T10:34:29.481145Z');
     *
     * console.log(date.getMicroseconds());
     * // expected output: 145
     */ getMicroseconds() {
        return this._micros;
    }
    /**
     * Returns the nanoseconds in the specified date according to universal time.
     *
     * @returns {number}
     *
     * @example
     * const date = new PreciseDate('2019-02-08T10:34:29.481145231Z');
     *
     * console.log(date.getNanoseconds());
     * // expected output: 231
     */ getNanoseconds() {
        return this._nanos;
    }
    /**
     * Sets the microseconds for a specified date according to universal time.
     *
     * @param {number} microseconds A number representing the microseconds.
     * @returns {string} Returns a string representing the nanoseconds in the
     *     specified date according to universal time.
     *
     * @example
     * const date = new PreciseDate();
     *
     * date.setMicroseconds(149);
     *
     * console.log(date.getMicroseconds());
     * // expected output: 149
     */ setMicroseconds(micros) {
        const abs = Math.abs(micros);
        let millis = this.getUTCMilliseconds();
        if (abs >= 1000) {
            millis += Math.floor(abs / 1000) * Math.sign(micros);
            micros %= 1000;
        }
        if (Math.sign(micros) === Sign.NEGATIVE) {
            millis -= 1;
            micros += 1000;
        }
        this._micros = micros;
        this.setUTCMilliseconds(millis);
        return this.getFullTimeString();
    }
    /**
     * Sets the nanoseconds for a specified date according to universal time.
     *
     * @param {number} nanoseconds A number representing the nanoseconds.
     * @returns {string} Returns a string representing the nanoseconds in the
     *     specified date according to universal time.
     *
     * @example
     * const date = new PreciseDate();
     *
     * date.setNanoseconds(231);
     *
     * console.log(date.getNanoseconds());
     * // expected output: 231
     */ setNanoseconds(nanos) {
        const abs = Math.abs(nanos);
        let micros = this._micros;
        if (abs >= 1000) {
            micros += Math.floor(abs / 1000) * Math.sign(nanos);
            nanos %= 1000;
        }
        if (Math.sign(nanos) === Sign.NEGATIVE) {
            micros -= 1;
            nanos += 1000;
        }
        this._nanos = nanos;
        return this.setMicroseconds(micros);
    }
    /**
     * Sets the PreciseDate object to the time represented by a number of
     * nanoseconds since January 1, 1970, 00:00:00 UTC.
     *
     * @param {bigint|number|string} time Value representing the number of
     *     nanoseconds since January 1, 1970, 00:00:00 UTC.
     * @returns {string} Returns a string representing the nanoseconds in the
     *     specified date according to universal time (effectively, the value of
     *     the argument).
     *
     * @see {@link https://github.com/tc39/proposal-bigint|BigInt}
     *
     * @example <caption>With a nanosecond string.</caption>
     * const date = new PreciseDate();
     * date.setFullTime('1549622069481145231');
     *
     * @example <caption>With a BigInt</caption>
     * date.setFullTime(1549622069481145231n);
     */ setFullTime(time) {
        if (typeof time !== 'string') {
            time = time.toString();
        }
        const sign = Math.sign(Number(time));
        time = time.replace(/^-/, '');
        const seconds = Number(time.substr(0, time.length - 9)) * sign;
        const nanos = Number(time.substr(-9)) * sign;
        this.setTime(seconds * 1000);
        return this.setNanoseconds(nanos);
    }
    /**
     * Sets the PreciseDate object to the time represented by a number of
     * milliseconds since January 1, 1970, 00:00:00 UTC. Calling this method will
     * reset both the microseconds and nanoseconds to 0.
     *
     * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setTime|Date#setTime}
     *
     * @param {number} time Value representing the number of milliseconds since
     *     January 1, 1970, 00:00:00 UTC.
     * @returns {string} The number of milliseconds between January 1, 1970,
     *     00:00:00 UTC and the updated date (effectively, the value of the
     *     argument).
     */ setTime(time) {
        this._micros = 0;
        this._nanos = 0;
        return super.setTime(time);
    }
    /**
     * Returns a string in RFC 3339 format. Unlike the native `Date#toISOString`,
     * this will return 9 digits to represent sub-second precision.
     *
     * @see {@link https://tools.ietf.org/html/rfc3339|RFC 3339}
     *
     * @returns {string}
     *
     * @example
     * const date = new PreciseDate(1549622069481145231n);
     *
     * console.log(date.toISOString());
     * // expected output: "2019-02-08T10:34:29.481145231Z"
     */ toISOString() {
        const micros = padLeft(this._micros, 3);
        const nanos = padLeft(this._nanos, 3);
        return super.toISOString().replace(/z$/i, `${micros}${nanos}Z`);
    }
    /**
     * Returns an object representing the specified date according to universal
     * time.
     *
     * @see {@link https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#timestamp|google.protobuf.Timestamp}
     *
     * @returns {DateStruct}
     *
     * @example
     * const date = new PreciseDate('2019-02-08T10:34:29.481145231Z');
     *
     * console.log(date.toStruct());
     * // expected output: {seconds: 1549622069, nanos: 481145231}
     */ toStruct() {
        let seconds = this._getSeconds();
        const nanos = this._getNanos();
        const sign = Math.sign(seconds);
        // These objects are essentially a mirror of protobuf timestamps.
        // `nanos` must always count forward in time, even if the date is <= Unix
        // epoch. To do this we just need to count backwards 1 second and return the
        // nanoseconds as is.
        if (sign === Sign.NEGATIVE && nanos) {
            seconds -= 1;
        }
        return {
            seconds,
            nanos
        };
    }
    /**
     * Returns a tuple representing the specified date according to universal
     * time.
     *
     * @returns {DateTuple}
     *
     * @example
     * const date = new PreciseDate('2019-02-08T10:34:29.481145231Z');
     *
     * console.log(date.toTuple());
     * // expected output: [1549622069, 481145231]
     */ toTuple() {
        const { seconds, nanos } = this.toStruct();
        return [
            seconds,
            nanos
        ];
    }
    /**
     * Returns the total number of seconds in the specified date since Unix epoch.
     * Numbers representing < epoch will be negative.
     *
     * @private
     *
     * @returns {number}
     */ _getSeconds() {
        const time = this.getTime();
        const sign = Math.sign(time);
        return Math.floor(Math.abs(time) / 1000) * sign;
    }
    /**
     * Returns the sub-second precision of the specified date. This will always be
     * a positive number.
     *
     * @private
     *
     * @returns {number}
     */ _getNanos() {
        const msInNanos = this.getUTCMilliseconds() * 1e6;
        const microsInNanos = this._micros * 1000;
        return this._nanos + msInNanos + microsInNanos;
    }
    /**
     * Parses a precise time.
     *
     * @static
     *
     * @param {string|bigint|DateTuple|DateStruct} time The precise time value.
     * @returns {string} Returns a string representing the nanoseconds in the
     *     specified date according to universal time.
     *
     * @example <caption>From a RFC 3339 formatted string.</caption>
     * const time = PreciseDate.parseFull('2019-02-08T10:34:29.481145231Z');
     * console.log(time); // expected output: "1549622069481145231"
     *
     * @example <caption>From a nanosecond timestamp string.</caption>
     * const time = PreciseDate.parseFull('1549622069481145231');
     * console.log(time); // expected output: "1549622069481145231"
     *
     * @example <caption>From a BigInt (requires Node >= v10.7)</caption>
     * const time = PreciseDate.parseFull(1549622069481145231n);
     * console.log(time); // expected output: "1549622069481145231"
     *
     * @example <caption>From a tuple.</caption>
     * const time = PreciseDate.parseFull([1549622069, 481145231]);
     * console.log(time); // expected output: "1549622069481145231"
     *
     * @example <caption>From an object.</caption>
     * const struct = {seconds: 1549622069, nanos: 481145231};
     * const time = PreciseDate.parseFull(struct);
     * console.log(time); // expected output: "1549622069481145231"
     */ static parseFull(time) {
        const date = new PreciseDate();
        if (Array.isArray(time)) {
            const [seconds, nanos] = time;
            time = {
                seconds,
                nanos
            };
        }
        if (isFullTime(time)) {
            date.setFullTime(time);
        } else if (isStruct(time)) {
            const { seconds, nanos } = parseProto(time);
            date.setTime(seconds * 1000);
            date.setNanoseconds(nanos);
        } else if (isFullISOString(time)) {
            date.setFullTime(parseFullISO(time));
        } else {
            date.setTime(new Date(time).getTime());
        }
        return date.getFullTimeString();
    }
    /**
     * Accepts the same number parameters as the PreciseDate constructor, but
     * treats them as UTC. It returns a string that represents the number of
     * nanoseconds since January 1, 1970, 00:00:00 UTC.
     *
     * **NOTE:** Because this method returns a `BigInt` it requires Node >= v10.7.
     *
     * @see {@link https://github.com/tc39/proposal-bigint|BigInt}
     *
     * @static
     *
     * @throws {error} If `BigInt` is unavailable.
     *
     * @param {...number} [dateFields] The date fields.
     * @returns {bigint}
     *
     * @example
     * const time = PreciseDate.fullUTC(2019, 1, 8, 10, 34, 29, 481, 145, 231);
     * console.log(time); // expected output: 1549622069481145231n
     */ static fullUTC(...args) {
        if (typeof BigInt !== 'function') {
            throw new Error(NO_BIG_INT);
        }
        return BigInt(PreciseDate.fullUTCString(...args));
    }
    /**
     * Accepts the same number parameters as the PreciseDate constructor, but
     * treats them as UTC. It returns a string that represents the number of
     * nanoseconds since January 1, 1970, 00:00:00 UTC.
     *
     * @static
     *
     * @param {...number} [dateFields] The date fields.
     * @returns {string}
     *
     * @example
     * const time = PreciseDate.fullUTCString(2019, 1, 8, 10, 34, 29, 481, 145,
     * 231); console.log(time); // expected output: '1549622069481145231'
     */ static fullUTCString(...args) {
        const milliseconds = Date.UTC(...args.slice(0, 7));
        const date = new PreciseDate(milliseconds);
        if (args.length === 9) {
            date.setNanoseconds(args.pop());
        }
        if (args.length === 8) {
            date.setMicroseconds(args.pop());
        }
        return date.getFullTimeString();
    }
}
exports.PreciseDate = PreciseDate;
/**
 * Parses a RFC 3339 formatted string representation of the date, and returns
 * a string representing the nanoseconds since January 1, 1970, 00:00:00.
 *
 * @private
 *
 * @param {string} time The RFC 3339 formatted string.
 * @returns {string}
 */ function parseFullISO(time) {
    let digits = '0';
    time = time.replace(/\.(\d+)/, ($0, $1)=>{
        digits = $1;
        return '.000';
    });
    const nanos = Number(padRight(digits, 9));
    const date = new PreciseDate(time);
    return date.setNanoseconds(nanos);
}
/**
 * Normalizes a {@link google.protobuf.Timestamp} object.
 *
 * @private
 *
 * @param {google.protobuf.Timestamp} timestamp The timestamp object.
 * @returns {DateStruct}
 */ function parseProto({ seconds = 0, nanos = 0 }) {
    if (typeof seconds.toNumber === 'function') {
        seconds = seconds.toNumber();
    }
    seconds = Number(seconds);
    nanos = Number(nanos);
    return {
        seconds,
        nanos
    };
}
/**
 * Checks to see if time value is specified in nanoseconds. We assume that all
 * BigInt and string timestamps represent nanoseconds.
 *
 * @private
 *
 * @param {*} time The time to check.
 * @returns {boolean}
 */ function isFullTime(time) {
    return typeof time === 'bigint' || typeof time === 'string' && /^\d+$/.test(time);
}
/**
 * Checks to see if time value is a {@link DateStruct}.
 *
 * @private
 *
 * @param {*} time The time to check.
 * @returns {boolean}
 */ function isStruct(time) {
    return typeof time === 'object' && typeof time.seconds !== 'undefined' || typeof time.nanos === 'number';
}
/**
 * Checks to see if the time value is a RFC 3339 formatted string.
 *
 * @private
 *
 * @param {*} time The time to check.
 * @returns {boolean}
 */ function isFullISOString(time) {
    return typeof time === 'string' && FULL_ISO_REG.test(time);
}
/**
 * Pads a number/string with "0" to the left.
 *
 * @private
 *
 * @param {string|number} n The number/string to pad.
 * @param {number} min The min size of the padded string.
 * @returns {string}
 */ function padLeft(n, min) {
    const padding = getPadding(n, min);
    return `${padding}${n}`;
}
/**
 * Pads a number/string with "0" to the right.
 *
 * @private
 *
 * @param {string|number} n The number/string to pad.
 * @param {number} min The min size of the padded string.
 * @returns {string}
 */ function padRight(n, min) {
    const padding = getPadding(n, min);
    return `${n}${padding}`;
}
/**
 * Creates padding based on current size and min size needed.
 *
 * @private
 *
 * @param {string|number} n The number/string to pad.
 * @param {number} [min=3] The min size of the padded string.
 * @returns {string}
 */ function getPadding(n, min) {
    const size = Math.max(min - n.toString().length, 0);
    return '0'.repeat(size);
} //# sourceMappingURL=index.js.map
}),
"[project]/node_modules/@opentelemetry/api-logs/build/esm/types/LogRecord.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/*
 * Copyright The OpenTelemetry Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ __turbopack_context__.s([
    "SeverityNumber",
    ()=>SeverityNumber
]);
var SeverityNumber;
(function(SeverityNumber) {
    SeverityNumber[SeverityNumber["UNSPECIFIED"] = 0] = "UNSPECIFIED";
    SeverityNumber[SeverityNumber["TRACE"] = 1] = "TRACE";
    SeverityNumber[SeverityNumber["TRACE2"] = 2] = "TRACE2";
    SeverityNumber[SeverityNumber["TRACE3"] = 3] = "TRACE3";
    SeverityNumber[SeverityNumber["TRACE4"] = 4] = "TRACE4";
    SeverityNumber[SeverityNumber["DEBUG"] = 5] = "DEBUG";
    SeverityNumber[SeverityNumber["DEBUG2"] = 6] = "DEBUG2";
    SeverityNumber[SeverityNumber["DEBUG3"] = 7] = "DEBUG3";
    SeverityNumber[SeverityNumber["DEBUG4"] = 8] = "DEBUG4";
    SeverityNumber[SeverityNumber["INFO"] = 9] = "INFO";
    SeverityNumber[SeverityNumber["INFO2"] = 10] = "INFO2";
    SeverityNumber[SeverityNumber["INFO3"] = 11] = "INFO3";
    SeverityNumber[SeverityNumber["INFO4"] = 12] = "INFO4";
    SeverityNumber[SeverityNumber["WARN"] = 13] = "WARN";
    SeverityNumber[SeverityNumber["WARN2"] = 14] = "WARN2";
    SeverityNumber[SeverityNumber["WARN3"] = 15] = "WARN3";
    SeverityNumber[SeverityNumber["WARN4"] = 16] = "WARN4";
    SeverityNumber[SeverityNumber["ERROR"] = 17] = "ERROR";
    SeverityNumber[SeverityNumber["ERROR2"] = 18] = "ERROR2";
    SeverityNumber[SeverityNumber["ERROR3"] = 19] = "ERROR3";
    SeverityNumber[SeverityNumber["ERROR4"] = 20] = "ERROR4";
    SeverityNumber[SeverityNumber["FATAL"] = 21] = "FATAL";
    SeverityNumber[SeverityNumber["FATAL2"] = 22] = "FATAL2";
    SeverityNumber[SeverityNumber["FATAL3"] = 23] = "FATAL3";
    SeverityNumber[SeverityNumber["FATAL4"] = 24] = "FATAL4";
})(SeverityNumber || (SeverityNumber = {})); //# sourceMappingURL=LogRecord.js.map
}),
"[project]/node_modules/@opentelemetry/api-logs/build/esm/platform/node/globalThis.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/*
 * Copyright The OpenTelemetry Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ /** only globals that common to node and browsers are allowed */ // eslint-disable-next-line node/no-unsupported-features/es-builtins
__turbopack_context__.s([
    "_globalThis",
    ()=>_globalThis
]);
const _globalThis = typeof globalThis === 'object' ? globalThis : /*TURBOPACK member replacement*/ __turbopack_context__.g; //# sourceMappingURL=globalThis.js.map
}),
"[project]/node_modules/@opentelemetry/api-logs/build/esm/internal/global-utils.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "API_BACKWARDS_COMPATIBILITY_VERSION",
    ()=>API_BACKWARDS_COMPATIBILITY_VERSION,
    "GLOBAL_LOGS_API_KEY",
    ()=>GLOBAL_LOGS_API_KEY,
    "_global",
    ()=>_global,
    "makeGetter",
    ()=>makeGetter
]);
/*
 * Copyright The OpenTelemetry Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$platform$2f$node$2f$globalThis$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@opentelemetry/api-logs/build/esm/platform/node/globalThis.js [app-route] (ecmascript)");
;
const GLOBAL_LOGS_API_KEY = Symbol.for('io.opentelemetry.js.api.logs');
const _global = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$platform$2f$node$2f$globalThis$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["_globalThis"];
function makeGetter(requiredVersion, instance, fallback) {
    return (version)=>version === requiredVersion ? instance : fallback;
}
const API_BACKWARDS_COMPATIBILITY_VERSION = 1; //# sourceMappingURL=global-utils.js.map
}),
"[project]/node_modules/@opentelemetry/api-logs/build/esm/NoopLogger.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/*
 * Copyright The OpenTelemetry Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ __turbopack_context__.s([
    "NOOP_LOGGER",
    ()=>NOOP_LOGGER,
    "NoopLogger",
    ()=>NoopLogger
]);
class NoopLogger {
    emit(_logRecord) {}
}
const NOOP_LOGGER = new NoopLogger(); //# sourceMappingURL=NoopLogger.js.map
}),
"[project]/node_modules/@opentelemetry/api-logs/build/esm/NoopLoggerProvider.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NOOP_LOGGER_PROVIDER",
    ()=>NOOP_LOGGER_PROVIDER,
    "NoopLoggerProvider",
    ()=>NoopLoggerProvider
]);
/*
 * Copyright The OpenTelemetry Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$NoopLogger$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@opentelemetry/api-logs/build/esm/NoopLogger.js [app-route] (ecmascript)");
;
class NoopLoggerProvider {
    getLogger(_name, _version, _options) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$NoopLogger$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NoopLogger"]();
    }
}
const NOOP_LOGGER_PROVIDER = new NoopLoggerProvider(); //# sourceMappingURL=NoopLoggerProvider.js.map
}),
"[project]/node_modules/@opentelemetry/api-logs/build/esm/ProxyLogger.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProxyLogger",
    ()=>ProxyLogger
]);
/*
 * Copyright The OpenTelemetry Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$NoopLogger$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@opentelemetry/api-logs/build/esm/NoopLogger.js [app-route] (ecmascript)");
;
class ProxyLogger {
    constructor(_provider, name, version, options){
        this._provider = _provider;
        this.name = name;
        this.version = version;
        this.options = options;
    }
    /**
     * Emit a log record. This method should only be used by log appenders.
     *
     * @param logRecord
     */ emit(logRecord) {
        this._getLogger().emit(logRecord);
    }
    /**
     * Try to get a logger from the proxy logger provider.
     * If the proxy logger provider has no delegate, return a noop logger.
     */ _getLogger() {
        if (this._delegate) {
            return this._delegate;
        }
        const logger = this._provider.getDelegateLogger(this.name, this.version, this.options);
        if (!logger) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$NoopLogger$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NOOP_LOGGER"];
        }
        this._delegate = logger;
        return this._delegate;
    }
} //# sourceMappingURL=ProxyLogger.js.map
}),
"[project]/node_modules/@opentelemetry/api-logs/build/esm/ProxyLoggerProvider.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProxyLoggerProvider",
    ()=>ProxyLoggerProvider
]);
/*
 * Copyright The OpenTelemetry Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$NoopLoggerProvider$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@opentelemetry/api-logs/build/esm/NoopLoggerProvider.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$ProxyLogger$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@opentelemetry/api-logs/build/esm/ProxyLogger.js [app-route] (ecmascript)");
;
;
class ProxyLoggerProvider {
    getLogger(name, version, options) {
        var _a;
        return (_a = this.getDelegateLogger(name, version, options)) !== null && _a !== void 0 ? _a : new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$ProxyLogger$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ProxyLogger"](this, name, version, options);
    }
    getDelegate() {
        var _a;
        return (_a = this._delegate) !== null && _a !== void 0 ? _a : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$NoopLoggerProvider$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NOOP_LOGGER_PROVIDER"];
    }
    /**
     * Set the delegate logger provider
     */ setDelegate(delegate) {
        this._delegate = delegate;
    }
    getDelegateLogger(name, version, options) {
        var _a;
        return (_a = this._delegate) === null || _a === void 0 ? void 0 : _a.getLogger(name, version, options);
    }
} //# sourceMappingURL=ProxyLoggerProvider.js.map
}),
"[project]/node_modules/@opentelemetry/api-logs/build/esm/api/logs.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LogsAPI",
    ()=>LogsAPI
]);
/*
 * Copyright The OpenTelemetry Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$internal$2f$global$2d$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@opentelemetry/api-logs/build/esm/internal/global-utils.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$NoopLoggerProvider$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@opentelemetry/api-logs/build/esm/NoopLoggerProvider.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$ProxyLoggerProvider$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@opentelemetry/api-logs/build/esm/ProxyLoggerProvider.js [app-route] (ecmascript)");
;
;
;
class LogsAPI {
    constructor(){
        this._proxyLoggerProvider = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$ProxyLoggerProvider$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ProxyLoggerProvider"]();
    }
    static getInstance() {
        if (!this._instance) {
            this._instance = new LogsAPI();
        }
        return this._instance;
    }
    setGlobalLoggerProvider(provider) {
        if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$internal$2f$global$2d$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["_global"][__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$internal$2f$global$2d$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GLOBAL_LOGS_API_KEY"]]) {
            return this.getLoggerProvider();
        }
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$internal$2f$global$2d$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["_global"][__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$internal$2f$global$2d$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GLOBAL_LOGS_API_KEY"]] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$internal$2f$global$2d$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["makeGetter"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$internal$2f$global$2d$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["API_BACKWARDS_COMPATIBILITY_VERSION"], provider, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$NoopLoggerProvider$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NOOP_LOGGER_PROVIDER"]);
        this._proxyLoggerProvider.setDelegate(provider);
        return provider;
    }
    /**
     * Returns the global logger provider.
     *
     * @returns LoggerProvider
     */ getLoggerProvider() {
        var _a, _b;
        return (_b = (_a = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$internal$2f$global$2d$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["_global"][__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$internal$2f$global$2d$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GLOBAL_LOGS_API_KEY"]]) === null || _a === void 0 ? void 0 : _a.call(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$internal$2f$global$2d$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["_global"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$internal$2f$global$2d$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["API_BACKWARDS_COMPATIBILITY_VERSION"])) !== null && _b !== void 0 ? _b : this._proxyLoggerProvider;
    }
    /**
     * Returns a logger from the global logger provider.
     *
     * @returns Logger
     */ getLogger(name, version, options) {
        return this.getLoggerProvider().getLogger(name, version, options);
    }
    /** Remove the global logger provider */ disable() {
        delete __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$internal$2f$global$2d$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["_global"][__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$internal$2f$global$2d$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GLOBAL_LOGS_API_KEY"]];
        this._proxyLoggerProvider = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$ProxyLoggerProvider$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ProxyLoggerProvider"]();
    }
} //# sourceMappingURL=logs.js.map
}),
"[project]/node_modules/@opentelemetry/api-logs/build/esm/index.js [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

/*
 * Copyright The OpenTelemetry Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ __turbopack_context__.s([
    "logs",
    ()=>logs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$api$2f$logs$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@opentelemetry/api-logs/build/esm/api/logs.js [app-route] (ecmascript)");
;
;
;
;
;
;
const logs = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$api$2d$logs$2f$build$2f$esm$2f$api$2f$logs$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["LogsAPI"].getInstance(); //# sourceMappingURL=index.js.map
}),
"[project]/node_modules/dequal/dist/index.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "dequal",
    ()=>dequal
]);
var has = Object.prototype.hasOwnProperty;
function find(iter, tar, key) {
    for (key of iter.keys()){
        if (dequal(key, tar)) return key;
    }
}
function dequal(foo, bar) {
    var ctor, len, tmp;
    if (foo === bar) return true;
    if (foo && bar && (ctor = foo.constructor) === bar.constructor) {
        if (ctor === Date) return foo.getTime() === bar.getTime();
        if (ctor === RegExp) return foo.toString() === bar.toString();
        if (ctor === Array) {
            if ((len = foo.length) === bar.length) {
                while(len-- && dequal(foo[len], bar[len]));
            }
            return len === -1;
        }
        if (ctor === Set) {
            if (foo.size !== bar.size) {
                return false;
            }
            for (len of foo){
                tmp = len;
                if (tmp && typeof tmp === 'object') {
                    tmp = find(bar, tmp);
                    if (!tmp) return false;
                }
                if (!bar.has(tmp)) return false;
            }
            return true;
        }
        if (ctor === Map) {
            if (foo.size !== bar.size) {
                return false;
            }
            for (len of foo){
                tmp = len[0];
                if (tmp && typeof tmp === 'object') {
                    tmp = find(bar, tmp);
                    if (!tmp) return false;
                }
                if (!dequal(len[1], bar.get(tmp))) {
                    return false;
                }
            }
            return true;
        }
        if (ctor === ArrayBuffer) {
            foo = new Uint8Array(foo);
            bar = new Uint8Array(bar);
        } else if (ctor === DataView) {
            if ((len = foo.byteLength) === bar.byteLength) {
                while(len-- && foo.getInt8(len) === bar.getInt8(len));
            }
            return len === -1;
        }
        if (ArrayBuffer.isView(foo)) {
            if ((len = foo.byteLength) === bar.byteLength) {
                while(len-- && foo[len] === bar[len]);
            }
            return len === -1;
        }
        if (!ctor || typeof foo === 'object') {
            len = 0;
            for(ctor in foo){
                if (has.call(foo, ctor) && ++len && !has.call(bar, ctor)) return false;
                if (!(ctor in bar) || !dequal(foo[ctor], bar[ctor])) return false;
            }
            return Object.keys(bar).length === len;
        }
    }
    return foo !== foo && bar !== bar;
}
}),
"[project]/node_modules/humanize-duration/humanize-duration.js [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {

// HumanizeDuration.js - https://git.io/j0HgmQ
/**
 * @typedef {string | ((unitCount: number) => string)} Unit
 */ /**
 * @typedef {"y" | "mo" | "w" | "d" | "h" | "m" | "s" | "ms"} UnitName
 */ /**
 * @typedef {Object} UnitMeasures
 * @prop {number} y
 * @prop {number} mo
 * @prop {number} w
 * @prop {number} d
 * @prop {number} h
 * @prop {number} m
 * @prop {number} s
 * @prop {number} ms
 */ /**
 * @internal
 * @typedef {[string, string, string, string, string, string, string, string, string, string]} DigitReplacements
 */ /**
 * @typedef {Object} Language
 * @prop {Unit} y
 * @prop {Unit} mo
 * @prop {Unit} w
 * @prop {Unit} d
 * @prop {Unit} h
 * @prop {Unit} m
 * @prop {Unit} s
 * @prop {Unit} ms
 * @prop {string} [decimal]
 * @prop {string} [delimiter]
 * @prop {DigitReplacements} [_digitReplacements]
 * @prop {boolean} [_numberFirst]
 * @prop {boolean} [_hideCountIf2]
 */ /**
 * @typedef {Object} Options
 * @prop {string} [language]
 * @prop {Record<string, Language>} [languages]
 * @prop {string[]} [fallbacks]
 * @prop {string} [delimiter]
 * @prop {string} [spacer]
 * @prop {boolean} [round]
 * @prop {number} [largest]
 * @prop {UnitName[]} [units]
 * @prop {string} [decimal]
 * @prop {string} [conjunction]
 * @prop {number} [maxDecimalPoints]
 * @prop {UnitMeasures} [unitMeasures]
 * @prop {boolean} [serialComma]
 * @prop {DigitReplacements} [digitReplacements]
 */ /**
 * @internal
 * @typedef {Required<Options>} NormalizedOptions
 */ (function() {
    // Fallback for `Object.assign` if relevant.
    var assign = Object.assign || /** @param {...any} destination */ function(destination) {
        var source;
        for(var i = 1; i < arguments.length; i++){
            source = arguments[i];
            for(var prop in source){
                if (has(source, prop)) {
                    destination[prop] = source[prop];
                }
            }
        }
        return destination;
    };
    // Fallback for `Array.isArray` if relevant.
    var isArray = Array.isArray || function(arg) {
        return Object.prototype.toString.call(arg) === "[object Array]";
    };
    // This has to be defined separately because of a bug: we want to alias
    // `gr` and `el` for backwards-compatiblity. In a breaking change, we can
    // remove `gr` entirely.
    // See https://github.com/EvanHahn/HumanizeDuration.js/issues/143 for more.
    var GREEK = onesLanguage([
        "χρόνος",
        "χρόνια"
    ], [
        "μήνας",
        "μήνες"
    ], [
        "εβδομάδα",
        "εβδομάδες"
    ], [
        "μέρα",
        "μέρες"
    ], [
        "ώρα",
        "ώρες"
    ], [
        "λεπτό",
        "λεπτά"
    ], [
        "δευτερόλεπτο",
        "δευτερόλεπτα"
    ], [
        "χιλιοστό του δευτερολέπτου",
        "χιλιοστά του δευτερολέπτου"
    ], ",");
    /**
   * @internal
   * @type {Record<string, Language>}
   */ var LANGUAGES = {
        af: onesLanguage([
            "jaar",
            "jaar"
        ], [
            "maand",
            "maande"
        ], [
            "week",
            "weke"
        ], [
            "dag",
            "dae"
        ], [
            "uur",
            "ure"
        ], [
            "minuut",
            "minute"
        ], [
            "sekonde",
            "sekondes"
        ], [
            "millisekonde",
            "millisekondes"
        ], ","),
        am: language("ዓመት", "ወር", "ሳምንት", "ቀን", "ሰዓት", "ደቂቃ", "ሰከንድ", "ሚሊሰከንድ"),
        ar: assign(language(function(c) {
            return [
                "سنة",
                "سنتان",
                "سنوات"
            ][getArabicForm(c)];
        }, function(c) {
            return [
                "شهر",
                "شهران",
                "أشهر"
            ][getArabicForm(c)];
        }, function(c) {
            return [
                "أسبوع",
                "أسبوعين",
                "أسابيع"
            ][getArabicForm(c)];
        }, function(c) {
            return [
                "يوم",
                "يومين",
                "أيام"
            ][getArabicForm(c)];
        }, function(c) {
            return [
                "ساعة",
                "ساعتين",
                "ساعات"
            ][getArabicForm(c)];
        }, function(c) {
            return [
                "دقيقة",
                "دقيقتان",
                "دقائق"
            ][getArabicForm(c)];
        }, function(c) {
            return [
                "ثانية",
                "ثانيتان",
                "ثواني"
            ][getArabicForm(c)];
        }, function(c) {
            return [
                "جزء من الثانية",
                "جزآن من الثانية",
                "أجزاء من الثانية"
            ][getArabicForm(c)];
        }, ","), {
            delimiter: " ﻭ ",
            _hideCountIf2: true,
            _digitReplacements: [
                "۰",
                "١",
                "٢",
                "٣",
                "٤",
                "٥",
                "٦",
                "٧",
                "٨",
                "٩"
            ]
        }),
        bg: slavicLanguage([
            "години",
            "година",
            "години"
        ], [
            "месеца",
            "месец",
            "месеца"
        ], [
            "седмици",
            "седмица",
            "седмици"
        ], [
            "дни",
            "ден",
            "дни"
        ], [
            "часа",
            "час",
            "часа"
        ], [
            "минути",
            "минута",
            "минути"
        ], [
            "секунди",
            "секунда",
            "секунди"
        ], [
            "милисекунди",
            "милисекунда",
            "милисекунди"
        ]),
        bn: language("বছর", "মাস", "সপ্তাহ", "দিন", "ঘন্টা", "মিনিট", "সেকেন্ড", "মিলিসেকেন্ড"),
        ca: onesLanguage([
            "any",
            "anys"
        ], [
            "mes",
            "mesos"
        ], [
            "setmana",
            "setmanes"
        ], [
            "dia",
            "dies"
        ], [
            "hora",
            "hores"
        ], [
            "minut",
            "minuts"
        ], [
            "segon",
            "segons"
        ], [
            "milisegon",
            "milisegons"
        ], ","),
        ckb: language("ساڵ", "مانگ", "هەفتە", "ڕۆژ", "کاژێر", "خولەک", "چرکە", "میلی چرکە", "."),
        cs: language(function(c) {
            return [
                "rok",
                "roku",
                "roky",
                "let"
            ][getCzechOrSlovakForm(c)];
        }, function(c) {
            return [
                "měsíc",
                "měsíce",
                "měsíce",
                "měsíců"
            ][getCzechOrSlovakForm(c)];
        }, function(c) {
            return [
                "týden",
                "týdne",
                "týdny",
                "týdnů"
            ][getCzechOrSlovakForm(c)];
        }, function(c) {
            return [
                "den",
                "dne",
                "dny",
                "dní"
            ][getCzechOrSlovakForm(c)];
        }, function(c) {
            return [
                "hodina",
                "hodiny",
                "hodiny",
                "hodin"
            ][getCzechOrSlovakForm(c)];
        }, function(c) {
            return [
                "minuta",
                "minuty",
                "minuty",
                "minut"
            ][getCzechOrSlovakForm(c)];
        }, function(c) {
            return [
                "sekunda",
                "sekundy",
                "sekundy",
                "sekund"
            ][getCzechOrSlovakForm(c)];
        }, function(c) {
            return [
                "milisekunda",
                "milisekundy",
                "milisekundy",
                "milisekund"
            ][getCzechOrSlovakForm(c)];
        }, ","),
        cy: language("flwyddyn", "mis", "wythnos", "diwrnod", "awr", "munud", "eiliad", "milieiliad"),
        da: onesLanguage([
            "år",
            "år"
        ], [
            "måned",
            "måneder"
        ], [
            "uge",
            "uger"
        ], [
            "dag",
            "dage"
        ], [
            "time",
            "timer"
        ], [
            "minut",
            "minutter"
        ], [
            "sekund",
            "sekunder"
        ], [
            "millisekund",
            "millisekunder"
        ], ","),
        de: onesLanguage([
            "Jahr",
            "Jahre"
        ], [
            "Monat",
            "Monate"
        ], [
            "Woche",
            "Wochen"
        ], [
            "Tag",
            "Tage"
        ], [
            "Stunde",
            "Stunden"
        ], [
            "Minute",
            "Minuten"
        ], [
            "Sekunde",
            "Sekunden"
        ], [
            "Millisekunde",
            "Millisekunden"
        ], ","),
        el: GREEK,
        en: onesLanguage([
            "year",
            "years"
        ], [
            "month",
            "months"
        ], [
            "week",
            "weeks"
        ], [
            "day",
            "days"
        ], [
            "hour",
            "hours"
        ], [
            "minute",
            "minutes"
        ], [
            "second",
            "seconds"
        ], [
            "millisecond",
            "milliseconds"
        ]),
        eo: onesLanguage([
            "jaro",
            "jaroj"
        ], [
            "monato",
            "monatoj"
        ], [
            "semajno",
            "semajnoj"
        ], [
            "tago",
            "tagoj"
        ], [
            "horo",
            "horoj"
        ], [
            "minuto",
            "minutoj"
        ], [
            "sekundo",
            "sekundoj"
        ], [
            "milisekundo",
            "milisekundoj"
        ], ","),
        es: onesLanguage([
            "año",
            "años"
        ], [
            "mes",
            "meses"
        ], [
            "semana",
            "semanas"
        ], [
            "día",
            "días"
        ], [
            "hora",
            "horas"
        ], [
            "minuto",
            "minutos"
        ], [
            "segundo",
            "segundos"
        ], [
            "milisegundo",
            "milisegundos"
        ], ","),
        et: onesLanguage([
            "aasta",
            "aastat"
        ], [
            "kuu",
            "kuud"
        ], [
            "nädal",
            "nädalat"
        ], [
            "päev",
            "päeva"
        ], [
            "tund",
            "tundi"
        ], [
            "minut",
            "minutit"
        ], [
            "sekund",
            "sekundit"
        ], [
            "millisekund",
            "millisekundit"
        ], ","),
        eu: language("urte", "hilabete", "aste", "egun", "ordu", "minutu", "segundo", "milisegundo", ","),
        fa: language("سال", "ماه", "هفته", "روز", "ساعت", "دقیقه", "ثانیه", "میلی ثانیه"),
        fi: onesLanguage([
            "vuosi",
            "vuotta"
        ], [
            "kuukausi",
            "kuukautta"
        ], [
            "viikko",
            "viikkoa"
        ], [
            "päivä",
            "päivää"
        ], [
            "tunti",
            "tuntia"
        ], [
            "minuutti",
            "minuuttia"
        ], [
            "sekunti",
            "sekuntia"
        ], [
            "millisekunti",
            "millisekuntia"
        ], ","),
        fo: onesLanguage([
            "ár",
            "ár"
        ], [
            "mánaður",
            "mánaðir"
        ], [
            "vika",
            "vikur"
        ], [
            "dagur",
            "dagar"
        ], [
            "tími",
            "tímar"
        ], [
            "minuttur",
            "minuttir"
        ], [
            "sekund",
            "sekund"
        ], [
            "millisekund",
            "millisekund"
        ], ","),
        fr: language(function(c) {
            return "an" + (c >= 2 ? "s" : "");
        }, "mois", function(c) {
            return "semaine" + (c >= 2 ? "s" : "");
        }, function(c) {
            return "jour" + (c >= 2 ? "s" : "");
        }, function(c) {
            return "heure" + (c >= 2 ? "s" : "");
        }, function(c) {
            return "minute" + (c >= 2 ? "s" : "");
        }, function(c) {
            return "seconde" + (c >= 2 ? "s" : "");
        }, function(c) {
            return "milliseconde" + (c >= 2 ? "s" : "");
        }, ","),
        gr: GREEK,
        he: onesLanguage([
            "שנה",
            "שנים"
        ], [
            "חודש",
            "חודשים"
        ], [
            "שבוע",
            "שבועות"
        ], [
            "יום",
            "ימים"
        ], [
            "שעה",
            "שעות"
        ], [
            "דקה",
            "דקות"
        ], [
            "שניה",
            "שניות"
        ], [
            "מילישנייה",
            "מילישניות"
        ]),
        hr: language(function(c) {
            if (c % 10 === 2 || c % 10 === 3 || c % 10 === 4) {
                return "godine";
            }
            return "godina";
        }, function(c) {
            if (c === 1) {
                return "mjesec";
            } else if (c === 2 || c === 3 || c === 4) {
                return "mjeseca";
            }
            return "mjeseci";
        }, function(c) {
            if (c % 10 === 1 && c !== 11) {
                return "tjedan";
            }
            return "tjedna";
        }, onesUnit([
            "dan",
            "dana"
        ]), function(c) {
            if (c === 1) {
                return "sat";
            } else if (c === 2 || c === 3 || c === 4) {
                return "sata";
            }
            return "sati";
        }, function(c) {
            var mod10 = c % 10;
            if ((mod10 === 2 || mod10 === 3 || mod10 === 4) && (c < 10 || c > 14)) {
                return "minute";
            }
            return "minuta";
        }, function(c) {
            var mod10 = c % 10;
            if (mod10 === 5 || Math.floor(c) === c && c >= 10 && c <= 19) {
                return "sekundi";
            } else if (mod10 === 1) {
                return "sekunda";
            } else if (mod10 === 2 || mod10 === 3 || mod10 === 4) {
                return "sekunde";
            }
            return "sekundi";
        }, function(c) {
            if (c === 1) {
                return "milisekunda";
            } else if (c % 10 === 2 || c % 10 === 3 || c % 10 === 4) {
                return "milisekunde";
            }
            return "milisekundi";
        }, ","),
        hi: language("साल", onesUnit([
            "महीना",
            "महीने"
        ]), onesUnit([
            "हफ़्ता",
            "हफ्ते"
        ]), "दिन", onesUnit([
            "घंटा",
            "घंटे"
        ]), "मिनट", "सेकंड", "मिलीसेकंड"),
        hu: language("év", "hónap", "hét", "nap", "óra", "perc", "másodperc", "ezredmásodperc", ","),
        id: language("tahun", "bulan", "minggu", "hari", "jam", "menit", "detik", "milidetik"),
        is: onesLanguage([
            "ár",
            "ár"
        ], [
            "mánuður",
            "mánuðir"
        ], [
            "vika",
            "vikur"
        ], [
            "dagur",
            "dagar"
        ], [
            "klukkutími",
            "klukkutímar"
        ], [
            "mínúta",
            "mínútur"
        ], [
            "sekúnda",
            "sekúndur"
        ], [
            "millisekúnda",
            "millisekúndur"
        ]),
        it: onesLanguage([
            "anno",
            "anni"
        ], [
            "mese",
            "mesi"
        ], [
            "settimana",
            "settimane"
        ], [
            "giorno",
            "giorni"
        ], [
            "ora",
            "ore"
        ], [
            "minuto",
            "minuti"
        ], [
            "secondo",
            "secondi"
        ], [
            "millisecondo",
            "millisecondi"
        ], ","),
        ja: language("年", "ヶ月", "週間", "日", "時間", "分", "秒", "ミリ秒"),
        km: language("ឆ្នាំ", "ខែ", "សប្តាហ៍", "ថ្ងៃ", "ម៉ោង", "នាទី", "វិនាទី", "មិល្លីវិនាទី"),
        kn: onesLanguage([
            "ವರ್ಷ",
            "ವರ್ಷಗಳು"
        ], [
            "ತಿಂಗಳು",
            "ತಿಂಗಳುಗಳು"
        ], [
            "ವಾರ",
            "ವಾರಗಳು"
        ], [
            "ದಿನ",
            "ದಿನಗಳು"
        ], [
            "ಗಂಟೆ",
            "ಗಂಟೆಗಳು"
        ], [
            "ನಿಮಿಷ",
            "ನಿಮಿಷಗಳು"
        ], [
            "ಸೆಕೆಂಡ್",
            "ಸೆಕೆಂಡುಗಳು"
        ], [
            "ಮಿಲಿಸೆಕೆಂಡ್",
            "ಮಿಲಿಸೆಕೆಂಡುಗಳು"
        ]),
        ko: language("년", "개월", "주일", "일", "시간", "분", "초", "밀리 초"),
        ku: language("sal", "meh", "hefte", "roj", "seet", "deqe", "saniye", "mîlîçirk", ","),
        lo: language("ປີ", "ເດືອນ", "ອາທິດ", "ມື້", "ຊົ່ວໂມງ", "ນາທີ", "ວິນາທີ", "ມິນລິວິນາທີ", ","),
        lt: language(function(c) {
            return c % 10 === 0 || c % 100 >= 10 && c % 100 <= 20 ? "metų" : "metai";
        }, function(c) {
            return [
                "mėnuo",
                "mėnesiai",
                "mėnesių"
            ][getLithuanianForm(c)];
        }, function(c) {
            return [
                "savaitė",
                "savaitės",
                "savaičių"
            ][getLithuanianForm(c)];
        }, function(c) {
            return [
                "diena",
                "dienos",
                "dienų"
            ][getLithuanianForm(c)];
        }, function(c) {
            return [
                "valanda",
                "valandos",
                "valandų"
            ][getLithuanianForm(c)];
        }, function(c) {
            return [
                "minutė",
                "minutės",
                "minučių"
            ][getLithuanianForm(c)];
        }, function(c) {
            return [
                "sekundė",
                "sekundės",
                "sekundžių"
            ][getLithuanianForm(c)];
        }, function(c) {
            return [
                "milisekundė",
                "milisekundės",
                "milisekundžių"
            ][getLithuanianForm(c)];
        }, ","),
        lv: language(function(c) {
            return getLatvianForm(c) ? "gads" : "gadi";
        }, function(c) {
            return getLatvianForm(c) ? "mēnesis" : "mēneši";
        }, function(c) {
            return getLatvianForm(c) ? "nedēļa" : "nedēļas";
        }, function(c) {
            return getLatvianForm(c) ? "diena" : "dienas";
        }, function(c) {
            return getLatvianForm(c) ? "stunda" : "stundas";
        }, function(c) {
            return getLatvianForm(c) ? "minūte" : "minūtes";
        }, function(c) {
            return getLatvianForm(c) ? "sekunde" : "sekundes";
        }, function(c) {
            return getLatvianForm(c) ? "milisekunde" : "milisekundes";
        }, ","),
        mk: onesLanguage([
            "година",
            "години"
        ], [
            "месец",
            "месеци"
        ], [
            "недела",
            "недели"
        ], [
            "ден",
            "дена"
        ], [
            "час",
            "часа"
        ], [
            "минута",
            "минути"
        ], [
            "секунда",
            "секунди"
        ], [
            "милисекунда",
            "милисекунди"
        ], ","),
        mn: language("жил", "сар", "долоо хоног", "өдөр", "цаг", "минут", "секунд", "миллисекунд"),
        mr: language(onesUnit([
            "वर्ष",
            "वर्षे"
        ]), onesUnit([
            "महिना",
            "महिने"
        ]), onesUnit([
            "आठवडा",
            "आठवडे"
        ]), "दिवस", "तास", onesUnit([
            "मिनिट",
            "मिनिटे"
        ]), "सेकंद", "मिलिसेकंद"),
        ms: language("tahun", "bulan", "minggu", "hari", "jam", "minit", "saat", "milisaat"),
        nl: onesLanguage([
            "jaar",
            "jaar"
        ], [
            "maand",
            "maanden"
        ], [
            "week",
            "weken"
        ], [
            "dag",
            "dagen"
        ], [
            "uur",
            "uur"
        ], [
            "minuut",
            "minuten"
        ], [
            "seconde",
            "seconden"
        ], [
            "milliseconde",
            "milliseconden"
        ], ","),
        no: onesLanguage([
            "år",
            "år"
        ], [
            "måned",
            "måneder"
        ], [
            "uke",
            "uker"
        ], [
            "dag",
            "dager"
        ], [
            "time",
            "timer"
        ], [
            "minutt",
            "minutter"
        ], [
            "sekund",
            "sekunder"
        ], [
            "millisekund",
            "millisekunder"
        ], ","),
        pl: language(function(c) {
            return [
                "rok",
                "roku",
                "lata",
                "lat"
            ][getPolishForm(c)];
        }, function(c) {
            return [
                "miesiąc",
                "miesiąca",
                "miesiące",
                "miesięcy"
            ][getPolishForm(c)];
        }, function(c) {
            return [
                "tydzień",
                "tygodnia",
                "tygodnie",
                "tygodni"
            ][getPolishForm(c)];
        }, function(c) {
            return [
                "dzień",
                "dnia",
                "dni",
                "dni"
            ][getPolishForm(c)];
        }, function(c) {
            return [
                "godzina",
                "godziny",
                "godziny",
                "godzin"
            ][getPolishForm(c)];
        }, function(c) {
            return [
                "minuta",
                "minuty",
                "minuty",
                "minut"
            ][getPolishForm(c)];
        }, function(c) {
            return [
                "sekunda",
                "sekundy",
                "sekundy",
                "sekund"
            ][getPolishForm(c)];
        }, function(c) {
            return [
                "milisekunda",
                "milisekundy",
                "milisekundy",
                "milisekund"
            ][getPolishForm(c)];
        }, ","),
        pt: onesLanguage([
            "ano",
            "anos"
        ], [
            "mês",
            "meses"
        ], [
            "semana",
            "semanas"
        ], [
            "dia",
            "dias"
        ], [
            "hora",
            "horas"
        ], [
            "minuto",
            "minutos"
        ], [
            "segundo",
            "segundos"
        ], [
            "milissegundo",
            "milissegundos"
        ], ","),
        ro: language(romanianUnit("an", "ani", "de ani"), romanianUnit("lună", "luni", "de luni"), romanianUnit("săptămână", "săptămâni", "de săptămâni"), romanianUnit("zi", "zile", "de zile"), romanianUnit("oră", "ore", "de ore"), romanianUnit("minut", "minute", "de minute"), romanianUnit("secundă", "secunde", "de secunde"), romanianUnit("milisecundă", "milisecunde", "de milisecunde"), ","),
        ru: slavicLanguage([
            "лет",
            "год",
            "года"
        ], [
            "месяцев",
            "месяц",
            "месяца"
        ], [
            "недель",
            "неделя",
            "недели"
        ], [
            "дней",
            "день",
            "дня"
        ], [
            "часов",
            "час",
            "часа"
        ], [
            "минут",
            "минута",
            "минуты"
        ], [
            "секунд",
            "секунда",
            "секунды"
        ], [
            "миллисекунд",
            "миллисекунда",
            "миллисекунды"
        ]),
        sq: language(onesUnit([
            "vit",
            "vjet"
        ]), "muaj", "javë", "ditë", "orë", function(c) {
            return "minut" + (c === 1 ? "ë" : "a");
        }, function(c) {
            return "sekond" + (c === 1 ? "ë" : "a");
        }, function(c) {
            return "milisekond" + (c === 1 ? "ë" : "a");
        }, ","),
        sr: slavicLanguage([
            "години",
            "година",
            "године"
        ], [
            "месеци",
            "месец",
            "месеца"
        ], [
            "недељи",
            "недеља",
            "недеље"
        ], [
            "дани",
            "дан",
            "дана"
        ], [
            "сати",
            "сат",
            "сата"
        ], [
            "минута",
            "минут",
            "минута"
        ], [
            "секунди",
            "секунда",
            "секунде"
        ], [
            "милисекунди",
            "милисекунда",
            "милисекунде"
        ]),
        sr_Latn: slavicLanguage([
            "godini",
            "godina",
            "godine"
        ], [
            "meseci",
            "mesec",
            "meseca"
        ], [
            "nedelji",
            "nedelja",
            "nedelje"
        ], [
            "dani",
            "dan",
            "dana"
        ], [
            "sati",
            "sat",
            "sata"
        ], [
            "minuta",
            "minut",
            "minuta"
        ], [
            "sekundi",
            "sekunda",
            "sekunde"
        ], [
            "milisekundi",
            "milisekunda",
            "milisekunde"
        ]),
        ta: onesLanguage([
            "வருடம்",
            "ஆண்டுகள்"
        ], [
            "மாதம்",
            "மாதங்கள்"
        ], [
            "வாரம்",
            "வாரங்கள்"
        ], [
            "நாள்",
            "நாட்கள்"
        ], [
            "மணி",
            "மணிநேரம்"
        ], [
            "நிமிடம்",
            "நிமிடங்கள்"
        ], [
            "வினாடி",
            "வினாடிகள்"
        ], [
            "மில்லி விநாடி",
            "மில்லி விநாடிகள்"
        ]),
        te: onesLanguage([
            "సంవత్సరం",
            "సంవత్సరాల"
        ], [
            "నెల",
            "నెలల"
        ], [
            "వారం",
            "వారాలు"
        ], [
            "రోజు",
            "రోజులు"
        ], [
            "గంట",
            "గంటలు"
        ], [
            "నిమిషం",
            "నిమిషాలు"
        ], [
            "సెకను",
            "సెకన్లు"
        ], [
            "మిల్లీసెకన్",
            "మిల్లీసెకన్లు"
        ]),
        uk: slavicLanguage([
            "років",
            "рік",
            "роки"
        ], [
            "місяців",
            "місяць",
            "місяці"
        ], [
            "тижнів",
            "тиждень",
            "тижні"
        ], [
            "днів",
            "день",
            "дні"
        ], [
            "годин",
            "година",
            "години"
        ], [
            "хвилин",
            "хвилина",
            "хвилини"
        ], [
            "секунд",
            "секунда",
            "секунди"
        ], [
            "мілісекунд",
            "мілісекунда",
            "мілісекунди"
        ]),
        ur: language("سال", onesUnit([
            "مہینہ",
            "مہینے"
        ]), onesUnit([
            "ہفتہ",
            "ہفتے"
        ]), "دن", onesUnit([
            "گھنٹہ",
            "گھنٹے"
        ]), "منٹ", "سیکنڈ", "ملی سیکنڈ"),
        sk: language(function(c) {
            return [
                "rok",
                "roky",
                "roky",
                "rokov"
            ][getCzechOrSlovakForm(c)];
        }, function(c) {
            return [
                "mesiac",
                "mesiace",
                "mesiace",
                "mesiacov"
            ][getCzechOrSlovakForm(c)];
        }, function(c) {
            return [
                "týždeň",
                "týždne",
                "týždne",
                "týždňov"
            ][getCzechOrSlovakForm(c)];
        }, function(c) {
            return [
                "deň",
                "dni",
                "dni",
                "dní"
            ][getCzechOrSlovakForm(c)];
        }, function(c) {
            return [
                "hodina",
                "hodiny",
                "hodiny",
                "hodín"
            ][getCzechOrSlovakForm(c)];
        }, function(c) {
            return [
                "minúta",
                "minúty",
                "minúty",
                "minút"
            ][getCzechOrSlovakForm(c)];
        }, function(c) {
            return [
                "sekunda",
                "sekundy",
                "sekundy",
                "sekúnd"
            ][getCzechOrSlovakForm(c)];
        }, function(c) {
            return [
                "milisekunda",
                "milisekundy",
                "milisekundy",
                "milisekúnd"
            ][getCzechOrSlovakForm(c)];
        }, ","),
        sl: language(function(c) {
            if (c % 10 === 1) {
                return "leto";
            } else if (c % 100 === 2) {
                return "leti";
            } else if (c % 100 === 3 || c % 100 === 4 || Math.floor(c) !== c && c % 100 <= 5) {
                return "leta";
            } else {
                return "let";
            }
        }, function(c) {
            if (c % 10 === 1) {
                return "mesec";
            } else if (c % 100 === 2 || Math.floor(c) !== c && c % 100 <= 5) {
                return "meseca";
            } else if (c % 10 === 3 || c % 10 === 4) {
                return "mesece";
            } else {
                return "mesecev";
            }
        }, function(c) {
            if (c % 10 === 1) {
                return "teden";
            } else if (c % 10 === 2 || Math.floor(c) !== c && c % 100 <= 4) {
                return "tedna";
            } else if (c % 10 === 3 || c % 10 === 4) {
                return "tedne";
            } else {
                return "tednov";
            }
        }, function(c) {
            return c % 100 === 1 ? "dan" : "dni";
        }, function(c) {
            if (c % 10 === 1) {
                return "ura";
            } else if (c % 100 === 2) {
                return "uri";
            } else if (c % 10 === 3 || c % 10 === 4 || Math.floor(c) !== c) {
                return "ure";
            } else {
                return "ur";
            }
        }, function(c) {
            if (c % 10 === 1) {
                return "minuta";
            } else if (c % 10 === 2) {
                return "minuti";
            } else if (c % 10 === 3 || c % 10 === 4 || Math.floor(c) !== c && c % 100 <= 4) {
                return "minute";
            } else {
                return "minut";
            }
        }, function(c) {
            if (c % 10 === 1) {
                return "sekunda";
            } else if (c % 100 === 2) {
                return "sekundi";
            } else if (c % 100 === 3 || c % 100 === 4 || Math.floor(c) !== c) {
                return "sekunde";
            } else {
                return "sekund";
            }
        }, function(c) {
            if (c % 10 === 1) {
                return "milisekunda";
            } else if (c % 100 === 2) {
                return "milisekundi";
            } else if (c % 100 === 3 || c % 100 === 4 || Math.floor(c) !== c) {
                return "milisekunde";
            } else {
                return "milisekund";
            }
        }, ","),
        sv: onesLanguage([
            "år",
            "år"
        ], [
            "månad",
            "månader"
        ], [
            "vecka",
            "veckor"
        ], [
            "dag",
            "dagar"
        ], [
            "timme",
            "timmar"
        ], [
            "minut",
            "minuter"
        ], [
            "sekund",
            "sekunder"
        ], [
            "millisekund",
            "millisekunder"
        ], ","),
        sw: assign(onesLanguage([
            "mwaka",
            "miaka"
        ], [
            "mwezi",
            "miezi"
        ], [
            "wiki",
            "wiki"
        ], [
            "siku",
            "masiku"
        ], [
            "saa",
            "masaa"
        ], [
            "dakika",
            "dakika"
        ], [
            "sekunde",
            "sekunde"
        ], [
            "milisekunde",
            "milisekunde"
        ]), {
            _numberFirst: true
        }),
        tr: language("yıl", "ay", "hafta", "gün", "saat", "dakika", "saniye", "milisaniye", ","),
        th: language("ปี", "เดือน", "สัปดาห์", "วัน", "ชั่วโมง", "นาที", "วินาที", "มิลลิวินาที"),
        uz: language("yil", "oy", "hafta", "kun", "soat", "minut", "sekund", "millisekund"),
        uz_CYR: language("йил", "ой", "ҳафта", "кун", "соат", "минут", "секунд", "миллисекунд"),
        vi: language("năm", "tháng", "tuần", "ngày", "giờ", "phút", "giây", "mili giây", ","),
        zh_CN: language("年", "个月", "周", "天", "小时", "分钟", "秒", "毫秒"),
        zh_TW: language("年", "個月", "周", "天", "小時", "分鐘", "秒", "毫秒")
    };
    /**
   * Helper function for creating language definitions.
   *
   * @internal
   * @param {Unit} y
   * @param {Unit} mo
   * @param {Unit} w
   * @param {Unit} d
   * @param {Unit} h
   * @param {Unit} m
   * @param {Unit} s
   * @param {Unit} ms
   * @param {string} [decimal]
   * @returns {Language}
   */ function language(y, mo, w, d, h, m, s, ms, decimal) {
        /** @type {Language} */ var result = {
            y: y,
            mo: mo,
            w: w,
            d: d,
            h: h,
            m: m,
            s: s,
            ms: ms
        };
        if (decimal) {
            result.decimal = decimal;
        }
        return result;
    }
    /**
   * @internal
   * @param {[string, string]} unit
   * @returns {(c: number) => string}
   */ function onesUnit(unit) {
        return function(c) {
            return c === 1 ? unit[0] : unit[1];
        };
    }
    /**
   * Helper for generating languages where the word varies if the count is 1.
   *
   * @internal
   * @param {[string, string]} y
   * @param {[string, string]} mo
   * @param {[string, string]} w
   * @param {[string, string]} d
   * @param {[string, string]} h
   * @param {[string, string]} m
   * @param {[string, string]} s
   * @param {[string, string]} ms
   * @param {string} [decimal]
   * @returns {Language}
   */ function onesLanguage(y, mo, w, d, h, m, s, ms, decimal) {
        return language(onesUnit(y), onesUnit(mo), onesUnit(w), onesUnit(d), onesUnit(h), onesUnit(m), onesUnit(s), onesUnit(ms), decimal);
    }
    /**
   * Romanian uses "de" before the noun for numbers >= 20 (when not ending in 01-19).
   * See: https://en.wikipedia.org/wiki/Romanian_numbers#Preposition_de
   *
   * @internal
   * @param {string} single
   * @param {string} plural
   * @param {string} pluralWithDe
   * @returns {(c: number) => string}
   */ function romanianUnit(single, plural, pluralWithDe) {
        return function(c) {
            if (c === 1) {
                return single;
            }
            if (Math.floor(c) !== c || c === 0) {
                return plural;
            }
            var remainder = c % 100;
            if (remainder >= 1 && remainder <= 19) {
                return plural;
            }
            return pluralWithDe;
        };
    }
    /**
   * @internal
   * @param {[string, string, string]} unit
   * @returns {(c: number) => string}
   */ function slavicUnit(unit) {
        return function(c) {
            if (Math.floor(c) !== c) {
                return unit[2];
            }
            if (c % 100 >= 5 && c % 100 <= 20 || c % 10 >= 5 && c % 10 <= 9 || c % 10 === 0) {
                return unit[0];
            }
            if (c % 10 === 1) {
                return unit[1];
            }
            if (c > 1) {
                return unit[2];
            }
            return unit[1];
        };
    }
    /**
   * Helper for generating Slavic languages.
   *
   * @internal
   * @param {[string, string, string]} y
   * @param {[string, string, string]} mo
   * @param {[string, string, string]} w
   * @param {[string, string, string]} d
   * @param {[string, string, string]} h
   * @param {[string, string, string]} m
   * @param {[string, string, string]} s
   * @param {[string, string, string]} ms
   * @returns {Language}
   */ function slavicLanguage(y, mo, w, d, h, m, s, ms) {
        return language(slavicUnit(y), slavicUnit(mo), slavicUnit(w), slavicUnit(d), slavicUnit(h), slavicUnit(m), slavicUnit(s), slavicUnit(ms), ",");
    }
    /**
   * Helper function for Arabic.
   *
   * @internal
   * @param {number} c
   * @returns {0 | 1 | 2}
   */ function getArabicForm(c) {
        if (c === 2) {
            return 1;
        }
        if (c > 2 && c < 11) {
            return 2;
        }
        return 0;
    }
    /**
   * Helper function for Polish.
   *
   * @internal
   * @param {number} c
   * @returns {0 | 1 | 2 | 3}
   */ function getPolishForm(c) {
        if (c === 1) {
            return 0;
        }
        if (Math.floor(c) !== c) {
            return 1;
        }
        if (c % 10 >= 2 && c % 10 <= 4 && !(c % 100 > 10 && c % 100 < 20)) {
            return 2;
        }
        return 3;
    }
    /**
   * Helper function for Czech or Slovak.
   *
   * @internal
   * @param {number} c
   * @returns {0 | 1 | 2 | 3}
   */ function getCzechOrSlovakForm(c) {
        if (c === 1) {
            return 0;
        }
        if (Math.floor(c) !== c) {
            return 1;
        }
        if (c % 10 >= 2 && c % 10 <= 4 && c % 100 < 10) {
            return 2;
        }
        return 3;
    }
    /**
   * Helper function for Lithuanian.
   *
   * @internal
   * @param {number} c
   * @returns {0 | 1 | 2}
   */ function getLithuanianForm(c) {
        if (c === 1 || c % 10 === 1 && c % 100 > 20) {
            return 0;
        }
        if (Math.floor(c) !== c || c % 10 >= 2 && c % 100 > 20 || c % 10 >= 2 && c % 100 < 10) {
            return 1;
        }
        return 2;
    }
    /**
   * Helper function for Latvian.
   *
   * @internal
   * @param {number} c
   * @returns {boolean}
   */ function getLatvianForm(c) {
        return c % 10 === 1 && c % 100 !== 11;
    }
    /**
   * @internal
   * @template T
   * @param {T} obj
   * @param {keyof T} key
   * @returns {boolean}
   */ function has(obj, key) {
        return Object.prototype.hasOwnProperty.call(obj, key);
    }
    /**
   * @internal
   * @param {Pick<Required<Options>, "language" | "fallbacks" | "languages">} options
   * @throws {Error} Throws an error if language is not found.
   * @returns {Language}
   */ function getLanguage(options) {
        var possibleLanguages = [
            options.language
        ];
        if (has(options, "fallbacks")) {
            if (isArray(options.fallbacks) && options.fallbacks.length) {
                possibleLanguages = possibleLanguages.concat(options.fallbacks);
            } else {
                throw new Error("fallbacks must be an array with at least one element");
            }
        }
        for(var i = 0; i < possibleLanguages.length; i++){
            var languageToTry = possibleLanguages[i];
            if (has(options.languages, languageToTry)) {
                return options.languages[languageToTry];
            }
            if (has(LANGUAGES, languageToTry)) {
                return LANGUAGES[languageToTry];
            }
        }
        throw new Error("No language found.");
    }
    /**
   * @internal
   * @param {Piece} piece
   * @param {Language} language
   * @param {Pick<Required<Options>, "decimal" | "spacer" | "maxDecimalPoints" | "digitReplacements">} options
   */ function renderPiece(piece, language, options) {
        var unitName = piece.unitName;
        var unitCount = piece.unitCount;
        var spacer = options.spacer;
        var maxDecimalPoints = options.maxDecimalPoints;
        /** @type {string} */ var decimal;
        if (has(options, "decimal")) {
            decimal = options.decimal;
        } else if (has(language, "decimal")) {
            decimal = language.decimal;
        } else {
            decimal = ".";
        }
        /** @type {undefined | DigitReplacements} */ var digitReplacements;
        if ("digitReplacements" in options) {
            digitReplacements = options.digitReplacements;
        } else if ("_digitReplacements" in language) {
            digitReplacements = language._digitReplacements;
        }
        /** @type {string} */ var formattedCount;
        var normalizedUnitCount = maxDecimalPoints === void 0 ? unitCount : Math.floor(unitCount * Math.pow(10, maxDecimalPoints)) / Math.pow(10, maxDecimalPoints);
        var countStr = normalizedUnitCount.toString();
        if (language._hideCountIf2 && unitCount === 2) {
            formattedCount = "";
            spacer = "";
        } else {
            if (digitReplacements) {
                formattedCount = "";
                for(var i = 0; i < countStr.length; i++){
                    var character = countStr[i];
                    if (character === ".") {
                        formattedCount += decimal;
                    } else {
                        formattedCount += digitReplacements[character];
                    }
                }
            } else {
                formattedCount = countStr.replace(".", decimal);
            }
        }
        var languageWord = language[unitName];
        var word;
        if (typeof languageWord === "function") {
            word = languageWord(unitCount);
        } else {
            word = languageWord;
        }
        if (language._numberFirst) {
            return word + spacer + formattedCount;
        }
        return formattedCount + spacer + word;
    }
    /**
   * @internal
   * @typedef {Object} Piece
   * @prop {UnitName} unitName
   * @prop {number} unitCount
   */ /**
   * @internal
   * @param {number} ms
   * @param {Pick<Required<Options>, "units" | "unitMeasures" | "largest" | "round">} options
   * @returns {Piece[]}
   */ function getPieces(ms, options) {
        /** @type {UnitName} */ var unitName;
        /** @type {number} */ var i;
        /** @type {number} */ var unitCount;
        /** @type {number} */ var msRemaining;
        var units = options.units;
        var unitMeasures = options.unitMeasures;
        var largest = "largest" in options ? options.largest : Infinity;
        if (!units.length) return [];
        // Get the counts for each unit. Doesn't round or truncate anything.
        // For example, might create an object like `{ y: 7, m: 6, w: 0, d: 5, h: 23.99 }`.
        /** @type {Partial<Record<UnitName, number>>} */ var unitCounts = {};
        msRemaining = ms;
        for(i = 0; i < units.length; i++){
            unitName = units[i];
            var unitMs = unitMeasures[unitName];
            var isLast = i === units.length - 1;
            unitCount = isLast ? msRemaining / unitMs : Math.floor(msRemaining / unitMs);
            unitCounts[unitName] = unitCount;
            msRemaining -= unitCount * unitMs;
        }
        if (options.round) {
            // Update counts based on the `largest` option.
            // For example, if `largest === 2` and `unitCount` is `{ y: 7, m: 6, w: 0, d: 5, h: 23.99 }`,
            // updates to something like `{ y: 7, m: 6.2 }`.
            var unitsRemainingBeforeRound = largest;
            for(i = 0; i < units.length; i++){
                unitName = units[i];
                unitCount = unitCounts[unitName];
                if (unitCount === 0) continue;
                unitsRemainingBeforeRound--;
                // "Take" the rest of the units into this one.
                if (unitsRemainingBeforeRound === 0) {
                    for(var j = i + 1; j < units.length; j++){
                        var smallerUnitName = units[j];
                        var smallerUnitCount = unitCounts[smallerUnitName];
                        unitCounts[unitName] += smallerUnitCount * unitMeasures[smallerUnitName] / unitMeasures[unitName];
                        unitCounts[smallerUnitName] = 0;
                    }
                    break;
                }
            }
            // Round the last piece (which should be the only non-integer).
            //
            // This can be a little tricky if the last piece "bubbles up" to a larger
            // unit. For example, "3 days, 23.99 hours" should be rounded to "4 days".
            // It can also require multiple passes. For example, "6 days, 23.99 hours"
            // should become "1 week".
            for(i = units.length - 1; i >= 0; i--){
                unitName = units[i];
                unitCount = unitCounts[unitName];
                if (unitCount === 0) continue;
                var rounded = Math.round(unitCount);
                unitCounts[unitName] = rounded;
                if (i === 0) break;
                var previousUnitName = units[i - 1];
                var previousUnitMs = unitMeasures[previousUnitName];
                var amountOfPreviousUnit = Math.floor(rounded * unitMeasures[unitName] / previousUnitMs);
                if (amountOfPreviousUnit) {
                    unitCounts[previousUnitName] += amountOfPreviousUnit;
                    unitCounts[unitName] = 0;
                } else {
                    break;
                }
            }
        }
        /** @type {Piece[]} */ var result = [];
        for(i = 0; i < units.length && result.length < largest; i++){
            unitName = units[i];
            unitCount = unitCounts[unitName];
            if (unitCount) {
                result.push({
                    unitName: unitName,
                    unitCount: unitCount
                });
            }
        }
        return result;
    }
    /**
   * @internal
   * @param {Piece[]} pieces
   * @param {Pick<Required<Options>, "units" | "language" | "languages" | "fallbacks" | "delimiter" | "spacer" | "decimal" | "conjunction" | "maxDecimalPoints" | "serialComma" | "digitReplacements">} options
   * @returns {string}
   */ function formatPieces(pieces, options) {
        var language = getLanguage(options);
        if (!pieces.length) {
            var units = options.units;
            var smallestUnitName = units[units.length - 1];
            return renderPiece({
                unitName: smallestUnitName,
                unitCount: 0
            }, language, options);
        }
        var conjunction = options.conjunction;
        var serialComma = options.serialComma;
        var delimiter;
        if (has(options, "delimiter")) {
            delimiter = options.delimiter;
        } else if (has(language, "delimiter")) {
            delimiter = language.delimiter;
        } else {
            delimiter = ", ";
        }
        /** @type {string[]} */ var renderedPieces = [];
        for(var i = 0; i < pieces.length; i++){
            renderedPieces.push(renderPiece(pieces[i], language, options));
        }
        if (!conjunction || pieces.length === 1) {
            return renderedPieces.join(delimiter);
        }
        if (pieces.length === 2) {
            return renderedPieces.join(conjunction);
        }
        return renderedPieces.slice(0, -1).join(delimiter) + (serialComma ? "," : "") + conjunction + renderedPieces.slice(-1);
    }
    /**
   * Create a humanizer, which lets you change the default options.
   *
   * @param {Options} [passedOptions] Options to customize the humanizer
   * @returns {(ms: number, humanizerOptions: Options) => string} A function that humanizes durations
   */ function humanizer(passedOptions) {
        /**
     * @param {number} ms
     * @param {Options} [humanizerOptions]
     * @returns {string}
     */ var result = function humanizer(ms, humanizerOptions) {
            // Make sure we have a positive number.
            //
            // Has the nice side-effect of converting things to numbers. For example,
            // converts `"123"` and `Number(123)` to `123`.
            ms = Math.abs(ms);
            var options = assign({}, result, humanizerOptions || {});
            var pieces = getPieces(ms, options);
            return formatPieces(pieces, options);
        };
        return assign(result, {
            language: "en",
            spacer: " ",
            conjunction: "",
            serialComma: true,
            units: [
                "y",
                "mo",
                "w",
                "d",
                "h",
                "m",
                "s"
            ],
            languages: {},
            round: false,
            unitMeasures: {
                y: 31557600000,
                mo: 2629800000,
                w: 604800000,
                d: 86400000,
                h: 3600000,
                m: 60000,
                s: 1000,
                ms: 1
            }
        }, passedOptions);
    }
    /**
   * Humanize a duration.
   *
   * This is a wrapper around the default humanizer.
   */ var humanizeDuration = assign(humanizer({}), {
        /**
     * Get a list of supported languages.
     *
     * @returns {string[]} An array of language codes
     */ getSupportedLanguages: function getSupportedLanguages() {
            var result = [];
            for(var language in LANGUAGES){
                if (has(LANGUAGES, language) && language !== "gr") {
                    result.push(language);
                }
            }
            return result;
        },
        humanizer: humanizer
    });
    // @ts-ignore
    if (typeof define === "function" && define.amd) {
        // @ts-ignore
        ((r)=>r !== undefined && __turbopack_context__.v(r))(function() {
            return humanizeDuration;
        }(__turbopack_context__.r, exports, module));
    } else if (("TURBOPACK compile-time value", "object") !== "undefined" && module.exports) {
        module.exports = humanizeDuration;
    } else {
        this.humanizeDuration = humanizeDuration;
    }
})();
}),
"[project]/node_modules/@opentelemetry/semantic-conventions/build/esm/internal/utils.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/*
 * Copyright The OpenTelemetry Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ /**
 * Creates a const map from the given values
 * @param values - An array of values to be used as keys and values in the map.
 * @returns A populated version of the map with the values and keys derived from the values.
 */ /*#__NO_SIDE_EFFECTS__*/ __turbopack_context__.s([
    "createConstMap",
    ()=>createConstMap
]);
function createConstMap(values) {
    // eslint-disable-next-line prefer-const, @typescript-eslint/no-explicit-any
    let res = {};
    const len = values.length;
    for(let lp = 0; lp < len; lp++){
        const val = values[lp];
        if (val) {
            res[String(val).toUpperCase().replace(/[-.]/g, '_')] = val;
        }
    }
    return res;
} //# sourceMappingURL=utils.js.map
}),
"[project]/node_modules/@opentelemetry/semantic-conventions/build/esm/trace/SemanticAttributes.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DBCASSANDRACONSISTENCYLEVELVALUES_ALL",
    ()=>DBCASSANDRACONSISTENCYLEVELVALUES_ALL,
    "DBCASSANDRACONSISTENCYLEVELVALUES_ANY",
    ()=>DBCASSANDRACONSISTENCYLEVELVALUES_ANY,
    "DBCASSANDRACONSISTENCYLEVELVALUES_EACH_QUORUM",
    ()=>DBCASSANDRACONSISTENCYLEVELVALUES_EACH_QUORUM,
    "DBCASSANDRACONSISTENCYLEVELVALUES_LOCAL_ONE",
    ()=>DBCASSANDRACONSISTENCYLEVELVALUES_LOCAL_ONE,
    "DBCASSANDRACONSISTENCYLEVELVALUES_LOCAL_QUORUM",
    ()=>DBCASSANDRACONSISTENCYLEVELVALUES_LOCAL_QUORUM,
    "DBCASSANDRACONSISTENCYLEVELVALUES_LOCAL_SERIAL",
    ()=>DBCASSANDRACONSISTENCYLEVELVALUES_LOCAL_SERIAL,
    "DBCASSANDRACONSISTENCYLEVELVALUES_ONE",
    ()=>DBCASSANDRACONSISTENCYLEVELVALUES_ONE,
    "DBCASSANDRACONSISTENCYLEVELVALUES_QUORUM",
    ()=>DBCASSANDRACONSISTENCYLEVELVALUES_QUORUM,
    "DBCASSANDRACONSISTENCYLEVELVALUES_SERIAL",
    ()=>DBCASSANDRACONSISTENCYLEVELVALUES_SERIAL,
    "DBCASSANDRACONSISTENCYLEVELVALUES_THREE",
    ()=>DBCASSANDRACONSISTENCYLEVELVALUES_THREE,
    "DBCASSANDRACONSISTENCYLEVELVALUES_TWO",
    ()=>DBCASSANDRACONSISTENCYLEVELVALUES_TWO,
    "DBSYSTEMVALUES_ADABAS",
    ()=>DBSYSTEMVALUES_ADABAS,
    "DBSYSTEMVALUES_CACHE",
    ()=>DBSYSTEMVALUES_CACHE,
    "DBSYSTEMVALUES_CASSANDRA",
    ()=>DBSYSTEMVALUES_CASSANDRA,
    "DBSYSTEMVALUES_CLOUDSCAPE",
    ()=>DBSYSTEMVALUES_CLOUDSCAPE,
    "DBSYSTEMVALUES_COCKROACHDB",
    ()=>DBSYSTEMVALUES_COCKROACHDB,
    "DBSYSTEMVALUES_COLDFUSION",
    ()=>DBSYSTEMVALUES_COLDFUSION,
    "DBSYSTEMVALUES_COSMOSDB",
    ()=>DBSYSTEMVALUES_COSMOSDB,
    "DBSYSTEMVALUES_COUCHBASE",
    ()=>DBSYSTEMVALUES_COUCHBASE,
    "DBSYSTEMVALUES_COUCHDB",
    ()=>DBSYSTEMVALUES_COUCHDB,
    "DBSYSTEMVALUES_DB2",
    ()=>DBSYSTEMVALUES_DB2,
    "DBSYSTEMVALUES_DERBY",
    ()=>DBSYSTEMVALUES_DERBY,
    "DBSYSTEMVALUES_DYNAMODB",
    ()=>DBSYSTEMVALUES_DYNAMODB,
    "DBSYSTEMVALUES_EDB",
    ()=>DBSYSTEMVALUES_EDB,
    "DBSYSTEMVALUES_ELASTICSEARCH",
    ()=>DBSYSTEMVALUES_ELASTICSEARCH,
    "DBSYSTEMVALUES_FILEMAKER",
    ()=>DBSYSTEMVALUES_FILEMAKER,
    "DBSYSTEMVALUES_FIREBIRD",
    ()=>DBSYSTEMVALUES_FIREBIRD,
    "DBSYSTEMVALUES_FIRSTSQL",
    ()=>DBSYSTEMVALUES_FIRSTSQL,
    "DBSYSTEMVALUES_GEODE",
    ()=>DBSYSTEMVALUES_GEODE,
    "DBSYSTEMVALUES_H2",
    ()=>DBSYSTEMVALUES_H2,
    "DBSYSTEMVALUES_HANADB",
    ()=>DBSYSTEMVALUES_HANADB,
    "DBSYSTEMVALUES_HBASE",
    ()=>DBSYSTEMVALUES_HBASE,
    "DBSYSTEMVALUES_HIVE",
    ()=>DBSYSTEMVALUES_HIVE,
    "DBSYSTEMVALUES_HSQLDB",
    ()=>DBSYSTEMVALUES_HSQLDB,
    "DBSYSTEMVALUES_INFORMIX",
    ()=>DBSYSTEMVALUES_INFORMIX,
    "DBSYSTEMVALUES_INGRES",
    ()=>DBSYSTEMVALUES_INGRES,
    "DBSYSTEMVALUES_INSTANTDB",
    ()=>DBSYSTEMVALUES_INSTANTDB,
    "DBSYSTEMVALUES_INTERBASE",
    ()=>DBSYSTEMVALUES_INTERBASE,
    "DBSYSTEMVALUES_MARIADB",
    ()=>DBSYSTEMVALUES_MARIADB,
    "DBSYSTEMVALUES_MAXDB",
    ()=>DBSYSTEMVALUES_MAXDB,
    "DBSYSTEMVALUES_MEMCACHED",
    ()=>DBSYSTEMVALUES_MEMCACHED,
    "DBSYSTEMVALUES_MONGODB",
    ()=>DBSYSTEMVALUES_MONGODB,
    "DBSYSTEMVALUES_MSSQL",
    ()=>DBSYSTEMVALUES_MSSQL,
    "DBSYSTEMVALUES_MYSQL",
    ()=>DBSYSTEMVALUES_MYSQL,
    "DBSYSTEMVALUES_NEO4J",
    ()=>DBSYSTEMVALUES_NEO4J,
    "DBSYSTEMVALUES_NETEZZA",
    ()=>DBSYSTEMVALUES_NETEZZA,
    "DBSYSTEMVALUES_ORACLE",
    ()=>DBSYSTEMVALUES_ORACLE,
    "DBSYSTEMVALUES_OTHER_SQL",
    ()=>DBSYSTEMVALUES_OTHER_SQL,
    "DBSYSTEMVALUES_PERVASIVE",
    ()=>DBSYSTEMVALUES_PERVASIVE,
    "DBSYSTEMVALUES_POINTBASE",
    ()=>DBSYSTEMVALUES_POINTBASE,
    "DBSYSTEMVALUES_POSTGRESQL",
    ()=>DBSYSTEMVALUES_POSTGRESQL,
    "DBSYSTEMVALUES_PROGRESS",
    ()=>DBSYSTEMVALUES_PROGRESS,
    "DBSYSTEMVALUES_REDIS",
    ()=>DBSYSTEMVALUES_REDIS,
    "DBSYSTEMVALUES_REDSHIFT",
    ()=>DBSYSTEMVALUES_REDSHIFT,
    "DBSYSTEMVALUES_SQLITE",
    ()=>DBSYSTEMVALUES_SQLITE,
    "DBSYSTEMVALUES_SYBASE",
    ()=>DBSYSTEMVALUES_SYBASE,
    "DBSYSTEMVALUES_TERADATA",
    ()=>DBSYSTEMVALUES_TERADATA,
    "DBSYSTEMVALUES_VERTICA",
    ()=>DBSYSTEMVALUES_VERTICA,
    "DbCassandraConsistencyLevelValues",
    ()=>DbCassandraConsistencyLevelValues,
    "DbSystemValues",
    ()=>DbSystemValues,
    "FAASDOCUMENTOPERATIONVALUES_DELETE",
    ()=>FAASDOCUMENTOPERATIONVALUES_DELETE,
    "FAASDOCUMENTOPERATIONVALUES_EDIT",
    ()=>FAASDOCUMENTOPERATIONVALUES_EDIT,
    "FAASDOCUMENTOPERATIONVALUES_INSERT",
    ()=>FAASDOCUMENTOPERATIONVALUES_INSERT,
    "FAASINVOKEDPROVIDERVALUES_ALIBABA_CLOUD",
    ()=>FAASINVOKEDPROVIDERVALUES_ALIBABA_CLOUD,
    "FAASINVOKEDPROVIDERVALUES_AWS",
    ()=>FAASINVOKEDPROVIDERVALUES_AWS,
    "FAASINVOKEDPROVIDERVALUES_AZURE",
    ()=>FAASINVOKEDPROVIDERVALUES_AZURE,
    "FAASINVOKEDPROVIDERVALUES_GCP",
    ()=>FAASINVOKEDPROVIDERVALUES_GCP,
    "FAASTRIGGERVALUES_DATASOURCE",
    ()=>FAASTRIGGERVALUES_DATASOURCE,
    "FAASTRIGGERVALUES_HTTP",
    ()=>FAASTRIGGERVALUES_HTTP,
    "FAASTRIGGERVALUES_OTHER",
    ()=>FAASTRIGGERVALUES_OTHER,
    "FAASTRIGGERVALUES_PUBSUB",
    ()=>FAASTRIGGERVALUES_PUBSUB,
    "FAASTRIGGERVALUES_TIMER",
    ()=>FAASTRIGGERVALUES_TIMER,
    "FaasDocumentOperationValues",
    ()=>FaasDocumentOperationValues,
    "FaasInvokedProviderValues",
    ()=>FaasInvokedProviderValues,
    "FaasTriggerValues",
    ()=>FaasTriggerValues,
    "HTTPFLAVORVALUES_HTTP_1_0",
    ()=>HTTPFLAVORVALUES_HTTP_1_0,
    "HTTPFLAVORVALUES_HTTP_1_1",
    ()=>HTTPFLAVORVALUES_HTTP_1_1,
    "HTTPFLAVORVALUES_HTTP_2_0",
    ()=>HTTPFLAVORVALUES_HTTP_2_0,
    "HTTPFLAVORVALUES_QUIC",
    ()=>HTTPFLAVORVALUES_QUIC,
    "HTTPFLAVORVALUES_SPDY",
    ()=>HTTPFLAVORVALUES_SPDY,
    "HttpFlavorValues",
    ()=>HttpFlavorValues,
    "MESSAGETYPEVALUES_RECEIVED",
    ()=>MESSAGETYPEVALUES_RECEIVED,
    "MESSAGETYPEVALUES_SENT",
    ()=>MESSAGETYPEVALUES_SENT,
    "MESSAGINGDESTINATIONKINDVALUES_QUEUE",
    ()=>MESSAGINGDESTINATIONKINDVALUES_QUEUE,
    "MESSAGINGDESTINATIONKINDVALUES_TOPIC",
    ()=>MESSAGINGDESTINATIONKINDVALUES_TOPIC,
    "MESSAGINGOPERATIONVALUES_PROCESS",
    ()=>MESSAGINGOPERATIONVALUES_PROCESS,
    "MESSAGINGOPERATIONVALUES_RECEIVE",
    ()=>MESSAGINGOPERATIONVALUES_RECEIVE,
    "MessageTypeValues",
    ()=>MessageTypeValues,
    "MessagingDestinationKindValues",
    ()=>MessagingDestinationKindValues,
    "MessagingOperationValues",
    ()=>MessagingOperationValues,
    "NETHOSTCONNECTIONSUBTYPEVALUES_CDMA",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_CDMA,
    "NETHOSTCONNECTIONSUBTYPEVALUES_CDMA2000_1XRTT",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_CDMA2000_1XRTT,
    "NETHOSTCONNECTIONSUBTYPEVALUES_EDGE",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_EDGE,
    "NETHOSTCONNECTIONSUBTYPEVALUES_EHRPD",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_EHRPD,
    "NETHOSTCONNECTIONSUBTYPEVALUES_EVDO_0",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_EVDO_0,
    "NETHOSTCONNECTIONSUBTYPEVALUES_EVDO_A",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_EVDO_A,
    "NETHOSTCONNECTIONSUBTYPEVALUES_EVDO_B",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_EVDO_B,
    "NETHOSTCONNECTIONSUBTYPEVALUES_GPRS",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_GPRS,
    "NETHOSTCONNECTIONSUBTYPEVALUES_GSM",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_GSM,
    "NETHOSTCONNECTIONSUBTYPEVALUES_HSDPA",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_HSDPA,
    "NETHOSTCONNECTIONSUBTYPEVALUES_HSPA",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_HSPA,
    "NETHOSTCONNECTIONSUBTYPEVALUES_HSPAP",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_HSPAP,
    "NETHOSTCONNECTIONSUBTYPEVALUES_HSUPA",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_HSUPA,
    "NETHOSTCONNECTIONSUBTYPEVALUES_IDEN",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_IDEN,
    "NETHOSTCONNECTIONSUBTYPEVALUES_IWLAN",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_IWLAN,
    "NETHOSTCONNECTIONSUBTYPEVALUES_LTE",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_LTE,
    "NETHOSTCONNECTIONSUBTYPEVALUES_LTE_CA",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_LTE_CA,
    "NETHOSTCONNECTIONSUBTYPEVALUES_NR",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_NR,
    "NETHOSTCONNECTIONSUBTYPEVALUES_NRNSA",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_NRNSA,
    "NETHOSTCONNECTIONSUBTYPEVALUES_TD_SCDMA",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_TD_SCDMA,
    "NETHOSTCONNECTIONSUBTYPEVALUES_UMTS",
    ()=>NETHOSTCONNECTIONSUBTYPEVALUES_UMTS,
    "NETHOSTCONNECTIONTYPEVALUES_CELL",
    ()=>NETHOSTCONNECTIONTYPEVALUES_CELL,
    "NETHOSTCONNECTIONTYPEVALUES_UNAVAILABLE",
    ()=>NETHOSTCONNECTIONTYPEVALUES_UNAVAILABLE,
    "NETHOSTCONNECTIONTYPEVALUES_UNKNOWN",
    ()=>NETHOSTCONNECTIONTYPEVALUES_UNKNOWN,
    "NETHOSTCONNECTIONTYPEVALUES_WIFI",
    ()=>NETHOSTCONNECTIONTYPEVALUES_WIFI,
    "NETHOSTCONNECTIONTYPEVALUES_WIRED",
    ()=>NETHOSTCONNECTIONTYPEVALUES_WIRED,
    "NETTRANSPORTVALUES_INPROC",
    ()=>NETTRANSPORTVALUES_INPROC,
    "NETTRANSPORTVALUES_IP",
    ()=>NETTRANSPORTVALUES_IP,
    "NETTRANSPORTVALUES_IP_TCP",
    ()=>NETTRANSPORTVALUES_IP_TCP,
    "NETTRANSPORTVALUES_IP_UDP",
    ()=>NETTRANSPORTVALUES_IP_UDP,
    "NETTRANSPORTVALUES_OTHER",
    ()=>NETTRANSPORTVALUES_OTHER,
    "NETTRANSPORTVALUES_PIPE",
    ()=>NETTRANSPORTVALUES_PIPE,
    "NETTRANSPORTVALUES_UNIX",
    ()=>NETTRANSPORTVALUES_UNIX,
    "NetHostConnectionSubtypeValues",
    ()=>NetHostConnectionSubtypeValues,
    "NetHostConnectionTypeValues",
    ()=>NetHostConnectionTypeValues,
    "NetTransportValues",
    ()=>NetTransportValues,
    "RPCGRPCSTATUSCODEVALUES_ABORTED",
    ()=>RPCGRPCSTATUSCODEVALUES_ABORTED,
    "RPCGRPCSTATUSCODEVALUES_ALREADY_EXISTS",
    ()=>RPCGRPCSTATUSCODEVALUES_ALREADY_EXISTS,
    "RPCGRPCSTATUSCODEVALUES_CANCELLED",
    ()=>RPCGRPCSTATUSCODEVALUES_CANCELLED,
    "RPCGRPCSTATUSCODEVALUES_DATA_LOSS",
    ()=>RPCGRPCSTATUSCODEVALUES_DATA_LOSS,
    "RPCGRPCSTATUSCODEVALUES_DEADLINE_EXCEEDED",
    ()=>RPCGRPCSTATUSCODEVALUES_DEADLINE_EXCEEDED,
    "RPCGRPCSTATUSCODEVALUES_FAILED_PRECONDITION",
    ()=>RPCGRPCSTATUSCODEVALUES_FAILED_PRECONDITION,
    "RPCGRPCSTATUSCODEVALUES_INTERNAL",
    ()=>RPCGRPCSTATUSCODEVALUES_INTERNAL,
    "RPCGRPCSTATUSCODEVALUES_INVALID_ARGUMENT",
    ()=>RPCGRPCSTATUSCODEVALUES_INVALID_ARGUMENT,
    "RPCGRPCSTATUSCODEVALUES_NOT_FOUND",
    ()=>RPCGRPCSTATUSCODEVALUES_NOT_FOUND,
    "RPCGRPCSTATUSCODEVALUES_OK",
    ()=>RPCGRPCSTATUSCODEVALUES_OK,
    "RPCGRPCSTATUSCODEVALUES_OUT_OF_RANGE",
    ()=>RPCGRPCSTATUSCODEVALUES_OUT_OF_RANGE,
    "RPCGRPCSTATUSCODEVALUES_PERMISSION_DENIED",
    ()=>RPCGRPCSTATUSCODEVALUES_PERMISSION_DENIED,
    "RPCGRPCSTATUSCODEVALUES_RESOURCE_EXHAUSTED",
    ()=>RPCGRPCSTATUSCODEVALUES_RESOURCE_EXHAUSTED,
    "RPCGRPCSTATUSCODEVALUES_UNAUTHENTICATED",
    ()=>RPCGRPCSTATUSCODEVALUES_UNAUTHENTICATED,
    "RPCGRPCSTATUSCODEVALUES_UNAVAILABLE",
    ()=>RPCGRPCSTATUSCODEVALUES_UNAVAILABLE,
    "RPCGRPCSTATUSCODEVALUES_UNIMPLEMENTED",
    ()=>RPCGRPCSTATUSCODEVALUES_UNIMPLEMENTED,
    "RPCGRPCSTATUSCODEVALUES_UNKNOWN",
    ()=>RPCGRPCSTATUSCODEVALUES_UNKNOWN,
    "RpcGrpcStatusCodeValues",
    ()=>RpcGrpcStatusCodeValues,
    "SEMATTRS_AWS_DYNAMODB_ATTRIBUTES_TO_GET",
    ()=>SEMATTRS_AWS_DYNAMODB_ATTRIBUTES_TO_GET,
    "SEMATTRS_AWS_DYNAMODB_ATTRIBUTE_DEFINITIONS",
    ()=>SEMATTRS_AWS_DYNAMODB_ATTRIBUTE_DEFINITIONS,
    "SEMATTRS_AWS_DYNAMODB_CONSISTENT_READ",
    ()=>SEMATTRS_AWS_DYNAMODB_CONSISTENT_READ,
    "SEMATTRS_AWS_DYNAMODB_CONSUMED_CAPACITY",
    ()=>SEMATTRS_AWS_DYNAMODB_CONSUMED_CAPACITY,
    "SEMATTRS_AWS_DYNAMODB_COUNT",
    ()=>SEMATTRS_AWS_DYNAMODB_COUNT,
    "SEMATTRS_AWS_DYNAMODB_EXCLUSIVE_START_TABLE",
    ()=>SEMATTRS_AWS_DYNAMODB_EXCLUSIVE_START_TABLE,
    "SEMATTRS_AWS_DYNAMODB_GLOBAL_SECONDARY_INDEXES",
    ()=>SEMATTRS_AWS_DYNAMODB_GLOBAL_SECONDARY_INDEXES,
    "SEMATTRS_AWS_DYNAMODB_GLOBAL_SECONDARY_INDEX_UPDATES",
    ()=>SEMATTRS_AWS_DYNAMODB_GLOBAL_SECONDARY_INDEX_UPDATES,
    "SEMATTRS_AWS_DYNAMODB_INDEX_NAME",
    ()=>SEMATTRS_AWS_DYNAMODB_INDEX_NAME,
    "SEMATTRS_AWS_DYNAMODB_ITEM_COLLECTION_METRICS",
    ()=>SEMATTRS_AWS_DYNAMODB_ITEM_COLLECTION_METRICS,
    "SEMATTRS_AWS_DYNAMODB_LIMIT",
    ()=>SEMATTRS_AWS_DYNAMODB_LIMIT,
    "SEMATTRS_AWS_DYNAMODB_LOCAL_SECONDARY_INDEXES",
    ()=>SEMATTRS_AWS_DYNAMODB_LOCAL_SECONDARY_INDEXES,
    "SEMATTRS_AWS_DYNAMODB_PROJECTION",
    ()=>SEMATTRS_AWS_DYNAMODB_PROJECTION,
    "SEMATTRS_AWS_DYNAMODB_PROVISIONED_READ_CAPACITY",
    ()=>SEMATTRS_AWS_DYNAMODB_PROVISIONED_READ_CAPACITY,
    "SEMATTRS_AWS_DYNAMODB_PROVISIONED_WRITE_CAPACITY",
    ()=>SEMATTRS_AWS_DYNAMODB_PROVISIONED_WRITE_CAPACITY,
    "SEMATTRS_AWS_DYNAMODB_SCANNED_COUNT",
    ()=>SEMATTRS_AWS_DYNAMODB_SCANNED_COUNT,
    "SEMATTRS_AWS_DYNAMODB_SCAN_FORWARD",
    ()=>SEMATTRS_AWS_DYNAMODB_SCAN_FORWARD,
    "SEMATTRS_AWS_DYNAMODB_SEGMENT",
    ()=>SEMATTRS_AWS_DYNAMODB_SEGMENT,
    "SEMATTRS_AWS_DYNAMODB_SELECT",
    ()=>SEMATTRS_AWS_DYNAMODB_SELECT,
    "SEMATTRS_AWS_DYNAMODB_TABLE_COUNT",
    ()=>SEMATTRS_AWS_DYNAMODB_TABLE_COUNT,
    "SEMATTRS_AWS_DYNAMODB_TABLE_NAMES",
    ()=>SEMATTRS_AWS_DYNAMODB_TABLE_NAMES,
    "SEMATTRS_AWS_DYNAMODB_TOTAL_SEGMENTS",
    ()=>SEMATTRS_AWS_DYNAMODB_TOTAL_SEGMENTS,
    "SEMATTRS_AWS_LAMBDA_INVOKED_ARN",
    ()=>SEMATTRS_AWS_LAMBDA_INVOKED_ARN,
    "SEMATTRS_CODE_FILEPATH",
    ()=>SEMATTRS_CODE_FILEPATH,
    "SEMATTRS_CODE_FUNCTION",
    ()=>SEMATTRS_CODE_FUNCTION,
    "SEMATTRS_CODE_LINENO",
    ()=>SEMATTRS_CODE_LINENO,
    "SEMATTRS_CODE_NAMESPACE",
    ()=>SEMATTRS_CODE_NAMESPACE,
    "SEMATTRS_DB_CASSANDRA_CONSISTENCY_LEVEL",
    ()=>SEMATTRS_DB_CASSANDRA_CONSISTENCY_LEVEL,
    "SEMATTRS_DB_CASSANDRA_COORDINATOR_DC",
    ()=>SEMATTRS_DB_CASSANDRA_COORDINATOR_DC,
    "SEMATTRS_DB_CASSANDRA_COORDINATOR_ID",
    ()=>SEMATTRS_DB_CASSANDRA_COORDINATOR_ID,
    "SEMATTRS_DB_CASSANDRA_IDEMPOTENCE",
    ()=>SEMATTRS_DB_CASSANDRA_IDEMPOTENCE,
    "SEMATTRS_DB_CASSANDRA_KEYSPACE",
    ()=>SEMATTRS_DB_CASSANDRA_KEYSPACE,
    "SEMATTRS_DB_CASSANDRA_PAGE_SIZE",
    ()=>SEMATTRS_DB_CASSANDRA_PAGE_SIZE,
    "SEMATTRS_DB_CASSANDRA_SPECULATIVE_EXECUTION_COUNT",
    ()=>SEMATTRS_DB_CASSANDRA_SPECULATIVE_EXECUTION_COUNT,
    "SEMATTRS_DB_CASSANDRA_TABLE",
    ()=>SEMATTRS_DB_CASSANDRA_TABLE,
    "SEMATTRS_DB_CONNECTION_STRING",
    ()=>SEMATTRS_DB_CONNECTION_STRING,
    "SEMATTRS_DB_HBASE_NAMESPACE",
    ()=>SEMATTRS_DB_HBASE_NAMESPACE,
    "SEMATTRS_DB_JDBC_DRIVER_CLASSNAME",
    ()=>SEMATTRS_DB_JDBC_DRIVER_CLASSNAME,
    "SEMATTRS_DB_MONGODB_COLLECTION",
    ()=>SEMATTRS_DB_MONGODB_COLLECTION,
    "SEMATTRS_DB_MSSQL_INSTANCE_NAME",
    ()=>SEMATTRS_DB_MSSQL_INSTANCE_NAME,
    "SEMATTRS_DB_NAME",
    ()=>SEMATTRS_DB_NAME,
    "SEMATTRS_DB_OPERATION",
    ()=>SEMATTRS_DB_OPERATION,
    "SEMATTRS_DB_REDIS_DATABASE_INDEX",
    ()=>SEMATTRS_DB_REDIS_DATABASE_INDEX,
    "SEMATTRS_DB_SQL_TABLE",
    ()=>SEMATTRS_DB_SQL_TABLE,
    "SEMATTRS_DB_STATEMENT",
    ()=>SEMATTRS_DB_STATEMENT,
    "SEMATTRS_DB_SYSTEM",
    ()=>SEMATTRS_DB_SYSTEM,
    "SEMATTRS_DB_USER",
    ()=>SEMATTRS_DB_USER,
    "SEMATTRS_ENDUSER_ID",
    ()=>SEMATTRS_ENDUSER_ID,
    "SEMATTRS_ENDUSER_ROLE",
    ()=>SEMATTRS_ENDUSER_ROLE,
    "SEMATTRS_ENDUSER_SCOPE",
    ()=>SEMATTRS_ENDUSER_SCOPE,
    "SEMATTRS_EXCEPTION_ESCAPED",
    ()=>SEMATTRS_EXCEPTION_ESCAPED,
    "SEMATTRS_EXCEPTION_MESSAGE",
    ()=>SEMATTRS_EXCEPTION_MESSAGE,
    "SEMATTRS_EXCEPTION_STACKTRACE",
    ()=>SEMATTRS_EXCEPTION_STACKTRACE,
    "SEMATTRS_EXCEPTION_TYPE",
    ()=>SEMATTRS_EXCEPTION_TYPE,
    "SEMATTRS_FAAS_COLDSTART",
    ()=>SEMATTRS_FAAS_COLDSTART,
    "SEMATTRS_FAAS_CRON",
    ()=>SEMATTRS_FAAS_CRON,
    "SEMATTRS_FAAS_DOCUMENT_COLLECTION",
    ()=>SEMATTRS_FAAS_DOCUMENT_COLLECTION,
    "SEMATTRS_FAAS_DOCUMENT_NAME",
    ()=>SEMATTRS_FAAS_DOCUMENT_NAME,
    "SEMATTRS_FAAS_DOCUMENT_OPERATION",
    ()=>SEMATTRS_FAAS_DOCUMENT_OPERATION,
    "SEMATTRS_FAAS_DOCUMENT_TIME",
    ()=>SEMATTRS_FAAS_DOCUMENT_TIME,
    "SEMATTRS_FAAS_EXECUTION",
    ()=>SEMATTRS_FAAS_EXECUTION,
    "SEMATTRS_FAAS_INVOKED_NAME",
    ()=>SEMATTRS_FAAS_INVOKED_NAME,
    "SEMATTRS_FAAS_INVOKED_PROVIDER",
    ()=>SEMATTRS_FAAS_INVOKED_PROVIDER,
    "SEMATTRS_FAAS_INVOKED_REGION",
    ()=>SEMATTRS_FAAS_INVOKED_REGION,
    "SEMATTRS_FAAS_TIME",
    ()=>SEMATTRS_FAAS_TIME,
    "SEMATTRS_FAAS_TRIGGER",
    ()=>SEMATTRS_FAAS_TRIGGER,
    "SEMATTRS_HTTP_CLIENT_IP",
    ()=>SEMATTRS_HTTP_CLIENT_IP,
    "SEMATTRS_HTTP_FLAVOR",
    ()=>SEMATTRS_HTTP_FLAVOR,
    "SEMATTRS_HTTP_HOST",
    ()=>SEMATTRS_HTTP_HOST,
    "SEMATTRS_HTTP_METHOD",
    ()=>SEMATTRS_HTTP_METHOD,
    "SEMATTRS_HTTP_REQUEST_CONTENT_LENGTH",
    ()=>SEMATTRS_HTTP_REQUEST_CONTENT_LENGTH,
    "SEMATTRS_HTTP_REQUEST_CONTENT_LENGTH_UNCOMPRESSED",
    ()=>SEMATTRS_HTTP_REQUEST_CONTENT_LENGTH_UNCOMPRESSED,
    "SEMATTRS_HTTP_RESPONSE_CONTENT_LENGTH",
    ()=>SEMATTRS_HTTP_RESPONSE_CONTENT_LENGTH,
    "SEMATTRS_HTTP_RESPONSE_CONTENT_LENGTH_UNCOMPRESSED",
    ()=>SEMATTRS_HTTP_RESPONSE_CONTENT_LENGTH_UNCOMPRESSED,
    "SEMATTRS_HTTP_ROUTE",
    ()=>SEMATTRS_HTTP_ROUTE,
    "SEMATTRS_HTTP_SCHEME",
    ()=>SEMATTRS_HTTP_SCHEME,
    "SEMATTRS_HTTP_SERVER_NAME",
    ()=>SEMATTRS_HTTP_SERVER_NAME,
    "SEMATTRS_HTTP_STATUS_CODE",
    ()=>SEMATTRS_HTTP_STATUS_CODE,
    "SEMATTRS_HTTP_TARGET",
    ()=>SEMATTRS_HTTP_TARGET,
    "SEMATTRS_HTTP_URL",
    ()=>SEMATTRS_HTTP_URL,
    "SEMATTRS_HTTP_USER_AGENT",
    ()=>SEMATTRS_HTTP_USER_AGENT,
    "SEMATTRS_MESSAGE_COMPRESSED_SIZE",
    ()=>SEMATTRS_MESSAGE_COMPRESSED_SIZE,
    "SEMATTRS_MESSAGE_ID",
    ()=>SEMATTRS_MESSAGE_ID,
    "SEMATTRS_MESSAGE_TYPE",
    ()=>SEMATTRS_MESSAGE_TYPE,
    "SEMATTRS_MESSAGE_UNCOMPRESSED_SIZE",
    ()=>SEMATTRS_MESSAGE_UNCOMPRESSED_SIZE,
    "SEMATTRS_MESSAGING_CONSUMER_ID",
    ()=>SEMATTRS_MESSAGING_CONSUMER_ID,
    "SEMATTRS_MESSAGING_CONVERSATION_ID",
    ()=>SEMATTRS_MESSAGING_CONVERSATION_ID,
    "SEMATTRS_MESSAGING_DESTINATION",
    ()=>SEMATTRS_MESSAGING_DESTINATION,
    "SEMATTRS_MESSAGING_DESTINATION_KIND",
    ()=>SEMATTRS_MESSAGING_DESTINATION_KIND,
    "SEMATTRS_MESSAGING_KAFKA_CLIENT_ID",
    ()=>SEMATTRS_MESSAGING_KAFKA_CLIENT_ID,
    "SEMATTRS_MESSAGING_KAFKA_CONSUMER_GROUP",
    ()=>SEMATTRS_MESSAGING_KAFKA_CONSUMER_GROUP,
    "SEMATTRS_MESSAGING_KAFKA_MESSAGE_KEY",
    ()=>SEMATTRS_MESSAGING_KAFKA_MESSAGE_KEY,
    "SEMATTRS_MESSAGING_KAFKA_PARTITION",
    ()=>SEMATTRS_MESSAGING_KAFKA_PARTITION,
    "SEMATTRS_MESSAGING_KAFKA_TOMBSTONE",
    ()=>SEMATTRS_MESSAGING_KAFKA_TOMBSTONE,
    "SEMATTRS_MESSAGING_MESSAGE_ID",
    ()=>SEMATTRS_MESSAGING_MESSAGE_ID,
    "SEMATTRS_MESSAGING_MESSAGE_PAYLOAD_COMPRESSED_SIZE_BYTES",
    ()=>SEMATTRS_MESSAGING_MESSAGE_PAYLOAD_COMPRESSED_SIZE_BYTES,
    "SEMATTRS_MESSAGING_MESSAGE_PAYLOAD_SIZE_BYTES",
    ()=>SEMATTRS_MESSAGING_MESSAGE_PAYLOAD_SIZE_BYTES,
    "SEMATTRS_MESSAGING_OPERATION",
    ()=>SEMATTRS_MESSAGING_OPERATION,
    "SEMATTRS_MESSAGING_PROTOCOL",
    ()=>SEMATTRS_MESSAGING_PROTOCOL,
    "SEMATTRS_MESSAGING_PROTOCOL_VERSION",
    ()=>SEMATTRS_MESSAGING_PROTOCOL_VERSION,
    "SEMATTRS_MESSAGING_RABBITMQ_ROUTING_KEY",
    ()=>SEMATTRS_MESSAGING_RABBITMQ_ROUTING_KEY,
    "SEMATTRS_MESSAGING_SYSTEM",
    ()=>SEMATTRS_MESSAGING_SYSTEM,
    "SEMATTRS_MESSAGING_TEMP_DESTINATION",
    ()=>SEMATTRS_MESSAGING_TEMP_DESTINATION,
    "SEMATTRS_MESSAGING_URL",
    ()=>SEMATTRS_MESSAGING_URL,
    "SEMATTRS_NET_HOST_CARRIER_ICC",
    ()=>SEMATTRS_NET_HOST_CARRIER_ICC,
    "SEMATTRS_NET_HOST_CARRIER_MCC",
    ()=>SEMATTRS_NET_HOST_CARRIER_MCC,
    "SEMATTRS_NET_HOST_CARRIER_MNC",
    ()=>SEMATTRS_NET_HOST_CARRIER_MNC,
    "SEMATTRS_NET_HOST_CARRIER_NAME",
    ()=>SEMATTRS_NET_HOST_CARRIER_NAME,
    "SEMATTRS_NET_HOST_CONNECTION_SUBTYPE",
    ()=>SEMATTRS_NET_HOST_CONNECTION_SUBTYPE,
    "SEMATTRS_NET_HOST_CONNECTION_TYPE",
    ()=>SEMATTRS_NET_HOST_CONNECTION_TYPE,
    "SEMATTRS_NET_HOST_IP",
    ()=>SEMATTRS_NET_HOST_IP,
    "SEMATTRS_NET_HOST_NAME",
    ()=>SEMATTRS_NET_HOST_NAME,
    "SEMATTRS_NET_HOST_PORT",
    ()=>SEMATTRS_NET_HOST_PORT,
    "SEMATTRS_NET_PEER_IP",
    ()=>SEMATTRS_NET_PEER_IP,
    "SEMATTRS_NET_PEER_NAME",
    ()=>SEMATTRS_NET_PEER_NAME,
    "SEMATTRS_NET_PEER_PORT",
    ()=>SEMATTRS_NET_PEER_PORT,
    "SEMATTRS_NET_TRANSPORT",
    ()=>SEMATTRS_NET_TRANSPORT,
    "SEMATTRS_PEER_SERVICE",
    ()=>SEMATTRS_PEER_SERVICE,
    "SEMATTRS_RPC_GRPC_STATUS_CODE",
    ()=>SEMATTRS_RPC_GRPC_STATUS_CODE,
    "SEMATTRS_RPC_JSONRPC_ERROR_CODE",
    ()=>SEMATTRS_RPC_JSONRPC_ERROR_CODE,
    "SEMATTRS_RPC_JSONRPC_ERROR_MESSAGE",
    ()=>SEMATTRS_RPC_JSONRPC_ERROR_MESSAGE,
    "SEMATTRS_RPC_JSONRPC_REQUEST_ID",
    ()=>SEMATTRS_RPC_JSONRPC_REQUEST_ID,
    "SEMATTRS_RPC_JSONRPC_VERSION",
    ()=>SEMATTRS_RPC_JSONRPC_VERSION,
    "SEMATTRS_RPC_METHOD",
    ()=>SEMATTRS_RPC_METHOD,
    "SEMATTRS_RPC_SERVICE",
    ()=>SEMATTRS_RPC_SERVICE,
    "SEMATTRS_RPC_SYSTEM",
    ()=>SEMATTRS_RPC_SYSTEM,
    "SEMATTRS_THREAD_ID",
    ()=>SEMATTRS_THREAD_ID,
    "SEMATTRS_THREAD_NAME",
    ()=>SEMATTRS_THREAD_NAME,
    "SemanticAttributes",
    ()=>SemanticAttributes
]);
/*
 * Copyright The OpenTelemetry Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$semantic$2d$conventions$2f$build$2f$esm$2f$internal$2f$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@opentelemetry/semantic-conventions/build/esm/internal/utils.js [app-route] (ecmascript)");
;
//----------------------------------------------------------------------------------------------------------
// DO NOT EDIT, this is an Auto-generated file from scripts/semconv/templates//templates/SemanticAttributes.ts.j2
//----------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------
// Constant values for SemanticAttributes
//----------------------------------------------------------------------------------------------------------
// Temporary local constants to assign to the individual exports and the namespaced version
// Required to avoid the namespace exports using the unminifiable export names for some package types
const TMP_AWS_LAMBDA_INVOKED_ARN = 'aws.lambda.invoked_arn';
const TMP_DB_SYSTEM = 'db.system';
const TMP_DB_CONNECTION_STRING = 'db.connection_string';
const TMP_DB_USER = 'db.user';
const TMP_DB_JDBC_DRIVER_CLASSNAME = 'db.jdbc.driver_classname';
const TMP_DB_NAME = 'db.name';
const TMP_DB_STATEMENT = 'db.statement';
const TMP_DB_OPERATION = 'db.operation';
const TMP_DB_MSSQL_INSTANCE_NAME = 'db.mssql.instance_name';
const TMP_DB_CASSANDRA_KEYSPACE = 'db.cassandra.keyspace';
const TMP_DB_CASSANDRA_PAGE_SIZE = 'db.cassandra.page_size';
const TMP_DB_CASSANDRA_CONSISTENCY_LEVEL = 'db.cassandra.consistency_level';
const TMP_DB_CASSANDRA_TABLE = 'db.cassandra.table';
const TMP_DB_CASSANDRA_IDEMPOTENCE = 'db.cassandra.idempotence';
const TMP_DB_CASSANDRA_SPECULATIVE_EXECUTION_COUNT = 'db.cassandra.speculative_execution_count';
const TMP_DB_CASSANDRA_COORDINATOR_ID = 'db.cassandra.coordinator.id';
const TMP_DB_CASSANDRA_COORDINATOR_DC = 'db.cassandra.coordinator.dc';
const TMP_DB_HBASE_NAMESPACE = 'db.hbase.namespace';
const TMP_DB_REDIS_DATABASE_INDEX = 'db.redis.database_index';
const TMP_DB_MONGODB_COLLECTION = 'db.mongodb.collection';
const TMP_DB_SQL_TABLE = 'db.sql.table';
const TMP_EXCEPTION_TYPE = 'exception.type';
const TMP_EXCEPTION_MESSAGE = 'exception.message';
const TMP_EXCEPTION_STACKTRACE = 'exception.stacktrace';
const TMP_EXCEPTION_ESCAPED = 'exception.escaped';
const TMP_FAAS_TRIGGER = 'faas.trigger';
const TMP_FAAS_EXECUTION = 'faas.execution';
const TMP_FAAS_DOCUMENT_COLLECTION = 'faas.document.collection';
const TMP_FAAS_DOCUMENT_OPERATION = 'faas.document.operation';
const TMP_FAAS_DOCUMENT_TIME = 'faas.document.time';
const TMP_FAAS_DOCUMENT_NAME = 'faas.document.name';
const TMP_FAAS_TIME = 'faas.time';
const TMP_FAAS_CRON = 'faas.cron';
const TMP_FAAS_COLDSTART = 'faas.coldstart';
const TMP_FAAS_INVOKED_NAME = 'faas.invoked_name';
const TMP_FAAS_INVOKED_PROVIDER = 'faas.invoked_provider';
const TMP_FAAS_INVOKED_REGION = 'faas.invoked_region';
const TMP_NET_TRANSPORT = 'net.transport';
const TMP_NET_PEER_IP = 'net.peer.ip';
const TMP_NET_PEER_PORT = 'net.peer.port';
const TMP_NET_PEER_NAME = 'net.peer.name';
const TMP_NET_HOST_IP = 'net.host.ip';
const TMP_NET_HOST_PORT = 'net.host.port';
const TMP_NET_HOST_NAME = 'net.host.name';
const TMP_NET_HOST_CONNECTION_TYPE = 'net.host.connection.type';
const TMP_NET_HOST_CONNECTION_SUBTYPE = 'net.host.connection.subtype';
const TMP_NET_HOST_CARRIER_NAME = 'net.host.carrier.name';
const TMP_NET_HOST_CARRIER_MCC = 'net.host.carrier.mcc';
const TMP_NET_HOST_CARRIER_MNC = 'net.host.carrier.mnc';
const TMP_NET_HOST_CARRIER_ICC = 'net.host.carrier.icc';
const TMP_PEER_SERVICE = 'peer.service';
const TMP_ENDUSER_ID = 'enduser.id';
const TMP_ENDUSER_ROLE = 'enduser.role';
const TMP_ENDUSER_SCOPE = 'enduser.scope';
const TMP_THREAD_ID = 'thread.id';
const TMP_THREAD_NAME = 'thread.name';
const TMP_CODE_FUNCTION = 'code.function';
const TMP_CODE_NAMESPACE = 'code.namespace';
const TMP_CODE_FILEPATH = 'code.filepath';
const TMP_CODE_LINENO = 'code.lineno';
const TMP_HTTP_METHOD = 'http.method';
const TMP_HTTP_URL = 'http.url';
const TMP_HTTP_TARGET = 'http.target';
const TMP_HTTP_HOST = 'http.host';
const TMP_HTTP_SCHEME = 'http.scheme';
const TMP_HTTP_STATUS_CODE = 'http.status_code';
const TMP_HTTP_FLAVOR = 'http.flavor';
const TMP_HTTP_USER_AGENT = 'http.user_agent';
const TMP_HTTP_REQUEST_CONTENT_LENGTH = 'http.request_content_length';
const TMP_HTTP_REQUEST_CONTENT_LENGTH_UNCOMPRESSED = 'http.request_content_length_uncompressed';
const TMP_HTTP_RESPONSE_CONTENT_LENGTH = 'http.response_content_length';
const TMP_HTTP_RESPONSE_CONTENT_LENGTH_UNCOMPRESSED = 'http.response_content_length_uncompressed';
const TMP_HTTP_SERVER_NAME = 'http.server_name';
const TMP_HTTP_ROUTE = 'http.route';
const TMP_HTTP_CLIENT_IP = 'http.client_ip';
const TMP_AWS_DYNAMODB_TABLE_NAMES = 'aws.dynamodb.table_names';
const TMP_AWS_DYNAMODB_CONSUMED_CAPACITY = 'aws.dynamodb.consumed_capacity';
const TMP_AWS_DYNAMODB_ITEM_COLLECTION_METRICS = 'aws.dynamodb.item_collection_metrics';
const TMP_AWS_DYNAMODB_PROVISIONED_READ_CAPACITY = 'aws.dynamodb.provisioned_read_capacity';
const TMP_AWS_DYNAMODB_PROVISIONED_WRITE_CAPACITY = 'aws.dynamodb.provisioned_write_capacity';
const TMP_AWS_DYNAMODB_CONSISTENT_READ = 'aws.dynamodb.consistent_read';
const TMP_AWS_DYNAMODB_PROJECTION = 'aws.dynamodb.projection';
const TMP_AWS_DYNAMODB_LIMIT = 'aws.dynamodb.limit';
const TMP_AWS_DYNAMODB_ATTRIBUTES_TO_GET = 'aws.dynamodb.attributes_to_get';
const TMP_AWS_DYNAMODB_INDEX_NAME = 'aws.dynamodb.index_name';
const TMP_AWS_DYNAMODB_SELECT = 'aws.dynamodb.select';
const TMP_AWS_DYNAMODB_GLOBAL_SECONDARY_INDEXES = 'aws.dynamodb.global_secondary_indexes';
const TMP_AWS_DYNAMODB_LOCAL_SECONDARY_INDEXES = 'aws.dynamodb.local_secondary_indexes';
const TMP_AWS_DYNAMODB_EXCLUSIVE_START_TABLE = 'aws.dynamodb.exclusive_start_table';
const TMP_AWS_DYNAMODB_TABLE_COUNT = 'aws.dynamodb.table_count';
const TMP_AWS_DYNAMODB_SCAN_FORWARD = 'aws.dynamodb.scan_forward';
const TMP_AWS_DYNAMODB_SEGMENT = 'aws.dynamodb.segment';
const TMP_AWS_DYNAMODB_TOTAL_SEGMENTS = 'aws.dynamodb.total_segments';
const TMP_AWS_DYNAMODB_COUNT = 'aws.dynamodb.count';
const TMP_AWS_DYNAMODB_SCANNED_COUNT = 'aws.dynamodb.scanned_count';
const TMP_AWS_DYNAMODB_ATTRIBUTE_DEFINITIONS = 'aws.dynamodb.attribute_definitions';
const TMP_AWS_DYNAMODB_GLOBAL_SECONDARY_INDEX_UPDATES = 'aws.dynamodb.global_secondary_index_updates';
const TMP_MESSAGING_SYSTEM = 'messaging.system';
const TMP_MESSAGING_DESTINATION = 'messaging.destination';
const TMP_MESSAGING_DESTINATION_KIND = 'messaging.destination_kind';
const TMP_MESSAGING_TEMP_DESTINATION = 'messaging.temp_destination';
const TMP_MESSAGING_PROTOCOL = 'messaging.protocol';
const TMP_MESSAGING_PROTOCOL_VERSION = 'messaging.protocol_version';
const TMP_MESSAGING_URL = 'messaging.url';
const TMP_MESSAGING_MESSAGE_ID = 'messaging.message_id';
const TMP_MESSAGING_CONVERSATION_ID = 'messaging.conversation_id';
const TMP_MESSAGING_MESSAGE_PAYLOAD_SIZE_BYTES = 'messaging.message_payload_size_bytes';
const TMP_MESSAGING_MESSAGE_PAYLOAD_COMPRESSED_SIZE_BYTES = 'messaging.message_payload_compressed_size_bytes';
const TMP_MESSAGING_OPERATION = 'messaging.operation';
const TMP_MESSAGING_CONSUMER_ID = 'messaging.consumer_id';
const TMP_MESSAGING_RABBITMQ_ROUTING_KEY = 'messaging.rabbitmq.routing_key';
const TMP_MESSAGING_KAFKA_MESSAGE_KEY = 'messaging.kafka.message_key';
const TMP_MESSAGING_KAFKA_CONSUMER_GROUP = 'messaging.kafka.consumer_group';
const TMP_MESSAGING_KAFKA_CLIENT_ID = 'messaging.kafka.client_id';
const TMP_MESSAGING_KAFKA_PARTITION = 'messaging.kafka.partition';
const TMP_MESSAGING_KAFKA_TOMBSTONE = 'messaging.kafka.tombstone';
const TMP_RPC_SYSTEM = 'rpc.system';
const TMP_RPC_SERVICE = 'rpc.service';
const TMP_RPC_METHOD = 'rpc.method';
const TMP_RPC_GRPC_STATUS_CODE = 'rpc.grpc.status_code';
const TMP_RPC_JSONRPC_VERSION = 'rpc.jsonrpc.version';
const TMP_RPC_JSONRPC_REQUEST_ID = 'rpc.jsonrpc.request_id';
const TMP_RPC_JSONRPC_ERROR_CODE = 'rpc.jsonrpc.error_code';
const TMP_RPC_JSONRPC_ERROR_MESSAGE = 'rpc.jsonrpc.error_message';
const TMP_MESSAGE_TYPE = 'message.type';
const TMP_MESSAGE_ID = 'message.id';
const TMP_MESSAGE_COMPRESSED_SIZE = 'message.compressed_size';
const TMP_MESSAGE_UNCOMPRESSED_SIZE = 'message.uncompressed_size';
const SEMATTRS_AWS_LAMBDA_INVOKED_ARN = TMP_AWS_LAMBDA_INVOKED_ARN;
const SEMATTRS_DB_SYSTEM = TMP_DB_SYSTEM;
const SEMATTRS_DB_CONNECTION_STRING = TMP_DB_CONNECTION_STRING;
const SEMATTRS_DB_USER = TMP_DB_USER;
const SEMATTRS_DB_JDBC_DRIVER_CLASSNAME = TMP_DB_JDBC_DRIVER_CLASSNAME;
const SEMATTRS_DB_NAME = TMP_DB_NAME;
const SEMATTRS_DB_STATEMENT = TMP_DB_STATEMENT;
const SEMATTRS_DB_OPERATION = TMP_DB_OPERATION;
const SEMATTRS_DB_MSSQL_INSTANCE_NAME = TMP_DB_MSSQL_INSTANCE_NAME;
const SEMATTRS_DB_CASSANDRA_KEYSPACE = TMP_DB_CASSANDRA_KEYSPACE;
const SEMATTRS_DB_CASSANDRA_PAGE_SIZE = TMP_DB_CASSANDRA_PAGE_SIZE;
const SEMATTRS_DB_CASSANDRA_CONSISTENCY_LEVEL = TMP_DB_CASSANDRA_CONSISTENCY_LEVEL;
const SEMATTRS_DB_CASSANDRA_TABLE = TMP_DB_CASSANDRA_TABLE;
const SEMATTRS_DB_CASSANDRA_IDEMPOTENCE = TMP_DB_CASSANDRA_IDEMPOTENCE;
const SEMATTRS_DB_CASSANDRA_SPECULATIVE_EXECUTION_COUNT = TMP_DB_CASSANDRA_SPECULATIVE_EXECUTION_COUNT;
const SEMATTRS_DB_CASSANDRA_COORDINATOR_ID = TMP_DB_CASSANDRA_COORDINATOR_ID;
const SEMATTRS_DB_CASSANDRA_COORDINATOR_DC = TMP_DB_CASSANDRA_COORDINATOR_DC;
const SEMATTRS_DB_HBASE_NAMESPACE = TMP_DB_HBASE_NAMESPACE;
const SEMATTRS_DB_REDIS_DATABASE_INDEX = TMP_DB_REDIS_DATABASE_INDEX;
const SEMATTRS_DB_MONGODB_COLLECTION = TMP_DB_MONGODB_COLLECTION;
const SEMATTRS_DB_SQL_TABLE = TMP_DB_SQL_TABLE;
const SEMATTRS_EXCEPTION_TYPE = TMP_EXCEPTION_TYPE;
const SEMATTRS_EXCEPTION_MESSAGE = TMP_EXCEPTION_MESSAGE;
const SEMATTRS_EXCEPTION_STACKTRACE = TMP_EXCEPTION_STACKTRACE;
const SEMATTRS_EXCEPTION_ESCAPED = TMP_EXCEPTION_ESCAPED;
const SEMATTRS_FAAS_TRIGGER = TMP_FAAS_TRIGGER;
const SEMATTRS_FAAS_EXECUTION = TMP_FAAS_EXECUTION;
const SEMATTRS_FAAS_DOCUMENT_COLLECTION = TMP_FAAS_DOCUMENT_COLLECTION;
const SEMATTRS_FAAS_DOCUMENT_OPERATION = TMP_FAAS_DOCUMENT_OPERATION;
const SEMATTRS_FAAS_DOCUMENT_TIME = TMP_FAAS_DOCUMENT_TIME;
const SEMATTRS_FAAS_DOCUMENT_NAME = TMP_FAAS_DOCUMENT_NAME;
const SEMATTRS_FAAS_TIME = TMP_FAAS_TIME;
const SEMATTRS_FAAS_CRON = TMP_FAAS_CRON;
const SEMATTRS_FAAS_COLDSTART = TMP_FAAS_COLDSTART;
const SEMATTRS_FAAS_INVOKED_NAME = TMP_FAAS_INVOKED_NAME;
const SEMATTRS_FAAS_INVOKED_PROVIDER = TMP_FAAS_INVOKED_PROVIDER;
const SEMATTRS_FAAS_INVOKED_REGION = TMP_FAAS_INVOKED_REGION;
const SEMATTRS_NET_TRANSPORT = TMP_NET_TRANSPORT;
const SEMATTRS_NET_PEER_IP = TMP_NET_PEER_IP;
const SEMATTRS_NET_PEER_PORT = TMP_NET_PEER_PORT;
const SEMATTRS_NET_PEER_NAME = TMP_NET_PEER_NAME;
const SEMATTRS_NET_HOST_IP = TMP_NET_HOST_IP;
const SEMATTRS_NET_HOST_PORT = TMP_NET_HOST_PORT;
const SEMATTRS_NET_HOST_NAME = TMP_NET_HOST_NAME;
const SEMATTRS_NET_HOST_CONNECTION_TYPE = TMP_NET_HOST_CONNECTION_TYPE;
const SEMATTRS_NET_HOST_CONNECTION_SUBTYPE = TMP_NET_HOST_CONNECTION_SUBTYPE;
const SEMATTRS_NET_HOST_CARRIER_NAME = TMP_NET_HOST_CARRIER_NAME;
const SEMATTRS_NET_HOST_CARRIER_MCC = TMP_NET_HOST_CARRIER_MCC;
const SEMATTRS_NET_HOST_CARRIER_MNC = TMP_NET_HOST_CARRIER_MNC;
const SEMATTRS_NET_HOST_CARRIER_ICC = TMP_NET_HOST_CARRIER_ICC;
const SEMATTRS_PEER_SERVICE = TMP_PEER_SERVICE;
const SEMATTRS_ENDUSER_ID = TMP_ENDUSER_ID;
const SEMATTRS_ENDUSER_ROLE = TMP_ENDUSER_ROLE;
const SEMATTRS_ENDUSER_SCOPE = TMP_ENDUSER_SCOPE;
const SEMATTRS_THREAD_ID = TMP_THREAD_ID;
const SEMATTRS_THREAD_NAME = TMP_THREAD_NAME;
const SEMATTRS_CODE_FUNCTION = TMP_CODE_FUNCTION;
const SEMATTRS_CODE_NAMESPACE = TMP_CODE_NAMESPACE;
const SEMATTRS_CODE_FILEPATH = TMP_CODE_FILEPATH;
const SEMATTRS_CODE_LINENO = TMP_CODE_LINENO;
const SEMATTRS_HTTP_METHOD = TMP_HTTP_METHOD;
const SEMATTRS_HTTP_URL = TMP_HTTP_URL;
const SEMATTRS_HTTP_TARGET = TMP_HTTP_TARGET;
const SEMATTRS_HTTP_HOST = TMP_HTTP_HOST;
const SEMATTRS_HTTP_SCHEME = TMP_HTTP_SCHEME;
const SEMATTRS_HTTP_STATUS_CODE = TMP_HTTP_STATUS_CODE;
const SEMATTRS_HTTP_FLAVOR = TMP_HTTP_FLAVOR;
const SEMATTRS_HTTP_USER_AGENT = TMP_HTTP_USER_AGENT;
const SEMATTRS_HTTP_REQUEST_CONTENT_LENGTH = TMP_HTTP_REQUEST_CONTENT_LENGTH;
const SEMATTRS_HTTP_REQUEST_CONTENT_LENGTH_UNCOMPRESSED = TMP_HTTP_REQUEST_CONTENT_LENGTH_UNCOMPRESSED;
const SEMATTRS_HTTP_RESPONSE_CONTENT_LENGTH = TMP_HTTP_RESPONSE_CONTENT_LENGTH;
const SEMATTRS_HTTP_RESPONSE_CONTENT_LENGTH_UNCOMPRESSED = TMP_HTTP_RESPONSE_CONTENT_LENGTH_UNCOMPRESSED;
const SEMATTRS_HTTP_SERVER_NAME = TMP_HTTP_SERVER_NAME;
const SEMATTRS_HTTP_ROUTE = TMP_HTTP_ROUTE;
const SEMATTRS_HTTP_CLIENT_IP = TMP_HTTP_CLIENT_IP;
const SEMATTRS_AWS_DYNAMODB_TABLE_NAMES = TMP_AWS_DYNAMODB_TABLE_NAMES;
const SEMATTRS_AWS_DYNAMODB_CONSUMED_CAPACITY = TMP_AWS_DYNAMODB_CONSUMED_CAPACITY;
const SEMATTRS_AWS_DYNAMODB_ITEM_COLLECTION_METRICS = TMP_AWS_DYNAMODB_ITEM_COLLECTION_METRICS;
const SEMATTRS_AWS_DYNAMODB_PROVISIONED_READ_CAPACITY = TMP_AWS_DYNAMODB_PROVISIONED_READ_CAPACITY;
const SEMATTRS_AWS_DYNAMODB_PROVISIONED_WRITE_CAPACITY = TMP_AWS_DYNAMODB_PROVISIONED_WRITE_CAPACITY;
const SEMATTRS_AWS_DYNAMODB_CONSISTENT_READ = TMP_AWS_DYNAMODB_CONSISTENT_READ;
const SEMATTRS_AWS_DYNAMODB_PROJECTION = TMP_AWS_DYNAMODB_PROJECTION;
const SEMATTRS_AWS_DYNAMODB_LIMIT = TMP_AWS_DYNAMODB_LIMIT;
const SEMATTRS_AWS_DYNAMODB_ATTRIBUTES_TO_GET = TMP_AWS_DYNAMODB_ATTRIBUTES_TO_GET;
const SEMATTRS_AWS_DYNAMODB_INDEX_NAME = TMP_AWS_DYNAMODB_INDEX_NAME;
const SEMATTRS_AWS_DYNAMODB_SELECT = TMP_AWS_DYNAMODB_SELECT;
const SEMATTRS_AWS_DYNAMODB_GLOBAL_SECONDARY_INDEXES = TMP_AWS_DYNAMODB_GLOBAL_SECONDARY_INDEXES;
const SEMATTRS_AWS_DYNAMODB_LOCAL_SECONDARY_INDEXES = TMP_AWS_DYNAMODB_LOCAL_SECONDARY_INDEXES;
const SEMATTRS_AWS_DYNAMODB_EXCLUSIVE_START_TABLE = TMP_AWS_DYNAMODB_EXCLUSIVE_START_TABLE;
const SEMATTRS_AWS_DYNAMODB_TABLE_COUNT = TMP_AWS_DYNAMODB_TABLE_COUNT;
const SEMATTRS_AWS_DYNAMODB_SCAN_FORWARD = TMP_AWS_DYNAMODB_SCAN_FORWARD;
const SEMATTRS_AWS_DYNAMODB_SEGMENT = TMP_AWS_DYNAMODB_SEGMENT;
const SEMATTRS_AWS_DYNAMODB_TOTAL_SEGMENTS = TMP_AWS_DYNAMODB_TOTAL_SEGMENTS;
const SEMATTRS_AWS_DYNAMODB_COUNT = TMP_AWS_DYNAMODB_COUNT;
const SEMATTRS_AWS_DYNAMODB_SCANNED_COUNT = TMP_AWS_DYNAMODB_SCANNED_COUNT;
const SEMATTRS_AWS_DYNAMODB_ATTRIBUTE_DEFINITIONS = TMP_AWS_DYNAMODB_ATTRIBUTE_DEFINITIONS;
const SEMATTRS_AWS_DYNAMODB_GLOBAL_SECONDARY_INDEX_UPDATES = TMP_AWS_DYNAMODB_GLOBAL_SECONDARY_INDEX_UPDATES;
const SEMATTRS_MESSAGING_SYSTEM = TMP_MESSAGING_SYSTEM;
const SEMATTRS_MESSAGING_DESTINATION = TMP_MESSAGING_DESTINATION;
const SEMATTRS_MESSAGING_DESTINATION_KIND = TMP_MESSAGING_DESTINATION_KIND;
const SEMATTRS_MESSAGING_TEMP_DESTINATION = TMP_MESSAGING_TEMP_DESTINATION;
const SEMATTRS_MESSAGING_PROTOCOL = TMP_MESSAGING_PROTOCOL;
const SEMATTRS_MESSAGING_PROTOCOL_VERSION = TMP_MESSAGING_PROTOCOL_VERSION;
const SEMATTRS_MESSAGING_URL = TMP_MESSAGING_URL;
const SEMATTRS_MESSAGING_MESSAGE_ID = TMP_MESSAGING_MESSAGE_ID;
const SEMATTRS_MESSAGING_CONVERSATION_ID = TMP_MESSAGING_CONVERSATION_ID;
const SEMATTRS_MESSAGING_MESSAGE_PAYLOAD_SIZE_BYTES = TMP_MESSAGING_MESSAGE_PAYLOAD_SIZE_BYTES;
const SEMATTRS_MESSAGING_MESSAGE_PAYLOAD_COMPRESSED_SIZE_BYTES = TMP_MESSAGING_MESSAGE_PAYLOAD_COMPRESSED_SIZE_BYTES;
const SEMATTRS_MESSAGING_OPERATION = TMP_MESSAGING_OPERATION;
const SEMATTRS_MESSAGING_CONSUMER_ID = TMP_MESSAGING_CONSUMER_ID;
const SEMATTRS_MESSAGING_RABBITMQ_ROUTING_KEY = TMP_MESSAGING_RABBITMQ_ROUTING_KEY;
const SEMATTRS_MESSAGING_KAFKA_MESSAGE_KEY = TMP_MESSAGING_KAFKA_MESSAGE_KEY;
const SEMATTRS_MESSAGING_KAFKA_CONSUMER_GROUP = TMP_MESSAGING_KAFKA_CONSUMER_GROUP;
const SEMATTRS_MESSAGING_KAFKA_CLIENT_ID = TMP_MESSAGING_KAFKA_CLIENT_ID;
const SEMATTRS_MESSAGING_KAFKA_PARTITION = TMP_MESSAGING_KAFKA_PARTITION;
const SEMATTRS_MESSAGING_KAFKA_TOMBSTONE = TMP_MESSAGING_KAFKA_TOMBSTONE;
const SEMATTRS_RPC_SYSTEM = TMP_RPC_SYSTEM;
const SEMATTRS_RPC_SERVICE = TMP_RPC_SERVICE;
const SEMATTRS_RPC_METHOD = TMP_RPC_METHOD;
const SEMATTRS_RPC_GRPC_STATUS_CODE = TMP_RPC_GRPC_STATUS_CODE;
const SEMATTRS_RPC_JSONRPC_VERSION = TMP_RPC_JSONRPC_VERSION;
const SEMATTRS_RPC_JSONRPC_REQUEST_ID = TMP_RPC_JSONRPC_REQUEST_ID;
const SEMATTRS_RPC_JSONRPC_ERROR_CODE = TMP_RPC_JSONRPC_ERROR_CODE;
const SEMATTRS_RPC_JSONRPC_ERROR_MESSAGE = TMP_RPC_JSONRPC_ERROR_MESSAGE;
const SEMATTRS_MESSAGE_TYPE = TMP_MESSAGE_TYPE;
const SEMATTRS_MESSAGE_ID = TMP_MESSAGE_ID;
const SEMATTRS_MESSAGE_COMPRESSED_SIZE = TMP_MESSAGE_COMPRESSED_SIZE;
const SEMATTRS_MESSAGE_UNCOMPRESSED_SIZE = TMP_MESSAGE_UNCOMPRESSED_SIZE;
const SemanticAttributes = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$semantic$2d$conventions$2f$build$2f$esm$2f$internal$2f$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createConstMap"])([
    TMP_AWS_LAMBDA_INVOKED_ARN,
    TMP_DB_SYSTEM,
    TMP_DB_CONNECTION_STRING,
    TMP_DB_USER,
    TMP_DB_JDBC_DRIVER_CLASSNAME,
    TMP_DB_NAME,
    TMP_DB_STATEMENT,
    TMP_DB_OPERATION,
    TMP_DB_MSSQL_INSTANCE_NAME,
    TMP_DB_CASSANDRA_KEYSPACE,
    TMP_DB_CASSANDRA_PAGE_SIZE,
    TMP_DB_CASSANDRA_CONSISTENCY_LEVEL,
    TMP_DB_CASSANDRA_TABLE,
    TMP_DB_CASSANDRA_IDEMPOTENCE,
    TMP_DB_CASSANDRA_SPECULATIVE_EXECUTION_COUNT,
    TMP_DB_CASSANDRA_COORDINATOR_ID,
    TMP_DB_CASSANDRA_COORDINATOR_DC,
    TMP_DB_HBASE_NAMESPACE,
    TMP_DB_REDIS_DATABASE_INDEX,
    TMP_DB_MONGODB_COLLECTION,
    TMP_DB_SQL_TABLE,
    TMP_EXCEPTION_TYPE,
    TMP_EXCEPTION_MESSAGE,
    TMP_EXCEPTION_STACKTRACE,
    TMP_EXCEPTION_ESCAPED,
    TMP_FAAS_TRIGGER,
    TMP_FAAS_EXECUTION,
    TMP_FAAS_DOCUMENT_COLLECTION,
    TMP_FAAS_DOCUMENT_OPERATION,
    TMP_FAAS_DOCUMENT_TIME,
    TMP_FAAS_DOCUMENT_NAME,
    TMP_FAAS_TIME,
    TMP_FAAS_CRON,
    TMP_FAAS_COLDSTART,
    TMP_FAAS_INVOKED_NAME,
    TMP_FAAS_INVOKED_PROVIDER,
    TMP_FAAS_INVOKED_REGION,
    TMP_NET_TRANSPORT,
    TMP_NET_PEER_IP,
    TMP_NET_PEER_PORT,
    TMP_NET_PEER_NAME,
    TMP_NET_HOST_IP,
    TMP_NET_HOST_PORT,
    TMP_NET_HOST_NAME,
    TMP_NET_HOST_CONNECTION_TYPE,
    TMP_NET_HOST_CONNECTION_SUBTYPE,
    TMP_NET_HOST_CARRIER_NAME,
    TMP_NET_HOST_CARRIER_MCC,
    TMP_NET_HOST_CARRIER_MNC,
    TMP_NET_HOST_CARRIER_ICC,
    TMP_PEER_SERVICE,
    TMP_ENDUSER_ID,
    TMP_ENDUSER_ROLE,
    TMP_ENDUSER_SCOPE,
    TMP_THREAD_ID,
    TMP_THREAD_NAME,
    TMP_CODE_FUNCTION,
    TMP_CODE_NAMESPACE,
    TMP_CODE_FILEPATH,
    TMP_CODE_LINENO,
    TMP_HTTP_METHOD,
    TMP_HTTP_URL,
    TMP_HTTP_TARGET,
    TMP_HTTP_HOST,
    TMP_HTTP_SCHEME,
    TMP_HTTP_STATUS_CODE,
    TMP_HTTP_FLAVOR,
    TMP_HTTP_USER_AGENT,
    TMP_HTTP_REQUEST_CONTENT_LENGTH,
    TMP_HTTP_REQUEST_CONTENT_LENGTH_UNCOMPRESSED,
    TMP_HTTP_RESPONSE_CONTENT_LENGTH,
    TMP_HTTP_RESPONSE_CONTENT_LENGTH_UNCOMPRESSED,
    TMP_HTTP_SERVER_NAME,
    TMP_HTTP_ROUTE,
    TMP_HTTP_CLIENT_IP,
    TMP_AWS_DYNAMODB_TABLE_NAMES,
    TMP_AWS_DYNAMODB_CONSUMED_CAPACITY,
    TMP_AWS_DYNAMODB_ITEM_COLLECTION_METRICS,
    TMP_AWS_DYNAMODB_PROVISIONED_READ_CAPACITY,
    TMP_AWS_DYNAMODB_PROVISIONED_WRITE_CAPACITY,
    TMP_AWS_DYNAMODB_CONSISTENT_READ,
    TMP_AWS_DYNAMODB_PROJECTION,
    TMP_AWS_DYNAMODB_LIMIT,
    TMP_AWS_DYNAMODB_ATTRIBUTES_TO_GET,
    TMP_AWS_DYNAMODB_INDEX_NAME,
    TMP_AWS_DYNAMODB_SELECT,
    TMP_AWS_DYNAMODB_GLOBAL_SECONDARY_INDEXES,
    TMP_AWS_DYNAMODB_LOCAL_SECONDARY_INDEXES,
    TMP_AWS_DYNAMODB_EXCLUSIVE_START_TABLE,
    TMP_AWS_DYNAMODB_TABLE_COUNT,
    TMP_AWS_DYNAMODB_SCAN_FORWARD,
    TMP_AWS_DYNAMODB_SEGMENT,
    TMP_AWS_DYNAMODB_TOTAL_SEGMENTS,
    TMP_AWS_DYNAMODB_COUNT,
    TMP_AWS_DYNAMODB_SCANNED_COUNT,
    TMP_AWS_DYNAMODB_ATTRIBUTE_DEFINITIONS,
    TMP_AWS_DYNAMODB_GLOBAL_SECONDARY_INDEX_UPDATES,
    TMP_MESSAGING_SYSTEM,
    TMP_MESSAGING_DESTINATION,
    TMP_MESSAGING_DESTINATION_KIND,
    TMP_MESSAGING_TEMP_DESTINATION,
    TMP_MESSAGING_PROTOCOL,
    TMP_MESSAGING_PROTOCOL_VERSION,
    TMP_MESSAGING_URL,
    TMP_MESSAGING_MESSAGE_ID,
    TMP_MESSAGING_CONVERSATION_ID,
    TMP_MESSAGING_MESSAGE_PAYLOAD_SIZE_BYTES,
    TMP_MESSAGING_MESSAGE_PAYLOAD_COMPRESSED_SIZE_BYTES,
    TMP_MESSAGING_OPERATION,
    TMP_MESSAGING_CONSUMER_ID,
    TMP_MESSAGING_RABBITMQ_ROUTING_KEY,
    TMP_MESSAGING_KAFKA_MESSAGE_KEY,
    TMP_MESSAGING_KAFKA_CONSUMER_GROUP,
    TMP_MESSAGING_KAFKA_CLIENT_ID,
    TMP_MESSAGING_KAFKA_PARTITION,
    TMP_MESSAGING_KAFKA_TOMBSTONE,
    TMP_RPC_SYSTEM,
    TMP_RPC_SERVICE,
    TMP_RPC_METHOD,
    TMP_RPC_GRPC_STATUS_CODE,
    TMP_RPC_JSONRPC_VERSION,
    TMP_RPC_JSONRPC_REQUEST_ID,
    TMP_RPC_JSONRPC_ERROR_CODE,
    TMP_RPC_JSONRPC_ERROR_MESSAGE,
    TMP_MESSAGE_TYPE,
    TMP_MESSAGE_ID,
    TMP_MESSAGE_COMPRESSED_SIZE,
    TMP_MESSAGE_UNCOMPRESSED_SIZE
]);
/* ----------------------------------------------------------------------------------------------------------
 * Constant values for DbSystemValues enum definition
 *
 * An identifier for the database management system (DBMS) product being used. See below for a list of well-known identifiers.
 * ---------------------------------------------------------------------------------------------------------- */ // Temporary local constants to assign to the individual exports and the namespaced version
// Required to avoid the namespace exports using the unminifiable export names for some package types
const TMP_DBSYSTEMVALUES_OTHER_SQL = 'other_sql';
const TMP_DBSYSTEMVALUES_MSSQL = 'mssql';
const TMP_DBSYSTEMVALUES_MYSQL = 'mysql';
const TMP_DBSYSTEMVALUES_ORACLE = 'oracle';
const TMP_DBSYSTEMVALUES_DB2 = 'db2';
const TMP_DBSYSTEMVALUES_POSTGRESQL = 'postgresql';
const TMP_DBSYSTEMVALUES_REDSHIFT = 'redshift';
const TMP_DBSYSTEMVALUES_HIVE = 'hive';
const TMP_DBSYSTEMVALUES_CLOUDSCAPE = 'cloudscape';
const TMP_DBSYSTEMVALUES_HSQLDB = 'hsqldb';
const TMP_DBSYSTEMVALUES_PROGRESS = 'progress';
const TMP_DBSYSTEMVALUES_MAXDB = 'maxdb';
const TMP_DBSYSTEMVALUES_HANADB = 'hanadb';
const TMP_DBSYSTEMVALUES_INGRES = 'ingres';
const TMP_DBSYSTEMVALUES_FIRSTSQL = 'firstsql';
const TMP_DBSYSTEMVALUES_EDB = 'edb';
const TMP_DBSYSTEMVALUES_CACHE = 'cache';
const TMP_DBSYSTEMVALUES_ADABAS = 'adabas';
const TMP_DBSYSTEMVALUES_FIREBIRD = 'firebird';
const TMP_DBSYSTEMVALUES_DERBY = 'derby';
const TMP_DBSYSTEMVALUES_FILEMAKER = 'filemaker';
const TMP_DBSYSTEMVALUES_INFORMIX = 'informix';
const TMP_DBSYSTEMVALUES_INSTANTDB = 'instantdb';
const TMP_DBSYSTEMVALUES_INTERBASE = 'interbase';
const TMP_DBSYSTEMVALUES_MARIADB = 'mariadb';
const TMP_DBSYSTEMVALUES_NETEZZA = 'netezza';
const TMP_DBSYSTEMVALUES_PERVASIVE = 'pervasive';
const TMP_DBSYSTEMVALUES_POINTBASE = 'pointbase';
const TMP_DBSYSTEMVALUES_SQLITE = 'sqlite';
const TMP_DBSYSTEMVALUES_SYBASE = 'sybase';
const TMP_DBSYSTEMVALUES_TERADATA = 'teradata';
const TMP_DBSYSTEMVALUES_VERTICA = 'vertica';
const TMP_DBSYSTEMVALUES_H2 = 'h2';
const TMP_DBSYSTEMVALUES_COLDFUSION = 'coldfusion';
const TMP_DBSYSTEMVALUES_CASSANDRA = 'cassandra';
const TMP_DBSYSTEMVALUES_HBASE = 'hbase';
const TMP_DBSYSTEMVALUES_MONGODB = 'mongodb';
const TMP_DBSYSTEMVALUES_REDIS = 'redis';
const TMP_DBSYSTEMVALUES_COUCHBASE = 'couchbase';
const TMP_DBSYSTEMVALUES_COUCHDB = 'couchdb';
const TMP_DBSYSTEMVALUES_COSMOSDB = 'cosmosdb';
const TMP_DBSYSTEMVALUES_DYNAMODB = 'dynamodb';
const TMP_DBSYSTEMVALUES_NEO4J = 'neo4j';
const TMP_DBSYSTEMVALUES_GEODE = 'geode';
const TMP_DBSYSTEMVALUES_ELASTICSEARCH = 'elasticsearch';
const TMP_DBSYSTEMVALUES_MEMCACHED = 'memcached';
const TMP_DBSYSTEMVALUES_COCKROACHDB = 'cockroachdb';
const DBSYSTEMVALUES_OTHER_SQL = TMP_DBSYSTEMVALUES_OTHER_SQL;
const DBSYSTEMVALUES_MSSQL = TMP_DBSYSTEMVALUES_MSSQL;
const DBSYSTEMVALUES_MYSQL = TMP_DBSYSTEMVALUES_MYSQL;
const DBSYSTEMVALUES_ORACLE = TMP_DBSYSTEMVALUES_ORACLE;
const DBSYSTEMVALUES_DB2 = TMP_DBSYSTEMVALUES_DB2;
const DBSYSTEMVALUES_POSTGRESQL = TMP_DBSYSTEMVALUES_POSTGRESQL;
const DBSYSTEMVALUES_REDSHIFT = TMP_DBSYSTEMVALUES_REDSHIFT;
const DBSYSTEMVALUES_HIVE = TMP_DBSYSTEMVALUES_HIVE;
const DBSYSTEMVALUES_CLOUDSCAPE = TMP_DBSYSTEMVALUES_CLOUDSCAPE;
const DBSYSTEMVALUES_HSQLDB = TMP_DBSYSTEMVALUES_HSQLDB;
const DBSYSTEMVALUES_PROGRESS = TMP_DBSYSTEMVALUES_PROGRESS;
const DBSYSTEMVALUES_MAXDB = TMP_DBSYSTEMVALUES_MAXDB;
const DBSYSTEMVALUES_HANADB = TMP_DBSYSTEMVALUES_HANADB;
const DBSYSTEMVALUES_INGRES = TMP_DBSYSTEMVALUES_INGRES;
const DBSYSTEMVALUES_FIRSTSQL = TMP_DBSYSTEMVALUES_FIRSTSQL;
const DBSYSTEMVALUES_EDB = TMP_DBSYSTEMVALUES_EDB;
const DBSYSTEMVALUES_CACHE = TMP_DBSYSTEMVALUES_CACHE;
const DBSYSTEMVALUES_ADABAS = TMP_DBSYSTEMVALUES_ADABAS;
const DBSYSTEMVALUES_FIREBIRD = TMP_DBSYSTEMVALUES_FIREBIRD;
const DBSYSTEMVALUES_DERBY = TMP_DBSYSTEMVALUES_DERBY;
const DBSYSTEMVALUES_FILEMAKER = TMP_DBSYSTEMVALUES_FILEMAKER;
const DBSYSTEMVALUES_INFORMIX = TMP_DBSYSTEMVALUES_INFORMIX;
const DBSYSTEMVALUES_INSTANTDB = TMP_DBSYSTEMVALUES_INSTANTDB;
const DBSYSTEMVALUES_INTERBASE = TMP_DBSYSTEMVALUES_INTERBASE;
const DBSYSTEMVALUES_MARIADB = TMP_DBSYSTEMVALUES_MARIADB;
const DBSYSTEMVALUES_NETEZZA = TMP_DBSYSTEMVALUES_NETEZZA;
const DBSYSTEMVALUES_PERVASIVE = TMP_DBSYSTEMVALUES_PERVASIVE;
const DBSYSTEMVALUES_POINTBASE = TMP_DBSYSTEMVALUES_POINTBASE;
const DBSYSTEMVALUES_SQLITE = TMP_DBSYSTEMVALUES_SQLITE;
const DBSYSTEMVALUES_SYBASE = TMP_DBSYSTEMVALUES_SYBASE;
const DBSYSTEMVALUES_TERADATA = TMP_DBSYSTEMVALUES_TERADATA;
const DBSYSTEMVALUES_VERTICA = TMP_DBSYSTEMVALUES_VERTICA;
const DBSYSTEMVALUES_H2 = TMP_DBSYSTEMVALUES_H2;
const DBSYSTEMVALUES_COLDFUSION = TMP_DBSYSTEMVALUES_COLDFUSION;
const DBSYSTEMVALUES_CASSANDRA = TMP_DBSYSTEMVALUES_CASSANDRA;
const DBSYSTEMVALUES_HBASE = TMP_DBSYSTEMVALUES_HBASE;
const DBSYSTEMVALUES_MONGODB = TMP_DBSYSTEMVALUES_MONGODB;
const DBSYSTEMVALUES_REDIS = TMP_DBSYSTEMVALUES_REDIS;
const DBSYSTEMVALUES_COUCHBASE = TMP_DBSYSTEMVALUES_COUCHBASE;
const DBSYSTEMVALUES_COUCHDB = TMP_DBSYSTEMVALUES_COUCHDB;
const DBSYSTEMVALUES_COSMOSDB = TMP_DBSYSTEMVALUES_COSMOSDB;
const DBSYSTEMVALUES_DYNAMODB = TMP_DBSYSTEMVALUES_DYNAMODB;
const DBSYSTEMVALUES_NEO4J = TMP_DBSYSTEMVALUES_NEO4J;
const DBSYSTEMVALUES_GEODE = TMP_DBSYSTEMVALUES_GEODE;
const DBSYSTEMVALUES_ELASTICSEARCH = TMP_DBSYSTEMVALUES_ELASTICSEARCH;
const DBSYSTEMVALUES_MEMCACHED = TMP_DBSYSTEMVALUES_MEMCACHED;
const DBSYSTEMVALUES_COCKROACHDB = TMP_DBSYSTEMVALUES_COCKROACHDB;
const DbSystemValues = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$semantic$2d$conventions$2f$build$2f$esm$2f$internal$2f$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createConstMap"])([
    TMP_DBSYSTEMVALUES_OTHER_SQL,
    TMP_DBSYSTEMVALUES_MSSQL,
    TMP_DBSYSTEMVALUES_MYSQL,
    TMP_DBSYSTEMVALUES_ORACLE,
    TMP_DBSYSTEMVALUES_DB2,
    TMP_DBSYSTEMVALUES_POSTGRESQL,
    TMP_DBSYSTEMVALUES_REDSHIFT,
    TMP_DBSYSTEMVALUES_HIVE,
    TMP_DBSYSTEMVALUES_CLOUDSCAPE,
    TMP_DBSYSTEMVALUES_HSQLDB,
    TMP_DBSYSTEMVALUES_PROGRESS,
    TMP_DBSYSTEMVALUES_MAXDB,
    TMP_DBSYSTEMVALUES_HANADB,
    TMP_DBSYSTEMVALUES_INGRES,
    TMP_DBSYSTEMVALUES_FIRSTSQL,
    TMP_DBSYSTEMVALUES_EDB,
    TMP_DBSYSTEMVALUES_CACHE,
    TMP_DBSYSTEMVALUES_ADABAS,
    TMP_DBSYSTEMVALUES_FIREBIRD,
    TMP_DBSYSTEMVALUES_DERBY,
    TMP_DBSYSTEMVALUES_FILEMAKER,
    TMP_DBSYSTEMVALUES_INFORMIX,
    TMP_DBSYSTEMVALUES_INSTANTDB,
    TMP_DBSYSTEMVALUES_INTERBASE,
    TMP_DBSYSTEMVALUES_MARIADB,
    TMP_DBSYSTEMVALUES_NETEZZA,
    TMP_DBSYSTEMVALUES_PERVASIVE,
    TMP_DBSYSTEMVALUES_POINTBASE,
    TMP_DBSYSTEMVALUES_SQLITE,
    TMP_DBSYSTEMVALUES_SYBASE,
    TMP_DBSYSTEMVALUES_TERADATA,
    TMP_DBSYSTEMVALUES_VERTICA,
    TMP_DBSYSTEMVALUES_H2,
    TMP_DBSYSTEMVALUES_COLDFUSION,
    TMP_DBSYSTEMVALUES_CASSANDRA,
    TMP_DBSYSTEMVALUES_HBASE,
    TMP_DBSYSTEMVALUES_MONGODB,
    TMP_DBSYSTEMVALUES_REDIS,
    TMP_DBSYSTEMVALUES_COUCHBASE,
    TMP_DBSYSTEMVALUES_COUCHDB,
    TMP_DBSYSTEMVALUES_COSMOSDB,
    TMP_DBSYSTEMVALUES_DYNAMODB,
    TMP_DBSYSTEMVALUES_NEO4J,
    TMP_DBSYSTEMVALUES_GEODE,
    TMP_DBSYSTEMVALUES_ELASTICSEARCH,
    TMP_DBSYSTEMVALUES_MEMCACHED,
    TMP_DBSYSTEMVALUES_COCKROACHDB
]);
/* ----------------------------------------------------------------------------------------------------------
 * Constant values for DbCassandraConsistencyLevelValues enum definition
 *
 * The consistency level of the query. Based on consistency values from [CQL](https://docs.datastax.com/en/cassandra-oss/3.0/cassandra/dml/dmlConfigConsistency.html).
 * ---------------------------------------------------------------------------------------------------------- */ // Temporary local constants to assign to the individual exports and the namespaced version
// Required to avoid the namespace exports using the unminifiable export names for some package types
const TMP_DBCASSANDRACONSISTENCYLEVELVALUES_ALL = 'all';
const TMP_DBCASSANDRACONSISTENCYLEVELVALUES_EACH_QUORUM = 'each_quorum';
const TMP_DBCASSANDRACONSISTENCYLEVELVALUES_QUORUM = 'quorum';
const TMP_DBCASSANDRACONSISTENCYLEVELVALUES_LOCAL_QUORUM = 'local_quorum';
const TMP_DBCASSANDRACONSISTENCYLEVELVALUES_ONE = 'one';
const TMP_DBCASSANDRACONSISTENCYLEVELVALUES_TWO = 'two';
const TMP_DBCASSANDRACONSISTENCYLEVELVALUES_THREE = 'three';
const TMP_DBCASSANDRACONSISTENCYLEVELVALUES_LOCAL_ONE = 'local_one';
const TMP_DBCASSANDRACONSISTENCYLEVELVALUES_ANY = 'any';
const TMP_DBCASSANDRACONSISTENCYLEVELVALUES_SERIAL = 'serial';
const TMP_DBCASSANDRACONSISTENCYLEVELVALUES_LOCAL_SERIAL = 'local_serial';
const DBCASSANDRACONSISTENCYLEVELVALUES_ALL = TMP_DBCASSANDRACONSISTENCYLEVELVALUES_ALL;
const DBCASSANDRACONSISTENCYLEVELVALUES_EACH_QUORUM = TMP_DBCASSANDRACONSISTENCYLEVELVALUES_EACH_QUORUM;
const DBCASSANDRACONSISTENCYLEVELVALUES_QUORUM = TMP_DBCASSANDRACONSISTENCYLEVELVALUES_QUORUM;
const DBCASSANDRACONSISTENCYLEVELVALUES_LOCAL_QUORUM = TMP_DBCASSANDRACONSISTENCYLEVELVALUES_LOCAL_QUORUM;
const DBCASSANDRACONSISTENCYLEVELVALUES_ONE = TMP_DBCASSANDRACONSISTENCYLEVELVALUES_ONE;
const DBCASSANDRACONSISTENCYLEVELVALUES_TWO = TMP_DBCASSANDRACONSISTENCYLEVELVALUES_TWO;
const DBCASSANDRACONSISTENCYLEVELVALUES_THREE = TMP_DBCASSANDRACONSISTENCYLEVELVALUES_THREE;
const DBCASSANDRACONSISTENCYLEVELVALUES_LOCAL_ONE = TMP_DBCASSANDRACONSISTENCYLEVELVALUES_LOCAL_ONE;
const DBCASSANDRACONSISTENCYLEVELVALUES_ANY = TMP_DBCASSANDRACONSISTENCYLEVELVALUES_ANY;
const DBCASSANDRACONSISTENCYLEVELVALUES_SERIAL = TMP_DBCASSANDRACONSISTENCYLEVELVALUES_SERIAL;
const DBCASSANDRACONSISTENCYLEVELVALUES_LOCAL_SERIAL = TMP_DBCASSANDRACONSISTENCYLEVELVALUES_LOCAL_SERIAL;
const DbCassandraConsistencyLevelValues = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$semantic$2d$conventions$2f$build$2f$esm$2f$internal$2f$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createConstMap"])([
    TMP_DBCASSANDRACONSISTENCYLEVELVALUES_ALL,
    TMP_DBCASSANDRACONSISTENCYLEVELVALUES_EACH_QUORUM,
    TMP_DBCASSANDRACONSISTENCYLEVELVALUES_QUORUM,
    TMP_DBCASSANDRACONSISTENCYLEVELVALUES_LOCAL_QUORUM,
    TMP_DBCASSANDRACONSISTENCYLEVELVALUES_ONE,
    TMP_DBCASSANDRACONSISTENCYLEVELVALUES_TWO,
    TMP_DBCASSANDRACONSISTENCYLEVELVALUES_THREE,
    TMP_DBCASSANDRACONSISTENCYLEVELVALUES_LOCAL_ONE,
    TMP_DBCASSANDRACONSISTENCYLEVELVALUES_ANY,
    TMP_DBCASSANDRACONSISTENCYLEVELVALUES_SERIAL,
    TMP_DBCASSANDRACONSISTENCYLEVELVALUES_LOCAL_SERIAL
]);
/* ----------------------------------------------------------------------------------------------------------
 * Constant values for FaasTriggerValues enum definition
 *
 * Type of the trigger on which the function is executed.
 * ---------------------------------------------------------------------------------------------------------- */ // Temporary local constants to assign to the individual exports and the namespaced version
// Required to avoid the namespace exports using the unminifiable export names for some package types
const TMP_FAASTRIGGERVALUES_DATASOURCE = 'datasource';
const TMP_FAASTRIGGERVALUES_HTTP = 'http';
const TMP_FAASTRIGGERVALUES_PUBSUB = 'pubsub';
const TMP_FAASTRIGGERVALUES_TIMER = 'timer';
const TMP_FAASTRIGGERVALUES_OTHER = 'other';
const FAASTRIGGERVALUES_DATASOURCE = TMP_FAASTRIGGERVALUES_DATASOURCE;
const FAASTRIGGERVALUES_HTTP = TMP_FAASTRIGGERVALUES_HTTP;
const FAASTRIGGERVALUES_PUBSUB = TMP_FAASTRIGGERVALUES_PUBSUB;
const FAASTRIGGERVALUES_TIMER = TMP_FAASTRIGGERVALUES_TIMER;
const FAASTRIGGERVALUES_OTHER = TMP_FAASTRIGGERVALUES_OTHER;
const FaasTriggerValues = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$semantic$2d$conventions$2f$build$2f$esm$2f$internal$2f$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createConstMap"])([
    TMP_FAASTRIGGERVALUES_DATASOURCE,
    TMP_FAASTRIGGERVALUES_HTTP,
    TMP_FAASTRIGGERVALUES_PUBSUB,
    TMP_FAASTRIGGERVALUES_TIMER,
    TMP_FAASTRIGGERVALUES_OTHER
]);
/* ----------------------------------------------------------------------------------------------------------
 * Constant values for FaasDocumentOperationValues enum definition
 *
 * Describes the type of the operation that was performed on the data.
 * ---------------------------------------------------------------------------------------------------------- */ // Temporary local constants to assign to the individual exports and the namespaced version
// Required to avoid the namespace exports using the unminifiable export names for some package types
const TMP_FAASDOCUMENTOPERATIONVALUES_INSERT = 'insert';
const TMP_FAASDOCUMENTOPERATIONVALUES_EDIT = 'edit';
const TMP_FAASDOCUMENTOPERATIONVALUES_DELETE = 'delete';
const FAASDOCUMENTOPERATIONVALUES_INSERT = TMP_FAASDOCUMENTOPERATIONVALUES_INSERT;
const FAASDOCUMENTOPERATIONVALUES_EDIT = TMP_FAASDOCUMENTOPERATIONVALUES_EDIT;
const FAASDOCUMENTOPERATIONVALUES_DELETE = TMP_FAASDOCUMENTOPERATIONVALUES_DELETE;
const FaasDocumentOperationValues = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$semantic$2d$conventions$2f$build$2f$esm$2f$internal$2f$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createConstMap"])([
    TMP_FAASDOCUMENTOPERATIONVALUES_INSERT,
    TMP_FAASDOCUMENTOPERATIONVALUES_EDIT,
    TMP_FAASDOCUMENTOPERATIONVALUES_DELETE
]);
/* ----------------------------------------------------------------------------------------------------------
 * Constant values for FaasInvokedProviderValues enum definition
 *
 * The cloud provider of the invoked function.
 *
 * Note: SHOULD be equal to the `cloud.provider` resource attribute of the invoked function.
 * ---------------------------------------------------------------------------------------------------------- */ // Temporary local constants to assign to the individual exports and the namespaced version
// Required to avoid the namespace exports using the unminifiable export names for some package types
const TMP_FAASINVOKEDPROVIDERVALUES_ALIBABA_CLOUD = 'alibaba_cloud';
const TMP_FAASINVOKEDPROVIDERVALUES_AWS = 'aws';
const TMP_FAASINVOKEDPROVIDERVALUES_AZURE = 'azure';
const TMP_FAASINVOKEDPROVIDERVALUES_GCP = 'gcp';
const FAASINVOKEDPROVIDERVALUES_ALIBABA_CLOUD = TMP_FAASINVOKEDPROVIDERVALUES_ALIBABA_CLOUD;
const FAASINVOKEDPROVIDERVALUES_AWS = TMP_FAASINVOKEDPROVIDERVALUES_AWS;
const FAASINVOKEDPROVIDERVALUES_AZURE = TMP_FAASINVOKEDPROVIDERVALUES_AZURE;
const FAASINVOKEDPROVIDERVALUES_GCP = TMP_FAASINVOKEDPROVIDERVALUES_GCP;
const FaasInvokedProviderValues = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$semantic$2d$conventions$2f$build$2f$esm$2f$internal$2f$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createConstMap"])([
    TMP_FAASINVOKEDPROVIDERVALUES_ALIBABA_CLOUD,
    TMP_FAASINVOKEDPROVIDERVALUES_AWS,
    TMP_FAASINVOKEDPROVIDERVALUES_AZURE,
    TMP_FAASINVOKEDPROVIDERVALUES_GCP
]);
/* ----------------------------------------------------------------------------------------------------------
 * Constant values for NetTransportValues enum definition
 *
 * Transport protocol used. See note below.
 * ---------------------------------------------------------------------------------------------------------- */ // Temporary local constants to assign to the individual exports and the namespaced version
// Required to avoid the namespace exports using the unminifiable export names for some package types
const TMP_NETTRANSPORTVALUES_IP_TCP = 'ip_tcp';
const TMP_NETTRANSPORTVALUES_IP_UDP = 'ip_udp';
const TMP_NETTRANSPORTVALUES_IP = 'ip';
const TMP_NETTRANSPORTVALUES_UNIX = 'unix';
const TMP_NETTRANSPORTVALUES_PIPE = 'pipe';
const TMP_NETTRANSPORTVALUES_INPROC = 'inproc';
const TMP_NETTRANSPORTVALUES_OTHER = 'other';
const NETTRANSPORTVALUES_IP_TCP = TMP_NETTRANSPORTVALUES_IP_TCP;
const NETTRANSPORTVALUES_IP_UDP = TMP_NETTRANSPORTVALUES_IP_UDP;
const NETTRANSPORTVALUES_IP = TMP_NETTRANSPORTVALUES_IP;
const NETTRANSPORTVALUES_UNIX = TMP_NETTRANSPORTVALUES_UNIX;
const NETTRANSPORTVALUES_PIPE = TMP_NETTRANSPORTVALUES_PIPE;
const NETTRANSPORTVALUES_INPROC = TMP_NETTRANSPORTVALUES_INPROC;
const NETTRANSPORTVALUES_OTHER = TMP_NETTRANSPORTVALUES_OTHER;
const NetTransportValues = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$semantic$2d$conventions$2f$build$2f$esm$2f$internal$2f$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createConstMap"])([
    TMP_NETTRANSPORTVALUES_IP_TCP,
    TMP_NETTRANSPORTVALUES_IP_UDP,
    TMP_NETTRANSPORTVALUES_IP,
    TMP_NETTRANSPORTVALUES_UNIX,
    TMP_NETTRANSPORTVALUES_PIPE,
    TMP_NETTRANSPORTVALUES_INPROC,
    TMP_NETTRANSPORTVALUES_OTHER
]);
/* ----------------------------------------------------------------------------------------------------------
 * Constant values for NetHostConnectionTypeValues enum definition
 *
 * The internet connection type currently being used by the host.
 * ---------------------------------------------------------------------------------------------------------- */ // Temporary local constants to assign to the individual exports and the namespaced version
// Required to avoid the namespace exports using the unminifiable export names for some package types
const TMP_NETHOSTCONNECTIONTYPEVALUES_WIFI = 'wifi';
const TMP_NETHOSTCONNECTIONTYPEVALUES_WIRED = 'wired';
const TMP_NETHOSTCONNECTIONTYPEVALUES_CELL = 'cell';
const TMP_NETHOSTCONNECTIONTYPEVALUES_UNAVAILABLE = 'unavailable';
const TMP_NETHOSTCONNECTIONTYPEVALUES_UNKNOWN = 'unknown';
const NETHOSTCONNECTIONTYPEVALUES_WIFI = TMP_NETHOSTCONNECTIONTYPEVALUES_WIFI;
const NETHOSTCONNECTIONTYPEVALUES_WIRED = TMP_NETHOSTCONNECTIONTYPEVALUES_WIRED;
const NETHOSTCONNECTIONTYPEVALUES_CELL = TMP_NETHOSTCONNECTIONTYPEVALUES_CELL;
const NETHOSTCONNECTIONTYPEVALUES_UNAVAILABLE = TMP_NETHOSTCONNECTIONTYPEVALUES_UNAVAILABLE;
const NETHOSTCONNECTIONTYPEVALUES_UNKNOWN = TMP_NETHOSTCONNECTIONTYPEVALUES_UNKNOWN;
const NetHostConnectionTypeValues = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$semantic$2d$conventions$2f$build$2f$esm$2f$internal$2f$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createConstMap"])([
    TMP_NETHOSTCONNECTIONTYPEVALUES_WIFI,
    TMP_NETHOSTCONNECTIONTYPEVALUES_WIRED,
    TMP_NETHOSTCONNECTIONTYPEVALUES_CELL,
    TMP_NETHOSTCONNECTIONTYPEVALUES_UNAVAILABLE,
    TMP_NETHOSTCONNECTIONTYPEVALUES_UNKNOWN
]);
/* ----------------------------------------------------------------------------------------------------------
 * Constant values for NetHostConnectionSubtypeValues enum definition
 *
 * This describes more details regarding the connection.type. It may be the type of cell technology connection, but it could be used for describing details about a wifi connection.
 * ---------------------------------------------------------------------------------------------------------- */ // Temporary local constants to assign to the individual exports and the namespaced version
// Required to avoid the namespace exports using the unminifiable export names for some package types
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_GPRS = 'gprs';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_EDGE = 'edge';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_UMTS = 'umts';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_CDMA = 'cdma';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_EVDO_0 = 'evdo_0';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_EVDO_A = 'evdo_a';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_CDMA2000_1XRTT = 'cdma2000_1xrtt';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_HSDPA = 'hsdpa';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_HSUPA = 'hsupa';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_HSPA = 'hspa';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_IDEN = 'iden';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_EVDO_B = 'evdo_b';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_LTE = 'lte';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_EHRPD = 'ehrpd';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_HSPAP = 'hspap';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_GSM = 'gsm';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_TD_SCDMA = 'td_scdma';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_IWLAN = 'iwlan';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_NR = 'nr';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_NRNSA = 'nrnsa';
const TMP_NETHOSTCONNECTIONSUBTYPEVALUES_LTE_CA = 'lte_ca';
const NETHOSTCONNECTIONSUBTYPEVALUES_GPRS = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_GPRS;
const NETHOSTCONNECTIONSUBTYPEVALUES_EDGE = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_EDGE;
const NETHOSTCONNECTIONSUBTYPEVALUES_UMTS = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_UMTS;
const NETHOSTCONNECTIONSUBTYPEVALUES_CDMA = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_CDMA;
const NETHOSTCONNECTIONSUBTYPEVALUES_EVDO_0 = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_EVDO_0;
const NETHOSTCONNECTIONSUBTYPEVALUES_EVDO_A = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_EVDO_A;
const NETHOSTCONNECTIONSUBTYPEVALUES_CDMA2000_1XRTT = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_CDMA2000_1XRTT;
const NETHOSTCONNECTIONSUBTYPEVALUES_HSDPA = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_HSDPA;
const NETHOSTCONNECTIONSUBTYPEVALUES_HSUPA = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_HSUPA;
const NETHOSTCONNECTIONSUBTYPEVALUES_HSPA = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_HSPA;
const NETHOSTCONNECTIONSUBTYPEVALUES_IDEN = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_IDEN;
const NETHOSTCONNECTIONSUBTYPEVALUES_EVDO_B = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_EVDO_B;
const NETHOSTCONNECTIONSUBTYPEVALUES_LTE = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_LTE;
const NETHOSTCONNECTIONSUBTYPEVALUES_EHRPD = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_EHRPD;
const NETHOSTCONNECTIONSUBTYPEVALUES_HSPAP = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_HSPAP;
const NETHOSTCONNECTIONSUBTYPEVALUES_GSM = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_GSM;
const NETHOSTCONNECTIONSUBTYPEVALUES_TD_SCDMA = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_TD_SCDMA;
const NETHOSTCONNECTIONSUBTYPEVALUES_IWLAN = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_IWLAN;
const NETHOSTCONNECTIONSUBTYPEVALUES_NR = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_NR;
const NETHOSTCONNECTIONSUBTYPEVALUES_NRNSA = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_NRNSA;
const NETHOSTCONNECTIONSUBTYPEVALUES_LTE_CA = TMP_NETHOSTCONNECTIONSUBTYPEVALUES_LTE_CA;
const NetHostConnectionSubtypeValues = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$semantic$2d$conventions$2f$build$2f$esm$2f$internal$2f$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createConstMap"])([
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_GPRS,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_EDGE,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_UMTS,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_CDMA,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_EVDO_0,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_EVDO_A,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_CDMA2000_1XRTT,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_HSDPA,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_HSUPA,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_HSPA,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_IDEN,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_EVDO_B,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_LTE,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_EHRPD,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_HSPAP,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_GSM,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_TD_SCDMA,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_IWLAN,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_NR,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_NRNSA,
    TMP_NETHOSTCONNECTIONSUBTYPEVALUES_LTE_CA
]);
/* ----------------------------------------------------------------------------------------------------------
 * Constant values for HttpFlavorValues enum definition
 *
 * Kind of HTTP protocol used.
 *
 * Note: If `net.transport` is not specified, it can be assumed to be `IP.TCP` except if `http.flavor` is `QUIC`, in which case `IP.UDP` is assumed.
 * ---------------------------------------------------------------------------------------------------------- */ // Temporary local constants to assign to the individual exports and the namespaced version
// Required to avoid the namespace exports using the unminifiable export names for some package types
const TMP_HTTPFLAVORVALUES_HTTP_1_0 = '1.0';
const TMP_HTTPFLAVORVALUES_HTTP_1_1 = '1.1';
const TMP_HTTPFLAVORVALUES_HTTP_2_0 = '2.0';
const TMP_HTTPFLAVORVALUES_SPDY = 'SPDY';
const TMP_HTTPFLAVORVALUES_QUIC = 'QUIC';
const HTTPFLAVORVALUES_HTTP_1_0 = TMP_HTTPFLAVORVALUES_HTTP_1_0;
const HTTPFLAVORVALUES_HTTP_1_1 = TMP_HTTPFLAVORVALUES_HTTP_1_1;
const HTTPFLAVORVALUES_HTTP_2_0 = TMP_HTTPFLAVORVALUES_HTTP_2_0;
const HTTPFLAVORVALUES_SPDY = TMP_HTTPFLAVORVALUES_SPDY;
const HTTPFLAVORVALUES_QUIC = TMP_HTTPFLAVORVALUES_QUIC;
const HttpFlavorValues = {
    HTTP_1_0: TMP_HTTPFLAVORVALUES_HTTP_1_0,
    HTTP_1_1: TMP_HTTPFLAVORVALUES_HTTP_1_1,
    HTTP_2_0: TMP_HTTPFLAVORVALUES_HTTP_2_0,
    SPDY: TMP_HTTPFLAVORVALUES_SPDY,
    QUIC: TMP_HTTPFLAVORVALUES_QUIC
};
/* ----------------------------------------------------------------------------------------------------------
 * Constant values for MessagingDestinationKindValues enum definition
 *
 * The kind of message destination.
 * ---------------------------------------------------------------------------------------------------------- */ // Temporary local constants to assign to the individual exports and the namespaced version
// Required to avoid the namespace exports using the unminifiable export names for some package types
const TMP_MESSAGINGDESTINATIONKINDVALUES_QUEUE = 'queue';
const TMP_MESSAGINGDESTINATIONKINDVALUES_TOPIC = 'topic';
const MESSAGINGDESTINATIONKINDVALUES_QUEUE = TMP_MESSAGINGDESTINATIONKINDVALUES_QUEUE;
const MESSAGINGDESTINATIONKINDVALUES_TOPIC = TMP_MESSAGINGDESTINATIONKINDVALUES_TOPIC;
const MessagingDestinationKindValues = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$semantic$2d$conventions$2f$build$2f$esm$2f$internal$2f$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createConstMap"])([
    TMP_MESSAGINGDESTINATIONKINDVALUES_QUEUE,
    TMP_MESSAGINGDESTINATIONKINDVALUES_TOPIC
]);
/* ----------------------------------------------------------------------------------------------------------
 * Constant values for MessagingOperationValues enum definition
 *
 * A string identifying the kind of message consumption as defined in the [Operation names](#operation-names) section above. If the operation is &#34;send&#34;, this attribute MUST NOT be set, since the operation can be inferred from the span kind in that case.
 * ---------------------------------------------------------------------------------------------------------- */ // Temporary local constants to assign to the individual exports and the namespaced version
// Required to avoid the namespace exports using the unminifiable export names for some package types
const TMP_MESSAGINGOPERATIONVALUES_RECEIVE = 'receive';
const TMP_MESSAGINGOPERATIONVALUES_PROCESS = 'process';
const MESSAGINGOPERATIONVALUES_RECEIVE = TMP_MESSAGINGOPERATIONVALUES_RECEIVE;
const MESSAGINGOPERATIONVALUES_PROCESS = TMP_MESSAGINGOPERATIONVALUES_PROCESS;
const MessagingOperationValues = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$semantic$2d$conventions$2f$build$2f$esm$2f$internal$2f$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createConstMap"])([
    TMP_MESSAGINGOPERATIONVALUES_RECEIVE,
    TMP_MESSAGINGOPERATIONVALUES_PROCESS
]);
/* ----------------------------------------------------------------------------------------------------------
 * Constant values for RpcGrpcStatusCodeValues enum definition
 *
 * The [numeric status code](https://github.com/grpc/grpc/blob/v1.33.2/doc/statuscodes.md) of the gRPC request.
 * ---------------------------------------------------------------------------------------------------------- */ // Temporary local constants to assign to the individual exports and the namespaced version
// Required to avoid the namespace exports using the unminifiable export names for some package types
const TMP_RPCGRPCSTATUSCODEVALUES_OK = 0;
const TMP_RPCGRPCSTATUSCODEVALUES_CANCELLED = 1;
const TMP_RPCGRPCSTATUSCODEVALUES_UNKNOWN = 2;
const TMP_RPCGRPCSTATUSCODEVALUES_INVALID_ARGUMENT = 3;
const TMP_RPCGRPCSTATUSCODEVALUES_DEADLINE_EXCEEDED = 4;
const TMP_RPCGRPCSTATUSCODEVALUES_NOT_FOUND = 5;
const TMP_RPCGRPCSTATUSCODEVALUES_ALREADY_EXISTS = 6;
const TMP_RPCGRPCSTATUSCODEVALUES_PERMISSION_DENIED = 7;
const TMP_RPCGRPCSTATUSCODEVALUES_RESOURCE_EXHAUSTED = 8;
const TMP_RPCGRPCSTATUSCODEVALUES_FAILED_PRECONDITION = 9;
const TMP_RPCGRPCSTATUSCODEVALUES_ABORTED = 10;
const TMP_RPCGRPCSTATUSCODEVALUES_OUT_OF_RANGE = 11;
const TMP_RPCGRPCSTATUSCODEVALUES_UNIMPLEMENTED = 12;
const TMP_RPCGRPCSTATUSCODEVALUES_INTERNAL = 13;
const TMP_RPCGRPCSTATUSCODEVALUES_UNAVAILABLE = 14;
const TMP_RPCGRPCSTATUSCODEVALUES_DATA_LOSS = 15;
const TMP_RPCGRPCSTATUSCODEVALUES_UNAUTHENTICATED = 16;
const RPCGRPCSTATUSCODEVALUES_OK = TMP_RPCGRPCSTATUSCODEVALUES_OK;
const RPCGRPCSTATUSCODEVALUES_CANCELLED = TMP_RPCGRPCSTATUSCODEVALUES_CANCELLED;
const RPCGRPCSTATUSCODEVALUES_UNKNOWN = TMP_RPCGRPCSTATUSCODEVALUES_UNKNOWN;
const RPCGRPCSTATUSCODEVALUES_INVALID_ARGUMENT = TMP_RPCGRPCSTATUSCODEVALUES_INVALID_ARGUMENT;
const RPCGRPCSTATUSCODEVALUES_DEADLINE_EXCEEDED = TMP_RPCGRPCSTATUSCODEVALUES_DEADLINE_EXCEEDED;
const RPCGRPCSTATUSCODEVALUES_NOT_FOUND = TMP_RPCGRPCSTATUSCODEVALUES_NOT_FOUND;
const RPCGRPCSTATUSCODEVALUES_ALREADY_EXISTS = TMP_RPCGRPCSTATUSCODEVALUES_ALREADY_EXISTS;
const RPCGRPCSTATUSCODEVALUES_PERMISSION_DENIED = TMP_RPCGRPCSTATUSCODEVALUES_PERMISSION_DENIED;
const RPCGRPCSTATUSCODEVALUES_RESOURCE_EXHAUSTED = TMP_RPCGRPCSTATUSCODEVALUES_RESOURCE_EXHAUSTED;
const RPCGRPCSTATUSCODEVALUES_FAILED_PRECONDITION = TMP_RPCGRPCSTATUSCODEVALUES_FAILED_PRECONDITION;
const RPCGRPCSTATUSCODEVALUES_ABORTED = TMP_RPCGRPCSTATUSCODEVALUES_ABORTED;
const RPCGRPCSTATUSCODEVALUES_OUT_OF_RANGE = TMP_RPCGRPCSTATUSCODEVALUES_OUT_OF_RANGE;
const RPCGRPCSTATUSCODEVALUES_UNIMPLEMENTED = TMP_RPCGRPCSTATUSCODEVALUES_UNIMPLEMENTED;
const RPCGRPCSTATUSCODEVALUES_INTERNAL = TMP_RPCGRPCSTATUSCODEVALUES_INTERNAL;
const RPCGRPCSTATUSCODEVALUES_UNAVAILABLE = TMP_RPCGRPCSTATUSCODEVALUES_UNAVAILABLE;
const RPCGRPCSTATUSCODEVALUES_DATA_LOSS = TMP_RPCGRPCSTATUSCODEVALUES_DATA_LOSS;
const RPCGRPCSTATUSCODEVALUES_UNAUTHENTICATED = TMP_RPCGRPCSTATUSCODEVALUES_UNAUTHENTICATED;
const RpcGrpcStatusCodeValues = {
    OK: TMP_RPCGRPCSTATUSCODEVALUES_OK,
    CANCELLED: TMP_RPCGRPCSTATUSCODEVALUES_CANCELLED,
    UNKNOWN: TMP_RPCGRPCSTATUSCODEVALUES_UNKNOWN,
    INVALID_ARGUMENT: TMP_RPCGRPCSTATUSCODEVALUES_INVALID_ARGUMENT,
    DEADLINE_EXCEEDED: TMP_RPCGRPCSTATUSCODEVALUES_DEADLINE_EXCEEDED,
    NOT_FOUND: TMP_RPCGRPCSTATUSCODEVALUES_NOT_FOUND,
    ALREADY_EXISTS: TMP_RPCGRPCSTATUSCODEVALUES_ALREADY_EXISTS,
    PERMISSION_DENIED: TMP_RPCGRPCSTATUSCODEVALUES_PERMISSION_DENIED,
    RESOURCE_EXHAUSTED: TMP_RPCGRPCSTATUSCODEVALUES_RESOURCE_EXHAUSTED,
    FAILED_PRECONDITION: TMP_RPCGRPCSTATUSCODEVALUES_FAILED_PRECONDITION,
    ABORTED: TMP_RPCGRPCSTATUSCODEVALUES_ABORTED,
    OUT_OF_RANGE: TMP_RPCGRPCSTATUSCODEVALUES_OUT_OF_RANGE,
    UNIMPLEMENTED: TMP_RPCGRPCSTATUSCODEVALUES_UNIMPLEMENTED,
    INTERNAL: TMP_RPCGRPCSTATUSCODEVALUES_INTERNAL,
    UNAVAILABLE: TMP_RPCGRPCSTATUSCODEVALUES_UNAVAILABLE,
    DATA_LOSS: TMP_RPCGRPCSTATUSCODEVALUES_DATA_LOSS,
    UNAUTHENTICATED: TMP_RPCGRPCSTATUSCODEVALUES_UNAUTHENTICATED
};
/* ----------------------------------------------------------------------------------------------------------
 * Constant values for MessageTypeValues enum definition
 *
 * Whether this is a received or sent message.
 * ---------------------------------------------------------------------------------------------------------- */ // Temporary local constants to assign to the individual exports and the namespaced version
// Required to avoid the namespace exports using the unminifiable export names for some package types
const TMP_MESSAGETYPEVALUES_SENT = 'SENT';
const TMP_MESSAGETYPEVALUES_RECEIVED = 'RECEIVED';
const MESSAGETYPEVALUES_SENT = TMP_MESSAGETYPEVALUES_SENT;
const MESSAGETYPEVALUES_RECEIVED = TMP_MESSAGETYPEVALUES_RECEIVED;
const MessageTypeValues = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$opentelemetry$2f$semantic$2d$conventions$2f$build$2f$esm$2f$internal$2f$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createConstMap"])([
    TMP_MESSAGETYPEVALUES_SENT,
    TMP_MESSAGETYPEVALUES_RECEIVED
]); //# sourceMappingURL=SemanticAttributes.js.map
}),
"[project]/node_modules/uncrypto/dist/crypto.node.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>_crypto,
    "getRandomValues",
    ()=>getRandomValues,
    "randomUUID",
    ()=>randomUUID,
    "subtle",
    ()=>subtle
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
;
const subtle = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].webcrypto?.subtle || {};
const randomUUID = ()=>{
    return __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID();
};
const getRandomValues = (array)=>{
    return __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].webcrypto.getRandomValues(array);
};
const _crypto = {
    randomUUID,
    getRandomValues,
    subtle
};
;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__edd5132b._.js.map