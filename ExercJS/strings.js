function validarEmail (email){
email.includes("@");
email.includes(".");

}

if (email.includes("@")){
    return `email válido`;
}
if (email.includes(".")){
    return `email válido`;
}

if (email.starswith (".")){
    return `email inválido`;
}

if (email.endswith(".")){
    return `email inválido`;
}

console.log (maria@exemplo.com);
console.log (maria.santos@exemplo.com.br);
console.log (maria@exemplo);
console.log (.maria@exemplo.com)
