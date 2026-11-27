import { describe, expect, it } from 'vitest';
import { sayHello } from '../src/index.js';
import {ERROR_MESSAGES} from '../src/assets/error-msg.js';

describe("tests for sayHello function", () => {
    it("should return a 'hello name' with the name in uppercase", () => {
        const result = sayHello("goat");
        expect(result).toBe("Hello, GOAT");
    });


    it("should not work if not a string", () => {
        expect(() => sayHello(true)).toThrow(ERROR_MESSAGES.stringError);
});

});