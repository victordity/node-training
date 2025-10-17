
const { checkValue, validateForm } = require("../src/basics-structures/1-boolean-exercises")

describe("Boolean exercises - Tests", () => {

    test.each([
        [true, "true is truthy"],
        [false, "false is falsy"],
        [1, "1 is truthy"],
        [0, "0 is falsy"],
        ["hello", "hello is truthy"],
        ["", " is falsy"], // String vazia - verificar se a mensagem está correta
        [null, "null is falsy"],
        [undefined, "undefined is falsy"],
    ])("checkValue(%p) should return %p", (input, expected) => {
        expect(checkValue(input)).toBe(expected)
    })

    describe("validateForm tests", () => {
        test("1 - Valid email and password", () => {
            expect(validateForm("test@gmail.com", "123456")).toBe(true)
        })

        test("2 - Invalid email and valid password", () => {
            expect(validateForm("testgmail", "123456")).toBe(false)
        })

        test("3 - Valid email and invalid password", () => {
            expect(validateForm("test@gmail.com", "123")).toBe(false)
        })

        test("4 - Invalid email and password", () => {
            expect(validateForm("test", "123")).toBe(false)
        })
    })

})