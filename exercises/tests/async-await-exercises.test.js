const { basicFileOperations, fetchUserData } = require("../src/promises/async-await-exercises")
const fs = require("fs/promises")

describe("Test async await exercises", () => {

    afterEach(() => {
        jest.restoreAllMocks()
    })
    test("Test basicFileOperations - Success", async () => {
        // Create spies
        const writeFileSpy = jest.spyOn(fs, "writeFile").mockResolvedValue()
        const readFileSpy = jest.spyOn(fs, "readFile").mockResolvedValue("Star Wars Content")
        const unlinkSpy = jest.spyOn(fs, "unlink").mockResolvedValue()

        const data = await basicFileOperations()

        // Check if methods were called
        expect(writeFileSpy).toHaveBeenCalledWith("async-await.txt", expect.stringContaining("Star Wars"))
        expect(readFileSpy).toHaveBeenCalledWith("async-await.txt", "utf8")
        expect(unlinkSpy).toHaveBeenCalledWith("async-await.txt")

        expect(data).toMatch("Star Wars")
        expect(data).toHaveLength(17)
        expect(data).toBe("Star Wars Content")
    })

    test("Test basicFileOperations - Error (readFile)", async () => {
        jest.spyOn(fs, "writeFile").mockResolvedValue()
        jest.spyOn(fs, "readFile").mockRejectedValue(new Error("Permission Denied"))

        await expect(basicFileOperations()).rejects.toThrow("Permission Denied")
        await expect(basicFileOperations()).rejects.toBeInstanceOf(Error)

    })

    test.each([
        [1, "Luke Skywalker", "Jedi"],
        [2, "Darth Vader", "Sith Lord"],
        [3, "Princess Leia", "Rebel Leader"]
    ])("Test fetchUserData - Success", async (userId, expectedName, expectedRole) => {
        const userData = await fetchUserData(userId)

        expect(userData["name"]).toBe(expectedName)
        expect(userData["role"]).toBe(expectedRole)
    })

    test("Test fetchUserData - Error", async () => {
        await expect(fetchUserData(4)).rejects.toThrow("Usuário 4 não encontrado")
        await expect(fetchUserData(4)).rejects.toBeInstanceOf(Error)
    })

})