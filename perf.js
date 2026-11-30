/* Cache Intl.DateTimeFormat objects. The app built a new one for every date it printed, which froze cheap phones. */
(function(){try{var O=Intl.DateTimeFormat,c={};function F(l,o){var k=String(l||'')+JSON.stringify(o||{});return c[k]||(c[k]=new O(l,o))}F.prototype=O.prototype;F.supportedLocalesOf=O.supportedLocalesOf.bind(O);Intl.DateTimeFormat=F}catch(e){}})();
