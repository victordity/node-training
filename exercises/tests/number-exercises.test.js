const { calculeCircleArea, calculatePercentage, formatCurrency, checkValidNumber, convertToNumber } = require("../src/basics-structures/2-number-exercises")

describe("Number Exercises", () => {
    test("Test calculeCircleArea", () => {
        expect(Number.parseFloat(calculeCircleArea(10).toFixed(2))).toBe(314.16)
    })

    test("Test calculatePercentage", () => {
        const result = calculatePercentage(20, 200)
        expect(result).toBe(10)
    })

    // test("Test formatCurrency", () => {
    //     const result = formatCurrency(25)
    //     expect(result).toBe("R$ 25,00")
    // })

    test.each([
        [10, true],
        ["10", false],
        [3.5, true],
        [Number.POSITIVE_INFINITY, false],
        [-5, true],
    ])("checkValidNumber(%p) should return %p", (input, expected) => {
        expect(checkValidNumber(input)).toBe(expected)
    })

    test.each([
        ["123"],
        ["123.45"],
        ["123abc"],
        ["abc"],
        [true],
        [false],
        [null],
        [undefined],
        [[]],
        [{}]
    ])("check convertToNumber", (input) => {
        convertToNumber(input)
    })
})