"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function connect(cfg) {
    console.log(cfg.host, cfg.port);
}
const cfg = { host: "localhost", port: 3306, debug: true };
connect(cfg);
//你会在什么情况下更希望 TS 对对象字面量“严格一点”（也就是触发多余属性检查）？
//场景 1：接口请求参数（最常用） 核心需求：前端传给后端的请求参数必须严格匹配接口定义，避免传多余字段导致后端报错、参数被过滤，或引发安全问题（比如传了敏感字段）。
//场景 2：配置对象（避免无效配置 / 拼写错误） 核心需求：配置项有固定的合法 key，多余的 key 要么是拼写错误（比如把 timeout 写成 timeOut），要么是无效配置（框架不会识别），需要提前发现。
//场景 3：组件 Props（前端框架开发） 核心需求：React/Vue 等框架的组件 Props 有明确的定义，多余的 Props 要么是开发者传错了属性名，要么是组件不支持该属性，需要提前拦截。
//场景 4：数据模型一致性（团队协作） 核心需求：团队约定的业务数据模型（比如 User、Order）需要严格遵守，避免开发者随意添加字段，导致代码混乱、后续处理逻辑出错。
//# sourceMappingURL=lesson7-homework.js.map