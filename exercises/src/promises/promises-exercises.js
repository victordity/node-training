const fs = require("fs")
const promisify = require("util").promisify
const text = `
Star Wars (Brasil: Guerra nas Estrelas / Porgutal: Gerra das Estrelas)
é uma franquia do tipe space opera estadunidense criada pelo cineasta George Lucas,
que conta com uma série de nove filmes de fantasia científica e dois spinn-ofs
`

const writeFileAsync = promisify(fs.writeFile)
const readFileAsync = promisify(fs.readFile)
const unlinkAsync = promisify(fs.unlink)
writeFileAsync("promise.txt", text)
.then(_ => readFileAsync("promise.txt"))
.then(data => {
    console.log(data.toString())
    return unlinkAsync("promise.txt")
})
.then(_ => console.log("Arquivo promise.txt apagado com sucesso!"))


