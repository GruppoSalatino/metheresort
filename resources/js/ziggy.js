const Ziggy = {"url":"http:\/\/test.metheresort.it","port":null,"defaults":{},"routes":{"sanctum.csrf-cookie":{"uri":"sanctum\/csrf-cookie","methods":["GET","HEAD"]},"home":{"uri":"{locale}","methods":["GET","HEAD"],"wheres":{"locale":"it|en|de|fr"},"parameters":["locale"]},"villa.show":{"uri":"{locale}\/villa\/{villa}","methods":["GET","HEAD"],"wheres":{"locale":"it|en|de|fr","villa":"malvasia|minutolo|verdeca|negroamaro|primitivo"},"parameters":["locale","villa"]},"storage.local":{"uri":"storage\/{path}","methods":["GET","HEAD"],"wheres":{"path":".*"},"parameters":["path"]}}};
if (typeof window !== 'undefined' && typeof window.Ziggy !== 'undefined') {
  Object.assign(Ziggy.routes, window.Ziggy.routes);
}
export { Ziggy };
