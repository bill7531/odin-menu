/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/style.css"
/*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/style.css ***!
  \*************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n___CSS_LOADER_EXPORT___.push([module.id, \"@import url(https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Source+Code+Pro:wght@300;500&display=swap);\"]);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `*{\n    margin: 0;\n    box-sizing: 0;\n    padding: 0;\n}\n\n@keyframes flicker {\n    0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% { opacity: 1; }\n    20%, 24%, 55% { opacity: 0.8; }\n}\n\nh1, h2, h3 {\n    font-family: 'Orbitron', sans-serif; /* Very sci-fi/Star Wars style */\n}\n\np, li, div {\n    font-family: 'Source Code Pro', monospace; /* Clean tech font */\n}\n\nh1, h2 {\n    /* Bold and blocky */\n    color: #ffe81f; /* Star Wars Yellow */\n    text-transform: uppercase;\n    letter-spacing: 4px;\n    text-align: center;\n    /* This creates the \"Neon\" glow effect */\n    text-shadow: \n        0 0 5px #ffe81f,\n        0 0 10px #ffe81f,\n        0 0 20px #e6cc00;\n    margin-bottom: 10px;\n    margin-top: 20px;\n}\n\nh1 {\n    animation: flicker 4s infinite step-end;\n}\n\nli {\n    \n    color: #00fbff; /* Cyan/Jedi Blue */\n    line-height: 1.6;\n    font-size: 1.1rem;\n    /* Subtle glow so it's readable but sci-fi */\n    text-shadow: 0 0 2px rgba(0, 251, 255, 0.5);\n    list-style: none;\n}\n\n/* For labels like \"Monday:\" or \"Location:\" */\nspan, p {\n    color: #ffffff;\n    text-transform: uppercase;\n    font-size: 0.9rem;\n    letter-spacing: 1px;\n    \n}\n\n.home, .menu, .about{\n    background: rgba(0, 0, 0, 0.75); /* Dark transparency */\n    backdrop-filter: blur(5px);      /* Blurs the background image */\n    border: 2px solid #ffe81f;      /* Gold frame */\n    padding: 30px;\n    border-radius: 5px;             /* Sharp or slightly rounded edges */\n    box-shadow: inset 0 0 15px rgba(255, 232, 31, 0.2), \n                0 0 20px rgba(0, 0, 0, 0.5);\n    max-width: 700px;\n    margin-left: auto;\n    margin-right: auto;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n}\n\n.header{\n    display: flex;\n    justify-content: space-around;\n    align-items: center;\n    justify-self: center;\n    width: 30vw;\n}\n\nbutton{\n    background: none;\n    border: none;\n    color: #ffe81f;\n    text-transform: uppercase;\n    font-size: 1.2rem;\n    cursor: pointer;\n    text-shadow: \n        0 0 5px #ffe81f,\n        0 0 10px #ffe81f,\n        0 0 20px #e6cc00;\n    margin: 10px;\n    font-family: 'Orbitron', sans-serif;\n}\n\nbutton:hover{\n    transform: scale(1.1);\n}\n\nbutton:active{\n    transform: translateY(-2px);\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://odin-menu/./src/style.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://odin-menu/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://odin-menu/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://odin-menu/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://odin-menu/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://odin-menu/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://odin-menu/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://odin-menu/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://odin-menu/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./src/assets/about.json"
/*!*******************************!*\
  !*** ./src/assets/about.json ***!
  \*******************************/
(module) {

eval("{module.exports = /*#__PURE__*/JSON.parse('{\"title\":\"Sector 4 Outpost Logs\",\"history\":\"Founded in the aftermath of the Great Galactic War, The Galactic Cantina began as a humble moisture-farm refuel station. Over time, it became the unofficial neutral ground for the galaxy’s most notorious figures. Here, credits talk louder than blasters, and every patron is a friend until the bounty is high enough.\",\"owner\":\"Captain Chinchia \\'The Fixer\\'\",\"philosophy\":\"We serve everyone from the high-ranking Moff to the lowliest droid-packer. Our code is simple: No thermal detonators inside, pay your tab in credits, and shot first if you must—but clean up the mess.\",\"special_note\":\"Rumor has it that a hidden compartment beneath Table 4 contains the coordinates to a lost kyber crystal cache, but most just come for the Blue Milk Panna Cotta.\"}');\n\n//# sourceURL=webpack://odin-menu/./src/assets/about.json?\n}");

/***/ },

/***/ "./src/assets/background.jpg"
/*!***********************************!*\
  !*** ./src/assets/background.jpg ***!
  \***********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"5aaf3ad59abf48a98708.jpg\";\n\n//# sourceURL=webpack://odin-menu/./src/assets/background.jpg?\n}");

/***/ },

/***/ "./src/assets/info.json"
/*!******************************!*\
  !*** ./src/assets/info.json ***!
  \******************************/
