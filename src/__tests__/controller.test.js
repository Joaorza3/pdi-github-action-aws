import { jest } from "@jest/globals";
import { Controller } from "../app/controller.js";

describe("Controller", () => {
    const controller = new Controller();

    const req = {};
    const res = {
        send: jest.fn(),
    };


    it("should send 'Hello, World!'", () => {
        controller.sendHello(req, res);

        expect(res.send).toHaveBeenCalledWith("Hello, World!");
    });

    it("should send 'Goodbye, World!'", () => {
        controller.sendGoodbye(req, res);

        expect(res.send).toHaveBeenCalledWith("Goodbye, World!");
    });
})