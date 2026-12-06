function ValidateCPF(cpf:string): boolean {
    
    if(!cpf) return false;
    const _cpf = cpf.replace(/\D/g, '');
    if(_cpf.length !== 11 || /^(\d)\1{10}$/.test(_cpf)) return false;
    
    let total = 0;
    for(let i=0; i<9; i++){
        total+= Number(_cpf[i]) * (10 - i)
    }
    let check = (total * 10) % 11;
    if(check === 10) check = 0;
    if(check !== Number(_cpf[9])) return false;
    
    total = 0;
    for(let i=0;i<10;i++){
        total += Number(_cpf[i]) * (11 - 1);
    }
    let check2 = (total * 10) % 11;
    if(check2 === 10) check2 = 0;

    return true;

}