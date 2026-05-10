import { t as require_react } from "./chunk-react-BIXjCxC_.js";
//#region src/a.jsx
var import_react = require_react();
function A() {
	const [count, setCount] = (0, import_react.useState)(0);
	return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", null, "A ", count), /* @__PURE__ */ React.createElement("button", { onClick: () => setCount(count + 1) }, "Increment"));
}
//#endregion
export { A };
