import { t as require_react } from "./chunk-react-6v51whlJ.js";
//#region src/c.jsx
var import_react = require_react();
function C() {
	const [count, setCount] = (0, import_react.useState)(0);
	return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", null, "C ", count), /* @__PURE__ */ React.createElement("button", { onClick: () => setCount(count + 1) }, "Increment"));
}
//#endregion
export { C };
