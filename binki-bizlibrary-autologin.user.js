// ==UserScript==
// @name binki-bizlibrary-autologin
// @version 1.0.0
// @homepageURL https://github.com/binki/binki-bizlibrary-autologin
// @match https://*.bizlibrary.com/Account/Login*
// @require https://github.com/binki/binki-userscript-when-element-query-selector-async/raw/0a9c204bdc304a9e82f1c31d090fdfdf7b554930/binki-userscript-when-element-query-selector-async.js
// @require https://github.com/binki/binki-userscript-when-input-completed/raw/d11bfc5021cb99fd80d5a2d008ffd4c7eabaf554/binki-userscript-when-input-completed.js
// ==/UserScript==

console.log('loaded');
(async () => {
  await Promise.all(['#UserName', '#Password'].map(async selector => whenInputCompletedAsync(await whenElementQuerySelectorAsync(document.body, selector))));
  const rememberMeCheckbox = await whenElementQuerySelectorAsync(document.body, '#RememberMe');
  rememberMeCheckbox.checked = true;
  // Whoa, old-school form using <input type="submit"/>. Try to support the future just in case? We probably could just
  // submit the form directly but trying to be a bit more like real clicks.
  (await whenElementQuerySelectorAsync(rememberMeCheckbox.closest('form'), 'input[type=submit], button:not([type=button])')).click();
})();
