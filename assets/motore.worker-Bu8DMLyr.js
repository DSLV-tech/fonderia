var o=Object.create,te=Object.defineProperty,ne=Object.getOwnPropertyDescriptor,ie=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let i of ie(t))!a.call(e,i)&&i!==n&&(r=ne(t,i),te(e,i,{get:r&&r.get&&!r.configurable?r.get:()=>t[i],enumerable:!r||r.enumerable}));return e},c=(e,t,n)=>(n=e==null?{}:o(i(e)),s(t||!e||!e.__esModule||!a.call(e,`default`)?te(n,`default`,{value:e,enumerable:!0}):n,e)),l=/* @__PURE__ */ (e=>typeof require<`u`?require:typeof Proxy<`u`?new Proxy(e,{get:(e,t)=>(typeof require<`u`?require:e)[t]}):e)(function(e){if(typeof require<`u`)return require.apply(this,arguments);throw Error('Calling `require` for "'+e+"\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.")}),ee=Object.defineProperty,u=(e,t)=>ee(e,`name`,{value:t,configurable:!0}),d=(e=>typeof l<`u`?l:typeof Proxy<`u`?new Proxy(e,{get:(e,t)=>(typeof l<`u`?l:e)[t]}):e)(function(e){if(typeof l<`u`)return l.apply(this,arguments);throw Error(`Dynamic require of "`+e+`" is not supported`)}),t=(()=>{for(var e=/* @__PURE__ */ new Uint8Array(128),t=0;t<64;t++)e[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return t=>{for(var n=t.length,r=new Uint8Array((n-(t[n-1]==`=`)-(t[n-2]==`=`))*3/4|0),i=0,a=0;i<n;){var o=e[t.charCodeAt(i++)],s=e[t.charCodeAt(i++)],c=e[t.charCodeAt(i++)],l=e[t.charCodeAt(i++)];r[a++]=o<<2|s>>4,r[a++]=s<<4|c>>2,r[a++]=c<<6|l}return r}})();function f(e){return!isNaN(parseFloat(e))&&isFinite(e)}function p(e){return e.charAt(0).toUpperCase()+e.substring(1)}function m(e){return function(){return this[e]}}u(f,`_isNumber`),u(p,`_capitalize`),u(m,`_getter`);var h=[`isConstructor`,`isEval`,`isNative`,`isToplevel`],g=[`columnNumber`,`lineNumber`],_=[`fileName`,`functionName`,`source`],v=h.concat(g,_,[`args`],[`evalOrigin`]);function y(e){if(e)for(var t=0;t<v.length;t++)e[v[t]]!==void 0&&this[`set`+p(v[t])](e[v[t]])}for(u(y,`StackFrame`),y.prototype={getArgs:u(function(){return this.args},`getArgs`),setArgs:u(function(e){if(Object.prototype.toString.call(e)!==`[object Array]`)throw TypeError(`Args must be an Array`);this.args=e},`setArgs`),getEvalOrigin:u(function(){return this.evalOrigin},`getEvalOrigin`),setEvalOrigin:u(function(e){if(e instanceof y)this.evalOrigin=e;else if(e instanceof Object)this.evalOrigin=new y(e);else throw TypeError(`Eval Origin must be an Object or StackFrame`)},`setEvalOrigin`),toString:u(function(){var e=this.getFileName()||``,t=this.getLineNumber()||``,n=this.getColumnNumber()||``,r=this.getFunctionName()||``;return this.getIsEval()?e?`[eval] (`+e+`:`+t+`:`+n+`)`:`[eval]:`+t+`:`+n:r?r+` (`+e+`:`+t+`:`+n+`)`:e+`:`+t+`:`+n},`toString`)},y.fromString=u(function(e){var t=e.indexOf(`(`),n=e.lastIndexOf(`)`),r=e.substring(0,t),i=e.substring(t+1,n).split(`,`),a=e.substring(n+1);if(a.indexOf(`@`)===0)var o=/@(.+?)(?::(\d+))?(?::(\d+))?$/.exec(a,``),s=o[1],c=o[2],l=o[3];return new y({functionName:r,args:i||void 0,fileName:s,lineNumber:c||void 0,columnNumber:l||void 0})},`StackFrame$$fromString`),b=0;b<h.length;b++)y.prototype[`get`+p(h[b])]=m(h[b]),y.prototype[`set`+p(h[b])]=function(e){return function(t){this[e]=!!t}}(h[b]);var b;for(x=0;x<g.length;x++)y.prototype[`get`+p(g[x])]=m(g[x]),y.prototype[`set`+p(g[x])]=function(e){return function(t){if(!f(t))throw TypeError(e+` must be a Number`);this[e]=Number(t)}}(g[x]);var x;for(S=0;S<_.length;S++)y.prototype[`get`+p(_[S])]=m(_[S]),y.prototype[`set`+p(_[S])]=function(e){return function(t){this[e]=String(t)}}(_[S]);var S,C=y;function n(){var e=/^\s*at .*(\S+:\d+|\(native\))/m,t=/^(eval@)?(\[native code])?$/;return{parse:u(function(t){if(t.stack&&t.stack.match(e))return this.parseV8OrIE(t);if(t.stack)return this.parseFFOrSafari(t);throw Error(`Cannot parse given Error object`)},`ErrorStackParser$$parse`),extractLocation:u(function(e){if(e.indexOf(`:`)===-1)return[e];var t=/(.+?)(?::(\d+))?(?::(\d+))?$/.exec(e.replace(/[()]/g,``));return[t[1],t[2]||void 0,t[3]||void 0]},`ErrorStackParser$$extractLocation`),parseV8OrIE:u(function(t){return t.stack.split(`
`).filter(function(t){return!!t.match(e)},this).map(function(e){e.indexOf(`(eval `)>-1&&(e=e.replace(/eval code/g,`eval`).replace(/(\(eval at [^()]*)|(,.*$)/g,``));var t=e.replace(/^\s+/,``).replace(/\(eval code/g,`(`).replace(/^.*?\s+/,``),n=t.match(/ (\(.+\)$)/);t=n?t.replace(n[0],``):t;var r=this.extractLocation(n?n[1]:t);return new C({functionName:n&&t||void 0,fileName:[`eval`,`<anonymous>`].indexOf(r[0])>-1?void 0:r[0],lineNumber:r[1],columnNumber:r[2],source:e})},this)},`ErrorStackParser$$parseV8OrIE`),parseFFOrSafari:u(function(e){return e.stack.split(`
`).filter(function(e){return!e.match(t)},this).map(function(e){if(e.indexOf(` > eval`)>-1&&(e=e.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g,`:$1`)),e.indexOf(`@`)===-1&&e.indexOf(`:`)===-1)return new C({functionName:e});var t=/((.*".+"[^@]*)?[^@]*)(?:@)/,n=e.match(t),r=n&&n[1]?n[1]:void 0,i=this.extractLocation(e.replace(t,``));return new C({functionName:r,fileName:i[0],lineNumber:i[1],columnNumber:i[2],source:e})},this)},`ErrorStackParser$$parseFFOrSafari`)}}u(n,`ErrorStackParser`);var re=new n;function r(){return typeof API<`u`&&API!==globalThis.API?API.runtimeEnv:T({IN_BUN:typeof Bun<`u`,IN_DENO:typeof Deno<`u`,IN_NODE:typeof process==`object`&&typeof process.versions==`object`&&typeof process.versions.node==`string`&&!process.browser,IN_SAFARI:typeof navigator==`object`&&typeof navigator.userAgent==`string`&&navigator.userAgent.indexOf(`Chrome`)===-1&&navigator.userAgent.indexOf(`Safari`)>-1,IN_SHELL:typeof read==`function`&&typeof load==`function`,IN_WORKERD:typeof navigator==`object`&&navigator.userAgent?.includes(`Cloudflare-Workers`)})}u(r,`getGlobalRuntimeEnv`);var w=r();function T(e){let t=e.IN_NODE&&typeof module<`u`&&module.exports&&typeof d==`function`&&typeof __dirname==`string`,n=e.IN_NODE&&!t,r=!e.IN_NODE&&!e.IN_DENO&&!e.IN_BUN,i=r&&typeof window<`u`&&typeof window.document<`u`&&typeof document.createElement==`function`&&`sessionStorage`in window&&typeof globalThis.importScripts!=`function`,a=r&&typeof globalThis.WorkerGlobalScope<`u`&&typeof globalThis.self<`u`&&globalThis.self instanceof globalThis.WorkerGlobalScope;if(a&&E())throw Error(`Classic web workers are not supported`);let o={...e,IN_BROWSER:r,IN_BROWSER_MAIN_THREAD:i,IN_BROWSER_WEB_WORKER:a,IN_NODE_COMMONJS:t,IN_NODE_ESM:n};if(!(o.IN_BROWSER_MAIN_THREAD||o.IN_BROWSER_WEB_WORKER||o.IN_NODE||o.IN_SHELL||o.IN_WORKERD))throw Error(`Cannot determine runtime environment: ${JSON.stringify(o)}`);return o}function E(){try{return globalThis.importScripts(`data:text/javascript,`),!0}catch{return!1}}u(T,`calculateDerivedFlags`),u(E,`isClassicWorker`);var D,O,k,A;async function j(){if(!w.IN_NODE||(D=(await import(`./__vite-browser-external-BlUTnWg5.js`).then(e=>/* @__PURE__ */ c(e.default,1))).default,k=await import(`./__vite-browser-external-BlUTnWg5.js`).then(e=>/* @__PURE__ */ c(e.default,1)),A=await import(`./__vite-browser-external-BlUTnWg5.js`).then(e=>/* @__PURE__ */ c(e.default,1)),(await import(`./__vite-browser-external-BlUTnWg5.js`).then(e=>/* @__PURE__ */ c(e.default,1))).default,O=await import(`./__vite-browser-external-BlUTnWg5.js`).then(e=>/* @__PURE__ */ c(e.default,1)),F=O.sep,typeof d<`u`))return;let e={fs:k,crypto:await import(`./__vite-browser-external-BlUTnWg5.js`).then(e=>/* @__PURE__ */ c(e.default,1)),ws:await import(`./__vite-browser-external-BlUTnWg5.js`).then(e=>/* @__PURE__ */ c(e.default,1)),child_process:await import(`./__vite-browser-external-BlUTnWg5.js`).then(e=>/* @__PURE__ */ c(e.default,1))};globalThis.require=function(t){return e[t]}}function M(e,t){return O.resolve(t||`.`,e)}function N(e,t){return t===void 0&&(t=location),new URL(e,t).toString()}u(j,`initNodeModules`),u(M,`node_resolvePath`),u(N,`browser_resolvePath`);var P=w.IN_NODE?M:w.IN_SHELL?u(e=>e,`resolvePath`):N,F;function I(e,t){return e.startsWith(`file://`)&&(e=e.slice(7)),e.includes(`://`)?{response:fetch(e)}:{binary:A.readFile(e).then(e=>new Uint8Array(e.buffer,e.byteOffset,e.byteLength))}}function L(e,t){if(e.startsWith(`file://`)&&(e=e.slice(7)),e.includes(`://`))throw Error(`Shell cannot fetch urls`);return{binary:Promise.resolve(new Uint8Array(readbuffer(e)))}}function R(e,t){let n=new URL(e,location);return{response:fetch(n,t?{integrity:t}:{})}}w.IN_NODE||(F=`/`),u(I,`node_getBinaryResponse`),u(L,`shell_getBinaryResponse`),u(R,`browser_getBinaryResponse`);var z=w.IN_NODE?I:w.IN_SHELL?L:R;async function B(e,t){let{response:n,binary:r}=z(e,t);if(r)return r;let i=await n;if(!i.ok)throw Error(`Failed to load '${e}': request failed.`);return new Uint8Array(await i.arrayBuffer())}u(B,`loadBinaryFile`);var ae=w.IN_NODE?V:u(async e=>await import(e),`loadScript`);async function V(e){return e.startsWith(`file://`)&&(e=e.slice(7)),e.includes(`://`)?await import(e):await import(D.pathToFileURL(e).href)}async function H(e){if(w.IN_NODE){await j();let t=await A.readFile(e,{encoding:`utf8`});return JSON.parse(t)}if(w.IN_SHELL){let t=read(e);return JSON.parse(t)}return await(await fetch(e)).json()}async function U(){if(w.IN_NODE_COMMONJS)return __dirname;let e;try{throw Error()}catch(t){e=t}let t=re.parse(e)[0].fileName;if(w.IN_NODE&&!t.startsWith(`file://`)&&(t=`file://${t}`),w.IN_NODE_ESM){let e=await import(`./__vite-browser-external-BlUTnWg5.js`).then(e=>/* @__PURE__ */ c(e.default,1));return(await import(`./__vite-browser-external-BlUTnWg5.js`).then(e=>/* @__PURE__ */ c(e.default,1))).fileURLToPath(e.dirname(t))}let n=t.lastIndexOf(F);if(n===-1)throw Error(`Could not extract indexURL path from pyodide module location. Please pass the indexURL explicitly to loadPyodide.`);return t.slice(0,n)}function W(e){return e.substring(0,e.lastIndexOf(`/`)+1)||globalThis.location?.toString()||`.`}function G(e){let t=e.FS,n=e.FS.filesystems.MEMFS,r=e.PATH,i={DIR_MODE:16895,FILE_MODE:33279,mount:u(function(e){if(!e.opts.fileSystemHandle)throw Error(`opts.fileSystemHandle is required`);return n.mount.apply(null,arguments)},`mount`),syncfs:u(async(e,t,n)=>{try{let r=i.getLocalSet(e),a=await i.getRemoteSet(e),o=t?a:r,s=t?r:a;await i.reconcile(e,o,s),n(null)}catch(e){n(e)}},`syncfs`),getLocalSet:u(e=>{let n=Object.create(null);function i(e){return e!==`.`&&e!==`..`}function a(e){return t=>r.join2(e,t)}u(i,`isRealDir`),u(a,`toAbsolute`);let o=t.readdir(e.mountpoint).filter(i).map(a(e.mountpoint));for(;o.length;){let e=o.pop(),r=t.stat(e);t.isDir(r.mode)&&o.push.apply(o,t.readdir(e).filter(i).map(a(e))),n[e]={timestamp:r.mtime,mode:r.mode}}return{type:`local`,entries:n}},`getLocalSet`),getRemoteSet:u(async e=>{let t=Object.create(null),n=await oe(e.opts.fileSystemHandle);for(let[a,o]of n)a!==`.`&&(t[r.join2(e.mountpoint,a)]={timestamp:o.kind===`file`?new Date((await o.getFile()).lastModified):/* @__PURE__ */ new Date,mode:o.kind===`file`?i.FILE_MODE:i.DIR_MODE});return{type:`remote`,entries:t,handles:n}},`getRemoteSet`),loadLocalEntry:u(e=>{let r=t.lookupPath(e,{}).node,i=t.stat(e);if(t.isDir(i.mode))return{timestamp:i.mtime,mode:i.mode};if(t.isFile(i.mode))return r.contents=n.getFileDataAsTypedArray(r),{timestamp:i.mtime,mode:i.mode,contents:r.contents};throw Error(`node type not supported`)},`loadLocalEntry`),storeLocalEntry:u((e,n)=>{if(t.isDir(n.mode))t.mkdirTree(e,n.mode);else if(t.isFile(n.mode))t.writeFile(e,n.contents,{canOwn:!0});else throw Error(`node type not supported`);t.chmod(e,n.mode),t.utime(e,n.timestamp,n.timestamp)},`storeLocalEntry`),removeLocalEntry:u(e=>{var n=t.stat(e);t.isDir(n.mode)?t.rmdir(e):t.isFile(n.mode)&&t.unlink(e)},`removeLocalEntry`),loadRemoteEntry:u(async e=>{if(e.kind===`file`){let t=await e.getFile();return{contents:new Uint8Array(await t.arrayBuffer()),mode:i.FILE_MODE,timestamp:new Date(t.lastModified)}}if(e.kind===`directory`)return{mode:i.DIR_MODE,timestamp:/* @__PURE__ */ new Date};throw Error(`unknown kind: `+e.kind)},`loadRemoteEntry`),storeRemoteEntry:u(async(e,n,i)=>{let a=e.get(r.dirname(n)),o=t.isFile(i.mode)?await a.getFileHandle(r.basename(n),{create:!0}):await a.getDirectoryHandle(r.basename(n),{create:!0});if(o.kind===`file`){let e=await o.createWritable();await e.write(i.contents),await e.close()}e.set(n,o)},`storeRemoteEntry`),removeRemoteEntry:u(async(e,t)=>{await e.get(r.dirname(t)).removeEntry(r.basename(t)),e.delete(t)},`removeRemoteEntry`),reconcile:u(async(e,n,a)=>{let o=0,s=[];Object.keys(n.entries).forEach(function(e){let r=n.entries[e],i=a.entries[e];(!i||t.isFile(r.mode)&&r.timestamp.getTime()>i.timestamp.getTime())&&(s.push(e),o++)}),s.sort();let c=[];if(Object.keys(a.entries).forEach(function(e){n.entries[e]||(c.push(e),o++)}),c.sort().reverse(),!o)return;let l=n.type===`remote`?n.handles:a.handles;for(let t of s){let n=r.normalize(t.replace(e.mountpoint,`/`)).substring(1);if(a.type===`local`){let e=l.get(n),r=await i.loadRemoteEntry(e);i.storeLocalEntry(t,r)}else{let e=i.loadLocalEntry(t);await i.storeRemoteEntry(l,n,e)}}for(let t of c)if(a.type===`local`)i.removeLocalEntry(t);else{let n=r.normalize(t.replace(e.mountpoint,`/`)).substring(1);await i.removeRemoteEntry(l,n)}},`reconcile`)};e.FS.filesystems.NATIVEFS_ASYNC=i}u(V,`nodeLoadScript`),u(H,`loadLockFile`),u(U,`calculateDirname`),u(W,`calculateInstallBaseUrl`),u(G,`initializeNativeFS`);var oe=u(async e=>{let t=[];async function n(e){for await(let r of e.values())t.push(r),r.kind===`directory`&&await n(r)}u(n,`collect`),await n(e);let r=/* @__PURE__ */ new Map;r.set(`.`,e);for(let n of t){let t=(await e.resolve(n)).join(`/`);r.set(t,n)}return r},`getFsHandles`),se=t(`AGFzbQEAAAABDANfAGAAAW9gAW8BfwMDAgECBygCE0pzdl9HZXRFcnJvcl9pbXBvcnQAAA5Kc3ZFcnJvcl9DaGVjawABChMCBwD7AQD7GwsJACAA+xr7FAAL`),ce=async function(){try{let e=await WebAssembly.compile(se);return await WebAssembly.instantiate(e)}catch(e){if(e instanceof WebAssembly.CompileError)return;throw e}}();async function K(){let e=await ce;if(e)return e.exports;let t=Symbol(`error marker`);return{Jsv_GetError_import:u(()=>t,`Jsv_GetError_import`),JsvError_Check:u(e=>e===t,`JsvError_Check`)}}function q(e){let t={config:e,runtimeEnv:w},n={noImageDecoding:!0,noAudioDecoding:!0,noWasmDecoding:!1,preRun:le(e),print:e.stdout,printErr:e.stderr,onExit(e){n.exitCode=e},thisProgram:e._sysExecutable,arguments:e.args,API:t,locateFile:u(t=>e.indexURL+t,`locateFile`),instantiateWasm:ue(e.indexURL)};return n}function J(e){return function(t){try{t.FS.mkdirTree(e)}catch(t){console.error(`Error occurred while making a home directory '${e}':`),console.error(t),console.error(`Using '/' for a home directory instead`),e=`/`}t.FS.chdir(e)}}function Y(e){return function(t){Object.assign(t.ENV,e)}}function X(e){return e?[async t=>{t.addRunDependency(`fsInitHook`);try{await e(t.FS,{sitePackages:t.API.sitePackages})}finally{t.removeRunDependency(`fsInitHook`)}}]:[]}function Z(e){let t=e.HEAPU32[e._Py_Version>>>2];return[t>>>24&255,t>>>16&255,t>>>8&255]}function Q(e){let t=B(e);return async e=>{e.API.pyVersionTuple=Z(e);let[n,r]=e.API.pyVersionTuple;e.FS.mkdirTree(`/lib`),e.API.sitePackages=`/lib/python${n}.${r}/site-packages`,e.FS.mkdirTree(e.API.sitePackages),e.FS.mkdirTree(`/lib/python${n}.${r}/lib-dynload`),e.addRunDependency(`install-stdlib`);try{let i=await t;e.FS.writeFile(`/lib/python${n}${r}.zip`,i)}catch(e){console.error(`Error occurred while installing the standard library:`),console.error(e)}finally{e.removeRunDependency(`install-stdlib`)}}}function le(e){let t;return t=e.stdLibURL==null?e.indexURL+`python_stdlib.zip`:e.stdLibURL,[Q(t),J(e.env.HOME),Y(e.env),G,...X(e.fsInit)]}function ue(e){if(typeof WasmOffsetConverter<`u`)return;let{binary:t,response:n}=z(e+`pyodide.asm.wasm`),r=K();return function(e,i){return async function(){let{Jsv_GetError_import:a,JsvError_Check:o}=await r;e.env.Jsv_GetError_import=a,e.env.JsvError_Check=o;try{let r;r=n?await WebAssembly.instantiateStreaming(n,e):await WebAssembly.instantiate(await t,e);let{instance:a,module:o}=r;i(a,o)}catch(e){console.warn(`wasm instantiation failed!`),console.warn(e)}}(),{}}}function $(e){return e===void 0||e.endsWith(`/`)?e:e+`/`}u(K,`getJsvErrorImport`),u(q,`createSettings`),u(J,`createHomeDirectory`),u(Y,`setEnvironment`),u(X,`callFsInitHook`),u(Z,`computeVersionTuple`),u(Q,`installStdlib`),u(le,`getFileSystemInitializationFuncs`),u(ue,`getInstantiateWasmFunc`),u($,`withTrailingSlash`);var de=`314.0.8`;async function et(e={}){if(await j(),e.lockFileContents&&e.lockFileURL)throw Error(`Can't pass both lockFileContents and lockFileURL`);let t=e.indexURL||await U();if(t=$(P(t)),e.packageBaseUrl=$(e.packageBaseUrl),e.cdnUrl=$(e.packageBaseUrl??`https://cdn.jsdelivr.net/pyodide/v314.0.8/full/`),!e.lockFileContents){let n=e.lockFileURL??t+`pyodide-lock.json`;e.lockFileContents=H(n),e.packageBaseUrl??=W(n)}e.indexURL=t,e.packageCacheDir&&=$(P(e.packageCacheDir));let n={jsglobals:globalThis,stdin:globalThis.prompt?()=>globalThis.prompt():void 0,args:[],env:{},packages:[],packageCacheDir:e.packageBaseUrl,enableRunUntilComplete:!0,checkAPIVersion:!0,BUILD_ID:`1e170351f97e56f0814b6a94f77bf4f6ec7d8835c8b8b26c6b5282c473979fc3`},r=Object.assign(n,e);return r.env.HOME??=`/home/pyodide`,r.env.PYTHONINSPECT??=`1`,r}function tt(e){let t=q(e),n=t.API;return n.lockFilePromise=Promise.resolve(e.lockFileContents),t}async function nt(e){return e.createPyodideModule?e.createPyodideModule:(await ae(`${e.indexURL}pyodide.asm.mjs`)).default}async function rt(e,t){if(!e._loadSnapshot)return;let n=await e._loadSnapshot,r=ArrayBuffer.isView(n)?n:new Uint8Array(n);return t.noInitialRun=!0,t.INITIAL_MEMORY=r.length,r}async function it(e,t){let n=await e(t);if(t.exitCode!==void 0)throw new n.ExitStatus(t.exitCode);return n}function at(e,t){let n=e.API;if(t.pyproxyToStringRepr&&n.setPyProxyToStringMethod(!0),t.convertNullToNone&&n.setCompatNullToNone(!0),t.toJsLiteralMap&&n.setCompatToJsLiteralMap(!0),n.version!==`314.0.8`&&t.checkAPIVersion)throw Error(`Pyodide version does not match: '${de}' <==> '${n.version}'. If you updated the Pyodide version, make sure you also updated the 'indexURL' parameter passed to loadPyodide.`);e.locateFile=e=>{throw e.endsWith(`.so`)?/* @__PURE__ */ Error(`Failed to find dynamic library "${e}"`):/* @__PURE__ */ Error(`Unexpected call to locateFile("${e}")`)}}function ot(e,t,n){let r=e.API,i;return t&&(i=r.restoreSnapshot(t)),r.finalizeBootstrap(i,n._snapshotDeserializer)}async function st(e,t){let n=e._api;return n.sys.path.insert(0,``),n._pyodide.set_excepthook(),await n.packageIndexReady,n.initializeStreams(t.stdin,t.stdout,t.stderr),e}async function ct(e={}){let t=await et(e),n=tt(t),r=await nt(t),i=await rt(t,n),a=await it(r,n);return at(a,t),await st(ot(a,i,t),t)}u(et,`initializeConfiguration`),u(tt,`createEmscriptenSettings`),u(nt,`loadWasmScript`),u(rt,`prepareSnapshot`),u(it,`instantiatePyodideModule`),u(at,`configureAPI`),u(ot,`bootstrapPyodide`),u(st,`finalizeSetup`),u(ct,`loadPyodide`);var lt=`"""Motore di Fonderia: dal progetto dell'editor al file del font.

È l'unica parte del programma che scrive font. Gira nel browser (Pyodide, src/motore.worker.ts)
e in Python normale per i test. build(progetto, formato) restituisce i byte e un riepilogo.

Un glifo senza disegno è una lettera mancante: resta fuori dal font, così il sistema mostra
quel carattere con un font di riserva invece di lasciare un buco nel testo. Solo nell'anteprima
al suo posto c'è un riquadro, altrimenti la lettera del font di riserva sembrerebbe disegnata.
"""
import io
import re
import struct
import unicodedata

import ufo2ft
import ufoLib2
from fontTools.agl import UV2AGL
from fontTools.ttLib import TTFont

UPM = 1000
FORMATS = ("anteprima", "ttf", "otf", "woff", "woff2")
WEIGHTS = {100: "Thin", 200: "ExtraLight", 300: "Light", 400: "Regular", 500: "Medium",
           600: "SemiBold", 700: "Bold", 800: "ExtraBold", 900: "Black"}


# ---------------------------------------------------------------- tipi di glifo
def alt_set(key):
    """Set stilistico di una variante: "O.ss02" → 2, "O.alt" → 1, "O.alt3" → 3; None se non è una variante."""
    m = re.fullmatch(r"(.)\\.(?:alt(\\d*)|ss(\\d\\d))", key)
    if not m:
        return None
    n = int(m.group(3) or m.group(2) or 1)
    return n if 1 <= n <= 20 else None


def is_lig(key):
    """Legatura: due o più lettere, come "fi", "ffi", "ct", "Th"."""
    return len(key) > 1 and all(c.lower() != c.upper() for c in key)


def char_name(ch):
    cp = ord(ch)
    return UV2AGL.get(cp) or (f"uni{cp:04X}" if cp <= 0xFFFF else f"u{cp:X}")


# ---------------------------------------------------------------- contorni
def segments(c):
    """(p0, c1, c2, p3) per ogni tratto; c1 e c2 sono None se il tratto è dritto."""
    for a, b in zip(c, c[1:] + c[:1]):
        p0, p3 = (a["x"], a["y"]), (b["x"], b["y"])
        o, i = a.get("o"), b.get("i")
        if o or i:
            yield p0, (o["x"], o["y"]) if o else p0, (i["x"], i["y"]) if i else p3, p3
        else:
            yield p0, None, None, p3


def flatten(c, steps=8):
    out = []
    for p0, c1, c2, p3 in segments(c):
        if c1 is None:
            out.append(p0)
            continue
        for k in range(steps):
            t = k / steps
            u = 1 - t
            out.append(tuple(u * u * u * p0[j] + 3 * u * u * t * c1[j] + 3 * u * t * t * c2[j] + t * t * t * p3[j]
                             for j in (0, 1)))
    return out


def area(p):
    return sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(p, p[1:] + p[:1])) / 2


def inside(pt, poly):
    x, y = pt
    r = False
    for (ax, ay), (bx, by) in zip(poly, poly[-1:] + poly[:-1]):
        if (ay > y) != (by > y) and x < (bx - ax) * (y - ay) / (by - ay) + ax:
            r = not r
    return r


def reverse(c):
    return [{**n, "i": n.get("o"), "o": n.get("i")} for n in reversed(c)]


def oriented(contours):
    """Forme piene in senso antiorario e buchi in senso orario (convenzione PostScript).

    Un contorno tutto dentro un numero dispari di altri è un buco. Quelli senza area si scartano, e una forma incollata due
    volte nello stesso punto conta una volta sola, o chiuderebbe i buchi. La stessa regola è in src/geometria.ts.
    """
    shapes = [[{k: n.get(k) for k in ("x", "y", "i", "o")} for n in c] for c in contours]  # senza i legami con le parti
    contours = [c for i, c in enumerate(contours) if shapes[i] not in shapes[:i]]
    kept = [(c, p) for c, p in ((c, flatten(c)) for c in contours if len(c) > 1) if abs(area(p)) >= 1]
    out = []
    for i, (c, p) in enumerate(kept):
        depth = sum(all(inside(q, other) for q in p) for j, (_, other) in enumerate(kept) if j != i)
        out.append(c if (area(p) > 0) == (depth % 2 == 0) else reverse(c))
    return out


# ---------------------------------------------------------------- dal progetto al sorgente UFO
def style_names(project):
    """Regular, Bold e i loro corsivi restano nella famiglia base; gli altri pesi diventano
    "Famiglia Light" ecc. per i programmi che conoscono solo quattro stili."""
    fam = (str(project.get("name") or "").strip() or "MioFont")[:40]
    w = project.get("weight")
    w = w if w in WEIGHTS else 400
    it = bool(project.get("italic"))
    style = ("Italic" if it else "Regular") if w == 400 else WEIGHTS[w] + (" Italic" if it else "")
    legacy = fam if w in (400, 700) else f"{fam} {WEIGHTS[w]}"
    sub = ("bold italic" if it else "bold") if w == 700 else ("italic" if it else "regular")
    ps = re.sub(r"[^A-Za-z0-9-]", "", unicodedata.normalize("NFKD", fam)) or "MioFont"  # Caffè → Caffe
    return dict(family=fam, style=style, legacy=legacy, sub=sub, weight=w, ps=f"{ps}-{style.replace(' ', '')}")


def draw(font, name, glyph, codepoint=None):
    g = font.newGlyph(name)
    g.width = max(0, round(glyph["adv"]))
    if codepoint is not None:
        g.unicodes = [codepoint]
    pen = g.getPen()
    for c in glyph["c"]:
        pen.moveTo((c[0]["x"], c[0]["y"]))
        for _, c1, c2, p3 in segments(c):
            pen.lineTo(p3) if c1 is None else pen.curveTo(c1, c2, p3)
        pen.closePath()


def set_name(letters):
    """Il nome di un set stilistico nei programmi di grafica: dice quali lettere cambia. Nel codice OpenType i caratteri
    fuori dall'ASCII si scrivono in esadecimale."""
    text = "Alternative: " + " ".join(sorted(letters))
    return "".join(c if c.isascii() and c not in '"\\\\' else "".join(f"\\\\{u:04X}" for u in
                   struct.unpack(f">{len(c.encode('utf-16-be')) // 2}H", c.encode("utf-16-be"))) for c in text)


# lingue in cui i e ı sono due lettere: una fi unita, senza puntino, si leggerebbe fı
DOTTED_I = ("TRK", "AZE", "CRT")


def feature_code(ligs, alts, base, tab, dotted):
    """Codice OpenType: liga (legature con la f, sempre attive), dlig (le altre), salt e ss01… per le varianti, tnum per
    le cifre da colonna. base = le varianti delle sole lettere disegnate, che danno il nome al set."""
    subs = {}
    for k in sorted(ligs, key=len, reverse=True):  # le più lunghe prima: ffi deve vincere su ff
        subs.setdefault("liga" if k[0] == "f" else "dlig", []).append(
            f"sub {' '.join(char_name(c) for c in k)} by {ligs[k]};")
    seen, named = set(), {}
    for k in sorted(alts, key=lambda k: (alt_set(k), k)):
        rule = f"sub {char_name(k[0])} by {alts[k]};"
        subs.setdefault(tag := f"ss{alt_set(k):02d}", []).append(rule)
        named.setdefault(tag, set()).update([k[0]] if k in base else [])
        if k[0] not in seen:
            seen.add(k[0])
            subs.setdefault("salt", []).append(rule)
    for tag, letters in named.items():
        if letters:
            subs[tag].insert(0, f'featureNames {{ name "{set_name(letters)}"; }};')
    if tab:
        subs["tnum"] = [f"sub {n} by {t};" for n, t in tab.items()]
    head = "languagesystem DFLT dflt;\\nlanguagesystem latn dflt;\\n"
    if dotted:  # in turco la i diventa una sua copia, che nessuna legatura riconosce. Va detto prima delle altre regole
        head += "".join(f"languagesystem latn {lang};\\n" for lang in DOTTED_I)
        head += "feature locl {\\n  script latn;\\n" + "".join(f"  language {lang} exclude_dflt;\\n  sub i by {dotted};\\n" for lang in DOTTED_I) + "} locl;\\n"
    return head + "".join(f"feature {t} {{\\n  " + "\\n  ".join(r) + f"\\n}} {t};\\n" for t, r in sorted(subs.items()))


def add_copy(font, name, source, dx, width):
    """Un glifo con lo stesso disegno di un altro, spostato."""
    g = font.newGlyph(name)
    g.width = width
    g.getPen().addComponent(source, (1, 0, 0, 1, dx, 0))


def tabular(font, chars):
    """Cifre da colonna: tutte larghe come la più larga, centrate, così i numeri di una tabella si incolonnano. Le altre
    restano quelle di sempre. Niente da fare se le cifre sono già larghe uguali."""
    names = [chars[c] for c in "0123456789" if c in chars]
    width = max((font[n].width for n in names), default=0)
    if all(font[n].width == width for n in names):
        return {}
    out = {n: f"{n}.tf" for n in names}
    for n, t in out.items():
        add_copy(font, t, n, round((width - font[n].width) / 2), width)
    return out


def kerning(project, chars, ligs, alts, dotted):
    """Gruppi e coppie. Chi nasce da una lettera ha gli stessi fianchi e ne segue la crenatura: le accentate composte, le
    varianti e le legature (a sinistra la prima lettera, a destra l'ultima). Una coppia scritta per un'accentata vale solo
    per lei, anche a zero. La stessa regola è in src/crenatura.ts, che mostra e calcola le coppie."""
    glyphs = project["glyphs"]

    def lead(k, first):
        """La lettera di cui k ha il fianco destro (quando viene prima) o sinistro. ď è più larga della d: a destra fa da sé."""
        g = glyphs.get(k) or {}
        base = g.get("from")
        return base if base in chars and (not first or g["adv"] == glyphs[base]["adv"]) else k

    first, second = {}, {}  # lettera → glifi che si comportano come lei prima e dopo un'altra
    for k, n in chars.items():
        first.setdefault(lead(k, True), []).append(n)
        second.setdefault(lead(k, False), []).append(n)
    for k, n in [*alts.items(), *ligs.items()]:
        second[lead(k[0], False)].append(n)
        first[lead(k[-1] if k in ligs else k[0], True)].append(n)
    if dotted:
        first[lead("i", True)].append(dotted)
        second[lead("i", False)].append(dotted)
    groups = {f"public.kern{i}.{chars[k]}": v for i, d in ((1, first), (2, second)) for k, v in d.items() if len(v) > 1}

    def side(i, k):
        name = f"public.kern{i}.{chars[k]}"
        return name if name in groups else chars[k]

    explicit = {**dict.fromkeys(project.get("hand") or [], 0), **(project.get("kern") or {})}
    pairs = {}
    for k, v in explicit.items():
        if len(k) != 2 or k[0] not in chars or k[1] not in chars:
            continue
        if (lead(k[0], True), lead(k[1], False)) == (k[0], k[1]):
            if round(v):
                pairs[side(1, k[0]), side(2, k[1])] = round(v)
        else:
            pairs[chars[k[0]], chars[k[1]]] = round(v)
    return groups, pairs


def to_ufo(project):
    glyphs = {k: {**g, "c": cs} for k, g in project["glyphs"].items() if k != " " and (cs := oriented(g["c"]))}
    chars = {k: char_name(k) for k in sorted(k for k in glyphs if len(k) == 1)}
    # legature e varianti entrano solo se ci sono le lettere da cui partono
    ligs = {k: "_".join(char_name(c) for c in k) for k in sorted(glyphs) if is_lig(k) and all(c in chars for c in k)}
    alts = {k: char_name(k[0]) + k[1:] for k in sorted(glyphs) if alt_set(k) and k[0] in chars}

    font = ufoLib2.Font()
    font.newGlyph("space").width = max(0, round(project["spaceW"]))
    font["space"].unicodes = [0x20, 0xA0]
    for k, name in chars.items():
        draw(font, name, glyphs[k], ord(k))
    for k, name in [*ligs.items(), *alts.items()]:
        draw(font, name, glyphs[k])
    tab = tabular(font, chars)
    dotted = f"{chars['i']}.loclTRK" if any("i" in k for k in ligs) else None
    if dotted:
        add_copy(font, dotted, chars["i"], 0, font[chars["i"]].width)
    font.features.text = feature_code(ligs, alts, {k for k in alts if not glyphs[k].get("from")}, tab, dotted)
    groups, pairs = kerning(project, {**chars, " ": "space"}, ligs, alts, dotted)
    font.groups.update(groups)
    font.kerning.update(pairs)

    n, info = style_names(project), font.info
    asc, desc = round(project["asc"]), round(project["desc"])
    boxes = [b for b in (g.getBounds(font) for g in font) if b]
    top, bottom = max([asc, *(round(b.yMax) for b in boxes)]), min([-desc, *(round(b.yMin) for b in boxes)])
    info.unitsPerEm = UPM
    info.familyName, info.styleName = n["family"], n["style"]
    info.styleMapFamilyName, info.styleMapStyleName = n["legacy"], n["sub"]
    info.postscriptFontName = n["ps"]
    info.versionMajor, info.versionMinor = 1, 0
    info.ascender, info.descender = asc, -desc
    info.capHeight, info.xHeight = round(project["cap"]), round(project["xh"])
    info.openTypeOS2WeightClass = n["weight"]
    info.openTypeOS2Type = []  # installabile e incorporabile senza limiti
    info.openTypeOS2TypoAscender, info.openTypeOS2TypoDescender, info.openTypeOS2TypoLineGap = asc, -desc, 0
    # riga alta quanto serve perché nessuna lettera venga tagliata
    info.openTypeHheaAscender, info.openTypeHheaDescender, info.openTypeHheaLineGap = top, bottom, 0
    info.openTypeOS2WinAscent, info.openTypeOS2WinDescent = max(0, top), max(0, -bottom)
    info.postscriptUnderlinePosition, info.postscriptUnderlineThickness = -100, 50
    return font, dict(ps=n["ps"], glyphs=len(font), drawn=len(chars) + len(ligs) + len(alts), ligs=len(ligs), alts=len(alts), tab=len(tab), pairs=len(font.kerning))


# ---------------------------------------------------------------- lettere mancanti, solo nell'anteprima
MISSING = "mancante"
# lettere, cifre, punteggiatura e simboli prima degli ideogrammi; fuori spazi, controlli e segni combinanti
VISIBLE = [cp for cp in range(0x21, 0x2C00) if unicodedata.category(chr(cp))[0] in "LNPS"]


def draw_missing(font, height):
    """Un riquadro vuoto alto come le maiuscole."""
    def rect(x0, y0, x1, y1):
        return [dict(x=x, y=y) for x, y in ((x0, y0), (x1, y0), (x1, y1), (x0, y1))]
    t = min(30, height / 4)
    draw(font, MISSING, dict(adv=500, c=[rect(50, 0, 450, height), reverse(rect(50 + t, t, 450 - t, height - t))]))


def map_missing(otf):
    for table in otf["cmap"].tables:
        table.cmap = {**dict.fromkeys(VISIBLE, MISSING), **table.cmap}


# ---------------------------------------------------------------- dal sorgente al file
def build(project, fmt):
    """anteprima = TTF veloce con le forme ancora sovrapposte; gli altri formati hanno le forme unite."""
    if fmt not in FORMATS:
        raise ValueError(f"formato sconosciuto: {fmt}")
    font, info = to_ufo(project)
    if fmt == "anteprima":
        draw_missing(font, max(1, round(project["cap"])))
    elif not info["drawn"]:
        raise ValueError("nessun glifo disegnato")
    if fmt == "otf":
        # cffsubr non esiste per il browser: 1 = curve compatte, senza subroutine
        otf = ufo2ft.compileOTF(font, removeOverlaps=True, optimizeCFF=1, inplace=True)
    else:
        otf = ufo2ft.compileTTF(font, removeOverlaps=fmt != "anteprima", inplace=True)
    if fmt == "anteprima":
        map_missing(otf)
    out = io.BytesIO()
    otf.save(out)
    if fmt in ("woff", "woff2"):
        out.seek(0)
        web = TTFont(out)
        web.flavor = fmt
        out = io.BytesIO()
        web.save(out)
    return out.getvalue(), info
`;async function ut(e,t){let n=await ct({indexURL:e});await n.loadPackage(t.map(t=>e+t),{messageCallback:()=>{},checkIntegrity:!1}),n.FS.writeFile(`/home/pyodide/fonderia_motore.py`,lt);let r=n.runPython(`
import json
from fonderia_motore import build
def run(project, fmt):
    data, info = build(json.loads(project), fmt)
    return data, json.dumps(info)
run`);return(e,t)=>{let n=r(e,t),[i,a]=n.toJs();return n.destroy(),{bytes:i,info:JSON.parse(a)}}}const dt=new URL(`/fonderia/motore/`,self.location.origin).href,en=fetch(`${dt}librerie.json`).then(e=>{if(!e.ok)throw Error(`librerie del motore non trovate (${e.status})`);return e.json()}).then(e=>ut(dt,e));en.then(()=>self.postMessage({ready:!0}),e=>{console.error(e),self.postMessage({failed:String(e?.message??e)})}),self.onmessage=async({data:{id:e,project:t,format:n}})=>{let r=await en.catch(()=>null);if(r)try{let{bytes:i,info:a}=r(t,n);self.postMessage({id:e,bytes:i,info:a},{transfer:[i.buffer]})}catch(t){console.error(t),self.postMessage({id:e,error:String(t.message).trim().split(`
`).at(-1).replace(/^\w+: /,``)})}};export{e as t};