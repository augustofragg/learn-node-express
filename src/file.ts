import { readFile, unlink, writeFile } from "fs/promises";

const escreverDadosPersistentes = async () => {

    const filePath = './teste.txt'
    const fileContent = await readFile(filePath,{encoding:"utf-8"});

    const list = fileContent.split("\n");
    list.push('fulano');

    const listTxt = list.join("\n");

    await writeFile(filePath,listTxt)
}

const excluirArquivo = async () => {
    await unlink('./teste.txt');
}
     
// escreverDadosPersistentes();

excluirArquivo();