(module) {

eval("{module.exports = /*#__PURE__*/JSON.parse('{\"name\":\"The Galactic Cantina\",\"description\":\"The finest watering hole in the Outer Rim. Whether you\\'re a weary moisture farmer or a bounty hunter looking for your next mark, our blue milk is always cold and our thermal detonators are always spicy.\",\"address\":\"Spaceport Sector 4, Mos Eisley, Tatooine\",\"hours\":{\"Monday\":\"12:00 - 02:00\",\"Tuesday\":\"12:00 - 02:00\",\"Wednesday\":\"12:00 - 02:00\",\"Thursday\":\"12:00 - 02:00\",\"Friday\":\"12:00 - 04:00\",\"Saturday\":\"10:00 - 04:00\",\"Sunday\":\"10:00 - 00:00\"},\"contact\":\"Comm-link: 05-22-38\"}');\n\n//# sourceURL=webpack://odin-menu/./src/assets/info.json?\n}");

/***/ },

/***/ "./src/assets/menu.json"
/*!******************************!*\
  !*** ./src/assets/menu.json ***!
  \******************************/
(module) {

eval("{module.exports = /*#__PURE__*/JSON.parse('[{\"name\":\"Thermal Detonator Sliders\",\"type\":\"appetizer\",\"price\":12,\"description\":\"Spicy krayt dragon \\'beef\\' patties with a kick that will blow your taste buds away.\"},{\"name\":\"Endor Forest Greens\",\"type\":\"appetizer\",\"price\":9,\"description\":\"Hand-foraged moss and crisp leaves from the forest moon, drizzled in balsamic ewok-oil.\"},{\"name\":\"Gamorrean Garlic Bread\",\"type\":\"appetizer\",\"price\":7.5,\"description\":\"Thick-cut crusty bread smothered in green herb butter. Rough, tough, and satisfying.\"},{\"name\":\"Mos Eisley Cantina Ribs\",\"type\":\"main\",\"price\":28,\"description\":\"Slow-smoked bantha ribs glazed in a sticky sweet Tatooine sun-sauce. No droids allowed.\"},{\"name\":\"Twin Sun Risotto\",\"type\":\"main\",\"price\":22,\"description\":\"Golden saffron rice with two poached porg eggs, glowing like the horizon of a desert planet.\"},{\"name\":\"Millennium Falcon \\'Chewie\\' Steak\",\"type\":\"main\",\"price\":38,\"description\":\"A thick, juicy cut of nerf steak. It might not look like much, but it\\'s got it where it counts.\"},{\"name\":\"Carbonite Frozen Cheesecake\",\"type\":\"dessert\",\"price\":10,\"description\":\"A slab of cold, dense New York style cheesecake. He\\'s no good to me warm.\"},{\"name\":\"Blue Milk Panna Cotta\",\"type\":\"dessert\",\"price\":8,\"description\":\"Silky smooth Bantha-milk cream topped with asteroid-sugar crumbles and a hint of mint.\"},{\"name\":\"Sith Lava Cake\",\"type\":\"dessert\",\"price\":11,\"description\":\"Dark chocolate cake with a molten red-currant center. Let the chocolate flow through you.\"}]');\n\n//# sourceURL=webpack://odin-menu/./src/assets/menu.json?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _assets_menu_json__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./assets/menu.json */ \"./src/assets/menu.json\");\n/* harmony import */ var _assets_info_json__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./assets/info.json */ \"./src/assets/info.json\");\n/* harmony import */ var _assets_about_json__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./assets/about.json */ \"./src/assets/about.json\");\n/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./style.css */ \"./src/style.css\");\n/* harmony import */ var _assets_background_jpg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./assets/background.jpg */ \"./src/assets/background.jpg\");\n\n\n\n\n\n\n\n\nconst Display = (function(){\n    \n    const header = document.querySelector('.header')\n    const content = document.getElementById('content')\n\n    const renderBackground = function(){\n        document.body.style.backgroundImage = `url(${_assets_background_jpg__WEBPACK_IMPORTED_MODULE_4__})`\n        document.body.style.backgroundSize = 'cover'\n        document.body.style.backgroundRepeat = 'no-repeat'\n        document.body.style.backgroundPosition = 'center'\n        document.body.style.backgroundAttachment = 'fixed'\n        document.body.style.height = '100vh'\n        document.body.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${_assets_background_jpg__WEBPACK_IMPORTED_MODULE_4__})`\n    }\n\n    const displayHome = function (){\n        const restaurantTitle = document.createElement('h1')\n        const restaurantDescription = document.createElement('p')\n        const addressHeading = document.createElement('h2')\n        const restaurantAddress = document.createElement('p')\n        const hoursHeading = document.createElement('h2')\n        const restaurantHours = iterateHour()\n        const contactHeading = document.createElement('h2')\n        const restaurantContact = document.createElement('p')\n        const homeDiv = document.createElement('div')\n        \n        homeDiv.classList.add('home')\n        \n        restaurantTitle.textContent = _assets_info_json__WEBPACK_IMPORTED_MODULE_1__.name\n        restaurantDescription.textContent = _assets_info_json__WEBPACK_IMPORTED_MODULE_1__.description\n        addressHeading.textContent = 'Address'\n        restaurantAddress.textContent = _assets_info_json__WEBPACK_IMPORTED_MODULE_1__.address\n        hoursHeading.textContent = 'Hours'\n        contactHeading.textContent = 'Contact'\n        restaurantContact.textContent = _assets_info_json__WEBPACK_IMPORTED_MODULE_1__.contact\n        \n        homeDiv.appendChild(restaurantTitle)\n        homeDiv.appendChild(restaurantDescription)\n        homeDiv.appendChild(addressHeading)\n        homeDiv.appendChild(restaurantAddress)\n        homeDiv.appendChild(hoursHeading)\n        homeDiv.appendChild(restaurantHours)\n        homeDiv.appendChild(contactHeading)\n        homeDiv.appendChild(restaurantContact)\n\n        clearCurrentPage()\n        content.appendChild(homeDiv)\n    }\n    const displayMenu = function (){\n        const menuDiv = document.createElement('div')\n        const menuTitle = document.createElement('h1')\n        \n        const appetizerHeading = document.createElement('h2')\n        const mainHeading = document.createElement('h2')\n        const dessertHeading = document.createElement('h2')\n\n        menuTitle.textContent = 'Menu'\n        appetizerHeading.textContent = 'Appetizers'\n        mainHeading.textContent = 'Main'\n        dessertHeading.textContent = 'Dessert'\n\n        const [appetizerList, mainList, dessertList] = iterateMenu()\n\n        menuDiv.classList.add('menu')\n        menuDiv.appendChild(menuTitle)\n        menuDiv.appendChild(appetizerHeading)\n        menuDiv.appendChild(appetizerList)\n        menuDiv.appendChild(mainHeading)\n        menuDiv.appendChild(mainList)\n        menuDiv.appendChild(dessertHeading)\n        menuDiv.appendChild(dessertList)\n\n        clearCurrentPage()\n        content.appendChild(menuDiv)\n    }\n    const displayAbout = function (){\n        const aboutDiv = document.createElement('div')\n        const aboutTitle = document.createElement('h1')\n        aboutTitle.textContent = 'About'\n        aboutDiv.classList.add('about')\n        aboutDiv.appendChild(aboutTitle)\n        for (let info in _assets_about_json__WEBPACK_IMPORTED_MODULE_2__){\n            const aboutHeader = document.createElement('h2')\n            const aboutDescription = document.createElement('p')\n            aboutHeader.textContent = info\n            aboutDescription.textContent = _assets_about_json__WEBPACK_IMPORTED_MODULE_2__[info]\n            aboutDiv.appendChild(aboutHeader)\n            aboutDiv.appendChild(aboutDescription)    \n        }\n        clearCurrentPage()\n        content.appendChild(aboutDiv)\n    }\n    const clearCurrentPage = function (){\n        content.innerHTML = ''\n    }\n\n\n    renderBackground()\n    displayHome()\n\n    header.addEventListener('click', (e)=>{\n        const button = e.target.id\n        switch (button){\n            case 'home':\n                displayHome()\n                break;\n            case 'menu':\n                displayMenu()\n                break;\n            case 'about':\n                displayAbout()\n                break;\n\n        }\n        \n    })\n}())\n\nfunction iterateHour() {\n    const hoursList = document.createElement('ul')\n    const hours = _assets_info_json__WEBPACK_IMPORTED_MODULE_1__.hours\n    for (let day in hours){\n        const time = hours[day]\n        const timeList = document.createElement('li')\n        const timeListSpan = document.createElement('span')\n        timeList.textContent = `${day}: `\n        timeListSpan.textContent = `${time}`\n        timeList.appendChild(timeListSpan)\n        hoursList.appendChild(timeList)\n    }\n    return hoursList\n}\nfunction iterateMenu() {\nconst appetizerList = document.createElement('ul')\n    const mainList = document.createElement('ul')\n    const dessertList = document.createElement('ul')\n    _assets_menu_json__WEBPACK_IMPORTED_MODULE_0__.forEach((item)=>{\n        const menuItem = document.createElement('li')\n        const menuDescription = document.createElement('p')\n        menuDescription.textContent = item.description\n        menuItem.textContent = `${item.name} - $${item.price}`\n        menuItem.appendChild(menuDescription)\n        switch (item.type){\n            case 'appetizer':\n                appetizerList.appendChild(menuItem)\n                break;\n            case 'main':\n                mainList.appendChild(menuItem)\n                break;\n            case 'dessert':\n                dessertList.appendChild(menuItem)\n                break;\n        }\n    })\n\n    return [appetizerList, mainList, dessertList]\n}\n\n\n\n//# sourceURL=webpack://odin-menu/./src/index.js?\n}");

/***/ },

/***/ "./src/style.css"
/*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./style.css */ \"./node_modules/css-loader/dist/cjs.js!./src/style.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://odin-menu/./src/style.css?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;