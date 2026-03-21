"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoodbyeModule = void 0;
const common_1 = require("@nestjs/common");
const goodbye_controller_1 = require("./goodbye.controller");
const goodbye_service_1 = require("./goodbye.service");
let GoodbyeModule = class GoodbyeModule {
};
exports.GoodbyeModule = GoodbyeModule;
exports.GoodbyeModule = GoodbyeModule = __decorate([
    (0, common_1.Module)({
        controllers: [goodbye_controller_1.GoodbyeController],
        providers: [goodbye_service_1.GoodbyeService],
    })
], GoodbyeModule);
//# sourceMappingURL=goodbye.module.js.map